/**
 * Sistem Pembelajaran Adaptif & Grafik Relasi Lintas Sistem Polinema.
 * Menghubungkan 12 Mata Kuliah ↔ 25 Modul Gedung Bisnis ↔ Usaha Nyata BIZHUB
 * ↔ Mentor/Pemangku Kepentingan NPC ↔ SRS, Topik Lemah & Penguasaan Harian.
 */

import { BUSINESS_MODULES } from './businessAcademy.ts';
import {
  COURSE_WORLD_LINKS,
  getDailyMasterySummary,
  type DailyMasteryState,
  type PedagogyState,
  type TopicSrsEntry,
} from './curriculum.ts';
import { VENTURE_STAKEHOLDERS } from './businessVenture.ts';

export type MentorId = 'pak_arif' | 'bu_nadia' | 'mas_bagas' | 'rina_loyal';
export type RecallConfidence = 'ulang' | 'ragu' | 'paham' | 'mantap';
export type SrsHealthStatus = 'baru' | 'perlu_ulang' | 'berkembang' | 'mantap';

export interface CourseSynergyNode {
  courseId: string;
  courseName: string;
  semesterTier: 1 | 2 | 3;
  prerequisiteIds: string[];
  stageIds: number[];
  linkedBusinessModules: string[];
  mentorId: MentorId;
  mentorName: string;
  worldZone: string;
  worldX: number;
  worldZ: number;
  realWorldImpact: string;
  bonusKind: 'demand' | 'hpp' | 'loyalty' | 'tax' | 'ops' | 'legal';
  capstoneSkill: string;
}

export const COURSE_SYNERGY_GRAPH: CourseSynergyNode[] = [
  {
    courseId: 'pri',
    courseName: 'Pengembangan Kepribadian',
    semesterTier: 1,
    prerequisiteIds: [],
    stageIds: [1, 3],
    linkedBusinessModules: ['biz_03_psych', 'biz_12_nego', 'biz_13_cs'],
    mentorId: 'rina_loyal',
    mentorName: 'Rina (Komunitas Pembeli)',
    worldZone: COURSE_WORLD_LINKS.pri.regionName,
    worldX: COURSE_WORLD_LINKS.pri.x,
    worldZ: COURSE_WORLD_LINKS.pri.z,
    realWorldImpact: '+4 poin loyalitas pelanggan per bintang & repeat order',
    bonusKind: 'loyalty',
    capstoneSkill: 'Empati layanan, penanganan komplain & etika komunikasi',
  },
  {
    courseId: 'eng',
    courseName: 'English for Communication',
    semesterTier: 1,
    prerequisiteIds: [],
    stageIds: [1, 3],
    linkedBusinessModules: ['biz_01_bmc', 'biz_11_sales', 'biz_12_nego'],
    mentorId: 'bu_nadia',
    mentorName: 'Bu Nadia R. (Inkubator)',
    worldZone: COURSE_WORLD_LINKS.eng.regionName,
    worldX: COURSE_WORLD_LINKS.eng.x,
    worldZ: COURSE_WORLD_LINKS.eng.z,
    realWorldImpact: '+4% permintaan segmen wisata & klien global per bintang',
    bonusKind: 'demand',
    capstoneSkill: 'Korespondensi ekspor, negosiasi & pitch dwibahasa',
  },
  {
    courseId: 'civ',
    courseName: 'Kewarganegaraan',
    semesterTier: 1,
    prerequisiteIds: [],
    stageIds: [5, 6],
    linkedBusinessModules: ['biz_19_legal', 'biz_25_ethics'],
    mentorId: 'bu_nadia',
    mentorName: 'Bu Nadia R. (Inkubator)',
    worldZone: COURSE_WORLD_LINKS.civ.regionName,
    worldX: COURSE_WORLD_LINKS.civ.x,
    worldZ: COURSE_WORLD_LINKS.civ.z,
    realWorldImpact: '+2 reputasi tambahan saat usaha patuh regulasi publik',
    bonusKind: 'legal',
    capstoneSkill: 'Tata kelola publik, kepatuhan hukum & etika warga',
  },
  {
    courseId: 'man',
    courseName: 'Bahasa Mandarin Komprehensif Dasar',
    semesterTier: 1,
    prerequisiteIds: [],
    stageIds: [3, 4],
    linkedBusinessModules: ['biz_12_nego', 'biz_14_supply'],
    mentorId: 'mas_bagas',
    mentorName: 'Mas Bagas (Pemasok)',
    worldZone: COURSE_WORLD_LINKS.man.regionName,
    worldX: COURSE_WORLD_LINKS.man.x,
    worldZ: COURSE_WORLD_LINKS.man.z,
    realWorldImpact: '-3% harga kulakan grosir & kelancaran negosiasi pemasok',
    bonusKind: 'hpp',
    capstoneSkill: 'Nada pinyin, MOQ & negosiasi pengadaan impor',
  },
  {
    courseId: 'lap',
    courseName: 'Laporan Bisnis',
    semesterTier: 2,
    prerequisiteIds: [],
    stageIds: [2, 6],
    linkedBusinessModules: ['biz_05_math', 'biz_06_hpp', 'biz_07_accounting', 'biz_08_cashflow'],
    mentorId: 'pak_arif',
    mentorName: 'Pak Arif W. (Auditor)',
    worldZone: COURSE_WORLD_LINKS.lap.regionName,
    worldX: COURSE_WORLD_LINKS.lap.x,
    worldZ: COURSE_WORLD_LINKS.lap.z,
    realWorldImpact: '-4% pemborosan HPP & pelaporan keuangan usaha rapi',
    bonusKind: 'hpp',
    capstoneSkill: 'Piramida Minto BLUF, memo resmi & laporan visual data',
  },
  {
    courseId: 'mkt',
    courseName: 'Manajemen Pemasaran',
    semesterTier: 2,
    prerequisiteIds: ['pri'],
    stageIds: [1, 3],
    linkedBusinessModules: ['biz_02_market', 'biz_04_product', 'biz_10_marketing', 'biz_11_sales'],
    mentorId: 'bu_nadia',
    mentorName: 'Bu Nadia R. (Inkubator)',
    worldZone: COURSE_WORLD_LINKS.mkt.regionName,
    worldX: COURSE_WORLD_LINKS.mkt.x,
    worldZ: COURSE_WORLD_LINKS.mkt.z,
    realWorldImpact: '+8% permintaan pasar per bintang & optimasi LTV:CAC',
    bonusKind: 'demand',
    capstoneSkill: 'Positioning, pricing, funnel akuisisi & retensi',
  },
  {
    courseId: 'sdm',
    courseName: 'Administrasi SDM',
    semesterTier: 2,
    prerequisiteIds: ['pri'],
    stageIds: [4, 5],
    linkedBusinessModules: ['biz_16_ops', 'biz_20_hr'],
    mentorId: 'bu_nadia',
    mentorName: 'Bu Nadia R. (Inkubator)',
    worldZone: COURSE_WORLD_LINKS.sdm.regionName,
    worldX: COURSE_WORLD_LINKS.sdm.x,
    worldZ: COURSE_WORLD_LINKS.sdm.z,
    realWorldImpact: '-6% biaya operasional tetap per shift produksi',
    bonusKind: 'ops',
    capstoneSkill: 'SOP tim, delegasi shift, KPI & resolusi konflik',
  },
  {
    courseId: 'web',
    courseName: 'Komputer untuk Web Database dan Web Publish',
    semesterTier: 2,
    prerequisiteIds: ['lap'],
    stageIds: [4, 6],
    linkedBusinessModules: ['biz_17_admin', 'biz_18_digital', 'biz_22_stats'],
    mentorId: 'pak_arif',
    mentorName: 'Pak Arif W. (Auditor)',
    worldZone: COURSE_WORLD_LINKS.web.regionName,
    worldX: COURSE_WORLD_LINKS.web.x,
    worldZ: COURSE_WORLD_LINKS.web.z,
    realWorldImpact: '+5% konversi repeat order digital & data POS rapi',
    bonusKind: 'loyalty',
    capstoneSkill: 'ERD 1NF–3NF, SQL CRUD, RBAC & keamanan database web',
  },
  {
    courseId: 'tax',
    courseName: 'Perpajakan',
    semesterTier: 3,
    prerequisiteIds: ['lap'],
    stageIds: [2, 5],
    linkedBusinessModules: ['biz_08_cashflow', 'biz_09_tax', 'biz_23_finadv'],
    mentorId: 'pak_arif',
    mentorName: 'Pak Arif W. (Auditor)',
    worldZone: COURSE_WORLD_LINKS.tax.regionName,
    worldX: COURSE_WORLD_LINKS.tax.x,
    worldZ: COURSE_WORLD_LINKS.tax.z,
    realWorldImpact: 'Hitung PPh Final UMKM 0,5% & PPN otomatis bebas denda',
    bonusKind: 'tax',
    capstoneSkill: 'Kepatuhan pajak usaha, faktur PPN & perencanaan kas',
  },
  {
    courseId: 'rit',
    courseName: 'Manajemen Ritel',
    semesterTier: 3,
    prerequisiteIds: ['mkt'],
    stageIds: [3, 4],
    linkedBusinessModules: ['biz_13_cs', 'biz_14_supply', 'biz_15_inventory', 'biz_16_ops'],
    mentorId: 'mas_bagas',
    mentorName: 'Mas Bagas (Pemasok)',
    worldZone: COURSE_WORLD_LINKS.rit.regionName,
    worldX: COURSE_WORLD_LINKS.rit.x,
    worldZ: COURSE_WORLD_LINKS.rit.z,
    realWorldImpact: '+5% efisiensi stok FEFO, EOQ & display toko BIZHUB',
    bonusKind: 'ops',
    capstoneSkill: 'Pengendalian stok ROP/EOQ, visual merchandising & QC',
  },
  {
    courseId: 'eth',
    courseName: 'Etika dan Hukum Bisnis',
    semesterTier: 3,
    prerequisiteIds: ['civ', 'sdm'],
    stageIds: [5, 6],
    linkedBusinessModules: ['biz_19_legal', 'biz_24_risk', 'biz_25_ethics'],
    mentorId: 'bu_nadia',
    mentorName: 'Bu Nadia R. (Inkubator)',
    worldZone: COURSE_WORLD_LINKS.eth.regionName,
    worldX: COURSE_WORLD_LINKS.eth.x,
    worldZ: COURSE_WORLD_LINKS.eth.z,
    realWorldImpact: 'Potongan biaya legalitas NIB & proteksi reputasi B2B',
    bonusKind: 'legal',
    capstoneSkill: 'Legalitas UD/CV/PT, HKI, kontrak & mitigasi risiko',
  },
  {
    courseId: 'evt',
    courseName: 'Proyek Mengelola Event',
    semesterTier: 3,
    prerequisiteIds: ['mkt', 'sdm'],
    stageIds: [4, 5, 6],
    linkedBusinessModules: ['biz_21_project', 'biz_22_stats', 'biz_24_risk'],
    mentorId: 'rina_loyal',
    mentorName: 'Rina (Komunitas Pembeli)',
    worldZone: COURSE_WORLD_LINKS.evt.regionName,
    worldX: COURSE_WORLD_LINKS.evt.x,
    worldZ: COURSE_WORLD_LINKS.evt.z,
    realWorldImpact: '+6% lonjakan pengunjung bazar & evaluasi proyek CPI/SPI',
    bonusKind: 'demand',
    capstoneSkill: 'Timeline, anggaran event, sponsorship & manajemen risiko',
  },
];

export function getCourseSynergyNode(courseId: string): CourseSynergyNode {
  return (
    COURSE_SYNERGY_GRAPH.find((n) => n.courseId === courseId) ||
    COURSE_SYNERGY_GRAPH[0]
  );
}

/**
 * Validasi integritas grafik relasi (semua modul bisnis & mentor nyata, tanpa siklus DAG).
 */
export function validateSynergyGraph(): {
  ok: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const validBizIds = new Set(BUSINESS_MODULES.map((m) => m.id));
  const validMentorIds = new Set(VENTURE_STAKEHOLDERS.map((s) => s.id));
  const nodeIds = new Set(COURSE_SYNERGY_GRAPH.map((n) => n.courseId));

  COURSE_SYNERGY_GRAPH.forEach((n) => {
    n.linkedBusinessModules.forEach((bid) => {
      if (!validBizIds.has(bid)) {
        errors.push(`Modul bisnis tidak ditemukan: ${bid} pada ${n.courseId}`);
      }
    });
    if (!validMentorIds.has(n.mentorId)) {
      errors.push(`Mentor tidak ditemukan: ${n.mentorId} pada ${n.courseId}`);
    }
    n.prerequisiteIds.forEach((pid) => {
      if (!nodeIds.has(pid)) {
        errors.push(`Prasyarat tidak ditemukan: ${pid} pada ${n.courseId}`);
      }
      if (pid === n.courseId) {
        errors.push(`Self-cycle prasyarat pada ${n.courseId}`);
      }
    });
  });

  // Cek siklus DAG dengan DFS 3-warna
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const byId = new Map(COURSE_SYNERGY_GRAPH.map((n) => [n.courseId, n]));
  function dfs(id: string): void {
    if (visited.has(id)) return;
    if (visiting.has(id)) {
      errors.push(`Siklus prasyarat terdeteksi di ${id}`);
      return;
    }
    visiting.add(id);
    const node = byId.get(id);
    if (node) {
      node.prerequisiteIds.forEach(dfs);
    }
    visiting.delete(id);
    visited.add(id);
  }
  COURSE_SYNERGY_GRAPH.forEach((n) => dfs(n.courseId));

  return { ok: errors.length === 0, errors };
}

export interface RecallQualityResult {
  srsConfidence: 'lupa' | 'ragu' | 'paham';
  correct: boolean;
  masteredCard: boolean;
  masteryPoints: number;
  label: string;
  intervalPreviewDays: number;
  feedback: string;
}

export function scoreRecallQuality(
  confidence: RecallConfidence,
  prevIntervalDays = 1,
  prevEase = 2.5,
): RecallQualityResult {
  const safeInt = Math.max(1, Number(prevIntervalDays) || 1);
  const safeEase = Math.max(1.3, Math.min(3.0, Number(prevEase) || 2.5));

  if (confidence === 'ulang') {
    return {
      srsConfidence: 'lupa',
      correct: false,
      masteredCard: false,
      masteryPoints: 2,
      label: 'Ulang Lagi',
      intervalPreviewDays: 1,
      feedback: 'Kartu tetap masuk prioritas utama agar konsep menguat di memori jangka panjang.',
    };
  }
  if (confidence === 'ragu') {
    return {
      srsConfidence: 'ragu',
      correct: true,
      masteredCard: false,
      masteryPoints: 5,
      label: 'Masih Ragu',
      intervalPreviewDays: Math.max(1, Math.round(safeInt * 1.2)),
      feedback: 'Bagus! Coba tinjau kembali contoh kasus & simulator untuk memantapkan pemahaman.',
    };
  }
  if (confidence === 'paham') {
    return {
      srsConfidence: 'paham',
      correct: true,
      masteredCard: true,
      masteryPoints: 8,
      label: 'Paham',
      intervalPreviewDays: Math.min(30, Math.max(2, Math.round(safeInt * safeEase * 0.85))),
      feedback: 'Tercatat paham! Interval pengulangan otomatis diperpanjang.',
    };
  }
  return {
    srsConfidence: 'paham',
    correct: true,
    masteredCard: true,
    masteryPoints: 12,
    label: 'Mantap',
    intervalPreviewDays: Math.min(30, Math.max(4, Math.round(safeInt * safeEase))),
    feedback: 'Penguasaan sangat kuat! Siap diterapkan langsung di Gedung Bisnis & Booth BIZHUB.',
  };
}

/**
 * Mengurutkan kartu flashcard agar kartu yang belum dikuasai tampil lebih awal
 * (prioritas adaptif, bukan siklus linear statis).
 */
export function buildMasteryFlashcardQueue<T extends { key: string }>(
  cards: T[],
  masteredKeys: string[] | undefined | null,
  isCourseWeak = false,
): {
  orderedCards: T[];
  unmasteredCount: number;
  masteredCount: number;
  priorityMode: 'remedial' | 'aktif' | 'review';
} {
  const masteredSet = new Set(Array.isArray(masteredKeys) ? masteredKeys : []);
  const unmastered: T[] = [];
  const mastered: T[] = [];
  cards.forEach((c) => {
    if (masteredSet.has(c.key)) mastered.push(c);
    else unmastered.push(c);
  });

  const priorityMode: 'remedial' | 'aktif' | 'review' =
    unmastered.length === 0 ? 'review' : isCourseWeak ? 'remedial' : 'aktif';

  return {
    orderedCards: [...unmastered, ...mastered],
    unmasteredCount: unmastered.length,
    masteredCount: mastered.length,
    priorityMode,
  };
}

export interface WeakCourseItem {
  courseId: string;
  name: string;
  short: string;
  weakTopicHits: number;
  srsWeakScore: number;
  srsAttempts: number;
  srsStatus: SrsHealthStatus;
  stars: number;
  urgencyScore: number;
  mentorId: MentorId;
  mentorName: string;
  linkedModuleId: string;
}

export interface EnrichedSynergyLink extends CourseSynergyNode {
  short: string;
  stars: number;
  unlocked: boolean;
  prereqsMet: boolean;
  unmetPrereqs: string[];
  linkedModulesDone: number;
  linkedModulesTotal: number;
  masteredCardsCount: number;
  srsStatus: SrsHealthStatus;
  srsIntervalDays: number;
  srsWeakScore: number;
  weakTopicHits: number;
  mentorAffinity: number;
}

export interface RecommendedLearningAction {
  kind: 'srs_review' | 'weak_drill' | 'prerequisite_course' | 'business_apply' | 'mentor_coach' | 'venture_shift';
  courseId: string;
  title: string;
  reason: string;
  actionLabel: string;
  targetTab: 'recall' | 'relasi' | 'diagnostik';
  linkedModuleId?: string;
}

export interface LearningProfileSummary {
  overallMasteryPct: number;
  totalStars: number;
  maxStars: number;
  totalCardsMastered: number;
  businessModulesDone: number;
  businessModulesTotal: number;
  dueReviewCount: number;
  unlockedBridgesCount: number;
  totalBridgesCount: number;
  daily: ReturnType<typeof getDailyMasterySummary>;
  weakCourses: WeakCourseItem[];
  synergyLinks: EnrichedSynergyLink[];
  nextRecommended: RecommendedLearningAction;
}

export function computeLearningProfile(params: {
  courses: Array<{ id: string; name: string; short: string }>;
  bestStars?: Record<string, number> | null;
  studyMastery?: Record<string, string[] | unknown> | null;
  srsMap?: PedagogyState | null;
  weakTopics?: Record<string, number> | null;
  dailyMastery?: Partial<DailyMasteryState> | null;
  dayIndex?: number;
  completedBusinessModules?: string[] | null;
  ventureLaunched?: boolean;
  npcAffinity?: Record<string, number> | null;
}): LearningProfileSummary {
  const bestStars = params.bestStars || {};
  const studyMastery = params.studyMastery || {};
  const srsMap = params.srsMap || {};
  const weakTopics = params.weakTopics || {};
  const bizDoneList = Array.isArray(params.completedBusinessModules)
    ? params.completedBusinessModules
    : [];
  const bizDoneSet = new Set(bizDoneList);
  const affinityMap = params.npcAffinity || {};
  const courseMap = new Map(params.courses.map((c) => [c.id, c]));

  let totalStars = 0;
  let totalCardsMastered = 0;
  let dueReviewCount = 0;
  let unlockedBridgesCount = 0;
  let srsHealthPoints = 0;

  const weakCourses: WeakCourseItem[] = [];

  const synergyLinks: EnrichedSynergyLink[] = COURSE_SYNERGY_GRAPH.map((node) => {
    const meta = courseMap.get(node.courseId);
    const stars = Math.max(0, Math.min(3, Math.round(Number(bestStars[node.courseId]) || 0)));
    totalStars += stars;
    const unlocked = stars > 0;
    if (unlocked) unlockedBridgesCount++;

    const rawMastered = studyMastery[node.courseId];
    const masteredCardsCount = Array.isArray(rawMastered) ? rawMastered.length : 0;
    totalCardsMastered += masteredCardsCount;

    const srs: TopicSrsEntry | undefined = srsMap[node.courseId];
    const srsAttempts = srs ? srs.attempts : 0;
    const srsWeakScore = srs ? srs.weakScore : stars === 0 ? 4 : 1;
    const srsIntervalDays = srs ? srs.intervalDays : 1;

    let weakTopicHits = 0;
    Object.keys(weakTopics).forEach((wk) => {
      if (wk.indexOf(node.courseId) === 0 && (Number(weakTopics[wk]) || 0) > 0) {
        weakTopicHits += Number(weakTopics[wk]) || 0;
      }
    });

    let srsStatus: SrsHealthStatus = 'baru';
    if (srsAttempts === 0 && masteredCardsCount === 0 && stars === 0) {
      srsStatus = 'baru';
    } else if (weakTopicHits > 0 || srsWeakScore >= 5) {
      srsStatus = 'perlu_ulang';
      dueReviewCount++;
    } else if (srsIntervalDays >= 4 || (stars >= 3 && srsWeakScore <= 1)) {
      srsStatus = 'mantap';
      srsHealthPoints += 1;
    } else {
      srsStatus = 'berkembang';
      srsHealthPoints += 0.55;
      if (srsWeakScore >= 3) dueReviewCount++;
    }

    const unmetPrereqs = node.prerequisiteIds.filter(
      (pid) => Math.max(0, Math.round(Number(bestStars[pid]) || 0)) === 0,
    );
    const linkedModulesDone = node.linkedBusinessModules.filter((bid) => bizDoneSet.has(bid)).length;
    const mentorAffinity = Math.max(0, Math.round(Number(affinityMap[node.mentorId]) || 0));

    const urgencyScore = weakTopicHits * 5 + (srsStatus === 'perlu_ulang' ? srsWeakScore * 2 : 0) + (stars === 0 ? 2 : 0);
    if (weakTopicHits > 0 || srsStatus === 'perlu_ulang' || (srsAttempts > 0 && srsWeakScore >= 4)) {
      weakCourses.push({
        courseId: node.courseId,
        name: meta ? meta.name : node.courseName,
        short: meta ? meta.short : node.courseName,
        weakTopicHits,
        srsWeakScore,
        srsAttempts,
        srsStatus,
        stars,
        urgencyScore,
        mentorId: node.mentorId,
        mentorName: node.mentorName,
        linkedModuleId: node.linkedBusinessModules[0] || 'biz_01_bmc',
      });
    }

    return {
      ...node,
      short: meta ? meta.short : node.courseName,
      stars,
      unlocked,
      prereqsMet: unmetPrereqs.length === 0,
      unmetPrereqs,
      linkedModulesDone,
      linkedModulesTotal: node.linkedBusinessModules.length,
      masteredCardsCount,
      srsStatus,
      srsIntervalDays,
      srsWeakScore,
      weakTopicHits,
      mentorAffinity,
    };
  });

  weakCourses.sort((a, b) => b.urgencyScore - a.urgencyScore);

  const maxStars = COURSE_SYNERGY_GRAPH.length * 3;
  const bizTotal = BUSINESS_MODULES.length;
  const starsRatio = maxStars > 0 ? totalStars / maxStars : 0;
  const cardRatio = Math.min(1, totalCardsMastered / (COURSE_SYNERGY_GRAPH.length * 6));
  const bizRatio = bizTotal > 0 ? Math.min(1, bizDoneSet.size / bizTotal) : 0;
  const srsRatio = srsHealthPoints / COURSE_SYNERGY_GRAPH.length;

  const overallMasteryPct = Math.round(
    Math.min(100, (starsRatio * 0.45 + cardRatio * 0.2 + bizRatio * 0.2 + srsRatio * 0.15) * 100),
  );

  // Rekomendasi langkah belajar berikutnya secara adaptif
  let nextRecommended: RecommendedLearningAction;
  const topWeak = weakCourses[0];
  const readyPrereq = synergyLinks.find((l) => !l.unlocked && l.prereqsMet);
  const unlockedNoBiz = synergyLinks.find(
    (l) => l.unlocked && l.linkedModulesDone < l.linkedModulesTotal,
  );

  if (topWeak && topWeak.weakTopicHits > 0) {
    nextRecommended = {
      kind: 'weak_drill',
      courseId: topWeak.courseId,
      title: `Perkuat Konsep ${topWeak.short}`,
      reason: `${topWeak.weakTopicHits} catatan keliru terdeteksi. Latih dengan Active Recall lalu uji ulang di kelas.`,
      actionLabel: 'Latih Active Recall →',
      targetTab: 'recall',
      linkedModuleId: topWeak.linkedModuleId,
    };
  } else if (topWeak && topWeak.srsStatus === 'perlu_ulang') {
    nextRecommended = {
      kind: 'srs_review',
      courseId: topWeak.courseId,
      title: `Jadwal Ulang SRS · ${topWeak.short}`,
      reason: `Skor penguatan perlu ditingkatkan agar bonus ke usaha BIZHUB tetap maksimal.`,
      actionLabel: 'Mulai Review SRS →',
      targetTab: 'recall',
      linkedModuleId: topWeak.linkedModuleId,
    };
  } else if (unlockedNoBiz) {
    nextRecommended = {
      kind: 'business_apply',
      courseId: unlockedNoBiz.courseId,
      title: `Terapkan ${unlockedNoBiz.short} di Gedung Bisnis`,
      reason: `Bintang kuliah sudah aktif. Selesaikan modul praktik bisnis terkait untuk membuka sinergi nyata.`,
      actionLabel: 'Buka Peta Relasi →',
      targetTab: 'relasi',
      linkedModuleId: unlockedNoBiz.linkedBusinessModules.find((id) => !bizDoneSet.has(id)) || unlockedNoBiz.linkedBusinessModules[0],
    };
  } else if (readyPrereq) {
    nextRecommended = {
      kind: 'prerequisite_course',
      courseId: readyPrereq.courseId,
      title: `Mulai Jalur ${readyPrereq.courseName}`,
      reason: `Semua prasyarat sudah siap. Dapatkan minimal 1 bintang untuk membuka bonus usaha.`,
      actionLabel: 'Pelajari Kartu →',
      targetTab: 'recall',
      linkedModuleId: readyPrereq.linkedBusinessModules[0],
    };
  } else if (!params.ventureLaunched) {
    nextRecommended = {
      kind: 'venture_shift',
      courseId: 'mkt',
      title: 'Aktifkan Booth Usaha Nyata BIZHUB',
      reason: 'Ilmu kelas & bisnis siap diuji lewat penjualan nyata, HPP, pajak, dan afinitas pemasok.',
      actionLabel: 'Lihat Sinergi Usaha →',
      targetTab: 'relasi',
      linkedModuleId: 'biz_01_bmc',
    };
  } else {
    nextRecommended = {
      kind: 'mentor_coach',
      courseId: 'lap',
      title: 'Mantapkan Penguasaan & Mentor',
      reason: 'Jaga streak harian & tingkatkan afinitas mentor untuk menekan biaya operasional booth.',
      actionLabel: 'Buka Diagnostik →',
      targetTab: 'diagnostik',
      linkedModuleId: 'biz_23_finadv',
    };
  }

  return {
    overallMasteryPct,
    totalStars,
    maxStars,
    totalCardsMastered,
    businessModulesDone: bizDoneSet.size,
    businessModulesTotal: bizTotal,
    dueReviewCount,
    unlockedBridgesCount,
    totalBridgesCount: COURSE_SYNERGY_GRAPH.length,
    daily: getDailyMasterySummary(params.dailyMastery, params.dayIndex || 0),
    weakCourses,
    synergyLinks,
    nextRecommended,
  };
}
