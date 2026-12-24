/**
 * Pure TypeScript 60Hz 2D Fighting Game Engine — Duel Arena Polinema.
 * Zero DOM/Canvas dependencies so all physics, frame data, hitboxes, combos,
 * AI behavior, and persistence sanitizers are 100% deterministic & unit-tested.
 */

export type FightMode = 'solo' | 'tournament' | 'versus' | 'practice';
export type FightDifficulty = 'easy' | 'normal' | 'hard';
export type FightPhase = 'TITLE_MENU' | 'INTRO' | 'PLAYING' | 'ROUND_OVER' | 'MATCH_OVER' | 'PAUSED';
export type FighterAction =
  | 'idle'
  | 'walk'
  | 'crouch'
  | 'jump'
  | 'dash'
  | 'light'
  | 'heavy'
  | 'kick'
  | 'special'
  | 'block'
  | 'hitstun'
  | 'knockdown'
  | 'ko'
  | 'victory';

export type MoveKind = 'light' | 'heavy' | 'kick' | 'special';

export interface MoveFrameData {
  kind: MoveKind;
  name: string;
  startup: number;   // frames before hitbox becomes active
  active: number;    // frames hitbox hits
  recovery: number;  // frames after active before returning to idle
  damage: number;
  guardDamage: number;
  meterGain: number;
  meterCost: number;
  hitstun: number;
  blockstun: number;
  knockbackX: number;
  knockbackY: number;
  reachX: number;
  reachY: number;
  offsetY: number;
  lungeX: number;
  isProjectile?: boolean;
  projectileSpeed?: number;
  breaksGuard?: boolean;
  cancelsTo: MoveKind[];
}

export interface FighterDef {
  id: string;
  name: string;
  title: string;
  style: string;
  npcId: string;
  maxHp: number;
  moveSpeed: number;
  jumpVel: number;
  powerMul: number;
  defenseMul: number;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  skinColor: string;
  hairColor: string;
  hairStyle: 'ponytail' | 'spike' | 'slick' | 'hijab';
  specialName: string;
  specialDesc: string;
  overdriveName: string;
  moves: Record<MoveKind, MoveFrameData>;
}

export interface ArenaStageDef {
  id: string;
  name: string;
  subtitle: string;
  imageUrl: string;
  groundColor: string;
  accentColor: string;
  ambientHex: string;
  floorLineY: number; // fraction of logical height where fighters stand (0..1)
}

export interface FighterInput {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  block: boolean;
  light: boolean;
  heavy: boolean;
  kick: boolean;
  special: boolean;
  dash: boolean;
}

export interface FighterState {
  defId: string;
  x: number;
  y: number; // 0 = ground, >0 = airborne height
  vx: number;
  vy: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  guard: number; // 0..100
  meter: number; // 0..100
  action: FighterAction;
  actionFrame: number;
  moveHitLanded: boolean;
  projectileFired: boolean;
  hitstunFrames: number;
  invulnFrames: number;
  dashCooldown: number;
  comboCount: number;
  comboTimer: number;
  maxComboMatch: number;
  bufferedMove: MoveKind | 'dash' | null;
  bufferTimer: number;
  flashFrames: number;
  overdriveActive: boolean;
  squashX: number;
  squashY: number;
}

export interface ProjectileState {
  id: number;
  owner: 0 | 1;
  x: number;
  y: number;
  vx: number;
  radius: number;
  damage: number;
  color: string;
  accent: string;
  life: number;
  overdrive: boolean;
}

export interface HitSparkState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'spark' | 'ring' | 'dust' | 'energy';
}

export interface CalloutTextState {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

export interface FighterTelemetry {
  attacksThrown: number;
  hitsLanded: number;
  hitsBlocked: number;
  specialsUsed: number;
  quizCorrect: number;
}

export interface FightEvent {
  type: 'whoosh' | 'hit_light' | 'hit_heavy' | 'block' | 'guard_break' | 'special' | 'overdrive' | 'ko' | 'round_start' | 'victory' | 'jump' | 'dash';
  intensity: number;
}

export interface FightState {
  arenaW: number;
  arenaH: number;
  groundY: number;
  mode: FightMode;
  difficulty: FightDifficulty;
  stageId: string;
  phase: FightPhase;
  phaseTimer: number;
  roundNo: number;
  roundSeconds: number;
  roundTickAccum: number;
  wins: [number, number];
  maxRoundsToWin: number;
  fighters: [FighterState, FighterState];
  projectiles: ProjectileState[];
  sparks: HitSparkState[];
  callouts: CalloutTextState[];
  nextId: number;
  hitstopFrames: number;
  shakeTrauma: number;
  slowMoFrames: number;
  flashOverlay: number;
  flashColor: string;
  bannerText: string;
  bannerSub: string;
  winnerIdx: 0 | 1 | -1;
  tournamentStep: number; // 0..2
  tournamentQueue: string[];
  events: FightEvent[];
  telemetry: [FighterTelemetry, FighterTelemetry];
  practiceIdleTimer: number;
  crowdFlash: number;
  aiThinkTimer: number;
  aiIntent: FighterInput;
}

export interface FightingCareerStats {
  matchesPlayed: number;
  wins: number;
  losses: number;
  tournamentWins: number;
  bestCombo: number;
  currentStreak: number;
  bestWinStreak: number;
}

export const ARENA_WIDTH = 960;
export const ARENA_HEIGHT = 540;
export const STAGE_MIN_X = 72;
export const STAGE_MAX_X = ARENA_WIDTH - 72;
export const GRAVITY = 2150;
export const FIXED_DT = 1 / 60;
export const ROUND_TIME_SEC = 99;

export const FIGHT_STAGES: ArenaStageDef[] = [
  {
    id: 'plaza_polinema',
    name: 'Gerbang Plaza Polinema',
    subtitle: 'Siang Cerah · Latar Gunung Arjuno',
    imageUrl: '/src/assets/images/arena_plaza_polinema_1798112782775.jpg',
    groundColor: '#a89f91',
    accentColor: '#0e8f9c',
    ambientHex: '#fef3c7',
    floorLineY: 0.87,
  },
  {
    id: 'sport_center',
    name: 'Gelanggang Sport Center',
    subtitle: 'Arena Lantai Kayu · Sorak Tribun',
    imageUrl: '/src/assets/images/arena_sport_center_1798112783526.jpg',
    groundColor: '#c28f52',
    accentColor: '#f59e0b',
    ambientHex: '#dbeafe',
    floorLineY: 0.88,
  },
  {
    id: 'pasar_malam',
    name: 'Pasar Malam Suhat',
    subtitle: 'Senja Lampion · Koridor Kopi Malang',
    imageUrl: '/src/assets/images/arena_pasar_malam_1798112783754.jpg',
    groundColor: '#5c4b3c',
    accentColor: '#f97316',
    ambientHex: '#312e81',
    floorLineY: 0.87,
  },
];

function makeBaseMoves(
  specialName: string,
  opts: {
    lightDmg: number;
    heavyDmg: number;
    kickDmg: number;
    specDmg: number;
    specReach: number;
    specLunge: number;
    isProj?: boolean;
    projSpeed?: number;
    breaksGuard?: boolean;
  },
): Record<MoveKind, MoveFrameData> {
  return {
    light: {
      kind: 'light',
      name: 'Jab Cepat',
      startup: 4,
      active: 4,
      recovery: 8,
      damage: opts.lightDmg,
      guardDamage: 9,
      meterGain: 10,
      meterCost: 0,
      hitstun: 16,
      blockstun: 8,
      knockbackX: 160,
      knockbackY: 0,
      reachX: 84,
      reachY: 56,
      offsetY: 84,
      lungeX: 70,
      cancelsTo: ['light', 'heavy', 'kick', 'special'],
    },
    heavy: {
      kind: 'heavy',
      name: 'Pukulan Kuat',
      startup: 9,
      active: 5,
      recovery: 15,
      damage: opts.heavyDmg,
      guardDamage: 20,
      meterGain: 16,
      meterCost: 0,
      hitstun: 25,
      blockstun: 13,
      knockbackX: 310,
      knockbackY: 160,
      reachX: 104,
      reachY: 66,
      offsetY: 82,
      lungeX: 145,
      cancelsTo: ['kick', 'special'],
    },
    kick: {
      kind: 'kick',
      name: 'Tendangan Sapu',
      startup: 7,
      active: 6,
      recovery: 14,
      damage: opts.kickDmg,
      guardDamage: 16,
      meterGain: 14,
      meterCost: 0,
      hitstun: 22,
      blockstun: 11,
      knockbackX: 360,
      knockbackY: 220,
      reachX: 118,
      reachY: 64,
      offsetY: 56,
      lungeX: 110,
      cancelsTo: ['special'],
    },
    special: {
      kind: 'special',
      name: specialName,
      startup: 10,
      active: 7,
      recovery: 18,
      damage: opts.specDmg,
      guardDamage: opts.breaksGuard ? 48 : 26,
      meterGain: 0,
      meterCost: 50,
      hitstun: 32,
      blockstun: 16,
      knockbackX: 520,
      knockbackY: 340,
      reachX: opts.specReach,
      reachY: 78,
      offsetY: 78,
      lungeX: opts.specLunge,
      isProjectile: !!opts.isProj,
      projectileSpeed: opts.projSpeed || 620,
      breaksGuard: !!opts.breaksGuard,
      cancelsTo: [],
    },
  };
}

export const FIGHTERS: FighterDef[] = [
  {
    id: 'rina',
    name: 'Rina',
    title: 'Penjaga Irama',
    style: 'Seimbang · Gelombang Cepat',
    npcId: 'rina_loyal',
    maxHp: 115,
    moveSpeed: 335,
    jumpVel: 780,
    powerMul: 1.0,
    defenseMul: 1.0,
    primaryColor: '#0e8f9c',
    secondaryColor: '#132a52',
    accentColor: '#fbbf24',
    skinColor: '#f1c29b',
    hairColor: '#1e1b2e',
    hairStyle: 'ponytail',
    specialName: 'Gelombang Tosca',
    specialDesc: 'Lepaskan proyektil energi cepat yang mendorong lawan mundur.',
    overdriveName: 'Topan Aspirasi',
    moves: makeBaseMoves('Gelombang Tosca', {
      lightDmg: 8,
      heavyDmg: 15,
      kickDmg: 13,
      specDmg: 22,
      specReach: 110,
      specLunge: 80,
      isProj: true,
      projSpeed: 640,
    }),
  },
  {
    id: 'bagas',
    name: 'Bagas',
    title: 'Petinju Kopi',
    style: 'Tenaga Besar · Daya Tahan Tinggi',
    npcId: 'mas_bagas',
    maxHp: 132,
    moveSpeed: 290,
    jumpVel: 730,
    powerMul: 1.15,
    defenseMul: 0.9,
    primaryColor: '#92400e',
    secondaryColor: '#292524',
    accentColor: '#f59e0b',
    skinColor: '#d99b6c',
    hairColor: '#171717',
    hairStyle: 'spike',
    specialName: 'Hantaman Espresso',
    specialDesc: 'Terjangan pukulan berat yang meremukkan pertahanan lawan.',
    overdriveName: 'Badai Kopi Hitam',
    moves: makeBaseMoves('Hantaman Espresso', {
      lightDmg: 9,
      heavyDmg: 18,
      kickDmg: 14,
      specDmg: 26,
      specReach: 132,
      specLunge: 320,
      breaksGuard: true,
    }),
  },
  {
    id: 'arif',
    name: 'Arif',
    title: 'Taktik Neraca',
    style: 'Jangkauan Jauh · Presisi',
    npcId: 'pak_arif',
    maxHp: 112,
    moveSpeed: 315,
    jumpVel: 760,
    powerMul: 1.04,
    defenseMul: 0.98,
    primaryColor: '#1e3a8a',
    secondaryColor: '#0f172a',
    accentColor: '#38bdf8',
    skinColor: '#e5af84',
    hairColor: '#1f2937',
    hairStyle: 'slick',
    specialName: 'Sabetan Neraca',
    specialDesc: 'Luncurkan kilatan garis akurat menembus jarak menengah-jauh.',
    overdriveName: 'Audit Paripurna',
    moves: makeBaseMoves('Sabetan Neraca', {
      lightDmg: 8,
      heavyDmg: 16,
      kickDmg: 14,
      specDmg: 23,
      specReach: 116,
      specLunge: 60,
      isProj: true,
      projSpeed: 760,
    }),
  },
  {
    id: 'nadia',
    name: 'Nadia',
    title: 'Akrobat Cepat',
    style: 'Sangat Lincah · Kombo Panjang',
    npcId: 'bu_nadia',
    maxHp: 104,
    moveSpeed: 380,
    jumpVel: 830,
    powerMul: 0.96,
    defenseMul: 1.05,
    primaryColor: '#be123c',
    secondaryColor: '#1f2937',
    accentColor: '#fde047',
    skinColor: '#ecc09d',
    hairColor: '#0f766e',
    hairStyle: 'hijab',
    specialName: 'Tendangan Bintang',
    specialDesc: 'Terjangan lutut & tendangan tinggi yang menembus blok rapat.',
    overdriveName: 'Kilat Inkubator',
    moves: makeBaseMoves('Tendangan Bintang', {
      lightDmg: 7,
      heavyDmg: 14,
      kickDmg: 16,
      specDmg: 24,
      specReach: 126,
      specLunge: 360,
      breaksGuard: true,
    }),
  },
];

export function emptyInput(): FighterInput {
  return {
    left: false,
    right: false,
    up: false,
    down: false,
    block: false,
    light: false,
    heavy: false,
    kick: false,
    special: false,
    dash: false,
  };
}

export function getFighterDef(id: string): FighterDef {
  return FIGHTERS.find((f) => f.id === id) || FIGHTERS[0];
}

export function getStageDef(id: string): ArenaStageDef {
  return FIGHT_STAGES.find((s) => s.id === id) || FIGHT_STAGES[0];
}

function createFighterState(def: FighterDef, x: number, facing: 1 | -1): FighterState {
  return {
    defId: def.id,
    x,
    y: 0,
    vx: 0,
    vy: 0,
    facing,
    hp: def.maxHp,
    maxHp: def.maxHp,
    guard: 100,
    meter: 25,
    action: 'idle',
    actionFrame: 0,
    moveHitLanded: false,
    projectileFired: false,
    hitstunFrames: 0,
    invulnFrames: 0,
    dashCooldown: 0,
    comboCount: 0,
    comboTimer: 0,
    maxComboMatch: 0,
    bufferedMove: null,
    bufferTimer: 0,
    flashFrames: 0,
    overdriveActive: false,
    squashX: 1,
    squashY: 1,
  };
}

export function createFightState(opts?: {
  mode?: FightMode;
  difficulty?: FightDifficulty;
  p1Id?: string;
  p2Id?: string;
  stageId?: string;
}): FightState {
  const mode = opts?.mode || 'solo';
  const difficulty = opts?.difficulty || 'normal';
  const p1Def = getFighterDef(opts?.p1Id || 'rina');
  const queue = FIGHTERS.filter((f) => f.id !== p1Def.id).map((f) => f.id);
  const p2Def =
    mode === 'tournament'
      ? getFighterDef(queue[0] || 'bagas')
      : getFighterDef(opts?.p2Id || (p1Def.id === 'bagas' ? 'rina' : 'bagas'));
  const stage = getStageDef(opts?.stageId || FIGHT_STAGES[0].id);
  return {
    arenaW: ARENA_WIDTH,
    arenaH: ARENA_HEIGHT,
    groundY: Math.round(ARENA_HEIGHT * stage.floorLineY),
    mode,
    difficulty,
    stageId: stage.id,
    phase: 'INTRO',
    phaseTimer: 1.5,
    roundNo: 1,
    roundSeconds: ROUND_TIME_SEC,
    roundTickAccum: 0,
    wins: [0, 0],
    maxRoundsToWin: 2,
    fighters: [
      createFighterState(p1Def, 250, 1),
      createFighterState(p2Def, ARENA_WIDTH - 250, -1),
    ],
    projectiles: [],
    sparks: [],
    callouts: [],
    nextId: 1,
    hitstopFrames: 0,
    shakeTrauma: 0,
    slowMoFrames: 0,
    flashOverlay: 0,
    flashColor: '#ffffff',
    bannerText: 'RONDE 1',
    bannerSub: `${p1Def.name} VS ${p2Def.name}`,
    winnerIdx: -1,
    tournamentStep: 0,
    tournamentQueue: queue,
    events: [{ type: 'round_start', intensity: 1 }],
    telemetry: [
      { attacksThrown: 0, hitsLanded: 0, hitsBlocked: 0, specialsUsed: 0, quizCorrect: 0 },
      { attacksThrown: 0, hitsLanded: 0, hitsBlocked: 0, specialsUsed: 0, quizCorrect: 0 },
    ],
    practiceIdleTimer: 0,
    crowdFlash: 0,
    aiThinkTimer: 0.25,
    aiIntent: emptyInput(),
  };
}

export function resetRound(state: FightState, roundNo: number): void {
  const d0 = getFighterDef(state.fighters[0].defId);
  const d1 = getFighterDef(state.fighters[1].defId);
  const carryMeter0 = Math.min(100, Math.max(25, Math.round(state.fighters[0].meter * 0.6)));
  const carryMeter1 = Math.min(100, Math.max(25, Math.round(state.fighters[1].meter * 0.6)));
  const maxC0 = state.fighters[0].maxComboMatch;
  const maxC1 = state.fighters[1].maxComboMatch;
  state.fighters[0] = createFighterState(d0, 250, 1);
  state.fighters[1] = createFighterState(d1, ARENA_WIDTH - 250, -1);
  state.fighters[0].meter = carryMeter0;
  state.fighters[1].meter = carryMeter1;
  state.fighters[0].maxComboMatch = maxC0;
  state.fighters[1].maxComboMatch = maxC1;
  state.projectiles = [];
  state.sparks = [];
  state.callouts = [];
  state.roundNo = roundNo;
  state.roundSeconds = ROUND_TIME_SEC;
  state.roundTickAccum = 0;
  state.hitstopFrames = 0;
  state.slowMoFrames = 0;
  state.flashOverlay = 0;
  state.phase = 'INTRO';
  state.phaseTimer = 1.35;
  state.bannerText = roundNo === 3 ? 'RONDE PENENTU!' : `RONDE ${roundNo}`;
  state.bannerSub = `${d0.name} VS ${d1.name}`;
  state.events.push({ type: 'round_start', intensity: 1 });
}

export function advanceTournamentMatch(state: FightState): boolean {
  if (state.mode !== 'tournament') return false;
  const nextStep = state.tournamentStep + 1;
  if (nextStep >= state.tournamentQueue.length) return false;
  state.tournamentStep = nextStep;
  const nextStage = FIGHT_STAGES[nextStep % FIGHT_STAGES.length];
  state.stageId = nextStage.id;
  state.groundY = Math.round(ARENA_HEIGHT * nextStage.floorLineY);
  const d0 = getFighterDef(state.fighters[0].defId);
  const d1 = getFighterDef(state.tournamentQueue[nextStep]);
  state.wins = [0, 0];
  state.winnerIdx = -1;
  state.fighters[0] = createFighterState(d0, 250, 1);
  state.fighters[1] = createFighterState(d1, ARENA_WIDTH - 250, -1);
  state.roundNo = 1;
  state.roundSeconds = ROUND_TIME_SEC;
  state.roundTickAccum = 0;
  state.projectiles = [];
  state.sparks = [];
  state.callouts = [];
  state.phase = 'INTRO';
  state.phaseTimer = 1.5;
  state.bannerText = `BABAK ${nextStep + 1}/3`;
  state.bannerSub = `Lawan Berikutnya: ${d1.name}`;
  state.events.push({ type: 'round_start', intensity: 1 });
  return true;
}

function addCallout(state: FightState, x: number, y: number, text: string, color: string, scale = 1): void {
  state.callouts.push({
    id: state.nextId++,
    x,
    y,
    text,
    color,
    life: 0.72,
    maxLife: 0.72,
    scale,
  });
  if (state.callouts.length > 10) state.callouts.shift();
}

function spawnHitSparks(
  state: FightState,
  x: number,
  y: number,
  color: string,
  count: number,
  isBig: boolean,
): void {
  if (isBig) {
    state.sparks.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 16,
      life: 0.24,
      maxLife: 0.24,
      color,
      kind: 'ring',
    });
  }
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / Math.max(1, count) + (i % 2 === 0 ? 0.2 : -0.15);
    const spd = (isBig ? 260 : 170) + ((i * 53) % 180);
    state.sparks.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 40,
      size: isBig ? 6 + (i % 4) : 4 + (i % 3),
      life: 0.22 + (i % 3) * 0.06,
      maxLife: 0.34,
      color: i % 2 === 0 ? color : '#ffffff',
      kind: 'spark',
    });
  }
  if (state.sparks.length > 84) {
    state.sparks.splice(0, state.sparks.length - 84);
  }
}

function spawnDust(state: FightState, x: number, dir: number): void {
  for (let i = 0; i < 4; i++) {
    state.sparks.push({
      x: x + (i - 1.5) * 8,
      y: state.groundY - 4,
      vx: -dir * (40 + i * 28),
      vy: -25 - (i % 2) * 35,
      size: 7 + (i % 3) * 2,
      life: 0.32,
      maxLife: 0.32,
      color: '#e7e5e4',
      kind: 'dust',
    });
  }
}

function isAttackAction(a: FighterAction): a is MoveKind {
  return a === 'light' || a === 'heavy' || a === 'kick' || a === 'special';
}

function startMove(state: FightState, idx: 0 | 1, kind: MoveKind): boolean {
  const f = state.fighters[idx];
  const def = getFighterDef(f.defId);
  const mv = def.moves[kind];
  if (kind === 'special' && f.meter < mv.meterCost) return false;
  if (state.telemetry && state.telemetry[idx]) {
    state.telemetry[idx].attacksThrown++;
    if (kind === 'special') state.telemetry[idx].specialsUsed++;
  }
  const isOverdrive = kind === 'special' && f.meter >= 100;
  if (kind === 'special') {
    f.meter = isOverdrive ? 0 : Math.max(0, f.meter - mv.meterCost);
    f.overdriveActive = isOverdrive;
    state.events.push({ type: isOverdrive ? 'overdrive' : 'special', intensity: isOverdrive ? 1.5 : 1 });
    state.flashOverlay = isOverdrive ? 0.38 : 0.16;
    state.flashColor = isOverdrive ? '#fbbf24' : def.accentColor;
    if (isOverdrive) {
      state.crowdFlash = 1;
      state.slowMoFrames = 14;
      addCallout(state, f.x, state.groundY - 175, def.overdriveName.toUpperCase() + '!', '#fde047', 1.32);
    } else {
      addCallout(state, f.x, state.groundY - 165, def.specialName + '!', def.accentColor, 1.08);
    }
  } else {
    f.overdriveActive = false;
    state.events.push({ type: 'whoosh', intensity: kind === 'heavy' ? 1 : 0.6 });
  }
  f.action = kind;
  f.actionFrame = 0;
  f.moveHitLanded = false;
  f.projectileFired = false;
  f.vx = f.facing * mv.lungeX;
  f.squashX = kind === 'heavy' || kind === 'special' ? 1.12 : 1.06;
  f.squashY = kind === 'heavy' || kind === 'special' ? 0.92 : 0.96;
  if (kind === 'kick' && f.y > 0) f.vy = Math.max(f.vy, 120);
  return true;
}

function getHurtbox(f: FighterState): { x: number; y: number; w: number; h: number } {
  const crouched = f.action === 'crouch' || f.action === 'block';
  const h = crouched ? 92 : 132;
  const w = 52;
  return { x: f.x - w / 2, y: f.y, w, h };
}

function boxesOverlap(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function applyHit(
  state: FightState,
  attackerIdx: 0 | 1,
  defenderIdx: 0 | 1,
  move: MoveFrameData,
  isOverdrive: boolean,
  impactX: number,
  impactY: number,
): { blocked: boolean; counter: boolean; damage: number } {
  const atk = state.fighters[attackerIdx];
  const def = state.fighters[defenderIdx];
  const atkDef = getFighterDef(atk.defId);
  const defDef = getFighterDef(def.defId);

  if (def.invulnFrames > 0 || def.action === 'ko' || def.action === 'knockdown') {
    return { blocked: false, counter: false, damage: 0 };
  }

  const isBlocking = def.action === 'block' && !move.breaksGuard && !isOverdrive;
  const counter = isAttackAction(def.action) && def.actionFrame <= 14;
  const comboScale = Math.max(0.45, 1 - atk.comboCount * 0.1);
  const overdriveMul = isOverdrive ? 1.55 : 1;
  const counterMul = counter ? 1.25 : 1;

  if (isBlocking) {
    if (state.telemetry && state.telemetry[defenderIdx]) {
      state.telemetry[defenderIdx].hitsBlocked++;
    }
    const chipDmg = Math.max(1, Math.round(move.damage * 0.16 * atkDef.powerMul * defDef.defenseMul));
    def.hp = state.mode === 'practice' ? Math.max(10, def.hp - chipDmg) : Math.max(1, def.hp - chipDmg);
    def.guard = Math.max(0, def.guard - move.guardDamage);
    def.vx = atk.facing * move.knockbackX * 0.6;
    def.hitstunFrames = move.blockstun;
    atk.meter = Math.min(100, atk.meter + Math.round(move.meterGain * 0.6));
    def.meter = Math.min(100, def.meter + 8);
    state.hitstopFrames = 3;
    spawnHitSparks(state, impactX, impactY, '#38bdf8', 7, false);
    if (def.guard <= 0) {
      def.action = 'hitstun';
      def.hitstunFrames = 36;
      def.guard = 40;
      state.shakeTrauma = Math.min(1, state.shakeTrauma + 0.55);
      addCallout(state, def.x, state.groundY - 155, 'PERTAHANAN PECAH!', '#f87171', 1.15);
      state.events.push({ type: 'guard_break', intensity: 1.2 });
    } else {
      addCallout(state, def.x, state.groundY - 148, 'TANGKIS!', '#7dd3fc', 0.92);
      state.events.push({ type: 'block', intensity: 0.7 });
    }
    return { blocked: true, counter: false, damage: chipDmg };
  }

  if (state.telemetry && state.telemetry[attackerIdx]) {
    state.telemetry[attackerIdx].hitsLanded++;
  }
  state.practiceIdleTimer = 0;
  const rawDmg = move.damage * atkDef.powerMul * defDef.defenseMul * comboScale * overdriveMul * counterMul;
  const finalDmg = Math.max(3, Math.round(rawDmg));
  def.hp = state.mode === 'practice' ? Math.max(1, def.hp - finalDmg) : Math.max(0, def.hp - finalDmg);
  def.flashFrames = 7;
  def.vx = atk.facing * move.knockbackX * (isOverdrive ? 1.22 : 1);
  if (move.knockbackY > 0 || isOverdrive) {
    def.vy = Math.max(def.vy, move.knockbackY * (isOverdrive ? 1.2 : 1));
  }
  def.action = 'hitstun';
  def.actionFrame = 0;
  def.hitstunFrames = Math.max(10, move.hitstun - atk.comboCount * 2);
  def.squashX = 0.8;
  def.squashY = 1.18;

  atk.comboCount = atk.comboTimer > 0 ? atk.comboCount + 1 : 1;
  atk.comboTimer = 1.15;
  if (atk.comboCount > atk.maxComboMatch) atk.maxComboMatch = atk.comboCount;
  atk.meter = Math.min(100, atk.meter + move.meterGain);
  def.meter = Math.min(100, def.meter + Math.round(finalDmg * 0.55));

  const isHeavyHit = move.kind === 'heavy' || move.kind === 'special' || isOverdrive || counter;
  if (isHeavyHit) state.crowdFlash = Math.min(1, state.crowdFlash + (isOverdrive ? 0.9 : 0.45));
  state.hitstopFrames = isOverdrive ? 8 : isHeavyHit ? 5 : 3;
  state.shakeTrauma = Math.min(1, state.shakeTrauma + (isOverdrive ? 0.85 : isHeavyHit ? 0.45 : 0.22));
  spawnHitSparks(
    state,
    impactX,
    impactY,
    isOverdrive ? '#fde047' : counter ? '#fb923c' : atkDef.accentColor,
    isOverdrive ? 18 : isHeavyHit ? 11 : 6,
    isHeavyHit,
  );

  if (counter) {
    addCallout(state, def.x, state.groundY - 178, 'SERANGAN BALIK!', '#fb923c', 1.12);
  }
  if (atk.comboCount >= 2) {
    for (let ci = state.callouts.length - 1; ci >= 0; ci--) {
      if (state.callouts[ci].text.startsWith('KOMBO ')) state.callouts.splice(ci, 1);
    }
    addCallout(state, atk.x, state.groundY - 178, `KOMBO ${atk.comboCount}×`, '#fde047', Math.min(1.28, 0.96 + atk.comboCount * 0.05));
  }
  addCallout(state, def.x + atk.facing * 18, impactY - 22, `-${finalDmg}`, isHeavyHit ? '#f87171' : '#ffffff', isHeavyHit ? 1.08 : 0.88);
  state.events.push({ type: isHeavyHit ? 'hit_heavy' : 'hit_light', intensity: isOverdrive ? 1.4 : isHeavyHit ? 1 : 0.6 });

  if (def.hp <= 0 && state.mode !== 'practice') {
    def.action = 'ko';
    def.actionFrame = 0;
    def.vy = 520;
    def.vx = atk.facing * 420;
    atk.action = 'victory';
    atk.actionFrame = 0;
    state.crowdFlash = 1;
    state.slowMoFrames = 26;
    state.flashOverlay = 0.52;
    state.flashColor = '#fef08a';
    state.events.push({ type: 'ko', intensity: 1.5 });
    finishRound(state, attackerIdx, 'K.O.!');
  }

  return { blocked: false, counter, damage: finalDmg };
}

function finishRound(state: FightState, winnerIdx: 0 | 1 | -1, reason: string): void {
  if (state.phase === 'ROUND_OVER' || state.phase === 'MATCH_OVER') return;
  if (winnerIdx === 0 || winnerIdx === 1) {
    state.wins[winnerIdx]++;
    const wDef = getFighterDef(state.fighters[winnerIdx].defId);
    state.bannerText = reason;
    state.bannerSub = `${wDef.name} Memenangkan Ronde ${state.roundNo}!`;
    state.events.push({ type: 'victory', intensity: 1 });
    if (state.wins[winnerIdx] >= state.maxRoundsToWin) {
      state.winnerIdx = winnerIdx;
      state.phase = 'MATCH_OVER';
      state.phaseTimer = 999;
      return;
    }
  } else {
    state.bannerText = reason;
    state.bannerSub = 'Ronde Seri — Lanjut Penentuan!';
  }
  state.phase = 'ROUND_OVER';
  state.phaseTimer = 2.0;
}

export function computeAiInput(state: FightState, dt: number): FighterInput {
  state.aiThinkTimer -= dt;
  if (state.aiThinkTimer > 0) return state.aiIntent;

  const diff = state.difficulty;
  const thinkRange = diff === 'hard' ? 0.11 : diff === 'normal' ? 0.2 : 0.34;
  state.aiThinkTimer = thinkRange;

  const out = emptyInput();
  const me = state.fighters[1];
  const opp = state.fighters[0];
  const dist = Math.abs(opp.x - me.x);
  const towardLeft = opp.x < me.x;
  const rnd = Math.abs(Math.sin(state.roundSeconds * 13.7 + me.x * 0.11 + opp.hp * 0.37));

  const oppAttacking = isAttackAction(opp.action);
  const blockChance = diff === 'hard' ? 0.56 : diff === 'normal' ? 0.33 : 0.14;
  if (oppAttacking && dist < 150 && rnd < blockChance) {
    out.block = true;
    state.aiIntent = out;
    return out;
  }

  // Approach or space
  if (dist > 118) {
    if (towardLeft) out.left = true;
    else out.right = true;
    if (dist > 280 && me.meter >= 50 && rnd > (diff === 'hard' ? 0.45 : 0.72)) {
      out.special = true;
    } else if (dist > 230 && rnd > 0.85 && me.dashCooldown <= 0) {
      out.dash = true;
    } else if (dist > 180 && rnd < 0.08 && me.y <= 0) {
      out.up = true;
    }
  } else {
    // Close range mixup
    const agg = diff === 'hard' ? 0.82 : diff === 'normal' ? 0.62 : 0.42;
    if (rnd < agg) {
      if (me.meter >= 50 && rnd < 0.18) out.special = true;
      else if (rnd < 0.34) out.light = true;
      else if (rnd < 0.52) out.kick = true;
      else out.heavy = true;
    } else if (rnd > 0.88) {
      if (towardLeft) out.right = true;
      else out.left = true;
    }
  }

  state.aiIntent = out;
  return out;
}

function captureBufferedMove(f: FighterState, inp: FighterInput): void {
  let req: MoveKind | 'dash' | null = null;
  if (inp.special) req = 'special';
  else if (inp.heavy) req = 'heavy';
  else if (inp.kick) req = 'kick';
  else if (inp.light) req = 'light';
  else if (inp.dash) req = 'dash';
  if (req) {
    f.bufferedMove = req;
    f.bufferTimer = 0.14;
  }
}

function stepFighter(
  state: FightState,
  idx: 0 | 1,
  inp: FighterInput,
  dt: number,
): void {
  const f = state.fighters[idx];
  const opp = state.fighters[idx === 0 ? 1 : 0];
  const def = getFighterDef(f.defId);

  f.squashX += (1 - f.squashX) * Math.min(1, dt * 14);
  f.squashY += (1 - f.squashY) * Math.min(1, dt * 14);
  if (f.flashFrames > 0) f.flashFrames--;
  if (f.invulnFrames > 0) f.invulnFrames--;
  if (f.dashCooldown > 0) f.dashCooldown = Math.max(0, f.dashCooldown - dt);
  if (f.comboTimer > 0) {
    f.comboTimer = Math.max(0, f.comboTimer - dt);
    if (f.comboTimer === 0) f.comboCount = 0;
  }
  if (f.bufferTimer > 0) {
    f.bufferTimer = Math.max(0, f.bufferTimer - dt);
    if (f.bufferTimer === 0) f.bufferedMove = null;
  }
  if (f.action !== 'block') {
    f.guard = Math.min(100, f.guard + dt * 12);
  }

  captureBufferedMove(f, inp);

  // Face opponent automatically when idle / walking / crouching / blocking
  if (f.action === 'idle' || f.action === 'walk' || f.action === 'crouch' || f.action === 'block') {
    f.facing = opp.x >= f.x ? 1 : -1;
  }

  // Handle KO / Victory physics only
  if (f.action === 'ko' || f.action === 'victory') {
    f.actionFrame++;
    f.vx *= Math.pow(0.08, dt);
    f.x += f.vx * dt;
    if (f.y > 0 || f.vy > 0) {
      f.vy -= GRAVITY * dt;
      f.y += f.vy * dt;
      if (f.y <= 0) {
        f.y = 0;
        f.vy = 0;
        spawnDust(state, f.x, 0);
      }
    }
    f.x = Math.max(STAGE_MIN_X, Math.min(STAGE_MAX_X, f.x));
    return;
  }

  // Hitstun countdown
  if (f.action === 'hitstun') {
    f.hitstunFrames--;
    f.vx *= Math.pow(0.05, dt);
    if (f.hitstunFrames <= 0 && f.y <= 0) {
      f.action = 'idle';
      f.actionFrame = 0;
    }
  } else if (f.action === 'dash') {
    f.actionFrame++;
    if (f.actionFrame >= 10) {
      f.action = 'idle';
      f.actionFrame = 0;
      f.vx *= 0.4;
    }
  } else if (isAttackAction(f.action)) {
    const mv = def.moves[f.action];
    f.actionFrame++;
    f.vx *= Math.pow(0.04, dt);

    // Fire projectile on active frame 1
    if (mv.isProjectile && !f.projectileFired && f.actionFrame >= mv.startup) {
      f.projectileFired = true;
      const spd = (mv.projectileSpeed || 620) * (f.overdriveActive ? 1.2 : 1);
      state.projectiles.push({
        id: state.nextId++,
        owner: idx,
        x: f.x + f.facing * 56,
        y: Math.max(58, f.y + mv.offsetY),
        vx: f.facing * spd,
        radius: f.overdriveActive ? 34 : 22,
        damage: mv.damage,
        color: def.primaryColor,
        accent: f.overdriveActive ? '#fde047' : def.accentColor,
        life: 1.5,
        overdrive: f.overdriveActive,
      });
      spawnHitSparks(state, f.x + f.facing * 58, state.groundY - Math.max(58, f.y + mv.offsetY), def.accentColor, 6, false);
    }

    // Melee hitbox check during active frames
    if (!mv.isProjectile && !f.moveHitLanded && f.actionFrame >= mv.startup && f.actionFrame < mv.startup + mv.active) {
      const hb = {
        x: f.facing === 1 ? f.x + 12 : f.x - 12 - mv.reachX,
        y: f.y + Math.max(12, mv.offsetY - mv.reachY / 2),
        w: mv.reachX,
        h: mv.reachY,
      };
      const oppBox = getHurtbox(opp);
      if (boxesOverlap(hb, oppBox)) {
        f.moveHitLanded = true;
        const impX = f.facing === 1 ? Math.min(opp.x, hb.x + hb.w - 8) : Math.max(opp.x, hb.x + 8);
        const impY = state.groundY - (hb.y + hb.h * 0.5);
        applyHit(state, idx, idx === 0 ? 1 : 0, mv, f.overdriveActive, impX, impY);
      }
    }

    // Combo Cancel Window on hit
    if (f.moveHitLanded && f.bufferedMove && f.bufferedMove !== 'dash' && mv.cancelsTo.indexOf(f.bufferedMove) > -1) {
      if (startMove(state, idx, f.bufferedMove)) {
        f.bufferedMove = null;
        f.bufferTimer = 0;
      }
    } else if (f.actionFrame >= mv.startup + mv.active + mv.recovery) {
      f.action = f.y > 0 ? 'jump' : 'idle';
      f.actionFrame = 0;
      f.overdriveActive = false;
    }
  } else {
    // Free states: idle, walk, crouch, jump, block
    const moveDir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    const holdingBack = moveDir !== 0 && moveDir === -f.facing;
    const oppBusy = isAttackAction(opp.action) || state.projectiles.some((p) => p.owner !== idx);

    if (f.bufferedMove === 'dash' && f.dashCooldown <= 0 && f.y <= 0) {
      f.action = 'dash';
      f.actionFrame = 0;
      f.dashCooldown = 0.72;
      f.invulnFrames = 8;
      const dDir = moveDir !== 0 ? moveDir : f.facing;
      f.vx = dDir * 680;
      f.bufferedMove = null;
      f.bufferTimer = 0;
      spawnDust(state, f.x, dDir);
      state.events.push({ type: 'dash', intensity: 0.7 });
    } else if (f.bufferedMove && f.bufferedMove !== 'dash') {
      if (startMove(state, idx, f.bufferedMove)) {
        f.bufferedMove = null;
        f.bufferTimer = 0;
      }
    } else if (inp.block || (holdingBack && oppBusy && f.y <= 0)) {
      f.action = 'block';
      f.vx *= Math.pow(0.03, dt);
    } else if (inp.down && f.y <= 0) {
      f.action = 'crouch';
      f.vx *= Math.pow(0.04, dt);
    } else if (moveDir !== 0) {
      f.vx = moveDir * def.moveSpeed;
      if (f.y <= 0) f.action = 'walk';
    } else {
      f.vx *= Math.pow(0.01, dt);
      if (f.y <= 0) f.action = 'idle';
    }

    if (inp.up && f.y <= 0 && !isAttackAction(f.action)) {
      f.vy = def.jumpVel;
      f.y = 1;
      f.action = 'jump';
      f.actionFrame = 0;
      f.squashX = 0.88;
      f.squashY = 1.14;
      spawnDust(state, f.x, 0);
      state.events.push({ type: 'jump', intensity: 0.6 });
    }
    f.actionFrame++;
  }

  // Integrate physics
  f.x += f.vx * dt;
  if (f.y > 0 || f.vy > 0) {
    f.vy -= GRAVITY * dt;
    f.y += f.vy * dt;
    if (f.y <= 0) {
      f.y = 0;
      f.vy = 0;
      f.squashX = 1.12;
      f.squashY = 0.88;
      spawnDust(state, f.x, 0);
      if (f.action === 'jump') {
        f.action = 'idle';
        f.actionFrame = 0;
      }
    }
  }
  f.x = Math.max(STAGE_MIN_X, Math.min(STAGE_MAX_X, f.x));
}

function resolvePushbox(state: FightState): void {
  const a = state.fighters[0];
  const b = state.fighters[1];
  if (Math.abs(a.y - b.y) > 95) return;
  const minDist = 56;
  const dx = b.x - a.x;
  const absDx = Math.abs(dx);
  if (absDx < minDist) {
    const push = (minDist - absDx) * 0.5;
    const dir = dx >= 0 ? 1 : -1;
    a.x = Math.max(STAGE_MIN_X, Math.min(STAGE_MAX_X, a.x - dir * push));
    b.x = Math.max(STAGE_MIN_X, Math.min(STAGE_MAX_X, b.x + dir * push));
  }
}

export function stepFight(
  state: FightState,
  p1Input: FighterInput,
  p2Input?: FighterInput,
  rawDt = FIXED_DT,
): void {
  const dt = Math.min(0.05, Math.max(0.001, rawDt));
  state.shakeTrauma = Math.max(0, state.shakeTrauma - dt * 2.4);
  state.flashOverlay = Math.max(0, state.flashOverlay - dt * 2.2);
  state.crowdFlash = Math.max(0, (state.crowdFlash || 0) - dt * 1.4);

  // Update visual FX even during hitstop/KO
  for (let i = state.sparks.length - 1; i >= 0; i--) {
    const sp = state.sparks[i];
    sp.life -= dt;
    if (sp.life <= 0) {
      state.sparks.splice(i, 1);
      continue;
    }
    if (sp.kind === 'ring') {
      sp.size += dt * 320;
    } else {
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      if (sp.kind === 'spark') sp.vy += 420 * dt;
    }
  }
  for (let i = state.callouts.length - 1; i >= 0; i--) {
    const c = state.callouts[i];
    c.life -= dt;
    c.y -= dt * 42;
    if (c.life <= 0) state.callouts.splice(i, 1);
  }

  if (state.phase === 'PAUSED' || state.phase === 'TITLE_MENU') return;

  if (state.phase === 'INTRO') {
    state.phaseTimer -= dt;
    if (state.phaseTimer <= 0.45 && state.bannerText !== 'BERTARUNG!') {
      state.bannerText = 'BERTARUNG!';
      state.bannerSub = '';
    }
    if (state.phaseTimer <= 0) {
      state.phase = 'PLAYING';
      state.bannerText = '';
      state.bannerSub = '';
    }
    return;
  }

  if (state.phase === 'ROUND_OVER') {
    state.phaseTimer -= dt;
    stepFighter(state, 0, emptyInput(), dt * 0.5);
    stepFighter(state, 1, emptyInput(), dt * 0.5);
    if (state.phaseTimer <= 0) {
      resetRound(state, state.roundNo + 1);
    }
    return;
  }

  if (state.phase === 'MATCH_OVER') {
    stepFighter(state, 0, emptyInput(), dt * 0.5);
    stepFighter(state, 1, emptyInput(), dt * 0.5);
    return;
  }

  // Hit-stop freeze frames for crisp impact feel
  if (state.hitstopFrames > 0) {
    state.hitstopFrames--;
    return;
  }

  const effDt = state.slowMoFrames > 0 ? dt * 0.42 : dt;
  if (state.slowMoFrames > 0) state.slowMoFrames--;

  // Practice mode: infinite clock & smooth HP/meter regen after idle
  if (state.mode === 'practice') {
    state.practiceIdleTimer += effDt;
    if (state.practiceIdleTimer > 1.8) {
      state.fighters[0].hp = Math.min(state.fighters[0].maxHp, state.fighters[0].hp + effDt * 45);
      state.fighters[1].hp = Math.min(state.fighters[1].maxHp, state.fighters[1].hp + effDt * 45);
    }
    state.fighters[0].meter = Math.min(100, state.fighters[0].meter + effDt * 18);
  } else {
    // Round clock
    state.roundTickAccum += effDt;
    if (state.roundTickAccum >= 1) {
      state.roundTickAccum -= 1;
      state.roundSeconds = Math.max(0, state.roundSeconds - 1);
      if (state.roundSeconds <= 0) {
        const p0 = state.fighters[0].hp / state.fighters[0].maxHp;
        const p1 = state.fighters[1].hp / state.fighters[1].maxHp;
        const wIdx: 0 | 1 | -1 = Math.abs(p0 - p1) < 0.005 ? -1 : p0 > p1 ? 0 : 1;
        finishRound(state, wIdx, 'WAKTU HABIS!');
        return;
      }
    }
  }

  const resolvedP2 = state.mode === 'practice'
    ? emptyInput()
    : state.mode === 'versus'
      ? (p2Input || emptyInput())
      : computeAiInput(state, effDt);
  stepFighter(state, 0, p1Input, effDt);
  stepFighter(state, 1, resolvedP2, effDt);
  resolvePushbox(state);

  // Update projectiles
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];
    p.x += p.vx * effDt;
    p.life -= effDt;
    if (p.life <= 0 || p.x < -60 || p.x > ARENA_WIDTH + 60) {
      state.projectiles.splice(i, 1);
      continue;
    }
    const targetIdx: 0 | 1 = p.owner === 0 ? 1 : 0;
    const targetBox = getHurtbox(state.fighters[targetIdx]);
    const pBox = {
      x: p.x - p.radius,
      y: p.y - p.radius,
      w: p.radius * 2,
      h: p.radius * 2,
    };
    if (boxesOverlap(pBox, targetBox)) {
      const ownerDef = getFighterDef(state.fighters[p.owner].defId);
      applyHit(state, p.owner, targetIdx, ownerDef.moves.special, p.overdrive, p.x, state.groundY - p.y);
      state.projectiles.splice(i, 1);
    }
  }
}

export function drainFightEvents(state: FightState): FightEvent[] {
  if (!state.events.length) return [];
  const out = state.events.slice();
  state.events.length = 0;
  return out;
}

export function defaultFightingStats(): FightingCareerStats {
  return {
    matchesPlayed: 0,
    wins: 0,
    losses: 0,
    tournamentWins: 0,
    bestCombo: 0,
    currentStreak: 0,
    bestWinStreak: 0,
  };
}

export function grantQuizBonus(
  state: FightState,
  fighterIdx: 0 | 1,
  correct: boolean,
): { meterGain: number; hpGain: number } {
  const f = state.fighters[fighterIdx];
  if (!correct) {
    addCallout(state, f.x, state.groundY - 170, 'TETAP SEMANGAT!', '#bae6fd', 0.96);
    return { meterGain: 0, hpGain: 0 };
  }
  const meterGain = Math.min(100 - f.meter, 50);
  const hpGain = Math.min(f.maxHp - f.hp, 10);
  f.meter = Math.min(100, f.meter + 50);
  f.hp = Math.min(f.maxHp, f.hp + 10);
  if (state.telemetry && state.telemetry[fighterIdx]) {
    state.telemetry[fighterIdx].quizCorrect++;
  }
  state.flashOverlay = 0.28;
  state.flashColor = '#fde047';
  state.crowdFlash = Math.min(1, (state.crowdFlash || 0) + 0.65);
  spawnHitSparks(state, f.x, state.groundY - f.y - 78, '#fde047', 14, true);
  addCallout(state, f.x, state.groundY - 184, 'JURUS +50% · HP +10!', '#fde047', 1.18);
  state.events.push({ type: 'overdrive', intensity: 1.0 });
  return { meterGain, hpGain };
}

export function sanitizeFightingStats(raw: unknown): FightingCareerStats {
  const s = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const clamp = (v: unknown, max = 99999) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
  const wins = clamp(s.wins);
  const losses = clamp(s.losses);
  const played = Math.max(clamp(s.matchesPlayed), wins + losses);
  const curStreak = clamp(s.currentStreak, 9999);
  const bestStreak = Math.max(clamp(s.bestWinStreak, 9999), curStreak);
  return {
    matchesPlayed: played,
    wins,
    losses,
    tournamentWins: clamp(s.tournamentWins, 9999),
    bestCombo: clamp(s.bestCombo, 999),
    currentStreak: curStreak,
    bestWinStreak: bestStreak,
  };
}
