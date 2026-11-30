/**
 * Pure simulation, D3 Administrasi Bisnis Polinema sandbox calculators,
 * SQL 3NF mini-engine, and skill-based mini-game physics helpers.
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

export interface CourseSimulationResult {
  summary: string;
  metrics: Record<string, number>;
  lines: SimOutputLine[];
  challengeSolved?: boolean;
}

export const COURSE_SIMULATORS: Record<CourseId, CourseSimulatorDef> = {
  tax: {
    courseId: 'tax',
    title: 'Kalkulator PPh 21 TER & PPN 12% (DPP 11/12)',
    subtitle: 'Simulasikan tarif efektif bulanan (PMK 168/2023) dan PPN 12% PMK 131/2024 secara real-time.',
    fields: [
      { key: 'bruto', label: 'Penghasilan Bruto / Bulan (Rp)', type: 'number', defaultValue: 8500000, min: 0, step: 100000 },
      {
        key: 'ptkp',
        label: 'Status PTKP (Kategori TER)',
        type: 'select',
        defaultValue: 'A',
        options: [
          { value: 'A', label: 'Kategori A (TK/0, TK/1, K/0)' },
          { value: 'B', label: 'Kategori B (TK/2, TK/3, K/1, K/2)' },
          { value: 'C', label: 'Kategori C (K/3)' },
        ],
      },
      { key: 'hargaJual', label: 'Harga Jual BKP Umum (Rp)', type: 'number', defaultValue: 12000000, min: 0, step: 100000 },
    ],
    challengePrompt: 'Tantangan Pajak: Atur Harga Jual BKP Umum menjadi Rp12.000.000 dengan Penghasilan Bruto Rp10.000.000 (Kategori A) lalu hitung total PPN 12% DPP 11/12!',
    challengeAnswerHint: 'PPN = 12% × (11/12 × 12.000.000) = Rp1.320.000 (efektif 11%).',
    expectedMetricKey: 'ppn12',
    expectedTarget: 1320000,
    tolerance: 5,
  },
  lap: {
    courseId: 'lap',
    title: 'Simulasi Payroll & Lembur PP 35/2021',
    subtitle: 'Hitung upah lembur per jam (1/173 × gaji pokok), potongan BPJS Kes 1% + JHT 2%, dan Take-Home Pay.',
    fields: [
      { key: 'gajiPokok', label: 'Gaji Pokok Bulanan (Rp)', type: 'number', defaultValue: 5190000, min: 0, step: 50000 },
      { key: 'jamLembur', label: 'Total Jam Lembur Hari Kerja', type: 'number', defaultValue: 4, min: 0, max: 60, step: 1 },
      { key: 'tunjangan', label: 'Tunjangan Tetap (Rp)', type: 'number', defaultValue: 500000, min: 0, step: 50000 },
    ],
    challengePrompt: 'Tantangan Payroll: Simulasikan Gaji Pokok Rp5.190.000, Tunjangan Rp500.000, dan 6 jam lembur hari kerja (jam ke-1 = 1,5×, jam berikutnya = 2×).',
    challengeAnswerHint: 'Upah sejam = 5.190.000 / 173 = Rp30.000. Lembur 6 jam = (1,5 + 5×2) × 30.000 = Rp345.000.',
    expectedMetricKey: 'upahLembur',
    expectedTarget: 345000,
    tolerance: 500,
  },
  web: {
    courseId: 'web',
    title: 'Sandbox Kueri SQL & Normalisasi 3NF',
    subtitle: 'Uji kueri SELECT pada tabel UMKM Polinema (produk, pesanan) secara interaktif.',
    fields: [
      {
        key: 'query',
        label: 'Perintah SQL',
        type: 'select',
        defaultValue: 'SELECT nama, harga FROM produk WHERE stok < 20',
        options: [
          { value: 'SELECT nama, harga FROM produk WHERE stok < 20', label: 'SELECT stok menipis (< 20)' },
          { value: 'SELECT kategori, COUNT(*) FROM produk GROUP BY kategori', label: 'GROUP BY kategori produk' },
          { value: 'SELECT id_order, total FROM pesanan WHERE status = LUNAS', label: 'Filter pesanan LUNAS' },
        ],
      },
      { key: 'minMargin', label: 'Filter Harga Minimum (Rp)', type: 'number', defaultValue: 15000, min: 0, step: 5000 },
    ],
    challengePrompt: 'Tantangan Basis Data: Jalankan kueri filter stok menipis (< 20 unit) dengan harga minimum Rp15.000 untuk mendeteksi item prioritas restock.',
    challengeAnswerHint: 'Kueri mengembalikan jumlah baris yang memenuhi kriteria WHERE.',
    expectedMetricKey: 'rowCount',
    expectedTarget: 2,
    tolerance: 0,
  },
  rit: {
    courseId: 'rit',
    title: 'Analis BEP, EOQ & Reorder Point Ritel',
    subtitle: 'Kendalikan stok ritel modern: Break-Even Point, Economic Order Quantity, dan titik pemesanan ulang.',
    fields: [
      { key: 'biayaTetap', label: 'Biaya Tetap Toko / Bulan (Rp)', type: 'number', defaultValue: 6000000, min: 0, step: 250000 },
      { key: 'hargaJual', label: 'Harga Jual / Unit (Rp)', type: 'number', defaultValue: 50000, min: 1000, step: 1000 },
      { key: 'biayaVar', label: 'HPP / Biaya Variabel Unit (Rp)', type: 'number', defaultValue: 30000, min: 0, step: 1000 },
      { key: 'jualHarian', label: 'Penjualan Rata-rata (Unit/Hari)', type: 'number', defaultValue: 25, min: 1, step: 1 },
      { key: 'leadTime', label: 'Lead Time Pemasok (Hari)', type: 'number', defaultValue: 4, min: 1, step: 1 },
    ],
    challengePrompt: 'Tantangan Ritel: Atur Biaya Tetap Rp6.000.000, Harga Rp50.000, Biaya Variabel Rp30.000 agar menemukan titik impas (BEP Unit).',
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
      { key: 'sewaVenue', label: 'Sewa Venue & Sound System (Rp)', type: 'number', defaultValue: 8000000, min: 0, step: 500000 },
      { key: 'konsumsiPerOrg', label: 'Biaya Kit & Konsumsi / Peserta (Rp)', type: 'number', defaultValue: 40000, min: 0, step: 5000 },
      { key: 'hargaTiket', label: 'Harga Tiket Peserta (Rp)', type: 'number', defaultValue: 90000, min: 1000, step: 5000 },
      { key: 'sponsor', label: 'Dukungan Sponsor Tunai (Rp)', type: 'number', defaultValue: 3000000, min: 0, step: 500000 },
    ],
    challengePrompt: 'Tantangan Event: Dengan Venue Rp8.000.000, Sponsor Rp3.000.000, Konsumsi Rp40.000, dan Tiket Rp90.000, hitung kebutuhan tiket impas (setelah cadangan 10% venue)!',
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
      { key: 'adSpend', label: 'Anggaran Iklan Digital (Rp)', type: 'number', defaultValue: 2000000, min: 100000, step: 100000 },
      { key: 'klik', label: 'Jumlah Klik Iklan (Traffic)', type: 'number', defaultValue: 1000, min: 1, step: 50 },
      { key: 'konversiPct', label: 'Conversion Rate (%)', type: 'number', defaultValue: 5, min: 0.5, max: 100, step: 0.5 },
      { key: 'aov', label: 'Rata-rata Nilai Order / AOV (Rp)', type: 'number', defaultValue: 160000, min: 1000, step: 10000 },
    ],
    challengePrompt: 'Tantangan Marketing: Hitung ROAS saat Ad Spend Rp2.000.000 menghasilkan 1.000 klik, konversi 5% (50 transaksi), dan AOV Rp160.000.',
    challengeAnswerHint: 'Omzet = 50 × 160.000 = Rp8.000.000 -> ROAS = 4.0×.',
    expectedMetricKey: 'roas',
    expectedTarget: 4,
    tolerance: 0.05,
  },
  sdm: {
    courseId: 'sdm',
    title: 'Simulator Beban Kerja FTE & KPI SDM',
    subtitle: 'Evaluasi kebutuhan tenaga kerja (Full-Time Equivalent) dan tingkat produktivitas tim operasional.',
    fields: [
      { key: 'totalJamKerja', label: 'Beban Kerja Tim / Bulan (Jam)', type: 'number', defaultValue: 640, min: 10, step: 10 },
      { key: 'jamEfektifPerOrg', label: 'Jam Kerja Efektif / Karyawan (Jam)', type: 'number', defaultValue: 160, min: 40, step: 10 },
      { key: 'jumlahKaryawan', label: 'Jumlah Karyawan Saat Ini (Orang)', type: 'number', defaultValue: 4, min: 1, step: 1 },
    ],
    challengePrompt: 'Tantangan SDM: Untuk beban 640 jam/bulan dengan jam efektif 160 jam/orang, tentukan kebutuhan FTE optimal.',
    challengeAnswerHint: 'FTE = 640 / 160 = 4 orang.',
    expectedMetricKey: 'fteNeed',
    expectedTarget: 4,
    tolerance: 0.1,
  },
  man: {
    courseId: 'man',
    title: 'Simulasi Anggaran POAC & Efisiensi Operasional',
    subtitle: 'Alokasikan anggaran departemen sesuai fungsi Planning, Organizing, Actuating, Controlling.',
    fields: [
      { key: 'anggaran', label: 'Total Anggaran Proyek (Rp)', type: 'number', defaultValue: 20000000, min: 1000000, step: 500000 },
      { key: 'realisasi', label: 'Realisasi Aktual (Rp)', type: 'number', defaultValue: 18400000, min: 0, step: 500000 },
      { key: 'outputPct', label: 'Pencapaian Target KPI (%)', type: 'number', defaultValue: 100, min: 1, max: 150, step: 5 },
    ],
    challengePrompt: 'Tantangan Manajemen: Hitung efisiensi penghematan anggaran saat pagu Rp20.000.000 terealisasi Rp18.400.000 (KPI 100%).',
    challengeAnswerHint: 'Penghematan = Rp1.600.000 (efisiensi 8%).',
    expectedMetricKey: 'hematRp',
    expectedTarget: 1600000,
    tolerance: 1000,
  },
  eth: {
    courseId: 'eth',
    title: 'Audit Etika Bisnis, K3 & Skor Integritas Vendor',
    subtitle: 'Uji bobot kepatuhan tata kelola perusahaan (GCG): transparansi, K3, anti-gratifikasi, dan ketepatan waktu.',
    fields: [
      { key: 'transparansi', label: 'Skor Transparansi Dokumen (0–100)', type: 'number', defaultValue: 90, min: 0, max: 100, step: 5 },
      { key: 'k3', label: 'Skor Kepatuhan K3 Lapangan (0–100)', type: 'number', defaultValue: 90, min: 0, max: 100, step: 5 },
      { key: 'antiSuap', label: 'Skor Anti-Gratifikasi (0–100)', type: 'number', defaultValue: 100, min: 0, max: 100, step: 5 },
    ],
    challengePrompt: 'Tantangan Etika: Capai indeks GCG minimal 92 dengan skor Anti-Gratifikasi 100 dan K3 minimal 90.',
    challengeAnswerHint: 'Rata-rata tertimbang >= 92.',
    expectedMetricKey: 'gcgScore',
    expectedTarget: 93,
    tolerance: 1.5,
  },
  civ: {
    courseId: 'civ',
    title: 'Kalkulator TKDN & Kepatuhan Pengadaan Nasional',
    subtitle: 'Hitung Tingkat Komponen Dalam Negeri (TKDN) dan verifikasi syarat kelayakan tender barang/jasa.',
    fields: [
      { key: 'biayaLokal', label: 'Komponen Bahan & Jasa Lokal (Rp)', type: 'number', defaultValue: 75000000, min: 0, step: 1000000 },
      { key: 'biayaImpor', label: 'Komponen Impor (Rp)', type: 'number', defaultValue: 25000000, min: 0, step: 1000000 },
    ],
    challengePrompt: 'Tantangan Kepatuhan: Pastikan rasio TKDN mencapai 75% dengan Komponen Lokal Rp75.000.000 dan Impor Rp25.000.000.',
    challengeAnswerHint: 'TKDN = 75jt / 100jt = 75%.',
    expectedMetricKey: 'tkdnPct',
    expectedTarget: 75,
    tolerance: 0.5,
  },
  pri: {
    courseId: 'pri',
    title: 'Analyzer Efisiensi Arsip & Korespondensi Dinas',
    subtitle: 'Bandingkan waktu temu balik arsip fisik vs e-Arsip berindeks serta validasi nomor surat resmi.',
    fields: [
      { key: 'jumlahSurat', label: 'Jumlah Dokumen / Bulan', type: 'number', defaultValue: 240, min: 10, step: 10 },
      { key: 'menitManual', label: 'Waktu Cari Arsip Fisik / Surat (Menit)', type: 'number', defaultValue: 6, min: 1, step: 1 },
      { key: 'menitDigital', label: 'Waktu Cari e-Arsip / Surat (Menit)', type: 'number', defaultValue: 0.5, min: 0.1, step: 0.1 },
    ],
    challengePrompt: 'Tantangan Perkantoran: Hitung penghematan jam kerja dari digitalisasi 240 dokumen (6 menit -> 0,5 menit).',
    challengeAnswerHint: 'Hemat = 240 × 5,5 menit = 1.320 menit = 22 jam kerja.',
    expectedMetricKey: 'hematJam',
    expectedTarget: 22,
    tolerance: 0.5,
  },
  eng: {
    courseId: 'eng',
    title: 'Business English Quotation & Hospitality Pricing',
    subtitle: 'Susun penawaran harga ekspor/hospitality lengkap dengan Service Charge 10%, Pajak 11%, dan kurs IDR.',
    fields: [
      { key: 'usdBase', label: 'Base Price per Unit (USD)', type: 'number', defaultValue: 100, min: 1, step: 5 },
      { key: 'qty', label: 'Order Quantity (Units)', type: 'number', defaultValue: 10, min: 1, step: 1 },
      { key: 'kurs', label: 'Exchange Rate (Rp / USD)', type: 'number', defaultValue: 16000, min: 1000, step: 100 },
    ],
    challengePrompt: 'Tantangan Business English: Hitung Subtotal USD untuk 10 unit dengan harga dasar $100 lalu lihat total setelah Service 10% + Tax 11%.',
    challengeAnswerHint: 'Subtotal $1.000 -> +10% service ($1.100) -> +11% tax = $1.221.',
    expectedMetricKey: 'grandUsd',
    expectedTarget: 1221,
    tolerance: 1,
  },
};

const formatRp = (val: number): string => 'Rp' + Math.round(val).toLocaleString('id-ID');

export function computeTerRate(bruto: number, category: string): number {
  if (bruto <= 5400000) return 0;
  if (category === 'C') {
    if (bruto <= 6600000) return 0;
    if (bruto <= 8950000) return 0.0125;
    if (bruto <= 12500000) return 0.025;
    if (bruto <= 18000000) return 0.06;
    return 0.10;
  }
  if (category === 'B') {
    if (bruto <= 6200000) return 0;
    if (bruto <= 8500000) return 0.0125;
    if (bruto <= 11600000) return 0.0225;
    if (bruto <= 16500000) return 0.055;
    return 0.095;
  }
  // Kategori A
  if (bruto <= 5950000) return 0.0025;
  if (bruto <= 7500000) return 0.0125;
  if (bruto <= 9650000) return 0.0175;
  if (bruto <= 12000000) return 0.03;
  if (bruto <= 16900000) return 0.06;
  return 0.09;
}

const SAMPLE_PRODUK = [
  { id: 1, nama: 'Keripik Tempe Malang', kategori: 'Snack', harga: 18000, stok: 12 },
  { id: 2, nama: 'Kopi Arabika Arjuno', kategori: 'Minuman', harga: 45000, stok: 8 },
  { id: 3, nama: 'Tas Kanvas Vokasi', kategori: 'Merch', harga: 65000, stok: 34 },
  { id: 4, nama: 'Sari Apel Batu 330ml', kategori: 'Minuman', harga: 12000, stok: 15 },
];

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
      const bruto = Math.max(0, num('bruto', 8500000));
      const ptkp = str('ptkp', 'A');
      const hargaJual = Math.max(0, num('hargaJual', 12000000));
      const terRate = computeTerRate(bruto, ptkp);
      const pph21 = Math.round(bruto * terRate);
      const dppLain = Math.round((11 / 12) * hargaJual);
      const ppn12 = Math.round(0.12 * dppLain);
      result = {
        summary: `Tarif TER ${ptkp}: ${(terRate * 100).toFixed(2)}% | PPN 12% DPP 11/12 = ${formatRp(ppn12)}`,
        metrics: { terPct: terRate * 100, pph21, dppLain, ppn12 },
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
      const gaji = Math.max(0, num('gajiPokok', 5190000));
      const jam = Math.max(0, num('jamLembur', 4));
      const tunj = Math.max(0, num('tunjangan', 500000));
      const upahJam = gaji / 173;
      const mult = jam <= 0 ? 0 : 1.5 + Math.max(0, jam - 1) * 2;
      const upahLembur = Math.round(mult * upahJam);
      const bruto = gaji + tunj + upahLembur;
      const potBpjs = Math.round(gaji * 0.01 + gaji * 0.02);
      const thp = bruto - potBpjs;
      result = {
        summary: `Upah Lembur: ${formatRp(upahLembur)} | Take-Home Pay: ${formatRp(thp)}`,
        metrics: { upahJam, upahLembur, potBpjs, thp },
        lines: [
          { label: 'Upah Sejam (1/173 × Gaji Pokok)', value: formatRp(upahJam) },
          { label: `Total Upah Lembur (${jam} jam)`, value: formatRp(upahLembur), highlight: true },
          { label: 'Potongan BPJS Kes (1%) + JHT (2%)', value: `-${formatRp(potBpjs)}` },
          { label: 'Take-Home Pay Bersih', value: formatRp(thp), highlight: true },
        ],
      };
      break;
    }
    case 'web': {
      const q = str('query', 'SELECT nama, harga FROM produk WHERE stok < 20');
      const minH = Math.max(0, num('minMargin', 15000));
      let matched = SAMPLE_PRODUK.filter((r) => r.harga >= minH);
      let desc = '';
      if (q.indexOf('stok < 20') > -1) {
        matched = matched.filter((r) => r.stok < 20);
        desc = matched.map((r) => `${r.nama} (stok ${r.stok}, ${formatRp(r.harga)})`).join(' · ') || '0 baris';
      } else if (q.indexOf('GROUP BY') > -1) {
        desc = 'Snack (1), Minuman (2), Merch (1) — agregasi tanpa duplikasi 3NF';
      } else {
        matched = SAMPLE_PRODUK.slice(0, 3);
        desc = 'ORD-101 LUNAS (Rp180rb) · ORD-102 LUNAS (Rp90rb) · ORD-104 LUNAS (Rp130rb)';
      }
      result = {
        summary: `${matched.length} baris hasil kueri ditemukan.`,
        metrics: { rowCount: matched.length },
        lines: [
          { label: 'Kueri Dieksekusi', value: q },
          { label: 'Jumlah Baris Cocok', value: `${matched.length} baris`, highlight: true },
          { label: 'Pratinjau Hasil', value: desc },
        ],
      };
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
      const rop = Math.ceil(daily * lead + daily * 2); // safety stock 2 hari
      const eoq = Math.round(Math.sqrt((2 * daily * 360 * 50000) / Math.max(500, vc * 0.2)));
      result = {
        summary: `BEP: ${bepUnit} unit | ROP (termasuk safety stock 2 hari): ${rop} unit`,
        metrics: { bepUnit, rop, eoq, marginPct: (margin / p) * 100 },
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
      const fteNeed = Number((jamTotal / jamOrg).toFixed(2));
      const utilPct = Math.round((fteNeed / head) * 100);
      result = {
        summary: `Kebutuhan FTE: ${fteNeed} orang | Utilisasi Tim: ${utilPct}%`,
        metrics: { fteNeed, utilPct },
        lines: [
          { label: 'Kebutuhan Karyawan (FTE)', value: `${fteNeed} orang`, highlight: true },
          { label: 'Tingkat Beban Kerja Tim Saat Ini', value: `${utilPct}%`, highlight: true },
          {
            label: 'Rekomendasi Manajerial',
            value: utilPct > 110 ? 'Perlu tambah SDM / lembur terencana' : utilPct < 75 ? 'Kapasitas longgar, rotasi proyek baru' : 'Beban kerja seimbang & ideal',
          },
        ],
      };
      break;
    }
    case 'man': {
      const pagu = Math.max(1, num('anggaran', 20000000));
      const real = Math.max(0, num('realisasi', 18400000));
      const kpi = Math.max(1, num('outputPct', 100));
      const hematRp = pagu - real;
      const effPct = Number(((hematRp / pagu) * 100).toFixed(1));
      result = {
        summary: `Selisih Anggaran: ${formatRp(hematRp)} (${effPct}%) · KPI ${kpi}%`,
        metrics: { hematRp, effPct, kpi },
        lines: [
          { label: 'Selisih / Efisiensi Anggaran', value: `${formatRp(hematRp)} (${effPct}%)`, highlight: true },
          { label: 'Capaian Output KPI', value: `${kpi}%` },
          { label: 'Status Controlling POAC', value: hematRp >= 0 && kpi >= 90 ? 'Efektif & Efisien' : 'Perlu Evaluasi Anggaran' },
        ],
      };
      break;
    }
    case 'eth': {
      const t = Math.max(0, Math.min(100, num('transparansi', 90)));
      const k3 = Math.max(0, Math.min(100, num('k3', 90)));
      const as = Math.max(0, Math.min(100, num('antiSuap', 100)));
      const gcgScore = Math.round(t * 0.3 + k3 * 0.35 + as * 0.35);
      result = {
        summary: `Skor Indeks GCG & Etika Bisnis: ${gcgScore}/100`,
        metrics: { gcgScore },
        lines: [
          { label: 'Skor GCG & Kepatuhan Etika', value: `${gcgScore}/100`, highlight: true },
          { label: 'Predikat Integritas Vendor', value: gcgScore >= 85 ? 'Layak Bermitra (Gold GCG)' : 'Wajib Pembinaan SOP' },
        ],
      };
      break;
    }
    case 'civ': {
      const lokal = Math.max(0, num('biayaLokal', 75000000));
      const impor = Math.max(0, num('biayaImpor', 25000000));
      const tot = Math.max(1, lokal + impor);
      const tkdnPct = Number(((lokal / tot) * 100).toFixed(1));
      result = {
        summary: `Nilai TKDN: ${tkdnPct}% (${tkdnPct >= 40 ? 'Memenuhi Prioritas PDN' : 'Di bawah ambang 40%'})`,
        metrics: { tkdnPct, totalNilai: tot },
        lines: [
          { label: 'Persentase TKDN', value: `${tkdnPct}%`, highlight: true },
          { label: 'Total Nilai Kontrak', value: formatRp(tot) },
          { label: 'Status Preferensi PDN', value: tkdnPct >= 40 ? '✅ Prioritas Pengadaan Nasional' : '⚠️ Perlu Substitusi Komponen Lokal' },
        ],
      };
      break;
    }
    case 'pri': {
      const jml = Math.max(1, num('jumlahSurat', 240));
      const mMan = Math.max(0.5, num('menitManual', 6));
      const mDig = Math.max(0.1, num('menitDigital', 0.5));
      const hematMenit = Math.max(0, (mMan - mDig) * jml);
      const hematJam = Number((hematMenit / 60).toFixed(1));
      result = {
        summary: `Efisiensi e-Arsip: Hemat ${hematJam} jam kerja/bulan (${Math.round(hematMenit)} menit)`,
        metrics: { hematJam, hematMenit },
        lines: [
          { label: 'Waktu Hemat per Bulan', value: `${hematJam} jam (${Math.round(hematMenit)} menit)`, highlight: true },
          { label: 'Rasio Percepatan Temu Balik', value: `${(mMan / mDig).toFixed(1)}× lebih cepat` },
        ],
      };
      break;
    }
    case 'eng': {
      const usd = Math.max(1, num('usdBase', 100));
      const qty = Math.max(1, num('qty', 10));
      const kurs = Math.max(1000, num('kurs', 16000));
      const subUsd = usd * qty;
      const afterSvc = subUsd * 1.1;
      const grandUsd = Number((afterSvc * 1.11).toFixed(2));
      const grandIdr = Math.round(grandUsd * kurs);
      result = {
        summary: `Total Quotation: $${grandUsd.toLocaleString('en-US')} (${formatRp(grandIdr)})`,
        metrics: { subUsd, grandUsd, grandIdr },
        lines: [
          { label: 'Subtotal (Base × Qty)', value: `$${subUsd.toLocaleString('en-US')}` },
          { label: 'Service Charge (10%) + Tax (11%)', value: `$${(grandUsd - subUsd).toFixed(2)}` },
          { label: 'Grand Total (USD)', value: `$${grandUsd.toLocaleString('en-US')}`, highlight: true },
          { label: 'Equivalen Rupiah', value: formatRp(grandIdr) },
        ],
      };
      break;
    }
  }

  const def = COURSE_SIMULATORS[courseId];
  const metricVal = result.metrics[def.expectedMetricKey];
  if (typeof metricVal === 'number' && Math.abs(metricVal - def.expectedTarget) <= def.tolerance) {
    result.challengeSolved = true;
  }
  return result;
}

/* ---------- Skill-Based Mini-Game Physics & Scoring ---------- */

export interface RingTossPeg {
  id: number;
  x: number; // normalized 0..1
  y: number; // normalized 0..1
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
  const landY = 0.85 - (pwr / 100) * 0.65; // higher power throws farther up the board (lower y)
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
  fishPos: number; // 0..1
  barPos: number; // 0..1
  barVel: number;
  progress: number; // 0..100
  tension: number; // 0..100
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

  // Fish smooth oscillation + periodic flip
  s.fishPos += s.fishDir * (0.28 + Math.sin(s.timer * 3.1) * 0.12) * cDt;
  if (s.fishPos > 0.88) {
    s.fishPos = 0.88;
    s.fishDir = -1;
  } else if (s.fishPos < 0.12) {
    s.fishPos = 0.12;
    s.fishDir = 1;
  }

  // Catch zone bar gravity vs reel lift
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
  x: number; // -1..1 normalized pond area
  y: number; // -1..1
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
  throttle: number, // -1..1
  steer: number, // -1..1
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
  // Ideal release angle ~52 deg, ideal power ~64%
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
  aimXNorm: number, // -1 (left) .. +1 (right)
  aimYNorm: number, // 0 (ground) .. 1 (top bar)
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
