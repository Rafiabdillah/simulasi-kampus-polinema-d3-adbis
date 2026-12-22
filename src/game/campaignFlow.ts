/**
 * 5-Chapter Campaign Flow Engine for Kampus Quest Polinema.
 * Ties together Misi Hari Pertama -> KRS & Kelas 3D -> BIZHUB -> UTS/UAS -> Sidang & Wisuda
 * with one-time idempotent milestone rewards and calm, single-focus HUD guidance dots.
 */

export type ChapterId =
  | 'ch1_first_day'
  | 'ch2_first_class'
  | 'ch3_bizhub'
  | 'ch4_midterm'
  | 'ch5_graduation';

export type ChapterCtaAction =
  | 'first_day'
  | 'krs'
  | 'class'
  | 'bizhub'
  | 'study'
  | 'capstone'
  | 'graduation';

export interface CampaignSnapshot {
  firstDayRewardClaimed: boolean;
  onboardingDone: boolean;
  krsCount: number;
  visitedCount: number;
  completedCourses: number;
  totalStars: number;
  ipk: number;
  week: number;
  hasVenture: boolean;
  ventureSalesCount: number;
  ventureRevenue: number;
  capstoneDone: boolean;
  chapterRewardsClaimed: string[];
}

export interface ChapterDef {
  id: ChapterId;
  number: number;
  icon: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  rewardRp: number;
  rewardRep: number;
  objectiveLabel: string;
}

export interface ChapterStatus extends ChapterDef {
  state: 'done' | 'active' | 'locked';
  done: boolean;
  claimed: boolean;
  claimable: boolean;
  progressText: string;
  progressPct: number;
  ctaLabel: string;
  ctaAction: ChapterCtaAction;
}

export interface CampaignEvalResult {
  chapters: ChapterStatus[];
  activeChapter: ChapterStatus;
  activeNumber: number;
  completedCount: number;
  totalChapters: number;
  pct: number;
  unclaimedIds: ChapterId[];
  allDone: boolean;
}

export interface HudGuidanceDots {
  flow: boolean;
  khs: boolean;
  study: boolean;
  biz: boolean;
  map: boolean;
}

export const CAMPAIGN_CHAPTERS: ChapterDef[] = [
  {
    id: 'ch1_first_day',
    number: 1,
    icon: '🔥',
    shortTitle: 'Maba Cuan',
    title: 'Bab 1: Maba Cuan Pertama',
    subtitle: 'Sapa Pak Joko, menangkan Tantangan Kilat ber-combo, dan layani 3 pembeli Kopi Vokasi.',
    rewardRp: 25000,
    rewardRep: 5,
    objectiveLabel: 'Selesaikan Misi Hari Pertama',
  },
  {
    id: 'ch2_first_class',
    number: 2,
    icon: '🎓',
    shortTitle: 'Kuliah',
    title: 'Bab 2: Kuliah Perdana',
    subtitle: 'Ambil KRS semester ini lalu hadiri minimal 1 ruang kelas 3D untuk mencatat presensi.',
    rewardRp: 35000,
    rewardRep: 6,
    objectiveLabel: 'Isi KRS & kunjungi 1 kelas',
  },
  {
    id: 'ch3_bizhub',
    number: 3,
    icon: '🏪',
    shortTitle: 'BIZHUB',
    title: 'Bab 3: Juragan BIZHUB',
    subtitle: 'Rintis usaha nyata mahasiswa dan catat penjualan pertamamu di Inkubator Bisnis BIZHUB.',
    rewardRp: 50000,
    rewardRep: 8,
    objectiveLabel: 'Buka usaha & raih penjualan pertama',
  },
  {
    id: 'ch4_midterm',
    number: 4,
    icon: '⚡',
    shortTitle: 'UTS/UAS',
    title: 'Bab 4: Pejuang UTS & UAS',
    subtitle: 'Tingkatkan pemahaman lewat Studio Belajar hingga IPK ≥ 2,50, ≥ 6 bintang, atau Minggu 8.',
    rewardRp: 75000,
    rewardRep: 10,
    objectiveLabel: 'IPK ≥ 2,50 / 6★ / Minggu 8',
  },
  {
    id: 'ch5_graduation',
    number: 5,
    icon: '🏆',
    shortTitle: 'Wisuda',
    title: 'Bab 5: Sidang Akhir & Wisuda',
    subtitle: 'Luluskan 12 mata kuliah D3 Adbis (24 SKS) lalu selesaikan Sidang Komprehensif di Plaza.',
    rewardRp: 100000,
    rewardRep: 20,
    objectiveLabel: '12 matkul lulus & Sidang selesai',
  },
];

function numSafe(v: unknown, min = 0): number {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, n);
}

function chapterDone(def: ChapterDef, snap: CampaignSnapshot): boolean {
  const krs = numSafe(snap.krsCount);
  const visited = numSafe(snap.visitedCount);
  const completed = numSafe(snap.completedCourses);
  const stars = numSafe(snap.totalStars);
  const ipk = numSafe(snap.ipk);
  const week = numSafe(snap.week, 1);
  const sales = numSafe(snap.ventureSalesCount);
  const rev = numSafe(snap.ventureRevenue);

  switch (def.id) {
    case 'ch1_first_day':
      return snap.firstDayRewardClaimed === true;
    case 'ch2_first_class':
      return krs > 0 && (visited > 0 || completed > 0);
    case 'ch3_bizhub':
      return snap.hasVenture === true && (sales > 0 || rev > 0);
    case 'ch4_midterm':
      return ipk >= 2.5 || stars >= 6 || week >= 8;
    case 'ch5_graduation':
      return snap.capstoneDone === true && completed >= 12;
  }
}

function chapterProgress(
  def: ChapterDef,
  snap: CampaignSnapshot,
  done: boolean,
): { text: string; pct: number; ctaLabel: string; ctaAction: ChapterCtaAction } {
  const krs = numSafe(snap.krsCount);
  const visited = numSafe(snap.visitedCount);
  const completed = Math.min(12, numSafe(snap.completedCourses));
  const stars = numSafe(snap.totalStars);
  const ipk = numSafe(snap.ipk);
  const week = numSafe(snap.week, 1);
  const sales = numSafe(snap.ventureSalesCount);
  const rev = numSafe(snap.ventureRevenue);

  if (def.id === 'ch1_first_day') {
    if (done) {
      return { text: 'Tuntas · Bonus Maba aktif', pct: 100, ctaLabel: 'Ulangi Misi', ctaAction: 'first_day' };
    }
    return {
      text: snap.onboardingDone ? 'Siap dikerjakan untuk bonus' : 'Langkah pertama maba',
      pct: snap.onboardingDone ? 35 : 0,
      ctaLabel: 'Gas Misi →',
      ctaAction: 'first_day',
    };
  }

  if (def.id === 'ch2_first_class') {
    if (done) {
      return { text: 'Tuntas · ' + Math.max(visited, completed) + ' kelas dihadiri', pct: 100, ctaLabel: 'Ke Kelas →', ctaAction: 'class' };
    }
    if (krs <= 0) {
      return { text: '0/2 · Ambil KRS dulu', pct: 0, ctaLabel: 'Ambil KRS →', ctaAction: 'krs' };
    }
    return { text: '1/2 · KRS siap (' + krs + '), masuk 1 kelas', pct: 50, ctaLabel: 'Masuk Kelas →', ctaAction: 'class' };
  }

  if (def.id === 'ch3_bizhub') {
    if (done) {
      const revTxt = rev > 0 ? ' · Omzet Rp' + Math.round(rev).toLocaleString('id-ID') : '';
      return { text: 'Tuntas' + revTxt, pct: 100, ctaLabel: 'Kelola Usaha →', ctaAction: 'bizhub' };
    }
    if (!snap.hasVenture) {
      return { text: '0/2 · Pilih usaha pertamamu', pct: 0, ctaLabel: 'Buka BIZHUB →', ctaAction: 'bizhub' };
    }
    return { text: '1/2 · Usaha berdiri (' + sales + ' jualan)', pct: 55, ctaLabel: 'Layani Pembeli →', ctaAction: 'bizhub' };
  }

  if (def.id === 'ch4_midterm') {
    const ipkPct = Math.min(100, Math.round((ipk / 2.5) * 100));
    const starPct = Math.min(100, Math.round((stars / 6) * 100));
    const wkPct = Math.min(100, Math.round((Math.min(week, 8) / 8) * 100));
    const bestPct = done ? 100 : Math.max(ipkPct, starPct, wkPct);
    if (done) {
      return { text: 'Tuntas · IPK ' + ipk.toFixed(2) + ' · ' + stars + '★', pct: 100, ctaLabel: 'Buka Studio →', ctaAction: 'study' };
    }
    return {
      text: 'IPK ' + ipk.toFixed(2) + '/2,50 · ' + stars + '/6★ · M' + week + '/8',
      pct: bestPct,
      ctaLabel: 'Belajar Kilat →',
      ctaAction: 'study',
    };
  }

  // ch5_graduation
  if (done) {
    return { text: 'Lulus Sempurna · 12/12 matkul & Sidang!', pct: 100, ctaLabel: 'Rayakan Wisuda →', ctaAction: 'graduation' };
  }
  const pct5 = Math.min(99, Math.round((completed / 12) * 85 + (snap.capstoneDone ? 15 : 0)));
  if (completed >= 12) {
    return { text: '12/12 lulus · Siap Sidang di Plaza!', pct: 90, ctaLabel: 'Mulai Sidang →', ctaAction: 'capstone' };
  }
  return {
    text: completed + '/12 mata kuliah lulus',
    pct: pct5,
    ctaLabel: krs <= 0 ? 'Ambil KRS →' : 'Ke Kelas →',
    ctaAction: krs <= 0 ? 'krs' : 'class',
  };
}

export function evaluateCampaign(snap: CampaignSnapshot): CampaignEvalResult {
  const claimedSet = new Set(Array.isArray(snap.chapterRewardsClaimed) ? snap.chapterRewardsClaimed : []);
  const doneFlags = CAMPAIGN_CHAPTERS.map((def) => chapterDone(def, snap));
  const firstIncompleteIdx = doneFlags.indexOf(false);
  const completedCount = doneFlags.filter(Boolean).length;
  const unclaimedIds: ChapterId[] = [];

  const chapters: ChapterStatus[] = CAMPAIGN_CHAPTERS.map((def, idx) => {
    const done = doneFlags[idx];
    const claimed = claimedSet.has(def.id);
    const claimable = done && !claimed;
    if (claimable) unclaimedIds.push(def.id);
    const state: 'done' | 'active' | 'locked' = done
      ? 'done'
      : idx === firstIncompleteIdx
        ? 'active'
        : 'locked';
    const prog = chapterProgress(def, snap, done);
    return {
      ...def,
      state,
      done,
      claimed,
      claimable,
      progressText: prog.text,
      progressPct: prog.pct,
      ctaLabel: prog.ctaLabel,
      ctaAction: prog.ctaAction,
    };
  });

  const activeIdx = firstIncompleteIdx >= 0 ? firstIncompleteIdx : chapters.length - 1;
  const activeChapter = chapters[activeIdx];
  const allDone = completedCount === chapters.length;

  return {
    chapters,
    activeChapter,
    activeNumber: activeChapter.number,
    completedCount,
    totalChapters: chapters.length,
    pct: Math.round((completedCount / chapters.length) * 100),
    unclaimedIds,
    allDone,
  };
}

export function getHudGuidanceDots(snap: CampaignSnapshot): HudGuidanceDots {
  const ev = evaluateCampaign(snap);
  const dots: HudGuidanceDots = {
    flow: ev.unclaimedIds.length > 0,
    khs: false,
    study: false,
    biz: false,
    map: false,
  };
  if (ev.allDone) return dots;

  switch (ev.activeChapter.id) {
    case 'ch1_first_day':
      dots.flow = true;
      break;
    case 'ch2_first_class':
      if (numSafe(snap.krsCount) <= 0) dots.khs = true;
      else dots.map = true;
      break;
    case 'ch3_bizhub':
      dots.biz = true;
      break;
    case 'ch4_midterm':
      dots.study = true;
      break;
    case 'ch5_graduation':
      if (numSafe(snap.completedCourses) < 12) dots.khs = true;
      else dots.map = true;
      break;
  }
  return dots;
}

export function claimChapterReward(
  world: { chapterRewardsClaimed?: string[]; reputation?: number },
  sem: { money?: number; energy?: number },
  chapterId: ChapterId,
  energyMax = 100,
): {
  granted: boolean;
  chapterId: ChapterId;
  moneyDelta: number;
  reputationDelta: number;
  energyAfter: number;
} {
  const def = CAMPAIGN_CHAPTERS.find((c) => c.id === chapterId);
  const curEnergy = Math.max(0, Math.min(energyMax, Number(sem.energy) || 0));
  if (!def) {
    return { granted: false, chapterId, moneyDelta: 0, reputationDelta: 0, energyAfter: curEnergy };
  }
  if (!Array.isArray(world.chapterRewardsClaimed)) {
    world.chapterRewardsClaimed = [];
  }
  if (world.chapterRewardsClaimed.indexOf(chapterId) > -1) {
    return { granted: false, chapterId, moneyDelta: 0, reputationDelta: 0, energyAfter: curEnergy };
  }
  world.chapterRewardsClaimed.push(chapterId);
  sem.money = Math.max(0, (Number(sem.money) || 0) + def.rewardRp);
  world.reputation = Math.max(0, (Number(world.reputation) || 0) + def.rewardRep);
  const energyAfter = Math.min(energyMax, curEnergy + 25);
  sem.energy = energyAfter;
  return {
    granted: true,
    chapterId,
    moneyDelta: def.rewardRp,
    reputationDelta: def.rewardRep,
    energyAfter,
  };
}

export function sanitizeChapterRewardsClaimed(raw: unknown): ChapterId[] {
  if (!Array.isArray(raw)) return [];
  const valid = new Set<string>(CAMPAIGN_CHAPTERS.map((c) => c.id));
  const out: ChapterId[] = [];
  for (let i = 0; i < raw.length; i++) {
    const it = raw[i];
    if (typeof it === 'string' && valid.has(it) && out.indexOf(it as ChapterId) < 0) {
      out.push(it as ChapterId);
    }
  }
  return out;
}
