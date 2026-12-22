/**
 * Mesin Tutorial Orientasi & Skenario Penguasaan Interaktif Kampus Quest Polinema.
 * Murni TypeScript: digunakan oleh UI orientasi 3D di index.html dan diuji lewat node:test.
 */

export type TutorialStepId =
  | 'welcome'
  | 'move'
  | 'npc'
  | 'krs'
  | 'study'
  | 'business'
  | 'map_vehicle'
  | 'complete';

export type TutorialTargetAction =
  | 'focus_npc'
  | 'open_krs'
  | 'open_khs'
  | 'open_study'
  | 'open_biz'
  | 'open_map'
  | 'open_life'
  | 'start_krs';

export interface TutorialStepDef {
  id: TutorialStepId;
  badge: string;
  title: string;
  shortTitle: string;
  desc: string;
  taskHint: string;
  targetSelector: string | null;
  layout: 'modal' | 'dock';
  keycaps: string[];
  touchKeycaps: string[];
  actionLabel: string | null;
  targetAction: TutorialTargetAction | null;
  expandHud: boolean;
}

export interface TutorialSignals {
  movedDistM?: number;
  reachedWaypoint?: boolean;
  yawAccumRad?: number;
  jumpCount?: number;
  npcTalked?: boolean;
  openedKrsTab?: boolean;
  krsCount?: number;
  krsCountAtStart?: number;
  openedKhs?: boolean;
  openedStudy?: boolean;
  enteredBuilding?: boolean;
  openedBiz?: boolean;
  openedMap?: boolean;
  openedLife?: boolean;
  usedVehicle?: boolean;
}

export interface MoveSubtaskState {
  moved: boolean;
  camera: boolean;
  jumped: boolean;
  doneCount: number;
  allDone: boolean;
}

export const TUTORIAL_REWARD = {
  money: 25000,
  reputation: 5,
  energyRestore: 100,
} as const;

export const TUTORIAL_MOVE_THRESHOLDS = {
  minDistM: 3.0,
  minYawRad: 0.45,
  minJumps: 1,
  waypointRadiusM: 2.35,
} as const;

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    id: 'welcome',
    badge: 'ORIENTASI MABA',
    title: 'Selamat Datang di Kampus Quest Polinema!',
    shortTitle: 'Mulai',
    desc: 'Jalani skenario orientasi singkat agar kamu langsung menguasai kontrol 3D, interaksi NPC kampus, dan pengisian KRS Semester sebelum memulai perkuliahan D3 Administrasi Bisnis.',
    taskHint: 'Selesaikan latihan singkat ini untuk membuka hadiah Uang Saku Maba Rp25.000 & Energi 100%.',
    targetSelector: null,
    layout: 'modal',
    keycaps: ['WASD · Gerak', 'Seret / Q & C · Kamera 360°', 'Spasi · Lompat', 'E / F · Sapa NPC'],
    touchKeycaps: ['Joystick · Gerak', 'Seret Layar · 360°', 'Lompat', 'Sapa (F)'],
    actionLabel: null,
    targetAction: null,
    expandHud: false,
  },
  {
    id: 'move',
    badge: 'SKENARIO 1 · KONTROL 3D',
    title: 'Kuasai Gerak 3D, Kamera & Lompat',
    shortTitle: 'Gerak 3D',
    desc: 'Ikuti penanda cahaya di depanmu! Selesaikan 3 latihan dasar agar pergerakan karaktermu makin lincah di seluruh area Polinema.',
    taskHint: 'Capai cekpoin cahaya, putar kamera 360°, lalu lompat sekali.',
    targetSelector: null,
    layout: 'dock',
    keycaps: ['WASD / Panah · Jalan', 'Seret / Q & C · Kamera', 'Spasi · Lompat'],
    touchKeycaps: ['Joystick · Jalan', 'Seret Layar · 360°', 'Lompat'],
    actionLabel: null,
    targetAction: null,
    expandHud: false,
  },
  {
    id: 'npc',
    badge: 'SKENARIO 2 · INTERAKSI NPC',
    title: 'Sapa Pak Joko (Satpam Gerbang)',
    shortTitle: 'NPC',
    desc: 'Ikuti panah emas mengambang di atas Pak Joko (atau sapa mahasiswa sekitar). Tekan E atau ketuk Sapa (F) untuk membuka dialog, kisi-kisi, dan bantuan kampus.',
    taskHint: 'Dekati NPC yang ditandai panah emas lalu tekan E / Sapa (F).',
    targetSelector: '#btnWave',
    layout: 'dock',
    keycaps: ['E · Interaksi', 'F · Sapa NPC', 'Klik Karakter 3D'],
    touchKeycaps: ['Ketuk Sapa (F)', 'Ketuk NPC'],
    actionLabel: 'Arahkan ke Pak Joko →',
    targetAction: 'focus_npc',
    expandHud: false,
  },
  {
    id: 'krs',
    badge: 'SKENARIO 3 · SISTEM KRS',
    title: 'Ambil Paket KRS Semester 1',
    shortTitle: 'KRS',
    desc: 'Buka menu KRS (tab Semester di KHS) dan klik tombol "Ambil Paket Penuh Polinema" untuk mendaftarkan jadwal mata kuliah pertamamu.',
    taskHint: 'Buka tab Semester lalu ambil minimal 1 mata kuliah / paket KRS.',
    targetSelector: '#btnList',
    layout: 'dock',
    keycaps: ['KHS → Tab Semester', 'Ambil Paket KRS'],
    touchKeycaps: ['Ketuk KHS → Semester'],
    actionLabel: 'Buka Menu KRS →',
    targetAction: 'open_krs',
    expandHud: true,
  },
  {
    id: 'study',
    badge: 'LANGKAH 4 · KELAS & STUDIO',
    title: 'Masuk Kelas 3D & Studio Belajar',
    shortTitle: 'Studio',
    desc: 'Gunakan Studio Belajar untuk kartu Active Recall, antrean Review Adaptif (SRS), Peta Relasi 12 MK, Kamus Istilah, hingga langsung masuk ruang Kelas 3D.',
    taskHint: 'Buka Studio Belajar atau masuk ke gedung kelas 3D.',
    targetSelector: '#btnStudyHud',
    layout: 'dock',
    keycaps: ['Studio · Belajar & SRS', 'E · Masuk Gedung'],
    touchKeycaps: ['Ketuk Studio'],
    actionLabel: 'Buka Studio →',
    targetAction: 'open_study',
    expandHud: true,
  },
  {
    id: 'business',
    badge: 'LANGKAH 5 · USAHA NYATA',
    title: 'Jalankan Bisnis di BIZHUB',
    shortTitle: 'Usaha',
    desc: 'Pilih unit usaha (Kopi Vokasi, KasirKu Digital, atau Vokasi Wear), beli stok kulakan, layani shift pembeli, dan bayar pajak 0,5%.',
    taskHint: 'Buka menu Usaha untuk melihat dashboard BIZHUB.',
    targetSelector: '#btnBizHud',
    layout: 'dock',
    keycaps: ['Usaha · BIZHUB & Modul'],
    touchKeycaps: ['Ketuk Usaha'],
    actionLabel: 'Buka Usaha →',
    targetAction: 'open_biz',
    expandHud: true,
  },
  {
    id: 'map_vehicle',
    badge: 'LANGKAH 6 · DUNIA & KENDARAAN',
    title: 'Peta Malang 3D, Kendaraan & Mabar',
    shortTitle: 'Dunia',
    desc: 'Buka Dunia (M) untuk GPS Malang Raya, tekan 1–5 / B untuk kendaraan, Hidup (I) untuk Toko/Wisata, dan ⚙️ → Mabar untuk main bareng.',
    taskHint: 'Buka Peta Dunia, menu Hidup, atau ganti kendaraan.',
    targetSelector: '#btnWorldMap',
    layout: 'dock',
    keycaps: ['M · Peta', 'I · Hidup', 'B / 1–5 · Kendaraan'],
    touchKeycaps: ['Ketuk Dunia / Hidup'],
    actionLabel: 'Buka Peta →',
    targetAction: 'open_map',
    expandHud: true,
  },
  {
    id: 'complete',
    badge: 'ORIENTASI SELESAI 🎉',
    title: 'Kamu Siap Menaklukkan Kampus!',
    shortTitle: 'Selesai',
    desc: 'Kontrol 3D, interaksi NPC, dan sistem KRS sudah dikuasai! Ikuti petunjuk "Langkah:" di kiri atas kapan saja hingga Sidang Akhir & Wisuda Graha Polinema.',
    taskHint: 'Ulangi skenario ini kapan saja lewat menu Pause (Esc / ⏸️) → Ulangi Tutorial Orientasi.',
    targetSelector: null,
    layout: 'modal',
    keycaps: ['Esc / P · Pause & Ulangi', 'H · Lipat HUD', 'R · Reset Kamera'],
    touchKeycaps: ['⏸️ · Pause & Ulangi', '▾ · Lipat HUD'],
    actionLabel: 'Mulai Kuliah →',
    targetAction: 'start_krs',
    expandHud: false,
  },
];

export function computeTutorialProgressPct(stepIdx: number): number {
  const total = Math.max(1, TUTORIAL_STEPS.length - 1);
  const clamped = Math.max(0, Math.min(total, Math.floor(Number(stepIdx) || 0)));
  return Math.round((clamped / total) * 100);
}

export function evaluateWaypointReached(
  px: number,
  pz: number,
  wx: number,
  wz: number,
  radiusM: number = TUTORIAL_MOVE_THRESHOLDS.waypointRadiusM,
): boolean {
  const dx = (Number(px) || 0) - (Number(wx) || 0);
  const dz = (Number(pz) || 0) - (Number(wz) || 0);
  const r = Math.max(0.5, Number(radiusM) || TUTORIAL_MOVE_THRESHOLDS.waypointRadiusM);
  return Math.hypot(dx, dz) <= r;
}

export function evaluateMoveSubtasks(signals: TutorialSignals): MoveSubtaskState {
  const s = signals || {};
  const moved =
    Boolean(s.reachedWaypoint) || (Number(s.movedDistM) || 0) >= TUTORIAL_MOVE_THRESHOLDS.minDistM;
  const camera = (Number(s.yawAccumRad) || 0) >= TUTORIAL_MOVE_THRESHOLDS.minYawRad;
  const jumped = (Number(s.jumpCount) || 0) >= TUTORIAL_MOVE_THRESHOLDS.minJumps;
  const doneCount = (moved ? 1 : 0) + (camera ? 1 : 0) + (jumped ? 1 : 0);
  return {
    moved,
    camera,
    jumped,
    doneCount,
    allDone: doneCount === 3,
  };
}

export function evaluateTutorialCompletion(
  stepId: TutorialStepId,
  signals: TutorialSignals,
): boolean {
  if (!signals) return false;
  switch (stepId) {
    case 'move':
      return evaluateMoveSubtasks(signals).allDone;
    case 'npc':
      return Boolean(signals.npcTalked);
    case 'krs': {
      const startCnt = Math.max(0, Number(signals.krsCountAtStart) || 0);
      const curCnt = Math.max(0, Number(signals.krsCount) || 0);
      if (startCnt === 0) return curCnt > 0;
      return Boolean(signals.openedKrsTab);
    }
    case 'study':
      return Boolean(signals.openedStudy) || Boolean(signals.enteredBuilding);
    case 'business':
      return Boolean(signals.openedBiz);
    case 'map_vehicle':
      return Boolean(signals.openedMap) || Boolean(signals.openedLife) || Boolean(signals.usedVehicle);
    default:
      return false;
  }
}

export function claimTutorialReward(
  world: { tutorialRewardClaimed?: boolean; reputation?: number },
  sem: { money?: number; energy?: number },
  energyMax = 100,
): { granted: boolean; moneyDelta: number; reputationDelta: number; energyAfter: number } {
  if (world.tutorialRewardClaimed) {
    return {
      granted: false,
      moneyDelta: 0,
      reputationDelta: 0,
      energyAfter: Math.max(0, Math.min(energyMax, Number(sem.energy) || 0)),
    };
  }
  world.tutorialRewardClaimed = true;
  sem.money = Math.max(0, (Number(sem.money) || 0) + TUTORIAL_REWARD.money);
  world.reputation = Math.max(0, (Number(world.reputation) || 0) + TUTORIAL_REWARD.reputation);
  sem.energy = Math.max(Math.min(energyMax, TUTORIAL_REWARD.energyRestore), Math.min(energyMax, Number(sem.energy) || 0));
  return {
    granted: true,
    moneyDelta: TUTORIAL_REWARD.money,
    reputationDelta: TUTORIAL_REWARD.reputation,
    energyAfter: sem.energy,
  };
}
