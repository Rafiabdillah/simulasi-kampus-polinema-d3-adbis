/**
 * Pure domain & simulation rules for Kampus Quest v4 (mirrors standalone index.html rules).
 */
import { defaultBusinessAcademyState, sanitizeBusinessAcademyState } from './businessAcademy.ts';
import { defaultBusinessVentureState, sanitizeBusinessVentureState } from './businessVenture.ts';
import { sanitizeChapterRewardsClaimed } from './campaignFlow.ts';
import { sanitizeStoryChoices, sanitizeJournalEntries, sanitizeDailyCastInteractions } from './campusStoryEngine.ts';
import { sanitizeGasingState } from './gasingPedagogy.ts';
import { sanitizeFightingStats } from './fightingEngine.ts';
import { TOTAL_PROGRAM_SEMESTERS, MIN_PKL_SEMESTER } from './kurikulum.ts';

export interface GradeTier {
  l: string;
  minPct: number;
  pts: number;
}

export interface CourseRef {
  id: string;
  sks: number;
  name: string;
}

export interface AssignmentDef {
  key: 'tugas1' | 'tugas2' | 'proyek';
  comp: 'tugas' | 'proyek';
  label: string;
  due: number;
}

export interface SemesterState {
  week: number;
  krs: string[];
  att: Record<string, { hadir: number; total: number }>;
  comp: Record<string, Partial<Record<'tugas' | 'kuis' | 'uts' | 'uas' | 'proyek', number>>>;
  ips: Record<string, number>;
  visited: Record<string, number>;
  work: Record<string, Record<string, { score: number; week: number }>>;
  remed: Record<string, number>;
  energy: number;
  money: number;
  read: Record<string, number>;
  print: Record<string, number>;
  no: number;
  history: Array<{ no: number; ips: number; grades: Record<string, { l: string; pts: number; sks: number }> }>;
  retake: string[];
  org: { hima: number; himaWeek: number; magang: number };
  group: Record<string, { help?: boolean; done?: boolean; score?: number; bonus?: number }>;
  benchRestWeek: number;
  benchRestCount: number;
  labWeek: number;
  labCount: number;
  basketWeek?: number;
  basketCount?: number;
  attRecordedWeek?: number;
  pklDone?: boolean;
  pklCompany?: string;
  laporanAkhirDone?: boolean;
  laporanAkhirTitle?: string;
}

export interface SaveState {
  name: string;
  nim: string;
  scores: Record<string, number>;
  best: Record<string, number>;
  attempts: Record<string, { n: number; last: number }>;
  final: Record<string, number>;
  sem: SemesterState;
  capstoneDone: boolean;
  avatar?: Record<string, unknown>;
  metaStats?: { labSuccess: number; arenaPlayed: number; arenaWins: number; arenaBest: number };
  ach?: string[];
  stamps?: string[];
  studyMastery?: Record<string, unknown>;
  world?: Record<string, unknown>;
  pedagogy?: {
    srs: Record<string, unknown>;
    weakTopics: Record<string, unknown>;
    gasingSolved?: Record<string, boolean>;
    gasingCritAck?: Record<string, boolean>;
    gasingStreak?: number;
    gasingBestStreak?: number;
  };
}

export interface LabQuestion {
  kind: 'sum' | 'avg' | 'max' | 'min' | 'ppn' | 'disc' | 'hadir';
  title: string;
  caption: string;
  headers: [string, string, string];
  rows: Array<{ cell: string; label: string; display: string; raw: number }>;
  prompt: string;
  formulaHint: string;
  answer: number;
  unit: 'rp' | 'pct';
}

export interface Obstacle2D {
  x: number;
  z: number;
  r: number;
}

export const SCHEMA_V = 5;
export const LEGACY_SCHEMA_V = 4;
export const QUESTIONS_PER_EXAM = 5;
export const PASS_MIN_PCT = 60;
export const EXAM_MIN_PCT = 40;
export const LOW_IPK_THRESHOLD = 2.0;
export const CUMLAUDE_MIN_IPK = 3.5;
export const SEM_WEEKS = 16;
export const UTS_WEEK = 8;
export const UAS_WEEK = 16;
export const MIN_ATTENDANCE = 0.75;
export const LATE_PENALTY_PER_WEEK = 20;
export const REMEDIAL_MAX = 1;

export const ENERGY_MAX = 100;
export const CLASS_ENERGY_COST = 8;
export const ASSIGNMENT_ENERGY_COST = 10;
export const FOOD_PRICE = 15000;
export const FOOD_ENERGY = 35;
export const KOPI_PRICE = 20000;
export const KOPI_ENERGY = 40;
export const PRINT_PRICE = 15000;
export const PRINT_BONUS = 5;
export const PRINT_MAX = 1;
export const READ_COST = 15;
export const READ_BONUS = 5;
export const READ_MAX = 3;
export const LAB_COST = 20;
export const LAB_BONUS = 10;
export const LAB_MAX_WEEK = 2;
export const KOMPEN_COST_ENERGY = 20;
export const WEEKLY_ALLOWANCE = 100000;
export const WEEK_REGEN = 25;
export const BENCH_REST_ENERGY = 10;
export const BENCH_REST_MAX_WEEK = 2;

export const HIMA_ENERGY = 15;
export const HIMA_REWARD = 25000;
export const MAGANG_ENERGY = 25;
export const MAGANG_REWARD = 60000;
export const MAGANG_MAX = 2;
export const GROUP_HELP_ENERGY = 20;
export const GROUP_HELP_GAIN = 15;
export const GROUP_BONUS_MAX = 10;
export const GROUP_PAR = 60;
export const GROUP_DIV = 4;

export const NPC_TEAM = [
  { name: 'Dewi', trait: 'Rajin', base: 85 },
  { name: 'Raka', trait: 'Santai', base: 55 },
];

export const GRADE_SCALE: GradeTier[] = [
  { l: 'A', minPct: 90, pts: 4.0 },
  { l: 'A-', minPct: 85, pts: 3.75 },
  { l: 'B+', minPct: 80, pts: 3.25 },
  { l: 'B', minPct: 75, pts: 3.0 },
  { l: 'B-', minPct: 70, pts: 2.75 },
  { l: 'C+', minPct: 65, pts: 2.5 },
  { l: 'C', minPct: 60, pts: 2.0 },
  { l: 'D', minPct: 40, pts: 1.0 },
  { l: 'E', minPct: 0, pts: 0.0 },
];

export const SKS_LIMITS = [
  { minIps: 3.0, max: 24 },
  { minIps: 2.5, max: 21 },
  { minIps: 2.0, max: 18 },
  { minIps: 0, max: 15 },
];

export const COMPONENT_WEIGHTS: Record<'hadir' | 'tugas' | 'kuis' | 'uts' | 'uas' | 'proyek', number> = {
  hadir: 0.1,
  tugas: 0.2,
  kuis: 0.15,
  uts: 0.2,
  uas: 0.25,
  proyek: 0.1,
};

export const ASSIGNMENTS: AssignmentDef[] = [
  { key: 'tugas1', comp: 'tugas', label: 'Tugas 1', due: 4 },
  { key: 'tugas2', comp: 'tugas', label: 'Tugas 2', due: 12 },
  { key: 'proyek', comp: 'proyek', label: 'Proyek', due: 14 },
];

export function semDefault(): SemesterState {
  return {
    week: 1,
    krs: [],
    att: {},
    comp: {},
    ips: {},
    visited: {},
    work: {},
    remed: {},
    energy: 100,
    money: 300000,
    read: {},
    print: {},
    no: 1,
    history: [],
    retake: [],
    org: { hima: 0, himaWeek: 0, magang: 0 },
    group: {},
    benchRestWeek: 0,
    benchRestCount: 0,
    labWeek: 0,
    labCount: 0,
    attRecordedWeek: 0,
    pklDone: false,
    pklCompany: '',
    laporanAkhirDone: false,
    laporanAkhirTitle: '',
  };
}

export function rp(n: number): string {
  return 'Rp' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function normAns(s: unknown): string {
  return String(s || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^["'`]+|["'`]+$/g, '')
    .replace(/[\s.,;:!?\-]+$/, '');
}

export function parseNum(s: unknown): number | null {
  const t = String(s || '')
    .toLowerCase()
    .replace(/rupiah|rp\.?|persen|unit|pcs|buah|orang|tiket|kali|jam|hari|%/g, ' ');
  const m = t.match(/-?\d[\d.,]*/);
  if (!m) return null;
  let r = m[0].replace(/[.,]+$/, '');
  const hasDot = r.indexOf('.') > -1;
  const hasCom = r.indexOf(',') > -1;
  if (hasDot && hasCom) {
    const dec = r.lastIndexOf('.') > r.lastIndexOf(',') ? '.' : ',';
    r = r.split(dec === ',' ? '.' : ',').join('').replace(dec, '.');
  } else if (hasDot || hasCom) {
    const sep = hasDot ? '.' : ',';
    const parts = r.split(sep);
    if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3 && parts[0].length <= 3 && parts[0] !== '0')) {
      r = parts.join('');
    } else {
      r = parts.join('.');
    }
  }
  const n = parseFloat(r);
  return Number.isNaN(n) ? null : n;
}

export function sameAnswer(input: string, accept: string): boolean {
  const a0 = parseNum(accept);
  if (a0 !== null && /^[\s\d.,rp%-]+$/i.test(accept)) {
    const v = parseNum(input);
    return v !== null && Math.abs(v - a0) < 1e-6;
  }
  return normAns(input) === normAns(accept);
}

export function gradeFromPct(pct: number): GradeTier {
  for (let i = 0; i < GRADE_SCALE.length; i++) {
    if (pct >= GRADE_SCALE[i].minPct) return GRADE_SCALE[i];
  }
  return GRADE_SCALE[GRADE_SCALE.length - 1];
}

export function gradeFromCorrect(n: number): GradeTier {
  return gradeFromPct((n / QUESTIONS_PER_EXAM) * 100);
}

export function sksLimit(ips: number): number {
  for (let i = 0; i < SKS_LIMITS.length; i++) {
    if (ips >= SKS_LIMITS[i].minIps) return SKS_LIMITS[i].max;
  }
  return SKS_LIMITS[SKS_LIMITS.length - 1].max;
}

export function krsSks(sem: SemesterState, courses: CourseRef[]): number {
  return sem.krs.reduce((t, id) => {
    const c = courses.find((x) => x.id === id);
    return t + (c ? c.sks : 0);
  }, 0);
}

export function krsAddBlock(
  sem: SemesterState,
  courses: CourseRef[],
  id: string,
  limit: number,
  passed?: string[],
): string {
  const isRetake = sem.retake.indexOf(id) > -1;
  if (!isRetake && passed && passed.indexOf(id) > -1) return 'Sudah lulus, tidak perlu diambil lagi.';
  if (sem.krs.indexOf(id) > -1) return 'Sudah ada di KRS.';
  const c = courses.find((x) => x.id === id);
  if (!c) return 'Mata kuliah tidak ditemukan.';
  if (krsSks(sem, courses) + c.sks > limit) return 'Melebihi batas ' + limit + ' SKS.';
  return '';
}

export function krsRemoveBlock(sem: SemesterState, id: string): string {
  if (sem.retake.indexOf(id) > -1) {
    return 'Mata kuliah wajib mengulang tidak boleh dihapus dari KRS.';
  }
  return '';
}

export function takeFullKrsPackage(
  sem: SemesterState,
  courses: CourseRef[],
  limit: number,
  passed: string[],
): { added: number; msg: string } {
  let added = 0;
  // Prioritaskan mata kuliah wajib mengulang terlebih dahulu
  const ordered = courses.slice().sort((a, b) => {
    const ar = sem.retake.indexOf(a.id) > -1 ? 0 : 1;
    const br = sem.retake.indexOf(b.id) > -1 ? 0 : 1;
    return ar - br;
  });
  for (const c of ordered) {
    if (krsAddBlock(sem, courses, c.id, limit, passed) === '') {
      sem.krs.push(c.id);
      added++;
    }
  }
  return {
    added,
    msg: added > 0 ? `Paket ${added} mata kuliah berhasil masuk KRS.` : 'Tidak ada mata kuliah baru yang dapat ditambahkan sesuai batas SKS.',
  };
}

export function attendancePct(sem: SemesterState, id: string): number {
  const a = sem.att[id];
  return a && a.total > 0 ? a.hadir / a.total : 0;
}

export function attendClassSession(sem: SemesterState, id: string): string {
  if (sem.krs.indexOf(id) < 0) return 'Mata kuliah belum diambil di KRS semester ini.';
  if (sem.visited[id] === sem.week) return '';
  if (sem.energy < CLASS_ENERGY_COST) {
    return 'Energi tidak cukup untuk mengikuti sesi kelas (' + CLASS_ENERGY_COST + ' energi). Makan di kantin, ngopi, atau istirahat dulu.';
  }
  sem.energy = Math.max(0, sem.energy - CLASS_ENERGY_COST);
  sem.visited[id] = sem.week;
  return '';
}

export function recordWeekAttendance(sem: SemesterState, week?: number): void {
  const targetWeek = Math.max(1, Math.min(SEM_WEEKS, Math.round(week ?? sem.week)));
  const lastRecorded = sem.attRecordedWeek || 0;
  if (targetWeek <= lastRecorded) return;
  sem.krs.forEach((id) => {
    const a = sem.att[id] || (sem.att[id] = { hadir: 0, total: 0 });
    const startW = Math.max(lastRecorded + 1, a.total + 1);
    for (let w = startW; w <= targetWeek; w++) {
      a.total++;
      if (sem.visited[id] === w) a.hadir++;
    }
  });
  sem.attRecordedWeek = targetWeek;
}

export function canTakeUas(sem: SemesterState, id: string): boolean {
  return attendancePct(sem, id) >= MIN_ATTENDANCE;
}

export function examEligibility(
  sem: SemesterState,
  id: string,
): { allowed: boolean; slot: 'uts' | 'uas' | null; reason: string } {
  if (sem.krs.indexOf(id) < 0) {
    return {
      allowed: false,
      slot: null,
      reason: 'Mata kuliah belum diambil di KRS semester ini. Ambil di tab Semester terlebih dahulu atau pilih mode Latihan.',
    };
  }
  const c = sem.comp[id] || {};
  if (sem.week < UTS_WEEK) {
    return {
      allowed: false,
      slot: null,
      reason: 'Ujian UTS baru dibuka mulai Minggu ' + UTS_WEEK + '. Gunakan "Latihan & Kuis Mingguan" untuk meningkatkan komponen kuis.',
    };
  }
  if (sem.week >= UTS_WEEK && sem.week < UAS_WEEK) {
    if (typeof c.uts === 'number') {
      return {
        allowed: false,
        slot: null,
        reason: 'Nilai UTS sudah tercatat (' + Math.round(c.uts) + '). Pertahankan presensi untuk UAS pada Minggu ' + UAS_WEEK + '.',
      };
    }
    return { allowed: true, slot: 'uts', reason: '' };
  }
  // sem.week >= UAS_WEEK
  if (!canTakeUas(sem, id)) {
    return {
      allowed: false,
      slot: null,
      reason: 'Presensi di bawah ' + Math.round(MIN_ATTENDANCE * 100) + '%. Jalankan Jam Kompen di BAAK/Fasilitas terlebih dahulu.',
    };
  }
  if (typeof c.uas === 'number') {
    return {
      allowed: false,
      slot: null,
      reason: 'Nilai UAS sudah tercatat (' + Math.round(c.uas) + '). Jika nilai akhir di bawah ' + PASS_MIN_PCT + ', ajukan Remedial UAS di tab Semester.',
    };
  }
  return { allowed: true, slot: 'uas', reason: '' };
}

export function finalScore(sem: SemesterState, id: string): number | null {
  const c = sem.comp[id] || {};
  let t = 0;
  for (const k of Object.keys(COMPONENT_WEIGHTS) as Array<keyof typeof COMPONENT_WEIGHTS>) {
    const v = k === 'hadir' ? attendancePct(sem, id) * 100 : c[k];
    if (typeof v !== 'number' || Number.isNaN(v)) return null;
    t += Math.max(0, Math.min(100, v)) * COMPONENT_WEIGHTS[k];
  }
  return t;
}

export function hasPassingExams(sem: SemesterState, id: string): boolean {
  const c = sem.comp[id] || {};
  return typeof c.uts === 'number' && c.uts >= EXAM_MIN_PCT && typeof c.uas === 'number' && c.uas >= EXAM_MIN_PCT;
}

export function isCoursePassed(sem: SemesterState, id: string): boolean {
  const fs = finalScore(sem, id);
  if (fs == null || fs < PASS_MIN_PCT) return false;
  return hasPassingExams(sem, id);
}

/**
 * Nilai resmi mata kuliah (tidak pernah memakai skor kuis latihan `st.best`).
 * Digunakan untuk kelulusan, bintang resmi, IPK, dan penentuan selesai.
 */
export function officialGradeOf(st: SaveState, id: string): GradeTier | null {
  if (st.sem.krs.indexOf(id) > -1) {
    const fs = finalScore(st.sem, id);
    if (fs != null) {
      if (!hasPassingExams(st.sem, id) && fs >= PASS_MIN_PCT) {
        return GRADE_SCALE.find((g) => g.l === 'D') || GRADE_SCALE[GRADE_SCALE.length - 2];
      }
      return gradeFromPct(fs);
    }
  }
  if (st.final[id] != null) return gradeFromPct(st.final[id]);
  return null;
}

export function readBonus(sem: SemesterState, id: string): number {
  return Math.min(READ_MAX, sem.read[id] || 0) * READ_BONUS;
}

export function printBonus(sem: SemesterState, id: string): number {
  return Math.min(PRINT_MAX, (sem.print && sem.print[id]) || 0) * PRINT_BONUS;
}

export function groupBonus(sem: SemesterState, id: string): number {
  const g = sem.group[id];
  return g && g.done && typeof g.bonus === 'number' ? g.bonus : 0;
}

export function syncWork(sem: SemesterState, id: string): void {
  const w = sem.work[id] || {};
  const c = sem.comp[id] || (sem.comp[id] = {});
  (['tugas', 'proyek'] as const).forEach((cn) => {
    const vals: number[] = [];
    let pending = false;
    ASSIGNMENTS.forEach((a) => {
      if (a.comp !== cn) return;
      if (w[a.key]) vals.push(w[a.key].score);
      else if (sem.week > a.due) vals.push(0);
      else pending = true;
    });
    if (pending || !vals.length) delete c[cn];
    else c[cn] = vals.reduce((t, v) => t + v, 0) / vals.length;
  });
}

export function submitWork(sem: SemesterState, id: string, key: AssignmentDef['key'], base: number, docBonus = 0): string {
  const a = ASSIGNMENTS.find((x) => x.key === key);
  if (!a) return 'Tugas tidak dikenal.';
  if (sem.work[id] && sem.work[id][key]) return 'Sudah dikumpulkan.';
  if (sem.energy < ASSIGNMENT_ENERGY_COST) {
    return 'Energi tidak cukup untuk mengerjakan tugas (' + ASSIGNMENT_ENERGY_COST + ' energi). Makan di kantin atau istirahat dulu.';
  }
  sem.energy = Math.max(0, sem.energy - ASSIGNMENT_ENERGY_COST);
  const sc = Math.max(
    0,
    Math.min(100, base + readBonus(sem, id) + groupBonus(sem, id) + printBonus(sem, id) + docBonus) -
      Math.max(0, sem.week - a.due) * LATE_PENALTY_PER_WEEK,
  );
  (sem.work[id] || (sem.work[id] = {}))[key] = { score: sc, week: sem.week };
  syncWork(sem, id);
  return '';
}

export function remedialBlock(sem: SemesterState, id: string): string {
  const fs = finalScore(sem, id);
  if (fs == null) return 'Nilai akhir belum lengkap.';
  if (isCoursePassed(sem, id)) return 'Nilai sudah lulus.';
  if ((sem.remed[id] || 0) >= REMEDIAL_MAX) return 'Kesempatan remedial sudah dipakai.';
  return '';
}

export function startRemedial(sem: SemesterState, id: string): string {
  const why = remedialBlock(sem, id);
  if (why) return why;
  sem.remed[id] = (sem.remed[id] || 0) + 1;
  delete sem.comp[id].uas;
  return '';
}

export function doKompen(sem: SemesterState, id: string): string {
  if (sem.krs.indexOf(id) < 0) return 'Mata kuliah belum ada di KRS.';
  const a = sem.att[id];
  if (!a || a.total <= 0) return 'Belum ada catatan ketidakhadiran.';
  if (a.hadir >= a.total) return 'Presensi mata kuliah ini sudah 100% penuh.';
  if (sem.energy < KOMPEN_COST_ENERGY) return 'Energi tidak cukup untuk mengerjakan jam kompen (' + KOMPEN_COST_ENERGY + ' energi).';
  sem.energy -= KOMPEN_COST_ENERGY;
  a.hadir++;
  return '';
}

export function eatFood(sem: SemesterState): string {
  if (sem.energy >= ENERGY_MAX) return 'Energi sudah penuh.';
  if (sem.money < FOOD_PRICE) return 'Uang saku tidak cukup.';
  sem.money -= FOOD_PRICE;
  sem.energy = Math.min(ENERGY_MAX, sem.energy + FOOD_ENERGY);
  return '';
}

export function buyKopi(sem: SemesterState): string {
  if (sem.energy >= ENERGY_MAX) return 'Energi sudah penuh.';
  if (sem.money < KOPI_PRICE) return 'Uang saku tidak cukup.';
  sem.money -= KOPI_PRICE;
  sem.energy = Math.min(ENERGY_MAX, sem.energy + KOPI_ENERGY);
  return '';
}

export function buyPrintService(sem: SemesterState, id: string): string {
  if (sem.krs.indexOf(id) < 0) return 'Mata kuliah belum ada di KRS.';
  if (!sem.print) sem.print = {};
  if ((sem.print[id] || 0) >= PRINT_MAX) return 'Jilid & cetak dokumen matkul ini sudah dipakai.';
  if (sem.money < PRINT_PRICE) return 'Uang saku tidak cukup (' + rp(PRINT_PRICE) + ').';
  sem.money -= PRINT_PRICE;
  sem.print[id] = (sem.print[id] || 0) + 1;
  return '';
}

export function benchRest(sem: SemesterState): string {
  if (sem.benchRestWeek !== sem.week) {
    sem.benchRestWeek = sem.week;
    sem.benchRestCount = 0;
  }
  if (sem.energy >= ENERGY_MAX) return 'Energi sudah penuh (100/100).';
  if (sem.benchRestCount >= BENCH_REST_MAX_WEEK) {
    return 'Jatah istirahat bangku taman minggu ini habis (maks. ' + BENCH_REST_MAX_WEEK + ' kali).';
  }
  sem.benchRestCount++;
  sem.energy = Math.min(ENERGY_MAX, sem.energy + BENCH_REST_ENERGY);
  return '';
}

export function readModule(sem: SemesterState, id: string): string {
  if (sem.krs.indexOf(id) < 0) return 'Mata kuliah belum ada di KRS.';
  if ((sem.read[id] || 0) >= READ_MAX) return 'Bonus membaca sudah maksimal (' + READ_MAX + ' kali).';
  if (sem.energy < READ_COST) return 'Energi tidak cukup. Makan di kantin dulu.';
  sem.energy -= READ_COST;
  sem.read[id] = (sem.read[id] || 0) + 1;
  return '';
}

export const LAB_KINDS: LabQuestion['kind'][] = ['sum', 'avg', 'max', 'min', 'ppn', 'disc', 'hadir'];

export function makeLabQuestion(rnd: () => number, forcedKind?: LabQuestion['kind']): LabQuestion {
  const kind = forcedKind || LAB_KINDS[Math.floor(rnd() * LAB_KINDS.length) % LAB_KINDS.length];
  if (kind === 'sum') {
    const branches = ['Cabang Pusat', 'Cabang Timur', 'Cabang Barat', 'Cabang Selatan'];
    const rows = branches.map((b, i) => {
      const v = (12 + Math.floor(rnd() * 48)) * 10000;
      return { cell: 'B' + (i + 2), label: b, display: rp(v), raw: v };
    });
    const ans = rows.reduce((s, r) => s + r.raw, 0);
    return {
      kind,
      title: 'Rekap Total Omzet Cabang',
      caption: 'Data Penjualan Harian (sel B2:B5)',
      headers: ['Sel', 'Keterangan', 'Nilai'],
      rows,
      prompt: 'Hitung hasil =SUM(B2:B5) dalam rupiah:',
      formulaHint: '=SUM(B2:B5)',
      answer: ans,
      unit: 'rp',
    };
  }
  if (kind === 'avg') {
    const weeks = ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'];
    const baseVals = weeks.map(() => (20 + Math.floor(rnd() * 35)) * 4000);
    const rows = weeks.map((w, i) => ({
      cell: 'B' + (i + 2),
      label: w,
      display: rp(baseVals[i]),
      raw: baseVals[i],
    }));
    const ans = rows.reduce((s, r) => s + r.raw, 0) / 4;
    return {
      kind,
      title: 'Rata-rata Transaksi Mingguan',
      caption: 'Penjualan 4 Minggu Terakhir (sel B2:B5)',
      headers: ['Sel', 'Periode', 'Omzet'],
      rows,
      prompt: 'Hitung hasil =AVERAGE(B2:B5) dalam rupiah:',
      formulaHint: '=AVERAGE(B2:B5)',
      answer: ans,
      unit: 'rp',
    };
  }
  if (kind === 'max') {
    const products = ['Kertas A4 Rim', 'Tinta Printer', 'Map Arsip', 'Ordner Folio'];
    const rows = products.map((p, i) => {
      const v = (15 + Math.floor(rnd() * 80)) * 5000;
      return { cell: 'B' + (i + 2), label: p, display: rp(v), raw: v };
    });
    const ans = Math.max(...rows.map((r) => r.raw));
    return {
      kind,
      title: 'Nilai Penjualan Tertinggi ATK',
      caption: 'Laporan Penjualan Produk (sel B2:B5)',
      headers: ['Sel', 'Produk', 'Total'],
      rows,
      prompt: 'Hitung hasil =MAX(B2:B5) dalam rupiah:',
      formulaHint: '=MAX(B2:B5)',
      answer: ans,
      unit: 'rp',
    };
  }
  if (kind === 'min') {
    const divs = ['Divisi Pemasaran', 'Divisi Logistik', 'Divisi Keuangan', 'Divisi Umum'];
    const rows = divs.map((d, i) => {
      const v = (8 + Math.floor(rnd() * 45)) * 10000;
      return { cell: 'B' + (i + 2), label: d, display: rp(v), raw: v };
    });
    const ans = Math.min(...rows.map((r) => r.raw));
    return {
      kind,
      title: 'Biaya Operasional Terendah',
      caption: 'Pengeluaran Bulanan per Divisi (sel B2:B5)',
      headers: ['Sel', 'Divisi', 'Biaya'],
      rows,
      prompt: 'Hitung hasil =MIN(B2:B5) dalam rupiah:',
      formulaHint: '=MIN(B2:B5)',
      answer: ans,
      unit: 'rp',
    };
  }
  if (kind === 'ppn') {
    const items = ['Sewa Proyektor & Audio', 'Jasa Cetak Modul'];
    const rows = items.map((it, i) => {
      const v = (2 + Math.floor(rnd() * 9)) * 100000;
      return { cell: 'B' + (i + 2), label: it, display: rp(v), raw: v };
    });
    const subtotal = rows[0].raw + rows[1].raw;
    const ppn = Math.round(subtotal * 0.11);
    const total = subtotal + ppn;
    rows.push({ cell: 'B4', label: 'Subtotal (B2+B3)', display: rp(subtotal), raw: subtotal });
    return {
      kind,
      title: 'Total Faktur + PPN 12% (DPP 11/12)',
      caption: 'Perhitungan PPN Efektif 11% atas B2+B3',
      headers: ['Sel', 'Komponen', 'Nominal'],
      rows,
      prompt: 'Hitung Total Tagihan ke Pembeli = B4 + (12% × 11/12 × B4) dalam rupiah:',
      formulaHint: '=B4 + (0.12*(11/12)*B4)',
      answer: total,
      unit: 'rp',
    };
  }
  if (kind === 'disc') {
    const subtotal = (4 + Math.floor(rnd() * 12)) * 100000;
    const pctOpts = [10, 15, 20, 25];
    const discPct = pctOpts[Math.floor(rnd() * pctOpts.length) % pctOpts.length];
    const net = subtotal - (subtotal * discPct) / 100;
    const rows = [
      { cell: 'B2', label: 'Subtotal Pembelian', display: rp(subtotal), raw: subtotal },
      { cell: 'B3', label: 'Diskon Mitra (%)', display: discPct + '%', raw: discPct },
    ];
    return {
      kind,
      title: 'Total Bayar Setelah Diskon Grosir',
      caption: 'Simulasi Nota Penjualan B2B (sel B2:B3)',
      headers: ['Sel', 'Keterangan', 'Nilai'],
      rows,
      prompt: 'Hitung Total Bersih = B2 - (B2 * B3) dalam rupiah:',
      formulaHint: '=B2-(B2*B3)',
      answer: net,
      unit: 'rp',
    };
  }
  const presets = [
    { total: 16, hadir: 12 },
    { total: 20, hadir: 15 },
    { total: 20, hadir: 17 },
    { total: 20, hadir: 18 },
    { total: 25, hadir: 22 },
    { total: 10, hadir: 9 },
  ];
  const pick = presets[Math.floor(rnd() * presets.length) % presets.length];
  const pct = Math.round((pick.hadir / pick.total) * 100);
  const rows = [
    { cell: 'B2', label: 'Jumlah Hadir', display: pick.hadir + ' pertemuan', raw: pick.hadir },
    { cell: 'B3', label: 'Total Pertemuan', display: pick.total + ' pertemuan', raw: pick.total },
  ];
  return {
    kind: 'hadir',
    title: 'Rekap Persentase Kehadiran Kuliah',
    caption: 'Monitoring Syarat Minimal UAS 75% (sel B2:B3)',
    headers: ['Sel', 'Data Presensi', 'Jumlah'],
    rows,
    prompt: 'Hitung Persentase Kehadiran = (B2/B3)*100 (ketik angka persen, mis. 75):',
    formulaHint: '=(B2/B3)*100',
    answer: pct,
    unit: 'pct',
  };
}

export function labAnswer(
  sem: SemesterState,
  id: string,
  q: LabQuestion,
  input: string,
): { msg: string; ok: boolean } {
  if (sem.krs.indexOf(id) < 0) return { msg: 'Mata kuliah belum ada di KRS.', ok: false };
  if (sem.labWeek !== sem.week) {
    sem.labWeek = sem.week;
    sem.labCount = 0;
  }
  if (sem.energy < LAB_COST) return { msg: 'Energi tidak cukup. Makan di kantin dulu.', ok: false };
  sem.energy -= LAB_COST;
  const parsed = parseNum(input);
  const ok = parsed !== null && Math.abs(parsed - q.answer) < 1e-6;
  const ansStr = q.unit === 'rp' ? rp(q.answer) : q.answer + '%';
  if (ok) {
    if (sem.labCount < LAB_MAX_WEEK) {
      sem.labCount++;
      const c = sem.comp[id] || (sem.comp[id] = {});
      c.kuis = Math.min(100, (c.kuis || 0) + LAB_BONUS);
      return {
        msg: 'Benar (' + ansStr + '). Komponen kuis bertambah ' + LAB_BONUS + ' poin (jatah minggu ini ' + sem.labCount + '/' + LAB_MAX_WEEK + ').',
        ok: true,
      };
    }
    return {
      msg: 'Benar (' + ansStr + '), tetapi jatah bonus poin Lab minggu ini sudah penuh (' + LAB_MAX_WEEK + '/' + LAB_MAX_WEEK + ').',
      ok: true,
    };
  }
  return { msg: 'Belum tepat (jawaban: ' + ansStr + '). Energi tetap terpakai.', ok: false };
}

export function advanceWeek(sem: SemesterState): number {
  if (sem.week < SEM_WEEKS) {
    recordWeekAttendance(sem, sem.week);
    sem.week++;
    sem.energy = Math.min(ENERGY_MAX, sem.energy + WEEK_REGEN);
    sem.money += WEEKLY_ALLOWANCE;
  }
  sem.krs.forEach((id) => syncWork(sem, id));
  return sem.week;
}

export function himaJoin(sem: SemesterState): string {
  if (sem.org.himaWeek === sem.week) return 'Kegiatan HIMA minggu ini sudah diikuti.';
  if (sem.energy < HIMA_ENERGY) return 'Energi tidak cukup. Makan di kantin dulu.';
  sem.energy -= HIMA_ENERGY;
  sem.money += HIMA_REWARD;
  sem.org.hima++;
  sem.org.himaWeek = sem.week;
  return '';
}

export function doMagang(sem: SemesterState): string {
  if (sem.org.magang >= MAGANG_MAX) return 'Jatah magang semester ini habis (' + MAGANG_MAX + ' kali).';
  if (sem.energy < MAGANG_ENERGY) return 'Energi tidak cukup. Makan di kantin dulu.';
  sem.energy -= MAGANG_ENERGY;
  sem.money += MAGANG_REWARD;
  sem.org.magang++;
  return '';
}

export function groupHelp(sem: SemesterState, id: string): string {
  if (sem.krs.indexOf(id) < 0) return 'Mata kuliah belum ada di KRS.';
  const g = sem.group[id] || (sem.group[id] = {});
  if (g.done) return 'Tugas kelompok sudah selesai.';
  if (g.help) return 'Kamu sudah membantu teman di tugas ini.';
  if (sem.energy < GROUP_HELP_ENERGY) return 'Energi tidak cukup. Makan di kantin dulu.';
  sem.energy -= GROUP_HELP_ENERGY;
  g.help = true;
  return '';
}

export function groupFinish(sem: SemesterState, id: string): string {
  if (sem.krs.indexOf(id) < 0) return 'Mata kuliah belum ada di KRS.';
  const g = sem.group[id] || (sem.group[id] = {});
  if (g.done) return 'Tugas kelompok sudah selesai.';
  const me = (sem.comp[id] || {}).kuis;
  if (typeof me !== 'number') return 'Selesaikan satu latihan mata kuliah ini dulu agar kontribusimu ada.';
  const npc = NPC_TEAM.map((n) => n.base);
  let lo = 0;
  npc.forEach((v, i) => {
    if (v < npc[lo]) lo = i;
  });
  if (g.help) npc[lo] = Math.min(100, npc[lo] + GROUP_HELP_GAIN);
  const all = npc.concat([me]);
  const score = all.reduce((t, v) => t + v, 0) / all.length;
  const bonus = Math.max(0, Math.min(GROUP_BONUS_MAX, Math.round((score - GROUP_PAR) / GROUP_DIV)));
  g.done = true;
  g.score = score;
  g.bonus = bonus;
  return '';
}

export function closeSemester(st: SaveState, courses: CourseRef[]): string {
  const sem = st.sem;
  if (sem.week < SEM_WEEKS) return 'Semester baru selesai setelah minggu ' + SEM_WEEKS + '.';
  if (!sem.krs.length) return 'KRS kosong, tidak ada yang ditutup.';
  // Pastikan presensi Minggu 16 selalu ikut tercatat sebelum semester ditutup.
  recordWeekAttendance(sem, SEM_WEEKS);
  let pts = 0;
  let sks = 0;
  const grades: Record<string, { l: string; pts: number; sks: number }> = {};
  const retake: string[] = [];
  sem.krs.forEach((id) => {
    const c = courses.find((x) => x.id === id);
    if (!c) return;
    // Jangan pernah gunakan skor kuis latihan (st.best) sebagai pengganti nilai yang belum lengkap.
    const fs = finalScore(sem, id);
    const passedExamFloor = fs != null && hasPassingExams(sem, id);
    const passed = fs != null && fs >= PASS_MIN_PCT && passedExamFloor;
    const pct = fs != null ? fs : 0;
    let g = gradeFromPct(pct);
    if (fs != null && !passedExamFloor && g.pts >= 2.0) {
      g = GRADE_SCALE.find((tier) => tier.l === 'D') || GRADE_SCALE[GRADE_SCALE.length - 2];
    }
    pts += g.pts * c.sks;
    sks += c.sks;
    grades[id] = { l: g.l, pts: g.pts, sks: c.sks };
    if (passed) {
      st.final[id] = pct;
    } else {
      delete st.final[id];
      delete st.best[id];
      delete st.scores[id];
      delete st.attempts[id];
      retake.push(id);
    }
  });
  const ips = sks ? pts / sks : 0;
  const next = semDefault();
  next.no = sem.no + 1;
  next.history = sem.history.concat([{ no: sem.no, ips, grades }]);
  next.retake = retake;
  // Wajib mengulang otomatis masuk ke KRS semester berikutnya dan terkunci.
  next.krs = retake.slice();
  next.energy = sem.energy;
  next.money = sem.money;
  next.pklDone = !!sem.pklDone;
  next.pklCompany = sem.pklCompany || '';
  next.laporanAkhirDone = !!sem.laporanAkhirDone;
  next.laporanAkhirTitle = sem.laporanAkhirTitle || '';
  st.sem = next;
  return '';
}

export function lastIps(sem: SemesterState): number | null {
  return sem.history.length ? sem.history[sem.history.length - 1].ips : null;
}

export function cumulativeIpk(st: SaveState): {
  ipk: number;
  totalSks: number;
  totalPoints: number;
  completedSemesters: number;
} {
  const history = Array.isArray(st.sem?.history) ? st.sem.history : [];
  let totalPoints = 0;
  let totalSks = 0;
  for (const h of history) {
    const grades = h && h.grades ? h.grades : {};
    for (const id of Object.keys(grades)) {
      const g = grades[id];
      if (!g || typeof g.pts !== 'number' || typeof g.sks !== 'number') continue;
      totalPoints += g.pts * g.sks;
      totalSks += g.sks;
    }
  }
  return {
    ipk: totalSks > 0 ? totalPoints / totalSks : 0,
    totalSks,
    totalPoints,
    completedSemesters: history.length,
  };
}

export function lowIpkWarning(ipk: number, hasHistory: boolean): string {
  if (!hasHistory || ipk >= LOW_IPK_THRESHOLD) return '';
  return (
    'Peringatan IPK Rendah: IPK kumulatif ' +
    ipk.toFixed(2) +
    ' di bawah ' +
    LOW_IPK_THRESHOLD.toFixed(2) +
    '. Batas SKS dibatasi maksimal ' +
    sksLimit(ipk) +
    ' SKS. Fokus perbaiki nilai & tuntaskan mata kuliah wajib ulang.'
  );
}

export function completePkl(sem: SemesterState, company: string): string {
  if (sem.pklDone) return 'PKL/Magang sudah tercatat selesai.';
  const doneSem = Array.isArray(sem.history) ? sem.history.length : 0;
  if (sem.no < MIN_PKL_SEMESTER && doneSem < MIN_PKL_SEMESTER - 1) {
    return 'PKL/Magang baru dibuka pada Semester ' + MIN_PKL_SEMESTER + '.';
  }
  const clean = strIn(company, 80).trim();
  if (clean.length < 3) return 'Masukkan nama perusahaan/instansi tempat PKL (minimal 3 karakter).';
  sem.pklDone = true;
  sem.pklCompany = clean;
  return '';
}

export function submitLaporanAkhir(sem: SemesterState, title: string): string {
  if (!sem.pklDone) return 'Selesaikan PKL/Magang terlebih dahulu sebelum mengajukan Laporan Akhir.';
  if (sem.laporanAkhirDone) return 'Laporan Akhir sudah diajukan dan disetujui.';
  const clean = strIn(title, 120).trim();
  if (clean.length < 5) return 'Masukkan judul Laporan Akhir (minimal 5 karakter).';
  sem.laporanAkhirDone = true;
  sem.laporanAkhirTitle = clean;
  return '';
}

export function canEnterCapstone(st: SaveState): { allowed: boolean; reason: string } {
  const sem = st.sem;
  const completedSemesters = Array.isArray(sem.history) ? sem.history.length : 0;
  if (completedSemesters < TOTAL_PROGRAM_SEMESTERS) {
    return {
      allowed: false,
      reason:
        'Sidang Komprehensif terkunci. Selesaikan seluruh ' +
        TOTAL_PROGRAM_SEMESTERS +
        ' semester terlebih dahulu (' +
        completedSemesters +
        '/' +
        TOTAL_PROGRAM_SEMESTERS +
        ' selesai).',
    };
  }
  if (Array.isArray(sem.retake) && sem.retake.length > 0) {
    return {
      allowed: false,
      reason: 'Masih ada ' + sem.retake.length + ' mata kuliah wajib mengulang yang belum lulus.',
    };
  }
  if (!sem.pklDone) {
    return {
      allowed: false,
      reason: 'Selesaikan PKL/Magang terlebih dahulu di tab Semester sebelum mengikuti Sidang Komprehensif.',
    };
  }
  if (!sem.laporanAkhirDone) {
    return {
      allowed: false,
      reason: 'Ajukan Laporan Akhir terlebih dahulu di tab Semester sebelum mengikuti Sidang Komprehensif.',
    };
  }
  return { allowed: true, reason: '' };
}

export function canEnterGraduation(st: SaveState): { allowed: boolean; reason: string } {
  const cap = canEnterCapstone(st);
  if (!cap.allowed) return cap;
  if (!st.capstoneDone) {
    return {
      allowed: false,
      reason: 'Lulus Sidang Komprehensif di Plaza Utama terlebih dahulu untuk membuka prosesi Wisuda.',
    };
  }
  return { allowed: true, reason: '' };
}

export type GraduationEndingId = 'cumlaude' | 'tepat_waktu' | 'terlambat';

export function computeGraduationEnding(st: SaveState): {
  id: GraduationEndingId;
  label: string;
  badge: string;
  desc: string;
  ipk: number;
  totalSemesters: number;
} {
  const info = cumulativeIpk(st);
  const totalSemesters = Math.max(info.completedSemesters, st.sem.history.length);
  const onTime = totalSemesters <= TOTAL_PROGRAM_SEMESTERS;
  const hasRetake = Array.isArray(st.sem.retake) && st.sem.retake.length > 0;
  if (onTime && !hasRetake && info.ipk >= CUMLAUDE_MIN_IPK) {
    return {
      id: 'cumlaude',
      label: 'Cum Laude · Dengan Pujian',
      badge: 'Cum Laude',
      desc: 'Lulus tepat waktu ' + totalSemesters + ' semester dengan IPK ' + info.ipk.toFixed(2) + ' tanpa mata kuliah mengulang.',
      ipk: info.ipk,
      totalSemesters,
    };
  }
  if (onTime) {
    return {
      id: 'tepat_waktu',
      label: 'Lulus Tepat Waktu',
      badge: 'Tepat Waktu',
      desc: 'Lulus tepat waktu dalam ' + totalSemesters + ' semester dengan IPK kumulatif ' + info.ipk.toFixed(2) + '.',
      ipk: info.ipk,
      totalSemesters,
    };
  }
  return {
    id: 'terlambat',
    label: 'Lulus Terlambat',
    badge: 'Lulus Terlambat',
    desc: 'Menyelesaikan studi D3 dalam ' + totalSemesters + ' semester (lebih dari 6 semester) dengan IPK ' + info.ipk.toFixed(2) + '.',
    ipk: info.ipk,
    totalSemesters,
  };
}

export function advisorAdvice(sem: SemesterState, courses: CourseRef[]): string[] {
  const out: string[] = [];
  const nm = (id: string) => {
    const c = courses.find((x) => x.id === id);
    return c ? c.name : id;
  };
  if (sem.retake.length) out.push('Wajib mengulang: ' + sem.retake.map(nm).join(', ') + '. Sudah dikunci di KRS semester ini.');
  const ips = lastIps(sem);
  if (ips != null && ips < LOW_IPK_THRESHOLD) {
    out.push('IPS terakhir ' + ips.toFixed(2) + ', di bawah 2,00. Batas SKS-mu ' + sksLimit(ips) + '. Ambil beban yang bisa kamu selesaikan.');
  }
  if (!sem.krs.length) out.push('KRS masih kosong. Isi KRS sebelum memajukan minggu (bisa pakai Paket Penuh 24 SKS Polinema).');
  sem.krs.forEach((id) => {
    const a = sem.att[id];
    if (a && a.total > 0 && attendancePct(sem, id) < MIN_ATTENDANCE) {
      out.push('Presensi ' + nm(id) + ' ' + Math.round(attendancePct(sem, id) * 100) + '%, di bawah ' + Math.round(MIN_ATTENDANCE * 100) + '%. Datang ke kelas atau kerjakan Jam Kompen di Fasilitas agar boleh UAS.');
    }
    ASSIGNMENTS.forEach((as) => {
      const done = sem.work[id] && sem.work[id][as.key];
      const left = as.due - sem.week;
      if (!done && left >= 0 && left <= 1) {
        out.push(as.label + ' ' + nm(id) + ' jatuh tempo minggu ' + as.due + '.');
      }
    });
  });
  if (sem.energy < 30) out.push('Energi ' + sem.energy + '. Makan di kantin atau istirahat di bangku taman.');
  if (!out.length) out.push('Belum ada masalah yang terdeteksi. Pertahankan presensi dan kumpulkan tugas tepat waktu.');
  return out;
}

export interface Box2D {
  x: number;
  z: number;
  hw: number;
  hd: number;
}

export interface Box3D extends Box2D {
  minY?: number;
  h?: number;
}

export interface Obstacle3D extends Obstacle2D {
  minY?: number;
  h?: number;
}

export interface SupportHeightResult {
  supportY: number;
  ceilingY: number;
}

export interface ParkourCollisionResult {
  x: number;
  z: number;
  y: number;
  steppedUp: boolean;
  hitWall: boolean;
  wallNx: number;
  wallNz: number;
  ledgeTopY: number;
}

export function resolveCircleCollision(
  px: number,
  pz: number,
  obstacles: Obstacle2D[],
  playerRadius = 0.48,
): { x: number; z: number } {
  let x = px;
  let z = pz;
  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    const dx = x - o.x;
    const dz = z - o.z;
    const minD = playerRadius + o.r;
    const dist = Math.hypot(dx, dz);
    if (dist < minD) {
      if (dist > 0.0001) {
        const push = (minD - dist) / dist;
        x += dx * push;
        z += dz * push;
      } else {
        z += minD;
      }
    }
  }
  return { x, z };
}

export function resolveBoxCollision(
  px: number,
  pz: number,
  boxes: Box2D[],
  playerRadius = 0.48,
): { x: number; z: number } {
  let x = px;
  let z = pz;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    const cx = Math.max(b.x - b.hw, Math.min(b.x + b.hw, x));
    const cz = Math.max(b.z - b.hd, Math.min(b.z + b.hd, z));
    const dx = x - cx;
    const dz = z - cz;
    const dist = Math.hypot(dx, dz);
    if (dist === 0) {
      const ox = b.hw + playerRadius - Math.abs(x - b.x);
      const oz = b.hd + playerRadius - Math.abs(z - b.z);
      if (ox < oz) x += x >= b.x ? ox : -ox;
      else z += z >= b.z ? oz : -oz;
    } else if (dist < playerRadius) {
      const push = (playerRadius - dist) / dist;
      x += dx * push;
      z += dz * push;
    }
  }
  return { x, z };
}

export function computeSupportHeight(
  px: number,
  pz: number,
  py: number,
  boxes: Box3D[],
  obstacles: Obstacle3D[],
  groundY = 0,
  playerRadius = 0.44,
  stepAllowance = 0.44,
  playerHeight = 1.75,
): SupportHeightResult {
  let supportY = groundY;
  let ceilingY = Infinity;
  const footR = playerRadius * 0.82;

  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (Math.abs(px - b.x) < b.hw + footR && Math.abs(pz - b.z) < b.hd + footR) {
      const bMinY = typeof b.minY === 'number' ? b.minY : 0;
      const bTopY = bMinY + (typeof b.h === 'number' ? b.h : 20);
      if (bTopY <= py + stepAllowance && bTopY > supportY) {
        supportY = bTopY;
      } else if (bMinY >= py + Math.min(1.0, playerHeight * 0.55) && bMinY < ceilingY) {
        ceilingY = bMinY;
      }
    }
  }

  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    const dist = Math.hypot(px - o.x, pz - o.z);
    if (dist < o.r + footR) {
      const oMinY = typeof o.minY === 'number' ? o.minY : 0;
      const oTopY = oMinY + (typeof o.h === 'number' ? o.h : 20);
      if (oTopY <= py + stepAllowance && oTopY > supportY) {
        supportY = oTopY;
      } else if (oMinY >= py + Math.min(1.0, playerHeight * 0.55) && oMinY < ceilingY) {
        ceilingY = oMinY;
      }
    }
  }

  return { supportY, ceilingY };
}

export function resolveParkourCollision3D(
  px: number,
  pz: number,
  py: number,
  boxes: Box3D[],
  obstacles: Obstacle3D[],
  playerRadius = 0.44,
  playerHeight = 1.75,
  stepUpMax = 0.44,
): ParkourCollisionResult {
  let x = px;
  let z = pz;
  let y = py;
  let steppedUp = false;
  let hitWall = false;
  let wallNx = 0;
  let wallNz = 0;
  let ledgeTopY = y;

  // Iterative pass handles corners cleanly without jitter
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      const bMinY = typeof b.minY === 'number' ? b.minY : 0;
      const bTopY = bMinY + (typeof b.h === 'number' ? b.h : 20);
      if (bTopY <= y + 0.06 || bMinY >= y + playerHeight - 0.12) continue;

      const cx = Math.max(b.x - b.hw, Math.min(b.x + b.hw, x));
      const cz = Math.max(b.z - b.hd, Math.min(b.z + b.hd, z));
      const dx = x - cx;
      const dz = z - cz;
      const dist = Math.hypot(dx, dz);

      if (dist < playerRadius) {
        // Low ledge / stair / bridge plank auto step-up when headroom permits
        if (bTopY > y && bTopY <= y + stepUpMax) {
          y = bTopY;
          steppedUp = true;
          continue;
        }
        let nx = 0;
        let nz = 0;
        if (dist === 0) {
          const ox = b.hw + playerRadius - Math.abs(x - b.x);
          const oz = b.hd + playerRadius - Math.abs(z - b.z);
          if (ox < oz) {
            nx = x >= b.x ? 1 : -1;
            x += nx * ox;
          } else {
            nz = z >= b.z ? 1 : -1;
            z += nz * oz;
          }
        } else {
          nx = dx / dist;
          nz = dz / dist;
          const push = playerRadius - dist;
          x += nx * push;
          z += nz * push;
        }
        hitWall = true;
        wallNx = nx;
        wallNz = nz;
        if (bTopY > ledgeTopY) ledgeTopY = bTopY;
      }
    }

    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      const oMinY = typeof o.minY === 'number' ? o.minY : 0;
      const oTopY = oMinY + (typeof o.h === 'number' ? o.h : 20);
      if (oTopY <= y + 0.06 || oMinY >= y + playerHeight - 0.12) continue;

      const dx = x - o.x;
      const dz = z - o.z;
      const minD = playerRadius + o.r;
      const dist = Math.hypot(dx, dz);
      if (dist < minD) {
        if (oTopY > y && oTopY <= y + stepUpMax) {
          y = oTopY;
          steppedUp = true;
          continue;
        }
        let nx = 0;
        let nz = 1;
        if (dist > 0.0001) {
          nx = dx / dist;
          nz = dz / dist;
          const push = minD - dist;
          x += nx * push;
          z += nz * push;
        } else {
          z += minD;
        }
        hitWall = true;
        wallNx = nx;
        wallNz = nz;
        if (oTopY > ledgeTopY) ledgeTopY = oTopY;
      }
    }
  }

  return { x, z, y, steppedUp, hitWall, wallNx, wallNz, ledgeTopY };
}

export function numIn(v: unknown, min: number, max: number, def: number, int?: boolean): number {
  let n = Number(v);
  if (!Number.isFinite(n)) return def;
  if (int) n = Math.round(n);
  return Math.max(min, Math.min(max, n));
}

export function strIn(v: unknown, max: number): string {
  return typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, '').slice(0, max) : '';
}

export function sanitizeImport(raw: unknown, courseIds: string[]): { error?: string; state?: SaveState } {
  if (!raw || typeof raw !== 'object') return { error: 'Berkas ini bukan progres Kampus Quest.' };
  const r = raw as Record<string, unknown>;
  if (r.app !== 'kampus-quest') return { error: 'Berkas ini bukan progres Kampus Quest.' };
  const isLegacyV4 = r.v === LEGACY_SCHEMA_V;
  if (r.v !== SCHEMA_V && !isLegacyV4) {
    return { error: 'Versi berkas tidak cocok (didukung v' + LEGACY_SCHEMA_V + '–v' + SCHEMA_V + ').' };
  }
  const d = r.data as Record<string, unknown> | undefined;
  if (!d || typeof d !== 'object') return { error: 'Isi berkas kosong atau rusak.' };

  const sd = d.sem && typeof d.sem === 'object' ? (d.sem as Record<string, unknown>) : {};
  const se = semDefault();
  se.basketWeek = 0;
  se.basketCount = 0;
  const o: SaveState = {
    name: strIn(d.name, 60),
    nim: strIn(d.nim, 40),
    scores: {},
    best: {},
    attempts: {},
    final: {},
    capstoneDone: d.capstoneDone === true,
    sem: se,
    avatar: { gender: 'male', style: 'short', skin: 0xf1c9a5, glasses: false, bag: 0xf97316, hairColor: 0x1b1b1b, outfit: 'almamater', acc: 'none' },
    metaStats: { labSuccess: 0, arenaPlayed: 0, arenaWins: 0, arenaBest: 0 },
    ach: [],
    stamps: [],
    studyMastery: {},
    world: {
      inventory: { nasi_goreng: 1, pakan_herbivora: 1, kupon_pasar: 1 },
      vehicle: 'walk',
      unlockedVehicles: ['walk', 'bike', 'scooter', 'car', 'bus'],
      questsDone: [],
      npcAffinity: {},
      reputation: 15,
      dayIndex: 0,
      kosTier: 0,
      bizhubTier: 0,
      bizhubLastClaimDay: -1,
      weatherOverride: null,
      dailyStats: { steps: 0, studied: 0, earned: 0, spent: 0, animalsFed: 0, ridesPlayed: 0 },
      zooFedAnimals: {},
      simChallenges: {},
      claimedMpGrants: [],
      businessAcademy: defaultBusinessAcademyState(),
      businessVenture: defaultBusinessVentureState(),
    },
    pedagogy: { srs: {}, weakTopics: {} },
  };
  if (d.avatar && typeof d.avatar === 'object') {
    const av = d.avatar as Record<string, unknown>;
    const validStyles = ['short', 'fade', 'parted', 'wavy', 'ponytail', 'bun', 'hijab_navy', 'hijab_orange', 'hijab_teal'];
    const femaleStyles = ['wavy', 'ponytail', 'bun', 'hijab_navy', 'hijab_orange', 'hijab_teal'];
    const validOutfits = ['almamater', 'varsity', 'blazer', 'casual'];
    const validAccs = ['none', 'ribbon', 'cat_ears', 'beret', 'headphone'];
    const impSt = typeof av.style === 'string' && validStyles.includes(av.style) ? av.style : 'short';
    const impOut = typeof av.outfit === 'string' && validOutfits.includes(av.outfit) ? av.outfit : 'almamater';
    const impAcc = typeof av.acc === 'string' && validAccs.includes(av.acc) ? av.acc : 'none';
    const impGen = av.gender === 'female' || (av.gender !== 'male' && femaleStyles.includes(impSt)) ? 'female' : 'male';
    o.avatar = {
      gender: impGen,
      style: impSt,
      skin: numIn(av.skin, 0, 0xffffff, 0xf1c9a5, true),
      glasses: av.glasses === true,
      bag: numIn(av.bag, 0, 0xffffff, 0xf97316, true),
      hairColor: numIn(av.hairColor, 0, 0xffffff, 0x1b1b1b, true),
      outfit: impOut,
      acc: impAcc,
    };
  }
  if (d.metaStats && typeof d.metaStats === 'object') {
    const ms = d.metaStats as Record<string, unknown>;
    o.metaStats = {
      labSuccess: numIn(ms.labSuccess, 0, 9999, 0, true),
      arenaPlayed: numIn(ms.arenaPlayed, 0, 9999, 0, true),
      arenaWins: numIn(ms.arenaWins, 0, 9999, 0, true),
      arenaBest: numIn(ms.arenaBest, 0, 999999, 0, true),
    };
  }
  if (Array.isArray(d.ach)) {
    o.ach = d.ach.filter((x): x is string => typeof x === 'string').slice(0, 30);
  }
  if (Array.isArray(d.stamps)) {
    o.stamps = d.stamps
      .filter((x, idx, arr): x is string => typeof x === 'string' && x.length <= 32 && arr.indexOf(x) === idx)
      .slice(0, 40);
  }
  if (d.studyMastery && typeof d.studyMastery === 'object') {
    const smClean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(d.studyMastery as Record<string, unknown>).slice(0, 40)) {
      if (typeof v === 'number') smClean[strIn(k, 32)] = numIn(v, 0, 9999, 0, true);
      else if (typeof v === 'boolean') smClean[strIn(k, 32)] = v;
      else if (Array.isArray(v)) {
        smClean[strIn(k, 32)] = v
          .filter((item, idx, arr): item is string => typeof item === 'string' && item.length <= 48 && arr.indexOf(item) === idx)
          .slice(0, 30);
      }
    }
    o.studyMastery = smClean;
  }
  if (d.world && typeof d.world === 'object') {
    const w0 = d.world as Record<string, unknown>;
    const wOut = o.world!;
    if (w0.inventory && typeof w0.inventory === 'object') {
      const inv: Record<string, number> = {};
      for (const [ik, iv] of Object.entries(w0.inventory as Record<string, unknown>).slice(0, 40)) {
        inv[strIn(ik, 32)] = numIn(iv, 0, 999, 0, true);
      }
      wOut.inventory = inv;
    }
    const validVehicles = ['walk', 'bike', 'scooter', 'car', 'bus'];
    wOut.vehicle = typeof w0.vehicle === 'string' && validVehicles.includes(w0.vehicle) ? w0.vehicle : 'walk';
    if (Array.isArray(w0.unlockedVehicles)) {
      const uv = w0.unlockedVehicles.filter((x): x is string => typeof x === 'string' && validVehicles.includes(x));
      if (uv.length) wOut.unlockedVehicles = Array.from(new Set(['walk', ...uv]));
    }
    if (Array.isArray(w0.questsDone)) {
      wOut.questsDone = w0.questsDone.filter((x): x is string => typeof x === 'string').slice(0, 60);
    }
    if (w0.npcAffinity && typeof w0.npcAffinity === 'object') {
      const aff: Record<string, number> = {};
      for (const [ak, av2] of Object.entries(w0.npcAffinity as Record<string, unknown>).slice(0, 40)) {
        aff[strIn(ak, 32)] = numIn(av2, 0, 1000, 0, true);
      }
      wOut.npcAffinity = aff;
    }
    wOut.reputation = numIn(w0.reputation, 0, 99999, 15, true);
    wOut.dayIndex = numIn(w0.dayIndex, 0, 99999, 0, true);
    wOut.kosTier = numIn(w0.kosTier, 0, 3, 0, true);
    wOut.bizhubTier = numIn(w0.bizhubTier, 0, 3, 0, true);
    wOut.bizhubLastClaimDay = numIn(w0.bizhubLastClaimDay, -1, 99999, -1, true);
    if (w0.weatherOverride === 'cerah' || w0.weatherOverride === 'berawan' || w0.weatherOverride === 'hujan') {
      wOut.weatherOverride = w0.weatherOverride;
    } else {
      wOut.weatherOverride = null;
    }
    if (w0.dailyStats && typeof w0.dailyStats === 'object') {
      const ds = w0.dailyStats as Record<string, unknown>;
      wOut.dailyStats = {
        steps: numIn(ds.steps, 0, 1e7, 0, true),
        studied: numIn(ds.studied, 0, 9999, 0, true),
        earned: numIn(ds.earned, 0, 1e9, 0, true),
        spent: numIn(ds.spent, 0, 1e9, 0, true),
        animalsFed: numIn(ds.animalsFed, 0, 9999, 0, true),
        ridesPlayed: numIn(ds.ridesPlayed, 0, 9999, 0, true),
      };
    }
    if (w0.zooFedAnimals && typeof w0.zooFedAnimals === 'object') {
      const zf: Record<string, number> = {};
      for (const [zk, zv] of Object.entries(w0.zooFedAnimals as Record<string, unknown>).slice(0, 30)) {
        zf[strIn(zk, 32)] = numIn(zv, 0, 9999, 0, true);
      }
      wOut.zooFedAnimals = zf;
    }
    if (w0.simChallenges && typeof w0.simChallenges === 'object') {
      const sc: Record<string, boolean> = {};
      for (const [sk, sv] of Object.entries(w0.simChallenges as Record<string, unknown>).slice(0, 30)) {
        if (sv === true) sc[strIn(sk, 24)] = true;
      }
      wOut.simChallenges = sc;
    }
    if (Array.isArray(w0.claimedMpGrants)) {
      wOut.claimedMpGrants = w0.claimedMpGrants.filter((x): x is string => typeof x === 'string').slice(0, 120);
    }
    if (Array.isArray(w0.careerLicenses)) {
      wOut.careerLicenses = w0.careerLicenses
        .filter((x, i, a): x is string => typeof x === 'string' && validVehicles.includes(x) && a.indexOf(x) === i);
    }
    if (Array.isArray(w0.skills)) {
      wOut.skills = w0.skills.filter((x): x is string => typeof x === 'string').slice(0, 30);
    }
    if (Array.isArray(w0.collectibles)) {
      wOut.collectibles = w0.collectibles.filter((x): x is string => typeof x === 'string').slice(0, 30);
    }
    if (Array.isArray(w0.contractsDone)) {
      wOut.contractsDone = w0.contractsDone.filter((x): x is string => typeof x === 'string').slice(0, 40);
    }
    if (w0.dialogueChoices && typeof w0.dialogueChoices === 'object') {
      const dc: Record<string, string> = {};
      for (const [dk, dv] of Object.entries(w0.dialogueChoices as Record<string, unknown>).slice(0, 20)) {
        dc[strIn(dk, 24)] = strIn(dv, 32);
      }
      wOut.dialogueChoices = dc;
    }
    if (w0.seasonalEventOverride === 'pkkmb_maba' || w0.seasonalEventOverride === 'bazar_bizhub' || w0.seasonalEventOverride === 'brevet_pajak') {
      wOut.seasonalEventOverride = w0.seasonalEventOverride;
    }
    wOut.onboardingDone = !!w0.onboardingDone;
    wOut.tutorialRewardClaimed = !!w0.tutorialRewardClaimed;
    wOut.firstDayRewardClaimed = !!w0.firstDayRewardClaimed;
    wOut.chapterRewardsClaimed = sanitizeChapterRewardsClaimed(w0.chapterRewardsClaimed);
    wOut.storyChoices = sanitizeStoryChoices(w0.storyChoices);
    wOut.journalEntries = sanitizeJournalEntries(w0.journalEntries);
    wOut.dailyCastInteractions = sanitizeDailyCastInteractions(w0.dailyCastInteractions);
    wOut.fightingStats = sanitizeFightingStats(w0.fightingStats);
    if (w0.a11y && typeof w0.a11y === 'object') {
      const a0 = w0.a11y as Record<string, unknown>;
      wOut.a11y = {
        fontScale: a0.fontScale === 'large' ? 'large' : 'normal',
        colorblindMode: !!a0.colorblindMode,
        reducedMotion: !!a0.reducedMotion,
        highContrast: !!a0.highContrast,
        voiceMode: a0.voiceMode === 'tts' ? 'tts' : 'expressive',
        vehicleMode: a0.vehicleMode === 'career' ? 'career' : 'sandbox',
      };
    }
    wOut.businessAcademy = sanitizeBusinessAcademyState(w0.businessAcademy);
    wOut.businessVenture = sanitizeBusinessVentureState(w0.businessVenture);
  }
  if (d.pedagogy && typeof d.pedagogy === 'object') {
    const p0 = d.pedagogy as Record<string, unknown>;
    if (p0.srs && typeof p0.srs === 'object') {
      for (const [sk, rawEnt] of Object.entries(p0.srs as Record<string, unknown>).slice(0, 80)) {
        if (!rawEnt || typeof rawEnt !== 'object') continue;
        const it = rawEnt as Record<string, unknown>;
        const cid = strIn(it.courseId || sk, 40);
        // Preserve modern TopicSrsEntry; gracefully migrate legacy { box, nextWeek, reps } if present
        const legacyReps = numIn(it.reps, 0, 999, 0, true);
        const attempts = it.attempts != null ? numIn(it.attempts, 0, 9999, 0, true) : legacyReps;
        const correct = it.correct != null ? numIn(it.correct, 0, 9999, 0, true) : legacyReps;
        const streak = numIn(it.streak, 0, 999, 0, true);
        const intervalDays = it.intervalDays != null ? numIn(it.intervalDays, 1, 60, 1, true) : Math.max(1, numIn(it.box, 1, 4, 1, true) * 2);
        const ease = numIn(it.ease, 1.3, 3.0, 2.5);
        const weakScore = numIn(it.weakScore, 0, 20, 4, true);
        const lastReviewedWeek = it.lastReviewedWeek != null ? numIn(it.lastReviewedWeek, 0, 99, 0, true) : numIn(it.nextWeek, 0, 99, 0, true);
        o.pedagogy!.srs[strIn(sk, 40)] = {
          courseId: cid,
          attempts,
          correct,
          streak,
          intervalDays,
          ease,
          weakScore,
          lastReviewedWeek,
        };
      }
    }
    if (p0.weakTopics && typeof p0.weakTopics === 'object') {
      const wt: Record<string, number> = {};
      for (const [wk, wv] of Object.entries(p0.weakTopics as Record<string, unknown>).slice(0, 80)) {
        wt[strIn(wk, 40)] = numIn(wv, 0, 100, 0, true);
      }
      o.pedagogy!.weakTopics = wt;
    }
    const gsClean = sanitizeGasingState(p0);
    o.pedagogy!.gasingSolved = gsClean.gasingSolved;
    o.pedagogy!.gasingCritAck = gsClean.gasingCritAck;
    o.pedagogy!.gasingStreak = gsClean.gasingStreak;
    o.pedagogy!.gasingBestStreak = gsClean.gasingBestStreak;
  }
  const dBest = (d.best || {}) as Record<string, unknown>;
  const dScores = (d.scores || {}) as Record<string, unknown>;
  const dFinal = (d.final || {}) as Record<string, unknown>;
  const dAttempts = (d.attempts || {}) as Record<string, Record<string, unknown>>;

  courseIds.forEach((id) => {
    if (dBest[id] != null) o.best[id] = numIn(dBest[id], 0, QUESTIONS_PER_EXAM, 0, true);
    if (dScores[id] != null) o.scores[id] = numIn(dScores[id], 0, 3, 0, true);
    if (dFinal[id] != null) o.final[id] = numIn(dFinal[id], 0, 100, 0);
    if (dAttempts[id] && typeof dAttempts[id] === 'object') {
      o.attempts[id] = {
        n: numIn(dAttempts[id].n, 0, 99, 0, true),
        last: numIn(dAttempts[id].last, 0, 8.64e15, 0),
      };
    }
  });

  se.week = numIn(sd.week, 1, SEM_WEEKS, 1, true);
  // Migrasi save lama v4 (Semester 3) mempertahankan default no=3 bila tidak tercatat.
  const defaultSemNo = isLegacyV4 ? 3 : 1;
  se.no = numIn(sd.no, 1, 30, defaultSemNo, true);
  se.energy = numIn(sd.energy, 0, ENERGY_MAX, ENERGY_MAX);
  se.money = numIn(sd.money, 0, 1e9, 0, true);
  se.benchRestWeek = numIn(sd.benchRestWeek, 0, SEM_WEEKS, 0, true);
  se.benchRestCount = numIn(sd.benchRestCount, 0, BENCH_REST_MAX_WEEK, 0, true);
  se.labWeek = numIn(sd.labWeek, 0, SEM_WEEKS, 0, true);
  se.labCount = numIn(sd.labCount, 0, LAB_MAX_WEEK, 0, true);
  se.basketWeek = numIn(sd.basketWeek, 0, SEM_WEEKS, 0, true);
  se.basketCount = numIn(sd.basketCount, 0, 2, 0, true);
  se.attRecordedWeek = numIn(sd.attRecordedWeek, 0, SEM_WEEKS, isLegacyV4 ? Math.max(0, se.week - 1) : 0, true);
  se.pklDone = sd.pklDone === true;
  se.pklCompany = strIn(sd.pklCompany, 80);
  se.laporanAkhirDone = sd.laporanAkhirDone === true;
  se.laporanAkhirTitle = strIn(sd.laporanAkhirTitle, 120);

  const keep = (a: unknown) =>
    (Array.isArray(a) ? a : []).filter((x, i, s): x is string => typeof x === 'string' && courseIds.indexOf(x) > -1 && s.indexOf(x) === i);
  se.retake = keep(sd.retake);
  se.krs = keep(sd.krs);
  se.retake.forEach((rid) => {
    if (se.krs.indexOf(rid) < 0) se.krs.push(rid);
  });

  const sdAtt = (sd.att || {}) as Record<string, Record<string, unknown>>;
  const sdComp = (sd.comp || {}) as Record<string, Record<string, unknown>>;
  const sdWork = (sd.work || {}) as Record<string, Record<string, Record<string, unknown>>>;
  const sdRemed = (sd.remed || {}) as Record<string, unknown>;
  const sdRead = (sd.read || {}) as Record<string, unknown>;
  const sdPrint = (sd.print || {}) as Record<string, unknown>;
  const sdGroup = (sd.group || {}) as Record<string, Record<string, unknown>>;
  const sdVisited = (sd.visited || {}) as Record<string, unknown>;

  courseIds.forEach((id) => {
    const a = sdAtt[id];
    if (a && typeof a === 'object') se.att[id] = { hadir: numIn(a.hadir, 0, 99, 0, true), total: numIn(a.total, 0, 99, 0, true) };
    const c = sdComp[id];
    if (c && typeof c === 'object') {
      se.comp[id] = {};
      (['hadir', 'tugas', 'kuis', 'uts', 'uas', 'proyek'] as const).forEach((k) => {
        if (k !== 'hadir' && c[k] != null) se.comp[id][k] = numIn(c[k], 0, 100, 0);
      });
    }
    const w = sdWork[id];
    if (w && typeof w === 'object') {
      se.work[id] = {};
      ASSIGNMENTS.forEach((as) => {
        if (w[as.key] && typeof w[as.key] === 'object') {
          se.work[id][as.key] = {
            score: numIn(w[as.key].score, 0, 100, 0),
            week: numIn(w[as.key].week, 1, SEM_WEEKS, 1, true),
          };
        }
      });
    }
    if (sdRemed[id] != null) se.remed[id] = numIn(sdRemed[id], 0, REMEDIAL_MAX, 0, true);
    if (sdRead[id] != null) se.read[id] = numIn(sdRead[id], 0, READ_MAX, 0, true);
    if (sdPrint[id] != null) se.print[id] = numIn(sdPrint[id], 0, PRINT_MAX, 0, true);
    const g = sdGroup[id];
    if (g && typeof g === 'object') {
      se.group[id] = {
        help: g.help === true,
        done: g.done === true,
        score: numIn(g.score, 0, 100, 0),
        bonus: numIn(g.bonus, 0, GROUP_BONUS_MAX, 0, true),
      };
    }
    if (sdVisited[id] != null) se.visited[id] = numIn(sdVisited[id], 0, SEM_WEEKS, 0, true);
  });

  const sdOrg = sd.org as Record<string, unknown> | undefined;
  if (sdOrg && typeof sdOrg === 'object') {
    se.org = {
      hima: numIn(sdOrg.hima, 0, 99, 0, true),
      himaWeek: numIn(sdOrg.himaWeek, 0, SEM_WEEKS, 0, true),
      magang: numIn(sdOrg.magang, 0, MAGANG_MAX, 0, true),
    };
  }
  const validGrades = new Set(GRADE_SCALE.map((g) => g.l));
  se.history = (Array.isArray(sd.history) ? sd.history : []).slice(0, 30).map((h: any) => {
    const cleanGrades: Record<string, { l: string; pts: number; sks: number }> = {};
    if (h && h.grades && typeof h.grades === 'object') {
      for (const gid of courseIds) {
        const hg = h.grades[gid];
        if (hg && typeof hg === 'object') {
          const ltr = strIn(hg.l, 3);
          cleanGrades[gid] = {
            l: validGrades.has(ltr) ? ltr : 'E',
            pts: numIn(hg.pts, 0, 4, 0),
            sks: numIn(hg.sks, 1, 6, 2, true),
          };
        }
      }
    }
    return {
      no: numIn(h && h.no, 1, 30, 1, true),
      ips: numIn(h && h.ips, 0, 4, 0),
      grades: cleanGrades,
    };
  });
  return { state: o };
}

export interface SubjectLabDrill {
  courseId: string;
  title: string;
  caption: string;
  headers: [string, string, string];
  rows: Array<{ cell: string; label: string; display: string; raw: number }>;
  prompt: string;
  formulaHint: string;
  answer: number;
  unit: 'rp' | 'pct' | 'num';
}

export function makeSubjectLabQuestion(courseId: string, rng: () => number = Math.random): SubjectLabDrill {
  const pick = <T>(arr: T[]): T => arr[Math.floor(rng() * arr.length)];
  const rInt = (min: number, max: number) => min + Math.floor(rng() * (max - min + 1));

  switch (courseId) {
    case 'tax': {
      const modeTax = rng() < 0.5 ? 'ppn' : 'ter';
      if (modeTax === 'ppn') {
        const dpp12 = rInt(1, 5) * 12000000;
        const ppn = Math.round((dpp12 * 11 / 12) * 0.12);
        return {
          courseId: 'tax',
          title: 'Praktikum Faktur Pajak PPN 12% (DPP Nilai Lain 11/12)',
          caption: 'Simulasi e-Faktur PT Malang Sejahtera (PKP)',
          headers: ['Kode', 'Komponen Transaksi', 'Nilai'],
          rows: [
            { cell: 'B2', label: 'Harga Jual Barang Umum (Non-Mewah)', display: rp(dpp12), raw: dpp12 },
            { cell: 'B3', label: 'Dasar Pengenaan Pajak (11/12)', display: rp((dpp12 * 11) / 12), raw: (dpp12 * 11) / 12 },
            { cell: 'B4', label: 'Tarif PPN Berlaku', display: '12%', raw: 12 },
          ],
          prompt: 'Hitung nominal PPN 12% dengan DPP Nilai Lain (11/12) yang dipungut di faktur (angka saja):',
          formulaHint: '= (11/12 * B2) * 12%',
          answer: ppn,
          unit: 'rp',
        };
      }
      const bruto = rInt(6, 12) * 1000000;
      const terPct = pick([1, 2, 3]);
      const pph21 = Math.round((bruto * terPct) / 100);
      return {
        courseId: 'tax',
        title: 'Praktikum Pemotongan PPh Pasal 21 (Skema TER Bulanan)',
        caption: 'Slip Gaji Bulanan Karyawan Tetap (TK/0)',
        headers: ['Baris', 'Komponen Penghasilan', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Penghasilan Bruto Masa Pajak', display: rp(bruto), raw: bruto },
          { cell: 'B3', label: 'Tarif Efektif Rata-Rata (TER A)', display: `${terPct}%`, raw: terPct },
        ],
        prompt: 'Hitung PPh Pasal 21 terutang bulan berjalan (angka rupiah saja):',
        formulaHint: '= B2 * TER%',
        answer: pph21,
        unit: 'rp',
      };
    }
    case 'rit': {
      const hpp = rInt(2, 6) * 100000000;
      const mult = rInt(4, 9);
      const inv = Math.round(hpp / mult);
      return {
        courseId: 'rit',
        title: 'Praktikum Retail Math: Inventory Turnover (ITO)',
        caption: 'Evaluasi Kinerja Stok Gerai Ritel Polinema Mart',
        headers: ['Kode', 'Metrik Persediaan Tahunan', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Harga Pokok Penjualan (COGS)', display: rp(hpp), raw: hpp },
          { cell: 'B3', label: 'Rata-rata Nilai Persediaan Rak & Gudang', display: rp(inv), raw: inv },
        ],
        prompt: 'Hitung rasio perputaran persediaan (Inventory Turnover, berapa kali per tahun):',
        formulaHint: '= B2 / B3',
        answer: mult,
        unit: 'num',
      };
    }
    case 'evt': {
      const margin = pick([40000, 50000, 60000]);
      const varCost = 30000;
      const ticket = varCost + margin;
      const units = rInt(10, 25) * 10;
      const fixedCost = units * margin;
      return {
        courseId: 'evt',
        title: 'Praktikum RAB & Break-Even Point (BEP) Event',
        caption: 'Anggaran Seminar Nasional Administrasi Bisnis',
        headers: ['Pos', 'Komponen Anggaran', 'Nominal'],
        rows: [
          { cell: 'B2', label: 'Total Biaya Tetap (Gedung & Pembicara)', display: rp(fixedCost), raw: fixedCost },
          { cell: 'B3', label: 'Harga Tiket per Peserta', display: rp(ticket), raw: ticket },
          { cell: 'B4', label: 'Biaya Variabel per Peserta', display: rp(varCost), raw: varCost },
        ],
        prompt: 'Hitung minimal tiket terjual untuk mencapai BEP (angka saja):',
        formulaHint: '= B2 / (B3 - B4)',
        answer: units,
        unit: 'num',
      };
    }
    case 'mkt': {
      const adSpend = rInt(2, 6) * 1000000;
      const roas = rInt(3, 8);
      const rev = adSpend * roas;
      return {
        courseId: 'mkt',
        title: 'Praktikum Digital Marketing: Return on Ad Spend (ROAS)',
        caption: 'Laporan Kampanye Iklan UMKM Malang',
        headers: ['Metrik', 'Keterangan Kampanye', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Total Omzet dari Iklan', display: rp(rev), raw: rev },
          { cell: 'B3', label: 'Total Biaya Iklan (Ad Spend)', display: rp(adSpend), raw: adSpend },
        ],
        prompt: 'Hitung nilai ROAS (berapa kali lipat, angka saja):',
        formulaHint: '= B2 / B3',
        answer: roas,
        unit: 'num',
      };
    }
    case 'sdm': {
      const hourly = pick([20000, 24000, 30000, 40000]);
      const hours = pick([2, 4]);
      // Jam ke-1 = 1.5x, jam ke-2+ = 2x
      const overtime = Math.round(hourly * 1.5 + hourly * 2 * (hours - 1));
      return {
        courseId: 'sdm',
        title: 'Praktikum Payroll HRD: Perhitungan Upah Lembur',
        caption: 'Rekap Lembur Hari Kerja (PP 35/2021: Jam 1 = 1,5×, Jam 2+ = 2×)',
        headers: ['Item', 'Data Karyawan', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Upah Sejam (1/173 × Upah Sebulan)', display: rp(hourly), raw: hourly },
          { cell: 'B3', label: 'Durasi Lembur Hari Kerja', display: `${hours} jam`, raw: hours },
        ],
        prompt: `Hitung total upah lembur untuk ${hours} jam kerja lembur tersebut (angka saja):`,
        formulaHint: '= (1.5 * B2) + ((B3 - 1) * 2 * B2)',
        answer: overtime,
        unit: 'rp',
      };
    }
    case 'lap': {
      const q1 = pick([200000000, 400000000, 500000000]);
      const pct = pick([10, 15, 20, 25, 30]);
      const q2 = Math.round(q1 * (1 + pct / 100));
      return {
        courseId: 'lap',
        title: 'Praktikum Laporan Bisnis: Growth Penjualan Kuartalan',
        caption: 'Ringkasan Kinerja Cabang untuk Executive Summary',
        headers: ['Periode', 'Kinerja Omzet Cabang', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Realisasi Omzet Kuartal I', display: rp(q1), raw: q1 },
          { cell: 'B3', label: 'Realisasi Omzet Kuartal II', display: rp(q2), raw: q2 },
        ],
        prompt: 'Hitung persentase pertumbuhan (growth %) Kuartal II terhadap Kuartal I (angka saja):',
        formulaHint: '= ((B3 - B2) / B2) * 100',
        answer: pct,
        unit: 'pct',
      };
    }
    case 'web': {
      const rowsPerPage = pick([20, 25, 50]);
      const pages = rInt(4, 9);
      const totalRecords = rowsPerPage * pages;
      return {
        courseId: 'web',
        title: 'Praktikum Web Database: Paginasi Query LIMIT & OFFSET',
        caption: 'Arsitektur API Katalog Tabel Produk SQL',
        headers: ['Param', 'Konfigurasi Query SQL', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Jumlah Baris per Halaman (LIMIT)', display: `${rowsPerPage} baris`, raw: rowsPerPage },
          { cell: 'B3', label: 'Total Halaman Katalog Aktif', display: `${pages} halaman`, raw: pages },
        ],
        prompt: 'Jika seluruh halaman terisi penuh, berapa total baris record produk di tabel SQL?',
        formulaHint: '= LIMIT * Total Halaman',
        answer: totalRecords,
        unit: 'num',
      };
    }
    case 'eth': {
      const nilaiKontrak = rInt(1, 4) * 100000000;
      const hari = rInt(3, 8);
      const denda = Math.round(nilaiKontrak * 0.001 * hari);
      return {
        courseId: 'eth',
        title: 'Praktikum Hukum Kontrak: Denda Wanprestasi 1‰/Hari',
        caption: 'Audit Klausul Keterlambatan Pengadaan Jasa',
        headers: ['Klausul', 'Detail Perjanjian Pengadaan', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Nilai Kontrak Pengadaan', display: rp(nilaiKontrak), raw: nilaiKontrak },
          { cell: 'B3', label: 'Tarif Denda Harian (1 per mil)', display: '0,1% / hari', raw: 0.1 },
          { cell: 'B4', label: 'Lama Keterlambatan Vendor', display: `${hari} hari`, raw: hari },
        ],
        prompt: 'Hitung total denda wanprestasi yang dipotong dari tagihan vendor (angka saja):',
        formulaHint: '= B2 * 0.001 * B4',
        answer: denda,
        unit: 'rp',
      };
    }
    case 'eng': {
      const unitUsd = pick([20, 25, 40, 50]);
      const qty = pick([200, 400, 500]);
      const discPct = pick([10, 15, 20]);
      const totalUsd = Math.round(unitUsd * qty * (1 - discPct / 100));
      return {
        courseId: 'eng',
        title: 'Business Negotiation Drill: Export Bulk Quotation',
        caption: 'Quotation Agreement — ASEAN Buyer (USD)',
        headers: ['Line', 'Contract Term', 'Value'],
        rows: [
          { cell: 'B2', label: 'Unit FOB Price (USD)', display: `$${unitUsd}`, raw: unitUsd },
          { cell: 'B3', label: 'Confirmed Order Quantity', display: `${qty} units`, raw: qty },
          { cell: 'B4', label: 'Agreed Bulk Discount', display: `${discPct}%`, raw: discPct },
        ],
        prompt: 'Calculate total net invoice value in USD (number only):',
        formulaHint: '= (B2 * B3) * (1 - B4%)',
        answer: totalUsd,
        unit: 'num',
      };
    }
    case 'man': {
      const rmbUnit = pick([30, 40, 50, 60]);
      const qty = pick([100, 150, 200, 250]);
      const totalRmb = rmbUnit * qty;
      return {
        courseId: 'man',
        title: 'Praktikum Transaksi Dagang Mandarin (RMB)',
        caption: 'Nota Pembelian Supplier Pameran Dagang',
        headers: ['Kode', 'Rincian Pesanan (Dìngdān)', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Harga Satuan (Dānjià)', display: `${rmbUnit} RMB`, raw: rmbUnit },
          { cell: 'B3', label: 'Jumlah Pesanan (Shùliàng)', display: `${qty} unit`, raw: qty },
        ],
        prompt: 'Hitung total nilai tagihan pesanan dalam RMB (angka saja):',
        formulaHint: '= B2 * B3',
        answer: totalRmb,
        unit: 'num',
      };
    }
    case 'pri': {
      const totalTasks = rInt(8, 12);
      const q1 = rInt(2, 4);
      const q2 = rInt(2, 4);
      const nonUrgentWaste = totalTasks - q1 - q2;
      return {
        courseId: 'pri',
        title: 'Praktikum Produktivitas: Audit Matriks Eisenhower',
        caption: 'Evaluasi Efisiensi Daftar Tugas Mingguan Staf Admin',
        headers: ['Kuadran', 'Kategori Prioritas Tugas', 'Jumlah'],
        rows: [
          { cell: 'B2', label: 'Total Tugas Masuk Minggu Ini', display: `${totalTasks} tugas`, raw: totalTasks },
          { cell: 'B3', label: 'Kuadran I (Penting & Mendesak)', display: `${q1} tugas`, raw: q1 },
          { cell: 'B4', label: 'Kuadran II (Penting, Tidak Mendesak)', display: `${q2} tugas`, raw: q2 },
        ],
        prompt: 'Berapa sisa tugas Kuadran III/IV (Tidak Penting) yang harus didelegasikan/dieliminasi?',
        formulaHint: '= B2 - B3 - B4',
        answer: nonUrgentWaste,
        unit: 'num',
      };
    }
    case 'civ':
    default: {
      const shuTotal = rInt(2, 5) * 10000000;
      const jasaPct = pick([20, 25, 30]);
      const jasaAnggota = Math.round((shuTotal * jasaPct) / 100);
      return {
        courseId: 'civ',
        title: 'Praktikum Ekonomi Pancasila: Alokasi SHU Koperasi Mahasiswa',
        caption: 'Rapat Anggota Tahunan (RAT) Koperasi Polinema',
        headers: ['Pos', 'Alokasi Sisa Hasil Usaha (SHU)', 'Nilai'],
        rows: [
          { cell: 'B2', label: 'Total SHU Bersih Tahun Buku', display: rp(shuTotal), raw: shuTotal },
          { cell: 'B3', label: 'Porsi Jasa Anggota Sesuai AD/ART', display: `${jasaPct}%`, raw: jasaPct },
        ],
        prompt: 'Hitung nominal alokasi SHU untuk Jasa Anggota Koperasi (angka rupiah saja):',
        formulaHint: '= B2 * B3%',
        answer: jasaAnggota,
        unit: 'rp',
      };
    }
  }
}

/* ---------- Live Excel Formula Evaluator & Real Administrative Drills ---------- */
export interface LiveExcelChallenge {
  id: string;
  courseId: string;
  title: string;
  caption: string;
  headers: [string, string, string];
  rows: Array<{ cell: string; label: string; display: string; raw: number }>;
  cells: Record<string, number>;
  prompt: string;
  placeholder: string;
  hint: string;
  expectedValue: number | string;
  requireFormulaPrefix?: boolean;
  mustUseFn?: string;
}

function colRowToKey(col: string, row: number): string {
  return `${col.toUpperCase()}${row}`;
}

function expandCellRange(a: string, b: string, cells: Record<string, number>): number[] {
  const m1 = /^([A-Z]+)(\d+)$/i.exec(a.trim());
  const m2 = /^([A-Z]+)(\d+)$/i.exec(b.trim());
  if (!m1 || !m2) return [];
  const c1 = m1[1].toUpperCase().charCodeAt(0);
  const c2 = m2[1].toUpperCase().charCodeAt(0);
  const r1 = Number(m1[2]);
  const r2 = Number(m2[2]);
  const cLo = Math.min(c1, c2);
  const cHi = Math.max(c1, c2);
  const rLo = Math.min(r1, r2);
  const rHi = Math.max(r1, r2);
  if (cHi - cLo > 10 || rHi - rLo > 40) return [];
  const out: number[] = [];
  for (let c = cLo; c <= cHi; c++) {
    for (let r = rLo; r <= rHi; r++) {
      const key = colRowToKey(String.fromCharCode(c), r);
      if (typeof cells[key] === 'number' && Number.isFinite(cells[key])) {
        out.push(cells[key]);
      }
    }
  }
  return out;
}

function splitTopLevelArgs(argStr: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let inQuote = false;
  let cur = '';
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i];
    if (ch === '"' || ch === "'") {
      inQuote = !inQuote;
      cur += ch;
    } else if (!inQuote && ch === '(') {
      depth++;
      cur += ch;
    } else if (!inQuote && ch === ')') {
      depth = Math.max(0, depth - 1);
      cur += ch;
    } else if (!inQuote && depth === 0 && (ch === ',' || ch === ';')) {
      args.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim() || args.length) args.push(cur.trim());
  return args.filter(Boolean);
}

function evalSafeArithmetic(expr: string): number | null {
  const cleaned = expr.replace(/\s+/g, '');
  if (!cleaned || !/^[0-9.+\-*/()%eE]+$/.test(cleaned)) return null;
  const normalized = cleaned.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
  // Tokenize & parse recursive descent (+ - * /) without eval/Function
  let idx = 0;
  const parseExpr = (): number | null => {
    let left = parseTerm();
    if (left === null) return null;
    while (idx < normalized.length && (normalized[idx] === '+' || normalized[idx] === '-')) {
      const op = normalized[idx++];
      const right = parseTerm();
      if (right === null) return null;
      left = op === '+' ? left + right : left - right;
    }
    return left;
  };
  const parseTerm = (): number | null => {
    let left = parseFactor();
    if (left === null) return null;
    while (idx < normalized.length && (normalized[idx] === '*' || normalized[idx] === '/')) {
      const op = normalized[idx++];
      const right = parseFactor();
      if (right === null) return null;
      if (op === '/') {
        if (Math.abs(right) < 1e-12) return null;
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  };
  const parseFactor = (): number | null => {
    if (idx < normalized.length && (normalized[idx] === '+' || normalized[idx] === '-')) {
      const sign = normalized[idx++] === '-' ? -1 : 1;
      const v = parseFactor();
      return v === null ? null : sign * v;
    }
    if (normalized[idx] === '(') {
      idx++;
      const inside = parseExpr();
      if (inside === null || normalized[idx] !== ')') return null;
      idx++;
      return inside;
    }
    const m = /^\d+(?:\.\d+)?/.exec(normalized.slice(idx));
    if (!m) return null;
    idx += m[0].length;
    const n = Number(m[0]);
    return Number.isFinite(n) ? n : null;
  };
  const val = parseExpr();
  if (val === null || idx !== normalized.length || !Number.isFinite(val)) return null;
  return val;
}

function parseRangeKeys(a: string, b: string): { keys: string[]; cols: number[]; rows: number[] } {
  const m1 = /^([A-Z]+)(\d+)$/i.exec(a.trim());
  const m2 = /^([A-Z]+)(\d+)$/i.exec(b.trim());
  if (!m1 || !m2) return { keys: [], cols: [], rows: [] };
  const c1 = m1[1].toUpperCase().charCodeAt(0);
  const c2 = m2[1].toUpperCase().charCodeAt(0);
  const r1 = Number(m1[2]);
  const r2 = Number(m2[2]);
  const cLo = Math.min(c1, c2);
  const cHi = Math.max(c1, c2);
  const rLo = Math.min(r1, r2);
  const rHi = Math.max(r1, r2);
  if (cHi - cLo > 10 || rHi - rLo > 40) return { keys: [], cols: [], rows: [] };
  const keys: string[] = [];
  const cols: number[] = [];
  const rows: number[] = [];
  for (let c = cLo; c <= cHi; c++) cols.push(c);
  for (let r = rLo; r <= rHi; r++) rows.push(r);
  for (let c = cLo; c <= cHi; c++) {
    for (let r = rLo; r <= rHi; r++) {
      keys.push(colRowToKey(String.fromCharCode(c), r));
    }
  }
  return { keys, cols, rows };
}

function matchExcelCriteria(val: unknown, rawCriteria: string): boolean {
  const critClean = rawCriteria.trim().replace(/^["'](.*)["']$/, '$1').trim();
  const opM = /^(>=|<=|<>|!=|=|>|<)\s*(.+)$/.exec(critClean);
  if (opM) {
    const op = opM[1];
    const rhsRaw = opM[2].trim();
    const rhsNum = Number(rhsRaw);
    const lhsNum = Number(val);
    if (Number.isFinite(rhsNum) && Number.isFinite(lhsNum)) {
      if (op === '>=') return lhsNum >= rhsNum;
      if (op === '<=') return lhsNum <= rhsNum;
      if (op === '>') return lhsNum > rhsNum;
      if (op === '<') return lhsNum < rhsNum;
      if (op === '<>' || op === '!=') return Math.abs(lhsNum - rhsNum) > 1e-6;
      return Math.abs(lhsNum - rhsNum) <= 1e-6;
    }
    const lStr = String(val ?? '').trim().toLowerCase();
    const rStr = rhsRaw.toLowerCase();
    return op === '<>' || op === '!=' ? lStr !== rStr : lStr === rStr;
  }
  const cNum = Number(critClean);
  if (Number.isFinite(cNum) && typeof val === 'number' && Number.isFinite(val)) {
    return Math.abs(val - cNum) <= 1e-6;
  }
  return String(val ?? '').trim().toLowerCase() === critClean.toLowerCase();
}

export function evaluateExcelFormula(
  rawInput: string,
  cells: Record<string, number | string>,
): { ok: true; value: number | string; isFormula: boolean; fnsUsed: string[] } | { ok: false; error: string } {
  const s = String(rawInput || '').trim();
  if (!s) return { ok: false, error: 'Ketik rumus Excel diawali "="' };
  if (!s.startsWith('=')) {
    const numOnly = parseNum(s);
    if (numOnly !== null) return { ok: true, value: numOnly, isFormula: false, fnsUsed: [] };
    return { ok: false, error: 'Rumus Excel harus diawali tanda "="' };
  }

  let expr = s.slice(1).trim();
  const fnsUsed: string[] = [];

  // Build numeric map view for standard math ranges
  const numericCells: Record<string, number> = {};
  for (const [k, v] of Object.entries(cells || {})) {
    if (typeof v === 'number' && Number.isFinite(v)) numericCells[k] = v;
  }

  // Handle top-level IF(cond, tVal, fVal)
  const ifMatch = /^IF\((.*)\)$/i.exec(expr);
  if (ifMatch) {
    fnsUsed.push('IF');
    const parts = splitTopLevelArgs(ifMatch[1]);
    if (parts.length !== 3) return { ok: false, error: 'Format IF harus: =IF(syarat, nilai_benar, nilai_salah)' };
    const condM = /^(.*?)(>=|<=|<>|!=|=|>|<)(.*)$/.exec(parts[0]);
    if (!condM) return { ok: false, error: 'Syarat IF tidak terbaca (gunakan >=, <=, >, <, atau =).' };
    const leftRes = evaluateExcelFormula('=' + condM[1].trim(), cells);
    const rightStrM = /^["'](.*)["']$/.exec(condM[3].trim());
    const rightRes = rightStrM
      ? { ok: true as const, value: rightStrM[1], isFormula: false, fnsUsed: [] }
      : evaluateExcelFormula('=' + condM[3].trim(), cells);
    if (!leftRes.ok) return { ok: false, error: 'Sisi kiri syarat IF tidak valid.' };
    if (!rightRes.ok) return { ok: false, error: 'Sisi kanan syarat IF tidak valid.' };
    const op = condM[2];
    let pass = false;
    if (typeof leftRes.value === 'number' && typeof rightRes.value === 'number') {
      const l = leftRes.value;
      const r = rightRes.value;
      pass =
        op === '>=' ? l >= r :
        op === '<=' ? l <= r :
        op === '>' ? l > r :
        op === '<' ? l < r :
        op === '<>' || op === '!=' ? Math.abs(l - r) > 1e-6 :
        Math.abs(l - r) <= 1e-6;
    } else {
      const ls = String(leftRes.value).toLowerCase();
      const rs = String(rightRes.value).toLowerCase();
      pass = op === '<>' || op === '!=' ? ls !== rs : ls === rs;
    }
    const chosen = pass ? parts[1].trim() : parts[2].trim();
    const strM = /^["'](.*)["']$/.exec(chosen);
    if (strM) return { ok: true, value: strM[1], isFormula: true, fnsUsed };
    const valRes = evaluateExcelFormula('=' + chosen, cells);
    if (!valRes.ok) return valRes;
    return { ok: true, value: valRes.value, isFormula: true, fnsUsed: [...fnsUsed, ...valRes.fnsUsed] };
  }

  // Handle top-level VLOOKUP(lookup_value, table_range, col_index, [range_lookup])
  const vlookTop = /^VLOOKUP\s*\((.*)\)$/i.exec(expr);
  if (vlookTop) {
    fnsUsed.push('VLOOKUP');
    const args = splitTopLevelArgs(vlookTop[1]);
    if (args.length < 3 || args.length > 4) {
      return { ok: false, error: 'Format VLOOKUP: =VLOOKUP(kunci_cari, rentang_tabel, nomor_kolom, [FALSE])' };
    }
    const keyArg = args[0].trim();
    const keyQuoted = /^["'](.*)["']$/.exec(keyArg);
    let lookupVal: string | number = keyQuoted ? keyQuoted[1] : keyArg;
    if (!keyQuoted) {
      const cellUp = keyArg.toUpperCase();
      if (cells[cellUp] != null) lookupVal = cells[cellUp];
      else {
        const sub = evaluateExcelFormula('=' + keyArg, cells);
        if (sub.ok) lookupVal = sub.value;
      }
    }
    const tblM = /^([A-Z]+\d+)\s*:\s*([A-Z]+\d+)$/i.exec(args[1].trim());
    if (!tblM) return { ok: false, error: 'Rentang tabel VLOOKUP harus berbentuk mis. A2:B5.' };
    const { cols, rows } = parseRangeKeys(tblM[1], tblM[2]);
    const colIdx = Math.round(Number(args[2]));
    if (!Number.isFinite(colIdx) || colIdx < 1 || colIdx > cols.length) {
      return { ok: false, error: `Nomor kolom VLOOKUP (${args[2]}) di luar rentang tabel (${cols.length} kolom).` };
    }
    const exactOnly = args[3] ? /^(false|0)$/i.test(args[3].trim()) : true;
    const firstCol = String.fromCharCode(cols[0]);
    const targetCol = String.fromCharCode(cols[colIdx - 1]);
    let matchedRow: number | null = null;
    for (const r of rows) {
      const cv = cells[`${firstCol}${r}`];
      if (cv == null) continue;
      if (typeof lookupVal === 'number' && typeof cv === 'number') {
        if (Math.abs(cv - lookupVal) <= 1e-6) { matchedRow = r; break; }
      } else if (String(cv).trim().toLowerCase() === String(lookupVal).trim().toLowerCase()) {
        matchedRow = r; break;
      }
    }
    if (matchedRow === null && !exactOnly && typeof lookupVal === 'number') {
      for (const r of rows) {
        const cv = Number(cells[`${firstCol}${r}`]);
        if (Number.isFinite(cv) && cv <= lookupVal) matchedRow = r;
      }
    }
    if (matchedRow === null) return { ok: false, error: `Nilai "${lookupVal}" tidak ditemukan di kolom ${firstCol}.` };
    const outVal = cells[`${targetCol}${matchedRow}`];
    if (outVal == null) return { ok: false, error: `Sel ${targetCol}${matchedRow} kosong.` };
    return { ok: true, value: outVal, isFormula: true, fnsUsed };
  }

  // Evaluate nested functions SUM, AVERAGE, AVG, MAX, MIN, COUNT, ROUND, SUMIF, COUNTIF, PMT
  let guard = 0;
  while (/(SUMIF|COUNTIF|SUM|AVERAGE|AVG|MAX|MIN|COUNT|ROUND|PMT)\s*\(([^()]*)\)/i.test(expr) && guard++ < 16) {
    expr = expr.replace(/(SUMIF|COUNTIF|SUM|AVERAGE|AVG|MAX|MIN|COUNT|ROUND|PMT)\s*\(([^()]*)\)/gi, (_full, fnRaw: string, inner: string) => {
      const fn = fnRaw.toUpperCase();
      fnsUsed.push(fn === 'AVG' ? 'AVERAGE' : fn);
      const args = splitTopLevelArgs(inner);
      if (fn === 'ROUND') {
        const v0 = evaluateExcelFormula('=' + (args[0] || '0'), cells);
        const dig = Number(args[1] ?? 0);
        if (!v0.ok || typeof v0.value !== 'number' || !Number.isFinite(dig)) return 'NaN';
        const f = Math.pow(10, Math.max(0, Math.min(6, Math.round(dig))));
        return String(Math.round(v0.value * f) / f);
      }
      if (fn === 'PMT') {
        if (args.length < 3) return 'NaN';
        const rRes = evaluateExcelFormula('=' + args[0], cells);
        const nRes = evaluateExcelFormula('=' + args[1], cells);
        const pvRes = evaluateExcelFormula('=' + args[2], cells);
        if (!rRes.ok || !nRes.ok || !pvRes.ok) return 'NaN';
        const rate = Number(rRes.value);
        const nper = Number(nRes.value);
        const pv = Number(pvRes.value);
        if (!Number.isFinite(rate) || !Number.isFinite(nper) || !Number.isFinite(pv) || nper <= 0) return 'NaN';
        if (Math.abs(rate) < 1e-9) return String(-(pv / nper));
        const pmt = -(pv * rate) / (1 - Math.pow(1 + rate, -nper));
        return String(pmt);
      }
      if (fn === 'COUNTIF') {
        if (args.length !== 2) return 'NaN';
        const rngM = /^([A-Z]+\d+)\s*:\s*([A-Z]+\d+)$/i.exec(args[0].trim());
        if (!rngM) return 'NaN';
        const { keys } = parseRangeKeys(rngM[1], rngM[2]);
        let cnt = 0;
        for (const k of keys) {
          if (cells[k] != null && matchExcelCriteria(cells[k], args[1])) cnt++;
        }
        return String(cnt);
      }
      if (fn === 'SUMIF') {
        if (args.length < 2 || args.length > 3) return 'NaN';
        const rngM = /^([A-Z]+\d+)\s*:\s*([A-Z]+\d+)$/i.exec(args[0].trim());
        if (!rngM) return 'NaN';
        const critInfo = parseRangeKeys(rngM[1], rngM[2]);
        const sumInfo = args[2]
          ? (() => {
              const sm = /^([A-Z]+\d+)\s*:\s*([A-Z]+\d+)$/i.exec(args[2].trim());
              return sm ? parseRangeKeys(sm[1], sm[2]) : critInfo;
            })()
          : critInfo;
        let total = 0;
        for (let i = 0; i < critInfo.keys.length && i < sumInfo.keys.length; i++) {
          const cv = cells[critInfo.keys[i]];
          const sv = cells[sumInfo.keys[i]];
          if (cv != null && typeof sv === 'number' && Number.isFinite(sv) && matchExcelCriteria(cv, args[1])) {
            total += sv;
          }
        }
        return String(total);
      }
      const nums: number[] = [];
      for (const a of args) {
        const rngM = /^([A-Z]+\d+)\s*:\s*([A-Z]+\d+)$/i.exec(a);
        if (rngM) {
          nums.push(...expandCellRange(rngM[1], rngM[2], numericCells));
        } else {
          const sub = evaluateExcelFormula('=' + a, cells);
          if (sub.ok && typeof sub.value === 'number') nums.push(sub.value);
        }
      }
      if (!nums.length) return 'NaN';
      if (fn === 'SUM') return String(nums.reduce((t, v) => t + v, 0));
      if (fn === 'AVERAGE' || fn === 'AVG') return String(nums.reduce((t, v) => t + v, 0) / nums.length);
      if (fn === 'MAX') return String(Math.max(...nums));
      if (fn === 'MIN') return String(Math.min(...nums));
      if (fn === 'COUNT') return String(nums.length);
      return 'NaN';
    });
  }

  // Substitute single cell references (e.g. B2, C3)
  let missingCell = '';
  const singleRef = /^([A-Z]+)(\d+)$/i.exec(expr.trim());
  if (singleRef) {
    const k = colRowToKey(singleRef[1], Number(singleRef[2]));
    if (cells[k] != null) return { ok: true, value: cells[k], isFormula: true, fnsUsed };
    return { ok: false, error: `Sel ${k} tidak ada pada tabel.` };
  }
  expr = expr.replace(/\b([A-Z]+)(\d+)\b/gi, (_full, col: string, row: string) => {
    const k = colRowToKey(col, Number(row));
    if (typeof cells[k] === 'number' && Number.isFinite(cells[k] as number)) return String(cells[k]);
    missingCell = k;
    return 'NaN';
  });
  if (missingCell) return { ok: false, error: `Sel ${missingCell} tidak ada pada tabel atau bukan angka.` };

  const numVal = evalSafeArithmetic(expr);
  if (numVal === null) return { ok: false, error: 'Sintaks rumus belum tepat. Cek tanda kurung, operator, atau referensi sel.' };
  return { ok: true, value: Math.round(numVal * 100) / 100, isFormula: true, fnsUsed };
}

export const LIVE_EXCEL_CHALLENGE_COUNT = 8;

export function makeLiveExcelChallenge(rnd: () => number = Math.random, forcedIdx?: number): LiveExcelChallenge {
  const rInt = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
  const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length) % arr.length];
  const rp = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID');
  const idx = forcedIdx != null ? ((forcedIdx % LIVE_EXCEL_CHALLENGE_COUNT) + LIVE_EXCEL_CHALLENGE_COUNT) % LIVE_EXCEL_CHALLENGE_COUNT : rInt(0, LIVE_EXCEL_CHALLENGE_COUNT - 1);

  if (idx === 0) {
    const vals = [rInt(4, 9) * 100000, rInt(5, 10) * 100000, rInt(3, 8) * 100000, rInt(6, 12) * 100000];
    const total = vals.reduce((a, b) => a + b, 0);
    return {
      id: 'xl-sum',
      courseId: 'lap',
      title: 'Live Excel: Rekap Total Omzet Cabang',
      caption: 'Ketik rumus Excel yang benar untuk menjumlahkan B2 sampai B5',
      headers: ['Sel', 'Cabang Toko Polinema', 'Omzet Harian'],
      rows: [
        { cell: 'B2', label: 'Gerai Soekarno-Hatta', display: rp(vals[0]), raw: vals[0] },
        { cell: 'B3', label: 'Gerai Dinoyo', display: rp(vals[1]), raw: vals[1] },
        { cell: 'B4', label: 'Gerai Ijen', display: rp(vals[2]), raw: vals[2] },
        { cell: 'B5', label: 'Gerai Sawojajar', display: rp(vals[3]), raw: vals[3] },
      ],
      cells: { B2: vals[0], B3: vals[1], B4: vals[2], B5: vals[3] },
      prompt: 'Tuliskan formula Excel di sel B6 untuk total seluruh omzet:',
      placeholder: 'Ketik rumus, mis: =SUM(B2:B5)',
      hint: 'Gunakan fungsi SUM dengan rentang B2:B5.',
      expectedValue: total,
      requireFormulaPrefix: true,
      mustUseFn: 'SUM',
    };
  }
  if (idx === 1) {
    const dpp = rInt(2, 5) * 1200000;
    const ppn = Math.round(dpp * (11 / 12) * 0.12);
    return {
      id: 'xl-ppn12',
      courseId: 'tax',
      title: 'Live Excel: Hitung PPN 12% (DPP Nilai Lain 11/12)',
      caption: 'PMK 131/2024: Tarif 12% × DPP Nilai Lain (11/12 × Harga Jual)',
      headers: ['Sel', 'Komponen Faktur Pajak', 'Nilai'],
      rows: [
        { cell: 'B2', label: 'Harga Jual BKP Non-Mewah', display: rp(dpp), raw: dpp },
        { cell: 'B3', label: 'Rasio DPP Nilai Lain', display: '11/12', raw: 11 / 12 },
        { cell: 'B4', label: 'Tarif PPN Baru', display: '12%', raw: 0.12 },
      ],
      cells: { B2: dpp, B3: 11 / 12, B4: 0.12 },
      prompt: 'Ketik rumus Excel menggunakan referensi sel B2 (contoh: =B2*11/12*12% atau =B2*B3*B4):',
      placeholder: 'Contoh: =B2*11/12*12%',
      hint: 'Kalikan B2 dengan 11/12 lalu kalikan 0.12 (atau 12%).',
      expectedValue: ppn,
      requireFormulaPrefix: true,
    };
  }
  if (idx === 2) {
    const scores = [rInt(72, 96), rInt(68, 92), rInt(76, 98), rInt(70, 94)];
    const avg = Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) / 100;
    return {
      id: 'xl-avg',
      courseId: 'sdm',
      title: 'Live Excel: Rata-Rata KPI Tim Administrasi',
      caption: 'Evaluasi skor kinerja triwulan staf SDM',
      headers: ['Sel', 'Nama Staf', 'Skor KPI'],
      rows: [
        { cell: 'B2', label: 'Dewi Anggraini', display: String(scores[0]), raw: scores[0] },
        { cell: 'B3', label: 'Raka Pratama', display: String(scores[1]), raw: scores[1] },
        { cell: 'B4', label: 'Sari Wulandari', display: String(scores[2]), raw: scores[2] },
        { cell: 'B5', label: 'Bagus Santoso', display: String(scores[3]), raw: scores[3] },
      ],
      cells: { B2: scores[0], B3: scores[1], B4: scores[2], B5: scores[3] },
      prompt: 'Ketik formula Excel untuk menghitung rata-rata skor B2 sampai B5:',
      placeholder: 'Contoh: =AVERAGE(B2:B5)',
      hint: 'Gunakan fungsi =AVERAGE(B2:B5).',
      expectedValue: avg,
      requireFormulaPrefix: true,
      mustUseFn: 'AVERAGE',
    };
  }
  if (idx === 3) {
    const score = rInt(62, 95);
    const status = score >= 75 ? 'Lulus' : 'Remedial';
    return {
      id: 'xl-if',
      courseId: 'web',
      title: 'Live Excel: Rumus Logika =IF() Status Kelulusan',
      caption: 'Syarat lulus sertifikasi minimal skor 75',
      headers: ['Sel', 'Parameter Evaluasi', 'Nilai'],
      rows: [
        { cell: 'B2', label: 'Nilai Ujian Praktik Mahasiswa', display: String(score), raw: score },
        { cell: 'B3', label: 'Batas Minimal Kelulusan', display: '75', raw: 75 },
      ],
      cells: { B2: score, B3: 75 },
      prompt: 'Ketik rumus =IF(B2>=75,"Lulus","Remedial") agar Excel menentukan status otomatis:',
      placeholder: '=IF(B2>=75,"Lulus","Remedial")',
      hint: 'Awali =IF(B2>=75,"Lulus","Remedial")',
      expectedValue: status,
      requireFormulaPrefix: true,
      mustUseFn: 'IF',
    };
  }
  if (idx === 4) {
    const harga = rInt(4, 9) * 50000;
    const qty = rInt(3, 8);
    const disc = pick([10, 15, 20]);
    const net = Math.round(harga * qty * (1 - disc / 100));
    return {
      id: 'xl-net',
      courseId: 'rit',
      title: 'Live Excel: Faktur Penjualan Ritel + Diskon',
      caption: 'Hitung nilai tagihan bersih setelah potongan diskon member',
      headers: ['Sel', 'Rincian Transaksi', 'Nilai'],
      rows: [
        { cell: 'B2', label: 'Harga Satuan Barang', display: rp(harga), raw: harga },
        { cell: 'B3', label: 'Jumlah Beli (Qty)', display: String(qty), raw: qty },
        { cell: 'B4', label: 'Diskon Member', display: `${disc}%`, raw: disc / 100 },
      ],
      cells: { B2: harga, B3: qty, B4: disc / 100 },
      prompt: 'Ketik rumus Excel di B5 untuk total bersih (=B2*B3*(1-B4)):',
      placeholder: 'Contoh: =B2*B3*(1-B4)',
      hint: 'Kalikan B2 dengan B3 lalu kalikan (1 - B4).',
      expectedValue: net,
      requireFormulaPrefix: true,
    };
  }
  if (idx === 5) {
    const stocks = [rInt(4, 8), rInt(14, 30), rInt(3, 9), rInt(18, 40)];
    const critical = stocks.filter((v) => v < 10).length;
    return {
      id: 'xl-countif',
      courseId: 'rit',
      title: 'Live Excel: Hitung Stok Kritis dengan =COUNTIF()',
      caption: 'Audit gudang: deteksi berapa SKU dengan stok < 10 unit',
      headers: ['Sel', 'Nama Barang Gudang', 'Sisa Stok'],
      rows: [
        { cell: 'B2', label: 'Kertas HVS A4 80gr', display: String(stocks[0]), raw: stocks[0] },
        { cell: 'B3', label: 'Tinta Printer Hitam', display: String(stocks[1]), raw: stocks[1] },
        { cell: 'B4', label: 'Map Arsip Ordener', display: String(stocks[2]), raw: stocks[2] },
        { cell: 'B5', label: 'Lakban Packing 48mm', display: String(stocks[3]), raw: stocks[3] },
      ],
      cells: { B2: stocks[0], B3: stocks[1], B4: stocks[2], B5: stocks[3] },
      prompt: 'Ketik formula =COUNTIF(B2:B5,"<10") untuk menghitung jumlah barang stok kritis:',
      placeholder: 'Contoh: =COUNTIF(B2:B5,"<10")',
      hint: 'Gunakan =COUNTIF(B2:B5,"<10").',
      expectedValue: critical,
      requireFormulaPrefix: true,
      mustUseFn: 'COUNTIF',
    };
  }
  if (idx === 6) {
    const txs = [rInt(2, 4) * 100000, rInt(6, 9) * 100000, rInt(3, 4) * 100000, rInt(7, 11) * 100000];
    const bigSum = txs.filter((v) => v >= 500000).reduce((a, b) => a + b, 0);
    return {
      id: 'xl-sumif',
      courseId: 'lap',
      title: 'Live Excel: Rekap Transaksi Besar dengan =SUMIF()',
      caption: 'Jumlahkan hanya invoice bernilai ≥ Rp500.000 untuk laporan audit kas',
      headers: ['Sel', 'Nomor Invoice', 'Nominal'],
      rows: [
        { cell: 'B2', label: 'INV-2026-01', display: rp(txs[0]), raw: txs[0] },
        { cell: 'B3', label: 'INV-2026-02', display: rp(txs[1]), raw: txs[1] },
        { cell: 'B4', label: 'INV-2026-03', display: rp(txs[2]), raw: txs[2] },
        { cell: 'B5', label: 'INV-2026-04', display: rp(txs[3]), raw: txs[3] },
      ],
      cells: { B2: txs[0], B3: txs[1], B4: txs[2], B5: txs[3] },
      prompt: 'Ketik formula =SUMIF(B2:B5,">=500000") untuk menjumlahkan invoice minimal Rp500.000:',
      placeholder: 'Contoh: =SUMIF(B2:B5,">=500000")',
      hint: 'Gunakan =SUMIF(B2:B5,">=500000").',
      expectedValue: bigSum,
      requireFormulaPrefix: true,
      mustUseFn: 'SUMIF',
    };
  }
  // idx === 7: VLOOKUP
  const prices = [18000, 45000, 65000, 12000];
  return {
    id: 'xl-vlookup',
    courseId: 'web',
    title: 'Live Excel: Cari Harga Produk dengan =VLOOKUP()',
    caption: 'Lookup harga satuan berdasarkan kode produk (A2:B5)',
    headers: ['Sel', 'Kode Barang (Kolom A)', 'Harga Satuan (Kolom B)'],
    rows: [
      { cell: 'A2 | B2', label: 'A2 = SKU-01 (Keripik Tempe)', display: rp(prices[0]), raw: prices[0] },
      { cell: 'A3 | B3', label: 'A3 = SKU-02 (Kopi Arabika)', display: rp(prices[1]), raw: prices[1] },
      { cell: 'A4 | B4', label: 'A4 = SKU-03 (Tas Kanvas)', display: rp(prices[2]), raw: prices[2] },
      { cell: 'A5 | B5', label: 'A5 = SKU-04 (Sari Apel)', display: rp(prices[3]), raw: prices[3] },
    ],
    cells: {
      A2: 'SKU-01' as unknown as number,
      B2: prices[0],
      A3: 'SKU-02' as unknown as number,
      B3: prices[1],
      A4: 'SKU-03' as unknown as number,
      B4: prices[2],
      A5: 'SKU-04' as unknown as number,
      B5: prices[3],
    },
    prompt: 'Ketik rumus =VLOOKUP("SKU-02",A2:B5,2,FALSE) untuk mengambil harga Kopi Arabika:',
    placeholder: '=VLOOKUP("SKU-02",A2:B5,2,FALSE)',
    hint: 'Kolom kunci adalah kolom A (indeks 1), harga di kolom B (indeks 2).',
    expectedValue: prices[1],
    requireFormulaPrefix: true,
    mustUseFn: 'VLOOKUP',
  };
}

export interface KompenTask {
  id: string;
  title: string;
  q: string;
  o: [string, string, string];
  a: number;
  note: string;
}

export const KOMPEN_TASKS: KompenTask[] = [
  {
    id: 'kmp-1',
    title: 'Tugas Kompen Arsip: Penomoran Surat Dinas Polinema',
    q: 'Kamu membantu staf jurusan mengarsipkan Surat Undangan Rapat Akademik ke sistem. Penulisan kode klasifikasi tanggal yang benar untuk surat resmi berformat Indonesia adalah…',
    o: ['Malang, 24 November 2026', '24/Nov/26 Malang', 'Malang-24-11-26'],
    a: 0,
    note: 'Tanggal surat dinas resmi ditulis lengkap tanpa singkatan bulan: "Malang, 24 November 2026".',
  },
  {
    id: 'kmp-2',
    title: 'Tugas Kompen BAAK: Verifikasi Syarat Kehadiran UAS',
    q: 'Dalam 16 pertemuan perkuliahan vokasi Polinema, berapa jumlah minimal kehadiran agar mahasiswa berhak mengikuti UAS tanpa terkena blokir presensi (minimal 75%)?',
    o: ['10 pertemuan', '12 pertemuan', '8 pertemuan'],
    a: 1,
    note: '75% × 16 pertemuan = 12 pertemuan wajib hadir.',
  },
  {
    id: 'kmp-3',
    title: 'Tugas Kompen Tata Usaha: Validasi Faktur PPN 12%',
    q: 'Staf keuangan meminta cek cepat: Untuk penyerahan BKP Non-Mewah senilai Rp12.000.000, berapa nilai DPP Nilai Lain (11/12) sebelum dikalikan 12%?',
    o: ['Rp10.000.000', 'Rp11.000.000', 'Rp12.000.000'],
    a: 1,
    note: '11/12 × Rp12.000.000 = Rp11.000.000; PPN 12% × Rp11.000.000 = Rp1.320.000.',
  },
  {
    id: 'kmp-4',
    title: 'Tugas Kompen Perpustakaan: Metode Penyimpanan Rak FIFO/FEFO',
    q: 'Saat membantu menata logistik Koperasi Mahasiswa (Kopma), produk susu kemasan yang tanggal kedaluwarsanya paling dekat harus ditarik ke baris terdepan. Prinsip ini disebut…',
    o: ['LIFO (Last-In First-Out)', 'FEFO (First-Expired First-Out)', 'Just-In-Case'],
    a: 1,
    note: 'FEFO mendahulukan barang dengan tanggal kedaluwarsa terdekat untuk mencegah stok rusak.',
  },
];

export function pickKompenTask(rnd: () => number = Math.random): KompenTask {
  return KOMPEN_TASKS[Math.floor(rnd() * KOMPEN_TASKS.length) % KOMPEN_TASKS.length];
}

export interface AchievementDef {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export const ACHIEVEMENT_DEFS: AchievementDef[] = [
  { id: 'krs_ready', icon: '📋', title: 'Mahasiswa Terjadwal', desc: 'Mengambil Paket KRS semester aktif' },
  { id: 'excel_master', icon: '📊', title: 'Analis Spreadsheet Vokasi', desc: 'Berhasil menyelesaikan praktikum Lab Komputer' },
  { id: 'hima_active', icon: '🤝', title: 'Aktivis Administrasi Niaga', desc: 'Mengikuti kegiatan HIMA atau menyelesaikan Tugas Kelompok' },
  { id: 'halfway_hero', icon: '📘', title: 'Separuh Jalan A.Md.Bns.', desc: 'Menyelesaikan minimal 6 dari 12 mata kuliah' },
  { id: 'arena_champ', icon: '⚔️', title: 'Jawara Arena Kasus', desc: 'Menyelesaikan sesi Arena Studi Kasus Mabar' },
  { id: 'cumlaude_grad', icon: '🎓', title: 'Wisudawan Graha Polinema', desc: 'Lulus Sidang Komprehensif & prosesi Wisuda Grapol' },
];

export function evaluateAchievements(
  state: SaveState,
  extra?: { labSuccessCount?: number; arenaPlayed?: number },
): string[] {
  const unlocked = new Set<string>();
  const sem = state.sem;
  if (sem.krs.length >= 6) unlocked.add('krs_ready');
  if ((extra?.labSuccessCount || 0) >= 1 || (sem.labCount || 0) >= 1) unlocked.add('excel_master');
  const groupDone = Object.values(sem.group || {}).some((g) => g && g.done);
  if ((sem.org?.hima || 0) >= 1 || groupDone) unlocked.add('hima_active');
  const completedCount = Object.values(state.scores || {}).filter((s) => s >= 2).length;
  if (completedCount >= 6) unlocked.add('halfway_hero');
  if ((extra?.arenaPlayed || 0) >= 1) unlocked.add('arena_champ');
  if (state.capstoneDone) unlocked.add('cumlaude_grad');
  return ACHIEVEMENT_DEFS.map((d) => d.id).filter((id) => unlocked.has(id));
}

export interface RigPoseInput {
  torsoY: number;
  torsoZ: number;
  torsoRx: number;
  hipPivotY?: number;
  neckTopLocalY?: number;
  headLocalY?: number;
  shoulderLocalY?: number;
}

export interface RigAttachmentResult {
  neckTop: { y: number; z: number };
  headAnchor: { y: number; z: number };
  shoulderAnchor: { y: number; z: number };
  headNeckGap: number;
  shoulderTorsoGap: number;
}

export function computeRigAttachmentPositions(pose: RigPoseInput): RigAttachmentResult {
  const hipPivotY = pose.hipPivotY ?? 0.80;
  const neckRelY = (pose.neckTopLocalY ?? 1.69) - hipPivotY;
  const headRelY = pose.headLocalY ?? 0.92;
  const shoulderRelY = pose.shoulderLocalY ?? 0.58;
  const sinR = Math.sin(pose.torsoRx);
  const cosR = Math.cos(pose.torsoRx);

  const neckTop = {
    y: pose.torsoY + neckRelY * cosR,
    z: pose.torsoZ + neckRelY * sinR,
  };
  const headAnchor = {
    y: pose.torsoY + headRelY * cosR,
    z: pose.torsoZ + headRelY * sinR,
  };
  const shoulderAnchor = {
    y: pose.torsoY + shoulderRelY * cosR,
    z: pose.torsoZ + shoulderRelY * sinR,
  };
  // Head sphere chin extends -0.22 below headAnchor, overlapping neck top (headRelY - neckRelY = 0.03)
  const expectedOffset = headRelY - neckRelY;
  const actualDist = Math.hypot(headAnchor.y - neckTop.y, headAnchor.z - neckTop.z);
  const headNeckGap = Math.abs(actualDist - expectedOffset);
  const shoulderExpectedZ = pose.torsoZ + shoulderRelY * sinR;
  const shoulderTorsoGap = Math.abs(shoulderAnchor.z - shoulderExpectedZ);
  return { neckTop, headAnchor, shoulderAnchor, headNeckGap, shoulderTorsoGap };
}

export interface HorizontalVelocityState {
  vx: number;
  vz: number;
  speed: number;
}

export function stepHorizontalVelocity(
  vx: number,
  vz: number,
  wishX: number,
  wishZ: number,
  maxSpeed: number,
  accel: number,
  decel: number,
  dt: number,
): HorizontalVelocityState {
  const safeDt = Math.max(0, Math.min(0.1, dt));
  const wishMag = Math.hypot(wishX, wishZ);
  let nx = vx;
  let nz = vz;

  if (wishMag > 0.01 && maxSpeed > 0) {
    const dirX = wishMag > 1 ? wishX / wishMag : wishX;
    const dirZ = wishMag > 1 ? wishZ / wishMag : wishZ;
    const targetVx = dirX * maxSpeed;
    const targetVz = dirZ * maxSpeed;
    const k = 1 - Math.exp(-Math.max(0.1, accel) * safeDt);
    nx += (targetVx - nx) * k;
    nz += (targetVz - nz) * k;
  } else {
    const k = 1 - Math.exp(-Math.max(0.1, decel) * safeDt);
    nx += (0 - nx) * k;
    nz += (0 - nz) * k;
    if (Math.hypot(nx, nz) < 0.02) {
      nx = 0;
      nz = 0;
    }
  }

  let speed = Math.hypot(nx, nz);
  if (maxSpeed > 0 && speed > maxSpeed) {
    const scale = maxSpeed / speed;
    nx *= scale;
    nz *= scale;
    speed = maxSpeed;
  }
  return { vx: nx, vz: nz, speed };
}

export function computeDynamicFov(baseFov: number, speed: number, isVehicle: boolean): number {
  const threshold = 5.5;
  if (speed <= threshold) return baseFov;
  const maxBoost = isVehicle ? 6.5 : 4.2;
  const norm = Math.max(0, Math.min(1, (speed - threshold) / (isVehicle ? 19 : 7)));
  return Math.round((baseFov + norm * maxBoost) * 100) / 100;
}

