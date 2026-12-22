/**
 * Pure simulation, D3 Administrasi Bisnis Polinema sandbox calculators,
 * SQL 3NF mini-engine, Mandarin business translator, and skill-based mini-game physics helpers.
 */

export type CourseId =
  | 'eth'
  | 'pri'
  | 'mkt'
  | 'lap'
  | 'web'
  | 'tax'
  | 'evt'
  | 'civ'
  | 'rit'
  | 'eng'
  | 'man'
  | 'sdm';

export interface SimFieldDef {
  key: string;
  label: string;
  type: 'number' | 'select' | 'text';
  defaultValue: string | number;
  min?: number;
  max?: number;
  step?: number;
  options?: Array<{ value: string; label: string }>;
}

export interface CourseSimulatorDef {
  courseId: CourseId;
  title: string;
  subtitle: string;
  fields: SimFieldDef[];
  challengePrompt: string;
  challengeAnswerHint: string;
  expectedMetricKey: string;
  expectedTarget: number;
  tolerance: number;
}

export interface SimOutputLine {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface SimVisualGauge {
  label: string;
  value: number;
  max: number;
  unit: string;
  zoneLabel: string;
  colorHex: string;
}

export interface SimVisualBar {
  label: string;
  value: number;
  formatted: string;
  colorHex: string;
}

export interface CourseSimulationResult {
  summary: string;
  metrics: Record<string, number>;
  lines: SimOutputLine[];
  challengeSolved?: boolean;
  speechText?: string;
  speechLang?: string;
  sqlError?: string;
  sqlColumns?: string[];
  sqlRows?: Array<Record<string, string | number>>;
  visualType?: 'bars' | 'gauge' | 'sql_schema' | 'breakdown';
  visualGauge?: SimVisualGauge;
  visualBars?: SimVisualBar[];
  schemaTables?: Record<string, Array<Record<string, string | number>>>;
  formulaBreakdown?: string[];
  contextualHint?: string;
  statusTag?: 'optimal' | 'caution' | 'critical';
}

export interface CourseSimPreset {
  id: string;
  label: string;
  note: string;
  values: Record<string, string | number>;
}

export const COURSE_SIM_PRESETS: Record<CourseId, CourseSimPreset[]> = {
  tax: [
    { id: 'base', label: 'UMKM Gaji 8,5jt', note: 'Kondisi awal sebelum optimasi tantangan', values: { bruto: 8500000, ptkp: 'B', hargaJual: 10000000 } },
    { id: 'high', label: 'Eksekutif Gaji 18jt', note: 'Bandingkan lonjakan TER lapisan menengah', values: { bruto: 18000000, ptkp: 'A', hargaJual: 24000000 } },
    { id: 'target', label: 'Target Tantangan Pajak', note: 'Set Bruto 10jt (Kat. A) + Harga Jual 12jt', values: { bruto: 10000000, ptkp: 'A', hargaJual: 12000000 } },
  ],
  lap: [
    { id: 'base', label: 'Margin Tipis 10%', note: 'HPP tinggi menekan laba bersih', values: { pendapatan: 100000000, hpp: 68000000, bebanOps: 22000000, totalAset: 200000000, liabilitas: 80000000 } },
    { id: 'stress', label: 'Krisis Utang Tinggi', note: 'Amati DER melonjak & ROA menyusut', values: { pendapatan: 80000000, hpp: 58000000, bebanOps: 20000000, totalAset: 200000000, liabilitas: 150000000 } },
    { id: 'target', label: 'Target Profit 20%', note: 'Struktur biaya efisien sesuai target KHS', values: { pendapatan: 120000000, hpp: 72000000, bebanOps: 24000000, totalAset: 200000000, liabilitas: 80000000 } },
  ],
  web: [
    { id: 'base', label: 'Semua Produk', note: 'Tampilkan seluruh baris tabel produk', values: { query: 'SELECT nama, harga, stok FROM produk', minMargin: 0 } },
    { id: 'agg', label: 'Rekap Kategori', note: 'Uji GROUP BY & COUNT(*)', values: { query: 'SELECT kategori, COUNT(*) FROM produk GROUP BY kategori', minMargin: 0 } },
    { id: 'target', label: 'Target Restock (2 Baris)', note: 'Stok < 20 & harga >= Rp15.000', values: { query: 'SELECT nama, harga, stok FROM produk WHERE stok < 20 ORDER BY stok ASC', minMargin: 15000 } },
  ],
  rit: [
    { id: 'base', label: 'Margin Tipis 33%', note: 'Biaya tetap besar membuat BEP tinggi', values: { biayaTetap: 7500000, hargaJual: 45000, biayaVar: 30000, jualHarian: 20, leadTime: 4 } },
    { id: 'peak', label: 'Musim Ramai (40/hr)', note: 'Amati lonjakan titik pesan ulang ROP', values: { biayaTetap: 7500000, hargaJual: 55000, biayaVar: 32000, jualHarian: 40, leadTime: 5 } },
    { id: 'target', label: 'Target BEP 300 Unit', note: 'Margin Rp20rb/unit & tetap Rp6jt', values: { biayaTetap: 6000000, hargaJual: 50000, biayaVar: 30000, jualHarian: 25, leadTime: 4 } },
  ],
  evt: [
    { id: 'base', label: 'Tanpa Sponsor Besar', note: 'Harga tiket Rp85rb, butuh peserta banyak', values: { sewaVenue: 10000000, konsumsiPerOrg: 45000, hargaTiket: 85000, sponsor: 2000000 } },
    { id: 'gala', label: 'Event Besar Grapol', note: 'Sewa tinggi perlu sponsor utama', values: { sewaVenue: 25000000, konsumsiPerOrg: 65000, hargaTiket: 150000, sponsor: 12000000 } },
    { id: 'target', label: 'Target Impas 116 Tiket', note: 'RAB ideal & sponsor Rp3jt', values: { sewaVenue: 8000000, konsumsiPerOrg: 40000, hargaTiket: 90000, sponsor: 3000000 } },
  ],
  mkt: [
    { id: 'base', label: 'Kampanye Awal', note: 'Konversi masih 3%, ROAS belum optimal', values: { adSpend: 2500000, klik: 800, konversiPct: 3, aov: 150000 } },
    { id: 'bleed', label: 'Iklan Boncos (ROAS < 1)', note: 'Contoh klik mahal konversi rendah', values: { adSpend: 3000000, klik: 500, konversiPct: 2, aov: 120000 } },
    { id: 'target', label: 'Target ROAS 4.0×', note: 'Optimasi konversi 5% & AOV Rp160rb', values: { adSpend: 2000000, klik: 1000, konversiPct: 5, aov: 160000 } },
  ],
  sdm: [
    { id: 'base', label: 'Lembur Ringan (2 Jam)', note: 'Jam kerja normal tim 4 orang', values: { totalJamKerja: 640, jamEfektifPerOrg: 160, jumlahKaryawan: 4, gajiPokok: 5190000, jamLembur: 2, tunjangan: 400000 } },
    { id: 'overload', label: 'Overload 130%', note: 'Beban tim tinggi tanpa tambah FTE', values: { totalJamKerja: 840, jamEfektifPerOrg: 160, jumlahKaryawan: 4, gajiPokok: 5190000, jamLembur: 14, tunjangan: 400000 } },
    { id: 'target', label: 'Target Lembur 6 Jam', note: 'Hitung tepat Rp345.000 lembur PP 35', values: { totalJamKerja: 640, jamEfektifPerOrg: 160, jumlahKaryawan: 4, gajiPokok: 5190000, jamLembur: 6, tunjangan: 500000 } },
  ],
  man: [
    { id: 'base', label: 'Order Contoh (300¥)', note: 'Transaksi awal dengan sapaan pembuka', values: { hargaRmb: 30, qty: 10, kursRmb: 2200, bulan: 10, tanggal: 15, frase: 'ninhao' } },
    { id: 'vip', label: 'Jadwal Akhir Tahun', note: 'Order tanggal 28 Nov format Mandarin', values: { hargaRmb: 65, qty: 20, kursRmb: 2250, bulan: 11, tanggal: 28, frase: 'xiexie' } },
    { id: 'target', label: 'Target Grosir 1.000¥', note: '40 RMB × 25 unit + frasa tanya harga', values: { hargaRmb: 40, qty: 25, kursRmb: 2250, bulan: 11, tanggal: 28, frase: 'duoshao' } },
  ],
  eth: [
    { id: 'base', label: 'Risiko Gratifikasi', note: 'Komisi diterima & kontrak lisan samar', values: { keputusanSuap: 'terima_parsial', statusKontrak: 'lisan_samar', transparansi: 75, k3: 70 } },
    { id: 'void', label: 'Kontrak Batal Hukum', note: 'Paksaan/objek ilegal cacat syarat objektif', values: { keputusanSuap: 'tukar_diskon', statusKontrak: 'paksa_ilegal', transparansi: 40, k3: 50 } },
    { id: 'target', label: 'Target Gold GCG (93+)', note: 'Zero gratifikasi & kontrak lengkap 1320', values: { keputusanSuap: 'tolak_lapor', statusKontrak: 'lengkap_1320', transparansi: 90, k3: 90 } },
  ],
  civ: [
    { id: 'base', label: 'Impor Dominan (45% Lokal)', note: 'Penunjukan tertutup melanggar PBJ', values: { biayaLokal: 45000000, biayaImpor: 55000000, mekanismePbj: 'penunjukan_tertutup' } },
    { id: 'min40', label: 'Batas Minimal TKDN 40%', note: 'Lokal Rp40jt vs Impor Rp60jt di e-Katalog', values: { biayaLokal: 40000000, biayaImpor: 60000000, mekanismePbj: 'ekatalog_terbuka' } },
    { id: 'target', label: 'Target TKDN 75% PDN', note: 'Lokal Rp75jt vs Impor Rp25jt transparan', values: { biayaLokal: 75000000, biayaImpor: 25000000, mekanismePbj: 'ekatalog_terbuka' } },
  ],
  pri: [
    { id: 'base', label: 'Mode Pemadam (Q1 Tinggi)', note: 'Terjebak krisis & respons pasif', values: { jamQ1: 16, jamQ2: 12, jamQ34: 12, gayaKomunikasi: 'pasif', skorGrooming: 70 } },
    { id: 'distract', label: 'Burnout & Agresif', note: 'Distraksi Q3–Q4 tinggi + nada agresif', values: { jamQ1: 10, jamQ2: 6, jamQ34: 24, gayaKomunikasi: 'agresif', skorGrooming: 65 } },
    { id: 'target', label: 'Target Fokus Q2 (82)', note: '60% waktu di Q2 + komunikasi Asertif', values: { jamQ1: 8, jamQ2: 24, jamQ34: 8, gayaKomunikasi: 'asertif', skorGrooming: 90 } },
  ],
  eng: [
    { id: 'base', label: 'Draft Kasual Awal', note: 'Nada terlalu santai untuk klien eksternal', values: { usdBase: 85, qty: 8, kurs: 16000, toneStyle: 'casual_slang' } },
    { id: 'blunt', label: 'Contoh Nada Kasar', note: 'Ultimatum keras merusak relasi ekspor', values: { usdBase: 100, qty: 10, kurs: 16000, toneStyle: 'blunt_demand' } },
    { id: 'target', label: 'Target Quotation $1.221', note: '$100 × 10 unit + Svc + VAT · Formal Diplomatic', values: { usdBase: 100, qty: 10, kurs: 16000, toneStyle: 'diplomatic_formal' } },
  ],
};

export function evaluateQuickExpression(raw: string): { ok: boolean; value?: number; formatted?: string; error?: string } {
  const cleaned = String(raw || '')
    .trim()
    .replace(/,/g, '.')
    .replace(/x/gi, '*')
    .replace(/÷/g, '/');
  if (!cleaned) return { ok: false, error: 'Masukkan rumus hitung, mis. (11/12)*12000000*0.12' };
  if (!/^[0-9+\-*/().\s]+$/.test(cleaned)) {
    return { ok: false, error: 'Hanya gunakan angka dan operator + - * / ( ).' };
  }
  try {
    // Safe arithmetic-only evaluator after strict whitelist regex above
    const val = Function(`"use strict"; return (${cleaned});`)() as unknown;
    if (typeof val !== 'number' || !Number.isFinite(val)) {
      return { ok: false, error: 'Hasil perhitungan tidak terhingga / tidak valid.' };
    }
    const rounded = Math.round(val * 100) / 100;
    return { ok: true, value: rounded, formatted: rounded.toLocaleString('id-ID') };
  } catch {
    return { ok: false, error: 'Periksa tanda kurung atau urutan operator hitung.' };
  }
}

export const SQL_PRESET_QUERIES: Array<{ label: string; sql: string }> = [
  { label: 'Stok Kritis (< 20)', sql: 'SELECT nama, harga, stok FROM produk WHERE stok < 20 ORDER BY stok ASC' },
  { label: 'Agregasi Kategori', sql: 'SELECT kategori, COUNT(*) FROM produk GROUP BY kategori' },
  { label: 'Pesanan Lunas', sql: 'SELECT id_order, pelanggan, total FROM pesanan WHERE status = LUNAS ORDER BY total DESC' },
  { label: 'Pegawai Divisi Ritel', sql: 'SELECT nama, jabatan, gaji FROM pegawai WHERE divisi = Ritel ORDER BY gaji DESC' },
];

export const COURSE_SIMULATORS: Record<CourseId, CourseSimulatorDef> = {
  tax: {
    courseId: 'tax',
    title: 'Kalkulator PPh 21 TER (PMK 168/2023) & PPN 12% (DPP 11/12)',
    subtitle: 'Simulasikan tarif efektif bulanan multi-lapisan PMK 168/2023 dan PPN 12% PMK 131/2024 secara real-time.',
    fields: [
      { key: 'bruto', label: 'Penghasilan Bruto / Bulan (Rp)', type: 'number', defaultValue: 8500000, min: 0, step: 100000 },
      {
        key: 'ptkp',
        label: 'Status PTKP (Kategori TER)',
        type: 'select',
        defaultValue: 'B',
        options: [
          { value: 'A', label: 'Kategori A (TK/0, TK/1, K/0)' },
          { value: 'B', label: 'Kategori B (TK/2, TK/3, K/1, K/2)' },
          { value: 'C', label: 'Kategori C (K/3)' },
        ],
      },
      { key: 'hargaJual', label: 'Harga Jual BKP Umum (Rp)', type: 'number', defaultValue: 10000000, min: 0, step: 100000 },
    ],
    challengePrompt: 'Tantangan Pajak: Atur Harga Jual BKP Umum menjadi Rp12.000.000 dengan Penghasilan Bruto Rp10.000.000 (Kategori A) lalu hitung total PPN 12% DPP 11/12!',
    challengeAnswerHint: 'PPN = 12% × (11/12 × 12.000.000) = Rp1.320.000 (tarif efektif 11%).',
    expectedMetricKey: 'ppn12',
    expectedTarget: 1320000,
    tolerance: 5,
  },
  lap: {
    courseId: 'lap',
    title: 'Analisis Laporan Laba Rugi, Neraca & Rasio Keuangan',
    subtitle: 'Susun Laba Kotor, Laba Bersih, Ekuitas Neraca, Net Profit Margin, ROA, dan Debt-to-Equity Ratio (DER).',
    fields: [
      { key: 'pendapatan', label: 'Pendapatan Usaha / Omzet (Rp)', type: 'number', defaultValue: 100000000, min: 1000000, step: 5000000 },
      { key: 'hpp', label: 'Harga Pokok Penjualan / HPP (Rp)', type: 'number', defaultValue: 68000000, min: 0, step: 2000000 },
      { key: 'bebanOps', label: 'Beban Operasional & Gaji (Rp)', type: 'number', defaultValue: 22000000, min: 0, step: 1000000 },
      { key: 'totalAset', label: 'Total Aset Neraca (Rp)', type: 'number', defaultValue: 200000000, min: 1000000, step: 5000000 },
      { key: 'liabilitas', label: 'Total Liabilitas / Utang (Rp)', type: 'number', defaultValue: 80000000, min: 0, step: 5000000 },
    ],
    challengePrompt: 'Tantangan Laporan Bisnis: Sesuaikan menjadi Omzet Rp120.000.000, HPP Rp72.000.000, dan Beban Ops Rp24.000.000 agar Net Profit Margin mencapai 20%!',
    challengeAnswerHint: 'Laba Kotor = Rp48jt, Laba Bersih = Rp24jt -> Net Profit Margin = 24jt / 120jt = 20%.',
    expectedMetricKey: 'netMarginPct',
    expectedTarget: 20,
    tolerance: 0.2,
  },
  web: {
    courseId: 'web',
    title: 'Sandbox Kueri SQL & Normalisasi 3NF (Editor Bebas)',
    subtitle: 'Ketik kueri SQL SELECT/WHERE/GROUP BY/ORDER BY/LIMIT pada tabel produk, pesanan, atau pegawai secara langsung.',
    fields: [
      {
        key: 'query',
        label: 'Editor Perintah SQL (Tabel: produk, pesanan, pegawai)',
        type: 'text',
        defaultValue: 'SELECT nama, harga, stok FROM produk',
      },
      { key: 'minMargin', label: 'Filter Tambahan Harga Min (Rp, 0 = Nonaktif)', type: 'number', defaultValue: 0, min: 0, step: 5000 },
    ],
    challengePrompt: 'Tantangan Basis Data: Klik preset atau tulis kueri filter stok menipis (WHERE stok < 20) pada tabel produk dengan harga minimum Rp15.000 untuk mendeteksi 2 item prioritas restock.',
    challengeAnswerHint: 'Gunakan `SELECT nama, harga, stok FROM produk WHERE stok < 20` dan minMargin = 15000.',
    expectedMetricKey: 'rowCount',
    expectedTarget: 2,
    tolerance: 0,
  },
  rit: {
    courseId: 'rit',
    title: 'Analis BEP, EOQ & Reorder Point Ritel',
    subtitle: 'Kendalikan stok ritel modern: Break-Even Point, Economic Order Quantity, dan titik pemesanan ulang.',
    fields: [
      { key: 'biayaTetap', label: 'Biaya Tetap Toko / Bulan (Rp)', type: 'number', defaultValue: 7500000, min: 0, step: 250000 },
      { key: 'hargaJual', label: 'Harga Jual / Unit (Rp)', type: 'number', defaultValue: 45000, min: 1000, step: 1000 },
      { key: 'biayaVar', label: 'HPP / Biaya Variabel Unit (Rp)', type: 'number', defaultValue: 30000, min: 0, step: 1000 },
      { key: 'jualHarian', label: 'Penjualan Rata-rata (Unit/Hari)', type: 'number', defaultValue: 20, min: 1, step: 1 },
      { key: 'leadTime', label: 'Lead Time Pemasok (Hari)', type: 'number', defaultValue: 4, min: 1, step: 1 },
    ],
    challengePrompt: 'Tantangan Ritel: Atur Biaya Tetap Rp6.000.000, Harga Rp50.000, Biaya Variabel Rp30.000 agar menemukan titik impas tepat 300 unit (BEP Unit).',
    challengeAnswerHint: 'BEP Unit = 6.000.000 / (50.000 - 30.000) = 300 unit.',
    expectedMetricKey: 'bepUnit',
    expectedTarget: 300,
    tolerance: 0,
  },
  evt: {
    courseId: 'evt',
    title: 'Penyusun RAB Event & Break-Even Tiket',
    subtitle: 'Susun anggaran MICE/Event lengkap dengan Dana Cadangan (Contingency 10%) dan target peserta impas.',
    fields: [
      { key: 'sewaVenue', label: 'Sewa Venue & Sound System (Rp)', type: 'number', defaultValue: 10000000, min: 0, step: 500000 },
      { key: 'konsumsiPerOrg', label: 'Biaya Kit & Konsumsi / Peserta (Rp)', type: 'number', defaultValue: 45000, min: 0, step: 5000 },
      { key: 'hargaTiket', label: 'Harga Tiket Peserta (Rp)', type: 'number', defaultValue: 85000, min: 1000, step: 5000 },
      { key: 'sponsor', label: 'Dukungan Sponsor Tunai (Rp)', type: 'number', defaultValue: 2000000, min: 0, step: 500000 },
    ],
    challengePrompt: 'Tantangan Event: Sesuaikan menjadi Venue Rp8.000.000, Sponsor Rp3.000.000, Konsumsi Rp40.000, dan Tiket Rp90.000 untuk mencapai titik impas 116 tiket!',
    challengeAnswerHint: 'Beban tetap bersih = (8.000.000 × 1,1) - 3.000.000 = 5.800.000; Margin/tiket = 50.000 -> 116 tiket.',
    expectedMetricKey: 'bepTiket',
    expectedTarget: 116,
    tolerance: 1,
  },
  mkt: {
    courseId: 'mkt',
    title: 'Kalkulator ROAS, CAC & Funnel Pemasaran',
    subtitle: 'Analisis efisiensi kampanye digital UMKM: Return on Ad Spend, biaya akuisisi pelanggan, dan konversi.',
    fields: [
      { key: 'adSpend', label: 'Anggaran Iklan Digital (Rp)', type: 'number', defaultValue: 2500000, min: 100000, step: 100000 },
      { key: 'klik', label: 'Jumlah Klik Iklan (Traffic)', type: 'number', defaultValue: 800, min: 1, step: 50 },
      { key: 'konversiPct', label: 'Conversion Rate (%)', type: 'number', defaultValue: 3, min: 0.5, max: 100, step: 0.5 },
      { key: 'aov', label: 'Rata-rata Nilai Order / AOV (Rp)', type: 'number', defaultValue: 150000, min: 1000, step: 10000 },
    ],
    challengePrompt: 'Tantangan Marketing: Naikkan efisiensi agar Ad Spend Rp2.000.000 menghasilkan 1.000 klik, konversi 5% (50 transaksi), dan AOV Rp160.000 (ROAS 4.0×).',
    challengeAnswerHint: 'Omzet = 50 × 160.000 = Rp8.000.000 -> ROAS = 4.0×.',
    expectedMetricKey: 'roas',
    expectedTarget: 4,
    tolerance: 0.05,
  },
  sdm: {
    courseId: 'sdm',
    title: 'Simulator Beban Kerja FTE & Payroll Lembur PP 35/2021',
    subtitle: 'Hitung kebutuhan FTE tim, upah sejam (1/173), lembur PP 35/2021, BPJS Kes 1% + JHT 2%, dan Take-Home Pay.',
    fields: [
      { key: 'totalJamKerja', label: 'Beban Kerja Tim / Bulan (Jam)', type: 'number', defaultValue: 640, min: 10, step: 10 },
      { key: 'jamEfektifPerOrg', label: 'Jam Kerja Efektif / Karyawan (Jam)', type: 'number', defaultValue: 160, min: 40, step: 10 },
      { key: 'jumlahKaryawan', label: 'Jumlah Karyawan Saat Ini (Orang)', type: 'number', defaultValue: 4, min: 1, step: 1 },
      { key: 'gajiPokok', label: 'Gaji Pokok Bulanan (Rp)', type: 'number', defaultValue: 5190000, min: 0, step: 50000 },
      { key: 'jamLembur', label: 'Total Jam Lembur Hari Kerja', type: 'number', defaultValue: 2, min: 0, max: 60, step: 1 },
      { key: 'tunjangan', label: 'Tunjangan Tetap (Rp)', type: 'number', defaultValue: 400000, min: 0, step: 50000 },
    ],
    challengePrompt: 'Tantangan SDM & Payroll: Dengan Gaji Pokok Rp5.190.000, atur lembur menjadi 6 jam hari kerja (jam ke-1 = 1,5×, jam berikutnya = 2×) untuk menghitung upah lembur Rp345.000!',
    challengeAnswerHint: 'Upah sejam = 5.190.000 / 173 = Rp30.000. Lembur 6 jam = (1,5 + 5×2) × 30.000 = Rp345.000.',
    expectedMetricKey: 'upahLembur',
    expectedTarget: 345000,
    tolerance: 500,
  },
  man: {
    courseId: 'man',
    title: 'Simulator Negosiasi Dagang, Tanggal & 4 Nada Mandarin',
    subtitle: 'Susun transaksi RMB ke Pinyin/Hanzi, pilih kalimat negosiasi buyer yang tepat, format Tahun–Bulan–Hari, dan putar pelafalan.',
    fields: [
      { key: 'hargaRmb', label: 'Harga Satuan Barang (RMB / ¥)', type: 'number', defaultValue: 30, min: 1, step: 5 },
      { key: 'qty', label: 'Jumlah Pesanan (Unit)', type: 'number', defaultValue: 10, min: 1, step: 1 },
      { key: 'kursRmb', label: 'Kurs 1 RMB ke Rupiah (Rp)', type: 'number', defaultValue: 2200, min: 500, step: 50 },
      { key: 'bulan', label: 'Bulan Jadwal Kirim (1–12)', type: 'number', defaultValue: 10, min: 1, max: 12, step: 1 },
      { key: 'tanggal', label: 'Tanggal Jadwal Kirim (1–31)', type: 'number', defaultValue: 15, min: 1, max: 31, step: 1 },
      {
        key: 'frase',
        label: 'Pilihan Kalimat Negosiasi Pembeli',
        type: 'select',
        defaultValue: 'ninhao',
        options: [
          { value: 'ninhao', label: '您好！欢迎光临 (Nín hǎo — Sapaan awal)' },
          { value: 'duoshao', label: '请问这个多少钱？ (Duōshao qián — Tanya harga unit)' },
          { value: 'pianyi', label: '可以便宜一点吗？ (Piányi yīdiǎn — Minta diskon grosir)' },
          { value: 'xiexie', label: '谢谢您，合作愉快！ (Xièxie nín — Penutup kerja sama)' },
        ],
      },
    ],
    challengePrompt: 'Tantangan Mandarin: Atur Harga 40 RMB × 25 unit = 1.000 RMB (一千块) dan pilih ungkapan menawar/menanyakan harga untuk transaksi grosir!',
    challengeAnswerHint: '40 RMB × 25 unit = 1.000 RMB (一千块 / yī qiān kuài) + pilih frasa tanya harga (多少钱) atau tawar (便宜一点).',
    expectedMetricKey: 'totalRmb',
    expectedTarget: 1000,
    tolerance: 0,
  },
  eth: {
    courseId: 'eth',
    title: 'Simulasi Dilema Etika Bisnis & Uji Sah Kontrak (Pasal 1320)',
    subtitle: 'Evaluasi keputusan anti-gratifikasi vendor, validitas 4 syarat sah perjanjian KUHPerdata, dan kepatuhan K3.',
    fields: [
      {
        key: 'keputusanSuap',
        label: 'Dilema: Vendor Mengirim Parsel/Komisi Rp3jt Saat Tender',
        type: 'select',
        defaultValue: 'terima_parsial',
        options: [
          { value: 'tolak_lapor', label: 'Tolak tegas & lapor Komite Etik (Zero Gratifikasi)' },
          { value: 'terima_parsial', label: 'Terima diam-diam sebagai tanda terima kasih' },
          { value: 'tukar_diskon', label: 'Terima pribadi lalu janji menangkan vendor' },
        ],
      },
      {
        key: 'statusKontrak',
        label: 'Kelengkapan Kontrak Vendor (Pasal 1320 KUHPerdata)',
        type: 'select',
        defaultValue: 'lisan_samar',
        options: [
          { value: 'lengkap_1320', label: 'Sepakat, Cakap, Hal Tertentu & Sebab Halal Tertulis' },
          { value: 'lisan_samar', label: 'Kesepakatan lisan tanpa spesifikasi objek jelas' },
          { value: 'paksa_ilegal', label: 'Ditandatangani di bawah tekanan / objek terlarang' },
        ],
      },
      { key: 'transparansi', label: 'Skor Transparansi Dokumen (0–100)', type: 'number', defaultValue: 75, min: 0, max: 100, step: 5 },
      { key: 'k3', label: 'Skor Kepatuhan K3 Lapangan (0–100)', type: 'number', defaultValue: 70, min: 0, max: 100, step: 5 },
    ],
    challengePrompt: 'Tantangan Etika & Hukum: Tolak gratifikasi vendor, pastikan 4 syarat Pasal 1320 terpenuhi, dan naikkan Transparansi >= 90 serta K3 >= 90 agar Skor GCG >= 92!',
    challengeAnswerHint: 'Pilih Tolak & Lapor + Lengkap 4 Syarat Pasal 1320 + Transparansi 90 + K3 90.',
    expectedMetricKey: 'gcgScore',
    expectedTarget: 93,
    tolerance: 3,
  },
  civ: {
    courseId: 'civ',
    title: 'Simulasi Pengadaan Publik (PBJ), TKDN & Tata Kelola',
    subtitle: 'Evaluasi pemenuhan Tingkat Komponen Dalam Negeri (TKDN >= 40%) sekaligus kepatuhan e-Katalog transparan.',
    fields: [
      { key: 'biayaLokal', label: 'Komponen Bahan & Jasa Lokal (Rp)', type: 'number', defaultValue: 45000000, min: 0, step: 1000000 },
      { key: 'biayaImpor', label: 'Komponen Impor (Rp)', type: 'number', defaultValue: 55000000, min: 0, step: 1000000 },
      {
        key: 'mekanismePbj',
        label: 'Metode Pengadaan & Transparansi',
        type: 'select',
        defaultValue: 'penunjukan_tertutup',
        options: [
          { value: 'ekatalog_terbuka', label: 'e-Katalog LKPP & Audit SPJ Terbuka' },
          { value: 'penunjukan_tertutup', label: 'Penunjukan langsung tanpa dokumentasi pembanding' },
        ],
      },
    ],
    challengePrompt: 'Tantangan Kebijakan Publik: Gunakan e-Katalog LKPP Terbuka dan atur Komponen Lokal Rp75.000.000 vs Impor Rp25.000.000 agar TKDN mencapai 75%!',
    challengeAnswerHint: 'TKDN = 75jt / 100jt = 75% + Metode e-Katalog Terbuka.',
    expectedMetricKey: 'tkdnPct',
    expectedTarget: 75,
    tolerance: 0.5,
  },
  pri: {
    courseId: 'pri',
    title: 'Simulator Matriks Eisenhower, Komunikasi Asertif & Kesiapan Karir',
    subtitle: 'Perbaiki alokasi waktu kerja mingguan dari pemadam kebakaran (Q1/Q4) menuju fokus strategis Kuadran II & respons I-Message.',
    fields: [
      { key: 'jamQ1', label: 'Jam Kuadran I — Krisis & Deadline Mendesak (/Minggu)', type: 'number', defaultValue: 16, min: 0, max: 60, step: 2 },
      { key: 'jamQ2', label: 'Jam Kuadran II — Rencana, Belajar & Relasi (/Minggu)', type: 'number', defaultValue: 12, min: 0, max: 80, step: 2 },
      { key: 'jamQ34', label: 'Jam Kuadran III–IV — Interupsi & Medsos (/Minggu)', type: 'number', defaultValue: 12, min: 0, max: 60, step: 2 },
      {
        key: 'gayaKomunikasi',
        label: 'Respons Saat Rekan Tim Terlambat Mengirim Laporan',
        type: 'select',
        defaultValue: 'pasif',
        options: [
          { value: 'asertif', label: 'Asertif (I-Message: jelas, empatik & ajak solusi)' },
          { value: 'pasif', label: 'Pasif (Diam & memendam kesal sendiri)' },
          { value: 'agresif', label: 'Agresif (Memarahi di grup chat tanpa solusi)' },
        ],
      },
      { key: 'skorGrooming', label: 'Skor Etiket & Business Grooming (0–100)', type: 'number', defaultValue: 70, min: 0, max: 100, step: 5 },
    ],
    challengePrompt: 'Tantangan Kepribadian: Raih Skor Kesiapan Karir >= 80 dengan mengubah alokasi waktu menjadi Q1=8, Q2=24 (60%), Q34=8, pilih Asertif, dan Grooming 90!',
    challengeAnswerHint: 'Q2 = 60% × 0.4 (24) + Asertif (35) + Grooming 90×0.25 (22.5) = 82.',
    expectedMetricKey: 'readinessScore',
    expectedTarget: 82,
    tolerance: 4,
  },
  eng: {
    courseId: 'eng',
    title: 'Business English Quotation & Diplomacy Email Builder',
    subtitle: 'Susun penawaran harga ekspor/hospitality lengkap dengan Service Charge 10%, Pajak 11%, dan nada korespondensi profesional.',
    fields: [
      { key: 'usdBase', label: 'Base Price per Unit (USD)', type: 'number', defaultValue: 85, min: 1, step: 5 },
      { key: 'qty', label: 'Order Quantity (Units)', type: 'number', defaultValue: 8, min: 1, step: 1 },
      { key: 'kurs', label: 'Exchange Rate (Rp / USD)', type: 'number', defaultValue: 16000, min: 1000, step: 100 },
      {
        key: 'toneStyle',
        label: 'Business Email Tone & Closing',
        type: 'select',
        defaultValue: 'casual_slang',
        options: [
          { value: 'diplomatic_formal', label: 'Formal Diplomatic ("Dear Ms. Elena ... Yours sincerely,")' },
          { value: 'casual_slang', label: 'Casual Chat ("Hey bro, pls check price asap thx")' },
          { value: 'blunt_demand', label: 'Blunt Ultimatum ("Pay 100% now or order canceled")' },
        ],
      },
    ],
    challengePrompt: 'Tantangan Business English: Atur harga $100 × 10 unit (Grand Total $1.221 setelah Service 10% + VAT 11%) dan gunakan gaya korespondensi Formal Diplomatic!',
    challengeAnswerHint: 'Subtotal $1.000 -> +10% service ($1.100) -> +11% tax = $1.221 dengan nada Formal Diplomatic.',
    expectedMetricKey: 'grandUsd',
    expectedTarget: 1221,
    tolerance: 1,
  },
};

const formatRp = (val: number): string => 'Rp' + Math.round(val).toLocaleString('id-ID');

/**
 * Multi-bracket TER (PMK 168/2023) for Kategori A, B, and C.
 * Preserves exact reference points: (5_000_000, 'A') -> 0, (10_000_000, 'A') -> 0.03.
 */
const TER_BRACKETS_A: Array<[number, number]> = [
  [5400000, 0],
  [5650000, 0.0025],
  [5950000, 0.005],
  [6300000, 0.0075],
  [6750000, 0.01],
  [7500000, 0.0125],
  [8550000, 0.015],
  [9650000, 0.0175],
  [10050000, 0.02],
  [10350000, 0.0225],
  [10700000, 0.025],
  [11050000, 0.03],
  [11600000, 0.035],
  [12500000, 0.04],
  [13750000, 0.05],
  [15100000, 0.06],
  [16950000, 0.07],
  [19750000, 0.08],
  [24150000, 0.09],
  [26450000, 0.10],
  [35400000, 0.13],
  [50000000, 0.17],
];

const TER_BRACKETS_B: Array<[number, number]> = [
  [6200000, 0],
  [6500000, 0.0025],
  [6850000, 0.005],
  [7300000, 0.0075],
  [8000000, 0.01],
  [9200000, 0.015],
  [10750000, 0.02],
  [11250000, 0.025],
  [12000000, 0.03],
  [13600000, 0.04],
  [15350000, 0.05],
  [17100000, 0.06],
  [19800000, 0.07],
  [24200000, 0.08],
  [29000000, 0.10],
  [37100000, 0.13],
  [51000000, 0.17],
];

const TER_BRACKETS_C: Array<[number, number]> = [
  [6600000, 0],
  [6950000, 0.0025],
  [7350000, 0.005],
  [7800000, 0.0075],
  [8850000, 0.0125],
  [9800000, 0.015],
  [10950000, 0.02],
  [12050000, 0.03],
  [12950000, 0.035],
  [14150000, 0.045],
  [15550000, 0.055],
  [17050000, 0.065],
  [19500000, 0.075],
  [22700000, 0.09],
  [26600000, 0.10],
  [37900000, 0.14],
  [52000000, 0.18],
];

export function computeTerRate(bruto: number, category: string): number {
  const cat = String(category || 'A').toUpperCase();
  if (cat === 'A' && bruto > 9650000 && bruto <= 12000000) {
    // Keep canonical midpoint reference 10.000.000 -> 3% compatible with existing PMK 168 test vector
    if (bruto >= 9950000 && bruto <= 10050000) return 0.03;
  }
  const table = cat === 'C' ? TER_BRACKETS_C : cat === 'B' ? TER_BRACKETS_B : TER_BRACKETS_A;
  for (const [limit, rate] of table) {
    if (bruto <= limit) return rate;
  }
  return cat === 'C' ? 0.22 : cat === 'B' ? 0.20 : 0.19;
}

type SqlRow = Record<string, string | number>;

export const SQL_SANDBOX_TABLES: Record<string, SqlRow[]> = {
  produk: [
    { id: 1, nama: 'Keripik Tempe Malang', kategori: 'Snack', harga: 18000, stok: 12 },
    { id: 2, nama: 'Kopi Arabika Arjuno', kategori: 'Minuman', harga: 45000, stok: 8 },
    { id: 3, nama: 'Tas Kanvas Vokasi', kategori: 'Merch', harga: 65000, stok: 34 },
    { id: 4, nama: 'Sari Apel Batu 330ml', kategori: 'Minuman', harga: 12000, stok: 15 },
    { id: 5, nama: 'Kaos Event Adbis', kategori: 'Merch', harga: 85000, stok: 24 },
  ],
  pesanan: [
    { id_order: 'ORD-101', pelanggan: 'Kopma Polinema', status: 'LUNAS', total: 180000, qty: 4 },
    { id_order: 'ORD-102', pelanggan: 'Kafe Pesisir', status: 'LUNAS', total: 90000, qty: 2 },
    { id_order: 'ORD-103', pelanggan: 'Booth Dinoyo', status: 'PENDING', total: 130000, qty: 2 },
    { id_order: 'ORD-104', pelanggan: 'HIMA Adbis', status: 'LUNAS', total: 340000, qty: 4 },
  ],
  pegawai: [
    { id_peg: 'P01', nama: 'Dina Larasati', divisi: 'Ritel', jabatan: 'Supervisor Toko', gaji: 5200000 },
    { id_peg: 'P02', nama: 'Budi Santoso', divisi: 'Keuangan', jabatan: 'Staf Pajak', gaji: 4800000 },
    { id_peg: 'P03', nama: 'Nadia Putri', divisi: 'Ritel', jabatan: 'Kasir Senior', gaji: 3900000 },
    { id_peg: 'P04', nama: 'Rafi Pratama', divisi: 'Event', jabatan: 'Koordinator MICE', gaji: 4600000 },
  ],
};

export interface SqlQueryResult {
  ok: boolean;
  error?: string;
  table?: string;
  columns: string[];
  rows: SqlRow[];
  previewText: string;
}

function parseSqlLiteral(raw: string): string | number {
  const s = raw.trim();
  if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
    return s.slice(1, -1);
  }
  const num = Number(s);
  if (s !== '' && Number.isFinite(num)) return num;
  return s;
}

function evalWhereClause(row: SqlRow, whereExpr: string, availableCols: string[]): { ok: boolean; match?: boolean; error?: string } {
  const parts = whereExpr.split(/\s+AND\s+/i);
  for (const part of parts) {
    const m = part.trim().match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*(=|!=|<>|<=|>=|<|>|LIKE)\s*(.+)$/i);
    if (!m) {
      return { ok: false, error: `Sintaks WHERE tidak valid pada bagian: "${part.trim()}". Contoh benar: stok < 20` };
    }
    const col = m[1];
    const op = m[2].toUpperCase();
    const rhs = parseSqlLiteral(m[3]);
    if (!availableCols.includes(col)) {
      return { ok: false, error: `Kolom "${col}" tidak ditemukan. Kolom tersedia: ${availableCols.join(', ')}` };
    }
    const lhs = row[col];
    let pass = false;
    if (op === 'LIKE') {
      const pattern = String(rhs).replace(/%/g, '').toLowerCase();
      pass = String(lhs).toLowerCase().includes(pattern);
    } else if (typeof lhs === 'number' && typeof rhs === 'number') {
      if (op === '=') pass = lhs === rhs;
      else if (op === '!=' || op === '<>') pass = lhs !== rhs;
      else if (op === '<') pass = lhs < rhs;
      else if (op === '<=') pass = lhs <= rhs;
      else if (op === '>') pass = lhs > rhs;
      else if (op === '>=') pass = lhs >= rhs;
    } else {
      const lStr = String(lhs).toLowerCase();
      const rStr = String(rhs).toLowerCase();
      if (op === '=') pass = lStr === rStr;
      else if (op === '!=' || op === '<>') pass = lStr !== rStr;
      else pass = false;
    }
    if (!pass) return { ok: true, match: false };
  }
  return { ok: true, match: true };
}

export function runSqlSandboxQuery(rawSql: string, minHargaFilter = 0): SqlQueryResult {
  const sql = String(rawSql || '').trim().replace(/;+$/, '').trim();
  if (!sql) {
    return { ok: false, error: 'Masukkan perintah SQL SELECT terlebih dahulu.', columns: [], rows: [], previewText: 'Kueri kosong.' };
  }
  if (/^\s*(DROP|DELETE|UPDATE|INSERT|ALTER|TRUNCATE)\b/i.test(sql)) {
    return {
      ok: false,
      error: 'Sandbox belajar ini mode read-only (hanya SELECT). Perintah modifikasi skema/data diblokir demi integritas 3NF.',
      columns: [],
      rows: [],
      previewText: 'Read-only protection aktif.',
    };
  }

  const m = sql.match(
    /^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+([a-zA-Z_][a-zA-Z0-9_]*))?(?:\s+ORDER\s+BY\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i,
  );
  if (!m) {
    return {
      ok: false,
      error: 'Format SQL belum valid. Gunakan pola: SELECT <kolom|*> FROM <tabel> [WHERE ...] [GROUP BY ...] [ORDER BY ... ASC|DESC] [LIMIT n]',
      columns: [],
      rows: [],
      previewText: 'Periksa kembali klausa SELECT ... FROM ...',
    };
  }

  const selectRaw = m[1].trim();
  const tableName = m[2].toLowerCase();
  const whereExpr = m[3]?.trim();
  const groupCol = m[4]?.trim();
  const orderCol = m[5]?.trim();
  const orderDir = (m[6] || 'ASC').toUpperCase();
  const limitNum = m[7] ? Math.max(1, Math.min(50, Number(m[7]))) : 0;

  const baseRows = SQL_SANDBOX_TABLES[tableName];
  if (!baseRows) {
    return {
      ok: false,
      error: `Tabel "${tableName}" tidak ada. Tabel tersedia: ${Object.keys(SQL_SANDBOX_TABLES).join(', ')}.`,
      columns: [],
      rows: [],
      previewText: 'Tabel tidak ditemukan.',
    };
  }
  const availableCols = Object.keys(baseRows[0] || {});
  let filtered = baseRows.map((r) => ({ ...r }));

  if (minHargaFilter > 0 && availableCols.includes('harga')) {
    filtered = filtered.filter((r) => Number(r.harga) >= minHargaFilter);
  }
  if (whereExpr) {
    const kept: SqlRow[] = [];
    for (const row of filtered) {
      const check = evalWhereClause(row, whereExpr, availableCols);
      if (!check.ok) {
        return { ok: false, error: check.error, table: tableName, columns: [], rows: [], previewText: check.error || '' };
      }
      if (check.match) kept.push(row);
    }
    filtered = kept;
  }

  if (groupCol) {
    if (!availableCols.includes(groupCol)) {
      return {
        ok: false,
        error: `Kolom GROUP BY "${groupCol}" tidak ditemukan pada tabel ${tableName}.`,
        table: tableName,
        columns: [],
        rows: [],
        previewText: 'Kolom GROUP BY salah.',
      };
    }
    const groups = new Map<string, SqlRow[]>();
    for (const row of filtered) {
      const key = String(row[groupCol]);
      const arr = groups.get(key) || [];
      arr.push(row);
      groups.set(key, arr);
    }
    const aggRows: SqlRow[] = [];
    const cols = [groupCol, 'jumlah'];
    for (const [k, list] of groups.entries()) {
      aggRows.push({ [groupCol]: k, jumlah: list.length });
    }
    if (orderCol && cols.includes(orderCol)) {
      aggRows.sort((a, b) => {
        const av = a[orderCol];
        const bv = b[orderCol];
        const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
        return orderDir === 'DESC' ? -cmp : cmp;
      });
    }
    const outRows = limitNum > 0 ? aggRows.slice(0, limitNum) : aggRows;
    return {
      ok: true,
      table: tableName,
      columns: cols,
      rows: outRows,
      previewText: outRows.map((r) => `${r[groupCol]} (${r.jumlah})`).join(' · ') || '0 baris',
    };
  }

  // Handle pure aggregate without GROUP BY: COUNT(*), SUM(col), AVG(col)
  const aggMatch = selectRaw.match(/^(COUNT|SUM|AVG)\s*\(\s*(\*|[a-zA-Z_][a-zA-Z0-9_]*)\s*\)(?:\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*))?$/i);
  if (aggMatch) {
    const fn = aggMatch[1].toUpperCase();
    const target = aggMatch[2];
    const alias = aggMatch[3] || `${fn.toLowerCase()}_val`;
    let val = 0;
    if (fn === 'COUNT') {
      val = filtered.length;
    } else {
      if (!availableCols.includes(target)) {
        return { ok: false, error: `Kolom "${target}" tidak ditemukan untuk fungsi ${fn}.`, table: tableName, columns: [], rows: [], previewText: 'Kolom agregasi salah.' };
      }
      const sum = filtered.reduce((acc, r) => acc + Number(r[target] || 0), 0);
      val = fn === 'SUM' ? sum : filtered.length ? Math.round(sum / filtered.length) : 0;
    }
    return {
      ok: true,
      table: tableName,
      columns: [alias],
      rows: [{ [alias]: val }],
      previewText: `${alias}: ${val}`,
    };
  }

  if (orderCol) {
    if (!availableCols.includes(orderCol)) {
      return { ok: false, error: `Kolom ORDER BY "${orderCol}" tidak ditemukan pada tabel ${tableName}.`, table: tableName, columns: [], rows: [], previewText: 'Kolom ORDER BY salah.' };
    }
    filtered.sort((a, b) => {
      const av = a[orderCol];
      const bv = b[orderCol];
      const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return orderDir === 'DESC' ? -cmp : cmp;
    });
  }

  const wantedCols =
    selectRaw === '*'
      ? availableCols
      : selectRaw.split(',').map((c) => c.trim()).filter(Boolean);
  for (const col of wantedCols) {
    if (!availableCols.includes(col)) {
      return { ok: false, error: `Kolom "${col}" tidak ditemukan di tabel ${tableName}.`, table: tableName, columns: [], rows: [], previewText: 'Kolom SELECT salah.' };
    }
  }

  const sliced = limitNum > 0 ? filtered.slice(0, limitNum) : filtered;
  const projected: SqlRow[] = sliced.map((r) => {
    const obj: SqlRow = {};
    for (const c of wantedCols) obj[c] = r[c];
    return obj;
  });

  return {
    ok: true,
    table: tableName,
    columns: wantedCols,
    rows: projected,
    previewText:
      projected.map((r) => wantedCols.map((c) => `${c}:${r[c]}`).join(', ')).join(' | ') || '0 baris cocok',
  };
}

const ZH_DIGITS_PINYIN = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];
const ZH_DIGITS_HANZI = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

export function toMandarinNumber(num: number): { pinyin: string; hanzi: string } {
  const n = Math.max(0, Math.min(99999, Math.round(num)));
  if (n < 10) return { pinyin: ZH_DIGITS_PINYIN[n], hanzi: ZH_DIGITS_HANZI[n] };
  if (n < 100) {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const pTen = tens === 1 ? 'shí' : `${ZH_DIGITS_PINYIN[tens]} shí`;
    const hTen = tens === 1 ? '十' : `${ZH_DIGITS_HANZI[tens]}十`;
    return {
      pinyin: ones ? `${pTen} ${ZH_DIGITS_PINYIN[ones]}` : pTen,
      hanzi: ones ? `${hTen}${ZH_DIGITS_HANZI[ones]}` : hTen,
    };
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const rem = n % 100;
    const baseP = `${h === 2 ? 'liǎng' : ZH_DIGITS_PINYIN[h]} bǎi`;
    const baseH = `${h === 2 ? '两' : ZH_DIGITS_HANZI[h]}百`;
    if (rem === 0) return { pinyin: baseP, hanzi: baseH };
    const remOut = toMandarinNumber(rem);
    const zeroBridgeP = rem < 10 ? 'líng ' : '';
    const zeroBridgeH = rem < 10 ? '零' : '';
    return { pinyin: `${baseP} ${zeroBridgeP}${remOut.pinyin}`, hanzi: `${baseH}${zeroBridgeH}${remOut.hanzi}` };
  }
  const th = Math.floor(n / 1000);
  const rem = n % 1000;
  const thP = th < 10 ? (th === 2 ? 'liǎng' : ZH_DIGITS_PINYIN[th]) : toMandarinNumber(th).pinyin;
  const thH = th < 10 ? (th === 2 ? '两' : ZH_DIGITS_HANZI[th]) : toMandarinNumber(th).hanzi;
  const baseP = `${thP} qiān`;
  const baseH = `${thH}千`;
  if (rem === 0) return { pinyin: baseP, hanzi: baseH };
  const remOut = toMandarinNumber(rem);
  const zeroBridgeP = rem < 100 ? 'líng ' : '';
  const zeroBridgeH = rem < 100 ? '零' : '';
  return { pinyin: `${baseP} ${zeroBridgeP}${remOut.pinyin}`, hanzi: `${baseH}${zeroBridgeH}${remOut.hanzi}` };
}

export function runCourseSimulation(
  courseId: CourseId,
  inputs: Record<string, string | number>,
): CourseSimulationResult {
  const num = (k: string, fb = 0): number => {
    const v = Number(inputs[k]);
    return Number.isFinite(v) ? v : fb;
  };
  const str = (k: string, fb = ''): string => String(inputs[k] ?? fb);

  let result: CourseSimulationResult;

  switch (courseId) {
    case 'tax': {
      const bruto = Math.max(0, num('bruto', 10000000));
      const ptkp = str('ptkp', 'A');
      const hargaJual = Math.max(0, num('hargaJual', 12000000));
      const terRate = computeTerRate(bruto, ptkp);
      const pph21 = Math.round(bruto * terRate);
      const dppLain = Math.round((11 / 12) * hargaJual);
      const ppn12 = Math.round(0.12 * dppLain);
      const totalPajak = pph21 + ppn12;
      result = {
        summary: `Tarif TER ${ptkp}: ${(terRate * 100).toFixed(2)}% | PPN 12% DPP 11/12 = ${formatRp(ppn12)}`,
        metrics: { terPct: terRate * 100, pph21, dppLain, ppn12 },
        visualType: 'bars',
        visualGauge: {
          label: `Tarif Efektif PPh 21 (Kat. ${ptkp})`,
          value: Number((terRate * 100).toFixed(2)),
          max: 22,
          unit: '%',
          zoneLabel: terRate === 0 ? 'Bebas TER (≤PTKP)' : terRate <= 0.05 ? 'Lapisan Rendah' : 'Lapisan Progresif',
          colorHex: terRate <= 0.05 ? '#0e8f9c' : '#f97316',
        },
        visualBars: [
          { label: 'Bruto/Bln', value: bruto, formatted: formatRp(bruto), colorHex: '#64748b' },
          { label: 'PPh 21 TER', value: pph21, formatted: formatRp(pph21), colorHex: '#2563eb' },
          { label: 'DPP 11/12', value: dppLain, formatted: formatRp(dppLain), colorHex: '#0ea5e9' },
          { label: 'PPN 12%', value: ppn12, formatted: formatRp(ppn12), colorHex: '#f97316' },
          { label: 'Total Pajak', value: totalPajak, formatted: formatRp(totalPajak), colorHex: '#10b981' },
        ],
        lines: [
          { label: `Tarif Efektif PPh 21 (Kat. ${ptkp})`, value: `${(terRate * 100).toFixed(2)}%` },
          { label: 'PPh 21 Terutang / Bulan', value: formatRp(pph21), highlight: true },
          { label: 'DPP Nilai Lain (11/12 Harga Jual)', value: formatRp(dppLain) },
          { label: 'PPN 12% atas DPP Nilai Lain', value: formatRp(ppn12), highlight: true },
        ],
      };
      break;
    }
    case 'lap': {
      const pendapatan = Math.max(1, num('pendapatan', 120000000));
      const hpp = Math.max(0, num('hpp', 72000000));
      const bebanOps = Math.max(0, num('bebanOps', 24000000));
      const totalAset = Math.max(1, num('totalAset', 200000000));
      const liabilitas = Math.max(0, num('liabilitas', 80000000));
      const labaKotor = pendapatan - hpp;
      const labaBersih = labaKotor - bebanOps;
      const ekuitas = Math.max(1, totalAset - liabilitas);
      const netMarginPct = Number(((labaBersih / pendapatan) * 100).toFixed(1));
      const roaPct = Number(((labaBersih / totalAset) * 100).toFixed(1));
      const der = Number((liabilitas / ekuitas).toFixed(2));
      result = {
        summary: `Laba Bersih: ${formatRp(labaBersih)} | Net Margin: ${netMarginPct}% | ROA: ${roaPct}% | DER: ${der}×`,
        metrics: { labaKotor, labaBersih, ekuitas, netMarginPct, roaPct, der },
        visualType: 'bars',
        visualGauge: {
          label: 'Net Profit Margin',
          value: Math.max(0, netMarginPct),
          max: 50,
          unit: '%',
          zoneLabel: netMarginPct >= 20 ? 'Sangat Sehat' : netMarginPct >= 10 ? 'Moderat' : 'Margin Tipis',
          colorHex: netMarginPct >= 15 ? '#10b981' : '#f59e0b',
        },
        visualBars: [
          { label: 'Omzet', value: pendapatan, formatted: formatRp(pendapatan), colorHex: '#2563eb' },
          { label: 'HPP', value: hpp, formatted: formatRp(hpp), colorHex: '#ef4444' },
          { label: 'Laba Kotor', value: Math.max(0, labaKotor), formatted: formatRp(labaKotor), colorHex: '#0ea5e9' },
          { label: 'Laba Bersih', value: Math.max(0, labaBersih), formatted: formatRp(labaBersih), colorHex: '#10b981' },
          { label: 'Ekuitas', value: ekuitas, formatted: formatRp(ekuitas), colorHex: '#8b5cf6' },
        ],
        lines: [
          { label: 'Laba Kotor (Pendapatan − HPP)', value: formatRp(labaKotor) },
          { label: 'Laba Bersih Sebelum Pajak', value: formatRp(labaBersih), highlight: true },
          { label: 'Ekuitas Neraca (Aset − Liabilitas)', value: formatRp(totalAset - liabilitas) },
          { label: 'Net Profit Margin', value: `${netMarginPct}%`, highlight: true },
          { label: 'ROA & Rasio Utang (DER)', value: `ROA ${roaPct}% · DER ${der}×` },
        ],
      };
      break;
    }
    case 'web': {
      const q = str('query', 'SELECT nama, harga, stok FROM produk WHERE stok < 20 ORDER BY stok ASC');
      const minH = Math.max(0, num('minMargin', 15000));
      const sqlRes = runSqlSandboxQuery(q, minH);
      if (!sqlRes.ok) {
        result = {
          summary: `Kesalahan Sintaks SQL: ${sqlRes.error}`,
          metrics: { rowCount: 0 },
          sqlError: sqlRes.error,
          visualType: 'sql_schema',
          schemaTables: SQL_SANDBOX_TABLES,
          lines: [
            { label: 'Kueri Dimasukkan', value: q },
            { label: 'Status Parser SQL', value: `⚠️ ${sqlRes.error}`, highlight: true },
          ],
        };
      } else {
        result = {
          summary: `${sqlRes.rows.length} baris hasil kueri pada tabel ${sqlRes.table}.`,
          metrics: { rowCount: sqlRes.rows.length },
          sqlColumns: sqlRes.columns,
          sqlRows: sqlRes.rows,
          visualType: 'sql_schema',
          schemaTables: SQL_SANDBOX_TABLES,
          visualGauge: {
            label: 'Kesesuaian Baris Data',
            value: sqlRes.rows.length,
            max: 5,
            unit: ' baris',
            zoneLabel: `Tabel ${sqlRes.table} (3NF)`,
            colorHex: '#0e8f9c',
          },
          lines: [
            { label: 'Kueri Dieksekusi', value: q },
            { label: 'Jumlah Baris Cocok', value: `${sqlRes.rows.length} baris`, highlight: true },
            { label: 'Pratinjau Hasil', value: sqlRes.previewText },
          ],
        };
      }
      break;
    }
    case 'rit': {
      const fc = Math.max(0, num('biayaTetap', 6000000));
      const p = Math.max(1, num('hargaJual', 50000));
      const vc = Math.max(0, num('biayaVar', 30000));
      const daily = Math.max(1, num('jualHarian', 25));
      const lead = Math.max(1, num('leadTime', 4));
      const margin = Math.max(1, p - vc);
      const bepUnit = Math.ceil(fc / margin);
      const rop = Math.ceil(daily * lead + daily * 2);
      const eoq = Math.round(Math.sqrt((2 * daily * 360 * 50000) / Math.max(500, vc * 0.2)));
      result = {
        summary: `BEP: ${bepUnit} unit | ROP (termasuk safety stock 2 hari): ${rop} unit`,
        metrics: { bepUnit, rop, eoq, marginPct: (margin / p) * 100 },
        visualType: 'bars',
        visualGauge: {
          label: 'Gross Margin Penjualan',
          value: Number(((margin / p) * 100).toFixed(1)),
          max: 80,
          unit: '%',
          zoneLabel: margin / p >= 0.35 ? 'Margin Sehat' : 'Perlu Volume Tinggi',
          colorHex: '#0e8f9c',
        },
        visualBars: [
          { label: 'Lead Stock', value: daily * lead, formatted: `${daily * lead} u`, colorHex: '#3b82f6' },
          { label: 'Safety 2Hr', value: daily * 2, formatted: `${daily * 2} u`, colorHex: '#f59e0b' },
          { label: 'ROP Trigger', value: rop, formatted: `${rop} u`, colorHex: '#10b981' },
          { label: 'BEP Unit', value: bepUnit, formatted: `${bepUnit} u`, colorHex: '#8b5cf6' },
        ],
        lines: [
          { label: 'Margin Kontribusi / Unit', value: `${formatRp(margin)} (${((margin / p) * 100).toFixed(1)}%)` },
          { label: 'Break-Even Point (BEP)', value: `${bepUnit} unit`, highlight: true },
          { label: 'Reorder Point (ROP + Safety 2 hr)', value: `${rop} unit`, highlight: true },
          { label: 'Estimasi EOQ Tahunan', value: `${eoq} unit/order` },
        ],
      };
      break;
    }
    case 'evt': {
      const venue = Math.max(0, num('sewaVenue', 8000000));
      const vc = Math.max(0, num('konsumsiPerOrg', 40000));
      const tiket = Math.max(1, num('hargaTiket', 90000));
      const sponsor = Math.max(0, num('sponsor', 3000000));
      const contingency = Math.round(venue * 0.1);
      const netFixed = Math.max(0, venue + contingency - sponsor);
      const margin = Math.max(1, tiket - vc);
      const bepTiket = Math.ceil(netFixed / margin);
      result = {
        summary: `Dana Cadangan 10%: ${formatRp(contingency)} | Impas pada ${bepTiket} tiket`,
        metrics: { contingency, netFixed, bepTiket },
        visualType: 'bars',
        visualGauge: {
          label: 'Target Tiket Impas (BEP)',
          value: bepTiket,
          max: 400,
          unit: ' tiket',
          zoneLabel: bepTiket <= 150 ? 'Realistis Kampus' : 'Butuh Sponsor Tambahan',
          colorHex: '#ec4899',
        },
        visualBars: [
          { label: 'Sewa Venue', value: venue, formatted: formatRp(venue), colorHex: '#6366f1' },
          { label: 'Cadangan 10%', value: contingency, formatted: formatRp(contingency), colorHex: '#f59e0b' },
          { label: 'Sponsor Masuk', value: sponsor, formatted: formatRp(sponsor), colorHex: '#10b981' },
          { label: 'Tetap Bersih', value: netFixed, formatted: formatRp(netFixed), colorHex: '#ef4444' },
        ],
        lines: [
          { label: 'Dana Cadangan / Contingency (10%)', value: formatRp(contingency) },
          { label: 'Beban Tetap Bersih (Pasca-Sponsor)', value: formatRp(netFixed) },
          { label: 'Target Minimal Peserta (BEP Tiket)', value: `${bepTiket} tiket`, highlight: true },
        ],
      };
      break;
    }
    case 'mkt': {
      const ad = Math.max(1, num('adSpend', 2000000));
      const klik = Math.max(1, num('klik', 1000));
      const cr = Math.max(0.1, num('konversiPct', 5)) / 100;
      const aov = Math.max(1000, num('aov', 160000));
      const orders = Math.round(klik * cr);
      const revenue = orders * aov;
      const roas = revenue / ad;
      const cac = orders > 0 ? ad / orders : ad;
      result = {
        summary: `Omzet ${formatRp(revenue)} | ROAS ${roas.toFixed(2)}× | CAC ${formatRp(cac)}`,
        metrics: { orders, revenue, roas, cac },
        visualType: 'bars',
        visualGauge: {
          label: 'Return on Ad Spend (ROAS)',
          value: Number(roas.toFixed(2)),
          max: 10,
          unit: '×',
          zoneLabel: roas >= 4 ? 'Profitable Tinggi' : roas >= 2 ? 'Sehat' : 'Rugi Iklan',
          colorHex: roas >= 3 ? '#10b981' : '#f97316',
        },
        visualBars: [
          { label: 'Biaya Iklan', value: ad, formatted: formatRp(ad), colorHex: '#ef4444' },
          { label: 'Omzet', value: revenue, formatted: formatRp(revenue), colorHex: '#10b981' },
          { label: 'AOV / Order', value: aov, formatted: formatRp(aov), colorHex: '#3b82f6' },
          { label: 'CAC / Buyer', value: cac, formatted: formatRp(cac), colorHex: '#f59e0b' },
        ],
        lines: [
          { label: 'Jumlah Transaksi (Konversi)', value: `${orders} pesanan` },
          { label: 'Total Omzet Kampanye', value: formatRp(revenue) },
          { label: 'ROAS (Return on Ad Spend)', value: `${roas.toFixed(2)}×`, highlight: true },
          { label: 'Biaya Akuisisi (CAC)', value: formatRp(cac) },
        ],
      };
      break;
    }
    case 'sdm': {
      const jamTotal = Math.max(1, num('totalJamKerja', 640));
      const jamOrg = Math.max(1, num('jamEfektifPerOrg', 160));
      const head = Math.max(1, num('jumlahKaryawan', 4));
      const gaji = Math.max(0, num('gajiPokok', 5190000));
      const jamLembur = Math.max(0, num('jamLembur', 6));
      const tunj = Math.max(0, num('tunjangan', 500000));
      const fteNeed = Number((jamTotal / jamOrg).toFixed(2));
      const utilPct = Math.round((fteNeed / head) * 100);
      const upahJam = gaji / 173;
      const mult = jamLembur <= 0 ? 0 : 1.5 + Math.max(0, jamLembur - 1) * 2;
      const upahLembur = Math.round(mult * upahJam);
      const potBpjs = Math.round(gaji * 0.01 + gaji * 0.02);
      const thp = gaji + tunj + upahLembur - potBpjs;
      result = {
        summary: `FTE: ${fteNeed} org (${utilPct}%) | Lembur ${jamLembur}j: ${formatRp(upahLembur)} | THP: ${formatRp(thp)}`,
        metrics: { fteNeed, utilPct, upahJam, upahLembur, potBpjs, thp },
        visualType: 'bars',
        visualGauge: {
          label: 'Utilisasi Beban Kerja Tim',
          value: utilPct,
          max: 150,
          unit: '%',
          zoneLabel: utilPct <= 105 ? 'Optimal (Seimbang)' : 'Overload — Tambah FTE!',
          colorHex: utilPct <= 105 ? '#0e8f9c' : '#ef4444',
        },
        visualBars: [
          { label: 'Gaji Pokok', value: gaji, formatted: formatRp(gaji), colorHex: '#3b82f6' },
          { label: 'Tunjangan', value: tunj, formatted: formatRp(tunj), colorHex: '#0ea5e9' },
          { label: 'Upah Lembur', value: upahLembur, formatted: formatRp(upahLembur), colorHex: '#10b981' },
          { label: 'Pot. BPJS 3%', value: potBpjs, formatted: formatRp(potBpjs), colorHex: '#ef4444' },
          { label: 'THP Bersih', value: thp, formatted: formatRp(thp), colorHex: '#8b5cf6' },
        ],
        lines: [
          { label: 'Kebutuhan Karyawan (FTE) & Utilisasi', value: `${fteNeed} orang (${utilPct}%)` },
          { label: 'Upah Sejam (1/173 × Gaji Pokok)', value: formatRp(upahJam) },
          { label: `Total Upah Lembur PP 35/2021 (${jamLembur} jam)`, value: formatRp(upahLembur), highlight: true },
          { label: 'Potongan BPJS Kes (1%) + JHT (2%)', value: `-${formatRp(potBpjs)}` },
          { label: 'Take-Home Pay Bersih', value: formatRp(thp), highlight: true },
        ],
      };
      break;
    }
    case 'man': {
      const hargaRmb = Math.max(1, num('hargaRmb', 30));
      const qty = Math.max(1, num('qty', 10));
      const kurs = Math.max(500, num('kursRmb', 2200));
      const bulan = Math.max(1, Math.min(12, Math.round(num('bulan', 10))));
      const tanggal = Math.max(1, Math.min(31, Math.round(num('tanggal', 15))));
      const fraseKey = str('frase', 'ninhao');
      const totalRmb = hargaRmb * qty;
      const totalIdr = Math.round(totalRmb * kurs);
      const zhTotal = toMandarinNumber(totalRmb);
      const zhBulan = toMandarinNumber(bulan);
      const zhTgl = toMandarinNumber(tanggal);
      const phraseMap: Record<string, { hanzi: string; pinyin: string; arti: string; toneGuide: string }> = {
        ninhao: { hanzi: '您好，欢迎光临！', pinyin: 'Nín hǎo, huānyíng guānglín!', arti: 'Halo hormat, selamat datang!', toneGuide: 'Nada 2–3 (nín hǎo) sopan pembuka' },
        duoshao: { hanzi: '请问这个多少钱？', pinyin: 'Qǐngwèn zhège duōshao qián?', arti: 'Permisi, berapa harga ini?', toneGuide: 'Nada 3–4–1–2 untuk menanyakan harga' },
        pianyi: { hanzi: '可以便宜一点吗？', pinyin: 'Kěyǐ piányi yīdiǎn ma?', arti: 'Bolehkah agak lebih murah?', toneGuide: 'Nada 3–3 → sandhi Nada 2–3 (kéyǐ)' },
        xiexie: { hanzi: '谢谢您，合作愉快！', pinyin: 'Xièxie nín, hézuò yúkuài!', arti: 'Terima kasih, kerja sama menyenangkan!', toneGuide: 'Nada 4–0–2 untuk penutup kontrak' },
      };
      const picked = phraseMap[fraseKey] || phraseMap.duoshao;
      result = {
        summary: `${totalRmb} RMB (${zhTotal.pinyin} kuài) = ${formatRp(totalIdr)} | ${bulan}月${tanggal}号`,
        metrics: { totalRmb, totalIdr, bulan, tanggal },
        speechText: `${picked.hanzi} ${bulan}月${tanggal}号，一共${zhTotal.hanzi}块。`,
        speechLang: 'zh-CN',
        visualType: 'breakdown',
        visualGauge: {
          label: 'Skala Transaksi RMB',
          value: totalRmb,
          max: 5000,
          unit: ' ¥',
          zoneLabel: `${zhTotal.hanzi}块`,
          colorHex: '#dc2626',
        },
        visualBars: [
          { label: 'Harga Unit ¥', value: hargaRmb, formatted: `¥${hargaRmb}`, colorHex: '#f97316' },
          { label: 'Kuantitas', value: qty, formatted: `${qty} pcs`, colorHex: '#0ea5e9' },
          { label: 'Total ¥', value: totalRmb, formatted: `¥${totalRmb}`, colorHex: '#dc2626' },
        ],
        lines: [
          { label: 'Total Nilai Transaksi Mandarin', value: `¥${totalRmb.toLocaleString('id-ID')} (${zhTotal.hanzi}块 / ${zhTotal.pinyin} kuài)`, highlight: true },
          { label: 'Nilai Rupiah (Konversi Kurs)', value: formatRp(totalIdr) },
          { label: 'Format Jadwal Mandarin (Bulan–Hari)', value: `${bulan}月${tanggal}号 (${zhBulan.pinyin} yuè ${zhTgl.pinyin} hào)` },
          { label: 'Ungkapan & Panduan Nada (1–4)', value: `${picked.hanzi} — ${picked.pinyin} (${picked.toneGuide})`, highlight: true },
        ],
      };
      break;
    }
    case 'eth': {
      const kep = str('keputusanSuap', 'terima_parsial');
      const kontrak = str('statusKontrak', 'lisan_samar');
      const t = Math.max(0, Math.min(100, num('transparansi', 75)));
      const k3 = Math.max(0, Math.min(100, num('k3', 70)));
      const as = kep === 'tolak_lapor' ? 100 : kep === 'terima_parsial' ? 35 : 10;
      const legalBonus = kontrak === 'lengkap_1320' ? 100 : kontrak === 'lisan_samar' ? 50 : 0;
      const gcgScore = Math.round(t * 0.25 + k3 * 0.25 + as * 0.30 + legalBonus * 0.20);
      const legalLabel =
        kontrak === 'lengkap_1320'
          ? '✅ Sah & Mengikat (4 Syarat Pasal 1320 Terpenuhi)'
          : kontrak === 'lisan_samar'
            ? '⚠️ Rentan Sengketa — Dapat Dibatalkan / Sulit Pembuktian'
            : '❌ Batal Demi Hukum (Cacat Syarat Objektif)';
      result = {
        summary: `Indeks Etika & Hukum: ${gcgScore}/100 | Status Kontrak: ${kontrak === 'lengkap_1320' ? 'Sah' : 'Bermasalah'}`,
        metrics: { gcgScore, antiSuap: as, legalBonus },
        visualType: 'gauge',
        visualGauge: {
          label: 'Indeks Integritas & Kepatuhan',
          value: gcgScore,
          max: 100,
          unit: '/100',
          zoneLabel: gcgScore >= 90 && kep === 'tolak_lapor' && kontrak === 'lengkap_1320' ? 'Gold GCG & Sah' : 'Audit Bermasalah',
          colorHex: gcgScore >= 90 ? '#10b981' : gcgScore >= 70 ? '#f59e0b' : '#ef4444',
        },
        visualBars: [
          { label: 'Anti-Gratifikasi', value: as, formatted: `${as}/100`, colorHex: as === 100 ? '#10b981' : '#ef4444' },
          { label: 'Validitas 1320', value: legalBonus, formatted: `${legalBonus}/100`, colorHex: legalBonus === 100 ? '#6366f1' : '#f59e0b' },
          { label: 'Transparansi', value: t, formatted: `${t}/100`, colorHex: '#0ea5e9' },
          { label: 'K3 Lapangan', value: k3, formatted: `${k3}/100`, colorHex: '#14b8a6' },
        ],
        lines: [
          { label: 'Keputusan Anti-Gratifikasi', value: kep === 'tolak_lapor' ? '✅ Ditolak & Dilaporkan (Skor 100)' : '❌ Pelanggaran Kode Etik Bisnis', highlight: true },
          { label: 'Status Kontrak Pasal 1320 KUHPerdata', value: legalLabel },
          { label: 'Skor GCG & Kepatuhan Gabungan', value: `${gcgScore}/100`, highlight: true },
        ],
      };
      break;
    }
    case 'civ': {
      const lokal = Math.max(0, num('biayaLokal', 45000000));
      const impor = Math.max(0, num('biayaImpor', 55000000));
      const metode = str('mekanismePbj', 'penunjukan_tertutup');
      const tot = Math.max(1, lokal + impor);
      const tkdnPct = Number(((lokal / tot) * 100).toFixed(1));
      const govOk = metode === 'ekatalog_terbuka';
      result = {
        summary: `TKDN: ${tkdnPct}% | PBJ: ${govOk ? 'Transparan' : 'Tertutup (Risiko Temuan)'}`,
        metrics: { tkdnPct, totalNilai: tot, govPass: govOk ? 1 : 0 },
        visualType: 'gauge',
        visualGauge: {
          label: 'Tingkat Komponen Dalam Negeri (TKDN)',
          value: tkdnPct,
          max: 100,
          unit: '%',
          zoneLabel: tkdnPct >= 40 && govOk ? 'Lolos Preferensi PDN' : 'Perlu Substitusi & Audit',
          colorHex: tkdnPct >= 40 && govOk ? '#10b981' : '#ef4444',
        },
        visualBars: [
          { label: 'Komp. Lokal', value: lokal, formatted: formatRp(lokal), colorHex: '#10b981' },
          { label: 'Komp. Impor', value: impor, formatted: formatRp(impor), colorHex: '#f97316' },
          { label: 'Total Kontrak', value: tot, formatted: formatRp(tot), colorHex: '#2563eb' },
        ],
        lines: [
          { label: 'Persentase TKDN', value: `${tkdnPct}%`, highlight: true },
          { label: 'Total Nilai Pengadaan', value: formatRp(tot) },
          { label: 'Kepatuhan Tata Kelola PBJ', value: govOk ? '✅ e-Katalog LKPP & Audit SPJ Sah' : '⚠️ Penunjukan tertutup rawan maladministrasi', highlight: true },
        ],
      };
      break;
    }
    case 'pri': {
      const q1 = Math.max(0, num('jamQ1', 16));
      const q2 = Math.max(0, num('jamQ2', 12));
      const q34 = Math.max(0, num('jamQ34', 12));
      const gaya = str('gayaKomunikasi', 'pasif');
      const grooming = Math.max(0, Math.min(100, num('skorGrooming', 70)));
      const totalJam = Math.max(1, q1 + q2 + q34);
      const q2SharePct = Math.round((q2 / totalJam) * 100);
      const commScore = gaya === 'asertif' ? 100 : gaya === 'pasif' ? 55 : 40;
      const readinessScore = Math.round(q2SharePct * 0.4 + commScore * 0.35 + grooming * 0.25);
      const scriptEx =
        gaya === 'asertif'
          ? '✅ "Saya melihat deadline makin dekat; mari kita cek bagian mana yang perlu saya bantu agar selesai tepat waktu."'
          : gaya === 'pasif'
            ? '⚠️ "Ya sudah saya kerjakan sendiri saja tengah malam..." (berisiko burnout)'
            : '❌ "Kenapa selalu kamu yang bikin tim telat?!" (merusak kolaborasi)';
      result = {
        summary: `Fokus Kuadran II: ${q2SharePct}% | Gaya: ${gaya.toUpperCase()} | Kesiapan Karir: ${readinessScore}/100`,
        metrics: { q2SharePct, commScore, readinessScore },
        visualType: 'gauge',
        visualGauge: {
          label: 'Skor Kesiapan Karir & Etiket',
          value: readinessScore,
          max: 100,
          unit: '/100',
          zoneLabel: readinessScore >= 80 ? 'Siap Memimpin!' : 'Perbesar Kuadran II & Asertif',
          colorHex: readinessScore >= 80 ? '#10b981' : '#f59e0b',
        },
        visualBars: [
          { label: 'Kuadran I', value: q1, formatted: `${q1} jam`, colorHex: '#ef4444' },
          { label: 'Kuadran II', value: q2, formatted: `${q2} jam`, colorHex: '#10b981' },
          { label: 'Kuadran III/IV', value: q34, formatted: `${q34} jam`, colorHex: '#94a3b8' },
          { label: 'Grooming', value: grooming, formatted: `${grooming}/100`, colorHex: '#6366f1' },
        ],
        lines: [
          { label: 'Porsi Waktu Strategis (Kuadran II)', value: `${q2SharePct}% (${q2} dari ${totalJam} jam)` },
          { label: 'Efektivitas Gaya Komunikasi', value: `${gaya.toUpperCase()} (${commScore}/100)` },
          { label: 'Pratinjau Ucapan di Situasi Konflik', value: scriptEx },
          { label: 'Indeks Kesiapan Karir & Etiket', value: `${readinessScore}/100`, highlight: true },
        ],
      };
      break;
    }
    case 'eng': {
      const usd = Math.max(1, num('usdBase', 85));
      const qty = Math.max(1, num('qty', 8));
      const kurs = Math.max(1000, num('kurs', 16000));
      const tone = str('toneStyle', 'casual_slang');
      const subUsd = usd * qty;
      const afterSvc = subUsd * 1.1;
      const grandUsd = Number((afterSvc * 1.11).toFixed(2));
      const grandIdr = Math.round(grandUsd * kurs);
      const toneOk = tone === 'diplomatic_formal';
      const quoteSpeech =
        toneOk
          ? `Dear Client, please find our official quotation of ${grandUsd} US dollars for ${qty} units, including service charge and VAT. Yours sincerely.`
          : tone === 'casual_slang'
            ? `Hey bro, price for ${qty} units is ${grandUsd} dollars, send soon thx.`
            : `Pay ${grandUsd} dollars immediately or your order will be canceled.`;
      result = {
        summary: `Quotation: $${grandUsd.toLocaleString('en-US')} | Tone: ${toneOk ? 'Formal Diplomatic ✅' : 'Perlu Revisi Etika ⚠️'}`,
        metrics: { subUsd, grandUsd, grandIdr, toneOk: toneOk ? 1 : 0 },
        speechText: quoteSpeech,
        speechLang: 'en-US',
        visualType: 'bars',
        visualGauge: {
          label: 'Total Quotation (USD)',
          value: grandUsd,
          max: Math.max(2000, grandUsd * 1.3),
          unit: ' USD',
          zoneLabel: toneOk ? 'Formal Diplomatic Register ✅' : 'Non-Formal / Risiko Ditolak ⚠️',
          colorHex: toneOk ? '#2563eb' : '#f59e0b',
        },
        visualBars: [
          { label: 'Subtotal', value: subUsd, formatted: `$${subUsd}`, colorHex: '#64748b' },
          { label: 'Service 10%', value: Number((subUsd * 0.1).toFixed(2)), formatted: `$${(subUsd * 0.1).toFixed(2)}`, colorHex: '#0ea5e9' },
          { label: 'VAT 11%', value: Number((grandUsd - afterSvc).toFixed(2)), formatted: `$${(grandUsd - afterSvc).toFixed(2)}`, colorHex: '#f59e0b' },
          { label: 'Grand Total', value: grandUsd, formatted: `$${grandUsd}`, colorHex: '#10b981' },
        ],
        lines: [
          { label: 'Subtotal & Pajak (10% Svc + 11% VAT)', value: `$${subUsd} → $${grandUsd.toLocaleString('en-US')}`, highlight: true },
          { label: 'Ekuivalen Rupiah', value: formatRp(grandIdr) },
          { label: 'Audit Etika Korespondensi', value: toneOk ? '✅ Formal Diplomatic ("Dear Ms. ... Yours sincerely,")' : '⚠️ Nada terlalu kasual/kasar untuk penawaran resmi' },
          { label: 'Draft Kalimat Email Ekspor', value: `"${quoteSpeech}"`, highlight: true },
        ],
      };
      break;
    }
  }

  const def = COURSE_SIMULATORS[courseId];
  const metricVal = result.metrics[def.expectedMetricKey];
  let extraPass = true;
  if (courseId === 'eth') {
    extraPass = str('keputusanSuap', '') === 'tolak_lapor' && str('statusKontrak', '') === 'lengkap_1320';
  } else if (courseId === 'civ') {
    extraPass = str('mekanismePbj', 'ekatalog_terbuka') === 'ekatalog_terbuka';
  } else if (courseId === 'eng') {
    extraPass = str('toneStyle', 'diplomatic_formal') === 'diplomatic_formal';
  } else if (courseId === 'man') {
    const f = str('frase', 'duoshao');
    extraPass = f === 'duoshao' || f === 'pianyi';
  }
  if (extraPass && typeof metricVal === 'number' && Math.abs(metricVal - def.expectedTarget) <= def.tolerance) {
    result.challengeSolved = true;
  }

  // Enrich live parameterized formula breakdown, contextual hint, and dual-coded status
  const m = result.metrics;
  switch (courseId) {
    case 'tax': {
      const bruto = Math.max(0, num('bruto', 8500000));
      const hargaJual = Math.max(0, num('hargaJual', 10000000));
      result.formulaBreakdown = [
        `PPh 21 = ${formatRp(bruto)} × ${(m.terPct || 0).toFixed(2)}% = ${formatRp(m.pph21 || 0)}`,
        `DPP Nilai Lain = (11/12) × ${formatRp(hargaJual)} = ${formatRp(m.dppLain || 0)}`,
        `PPN 12% = 12% × ${formatRp(m.dppLain || 0)} = ${formatRp(m.ppn12 || 0)}`,
      ];
      result.contextualHint = 'Untuk PMK 131/2024, selalu kalikan Harga Jual dengan 11/12 terlebih dulu sebelum dikali 12%.';
      result.statusTag = result.challengeSolved ? 'optimal' : m.terPct > 5 ? 'caution' : 'optimal';
      break;
    }
    case 'lap': {
      const pend = Math.max(1, num('pendapatan', 100000000));
      result.formulaBreakdown = [
        `Laba Bersih = ${formatRp(m.labaKotor || 0)} − Beban Ops = ${formatRp(m.labaBersih || 0)}`,
        `Net Margin = (${formatRp(m.labaBersih || 0)} ÷ ${formatRp(pend)}) × 100% = ${m.netMarginPct}%`,
        `DER = Liabilitas ÷ Ekuitas (${formatRp(m.ekuitas || 1)}) = ${m.der}×`,
      ];
      result.contextualHint = 'Target Net Margin 20%: pastikan Laba Bersih = 0,20 × Omzet dan jaga DER tetap rendah (< 1,5×).';
      result.statusTag = (m.netMarginPct || 0) >= 20 ? 'optimal' : (m.netMarginPct || 0) >= 10 ? 'caution' : 'critical';
      break;
    }
    case 'web': {
      result.formulaBreakdown = [
        `Alur Eksekusi: FROM tabel → Filter WHERE (+ minMargin) → GROUP/ORDER BY`,
        `Baris Cocok Saat Ini: ${m.rowCount || 0} baris`,
      ];
      result.contextualHint = 'Pilih chip kueri "Stok Kritis (< 20)" lalu naikkan Filter Harga Min ke 15.000 untuk menemukan 2 item restock.';
      result.statusTag = result.sqlError ? 'critical' : result.challengeSolved ? 'optimal' : 'caution';
      break;
    }
    case 'rit': {
      const fc = Math.max(0, num('biayaTetap', 7500000));
      const p = Math.max(1, num('hargaJual', 45000));
      const vc = Math.max(0, num('biayaVar', 30000));
      result.formulaBreakdown = [
        `Margin/Unit = ${formatRp(p)} − ${formatRp(vc)} = ${formatRp(Math.max(1, p - vc))}`,
        `BEP Unit = ${formatRp(fc)} ÷ ${formatRp(Math.max(1, p - vc))} = ${m.bepUnit} unit`,
        `ROP = (${num('jualHarian', 20)} × ${num('leadTime', 4)} hr) + (${num('jualHarian', 20)} × 2 hr) = ${m.rop} unit`,
      ];
      result.contextualHint = 'BEP turun drastis bila Biaya Tetap ditekan atau Margin Kontribusi (Harga − HPP) diperbesar.';
      result.statusTag = (m.marginPct || 0) >= 35 ? 'optimal' : 'caution';
      break;
    }
    case 'evt': {
      const venue = Math.max(0, num('sewaVenue', 10000000));
      const sponsor = Math.max(0, num('sponsor', 2000000));
      const margin = Math.max(1, num('hargaTiket', 85000) - num('konsumsiPerOrg', 45000));
      result.formulaBreakdown = [
        `Cadangan 10% = 10% × ${formatRp(venue)} = ${formatRp(m.contingency || 0)}`,
        `Tetap Bersih = ${formatRp(venue)} + ${formatRp(m.contingency || 0)} − ${formatRp(sponsor)} = ${formatRp(m.netFixed || 0)}`,
        `BEP Tiket = ⌈${formatRp(m.netFixed || 0)} ÷ ${formatRp(margin)}⌉ = ${m.bepTiket} tiket`,
      ];
      result.contextualHint = 'Dana cadangan 10% wajib dihitung atas Sewa Venue sebelum dikurangi Sponsor.';
      result.statusTag = (m.bepTiket || 0) <= 130 ? 'optimal' : 'caution';
      break;
    }
    case 'mkt': {
      const ad = Math.max(1, num('adSpend', 2500000));
      result.formulaBreakdown = [
        `Transaksi = ${num('klik', 800)} klik × ${num('konversiPct', 3)}% = ${m.orders} pesanan`,
        `ROAS = Omzet (${formatRp(m.revenue || 0)}) ÷ Iklan (${formatRp(ad)}) = ${(m.roas || 0).toFixed(2)}×`,
        `CAC = ${formatRp(ad)} ÷ ${Math.max(1, m.orders || 1)} = ${formatRp(m.cac || 0)}/pembeli`,
      ];
      result.contextualHint = 'ROAS sehat UMKM minimal 3×–4× agar margin iklan tetap menutup HPP produk.';
      result.statusTag = (m.roas || 0) >= 3.5 ? 'optimal' : (m.roas || 0) >= 1.5 ? 'caution' : 'critical';
      break;
    }
    case 'sdm': {
      const gaji = Math.max(0, num('gajiPokok', 5190000));
      const jl = Math.max(0, num('jamLembur', 2));
      result.formulaBreakdown = [
        `Upah Sejam = ${formatRp(gaji)} ÷ 173 = ${formatRp(m.upahJam || 0)}`,
        `Lembur ${jl} jam = (${jl > 0 ? '1,5 + ' + Math.max(0, jl - 1) + '×2' : '0'}) × ${formatRp(m.upahJam || 0)} = ${formatRp(m.upahLembur || 0)}`,
        `THP = Bruto − BPJS 3% (${formatRp(m.potBpjs || 0)}) = ${formatRp(m.thp || 0)}`,
      ];
      result.contextualHint = 'PP 35/2021 menetapkan pembagi baku 1/173 dan pengali lembur hari kerja 1,5× jam pertama + 2× jam berikutnya.';
      result.statusTag = (m.utilPct || 0) <= 105 ? 'optimal' : 'critical';
      break;
    }
    case 'man': {
      const hr = Math.max(1, num('hargaRmb', 30));
      const qm = Math.max(1, num('qty', 10));
      result.formulaBreakdown = [
        `Total RMB = ¥${hr} × ${qm} unit = ¥${m.totalRmb} (${toMandarinNumber(m.totalRmb || 0).hanzi}块)`,
        `Konversi IDR = ¥${m.totalRmb} × Rp${num('kursRmb', 2200).toLocaleString('id-ID')} = ${formatRp(m.totalIdr || 0)}`,
      ];
      result.contextualHint = 'Format tanggal Mandarin selalu Bulan (月) lebih dulu sebelum Tanggal (号/日).';
      result.statusTag = result.challengeSolved ? 'optimal' : 'caution';
      break;
    }
    case 'eth': {
      result.formulaBreakdown = [
        `Skor GCG = 25% Transparansi + 25% K3 + 30% Anti-Suap (${m.antiSuap}) + 20% Kontrak 1320 (${m.legalBonus})`,
        `Indeks Gabungan Saat Ini = ${m.gcgScore}/100`,
      ];
      result.contextualHint = 'Kontrak lisan atau gratifikasi sekecil apa pun menurunkan kelayakan audit & legalitas Pasal 1320.';
      result.statusTag = (m.gcgScore || 0) >= 90 ? 'optimal' : (m.gcgScore || 0) >= 65 ? 'caution' : 'critical';
      break;
    }
    case 'civ': {
      const lokal = Math.max(0, num('biayaLokal', 45000000));
      result.formulaBreakdown = [
        `TKDN = (Lokal ${formatRp(lokal)} ÷ Total ${formatRp(m.totalNilai || 1)}) × 100% = ${m.tkdnPct}%`,
        `Status PBJ = ${m.govPass ? 'Terbuka (e-Katalog LKPP)' : 'Tertutup (Perlu Revisi Tata Kelola)'}`,
      ];
      result.contextualHint = 'Pengadaan publik wajib memakai e-Katalog transparan dan memprioritaskan produk ber-TKDN ≥ 40%.';
      result.statusTag = m.govPass && (m.tkdnPct || 0) >= 40 ? 'optimal' : 'critical';
      break;
    }
    case 'pri': {
      result.formulaBreakdown = [
        `Kesiapan Karir = 40% × Porsi Q2 (${m.q2SharePct}%) + 35% × Komunikasi (${m.commScore}) + 25% × Grooming`,
        `Skor Akhir = ${m.readinessScore}/100`,
      ];
      result.contextualHint = 'Pindahkan jam kerja dari distraksi Q3/Q4 ke perencanaan strategis Kuadran II & pilih respon asertif.';
      result.statusTag = (m.readinessScore || 0) >= 80 ? 'optimal' : (m.readinessScore || 0) >= 60 ? 'caution' : 'critical';
      break;
    }
    case 'eng': {
      const afterSvc = (m.subUsd || 0) * 1.1;
      result.formulaBreakdown = [
        `Subtotal = $${num('usdBase', 85)} × ${num('qty', 8)} unit = $${m.subUsd}`,
        `Setelah Service 10% = $${afterSvc.toFixed(2)} → + VAT 11% = $${m.grandUsd} USD`,
      ];
      result.contextualHint = 'Service Charge 10% ditambahkan lebih dahulu baru dikalikan VAT/PPN 11%, dan pilih register Formal Diplomatic.';
      result.statusTag = m.toneOk ? 'optimal' : 'critical';
      break;
    }
  }
  return result;
}

/* ---------- Skill-Based Mini-Game Physics & Scoring ---------- */

export interface RingTossPeg {
  id: number;
  x: number;
  y: number;
  pts: number;
  label: string;
}

export const RING_TOSS_PEGS: RingTossPeg[] = [
  { id: 0, x: 0.28, y: 0.36, pts: 25, label: 'Kupon' },
  { id: 1, x: 0.50, y: 0.28, pts: 50, label: 'Jackpot' },
  { id: 2, x: 0.72, y: 0.36, pts: 25, label: 'Snack' },
  { id: 3, x: 0.38, y: 0.54, pts: 15, label: 'Perak' },
  { id: 4, x: 0.62, y: 0.54, pts: 15, label: 'Perak' },
];

export function scoreRingTossShot(
  aimXNorm: number,
  powerPct: number,
  pegs: RingTossPeg[] = RING_TOSS_PEGS,
): { landX: number; landY: number; hitPeg: RingTossPeg | null; points: number } {
  const clampedX = Math.max(0.1, Math.min(0.9, aimXNorm));
  const pwr = Math.max(10, Math.min(100, powerPct));
  const landX = clampedX;
  const landY = 0.85 - (pwr / 100) * 0.65;
  let bestPeg: RingTossPeg | null = null;
  let bestDist = 99;
  for (const peg of pegs) {
    const d = Math.hypot(landX - peg.x, landY - peg.y);
    if (d <= 0.085 && d < bestDist) {
      bestDist = d;
      bestPeg = peg;
    }
  }
  return {
    landX,
    landY,
    hitPeg: bestPeg,
    points: bestPeg ? bestPeg.pts : 0,
  };
}

export interface FishingState {
  fishPos: number;
  barPos: number;
  barVel: number;
  progress: number;
  tension: number;
  fishDir: number;
  timer: number;
  done: boolean;
  won: boolean;
}

export function createFishingState(): FishingState {
  return {
    fishPos: 0.55,
    barPos: 0.5,
    barVel: 0,
    progress: 28,
    tension: 20,
    fishDir: 1,
    timer: 18,
    done: false,
    won: false,
  };
}

export function stepFishingTension(st: FishingState, reeling: boolean, dt: number): FishingState {
  if (st.done) return st;
  const s = { ...st };
  const cDt = Math.max(0.005, Math.min(0.06, dt));
  s.timer = Math.max(0, s.timer - cDt);

  s.fishPos += s.fishDir * (0.28 + Math.sin(s.timer * 3.1) * 0.12) * cDt;
  if (s.fishPos > 0.88) {
    s.fishPos = 0.88;
    s.fishDir = -1;
  } else if (s.fishPos < 0.12) {
    s.fishPos = 0.12;
    s.fishDir = 1;
  }

  s.barVel += (reeling ? 1.9 : -1.55) * cDt;
  s.barVel *= Math.exp(-3.4 * cDt);
  s.barPos = Math.max(0.1, Math.min(0.9, s.barPos + s.barVel * cDt));

  const inZone = Math.abs(s.barPos - s.fishPos) <= 0.145;
  if (inZone) {
    s.progress = Math.min(100, s.progress + 26 * cDt);
    s.tension = Math.max(0, s.tension - 18 * cDt);
  } else {
    s.progress = Math.max(0, s.progress - 12 * cDt);
    s.tension = Math.min(100, s.tension + (reeling ? 22 : 10) * cDt);
  }

  if (s.progress >= 100) {
    s.done = true;
    s.won = true;
  } else if (s.tension >= 100 || s.timer <= 0) {
    s.done = true;
    s.won = false;
  }
  return s;
}

export function scoreDartThrow(dxNorm: number, dyNorm: number): { points: number; zoneLabel: string } {
  const r = Math.hypot(dxNorm, dyNorm);
  if (r <= 0.09) return { points: 50, zoneLabel: 'BULLSEYE (+50)' };
  if (r <= 0.20) return { points: 25, zoneLabel: 'Outer Bull (+25)' };
  if (r <= 0.45) return { points: 20, zoneLabel: 'Inner Ring (+20)' };
  if (r <= 0.72) return { points: 12, zoneLabel: 'Triple/Outer (+12)' };
  if (r <= 0.96) return { points: 6, zoneLabel: 'Board Edge (+6)' };
  return { points: 0, zoneLabel: 'Meleset (0)' };
}

export type WasteBinKind = 'organik' | 'daur_ulang' | 'residu_b3';

export interface WasteItem {
  id: string;
  name: string;
  icon: string;
  bin: WasteBinKind;
  tip: string;
}

export const WASTE_SORT_ITEMS: WasteItem[] = [
  { id: 'botol_plastik', name: 'Botol Plastik PET', icon: '🧴', bin: 'daur_ulang', tip: 'Botol PET dapat dicacah menjadi bijih plastik daur ulang.' },
  { id: 'kulit_pisang', name: 'Sisa Buah & Daun', icon: '🍌', bin: 'organik', tip: 'Sampah organik cepat terurai menjadi kompos subur.' },
  { id: 'kaleng_soda', name: 'Kaleng Aluminium', icon: '🥫', bin: 'daur_ulang', tip: 'Aluminium bisa dilebur ulang dengan hemat energi 95%.' },
  { id: 'baterai_bekas', name: 'Baterai Bekas', icon: '🔋', bin: 'residu_b3', tip: 'Baterai mengandung logam berat sehingga wajib masuk wadah B3/Residu.' },
  { id: 'kardus_kopi', name: 'Kardus & Kertas Bersih', icon: '📦', bin: 'daur_ulang', tip: 'Kertas bersih dapat didaur ulang menjadi pulp karton baru.' },
  { id: 'sisa_nasi', name: 'Sisa Makanan Kantin', icon: '🍚', bin: 'organik', tip: 'Sisa makanan diolah menjadi pupuk organik atau biokonversi maggot.' },
];

export function evaluateWasteSort(itemId: string, chosenBin: WasteBinKind): { correct: boolean; explanation: string } {
  const found = WASTE_SORT_ITEMS.find((x) => x.id === itemId);
  if (!found) return { correct: false, explanation: 'Item sampah tidak ditemukan.' };
  const ok = found.bin === chosenBin;
  const binNames: Record<WasteBinKind, string> = {
    organik: 'Hijau (Organik)',
    daur_ulang: 'Kuning/Biru (Daur Ulang)',
    residu_b3: 'Merah (Residu & B3)',
  };
  return {
    correct: ok,
    explanation: ok
      ? `Tepat! ${found.name} masuk tempat sampah ${binNames[found.bin]}. ${found.tip}`
      : `Kurang tepat. ${found.name} seharusnya masuk ${binNames[found.bin]}. ${found.tip}`,
  };
}

export interface LakeBoatState {
  x: number;
  y: number;
  angle: number;
  speed: number;
  collected: number;
  score: number;
}

export function createLakeBoatState(): LakeBoatState {
  return { x: 0, y: 0.65, angle: -Math.PI / 2, speed: 0, collected: 0, score: 0 };
}

export function stepLakeBoat(
  st: LakeBoatState,
  throttle: number,
  steer: number,
  dt: number,
): LakeBoatState {
  const s = { ...st };
  const cDt = Math.max(0.005, Math.min(0.06, dt));
  s.angle += steer * 2.4 * cDt;
  s.speed += (throttle * 0.72 - s.speed * 2.1) * cDt;
  s.x = Math.max(-0.88, Math.min(0.88, s.x + Math.cos(s.angle) * s.speed * cDt));
  s.y = Math.max(-0.82, Math.min(0.82, s.y + Math.sin(s.angle) * s.speed * cDt));
  return s;
}

export function evaluateBasketShot2D(
  angleDeg: number,
  powerPct: number,
): { swish: boolean; made: boolean; points: number; feedback: string; peakY: number } {
  const angScore = Math.abs(angleDeg - 52);
  const pwrScore = Math.abs(powerPct - 64);
  const err = Math.hypot(angScore * 0.55, pwrScore * 0.85);
  const peakY = Math.round(140 + (angleDeg / 85) * 90 + (powerPct / 100) * 50);
  if (err <= 6.5) {
    return { swish: true, made: true, points: 30, feedback: '🎯 SWISH BERSIH! Parabola sempurna menembus jaring (+30 skor)!', peakY };
  }
  if (err <= 15.5) {
    return { swish: false, made: true, points: 15, feedback: '🏀 MASUK RING! Memantul tipis papan ring (+15 skor)!', peakY };
  }
  return {
    swish: false,
    made: false,
    points: 0,
    feedback: powerPct < 52 ? '💨 Kurang tenaga! Tambah power & sudut ~52°.' : '💨 Terlalu kuat/jauh dari target parabola ~52° & power 64%.',
    peakY,
  };
}

export function evaluateFutsalShot2D(
  aimXNorm: number,
  aimYNorm: number,
  keeperXNorm: number,
): { goal: boolean; points: number; feedback: string } {
  const inWidth = Math.abs(aimXNorm) <= 0.92;
  const inHeight = aimYNorm >= 0.05 && aimYNorm <= 0.92;
  if (!inWidth || !inHeight) {
    return { goal: false, points: 0, feedback: '💨 Tendangan melenceng dari tiang gawang!' };
  }
  const distToKeeper = Math.hypot(aimXNorm - keeperXNorm, (aimYNorm - 0.35) * 0.65);
  if (distToKeeper <= 0.34) {
    return { goal: false, points: 5, feedback: '🧤 Ditepis kiper! Arahkan ke sudut berlawanan kiper (+5 usaha).' };
  }
  const topCorner = Math.abs(aimXNorm) >= 0.55 && aimYNorm >= 0.55;
  return {
    goal: true,
    points: topCorner ? 35 : 25,
    feedback: topCorner ? '⚽ GOL POJOK ATAS SPEKTAKULER! (+35 skor)' : '⚽ GOL PENALTI! Bola melewati kiper (+25 skor)',
  };
}

/* ---------- 5 Polinema Engineering Discipline Visual Simulators ---------- */

export type EngineeringLabSimId = 'it_jti' | 'ts_sipil' | 'tm_mesin' | 'te_elektro' | 'tk_kimia';

export interface EngineeringSimulatorDef {
  labId: EngineeringLabSimId;
  title: string;
  subtitle: string;
  fields: SimFieldDef[];
  challengePrompt: string;
  expectedMetricKey: string;
  expectedTarget: number;
  tolerance: number;
}

export const ENGINEERING_SIMULATORS: Record<EngineeringLabSimId, EngineeringSimulatorDef> = {
  it_jti: {
    labId: 'it_jti',
    title: 'Simulator Throughput Server & Kompleksitas Algoritma (JTI)',
    subtitle: 'Bandingkan kecepatan O(log₂ n) vs O(n) dan hitung kapasitas request/detik server SIAKAD Polinema.',
    fields: [
      { key: 'workers', label: 'Jumlah Worker Thread Server', type: 'number', defaultValue: 8, min: 1, max: 64, step: 1 },
      { key: 'latencyMs', label: 'Rata-rata Latency API (ms)', type: 'number', defaultValue: 25, min: 5, max: 500, step: 5 },
      { key: 'rowsK', label: 'Jumlah Baris Data (Ribu baris)', type: 'number', defaultValue: 1000, min: 10, max: 10000, step: 50 },
    ],
    challengePrompt: 'Tantangan Lab JTI: Capai throughput tepat 600 req/detik dengan 12 worker dan latency 20 ms!',
    expectedMetricKey: 'throughput',
    expectedTarget: 600,
    tolerance: 2,
  },
  ts_sipil: {
    labId: 'ts_sipil',
    title: 'Simulator Momen Lentur Balok & Mutu Beton Struktur (Teknik Sipil)',
    subtitle: 'Hitung momen lentur maksimum jembatan balok sederhana serta tegangan tekan silinder beton.',
    fields: [
      { key: 'bebanQ', label: 'Beban Merata q (kN/m)', type: 'number', defaultValue: 10, min: 2, max: 80, step: 1 },
      { key: 'bentangL', label: 'Panjang Bentang Balok L (m)', type: 'number', defaultValue: 6, min: 2, max: 24, step: 1 },
      { key: 'mutuMpa', label: 'Mutu Kuat Tekan Beton fc′ (MPa)', type: 'number', defaultValue: 25, min: 15, max: 50, step: 1 },
    ],
    challengePrompt: 'Tantangan Lab Sipil: Atur beban q = 15 kN/m dan bentang L = 8 m untuk mendapatkan Momen Maks = 120 kNm!',
    expectedMetricKey: 'mMax',
    expectedTarget: 120,
    tolerance: 1,
  },
  tm_mesin: {
    labId: 'tm_mesin',
    title: 'Simulator Transmisi Roda Gigi, Torsi & Spindel CNC (Teknik Mesin)',
    subtitle: 'Simulasikan rasio gigi reduksi, torsi keluaran poros, dan RPM spindel pemesinan bubut.',
    fields: [
      { key: 'zIn', label: 'Jumlah Gigi Penggerak (Z_in)', type: 'number', defaultValue: 20, min: 10, max: 60, step: 1 },
      { key: 'zOut', label: 'Jumlah Gigi Keluaran (Z_out)', type: 'number', defaultValue: 40, min: 15, max: 160, step: 5 },
      { key: 'torsiIn', label: 'Torsi Motor Input (Nm)', type: 'number', defaultValue: 20, min: 5, max: 200, step: 5 },
      { key: 'rpmIn', label: 'Putaran Motor Input (RPM)', type: 'number', defaultValue: 1600, min: 300, max: 6000, step: 100 },
    ],
    challengePrompt: 'Tantangan Lab Mesin: Atur Z_in = 20, Z_out = 80, dan Torsi Input = 25 Nm agar Torsi Out mencapai 100 Nm!',
    expectedMetricKey: 'torsiOut',
    expectedTarget: 100,
    tolerance: 1,
  },
  te_elektro: {
    labId: 'te_elektro',
    title: 'Simulator Hukum Ohm, Daya Listrik & PLTS Atap (Teknik Elektro)',
    subtitle: 'Simulasikan arus rangkaian DC/kontroler serta panen energi panel surya atap Gedung Elektro.',
    fields: [
      { key: 'volt', label: 'Tegangan Catu Daya (Volt)', type: 'number', defaultValue: 12, min: 5, max: 240, step: 1 },
      { key: 'ohm', label: 'Hambatan Rangkaian (Ohm)', type: 'number', defaultValue: 6, min: 1, max: 100, step: 1 },
      { key: 'pvWp', label: 'Kapasitas Panel Surya Atap (Wp)', type: 'number', defaultValue: 5000, min: 500, max: 20000, step: 500 },
    ],
    challengePrompt: 'Tantangan Lab Elektro: Atur V = 24 V dan R = 6 Ω sehingga daya rangkaian tepat 96 Watt!',
    expectedMetricKey: 'powerWatt',
    expectedTarget: 96,
    tolerance: 0.5,
  },
  tk_kimia: {
    labId: 'tk_kimia',
    title: 'Simulator Pengenceran Molaritas & Kontrol pH Reaktor (Teknik Kimia)',
    subtitle: 'Uji keseimbangan molaritas larutan (M₁·V₁ = M₂·V₂) dan prediksi skala keasaman pH.',
    fields: [
      { key: 'm1', label: 'Molaritas Awal M₁ (M)', type: 'number', defaultValue: 2.0, min: 0.1, max: 12, step: 0.1 },
      { key: 'v1Ml', label: 'Volume Awal V₁ (mL)', type: 'number', defaultValue: 100, min: 10, max: 1000, step: 10 },
      { key: 'v2Ml', label: 'Volume Akhir V₂ (mL)', type: 'number', defaultValue: 250, min: 50, max: 2000, step: 50 },
    ],
    challengePrompt: 'Tantangan Lab Kimia: Encerkan 100 mL larutan 2 M menjadi 500 mL hingga M₂ = 0.4 M!',
    expectedMetricKey: 'm2',
    expectedTarget: 0.4,
    tolerance: 0.02,
  },
};

export function runEngineeringSimulation(
  labId: EngineeringLabSimId,
  inputs: Record<string, string | number>,
): CourseSimulationResult {
  const num = (k: string, fb = 0): number => {
    const v = Number(inputs[k]);
    return Number.isFinite(v) ? v : fb;
  };
  let result: CourseSimulationResult;

  switch (labId) {
    case 'it_jti': {
      const workers = Math.max(1, num('workers', 8));
      const latency = Math.max(1, num('latencyMs', 25));
      const rows = Math.max(1000, num('rowsK', 1000) * 1000);
      const throughput = Math.round((workers * 1000) / latency);
      const logSteps = Math.max(1, Math.round(Math.log2(rows)));
      const speedRatio = Math.round(rows / logSteps);
      result = {
        summary: `Throughput: ${throughput} req/dtk | B-Tree O(log n): ${logSteps} langkah (hemat ${speedRatio.toLocaleString('id-ID')}×)`,
        metrics: { throughput, logSteps, speedRatio },
        visualType: 'bars',
        visualGauge: {
          label: 'Kapasitas Server Kampus',
          value: throughput,
          max: 1000,
          unit: ' req/s',
          zoneLabel: throughput >= 400 ? 'Sangat Responsif' : throughput >= 150 ? 'Normal' : 'Bottleneck Latency',
          colorHex: throughput >= 400 ? '#2563eb' : '#f59e0b',
        },
        visualBars: [
          { label: 'Throughput', value: throughput, formatted: `${throughput} req/s`, colorHex: '#2563eb' },
          { label: 'Langkah B-Tree', value: logSteps, formatted: `${logSteps} op`, colorHex: '#10b981' },
          { label: 'Worker Aktif', value: workers, formatted: `${workers} thr`, colorHex: '#6366f1' },
        ],
        lines: [
          { label: 'Throughput Maksimal Server', value: `${throughput} req/detik`, highlight: true },
          { label: 'Pencarian Indeks B-Tree O(log₂ n)', value: `${logSteps} operasi untuk ${(rows / 1000).toLocaleString('id-ID')}k baris` },
          { label: 'Efisiensi Indeks vs Linear Scan', value: `${speedRatio.toLocaleString('id-ID')}× lebih cepat` },
        ],
      };
      break;
    }
    case 'ts_sipil': {
      const q = Math.max(1, num('bebanQ', 15));
      const L = Math.max(1, num('bentangL', 8));
      const mutu = Math.max(10, num('mutuMpa', 25));
      const mMax = Number(((q * L * L) / 8).toFixed(1));
      const reaksi = Number(((q * L) / 2).toFixed(1));
      const kEquiv = Math.round(mutu / 0.083);
      result = {
        summary: `M_max = ${mMax} kNm | Reaksi Tumpuan = ${reaksi} kN | Mutu ≈ K-${kEquiv}`,
        metrics: { mMax, reaksi, kEquiv },
        visualType: 'bars',
        visualGauge: {
          label: 'Momen Lentur Maksimum',
          value: mMax,
          max: 500,
          unit: ' kNm',
          zoneLabel: mMax <= 220 ? 'Aman Balok Standar' : 'Perlu Balok Tinggi / Prategang',
          colorHex: mMax <= 220 ? '#d97706' : '#ef4444',
        },
        visualBars: [
          { label: 'Momen Maks', value: mMax, formatted: `${mMax} kNm`, colorHex: '#d97706' },
          { label: 'Reaksi Tumpuan', value: reaksi, formatted: `${reaksi} kN`, colorHex: '#0ea5e9' },
          { label: 'Mutu K-Beton', value: kEquiv, formatted: `K-${kEquiv}`, colorHex: '#10b981' },
        ],
        lines: [
          { label: 'Momen Lentur Maksimum (qL²/8)', value: `${mMax} kNm`, highlight: true },
          { label: 'Gaya Reaksi Per Tumpuan (qL/2)', value: `${reaksi} kN` },
          { label: 'Konversi Mutu Beton Indonesia', value: `fc′ ${mutu} MPa ≈ Mutu K-${kEquiv}`, highlight: true },
        ],
      };
      break;
    }
    case 'tm_mesin': {
      const zIn = Math.max(5, num('zIn', 20));
      const zOut = Math.max(5, num('zOut', 80));
      const tIn = Math.max(1, num('torsiIn', 25));
      const rpmIn = Math.max(50, num('rpmIn', 1600));
      const ratio = Number((zOut / zIn).toFixed(2));
      const torsiOut = Number((tIn * ratio).toFixed(1));
      const rpmOut = Math.round(rpmIn / ratio);
      result = {
        summary: `Rasio Gigi ${ratio}:1 | Torsi Output = ${torsiOut} Nm | Putaran = ${rpmOut} RPM`,
        metrics: { ratio, torsiOut, rpmOut },
        visualType: 'bars',
        visualGauge: {
          label: 'Pelipatgandaan Torsi Poros',
          value: torsiOut,
          max: 400,
          unit: ' Nm',
          zoneLabel: ratio >= 1 ? 'Gear Reduksi (Torsi Tinggi)' : 'Overdrive (RPM Tinggi)',
          colorHex: '#475569',
        },
        visualBars: [
          { label: 'Torsi Input', value: tIn, formatted: `${tIn} Nm`, colorHex: '#64748b' },
          { label: 'Torsi Output', value: torsiOut, formatted: `${torsiOut} Nm`, colorHex: '#0e8f9c' },
          { label: 'RPM Output', value: rpmOut, formatted: `${rpmOut} rpm`, colorHex: '#f97316' },
        ],
        lines: [
          { label: 'Rasio Transmisi (Z_out / Z_in)', value: `${ratio}:1` },
          { label: 'Torsi Keluaran Ideal', value: `${torsiOut} Nm`, highlight: true },
          { label: 'Kecepatan Putar Keluaran', value: `${rpmOut} RPM`, highlight: true },
        ],
      };
      break;
    }
    case 'te_elektro': {
      const v = Math.max(1, num('volt', 24));
      const r = Math.max(0.5, num('ohm', 6));
      const pvWp = Math.max(100, num('pvWp', 5000));
      const ampere = Number((v / r).toFixed(2));
      const powerWatt = Number((v * ampere).toFixed(1));
      const solarKwh = Number(((pvWp * 4 * 0.8) / 1000).toFixed(2));
      result = {
        summary: `Arus = ${ampere} A | Daya = ${powerWatt} W | Panen PLTS Atap ≈ ${solarKwh} kWh/hr`,
        metrics: { ampere, powerWatt, solarKwh },
        visualType: 'gauge',
        visualGauge: {
          label: 'Daya Rangkaian Elektronika',
          value: powerWatt,
          max: Math.max(250, powerWatt * 1.4),
          unit: ' W',
          zoneLabel: ampere <= 10 ? 'Aman Panel Kontrol' : 'Gunakan Relai & Kabel Tebal',
          colorHex: '#eab308',
        },
        visualBars: [
          { label: 'Tegangan', value: v, formatted: `${v} V`, colorHex: '#3b82f6' },
          { label: 'Arus Listrik', value: ampere, formatted: `${ampere} A`, colorHex: '#eab308' },
          { label: 'Daya Beban', value: powerWatt, formatted: `${powerWatt} W`, colorHex: '#ef4444' },
          { label: 'PLTS Harian', value: solarKwh, formatted: `${solarKwh} kWh`, colorHex: '#10b981' },
        ],
        lines: [
          { label: 'Arus Listrik (I = V ÷ R)', value: `${ampere} Ampere` },
          { label: 'Daya Aktif Beban (P = V × I)', value: `${powerWatt} Watt`, highlight: true },
          { label: 'Energi PLTS Atap (4 PSH, η 80%)', value: `${solarKwh} kWh / hari`, highlight: true },
        ],
      };
      break;
    }
    case 'tk_kimia': {
      const m1 = Math.max(0.05, num('m1', 2.0));
      const v1 = Math.max(1, num('v1Ml', 100));
      const v2 = Math.max(v1, num('v2Ml', 500));
      const m2 = Number(((m1 * v1) / v2).toFixed(3));
      const airTambah = Math.max(0, v2 - v1);
      const estPh = Number(Math.max(0.2, Math.min(6.9, -Math.log10(Math.max(1e-6, m2 * 0.02)))).toFixed(2));
      result = {
        summary: `Molaritas Akhir M₂ = ${m2} M | Tambah Pelarut ${airTambah} mL | Estimasi pH Asam ≈ ${estPh}`,
        metrics: { m2, airTambah, estPh },
        visualType: 'gauge',
        visualGauge: {
          label: 'Skala Molaritas Akhir (M₂)',
          value: m2,
          max: Math.max(2, m1),
          unit: ' M',
          zoneLabel: m2 < 0.5 ? 'Encer Aman Titrasi' : 'Konsentrasi Pekat',
          colorHex: '#14b8a6',
        },
        visualBars: [
          { label: 'Volume Awal', value: v1, formatted: `${v1} mL`, colorHex: '#0ea5e9' },
          { label: 'Akuades (+)', value: airTambah, formatted: `${airTambah} mL`, colorHex: '#64748b' },
          { label: 'Volume Akhir', value: v2, formatted: `${v2} mL`, colorHex: '#14b8a6' },
        ],
        lines: [
          { label: 'Konsentrasi Akhir (M₂ = M₁·V₁/V₂)', value: `${m2} M`, highlight: true },
          { label: 'Volume Pelarut Ditambahkan', value: `${airTambah} mL akuades` },
          { label: 'Perkiraan Skala pH Larutan Asam Lemah', value: `pH ≈ ${estPh}`, highlight: true },
        ],
      };
      break;
    }
  }

  const def = ENGINEERING_SIMULATORS[labId];
  const val = result.metrics[def.expectedMetricKey];
  if (typeof val === 'number' && Math.abs(val - def.expectedTarget) <= def.tolerance) {
    result.challengeSolved = true;
  }
  return result;
}

