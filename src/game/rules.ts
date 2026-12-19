/**
 * Pure domain & simulation rules for Kampus Quest v4 (mirrors standalone index.html rules).
 */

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

export const SCHEMA_V = 4;
export const QUESTIONS_PER_EXAM = 5;
export const PASS_MIN_PCT = 60;
export const SEM_WEEKS = 16;
export const UTS_WEEK = 8;
export const UAS_WEEK = 16;
export const MIN_ATTENDANCE = 0.75;
export const LATE_PENALTY_PER_WEEK = 20;
export const REMEDIAL_MAX = 1;

export const ENERGY_MAX = 100;
export const FOOD_PRICE = 15000;
export const FOOD_ENERGY = 30;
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
    no: 3,
    history: [],
    retake: [],
    org: { hima: 0, himaWeek: 0, magang: 0 },
    group: {},
    benchRestWeek: 0,
    benchRestCount: 0,
    labWeek: 0,
    labCount: 0,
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
  if (passed && passed.indexOf(id) > -1) return 'Sudah lulus, tidak perlu diambil lagi.';
  if (sem.krs.indexOf(id) > -1) return 'Sudah ada di KRS.';
  const c = courses.find((x) => x.id === id);
  if (!c) return 'Mata kuliah tidak ditemukan.';
  if (krsSks(sem, courses) + c.sks > limit) return 'Melebihi batas ' + limit + ' SKS.';
  return '';
}

export function takeFullKrsPackage(
  sem: SemesterState,
  courses: CourseRef[],
  limit: number,
  passed: string[],
): { added: number; msg: string } {
  let added = 0;
  for (const c of courses) {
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
  if (fs >= PASS_MIN_PCT) return 'Nilai sudah lulus.';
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
  let pts = 0;
  let sks = 0;
  const grades: Record<string, { l: string; pts: number; sks: number }> = {};
  const retake: string[] = [];
  sem.krs.forEach((id) => {
    const c = courses.find((x) => x.id === id);
    if (!c) return;
    const fs = finalScore(sem, id);
    // Komponen belum lengkap = tidak lulus; kuis latihan (st.best) tidak jadi pengganti.
    const pct = fs != null ? fs : 0;
    const g = gradeFromPct(pct);
    pts += g.pts * c.sks;
    sks += c.sks;
    grades[id] = { l: g.l, pts: g.pts, sks: c.sks };
    if (pct >= PASS_MIN_PCT) {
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
  next.energy = sem.energy;
  next.money = sem.money;
  st.sem = next;
  return '';
}

export function lastIps(sem: SemesterState): number | null {
  return sem.history.length ? sem.history[sem.history.length - 1].ips : null;
}

export function advisorAdvice(sem: SemesterState, courses: CourseRef[]): string[] {
  const out: string[] = [];
  const nm = (id: string) => {
    const c = courses.find((x) => x.id === id);
    return c ? c.name : id;
  };
  if (sem.retake.length) out.push('Wajib mengulang: ' + sem.retake.map(nm).join(', ') + '. Masukkan ke KRS lebih dulu.');
  const ips = lastIps(sem);
  if (ips != null && ips < 2) {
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
  if (r.v !== SCHEMA_V) return { error: 'Versi berkas tidak cocok (dibutuhkan v' + SCHEMA_V + ').' };
  const d = r.data as Record<string, unknown> | undefined;
  if (!d || typeof d !== 'object') return { error: 'Isi berkas kosong atau rusak.' };

  const sd = d.sem && typeof d.sem === 'object' ? (d.sem as Record<string, unknown>) : {};
  const se = semDefault();
  const o: SaveState = {
    name: strIn(d.name, 60),
    nim: strIn(d.nim, 40),
    scores: {},
    best: {},
    attempts: {},
    final: {},
    capstoneDone: d.capstoneDone === true,
    sem: se,
  };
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
  se.no = numIn(sd.no, 3, 30, 3, true);
  se.energy = numIn(sd.energy, 0, ENERGY_MAX, ENERGY_MAX);
  se.money = numIn(sd.money, 0, 1e9, 0, true);
  se.benchRestWeek = numIn(sd.benchRestWeek, 0, SEM_WEEKS, 0, true);
  se.benchRestCount = numIn(sd.benchRestCount, 0, BENCH_REST_MAX_WEEK, 0, true);
  se.labWeek = numIn(sd.labWeek, 0, SEM_WEEKS, 0, true);
  se.labCount = numIn(sd.labCount, 0, LAB_MAX_WEEK, 0, true);

  const keep = (a: unknown) =>
    (Array.isArray(a) ? a : []).filter((x, i, s): x is string => typeof x === 'string' && courseIds.indexOf(x) > -1 && s.indexOf(x) === i);
  se.krs = keep(sd.krs);
  se.retake = keep(sd.retake);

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
      no: numIn(h && h.no, 3, 30, 3, true),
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

export function evaluateExcelFormula(
  rawInput: string,
  cells: Record<string, number>,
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

  // Handle top-level IF(cond, tVal, fVal)
  const ifMatch = /^IF\((.*)\)$/i.exec(expr);
  if (ifMatch) {
    fnsUsed.push('IF');
    const parts = splitTopLevelArgs(ifMatch[1]);
    if (parts.length !== 3) return { ok: false, error: 'Format IF harus: =IF(syarat, nilai_benar, nilai_salah)' };
    const condM = /^(.*?)(>=|<=|<>|!=|=|>|<)(.*)$/.exec(parts[0]);
    if (!condM) return { ok: false, error: 'Syarat IF tidak terbaca (gunakan >=, <=, >, <, atau =).' };
    const leftRes = evaluateExcelFormula('=' + condM[1].trim(), cells);
    const rightRes = evaluateExcelFormula('=' + condM[3].trim(), cells);
    if (!leftRes.ok || typeof leftRes.value !== 'number') return { ok: false, error: 'Sisi kiri syarat IF tidak valid.' };
    if (!rightRes.ok || typeof rightRes.value !== 'number') return { ok: false, error: 'Sisi kanan syarat IF tidak valid.' };
    const l = leftRes.value;
    const r = rightRes.value;
    const op = condM[2];
    const pass =
      op === '>=' ? l >= r :
      op === '<=' ? l <= r :
      op === '>' ? l > r :
      op === '<' ? l < r :
      op === '<>' || op === '!=' ? Math.abs(l - r) > 1e-6 :
      Math.abs(l - r) <= 1e-6;
    const chosen = pass ? parts[1].trim() : parts[2].trim();
    const strM = /^["'](.*)["']$/.exec(chosen);
    if (strM) return { ok: true, value: strM[1], isFormula: true, fnsUsed };
    const valRes = evaluateExcelFormula('=' + chosen, cells);
    if (!valRes.ok) return valRes;
    return { ok: true, value: valRes.value, isFormula: true, fnsUsed: [...fnsUsed, ...valRes.fnsUsed] };
  }

  // Evaluate nested functions SUM, AVERAGE, AVG, MAX, MIN, COUNT, ROUND iteratively
  let guard = 0;
  while (/(SUM|AVERAGE|AVG|MAX|MIN|COUNT|ROUND)\s*\(([^()]*)\)/i.test(expr) && guard++ < 12) {
    expr = expr.replace(/(SUM|AVERAGE|AVG|MAX|MIN|COUNT|ROUND)\s*\(([^()]*)\)/gi, (_full, fnRaw: string, inner: string) => {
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
      const nums: number[] = [];
      for (const a of args) {
        const rngM = /^([A-Z]+\d+)\s*:\s*([A-Z]+\d+)$/i.exec(a);
        if (rngM) {
          nums.push(...expandCellRange(rngM[1], rngM[2], cells));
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
  expr = expr.replace(/\b([A-Z]+)(\d+)\b/gi, (full, col: string, row: string) => {
    const k = colRowToKey(col, Number(row));
    if (typeof cells[k] === 'number' && Number.isFinite(cells[k])) return String(cells[k]);
    missingCell = k;
    return 'NaN';
  });
  if (missingCell) return { ok: false, error: `Sel ${missingCell} tidak ada pada tabel.` };

  const numVal = evalSafeArithmetic(expr);
  if (numVal === null) return { ok: false, error: 'Sintaks rumus belum tepat. Cek tanda kurung, operator, atau referensi sel.' };
  return { ok: true, value: Math.round(numVal * 100) / 100, isFormula: true, fnsUsed };
}

export function makeLiveExcelChallenge(rnd: () => number = Math.random, forcedIdx?: number): LiveExcelChallenge {
  const rInt = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
  const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length) % arr.length];
  const rp = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID');
  const idx = forcedIdx != null ? ((forcedIdx % 5) + 5) % 5 : rInt(0, 4);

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


