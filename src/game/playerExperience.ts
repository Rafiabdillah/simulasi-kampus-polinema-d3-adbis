/**
 * Pengalaman Pengguna Pemula, Glosarium Ringkas & Perayaan Mikro Kampus Quest.
 * Murni TypeScript tanpa side-effect DOM sehingga mudah diuji unit-test.
 */

export interface GlossaryEntry {
  term: string;
  fullName: string;
  shortExplain: string;
  example: string;
  category: 'belajar' | 'keuangan' | 'pemasaran' | 'operasional' | 'digital' | 'legal';
}

export const TERM_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'SRS',
    fullName: 'Spaced Repetition System',
    shortExplain: 'Jadwal ulang belajar otomatis: kartu yang sulit muncul lebih cepat, yang mantap dijeda lebih lama.',
    example: 'Kartu "Ulang" kembali dalam 1 hari, kartu "Mantap" dijeda 4 hari.',
    category: 'belajar',
  },
  {
    term: 'Active Recall',
    fullName: 'Pengingat Aktif',
    shortExplain: 'Cara belajar dengan menebak jawaban dari ingatan dulu sebelum membuka pembahasan.',
    example: 'Tutup jawaban flashcard, ucapkan rumus di kepala, lalu buka untuk mengecek.',
    category: 'belajar',
  },
  {
    term: 'BMC',
    fullName: 'Business Model Canvas',
    shortExplain: 'Peta satu halaman berisi 9 blok untuk melihat siapa pembeli, nilai produk, cara jual, dan biayanya.',
    example: 'Kopi Vokasi Express memetakan segmen mahasiswa + kanal booth BIZHUB.',
    category: 'pemasaran',
  },
  {
    term: 'HPP',
    fullName: 'Harga Pokok Penjualan / Produksi',
    shortExplain: 'Total biaya langsung untuk membuat atau menyiapkan 1 unit barang sebelum dijual.',
    example: 'Bahan kopi + susu + cup = Rp7.500/cup.',
    category: 'keuangan',
  },
  {
    term: 'BEP',
    fullName: 'Break-Even Point (Titik Impas)',
    shortExplain: 'Jumlah minimal unit terjual agar usaha tidak untung dan tidak rugi.',
    example: 'Biaya tetap Rp150.000 ÷ margin Rp7.500/cup = 20 cup.',
    category: 'keuangan',
  },
  {
    term: 'ROAS',
    fullName: 'Return on Ad Spend',
    shortExplain: 'Berapa rupiah penjualan yang didapat dari setiap Rp1 biaya iklan.',
    example: 'Iklan Rp100.000 menghasilkan omzet Rp400.000 berarti ROAS 4x.',
    category: 'pemasaran',
  },
  {
    term: 'CAC',
    fullName: 'Customer Acquisition Cost',
    shortExplain: 'Rata-rata biaya promosi untuk mendatangkan 1 pembeli baru.',
    example: 'Biaya promo Rp50.000 dapat 10 pembeli baru berarti CAC Rp5.000.',
    category: 'pemasaran',
  },
  {
    term: 'LTV',
    fullName: 'Lifetime Value',
    shortExplain: 'Total nilai keuntungan dari satu pelanggan selama ia terus berbelanja ulang.',
    example: 'Idealnya LTV minimal 3 kali lipat dari CAC.',
    category: 'pemasaran',
  },
  {
    term: 'EOQ',
    fullName: 'Economic Order Quantity',
    shortExplain: 'Jumlah kulakan paling hemat agar biaya pesan dan biaya simpan gudang seimbang.',
    example: 'Tidak terlalu sedikit (sering ongkir) dan tidak menumpuk di rak.',
    category: 'operasional',
  },
  {
    term: 'ROP',
    fullName: 'Reorder Point',
    shortExplain: 'Batas sisa stok di mana kamu harus segera pesan ulang sebelum barang habis.',
    example: 'Pesan ulang biji kopi saat stok tinggal 15 pack.',
    category: 'operasional',
  },
  {
    term: 'FEFO',
    fullName: 'First Expired, First Out',
    shortExplain: 'Aturan menata barang agar stok yang paling cepat kedaluwarsa dijual lebih dulu.',
    example: 'Susu segar tanggal dekat ditaruh di barisan paling depan rak.',
    category: 'operasional',
  },
  {
    term: 'SOP',
    fullName: 'Standard Operating Procedure',
    shortExplain: 'Langkah kerja baku tertulis agar kualitas layanan tetap sama meski dikerjakan orang berbeda.',
    example: 'Takaran sirup, suhu seduh, dan sapaan kasir yang seragam.',
    category: 'operasional',
  },
  {
    term: 'NIB',
    fullName: 'Nomor Induk Berusaha',
    shortExplain: 'Identitas resmi usaha yang diterbitkan lewat sistem perizinan OSS pemerintah.',
    example: 'Wajib untuk membuka rekening bisnis dan mengikuti pengadaan kampus.',
    category: 'legal',
  },
  {
    term: 'PPh Final',
    fullName: 'Pajak Penghasilan Final UMKM',
    shortExplain: 'Tarif pajak ringan 0,5% dari omzet bruto untuk UMKM yang memenuhi ketentuan PP 55/2022.',
    example: 'Omzet shift Rp200.000 → PPh Final Rp1.000.',
    category: 'keuangan',
  },
  {
    term: 'PPN',
    fullName: 'Pajak Pertambahan Nilai',
    shortExplain: 'Pajak atas konsumsi barang/jasa yang dibebankan pada transaksi pembeli oleh Pengusaha Kena Pajak.',
    example: 'Tercantum jelas pada faktur pajak transaksi ritel besar.',
    category: 'keuangan',
  },
  {
    term: 'BLUF',
    fullName: 'Bottom Line Up Front',
    shortExplain: 'Gaya menulis laporan dengan menaruh kesimpulan & rekomendasi utama di paragraf pertama.',
    example: 'Atasan langsung tahu keputusan penting dalam 10 detik pertama.',
    category: 'belajar',
  },
  {
    term: 'ERD',
    fullName: 'Entity Relationship Diagram',
    shortExplain: 'Bagan hubungan antar tabel data (misal: Pelanggan, Produk, Transaksi) sebelum membuat database.',
    example: '1 Pelanggan bisa memiliki banyak Nota Penjualan.',
    category: 'digital',
  },
  {
    term: 'SQL',
    fullName: 'Structured Query Language',
    shortExplain: 'Bahasa standar untuk mencari, menambah, mengubah, dan merangkum data di database.',
    example: 'SELECT * FROM produk WHERE stok < 10;',
    category: 'digital',
  },
  {
    term: 'RBAC',
    fullName: 'Role-Based Access Control',
    shortExplain: 'Pengaturan hak akses aplikasi berdasarkan jabatan pengguna agar data aman.',
    example: 'Kasir hanya bisa input nota, manajer bisa melihat laporan laba.',
    category: 'digital',
  },
  {
    term: 'CPI',
    fullName: 'Cost Performance Index',
    shortExplain: 'Rasio efisiensi anggaran proyek; nilai >= 1 berarti biaya masih sesuai atau lebih hemat dari rencana.',
    example: 'CPI 1,08 berarti proyek hemat 8% dari anggaran awal.',
    category: 'operasional',
  },
  {
    term: 'SPI',
    fullName: 'Schedule Performance Index',
    shortExplain: 'Rasio ketepatan waktu proyek; nilai >= 1 berarti progres berjalan tepat waktu atau lebih cepat.',
    example: 'SPI 0,90 artinya jadwal mundur sekitar 10% dan perlu percepatan.',
    category: 'operasional',
  },
  {
    term: 'NPV',
    fullName: 'Net Present Value',
    shortExplain: 'Selisih nilai uang kas masuk masa depan (disesuaikan nilai sekarang) dikurangi modal awal investasi.',
    example: 'NPV positif berarti investasi layak dijalankan.',
    category: 'keuangan',
  },
  {
    term: 'IRR',
    fullName: 'Internal Rate of Return',
    shortExplain: 'Tingkat imbal hasil tahunan dari sebuah investasi; layak jika lebih besar dari biaya modal.',
    example: 'IRR 22% > bunga modal 10% berarti menarik untuk dieksekusi.',
    category: 'keuangan',
  },
  {
    term: 'ESG',
    fullName: 'Environmental, Social & Governance',
    shortExplain: 'Ukuran keberlanjutan usaha dari sisi lingkungan, dampak sosial, dan tata kelola yang jujur.',
    example: 'Mengurangi sampah plastik sekali pakai di booth BIZHUB.',
    category: 'legal',
  },
];

export function lookupGlossaryTerm(term: string): GlossaryEntry | null {
  const clean = String(term || '').trim().toLowerCase();
  if (!clean) return null;
  return TERM_GLOSSARY.find((g) => g.term.toLowerCase() === clean) || null;
}

export function findGlossaryTermsInText(text: string, limit = 4): GlossaryEntry[] {
  const src = String(text || '');
  if (!src) return [];
  const lower = src.toLowerCase();
  const hits: GlossaryEntry[] = [];
  for (const entry of TERM_GLOSSARY) {
    const t = entry.term.toLowerCase();
    const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    if (re.test(lower)) {
      hits.push(entry);
      if (hits.length >= limit) break;
    }
  }
  return hits;
}

export interface StarterStep {
  id: 'krs' | 'learn' | 'venture';
  title: string;
  desc: string;
  actionLabel: string;
  done: boolean;
}

export interface StarterJourneyState {
  steps: StarterStep[];
  completedCount: number;
  totalCount: number;
  progressPct: number;
  allDone: boolean;
  nextStep: StarterStep | null;
}

export function computeStarterJourney(params: {
  krsCount: number;
  totalCardsMastered: number;
  totalStars: number;
  shiftsRun: number;
}): StarterJourneyState {
  const krsDone = (Number(params.krsCount) || 0) > 0;
  const learnDone = (Number(params.totalCardsMastered) || 0) > 0 || (Number(params.totalStars) || 0) > 0;
  const ventureDone = (Number(params.shiftsRun) || 0) > 0;

  const steps: StarterStep[] = [
    {
      id: 'krs',
      title: 'Ambil KRS Semester',
      desc: 'Pilih mata kuliah pertamamu agar jadwal & misi kelas aktif.',
      actionLabel: 'Isi KRS',
      done: krsDone,
    },
    {
      id: 'learn',
      title: 'Kuasai 1 Konsep Pertama',
      desc: 'Selesaikan 1 kartu Active Recall di Studio Belajar atau masuk kelas 3D.',
      actionLabel: 'Buka Studio',
      done: learnDone,
    },
    {
      id: 'venture',
      title: 'Jalankan 1 Shift Usaha BIZHUB',
      desc: 'Uji ilmu kelas ke penjualan nyata, HPP, dan laba di booth.',
      actionLabel: 'Buka Usaha',
      done: ventureDone,
    },
  ];

  const completedCount = steps.filter((s) => s.done).length;
  const nextStep = steps.find((s) => !s.done) || null;
  return {
    steps,
    completedCount,
    totalCount: steps.length,
    progressPct: Math.round((completedCount / steps.length) * 100),
    allDone: completedCount === steps.length,
    nextStep,
  };
}

export function getRecallMilestoneMessage(params: {
  prevMasteredTotal: number;
  newMasteredTotal: number;
  streak: number;
}): { celebrate: boolean; title: string; detail: string } {
  const prev = Math.max(0, Math.round(params.prevMasteredTotal || 0));
  const next = Math.max(0, Math.round(params.newMasteredTotal || 0));
  const streak = Math.max(0, Math.round(params.streak || 0));

  if (prev === 0 && next >= 1) {
    return {
      celebrate: true,
      title: 'Konsep Pertama Dikuasai',
      detail: 'Langkah bagus! Kartu ini dijadwalkan ulang otomatis agar melekat lama.',
    };
  }
  if (next > prev && (next === 5 || next === 10 || next === 25)) {
    return {
      celebrate: true,
      title: `${next} Kartu Dikuasai`,
      detail: 'Ritme belajarmu makin konsisten. Coba terapkan konsepnya di Gedung Bisnis.',
    };
  }
  if (streak === 3 || streak === 5 || streak === 10) {
    return {
      celebrate: true,
      title: `Streak Belajar x${streak}`,
      detail: 'Ingatan aktifmu sedang tajam—lanjutkan ke kelas atau simulator untuk bonus bintang!',
    };
  }
  return { celebrate: false, title: '', detail: '' };
}
