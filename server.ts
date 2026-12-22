import crypto from 'node:crypto';
import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { RoomManager, sanitizeRoomCode } from './src/server/rooms.ts';
import { ProfileStore, sanitizeProfileKey } from './src/server/profileStore.ts';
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
const ROOM_SNAPSHOT_PATH = path.resolve(__dirname, '.data', 'rooms.json');
const PROFILE_SNAPSHOT_PATH = path.resolve(__dirname, '.data', 'profiles.json');

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  // Safe security headers compatible with embedded preview iframes (no X-Frame-Options)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // Safe built-in gzip compression for HTML/JSON/text responses (skips Vite dev internals & already-sent headers)
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'POST') return next();
    const ae = String(req.headers['accept-encoding'] || '');
    if (!/\bgzip\b/i.test(ae)) return next();
    if (req.path.startsWith('/ws') || (!isProd && (req.path.startsWith('/@') || req.path.startsWith('/node_modules/') || req.path.startsWith('/src/')))) {
      return next();
    }

    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);
    const chunks: Buffer[] = [];
    let decided = false;
    let shouldGzip = false;

    const decide = (chunk?: unknown, enc?: BufferEncoding) => {
      if (decided) return;
      decided = true;
      if (res.headersSent) {
        shouldGzip = false;
        return;
      }
      const status = res.statusCode || 200;
      if (status < 200 || status === 204 || status === 304 || res.getHeader('Content-Encoding')) {
        shouldGzip = false;
        return;
      }
      const ct = String(res.getHeader('Content-Type') || '');
      if (/(text\/event-stream)/i.test(ct)) {
        shouldGzip = false;
      } else if (/(text\/html|text\/css|text\/plain|application\/javascript|text\/javascript|application\/json|application\/manifest\+json|image\/svg\+xml)/i.test(ct)) {
        shouldGzip = true;
        try {
          res.removeHeader('Content-Length');
        } catch {
          shouldGzip = false;
        }
      } else {
        shouldGzip = false;
      }
      if (!shouldGzip && chunk !== undefined && chunk !== null) {
        origWrite(chunk as string | Uint8Array, enc as BufferEncoding);
      }
    };

    res.write = ((chunk: unknown, encoding?: unknown, cb?: unknown): boolean => {
      if (!decided) decide(chunk, typeof encoding === 'string' ? (encoding as BufferEncoding) : undefined);
      if (shouldGzip && !res.headersSent) {
        if (chunk !== undefined && chunk !== null) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), typeof encoding === 'string' ? (encoding as BufferEncoding) : 'utf8'));
        }
        if (typeof encoding === 'function') encoding();
        if (typeof cb === 'function') cb();
        return true;
      }
      return origWrite(chunk as string | Uint8Array, encoding as BufferEncoding, cb as (() => void) | undefined);
    }) as typeof res.write;

    res.end = ((chunk?: unknown, encoding?: unknown, cb?: unknown): typeof res => {
      if (!decided) decide(chunk, typeof encoding === 'string' ? (encoding as BufferEncoding) : undefined);
      if (shouldGzip && !res.headersSent) {
        if (chunk !== undefined && chunk !== null) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), typeof encoding === 'string' ? (encoding as BufferEncoding) : 'utf8'));
        }
        const raw = Buffer.concat(chunks);
        try {
          if (raw.length >= 1024 && !res.headersSent) {
            const gz = zlib.gzipSync(raw, { level: 6 });
            res.setHeader('Content-Encoding', 'gzip');
            res.setHeader('Vary', 'Accept-Encoding');
            res.setHeader('Content-Length', String(gz.length));
            return origEnd(gz, typeof encoding === 'function' ? (encoding as () => void) : (cb as (() => void) | undefined));
          }
          if (!res.headersSent) res.setHeader('Content-Length', String(raw.length));
        } catch {
          // Fall back to sending raw uncompressed body
        }
        return origEnd(raw, typeof encoding === 'function' ? (encoding as () => void) : (cb as (() => void) | undefined));
      }
      return origEnd(chunk as string | Uint8Array, encoding as BufferEncoding, cb as (() => void) | undefined);
    }) as typeof res.end;

    next();
  });

  app.use(express.json({ limit: '64kb' }));
  app.use((err: { status?: number; type?: string }, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err && (err.type === 'entity.too.large' || err.status === 413)) {
      res.status(413).json({ ok: false, error: 'Ukuran data melebihi batas 64KB.' });
      return;
    }
    if (err && (err.type === 'entity.parse.failed' || err.status === 400)) {
      res.status(400).json({ ok: false, error: 'Format JSON tidak valid.' });
      return;
    }
    next(err);
  });

  const profileWriteBuckets = new Map<string, { start: number; count: number }>();
  const wsCountByIp = new Map<string, number>();

  function getClientIp(req: http.IncomingMessage): string {
    const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    return xf || req.socket.remoteAddress || 'unknown';
  }

  function allowProfileWrite(ip: string): boolean {
    const now = Date.now();
    const cur = profileWriteBuckets.get(ip);
    if (!cur || now - cur.start >= 60_000) {
      profileWriteBuckets.set(ip, { start: now, count: 1 });
      return true;
    }
    if (cur.count >= 20) return false;
    cur.count += 1;
    return true;
  }

  const rooms = new RoomManager(10, ROOM_SNAPSHOT_PATH);
  const profileStore = new ProfileStore(PROFILE_SNAPSHOT_PATH);
  const roomTimers = new Map<string, ReturnType<typeof setTimeout>>();
  const roomActionTimers = new Map<string, Set<ReturnType<typeof setTimeout>>>();
  const roomSockets = new Map<string, Set<ClientMeta>>();
  let saveTimer: ReturnType<typeof setTimeout> | null = null;
  const grantSecret = process.env.REWARD_HMAC_SECRET || crypto.randomBytes(24).toString('hex');

  function schedulePersist() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      rooms.saveToFile();
    }, 2500);
  }

  function signGrant(grantId: string, playerId: string): string {
    return crypto.createHmac('sha256', grantSecret).update(`${grantId}:${playerId}`).digest('hex').slice(0, 16);
  }

  function clearRoomTimer(code: string) {
    const t = roomTimers.get(code);
    if (t) {
      clearTimeout(t);
      roomTimers.delete(code);
    }
    const actSet = roomActionTimers.get(code);
    if (actSet) {
      for (const at of actSet) clearTimeout(at);
      actSet.clear();
      roomActionTimers.delete(code);
    }
  }

  function scheduleRoomAction(code: string, delayMs: number, fn: () => void) {
    let actSet = roomActionTimers.get(code);
    if (!actSet) {
      actSet = new Set();
      roomActionTimers.set(code, actSet);
    }
    const handle = setTimeout(() => {
      actSet?.delete(handle);
      if (actSet && actSet.size === 0) roomActionTimers.delete(code);
      fn();
    }, delayMs);
    actSet.add(handle);
  }

  function sendJson(ws: WebSocket, payload: unknown) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }

  function broadcastRoom(code: string, payload: unknown, exceptPlayerId?: string) {
    if (payload && typeof payload === 'object' && (payload as { type?: string }).type === 'room:state') {
      schedulePersist();
    }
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

  app.get('/api/rooms/public', (_req, res) => {
    res.json({ rooms: rooms.listPublicRooms() });
  });

  app.get('/api/analytics/cohort', (_req, res) => {
    res.json({ ok: true, cohort: profileStore.getCohortSummary() });
  });

  app.get('/api/profile/:key', (req, res) => {
    const key = sanitizeProfileKey(req.params.key);
    if (!key) {
      res.status(400).json({ ok: false, error: 'Kode profil tidak valid.' });
      return;
    }
    const rec = profileStore.get(key);
    if (!rec) {
      res.status(404).json({ ok: false, error: 'Profil cloud belum tersimpan untuk NIM ini.' });
      return;
    }
    res.json({ ok: true, profile: rec });
  });

  app.post('/api/profile/:key', (req, res) => {
    const ip = getClientIp(req);
    if (!allowProfileWrite(ip)) {
      res.status(429).json({ ok: false, error: 'Terlalu banyak penyimpanan profil. Tunggu sebentar lalu coba lagi.' });
      return;
    }
    const saved = profileStore.save(req.params.key, req.body || {}, 'async');
    if (!saved.ok) {
      res.status(400).json({ ok: false, error: saved.error || 'Gagal menyimpan profil.' });
      return;
    }
    res.json({ ok: true, updatedAt: saved.record?.updatedAt, cohort: profileStore.getCohortSummary() });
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
      title: room.config.roomTitle,
      visibility: room.config.visibility,
      playerCount: room.players.size,
      maxPlayers: room.maxPlayers,
      courseId: room.config.courseId,
      courseLabel: COURSE_LABELS[room.config.courseId] || room.config.courseId,
      phase: room.phase,
    });
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint API tidak ditemukan.' });
  });

  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {
      setHeaders: (res, filePath) => {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (/\.(html|webmanifest)$/i.test(filePath) || filePath.endsWith(`${path.sep}sw.js`)) {
          res.setHeader('Cache-Control', 'no-cache');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=86400');
        }
      },
    }));
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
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
  const wss = new WebSocketServer({
    server,
    path: '/ws',
    maxPayload: 8192,
    verifyClient: (info, done) => {
      if (allowedOrigins.length > 0) {
        const origin = String(info.origin || '');
        if (!origin || !allowedOrigins.includes(origin)) {
          done(false, 403, 'Origin tidak diizinkan');
          return;
        }
      }
      const ip = getClientIp(info.req);
      const curConns = wsCountByIp.get(ip) || 0;
      if (curConns >= 12) {
        done(false, 429, 'Terlalu banyak koneksi WebSocket aktif');
        return;
      }
      done(true);
    },
  });

  const clientMetaMap = new WeakMap<WebSocket, ClientMeta>();

  wss.on('connection', (ws, req) => {
    const ip = getClientIp(req);
    wsCountByIp.set(ip, (wsCountByIp.get(ip) || 0) + 1);
    ws.once('close', () => {
      const nextCnt = (wsCountByIp.get(ip) || 1) - 1;
      if (nextCnt <= 0) wsCountByIp.delete(ip);
      else wsCountByIp.set(ip, nextCnt);
    });
    const meta: ClientMeta = {
      ws,
      roomCode: null,
      playerId: null,
      alive: true,
      lastMoveAt: 0,
      chatWinStart: 0,
      chatWinCount: 0,
    };
    clientMetaMap.set(ws, meta);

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
      if (t === 'net:ping') {
        sendJson(ws, {
          type: 'net:pong',
          ts: typeof msg.ts === 'number' && Number.isFinite(msg.ts) ? msg.ts : Date.now(),
          serverNow: Date.now(),
        });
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
          visibility: msg.visibility,
          roomTitle: msg.roomTitle,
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

      if (t === 'room:join_public') {
        if (meta.roomCode && meta.playerId) {
          const prevCode = meta.roomCode;
          const left = rooms.disconnectOrLeave(prevCode, meta.playerId, true);
          detachClientFromSocketMap(meta);
          if (left.room) broadcastRoom(prevCode, { type: 'room:state', snapshot: rooms.toPublicSnapshot(left.room) });
          else clearRoomTimer(prevCode);
        }
        const hub = rooms.joinOrCreatePublicHub({
          name: msg.name,
          nim: msg.nim,
          avatar: msg.avatar,
          courseId: msg.courseId,
        });
        attachClientToRoom(meta, hub.room.code, hub.player.id);
        const snap = rooms.toPublicSnapshot(hub.room);
        sendJson(ws, {
          type: 'room:joined',
          playerId: hub.player.id,
          token: hub.player.token,
          rejoined: false,
          createdPublic: hub.created,
          snapshot: snap,
        });
        broadcastRoom(hub.room.code, { type: 'room:state', snapshot: snap }, hub.player.id);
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
        const roomBefore = rooms.rooms.get(code);
        const hadPassengerIds: string[] = [];
        if (roomBefore) {
          roomBefore.players.forEach((other) => {
            if (other.passengerOf === pid) hadPassengerIds.push(other.id);
          });
        }
        const updated = rooms.updatePosition(code, pid, {
          x: msg.x,
          y: msg.y,
          z: msg.z,
          vy: msg.vy,
          grounded: typeof msg.grounded === 'boolean' ? msg.grounded : undefined,
          face: msg.face,
          zone: msg.zone,
          building: msg.building,
          activity: msg.activity,
          sitting: typeof msg.sitting === 'boolean' ? msg.sitting : undefined,
          vehicle: typeof msg.vehicle === 'string' ? msg.vehicle : undefined,
          warp: msg.warp === true,
        });
        if (updated) {
          broadcastRoom(
            code,
            {
              type: 'player:moved',
              playerId: pid,
              x: updated.x,
              y: updated.y,
              z: updated.z,
              vy: updated.vy,
              grounded: updated.grounded,
              face: updated.face,
              zone: updated.zone,
              building: updated.building,
              activity: updated.activity,
              sitting: updated.sitting,
              vehicle: updated.vehicle,
              passengerOf: updated.passengerOf,
            },
            pid,
          );
          if (hadPassengerIds.length > 0 && roomBefore) {
            for (const passId of hadPassengerIds) {
              const pass = roomBefore.players.get(passId);
              if (!pass) continue;
              broadcastRoom(
                code,
                {
                  type: 'player:moved',
                  playerId: pass.id,
                  x: pass.x,
                  y: pass.y,
                  z: pass.z,
                  vy: pass.vy,
                  grounded: pass.grounded,
                  face: pass.face,
                  zone: pass.zone,
                  building: pass.building,
                  activity: pass.activity,
                  sitting: pass.sitting,
                  vehicle: pass.vehicle,
                  passengerOf: pass.passengerOf,
                },
                pid,
              );
            }
          }
        }
        return;
      }

      if (t === 'vehicle:board') {
        const driverId = typeof msg.driverId === 'string' ? msg.driverId : '';
        const res = rooms.boardVehicle(code, pid, driverId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'vehicle:leave_ride') {
        const res = rooms.leaveVehicleRide(code, pid);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'player:sit') {
        const updated = rooms.setSitting(code, pid, !!msg.sitting, {
          x: msg.x,
          y: msg.y,
          z: msg.z,
          face: msg.face,
          activity: msg.activity,
        });
        if (updated) {
          broadcastRoom(code, {
            type: 'player:moved',
            playerId: pid,
            x: updated.x,
            y: updated.y,
            z: updated.z,
            vy: updated.vy,
            grounded: updated.grounded,
            face: updated.face,
            zone: updated.zone,
            building: updated.building,
            activity: updated.activity,
            sitting: updated.sitting,
            vehicle: updated.vehicle,
            passengerOf: updated.passengerOf,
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
            y: updated.y,
            z: updated.z,
            vy: updated.vy,
            grounded: updated.grounded,
            face: updated.face,
            zone: updated.zone,
            building: updated.building,
            activity: updated.activity,
            sitting: updated.sitting,
            vehicle: updated.vehicle,
            passengerOf: updated.passengerOf,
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
        scheduleRoomAction(code, 25500, () => {
          const rNow = rooms.rooms.get(code);
          if (!rNow || !rNow.activeDuel || rNow.activeDuel.id !== duelId || rNow.activeDuel.finished) return;
          if (rooms.finalizeDuel(rNow, rNow.activeDuel)) {
            broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(rNow) });
          }
        });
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
        scheduleRoomAction(code, dur, () => {
          const rNow = rooms.rooms.get(code);
          if (!rNow || !rNow.activeMiniGame || rNow.activeMiniGame.id !== mgId || rNow.activeMiniGame.finished) return;
          if (rooms.finalizeMiniGame(rNow, rNow.activeMiniGame)) {
            broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(rNow) });
          }
        });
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
        const prevRoom = rooms.rooms.get(code);
        const prevStudyId = prevRoom?.activeStudy?.id || '';
        const prevStudyCourse = prevRoom?.activeStudy?.courseId || '';
        const prevPhase = prevRoom?.activeStudy?.phase || '';
        const res = rooms.nextStudyStep(code, pid, typeof msg.studyId === 'string' ? msg.studyId : '', action);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        if (res.room.activeStudy && res.room.activeStudy.phase === 'summary' && prevPhase !== 'summary') {
          const hasMentor = [...res.room.players.values()].some((p) => p.connected && p.isMentor);
          const grantId = `study:${prevStudyId}`;
          if (rooms.recordRewardGrant(code, grantId, 'study')) {
            const set = roomSockets.get(code);
            if (set) {
              for (const c of set) {
                if (c.playerId && c.ws.readyState === WebSocket.OPEN) {
                  sendJson(c.ws, {
                    type: 'reward:grant',
                    grantId,
                    signature: signGrant(grantId, c.playerId),
                    source: 'study',
                    moneyGain: hasMentor ? 15000 : 8000,
                    kompenMinusMin: hasMentor ? 10 : 5,
                    courseIds: prevStudyCourse ? [prevStudyCourse] : [],
                  });
                }
              }
            }
          }
        }
        return;
      }

      if (t === 'mentor:toggle') {
        const res = rooms.setMentorStatus(code, pid, !!msg.isMentor, msg.courses);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'project:start') {
        const res = rooms.startGroupProject(code, pid, msg.templateId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'project:claim_role') {
        const res = rooms.claimProjectRole(code, pid, msg.role);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'project:submit') {
        const res = rooms.submitProjectRoleAnswer(
          code,
          pid,
          typeof msg.projectId === 'string' ? msg.projectId : '',
          msg.role,
          msg.answer,
        );
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        sendJson(ws, {
          type: 'project:result',
          projectId: res.project.id,
          role: msg.role,
          correct: res.correct,
          justFinished: res.justFinished,
          correctDisplay: res.correctDisplay,
          explanation: res.explanation,
        });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'project:claim_reward') {
        const projectId = typeof msg.projectId === 'string' ? msg.projectId : '';
        const res = rooms.claimProjectReward(code, pid, projectId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        const grantId = `${res.room.activeProject?.rewardGrantId || `project:${projectId}`}:${pid}`;
        rooms.recordRewardGrant(code, grantId, 'project');
        sendJson(ws, {
          type: 'reward:grant',
          grantId,
          signature: signGrant(grantId, pid),
          source: 'project',
          moneyGain: res.moneyGain,
          kompenMinusMin: res.kompenMinusMin,
          courseIds: res.courseIds,
        });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'relay:start') {
        const res = rooms.startRelayEvent(code, pid, msg.templateId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'relay:checkpoint') {
        if (typeof msg.x === 'number' && typeof msg.z === 'number') {
          rooms.updatePosition(code, pid, { x: msg.x, z: msg.z, warp: false });
        }
        const roomNow = rooms.rooms.get(code);
        const plNow = roomNow?.players.get(pid);
        const res = rooms.reachRelayCheckpoint(
          code,
          pid,
          typeof msg.relayId === 'string' ? msg.relayId : '',
          plNow ? plNow.x : 0,
          plNow ? plNow.z : 0,
        );
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'relay:claim_reward') {
        const relayId = typeof msg.relayId === 'string' ? msg.relayId : '';
        const res = rooms.claimRelayReward(code, pid, relayId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        const grantId = `${res.room.activeRelay?.rewardGrantId || `relay:${relayId}`}:${pid}`;
        rooms.recordRewardGrant(code, grantId, 'relay');
        sendJson(ws, {
          type: 'reward:grant',
          grantId,
          signature: signGrant(grantId, pid),
          source: 'relay',
          moneyGain: res.moneyGain,
          energyGain: res.energyGain,
        });
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'boost:kopma_treat') {
        const res = rooms.triggerKopmaTreat(code, pid);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(res.room) });
        return;
      }

      if (t === 'boost:claim') {
        const boostId = typeof msg.boostId === 'string' ? msg.boostId : '';
        const res = rooms.claimRoomBoost(code, pid, boostId);
        if (!res.ok) {
          sendJson(ws, { type: 'room:error', message: res.error });
          return;
        }
        const grantId = `boost:${boostId}:${pid}`;
        rooms.recordRewardGrant(code, grantId, 'boost');
        sendJson(ws, {
          type: 'reward:grant',
          grantId,
          signature: signGrant(grantId, pid),
          source: 'boost',
          energyGain: res.energyGain,
        });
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
        if (res.correct && !res.alreadySolved) {
          const hasMentor = [...res.room.players.values()].some((p) => p.connected && p.isMentor);
          const grantId = `wq-mentor:${qstId}:${pid}`;
          if (hasMentor && rooms.recordRewardGrant(code, grantId, 'mentor_quest')) {
            sendJson(ws, {
              type: 'reward:grant',
              grantId,
              signature: signGrant(grantId, pid),
              source: 'mentor_quest',
              moneyGain: 10000,
              kompenMinusMin: 5,
            });
          }
        }
        if (res.correct && res.questCompleted) {
          const completedId = qstId;
          scheduleRoomAction(code, 4200, () => {
            const rNow = rooms.rooms.get(code);
            if (!rNow || !rNow.worldQuest || rNow.worldQuest.id !== completedId) return;
            const nextRes = rooms.spawnWorldQuest(code, null);
            if (nextRes.ok) {
              broadcastRoom(code, { type: 'room:state', snapshot: rooms.toPublicSnapshot(nextRes.room) });
            }
          });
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
          if (sockSet.size === 0) roomSockets.delete(code);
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
          visibility: msg.visibility,
          roomTitle: msg.roomTitle,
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
      const meta = clientMetaMap.get(ws);
      if (meta) {
        if (!meta.alive) {
          ws.terminate();
          continue;
        }
        meta.alive = false;
      }
      ws.ping();
    }
    if (rooms.pruneStaleRooms() > 0) {
      schedulePersist();
    }
  }, 30000);

  wss.on('close', () => clearInterval(heartbeat));

  const flushOnExit = () => {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    for (const c of Array.from(roomTimers.keys())) clearRoomTimer(c);
    for (const c of Array.from(roomActionTimers.keys())) clearRoomTimer(c);
    clearInterval(heartbeat);
    profileStore.flushSync();
    rooms.saveToFile();
  };
  process.once('SIGINT', () => {
    flushOnExit();
    process.exit(0);
  });
  process.once('SIGTERM', () => {
    flushOnExit();
    process.exit(0);
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Kampus Quest server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
