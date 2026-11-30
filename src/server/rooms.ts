import crypto from 'node:crypto';
import {
  CASE_BANK,
  COURSE_LABELS,
  evaluateCaseAnswer,
  toPublicCaseQuestion,
  type CaseQuestion,
  type PublicCaseQuestion,
} from './cases.ts';

export type RoomPhase = 'lobby' | 'question' | 'reveal' | 'finished';
export type AvatarGender = 'male' | 'female';
export type AvatarStyle =
  | 'short'
  | 'fade'
  | 'parted'
  | 'wavy'
  | 'ponytail'
  | 'bun'
  | 'hijab_navy'
  | 'hijab_orange'
  | 'hijab_teal';
export type PlayerInteractKind =
  | 'highfive'
  | 'study_invite'
  | 'couple_request'
  | 'couple_accept'
  | 'couple_break'
  | 'flower'
  | 'hug'
  | 'love'
  | 'couple_sit';
export type PlayerEmote = 'wave' | 'cheer' | 'dance' | 'clap' | 'study' | 'coffee' | 'sit' | 'love' | 'flower';
export type MiniGameKind = 'basket' | 'kantin' | 'typing' | 'futsal';

export interface PlayerAvatar {
  style: AvatarStyle;
  bag: number;
  glasses: boolean;
  gender?: AvatarGender;
  skin?: number;
  hairColor?: number;
  outfit?: string;
  acc?: string;
}

export interface RoomPlayer {
  id: string;
  token: string;
  name: string;
  nim: string;
  color: string;
  avatar: PlayerAvatar;
  isHost: boolean;
  ready: boolean;
  connected: boolean;
  x: number;
  z: number;
  face: number;
  zone: string;
  building: string;
  activity: string;
  sitting: boolean;
  vehicle: string;
  partnerId: string | null;
  coupleHearts: number;
  emote: string;
  emoteAt: number;
  score: number;
  streak: number;
  lastGain: number;
  lastCorrect: boolean | null;
  joinedAt: number;
}

export interface PublicPlayer {
  id: string;
  name: string;
  nim: string;
  color: string;
  avatar: PlayerAvatar;
  isHost: boolean;
  ready: boolean;
  connected: boolean;
  x: number;
  z: number;
  face: number;
  zone: string;
  building: string;
  activity: string;
  sitting: boolean;
  vehicle: string;
  partnerId: string | null;
  coupleHearts: number;
  emote: string;
  score: number;
  streak: number;
  lastGain: number;
  lastCorrect: boolean | null;
  answered: boolean;
}

export interface ChatMessage {
  id: string;
  playerId: string;
  name: string;
  color: string;
  text: string;
  kind: 'chat' | 'emote' | 'system';
  ts: number;
}

export interface WorldPing {
  id: string;
  playerId: string;
  playerName: string;
  color: string;
  x: number;
  z: number;
  zone: string;
  building: string;
  label: string;
  ts: number;
  expiresAt: number;
}

export interface WorldQuest {
  id: string;
  landmark: string;
  x: number;
  z: number;
  courseId: string;
  courseLabel: string;
  question: CaseQuestion;
  solvedBy: string[];
  completed: boolean;
  createdAt: number;
}

export interface PublicWorldQuest {
  id: string;
  landmark: string;
  x: number;
  z: number;
  courseId: string;
  courseLabel: string;
  question: PublicCaseQuestion;
  solvedBy: string[];
  completed: boolean;
}

export interface ActiveDuel {
  id: string;
  challengerId: string;
  challengerName: string;
  opponentId: string;
  opponentName: string;
  courseId: string;
  courseLabel: string;
  question: CaseQuestion;
  startedAt: number;
  deadlineAt: number;
  answers: Record<string, { correct: boolean; at: number }>;
  finished: boolean;
  winnerId: string | null;
  summary: string;
}

export interface PublicActiveDuel {
  id: string;
  challengerId: string;
  challengerName: string;
  opponentId: string;
  opponentName: string;
  courseId: string;
  courseLabel: string;
  question: PublicCaseQuestion;
  deadlineAt: number;
  answeredIds: string[];
  finished: boolean;
  winnerId: string | null;
  summary: string;
  correctDisplay?: string;
  explanation?: string;
}

export interface MiniGameParticipant {
  id: string;
  name: string;
  color: string;
  score: number;
  progress: number;
  done: boolean;
  updatedAt: number;
}

export interface ActiveMiniGame {
  id: string;
  kind: MiniGameKind;
  title: string;
  hostId: string;
  hostName: string;
  targetId: string | null;
  seed: number;
  durationMs: number;
  startedAt: number;
  deadlineAt: number;
  participants: Record<string, MiniGameParticipant>;
  finished: boolean;
  winnerId: string | null;
  summary: string;
}

export interface PublicMiniGame {
  id: string;
  kind: MiniGameKind;
  title: string;
  hostId: string;
  hostName: string;
  targetId: string | null;
  seed: number;
  durationMs: number;
  deadlineAt: number;
  participants: MiniGameParticipant[];
  finished: boolean;
  winnerId: string | null;
  summary: string;
}

export interface ActiveStudy {
  id: string;
  courseId: string;
  courseLabel: string;
  starterId: string;
  starterName: string;
  questions: CaseQuestion[];
  stepIdx: number;
  phase: 'answer' | 'discuss' | 'summary';
  answers: Record<string, { playerId: string; name: string; color: string; correct: boolean; at: number }>;
  teamScore: number;
  correctCount: number;
  startedAt: number;
  updatedAt: number;
}

export interface PublicStudy {
  id: string;
  courseId: string;
  courseLabel: string;
  starterId: string;
  starterName: string;
  stepIdx: number;
  totalSteps: number;
  phase: 'answer' | 'discuss' | 'summary';
  question: PublicCaseQuestion | null;
  answers: Array<{ playerId: string; name: string; color: string; correct: boolean }>;
  teamScore: number;
  correctCount: number;
  correctDisplay?: string;
  explanation?: string;
}

export interface RoomConfig {
  courseId: string;
  roundCount: number;
  roundSec: number;
}

export interface GameRoom {
  code: string;
  createdAt: number;
  updatedAt: number;
  maxPlayers: number;
  phase: RoomPhase;
  config: RoomConfig;
  players: Map<string, RoomPlayer>;
  chat: ChatMessage[];
  questions: CaseQuestion[];
  roundIdx: number;
  roundDeadline: number;
  roundAnswers: Map<string, { correct: boolean; gain: number; answer: unknown; ts: number }>;
  lastReveal: {
    questionId: string;
    correctDisplay: string;
    explanation: string;
    results: Array<{ playerId: string; name: string; correct: boolean; gain: number; score: number }>;
  } | null;
  pings: WorldPing[];
  worldQuest: WorldQuest | null;
  worldQuestCount: number;
  activeDuel: ActiveDuel | null;
  activeMiniGame: ActiveMiniGame | null;
  activeStudy: ActiveStudy | null;
  interactCooldowns: Map<string, number>;
}

export interface PublicRoomSnapshot {
  code: string;
  maxPlayers: number;
  phase: RoomPhase;
  config: RoomConfig;
  courseLabel: string;
  players: PublicPlayer[];
  chat: ChatMessage[];
  roundIdx: number;
  totalRounds: number;
  roundDeadline: number;
  answeredCount: number;
  question: PublicCaseQuestion | null;
  reveal: GameRoom['lastReveal'];
  pings: WorldPing[];
  worldQuest: PublicWorldQuest | null;
  worldQuestCount: number;
  activeDuel: PublicActiveDuel | null;
  activeMiniGame: PublicMiniGame | null;
  activeStudy: PublicStudy | null;
}

export const ROOM_COLORS = [
  '#2563eb',
  '#0d9488',
  '#ea580c',
  '#9333ea',
  '#db2777',
  '#16a34a',
  '#ca8a04',
  '#0284c7',
  '#dc2626',
  '#4f46e5',
];

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function sanitizeRoomCode(raw: unknown): string {
  return String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8);
}

export function sanitizeText(raw: unknown, maxLen: number, fallback = ''): string {
  const cleaned = String(raw ?? '')
    .replace(/[\u0000-\u001f\u007f<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned || fallback;
}

const VALID_AVATAR_STYLES: ReadonlySet<AvatarStyle> = new Set([
  'short',
  'fade',
  'parted',
  'wavy',
  'ponytail',
  'bun',
  'hijab_navy',
  'hijab_orange',
  'hijab_teal',
]);

export const EMOTE_LABELS: Record<PlayerEmote, string> = {
  wave: '👋 Halo!',
  cheer: '🙌 Semangat!',
  dance: '💃 Joget!',
  clap: '👏 Keren!',
  study: '📚 Belajar',
  coffee: '☕ Ngopi',
  sit: '🪑 Santai',
  love: '❤️ Sayang!',
  flower: '💐 Bunga!',
};

export function sanitizeBuildingId(raw: unknown): string {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9:_-]/g, '')
    .slice(0, 32);
}

export const WORLD_QUEST_ZONES: Array<{ landmark: string; x: number; z: number; courses: string[] }> = [
  { landmark: 'Gedung AA · Kantor Pusat & BAAK', x: 0, z: -4.4, courses: ['civ', 'sdm', 'lap'] },
  { landmark: 'Bundaran Plaza Polinema', x: 0, z: 21.2, courses: ['capstone', 'pri', 'eth'] },
  { landmark: 'Koridor Lab Komputer Blok AE', x: 0, z: -27.5, courses: ['web', 'tax', 'lap'] },
  { landmark: 'Pelataran Graha Polinema', x: -24.5, z: 14, courses: ['evt', 'pri', 'eng'] },
  { landmark: 'Masjid Raya An-Nur Polinema', x: -16.5, z: 36.5, courses: ['eth', 'civ', 'pri'] },
  { landmark: 'Kantin & Kopma Polinema', x: 18, z: 32.2, courses: ['rit', 'mkt', 'man'] },
  { landmark: 'Koridor Gedung AB', x: -22, z: -3.5, courses: ['civ', 'eth', 'eng'] },
  { landmark: 'Studio Gedung AC', x: 24, z: 14.5, courses: ['mkt', 'rit', 'evt'] },
  { landmark: 'Pos Satpam · Gerbang Polinema', x: -10.2, z: 44.0, courses: ['civ', 'eth', 'pri'] },
  { landmark: 'Halte Kampus · Jl. Soekarno-Hatta', x: 11.8, z: 45.2, courses: ['mkt', 'rit', 'eng'] },
  { landmark: 'Graha Pustaka · Perpustakaan Pusat', x: -24, z: -50, courses: ['lap', 'web', 'eng'] },
  { landmark: 'Danau Ekosistem & Jembatan Cinta', x: 20, z: -58, courses: ['eth', 'evt', 'pri'] },
  { landmark: 'Polinema Sport Center · Lapangan Futsal', x: -64, z: -12, courses: ['sdm', 'man', 'pri'] },
  { landmark: 'Gedung BIZHUB · Inkubator Bisnis', x: 64, z: -6, courses: ['rit', 'mkt', 'capstone'] },
  { landmark: 'Student Center & Kafe Taman Timur', x: 64, z: 24, courses: ['evt', 'mkt', 'tax'] },
  { landmark: 'Pasar Malam Raya · Zona Wisata Selatan', x: -185, z: 165, courses: ['mkt', 'rit', 'lap'] },
  { landmark: 'Polinema Safari Zoo · Konservasi Satwa', x: 185, z: 165, courses: ['eth', 'evt', 'pri'] },
  { landmark: 'Museum Sejarah & Sains Malang', x: -215, z: -135, courses: ['civ', 'web', 'lap'] },
  { landmark: 'Mal Dinoyo & Pasar Tradisional', x: 215, z: -135, courses: ['rit', 'tax', 'man'] },
  { landmark: 'Pantai Tropis Selatan · Kafe Pesisir', x: 0, z: 265, courses: ['eng', 'man', 'evt'] },
  { landmark: 'Pegunungan Arjuno · Taman Alam Utara', x: 0, z: -245, courses: ['evt', 'sdm', 'pri'] },
];

const VALID_OUTFITS = new Set(['almamater', 'casual', 'blazer', 'varsity']);
const VALID_ACCS = new Set(['none', 'ribbon', 'cat_ears', 'beret', 'headphone']);

export function sanitizeAvatar(raw: unknown): PlayerAvatar {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const styleRaw = typeof obj.style === 'string' ? (obj.style as AvatarStyle) : 'short';
  const style: AvatarStyle = VALID_AVATAR_STYLES.has(styleRaw) ? styleRaw : 'short';
  const bagNum = Number(obj.bag);
  const bag = Number.isFinite(bagNum) && bagNum >= 0 && bagNum <= 0xffffff ? Math.floor(bagNum) : 0xf97316;
  const glasses = !!obj.glasses;
  const out: PlayerAvatar = { style, bag, glasses };
  if (obj.gender === 'male' || obj.gender === 'female') out.gender = obj.gender;
  if (obj.skin != null && obj.skin !== '') {
    const skinNum = Number(obj.skin);
    if (Number.isFinite(skinNum) && skinNum >= 0 && skinNum <= 0xffffff) {
      out.skin = Math.floor(skinNum);
    }
  }
  if (obj.hairColor != null && obj.hairColor !== '') {
    const hcNum = Number(obj.hairColor);
    if (Number.isFinite(hcNum) && hcNum >= 0 && hcNum <= 0xffffff) {
      out.hairColor = Math.floor(hcNum);
    }
  }
  if (typeof obj.outfit === 'string' && VALID_OUTFITS.has(obj.outfit)) {
    out.outfit = obj.outfit;
  }
  if (typeof obj.acc === 'string' && VALID_ACCS.has(obj.acc)) {
    out.acc = obj.acc;
  }
  return out;
}

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function shuffleArr<T>(arr: T[], rng: () => number): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export class RoomManager {
  rooms: Map<string, GameRoom>;
  maxPlayersPerRoom: number;

  constructor(maxPlayersPerRoom = 10) {
    this.rooms = new Map();
    this.maxPlayersPerRoom = maxPlayersPerRoom;
  }

  private generateCode(rng: () => number = Math.random): string {
    for (let attempt = 0; attempt < 30; attempt++) {
      let code = '';
      for (let i = 0; i < 6; i++) {
        code += CODE_CHARS[Math.floor(rng() * CODE_CHARS.length)];
      }
      if (!this.rooms.has(code)) return code;
    }
    return crypto.randomBytes(3).toString('hex').toUpperCase();
  }

  private pushSystemChat(room: GameRoom, text: string, now = Date.now()): void {
    room.chat.push({
      id: crypto.randomUUID(),
      playerId: 'system',
      name: 'Sistem Ruang',
      color: '#0e8f9c',
      text: sanitizeText(text, 180),
      kind: 'system',
      ts: now,
    });
    if (room.chat.length > 40) room.chat.shift();
  }

  createRoom(
    opts: { name?: unknown; nim?: unknown; courseId?: unknown; roundCount?: unknown; roundSec?: unknown; avatar?: unknown },
    now = Date.now(),
    rng: () => number = Math.random,
  ): { room: GameRoom; player: RoomPlayer } {
    const code = this.generateCode(rng);
    const courseId =
      typeof opts.courseId === 'string' && CASE_BANK[opts.courseId] ? opts.courseId : 'tax';
    const roundCount = Math.round(clamp(Number(opts.roundCount ?? 5), 3, 10));
    const roundSec = Math.round(clamp(Number(opts.roundSec ?? 30), 15, 60));

    const playerId = crypto.randomUUID();
    const token = crypto.randomBytes(16).toString('hex');
    const name = sanitizeText(opts.name, 32, 'Mahasiswa 1');
    const nim = sanitizeText(opts.nim, 28, '');
    const avatar = sanitizeAvatar(opts.avatar);

    const host: RoomPlayer = {
      id: playerId,
      token,
      name,
      nim,
      color: ROOM_COLORS[0],
      avatar,
      isHost: true,
      ready: true,
      connected: true,
      x: 0,
      z: 48.2,
      face: Math.PI,
      zone: 'Gerbang Utama · Jl. Soekarno-Hatta',
      building: '',
      activity: 'Jelajah Kampus',
      sitting: false,
      vehicle: 'walk',
      partnerId: null,
      coupleHearts: 0,
      emote: '',
      emoteAt: 0,
      score: 0,
      streak: 0,
      lastGain: 0,
      lastCorrect: null,
      joinedAt: now,
    };

    const room: GameRoom = {
      code,
      createdAt: now,
      updatedAt: now,
      maxPlayers: this.maxPlayersPerRoom,
      phase: 'lobby',
      config: { courseId, roundCount, roundSec },
      players: new Map([[playerId, host]]),
      chat: [],
      questions: [],
      roundIdx: 0,
      roundDeadline: 0,
      roundAnswers: new Map(),
      lastReveal: null,
      pings: [],
      worldQuest: null,
      worldQuestCount: 0,
      activeDuel: null,
      activeMiniGame: null,
      activeStudy: null,
      interactCooldowns: new Map(),
    };

    this.pushSystemChat(room, `${name} membuat ruang belajar #${code}.`, now);
    this.rooms.set(code, room);
    this.spawnWorldQuest(code, null, now, rng);
    return { room, player: host };
  }

  joinRoom(
    rawCode: unknown,
    opts: { name?: unknown; nim?: unknown; playerId?: unknown; token?: unknown; avatar?: unknown },
    now = Date.now(),
  ): { ok: true; room: GameRoom; player: RoomPlayer; rejoined: boolean } | { ok: false; error: string } {
    const code = sanitizeRoomCode(rawCode);
    if (code.length < 4) {
      return { ok: false, error: 'Kode ruang tidak valid. Masukkan minimal 4 karakter.' };
    }
    const room = this.rooms.get(code);
    if (!room) {
      return { ok: false, error: `Ruang dengan kode #${code} tidak ditemukan.` };
    }

    // Idempotent reconnect if matching playerId + token
    if (typeof opts.playerId === 'string' && typeof opts.token === 'string') {
      const existing = room.players.get(opts.playerId);
      if (existing && existing.token === opts.token) {
        existing.connected = true;
        if (opts.name) existing.name = sanitizeText(opts.name, 32, existing.name);
        if (opts.nim !== undefined) existing.nim = sanitizeText(opts.nim, 28, existing.nim);
        if (opts.avatar !== undefined) existing.avatar = sanitizeAvatar(opts.avatar);
        room.updatedAt = now;
        return { ok: true, room, player: existing, rejoined: true };
      }
    }

    if (room.players.size >= room.maxPlayers) {
      return { ok: false, error: `Ruang #${code} sudah penuh (maksimal ${room.maxPlayers} mahasiswa).` };
    }

    const idx = room.players.size;
    const playerId = crypto.randomUUID();
    const token = crypto.randomBytes(16).toString('hex');
    const name = sanitizeText(opts.name, 32, `Mahasiswa ${idx + 1}`);
    const nim = sanitizeText(opts.nim, 28, '');
    const avatar = sanitizeAvatar(opts.avatar);

    // Offset initial spawn slightly beside Gerbang Polinema so >2 avatars never overlap Host at x=0
    const xOffsets = [2.0, -2.0, 3.6, -3.6, 5.0, -5.0, 2.0, -2.0, 3.6];
    const spreadX = xOffsets[(idx - 1) % xOffsets.length] ?? 2.0;
    const spreadZ = 48.2 + Math.floor((idx - 1) / 4) * 1.4;

    const player: RoomPlayer = {
      id: playerId,
      token,
      name,
      nim,
      color: ROOM_COLORS[idx % ROOM_COLORS.length],
      avatar,
      isHost: false,
      ready: false,
      connected: true,
      x: spreadX,
      z: spreadZ,
      face: Math.PI,
      zone: 'Gerbang Utama · Jl. Soekarno-Hatta',
      building: '',
      activity: 'Jelajah Kampus',
      sitting: false,
      vehicle: 'walk',
      partnerId: null,
      coupleHearts: 0,
      emote: '',
      emoteAt: 0,
      score: 0,
      streak: 0,
      lastGain: 0,
      lastCorrect: null,
      joinedAt: now,
    };

    room.players.set(playerId, player);
    room.updatedAt = now;
    this.pushSystemChat(room, `${name} bergabung ke ruang (${room.players.size} pemain).`, now);
    return { ok: true, room, player, rejoined: false };
  }

  disconnectOrLeave(
    rawCode: unknown,
    playerId: string,
    removeCompletely: boolean,
    now = Date.now(),
  ): { room: GameRoom | null; hostTransferredTo: string | null } {
    const code = sanitizeRoomCode(rawCode);
    const room = this.rooms.get(code);
    if (!room) return { room: null, hostTransferredTo: null };
    const p = room.players.get(playerId);
    if (!p) return { room, hostTransferredTo: null };

    let hostTransferredTo: string | null = null;
    const wasHost = p.isHost;

    if (removeCompletely) {
      if (p.partnerId) {
        const partner = room.players.get(p.partnerId);
        if (partner && partner.partnerId === playerId) partner.partnerId = null;
      }
      room.players.delete(playerId);
      room.roundAnswers.delete(playerId);
      this.pushSystemChat(room, `${p.name} keluar dari ruang.`, now);
    } else {
      p.connected = false;
      p.sitting = false;
    }

    const activePlayers = [...room.players.values()].filter((x) => x.connected);
    if (room.players.size === 0 || (!removeCompletely && activePlayers.length === 0)) {
      if (room.players.size === 0) {
        this.rooms.delete(code);
        return { room: null, hostTransferredTo: null };
      }
    }

    if (wasHost && removeCompletely) {
      const nextHost = activePlayers[0] || [...room.players.values()][0];
      if (nextHost) {
        nextHost.isHost = true;
        nextHost.ready = true;
        hostTransferredTo = nextHost.id;
        this.pushSystemChat(room, `${nextHost.name} menjadi Host baru.`, now);
      }
    } else if (wasHost && !p.connected && activePlayers.length > 0) {
      p.isHost = false;
      activePlayers[0].isHost = true;
      activePlayers[0].ready = true;
      hostTransferredTo = activePlayers[0].id;
      this.pushSystemChat(room, `${activePlayers[0].name} mengambil alih peran Host.`, now);
    }

    room.updatedAt = now;
    return { room, hostTransferredTo };
  }

  updatePosition(
    rawCode: unknown,
    playerId: string,
    pos: { x?: unknown; z?: unknown; face?: unknown; zone?: unknown; building?: unknown; activity?: unknown; sitting?: unknown; vehicle?: unknown },
    now = Date.now(),
  ): RoomPlayer | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return null;
    const p = room.players.get(playerId);
    if (!p) return null;

    const prevX = p.x;
    const prevZ = p.z;
    if (typeof pos.building === 'string') {
      const nextB = sanitizeBuildingId(pos.building);
      if (nextB !== p.building) p.sitting = false;
      p.building = nextB;
    }
    const maxBound = p.building ? 980 : 320;
    const minZ = p.building ? -980 : -310;
    const maxZ = p.building ? 980 : 320;
    if (typeof pos.x === 'number') p.x = clamp(pos.x, -maxBound, maxBound);
    if (typeof pos.z === 'number') p.z = clamp(pos.z, minZ, maxZ);
    if (typeof pos.face === 'number' && Number.isFinite(pos.face)) p.face = pos.face;
    if (typeof pos.zone === 'string') p.zone = sanitizeText(pos.zone, 48, p.zone);
    if (typeof pos.activity === 'string') p.activity = sanitizeText(pos.activity, 36, p.activity);
    if (typeof pos.vehicle === 'string') {
      const v = pos.vehicle.trim().toLowerCase();
      if (['walk', 'bike', 'scooter', 'car', 'bus'].includes(v)) p.vehicle = v;
    }
    if (typeof pos.sitting === 'boolean') {
      p.sitting = pos.sitting;
    } else if (Math.hypot(p.x - prevX, p.z - prevZ) > 0.25) {
      p.sitting = false;
    }
    room.updatedAt = now;
    return p;
  }

  setSitting(
    rawCode: unknown,
    playerId: string,
    sitting: boolean,
    opts?: { x?: unknown; z?: unknown; face?: unknown; activity?: unknown },
    now = Date.now(),
  ): RoomPlayer | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return null;
    const p = room.players.get(playerId);
    if (!p) return null;
    p.sitting = !!sitting;
    const maxBound = p.building ? 980 : 320;
    const minZ = p.building ? -980 : -310;
    const maxZ = p.building ? 980 : 320;
    if (opts && typeof opts.x === 'number') p.x = clamp(opts.x, -maxBound, maxBound);
    if (opts && typeof opts.z === 'number') p.z = clamp(opts.z, minZ, maxZ);
    if (opts && typeof opts.face === 'number' && Number.isFinite(opts.face)) p.face = opts.face;
    if (opts && typeof opts.activity === 'string') p.activity = sanitizeText(opts.activity, 36, p.activity);
    room.updatedAt = now;
    return p;
  }

  setBuilding(rawCode: unknown, playerId: string, rawBuilding: unknown, rawZone?: unknown, now = Date.now()): RoomPlayer | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return null;
    const p = room.players.get(playerId);
    if (!p) return null;
    p.building = sanitizeBuildingId(rawBuilding);
    p.sitting = false;
    if (typeof rawZone === 'string') p.zone = sanitizeText(rawZone, 48, p.zone);
    room.updatedAt = now;
    return p;
  }

  triggerEmote(
    rawCode: unknown,
    playerId: string,
    rawEmote: unknown,
    now = Date.now(),
  ): { ok: true; room: GameRoom; player: RoomPlayer; emote: PlayerEmote; label: string } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const p = room.players.get(playerId);
    if (!p) return { ok: false, error: 'Pemain tidak terdaftar.' };
    const emoteRaw = String(rawEmote || '').toLowerCase() as PlayerEmote;
    const emote: PlayerEmote = Object.prototype.hasOwnProperty.call(EMOTE_LABELS, emoteRaw) ? emoteRaw : 'wave';
    p.emote = emote;
    p.emoteAt = now;
    const label = EMOTE_LABELS[emote];
    room.updatedAt = now;
    return { ok: true, room, player: p, emote, label };
  }

  startDuel(
    rawCode: unknown,
    challengerId: string,
    targetId: string,
    courseId?: unknown,
    now = Date.now(),
    rng: () => number = Math.random,
  ): { ok: true; room: GameRoom; duel: ActiveDuel } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const ch = room.players.get(challengerId);
    const op = room.players.get(targetId);
    if (!ch || !op || !op.connected) {
      return { ok: false, error: 'Lawan duel tidak ditemukan atau sedang terputus.' };
    }
    if (ch.id === op.id) {
      return { ok: false, error: 'Tidak bisa menantang diri sendiri.' };
    }
    if (room.activeDuel && !room.activeDuel.finished && now < room.activeDuel.deadlineAt) {
      return { ok: false, error: 'Sedang ada duel aktif di ruang ini. Tunggu sebentar!' };
    }

    const keys = Object.keys(CASE_BANK);
    const pickedCourse =
      typeof courseId === 'string' && CASE_BANK[courseId]
        ? courseId
        : keys[Math.floor(rng() * keys.length) % keys.length] || 'tax';
    const bank = CASE_BANK[pickedCourse] || CASE_BANK.tax;
    const mcOrInput = bank.filter((q) => q.type === 'mc' || q.type === 'input');
    const pool = mcOrInput.length ? mcOrInput : bank;
    const question = pool[Math.floor(rng() * pool.length) % pool.length] || bank[0];

    const duel: ActiveDuel = {
      id: crypto.randomUUID(),
      challengerId: ch.id,
      challengerName: ch.name,
      opponentId: op.id,
      opponentName: op.name,
      courseId: pickedCourse,
      courseLabel: COURSE_LABELS[pickedCourse] || pickedCourse,
      question,
      startedAt: now,
      deadlineAt: now + 25_000,
      answers: {},
      finished: false,
      winnerId: null,
      summary: '',
    };
    room.activeDuel = duel;
    room.updatedAt = now;
    this.pushSystemChat(room, `⚔️ ${ch.name} menantang ${op.name} Duel Kasus ${duel.courseLabel}!`, now);
    return { ok: true, room, duel };
  }

  answerDuel(
    rawCode: unknown,
    playerId: string,
    duelId: string,
    rawAnswer: unknown,
    now = Date.now(),
  ): { ok: true; room: GameRoom; duel: ActiveDuel; correct: boolean; justFinished: boolean } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room || !room.activeDuel) return { ok: false, error: 'Tidak ada duel aktif.' };
    const duel = room.activeDuel;
    if (duelId && duel.id !== duelId) return { ok: false, error: 'Duel sudah berganti.' };
    if (playerId !== duel.challengerId && playerId !== duel.opponentId) {
      return { ok: false, error: 'Kamu bukan peserta duel ini.' };
    }
    if (duel.finished) {
      return { ok: false, error: 'Duel sudah selesai.' };
    }
    if (duel.answers[playerId]) {
      return { ok: true, room, duel, correct: duel.answers[playerId].correct, justFinished: false };
    }

    const evalRes = evaluateCaseAnswer(duel.question, rawAnswer);
    duel.answers[playerId] = { correct: evalRes.correct, at: now };

    const aC = duel.answers[duel.challengerId];
    const aO = duel.answers[duel.opponentId];
    let justFinished = false;
    if ((aC && aO) || now >= duel.deadlineAt) {
      justFinished = this.finalizeDuel(room, duel, now);
    }
    room.updatedAt = now;
    return { ok: true, room, duel, correct: evalRes.correct, justFinished };
  }

  finalizeDuel(room: GameRoom, duel: ActiveDuel, now = Date.now()): boolean {
    if (duel.finished) return false;
    duel.finished = true;
    const ch = room.players.get(duel.challengerId);
    const op = room.players.get(duel.opponentId);
    const aC = duel.answers[duel.challengerId];
    const aO = duel.answers[duel.opponentId];

    if (aC?.correct && (!aO?.correct || aC.at <= aO.at)) {
      duel.winnerId = duel.challengerId;
      if (ch) ch.score += 45;
      if (op && aO) op.score += aO.correct ? 25 : 10;
      duel.summary = `🏆 ${duel.challengerName} memenangkan duel (+45 pt)!`;
    } else if (aO?.correct) {
      duel.winnerId = duel.opponentId;
      if (op) op.score += 45;
      if (ch && aC) ch.score += aC.correct ? 25 : 10;
      duel.summary = `🏆 ${duel.opponentName} memenangkan duel (+45 pt)!`;
    } else {
      duel.winnerId = null;
      if (ch && aC) ch.score += 10;
      if (op && aO) op.score += 10;
      duel.summary = '🤝 Seri! Keduanya mendapat +10 poin latihan.';
    }
    this.pushSystemChat(room, `⚔️ ${duel.summary}`, now);
    room.updatedAt = now;
    return true;
  }

  startMiniGame(
    rawCode: unknown,
    playerId: string,
    rawKind: unknown,
    targetId?: unknown,
    now = Date.now(),
    rng: () => number = Math.random,
  ): { ok: true; room: GameRoom; miniGame: ActiveMiniGame } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const starter = room.players.get(playerId);
    if (!starter) return { ok: false, error: 'Pemain tidak ditemukan di ruang ini.' };

    if (room.activeMiniGame && !room.activeMiniGame.finished && now < room.activeMiniGame.deadlineAt) {
      return { ok: false, error: 'Masih ada mini-game yang sedang berlangsung di ruang ini!' };
    }

    const kindRaw = String(rawKind || 'basket').toLowerCase();
    const kind: MiniGameKind =
      kindRaw === 'kantin' || kindRaw === 'typing' || kindRaw === 'futsal' ? kindRaw : 'basket';
    const titles: Record<MiniGameKind, string> = {
      basket: '🏀 Adu Lemparan Bebas Basket',
      kantin: '☕ Rush Order Kantin & Kopma',
      typing: '⚡ Sprint Ketik Dokumen & Excel',
      futsal: '⚽ Adu Penalti Futsal Polinema',
    };

    const tgtStr = typeof targetId === 'string' && targetId ? targetId : null;
    const tgtPlayer = tgtStr ? room.players.get(tgtStr) : null;
    if (tgtStr && (!tgtPlayer || !tgtPlayer.connected || tgtPlayer.id === starter.id)) {
      return { ok: false, error: 'Teman tantangan tidak valid atau sedang offline.' };
    }

    const participants: Record<string, MiniGameParticipant> = {};
    if (tgtPlayer) {
      participants[starter.id] = { id: starter.id, name: starter.name, color: starter.color, score: 0, progress: 0, done: false, updatedAt: now };
      participants[tgtPlayer.id] = { id: tgtPlayer.id, name: tgtPlayer.name, color: tgtPlayer.color, score: 0, progress: 0, done: false, updatedAt: now };
    } else {
      room.players.forEach((pl) => {
        if (pl.connected) {
          participants[pl.id] = { id: pl.id, name: pl.name, color: pl.color, score: 0, progress: 0, done: false, updatedAt: now };
        }
      });
    }

    const durationMs = kind === 'basket' || kind === 'futsal' ? 30_000 : 32_000;
    const mg: ActiveMiniGame = {
      id: crypto.randomUUID(),
      kind,
      title: titles[kind],
      hostId: starter.id,
      hostName: starter.name,
      targetId: tgtPlayer ? tgtPlayer.id : null,
      seed: Math.max(1, Math.floor(rng() * 999_999)),
      durationMs,
      startedAt: now,
      deadlineAt: now + durationMs,
      participants,
      finished: false,
      winnerId: null,
      summary: '',
    };
    room.activeMiniGame = mg;
    room.updatedAt = now;
    this.pushSystemChat(
      room,
      tgtPlayer
        ? `🎮 ${starter.name} mengajak ${tgtPlayer.name} bermain ${mg.title}!`
        : `🎮 ${starter.name} membuka ${mg.title} untuk semua teman di ruang!`,
      now,
    );
    return { ok: true, room, miniGame: mg };
  }

  submitMiniGameProgress(
    rawCode: unknown,
    playerId: string,
    gameId: string,
    payload: { score?: unknown; progress?: unknown; done?: unknown },
    now = Date.now(),
  ): { ok: true; room: GameRoom; miniGame: ActiveMiniGame; justFinished: boolean } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room || !room.activeMiniGame) return { ok: false, error: 'Tidak ada mini-game aktif.' };
    const mg = room.activeMiniGame;
    if (gameId && mg.id !== gameId) return { ok: false, error: 'Mini-game sudah berganti.' };
    if (mg.finished) return { ok: true, room, miniGame: mg, justFinished: false };

    const pl = room.players.get(playerId);
    if (!pl) return { ok: false, error: 'Pemain tidak terdaftar.' };
    if (!mg.participants[playerId]) {
      if (mg.targetId) return { ok: false, error: 'Mini-game ini khusus 1v1 peserta undangan.' };
      mg.participants[playerId] = { id: pl.id, name: pl.name, color: pl.color, score: 0, progress: 0, done: false, updatedAt: now };
    }

    const pt = mg.participants[playerId];
    const nextScore = Math.round(clamp(Number(payload.score ?? pt.score), 0, 1200));
    const nextProg = Math.round(clamp(Number(payload.progress ?? pt.progress), 0, 100));
    pt.score = Math.max(pt.score, nextScore);
    pt.progress = Math.max(pt.progress, nextProg);
    if (payload.done || pt.progress >= 100) pt.done = true;
    pt.updatedAt = now;

    const entries = Object.values(mg.participants);
    const allDone = entries.length > 0 && entries.every((x) => x.done);
    let justFinished = false;
    if (allDone || now >= mg.deadlineAt) {
      justFinished = this.finalizeMiniGame(room, mg, now);
    }
    room.updatedAt = now;
    return { ok: true, room, miniGame: mg, justFinished };
  }

  finalizeMiniGame(room: GameRoom, mg: ActiveMiniGame, now = Date.now()): boolean {
    if (mg.finished) return false;
    mg.finished = true;
    const sorted = Object.values(mg.participants).sort((a, b) => b.score - a.score);
    const top = sorted[0];
    const second = sorted[1];
    if (!top || top.score <= 0) {
      mg.winnerId = null;
      mg.summary = `🎮 ${mg.title} selesai! Ayo coba lagi untuk mencetak skor tertinggi.`;
    } else if (second && second.score === top.score) {
      mg.winnerId = null;
      sorted.forEach((pt) => {
        const pl = room.players.get(pt.id);
        if (pl && pt.score === top.score) pl.score += 30;
        else if (pl && pt.score > 0) pl.score += 15;
      });
      mg.summary = `🤝 Seri ${mg.title} dengan skor ${top.score}! (+30 poin Mabar)`;
    } else {
      mg.winnerId = top.id;
      sorted.forEach((pt, idx) => {
        const pl = room.players.get(pt.id);
        if (!pl) return;
        if (idx === 0) pl.score += 45;
        else if (pt.score > 0) pl.score += 20;
      });
      mg.summary = `🏆 ${top.name} menjuarai ${mg.title} (${top.score} skor, +45 pt)!`;
    }
    this.pushSystemChat(room, mg.summary, now);
    room.updatedAt = now;
    return true;
  }

  startStudySession(
    rawCode: unknown,
    playerId: string,
    rawCourseId?: unknown,
    now = Date.now(),
    rng: () => number = Math.random,
  ): { ok: true; room: GameRoom; study: ActiveStudy } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const starter = room.players.get(playerId);
    if (!starter) return { ok: false, error: 'Pemain tidak ditemukan.' };

    const courseId =
      typeof rawCourseId === 'string' && CASE_BANK[rawCourseId] ? rawCourseId : room.config.courseId || 'tax';
    const bank = CASE_BANK[courseId] || CASE_BANK.tax;
    const questions = shuffleArr(bank, rng).slice(0, Math.min(4, bank.length));

    const study: ActiveStudy = {
      id: crypto.randomUUID(),
      courseId,
      courseLabel: COURSE_LABELS[courseId] || courseId,
      starterId: starter.id,
      starterName: starter.name,
      questions,
      stepIdx: 0,
      phase: 'answer',
      answers: {},
      teamScore: 0,
      correctCount: 0,
      startedAt: now,
      updatedAt: now,
    };
    room.activeStudy = study;
    room.updatedAt = now;
    this.pushSystemChat(room, `📚 ${starter.name} membuka Belajar Bareng: ${study.courseLabel} (${questions.length} kasus)!`, now);
    return { ok: true, room, study };
  }

  answerStudyStep(
    rawCode: unknown,
    playerId: string,
    studyId: string,
    rawAnswer: unknown,
    now = Date.now(),
  ): { ok: true; room: GameRoom; study: ActiveStudy; correct: boolean } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room || !room.activeStudy) return { ok: false, error: 'Belum ada sesi Belajar Bareng aktif.' };
    const study = room.activeStudy;
    if (studyId && study.id !== studyId) return { ok: false, error: 'Sesi belajar sudah berganti.' };
    if (study.phase !== 'answer') return { ok: false, error: 'Kartu ini sedang dalam tahap pembahasan.' };
    const pl = room.players.get(playerId);
    if (!pl) return { ok: false, error: 'Pemain tidak ditemukan.' };
    if (study.answers[playerId]) {
      return { ok: true, room, study, correct: study.answers[playerId].correct };
    }

    const q = study.questions[study.stepIdx];
    if (!q) return { ok: false, error: 'Soal belajar tidak ditemukan.' };
    const evalRes = evaluateCaseAnswer(q, rawAnswer);
    study.answers[playerId] = { playerId: pl.id, name: pl.name, color: pl.color, correct: evalRes.correct, at: now };

    if (evalRes.correct) {
      const rightTeamCount = Object.values(study.answers).filter((a) => a.correct).length;
      const pts = rightTeamCount >= 2 ? 40 : 30;
      pl.score += pts;
      study.teamScore += pts;
      if (rightTeamCount === 1) study.correctCount += 1;
    }

    const connected = [...room.players.values()].filter((p) => p.connected);
    if (connected.length > 0 && connected.every((p) => !!study.answers[p.id])) {
      study.phase = 'discuss';
    }
    study.updatedAt = now;
    room.updatedAt = now;
    return { ok: true, room, study, correct: evalRes.correct };
  }

  nextStudyStep(
    rawCode: unknown,
    playerId: string,
    studyId: string,
    action: 'next' | 'reveal' | 'close' = 'next',
    now = Date.now(),
  ): { ok: true; room: GameRoom } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room || !room.activeStudy) return { ok: false, error: 'Belum ada sesi Belajar Bareng aktif.' };
    const study = room.activeStudy;
    if (studyId && study.id !== studyId) return { ok: false, error: 'Sesi belajar sudah berganti.' };
    const pl = room.players.get(playerId);
    if (!pl) return { ok: false, error: 'Pemain tidak ditemukan.' };
    if (!pl.isHost && pl.id !== study.starterId) {
      return { ok: false, error: 'Hanya Host atau pembuka sesi yang dapat melanjutkan kartu belajar.' };
    }

    if (action === 'close') {
      room.activeStudy = null;
      room.updatedAt = now;
      return { ok: true, room };
    }
    if (study.phase === 'answer') {
      study.phase = 'discuss';
      study.updatedAt = now;
      room.updatedAt = now;
      return { ok: true, room };
    }
    if (study.phase === 'discuss') {
      if (study.stepIdx + 1 >= study.questions.length) {
        study.phase = 'summary';
        this.pushSystemChat(
          room,
          `🎓 Belajar Bareng ${study.courseLabel} tuntas! Tim menguasai ${study.correctCount}/${study.questions.length} kasus (+${study.teamScore} poin).`,
          now,
        );
      } else {
        study.stepIdx += 1;
        study.phase = 'answer';
        study.answers = {};
      }
      study.updatedAt = now;
      room.updatedAt = now;
      return { ok: true, room };
    }
    room.activeStudy = null;
    room.updatedAt = now;
    return { ok: true, room };
  }

  setActivity(rawCode: unknown, playerId: string, activity: unknown, now = Date.now()): RoomPlayer | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return null;
    const p = room.players.get(playerId);
    if (!p) return null;
    p.activity = sanitizeText(activity, 36, 'Jelajah Kampus');
    room.updatedAt = now;
    return p;
  }

  setAvatar(rawCode: unknown, playerId: string, rawAvatar: unknown, now = Date.now()): RoomPlayer | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return null;
    const p = room.players.get(playerId);
    if (!p) return null;
    p.avatar = sanitizeAvatar(rawAvatar);
    room.updatedAt = now;
    return p;
  }

  interactPlayer(
    rawCode: unknown,
    fromPlayerId: string,
    targetPlayerId: string,
    kind: PlayerInteractKind,
    now = Date.now(),
  ):
    | { ok: true; room: GameRoom; from: RoomPlayer; target: RoomPlayer; kind: PlayerInteractKind; bonus: number }
    | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const from = room.players.get(fromPlayerId);
    const target = room.players.get(targetPlayerId);
    if (!from || !target || !target.connected) {
      return { ok: false, error: 'Teman tidak ditemukan atau sedang terputus.' };
    }
    if (from.id === target.id) {
      return { ok: false, error: 'Tidak dapat berinteraksi dengan diri sendiri.' };
    }

    const pairKey = [from.id, target.id].sort().join(':') + ':' + kind;
    const lastTs = room.interactCooldowns.get(pairKey) || 0;
    let bonus = 0;

    if (kind === 'couple_request') {
      if (now - lastTs < 5000) {
        return { ok: false, error: 'Undangan pasangan sudah dikirim, tunggu respons teman.' };
      }
      room.interactCooldowns.set(pairKey, now);
      this.pushSystemChat(room, `💘 ${from.name} mengajak ${target.name} menjadi pasangan kampus!`, now);
      room.updatedAt = now;
      return { ok: true, room, from, target, kind, bonus: 0 };
    }

    if (kind === 'couple_accept') {
      if (from.partnerId && from.partnerId !== target.id) {
        const oldP = room.players.get(from.partnerId);
        if (oldP) oldP.partnerId = null;
      }
      if (target.partnerId && target.partnerId !== from.id) {
        const oldT = room.players.get(target.partnerId);
        if (oldT) oldT.partnerId = null;
      }
      from.partnerId = target.id;
      target.partnerId = from.id;
      from.coupleHearts += 1;
      target.coupleHearts += 1;
      bonus = 25;
      from.score += bonus;
      target.score += bonus;
      room.interactCooldowns.set(pairKey, now);
      this.pushSystemChat(room, `💑 ${from.name} & ${target.name} resmi berpasangan di Kampus Polinema! (+${bonus} pt)`, now);
      room.updatedAt = now;
      return { ok: true, room, from, target, kind, bonus };
    }

    if (kind === 'couple_break') {
      if (from.partnerId === target.id) from.partnerId = null;
      if (target.partnerId === from.id) target.partnerId = null;
      room.interactCooldowns.set(pairKey, now);
      this.pushSystemChat(room, `🌸 ${from.name} & ${target.name} mengakhiri status pasangan.`, now);
      room.updatedAt = now;
      return { ok: true, room, from, target, kind, bonus: 0 };
    }

    if (kind === 'flower' || kind === 'hug' || kind === 'love' || kind === 'couple_sit') {
      if (now - lastTs >= 8000) {
        bonus = 15;
        from.score += bonus;
        target.score += bonus;
        from.coupleHearts += 1;
        target.coupleHearts += 1;
        room.interactCooldowns.set(pairKey, now);
      }
      if (kind === 'couple_sit') {
        from.sitting = true;
        target.sitting = true;
      }
      const actionMap: Record<'flower' | 'hug' | 'love' | 'couple_sit', string> = {
        flower: `💐 ${from.name} memberi buket bunga mawar untuk ${target.name}!`,
        hug: `🤗 ${from.name} memeluk hangat ${target.name}!`,
        love: `❤️ ${from.name} mengirim hati penuh sayang ke ${target.name}!`,
        couple_sit: `💑 ${from.name} & ${target.name} duduk santai berdua menikmati suasana Polinema!`,
      };
      this.pushSystemChat(
        room,
        `${actionMap[kind]}${bonus > 0 ? ` (+${bonus} pt & ❤️)` : ''}`,
        now,
      );
      room.updatedAt = now;
      return { ok: true, room, from, target, kind, bonus };
    }

    if (kind === 'highfive' && now - lastTs >= 15000) {
      bonus = 10;
      from.score += bonus;
      target.score += bonus;
      room.interactCooldowns.set(pairKey, now);
    } else if (kind === 'study_invite' && now - lastTs < 4000) {
      return { ok: false, error: 'Tunggu sebentar sebelum mengajak teman ini lagi.' };
    } else {
      room.interactCooldowns.set(pairKey, now);
    }

    const msgText =
      kind === 'highfive'
        ? `🤝 ${from.name} tos semangat dengan ${target.name}!${bonus > 0 ? ` (+${bonus} poin tim)` : ''}`
        : `📚 ${from.name} mengajak ${target.name} memecahkan Misi Terbuka di kampus!`;
    this.pushSystemChat(room, msgText, now);
    room.updatedAt = now;
    return { ok: true, room, from, target, kind, bonus };
  }

  addWorldPing(
    rawCode: unknown,
    playerId: string,
    opts: { x?: unknown; z?: unknown; zone?: unknown; building?: unknown; label?: unknown },
    now = Date.now(),
  ): { ok: true; room: GameRoom; ping: WorldPing } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const p = room.players.get(playerId);
    if (!p) return { ok: false, error: 'Pemain tidak terdaftar.' };

    room.pings = room.pings.filter((pg) => pg.expiresAt > now);
    const building = typeof opts.building === 'string' ? sanitizeBuildingId(opts.building) : p.building;
    const x = building ? clamp(typeof opts.x === 'number' ? opts.x : p.x, -980, 980) : clamp(typeof opts.x === 'number' ? opts.x : p.x, -320, 320);
    const z = building ? clamp(typeof opts.z === 'number' ? opts.z : p.z, -980, 980) : clamp(typeof opts.z === 'number' ? opts.z : p.z, -310, 320);
    const zone = sanitizeText(opts.zone, 44, p.zone || 'Kampus Polinema');
    const label = sanitizeText(opts.label, 48, `Kumpul di ${zone}`);

    const ping: WorldPing = {
      id: crypto.randomUUID(),
      playerId: p.id,
      playerName: p.name,
      color: p.color,
      x,
      z,
      zone,
      building,
      label,
      ts: now,
      expiresAt: now + 90_000,
    };
    room.pings = room.pings.filter((pg) => pg.playerId !== p.id);
    room.pings.push(ping);
    if (room.pings.length > 4) room.pings.shift();
    this.pushSystemChat(room, `📍 ${p.name} menandai lokasi: ${label}`, now);
    room.updatedAt = now;
    return { ok: true, room, ping };
  }

  spawnWorldQuest(
    rawCode: unknown,
    playerId: string | null,
    now = Date.now(),
    rng: () => number = Math.random,
  ): { ok: true; room: GameRoom; quest: WorldQuest } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    if (playerId !== null) {
      const p = room.players.get(playerId);
      if (!p || !p.isHost) return { ok: false, error: 'Hanya Host yang dapat mengganti Misi Terbuka.' };
    }

    const prevLandmark = room.worldQuest?.landmark;
    const candidates = WORLD_QUEST_ZONES.filter((z) => z.landmark !== prevLandmark);
    const zone = candidates[Math.floor(rng() * candidates.length) % candidates.length] || WORLD_QUEST_ZONES[0];
    const courseId = zone.courses[Math.floor(rng() * zone.courses.length) % zone.courses.length] || 'tax';
    const bank = CASE_BANK[courseId] || CASE_BANK.tax;
    const prevQId = room.worldQuest?.question.id;
    const qPool = bank.filter((q) => q.id !== prevQId);
    const question = (qPool.length ? qPool : bank)[Math.floor(rng() * (qPool.length || bank.length))] || bank[0];

    const quest: WorldQuest = {
      id: crypto.randomUUID(),
      landmark: zone.landmark,
      x: zone.x,
      z: zone.z,
      courseId,
      courseLabel: COURSE_LABELS[courseId] || courseId,
      question,
      solvedBy: [],
      completed: false,
      createdAt: now,
    };
    room.worldQuest = quest;
    room.updatedAt = now;
    if (playerId !== null) {
      this.pushSystemChat(room, `🎯 Misi Terbuka Kampus baru muncul di ${zone.landmark} (${quest.courseLabel})!`, now);
    }
    return { ok: true, room, quest };
  }

  answerWorldQuest(
    rawCode: unknown,
    playerId: string,
    rawAnswer: unknown,
    now = Date.now(),
  ):
    | {
        ok: true;
        room: GameRoom;
        correct: boolean;
        gain: number;
        alreadySolved: boolean;
        correctDisplay: string;
        explanation: string;
        questCompleted: boolean;
      }
    | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const p = room.players.get(playerId);
    if (!p) return { ok: false, error: 'Pemain tidak terdaftar di ruang ini.' };
    const qst = room.worldQuest;
    if (!qst) return { ok: false, error: 'Belum ada Misi Terbuka aktif di kampus.' };

    if (qst.solvedBy.includes(playerId)) {
      const ref = evaluateCaseAnswer(
        qst.question,
        qst.question.type === 'mc' ? qst.question.a : qst.question.type === 'input' ? qst.question.accept?.[0] : qst.question.items?.map((_, i) => i),
      );
      return {
        ok: true,
        room,
        correct: true,
        gain: 0,
        alreadySolved: true,
        correctDisplay: ref.correctDisplay,
        explanation: qst.question.e,
        questCompleted: qst.completed,
      };
    }

    const evalRes = evaluateCaseAnswer(qst.question, rawAnswer);
    let gain = 0;
    if (evalRes.correct) {
      const wasCompleted = qst.completed;
      qst.solvedBy.push(playerId);
      const isCoop = qst.solvedBy.length >= 2;
      gain = isCoop ? 100 : 80;
      p.score += gain;
      const connectedCount = Math.max(1, [...room.players.values()].filter((pl) => pl.connected).length);
      if (qst.solvedBy.length >= Math.min(2, connectedCount)) {
        qst.completed = true;
      }
      if (!wasCompleted && qst.completed) {
        room.worldQuestCount += 1;
      }
      this.pushSystemChat(
        room,
        `🎯 ${p.name} menuntaskan Misi Terbuka di ${qst.landmark} (+${gain} pt)${qst.completed ? ' — Misi Zona Selesai!' : ''}`,
        now,
      );
    }
    room.updatedAt = now;
    return {
      ok: true,
      room,
      correct: evalRes.correct,
      gain,
      alreadySolved: false,
      correctDisplay: evalRes.correctDisplay,
      explanation: qst.question.e,
      questCompleted: qst.completed,
    };
  }

  kickPlayer(
    rawCode: unknown,
    hostPlayerId: string,
    targetPlayerId: string,
    now = Date.now(),
  ): { ok: true; room: GameRoom; kickedName: string } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const host = room.players.get(hostPlayerId);
    if (!host || !host.isHost) return { ok: false, error: 'Hanya Host yang dapat mengeluarkan peserta.' };
    if (hostPlayerId === targetPlayerId) return { ok: false, error: 'Host tidak dapat mengeluarkan diri sendiri.' };
    const target = room.players.get(targetPlayerId);
    if (!target) return { ok: false, error: 'Peserta tidak ditemukan di ruang ini.' };

    const kickedName = target.name;
    if (target.partnerId) {
      const partner = room.players.get(target.partnerId);
      if (partner && partner.partnerId === targetPlayerId) partner.partnerId = null;
    }
    room.players.delete(targetPlayerId);
    room.roundAnswers.delete(targetPlayerId);
    this.pushSystemChat(room, `${kickedName} dikeluarkan dari ruang oleh Host.`, now);
    room.updatedAt = now;
    return { ok: true, room, kickedName };
  }

  addChat(
    rawCode: unknown,
    playerId: string,
    text: unknown,
    kind: 'chat' | 'emote' = 'chat',
    now = Date.now(),
  ): ChatMessage | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return null;
    const p = room.players.get(playerId);
    if (!p) return null;
    const cleaned = sanitizeText(text, 180);
    if (!cleaned) return null;

    const msg: ChatMessage = {
      id: crypto.randomUUID(),
      playerId: p.id,
      name: p.name,
      color: p.color,
      text: cleaned,
      kind,
      ts: now,
    };
    room.chat.push(msg);
    if (room.chat.length > 40) room.chat.shift();
    room.updatedAt = now;
    return msg;
  }

  setReady(rawCode: unknown, playerId: string, ready: boolean, now = Date.now()): GameRoom | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return null;
    const p = room.players.get(playerId);
    if (!p) return null;
    p.ready = !!ready;
    room.updatedAt = now;
    return room;
  }

  updateConfig(
    rawCode: unknown,
    playerId: string,
    cfg: { courseId?: unknown; roundCount?: unknown; roundSec?: unknown },
    now = Date.now(),
  ): { ok: true; room: GameRoom } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const p = room.players.get(playerId);
    if (!p || !p.isHost) return { ok: false, error: 'Hanya Host yang dapat mengubah pengaturan mata kuliah.' };
    if (room.phase !== 'lobby' && room.phase !== 'finished') {
      return { ok: false, error: 'Tunggu sesi saat ini selesai sebelum mengganti mata kuliah.' };
    }

    if (typeof cfg.courseId === 'string' && CASE_BANK[cfg.courseId]) {
      room.config.courseId = cfg.courseId;
    }
    if (cfg.roundCount !== undefined) {
      room.config.roundCount = Math.round(clamp(Number(cfg.roundCount), 3, 10));
    }
    if (cfg.roundSec !== undefined) {
      room.config.roundSec = Math.round(clamp(Number(cfg.roundSec), 15, 60));
    }
    room.updatedAt = now;
    return { ok: true, room };
  }

  startArena(
    rawCode: unknown,
    playerId: string,
    now = Date.now(),
    rng: () => number = Math.random,
  ): { ok: true; room: GameRoom } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const p = room.players.get(playerId);
    if (!p || !p.isHost) return { ok: false, error: 'Hanya Host yang dapat memulai Arena Studi Kasus.' };

    const bank = CASE_BANK[room.config.courseId] || CASE_BANK.tax;
    let pool = shuffleArr(bank, rng);
    if (pool.length < room.config.roundCount) {
      // Supplement from capstone cross-course real cases if user picks >5 rounds
      const extra = shuffleArr(CASE_BANK.capstone || [], rng).filter(
        (q) => !pool.some((x) => x.id === q.id),
      );
      pool = pool.concat(extra);
    }
    room.questions = pool.slice(0, Math.min(room.config.roundCount, pool.length));
    room.roundIdx = 0;
    room.phase = 'question';
    room.roundDeadline = now + room.config.roundSec * 1000;
    room.roundAnswers.clear();
    room.lastReveal = null;
    room.players.forEach((pl) => {
      pl.score = 0;
      pl.streak = 0;
      pl.lastGain = 0;
      pl.lastCorrect = null;
    });

    const label = COURSE_LABELS[room.config.courseId] || room.config.courseId;
    this.pushSystemChat(room, `Arena dimulai: ${label} (${room.questions.length} studi kasus nyata)!`, now);
    room.updatedAt = now;
    return { ok: true, room };
  }

  submitAnswer(
    rawCode: unknown,
    playerId: string,
    rawAnswer: unknown,
    now = Date.now(),
  ):
    | { ok: true; room: GameRoom; allAnswered: boolean; answeredCount: number; totalConnected: number }
    | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    if (room.phase !== 'question') return { ok: false, error: 'Babak jawaban sudah ditutup.' };
    const p = room.players.get(playerId);
    if (!p) return { ok: false, error: 'Pemain tidak terdaftar di ruang ini.' };
    if (room.roundAnswers.has(playerId)) {
      // Idempotent guard
      const totalConnected = [...room.players.values()].filter((x) => x.connected).length;
      return {
        ok: true,
        room,
        allAnswered: room.roundAnswers.size >= Math.max(1, totalConnected),
        answeredCount: room.roundAnswers.size,
        totalConnected,
      };
    }

    const q = room.questions[room.roundIdx];
    if (!q) return { ok: false, error: 'Soal tidak ditemukan.' };

    const { correct } = evaluateCaseAnswer(q, rawAnswer);
    let gain = 0;
    if (correct) {
      const remMs = Math.max(0, room.roundDeadline - now);
      const speedRatio = clamp(remMs / Math.max(1000, room.config.roundSec * 1000), 0, 1);
      p.streak += 1;
      const streakBonus = p.streak >= 2 ? 20 : 0;
      gain = 100 + Math.round(speedRatio * 50) + streakBonus;
      p.score += gain;
    } else {
      p.streak = 0;
    }
    p.lastGain = gain;
    p.lastCorrect = correct;

    room.roundAnswers.set(playerId, { correct, gain, answer: rawAnswer, ts: now });
    room.updatedAt = now;

    const connected = [...room.players.values()].filter((x) => x.connected);
    const allAnswered = connected.length > 0 && connected.every((pl) => room.roundAnswers.has(pl.id));
    return {
      ok: true,
      room,
      allAnswered,
      answeredCount: room.roundAnswers.size,
      totalConnected: connected.length,
    };
  }

  revealCurrentRound(rawCode: unknown, now = Date.now()): GameRoom | null {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room || room.phase !== 'question') return null;
    const q = room.questions[room.roundIdx];
    if (!q) return null;

    const { correctDisplay } = evaluateCaseAnswer(q, q.type === 'mc' ? q.a : q.type === 'input' ? q.accept?.[0] : q.items?.map((_, i) => i));
    const results: NonNullable<GameRoom['lastReveal']>['results'] = [];

    room.players.forEach((pl) => {
      const ans = room.roundAnswers.get(pl.id);
      if (!ans) {
        pl.streak = 0;
        pl.lastGain = 0;
        pl.lastCorrect = false;
        results.push({ playerId: pl.id, name: pl.name, correct: false, gain: 0, score: pl.score });
      } else {
        results.push({
          playerId: pl.id,
          name: pl.name,
          correct: ans.correct,
          gain: ans.gain,
          score: pl.score,
        });
      }
    });
    results.sort((a, b) => b.score - a.score);

    room.phase = 'reveal';
    room.lastReveal = {
      questionId: q.id,
      correctDisplay,
      explanation: q.e,
      results,
    };
    room.updatedAt = now;
    return room;
  }

  nextRound(
    rawCode: unknown,
    playerId: string | null,
    now = Date.now(),
  ): { ok: true; room: GameRoom } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    if (playerId !== null) {
      const p = room.players.get(playerId);
      if (!p || !p.isHost) return { ok: false, error: 'Hanya Host yang dapat melanjutkan kasus.' };
    }
    if (room.phase !== 'reveal') return { ok: false, error: 'Babak belum masuk tahap pembahasan.' };

    if (room.roundIdx + 1 >= room.questions.length) {
      room.phase = 'finished';
      const sorted = [...room.players.values()].sort((a, b) => b.score - a.score);
      if (sorted[0]) {
        this.pushSystemChat(room, `🏆 Arena selesai! Peringkat 1: ${sorted[0].name} (${sorted[0].score} poin).`, now);
      }
      room.updatedAt = now;
      return { ok: true, room };
    }

    room.roundIdx += 1;
    room.phase = 'question';
    room.roundDeadline = now + room.config.roundSec * 1000;
    room.roundAnswers.clear();
    room.lastReveal = null;
    room.players.forEach((pl) => {
      pl.lastGain = 0;
      pl.lastCorrect = null;
    });
    room.updatedAt = now;
    return { ok: true, room };
  }

  returnToLobby(rawCode: unknown, playerId: string, now = Date.now()): { ok: true; room: GameRoom } | { ok: false; error: string } {
    const room = this.rooms.get(sanitizeRoomCode(rawCode));
    if (!room) return { ok: false, error: 'Ruang tidak ditemukan.' };
    const p = room.players.get(playerId);
    if (!p || !p.isHost) return { ok: false, error: 'Hanya Host yang dapat kembali ke lobi ruang.' };
    room.phase = 'lobby';
    room.questions = [];
    room.roundIdx = 0;
    room.roundAnswers.clear();
    room.lastReveal = null;
    room.updatedAt = now;
    return { ok: true, room };
  }

  pruneStaleRooms(maxIdleMs = 1000 * 60 * 45, now = Date.now()): number {
    let removed = 0;
    for (const [code, room] of this.rooms.entries()) {
      const anyConnected = [...room.players.values()].some((p) => p.connected);
      if (!anyConnected && now - room.updatedAt > 1000 * 60 * 5) {
        this.rooms.delete(code);
        removed++;
      } else if (now - room.updatedAt > maxIdleMs) {
        this.rooms.delete(code);
        removed++;
      }
    }
    return removed;
  }

  toPublicSnapshot(room: GameRoom, now = Date.now()): PublicRoomSnapshot {
    const q = room.questions[room.roundIdx] || null;
    room.pings = room.pings.filter((pg) => pg.expiresAt > now);
    if (room.activeDuel && !room.activeDuel.finished && now >= room.activeDuel.deadlineAt) {
      this.finalizeDuel(room, room.activeDuel, now);
    }
    if (room.activeDuel && room.activeDuel.finished && now - room.activeDuel.deadlineAt > 18_000) {
      room.activeDuel = null;
    }
    if (room.activeMiniGame && !room.activeMiniGame.finished && now >= room.activeMiniGame.deadlineAt) {
      this.finalizeMiniGame(room, room.activeMiniGame, now);
    }
    if (room.activeMiniGame && room.activeMiniGame.finished && now - room.activeMiniGame.deadlineAt > 20_000) {
      room.activeMiniGame = null;
    }

    const players: PublicPlayer[] = [...room.players.values()]
      .map((p) => ({
        id: p.id,
        name: p.name,
        nim: p.nim,
        color: p.color,
        avatar: { ...p.avatar },
        isHost: p.isHost,
        ready: p.ready,
        connected: p.connected,
        x: p.x,
        z: p.z,
        face: p.face,
        zone: p.zone,
        building: p.building,
        activity: p.activity,
        sitting: p.sitting,
        vehicle: p.vehicle,
        partnerId: p.partnerId,
        coupleHearts: p.coupleHearts,
        emote: now - p.emoteAt < 3500 ? p.emote : '',
        score: p.score,
        streak: p.streak,
        lastGain: p.lastGain,
        lastCorrect: p.lastCorrect,
        answered: room.roundAnswers.has(p.id),
      }))
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : Number(b.isHost) - Number(a.isHost)));

    const wq = room.worldQuest
      ? {
          id: room.worldQuest.id,
          landmark: room.worldQuest.landmark,
          x: room.worldQuest.x,
          z: room.worldQuest.z,
          courseId: room.worldQuest.courseId,
          courseLabel: room.worldQuest.courseLabel,
          question: toPublicCaseQuestion(room.worldQuest.question),
          solvedBy: room.worldQuest.solvedBy.slice(),
          completed: room.worldQuest.completed,
        }
      : null;

    let activeDuel: PublicActiveDuel | null = null;
    if (room.activeDuel) {
      const d = room.activeDuel;
      const duelRef = d.finished
        ? evaluateCaseAnswer(
            d.question,
            d.question.type === 'mc'
              ? d.question.a
              : d.question.type === 'input'
                ? d.question.accept?.[0]
                : d.question.items?.map((_, i) => i),
          )
        : null;
      activeDuel = {
        id: d.id,
        challengerId: d.challengerId,
        challengerName: d.challengerName,
        opponentId: d.opponentId,
        opponentName: d.opponentName,
        courseId: d.courseId,
        courseLabel: d.courseLabel,
        question: toPublicCaseQuestion(d.question),
        deadlineAt: d.deadlineAt,
        answeredIds: Object.keys(d.answers),
        finished: d.finished,
        winnerId: d.winnerId,
        summary: d.summary,
        ...(duelRef ? { correctDisplay: duelRef.correctDisplay, explanation: d.question.e } : {}),
      };
    }

    let activeMiniGame: PublicMiniGame | null = null;
    if (room.activeMiniGame) {
      const mg = room.activeMiniGame;
      activeMiniGame = {
        id: mg.id,
        kind: mg.kind,
        title: mg.title,
        hostId: mg.hostId,
        hostName: mg.hostName,
        targetId: mg.targetId,
        seed: mg.seed,
        durationMs: mg.durationMs,
        deadlineAt: mg.deadlineAt,
        participants: Object.values(mg.participants).sort((a, b) => b.score - a.score),
        finished: mg.finished,
        winnerId: mg.winnerId,
        summary: mg.summary,
      };
    }

    let activeStudy: PublicStudy | null = null;
    if (room.activeStudy) {
      const st = room.activeStudy;
      const stQ = st.questions[st.stepIdx] || null;
      const stRef =
        stQ && st.phase === 'discuss'
          ? evaluateCaseAnswer(
              stQ,
              stQ.type === 'mc'
                ? stQ.a
                : stQ.type === 'input'
                  ? stQ.accept?.[0]
                  : stQ.items?.map((_, i) => i),
            )
          : null;
      activeStudy = {
        id: st.id,
        courseId: st.courseId,
        courseLabel: st.courseLabel,
        starterId: st.starterId,
        starterName: st.starterName,
        stepIdx: st.stepIdx,
        totalSteps: st.questions.length,
        phase: st.phase,
        question: stQ && st.phase !== 'summary' ? toPublicCaseQuestion(stQ) : null,
        answers: Object.values(st.answers).map((a) => ({
          playerId: a.playerId,
          name: a.name,
          color: a.color,
          correct: a.correct,
        })),
        teamScore: st.teamScore,
        correctCount: st.correctCount,
        ...(stRef && stQ ? { correctDisplay: stRef.correctDisplay, explanation: stQ.e } : {}),
      };
    }

    return {
      code: room.code,
      maxPlayers: room.maxPlayers,
      phase: room.phase,
      config: { ...room.config },
      courseLabel: COURSE_LABELS[room.config.courseId] || room.config.courseId,
      players,
      chat: room.chat.slice(),
      roundIdx: room.roundIdx,
      totalRounds: room.questions.length,
      roundDeadline: room.roundDeadline,
      answeredCount: room.roundAnswers.size,
      question: q && (room.phase === 'question' || room.phase === 'reveal') ? toPublicCaseQuestion(q) : null,
      reveal: room.phase === 'reveal' || room.phase === 'finished' ? room.lastReveal : null,
      pings: room.pings.slice(),
      worldQuest: wq,
      worldQuestCount: room.worldQuestCount,
      activeDuel,
      activeMiniGame,
      activeStudy,
    };
  }
}
