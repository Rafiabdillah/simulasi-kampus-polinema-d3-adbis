import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { RoomManager, sanitizeRoomCode } from './src/server/rooms.ts';
import { COURSE_LABELS } from './src/server/cases.ts';

interface ClientMeta {
  ws: WebSocket;
  roomCode: string | null;
  playerId: string | null;
  alive: boolean;
  lastMoveAt: number;
  chatWinStart: number;
  chatWinCount: number;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  const rooms = new RoomManager(10);
  const roomTimers = new Map<string, ReturnType<typeof setTimeout>>();
  const roomSockets = new Map<string, Set<ClientMeta>>();

  function clearRoomTimer(code: string) {
    const t = roomTimers.get(code);
    if (t) {
      clearTimeout(t);
      roomTimers.delete(code);
    }
  }

  function sendJson(ws: WebSocket, payload: unknown) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }

  function broadcastRoom(code: string, payload: unknown, exceptPlayerId?: string) {
    const set = roomSockets.get(code);
    if (!set) return;
    const raw = JSON.stringify(payload);
    for (const c of set) {
      if (exceptPlayerId && c.playerId === exceptPlayerId) continue;
      if (c.ws.readyState === WebSocket.OPEN) {
        c.ws.send(raw);
      }
    }
  }

  function attachClientToRoom(meta: ClientMeta, code: string, playerId: string) {
    if (meta.roomCode && meta.roomCode !== code) {
      const oldSet = roomSockets.get(meta.roomCode);
      if (oldSet) {
        oldSet.delete(meta);
        if (oldSet.size === 0) roomSockets.delete(meta.roomCode);
      }
    }
    meta.roomCode = code;
    meta.playerId = playerId;
    let set = roomSockets.get(code);
    if (!set) {
      set = new Set();
      roomSockets.set(code, set);
    }
    set.add(meta);
  }

  function detachClientFromSocketMap(meta: ClientMeta) {
    if (!meta.roomCode) return;
    const set = roomSockets.get(meta.roomCode);
    if (set) {
      set.delete(meta);
      if (set.size === 0) roomSockets.delete(meta.roomCode);
    }
  }

  function scheduleRoundDeadline(code: string, roundSec: number, roundIdx: number) {
    clearRoomTimer(code);
    const t = setTimeout(() => {
      const room = rooms.rooms.get(code);
      if (!room || room.phase !== 'question' || room.roundIdx !== roundIdx) return;
      const revealed = rooms.revealCurrentRound(code);
      if (revealed) {
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(revealed) });
      }
    }, Math.max(1000, roundSec * 1000 + 250));
    roomTimers.set(code, t);
  }

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      activeRooms: rooms.rooms.size,
      courses: Object.keys(COURSE_LABELS).length,
    });
  });

  app.get('/api/rooms/:code', (req, res) => {
    const code = sanitizeRoomCode(req.params.code);
    const room = rooms.rooms.get(code);
    if (!room) {
      res.status(404).json({ exists: false, error: 'Ruang tidak ditemukan.' });
      return;
    }
    res.json({
      exists: true,
      code: room.code,
      playerCount: room.players.size,
      maxPlayers: room.maxPlayers,
      courseId: room.config.courseId,
      courseLabel: COURSE_LABELS[room.config.courseId] || room.config.courseId,
      phase: room.phase,
    });
  });

  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 8192 });

  wss.on('connection', (ws) => {
    const meta: ClientMeta = {
      ws,
      roomCode: null,
      playerId: null,
      alive: true,
      lastMoveAt: 0,
      chatWinStart: 0,
      chatWinCount: 0,
    };

    ws.on('pong', () => {
      meta.alive = true;
    });

    ws.on('message', (buf) => {
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(buf.toString('utf8'));
      } catch {
        sendJson(ws, { type: 'error', message: 'Format pesan tidak valid.' });
        return;
      }
      if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') return;

      const t = msg.type;
      if (t === 'ping') {
        sendJson(ws, { type: 'pong', ts: Date.now() });
        return;
      }

      if (t === 'room:create') {
        if (meta.roomCode && meta.playerId) {
          const prevCode = meta.roomCode;
          const left = rooms.disconnectOrLeave(prevCode, meta.playerId, true);
          detachClientFromSocketMap(meta);
          if (left.room) broadcastRoom(prevCode, { type: 'room:state', snapshot: rooms.toPublicSnapshot(left.room) });
          else clearRoomTimer(prevCode);
        }
        const { room, player } = rooms.createRoom({
          name: msg.name,
          nim: msg.nim,
          courseId: msg.courseId,
          roundCount: msg.roundCount,
          roundSec: msg.roundSec,
          avatar: msg.avatar,
        });
        attachClientToRoom(meta, room.code, player.id);
        sendJson(ws, {
          type: 'room:joined',
          playerId: player.id,
          token: player.token,
          snapshot: rooms.toPublicSnapshot(room),
        });
        return;
      }

      if (t === 'room:join' || t === 'room:rejoin') {
        const res = rooms.joinRoom(msg.code, {
          name: msg.name,
          nim: msg.nim,
          playerId: t === 'room:rejoin' ? msg.playerId : undefined,
          token: t === 'room:rejoin' ? msg.token : undefined,
          avatar: msg.avatar,
        });
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        if (meta.roomCode && meta.roomCode !== res.room.code && meta.playerId) {
          const prevCode = meta.roomCode;
          const left = rooms.disconnectOrLeave(prevCode, meta.playerId, true);
          detachClientFromSocketMap(meta);
          if (left.room) broadcastRoom(prevCode, { type: 'room:state', snapshot: rooms.toPublicSnapshot(left.room) });
          else clearRoomTimer(prevCode);
        }
        attachClientToRoom(meta, res.room.code, res.player.id);
        const snap = rooms.toPublicSnapshot(res.room);
        sendJson(ws, {
          type: 'room:joined',
          playerId: res.player.id,
          token: res.player.token,
          rejoined: res.rejoined,
          snapshot: snap,
        });
        broadcastRoom(res.room.code, { type: 'room:state', snapshot: snap }, res.player.id);
        return;
      }

      if (!meta.roomCode || !meta.playerId) {
        sendJson(ws, { type: 'room:error', message: 'Kamu belum bergabung ke ruang mana pun.' });
        return;
      }

      const code = meta.roomCode;
      const pid = meta.playerId;

      if (t === 'room:leave') {
        const left = rooms.disconnectOrLeave(code, pid, true);
        detachClientFromSocketMap(meta);
        meta.roomCode = null;
        meta.playerId = null;
        sendJson(ws, { type: 'room:left' });
        if (left.room) broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(left.room) });
        else clearRoomTimer(code);
        return;
      }

      if (t === 'player:move') {
        const nowTs = Date.now();
        if (nowTs - meta.lastMoveAt < 45) return;
        meta.lastMoveAt = nowTs;
        const updated = rooms.updatePosition(code, pid, {
          x: msg.x,
          z: msg.z,
          face: msg.face,
          zone: msg.zone,
          building: msg.building,
          activity: msg.activity,
          sitting: typeof msg.sitting === 'boolean' ? msg.sitting : undefined,
          vehicle: typeof msg.vehicle === 'string' ? msg.vehicle : undefined,
        });
        if (updated) {
          broadcastRoom(
            code,
            {
              type: 'player:moved',
              playerId: pid,
              x: updated.x,
              z: updated.z,
              face: updated.face,
              zone: updated.zone,
              building: updated.building,
              activity: updated.activity,
              sitting: updated.sitting,
              vehicle: updated.vehicle,
            },
            pid,
          );
        }
        return;
      }

      if (t === 'player:sit') {
        const updated = rooms.setSitting(code, pid, !!msg.sitting, {
          x: msg.x,
          z: msg.z,
          face: msg.face,
          activity: msg.activity,
        });
        if (updated) {
          broadcastRoom(code, {
            type: 'player:moved',
            playerId: pid,
            x: updated.x,
            z: updated.z,
            face: updated.face,
            zone: updated.zone,
            building: updated.building,
            activity: updated.activity,
            sitting: updated.sitting,
          });
          const room = rooms.rooms.get(code);
          if (room) broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(room) });
        }
        return;
      }

      if (t === 'player:building') {
        const updated = rooms.setBuilding(code, pid, msg.building, msg.zone);
        if (updated) {
          broadcastRoom(code, {
            type: 'player:moved',
            playerId: pid,
            x: updated.x,
            z: updated.z,
            face: updated.face,
            zone: updated.zone,
            building: updated.building,
            activity: updated.activity,
            sitting: updated.sitting,
          });
          const room = rooms.rooms.get(code);
          if (room) broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(room) });
        }
        return;
      }

      if (t === 'player:activity') {
        const updated = rooms.setActivity(code, pid, msg.activity);
        if (updated) {
          broadcastRoom(code, {
            type: 'player:activity',
            playerId: pid,
            activity: updated.activity,
          });
        }
        return;
      }

      if (t === 'player:wave') {
        const room = rooms.rooms.get(code);
        const pl = room?.players.get(pid);
        if (pl) {
          broadcastRoom(code, { type: 'player:waved', playerId: pid, name: pl.name });
        }
        return;
      }

      if (t === 'player:emote') {
        const nowTs = Date.now();
        if (nowTs - meta.chatWinStart > 3000) {
          meta.chatWinStart = nowTs;
          meta.chatWinCount = 0;
        }
        if (meta.chatWinCount >= 8) return;
        meta.chatWinCount++;
        const res = rooms.triggerEmote(code, pid, msg.emote);
        if (res.ok) {
          broadcastRoom(code, {
            type: 'player:emoted',
            playerId: pid,
            name: res.player.name,
            emote: res.emote,
            label: res.label,
            building: res.player.building,
          });
        }
        return;
      }

      if (t === 'duel:start') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        const res = rooms.startDuel(code, pid, targetId, msg.courseId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        const duelId = res.duel.id;
        broadcastRoom(code, { type: 'duel:started', duelId });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        setTimeout(() => {
          const rNow = rooms.rooms.get(code);
          if (!rNow || !rNow.activeDuel || rNow.activeDuel.id !== duelId || rNow.activeDuel.finished) return;
          if (rooms.finalizeDuel(rNow, rNow.activeDuel)) {
            broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(rNow) });
          }
        }, 25500);
        return;
      }

      if (t === 'duel:answer') {
        const res = rooms.answerDuel(code, pid, typeof msg.duelId === 'string' ? msg.duelId : '', msg.answer);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'minigame:start') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : undefined;
        const res = rooms.startMiniGame(code, pid, msg.kind, targetId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        const mgId = res.miniGame.id;
        const dur = res.miniGame.durationMs + 700;
        broadcastRoom(code, { type: 'minigame:started', gameId: mgId, kind: res.miniGame.kind });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        setTimeout(() => {
          const rNow = rooms.rooms.get(code);
          if (!rNow || !rNow.activeMiniGame || rNow.activeMiniGame.id !== mgId || rNow.activeMiniGame.finished) return;
          if (rooms.finalizeMiniGame(rNow, rNow.activeMiniGame)) {
            broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(rNow) });
          }
        }, dur);
        return;
      }

      if (t === 'minigame:progress') {
        const res = rooms.submitMiniGameProgress(
          code,
          pid,
          typeof msg.gameId === 'string' ? msg.gameId : '',
          { score: msg.score, progress: msg.progress, done: msg.done },
        );
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'study:start') {
        const res = rooms.startStudySession(code, pid, msg.courseId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'study:started', studyId: res.study.id });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'study:answer') {
        const res = rooms.answerStudyStep(code, pid, typeof msg.studyId === 'string' ? msg.studyId : '', msg.answer);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'study:next') {
        const action = msg.action === 'reveal' || msg.action === 'close' ? msg.action : 'next';
        const res = rooms.nextStudyStep(code, pid, typeof msg.studyId === 'string' ? msg.studyId : '', action);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'room:photo_pose') {
        const nowTs = Date.now();
        if (nowTs - meta.chatWinStart > 3000) {
          meta.chatWinStart = nowTs;
          meta.chatWinCount = 0;
        }
        if (meta.chatWinCount >= 5) return;
        meta.chatWinCount++;
        const room = rooms.rooms.get(code);
        const pl = room?.players.get(pid);
        if (room && pl) {
          broadcastRoom(code, {
            type: 'room:photo_pose',
            playerId: pid,
            name: pl.name,
            building: pl.building,
          });
        }
        return;
      }

      if (t === 'player:avatar') {
        const updated = rooms.setAvatar(code, pid, msg.avatar);
        if (updated) {
          const room = rooms.rooms.get(code);
          if (room) broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(room) });
        }
        return;
      }

      if (t === 'player:interact') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        const allowedKinds = new Set([
          'highfive',
          'study_invite',
          'couple_request',
          'couple_accept',
          'couple_break',
          'flower',
          'hug',
          'love',
          'couple_sit',
        ]);
        const kind = (typeof msg.kind === 'string' && allowedKinds.has(msg.kind) ? msg.kind : 'highfive') as
          | 'highfive'
          | 'study_invite'
          | 'couple_request'
          | 'couple_accept'
          | 'couple_break'
          | 'flower'
          | 'hug'
          | 'love'
          | 'couple_sit';
        const res = rooms.interactPlayer(code, pid, targetId, kind);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, {
          type: 'player:interacted',
          fromId: res.from.id,
          fromName: res.from.name,
          fromX: res.from.x,
          fromZ: res.from.z,
          targetId: res.target.id,
          targetName: res.target.name,
          targetX: res.target.x,
          targetZ: res.target.z,
          kind: res.kind,
          bonus: res.bonus,
        });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'world:ping') {
        const nowTs = Date.now();
        if (nowTs - meta.chatWinStart > 3000) {
          meta.chatWinStart = nowTs;
          meta.chatWinCount = 0;
        }
        if (meta.chatWinCount >= 5) {
          sendJson(ws, { type: 'room:error', message: 'Terlalu cepat menandai lokasi. Tunggu sebentar.' });
          return;
        }
        meta.chatWinCount++;
        const res = rooms.addWorldPing(code, pid, {
          x: msg.x,
          z: msg.z,
          zone: msg.zone,
          building: msg.building,
          label: msg.label,
        });
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'world:pinged', ping: res.ping });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'world_quest:next') {
        const res = rooms.spawnWorldQuest(code, pid);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'world_quest:answer') {
        const res = rooms.answerWorldQuest(code, pid, msg.answer);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        const qstId = res.room.worldQuest?.id || '';
        sendJson(ws, {
          type: 'world_quest:result',
          questId: qstId,
          correct: res.correct,
          gain: res.gain,
          alreadySolved: res.alreadySolved,
          correctDisplay: res.correctDisplay,
          explanation: res.explanation,
          questCompleted: res.questCompleted,
        });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        if (res.correct && res.questCompleted) {
          const completedId = qstId;
          setTimeout(() => {
            const rNow = rooms.rooms.get(code);
            if (!rNow || !rNow.worldQuest || rNow.worldQuest.id !== completedId) return;
            const nextRes = rooms.spawnWorldQuest(code, null);
            if (nextRes.ok) {
              broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(nextRes.room) });
            }
          }, 4200);
        }
        return;
      }

      if (t === 'room:celebrate') {
        const nowTs = Date.now();
        if (nowTs - meta.chatWinStart > 3000) {
          meta.chatWinStart = nowTs;
          meta.chatWinCount = 0;
        }
        if (meta.chatWinCount >= 5) return;
        meta.chatWinCount++;
        const room = rooms.rooms.get(code);
        const pl = room?.players.get(pid);
        if (pl) {
          broadcastRoom(code, { type: 'room:celebrated', playerId: pid, name: pl.name });
        }
        return;
      }

      if (t === 'chat:send') {
        const nowTs = Date.now();
        if (nowTs - meta.chatWinStart > 3000) {
          meta.chatWinStart = nowTs;
          meta.chatWinCount = 0;
        }
        if (meta.chatWinCount >= 5) {
          sendJson(ws, { type: 'room:error', message: 'Terlalu cepat mengirim pesan. Tunggu sebentar.' });
          return;
        }
        meta.chatWinCount++;
        const kind = msg.kind === 'emote' ? 'emote' : 'chat';
        const chatMsg = rooms.addChat(code, pid, msg.text, kind);
        if (chatMsg) {
          broadcastRoom(code, { type: 'chat:message', message: chatMsg });
        }
        return;
      }

      if (t === 'player:kick') {
        const targetId = typeof msg.targetId === 'string'
          ? msg.targetId
          : (typeof msg.targetPlayerId === 'string' ? msg.targetPlayerId : '');
        const res = rooms.kickPlayer(code, pid, targetId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        const sockSet = roomSockets.get(code);
        if (sockSet) {
          for (const c of sockSet) {
            if (c.playerId === targetId) {
              c.roomCode = null;
              c.playerId = null;
              sockSet.delete(c);
              sendJson(c.ws, { type: 'room:kicked', message: 'Kamu dikeluarkan dari ruang oleh Host.' });
            }
          }
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'room:ready') {
        const room = rooms.setReady(code, pid, !!msg.ready);
        if (room) broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(room) });
        return;
      }

      if (t === 'room:config') {
        const res = rooms.updateConfig(code, pid, {
          courseId: msg.courseId,
          roundCount: msg.roundCount,
          roundSec: msg.roundSec,
        });
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'arena:start') {
        const res = rooms.startArena(code, pid);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        scheduleRoundDeadline(code, res.room.config.roundSec, res.room.roundIdx);
        return;
      }

      if (t === 'arena:answer') {
        const res = rooms.submitAnswer(code, pid, msg.answer);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        if (res.allAnswered) {
          clearRoomTimer(code);
          const revealed = rooms.revealCurrentRound(code);
          if (revealed) {
            broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(revealed) });
          }
        } else {
          broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        }
        return;
      }

      if (t === 'arena:next') {
        const res = rooms.nextRound(code, pid);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        if (res.room.phase === 'question') {
          scheduleRoundDeadline(code, res.room.config.roundSec, res.room.roundIdx);
        } else {
          clearRoomTimer(code);
        }
        return;
      }

      if (t === 'arena:lobby') {
        const res = rooms.returnToLobby(code, pid);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        clearRoomTimer(code);
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
      }
    });

    ws.on('close', () => {
      if (meta.roomCode && meta.playerId) {
        const code = meta.roomCode;
        const left = rooms.disconnectOrLeave(code, meta.playerId, false);
        detachClientFromSocketMap(meta);
        if (left.room) {
          broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(left.room) });
        } else {
          clearRoomTimer(code);
        }
      }
    });
  });

  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      ws.ping();
    }
    rooms.pruneStaleRooms();
  }, 30000);

  wss.on('close', () => clearInterval(heartbeat));

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Kampus Quest server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
