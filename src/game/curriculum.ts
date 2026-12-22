/**
 * 8-Step Guided Mastery Curriculum, Mistake Diagnostics, Active Recall &
 * Spaced Repetition Engine across all 12 Polinema courses + Open-World destinations.
 */

export interface DrillItem {
  level: 'dasar' | 'menengah' | 'mahir';
  question: string;
  options: [string, string, string, string];
  correctIdx: number;
  mistakeReasons: [string, string, string, string];
  hint: string;
  principle: string;
}

export interface RecallCard {
  prompt: string;
  revealAnswer: string;
  memoryHook: string;
  speechText?: string;
  speechLang?: string;
}

export interface CoursePedagogyModule {
  courseId: string;
  worldLocationLabel: string;
  worldActionHint: string;
  step1ConceptIntro: string;
  step2SimpleExplain: string;
  step3RealCase: string;
  cheatSheet?: string[];
  visualFlow?: Array<{ title: string; detail: string; metric?: string }>;
  step4HandsOn: {
    prompt: string;
    placeholder: string;
    expectedExact?: string[];
    expectedNumeric?: number;
    tolerance?: number;
    successExplain: string;
    wrongDiagnostic: string;
  };
  step5Drills: DrillItem[];
  step6ActiveRecall: RecallCard[];
}

export interface TopicSrsEntry {
  courseId: string;
  attempts: number;
  correct: number;
  streak: number;
  intervalDays: number;
  ease: number;
  weakScore: number;
  lastReviewedWeek: number;
}

export type PedagogyState = Record<string, TopicSrsEntry>;

export interface Step8WorldLinkStatus {
  courseId: string;
  regionName: string;
  x: number;
  z: number;
  completedCount: number;
  totalCount: number;
  items: Array<{ label: string; done: boolean }>;
  nextActionHint: string;
}

export const COURSE_WORLD_LINKS: Record<
  string,
  {
    regionName: string;
    x: number;
    z: number;
    stamps: Array<{ id: string; label: string }>;
    quests: Array<{ id: string; label: string }>;
  }
> = {
  eng: {
    regionName: 'Pantai Tropis & Kafe Pesisir',
    x: 0,
    z: 464,
    stamps: [
      { id: 'pantai', label: 'Kunjungi Pantai Tropis Selatan' },
      { id: 'grapol', label: 'Kunjungi Graha Polinema' },
    ],
    quests: [{ id: 'sq_pantai_ecotour', label: 'Tuntaskan Misi Layanan Wisata Pantai' }],
  },
  sdm: {
    regionName: 'Pegunungan Arjuno & Gedung AA',
    x: 0,
    z: -429,
    stamps: [
      { id: 'pegunungan', label: 'Kunjungi Pegunungan Arjuno Outbound' },
      { id: 'aa', label: 'Kunjungi Gedung AA / BAAK' },
    ],
    quests: [{ id: 'sq_gunung_event', label: 'Tuntaskan Misi Koordinasi Tim Alam' }],
  },
  man: {
    regionName: 'Mal Dinoyo & Pasar Tradisional',
    x: 376,
    z: -268,
    stamps: [
      { id: 'mall_pasar', label: 'Kunjungi Mal Dinoyo & Pasar' },
      { id: 'kantin', label: 'Kunjungi Kantin & Kopma' },
    ],
    quests: [{ id: 'sq_mall_ritel', label: 'Tuntaskan Misi Transaksi Mal Dinoyo' }],
  },
  eth: {
    regionName: 'Polinema Safari Zoo & Danau Ekosistem',
    x: 324,
    z: 289,
    stamps: [
      { id: 'zoo', label: 'Kunjungi Polinema Safari Zoo' },
      { id: 'danau', label: 'Kunjungi Danau Ekosistem Polinema' },
    ],
    quests: [{ id: 'sq_zoo_konservasi', label: 'Tuntaskan Misi Etika Konservasi Satwa' }],
  },
  pri: {
    regionName: 'Student Center, Gazebo & Kantin',
    x: 97,
    z: 42,
    stamps: [
      { id: 'kafe', label: 'Kunjungi Student Center & Kafe Timur' },
      { id: 'dosen_lounge', label: 'Kunjungi Ruang Dosen & Konsultasi' },
    ],
    quests: [{ id: 'sq_kantin_audit', label: 'Tuntaskan Misi Audit & Komunikasi Kopma' }],
  },
  mkt: {
    regionName: 'Pasar Malam Raya & Gedung BIZHUB',
    x: -324,
    z: 289,
    stamps: [
      { id: 'pasar_malam', label: 'Kunjungi Pasar Malam Raya Malang' },
      { id: 'inkubator', label: 'Kunjungi Gedung BIZHUB Inkubator' },
    ],
    quests: [{ id: 'sq_pasar_malam_profit', label: 'Tuntaskan Misi Promosi & Laba Stan Malam' }],
  },
  lap: {
    regionName: 'Pasar Malam & Graha Pustaka',
    x: -42,
    z: -91,
    stamps: [
      { id: 'perpus', label: 'Kunjungi Graha Pustaka Pusat' },
      { id: 'kantin', label: 'Audit Harian Kantin & Kopma' },
    ],
    quests: [{ id: 'sq_pasar_malam_profit', label: 'Tuntaskan Misi Pembukuan UMKM' }],
  },
  web: {
    regionName: 'Museum Sejarah & Lab Blok AE',
    x: -376,
    z: -268,
    stamps: [
      { id: 'museum', label: 'Kunjungi Museum Sejarah & Sains' },
      { id: 'kelas', label: 'Masuk Ruang Kelas / Lab AE 3D' },
    ],
    quests: [{ id: 'sq_museum_riset', label: 'Tuntaskan Misi Arsip & Data Museum' }],
  },
  tax: {
    regionName: 'Mal Dinoyo, BIZHUB & Blok AE',
    x: 376,
    z: -268,
    stamps: [
      { id: 'mall_pasar', label: 'Kunjungi Mal Dinoyo (Cek Faktur/PPN)' },
      { id: 'inkubator', label: 'Kunjungi Inkubator UMKM BIZHUB' },
    ],
    quests: [{ id: 'sq_mall_ritel', label: 'Tuntaskan Misi Kepatuhan Pajak Ritel' }],
  },
  evt: {
    regionName: 'Graha Polinema & Pegunungan Arjuno',
    x: -48,
    z: 25,
    stamps: [
      { id: 'grapol', label: 'Kunjungi Graha Polinema (Venue MICE)' },
      { id: 'pegunungan', label: 'Kunjungi Taman Rekreasi Pegunungan' },
    ],
    quests: [{ id: 'sq_gunung_event', label: 'Tuntaskan Misi Manajemen Event Outdoor' }],
  },
  civ: {
    regionName: 'Museum Sejarah & Gedung AA',
    x: -376,
    z: -268,
    stamps: [
      { id: 'museum', label: 'Kunjungi Museum Sejarah Nusantara' },
      { id: 'gerbang', label: 'Kunjungi Gerbang Utama Polinema' },
    ],
    quests: [{ id: 'sq_museum_riset', label: 'Tuntaskan Misi Sejarah & Tata Kelola' }],
  },
  rit: {
    regionName: 'Mal Dinoyo, Kopma & BIZHUB',
    x: 376,
    z: -268,
    stamps: [
      { id: 'mall_pasar', label: 'Kunjungi Mal Dinoyo & Pasar Tradisional' },
      { id: 'kantin', label: 'Kunjungi Kantin & Kopma Polinema' },
    ],
    quests: [{ id: 'sq_mall_ritel', label: 'Tuntaskan Misi Strategi Ritel & FEFO' }],
  },
};

export function evaluateStep8WorldLink(
  courseId: string,
  worldState?: { questsDone?: string[]; simChallenges?: string[] | Record<string, boolean> } | null,
  stamps?: string[] | null,
): Step8WorldLinkStatus {
  const link = COURSE_WORLD_LINKS[courseId] || COURSE_WORLD_LINKS.tax;
  const stList = Array.isArray(stamps) ? stamps : [];
  const qList = Array.isArray(worldState?.questsDone) ? worldState.questsDone : [];
  const simRaw = worldState?.simChallenges;
  const simDone = Array.isArray(simRaw)
    ? simRaw.includes(courseId)
    : !!(simRaw && typeof simRaw === 'object' && (simRaw as Record<string, boolean>)[courseId]);

  const items: Array<{ label: string; done: boolean }> = [
    ...link.stamps.map((s) => ({ label: s.label, done: stList.includes(s.id) })),
    ...link.quests.map((q) => ({ label: q.label, done: qList.includes(q.id) })),
    { label: `Selesaikan Tantangan Simulator ${courseId.toUpperCase()}`, done: simDone },
  ];
  const completedCount = items.filter((i) => i.done).length;
  const nextUndone = items.find((i) => !i.done);

  return {
    courseId,
    regionName: link.regionName,
    x: link.x,
    z: link.z,
    completedCount,
    totalCount: items.length,
    items,
    nextActionHint: nextUndone
      ? `Target berikutnya: ${nextUndone.label} di sekitar ${link.regionName}.`
      : `Luar biasa! Seluruh integrasi dunia nyata untuk mata kuliah ini sudah tuntas.`,
  };
}

export const COURSE_PEDAGOGY: Record<string, CoursePedagogyModule> = {
  eng: {
    courseId: 'eng',
    worldLocationLabel: 'Pantai Tropis & Gedung Inggris (Blok AB)',
    worldActionHint: 'Praktikkan layanan ramah tamah wisata & korespondensi ekspor di Kafe Pesisir maupun Ruang Kelas Inggris.',
    step1ConceptIntro: 'Business Communication dalam bahasa Inggris menuntut pemilihan register (tingkat keformalan), struktur email komersial (Salutation–Sign-off), etiket telepon, serta istilah kontrak dagang internasional (Incoterms).',
    step2SimpleExplain: 'Bayangkan kamu bertemu Rektor vs teman kos: ke atasan/klien gunakan kalimat halus seperti "Would you mind..." dan tutup surat dengan pasangan tepat: kalau tahu namanya ("Dear Ms. Rina") akhiri "Yours sincerely"; kalau belum tahu ("Dear Sir/Madam") akhiri "Yours faithfully".',
    step3RealCase: 'Kasus Ekspor Pelabuhan Tanjung Perak: Klien Singapura menerima faktur $450 terlalu tinggi, sementara kargo berisiko rusak di kapal. Staf admin mengirim email dengan subject spesifik, klarifikasi sopan, lampiran Credit Note, dan verifikasi syarat FOB vs CIF.',
    step4HandsOn: {
      prompt: 'Negosiasi Bulk Order: Harga komponen $30/unit. Untuk pembelian 200 unit, kamu bernegosiasi diskon 15%. Hitung total tagihan bersih dalam USD (ketik angka saja):',
      placeholder: 'Contoh: 5100',
      expectedNumeric: 5100,
      successExplain: 'Tepat! Harga setelah diskon 15% = $25.5 × 200 unit = $5.100.',
      wrongDiagnostic: 'Cek ulang rumus diskon: Total = Qty × Harga × (1 − 0,15) = 200 × 30 × 0,85. Pastikan tidak lupa mengalikan 200 unit!',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Kamu menulis surat bisnis pembuka "Dear Sir/Madam,". Penutup paling baku adalah…',
        options: ['Yours faithfully,', 'See you soon,', 'Yours sincerely,', 'Best wishes bro,'],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! "Dear Sir/Madam" berpasangan baku dengan "Yours faithfully".',
          'Terlalu santai untuk surat resmi ke pihak yang belum dikenal namanya.',
          '"Yours sincerely" dipakai HANYA jika nama penerima ditulis jelas (mis. Dear Mr. Adi).',
          'Slang "bro" tidak pantas dalam dokumen bisnis resmi.',
        ],
        hint: 'Ingat pasangan: Tidak kenal nama (Sir/Madam) -> Faithfully.',
        principle: 'Korespondensi Inggris: Nama disebut -> Sincerely | Nama anonim -> Faithfully.',
      },
      {
        level: 'menengah',
        question: 'Dalam kontrak ekspor FOB (Free On Board), kapan risiko kehilangan barang berpindah dari penjual ke pembeli?',
        options: [
          'Saat barang keluar dari gudang pabrik penjual',
          'Saat barang melewati pagar/naik ke atas kapal di pelabuhan muat',
          'Saat barang tiba di gudang pembeli di negara tujuan',
          'Setelah pembeli membayar pajak impor',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Itu definisi EXW (Ex Works), bukan FOB.',
          'Tepat! Pada FOB, penjual bertanggung jawab sampai barang dimuat di atas kapal pelabuhan asal.',
          'Itu mendekati DDP/DAP, bukan FOB.',
          'Pajak impor urusan bea cukai pembeli, bukan titik pindah risiko FOB.',
        ],
        hint: 'FOB = Free On "Board" (di atas kapal muat).',
        principle: 'Incoterms FOB memindahkan risiko dan biaya tepat ketika barang dimuat di atas kapal pelabuhan pengirim.',
      },
      {
        level: 'mahir',
        question: 'Klien meminta pembayaran menggunakan Letter of Credit (L/C) Irrevocable dalam transaksi ekspor. Keuntungan utama instrumen ini adalah…',
        options: [
          'Pembeli bisa membatalkan pembayaran sepihak kapan saja tanpa izin bank',
          'Bank penerbit menjamin pembayaran kepada eksportir selama dokumen pengapalan sesuai syarat kontrak',
          'Menghapus seluruh kewajiban kepabeanan negara tujuan',
          'Mengganti dokumen Bill of Lading dengan struk kasir toko',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Itu justru Irrevocable artinya TIDAK dapat dibatalkan sepihak tanpa persetujuan semua pihak.',
          'Tepat! Irrevocable L/C memberikan jaminan pembayaran bank penerbit bila dokumen ekspor sesuai (complying presentation).',
          'L/C mengatur jaminan pembayaran, bukan pembebasan bea cukai.',
          'Bill of Lading tetap wajib sebagai bukti muat kapal dalam pencairan L/C.',
        ],
        hint: 'L/C menjembatani rasa saling percaya eksportir & importir melalui bank.',
        principle: 'Irrevocable Letter of Credit menjamin pelunasan ekspor sepanjang dokumen sesuai syarat L/C.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Apa bedanya penutup email "Yours sincerely" dan "Yours faithfully"?',
        revealAnswer: '"Yours sincerely" dipakai saat nama penerima diketahui (Dear Mr./Ms. X); "Yours faithfully" dipakai saat nama penerima tidak disebut (Dear Sir/Madam).',
        memoryHook: 'S = Specific name (Sincerely) · F = Faceless/Unnamed (Faithfully)',
        speechText: 'Dear Ms. Rina, Yours sincerely. Dear Sir or Madam, Yours faithfully.',
        speechLang: 'en-US',
      },
      {
        prompt: 'Sebutkan kalimat sopan saat manajer sedang rapat ketika menerima telepon klien!',
        revealAnswer: '"He/She is currently in a meeting until 2 PM. May I take a message or arrange a callback?"',
        memoryHook: 'Sebut status → tawarkan pesan / callback.',
        speechText: 'She is currently in a meeting. May I take a message or arrange a callback?',
        speechLang: 'en-US',
      },
      {
        prompt: 'Apa fungsi Commercial Invoice vs Packing List dalam ekspor?',
        revealAnswer: 'Commercial Invoice memuat nilai tagihan/harga transaksi barang; Packing List merinci berat bersih, berat kotor, dimensi, dan jumlah koli kemasan.',
        memoryHook: 'Invoice = Uang/Harga · Packing List = Berat & Kemasan.',
        speechText: 'Please find attached the commercial invoice and packing list for shipment four zero two.',
        speechLang: 'en-US',
      },
      {
        prompt: 'Bandingkan Incoterms FOB dan CIF secara singkat!',
        revealAnswer: 'FOB (Free On Board): penjual tanggung sampai barang naik kapal; CIF (Cost, Insurance, Freight): penjual juga menanggung ongkos kapal & asuransi ke pelabuhan tujuan.',
        memoryHook: 'CIF = FOB + Kapal + Asuransi.',
        speechText: 'We quote three thousand US dollars CIF Singapore port.',
        speechLang: 'en-US',
      },
      {
        prompt: 'Bagaimana membuka presentasi bisnis B2B yang efektif dalam Bahasa Inggris?',
        revealAnswer: 'Greeting & role → Hook data/masalah → Agenda singkat (3 bagian) → Ajak ke inti solusi.',
        memoryHook: 'Greet → Hook → Roadmap → Solution.',
        speechText: 'Good morning everyone. Today I will walk you through our supply chain solution in three brief parts.',
        speechLang: 'en-US',
      },
      {
        prompt: 'Apa isi 3 langkah menanggapi komplain pelanggan pariwisata/hospitality?',
        revealAnswer: 'Empathy & Apology (akui perasaan), Immediate Action (solusi nyata cepat), dan Follow-up assurance.',
        memoryHook: 'Acknowledge → Act → Assure.',
        speechText: 'We sincerely apologize for the delay. Let me arrange a complimentary upgrade right away.',
        speechLang: 'en-US',
      },
    ],
  },
  sdm: {
    courseId: 'sdm',
    worldLocationLabel: 'Gedung SDM & Pegunungan Outbound',
    worldActionHint: 'Hitung lembur PP 35/2021 dan kelola koordinasi tim lapangan saat merancang acara outbound di Pegunungan Arjuno.',
    step1ConceptIntro: 'Administrasi SDM mengelola siklus karyawan dari Job Analysis, kontrak PKWT/PKWTT, Training Needs Analysis (TNA), KPI, hingga kompensasi lembur dan BPJS sesuai PP 35/2021.',
    step2SimpleExplain: 'Upah per jam menurut hukum Indonesia dihitung dengan membagi gaji tetap bulanan dengan angka baku 173. Lembur hari kerja biasa: jam pertama dibayar 1,5× upah sejam, jam ke-2 dan seterusnya 2× upah sejam.',
    step3RealCase: 'Kasus Gudang Logistik Malang: Staf bergaji Rp3.460.000/bulan (upah sejam Rp20.000) lembur 2 jam hari Rabu karena audit stok. Jam ke-1 = 1,5×20rb = Rp30rb, Jam ke-2 = 2×20rb = Rp40rb -> Total Rp70.000 dengan SPL.',
    step4HandsOn: {
      prompt: 'Seorang staf HR berupah sejam Rp25.000 lembur 3 jam di hari kerja biasa. Hitung total upah lemburnya (dalam Rupiah, angka saja):',
      placeholder: 'Contoh: 137500',
      expectedNumeric: 137500,
      successExplain: 'Betul! Jam 1 = 1,5 × 25.000 (37.500) + Jam 2 & 3 = 2 × 2 × 25.000 (100.000) = Rp137.500.',
      wrongDiagnostic: 'Hati-hati! Jam ke-1 pengalinya 1,5× (bukan 1×), sedangkan jam ke-2 dan ke-3 masing-masing 2×. Rumus: (1,5 + 2 + 2) × 25.000 = 5,5 × 25.000.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Pembagi resmi untuk menghitung upah sejam karyawan dari gaji bulanan menurut PP 35/2021 adalah…',
        options: ['160 jam', '173 jam', '200 jam', '150 jam'],
        correctIdx: 1,
        mistakeReasons: [
          '160 jam hanya 4 minggu × 40 jam tanpa memperhitungkan rata-rata 52 minggu/tahun.',
          'Benar! 1/173 × Upah Sebulan adalah pembagi baku nasional di PP 35/2021.',
          'Terlalu besar sehingga mengecilkan hak lembur pekerja secara tidak sah.',
          'Tidak sesuai regulasi ketenagakerjaan Indonesia.',
        ],
        hint: 'Angka baku antara 170 dan 175.',
        principle: 'Upah Sejam = 1/173 × (Gaji Pokok + Tunjangan Tetap).',
      },
      {
        level: 'menengah',
        question: 'Dokumen HRD yang berisi syarat pendidikan minimal, pengalaman, dan keahlian pelamar disebut…',
        options: ['Job Description', 'Job Specification', 'Paklaring', 'Surat Perintah Lembur'],
        correctIdx: 1,
        mistakeReasons: [
          'Job Description memuat tugas & tanggung jawab pekerjaan, bukan syarat orangnya.',
          'Tepat! Job Specification merinci kualifikasi manusia yang dibutuhkan menduduki jabatan.',
          'Paklaring adalah surat keterangan pengalaman kerja saat karyawan keluar.',
          'SPL adalah dokumen otorisasi lembur.',
        ],
        hint: 'Description = isi tugasnya; Spec = syarat orangnya.',
        principle: 'Job Analysis -> Job Description (tugas) + Job Specification (kualifikasi pelamar).',
      },
      {
        level: 'mahir',
        question: 'Rasio Turnover sukarela pada departemen ritel mencapai 40% dalam 6 bulan akibat beban shift tak merata. Langkah evaluasi paling tepat sebelum merekrut ulang adalah…',
        options: [
          'Menghapus seluruh hak cuti tahunan karyawan aktif',
          'Melakukan Exit Interview, Workload Analysis (FTE), dan penyesuaian ulang jadwal shift',
          'Mengganti seluruh karyawan tetap menjadi harian lepas tanpa slip gaji',
          'Membatasi akses karyawan ke tim HRD',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Penghapusan cuti melanggar hukum dan memperburuk turnover.',
          'Tepat! Exit interview + FTE Workload Analysis membongkar akar masalah sebelum rekrutmen ulang.',
          'Pengalihan pekerjaan tetap ke harian lepas berisiko melanggar regulasi PKWT/PKWTT.',
          'Menutup komunikasi justru memperparah ketidakhadiran dan resign.',
        ],
        hint: 'Diagnosis akar masalah berbasis data (Exit Interview + Beban FTE).',
        principle: 'Retensi SDM dimulai dari diagnosis turnover dan keseimbangan beban kerja FTE.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan tarif pengali lembur hari kerja biasa untuk jam ke-1 dan jam ke-2 dst!',
        revealAnswer: 'Jam ke-1 = 1,5× upah sejam; Jam ke-2 dst = 2× upah sejam (dengan Surat Perintah Lembur / SPL).',
        memoryHook: '1,5 di jam pembuka, 2× untuk jam berikutnya!',
      },
      {
        prompt: 'Apa perbedaan PKWT dan PKWTT dalam UU Ketenagakerjaan?',
        revealAnswer: 'PKWT untuk pekerjaan sementara/proyek berbatas waktu dengan uang kompensasi akhir kontrak; PKWTT untuk karyawan tetap berkelanjutan (masa percobaan maks 3 bulan).',
        memoryHook: 'T di PKWT = Tertentu (sementara) · TT = Tidak Tertentu (tetap).',
      },
      {
        prompt: 'Apa isi 3 level Training Needs Analysis (TNA)?',
        revealAnswer: 'Organizational Analysis (visi/target perusahaan), Task Analysis (kompetensi jabatan), dan Person Analysis (gap kinerja individu).',
        memoryHook: 'O-T-P: Organisasi, Tugas, Person.',
      },
      {
        prompt: 'Berapa iuran BPJS Kesehatan & JHT yang ditanggung langsung oleh pekerja?',
        revealAnswer: 'BPJS Kesehatan pekerja = 1% (perusahaan 4%); BPJS JHT pekerja = 2% (perusahaan 3,7%).',
        memoryHook: 'Pekerja potong 1% Kes + 2% JHT = total 3%.',
      },
      {
        prompt: 'Bagaimana rumus dasar menghitung kebutuhan FTE (Full-Time Equivalent)?',
        revealAnswer: 'FTE = Total Jam Beban Kerja per periode ÷ Jam Kerja Efektif 1 karyawan pada periode sama.',
        memoryHook: 'Total Jam Tugas ÷ Kapasitas Jam 1 Orang.',
      },
      {
        prompt: 'Sebutkan 5 komponen KPI dengan prinsip SMART!',
        revealAnswer: 'Specific (spesifik), Measurable (terukur angka), Achievable (realistis), Relevant (sesuai tugas), Time-bound (punya tenggat jelas).',
        memoryHook: 'S-M-A-R-T.',
      },
    ],
  },
  man: {
    courseId: 'man',
    worldLocationLabel: 'Gedung Mandarin & Mal Dinoyo',
    worldActionHint: 'Gunakan salam, angka, dan ungkapan tawar-menawar Mandarin saat menyambut pembeli/turis di Mal & Kafe Pesisir.',
    step1ConceptIntro: 'Bahasa Mandarin Bisnis memadukan penguasaan 4 nada Pinyin agar makna tidak tertukar, salam hormat (Nín hǎo), angka transaksi ritel, dan penyebutan tanggal/jadwal.',
    step2SimpleExplain: 'Dalam Mandarin, susunan tanggal selalu dari terbesar ke terkecil: Tahun (nián) -> Bulan (yuè) -> Tanggal (hào/rì). Untuk menyapa orang yang lebih tua atau tamu VIP, ganti Nǐ hǎo menjadi Nín hǎo.',
    step3RealCase: 'Kasus Gerai Dinoyo: Tamu dari Taipei membeli 3 suvenir seharga "èr shí kuài" (20 yuan/unit) sambil bertanya kapan pengiriman tiba. Staf menjawab jadwal format YYYY-MM-DD Mandarin dengan sopan.',
    step4HandsOn: {
      prompt: 'Terjemahkan frasa Mandarin sopan "Selamat pagi" (Pinyin tanpa tanda nada) untuk menyambut klien rapat:',
      placeholder: 'Contoh: zao shang hao',
      expectedExact: ['zao shang hao', 'zaoshanghao', 'zǎo shàng hǎo'],
      successExplain: 'Xièxie! "Zǎoshang hǎo" (早上好) berarti selamat pagi.',
      wrongDiagnostic: 'Petunjuk: Pagi = zǎoshang, baik = hǎo. Tulis "zao shang hao".',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Untuk memanggil klien VIP atau dosen secara lebih hormat dibandingkan "Nǐ hǎo", gunakan…',
        options: ['Nín hǎo (您好)', 'Zàijiàn (再见)', 'Bú kèqi (不客气)', 'Duōshao qián (多少钱)'],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Nín (您) adalah bentuk hormat dari Nǐ (你).',
          'Zàijiàn artinya sampai jumpa, bukan sapaan pembuka.',
          'Bú kèqi artinya sama-sama / tidak perlu sungkan.',
          'Duōshao qián artinya berapa harganya.',
        ],
        hint: 'Ada tambahan radikal hati (xīn) di bawah Nǐ menjadi Nín.',
        principle: 'Kesantunan Mandarin dimulai dengan kata ganti hormat Nín (您) dan gelar profesi setelah marga.',
      },
      {
        level: 'menengah',
        question: 'Mengapa nada ke-1 (mā 妈 = ibu) dan nada ke-3 (mǎ 马 = kuda) wajib dibedakan saat presentasi lisan Mandarin?',
        options: [
          'Nada hanya hiasan lagu dan tidak mengubah arti kata',
          'Bahasa Mandarin bersifat tonal; perubahan kontur nada mengubah total arti kata meski ejaan Pinyin-nya sama',
          'Nada hanya digunakan dalam penulisan angka tanggal',
          'Semua kata kerja selalu memakai nada netral',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Salah — perbedaan nada justru mengubah makna kosakata secara drastis.',
          'Tepat! Mandarin adalah bahasa tonal dengan 4 nada utama + 1 nada netral.',
          'Angka dan seluruh kosakata Mandarin juga bergantung pada nada.',
          'Kata kerja memiliki nada ke-1 hingga ke-4 tergantung kata.',
        ],
        hint: 'mā (datar) vs má (naik) vs mǎ (turun-naik) vs mà (turun tajam).',
        principle: '4 Nada Pinyin (ˉ ˊ ˇ ˋ) menentukan makna leksikal kata.',
      },
      {
        level: 'mahir',
        question: 'Saat memesan 200 unit produk dengan nilai "liǎng bǎi kuài" per buah, bagaimana penulisan dan arti angka Mandarin yang benar?',
        options: [
          '两百块 (liǎng bǎi kuài) = 200 yuan/RMB per buah',
          '二十块 (èr shí kuài) = 200 yuan per buah',
          '两千块 (liǎng qiān kuài) = 200 yuan per buah',
          '一百块 (yībǎi kuài) = 200 yuan per buah',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Bǎi (百) = ratus, Qiān (千) = ribu, Shí (十) = puluh; 200 biasa disebut liǎng bǎi.',
          'Èr shí = 20, bukan 200.',
          'Liǎng qiān = 2.000, bukan 200.',
          'Yībǎi = 100, bukan 200.',
        ],
        hint: 'Bǎi = ratus · Liǎng dipakai sebelum satuan ratus/ribu.',
        principle: 'Satuan angka bisnis: Shí (10), Bǎi (100), Qiān (1.000), Wàn (10.000).',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan 4 nada dasar dalam Pinyin beserta arah suaranya!',
        revealAnswer: 'Nada 1 datar tinggi (mā), Nada 2 naik (má), Nada 3 turun-lalu-naik (mǎ), Nada 4 turun tegas (mà).',
        memoryHook: 'Datar – Naik – Cekung – Tegas!',
        speechText: 'mā, má, mǎ, mà. Nín hǎo!',
        speechLang: 'zh-CN',
      },
      {
        prompt: 'Bagaimana menanyakan harga dan menawar agar lebih murah dalam Mandarin?',
        revealAnswer: 'Tanya harga: "Zhège duōshao qián?" (这个多少钱？) | Tawar: "Kěyǐ piányi yīdiǎn ma?" (可以便宜一点吗？).',
        memoryHook: 'Duōshao qián (Berapa uang?) · Piányi yīdiǎn (Murah sedikit).',
        speechText: '请问这个多少钱？可以便宜一点吗？',
        speechLang: 'zh-CN',
      },
      {
        prompt: 'Bagaimana urutan penulisan tanggal dan bulan dalam bahasa Mandarin?',
        revealAnswer: 'Dari besar ke kecil: Tahun (nián) → Bulan (yuè) → Tanggal (hào/rì), mis. 11 yuè 28 hào (28 November).',
        memoryHook: 'Besar dulu baru Kecil (Tahun → Bulan → Hari).',
        speechText: '十一月二十八号，早上好。',
        speechLang: 'zh-CN',
      },
      {
        prompt: 'Apa etiket menyerahkan kartu nama (Míngpiàn) kepada tamu Tiongkok?',
        revealAnswer: 'Serahkan dan terima menggunakan DUA TANGAN, baca sekilas dengan hormat, dan jangan langsung dilipat ke saku belakang.',
        memoryHook: 'Dua tangan + baca sejenak.',
        speechText: '您好，这是我的名片。请多关照！',
        speechLang: 'zh-CN',
      },
      {
        prompt: 'Apa perbedaan penggunaan èr (二) dan liǎng (两) untuk angka 2?',
        revealAnswer: 'èr dipakai saat berhitung urut/nomor telepon (1, 2, 3); liǎng dipakai sebelum kata bantu bilangan/satuan jumlah (liǎng gè = 2 buah, liǎng bǎi = 200).',
        memoryHook: 'Hitung/nomor = Èr · Jumlah/satuan = Liǎng.',
        speechText: '两个，两百块，二十号。',
        speechLang: 'zh-CN',
      },
      {
        prompt: 'Ungkapan Mandarin untuk menutup kesepakatan kerja sama dengan ramah?',
        revealAnswer: '"Xièxie nín, hézuò yúkuài!" (谢谢您，合作愉快！) — Terima kasih, senang bekerja sama!',
        memoryHook: 'Xièxie + Hézuò yúkuài (Kerja sama menyenangkan).',
        speechText: '谢谢您，合作愉快！再见！',
        speechLang: 'zh-CN',
      },
    ],
  },
  eth: {
    courseId: 'eth',
    worldLocationLabel: 'Gedung Hukum, Kebun Binatang & Pantai',
    worldActionHint: 'Terapkan etika bisnis, legalitas usaha, dan tanggung jawab lingkungan (CSR/ESG) di Polinema Safari Zoo & Pantai Tropis.',
    step1ConceptIntro: 'Etika dan Hukum Bisnis mengatur tata kelola usaha yang jujur, legalitas kontrak (Pasal 1320 KUHPerdata), perlindungan konsumen, hak kekayaan intelektual (HKI), serta kelestarian ekosistem (CSR/ESG).',
    step2SimpleExplain: 'Suatu kontrak bisnis dianggap SAH secara hukum hanya jika memenuhi 4 syarat Pasal 1320 KUHPerdata: Sepakat, Cakap hukum, Hal tertentu, dan Sebab yang halal. Kalau ada paksaan atau penipuan, kontrak bisa dibatalkan!',
    step3RealCase: 'Kasus Konservasi & Bisnis Wisata: Pengelola wisata alam dilarang membuang limbah plastik ke laut atau membeli satwa tanpa izin konservasi (sebab tidak halal secara hukum & merusak ESG perusahaan).',
    step4HandsOn: {
      prompt: 'Menurut Pasal 1320 KUHPerdata, ada berapa syarat sah suatu perjanjian bisnis? (ketik angka saja):',
      placeholder: 'Contoh: 4',
      expectedNumeric: 4,
      successExplain: 'Tepat! 4 syarat: Sepakat, Cakap, Objek Tertentu, dan Sebab yang Halal.',
      wrongDiagnostic: 'Ingat Pasal 1320 KUHPerdata terdiri dari 2 syarat subjektif (Sepakat & Cakap) + 2 syarat objektif (Hal Tertentu & Sebab Halal) = 4 syarat.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Jika kontrak ditandatangani oleh anak di bawah umur (belum cakap hukum), akibat hukumnya adalah…',
        options: [
          'Batal demi hukum sejak awal tanpa perlu gugatan',
          'Dapat dibatalkan (voidable) melalui pengadilan oleh wali/orang tuanya',
          'Otomatis berlaku ganda',
          'Dianggap hadiah hibah negara',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Batal demi hukum terjadi jika melanggar syarat OBJEKTIF (tidak ada objek/sebab terlarang).',
          'Benar! Cakap hukum adalah syarat SUBJEKTIF sehingga kontraknya "dapat dibatalkan" jika diajukan pembatalan.',
          'Tidak ada aturan kontrak berlaku ganda.',
          'Kontrak bisnis tidak berubah menjadi hibah negara.',
        ],
        hint: 'Syarat Subjektif (Sepakat/Cakap) -> Dapat dibatalkan. Syarat Objektif -> Batal demi hukum.',
        principle: 'Pelanggaran syarat subjektif membuat perjanjian dapat dibatalkan; pelanggaran syarat objektif membuat batal demi hukum.',
      },
      {
        level: 'menengah',
        question: 'Sebuah merek kopi lokal mendaftarkan logo uniknya di DJKI Kemenkumham agar tidak ditiru pesaing. Perlindungan hukum yang diperoleh adalah…',
        options: ['Hak Cipta Lagu', 'Hak Merek (HKI Dagang)', 'Surat Izin Mengemudi', 'Akta Cerai'],
        correctIdx: 1,
        mistakeReasons: [
          'Hak Cipta melindungi karya seni/sastra/software, bukan tanda pembeda barang dagang.',
          'Benar! Merek terdaftar di DJKI melindungi nama dan logo produk secara eksklusif (10 tahun, dapat diperpanjang).',
          'SIM bukan instrumen perlindungan HKI usaha.',
          'Tidak relevan dengan hukum bisnis.',
        ],
        hint: 'Logo & nama pembeda barang/jasa -> Hak Merek.',
        principle: 'HKI Bisnis mencakup Merek (identitas dagang), Paten (invensi teknis), dan Hak Cipta (karya kreatif).',
      },
      {
        level: 'mahir',
        question: 'Vendor menawarkan komisi pribadi 5% agar dimenangkan dalam tender pengadaan kampus. Sesuai prinsip TARIF dalam Good Corporate Governance (GCG), tindakan tepat adalah…',
        options: [
          'Menerima secara tunai agar tidak terlacak rekening koran',
          'Menolak gratifikasi, mendeklarasikan conflict of interest, dan menjaga seleksi objektif',
          'Membocorkan harga penawaran pesaing agar vendor sepupu menang',
          'Mengubah spesifikasi teknis khusus untuk 1 merek tertentu tanpa dasar kebutuhan',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Gratifikasi tender melanggar hukum tindak pidana korupsi & kode etik pengadaan.',
          'Tepat! Prinsip Fairness & Transparency mewajibkan penolakan suap dan deklarasi benturan kepentingan.',
          'Membocorkan harga pesaing merusak keadilan tender.',
          'Spesifikasi mengarah 1 vendor melanggar aturan persaingan sehat.',
        ],
        hint: 'TARIF GCG: Transparency, Accountability, Responsibility, Independency, Fairness.',
        principle: 'Zero-tolerance terhadap gratifikasi dan deklarasi benturan kepentingan menjaga integritas GCG.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan 4 syarat sah perjanjian menurut Pasal 1320 KUHPerdata!',
        revealAnswer: '1) Sepakat mereka yang mengikatkan diri, 2) Kecakapan membuat perikatan, 3) Suatu hal tertentu, 4) Suatu sebab yang halal.',
        memoryHook: 'Se-Ca-Hal-Hal: Sepakat, Cakap, Hal tertentu, Halal.',
      },
      {
        prompt: 'Apa beda akibat hukum pelanggaran syarat Subjektif vs Objektif kontrak?',
        revealAnswer: 'Syarat Subjektif dilanggar → Dapat Dibatalkan (voidable); Syarat Objektif dilanggar → Batal Demi Hukum (null and void).',
        memoryHook: 'Subjektif = Bisa digugat batal · Objektif = Langsung batal dari awal.',
      },
      {
        prompt: 'Sebutkan 5 asas Good Corporate Governance (TARIF)!',
        revealAnswer: 'Transparency (Keterbukaan), Accountability (Akuntabilitas), Responsibility (Pertanggungjawaban), Independency (Kemandirian), Fairness (Kewajaran).',
        memoryHook: 'T-A-R-I-F.',
      },
      {
        prompt: 'Apa itu Wanprestasi dan 4 tahap penanganannya?',
        revealAnswer: 'Wanprestasi = ingkar janji kontrak. Tahap: Dokumentasi bukti → Somasi (teguran tertulis) → Mediasi/Negosiasi → Arbitrase/Pengadilan.',
        memoryHook: 'Bukti → Somasi → Mediasi → Hukum.',
      },
      {
        prompt: 'Apa fungsi NIB (Nomor Induk Berusaha) dalam sistem OSS-RBA?',
        revealAnswer: 'NIB adalah identitas tunggal pelaku usaha (13 digit) sekaligus izin berusaha berbasis tingkat risiko KBLI dan akses BPJS/kepabeanan.',
        memoryHook: 'NIB = KTP resmi perusahaan di OSS.',
      },
      {
        prompt: 'Apa saja 3 pilar ESG dalam tanggung jawab etis perusahaan modern?',
        revealAnswer: 'Environmental (lingkungan & limbah), Social (hak pekerja, K3, masyarakat), dan Governance (tata kelola jujur & antikorupsi).',
        memoryHook: 'E-S-G: Bumi, Manusia, Tata Kelola.',
      },
    ],
  },
  pri: {
    courseId: 'pri',
    worldLocationLabel: 'Gedung Kepribadian & Area Sosial Kampus',
    worldActionHint: 'Bangun reputasi, etika grooming, public speaking, dan kerja sama dengan NPC kampus maupun pengunjung wisata.',
    step1ConceptIntro: 'Pengembangan Kepribadian membentuk citra profesional (grooming & etiket), kecerdasan emosional (EQ), manajemen stres & waktu (Matriks Eisenhower), serta komunikasi asertif.',
    step2SimpleExplain: 'Sikap asertif artinya berani menyampaikan pendapat atau menolak permintaan tidak masuk akal secara tegas namun tetap menghormati orang lain—berada di tengah-tengah antara pasif (selalu mengalah) dan agresif (menyerang).',
    step3RealCase: 'Kasus Kerja Kelompok: Raka menunda bagian laporannya hingga H-1. Komunikasi asertif menggunakan "I-message": "Saya khawatir deadline besok terlewat kalau data belum masuk malam ini; mari kita bagi 2 bagian sekarang."',
    step4HandsOn: {
      prompt: 'Dalam Matriks Eisenhower, tugas yang "Penting tetapi Tidak Mendesak" (seperti belajar jauh hari & olahraga) masuk Kuadran nomor berapa? (1/2/3/4):',
      placeholder: 'Ketik angka 1-4',
      expectedNumeric: 2,
      successExplain: 'Benar! Kuadran II (Penting & Tidak Mendesak) adalah kuadran produktivitas jangka panjang.',
      wrongDiagnostic: 'Kuadran I = Penting & Mendesak (krisis); Kuadran II = Penting & Tidak Mendesak (perencanaan); Kuadran III = Tidak Penting & Mendesak.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Menyampaikan penolakan lembur tidak terduga dengan kalimat tenang, jelas, dan tetap sopan adalah contoh komunikasi…',
        options: ['Pasif', 'Agresif', 'Asertif', 'Manipulatif'],
        correctIdx: 2,
        mistakeReasons: [
          'Pasif berarti memendam keberatan dan selalu mengiyakan meski merugikan diri.',
          'Agresif menyerang atau memarahi pihak lain tanpa empati.',
          'Tepat! Asertif menjaga hak diri sendiri sekaligus menghormati lawan bicara.',
          'Manipulatif menggunakan cara tidak jujur/sindiran terselubung.',
        ],
        hint: 'Tegas tapi tetap santun.',
        principle: 'Komunikasi asertif menyeimbangkan ketegasan tujuan dan rasa hormat.',
      },
      {
        level: 'menengah',
        question: 'Saat wawancara kerja diminta menceritakan pengalaman menyelesaikan krisis tim, urutan jawaban teknik STAR yang benar adalah…',
        options: [
          'Salary – Travel – Allowance – Rest',
          'Situation – Task – Action – Result',
          'Summary – Theory – Argument – Review',
          'Style – Tone – Accent – Rhythm',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Itu komponen kompensasi, bukan metode menjawab wawancara perilaku.',
          'Benar! STAR menceritakan konteks (Situation), peran (Task), tindakan nyata (Action), dan dampak terukur (Result).',
          'Bukan struktur wawancara berbasis kompetensi.',
          'Itu aspek vokal public speaking, bukan teknik STAR.',
        ],
        hint: 'Mulai dari Situasi hingga Hasil terukur.',
        principle: 'Teknik STAR membuktikan kompetensi nyata dengan contoh tindakan & hasil terukur.',
      },
      {
        level: 'mahir',
        question: 'Atasan memberi kritik tajam di rapat karena grafik laporanmu kurang lengkap. Respons berbasis Kecerdasan Emosional (EQ) terbaik adalah…',
        options: [
          'Menyalahkan rekan satu tim di depan semua peserta rapat',
          'Menahan reaksi defensif, mencatat poin perbaikan, mengklarifikasi standar yang diminta, dan menuntaskan revisi tepat waktu',
          'Keluar dari ruang rapat dan membanting berkas',
          'Mengabaikan catatan revisi karena merasa sudah bekerja keras',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Menyalahkan orang lain merusak kepercayaan dan kepemimpinan tim.',
          'Tepat! Pengendalian diri (self-regulation) mengubah kritik menjadi perbaikan kualitas nyata.',
          'Reaksi emosional meledak menurunkan kredibilitas profesional.',
          'Mengabaikan feedback menghambat pengembangan karir.',
        ],
        hint: 'Kendalikan emosi dulu → klarifikasi → eksekusi perbaikan.',
        principle: 'EQ tinggi memisahkan kritik terhadap hasil kerja dari harga diri pribadi.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Apa isi 4 Kuadran Matriks Manajemen Waktu Eisenhower?',
        revealAnswer: 'Q1 Penting & Mendesak (Kerjakan segera), Q2 Penting & Tidak Mendesak (Jadwalkan — fokus utama!), Q3 Tidak Penting & Mendesak (Delegasikan), Q4 Tidak keduanya (Hapus).',
        memoryHook: 'Q1 Do · Q2 Schedule · Q3 Delegate · Q4 Delete.',
      },
      {
        prompt: 'Bagaimana formula kalimat komunikasi asertif "I-Message"?',
        revealAnswer: '"Saya merasa [dampak/kekhawatiran] ketika [fakta perilaku], sehingga saya berharap [solusi konkret]."',
        memoryHook: 'Fakta + Dampak ke Saya + Usulan Solusi (tanpa menyerang).',
      },
      {
        prompt: 'Apa kepanjangan metode wawancara STAR?',
        revealAnswer: 'Situation (situasi), Task (tanggung jawab), Action (tindakan spesifik kita), Result (hasil terukur angka/dampak).',
        memoryHook: 'S-T-A-R: Situasi → Tugas → Aksi → Hasil.',
      },
      {
        prompt: 'Sebutkan standar Business Casual Grooming saat presentasi ke klien korporat!',
        revealAnswer: 'Kemeja/blus berkerah rapi, celana/rok bahan bersih, sepatu tertutup, rambut & kuku terjaga, serta parfum tidak menyengat.',
        memoryHook: 'Bersih, rapi, tertutup, percaya diri.',
      },
      {
        prompt: 'Apa 4 dimensi Kecerdasan Emosional (EQ) menurut Daniel Goleman?',
        revealAnswer: 'Self-Awareness (kesadaran diri), Self-Management (kendali emosi), Social Awareness (empati), dan Relationship Management (kolaborasi).',
        memoryHook: 'Sadar Diri → Kendali Diri → Empati → Relasi.',
      },
      {
        prompt: 'Sebutkan teknik 3 detik mengatasi gugup sebelum Public Speaking!',
        revealAnswer: 'Tarik napas diafragma 4 detik, kontak mata ke 3 titik audiens, buka dengan hook pertanyaan/data relevan, dan jaga postur tegak.',
        memoryHook: 'Napas Dalam + Kontak Mata + Hook Pembuka.',
      },
    ],
  },
  mkt: {
    courseId: 'mkt',
    worldLocationLabel: 'Gedung Pemasaran, Pasar Malam & Mal Dinoyo',
    worldActionHint: 'Terapkan strategi harga, segmentasi STP, dan bauran promosi 4P saat mengelola stan di Pasar Malam & Mal.',
    step1ConceptIntro: 'Manajemen Pemasaran menghubungkan kebutuhan pasar dengan nilai produk lewat STP (Segmenting, Targeting, Positioning) serta Bauran Pemasaran 4P/7P (Product, Price, Place, Promotion).',
    step2SimpleExplain: 'Jangan menjual ke semua orang secara acak! Peta besarnya: bagi pasar jadi kelompok (Segmenting), pilih kelompok paling potensial (Targeting), lalu tanamkan keunggulan unik di benak mereka (Positioning).',
    step3RealCase: 'Kasus Pasar Malam Raya: Stan minuman di Pasar Malam menjual Es Teh Rp8.000 saat cuaca ramai malam Minggu. Memberi paket bundel + camilan menaikkan nilai pesanan rata-rata (AOV) dan margin bersih.',
    step4HandsOn: {
      prompt: 'Sebuah stan Pasar Malam menjual 30 porsi Bakso @Rp15.000 dengan modal bahan Rp9.000/porsi dan sewa lapak Rp60.000. Berapa laba bersihnya (Rp)?',
      placeholder: 'Contoh: 120000',
      expectedNumeric: 120000,
      successExplain: 'Mantap! Margin per porsi Rp6.000 × 30 = Rp180.000 kotor − Rp60.000 sewa = Rp120.000 laba bersih.',
      wrongDiagnostic: 'Rumus Laba Bersih = (Harga Jual − Modal) × Qty − Biaya Sewa = (15.000 − 9.000) × 30 − 60.000.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Menetapkan citra "Kopi Mahasiswa Hemat Berkualitas Barista" di benak konsumen merupakan langkah…',
        options: ['Segmenting', 'Targeting', 'Positioning', 'Distribusi Place'],
        correctIdx: 2,
        mistakeReasons: [
          'Segmenting baru membagi kelompok pasar berdasarkan usia/lokasi/perilaku.',
          'Targeting memilih segmen mana yang akan dilayani.',
          'Benar! Positioning membentuk persepsi unik merek di pikiran target pasar.',
          'Place berkaitan dengan saluran distribusi fisik/online.',
        ],
        hint: 'Menanamkan citra merek di benak konsumen.',
        principle: 'STP: Segmenting (Pilah) → Targeting (Pilih) → Positioning (Citra Unik).',
      },
      {
        level: 'menengah',
        question: 'Untuk produk jasa (kafe, hotel, konsultan), bauran pemasaran diperluas dari 4P menjadi 7P dengan tambahan 3 unsur berikut…',
        options: [
          'People, Process, dan Physical Evidence',
          'Profit, Penalty, dan Patent',
          'Password, Pixel, dan Printer',
          'Parking, Poster, dan Plastic',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Tepat! Kualitas SDM layanan (People), alur pelayanan (Process), dan bukti fisik tempat/kemasan (Physical Evidence) krusial di pemasaran jasa.',
          'Itu bukan 3P tambahan pemasaran jasa.',
          'Bukan konsep Marketing Mix 7P.',
          'Tidak sesuai teori pemasaran Booms & Bitner.',
        ],
        hint: '3P jasa menyangkut Orang, Alur Layanan, dan Bukti Nyata.',
        principle: '7P Marketing Mix = 4P + People, Process, Physical Evidence.',
      },
      {
        level: 'mahir',
        question: 'Kampanye iklan belanja Rp3.000.000 menghasilkan 1.500 klik, konversi pembelian 4% (60 order), dengan nilai rata-rata order (AOV) Rp200.000. Berapa ROAS kampanye tersebut?',
        options: ['2,0×', '4,0×', '6,0×', '8,0×'],
        correctIdx: 1,
        mistakeReasons: [
          'Cek perkalian omzet: 60 order × Rp200.000 = Rp12.000.000.',
          'Benar! Omzet = 60 × Rp200.000 = Rp12.000.000; ROAS = 12.000.000 ÷ 3.000.000 = 4,0×.',
          'Terlalu tinggi; 12jt dibagi 3jt adalah 4.',
          'CAC-nya Rp50.000, sedangkan ROAS = Omzet ÷ Ad Spend = 4×.',
        ],
        hint: 'ROAS = (Jumlah Order × AOV) ÷ Biaya Iklan.',
        principle: 'Evaluasi iklan digital selalu mengukur ROAS, Conversion Rate, dan CAC (bukan sekadar jumlah like).',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Jelaskan urutan kerja analisis pasar STP!',
        revealAnswer: 'Segmenting (membagi pasar heterogen berdasar demografi/perilaku), Targeting (memilih segmen paling potensial), Positioning (menanamkan citra pembeda di benak konsumen).',
        memoryHook: 'Pilah (S) → Pilih (T) → Tanam Citra (P).',
      },
      {
        prompt: 'Sebutkan 4P klasik dan 3P tambahannya dalam 7P Marketing Mix!',
        revealAnswer: 'Product, Price, Place, Promotion + People (SDM layanan), Process (alur layanan), Physical Evidence (tampilan fisik/outlet).',
        memoryHook: '4P Produk + 3P Layanan Jasa.',
      },
      {
        prompt: 'Apa rumus ROAS dan CAC dalam Digital Marketing?',
        revealAnswer: 'ROAS = Pendapatan dari Iklan ÷ Biaya Iklan; CAC = Biaya Iklan ÷ Jumlah Pelanggan Baru yang membeli.',
        memoryHook: 'ROAS = Balik Modal Iklan · CAC = Biaya dapat 1 Pembeli.',
      },
      {
        prompt: 'Jelaskan 4 tahap Funnel Pelanggan AIDA!',
        revealAnswer: 'Awareness (sadar merek), Interest (tertarik), Desire (ingin membeli), Action (checkout/transaksi nyata).',
        memoryHook: 'A-I-D-A: Kenal → Tertarik → Pengin → Beli!',
      },
      {
        prompt: 'Apa bedanya Cost-Plus Pricing dan Value-Based Pricing?',
        revealAnswer: 'Cost-Plus menambah % markup di atas HPP; Value-Based menetapkan harga berdasar persepsi nilai/manfaat produk bagi pelanggan.',
        memoryHook: 'Cost-Plus lihat ongkos internal · Value-Based lihat manfaat di mata pembeli.',
      },
      {
        prompt: 'Mengapa AOV (Average Order Value) dan Bundling menaikkan margin stan UMKM?',
        revealAnswer: 'Dengan membundel minuman + camilan, pembeli berbelanja lebih banyak dalam 1 transaksi sehingga biaya tetap per pelanggan turun drastis.',
        memoryHook: 'Satu kunjungan, dua produk = laba naik tanpa biaya iklan tambahan.',
      },
    ],
  },
  lap: {
    courseId: 'lap',
    worldLocationLabel: 'Gedung Laporan, Lab Komputer & Pasar Malam',
    worldActionHint: 'Susun laporan Laba Rugi, Neraca, rasio profitabilitas, dan audit transaksi harian Kantin/Pasar Malam.',
    step1ConceptIntro: 'Laporan Bisnis menyajikan kinerja keuangan dan operasional secara objektif melalui Laporan Laba Rugi, Neraca (Aset = Liabilitas + Ekuitas), Arus Kas, serta analisis rasio profitabilitas & Titik Impas (BEP).',
    step2SimpleExplain: 'Persamaan dasar akuntansi tak pernah berubah: Aset (harta yang dimiliki bisnis) selalu seimbang dengan Utang (Liabilitas) ditambah Modal Pemilik (Ekuitas). Sementara Laba Bersih = Pendapatan − HPP − Beban Operasional.',
    step3RealCase: 'Kasus Kopma Polinema: Omzet bulan ini Rp120.000.000, HPP barang Rp72.000.000 (Laba Kotor Rp48.000.000), Beban Operasional Rp24.000.000 -> Laba Bersih Rp24.000.000 (Net Profit Margin = 20%).',
    step4HandsOn: {
      prompt: 'Hitung BEP (Unit): Biaya Tetap UMKM = Rp800.000, Harga Jual = Rp25.000/unit, Biaya Variabel = Rp15.000/unit. Berapa unit harus terjual agar impas?',
      placeholder: 'Contoh: 80',
      expectedNumeric: 80,
      successExplain: 'Tepat! Margin kontribusi = 25.000 − 15.000 = 10.000/unit. BEP = 800.000 ÷ 10.000 = 80 unit.',
      wrongDiagnostic: 'Jangan bagi Biaya Tetap dengan Harga Jual! Bagi dengan Margin Kontribusi (Harga Jual − Biaya Variabel): 800.000 ÷ 10.000.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Komponen paling awal pada Laporan Bisnis eksekutif agar Direksi langsung menangkap kesimpulan dan angka inti dalam 3 menit adalah…',
        options: ['Daftar Pustaka', 'Executive Summary', 'Lampiran Kuitansi', 'Catatan Kaki'],
        correctIdx: 1,
        mistakeReasons: [
          'Daftar pustaka hanya memuat sumber rujukan di akhir dokumen.',
          'Benar! Executive Summary merangkum temuan kunci dan rekomendasi di awal laporan.',
          'Lampiran bukti transaksi diletakkan di bagian belakang.',
          'Catatan kaki hanya menjelaskan detail kecil per halaman.',
        ],
        hint: 'Ringkasan untuk eksekutif di bagian depan.',
        principle: 'Prinsip Piramida Minto (BLUF): Kesimpulan utama diletakkan di Executive Summary terlebih dahulu.',
      },
      {
        level: 'menengah',
        question: 'Laporan keuangan yang menunjukkan posisi Aset, Liabilitas, dan Ekuitas pada satu tanggal tertentu (mis. 31 Desember) adalah…',
        options: ['Laporan Laba Rugi', 'Neraca (Laporan Posisi Keuangan)', 'Laporan Perubahan Ekuitas', 'Catatan Notulensi Rapat'],
        correctIdx: 1,
        mistakeReasons: [
          'Laba Rugi mengukur pendapatan & beban selama suatu periode, bukan saldo aset per tanggal.',
          'Benar! Neraca menampilkan Aset = Liabilitas + Ekuitas pada titik tanggal tertentu.',
          'Laporan Perubahan Ekuitas hanya merinci mutasi modal pemilik.',
          'Notulensi rapat bukan laporan keuangan.',
        ],
        hint: 'Menggambarkan keseimbangan Aset = Utang + Modal.',
        principle: 'Neraca = potret Aset, Liabilitas, dan Ekuitas per tanggal tutup buku.',
      },
      {
        level: 'mahir',
        question: 'Jika perusahaan mencatat Pendapatan Rp100 juta, HPP Rp60 juta, Beban Operasional Rp25 juta, dan Total Aset Rp150 juta, berapa Net Profit Margin dan ROA-nya?',
        options: [
          'Net Margin 15% dan ROA 10%',
          'Net Margin 40% dan ROA 25%',
          'Net Margin 25% dan ROA 40%',
          'Net Margin 10% dan ROA 15%',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Tepat! Laba Bersih = 100 − 60 − 25 = Rp15 juta. Net Margin = 15/100 = 15%, ROA = 15/150 = 10%.',
          '40% adalah Gross Profit Margin (40/100), belum dikurangi Beban Operasional Rp25 juta.',
          'Persentase terbalik antara beban dan laba.',
          'Pembagi untuk Net Margin adalah Pendapatan (100jt), sedangkan ROA adalah Total Aset (150jt).',
        ],
        hint: 'Hitung Laba Bersih dulu = 100 − 60 − 25 = 15 jt.',
        principle: 'Net Profit Margin = Laba Bersih ÷ Pendapatan | ROA = Laba Bersih ÷ Total Aset.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Tuliskan persamaan dasar Akuntansi di Neraca!',
        revealAnswer: 'Aset = Liabilitas (Utang) + Ekuitas (Modal Pemilik).',
        memoryHook: 'Harta bisnis pasti berasal dari Utang atau Modal sendiri.',
      },
      {
        prompt: 'Bagaimana urutan menghitung Laba Bersih di Laporan Laba Rugi?',
        revealAnswer: 'Pendapatan Usaha − HPP = Laba Kotor; Laba Kotor − Beban Operasional = Laba Bersih Sebelum Pajak.',
        memoryHook: 'Omzet − HPP = Laba Kotor − Beban = Laba Bersih.',
      },
      {
        prompt: 'Tuliskan rumus Break-Even Point (BEP) dalam satuan unit!',
        revealAnswer: 'BEP (Unit) = Biaya Tetap (Fixed Cost) ÷ (Harga Jual per unit − Biaya Variabel per unit).',
        memoryHook: 'Biaya Tetap dibagi Untung Kotor per biji (Margin Kontribusi).',
      },
      {
        prompt: 'Grafik apa yang paling tepat untuk tren omzet bulanan vs porsi kategori pasar?',
        revealAnswer: 'Tren waktu (Jan–Des) gunakan Line Chart; perbandingan antar kategori gunakan Bar Chart; komposisi proporsi (maks 5 segmen) gunakan Pie Chart.',
        memoryHook: 'Waktu = Line · Ranking = Bar · Proporsi = Pie.',
      },
      {
        prompt: 'Apa rumus Net Profit Margin dan Return on Assets (ROA)?',
        revealAnswer: 'Net Margin = (Laba Bersih ÷ Pendapatan) × 100%; ROA = (Laba Bersih ÷ Total Aset) × 100%.',
        memoryHook: 'Margin ukur efisiensi penjualan · ROA ukur produktivitas aset.',
      },
      {
        prompt: 'Mengapa Executive Summary wajib objektif dan berbasis angka?',
        revealAnswer: 'Agar pimpinan mengambil keputusan tepat berbasis fakta terukur (mis. "biaya naik 18,4% pada Q3"), bukan opini emosional.',
        memoryHook: 'Fakta + Angka + Periode + Rekomendasi.',
      },
    ],
  },
  web: {
    courseId: 'web',
    worldLocationLabel: 'Lab Komputer Blok AE & Museum Sains',
    worldActionHint: 'Praktikkan SQL query, normalisasi 3NF, dan logika formula Excel di Lab Komputer maupun Museum Teknologi.',
    step1ConceptIntro: 'Komputer untuk Web Database & Web Publish membekali mahasiswa kemampuan merancang basis data relasional (Primary/Foreign Key, Normalisasi 1NF–3NF, SQL SELECT/WHERE/JOIN), dan mengelola publikasi web aman.',
    step2SimpleExplain: 'Bayangkan tabel database seperti spreadsheet rapi: Primary Key adalah NIM mahasiswa yang unik (tidak boleh kembar), sedangkan Foreign Key menghubungkan tabel Nilai ke tabel Mahasiswa lewat NIM tersebut.',
    step3RealCase: 'Kasus Siakad Polinema: Admin ingin menampilkan seluruh produk yang stoknya menipis (< 20), terurut dari stok terkecil. Query SQL: SELECT nama, harga, stok FROM produk WHERE stok < 20 ORDER BY stok ASC;',
    step4HandsOn: {
      prompt: 'Ketik kata kunci SQL untuk memfilter baris data berdasarkan kondisi tertentu (1 kata huruf besar):',
      placeholder: 'Contoh: WHERE',
      expectedExact: ['where'],
      successExplain: 'Benar! Klausa WHERE memfilter baris tabel sesuai syarat logika.',
      wrongDiagnostic: 'SELECT memilih kolom, FROM memilih tabel, sedangkan penyaring kondisi baris adalah WHERE.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Dalam perintah SQL, klausa mana yang dipakai mengurutkan hasil query dari terbesar ke terkecil?',
        options: ['ORDER BY kolom DESC', 'GROUP BY kolom ASC', 'FILTER BY kolom MAX', 'SORT kolom DOWN'],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! ORDER BY ... DESC mengurutkan menurun dari besar ke kecil.',
          'GROUP BY mengelompokkan baris agregasi, bukan mengurutkan descending.',
          'FILTER BY bukan sintaks standar pengurutan SQL.',
          'SORT DOWN bukan sintaks standar SQL.',
        ],
        hint: 'DESC = Descending (menurun).',
        principle: 'Urutan SQL standar: SELECT ... FROM ... WHERE ... ORDER BY ... ASC/DESC.',
      },
      {
        level: 'menengah',
        question: 'Mengapa tabel Transaksi menyimpan "id_pelanggan" (Foreign Key) daripada menuliskan ulang alamat lengkap pelanggan di setiap baris nota?',
        options: [
          'Agar file HTML lebih berwarna',
          'Mencegah redundansi data dan anomali update sesuai Normalisasi 3NF',
          'Supaya ukuran database menjadi jauh lebih boros',
          'Agar kolom tabel tidak memerlukan Primary Key',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Normalisasi database mengatur efisiensi data, bukan warna tampilan CSS.',
          'Tepat! Normalisasi 3NF menghilangkan pengulangan data sehingga bila alamat pelanggan berubah, cukup edit 1 baris di tabel Pelanggan.',
          'Normalisasi justru menghemat penyimpanan dan menjaga konsistensi.',
          'Primary Key tetap wajib di setiap tabel relasional.',
        ],
        hint: 'Jika pelanggan pindah rumah, berapa baris yang harus diedit?',
        principle: 'Normalisasi 3NF memisahkan entitas agar setiap fakta disimpan tepat di satu tempat.',
      },
      {
        level: 'mahir',
        question: 'Saat membangun form login dan pencarian katalog web, teknik backend teraman untuk mencegah serangan SQL Injection adalah…',
        options: [
          'Menggabungkan langsung input user memakai operator + ke query SQL',
          'Menggunakan Prepared Statements / Parameterized Query serta validasi tipe input',
          'Menyembunyikan tombol submit dengan CSS display:none',
          'Menyimpan seluruh password pengguna dalam bentuk plain-text',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'String concatenation langsung terhadap input user adalah celah utama SQL Injection.',
          'Benar! Parameterized Query memisahkan kode perintah SQL dari data parameter sehingga input berbahaya tidak dieksekusi sebagai sintaks.',
          'Menyembunyikan UI tidak mengamankan endpoint server.',
          'Password wajib di-hash (mis. bcrypt/Argon2), bukan plain-text.',
        ],
        hint: 'Pisahkan struktur perintah SQL dari nilai datanya.',
        principle: 'Keamanan Web Database: Parameterized Query + HTTPS + Least Privilege + Password Hashing.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Apa fungsi Primary Key dan Foreign Key dalam database relasional?',
        revealAnswer: 'Primary Key mengidentifikasi unik setiap baris di tabelnya sendiri; Foreign Key merujuk ke Primary Key tabel lain untuk membentuk relasi.',
        memoryHook: 'Primary = KTP unik sendiri · Foreign = Jembatan ke KTP tabel sebelah.',
      },
      {
        prompt: 'Sebutkan urutan penulisan klausa SELECT SQL yang valid!',
        revealAnswer: 'SELECT <kolom> FROM <tabel> WHERE <syarat baris> GROUP BY <kolom> ORDER BY <kolom> ASC|DESC LIMIT <n>.',
        memoryHook: 'S-F-W-G-O-L: Select From Where Group Order Limit.',
      },
      {
        prompt: 'Jelaskan syarat Normalisasi 1NF, 2NF, dan 3NF secara singkat!',
        revealAnswer: '1NF: tiap sel atomik (1 nilai); 2NF: bergantung penuh pada seluruh Primary Key; 3NF: tidak ada ketergantungan transitif antar kolom non-kunci.',
        memoryHook: '1NF Atomik → 2NF Kunci Penuh → 3NF Bebas Transitif.',
      },
      {
        prompt: 'Bagaimana fungsi COUNT(*), SUM(), dan AVG() bekerja bersama GROUP BY?',
        revealAnswer: 'GROUP BY mengelompokkan baris berdasar kategori sama, lalu COUNT/SUM/AVG menghitung agregat tiap kelompok kategori.',
        memoryHook: 'Pilah kelompok dulu (GROUP BY), baru hitung ringkasannya.',
      },
      {
        prompt: 'Mengapa situs web publikasi bisnis wajib memakai sertifikat SSL/TLS (HTTPS)?',
        revealAnswer: 'HTTPS mengenkripsi lalu lintas data antara browser pelanggan dan server agar kredensial login dan transaksi aman dari penyadapan.',
        memoryHook: 'S di HTTPS = Secure / Terenkripsi.',
      },
      {
        prompt: 'Apa beda VLOOKUP dan SUMIF di spreadsheet Excel administrasi?',
        revealAnswer: 'VLOOKUP mencari kode di kolom pertama tabel untuk menarik data di kolom sebelah kanannya; SUMIF menjumlahkan angka yang memenuhi kriteria tertentu.',
        memoryHook: 'VLOOKUP = Cari data tabel · SUMIF = Jumlahkan bersyarat.',
      },
    ],
  },
  tax: {
    courseId: 'tax',
    worldLocationLabel: 'Gedung Pajak (Blok AE), Kantor AA & Mal',
    worldActionHint: 'Hitung PPN 12% PMK 131/2024 & PPh di Lab Excel maupun saat mengecek struk transaksi di Mal Dinoyo & Pasar Malam.',
    step1ConceptIntro: 'Perpajakan Indonesia meliputi PPh Pasal 21 TER (PMK 168/2023), PPh Pasal 23 atas jasa/sewa, PPh Final UMKM 0,5% (PP 55/2022), serta PPN 12% DPP Nilai Lain 11/12 sesuai PMK 131/2024.',
    step2SimpleExplain: 'Sesuai PMK 131/2024 untuk barang/jasa umum (non-mewah), tarif PPN adalah 12% tetapi dihitung dari DPP Nilai Lain sebesar 11/12 × Harga Jual — sehingga tarif efektifnya tetap tepat 11%!',
    step3RealCase: 'Kasus Faktur Penjualan Ritel Dinoyo: Laptop/ATK seharga Rp12.000.000 dijual ke instansi. DPP Nilai Lain = 11/12 × 12.000.000 = Rp11.000.000. PPN terutang = 12% × Rp11.000.000 = Rp1.320.000.',
    step4HandsOn: {
      prompt: 'Penyerahan BKP Non-Mewah senilai Rp6.000.000 dikenai PPN 12% × DPP Nilai Lain (11/12 × Harga). Hitung PPN terutangnya (angka Rupiah saja):',
      placeholder: 'Contoh: 660000',
      expectedNumeric: 660000,
      successExplain: 'Tepat! 11/12 × 6.000.000 = 5.500.000; 12% × 5.500.000 = Rp660.000 (setara 11% efektif).',
      wrongDiagnostic: 'Untuk BKP Non-Mewah PMK 131/2024, jangan langsung kalikan 12% × Harga Jual (720.000)! Kalikan dulu 11/12 × 6.000.000 = 5.500.000, lalu × 12% = 660.000.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Berapa nilai PTKP (Penghasilan Tidak Kena Pajak) setahun untuk Wajib Pajak Orang Pribadi status TK/0 (Belum Menikah, 0 Tanggungan)?',
        options: ['Rp36.000.000', 'Rp54.000.000', 'Rp58.500.000', 'Rp60.000.000'],
        correctIdx: 1,
        mistakeReasons: [
          'Rp36.000.000 adalah tarif lama sebelum penyesuaian PMK 101/2016.',
          'Benar! PTKP TK/0 = Rp54.000.000/tahun (+Rp4,5 juta untuk status kawin atau tiap tanggungan maks 3).',
          'Rp58.500.000 adalah PTKP untuk status K/0 (Kawin, 0 tanggungan).',
          'Bukan angka PTKP resmi Indonesia.',
        ],
        hint: 'Rp4,5 juta/bulan × 12 bulan.',
        principle: 'PTKP TK/0 = Rp54.000.000/tahun; tambahan Kawin +Rp4,5 jt; Tanggungan +Rp4,5 jt/orang (maks 3).',
      },
      {
        level: 'menengah',
        question: 'Perusahaan membayar jasa konsultan manajemen kepada vendor badan ber-NPWP senilai Rp10.000.000. Jenis dan besaran pajak yang wajib dipotong adalah…',
        options: [
          'PPh Pasal 23 sebesar 2% = Rp200.000',
          'PPh Pasal 21 sebesar 25% = Rp2.500.000',
          'PPh Final UMKM 10% = Rp1.000.000',
          'Bebas potongan bukti potong',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Jasa manajemen/konsultan dalam negeri kepada wajib pajak badan dikenai PPh Pasal 23 tarif 2%.',
          'PPh 21 dikenakan ke Orang Pribadi pegawai/tenaga ahli, bukan jasa konsultan berbentuk CV/PT.',
          'Tarif PPh Final UMKM 0,5% dan disetor sendiri (kecuali pemotongan tertentu dengan SKB).',
          'Perusahaan sebagai pemotong wajib menerbitkan e-Bupot Unifikasi PPh 23.',
        ],
        hint: 'Jasa manajemen/teknik/konsultan antar badan -> PPh Pasal 23 (2%).',
        principle: 'PPh Pasal 23 tarif 2% atas imbalan jasa teknik, manajemen, konsultan, serta sewa harta selain tanah/bangunan.',
      },
      {
        level: 'mahir',
        question: 'Pengusaha Orang Pribadi UMKM (PP 55/2022) memiliki omzet kumulatif Januari–Oktober Rp420 juta dan November Rp120 juta (total kumulatif Rp540 juta). Berapa PPh Final 0,5% bulan November?',
        options: [
          'Rp200.000 (0,5% × bagian omzet di atas Rp500 juta = Rp40 juta)',
          'Rp600.000 (0,5% × Rp120 juta penuh)',
          'Rp2.700.000 (0,5% × Rp540 juta)',
          'Rp0 selamanya',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Tepat sekali! Bagian peredaran bruto sampai Rp500 juta tidak kena pajak; kelebihan Rp40 juta × 0,5% = Rp200.000.',
          'Belum dikurangi sisa batas bebas pajak Rp80 juta dari Rp500 juta.',
          'Mengenakan pajak ke seluruh Rp540 juta mengabaikan fasilitas batas Rp500 juta UU HPP.',
          'Setelah melewati Rp500 juta kumulatif dalam 1 tahun pajak, kelebihannya dikenai PPh Final 0,5%.',
        ],
        hint: 'Hitung selisih di atas Rp500.000.000 terlebih dahulu: 540jt − 500jt.',
        principle: 'WP OP UMKM PP 55/2022 membayar PPh Final 0,5% hanya atas omzet kumulatif di atas Rp500 juta/tahun.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Bagaimana cara menghitung PPN untuk Barang Kena Pajak (BKP) Non-Mewah menurut PMK 131/2024?',
        revealAnswer: 'PPN = 12% × DPP Nilai Lain (11/12 × Harga Jual), yang menghasilkan tarif efektif 11%.',
        memoryHook: '12% × 11/12 = 11% efektif!',
      },
      {
        prompt: 'Apa saja 3 kategori TER PPh Pasal 21 (PMK 168/2023)?',
        revealAnswer: 'Kategori A (TK/0, TK/1, K/0), Kategori B (TK/2, TK/3, K/1, K/2), Kategori C (K/3) — untuk pemotongan masa Jan–Nov; Des dihitung ulang Pasal 17.',
        memoryHook: 'A (0–1 tanggungan), B (2–3 tanggungan), C (K/3).',
      },
      {
        prompt: 'Sebutkan nominal PTKP per tahun untuk TK/0, K/0, dan K/3!',
        revealAnswer: 'TK/0 = Rp54.000.000 | K/0 = Rp58.500.000 | K/3 = Rp72.000.000 (+Rp4,5 juta per status kawin / anak, maks 3).',
        memoryHook: '54jt dasar + 4,5jt tiap tambahan (maks 4 kali).',
      },
      {
        prompt: 'Kapan batas omzet tidak kena PPh Final 0,5% bagi WP Orang Pribadi UMKM?',
        revealAnswer: 'Hingga Rp500.000.000 omzet bruto kumulatif dalam 1 tahun pajak (UU HPP & PP 55/2022).',
        memoryHook: '500 juta pertama WP OP UMKM = 0 rupiah PPh Final!',
      },
      {
        prompt: 'Apa perbedaan tarif PPh Pasal 23 (2% vs 15%)?',
        revealAnswer: 'Tarif 2% untuk jasa manajemen/konsultan/sewa aset bergerak; tarif 15% untuk dividen, bunga, royalti, dan hadiah penghargaan.',
        memoryHook: 'Jasa & Sewa Alat = 2% · Modal/Royalti = 15%.',
      },
      {
        prompt: 'Sebutkan alur 4 langkah administrasi pajak masa di Coretax/DJP!',
        revealAnswer: 'Rekap transaksi & faktur → Hitung & terbitkan e-Faktur/e-Bupot → Buat ID Billing & setor kas negara → Lapor SPT Masa & simpan BPE.',
        memoryHook: 'Data → Faktur/Bupot → Bayar Billing → Lapor SPT.',
      },
    ],
  },
  evt: {
    courseId: 'evt',
    worldLocationLabel: 'Gedung Event (Blok AC), Grapol & Pegunungan',
    worldActionHint: 'Kelola rundown, anggaran cadangan (contingency), dan manajemen risiko acara indoor di Grapol maupun outdoor di Pegunungan.',
    step1ConceptIntro: 'Proyek Mengelola Event mencakup 5 fase Event Management (Research, Design, Planning, Coordination, Evaluation), penyusunan Rundown presisi, Sponsorship Proposal, dan Manajemen Risiko.',
    step2SimpleExplain: 'Setiap acara wajib punya Plan B dan dana cadangan (contingency fund) minimal 10% dari total anggaran, agar hujan mendadak atau keterlambatan pengisi acara tidak menggagalkan acara.',
    step3RealCase: 'Kasus Konser & Expo Outbound Pegunungan: Cuaca mendadak hujan saat acara berlangsung. Tim logistik segera memindahkan penonton ke tenda cadangan sesuai SOP Risk Matrix yang sudah disiapkan sebelum Hari-H.',
    step4HandsOn: {
      prompt: 'Total anggaran biaya event Rp20.000.000 dan panitia menyiapkan dana cadangan (contingency fund) 10%. Berapa nominal dana cadangannya (Rp)?',
      placeholder: 'Contoh: 2000000',
      expectedNumeric: 2000000,
      successExplain: 'Betul! 10% × Rp20.000.000 = Rp2.000.000 dana darurat acara.',
      wrongDiagnostic: 'Hitung 10% (0,10) dikali Rp20.000.000 = Rp2.000.000.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Dokumen yang berisi jadwal menit-ke-menit, penanggung jawab (PIC), dan kebutuhan teknis panggung saat Hari-H disebut…',
        options: ['Invoice Pajak', 'Rundown Acara (Cue Sheet)', 'Akta Notaris', 'Laporan Neraca'],
        correctIdx: 1,
        mistakeReasons: [
          'Invoice pajak dokumen penagihan, bukan panduan alur acara.',
          'Benar! Rundown / Cue Sheet memandu MC, operator audio, dan panitia secara sinkron.',
          'Akta notaris adalah dokumen pendirian badan hukum.',
          'Neraca adalah laporan posisi keuangan.',
        ],
        hint: 'Jadwal berurutan waktu saat Hari-H.',
        principle: 'Rundown & Technical Meeting adalah kunci sinkronisasi lintas divisi saat event berjalan.',
      },
      {
        level: 'menengah',
        question: 'Mengapa panitia MICE wajib mengalokasikan Dana Cadangan (Contingency Fund) minimal 10% di dalam RAB?',
        options: [
          'Sebagai bonus pribadi ketua panitia meskipun acara merugi',
          'Mengantisipasi biaya tak terduga seperti perubahan cuaca, tambahan genset, atau kenaikan harga mendadak',
          'Untuk menghapus laporan pertanggungjawaban (LPJ)',
          'Agar sponsor tidak perlu mendapat kontraprestasi',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Contingency fund tidak boleh diambil pribadi tanpa bukti pengeluaran darurat sah.',
          'Tepat! Dana cadangan menjaga kelancaran acara saat terjadi risiko teknis atau kenaikan biaya.',
          'LPJ tetap wajib merinci seluruh penggunaan anggaran beserta kuitansi.',
          'Hak sponsor (kontraprestasi) justru harus dijaga ketat sesuai MoU.',
        ],
        hint: 'Menjaga acara tetap aman bila muncul risiko mendadak.',
        principle: 'RAB Event sehat memisahkan biaya tetap, biaya variabel peserta, dan cadangan risiko 10%.',
      },
      {
        level: 'mahir',
        question: 'Sebuah seminar membutuhkan sewa venue Rp10.000.000 (plus cadangan 10% = Rp11.000.000), mendapat sponsor Rp3.000.000, konsumsi Rp30.000/orang, dan harga tiket Rp110.000. Berapa tiket BEP-nya?',
        options: ['80 tiket', '100 tiket', '125 tiket', '140 tiket'],
        correctIdx: 1,
        mistakeReasons: [
          'Pastikan beban tetap bersih = Rp11.000.000 − Rp3.000.000 = Rp8.000.000, lalu bagi margin Rp80.000.',
          'Betul! Beban bersih Rp8.000.000 ÷ (Rp110.000 − Rp30.000) = 100 tiket.',
          'Periksa pembagian margin kontribusi per tiket: 110.000 − 30.000 = 80.000.',
          'Sponsor mengurangi total beban tetap yang harus ditutup tiket.',
        ],
        hint: 'BEP = (Venue + Cadangan − Sponsor) ÷ (Harga Tiket − Konsumsi).',
        principle: 'Sponsor menurunkan titik impas peserta pada perencanaan finansial event.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan 5 fase Event Management menurut Goldblatt!',
        revealAnswer: 'Research (Riset) → Design (Konsep) → Planning (Perencanaan) → Coordination (Eksekusi Hari-H) → Evaluation (Evaluasi & LPJ).',
        memoryHook: 'R-D-P-C-E: Riset, Desain, Plan, Koordinasi, Evaluasi.',
      },
      {
        prompt: 'Apa saja elemen penting dalam Rundown / Cue Sheet Hari-H?',
        revealAnswer: 'Waktu mulai-selesai, durasi, segmen kegiatan, PIC penanggung jawab, kebutuhan audio/visual/lighting, dan catatan darurat.',
        memoryHook: 'Jam + Segmen + PIC + Kebutuhan Teknis.',
      },
      {
        prompt: 'Mengapa Technical Meeting wajib digelar sebelum pameran/expo dimulai?',
        revealAnswer: 'Menyamakan jadwal loading-in, kapasitas daya listrik booth, tata letak denah, aturan K3, dan jalur koordinasi komplain tenant.',
        memoryHook: 'Samakan aturan lapangan sebelum hari-H!',
      },
      {
        prompt: 'Bagaimana menyusun tingkatan paket Sponsor (Platinum, Gold, Silver)?',
        revealAnswer: 'Sesuaikan nilai kontribusi tunai/in-kind dengan hak eksposur (logo panggung utama, waktu pitching, booth strategis, dan database peserta).',
        memoryHook: 'Kontribusi seimbang dengan Kontraprestasi terukur.',
      },
      {
        prompt: 'Apa isi Risk Matrix untuk event outdoor seperti di Pegunungan?',
        revealAnswer: 'Identifikasi risiko (hujan, mati listrik, medis), tingkat dampak & probabilitas, langkah pencegahan, serta Plan B (tenda cadangan & genset).',
        memoryHook: 'Cegah sebelum kejadian + Siapkan Plan B!',
      },
      {
        prompt: 'Apa fungsi LPJ (Laporan Pertanggungjawaban) pasca-acara?',
        revealAnswer: 'Membandingkan RAB vs realisasi anggaran (variance), mengevaluasi kepuasan peserta/sponsor lewat survei, dan mendokumentasikan rekomendasi acara berikutnya.',
        memoryHook: 'Transparansi Dana + Evaluasi KPI + Rekomendasi.',
      },
    ],
  },
  civ: {
    courseId: 'civ',
    worldLocationLabel: 'Gedung Kewarganegaraan, AA & Museum Sejarah',
    worldActionHint: 'Pahami konstitusi UUD 1945, hak-kewajiban warga, bela negara profesi, dan integritas antikorupsi di Museum & Gedung AA.',
    step1ConceptIntro: 'Kewarganegaraan menanamkan kesadaran konstitusional UUD 1945, demokrasi Pancasila, otonomi daerah, hak & kewajiban warga negara (Pasal 27–34), TKDN pengadaan, serta integritas antikorupsi dalam administrasi publik/bisnis.',
    step2SimpleExplain: 'Bela negara mahasiswa vokasi bukan berarti harus angkat senjata di medan perang, melainkan berkontribusi sesuai profesi: patuh membayar pajak, bekerja profesional, mengutamakan produk dalam negeri (TKDN), menolak suap/gratifikasi, dan menjaga persatuan digital.',
    step3RealCase: 'Kasus Tata Kelola Administrasi: Pejabat pengadaan kampus menolak bingkisan uang terima kasih dari vendor pencetak buku karena termasuk gratifikasi yang dilarang etika tata kelola yang baik (Good Governance).',
    step4HandsOn: {
      prompt: 'Dalam tata kelola pemerintahan & organisasi yang baik (Good Governance), ada 3 pilar utama: Pemerintah, Swasta, dan… (1 kata: Masyarakat):',
      placeholder: 'Ketik 1 kata',
      expectedExact: ['masyarakat', 'masyarakat sipil', 'publik'],
      successExplain: 'Tepat! Good Governance bertumpu pada sinergi Pemerintah, Dunia Usaha (Swasta), dan Masyarakat.',
      wrongDiagnostic: 'Tiga pilar Good Governance adalah Negara/Pemerintah, Sektor Swasta, dan Masyarakat (Civil Society).',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Nilai dasar keterbukaan informasi anggaran sehingga publik dapat mengawasi penggunaan dana disebut asas…',
        options: ['Monopoli', 'Transparansi', 'Sentralisasi mutlak', 'Nepotisme'],
        correctIdx: 1,
        mistakeReasons: [
          'Monopoli adalah penguasaan pasar oleh satu pihak.',
          'Benar! Transparansi membuka akses informasi agar pengawasan publik berjalan sehat.',
          'Sentralisasi mutlak bertentangan dengan otonomi daerah & demokrasi.',
          'Nepotisme adalah praktik KKN yang dilarang.',
        ],
        hint: 'Mudah dilihat dan diawasi secara terbuka.',
        principle: 'Good Governance menuntut Transparansi, Akuntabilitas, Partisipasi, dan Supremasi Hukum.',
      },
      {
        level: 'menengah',
        question: 'Dalam pengadaan barang/jasa nasional, proyek menggunakan komponen lokal Rp60 juta dan bahan impor Rp40 juta. Nilai TKDN paket tersebut adalah…',
        options: ['40%', '60%', '75%', '100%'],
        correctIdx: 1,
        mistakeReasons: [
          '40% adalah porsi komponen impor, bukan lokal.',
          'Tepat! TKDN = (Komponen Lokal ÷ Total Nilai Kontrak) × 100% = 60/100 = 60%.',
          'Pastikan pembagian sesuai angka Rp60jt/Rp100jt.',
          '100% hanya jika seluruh bahan dan jasa berasal dari dalam negeri.',
        ],
        hint: 'TKDN = Bagian Lokal ÷ Total Nilai × 100%.',
        principle: 'Preferensi Produk Dalam Negeri (PDN) memperkuat kemandirian industri & UMKM nasional.',
      },
      {
        level: 'mahir',
        question: 'Sebuah gedung pelayanan publik memasang jalur ramp kursi roda, loket ramah lansia, dan papan petunjuk huruf kontras tinggi. Kebijakan ini mengamalkan…',
        options: [
          'Pembatasan layanan hanya bagi pegawai internal',
          'Persamaan hak warga negara dan keadilan sosial tanpa diskriminasi (Pasal 27–34 UUD 1945 & Sila ke-5)',
          'Penghapusan standar keselamatan bangunan',
          'Monopoli fasilitas umum untuk kelompok tertentu',
        ],
        correctIdx: 1,
        mistakeReasons: [
          'Justru sebaliknya: memperluas akses publik bagi penyandang disabilitas.',
          'Benar! Pelayanan publik inklusif merupakan perwujudan nyata hak konstitusional dan Sila ke-5 Pancasila.',
          'Ramp dan petunjuk kontras justru meningkatkan standar keselamatan.',
          'Aksesibilitas menjunjung inklusivitas, bukan monopoli.',
        ],
        hint: 'Inklusivitas layanan bagi semua warga negara.',
        principle: 'Kewarganegaraan menuntut pelayanan adil, inklusif, transparan, dan bebas diskriminasi.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Bagaimana bentuk nyata Bela Negara bagi mahasiswa Administrasi Bisnis?',
        revealAnswer: 'Bekerja berintegritas, antikorupsi/antigratifikasi, taat pajak, memajukan UMKM/produk lokal (TKDN), dan menjaga etika ruang digital.',
        memoryHook: 'Bela Negara Vokasi = Integritas + Pajak + Produk Lokal.',
      },
      {
        prompt: 'Sebutkan 3 pilar Good Governance!',
        revealAnswer: 'Pemerintah (Negara), Sektor Swasta (Dunia Usaha), dan Masyarakat Sipil (Publik).',
        memoryHook: 'Negara · Usaha · Rakyat berjalan seimbang.',
      },
      {
        prompt: 'Apa makna demokrasi Pancasila Sila ke-4 dalam rapat organisasi/koperasi?',
        revealAnswer: 'Mengutamakan musyawarah terbuka mendengar seluruh suara sebelum mengambil keputusan bersama yang adil.',
        memoryHook: 'Musyawarah + Menghargai Suara + Tanggung Jawab Bersama.',
      },
      {
        prompt: 'Bagaimana menghitung TKDN (Tingkat Komponen Dalam Negeri)?',
        revealAnswer: 'TKDN (%) = (Nilai Komponen Barang & Jasa Lokal ÷ Total Nilai Kontrak) × 100%.',
        memoryHook: 'Lokal dibagi Total = TKDN.',
      },
      {
        prompt: 'Apa tujuan utama Otonomi Daerah dalam tata kelola Indonesia?',
        revealAnswer: 'Mempercepat pemerataan pembangunan, mendekatkan pelayanan publik kepada warga daerah, dan memberdayakan potensi ekonomi lokal.',
        memoryHook: 'Layanan lebih dekat, respons lebih cepat.',
      },
      {
        prompt: 'Bagaimana etika kewarganegaraan digital menghadapi kabar hoaks keuangan/bank?',
        revealAnswer: 'Tahan diri tidak langsung menyebarkan, verifikasi ke kanal resmi otoritas (OJK/BI/instansi terkait), lalu edukasi lingkungan dengan fakta.',
        memoryHook: 'Saring sebelum Sharing!',
      },
    ],
  },
  rit: {
    courseId: 'rit',
    worldLocationLabel: 'Gedung Ritel (Blok AC), Kantin/Kopma & Mal Dinoyo',
    worldActionHint: 'Praktikkan FIFO/FEFO, visual merchandising, EOQ/ROP, dan hitung margin diskon ritel di Mal Dinoyo & Kopma.',
    step1ConceptIntro: 'Manajemen Ritel mengelola toko fisik maupun omnichannel dari tata letak rak (Planogram), rotasi persediaan (FIFO/FEFO), analisis BEP/ROP/EOQ, hingga layanan kasir POS.',
    step2SimpleExplain: 'Bedakan FIFO vs FEFO! FIFO (First-In First-Out) dipakai untuk barang non-kedaluwarsa agar stok lama keluar dulu; sedangkan susu, roti, dan makanan kemasan wajib pakai FEFO (First-Expired First-Out) agar barang paling dekat tanggal kedaluwarsa terjual dulu!',
    step3RealCase: 'Kasus Pasar Tradisional & Mal Dinoyo: Barang ritel berharga Rp200.000 diberi diskon 25%. Pembeli hanya membayar 75% × Rp200.000 = Rp150.000 dengan margin tetap terjaga di atas HPP.',
    step4HandsOn: {
      prompt: 'Sebuah jaket dibanderol Rp240.000 lalu mendapat diskon promo 25%. Berapa harga bersih yang dibayar pelanggan (Rp)?',
      placeholder: 'Contoh: 180000',
      expectedNumeric: 180000,
      successExplain: 'Betul! Diskon 25% = Rp60.000, sehingga harga bayar = Rp240.000 − Rp60.000 = Rp180.000.',
      wrongDiagnostic: 'Diskon 25% dari 240.000 adalah 60.000 (bukan harga akhir!). Harga bayar = 240.000 × 0,75 = Rp180.000.',
    },
    step5Drills: [
      {
        level: 'dasar',
        question: 'Untuk menata minuman susu kemasan di rak minimarket agar tidak ada yang melewati batas kedaluwarsa, metode stok paling wajib adalah…',
        options: ['LIFO (Last-In First-Out)', 'FEFO (First-Expired First-Out)', 'Random Display', 'Just-In-Case'],
        correctIdx: 1,
        mistakeReasons: [
          'LIFO membuat stok lama terpendam di belakang hingga kedaluwarsa.',
          'Benar! FEFO mendahulukan produk dengan tanggal kedaluwarsa terdekat ke baris depan.',
          'Penataan acak menyulitkan pengecekan tanggal kedaluwarsa.',
          'Just-In-Case bukan metode rotasi rak pangan.',
        ],
        hint: 'E pada FEFO = Expired (kedaluwarsa).',
        principle: 'FEFO wajib untuk produk makanan/minuman & farmasi; FIFO untuk barang ritel tahan lama.',
      },
      {
        level: 'menengah',
        question: 'Dalam menghitung Gross Margin (%) toko ritel atas penjualan Rp200.000 dengan HPP Rp160.000, hasilnya adalah…',
        options: ['20%', '25%', '40%', '80%'],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Laba kotor Rp40.000 ÷ Harga Jual Rp200.000 = 20%.',
          '25% adalah Markup terhadap modal (40rb/160rb), bukan Gross Margin terhadap penjualan.',
          'Rp40.000 adalah selisih nominal rupiahnya, bukan 40%.',
          '80% adalah rasio HPP terhadap penjualan.',
        ],
        hint: 'Gross Margin membagi laba kotor dengan PENJUALAN (bukan dengan HPP).',
        principle: 'Gross Margin = (Penjualan − HPP) ÷ Penjualan | Markup = (Penjualan − HPP) ÷ HPP.',
      },
      {
        level: 'mahir',
        question: 'Toko menjual rata-rata 25 botol minuman/hari dengan Lead Time kirim pemasok 4 hari dan Safety Stock untuk 2 hari penjualan. Pada sisa stok berapa botol Reorder Point (ROP) wajib dipicu?',
        options: ['50 botol', '100 botol', '150 botol', '200 botol'],
        correctIdx: 2,
        mistakeReasons: [
          '50 botol hanya cukup untuk safety stock 2 hari tanpa waktu kirim pemasok.',
          '100 botol hanya menutup lead time 4 hari (25×4) tanpa cadangan pengaman.',
          'Tepat! ROP = (25 × 4 hari) + (25 × 2 hari safety stock) = 100 + 50 = 150 botol.',
          '200 botol melebihi kebutuhan lead time + safety stock yang ditetapkan.',
        ],
        hint: 'ROP = (Penjualan Harian × Lead Time) + Safety Stock.',
        principle: 'ROP menjaga rak toko terhindar dari stockout selama pesanan baru dalam perjalanan.',
      },
    ],
    step6ActiveRecall: [
      {
        prompt: 'Apa perbedaan utama antara FIFO dan FEFO di gudang & toko ritel?',
        revealAnswer: 'FIFO mengutamakan barang yang masuk lebih dulu; FEFO mengutamakan barang yang paling dekat tanggal kedaluwarsanya (Expired).',
        memoryHook: 'In = Masuk dulu (FIFO) · Expired = Basi dulu (FEFO).',
      },
      {
        prompt: 'Tuliskan rumus Reorder Point (ROP) beserta Safety Stock!',
        revealAnswer: 'ROP = (Permintaan Rata-rata Harian × Lead Time Pemasok) + Safety Stock.',
        memoryHook: 'Stok Selama Tunggu Kirim + Stok Pengaman.',
      },
      {
        prompt: 'Apa beda Gross Margin dan Markup?',
        revealAnswer: 'Gross Margin = Laba Kotor ÷ Harga Jual; Markup = Laba Kotor ÷ Harga Modal (HPP).',
        memoryHook: 'Margin pembaginya Jual · Markup pembaginya Modal.',
      },
      {
        prompt: 'Mengapa area "Eye-Level is Buy-Level" sangat berharga dalam Planogram ritel?',
        revealAnswer: 'Rak sejajar pandangan mata paling cepat dilihat pembeli sehingga produk margin tinggi ditempatkan di level ini.',
        memoryHook: 'Sejajar Mata = Paling Cepat Terbeli.',
      },
      {
        prompt: 'Bagaimana menghitung Inventory Turnover (perputaran persediaan)?',
        revealAnswer: 'Inventory Turnover = Total HPP (COGS) Setahun ÷ Rata-rata Nilai Persediaan.',
        memoryHook: 'HPP ÷ Rata-rata Stok = Berapa kali stok habis-terisi dalam setahun.',
      },
      {
        prompt: 'Apa strategi Loss Prevention untuk menekan angka Shrinkage toko?',
        revealAnswer: 'Barang bernilai tinggi/kecil taruh dekat kasir/CCTV, gunakan tag keamanan EAS, lakukan stock opname rutin, dan verifikasi ketat saat receiving barang.',
        memoryHook: 'Tata Letak + Pengawasan + Audit Terima & Opname.',
      },
    ],
  },
};

export function diagnoseInputMistake(
  rawInput: string,
  expectedList: Array<string | number>,
  courseId?: string,
): string | null {
  const clean = String(rawInput || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (!clean || !expectedList || expectedList.length === 0) return null;

  const parseNum = (v: string | number): number => {
    if (typeof v === 'number') return v;
    let s = String(v)
      .toLowerCase()
      .replace(/rp\.?|rupiah|usd|\$|unit|buah|porsi|jam|orang|k/g, '')
      .replace(/%/g, '')
      .replace(/\s+/g, '')
      .trim();
    if (s.includes(',') && s.includes('.')) {
      s = s.replace(/\./g, '').replace(/,/g, '.');
    } else if (s.includes(',')) {
      s = s.replace(/,/g, '.');
    } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
      s = s.replace(/\./g, '');
    }
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  };

  const userNum = parseNum(clean);
  if (!Number.isFinite(userNum) || userNum === 0) return null;

  const numericTargets = expectedList.map(parseNum).filter((n) => Number.isFinite(n) && n !== 0);
  if (numericTargets.length === 0) return null;

  const target = numericTargets[0];
  const relErr = Math.abs(userNum - target) / Math.max(1e-6, Math.abs(target));

  if (Math.abs(userNum * 100 - target) <= Math.max(0.05, Math.abs(target) * 0.01)) {
    return 'Hampir tepat! Angka cocok namun format persen/desimal terbalik — coba kalikan 100 (mis. 0,25 menjadi 25%).';
  }
  if (Math.abs(userNum / 100 - target) <= Math.max(0.005, Math.abs(target) * 0.01)) {
    return 'Hampir tepat! Kamu memasukkan persen (×100) padahal yang diminta bentuk desimal atau nilai per unit.';
  }
  if (courseId === 'tax') {
    const without1112 = target * (12 / 11);
    if (Math.abs(userNum - without1112) <= Math.max(100, Math.abs(without1112) * 0.02)) {
      return 'Hampir benar! Kamu mengalikan tarif langsung dengan Harga Jual. Untuk BKP Non-Mewah PMK 131/2024, kalikan dulu DPP Nilai Lain (11/12) × Harga Jual!';
    }
    const onlyDpp = target / 0.12;
    if (Math.abs(userNum - onlyDpp) <= Math.max(100, Math.abs(onlyDpp) * 0.02)) {
      return 'Itu baru nilai DPP (11/12 × Harga Jual)! Langkah terakhir, kalikan hasil DPP tersebut dengan tarif PPN 12%.';
    }
  }
  if (
    Math.abs(userNum * 10 - target) <= Math.max(1, Math.abs(target) * 0.01) ||
    Math.abs(userNum / 10 - target) <= Math.max(1, Math.abs(target) * 0.01) ||
    Math.abs(userNum * 1000 - target) <= Math.max(10, Math.abs(target) * 0.01) ||
    Math.abs(userNum / 1000 - target) <= Math.max(1, Math.abs(target) * 0.01)
  ) {
    return 'Skala angka meleset faktor 10× atau 1.000×! Periksa kembali jumlah angka nol atau satuan ribuan.';
  }
  const qtyRatio = target / userNum;
  if (qtyRatio > 1.9 && qtyRatio <= 25 && Math.abs(qtyRatio - Math.round(qtyRatio)) < 0.03) {
    return `Hampir tepat! Nilaimu baru untuk 1 unit — kalikan lagi dengan jumlah unit/kuantitas (${Math.round(qtyRatio)}×) pada soal.`;
  }
  if (relErr > 0 && relErr <= 0.06) {
    return 'Sangat dekat! Hanya terpaut pembulatan kecil (<6%). Periksa kembali angka pembulatan akhir.';
  }
  return null;
}

export function evaluateHandsOnAnswer(
  courseId: string,
  rawInput: string,
): { ok: boolean; feedback: string; principle: string } {
  const mod = COURSE_PEDAGOGY[courseId];
  if (!mod) {
    return { ok: false, feedback: 'Modul belum tersedia.', principle: '' };
  }
  const ho = mod.step4HandsOn;
  const clean = String(rawInput || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (!clean) {
    return { ok: false, feedback: 'Isi jawaban terlebih dahulu sebelum memeriksa.', principle: mod.step1ConceptIntro };
  }
  if (typeof ho.expectedNumeric === 'number') {
    const stripped = clean
      .replace(/rp\.?|rupiah|usd|\$|unit|buah|porsi|jam|%/g, '')
      .replace(/\./g, '')
      .replace(/,/g, '.')
      .trim();
    const val = Number(stripped);
    const tol = ho.tolerance ?? 1e-4;
    if (Number.isFinite(val) && Math.abs(val - ho.expectedNumeric) <= tol) {
      return { ok: true, feedback: ho.successExplain, principle: mod.step2SimpleExplain };
    }
    const hint = diagnoseInputMistake(rawInput, [ho.expectedNumeric], courseId);
    return {
      ok: false,
      feedback: hint ? `${hint} (${ho.wrongDiagnostic})` : ho.wrongDiagnostic,
      principle: mod.step2SimpleExplain,
    };
  }
  if (ho.expectedExact && ho.expectedExact.length > 0) {
    const matched = ho.expectedExact.some((acc) => acc.toLowerCase().trim() === clean);
    if (matched) {
      return { ok: true, feedback: ho.successExplain, principle: mod.step2SimpleExplain };
    }
    return { ok: false, feedback: ho.wrongDiagnostic, principle: mod.step2SimpleExplain };
  }
  return { ok: false, feedback: ho.wrongDiagnostic, principle: mod.step2SimpleExplain };
}

export function diagnoseDrillChoice(
  drill: DrillItem,
  chosenIdx: number,
): { correct: boolean; explanation: string; principle: string } {
  const correct = chosenIdx === drill.correctIdx;
  const specific =
    drill.mistakeReasons[chosenIdx] ||
    (correct ? 'Jawaban tepat!' : 'Pilihan kurang tepat.');
  return {
    correct,
    explanation: specific,
    principle: drill.principle,
  };
}

export function recordSrsReview(
  pedagogy: PedagogyState,
  courseId: string,
  correct: boolean,
  confidence: 'lupa' | 'ragu' | 'paham',
  currentWeek: number,
): PedagogyState {
  const prev: TopicSrsEntry = pedagogy[courseId] || {
    courseId,
    attempts: 0,
    correct: 0,
    streak: 0,
    intervalDays: 1,
    ease: 2.5,
    weakScore: 5,
    lastReviewedWeek: 0,
  };
  const nextAttempts = prev.attempts + 1;
  const nextCorrect = prev.correct + (correct ? 1 : 0);
  let nextStreak = correct ? prev.streak + 1 : 0;
  let nextEase = prev.ease;
  let nextInterval = prev.intervalDays;
  let nextWeak = prev.weakScore;

  if (!correct || confidence === 'lupa') {
    nextStreak = 0;
    nextInterval = 1;
    nextEase = Math.max(1.3, prev.ease - 0.25);
    nextWeak = Math.min(20, prev.weakScore + 4);
  } else if (confidence === 'ragu') {
    nextInterval = Math.max(1, Math.round(prev.intervalDays * 1.2));
    nextEase = Math.max(1.4, prev.ease - 0.05);
    nextWeak = Math.max(1, prev.weakScore - 1);
  } else {
    nextInterval = Math.min(30, Math.max(2, Math.round(prev.intervalDays * prev.ease)));
    nextEase = Math.min(3.0, prev.ease + 0.12);
    nextWeak = Math.max(0, prev.weakScore - 3);
  }

  return {
    ...pedagogy,
    [courseId]: {
      courseId,
      attempts: nextAttempts,
      correct: nextCorrect,
      streak: nextStreak,
      intervalDays: nextInterval,
      ease: Number(nextEase.toFixed(2)),
      weakScore: nextWeak,
      lastReviewedWeek: currentWeek,
    },
  };
}

export function getDueReviewQueue(pedagogy: PedagogyState, allCourseIds: string[], limit = 4): TopicSrsEntry[] {
  const list: TopicSrsEntry[] = allCourseIds.map((id) => {
    return (
      pedagogy[id] || {
        courseId: id,
        attempts: 0,
        correct: 0,
        streak: 0,
        intervalDays: 1,
        ease: 2.5,
        weakScore: 4,
        lastReviewedWeek: 0,
      }
    );
  });
  return list
    .sort((a, b) => {
      if (b.weakScore !== a.weakScore) return b.weakScore - a.weakScore;
      return a.attempts - b.attempts;
    })
    .slice(0, limit);
}

export function getCourseCheatSheet(courseId: string): {
  formulas: string[];
  visualFlow: Array<{ title: string; detail: string; metric?: string }>;
} {
  const mod = COURSE_PEDAGOGY[courseId];
  if (!mod) {
    return { formulas: [], visualFlow: [] };
  }
  const formulas =
    mod.cheatSheet && mod.cheatSheet.length
      ? mod.cheatSheet
      : mod.step6ActiveRecall.slice(0, 4).map((c) => `${c.memoryHook} — ${c.revealAnswer}`);
  const visualFlow =
    mod.visualFlow && mod.visualFlow.length
      ? mod.visualFlow
      : [
          { title: '1. Konsep Inti', detail: mod.step1ConceptIntro.slice(0, 125) + '…', metric: 'Fondasi' },
          { title: '2. Cara Praktis', detail: mod.step2SimpleExplain.slice(0, 125) + '…', metric: 'Metode' },
          { title: '3. Kasus Nyata', detail: mod.step3RealCase.slice(0, 125) + '…', metric: 'Aplikasi' },
        ];
  return { formulas, visualFlow };
}

export interface CourseSlideVisual {
  badge: string;
  title: string;
  caption: string;
  svg: string;
}

const SLIDE_VISUAL_BANK: Record<string, CourseSlideVisual[]> = {
  eng: [
    {
      badge: 'Quotation Stack',
      title: 'Struktur Penawaran Harga Ekspor (FOB/CIF)',
      caption: 'Base Price + Service Charge + VAT = Grand Total Invoice',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Diagram struktur quotation"><rect x="8" y="18" width="96" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="56" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Unit Price</text><text x="56" y="60" text-anchor="middle" font-size="10" fill="#1e40af">Qty × Rate</text><text x="116" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">+</text><rect x="128" y="18" width="96" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="176" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">FOB / Freight</text><text x="176" y="60" text-anchor="middle" font-size="10" fill="#b45309">Svc &amp; VAT</text><text x="236" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">=</text><rect x="248" y="14" width="104" height="66" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="300" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Grand Total</text><text x="300" y="60" text-anchor="middle" font-size="10" fill="#166534">Net 30 Days</text></svg>',
    },
    {
      badge: 'Business Correspondence',
      title: 'Alur Formal Korespondensi Bisnis',
      caption: 'Salutation → Purpose → Detail/Terms → Action Request → Complimentary Close',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Alur surat bisnis Inggris"><rect x="8" y="22" width="76" height="50" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="46" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Dear Ms.</text><text x="46" y="59" text-anchor="middle" font-size="9" fill="#334155">Salutation</text><path d="M86 47h16" stroke="#2563eb" stroke-width="2"/><rect x="104" y="22" width="84" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="146" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Clarify</text><text x="146" y="59" text-anchor="middle" font-size="9" fill="#334155">Core Inquiry</text><path d="M190 47h16" stroke="#0284c7" stroke-width="2"/><rect x="208" y="22" width="144" height="50" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/><text x="280" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Yours sincerely,</text><text x="280" y="59" text-anchor="middle" font-size="9" fill="#166534">Confirm by Deadline</text></svg>',
    },
    {
      badge: 'Diplomatic Tone Matrix',
      title: 'Menghindari Nada Kasar dalam Negosiasi B2B',
      caption: 'Ubah perintah langsung menjadi kalimat modal sopan: "Could we explore..."',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Matriks nada diplomatis negosiasi"><rect x="8" y="16" width="158" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="87" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">❌ Blunt Demand</text><text x="87" y="53" text-anchor="middle" font-size="9" fill="#7f1d1d">"Pay now or else!"</text><text x="87" y="68" text-anchor="middle" font-size="9" fill="#b91c1c">Merusak relasi mitra</text><path d="M170 47h18" stroke="#16a34a" stroke-width="2.5"/><rect x="192" y="16" width="160" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="272" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">✅ Diplomatic Modal</text><text x="272" y="53" text-anchor="middle" font-size="9" fill="#166534">"We would appreciate..."</text><text x="272" y="68" text-anchor="middle" font-size="9" fill="#15803d">Jelas, tegas, profesional</text></svg>',
    },
  ],
  sdm: [
    {
      badge: 'Alur HR & Pengupahan',
      title: 'Siklus SDM: Rekrutmen → KPI → Lembur & TER PPh 21',
      caption: 'Upah Lembur Jam 1 = 1,5× Upah/Jam; Jam 2 dst = 2× Upah/Jam (Basis 1/173)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Diagram SDM lembur dan KPI"><rect x="10" y="16" width="104" height="62" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/><text x="62" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Upah/Jam</text><text x="62" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Gaji ÷ 173</text><path d="M116 47h16" stroke="#0284c7" stroke-width="2"/><rect x="134" y="16" width="104" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="186" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Lembur Hari Kerja</text><text x="186" y="56" text-anchor="middle" font-size="10" fill="#78350f">J1: 1,5× | J2+: 2×/jm</text><path d="M240 47h16" stroke="#16a34a" stroke-width="2"/><rect x="258" y="16" width="94" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="305" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Slip + PPh 21</text><text x="305" y="56" text-anchor="middle" font-size="10" fill="#166534">Bruto × TER</text></svg>',
    },
    {
      badge: 'Seleksi & Onboarding',
      title: 'Pipeline Rekrutmen Berbasis Kompetensi (STAR)',
      caption: 'Job Analysis → Screening CV → Wawancara STAR → Kontrak & Masa Percobaan 3 Bulan',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Pipeline rekrutmen STAR"><rect x="10" y="18" width="76" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="48" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Job Spec</text><text x="48" y="58" text-anchor="middle" font-size="9" fill="#0f172a">SKKNI/KPI</text><path d="M88 47h12" stroke="#0284c7" stroke-width="2"/><rect x="102" y="18" width="118" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="161" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Interview STAR</text><text x="161" y="57" text-anchor="middle" font-size="9" fill="#78350f">Situation-Task-Act-Res</text><path d="M222 47h12" stroke="#16a34a" stroke-width="2"/><rect x="236" y="18" width="114" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="293" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">PKWT / PKWTT</text><text x="293" y="57" text-anchor="middle" font-size="9" fill="#166534">BPJS &amp; K3 Aktif</text></svg>',
    },
    {
      badge: 'BPJS & Kesejahteraan',
      title: 'Komponen Potongan & Iuran BPJS Ketenagakerjaan',
      caption: 'JHT (3,7% Pemberi Kerja + 2% Pekerja) + BPJS Kesehatan (4% + 1%)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Komponen BPJS dan Take Home Pay"><rect x="10" y="16" width="106" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="63" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Gaji Bruto</text><text x="63" y="55" text-anchor="middle" font-size="9" fill="#1e40af">Pokok + Tunj + Lembur</text><rect x="128" y="16" width="106" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="181" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Potongan Kary.</text><text x="181" y="55" text-anchor="middle" font-size="9" fill="#7f1d1d">JHT 2% · JP 1% · Kes 1%</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="298" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Take-Home Pay</text><text x="298" y="55" text-anchor="middle" font-size="9" fill="#166534">Bruto − Potongan − PPh</text></svg>',
    },
  ],
  man: [
    {
      badge: 'Urutan Waktu & Angka',
      title: 'Struktur Tanggal & Transaksi Mandarin (年 · 月 · 日)',
      caption: 'Mandarin selalu urut Besar → Kecil: Tahun (Nián) → Bulan (Yuè) → Tanggal (Rì)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Diagram tata urutan waktu Mandarin"><rect x="10" y="16" width="104" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="62" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#991b1b">2026 年</text><text x="62" y="60" text-anchor="middle" font-size="10" fill="#7f1d1d">Nián (Tahun)</text><rect x="128" y="16" width="104" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="180" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">05 月</text><text x="180" y="60" text-anchor="middle" font-size="10" fill="#78350f">Yuè (Bulan)</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="298" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#14532d">18 日</text><text x="298" y="60" text-anchor="middle" font-size="10" fill="#166534">Rì (Tanggal)</text></svg>',
    },
    {
      badge: '4 Nada Pinyin (Shēngdiào)',
      title: 'Kontur 4 Nada Mandarin Agar Tidak Salah Arti',
      caption: 'Nada 1 Datar (mā Ibu) · Nada 2 Naik (má Rami) · Nada 3 Turun-Naik (mǎ Kuda) · Nada 4 Turun (mà Memarahi)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="4 nada pinyin Mandarin"><rect x="8" y="14" width="80" height="66" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><line x1="24" y1="30" x2="72" y2="30" stroke="#2563eb" stroke-width="3"/><text x="48" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">1 mā (ˉ)</text><text x="48" y="68" text-anchor="middle" font-size="9" fill="#334155">Datar Tinggi</text><rect x="96" y="14" width="80" height="66" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><line x1="112" y1="40" x2="160" y2="24" stroke="#16a34a" stroke-width="3"/><text x="136" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">2 má (ˊ)</text><text x="136" y="68" text-anchor="middle" font-size="9" fill="#334155">Naik</text><rect x="184" y="14" width="80" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><polyline points="200,32 224,43 248,26" fill="none" stroke="#d97706" stroke-width="3"/><text x="224" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">3 mǎ (ˇ)</text><text x="224" y="68" text-anchor="middle" font-size="9" fill="#334155">Turun-Naik</text><rect x="272" y="14" width="80" height="66" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><line x1="288" y1="24" x2="336" y2="42" stroke="#dc2626" stroke-width="3"/><text x="312" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">4 mà (ˋ)</text><text x="312" y="68" text-anchor="middle" font-size="9" fill="#334155">Tegas Turun</text></svg>',
    },
    {
      badge: 'Negosiasi Harga B2B',
      title: 'Ungkapan Penawaran & Satuan Kuantitas (多少钱 / 便宜)',
      caption: 'Gunakan satuan pengukur 个 (gè) untuk barang umum & 元/块 (Yuán/Kuài) untuk mata uang RMB',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Dialog negosiasi harga Mandarin"><rect x="10" y="16" width="162" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="91" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">多少钱？(Duōshǎo qián)</text><text x="91" y="54" text-anchor="middle" font-size="9" fill="#78350f">Menanyakan harga total</text><text x="91" y="68" text-anchor="middle" font-size="9" fill="#b45309">Sopan dengan 您好 (Nínhǎo)</text><rect x="188" y="16" width="162" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="269" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">可以便宜一点吗？</text><text x="269" y="54" text-anchor="middle" font-size="9" fill="#166534">Kěyǐ piányi yīdiǎn ma?</text><text x="269" y="68" text-anchor="middle" font-size="9" fill="#15803d">Minta diskon secara halus</text></svg>',
    },
  ],
  eth: [
    {
      badge: 'Pasal 1320 KUHPerdata',
      title: '4 Syarat Sah Perjanjian (2 Subjektif + 2 Objektif)',
      caption: 'Subjektif cacat → Dapat Dibatalkan | Objektif cacat → Batal Demi Hukum',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="4 syarat sah perjanjian pasal 1320"><rect x="8" y="14" width="166" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="91" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">SYARAT SUBJEKTIF</text><text x="91" y="50" text-anchor="middle" font-size="10" fill="#78350f">1. Sepakat · 2. Cakap</text><text x="91" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Cacat → Dapat Dibatalkan</text><rect x="186" y="14" width="166" height="66" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="269" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">SYARAT OBJEKTIF</text><text x="269" y="50" text-anchor="middle" font-size="10" fill="#7f1d1d">3. Hal Tertentu · 4. Halal</text><text x="269" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Cacat → Batal Demi Hukum</text></svg>',
    },
    {
      badge: 'Pencegahan Fraud & Suap',
      title: 'Segitiga Fraud (Pressure · Opportunity · Rationalization)',
      caption: 'Tutup celah Opportunity dengan transparansi tender, audit internal & kanal pelaporan aman',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Segitiga fraud dan integritas"><polygon points="95,14 25,78 165,78" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="95" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Pressure</text><text x="95" y="57" text-anchor="middle" font-size="9" font-weight="800" fill="#b45309">Opportunity</text><text x="95" y="72" text-anchor="middle" font-size="9" font-weight="800" fill="#78350f">Rationalize</text><rect x="184" y="16" width="166" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="267" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Benteng Anti-Suap</text><text x="267" y="53" text-anchor="middle" font-size="9" fill="#166534">Tolak Gratifikasi · Lapor UPG</text><text x="267" y="68" text-anchor="middle" font-size="9" fill="#15803d">Audit Jejak Terbuka (GCG)</text></svg>',
    },
    {
      badge: 'Perlindungan Konsumen & K3',
      title: 'Kewajiban Label Halal/BPOM & Keselamatan Kerja',
      caption: 'UU No. 8/1999: Konsumen berhak atas informasi jujur, aman, & ganti rugi jika produk cacat',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Hak konsumen dan K3 kerja"><rect x="10" y="16" width="108" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="64" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Info Transparan</text><text x="64" y="55" text-anchor="middle" font-size="9" fill="#0f172a">Komposisi &amp; ED Jelas</text><rect x="128" y="16" width="108" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="182" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Standar K3</text><text x="182" y="55" text-anchor="middle" font-size="9" fill="#166534">APD &amp; Zero Accident</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="298" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Kontrak Tertulis</text><text x="298" y="55" text-anchor="middle" font-size="9" fill="#78350f">Bukti Hukum Sah</text></svg>',
    },
  ],
  pri: [
    {
      badge: 'Matriks Eisenhower',
      title: 'Prioritas Kerja Eksekutif (Kuadran I – IV)',
      caption: 'Fokuskan energi terbesar pada Kuadran II: Penting tetapi Tidak Mendesak!',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Matriks Eisenhower 4 Kuadran"><rect x="10" y="10" width="165" height="35" rx="6" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/><text x="92" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Q1: Penting &amp; Mendesak (Kerjakan)</text><rect x="185" y="10" width="165" height="35" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/><text x="267" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Q2: Penting · Strategis (Fokus!)</text><rect x="10" y="51" width="165" height="35" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="92" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Q3: Mendesak · Delegasikan</text><rect x="185" y="51" width="165" height="35" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/><text x="267" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Q4: Distraksi · Eliminasi</text></svg>',
    },
    {
      badge: 'Resolusi Konflik DESC',
      title: 'Formula Komunikasi Asertif: Describe → Express → Specify → Consequence',
      caption: 'Fokus pada fakta perilaku, bukan menyerang karakter pribadi rekan kerja',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Formula komunikasi asertif DESC"><rect x="8" y="18" width="80" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="48" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Describe</text><text x="48" y="59" text-anchor="middle" font-size="9" fill="#1e40af">Fakta Netral</text><rect x="96" y="18" width="80" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="136" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Express</text><text x="136" y="59" text-anchor="middle" font-size="9" fill="#0f172a">Dampak Kerja</text><rect x="184" y="18" width="80" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="224" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Specify</text><text x="224" y="59" text-anchor="middle" font-size="9" fill="#78350f">Usulan Solusi</text><rect x="272" y="18" width="80" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="312" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Win-Win</text><text x="312" y="59" text-anchor="middle" font-size="9" fill="#166534">Hasil Bersama</text></svg>',
    },
    {
      badge: 'Executive Presence',
      title: 'Aturan 7-38-55 dalam Presentasi & Grooming Profesional',
      caption: 'Kepercayaan audiens dibangun dari postur tegas, kontak mata, intonasi stabil & kerapian busana',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Grooming dan bahasa tubuh profesional"><rect x="10" y="16" width="108" height="62" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2"/><text x="64" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">7% Kata</text><text x="64" y="57" text-anchor="middle" font-size="9" fill="#334155">Ringkas &amp; Terstruktur</text><rect x="128" y="16" width="108" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="182" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">38% Vokal</text><text x="182" y="57" text-anchor="middle" font-size="9" fill="#78350f">Tempo &amp; Intonasi</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="298" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">55% Visual</text><text x="298" y="57" text-anchor="middle" font-size="9" fill="#166534">Postur &amp; Grooming</text></svg>',
    },
  ],
  mkt: [
    {
      badge: 'STP & Funnel Pemasaran',
      title: 'Corong Konversi & Bauran 4P',
      caption: 'Segmentation → Targeting → Positioning lalu ukur CAC vs LTV & ROAS',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Corong STP dan 4P pemasaran"><polygon points="20,16 170,16 140,42 50,42" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="95" y="33" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Awareness (Impression)</text><polygon points="50,46 140,46 122,78 68,78" fill="#99f6e4" stroke="#0f766e" stroke-width="1.8"/><text x="95" y="66" text-anchor="middle" font-size="10" font-weight="800" fill="#134e4a">Konversi (Beli)</text><rect x="192" y="16" width="156" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="270" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Metrik Sehat</text><text x="270" y="54" text-anchor="middle" font-size="10" fill="#78350f">LTV ÷ CAC ≥ 3× | ROAS = Omzet ÷ Iklan</text><text x="270" y="69" text-anchor="middle" font-size="9" fill="#b45309">4P: Product · Price · Place · Promo</text></svg>',
    },
    {
      badge: 'Rasio Unit Economics',
      title: 'Menjaga ROAS ≥ 3× & LTV : CAC Tetap Menguntungkan',
      caption: 'CTR tinggi tanpa konversi artinya landing page atau harga belum cocok dengan audiens',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Diagram ROAS dan CAC pemasaran"><rect x="10" y="16" width="104" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="62" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">CTR = Klik ÷ Tayang</text><text x="62" y="56" text-anchor="middle" font-size="9" fill="#0f172a">Daya Tarik Kreatif</text><rect x="128" y="16" width="104" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="180" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">CAC = Biaya ÷ Pembeli</text><text x="180" y="56" text-anchor="middle" font-size="9" fill="#78350f">Biaya Akuisisi Baru</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="298" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">ROAS = Omzet ÷ Ads</text><text x="298" y="56" text-anchor="middle" font-size="9" fill="#166534">Target Aman ≥ 3,0×</text></svg>',
    },
    {
      badge: 'Positioning & USP',
      title: 'Unique Selling Proposition (USP) di Pasar Kompetitif',
      caption: 'Jangan bersaing perang harga semata — tonjolkan pembeda kualitas, layanan & garansi',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Segitiga STP dan USP merek"><rect x="10" y="16" width="106" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="63" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Segmenting</text><text x="63" y="56" text-anchor="middle" font-size="9" fill="#1e40af">Usia, Gaya Hidup</text><rect x="128" y="16" width="106" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="181" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Targeting</text><text x="181" y="56" text-anchor="middle" font-size="9" fill="#78350f">Segmen Paling Siap</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="298" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Positioning</text><text x="298" y="56" text-anchor="middle" font-size="9" fill="#166534">Nilai Unik di Benak</text></svg>',
    },
  ],
  lap: [
    {
      badge: 'Neraca & BEP',
      title: 'Persamaan Akuntansi & Titik Impas (BEP)',
      caption: 'Aset = Liabilitas + Ekuitas | BEP Unit = Biaya Tetap ÷ (Harga − Biaya Variabel/Unit)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Diagram BEP dan Neraca"><rect x="10" y="14" width="150" height="66" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="85" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Persamaan Neraca</text><text x="85" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Aset = Utang + Modal</text><text x="85" y="70" text-anchor="middle" font-size="9" fill="#3b82f6">Selalu seimbang (Balance)</text><rect x="174" y="14" width="176" height="66" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/><line x1="194" y1="68" x2="332" y2="26" stroke="#16a34a" stroke-width="2.5"/><line x1="194" y1="54" x2="332" y2="38" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/><circle cx="264" cy="46" r="5" fill="#d97706"/><text x="264" y="33" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Titik BEP</text></svg>',
    },
    {
      badge: 'Laba Rugi & HPP',
      title: 'Struktur Laporan Laba Rugi (SAK EMKM)',
      caption: 'Penjualan Bersih − HPP = Laba Kotor → Laba Kotor − Beban Usaha = Laba Bersih',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Alur laporan laba rugi"><rect x="8" y="18" width="98" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="57" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Omzet</text><text x="57" y="56" text-anchor="middle" font-size="9" fill="#166534">− HPP Produksi</text><path d="M108 47h12" stroke="#16a34a" stroke-width="2"/><rect x="122" y="18" width="108" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="176" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Laba Kotor</text><text x="176" y="56" text-anchor="middle" font-size="9" fill="#78350f">− Beban Operasional</text><path d="M232 47h12" stroke="#2563eb" stroke-width="2"/><rect x="246" y="18" width="104" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="298" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Laba Bersih</text><text x="298" y="56" text-anchor="middle" font-size="9" fill="#1e40af">Net Margin (%)</text></svg>',
    },
    {
      badge: 'Arus Kas & Likuiditas',
      title: 'Profit ≠ Kas: Memantau Current Ratio & Arus Kas',
      caption: 'Laba tinggi di akrual bisa bangkrut jika piutang menumpuk dan kas operasi negatif!',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Arus kas dan rasio lancar"><rect x="10" y="16" width="108" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="64" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Kas Operasi</text><text x="64" y="55" text-anchor="middle" font-size="9" fill="#0f172a">Masuk − Keluar Rutin</text><rect x="128" y="16" width="108" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="182" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Current Ratio</text><text x="182" y="55" text-anchor="middle" font-size="9" fill="#166534">Aset Lancar ÷ Utang</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="298" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Batas Aman</text><text x="298" y="55" text-anchor="middle" font-size="9" fill="#78350f">Minimal ≥ 1,5×</text></svg>',
    },
  ],
  web: [
    {
      badge: 'Relasi Database (ERD)',
      title: 'Primary Key (PK) → Foreign Key (FK) & HTTP POST/GET',
      caption: 'Normalisasi mencegah duplikasi data; PK terhubung ke FK di tabel transaksi',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Diagram ERD PK dan FK"><rect x="10" y="16" width="132" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="76" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">tbl_mahasiswa</text><text x="76" y="54" text-anchor="middle" font-size="10" fill="#1e40af">[PK] nim (UNIQUE)</text><text x="76" y="68" text-anchor="middle" font-size="9" fill="#334155">nama, kelas</text><path d="M144 47h58" stroke="#0f766e" stroke-width="2.5"/><circle cx="198" cy="47" r="4" fill="#0f766e"/><rect x="206" y="16" width="144" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="278" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">tbl_transaksi</text><text x="278" y="54" text-anchor="middle" font-size="10" fill="#78350f">[FK] nim → JOIN</text><text x="278" y="68" text-anchor="middle" font-size="9" fill="#334155">id_order, total</text></svg>',
    },
    {
      badge: 'Keamanan & HTTP',
      title: 'POST vs GET & Prepared Statements Anti-SQL Injection',
      caption: 'Data sensitif wajib dikirim lewat BODY (POST/HTTPS), dan query wajib pakai parameter ($1 / ?)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Keamanan HTTP POST dan Prepared Statement"><rect x="10" y="16" width="160" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="90" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">HTTP POST / JSON Body</text><text x="90" y="54" text-anchor="middle" font-size="9" fill="#0f172a">Aman untuk Login &amp; Simpan</text><text x="90" y="68" text-anchor="middle" font-size="9" fill="#0284c7">GET hanya ambil data/filter</text><rect x="186" y="16" width="164" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="268" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Prepared Query (?)</text><text x="268" y="54" text-anchor="middle" font-size="9" fill="#166534">WHERE id = ? (Terpisah)</text><text x="268" y="68" text-anchor="middle" font-size="9" fill="#15803d">Blokir SQL Injection</text></svg>',
    },
    {
      badge: 'Sintaks Query SQL',
      title: 'Urutan Eksekusi Kueri: SELECT → FROM → WHERE → ORDER BY',
      caption: 'Selalu saring baris memakai WHERE sebelum mengurutkan dengan ORDER BY / LIMIT',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Sintaks query SQL"><rect x="8" y="20" width="76" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="46" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">SELECT</text><text x="46" y="59" text-anchor="middle" font-size="9" fill="#1e40af">Pilih Kolom</text><rect x="92" y="20" width="76" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="130" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">FROM</text><text x="130" y="59" text-anchor="middle" font-size="9" fill="#78350f">Tabel Sumber</text><rect x="176" y="20" width="84" height="54" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="218" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">WHERE</text><text x="218" y="59" text-anchor="middle" font-size="9" fill="#7f1d1d">Filter Syarat</text><rect x="268" y="20" width="84" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="310" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">ORDER BY</text><text x="310" y="59" text-anchor="middle" font-size="9" fill="#166534">Urut Hasil</text></svg>',
    },
  ],
  tax: [
    {
      badge: 'PMK 131/2024',
      title: 'Alur PPN 12% dengan DPP Nilai Lain (11/12)',
      caption: 'Barang Non-Mewah: Harga × (11/12) = DPP → DPP × 12% = PPN (Efektif 11%)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Alur PMK 131/2024 PPN 12% dan DPP 11/12"><rect x="8" y="18" width="96" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="56" y="41" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Harga Jual</text><text x="56" y="58" text-anchor="middle" font-size="9" fill="#78350f">Dasar Kontrak</text><path d="M106 47h16" stroke="#d97706" stroke-width="2"/><rect x="124" y="18" width="108" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="178" y="41" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">DPP = 11/12 × HJ</text><text x="178" y="58" text-anchor="middle" font-size="9" fill="#1e40af">Non-Mewah PMK 131</text><path d="M234 47h16" stroke="#16a34a" stroke-width="2"/><rect x="252" y="18" width="100" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="302" y="41" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">PPN = 12% × DPP</text><text x="302" y="58" text-anchor="middle" font-size="9" fill="#166534">Efektif 11% HJ</text></svg>',
    },
    {
      badge: 'PMK 168/2023 (TER)',
      title: 'Tarif Efektif Rata-Rata PPh 21 Karyawan (TER A/B/C)',
      caption: 'Januari–November: Gaji Bruto × % TER sesuai PTKP | Desember: Rekonsiliasi Pasal 17',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Kategori TER A B C PPh 21"><rect x="10" y="16" width="106" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="63" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">TER Kategori A</text><text x="63" y="55" text-anchor="middle" font-size="9" fill="#1e40af">TK/0, TK/1, K/0</text><text x="63" y="69" text-anchor="middle" font-size="9" fill="#334155">PTKP Rp54–58,5 jt</text><rect x="128" y="16" width="106" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="181" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">TER Kategori B</text><text x="181" y="55" text-anchor="middle" font-size="9" fill="#78350f">TK/2, TK/3, K/1, K/2</text><text x="181" y="69" text-anchor="middle" font-size="9" fill="#92400e">PTKP Rp63–67,5 jt</text><rect x="246" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="298" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">TER Kategori C</text><text x="298" y="55" text-anchor="middle" font-size="9" fill="#166534">Status K/3</text><text x="298" y="69" text-anchor="middle" font-size="9" fill="#15803d">PTKP Rp72 jt</text></svg>',
    },
    {
      badge: 'PPh Final UMKM & e-Faktur',
      title: 'Kewajiban Pelaporan PKP & PPh Final UMKM 0,5%',
      caption: 'PKP memungut Pajak Keluaran, mengkreditkan Pajak Masukan, lalu menyetor selisihnya ke Kas Negara',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Pajak Keluaran minus Pajak Masukan"><rect x="10" y="18" width="102" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="61" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">PPN Keluaran</text><text x="61" y="56" text-anchor="middle" font-size="9" fill="#78350f">Dipungut ke Pembeli</text><text x="122" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">−</text><rect x="134" y="18" width="102" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="185" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">PPN Masukan</text><text x="185" y="56" text-anchor="middle" font-size="9" fill="#1e40af">Faktur Beli Bahan</text><text x="246" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">=</text><rect x="258" y="18" width="94" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="305" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Kurang Bayar</text><text x="305" y="56" text-anchor="middle" font-size="9" fill="#166534">Setor SPT Masa</text></svg>',
    },
  ],
  evt: [
    {
      badge: 'RAB & Mitigasi Event',
      title: 'Struktur Anggaran Event + Dana Darurat + Jalur Kritis',
      caption: 'Total Budget = Biaya Tetap + (Biaya Variabel × Peserta) + Cadangan Kontingensi 10–15%',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Diagram anggaran dan rundown event"><rect x="10" y="18" width="110" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="65" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Fixed Cost</text><text x="65" y="57" text-anchor="middle" font-size="9" fill="#1e40af">Venue, Sound, MC</text><rect x="130" y="18" width="110" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="185" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Var × Peserta</text><text x="185" y="57" text-anchor="middle" font-size="9" fill="#78350f">Konsumsi, Kit</text><rect x="250" y="18" width="100" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="300" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">+10% Cadangan</text><text x="300" y="57" text-anchor="middle" font-size="9" fill="#166534">Plan B / Risiko</text></svg>',
    },
    {
      badge: 'Konsep MICE & Rundown',
      title: 'Alur Pra-Event → Hari-H (LO & Technical Meeting) → Pasca-Event',
      caption: 'Briefing keamanan, pengecekan genset cadangan & jalur evakuasi wajib tuntas H-1',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Siklus MICE pra-event hingga evaluasi"><rect x="10" y="18" width="104" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="62" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Pra-Event</text><text x="62" y="57" text-anchor="middle" font-size="9" fill="#0f172a">Sponsor, Izin, TM</text><path d="M116 47h12" stroke="#0284c7" stroke-width="2"/><rect x="130" y="18" width="104" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="182" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Showtime (Hari-H)</text><text x="182" y="57" text-anchor="middle" font-size="9" fill="#78350f">Cue Sheet &amp; Plan B</text><path d="M236 47h12" stroke="#16a34a" stroke-width="2"/><rect x="250" y="18" width="100" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="300" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">LPJ &amp; Evaluasi</text><text x="300" y="57" text-anchor="middle" font-size="9" fill="#166534">NPS &amp; Audit Kas</text></svg>',
    },
    {
      badge: 'Matriks Risiko Cuaca',
      title: 'Mitigasi Risiko Outdoor (Hujan, Listrik Padam, Antrean)',
      caption: 'Siapkan tenda/venue indoor cadangan sebelum menjual tiket penuh!',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Mitigasi risiko acara"><rect x="10" y="16" width="164" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="92" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Risiko Tinggi</text><text x="92" y="54" text-anchor="middle" font-size="9" fill="#7f1d1d">Hujan Deras · Mati Listrik</text><text x="92" y="68" text-anchor="middle" font-size="9" fill="#b91c1c">Penumpukan Pintu Masuk</text><rect x="186" y="16" width="164" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="268" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Mitigasi Wajib</text><text x="268" y="54" text-anchor="middle" font-size="9" fill="#166534">Plan B Indoor · Genset UPS</text><text x="268" y="68" text-anchor="middle" font-size="9" fill="#15803d">QR Fast-Track 2 Jalur</text></svg>',
    },
  ],
  civ: [
    {
      badge: 'Good Governance & TKDN',
      title: '3 Pilar Tata Kelola & Prioritas Pengadaan TKDN ≥ 40%',
      caption: 'Transparansi · Akuntabilitas · Partisipasi + Belanja Produk Dalam Negeri (PBJ)',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Pilar tata kelola dan TKDN"><rect x="12" y="16" width="104" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="64" y="41" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Transparansi</text><text x="64" y="58" text-anchor="middle" font-size="9" fill="#0f172a">Data Terbuka</text><rect x="128" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="180" y="41" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Akuntabilitas</text><text x="180" y="58" text-anchor="middle" font-size="9" fill="#0f172a">Audit SPJ</text><rect x="244" y="16" width="104" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="296" y="41" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">TKDN ≥ 40%</text><text x="296" y="58" text-anchor="middle" font-size="9" fill="#78350f">Produk Lokal</text></svg>',
    },
    {
      badge: 'Nilai Pancasila & Ekonomi',
      title: 'Keadilan Sosial, Koperasi & Kemandirian Industri Nasional',
      caption: 'Setiap Rp1 belanja modal dalam negeri memutar rantai pasok UMKM & tenaga kerja lokal',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Dampak ganda belanja produk lokal"><rect x="10" y="16" width="106" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="63" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Belanja TKDN</text><text x="63" y="56" text-anchor="middle" font-size="9" fill="#78350f">e-Katalog Lokal</text><path d="M118 47h12" stroke="#16a34a" stroke-width="2"/><rect x="132" y="16" width="104" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="184" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">UMKM Tumbuh</text><text x="184" y="56" text-anchor="middle" font-size="9" fill="#166534">Serap Tenaga Kerja</text><path d="M238 47h12" stroke="#2563eb" stroke-width="2"/><rect x="252" y="16" width="98" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="301" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Pajak Kembali</text><text x="301" y="56" text-anchor="middle" font-size="9" fill="#1e40af">Infrastruktur Publik</text></svg>',
    },
    {
      badge: 'Pengadaan Barang/Jasa (PBJ)',
      title: 'Transparansi e-Katalog & Pencegahan Konflik Kepentingan',
      caption: 'Pengadaan sah mewajibkan persaingan terbuka, spesifikasi netral, dan bebas penunjukan fiktif',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Mekanisme e-Katalog terbuka PBJ"><rect x="10" y="16" width="164" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="92" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">✅ e-Katalog Terbuka</text><text x="92" y="54" text-anchor="middle" font-size="9" fill="#166534">Harga Transparan &amp; Komparatif</text><text x="92" y="68" text-anchor="middle" font-size="9" fill="#15803d">Jejak Audit Digital Tersimpan</text><rect x="186" y="16" width="164" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="268" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">❌ Penunjukan Tertutup</text><text x="268" y="54" text-anchor="middle" font-size="9" fill="#7f1d1d">Rawan Mark-Up &amp; Kolusi</text><text x="268" y="68" text-anchor="middle" font-size="9" fill="#b91c1c">Melanggar Prinsip PBJ</text></svg>',
    },
  ],
  rit: [
    {
      badge: 'Rotasi Rak & GMROI',
      title: 'FEFO (Kedaluwarsa Terdekat) & GMROI Ritel',
      caption: 'Barang cepat basi wajib FEFO di baris depan; cek Laba Kotor ÷ Rata-rata Stok',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Alur FEFO rak ritel"><rect x="10" y="18" width="104" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="62" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">ED 2 Hari Lagi</text><text x="62" y="57" text-anchor="middle" font-size="9" fill="#7f1d1d">DEPAN RAK (FEFO)</text><path d="M116 47h16" stroke="#d97706" stroke-width="2"/><rect x="134" y="18" width="104" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="186" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">ED 30 Hari</text><text x="186" y="57" text-anchor="middle" font-size="9" fill="#78350f">BARIS BELAKANG</text><rect x="250" y="18" width="100" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="300" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Planogram</text><text x="300" y="57" text-anchor="middle" font-size="9" fill="#166534">Eye Level = Laris</text></svg>',
    },
    {
      badge: 'Planogram Eye-Level',
      title: 'Zona Emas Rak Ritel (Sejajar Mata = Margin Tertinggi)',
      caption: 'Produk impulsif & margin tinggi ditempatkan di ketinggian 120–160 cm agar langsung diraih pembeli',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Zona planogram rak ritel"><rect x="12" y="12" width="152" height="22" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/><text x="88" y="27" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Rak Atas: Stok Cadangan</text><rect x="12" y="38" width="152" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/><text x="88" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#14532d">Eye-Level: Margin Tinggi ★</text><rect x="12" y="66" width="152" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="88" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Rak Bawah: Paket Besar/Anak</text><rect x="182" y="16" width="166" height="64" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="265" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">GMROI Ritel</text><text x="265" y="56" text-anchor="middle" font-size="9" fill="#1e40af">Laba Kotor ÷ Nilai Stok</text><text x="265" y="70" text-anchor="middle" font-size="9" fill="#3b82f6">Ideal ≥ 2,0× Per Tahun</text></svg>',
    },
    {
      badge: 'Pengendalian Shrinkage',
      title: 'Cegah Kehilangan Stok (Shrinkage) & Stockout dengan ROP',
      caption: 'Reorder Point (ROP) = (Penjualan Harian × Lead Time) + Safety Stock',
      svg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Rumus ROP dan pencegahan shrinkage"><rect x="10" y="16" width="162" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="91" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Reorder Point (ROP)</text><text x="91" y="54" text-anchor="middle" font-size="9" fill="#0f172a">(Laku/Hari × Kirim) + Aman</text><text x="91" y="68" text-anchor="middle" font-size="9" fill="#0284c7">Cegah Rak Kosong (Stockout)</text><rect x="188" y="16" width="162" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="269" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Audit Stock Opname</text><text x="269" y="54" text-anchor="middle" font-size="9" fill="#78350f">Selisih Fisik vs POS</text><text x="269" y="68" text-anchor="middle" font-size="9" fill="#b45309">Tekan Susut ≤ 1%</text></svg>',
    },
  ],
};

export function getCourseSlideVisual(courseId: string, stepIdx = 0): CourseSlideVisual | null {
  const list = SLIDE_VISUAL_BANK[courseId];
  if (!list || list.length === 0) return null;
  const idx = Math.abs(Math.floor(stepIdx)) % list.length;
  return list[idx];
}

export type EngineeringLabId = 'it_jti' | 'ts_sipil' | 'tm_mesin' | 'te_elektro' | 'tk_kimia';

export interface EngineeringLabSlide {
  title: string;
  formulaOrRule: string;
  body: string;
}

export interface EngineeringLabModule {
  id: EngineeringLabId;
  buildingCode: string;
  title: string;
  department: string;
  icon: string;
  accentHex: string;
  conceptSummary: string;
  keyFormulas: string[];
  comparisonCards: Array<{ label: string; spec: string; useCase: string }>;
  slides: EngineeringLabSlide[];
  workedExample: string;
  handsOn: {
    prompt: string;
    placeholder: string;
    expectedNumeric: number;
    tolerance: number;
    successExplain: string;
    wrongDiagnostic: string;
  };
  drills: DrillItem[];
}

export const ENGINEERING_LAB_ORDER: EngineeringLabId[] = ['it_jti', 'ts_sipil', 'tm_mesin', 'te_elektro', 'tk_kimia'];

export const ENGINEERING_LAB_MODULES: Record<EngineeringLabId, EngineeringLabModule> = {
  it_jti: {
    id: 'it_jti',
    buildingCode: 'JTI Tower',
    title: 'Rekayasa Perangkat Lunak, Algoritma & Performa Server',
    department: 'Jurusan Teknologi Informasi (JTI)',
    icon: '💻',
    accentHex: '#2563eb',
    conceptSummary:
      'Efisiensi sistem informasi ditentukan oleh kompleksitas waktu algoritma (Big-O), indeksasi basis data B-Tree, dan kapasitas throughput server (req/detik) agar aplikasi kampus tetap responsif saat puncak akses SIAKAD.',
    keyFormulas: [
      'Throughput Sistem = (Worker Threads × 1000ms) ÷ Latency rata-rata (ms)',
      'Binary Search / Index B-Tree: O(log₂ n) langkah vs Linear Scan O(n)',
      'Hukum Amdahl: Speedup maksimal dibatasi oleh porsi proses yang tidak bisa diparalelkan',
    ],
    comparisonCards: [
      { label: 'O(1) Hash Map', spec: '~1 langkah konstan', useCase: 'Lookup NIM atau cache sesi login' },
      { label: 'O(log n) B-Tree', spec: '~20 langkah untuk 1 juta data', useCase: 'Pencarian indeks SQL terurut' },
      { label: 'O(n²) Nested Loop', spec: '10⁶ operasi untuk 1.000 baris', useCase: 'Anti-pattern pada join tanpa indeks' },
    ],
    slides: [
      {
        title: '1. Kompleksitas Algoritma & Indeksasi',
        formulaOrRule: 'Linear Scan O(n) vs Binary Search / B-Tree O(log₂ n)',
        body: 'Untuk 1 juta baris data mahasiswa, pencarian berurutan butuh hingga 1.000.000 pengecekan, sedangkan indeks B-Tree hanya memerlukan ~20 lompatan node.',
      },
      {
        title: '2. Kapasitas Server & Throughput API',
        formulaOrRule: 'Throughput = (Worker Threads × 1000 ms) ÷ Latency (ms)',
        body: 'Menambah worker tanpa menyingkirkan query lambat tidak optimal; kurangi latency database dengan JOIN & caching agar antrean SIAKAD lancar.',
      },
      {
        title: '3. Menghindari N+1 Query & Bottleneck',
        formulaOrRule: '1 Kueri Batch / JOIN menggantikan 1 + N Kueri Loop',
        body: 'Menggabungkan data mahasiswa dan nilai dalam 1 kueri SQL JOIN memangkas round-trip jaringan hingga 95%.',
      },
    ],
    workedExample:
      'Jika sebuah server memiliki 8 worker thread dan rata-rata waktu proses 1 permintaan adalah 25 ms, maka throughput = (8 × 1000) / 25 = 320 req/detik.',
    handsOn: {
      prompt: 'Lab JTI memiliki 12 worker aktif dengan rata-rata latency API 20 ms per request. Hitung throughput maksimal dalam req/detik!',
      placeholder: 'Masukkan angka req/detik (contoh: 600)',
      expectedNumeric: 600,
      tolerance: 1,
      successExplain: 'Benar! Throughput = (12 × 1000 ms) ÷ 20 ms = 600 req/detik.',
      wrongDiagnostic: 'Gunakan rumus: (Jumlah Worker × 1000) ÷ Latency ms.',
    },
    drills: [
      {
        level: 'dasar',
        question: 'Untuk mencari 1 NIM mahasiswa dari 1.048.576 data terurut menggunakan Binary Search O(log₂ n), kira-kira berapa perbandingan maksimum yang diperlukan?',
        options: ['20 langkah', '1.024 langkah', '524.288 langkah', '1.048.576 langkah'],
        correctIdx: 0,
        mistakeReasons: [
          'Tepat! Karena 2²⁰ = 1.048.576, Binary Search hanya butuh maksimal ~20 perbandingan.',
          '1.024 adalah akar kuadrat (√n), bukan log₂(n).',
          '524.288 adalah rata-rata linear scan tanpa indeks.',
          '1.048.576 adalah skenario terburuk linear scan O(n).',
        ],
        hint: 'Ingat 2¹⁰ = 1.024 sehingga 2²⁰ ≈ 1 juta.',
        principle: 'Indeks B-Tree / Binary Search memangkas pencarian jutaan baris menjadi ~20 operasi.',
      },
      {
        level: 'menengah',
        question: 'Sebuah halaman web mengirim 40 query SQL identik berulang di dalam loop untuk menampilkan daftar dosen. Apa nama masalah performa ini dan solusinya?',
        options: ['Deadlock — restart server tiap jam', 'N+1 Query Problem — selesaikan dengan JOIN atau batch IN', 'Memory Leak — ganti monitor', 'XSS — ubah warna tombol'],
        correctIdx: 1,
        mistakeReasons: [
          'Deadlock terjadi saat dua transaksi saling mengunci baris secara bersamaan.',
          'Benar! N+1 Query Problem diatasi dengan eager loading / SQL JOIN agar cukup 1-2 kueri saja.',
          'Memory leak berkaitan dengan alokasi RAM yang tak dilepas, bukan jumlah kueri berulang.',
          'XSS adalah kerentanan injeksi skrip pada browser, bukan bottleneck N+1 query.',
        ],
        hint: '1 kueri induk + N kueri anak berulang disebut masalah apa?',
        principle: 'Kurangi round-trip jaringan database dengan JOIN atau eager batching.',
      },
    ],
  },
  ts_sipil: {
    id: 'ts_sipil',
    buildingCode: 'Teknik Sipil',
    title: 'Mekanika Rekayasa, Momen Lentur Balok & Teknologi Beton',
    department: 'Jurusan Teknik Sipil',
    icon: '🏗️',
    accentHex: '#d97706',
    conceptSummary:
      'Struktur bangunan & jembatan harus menahan beban mati dan beban hidup secara aman. Insinyur sipil menghitung reaksi tumpuan, momen lentur maksimum (M_max), serta proporsi mutu beton K-300 / fc′.',
    keyFormulas: [
      'Balok Sederhana Beban Merata q: M_max = (q × L²) ÷ 8 (kNm)',
      'Balok Sederhana Beban Terpusat P di tengah: M_max = (P × L) ÷ 4 (kNm)',
      'Tegangan Tekan Beton: σ = Gaya Tekan (N) ÷ Luas Penampang (mm²) [MPa]',
    ],
    comparisonCards: [
      { label: 'Mutu K-175 / K-225', spec: '~14,5–18,6 MPa', useCase: 'Rumah tinggal & jalan setapak non-struktural' },
      { label: 'Mutu K-300 (fc′ 25 MPa)', spec: '25 MPa kuat tekan', useCase: 'Pelat lantai gedung kampus & ruko bertingkat' },
      { label: 'Mutu K-400+ (Prategang)', spec: '>= 33 MPa', useCase: 'Gelagar jembatan rangka & bentang panjang' },
    ],
    slides: [
      {
        title: '1. Gaya Dalam & Momen Lentur Balok',
        formulaOrRule: 'M_max = (q × L²) ÷ 8 (merata) | (P × L) ÷ 4 (terpusat)',
        body: 'Karena bentang L berpangkat dua pada beban merata, memperlebar bentang 2× menaikkan momen lentur 4× lipat.',
      },
      {
        title: '2. Mutu Beton & Uji Slump',
        formulaOrRule: 'Slump 7,5–10 cm (K-300 / fc′ 25 MPa)',
        body: 'Air berlebih memudahkan pengecoran tetapi menurunkan kekuatan beton setelah mengeras akibat pori-pori kapiler.',
      },
      {
        title: '3. Faktor Keamanan Struktur',
        formulaOrRule: 'Kapasitas Rencana ϕMn ≥ Momen Terfaktor Mu',
        body: 'Setiap balok dan kolom jembatan dirancang dengan margin beban hidup + mati agar tidak terjadi lendutan berlebih.',
      },
    ],
    workedExample:
      'Balok jembatan sederhana sepanjang L = 6 m memikul beban merata q = 20 kN/m. Momen lentur maksimum di tengah bentang = (20 × 6²) / 8 = 720 / 8 = 90 kNm.',
    handsOn: {
      prompt: 'Sebuah balok tumpuan sendi-rol bentang L = 8 m menahan beban merata q = 15 kN/m. Hitung Momen Lentur Maksimum (M_max) dalam kNm!',
      placeholder: 'Masukkan nilai kNm (contoh: 120)',
      expectedNumeric: 120,
      tolerance: 0.5,
      successExplain: 'Tepat! M_max = (15 × 8²) ÷ 8 = (15 × 64) ÷ 8 = 120 kNm.',
      wrongDiagnostic: 'Gunakan rumus balok sederhana beban merata: M_max = (q × L²) ÷ 8.',
    },
    drills: [
      {
        level: 'dasar',
        question: 'Apa tujuan utama uji Slump (kerucut Abrams) pada beton segar sebelum dituang ke bekisting struktur Polinema?',
        options: [
          'Mengukur tingkat kelecakan/workability adukan agar mudah dipadatkan tanpa segregasi',
          'Mengukur kadar besi tulangan di dalam tiang',
          'Mengubah warna semen menjadi putih',
          'Mempercepat pengerasan dalam 2 detik',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Uji slump menilai konsistensi/workability campuran air-semen-agregat sebelum pengecoran.',
          'Ketebalan/jumlah tulangan diperiksa dengan gambar kerja & cover meter, bukan kerucut slump.',
          'Uji slump tidak mengubah warna material.',
          'Beton mencapai kekuatan desain utama pada umur standar 28 hari, bukan 2 detik.',
        ],
        hint: 'Slump mengukur seberapa mudah adukan beton segar mengalir dan dipadatkan.',
        principle: 'Terlalu sedikit air membuat beton keropos; terlalu banyak air menurunkan kuat tekan.',
      },
      {
        level: 'menengah',
        question: 'Jika bentang balok sederhana digandakan dari 4 m menjadi 8 m dengan beban merata q tetap sama, bagaimana perubahan momen lentur maksimumnya?',
        options: ['Tetap sama', 'Naik 2 kali lipat', 'Naik 4 kali lipat', 'Turun setengahnya'],
        correctIdx: 2,
        mistakeReasons: [
          'M_max bergantung pada kuadrat panjang bentang L².',
          'Karena L dikuadratkan dalam qL²/8, kenaikannya bukan linear 2×.',
          'Benar! Karena M_max = qL²/8, menggandakan L (×2) menaikkan momen sebesar 2² = 4 kali lipat.',
          'Bentang lebih panjang justru memperbesar gaya lentur.',
        ],
        hint: 'Perhatikan pangkat pada variabel L di rumus M_max = qL²/8.',
        principle: 'Kekakuan & tinggi balok harus ditingkatkan proporsional terhadap L² pada bentang lebar.',
      },
    ],
  },
  tm_mesin: {
    id: 'tm_mesin',
    buildingCode: 'Teknik Mesin',
    title: 'Transmisi Roda Gigi, Torsi Mekanik & Pemesinan CNC',
    department: 'Jurusan Teknik Mesin',
    icon: '⚙️',
    accentHex: '#475569',
    conceptSummary:
      'Di bengkel manufaktur dan otomotif Teknik Mesin, rasio roda gigi menyeimbangkan kecepatan putar (RPM) dan torsi (Nm), sementara proses bubut/frais CNC menghitung kecepatan potong (Cs) dan putaran spindel optimal.',
    keyFormulas: [
      'Rasio Gigi (i) = Z_driven ÷ Z_driver = RPM_in ÷ RPM_out',
      'Torsi Keluaran (ideal) = Torsi Input × Rasio Gigi × Efisiensi (η)',
      'Putaran Spindel CNC: n = (1000 × Cs) ÷ (π × D) [RPM]',
    ],
    comparisonCards: [
      { label: 'Reduksi Besar (i > 3)', spec: 'Torsi besar, RPM turun', useCase: 'Gigi 1 tanjakan curam atau hoist gantry crane' },
      { label: 'Direct Drive (i = 1)', spec: 'Torsi & RPM seimbang', useCase: 'Efisiensi mekanis tertinggi di jalur datar' },
      { label: 'Overdrive (i < 1)', spec: 'RPM tinggi, torsi kecil', useCase: 'Melaju konstan hemat bahan bakar di jalan tol' },
    ],
    slides: [
      {
        title: '1. Hukum Transmisi Roda Gigi',
        formulaOrRule: 'i = Z_out ÷ Z_in = RPM_in ÷ RPM_out',
        body: 'Saat roda gigi penggerak kecil memutar roda gigi keluaran besar, kecepatan RPM turun proporsional namun torsi berlipat ganda.',
      },
      {
        title: '2. Pemesinan Bubut & Frais CNC',
        formulaOrRule: 'n = (1000 × Cs) ÷ (π × D) [RPM]',
        body: 'Menjaga Constant Surface Speed (Cs) penting agar pahat karbida awet dan permukaan komponen presisi.',
      },
      {
        title: '3. Efisiensi & Keselamatan Bengkel',
        formulaOrRule: 'Daya Output = Daya Input × Efisiensi Mekanis (η)',
        body: 'Pelumasan teratur mengurangi gesekan antar-gigi sekaligus menekan rugi panas di kotak transmisi.',
      },
    ],
    workedExample:
      'Motor berputar 1800 RPM dengan torsi 20 Nm memutar roda gigi penggerak 15 gigi ke roda gigi keluaran 45 gigi (efisiensi 100%). Rasio i = 45/15 = 3, sehingga putaran output 600 RPM dengan torsi 60 Nm.',
    handsOn: {
      prompt: 'Roda gigi penggerak (20 gigi) memutar roda gigi keluaran (80 gigi). Jika torsi motor input 25 Nm (abaikan rugi gesek), berapa torsi keluaran dalam Nm?',
      placeholder: 'Masukkan torsi Nm (contoh: 100)',
      expectedNumeric: 100,
      tolerance: 0.5,
      successExplain: 'Tepat! Rasio i = 80 ÷ 20 = 4, sehingga Torsi Out = 25 Nm × 4 = 100 Nm.',
      wrongDiagnostic: 'Hitung rasio i = Z_out ÷ Z_in, lalu kalikan dengan torsi input.',
    },
    drills: [
      {
        level: 'dasar',
        question: 'Dalam mesin bubut CNC, jika diameter benda kerja (D) makin kecil sementara kecepatan potong (Cs) material tetap, bagaimana pengaturan putaran spindel (RPM)?',
        options: ['RPM harus dinaikkan', 'RPM harus diturunkan ke nol', 'RPM selalu tetap sama tanpa peduli diameter', 'Arah putaran dibalik setiap 5 detik'],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Dari n = (1000·Cs)/(π·D), diameter D lebih kecil butuh RPM lebih tinggi agar kecepatan potong tetap optimal.',
          'RPM nol berarti pahat tidak bisa memotong dan bisa mematahkan insert.',
          'Diameter berada di penyebut rumus sehingga memengaruhi RPM secara langsung.',
          'Arah putaran harus sesuai geometri pahat agar tidak patah.',
        ],
        hint: 'Lihat posisi diameter D sebagai pembagi pada rumus n = (1000 × Cs) ÷ (π × D).',
        principle: 'Constant Surface Speed (CSS) menjaga keawetan pahat karbida & kehalusan permukaan.',
      },
      {
        level: 'menengah',
        question: 'Mengapa sistem gantry crane bengkel Teknik Mesin memakai transmisi reduksi besar + puli majemuk saat mengangkat mesin bubut seberat 1,2 ton?',
        options: [
          'Untuk memperbesar gaya/torsi angkat menggunakan daya motor listrik yang terukur',
          'Agar beban terasa lebih berat bagi motor',
          'Supaya kabel baja berputar lebih cepat dari kecepatan suara',
          'Untuk menghilangkan gaya gravitasi bumi',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Keuntungan mekanis menukar kecepatan gerak dengan pelipatgandaan gaya/torsi aman.',
          'Tujuan transmisi reduksi justru meringankan beban torsi yang harus dipikul poros motor.',
          'Gerakan hoist harus pelan dan terkendali demi keselamatan kerja bengkel.',
          'Gaya gravitasi tetap sama, yang berubah adalah gaya tarik per lilitan tali/rasio gigi.',
        ],
        hint: 'Kekekalan daya: P = T × ω, bila kecepatan sudut ω diperkecil maka T membesar.',
        principle: 'Keuntungan mekanis menukar kecepatan menjadi torsi & kontrol presisi.',
      },
    ],
  },
  te_elektro: {
    id: 'te_elektro',
    buildingCode: 'Teknik Elektro (AG–AN)',
    title: 'Rangkaian Listrik, Daya & Sistem Energi Surya Kampus',
    department: 'Jurusan Teknik Elektro',
    icon: '⚡',
    accentHex: '#eab308',
    conceptSummary:
      'Teknik Elektro merancang distribusi daya listrik yang efisien, sistem kendali PLC/mikrokontroler, serta integrasi Panel Surya atap gedung AG–AN untuk menekan beban listrik puncak dan emisi karbon.',
    keyFormulas: [
      'Hukum Ohm: V = I × R  (Volt = Ampere × Ohm)',
      'Daya Listrik DC / Aktif: P = V × I × cos φ  [Watt]',
      'Energi Harian Panel Surya (Wh) = Kapasitas Wp × Peak Sun Hours × Efisiensi Sistem',
    ],
    comparisonCards: [
      { label: 'Beban Resistif (cos φ = 1)', spec: 'Lampu pijar / pemanas', useCase: 'Tidak menimbulkan daya reaktif tambahan' },
      { label: 'Beban Induktif (cos φ < 0.85)', spec: 'Motor AC / kompresor', useCase: 'Perlu kapasitor bank untuk koreksi faktor daya' },
      { label: 'PLTS Atap Off/On-Grid', spec: 'Panel PV + Inverter MPPT', useCase: 'Suplai daya bersih lab elektronika siang hari' },
    ],
    slides: [
      {
        title: '1. Hukum Ohm & Rangkaian Seri-Paralel',
        formulaOrRule: 'V = I × R  |  R_paralel (n identik) = R ÷ n',
        body: 'Pada rangkaian paralel, tegangan sama di setiap cabang sementara hambatan total menurun sehingga arus terbagi merata.',
      },
      {
        title: '2. Daya Listrik & Koreksi Faktor Daya',
        formulaOrRule: 'P = V × I × cos φ = V² ÷ R [Watt]',
        body: 'Motor bengkel memiliki beban induktif (cos φ rendah) sehingga perlu kapasitor bank agar tagihan kVA gedung hemat.',
      },
      {
        title: '3. PLTS Atap & Kontroler MPPT',
        formulaOrRule: 'Energi Harian = Wp × Peak Sun Hours × η',
        body: 'MPPT terus menyelaraskan tegangan dan arus panel surya agar selalu beroperasi di titik daya puncak (MPP).',
      },
    ],
    workedExample:
      'Sebuah array panel surya berkapasitas 5.000 Wp menerima 4 jam penyinaran efektif (Peak Sun Hours) dengan efisiensi sistem 80%. Energi bersih = 5.000 × 4 × 0,8 = 16.000 Wh = 16 kWh/hari.',
    handsOn: {
      prompt: 'Sebuah sensor & kontroler terhubung ke catu daya V = 24 Volt dengan hambatan total R = 6 Ohm. Hitung daya listrik yang diserap rangkaian dalam Watt (P = V² ÷ R)!',
      placeholder: 'Masukkan daya dalam Watt (contoh: 96)',
      expectedNumeric: 96,
      tolerance: 0.5,
      successExplain: 'Benar! Arus I = 24 / 6 = 4 A, sehingga Daya P = V × I = 24 × 4 = 96 Watt.',
      wrongDiagnostic: 'Hitung dulu arus I = V ÷ R, kemudian kalikan P = V × I.',
    },
    drills: [
      {
        level: 'dasar',
        question: 'Jika 3 resistor masing-masing bernilai 12 Ω dirangkai secara PARALEL, berapa hambatan pengganti totalnya?',
        options: ['36 Ω', '12 Ω', '4 Ω', '3 Ω'],
        correctIdx: 2,
        mistakeReasons: [
          '36 Ω adalah hasil jika dirangkai SERI (12+12+12).',
          '12 Ω adalah nilai satu resistor tunggal.',
          'Benar! Untuk n resistor identik paralel: R_total = R ÷ n = 12 ÷ 3 = 4 Ω.',
          '3 Ω salah pembagian (12 ÷ 4).',
        ],
        hint: 'Rangkaian paralel identik membagi hambatan dengan jumlah cabangnya: R/n.',
        principle: 'Rangkaian paralel menurunkan hambatan total dan menjaga tegangan tiap cabang sama.',
      },
      {
        level: 'menengah',
        question: 'Mengapa panel surya modern di atap Gedung Elektro dilengkapi pengendali MPPT (Maximum Power Point Tracking)?',
        options: [
          'Melacak titik tegangan & arus optimal secara dinamis agar daya panen maksimum meski intensitas matahari berubah',
          'Mengubah sinar bulan menjadi listrik 10 MW',
          'Mendinginkan ruang server dengan es batu',
          'Menghilangkan kebutuhan kabel tembaga seluruhnya',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Tepat! MPPT menyesuaikan impedansi beban agar modul PV selalu bekerja di titik daya puncak (P_max).',
          'Energi surya hanya efektif memanen radiasi matahari siang hari.',
          'MPPT adalah konverter elektronika daya, bukan pendingin mekanis.',
          'Instalasi PV tetap membutuhkan kabel DC/AC berstandar aman.',
        ],
        hint: 'MPPT memaksimalkan perkalian V × I pada kurva karakteristik panel surya.',
        principle: 'MPPT dapat meningkatkan panen energi PLTS 15–30% dibanding kontroler PWM biasa.',
      },
    ],
  },
  tk_kimia: {
    id: 'tk_kimia',
    buildingCode: 'Teknik Kimia (AO–AQ)',
    title: 'Neraca Massa Reaktor, Molaritas & Kontrol pH Proses',
    department: 'Jurusan Teknik Kimia',
    icon: '⚗️',
    accentHex: '#14b8a6',
    conceptSummary:
      'Teknik Kimia mengubah bahan baku menjadi produk bernilai tinggi melalui reaktor, menara distilasi, dan pengendalian kualitas seperti molaritas larutan, derajat keasaman pH, serta hukum gas ideal.',
    keyFormulas: [
      'Molaritas (M) = Mol zat terlarut (n) ÷ Volume larutan (Liter)',
      'Pengenceran Larutan: M₁ × V₁ = M₂ × V₂',
      'pH Asam Kuat: pH = −log₁₀[H⁺] | pH Netral (25°C) = 7,0',
    ],
    comparisonCards: [
      { label: 'pH 0 – 6,9 (Asam)', spec: '[H⁺] > 10⁻⁷ M', useCase: 'Titrasi asam asetat & kontrol katalis asam' },
      { label: 'pH 7,0 (Netral)', spec: '[H⁺] = [OH⁻] = 10⁻⁷ M', useCase: 'Air murni & limbah olahan aman buang' },
      { label: 'pH 7,1 – 14 (Basa)', spec: '[OH⁻] > 10⁻⁷ M', useCase: 'Netralisasi limbah asam dengan NaOH' },
    ],
    slides: [
      {
        title: '1. Stoikiometri & Pengenceran Larutan',
        formulaOrRule: 'M₁ × V₁ = M₂ × V₂',
        body: 'Jumlah mol zat terlarut sebelum dan sesudah ditambah pelarut (akuades) selalu konstan selama tidak ada reaksi kimia.',
      },
      {
        title: '2. Skala Logaritmik Derajat Keasaman (pH)',
        formulaOrRule: 'pH = −log₁₀[H⁺]  (Netral = 7,0 pada 25°C)',
        body: 'Turun 1 angka pH berarti keasaman melonjak 10 kali lipat, sehingga netralisasi limbah industri harus presisi.',
      },
      {
        title: '3. Pemisahan Distilasi & Neraca Massa',
        formulaOrRule: 'Massa Masuk = Massa Keluar + Akumulasi',
        body: 'Kolom distilasi memisahkan etanol (~78,4°C) dan air (100°C) berdasarkan perbedaan volatilitas dan kesetimbangan uap-cair.',
      },
    ],
    workedExample:
      'Di Lab Kimia AO–AQ, 200 mL larutan HCl 0,5 M diencerkan dengan akuades hingga volume akhir 1.000 mL. Konsentrasi akhir M₂ = (0,5 × 200) / 1.000 = 0,1 M.',
    handsOn: {
      prompt: 'Sebanyak 100 mL larutan NaOH 2 M diencerkan menjadi volume total 500 mL di lemari asam. Hitung konsentrasi akhir (M₂) dalam Molar (contoh: 0.4)!',
      placeholder: 'Masukkan angka Molar (contoh: 0.4)',
      expectedNumeric: 0.4,
      tolerance: 0.02,
      successExplain: 'Tepat! M₂ = (M₁ × V₁) ÷ V₂ = (2 × 100) ÷ 500 = 0,4 M.',
      wrongDiagnostic: 'Gunakan rumus pengenceran M₁ × V₁ = M₂ × V₂.',
    },
    drills: [
      {
        level: 'dasar',
        question: 'Jika konsentrasi ion [H⁺] dalam larutan asam kuat HCl adalah 0,001 M (10⁻³ M), berapakah nilai pH larutan tersebut?',
        options: ['pH 1', 'pH 3', 'pH 7', 'pH 11'],
        correctIdx: 1,
        mistakeReasons: [
          'pH 1 sesuai dengan konsentrasi 0,1 M (10⁻¹).',
          'Benar! pH = −log₁₀(10⁻³) = 3.',
          'pH 7 adalah kondisi netral [H⁺] = 10⁻⁷ M.',
          'pH 11 bersifat basa kuat, bukan asam.',
        ],
        hint: '0,001 = 10⁻³, lalu terapkan pH = −log₁₀(10⁻³).',
        principle: 'Setiap penurunan 1 satuan pH berarti keasaman [H⁺] meningkat 10 kali lipat.',
      },
      {
        level: 'menengah',
        question: 'Dalam kolom distilasi pemisahan campuran etanol-air di Teknik Kimia, sifat fisika apa yang menjadi dasar pemisahan dua komponen cair?',
        options: [
          'Perbedaan titik didih dan volatilitas relatif kedua komponen',
          'Perbedaan warna botol kaca penampung',
          'Sifat magnetik dari molekul air murni',
          'Massa jenis beton pondasi kolom',
        ],
        correctIdx: 0,
        mistakeReasons: [
          'Benar! Komponen lebih volatil (etanol ~78,4°C) menguap lebih dulu dibanding air (100°C).',
          'Warna wadah tidak memengaruhi pemisahan fasa uap-cair.',
          'Pemisahan etanol-air tidak menggunakan medan magnet.',
          'Pondasi kolom bersifat struktural, bukan mekanisme pemisahan termodinamika.',
        ],
        hint: 'Distilasi memisahkan campuran cair dengan pemanasan bertingkat.',
        principle: 'Kesetimbangan uap-cair (VLE) mengandalkan selisih titik didih komponen.',
      },
    ],
  },
};

export function evaluateEngineeringLabAnswer(
  labId: EngineeringLabId,
  rawInput: string,
): { ok: boolean; feedback: string } {
  const mod = ENGINEERING_LAB_MODULES[labId];
  if (!mod) return { ok: false, feedback: 'Modul teknik tidak ditemukan.' };
  const clean = String(rawInput || '')
    .trim()
    .toLowerCase()
    .replace(/req\/s|req\/detik|knm|nm|watt|w|molar|m\b/g, '')
    .replace(/,/g, '.')
    .trim();
  const val = Number(clean);
  if (!clean || !Number.isFinite(val)) {
    return { ok: false, feedback: 'Masukkan angka jawaban yang valid.' };
  }
  if (Math.abs(val - mod.handsOn.expectedNumeric) <= mod.handsOn.tolerance) {
    return { ok: true, feedback: mod.handsOn.successExplain };
  }
  return { ok: false, feedback: mod.handsOn.wrongDiagnostic };
}

/* ---------- Daily Mastery Target, Cross-Question Diagnostics & Sprint Mode ---------- */

export const DAILY_MASTERY_TARGET = 100;

export type MasteryActivityKind = 'concept' | 'simulator' | 'sprint' | 'drill' | 'recall';

export interface DailyMasteryState {
  dayIndex: number;
  points: number;
  streak: number;
  lastCompletedDay: number;
  goalClaimedDay: number;
  activities: Record<MasteryActivityKind, number>;
}

export function createDefaultDailyMastery(dayIndex = 0): DailyMasteryState {
  return {
    dayIndex,
    points: 0,
    streak: 0,
    lastCompletedDay: -1,
    goalClaimedDay: -1,
    activities: {
      concept: 0,
      simulator: 0,
      sprint: 0,
      drill: 0,
      recall: 0,
    },
  };
}

export function normalizeDailyMastery(raw: Partial<DailyMasteryState> | null | undefined, currentDayIndex: number): DailyMasteryState {
  const day = Math.max(0, Math.floor(Number(currentDayIndex) || 0));
  if (!raw || typeof raw !== 'object') {
    return createDefaultDailyMastery(day);
  }
  const prevDay = Math.max(0, Math.floor(Number(raw.dayIndex) || 0));
  const lastDone = typeof raw.lastCompletedDay === 'number' ? Math.floor(raw.lastCompletedDay) : -1;
  const streakBase = Math.max(0, Math.floor(Number(raw.streak) || 0));
  if (prevDay !== day) {
    const keepStreak = lastDone === day - 1 ? streakBase : 0;
    return {
      dayIndex: day,
      points: 0,
      streak: keepStreak,
      lastCompletedDay: lastDone,
      goalClaimedDay: typeof raw.goalClaimedDay === 'number' ? Math.floor(raw.goalClaimedDay) : -1,
      activities: { concept: 0, simulator: 0, sprint: 0, drill: 0, recall: 0 },
    };
  }
  const act = raw.activities || ({} as Record<MasteryActivityKind, number>);
  return {
    dayIndex: day,
    points: Math.max(0, Math.min(999, Math.round(Number(raw.points) || 0))),
    streak: streakBase,
    lastCompletedDay: lastDone,
    goalClaimedDay: typeof raw.goalClaimedDay === 'number' ? Math.floor(raw.goalClaimedDay) : -1,
    activities: {
      concept: Math.max(0, Number(act.concept) || 0),
      simulator: Math.max(0, Number(act.simulator) || 0),
      sprint: Math.max(0, Number(act.sprint) || 0),
      drill: Math.max(0, Number(act.drill) || 0),
      recall: Math.max(0, Number(act.recall) || 0),
    },
  };
}

export function recordMasteryActivity(
  raw: Partial<DailyMasteryState> | null | undefined,
  currentDayIndex: number,
  kind: MasteryActivityKind,
  pts: number,
): { nextState: DailyMasteryState; gainedPts: number; pct: number; justReachedGoal: boolean } {
  const cur = normalizeDailyMastery(raw, currentDayIndex);
  const gain = Math.max(1, Math.min(60, Math.round(Number(pts) || 0)));
  const prevPts = cur.points;
  const nextPts = prevPts + gain;
  const reachedNow = prevPts < DAILY_MASTERY_TARGET && nextPts >= DAILY_MASTERY_TARGET;
  const nextStreak =
    nextPts >= DAILY_MASTERY_TARGET && cur.lastCompletedDay !== cur.dayIndex
      ? (cur.lastCompletedDay === cur.dayIndex - 1 ? cur.streak + 1 : Math.max(1, cur.streak))
      : cur.streak;
  const nextState: DailyMasteryState = {
    ...cur,
    points: nextPts,
    streak: nextStreak,
    lastCompletedDay: nextPts >= DAILY_MASTERY_TARGET ? cur.dayIndex : cur.lastCompletedDay,
    activities: {
      ...cur.activities,
      [kind]: (cur.activities[kind] || 0) + 1,
    },
  };
  return {
    nextState,
    gainedPts: gain,
    pct: Math.min(100, Math.round((nextPts / DAILY_MASTERY_TARGET) * 100)),
    justReachedGoal: reachedNow && cur.goalClaimedDay !== cur.dayIndex,
  };
}

export function getDailyMasterySummary(raw: Partial<DailyMasteryState> | null | undefined, currentDayIndex: number): {
  points: number;
  target: number;
  pct: number;
  streak: number;
  completed: boolean;
  totalActions: number;
} {
  const st = normalizeDailyMastery(raw, currentDayIndex);
  const totalActions =
    st.activities.concept +
    st.activities.simulator +
    st.activities.sprint +
    st.activities.drill +
    st.activities.recall;
  return {
    points: st.points,
    target: DAILY_MASTERY_TARGET,
    pct: Math.min(100, Math.round((st.points / DAILY_MASTERY_TARGET) * 100)),
    streak: st.streak,
    completed: st.points >= DAILY_MASTERY_TARGET,
    totalActions,
  };
}

export interface QuizDiagnosisResult {
  reason: string;
  principle: string;
  recommendedSlideIdx: number;
  recommendedSlideLabel: string;
}

const SLIDE_KEYWORD_MAP: Record<string, Array<{ slideIdx: number; keywords: RegExp }>> = {
  eng: [
    { slideIdx: 0, keywords: /greeting|register|slang|salutation|tamu|salam/i },
    { slideIdx: 1, keywords: /modal|would you mind|could you|request|sopan/i },
    { slideIdx: 2, keywords: /sincerely|faithfully|fob|cif|quotation|invoice|credit note|discount/i },
    { slideIdx: 3, keywords: /telepon|phone|hold|put you through|nato|verif/i },
    { slideIdx: 4, keywords: /presentasi|presentation|slide|chart|signpost/i },
    { slideIdx: 5, keywords: /mom|notulensi|negosiasi|kompromi|komplain/i },
  ],
  tax: [
    { slideIdx: 0, keywords: /npwp|subjek|ptkp|objek/i },
    { slideIdx: 1, keywords: /ter|pph\s*21|pmk\s*168|bruto|lapisan/i },
    { slideIdx: 2, keywords: /ppn|11\/12|pmk\s*131|dpp|faktur|masukan|keluaran/i },
    { slideIdx: 3, keywords: /umkm|0,5%|final|pp\s*55/i },
  ],
  lap: [
    { slideIdx: 0, keywords: /neraca|aset|liabilitas|ekuitas|balance|persamaan/i },
    { slideIdx: 1, keywords: /laba|rugi|hpp|margin|omzet|pendapatan/i },
    { slideIdx: 2, keywords: /bep|impas|rasio|roa|der|current|kas/i },
  ],
  sdm: [
    { slideIdx: 0, keywords: /pkwt|pkwtt|kontrak|siklus|paklaring/i },
    { slideIdx: 1, keywords: /rekrutmen|seleksi|star|onboarding|mcu/i },
    { slideIdx: 2, keywords: /job|uraian|spesifikasi|analisis jabatan/i },
    { slideIdx: 3, keywords: /lembur|173|bpjs|upah|payroll|fte/i },
  ],
  web: [
    { slideIdx: 0, keywords: /pk|primary|fk|foreign|erd|relasi|3nf|normalisasi/i },
    { slideIdx: 1, keywords: /post|get|http|injection|keamanan|prepared/i },
    { slideIdx: 2, keywords: /select|where|order by|group by|sql|query/i },
  ],
  rit: [
    { slideIdx: 0, keywords: /fifo|fefo|kedaluwarsa|rak|planogram|eye-level/i },
    { slideIdx: 1, keywords: /margin|markup|bep|gmroi/i },
    { slideIdx: 2, keywords: /rop|reorder|safety|lead time|eoq|shrinkage/i },
  ],
};

export function inferPrincipleSlideIndex(courseId: string, questionText: string, totalSlides = 3): number {
  const rules = SLIDE_KEYWORD_MAP[courseId];
  if (rules) {
    for (const r of rules) {
      if (r.keywords.test(questionText)) {
        return Math.max(0, Math.min(totalSlides - 1, r.slideIdx));
      }
    }
  }
  const mod = COURSE_PEDAGOGY[courseId];
  if (mod && mod.step5Drills) {
    for (let i = 0; i < mod.step5Drills.length; i++) {
      if (questionText.toLowerCase().includes(mod.step5Drills[i].principle.slice(0, 14).toLowerCase())) {
        return Math.max(0, Math.min(totalSlides - 1, i));
      }
    }
  }
  return 0;
}

export function getQuizDiagnosisAndSlide(
  courseId: string,
  opts: {
    question: string;
    explanation: string;
    type: 'mc' | 'input' | 'order';
    chosenText?: string;
    rawInput?: string;
    expectedList?: Array<string | number>;
    orderMismatchCount?: number;
    totalSlides?: number;
  },
): QuizDiagnosisResult {
  const totalSlides = Math.max(1, opts.totalSlides || 3);
  const slideIdx = inferPrincipleSlideIndex(courseId, `${opts.question} ${opts.explanation}`, totalSlides);
  const mod = COURSE_PEDAGOGY[courseId];

  let reason = opts.explanation;
  if (opts.type === 'input' && opts.rawInput && opts.expectedList) {
    const numDiag = diagnoseInputMistake(opts.rawInput, opts.expectedList, courseId);
    if (numDiag) reason = `${numDiag} ${opts.explanation}`;
  } else if (opts.type === 'order') {
    const wrongPos = opts.orderMismatchCount || 1;
    reason = `Ada ${wrongPos} langkah SOP yang posisinya tertukar. Perhatikan ketergantungan sebab-akibat antar langkah: ${opts.explanation}`;
  } else if (opts.type === 'mc' && opts.chosenText) {
    reason = `Pilihan "${opts.chosenText.slice(0, 68)}${opts.chosenText.length > 68 ? '…' : ''}" belum tepat. ${opts.explanation}`;
  }

  return {
    reason,
    principle: mod?.step2SimpleExplain || opts.explanation,
    recommendedSlideIdx: slideIdx,
    recommendedSlideLabel: `Slide #${slideIdx + 1}`,
  };
}

export interface SprintQuestionItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIdx: number;
  mistakeReasons: [string, string, string, string];
  principle: string;
  recommendedSlideIdx: number;
  sourceLabel: string;
}

export function buildSprintDeck(courseId: string, maxItems = 5): SprintQuestionItem[] {
  const mod = COURSE_PEDAGOGY[courseId];
  if (!mod) return [];
  const items: SprintQuestionItem[] = [];
  mod.step5Drills.forEach((dr, idx) => {
    items.push({
      id: `${courseId}_drill_${idx}`,
      question: dr.question,
      options: dr.options,
      correctIdx: dr.correctIdx,
      mistakeReasons: dr.mistakeReasons,
      principle: dr.principle,
      recommendedSlideIdx: Math.min(2, idx),
      sourceLabel: `Drill ${dr.level.toUpperCase()}`,
    });
  });
  // Add up to 2 quick-decision cards derived from Active Recall concepts so Sprint always has 5 rapid questions
  const recallPool = mod.step6ActiveRecall || [];
  for (let i = 0; i < recallPool.length && items.length < maxItems; i++) {
    const rc = recallPool[i];
    const d1 = recallPool[(i + 1) % recallPool.length];
    const d2 = recallPool[(i + 2) % recallPool.length];
    const d3 = recallPool[(i + 3) % recallPool.length];
    const rawOpts: [string, string, string, string] = [
      rc.revealAnswer,
      d1.revealAnswer,
      d2.revealAnswer,
      d3.revealAnswer,
    ];
    const shift = (i + 1) % 4;
    const shifted = [0, 1, 2, 3].map((k) => rawOpts[(k - shift + 4) % 4]) as [string, string, string, string];
    const reasons = shifted.map((_, idxOpt) =>
      idxOpt === shift
        ? `Tepat! ${rc.memoryHook}`
        : `Kurang tepat — jawaban itu milik konsep lain. Ingat: ${rc.memoryHook}`,
    ) as [string, string, string, string];
    items.push({
      id: `${courseId}_rc_${i}`,
      question: `[Kilat] ${rc.prompt}`,
      options: shifted,
      correctIdx: shift,
      mistakeReasons: reasons,
      principle: `${rc.memoryHook} — ${rc.revealAnswer}`,
      recommendedSlideIdx: i % 3,
      sourceLabel: 'Active Recall Kilat',
    });
  }
  return items.slice(0, maxItems);
}

export function scoreSprintRun(correctCount: number, totalCount: number, secondsLeft: number, maxCombo: number): {
  accuracyPct: number;
  sprintScore: number;
  masteryPts: number;
  khsQuizBoost: number;
  gradeTag: string;
} {
  const tot = Math.max(1, totalCount);
  const corr = Math.max(0, Math.min(tot, correctCount));
  const accuracyPct = Math.round((corr / tot) * 100);
  const timeBonus = corr > 0 ? Math.max(0, Math.round(secondsLeft * 0.5)) : 0;
  const comboBonus = Math.max(0, maxCombo - 1) * 8;
  const sprintScore = corr * 25 + comboBonus + timeBonus;
  const masteryPts = Math.min(45, 10 + corr * 6 + (accuracyPct >= 80 ? 5 : 0));
  const khsQuizBoost = accuracyPct >= 80 ? 12 : accuracyPct >= 60 ? 8 : 4;
  const gradeTag = accuracyPct >= 90 ? 'Kilat Emas' : accuracyPct >= 75 ? 'Tepat & Cepat' : 'Perlu Latihan Ulang';
  return { accuracyPct, sprintScore, masteryPts, khsQuizBoost, gradeTag };
}


