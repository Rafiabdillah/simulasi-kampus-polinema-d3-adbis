/**
 * Akademi Bisnis Polinema: 6 Tahap (25 Modul Lengkap) + 8 Workbench Aksi Nyata Bisnis + Data Papan Tulis 3D Interaktif.
 */

export type BusinessToolId =
  | 'bmc'
  | 'pricing_bep'
  | 'accounting'
  | 'cashflow_tax'
  | 'marketing_sales'
  | 'ops_pos'
  | 'legal_hr_proj'
  | 'scale_analytics';

export interface BusinessStageDef {
  id: number;
  code: string;
  title: string;
  goal: string;
  accentHex: string;
}

export interface BusinessBoardBar {
  label: string;
  value: number;
  formatted: string;
  colorHex: string;
}

export interface BusinessQuizItem {
  q: string;
  opts: [string, string, string, string];
  ans: number;
  explain: string;
}

export interface BusinessModuleDef {
  id: string;
  number: number;
  stageId: number;
  title: string;
  shortTitle: string;
  tagline: string;
  toolId: BusinessToolId;
  coreConcepts: Array<{ heading: string; detail: string }>;
  formulasOrFramework: string[];
  caseStudy: { title: string; scenario: string; resolution: string };
  boardSpec: {
    summary: string;
    formulaLines: string[];
    chartBars: BusinessBoardBar[];
    quickQuiz: BusinessQuizItem;
  };
  realAction: {
    title: string;
    objective: string;
    checklist: string[];
    deliverableHint: string;
    rewardMoney: number;
    rewardRep: number;
  };
  quiz: BusinessQuizItem[];
}

export interface BusinessToolMeta {
  id: BusinessToolId;
  name: string;
  shortName: string;
  stageLabel: string;
  description: string;
}

export interface BusinessAcademyState {
  completedModules: string[];
  actionsDone: string[];
  boardSolved: string[];
  quizBest: Record<string, number>;
  savedBmc: Record<string, string>;
  posReceipts: Array<{
    id: string;
    label: string;
    total: number;
    dayIndex: number;
  }>;
  ledgerEntries: Array<{
    id: string;
    desc: string;
    kind: 'masuk' | 'keluar';
    amount: number;
  }>;
}

export const BUSINESS_STAGES: BusinessStageDef[] = [
  {
    id: 1,
    code: 'TAHAP 1',
    title: 'Pondasi Pola Pikir & Validasi Dasar',
    goal: 'Memahami bagaimana sebuah bisnis menghasilkan nilai dan uang sebelum mulai menghitung atau membangun sistem.',
    accentHex: '#0e8f9c',
  },
  {
    id: 2,
    code: 'TAHAP 2',
    title: 'Fondasi Angka & Uang (Jangan Sampai Rugi)',
    goal: 'Mampu membaca kesehatan uang dan memastikan setiap transaksi benar-benar menguntungkan.',
    accentHex: '#16a34a',
  },
  {
    id: 3,
    code: 'TAHAP 3',
    title: 'Mesin Penjualan & Pendapatan',
    goal: 'Mendatangkan pembeli secara konsisten dan membangun pendapatan berulang.',
    accentHex: '#f97316',
  },
  {
    id: 4,
    code: 'TAHAP 4',
    title: 'Operasional, Sistem & Kerapian Kerja',
    goal: 'Membuat bisnis berjalan rapi, efisien, dan tidak bergantung penuh pada tenaga satu orang.',
    accentHex: '#2563eb',
  },
  {
    id: 5,
    code: 'TAHAP 5',
    title: 'Kepatuhan, Tim & Eksekusi Skala Menengah',
    goal: 'Mengamankan bisnis secara hukum dan mampu menggerakkan orang lain.',
    accentHex: '#7c3aed',
  },
  {
    id: 6,
    code: 'TAHAP 6',
    title: 'Analisis Strategis & Pengembangan Skala Besar (Scale-Up)',
    goal: 'Mengambil keputusan besar berbasis data dan menjaga bisnis bertahan jangka panjang.',
    accentHex: '#dc2626',
  },
];

export const BUSINESS_TOOLS: BusinessToolMeta[] = [
  {
    id: 'bmc',
    name: '1. Business Model Canvas (9-Blok) & Validasi',
    shortName: 'BMC 9-Blok',
    stageLabel: 'Tahap 1',
    description: 'Susun 9 blok BMC, pilih preset industri, hitung skor kesiapan model bisnis & ekspor ringkasan.',
  },
  {
    id: 'pricing_bep',
    name: '2. Kalkulator HPP, Margin, Diskon & BEP',
    shortName: 'HPP & BEP',
    stageLabel: 'Tahap 2',
    description: 'Hitung HPP penuh (bahan + TK + overhead), diskon bertingkat, komisi, markup, BEP Unit & Rupiah.',
  },
  {
    id: 'accounting',
    name: '3. Pembukuan Jurnal, Laba Rugi & Neraca',
    shortName: 'Jurnal & Neraca',
    stageLabel: 'Tahap 2',
    description: 'Susun Laba Rugi & validasi keseimbangan Neraca (Aset = Liabilitas + Ekuitas) secara real-time.',
  },
  {
    id: 'cashflow_tax',
    name: '4. Manajemen Arus Kas & Kalkulator Pajak',
    shortName: 'Cash Flow & Pajak',
    stageLabel: 'Tahap 2',
    description: 'Proyeksi arus kas bersih, Cash Runway, PPh Final UMKM 0,5% (PP 55/2022) & PPN efektif 11% (PMK 131/2024).',
  },
  {
    id: 'marketing_sales',
    name: '5. Funnel Pemasaran, Closing & Retensi LTV/CAC',
    shortName: 'Funnel & Closing',
    stageLabel: 'Tahap 3',
    description: 'Analisis CAC, LTV, Rasio LTV:CAC, ROAS iklan, closing rate & dampak layanan pelanggan.',
  },
  {
    id: 'ops_pos',
    name: '6. Supply Chain EOQ, Stok ROP & Mesin Kasir POS',
    shortName: 'EOQ & Kasir POS',
    stageLabel: 'Tahap 4',
    description: 'Hitung Economic Order Quantity (EOQ), Reorder Point, defect QC & uji cetak struk Kasir POS.',
  },
  {
    id: 'legal_hr_proj',
    name: '7. Legalitas (UD/CV/PT), SDM & Evaluasi Proyek',
    shortName: 'Legal, SDM & Proyek',
    stageLabel: 'Tahap 5',
    description: 'Rekomendasi bentuk badan usaha, biaya tim & evaluasi jadwal/anggaran proyek (CPI & SPI).',
  },
  {
    id: 'scale_analytics',
    name: '8. Forecasting Tren, Investasi NPV/IRR & Risiko ESG',
    shortName: 'NPV, IRR & Riset',
    stageLabel: 'Tahap 6',
    description: 'Peramalan penjualan kuartal berikutnya, Payback Period, NPV, aproksimasi IRR & skor risiko ESG.',
  },
];

export const BUSINESS_MODULES: BusinessModuleDef[] = [
  // ===================== TAHAP 1 =====================
  {
    id: 'biz_01_bmc',
    number: 1,
    stageId: 1,
    title: 'Model Bisnis (Business Model Canvas)',
    shortTitle: 'Business Model Canvas',
    tagline: 'Memahami cara kerja bisnis secara utuh (pembeli, nilai, arus uang, dan struktur biaya).',
    toolId: 'bmc',
    coreConcepts: [
      {
        heading: 'Sisi Kanan (Nilai & Pelanggan)',
        detail: 'Customer Segments, Value Propositions, Channels, Customer Relationships, dan Revenue Streams menjawab siapa pembelinya dan kenapa mereka mau membayar.',
      },
      {
        heading: 'Sisi Kiri (Efisiensi & Eksekusi)',
        detail: 'Key Resources, Key Activities, Key Partnerships, dan Cost Structure memastikan janji nilai bisa diproduksi dengan biaya sehat.',
      },
      {
        heading: 'Product-Channel-Revenue Fit',
        detail: 'Model bisnis kuat menyelaraskan segmen berdaya beli jelas dengan kanal distribusi berbiaya terukur.',
      },
    ],
    formulasOrFramework: [
      '9 Blok BMC: CS -> VP -> CH -> CR -> RS (Desirability & Viability) | KR + KA + KP -> C$ (Feasibility)',
      'Validasi Inti: LTV Pelanggan > Biaya Akuisisi (CAC) & Kontribusi Margin > Biaya Tetap',
    ],
    caseStudy: {
      title: 'Kopi Vokasi Suhat (B2C + B2B Langganan)',
      scenario: 'Kedai mahasiswa awal hanya mengandalkan pembeli walk-in, pendapatan turun saat libur semester.',
      resolution: 'Menambah Revenue Stream langganan kopi literan untuk ruang rapat kantor & coworking sekitar Jl. Soekarno-Hatta.',
    },
    boardSpec: {
      summary: '9 Blok Business Model Canvas memetakan Nilai (VP), Pembeli (CS), Kanal, Relasi, Pendapatan, Sumber Daya & Biaya.',
      formulaLines: [
        'SISI NILAI : Customer Segment + Value Proposition',
        'SISI PASAR : Channels + Customer Relationship -> Revenue',
        'SISI MESIN : Key Resources + Activities + Partners -> Cost',
        'ATURAN EMAS: Revenue Streams - Cost Structure > 0',
      ],
      chartBars: [
        { label: 'Value Fit', value: 92, formatted: '92%', colorHex: '#0e8f9c' },
        { label: 'Channel Reach', value: 78, formatted: '78%', colorHex: '#2563eb' },
        { label: 'Margin Fit', value: 68, formatted: '68%', colorHex: '#16a34a' },
      ],
      quickQuiz: {
        q: 'Blok mana di BMC yang menjembatani Value Proposition agar sampai ke Customer Segments?',
        opts: ['Key Partnerships', 'Channels (Saluran)', 'Cost Structure', 'Key Activities'],
        ans: 1,
        explain: 'Channels adalah saluran komunikasi, distribusi, dan penjualan yang membawa nilai ke pelanggan.',
      },
    },
    realAction: {
      title: 'Susun 9-Blok BMC Bisnis Pertamamu',
      objective: 'Isi seluruh 9 blok pada Workbench BMC 9-Blok hingga skor kelengkapan >= 80%.',
      checklist: [
        'Tentukan 1 segmen pembeli paling spesifik (bukan "semua orang")',
        'Rumuskan Value Proposition yang menyelesaikan masalah utama pembeli',
        'Pasangkan minimal 2 Revenue Streams dan komponen Cost Structure utama',
      ],
      deliverableHint: 'Buka tab Tools -> pilih BMC 9-Blok -> lengkapi & simpan.',
      rewardMoney: 25000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Mengapa menuliskan segmen pelanggan sebagai "semua kalangan umur" berbahaya bagi bisnis pemula?',
        opts: [
          'Pesan pemasaran menjadi kabur dan anggaran promosi cepat habis',
          'Menambah pajak penghasilan UMKM',
          'Membuat akta notaris ditolak',
          'Mengurangi kapasitas mesin produksi otomatis',
        ],
        ans: 0,
        explain: 'Segmen terlalu luas mengaburkan proposisi nilai dan memboroskan CAC pemasaran.',
      },
      {
        q: 'Dalam BMC, biaya sewa dapur cloud kitchen dan gaji barista masuk ke blok mana?',
        opts: ['Revenue Streams', 'Key Partnerships', 'Cost Structure', 'Customer Relationships'],
        ans: 2,
        explain: 'Semua pengeluaran operasional untuk menjalankan Key Activities dicatat di Cost Structure.',
      },
    ],
  },
  {
    id: 'biz_02_market',
    number: 2,
    stageId: 1,
    title: 'Riset Pasar & Analisis Kompetitor',
    shortTitle: 'Riset Pasar & Kompetitor',
    tagline: 'Mengenali masalah nyata di pasar, menentukan target pembeli, dan melihat celah dibanding pesaing.',
    toolId: 'bmc',
    coreConcepts: [
      {
        heading: 'TAM - SAM - SOM',
        detail: 'Total Addressable Market (total pasar), Serviceable Available Market (pasar terjangkau), dan Serviceable Obtainable Market (target realistis tahun 1–2).',
      },
      {
        heading: 'Problem Interview vs Product Pitch',
        detail: 'Tanyakan pengalaman masa lalu dan biaya masalah pelanggan ("Kapan terakhir mengalami kendala itu?"), bukan pertanyaan hipotetis ("Mau beli kalau saya buat?").',
      },
      {
        heading: 'Matriks Posisi Kompetitor',
        detail: 'Bandingkan harga, kecepatan layanan, kualitas, dan celah keluhan ulasan bintang 1–3 kompetitor.',
      },
    ],
    formulasOrFramework: [
      'SOM = Target Pangsa (%) × SAM',
      'Validasi Masalah: Frekuensi Masalah × Intensitas Kerugian × Kemauan Membayar',
    ],
    caseStudy: {
      title: 'Celah Laundry Sepatu & Helm Area Kampus',
      scenario: 'Sudah ada 6 laundry kiloan biasa di Jl. Suhat, namun mahasiswa sering mengeluh sepatu basah saat hujan Malang.',
      resolution: 'Menemukan celah layanan express 4 jam antar-jemput khusus sepatu & helm dengan harga Rp18.000/pasang.',
    },
    boardSpec: {
      summary: 'Riset pasar mengukur ukuran peluang (TAM-SAM-SOM) & menemukan celah diferensiasi dari kelemahan kompetitor.',
      formulaLines: [
        'TAM : Total kebutuhan pasar keseluruhan',
        'SAM : Pasar sesuai jangkauan kanal & lokasi',
        'SOM : Target realistis yang bisa direbut (mis. 5% SAM)',
        'GAP : Keluhan top kompetitor -> Fitur unggulan kita',
      ],
      chartBars: [
        { label: 'TAM Nasional', value: 100, formatted: 'Rp100M', colorHex: '#64748b' },
        { label: 'SAM Malang', value: 45, formatted: 'Rp4,5M', colorHex: '#2563eb' },
        { label: 'SOM Tahun 1', value: 18, formatted: 'Rp450jt', colorHex: '#16a34a' },
      ],
      quickQuiz: {
        q: 'Pertanyaan riset mana yang paling jujur mengungkap kebutuhan nyata pelanggan?',
        opts: [
          'Apakah Anda suka kalau saya bikin aplikasi ini?',
          'Berapa Anda bersedia bayar kalau produknya ada?',
          'Bagaimana cara Anda mengatasi masalah ini selama 30 hari terakhir?',
          'Warna logo mana yang lebih bagus?',
        ],
        ans: 2,
        explain: 'Perilaku masa lalu (revealed preference) jauh lebih akurat daripada opini masa depan.',
      },
    },
    realAction: {
      title: 'Audit 3 Kompetitor & Rumuskan Unique Value',
      objective: 'Petakan segmen target dan keunggulan pembeda dari hasil audit celah pasar di BMC.',
      checklist: [
        'Identifikasi 3 kompetitor langsung maupun tidak langsung di wilayah target',
        'Catat 2 keluhan teratas pelanggan kompetitor',
        'Tulis kalimat posisi diferensiasi di blok Value Propositions',
      ],
      deliverableHint: 'Gunakan preset atau isi blok Value Proposition & Customer Segments.',
      rewardMoney: 22000,
      rewardRep: 5,
    },
    quiz: [
      {
        q: 'Pangsa pasar realistis yang benar-benar bisa dilayani dan direbut pada tahun pertama disebut...',
        opts: ['TAM', 'SAM', 'SOM', 'ROI'],
        ans: 2,
        explain: 'SOM (Serviceable Obtainable Market) adalah bagian dari SAM yang realistis diraih dengan sumber daya saat ini.',
      },
      {
        q: 'Sumber data paling cepat untuk menemukan celah produk kompetitor e-commerce adalah...',
        opts: [
          'Ulasan bintang 1–3 dari pembeli asli kompetitor',
          'Foto profil media sosial pemiliknya',
          'Jumlah pengikut akun kompetitor saja',
          'Desain kartu nama kompetitor',
        ],
        ans: 0,
        explain: 'Ulasan bintang rendah menunjukkan masalah nyata yang gagal diselesaikan kompetitor.',
      },
    ],
  },
  {
    id: 'biz_03_psych',
    number: 3,
    stageId: 1,
    title: 'Psikologi Konsumen',
    shortTitle: 'Psikologi Konsumen',
    tagline: 'Memahami alasan emosional, kebiasaan, dan faktor pendorong orang mengambil keputusan membeli.',
    toolId: 'marketing_sales',
    coreConcepts: [
      {
        heading: 'Jobs To Be Done (JTBD)',
        detail: 'Orang tidak membeli "bor listrik 5mm", mereka membeli "lubang rapi di dinding dalam 10 detik". Pahami hasil emosional & fungsionalnya.',
      },
      {
        heading: 'Price Anchoring & Decoy Effect',
        detail: 'Menampilkan paket Pro (Rp199rb) membuat paket Standar (Rp119rb) terasa sangat hemat dibandingkan harga tunggal.',
      },
      {
        heading: 'Social Proof & Risk Reversal',
        detail: 'Testimoni terverifikasi, jumlah terjual, dan garansi bebas risiko mengurangi rasa takut rugi (loss aversion).',
      },
    ],
    formulasOrFramework: [
      'Persamaan Pembelian: (Daya Tarik Masalah + Nilai Persepsi) > (Harga + Friksi + Ketidakpastian)',
      '6 Prinsip Cialdini: Reciprocity, Scarcity, Authority, Consistency, Liking, Social Proof',
    ],
    caseStudy: {
      title: 'Paket Bundling Menu Hemat vs Menu Satuan',
      scenario: 'Kedai makan menjual ayam geprek Rp16rb dan es teh Rp5rb terpisah; rata-rata belanja stagnan di Rp16rb.',
      resolution: 'Menambah Paket Komplit Rp19rb (Ayam + Es Teh + Kerupuk) dengan label Favorit Mahasiswa -> AOV naik 22%.',
    },
    boardSpec: {
      summary: 'Keputusan beli dipicu oleh emosi & persepsi nilai (JTBD, Anchoring, Social Proof), lalu dibenarkan oleh logika.',
      formulaLines: [
        'BUY = (Urgensi + Persepsi Nilai) - (Harga + Friksi)',
        'ANCHOR : Paket Premium bikin Paket Menengah terasa murah',
        'TRUST  : Social Proof + Garansi turunkan Loss Aversion',
        'FOKUS  : Kurangi jumlah klik & keraguan saat checkout',
      ],
      chartBars: [
        { label: 'Tanpa Social Proof', value: 24, formatted: 'CR 2,4%', colorHex: '#64748b' },
        { label: 'Dengan Ulasan', value: 48, formatted: 'CR 4,8%', colorHex: '#0e8f9c' },
        { label: 'Ulasan+Garansi', value: 72, formatted: 'CR 7,2%', colorHex: '#16a34a' },
      ],
      quickQuiz: {
        q: 'Mengapa menaruh opsi paket tertinggi (Rp450rb) sebelum paket target (Rp220rb) dapat menaikkan penjualan paket target?',
        opts: [
          'Harga Rp450rb berfungsi sebagai Price Anchor sehingga Rp220rb tampak lebih bernilai',
          'Pembeli selalu memilih harga paling mahal',
          'Mengurangi biaya overhead pabrik',
          'Menghapus kewajiban PPN',
        ],
        ans: 0,
        explain: 'Price Anchoring memberi pembanding referensi tinggi sehingga harga target terasa rasional dan hemat.',
      },
    },
    realAction: {
      title: 'Rancang Pemicu Konversi & Uji Funnel',
      objective: 'Simulasikan peningkatan Conversion Rate (CR) & Average Order Value (AOV) pada Workbench Funnel.',
      checklist: [
        'Uji skenario menaikkan AOV melalui bundling psikologis',
        'Bandingkan dampak kenaikan CR 1% terhadap CAC & profit bersih',
        'Terapkan elemen risk reversal (garansi kualitas / uji coba)',
      ],
      deliverableHint: 'Gunakan Workbench Funnel Pemasaran & Closing untuk melihat dampak konversi.',
      rewardMoney: 22000,
      rewardRep: 5,
    },
    quiz: [
      {
        q: 'Konsep "Jobs To Be Done" (JTBD) menekankan bahwa pelanggan membeli produk karena...',
        opts: [
          'Spesifikasi teknis paling rumit di brosur',
          'Kemajuan/hasil hidup tertentu yang ingin mereka capai dalam situasi tertentu',
          'Diskon 1% di hari kerja',
          'Warna kemasan pabrik',
        ],
        ans: 1,
        explain: 'JTBD melihat produk sebagai solusi yang "disewa" pelanggan untuk menyelesaikan tugas/masalahnya.',
      },
      {
        q: 'Manakah contoh penerapan Risk Reversal untuk mengurangi Loss Aversion pembeli baru?',
        opts: [
          'Garansi tukar baru 100% jika barang rusak saat diterima',
          'Tulisan "Barang yang sudah dibeli tidak dapat dikembalikan dalam kondisi apa pun"',
          'Menghapus nomor kontak layanan pelanggan',
          'Mewajibkan transfer tanpa invoice',
        ],
        ans: 0,
        explain: 'Garansi memindahkan risiko keraguan dari pembeli ke penjual sehingga keputusan beli lebih cepat.',
      },
    ],
  },
  {
    id: 'biz_04_product',
    number: 4,
    stageId: 1,
    title: 'Pengembangan Produk (Product Development / R&D)',
    shortTitle: 'Product Development (R&D)',
    tagline: 'Merancang produk/jasa yang menjawab kebutuhan pasar, menguji purwarupa (prototype), dan iterasi.',
    toolId: 'bmc',
    coreConcepts: [
      {
        heading: 'Minimum Viable Product (MVP)',
        detail: 'Versi paling sederhana yang tetap memecahkan inti masalah pelanggan untuk menguji minat pasar nyata tanpa membakar modal besar.',
      },
      {
        heading: 'Build - Measure - Learn Loop',
        detail: 'Bangun prototipe cepat -> ukur respons & kesediaan bayar -> pelajari bagian yang harus dipertahankan atau di-pivot.',
      },
      {
        heading: 'Cost-to-Value Engineering',
        detail: 'Pangkas fitur mahal yang tidak dihargai pembeli, perkuat 2 fitur inti yang menjadi alasan mereka merekomendasikan produk.',
      },
    ],
    formulasOrFramework: [
      'Siklus R&D: Masalah -> Sketsa/Prototipe -> Uji 10 Pembeli Nyata -> Ukur Retensi -> Iterasi / Pivot',
      'Prinsip MVP: Fokus 20% fitur yang memberi 80% nilai manfaat utama',
    ],
    caseStudy: {
      title: 'Uji Rasa Keripik Tempe Low-Oil Kemasan Pouch',
      scenario: 'Tim mahasiswa hampir membeli mesin pengemasan Rp45jt sebelum tahu rasa dan harga mana yang laku.',
      resolution: 'Cetak 100 stiker + pouch manual modal Rp600rb -> 3 varian rasa diuji di BIZHUB -> varian balado jeruk terjual habis 3 hari.',
    },
    boardSpec: {
      summary: 'R&D & MVP menguji hipotesis produk lewat prototipe hemat biaya sebelum investasi produksi skala penuh.',
      formulaLines: [
        'MVP   : Produk minimal yang tetap memberi solusi nyata',
        'LOOP  : Build Prototipe -> Measure Beli Ulang -> Learn',
        'PIVOT : Ubah strategi/fitur tanpa ubah visi inti saat data menolak',
        'HEMAT : Validasi 100 unit manual sebelum beli mesin mahal',
      ],
      chartBars: [
        { label: 'Modal Tanpa MVP', value: 90, formatted: 'Rp45jt', colorHex: '#dc2626' },
        { label: 'Modal Uji MVP', value: 12, formatted: 'Rp1,2jt', colorHex: '#16a34a' },
        { label: 'Kecepatan Iterasi', value: 85, formatted: '4x Cepat', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Apa tujuan utama merilis Minimum Viable Product (MVP)?',
        opts: [
          'Merilis produk cacat tanpa standar kualitas',
          'Menguji apakah pelanggan nyata bersedia memakai & membayar solusi inti dengan biaya belajar seminimal mungkin',
          'Menghabiskan seluruh modal investasi di hari pertama',
          'Menghindari umpan balik pelanggan',
        ],
        ans: 1,
        explain: 'MVP memangkas risiko gagal pasar lewat pembelajaran tervalidasi sebelum produksi massal.',
      },
    },
    realAction: {
      title: 'Rancang Rencana MVP & Tes 5 Pembeli Awal',
      objective: 'Tetapkan Key Activities R&D dan Value Proposition versi MVP pada Workbench BMC.',
      checklist: [
        'Definisikan 1 fitur/varian inti MVP yang bisa diluncurkan dalam 7 hari',
        'Tetapkan metrik keberhasilan uji coba (mis. >=30% penguji membeli ulang)',
        'Catat struktur biaya uji coba minimal di Cost Structure',
      ],
      deliverableHint: 'Simpan rancangan MVP di Workbench BMC 9-Blok.',
      rewardMoney: 24000,
      rewardRep: 5,
    },
    quiz: [
      {
        q: 'Jika 8 dari 10 calon pembeli prototipe menolak karena kemasan terlalu besar untuk dibawa ke kampus, tindakan R&D terbaik adalah...',
        opts: [
          'Tetap mencetak 5.000 dus ukuran besar',
          'Melakukan iterasi ukuran kemasan menjadi ukuran saku lalu menguji ulang ke 10 pembeli',
          'Mengganti nama merek saja',
          'Membayar influencer sebelum memperbaiki produk',
        ],
        ans: 1,
        explain: 'Umpan balik uji coba dipakai untuk memperbaiki prototipe sebelum diproduksi massal.',
      },
      {
        q: 'Manakah yang bukan termasuk fase Build-Measure-Learn?',
        opts: ['Build', 'Measure', 'Learn', 'Speculate Without Data'],
        ans: 3,
        explain: 'Lean product development mengandalkan pengukuran nyata, bukan spekulasi tanpa data.',
      },
    ],
  },

  // ===================== TAHAP 2 =====================
  {
    id: 'biz_05_math',
    number: 5,
    stageId: 2,
    title: 'Matematika Bisnis',
    shortTitle: 'Matematika Bisnis',
    tagline: 'Menguasai margin, markup, diskon bertingkat, komisi, bunga, dan Break-Even Point (BEP).',
    toolId: 'pricing_bep',
    coreConcepts: [
      {
        heading: 'Margin vs Markup (Jangan Tertukar!)',
        detail: 'Margin = (Harga Jual - HPP) / Harga Jual. Markup = (Harga Jual - HPP) / HPP. Markup 50% hanya menghasilkan Margin 33,3%!',
      },
      {
        heading: 'Diskon Bertingkat Bukan Dijumlah Langsung',
        detail: 'Diskon 20% + 10% bukan 30%, melainkan (1 - 0,20) × (1 - 0,10) = 0,72 atau diskon efektif 28%.',
      },
      {
        heading: 'Break-Even Point (BEP)',
        detail: 'BEP Unit = Biaya Tetap / (Harga Jual Bersih - Biaya Variabel per Unit). Di bawah BEP, bisnis masih rugi.',
      },
    ],
    formulasOrFramework: [
      'Margin (%) = (HJ Bersih - HPP) / HJ Bersih × 100%',
      'Markup (%) = (HJ Bersih - HPP) / HPP × 100%',
      'Diskon Bertingkat (d1, d2) -> Harga Efektif = HJ × (1 - d1) × (1 - d2)',
      'BEP (Unit) = Biaya Tetap / (HJ Bersih - Komisi - HPP Variabel)',
    ],
    caseStudy: {
      title: 'Jebakan Promo Double Discount Marketplace',
      scenario: 'Penjual memberi markup 30% di atas HPP Rp50.000 (HJ Rp65.000), lalu memberi diskon 20% + 10% saat kampanye tanggal kembar.',
      resolution: 'Harga bersih jadi Rp65.000 × 0,8 × 0,9 = Rp46.800 — rugi Rp3.200 per unit sebelum potong komisi!',
    },
    boardSpec: {
      summary: 'Matematika Bisnis mencegah bisnis "ramai order tapi rugi" dengan menghitung Margin, Diskon Bertingkat & BEP.',
      formulaLines: [
        'Margin = (HJ - HPP) / HJ   |   Markup = (HJ - HPP) / HPP',
        'Diskon 20% + 10% -> Faktor = 0.80 x 0.90 = 0.72 (Eff. 28%)',
        'CM/unit = Harga Bersih - Komisi - Biaya Variabel (HPP)',
        'BEP Unit = Fixed Cost / Contribution Margin per Unit',
      ],
      chartBars: [
        { label: 'Markup 50%', value: 50, formatted: '50,0%', colorHex: '#2563eb' },
        { label: 'Margin Setara', value: 33.3, formatted: '33,3%', colorHex: '#0e8f9c' },
        { label: 'Diskon 20%+10%', value: 28, formatted: 'Eff 28%', colorHex: '#f97316' },
      ],
      quickQuiz: {
        q: 'Sebuah produk ber-HPP Rp40.000 dijual Rp50.000. Berapa Margin dan Markup-nya berturut-turut?',
        opts: [
          'Margin 25%, Markup 20%',
          'Margin 20%, Markup 25%',
          'Margin 20%, Markup 20%',
          'Margin 10%, Markup 25%',
        ],
        ans: 1,
        explain: 'Laba = Rp10.000. Margin = 10.000/50.000 = 20%; Markup = 10.000/40.000 = 25%.',
      },
    },
    realAction: {
      title: 'Simulasikan Batas Aman Diskon & BEP Produkmu',
      objective: 'Jalankan Workbench Kalkulator HPP, Margin, Diskon & BEP dengan skenario biaya tetap bulanan.',
      checklist: [
        'Masukkan biaya bahan + TK + overhead per unit',
        'Uji efek diskon bertingkat 15% + 10% & komisi platform 6%',
        'Pastikan Margin tetap positif dan catat target unit BEP bulanan',
      ],
      deliverableHint: 'Buka Workbench HPP & BEP lalu hitung titik impas.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Jika harga awal Rp100.000 mendapat diskon 30% lalu diskon tambahan 10%, berapa harga akhirnya?',
        opts: ['Rp60.000', 'Rp63.000', 'Rp70.000', 'Rp67.000'],
        ans: 1,
        explain: 'Rp100.000 × 0,70 = Rp70.000; lalu Rp70.000 × 0,90 = Rp63.000.',
      },
      {
        q: 'Apa yang terjadi jika Contribution Margin per unit bernilai negatif?',
        opts: [
          'Semakin banyak unit terjual, kerugian semakin besar (BEP tidak akan pernah tercapai)',
          'BEP tercapai lebih cepat',
          'Laba bersih otomatis berlipat ganda',
          'Pajak PPN berubah menjadi 0%',
        ],
        ans: 0,
        explain: 'Setiap penjualan justru menggerogoti kas karena harga bersih di bawah biaya variabelnya.',
      },
    ],
  },
  {
    id: 'biz_06_hpp',
    number: 6,
    stageId: 2,
    title: 'Akuntansi Biaya & HPP',
    shortTitle: 'Akuntansi Biaya & HPP',
    tagline: 'Menghitung Harga Pokok Produksi/Penjualan secara akurat (bahan baku, TK langsung, hingga overhead).',
    toolId: 'pricing_bep',
    coreConcepts: [
      {
        heading: '3 Pilar Harga Pokok Produksi',
        detail: 'Biaya Bahan Baku Langsung (BB) + Biaya Tenaga Kerja Langsung (BTKL) + Biaya Overhead Pabrik (BOP: listrik, gas, kemasan, penyusutan alat).',
      },
      {
        heading: 'Biaya Tersembunyi yang Sering Dilupakan',
        detail: 'Banyak UMKM lupa memasukkan ongkir bahan masuk, penyusutan alat, susut/waste bahan (5–8%), dan upah kerja pemilik sendiri.',
      },
      {
        heading: 'Alokasi Overhead per Unit',
        detail: 'BOP per unit = Total Overhead Produksi Periode / Jumlah Unit Diproduksi.',
      },
    ],
    formulasOrFramework: [
      'Total Biaya Produksi = Bahan Baku Langsung + Tenaga Kerja Langsung + Overhead (BOP)',
      'HPP per Unit = (Total Biaya Produksi + Persediaan Awal Barang Jadi - Persediaan Akhir) / Unit Terjual',
    ],
    caseStudy: {
      title: 'Korek Api & Kemasan Yang Menggerus Laba Catering',
      scenario: 'Pemilik menghitung HPP nasi kotak hanya Rp11.000 (beras + ayam) dan menjual Rp15.000.',
      resolution: 'Setelah memasukkan boks mika, sendok, gas, ongkir belanja & gaji masak (Rp2.600/porsi), HPP asli ternyata Rp13.600 -> perlu optimasi porsi atau harga Rp17.000.',
    },
    boardSpec: {
      summary: 'HPP akurat wajib menggabungkan Bahan Baku + Tenaga Kerja Langsung + Overhead + Faktor Waste bahan.',
      formulaLines: [
        'HPP = Bahan Baku + TK Langsung + Overhead (BOP)',
        'BOP : Listrik, Gas, Kemasan, Penyusutan Mesin, Ongkir Beli',
        'WASTE: Sisipkan 3-8% cadangan bahan susut/gagal',
        'TARGET: HPP <= 40-55% dari Harga Jual untuk F&B / Ritel',
      ],
      chartBars: [
        { label: 'Bahan Baku', value: 58, formatted: 'Rp9.200', colorHex: '#f97316' },
        { label: 'TK Langsung', value: 24, formatted: 'Rp3.800', colorHex: '#2563eb' },
        { label: 'Overhead (BOP)', value: 18, formatted: 'Rp2.900', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Manakah yang termasuk Biaya Overhead Produksi (BOP) dalam usaha roti?',
        opts: [
          'Tepung terigu dan telur per adonan',
          'Gaji baker pengadon roti harian',
          'Gas oven, listrik mixer, kemasan dus & penyusutan loyang',
          'Iklan Instagram Ads bulan depan',
        ],
        ans: 2,
        explain: 'Gas, listrik produksi, kemasan primer, dan penyusutan peralatan produksi adalah overhead pabrik (BOP).',
      },
    },
    realAction: {
      title: 'Bongkar Komponen HPP Penuh Produk Utama',
      objective: 'Hitung rincian HPP per unit meliputi bahan baku, tenaga kerja, dan overhead di Workbench HPP & BEP.',
      checklist: [
        'Pisahkan biaya bahan utama + bahan penolong + kemasan',
        'Hitung tarif tenaga kerja langsung per unit output',
        'Tambahkan alokasi listrik, air, gas & penyusutan per unit',
      ],
      deliverableHint: 'Gunakan preset atau input custom pada Workbench HPP & BEP.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Jika biaya bahan Rp12.000, tenaga kerja langsung Rp4.000, dan total overhead bulanan Rp6.000.000 untuk produksi 2.000 unit, berapa HPP per unit?',
        opts: ['Rp16.000', 'Rp19.000', 'Rp18.000', 'Rp22.000'],
        ans: 1,
        explain: 'BOP/unit = 6.000.000 / 2.000 = Rp3.000. HPP = 12.000 + 4.000 + 3.000 = Rp19.000.',
      },
      {
        q: 'Mengapa gaji pemilik yang ikut memproduksi barang tetap harus dihitung dalam HPP?',
        opts: [
          'Agar harga jual mencerminkan biaya riil bisnis jika suatu hari pekerjaan didelegasikan ke karyawan',
          'Untuk membesar-besarkan kerugian pajak',
          'Supaya pelanggan tidak bisa menawar',
          'Karena diwajibkan oleh kode pos',
        ],
        ans: 0,
        explain: 'Tanpa memperhitungkan tenaga pemilik, margin bisnis terlihat semu dan bisnis sulit di-scale ke karyawan.',
      },
    ],
  },
  {
    id: 'biz_07_accounting',
    number: 7,
    stageId: 2,
    title: 'Akuntansi Dasar & Pembukuan',
    shortTitle: 'Akuntansi & Pembukuan',
    tagline: 'Mencatat pemasukan, pengeluaran, utang, dan piutang, serta menyusun laporan laba rugi dan neraca.',
    toolId: 'accounting',
    coreConcepts: [
      {
        heading: 'Persamaan Dasar Akuntansi',
        detail: 'Aset = Liabilitas (Utang) + Ekuitas (Modal + Laba Ditahan). Neraca yang benar selalu seimbang antara sisi kiri dan kanan.',
      },
      {
        heading: 'Jurnal Debit vs Kredit',
        detail: 'Aset & Beban bertambah di Debit; Liabilitas, Ekuitas, & Pendapatan bertambah di Kredit.',
      },
      {
        heading: 'Pisahkan Rekening Pribadi & Usaha',
        detail: 'Pengambilan uang pribadi pemilik dicatat sebagai Prive, bukan beban operasional toko.',
      },
    ],
    formulasOrFramework: [
      'Persamaan Neraca: Total Aset (Kas + Piutang + Persediaan + Aset Tetap) = Utang + (Modal Awal + Laba Bersih - Prive)',
      'Laba Bersih = Pendapatan Usaha - HPP - Beban Operasional',
    ],
    caseStudy: {
      title: 'Omzet Rp80 Juta Tapi Saldo Kas Tinggal Rp2 Juta',
      scenario: 'Banyak penjualan dicatat lunas padahal masih berupa Piutang pelanggan B2B tempo 45 hari.',
      resolution: 'Dengan pembukuan ganda (Laba Rugi + Neraca), pemilik melihat Rp32jt tertahan di akun Piutang Usaha dan segera menagih sesuai jatuh tempo.',
    },
    boardSpec: {
      summary: 'Pembukuan rapi memisahkan kas usaha dari pribadi, melacak utang/piutang & menjaga Neraca Seimbang.',
      formulaLines: [
        'NERACA : Total Aset = Liabilitas (Utang) + Ekuitas',
        'LABA   : Pendapatan - HPP - Beban Operasional',
        'DEBIT+ : Aset & Beban    |   KREDIT+ : Utang, Modal, Omzet',
        'WAJIB  : Rekening bisnis terpisah dari rekening pribadi!',
      ],
      chartBars: [
        { label: 'Total Aset', value: 120, formatted: 'Rp120jt', colorHex: '#16a34a' },
        { label: 'Utang Usaha', value: 35, formatted: 'Rp35jt', colorHex: '#f97316' },
        { label: 'Ekuitas Bersih', value: 85, formatted: 'Rp85jt', colorHex: '#2563eb' },
      ],
      quickQuiz: {
        q: 'Saat bisnis membeli persediaan bahan baku Rp5.000.000 secara tunai, pencatatan jurnal yang tepat adalah...',
        opts: [
          'Debit Beban Gaji, Kredit Modal',
          'Debit Persediaan Rp5jt, Kredit Kas Rp5jt',
          'Debit Kas Rp5jt, Kredit Utang Rp5jt',
          'Debit Pendapatan, Kredit Piutang',
        ],
        ans: 1,
        explain: 'Aset Persediaan bertambah (Debit) dan Aset Kas berkurang (Kredit), total aset tetap seimbang.',
      },
    },
    realAction: {
      title: 'Susun & Validasi Laba Rugi + Neraca Seimbang',
      objective: 'Gunakan Workbench Jurnal & Neraca hingga status Neraca menunjukkan SEIMBANG (Selisih Rp0).',
      checklist: [
        'Input Pendapatan, HPP, Beban Operasional, Kas, Piutang, Persediaan',
        'Input Utang Usaha dan Modal Disetor',
        'Verifikasi Laba Bersih masuk ke Ekuitas dan Total Aset = Pasiva',
      ],
      deliverableHint: 'Buka Workbench Jurnal, Laba Rugi & Neraca lalu catat entri jurnal.',
      rewardMoney: 28000,
      rewardRep: 7,
    },
    quiz: [
      {
        q: 'Jika Total Aset Rp95.000.000 dan Total Utang Usaha Rp25.000.000, berapa nilai Ekuitas perusahaan?',
        opts: ['Rp120.000.000', 'Rp70.000.000', 'Rp25.000.000', 'Rp47.500.000'],
        ans: 1,
        explain: 'Ekuitas = Aset - Liabilitas = 95jt - 25jt = Rp70.000.000.',
      },
      {
        q: 'Penjualan kredit sebesar Rp12.000.000 yang belum dibayar pembeli akan menambah akun...',
        opts: ['Utang Usaha', 'Piutang Usaha (Aset Lancar)', 'Beban Penyusutan', 'Prive Pemilik'],
        ans: 1,
        explain: 'Hak tagih kepada pembeli yang belum melunasi dicatat sebagai Piutang Usaha.',
      },
    ],
  },
  {
    id: 'biz_08_cashflow',
    number: 8,
    stageId: 2,
    title: 'Manajemen Arus Kas (Cash Flow)',
    shortTitle: 'Manajemen Arus Kas',
    tagline: 'Mengatur keluar-masuk uang tunai agar bisnis tidak kehabisan napas meskipun secara hitungan untung.',
    toolId: 'cashflow_tax',
    coreConcepts: [
      {
        heading: 'Profit ≠ Cash (Laba Bukan Uang Tunai)',
        detail: 'Bisnis bisa mencetak laba akuntansi di atas kertas tetapi bangkrut karena kas habis dipakai menumpuk stok atau membiayai piutang macet.',
      },
      {
        heading: 'Cash Conversion Cycle (CCC)',
        detail: 'Percepat uang masuk (DP 50%, tempo piutang ketat) dan negosiasikan tempo bayar ke supplier (Net 30 hari).',
      },
      {
        heading: 'Cash Runway & Dana Darurat Usaha',
        detail: 'Runway (bulan) = Saldo Kas / Net Burn Rate bulanan. Jaga cadangan kas minimal 3–6 bulan biaya tetap.',
      },
    ],
    formulasOrFramework: [
      'Net Cash Flow = Total Cash Inflow - Total Cash Outflow',
      'Ending Cash = Beginning Cash + Net Cash Flow',
      'Cash Runway = Saldo Kas / Defisit Kas Bulanan (bila Net Cash negatif)',
    ],
    caseStudy: {
      title: 'Penyelamatan Kas Proyek Konveksi Jaket Kampus',
      scenario: 'Order 500 jaket untung Rp15jt, tapi klien minta bayar lunas 30 hari setelah kirim sementara penjahit minta bayar mingguan.',
      resolution: 'Menerapkan syarat DP 50% di awal & pelunasan saat barang siap kirim -> arus kas operasional tetap positif sepanjang produksi.',
    },
    boardSpec: {
      summary: 'Arus Kas menjaga denyut nadi tunai usaha. Laba di kertas tidak bisa membayar gaji bila kas kosong.',
      formulaLines: [
        'Saldo Akhir = Kas Awal + Kas Masuk - Kas Keluar',
        'RUNWAY      = Kas Tersedia / Burn Rate per Bulan',
        'TAKTIK IN   : Terapkan DP 50%, diskon pelunasan cepat',
        'TAKTIK OUT  : Negosiasi tempo supplier (TOP 14-30 hari)',
      ],
      chartBars: [
        { label: 'Cash In', value: 85, formatted: 'Rp85jt', colorHex: '#16a34a' },
        { label: 'Cash Out', value: 68, formatted: 'Rp68jt', colorHex: '#f97316' },
        { label: 'Net Cash', value: 17, formatted: '+Rp17jt', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Mengapa perusahaan yang mencatat laba bersih Rp50 juta tetap bisa gagal bayar gaji karyawan bulan ini?',
        opts: [
          'Laba berbentuk piutang atau tertahan di stok barang gudang, bukan kas tunai',
          'Pajak UMKM terlalu rendah',
          'Harga jual terlalu tinggi',
          'Memiliki terlalu banyak modal disetor',
        ],
        ans: 0,
        explain: 'Penjualan kredit dan penumpukan stok menguras kas tunai walaupun laporan laba rugi terlihat untung.',
      },
    },
    realAction: {
      title: 'Hitung Net Cash Flow & Dana Cadangan 3 Bulan',
      objective: 'Analisis arus kas masuk-keluar dan kecukupan Cash Runway di Workbench Cash Flow & Pajak.',
      checklist: [
        'Masukkan saldo kas awal, penerimaan tunai & total pengeluaran tunai',
        'Uji skenario penurunan penjualan 25% untuk melihat ketahanan kas',
        'Tetapkan target cadangan kas minimal 3 bulan beban tetap',
      ],
      deliverableHint: 'Gunakan Workbench Arus Kas & Kalkulator Pajak.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Kas awal Rp40.000.000, kas masuk bulan ini Rp55.000.000, kas keluar Rp63.000.000. Berapa saldo kas akhir?',
        opts: ['Rp48.000.000', 'Rp32.000.000', 'Rp15.000.000', 'Rp55.000.000'],
        ans: 1,
        explain: 'Net Cash Flow = 55jt - 63jt = -Rp8jt. Kas Akhir = 40jt - 8jt = Rp32.000.000.',
      },
      {
        q: 'Kebijakan pembayaran manakah yang paling memperbaiki Cash Flow bisnis jasa/produksi?',
        opts: [
          'Memberi piutang tanpa DP selama 90 hari',
          'Mewajibkan uang muka (DP) 40–50% sebelum produksi dimulai',
          'Menambah stok bahan baku untuk 2 tahun sekaligus secara tunai',
          'Membayar supplier 3 bulan di muka tanpa diskon',
        ],
        ans: 1,
        explain: 'DP di awal membiayai kebutuhan modal kerja sehingga kas tidak tertekan.',
      },
    ],
  },
  {
    id: 'biz_09_tax',
    number: 9,
    stageId: 2,
    title: 'Dasar Perpajakan',
    shortTitle: 'Dasar Perpajakan',
    tagline: 'Memahami kewajiban pajak dasar usaha dan transaksi agar pencatatan patuh aturan dan bebas denda.',
    toolId: 'cashflow_tax',
    coreConcepts: [
      {
        heading: 'PPh Final UMKM 0,5% (PP 55/2022)',
        detail: 'Wajib pajak dengan omzet bruto s.d. Rp4,8 Miliar/tahun dapat memakai tarif PPh Final 0,5% dari omzet bulanan. Khusus WP Orang Pribadi, omzet s.d. Rp500 juta/tahun bebas PPh Final (0%).',
      },
      {
        heading: 'PPN 12% DPP Nilai Lain (PMK 131/2024)',
        detail: 'Untuk barang/jasa non-mewah bagi Pengusaha Kena Pajak (PKP): PPN = 12% × (11/12 × Harga Jual) = tarif efektif 11%.',
      },
      {
        heading: 'Pajak Masukan vs Pajak Keluaran',
        detail: 'PPN yang disetor PKP ke negara = PPN Keluaran (dipungut dari pembeli) - PPN Masukan (dibayar ke supplier berfaktur pajak).',
      },
    ],
    formulasOrFramework: [
      'PPh UMKM (WP OP): 0% jika Omzet Kumulatif Tahun Berjalan <= Rp500jt; 0,5% atas kelebihan di atas Rp500jt',
      'PPN Non-Mewah (PMK 131/2024): 12% × (11/12 × Harga Jual) = 11% Efektif',
      'PPN Kurang Bayar = PPN Keluaran - PPN Masukan',
    ],
    caseStudy: {
      title: 'Kewajiban Pajak Bisnis Catering Kampus Naik Kelas',
      scenario: 'Omzet catering tembus Rp650 juta di tahun kedua sebagai WP Orang Pribadi.',
      resolution: 'Rp500jt pertama bebas PPh (Rp0), sedangkan Rp150jt selebihnya dikenai PPh Final 0,5% = Rp750.000/tahun — jauh lebih hemat dibanding denda pemeriksaan!',
    },
    boardSpec: {
      summary: 'Kepatuhan pajak melindungi bisnis dari denda & memudahkan akses pembiayaan bank serta tender institusi.',
      formulaLines: [
        'PPh UMKM OP : Rp0 s.d. Omzet Rp500jt/th, lalu 0,5%',
        'PPh UMKM Badan (CV/PT): 0,5% x Omzet Bulanan',
        'PPN PMK 131/2024 : 12% x (11/12) = 11% Efektif (PKP)',
        'PPN Setor = PPN Keluaran - PPN Masukan (Faktur Valid)',
      ],
      chartBars: [
        { label: 'Omzet <=500jt OP', value: 0, formatted: '0% PPh', colorHex: '#16a34a' },
        { label: 'PPh Final UMKM', value: 15, formatted: '0,5%', colorHex: '#0e8f9c' },
        { label: 'PPN Efektif PKP', value: 85, formatted: '11%', colorHex: '#f59e0b' },
      ],
      quickQuiz: {
        q: 'Jika pengusaha PKP menjual laptop non-mewah seharga Rp10.000.000 (sebelum PPN), berapa PPN efektif menurut PMK 131/2024?',
        opts: ['Rp1.200.000', 'Rp1.100.000', 'Rp500.000', 'Rp1.000.000'],
        ans: 1,
        explain: 'DPP Nilai Lain = 11/12 × 10.000.000; PPN = 12% × (11/12) = 11% × 10.000.000 = Rp1.100.000.',
      },
    },
    realAction: {
      title: 'Simulasi Pajak UMKM & PPN Transaksi B2B',
      objective: 'Hitung PPh Final UMKM dan PPN Keluaran menggunakan Workbench Cash Flow & Pajak.',
      checklist: [
        'Pilih tipe WP (Orang Pribadi vs Badan CV/PT) & masukkan omzet tahun berjalan',
        'Aktifkan simulasi PKP untuk menghitung PPN efektif 11%',
        'Sisihkan dana pajak otomatis di pos pengeluaran bulanan',
      ],
      deliverableHint: 'Gunakan Kalkulator Pajak terintegrasi pada Workbench Cash Flow & Pajak.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Pemilik usaha perorangan dengan total omzet setahun Rp420.000.000 berhak atas tarif PPh Final UMKM sebesar...',
        opts: ['0% (Bebas PPh Final)', '0,5%', '11%', '22%'],
        ans: 0,
        explain: 'Berdasarkan UU HPP / PP 55/2022, WP OP UMKM bebas PPh atas omzet s.d. Rp500 juta per tahun.',
      },
      {
        q: 'Mengapa faktur pajak masukan dari supplier resmi penting bagi usaha berstatus PKP?',
        opts: [
          'Dapat dikreditkan untuk mengurangi jumlah PPN yang harus disetor ke kas negara',
          'Mengganti akta pendirian PT',
          'Menghapus biaya sewa ruko',
          'Menambah kuota karyawan tetap',
        ],
        ans: 0,
        explain: 'PPN Masukan mengurangi PPN Keluaran sehingga kas tidak terbebani pajak ganda.',
      },
    ],
  },

  // ===================== TAHAP 3 =====================
  {
    id: 'biz_10_marketing',
    number: 10,
    stageId: 3,
    title: 'Strategi Pemasaran (Marketing)',
    shortTitle: 'Strategi Pemasaran',
    tagline: 'Menentukan positioning, strategi harga (pricing), saluran distribusi, promosi, dan digital marketing.',
    toolId: 'marketing_sales',
    coreConcepts: [
      {
        heading: 'STP + Marketing Mix 4P',
        detail: 'Segmentation-Targeting-Positioning menentukan siapa dan bagaimana kita diingat; Product, Price, Place, Promotion menerjemahkannya ke aksi pasar.',
      },
      {
        heading: 'Metrik Digital Marketing Sehat',
        detail: 'ROAS = Omzet dari Iklan / Biaya Iklan. CAC = Biaya Pemasaran & Sales / Jumlah Pelanggan Baru.',
      },
      {
        heading: 'Kanal Organik + Berbayar',
        detail: 'Gabungkan konten edukasi/SEO jangka panjang (organik) dengan iklan tertarget & retargeting (paid) agar CAC stabil.',
      },
    ],
    formulasOrFramework: [
      'CAC = Total Biaya Marketing & Akuisisi / Jumlah Pembeli Baru',
      'ROAS = Pendapatan dari Kampanye / Biaya Iklan',
      'Aturan Sehat: LTV >= 3 × CAC',
    ],
    caseStudy: {
      title: 'Optimasi Iklan Lokal Kampus & Google Maps',
      scenario: 'Budget iklan Rp1,5jt disebar ke seluruh Indonesia untuk produk jasa laundry khusus area Malang.',
      resolution: 'Geo-targeting radius 4km dari Polinema + optimasi ulasan Google Business Profile -> CAC turun dari Rp75rb menjadi Rp18rb/pelanggan.',
    },
    boardSpec: {
      summary: 'Marketing yang baik fokus pada Positioning tajam, kanal tepat sasaran & rasio LTV:CAC minimal 3:1.',
      formulaLines: [
        'STP   : Segmentation -> Targeting -> Positioning',
        '4P    : Product, Price, Place (Distribusi), Promotion',
        'CAC   = Biaya Marketing / Pembeli Baru',
        'SEHAT : LTV : CAC >= 3 : 1   &   ROAS >= 3.0x',
      ],
      chartBars: [
        { label: 'CAC Akuisisi', value: 25, formatted: 'Rp25rb', colorHex: '#f97316' },
        { label: 'LTV Pelanggan', value: 100, formatted: 'Rp120rb', colorHex: '#16a34a' },
        { label: 'Rasio LTV:CAC', value: 75, formatted: '4.8x', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Jika biaya iklan Rp2.000.000 mendatangkan 50 pembeli baru, berapa Customer Acquisition Cost (CAC)?',
        opts: ['Rp25.000', 'Rp40.000', 'Rp100.000', 'Rp50.000'],
        ans: 1,
        explain: 'CAC = Rp2.000.000 / 50 pelanggan = Rp40.000 per pelanggan.',
      },
    },
    realAction: {
      title: 'Audit Funnel Iklan & Rasio LTV:CAC Bisnis',
      objective: 'Uji anggaran promosi, traffic, dan closing rate di Workbench Marketing & Sales hingga LTV:CAC >= 3.',
      checklist: [
        'Masukkan anggaran iklan, target klik/traffic, dan rasio prospek (Lead %)',
        'Pastikan ROAS melebihi rasio impas margin produkmu',
        'Simpan parameter kampanye dengan LTV:CAC sehat',
      ],
      deliverableHint: 'Gunakan Workbench Funnel Pemasaran & Closing.',
      rewardMoney: 25000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Apa arti dari ROAS sebesar 4,0x dalam kampanye digital marketing?',
        opts: [
          'Setiap Rp1 biaya iklan menghasilkan Rp4 pendapatan kotor',
          'Setiap iklan ditonton 4 kali',
          'Kerugian 4 kali lipat biaya iklan',
          '4% pembeli mengajukan refund',
        ],
        ans: 0,
        explain: 'ROAS = Revenue / Ad Spend; 4,0x berarti omzet 4 kali biaya iklannya.',
      },
      {
        q: 'Langkah paling logis sebelum menaikkan anggaran iklan secara agresif adalah...',
        opts: [
          'Memastikan rasio LTV:CAC >= 3:1 dan kapasitas stok/operasional siap melayani',
          'Menurunkan kualitas bahan baku',
          'Menghapus halaman testimoni',
          'Menjual di bawah HPP permanen',
        ],
        ans: 0,
        explain: 'Scaling iklan pada funnel yang belum untung hanya akan mempercepat kerugian.',
      },
    ],
  },
  {
    id: 'biz_11_sales',
    number: 11,
    stageId: 3,
    title: 'Teknik Penjualan (Sales) & Closing',
    shortTitle: 'Sales & Closing',
    tagline: 'Menawarkan produk sebagai solusi, menangani penolakan (objection), dan menutup transaksi.',
    toolId: 'marketing_sales',
    coreConcepts: [
      {
        heading: 'Consultative Selling (SPIN / Diagnosis)',
        detail: 'Ajukan pertanyaan kondisi dan dampak masalah sebelum mempresentasikan harga. Pembeli membeli karena mereka merasa dipahami.',
      },
      {
        heading: 'Framework Tangani Penolakan (LAER)',
        detail: 'Listen (dengarkan penuh), Acknowledge (validasi kekhawatiran), Explore (cari akar keberatan: harga vs nilai vs waktu), Respond (beri solusi terukur).',
      },
      {
        heading: 'Follow-Up Terjadwal (80% Closing di Kontak ke-3–5)',
        detail: 'Mayoritas transaksi gagal karena sales berhenti setelah satu kali "Saya pikir-pikir dulu".',
      },
    ],
    formulasOrFramework: [
      'Pendapatan Sales = Jumlah Leads × Closing Rate (%) × Average Order Value (AOV)',
      'Struktur Closing: Ringkas Nilai -> Beri 2 Opsi Paket -> Tawarkan Langkah Mudah Berikutnya',
    ],
    caseStudy: {
      title: 'Mengubah "Mahal Ya Kak" Menjadi Closing Paket Bisnis',
      scenario: 'Klien UMKM ragu membeli paket desain kemasan Rp750rb karena terasa mahal dibanding jasa Rp150rb.',
      resolution: 'Tim menanyakan target penjualan klien lalu memecah investasi Rp750rb = Rp25rb/hari selama sebulan, lengkap dengan bonus 3 variasi label SIAP CETAK -> Closing berhasil!',
    },
    boardSpec: {
      summary: 'Sales adalah membantu pembeli mengambil keputusan terbaik lewat diagnosis masalah, penanganan keberatan & follow-up.',
      formulaLines: [
        'OMZET = Traffic x Lead% x Closing Rate% x AOV',
        'LAER  : Listen -> Acknowledge -> Explore -> Respond',
        'OBJECTION "Mahal": Bandingkan nilai manfaat vs biaya masalah',
        'CLOSE : Beri 2 opsi jelas ("Ambil Paket A atau Paket B?")',
      ],
      chartBars: [
        { label: 'Closing Awal 8%', value: 32, formatted: 'Rp8jt', colorHex: '#64748b' },
        { label: 'LAER+FollowUp 15%', value: 60, formatted: 'Rp15jt', colorHex: '#0e8f9c' },
        { label: 'Bundling+Upsell', value: 88, formatted: 'Rp22jt', colorHex: '#16a34a' },
      ],
      quickQuiz: {
        q: 'Saat calon pembeli berkata "Harganya kemahalan", langkah pertama metode LAER yang tepat adalah...',
        opts: [
          'Langsung banting harga 40%',
          'Mendengarkan & mengakui kekhawatiran lalu menggali perbandingan nilai yang dia gunakan',
          'Menutup chat karena dianggap tidak serius',
          'Menyalahkan biaya produksi',
        ],
        ans: 1,
        explain: 'LAER menggali akar keberatan terlebih dahulu sebelum memberi solusi atau opsi paket.',
      },
    },
    realAction: {
      title: 'Simulasikan Peningkatan Closing Rate Sales Team',
      objective: 'Uji dampak kenaikan Closing Rate 5% terhadap omzet dan efisiensi CAC di Workbench Funnel & Closing.',
      checklist: [
        'Tetapkan baseline traffic dan lead saat ini',
        'Naikkan Closing Rate dengan skenario skrip LAER + Follow-Up',
        'Bandingkan lonjakan total pendapatan tanpa menambah biaya iklan',
      ],
      deliverableHint: 'Jalankan Workbench Funnel Pemasaran & Closing.',
      rewardMoney: 25000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Dengan jumlah Leads tetap (200 leads/bln) dan AOV Rp250.000, berapa tambahan omzet jika Closing Rate naik dari 10% menjadi 15%?',
        opts: ['Rp1.000.000', 'Rp2.500.000', 'Rp5.000.000', 'Rp7.500.000'],
        ans: 1,
        explain: 'Tambahan pembeli = 5% × 200 = 10 pembeli. Tambahan omzet = 10 × Rp250.000 = Rp2.500.000.',
      },
      {
        q: 'Manakah contoh pertanyaan "Assumptive / Choice Close" yang sopan dan efektif?',
        opts: [
          'Jadi beli tidak?',
          'Untuk pengiriman tahap pertama, Bapak lebih nyaman dijadwalkan hari Rabu atau Jumat?',
          'Kalau tidak jadi hari ini ya sudah',
          'Tolong transfer sekarang ya',
        ],
        ans: 1,
        explain: 'Memberi dua pilihan implementasi yang sama-sama positif mempermudah keputusan pembeli.',
      },
    ],
  },
  {
    id: 'biz_12_nego',
    number: 12,
    stageId: 3,
    title: 'Komunikasi Bisnis & Negosiasi',
    shortTitle: 'Komunikasi & Negosiasi',
    tagline: 'Kemampuan presentasi, melobi supplier, dan menyepakati kerja sama yang saling menguntungkan.',
    toolId: 'marketing_sales',
    coreConcepts: [
      {
        heading: 'BATNA & ZOPA dalam Negosiasi',
        detail: 'BATNA (Best Alternative to a Negotiated Agreement) memberi posisi tawar kuat. ZOPA (Zone of Possible Agreement) adalah irisan batas harga penjual dan pembeli.',
      },
      {
        heading: 'Tukar Nilai Bukan Potong Harga Sepihak',
        detail: 'Jangan beri diskon gratis: tukarkan penurunan harga dengan volume minimal lebih besar, pembayaran lebih cepat, atau kontrak jangka panjang.',
      },
      {
        heading: 'Presentasi Bisnis Struktur BLUF',
        detail: 'Bottom Line Up Front: mulai presentasi B2B dengan hasil/dampak utama, diikuti data pembuktian dan rencana eksekusi.',
      },
    ],
    formulasOrFramework: [
      'Prinsip Give-Get: Jika memberi kelonggaran X (mis. harga -5%), minta imbalan Y (mis. kontrak 6 bulan / MOQ 2x)',
      'ZOPA ada jika Harga Maksimal Pembeli >= Harga Minimal Penjual',
    ],
    caseStudy: {
      title: 'Negosiasi Tempo Pembayaran dengan Supplier Kemasan',
      scenario: 'Supplier menuntut bayar tunai penuh padahal usaha butuh napas kas 14 hari.',
      resolution: 'Pemilik menawarkan komitmen pembelian rutin bulanan (BATNA alternatif supplier lain disiapkan) -> berhasil sepakat Net 14 hari mulai transaksi ke-2.',
    },
    boardSpec: {
      summary: 'Negosiasi menang-menang menggunakan BATNA, ZOPA, dan prinsip Give-Get (tukar diskon dengan komitmen nyata).',
      formulaLines: [
        'BATNA : Alternatif terbaik bila negosiasi tidak sepakat',
        'ZOPA  : Irisan batas harga bawah penjual & atas pembeli',
        'GIVE-GET: Beri diskon/kelonggaran <-> Minta volume/tempo',
        'BLUF  : Sampaikan inti manfaat lebih dulu saat presentasi',
      ],
      chartBars: [
        { label: 'Batas Penjual', value: 65, formatted: 'Min Rp65rb', colorHex: '#0e8f9c' },
        { label: 'Area ZOPA', value: 78, formatted: 'Rp65–80rb', colorHex: '#16a34a' },
        { label: 'Batas Pembeli', value: 80, formatted: 'Maks Rp80rb', colorHex: '#2563eb' },
      ],
      quickQuiz: {
        q: 'Jika pembeli B2B meminta potongan harga 10%, respons negosiasi berbasis prinsip Give-Get yang paling sehat adalah...',
        opts: [
          'Langsung beri 10% tanpa syarat apa pun',
          'Setujui potongan 8–10% dengan syarat minimum order dinaikkan 2x atau DP 70% di muka',
          'Tolak mentah-mentah komunikasi lebih lanjut',
          'Turunkan kualitas produk secara diam-diam',
        ],
        ans: 1,
        explain: 'Konsesi harga harus ditukar dengan manfaat volume atau kecepatan arus kas.',
      },
    },
    realAction: {
      title: 'Susun Proposal Give-Get untuk Supplier atau Klien B2B',
      objective: 'Uji skenario dampak diskon volume / kenaikan order B2B pada margin dan LTV di Workbench.',
      checklist: [
        'Tentukan BATNA sebelum meja negosiasi',
        'Siapkan 3 paket konsesi Give-Get (volume, tempo bayar, durasi kontrak)',
        'Pastikan margin akhir tetap di atas batas aman HPP',
      ],
      deliverableHint: 'Kombinasikan Workbench HPP & BEP dengan Workbench Funnel.',
      rewardMoney: 24000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Apa kepanjangan dan fungsi BATNA dalam negosiasi bisnis?',
        opts: [
          'Batas Akhir Tagihan Niaga — alat menagih piutang',
          'Best Alternative to a Negotiated Agreement — alternatif cadangan yang menjaga kita tidak terpaksa menerima kesepakatan merugikan',
          'Badan Audit Transaksi Nasional',
          'Bonus Akhir Tahun Nasabah',
        ],
        ans: 1,
        explain: 'Memiliki BATNA yang jelas membuat negosiator percaya diri dan terhindar dari kesepakatan buruk.',
      },
      {
        q: 'Jika batas minimal penjual Rp45.000/unit dan anggaran maksimal pembeli Rp40.000/unit, kondisi tersebut disebut...',
        opts: [
          'Tidak ada ZOPA pada harga saja (perlu ubah lingkup paket atau cari opsi lain)',
          'ZOPA sangat lebar',
          'Surplus konsumen',
          'Titik impas optimal',
        ],
        ans: 0,
        explain: 'Karena minimal penjual > maksimal pembeli, tidak ada ZOPA kecuali paket atau syarat diubah.',
      },
    ],
  },
  {
    id: 'biz_13_cs',
    number: 13,
    stageId: 3,
    title: 'Layanan Pelanggan (Customer Service)',
    shortTitle: 'Layanan Pelanggan (CS)',
    tagline: 'Mengelola pengalaman pembeli, menangani komplain dengan cepat, dan menjaga repeat order & loyalitas.',
    toolId: 'marketing_sales',
    coreConcepts: [
      {
        heading: 'Biaya Retensi vs Akuisisi Baru',
        detail: 'Mempertahankan pelanggan lama 5x lebih murah daripada mencari pelanggan baru, dan pelanggan loyal menaikkan LTV drastis.',
      },
      {
        heading: 'Service Recovery Paradox (LAST)',
        detail: 'Listen, Apologize, Solve quickly, Thank/Follow-up. Komplain yang diselesaikan cepat sering melahirkan pelanggan paling loyal.',
      },
      {
        heading: 'Net Promoter Score (NPS) & Repeat Rate',
        detail: 'NPS = % Promoters (skor 9–10) - % Detractors (skor 0–6). Pantau alasan churn agar tidak mengulang kesalahan produk/pengiriman.',
      },
    ],
    formulasOrFramework: [
      'LTV = Avg Order Value × Frekuensi Beli/Tahun × Margin Kotor × Rata-rata Tahun Bertahan',
      'NPS = % Promoters - % Detractors',
      'SOP Komplain LAST: Listen -> Apologize -> Solve -> Thank',
    ],
    caseStudy: {
      title: 'Kirim Ulang 2 Jam untuk Pesanan Salah Varian',
      scenario: 'Pelanggan menerima minuman tanpa gula padahal pesan normal; mengirim komplain di WhatsApp.',
      resolution: 'Admin menerapkan SOP LAST: meminta maaf tulus + mengirim pengganti gratis via kurir kilat + voucher Rp10rb -> pelanggan justru unggah ulasan bintang 5 dan ajak teman sekantor!',
    },
    boardSpec: {
      summary: 'CS hebat mengubah komplain menjadi loyalitas (LAST), menaikkan Repeat Order & melipatgandakan LTV.',
      formulaLines: [
        'LTV  = AOV x Repeat Order x Gross Margin',
        'LAST : Listen -> Apologize -> Solve Quickly -> Thank',
        'NPS  = % Promoters (9-10) - % Detractors (0-6)',
        'EFEK : +5% Retensi dapat tingkatkan profit 25%+',
      ],
      chartBars: [
        { label: 'Beli 1x (No CS)', value: 25, formatted: 'LTV Rp40rb', colorHex: '#64748b' },
        { label: 'Repeat 3x/th', value: 65, formatted: 'LTV Rp120rb', colorHex: '#0e8f9c' },
        { label: 'Loyal 5x+Referral', value: 100, formatted: 'LTV Rp200rb', colorHex: '#16a34a' },
      ],
      quickQuiz: {
        q: 'Dalam metode penanganan komplain LAST, mengapa fase Solve harus diutamakan sebelum menyalahkan kurir atau pihak lain?',
        opts: [
          'Pelanggan hanya ingin masalahnya beres cepat sehingga rasa frustrasi segera mereda',
          'Kurir tidak pernah salah',
          'Untuk menaikkan biaya ongkos kirim',
          'Supaya pelanggan lupa pesanannya',
        ],
        ans: 0,
        explain: 'Solusi cepat memulihkan kepercayaan pelanggan sebelum evaluasi internal dilakukan.',
      },
    },
    realAction: {
      title: 'Uji Dampak Repeat Order pada Lifetime Value (LTV)',
      objective: 'Naikkan frekuensi repeat order pelanggan di Workbench Marketing & Sales untuk melihat lonjakan LTV:CAC.',
      checklist: [
        'Simulasikan kondisi awal (pembelian 1x/tahun)',
        'Simulasikan program follow-up & CS agar repeat order menjadi 3x/tahun',
        'Catat kenaikan LTV dan ROAS jangka panjang',
      ],
      deliverableHint: 'Ubah angka Repeat Order/tahun pada Workbench Funnel & Closing.',
      rewardMoney: 24000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Jika survei 100 pelanggan menghasilkan 60 Promoters (skor 9–10), 25 Passives (7–8), dan 15 Detractors (0–6), berapa NPS-nya?',
        opts: ['+45', '+60', '+35', '+75'],
        ans: 0,
        explain: 'NPS = % Promoters - % Detractors = 60 - 15 = +45 (Passives tidak ikut pengurangan).',
      },
      {
        q: 'Mengapa pelanggan lama sangat berharga bagi pertumbuhan laba?',
        opts: [
          'Tidak perlu biaya akuisisi iklan ulang dan cenderung belanja lebih besar serta merekomendasikan teman',
          'Selalu meminta refund penuh',
          'Membuat biaya sewa gedung naik',
          'Tidak pernah membaca struk belanja',
        ],
        ans: 0,
        explain: 'Repeat customer menghemat CAC dan meningkatkan pendapatan organik via word-of-mouth.',
      },
    ],
  },

  // ===================== TAHAP 4 =====================
  {
    id: 'biz_14_supply',
    number: 14,
    stageId: 4,
    title: 'Pengadaan & Rantai Pasok (Procurement & Supply Chain)',
    shortTitle: 'Pengadaan & Supply Chain',
    tagline: 'Memilih supplier andal, mengatur jadwal pembelian bahan baku, dan menekan biaya distribusi.',
    toolId: 'ops_pos',
    coreConcepts: [
      {
        heading: 'Kriteria Seleksi Supplier (QCD)',
        detail: 'Evaluasi berimbang atas Quality (konsistensi mutu), Cost (total landed cost termasuk ongkir), dan Delivery (ketepatan lead time).',
      },
      {
        heading: 'Strategi Dual-Sourcing',
        detail: 'Jangan bergantung pada 1 pemasok tunggal untuk bahan kritis; siapkan pemasok cadangan 70:30 agar produksi aman saat pasokan terganggu.',
      },
      {
        heading: 'Purchase Order (PO) & Goods Receipt',
        detail: 'Pembelian wajib memakai PO tertulis dan pengecekan fisik (jumlah, mutu, kedaluwarsa) saat barang datang sebelum faktur dibayar.',
      },
    ],
    formulasOrFramework: [
      'Total Landed Cost = Harga Barang + Ongkir + Asuransi + Bea/Pajak + Biaya Bongkar',
      'On-Time In-Full (OTIF %) = Pesanan Datang Tepat Waktu & Jumlah Lengkap / Total PO × 100%',
    ],
    caseStudy: {
      title: 'Mengatasi Keterlambatan Biji Kopi Jelang Akhir Pekan',
      scenario: 'Supplier tunggal gagal kirim hari Kamis karena kendala ekspedisi; kedai terancam tutup hari Sabtu-Minggu.',
      resolution: 'Menerapkan dual-sourcing (75% supplier utama, 25% mitra lokal Malang) + PO terjadwal saat stok menyentuh Reorder Point -> zero stockout.',
    },
    boardSpec: {
      summary: 'Supply Chain andal menyeimbangkan Quality-Cost-Delivery, Total Landed Cost, serta mitigasi risiko supplier tunggal.',
      formulaLines: [
        'QCD    : Quality + Total Landed Cost + Delivery Lead Time',
        'OTIF % = (PO Tepat Waktu & Lengkap / Total PO) x 100%',
        'RESIKO : Terapkan Dual-Sourcing 70% Utama : 30% Cadangan',
        'KONTROL: Purchase Order (PO) -> Cek Fisik -> Invoice Bayar',
      ],
      chartBars: [
        { label: 'Skor OTIF Utama', value: 94, formatted: '94%', colorHex: '#16a34a' },
        { label: 'Hemat Landed Cost', value: 14, formatted: '-14%', colorHex: '#0e8f9c' },
        { label: 'Risiko Stockout', value: 8, formatted: '<2%', colorHex: '#2563eb' },
      ],
      quickQuiz: {
        q: 'Supplier A harga Rp10.000/kg + ongkir Rp2.500/kg; Supplier B harga Rp11.000/kg bebas ongkir dan mutu sama. Mana lebih hemat?',
        opts: [
          'Supplier A karena harga satuannya Rp10.000',
          'Supplier B karena Total Landed Cost-nya Rp11.000 vs Rp12.500',
          'Keduanya sama persis',
          'Tidak dapat dibandingkan',
        ],
        ans: 1,
        explain: 'Keputusan pengadaan wajib melihat Total Landed Cost (Rp11.000 lebih hemat dari Rp12.500).',
      },
    },
    realAction: {
      title: 'Hitung Kuantitas Order Optimal (EOQ) Pengadaan',
      objective: 'Gunakan Workbench EOQ & Supply Chain untuk menentukan jumlah beli optimal per PO agar biaya pesan & simpan minimal.',
      checklist: [
        'Masukkan kebutuhan unit tahunan (D), biaya sekali pesan/ongkir (S), dan biaya simpan/tahun (H)',
        'Catat jumlah EOQ dan frekuensi pemesanan optimal per tahun',
        'Tetapkan Lead Time pengiriman supplier untuk menghitung titik pesan ulang',
      ],
      deliverableHint: 'Jalankan kalkulator EOQ & Inventory di Workbench Ops & Kasir POS.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Apa tujuan utama menerapkan kebijakan Dual-Sourcing untuk bahan baku utama?',
        opts: [
          'Mencegah produksi berhenti total jika satu pemasok terlambat atau kehabisan stok',
          'Memperbanyak jumlah faktur tanpa guna',
          'Menaikkan biaya penyimpanan gudang sengaja',
          'Menghapus pengecekan kualitas barang datang',
        ],
        ans: 0,
        explain: 'Dual-sourcing menjaga kesinambungan pasokan dan memberi daya tawar harga yang sehat.',
      },
      {
        q: 'Dokumen apa yang menjadi dasar bagian gudang memverifikasi kiriman supplier saat truk datang?',
        opts: [
          'Purchase Order (PO) & Surat Jalan',
          'Brosur promosi tahun lalu',
          'Iklan media sosial',
          'Kartu nama kurir',
        ],
        ans: 0,
        explain: 'Perbandingan fisik dengan PO dan Surat Jalan memastikan jumlah dan spesifikasi sesuai pesanan.',
      },
    ],
  },
  {
    id: 'biz_15_inventory',
    number: 15,
    stageId: 4,
    title: 'Manajemen Persediaan (Inventory)',
    shortTitle: 'Manajemen Persediaan',
    tagline: 'Mengendalikan stok barang masuk dan keluar agar modal tidak macet di gudang atau kehabisan barang laris.',
    toolId: 'ops_pos',
    coreConcepts: [
      {
        heading: 'EOQ, Reorder Point (ROP) & Safety Stock',
        detail: 'EOQ menyeimbangkan biaya pesan dan biaya simpan; ROP = (Pemakaian/Hari × Lead Time) + Safety Stock agar tidak telat order.',
      },
      {
        heading: 'Metode FIFO / FEFO & Klasifikasi ABC',
        detail: 'Barang cepat kedaluwarsa memakai FEFO (First Expired First Out). Stok Kelas A (20% item penyumbang 80% nilai) wajib diaudit stok opname lebih sering.',
      },
      {
        heading: 'Dead Stock Mematikan Kas',
        detail: 'Stok mengendap >90 hari menyedot uang tunai; segera cairkan dengan bundling atau cuci gudang berkala.',
      },
    ],
    formulasOrFramework: [
      'EOQ = √((2 × D × S) / H)',
      'Reorder Point (ROP) = (Permintaan Harian × Lead Time Hari) + Safety Stock',
      'Inventory Turnover = HPP Setahun / Rata-rata Nilai Persediaan',
    ],
    caseStudy: {
      title: 'Mengurai Modal Macet Rp28 Juta di Rak Gudang',
      scenario: 'Toko retail memesan 40 SKU lambat laku terlalu banyak sementara 5 SKU terlaris sering kosong.',
      resolution: 'Penerapan ABC + ROP memindahkan modal ke 5 SKU Kelas A -> kekosongan stok turun 85% dan arus kas lancar.',
    },
    boardSpec: {
      summary: 'Inventory yang sehat menjaga modal tetap berputar lewat EOQ, Reorder Point (ROP), Safety Stock & FEFO.',
      formulaLines: [
        'EOQ  = Akar( (2 x Kebutuhan Tahunan x Biaya Pesan) / Biaya Simpan )',
        'ROP  = (Pemakaian/Hari x Lead Time) + Safety Stock',
        'FEFO : First Expired First Out (wajib untuk makanan/kosmetik)',
        'ABC  : 20% SKU Kelas A = ~80% Omzet -> Kontrol paling ketat',
      ],
      chartBars: [
        { label: 'SKU Kelas A', value: 80, formatted: '80% Nilai', colorHex: '#16a34a' },
        { label: 'SKU Kelas B', value: 15, formatted: '15% Nilai', colorHex: '#0e8f9c' },
        { label: 'SKU Kelas C', value: 5, formatted: '5% Nilai', colorHex: '#f59e0b' },
      ],
      quickQuiz: {
        q: 'Pemakaian harian 20 unit, Lead Time supplier 4 hari, dan Safety Stock 30 unit. Pada sisa stok berapa tim wajib memesan ulang (ROP)?',
        opts: ['80 unit', '110 unit', '50 unit', '150 unit'],
        ans: 1,
        explain: 'ROP = (20 × 4) + 30 = 80 + 30 = 110 unit.',
      },
    },
    realAction: {
      title: 'Tetapkan Reorder Point (ROP) & Audit Stok',
      objective: 'Hitung ROP dan EOQ akurat pada Workbench Supply Chain & Inventory.',
      checklist: [
        'Hitung rata-rata pemakaian harian produk terlaris',
        'Masukkan Lead Time supplier dan Safety Stock pengaman',
        'Catat angka ROP sebagai pengingat otomatis order ulang',
      ],
      deliverableHint: 'Isi parameter stok pada Workbench EOQ & Kasir POS.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Untuk produk minuman susu dan makanan kemasan yang memiliki tanggal kedaluwarsa, metode pengeluaran barang terbaik adalah...',
        opts: ['LIFO', 'FEFO (First Expired First Out)', 'Acak sesuai urutan rak terdekat', 'Simpan paling lama di belakang'],
        ans: 1,
        explain: 'FEFO mengeluarkan barang yang masa kedaluwarsanya paling dekat terlebih dahulu.',
      },
      {
        q: 'Apa akibatnya bila Inventory Turnover sangat rendah dan gudang penuh barang lambat laku?',
        opts: [
          'Kas bisnis terjebak dalam stok mati dan risiko rusak/usang meningkat',
          'Margin laba tunai langsung naik drastis',
          'Utang supplier otomatis lunas',
          'Kebutuhan modal kerja berkurang',
        ],
        ans: 0,
        explain: 'Stok yang menumpuk memperlambat konversi barang menjadi uang tunai.',
      },
    ],
  },
  {
    id: 'biz_16_ops',
    number: 16,
    stageId: 4,
    title: 'Manajemen Operasional & Produksi',
    shortTitle: 'Operasional & Produksi (SOP)',
    tagline: 'Menyusun alur kerja baku (SOP), mempercepat proses kerja, dan menjaga standar kualitas (QC).',
    toolId: 'ops_pos',
    coreConcepts: [
      {
        heading: 'Standard Operating Procedure (SOP)',
        detail: 'Dokumentasikan langkah kerja step-by-step lengkap dengan standar waktu & ceklis hasil agar siapa pun yang bertugas hasilnya konsisten.',
      },
      {
        heading: 'Menghilangkan Bottleneck (Teori Kendala)',
        detail: 'Kecepatan seluruh lini produksi ditentukan oleh satu stasiun kerja paling lambat. Perbaiki bottleneck lebih dulu, bukan stasiun yang sudah cepat.',
      },
      {
        heading: 'Quality Control (QC) & First Pass Yield',
        detail: 'Cek mutu di tengah proses (bukan cuma setelah produk jadi) untuk menekan barang cacat/reject dan biaya rework.',
      },
    ],
    formulasOrFramework: [
      'Defect Rate (%) = Jumlah Produk Cacat / Total Unit Produksi × 100%',
      'First Pass Yield (FPY) = 100% - Defect Rate (%)',
      'Cycle Time = Total Waktu Produksi Efektif / Jumlah Unit Output',
    ],
    caseStudy: {
      title: 'Memangkas Antrean Kedai Dari 14 Menit Jadi 4 Menit',
      scenario: 'Barista selalu kehabisan es & susu di tengah jam makan siang karena posisi bahan jauh dan tak ada SOP prep.',
      resolution: 'Menata ulang alur kerja meja (mise-en-place) + ceklis prep 08.00 pagi -> waktu saji turun dari 14 menit ke 4 menit!',
    },
    boardSpec: {
      summary: 'Operasional rapi berdiri di atas SOP tertulis, eliminasi bottleneck & Quality Control (QC) pencegahan cacat.',
      formulaLines: [
        'SOP   : Siapa mengerjakan Apa, Bagaimana & Kapan Selesai',
        'FPY % = (Total Unit Lolos QC Pertama / Total Produksi) x 100%',
        'LEAN  : Cari stasiun Bottleneck terlama, rapikan alurnya dulu',
        'QC    : Cek mutu di titik kritis sebelum kemasan ditutup',
      ],
      chartBars: [
        { label: 'Waktu Sebelum SOP', value: 100, formatted: '14 mnt', colorHex: '#dc2626' },
        { label: 'Waktu Sesudah SOP', value: 29, formatted: '4 mnt', colorHex: '#16a34a' },
        { label: 'First Pass Yield', value: 97, formatted: '97,5%', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Dalam 4 langkah produksi (A: 2 mnt, B: 9 mnt, C: 3 mnt, D: 2 mnt), stasiun mana yang menentukan kapasitas maksimal per jam?',
        opts: ['Stasiun A', 'Stasiun B (9 menit — Bottleneck)', 'Stasiun C', 'Stasiun D'],
        ans: 1,
        explain: 'Kecepatan lini tidak pernah melebihi kapasitas stasiun paling lambat (bottleneck).',
      },
    },
    realAction: {
      title: 'Audit Defect Rate & Standar QC Operasional',
      objective: 'Uji persentase cacat produksi (Defect Rate & First Pass Yield) pada Workbench Ops & POS.',
      checklist: [
        'Masukkan total output produksi mingguan & jumlah cacat/rework',
        'Pastikan First Pass Yield berada >= 96%',
        'Susun 3 poin SOP pencegahan kesalahan sebelum pengemasan',
      ],
      deliverableHint: 'Pantau skor FPY dan Defect Rate di Workbench Ops & Kasir POS.',
      rewardMoney: 25000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Jika 400 unit diproduksi dan 12 unit gagal QC pada pemeriksaan awal, berapa First Pass Yield (FPY)-nya?',
        opts: ['97,0%', '96,0%', '92,0%', '98,5%'],
        ans: 0,
        explain: 'Defect rate = 12/400 = 3,0%. Jadi FPY = 100% - 3,0% = 97,0%.',
      },
      {
        q: 'Tujuan utama penyusunan SOP tertulis bagi UMKM yang mulai mempekerjakan tim adalah...',
        opts: [
          'Kualitas hasil tetap seragam tanpa bergantung pada kehadiran pemilik setiap saat',
          'Menambah tumpukan kertas arsip yang tidak dibaca',
          'Menghilangkan pelatihan karyawan baru',
          'Menghapus target layanan pelanggan',
        ],
        ans: 0,
        explain: 'SOP mendokumentasikan standar terbaik agar mudah ditiru dan diaudit oleh siapa pun.',
      },
    ],
  },
  {
    id: 'biz_17_admin',
    number: 17,
    stageId: 4,
    title: 'Administrasi & Manajemen Data',
    shortTitle: 'Administrasi & Data (POS)',
    tagline: 'Mengelola nota, faktur, arsip dokumen, database pelanggan/produk, spreadsheet, hingga aplikasi kasir (POS).',
    toolId: 'ops_pos',
    coreConcepts: [
      {
        heading: 'Penomoran Dokumen & Audit Trail',
        detail: 'Gunakan kode baku INV-YYYYMM-001, PO-YYYYMM-001 agar setiap rupiah di bank cocok dengan faktur dan struk POS.',
      },
      {
        heading: 'Master Database Produk & Pelanggan',
        detail: 'Setiap produk memiliki SKU unik, harga modal, harga jual, dan stok; database pelanggan mencatat histori belanja untuk promo terarah.',
      },
      {
        heading: 'Rekonsiliasi Kasir POS Harian (Shift Close)',
        detail: 'Setiap akhir shift wajib mencocokkan total penjualan sistem POS dengan uang fisik di laci + mutasi QRIS/transfer.',
      },
    ],
    formulasOrFramework: [
      'Struk POS: Subtotal - Diskon + Pajak/Biaya -> Grand Total | Kembalian = Tunai Diterima - Grand Total',
      'Rekonsiliasi Harian: Selisih Kas = Uang Fisik + QRIS Aktual - Laporan Tutup Shift POS (Target = Rp0)',
    ],
    caseStudy: {
      title: 'Menghentikan Kebocoran Kas Rp1,8 Juta/Bulan dengan POS',
      scenario: 'Nota kertas sering hilang dan harga barang sering dikira-kira saat toko sedang ramai.',
      resolution: 'Penerapan kode SKU & mesin kasir POS dengan rekonsiliasi shift harian langsung menghilangkan selisih kas dan memetakan jam ramai toko.',
    },
    boardSpec: {
      summary: 'Administrasi tertib menggabungkan penomoran faktur baku, master SKU, aplikasi kasir POS & rekonsiliasi harian.',
      formulaLines: [
        'KODE  : INV-202504-001 | PO-202504-012 | SKU-PRD-01',
        'POS   : Subtotal -> Diskon -> PPN (jika PKP) -> Total Struk',
        'SHIFT : Kas Fisik + QRIS/EDC == Laporan Tutup Shift POS',
        'BACKUP: Arsip digital terstruktur (Cloud + Spreadsheet harian)',
      ],
      chartBars: [
        { label: 'Akurasi Stok POS', value: 99, formatted: '99,2%', colorHex: '#16a34a' },
        { label: 'Kecepatan Struk', value: 88, formatted: '12 dtk', colorHex: '#0e8f9c' },
        { label: 'Kebocoran Kas', value: 5, formatted: 'Rp0', colorHex: '#2563eb' },
      ],
      quickQuiz: {
        q: 'Total struk POS shift sore Rp2.450.000 (QRIS Rp950.000, Tunai sistem Rp1.500.000). Uang tunai di laci dihitung Rp1.470.000. Artinya...',
        opts: [
          'Kas seimbang sempurna',
          'Terdapat selisih kurang (shortage) tunai Rp30.000 yang harus ditelusuri lewat riwayat transaksi',
          'Penjualan QRIS gagal semua',
          'Laba bersih bertambah Rp30.000',
        ],
        ans: 1,
        explain: 'Selisih antara tunai aktual dan laporan sistem menandakan salah kembalian atau transaksi belum tercatat.',
      },
    },
    realAction: {
      title: 'Jalankan Simulasi Transaksi Mesin Kasir POS',
      objective: 'Proses minimal 1 transaksi lengkap hingga cetak struk dan simpan ke riwayat kasir di Workbench Ops & POS.',
      checklist: [
        'Pilih produk SKU dan jumlah pembelian pada Mesin Kasir POS',
        'Terapkan diskon atau PPN sesuai status toko lalu masukkan uang bayar',
        'Klik Proses Checkout & verifikasi struk tercatat di riwayat POS',
      ],
      deliverableHint: 'Gunakan Mesin Kasir POS Langsung pada Workbench Ops & Kasir POS.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Fungsi utama kode SKU (Stock Keeping Unit) unik pada setiap produk di database toko adalah...',
        opts: [
          'Membedakan varian ukuran/rasa/warna secara akurat agar pencatatan stok & penjualan tidak tertukar',
          'Memperpanjang nama merek di papan reklame',
          'Menghilangkan kebutuhan harga jual',
          'Mengganti NPWP pemilik usaha',
        ],
        ans: 0,
        explain: 'SKU unik mencegah salah hitung antara varian produk yang sekilas mirip.',
      },
      {
        q: 'Kapan waktu terbaik melakukan rekonsiliasi uang tunai laci & mutasi QRIS dengan laporan kasir?',
        opts: [
          'Setahun sekali menjelang tutup buku',
          'Setiap pergantian shift dan penutupan toko harian',
          'Hanya saat ada barang hilang',
          'Sebulan sekali setelah gaji dibayar',
        ],
        ans: 1,
        explain: 'Rekonsiliasi per shift memastikan kesalahan langsung ditemukan pada hari yang sama.',
      },
    ],
  },
  {
    id: 'biz_18_digital',
    number: 18,
    stageId: 4,
    title: 'Transformasi Digital & Otomasi',
    shortTitle: 'Digitalisasi & Otomasi',
    tagline: 'Memanfaatkan teknologi (e-commerce, CRM, aplikasi akuntansi, dan AI) untuk pangkas kerja manual & human error.',
    toolId: 'ops_pos',
    coreConcepts: [
      {
        heading: 'Urutan Digitalisasi yang Benar',
        detail: 'Rapikan alur proses (SOP) dulu sebelum membeli software. Mengotomasi proses yang berantakan hanya menghasilkan kekacauan lebih cepat.',
      },
      {
        heading: '4 Pilar Stack Teknologi UMKM/Menengah',
        detail: 'Omnichannel E-Commerce (etalase & pembayaran otomatis) -> POS & Accounting terintegrasi -> CRM (reminder/broadcast terpersonalisasi) -> AI Assistant (draft konten, ringkasan laporan, FAQ).',
      },
      {
        heading: 'ROI Otomasi (Waktu & Error Hemat)',
        detail: 'Hitung penghematan jam kerja admin dan penurunan kesalahan input faktur dibanding biaya langganan aplikasi bulanan.',
      },
    ],
    formulasOrFramework: [
      'ROI Otomasi = ((Nilai Jam Kerja Dihemat + Biaya Error Dicegah) - Biaya Software) / Biaya Software × 100%',
      'Aturan Emas: Proses Rapi + Otomasi = Skala Cepat',
    ],
    caseStudy: {
      title: 'Sinkronisasi Stok Marketplace & Pembukuan Otomatis',
      scenario: 'Admin toko menghabiskan 3 jam/hari menyalin pesanan marketplace ke Excel dan sering bentrok stok dengan toko offline.',
      resolution: 'Integrasi omnichannel + aplikasi akuntansi + templat AI balasan FAQ memangkas waktu rekap menjadi 15 menit/hari dengan error 0%.',
    },
    boardSpec: {
      summary: 'Transformasi digital mengintegrasikan E-Commerce, POS, Akuntansi, CRM & AI setelah SOP bisnis tertata rapi.',
      formulaLines: [
        'PRINSIP : Rapikan SOP dulu -> Baru Otomasi dengan Teknologi',
        'STACK   : POS/E-Commerce <-> Akuntansi <-> CRM <-> AI Tools',
        'ROI     = (Nilai Jam Hemat + Error Dicegah - Biaya App) / Biaya App',
        'HASIL   : Admin fokus strategi & CS, bukan salin-tempel manual',
      ],
      chartBars: [
        { label: 'Rekap Manual', value: 100, formatted: '180 mnt/hr', colorHex: '#dc2626' },
        { label: 'Sistem Terintegrasi', value: 10, formatted: '15 mnt/hr', colorHex: '#16a34a' },
        { label: 'Akurasi Data', value: 99, formatted: '99,8%', colorHex: '#2563eb' },
      ],
      quickQuiz: {
        q: 'Mengapa bisnis wajib merapikan SOP kerja sebelum memasang software/otomasi?',
        opts: [
          'Agar teknologi mempercepat alur yang sudah benar, bukan mempercepat kesalahan kerja yang berantakan',
          'Karena software tidak bisa dipasang pada hari Senin',
          'Supaya biaya langganan menjadi lebih mahal',
          'Untuk menghapus seluruh staf pemasaran',
        ],
        ans: 0,
        explain: 'Otomasi memperkuat proses yang ada; proses yang kacau harus dirapikan terlebih dahulu.',
      },
    },
    realAction: {
      title: 'Rancang Peta Otomasi Alur Kasir -> Jurnal Akuntansi',
      objective: 'Hubungkan output transaksi Kasir POS dengan pencatatan pemasukan di Workbench Jurnal & POS.',
      checklist: [
        'Catat minimal 1 transaksi POS dan lihat angka pajak & total otomatis',
        'Sinkronkan entri pemasukan bersih ke daftar jurnal pembukuan',
        'Identifikasi 1 tugas berulang harian yang siap diotomasi',
      ],
      deliverableHint: 'Jalankan checkout Kasir POS dan cek entri pembukuan terhubung.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Sistem yang bertugas menyimpan profil pelanggan, riwayat interaksi, dan jadwal follow-up otomatis disebut...',
        opts: ['ERP Gudang Besi', 'CRM (Customer Relationship Management)', 'CAD Teknik Mesin', 'BIOS Server'],
        ans: 1,
        explain: 'CRM mengelola relasi, segmentasi, dan retensi pelanggan secara terstruktur.',
      },
      {
        q: 'Pemanfaatan AI paling tepat untuk operasional tim bisnis kecil yang baru berkembang adalah...',
        opts: [
          'Asisten draf balasan CS, analisis tren ulasan, dan pembuat kerangka SOP yang tetap diverifikasi manusia',
          'Menandatangani kontrak legal tanpa dibaca',
          'Mengganti seluruh validasi angka keuangan tanpa audit',
          'Membuat testimoni palsu',
        ],
        ans: 0,
        explain: 'AI mempercepat pekerjaan repetitif, namun verifikasi akurasi & etika tetap di tangan tim.',
      },
    ],
  },

  // ===================== TAHAP 5 =====================
  {
    id: 'biz_19_legal',
    number: 19,
    stageId: 5,
    title: 'Hukum Bisnis & Legalitas',
    shortTitle: 'Hukum Bisnis & Legalitas',
    tagline: 'Memahami bentuk badan usaha (UD, CV, PT), perizinan usaha, HKI, dan penyusunan kontrak.',
    toolId: 'legal_hr_proj',
    coreConcepts: [
      {
        heading: 'UD vs CV vs PT (Perorangan & Persekutuan)',
        detail: 'UD/Perorangan: tanggung jawab harta pribadi tak terbatas. CV: sekutu aktif (tanggung jawab penuh) & pasif (sebatas modal). PT: badan hukum berpemisahan kekayaan tegas antara pribadi dan perusahaan.',
      },
      {
        heading: 'Perizinan OSS RBA (NIB) & HKI Merek',
        detail: 'NIB (Nomor Induk Berusaha) via OSS wajib sebagai identitas legal; daftarkan Merek ke DJKI sejak awal agar nama brand tidak diklaim pihak lain.',
      },
      {
        heading: '4 Syarat Sah Kontrak (Pasal 1320 KUHPerdata)',
        detail: 'Sepakat, Cakap hukum, Hal tertentu (objek jelas), Sebab halal. Cantumkan ruang lingkup, termin bayar, SLA, penalti, dan penyelesaian sengketa.',
      },
    ],
    formulasOrFramework: [
      '4 Syarat Kontrak (Ps. 1320): Sepakat + Cakap (Subjektif) | Objek Tertentu + Sebab Halal (Objektif)',
      'Pilih Badan: Risiko rendah & tunggal -> NIB/PT Perorangan | 2+ Founder & B2B/Investor -> PT Umum',
    ],
    caseStudy: {
      title: 'Sengketa Merek & Tanggung Jawab Terbatas saat Ekspansi',
      scenario: 'Usaha kuliner mau buka 3 cabang dengan 2 investor baru, tapi masih berbentuk usaha perorangan tanpa daftar merek.',
      resolution: 'Mendirikan PT (pemisahan aset pribadi vs usaha & pembagian saham jelas) + mendaftarkan NIB OSS dan merek kelas 43 ke DJKI sebelum tanda tangan investor.',
    },
    boardSpec: {
      summary: 'Legalitas melindungi aset pribadi (PT), mengamankan merek dagang (HKI DJKI), dan mengikat kerja sama lewat kontrak sah.',
      formulaLines: [
        'UD/CV : Harta pribadi sekutu aktif ikut menanggung risiko',
        'PT    : Badan hukum mandiri -> Tanggung jawab sebatas saham',
        'IZIN  : NIB (OSS RBA) + PIRT/BPOM/Halal + Merek DJKI',
        'KONTRAK: Ps 1320 (Sepakat, Cakap, Hal Tertentu, Sebab Halal)',
      ],
      chartBars: [
        { label: 'Keamanan Aset PT', value: 95, formatted: 'Terpisah', colorHex: '#7c3aed' },
        { label: 'Akses B2B & Bank', value: 90, formatted: 'Tinggi', colorHex: '#16a34a' },
        { label: 'Proteksi Merek HKI', value: 88, formatted: '10 Tahun', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Bentuk badan usaha manakah yang memisahkan secara tegas harta kekayaan pribadi pemilik dengan kewajiban utang perusahaan?',
        opts: ['Usaha Dagang (UD)', 'Firma (Fa)', 'Perseroan Terbatas (PT)', 'Sekutu Aktif CV'],
        ans: 2,
        explain: 'PT adalah badan hukum terpisah sehingga tanggung jawab pemegang saham sebatas modal yang disetor.',
      },
    },
    realAction: {
      title: 'Uji Rekomendasi Badan Usaha & Ceklis Kontrak',
      objective: 'Gunakan Workbench Legalitas, SDM & Proyek untuk menentukan bentuk usaha paling tepat dan skor kesiapan legal.',
      checklist: [
        'Masukkan profil jumlah pendiri, target omzet & tingkat risiko industri',
        'Tinjau rekomendasi badan usaha (NIB Perorangan / CV / PT)',
        'Pastikan rencana pendaftaran NIB & Merek DJKI dicatat',
      ],
      deliverableHint: 'Jalankan panel Legalitas pada Workbench Legal, SDM & Proyek.',
      rewardMoney: 28000,
      rewardRep: 7,
    },
    quiz: [
      {
        q: 'Dalam Perjanjian Kerja Sama (PKS), syarat "Sepakat" dan "Cakap" termasuk kategori syarat...',
        opts: [
          'Syarat Subjektif (dapat dimintakan pembatalan bila dilanggar)',
          'Syarat Objektif (batal demi hukum seketika)',
          'Syarat Fiskal Pajak',
          'Syarat Administrasi Desa',
        ],
        ans: 0,
        explain: 'Pasal 1320 KUHPerdata membagi Sepakat & Cakap sebagai syarat subjektif, sedangkan Objek Tertentu & Sebab Halal adalah syarat objektif.',
      },
      {
        q: 'Mengapa pendaftaran Merek ke DJKI sebaiknya dilakukan sebelum promosi besar-besaran?',
        opts: [
          'Sistem di Indonesia menganut prinsip First-to-File; pihak yang mendaftar lebih dulu berhak atas perlindungan merek',
          'Agar tidak perlu mencetak label produk',
          'Untuk menghapus PPN penjualan',
          'Supaya tidak usah membuat rekening bank',
        ],
        ans: 0,
        explain: 'Prinsip First-to-File membuat merek terkenal tanpa daftar bisa didaftarkan dan diklaim pihak lain.',
      },
    ],
  },
  {
    id: 'biz_20_hr',
    number: 20,
    stageId: 5,
    title: 'Manajemen SDM & Kepemimpinan',
    shortTitle: 'Manajemen SDM & Tim',
    tagline: 'Merekrut orang yang tepat, membagi tugas (delegasi), menilai kinerja, budaya kerja & resolusi konflik.',
    toolId: 'legal_hr_proj',
    coreConcepts: [
      {
        heading: 'Rekrutmen Berbasis Kompetensi & Budaya',
        detail: 'Susun Job Description & Scorecard hasil 90 hari sebelum wawancara. Nilai kandidat dari integritas, kecocokan budaya, dan bukti kerja nyata.',
      },
      {
        heading: 'Delegasi Efektif & KPI Terukur',
        detail: 'Delegasi bukan melempar tugas tanpa arah: tetapkan hasil akhir yang diharapkan, batas wewenang, SOP pendukung, dan tanggal check-in.',
      },
      {
        heading: 'Evaluasi Kinerja & Resolusi Konflik (SBI)',
        detail: 'Gunakan umpan balik SBI (Situation - Behavior - Impact) untuk menyelesaikan konflik secara objektif tanpa menyerang pribadi.',
      },
    ],
    formulasOrFramework: [
      'Rasio Biaya SDM Sehat = Total Gaji & Tunjangan / Total Pendapatan (Pantau sesuai margin sektor)',
      'Revenue per Employee = Total Omzet / Jumlah Karyawan Penuh Waktu',
      'Feedback SBI: Situation (Kapan/Dimana) -> Behavior (Tindakan) -> Impact (Dampaknya)',
    ],
    caseStudy: {
      title: 'Menghentikan Owner-Trap Lewat Delegasi Berbasis KPI',
      scenario: 'Pemilik selalu lembur menjawab komplain & mengecek gudang karena takut staf salah.',
      resolution: 'Menetapkan 3 KPI inti untuk Koordinator Toko + jadwal briefing 15 menit setiap Senin -> produktivitas tim naik 35% dan pemilik punya waktu ekspansi.',
    },
    boardSpec: {
      summary: 'SDM & Kepemimpinan mengubah tim menjadi aset produktif lewat Rekrutmen Scorecard, Delegasi jelas, KPI & Feedback SBI.',
      formulaLines: [
        'REKRUT : Scorecard Hasil 90 Hari + Cek Nilai Budaya',
        'DELEGASI: Tujuan Jelas + Batas Wewenang + Check-in Berkala',
        'SBI    : Situation -> Behavior (Fakta) -> Impact ke Tim/Klien',
        'UKUR   : Revenue per Employee & Rasio Gaji thd Omzet',
      ],
      chartBars: [
        { label: 'Tanpa KPI Jelas', value: 45, formatted: '45% Target', colorHex: '#f59e0b' },
        { label: 'SOP+Delegasi+KPI', value: 88, formatted: '88% Target', colorHex: '#16a34a' },
        { label: 'Rasio Gaji Aman', value: 75, formatted: '<22% Omzet', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Kalimat evaluasi kinerja mana yang menerapkan metode SBI (Situation-Behavior-Impact) dengan baik?',
        opts: [
          'Kamu selalu malas dan tidak peduli!',
          'Pada rapat klien kemarin pagi (S), laporan harga belum lengkap (B), sehingga klien menunda tanda tangan (I).',
          'Pokoknya minggu depan harus lebih baik ya',
          'Semua staf di sini memang kurang cekatan',
        ],
        ans: 1,
        explain: 'SBI fokus pada situasi spesifik, perilaku teramati, dan dampaknya sehingga mudah diperbaiki.',
      },
    },
    realAction: {
      title: 'Hitung Efisiensi Beban SDM & Output per Karyawan',
      objective: 'Simulasikan jumlah staf, rata-rata gaji, dan rasio beban SDM terhadap omzet pada Workbench Legal, SDM & Proyek.',
      checklist: [
        'Masukkan jumlah karyawan, rata-rata gaji/bln, dan proyeksi omzet/bln',
        'Evaluasi Revenue per Karyawan & Rasio Biaya SDM %',
        'Tetapkan 2 KPI utama untuk peran operasional paling krusial',
      ],
      deliverableHint: 'Gunakan bagian Evaluasi SDM pada Workbench Legal, SDM & Proyek.',
      rewardMoney: 26000,
      rewardRep: 6,
    },
    quiz: [
      {
        q: 'Jika omzet bulanan Rp150.000.000 dengan 5 karyawan bergaji rata-rata Rp4.500.000, berapa Rasio Biaya SDM terhadap Omzet?',
        opts: ['15,0%', '30,0%', '10,0%', '22,5%'],
        ans: 0,
        explain: 'Total Gaji = 5 × 4,5jt = Rp22,5jt. Rasio = 22,5jt / 150jt = 15,0%.',
      },
      {
        q: 'Kesalahan tersering saat pemimpin baru melakukan delegasi tugas adalah...',
        opts: [
          'Menyerahkan tugas tanpa standar hasil, batas wewenang, dan jadwal evaluasi yang jelas',
          'Membuat ceklis SOP pendukung',
          'Menjelaskan tujuan bisnis di balik tugas tersebut',
          'Memberi dukungan saat kendala muncul',
        ],
        ans: 0,
        explain: 'Delegasi tanpa kejelasan ekspektasi dan wewenang menimbulkan hasil yang meleset.',
      },
    ],
  },
  {
    id: 'biz_21_project',
    number: 21,
    stageId: 5,
    title: 'Manajemen Proyek (Project Management)',
    shortTitle: 'Manajemen Proyek',
    tagline: 'Mengatur jadwal, anggaran, dan target tim saat meluncurkan produk baru, kampanye besar, atau membuka cabang.',
    toolId: 'legal_hr_proj',
    coreConcepts: [
      {
        heading: 'Segitiga Kendala (Scope - Time - Cost)',
        detail: 'Menambah ruang lingkup proyek tanpa menambah waktu atau anggaran pasti mengorbankan kualitas.',
      },
      {
        heading: 'Work Breakdown Structure (WBS) & Critical Path',
        detail: 'Pecah proyek besar (mis. Buka Cabang Baru) menjadi tugas kecil dengan penanggung jawab (RACI) dan identifikasi jalur kritis yang tidak boleh telat.',
      },
      {
        heading: 'Earned Value: CPI & SPI',
        detail: 'CPI (Cost Performance Index) = EV / AC (<1 berarti boros anggaran). SPI (Schedule Performance Index) = EV / PV (<1 berarti jadwal telat).',
      },
    ],
    formulasOrFramework: [
      'CPI = Earned Value (EV) / Actual Cost (AC)  [>= 1.0 = Hemat Anggaran]',
      'SPI = Earned Value (EV) / Planned Value (PV) [>= 1.0 = Tepat / Lebih Cepat Jadwal]',
      'EAC (Estimasi Biaya Akhir) = Total Budget (BAC) / CPI',
    ],
    caseStudy: {
      title: 'Pembukaan Cabang ke-2 Tepat Waktu Tanpa Overbudget',
      scenario: 'Proyek renovasi & opening cabang ditarget selesai 45 hari dengan anggaran Rp100jt.',
      resolution: 'Dengan WBS mingguan dan monitor CPI/SPI di minggu ke-3 (SPI 0,85 terdeteksi telat izin listrik), tim menambah paralel kerja vendor dan selesai tepat hari ke-44.',
    },
    boardSpec: {
      summary: 'Manajemen Proyek menjaga peluncuran produk/cabang tetap tepat biaya & jadwal dengan WBS, RACI, CPI & SPI.',
      formulaLines: [
        'WBS : Pecah proyek besar -> Sub-tugas -> PIC RACI + Deadline',
        'CPI = Nilai Hasil (EV) / Biaya Aktual (AC)  [>=1 Hemat]',
        'SPI = Nilai Hasil (EV) / Target Rencana (PV)[>=1 On-Time]',
        'EAC = Total Anggaran Awal (BAC) / CPI',
      ],
      chartBars: [
        { label: 'SPI Jadwal', value: 92, formatted: '0.92', colorHex: '#f59e0b' },
        { label: 'CPI Anggaran', value: 104, formatted: '1.04', colorHex: '#16a34a' },
        { label: 'Progres Fisik', value: 78, formatted: '78%', colorHex: '#2563eb' },
      ],
      quickQuiz: {
        q: 'Jika di pertengahan proyek nilai pekerjaan selesai (EV) Rp40jt, target rencana (PV) Rp50jt, dan biaya keluar (AC) Rp45jt, status proyeknya adalah...',
        opts: [
          'Lebih cepat dan lebih hemat',
          'Telat jadwal (SPI 0,80) dan sedikit melebihi anggaran (CPI 0,89)',
          'Tepat waktu dan tepat anggaran',
          'Proyek sudah selesai 100%',
        ],
        ans: 1,
        explain: 'SPI = 40/50 = 0,80 (<1 telat); CPI = 40/45 = 0,89 (<1 overbudget).',
      },
    },
    realAction: {
      title: 'Evaluasi CPI, SPI & Estimasi Biaya Akhir Proyek (EAC)',
      objective: 'Uji skenario anggaran & jadwal proyek peluncuran pada Workbench Legal, SDM & Proyek.',
      checklist: [
        'Masukkan Total Budget (BAC), Planned Value, Earned Value, & Actual Cost',
        'Periksa skor CPI & SPI serta perkiraan biaya akhir (EAC)',
        'Identifikasi jalur koreksi bila salah satu indeks di bawah 1,0',
      ],
      deliverableHint: 'Gunakan kalkulator Manajemen Proyek CPI/SPI di Workbench Legal, SDM & Proyek.',
      rewardMoney: 26000,
      rewardRep: 7,
    },
    quiz: [
      {
        q: 'Matriks pembagian peran proyek yang membedakan Responsible, Accountable, Consulted, dan Informed adalah...',
        opts: ['RACI Matrix', 'FIFO Matrix', 'PPN Matrix', 'EOQ Chart'],
        ans: 0,
        explain: 'RACI mencegah tugas tumpang tindih atau tidak ada yang bertanggung jawab.',
      },
      {
        q: 'Jika Total Budget Proyek Rp120.000.000 dan kinerja CPI saat ini 0,80, berapa perkiraan total biaya akhir (EAC) jika tren berlanjut?',
        opts: ['Rp96.000.000', 'Rp150.000.000', 'Rp120.000.000', 'Rp100.000.000'],
        ans: 1,
        explain: 'EAC = BAC / CPI = 120.000.000 / 0,80 = Rp150.000.000 (potensi pembengkakan Rp30jt).',
      },
    ],
  },

  // ===================== TAHAP 6 =====================
  {
    id: 'biz_22_stats',
    number: 22,
    stageId: 6,
    title: 'Statistika & Analisis Data Bisnis',
    shortTitle: 'Statistika & Analisis Data',
    tagline: 'Membaca tren penjualan, meramal permintaan (forecasting), dan mengevaluasi performa berbasis data.',
    toolId: 'scale_analytics',
    coreConcepts: [
      {
        heading: 'Rata-rata vs Median & Pencilan (Outlier)',
        detail: 'Satu pesanan korporat raksasa bisa menarik rata-rata penjualan naik palsu. Selalu baca Median dan tren konsisten untuk rencana stok.',
      },
      {
        heading: 'Forecasting: Moving Average & Linear Trend',
        detail: 'Moving Average meredam fluktuasi acak bulanan; Linear Trend Regression memproyeksikan arah pertumbuhan naik/turun.',
      },
      {
        heading: 'Korelasi ≠ Kausalitas & Uji A/B',
        detail: 'Lakukan eksperimen A/B terkontrol pada harga/desain untuk memastikan satu perubahan benar-benar menaikkan konversi.',
      },
    ],
    formulasOrFramework: [
      'Moving Average (3-periode) = (Y_t + Y_(t-1) + Y_(t-2)) / 3',
      'Linear Trend (Y = a + bX) -> Slope b menunjukkan pertumbuhan rata-rata per periode',
      'CAGR / Growth (%) = ((Akhir / Awal)^(1/n)) - 1',
    ],
    caseStudy: {
      title: 'Mengantisipasi Lonjakan Permintaan Akhir Semester',
      scenario: 'Gudang sering kehabisan bahan saat wisuda & UAS karena pemilik memesan berdasarkan firasat.',
      resolution: 'Analisis data penjualan 4 bulan terakhir + Moving Average + Linear Trend menghasilkan ramalan permintaan bulan ke-5 dengan galat < 6%.',
    },
    boardSpec: {
      summary: 'Keputusan scale-up berbasis Statistika membaca tren nyata (Linear Trend & Moving Average) bukan sekadar tebakan.',
      formulaLines: [
        'MA(3)  = Rata-rata 3 periode terakhir untuk redam noise',
        'TREND  = Regresi Linear Y = a + bX (Slope b = laju naik/turun)',
        'MEDIAN : Gunakan median saat ada outlier order jumbo',
        'AB TEST: Uji 1 variabel sekaligus agar sebab-akibat valid',
      ],
      chartBars: [
        { label: 'Bln 1->4 Rata2', value: 65, formatted: '65jt', colorHex: '#64748b' },
        { label: 'Moving Avg', value: 76, formatted: '76jt', colorHex: '#0e8f9c' },
        { label: 'Linear Forecast', value: 84, formatted: '84jt', colorHex: '#2563eb' },
      ],
      quickQuiz: {
        q: 'Penjualan 3 bulan terakhir berturut-turut: 40jt, 50jt, 60jt. Berapa Moving Average 3 bulan dan proyeksi Linear bulan ke-4?',
        opts: [
          'MA 50jt, Forecast Linear 70jt',
          'MA 60jt, Forecast Linear 60jt',
          'MA 45jt, Forecast Linear 80jt',
          'MA 55jt, Forecast Linear 65jt',
        ],
        ans: 0,
        explain: 'MA(3) = (40+50+60)/3 = 50jt; tren naik konsisten +10jt/bln sehingga bulan ke-4 = 70jt.',
      },
    },
    realAction: {
      title: 'Jalankan Proyeksi Penjualan (Forecasting) Kuartal Depan',
      objective: 'Masukkan histori penjualan 4 bulan dan bandingkan hasil Moving Average vs Linear Trend di Workbench Scale-Up.',
      checklist: [
        'Input data penjualan aktual Bulan 1 s.d. Bulan 4',
        'Bandingkan prediksi Bulan 5 antara Moving Average & Regresi Linear',
        'Gunakan angka prediksi sebagai acuan anggaran stok pengadaan',
      ],
      deliverableHint: 'Gunakan panel Forecasting pada Workbench Scale-Up & Analisis.',
      rewardMoney: 30000,
      rewardRep: 8,
    },
    quiz: [
      {
        q: 'Jika toko mencatat 9 transaksi harian senilai Rp50rb–Rp80rb dan 1 pesanan katering Rp12jt, ukuran pemusatan yang lebih mewakili pembeli biasa adalah...',
        opts: ['Median', 'Mean (Rata-rata)', 'Standar Deviasi', 'Rentang Maks-Min'],
        ans: 0,
        explain: 'Median kebal terhadap nilai ekstrem (outlier) Rp12jt sehingga lebih mencerminkan mayoritas pembeli.',
      },
      {
        q: 'Mengapa A/B Testing yang valid hanya mengubah satu elemen utama pada satu waktu?',
        opts: [
          'Agar tim tahu pasti elemen mana yang menyebabkan perbedaan performa konversi',
          'Karena komputer hanya punya satu tombol',
          'Untuk memperlambat kampanye pemasaran',
          'Agar laporan penjualan lebih panjang',
        ],
        ans: 0,
        explain: 'Mengubah terlalu banyak variabel sekaligus mengaburkan penyebab naik-turunnya hasil.',
      },
    ],
  },
  {
    id: 'biz_23_finadv',
    number: 23,
    stageId: 6,
    title: 'Manajemen Keuangan Lanjutan',
    shortTitle: 'Keuangan Lanjutan (NPV/IRR)',
    tagline: 'Menghitung kelayakan investasi (Payback Period, NPV, IRR), manajemen modal kerja & rasio keuangan.',
    toolId: 'scale_analytics',
    coreConcepts: [
      {
        heading: 'Time Value of Money: NPV & IRR',
        detail: 'Uang Rp100jt hari ini lebih berharga daripada Rp100jt 3 tahun lagi. Proyek layak dijalankan bila NPV > 0 dan IRR > Biaya Modal (WACC/Diskonto).',
      },
      {
        heading: 'Payback Period vs Profitabilitas Total',
        detail: 'Payback Period mengukur berapa tahun modal awal kembali, sedangkan NPV mengukur tambahan kekayaan bersih setelah memperhitungkan bunga/diskonto.',
      },
      {
        heading: 'Rasio Kesehatan Finansial Skala Besar',
        detail: 'Current Ratio (Aset Lancar / Utang Lancar >= 1,5x), Debt-to-Equity Ratio (DER), dan Net Profit Margin.',
      },
    ],
    formulasOrFramework: [
      'NPV = -Investasi Awal + Σ [Arus Kas Tahun t / (1 + r)^t]',
      'Layak Investasi (GO): NPV > 0 dan IRR > Tingkat Diskonto (r)',
      'Payback Period = Investasi Awal / Rata-rata Arus Kas Masuk Tahunan',
    ],
    caseStudy: {
      title: 'Keputusan Membeli Mesin Pengemas Otomatis Rp120 Juta',
      scenario: 'Manajemen menimbang membeli mesin Rp120jt yang menghemat & menambah kas Rp48jt/tahun selama 4 tahun dengan tingkat diskonto 12%.',
      resolution: 'Payback = 2,5 tahun; NPV pada diskonto 12% = +Rp25,8jt dan IRR ~21,9% (>12%) -> Investasi dinyatakan LAYAK (GO)!',
    },
    boardSpec: {
      summary: 'Keputusan investasi & ekspansi cabang wajib lulus uji Payback Period, NPV > 0, dan IRR > Biaya Modal.',
      formulaLines: [
        'NPV  = -Modal Awal + Jumlah [ CashFlow_t / (1 + r)^t ]',
        'IRR  = Tingkat bunga saat NPV tepat sama dengan Rp0',
        'GO!  : NPV > 0  DAN  IRR > Tingkat Diskonto / Bunga Bank',
        'PAYBACK = Modal Awal / Arus Kas Bersih Tahunan',
      ],
      chartBars: [
        { label: 'Modal Awal', value: 80, formatted: '-Rp120jt', colorHex: '#dc2626' },
        { label: 'PV Arus Kas 4th', value: 98, formatted: '+Rp145,8jt', colorHex: '#0e8f9c' },
        { label: 'NPV Bersih', value: 36, formatted: '+Rp25,8jt', colorHex: '#16a34a' },
      ],
      quickQuiz: {
        q: 'Sebuah rencana buka cabang menghasilkan IRR 14%, sementara bunga pinjaman/biaya modal (WACC) adalah 16%. Keputusan keuangan yang tepat adalah...',
        opts: [
          'Langsung eksekusi karena IRR positif',
          'Tunda / Tolak / Optimasi ulang rencana karena IRR (14%) < Biaya Modal (16%) dan NPV bernilai negatif',
          'Pinjam lebih banyak utang dengan bunga 20%',
          'Abaikan tingkat diskonto',
        ],
        ans: 1,
        explain: 'Jika imbal hasil proyek (IRR) lebih kecil dari biaya modal, proyek justru menghancurkan nilai perusahaan.',
      },
    },
    realAction: {
      title: 'Uji Kelayakan Investasi Cabang / Mesin (NPV & IRR)',
      objective: 'Hitung Payback Period, NPV, dan IRR pada Workbench Keuangan Lanjutan hingga mencapai status LAYAK (GO).',
      checklist: [
        'Masukkan investasi awal (CapEx), arus kas bersih tahunan, dan umur proyek',
        'Masukkan tingkat diskonto (WACC / bunga acuan)',
        'Pastikan hasil NPV positif dan IRR di atas tingkat diskonto',
      ],
      deliverableHint: 'Gunakan kalkulator NPV/IRR/Payback pada Workbench Scale-Up.',
      rewardMoney: 32000,
      rewardRep: 8,
    },
    quiz: [
      {
        q: 'Jika investasi awal Rp100.000.000 menghasilkan arus kas bersih Rp40.000.000 per tahun secara merata, berapa Payback Period-nya?',
        opts: ['2,0 tahun', '2,5 tahun', '3,0 tahun', '4,0 tahun'],
        ans: 1,
        explain: 'Payback = Rp100.000.000 / Rp40.000.000 = 2,5 tahun.',
      },
      {
        q: 'Mengapa NPV lebih unggul dibandingkan Payback Period saat menilai proyek jangka panjang?',
        opts: [
          'NPV memperhitungkan nilai waktu uang (diskonto) dan seluruh arus kas setelah titik balik modal',
          'NPV mengabaikan investasi awal',
          'NPV lebih mudah ditebak tanpa angka',
          'NPV hanya menghitung pajak bulan pertama',
        ],
        ans: 0,
        explain: 'Payback mengabaikan arus kas sesudah modal kembali dan tidak mendiskontokan nilai uang.',
      },
    ],
  },
  {
    id: 'biz_24_risk',
    number: 24,
    stageId: 6,
    title: 'Strategi Bisnis & Manajemen Risiko',
    shortTitle: 'Strategi & Manajemen Risiko',
    tagline: 'Menyusun rencana jangka panjang, diversifikasi pasar, antisipasi krisis & persaingan ketat.',
    toolId: 'scale_analytics',
    coreConcepts: [
      {
        heading: 'Matriks Risiko: Probabilitas × Dampak',
        detail: 'Kelompokkan risiko operasional, pasar, finansial, dan hukum, lalu tetapkan kontrol: Avoid (hindari), Mitigate (kurangi), Transfer (asuransi), atau Accept.',
      },
      {
        heading: 'Ansoff Growth Matrix & Keunggulan Bertahan (Moat)',
        detail: 'Ekspansi bertahap: Penetrasi Pasar -> Pengembangan Produk -> Pasar Baru -> Diversifikasi; bangun parit pertahanan (data, merek, biaya rendah, jaringan).',
      },
      {
        heading: 'Scenario Planning Krisis (Base / Bull / Bear Case)',
        detail: 'Selalu siapkan rencana kontinjensi jika omzet turun 30% agar bisnis bertahan melewati badai ekonomi.',
      },
    ],
    formulasOrFramework: [
      'Skor Risiko = Probabilitas (1–5) × Dampak (1–5)  [>=15 = Zona Kritis, wajib mitigasi segera]',
      '4 Respons Risiko: Avoid | Reduce/Mitigate | Transfer (Asuransi/Kontrak) | Accept',
    ],
    caseStudy: {
      title: 'Mengurangi Ketergantungan 70% Omzet dari Satu Klien',
      scenario: 'Satu klien korporat menyumbang 70% pendapatan vendor; jika klien itu berhenti, bisnis langsung kolaps.',
      resolution: 'Manajemen menetapkan batas konsentrasi maksimal 25% per klien & meluncurkan penetrasi ke 3 segmen institusi baru dalam 6 bulan.',
    },
    boardSpec: {
      summary: 'Strategi Scale-Up membangun keunggulan bersaing jangka panjang sekaligus memagari risiko kritis sebelum krisis terjadi.',
      formulaLines: [
        'RISIKO = Probabilitas (1-5) x Dampak (1-5) [>=15 Kritis!]',
        '4 AKSI : Avoid | Mitigate (SOP/Backup) | Transfer | Accept',
        'MOAT   : Brand Kuat + Skala Biaya + Loyalitas + Ekosistem',
        'CRISIS : Uji skenario Bear Case (-30% omzet) + Dana Darurat',
      ],
      chartBars: [
        { label: 'Risiko Awal', value: 80, formatted: 'Skor 20/25', colorHex: '#dc2626' },
        { label: 'Pasca Mitigasi', value: 24, formatted: 'Skor 6/25', colorHex: '#16a34a' },
        { label: 'Ketahanan Moat', value: 85, formatted: 'Kuat', colorHex: '#0e8f9c' },
      ],
      quickQuiz: {
        q: 'Jika 65% pendapatan bisnis bergantung pada satu distributor tunggal, langkah manajemen risiko paling strategis adalah...',
        opts: [
          'Membatalkan kontrak distributor itu besok pagi tanpa pengganti',
          'Mengurangi risiko konsentrasi lewat diversifikasi ke beberapa distributor & kanal langsung',
          'Meminjam utang jangka pendek berbunga tinggi',
          'Menghapus tim pemasaran',
        ],
        ans: 1,
        explain: 'Diversifikasi kanal mengurangi risiko gagal total jika satu mitra bermasalah.',
      },
    },
    realAction: {
      title: 'Susun Matriks Skor Risiko & Skor Mitigasi Ekspansi',
      objective: 'Evaluasi tingkat risiko operasional & ESG bisnis menggunakan Workbench Scale-Up & Analisis.',
      checklist: [
        'Nilai probabilitas & dampak risiko utama ekspansi (1–5)',
        'Uji skenario ketahanan kas dan diversifikasi kanal',
        'Pastikan rencana mitigasi menurunkan skor ke zona aman (<12)',
      ],
      deliverableHint: 'Gunakan indikator Risiko & ESG pada Workbench Scale-Up.',
      rewardMoney: 30000,
      rewardRep: 8,
    },
    quiz: [
      {
        q: 'Membeli asuransi kebakaran gudang dan asuransi pengiriman barang merupakan contoh strategi risiko...',
        opts: ['Risk Acceptance', 'Risk Transfer (Pengalihan Risiko)', 'Risk Ignoring', 'Price Anchoring'],
        ans: 1,
        explain: 'Asuransi memindahkan dampak kerugian finansial besar ke pihak penanggung dengan premi terukur.',
      },
      {
        q: 'Dalam matriks Ansoff, menjual produk yang sudah ada ke segmen/kota baru disebut...',
        opts: ['Market Penetration', 'Market Development', 'Product Development', 'Cost Leadership'],
        ans: 1,
        explain: 'Market Development membawa produk eksisting menjangkau pasar atau wilayah baru.',
      },
    ],
  },
  {
    id: 'biz_25_ethics',
    number: 25,
    stageId: 6,
    title: 'Etika Bisnis & Kepatuhan',
    shortTitle: 'Etika Bisnis & Kepatuhan (ESG)',
    tagline: 'Menjaga reputasi jangka panjang, kepercayaan mitra/pelanggan, dan kepatuhan regulasi & lingkungan.',
    toolId: 'scale_analytics',
    coreConcepts: [
      {
        heading: 'Integritas = Aset Reputasi Tak Ternilai',
        detail: 'Jujur dalam takaran, komposisi bahan, garansi, dan laporan keuangan menjaga kepercayaan mitra bank, investor, dan pelanggan bertahun-tahun.',
      },
      {
        heading: 'Tata Kelola (GCG) & Anti-Suap/Fraud',
        detail: 'Terapkan prinsip TARIF: Transparency, Accountability, Responsibility, Independency, Fairness dalam pengadaan dan keuangan.',
      },
      {
        heading: 'Kepatuhan Lingkungan & Keberlanjutan (ESG)',
        detail: 'Pengelolaan limbah kemasan, hak pekerja layak (UMR/K3), serta kepatuhan perizinan melindungi bisnis dari sanksi & boikot publik.',
      },
    ],
    formulasOrFramework: [
      'GCG (TARIF): Transparency + Accountability + Responsibility + Independency + Fairness',
      'ESG: Environmental (Limbah/Energi) + Social (K3/Hak Pekerja) + Governance (Anti-Fraud/Pajak)',
    ],
    caseStudy: {
      title: 'Penarikan Sukarela Produk & Audit Limbah UMKM Ekspor',
      scenario: 'Ditemukan 1 batch kemasan bocor sebelum dikirim ke pembeli ritel besar; opsi tergoda adalah tetap mengirim untuk tutup target.',
      resolution: 'Pemilik memilih menarik batch tersebut & mengirim batch baru dengan transparan -> mitra ritel justru menaikkan kontrak jangka panjang 3 tahun karena integritas terbukti.',
    },
    boardSpec: {
      summary: 'Etika & Kepatuhan (ESG + TARIF) menjaga reputasi seumur hidup perusahaan dan membuka pintu pasar global.',
      formulaLines: [
        'GCG   : Transparency, Accountability, Responsibility, Fair',
        'ESG   : Environmental (Limbah) + Social (K3) + Governance',
        'INTEGRITAS: Takaran jujur, kontrak bersih, tolak suap tender',
        'HASIL : Kepercayaan investor, bank & repeat customer jangka panjang',
      ],
      chartBars: [
        { label: 'Kepatuhan Pajak/Izin', value: 100, formatted: '100%', colorHex: '#16a34a' },
        { label: 'Skor Tata Kelola', value: 94, formatted: '94/100', colorHex: '#0e8f9c' },
        { label: 'Kepercayaan Mitra', value: 96, formatted: '96%', colorHex: '#7c3aed' },
      ],
      quickQuiz: {
        q: 'Mengapa menukar sedikit keuntungan jangka pendek demi menarik batch produk cacat sebelum beredar justru menguntungkan dalam jangka panjang?',
        opts: [
          'Melindungi keselamatan pelanggan, merek, dan kepercayaan mitra yang jauh lebih mahal nilainya',
          'Menambah biaya gudang selamanya',
          'Menghapus seluruh kewajiban hukum',
          'Membuat pegawai bekerja tanpa SOP',
        ],
        ans: 0,
        explain: 'Kepercayaan publik butuh bertahun-tahun dibangun dan bisa hancur sekali karena ketidakjujuran.',
      },
    },
    realAction: {
      title: 'Selesaikan Audit Kepatuhan ESG & Deklarasi Integritas Bisnis',
      objective: 'Verifikasi indeks ESG & Kepatuhan serta lulus seluruh 6 Tahap Akademi Bisnis Polinema!',
      checklist: [
        'Periksa kepatuhan izin (NIB/pajak), K3/upah tim, dan pengelolaan limbah',
        'Simulasikan skor ESG & Risiko pada Workbench Scale-Up',
        'Tandai modul selesai untuk menuntaskan Kurikulum 25 Modul Bisnis',
      ],
      deliverableHint: 'Selesaikan pemeriksaan Risiko & ESG pada Workbench Scale-Up.',
      rewardMoney: 40000,
      rewardRep: 12,
    },
    quiz: [
      {
        q: 'Huruf "T" dan "A" dalam prinsip Good Corporate Governance (TARIF) adalah...',
        opts: [
          'Transparency dan Accountability',
          'Taxation dan Advertising',
          'Target dan Automation',
          'Trade dan Agreement',
        ],
        ans: 0,
        explain: 'TARIF: Transparency, Accountability, Responsibility, Independency, Fairness.',
      },
      {
        q: 'Manakah praktik nyata aspek "E" (Environmental) dalam kerangka ESG bagi usaha minuman kekinian?',
        opts: [
          'Program pemilahan sampah gelas plastik/kertas & efisiensi pemakaian air/listrik gerai',
          'Membayar pajak PPN tepat waktu',
          'Membuka rekening bank baru',
          'Menaikkan iklan video pendek',
        ],
        ans: 0,
        explain: 'Pengurangan limbah kemasan dan efisiensi energi merupakan praktik lingkungan (Environmental).',
      },
    ],
  },
];

export const BMC_PRESETS: Record<string, Record<string, string>> = {
  kedai_kopi: {
    cs: 'Mahasiswa Polinema & pekerja WFC usia 18–28 th di Jl. Soekarno-Hatta',
    vp: 'Kopi racikan konsisten <3 menit, colokan lengkap, paket hemat mahasiswa Rp15rb',
    ch: 'Gerai Suhat, WhatsApp Pre-Order, Instagram Reels & Mitra Pengantaran Kampus',
    cr: 'Kartu stempel beli 5 gratis 1, sapaan nama barista & komunitas ngopi sore',
    rs: 'Penjualan minuman gerai (70%), paket meeting dosen/UKM (20%), biji kopi 250g (10%)',
    kr: 'Mesin espresso 2-group, barista terlatih, lokasi sudut kampus, SOP resep baku',
    ka: 'Roasting/QC biji, operasional seduh harian, manajemen antrean & konten lokal',
    kp: 'Petani kopi Dampit, pemasok susu segar Batu, & pengurus himpunan kampus',
    cs_cost: 'Bahan baku (32%), sewa kios (18%), gaji 3 barista (25%), listrik/air/marketing (12%)',
  },
  saas_kasir: {
    cs: 'Pemilik UMKM F&B dan toko ritel 1–5 cabang di Jawa Timur',
    vp: 'Kasir POS otomatis terhubung laporan Laba Rugi, PPh UMKM 0,5% & peringatan stok ROP',
    ch: 'Demo langsung di pusat niaga, kemitraan asosiasi UMKM, Google Search & YouTube tutorial',
    cr: 'Onboarding video 15 menit, grup dukungan WhatsApp aktif & laporan kinerja mingguan',
    rs: 'Langganan bulanan SaaS Rp99rb/outlet (80%) & biaya setup awal + perangkat (20%)',
    kr: 'Tim engineering cloud, arsitektur database terenkripsi & tim CS edukatif',
    ka: 'Pengembangan fitur pajak/akuntansi, uptime server 99,9% & akuisisi mitra ritel',
    kp: 'Asosiasi UMKM Malang, penyedia payment gateway QRIS & inkubator kampus BIZHUB',
    cs_cost: 'Server cloud (15%), gaji engineer & support (45%), akuisisi marketing (22%)',
  },
  fashion_umkm: {
    cs: 'Profesional muda & mahasiswa yang mencari outer/jaket almamater modern tahan cuaca Malang',
    vp: 'Jahitan rapi standar ekspor, bahan adem anti-gerimis, garansi tukar ukuran 7 hari',
    ch: 'TikTok Shop/Live, Shopee Mall, website brand & pop-up booth event kampus',
    cr: 'Konsultasi ukuran via chat, kemasan reusable pouch & program referral alumni',
    rs: 'Penjualan ritel online (65%) & order seragam kustom instansi/komunitas B2B (35%)',
    kr: 'Pola desain orisinal, stok kain grade A, tim konten live & merek terdaftar DJKI',
    ka: 'R&D pola musiman, QC jahitan 2 tahap, live streaming harian & pengemasan cepat',
    kp: 'Konveksi mitra terverifikasi di Malang, pabrik tekstil Bandung & kurir ekspres',
    cs_cost: 'Kain & ongkos jahit (42%), komisi & iklan marketplace (20%), tim & operasional (18%)',
  },
};

export interface PricingBepResult {
  hppPerUnit: number;
  effectiveDiscountPct: number;
  netSellingPrice: number;
  commissionRp: number;
  contributionMarginPerUnit: number;
  grossMarginPct: number;
  markupPct: number;
  bepUnits: number;
  bepRevenue: number;
  projectedProfit: number;
  status: 'sehat' | 'tipis' | 'rugi';
  diagnosis: string;
}

export function calculatePricingAndBep(input: {
  rawMaterial: number;
  directLabor: number;
  overhead: number;
  sellingPrice: number;
  discount1Pct: number;
  discount2Pct: number;
  commissionPct: number;
  fixedCostMonth: number;
  projectedUnits: number;
}): PricingBepResult {
  const mat = Math.max(0, Number(input.rawMaterial) || 0);
  const lab = Math.max(0, Number(input.directLabor) || 0);
  const ovh = Math.max(0, Number(input.overhead) || 0);
  const hppPerUnit = Math.round(mat + lab + ovh);

  const hj = Math.max(0, Number(input.sellingPrice) || 0);
  const d1 = Math.max(0, Math.min(90, Number(input.discount1Pct) || 0)) / 100;
  const d2 = Math.max(0, Math.min(90, Number(input.discount2Pct) || 0)) / 100;
  const effFactor = (1 - d1) * (1 - d2);
  const effectiveDiscountPct = Number(((1 - effFactor) * 100).toFixed(2));
  const netSellingPrice = Math.round(hj * effFactor);

  const commRate = Math.max(0, Math.min(60, Number(input.commissionPct) || 0)) / 100;
  const commissionRp = Math.round(netSellingPrice * commRate);
  const contributionMarginPerUnit = netSellingPrice - commissionRp - hppPerUnit;

  const grossMarginPct =
    netSellingPrice > 0
      ? Number((((netSellingPrice - commissionRp - hppPerUnit) / netSellingPrice) * 100).toFixed(1))
      : 0;
  const markupPct =
    hppPerUnit > 0
      ? Number((((netSellingPrice - hppPerUnit) / hppPerUnit) * 100).toFixed(1))
      : 0;

  const fixed = Math.max(0, Number(input.fixedCostMonth) || 0);
  const units = Math.max(0, Math.round(Number(input.projectedUnits) || 0));

  const bepUnits =
    contributionMarginPerUnit > 0 ? Math.ceil(fixed / contributionMarginPerUnit) : 0;
  const bepRevenue = bepUnits * netSellingPrice;
  const projectedProfit = contributionMarginPerUnit * units - fixed;

  let status: 'sehat' | 'tipis' | 'rugi' = 'sehat';
  let diagnosis = 'Margin kontribusi kuat & harga aman setelah diskon/komisi.';
  if (contributionMarginPerUnit <= 0) {
    status = 'rugi';
    diagnosis = 'BAHAYA: Harga bersih setelah diskon/komisi lebih kecil dari HPP. Semakin banyak laku, semakin rugi!';
  } else if (grossMarginPct < 20 || projectedProfit < 0) {
    status = 'tipis';
    diagnosis =
      projectedProfit < 0
        ? `Margin masih positif, tetapi volume (${units} unit) belum melewati BEP (${bepUnits} unit).`
        : 'Margin bersih < 20%: rawan tergerus retur, kenaikan bahan, atau biaya promo.';
  }

  return {
    hppPerUnit,
    effectiveDiscountPct,
    netSellingPrice,
    commissionRp,
    contributionMarginPerUnit,
    grossMarginPct,
    markupPct,
    bepUnits,
    bepRevenue,
    projectedProfit,
    status,
    diagnosis,
  };
}

export interface AccountingStatementResult {
  grossProfit: number;
  netProfit: number;
  totalAssets: number;
  totalLiabilitiesAndEquity: number;
  balanceDiff: number;
  isBalanced: boolean;
  netProfitMarginPct: number;
}

export function evaluateAccountingStatement(input: {
  revenue: number;
  cogs: number;
  opex: number;
  cash: number;
  receivables: number;
  inventory: number;
  fixedAssets: number;
  payables: number;
  paidInCapital: number;
}): AccountingStatementResult {
  const rev = Math.max(0, Number(input.revenue) || 0);
  const cogs = Math.max(0, Number(input.cogs) || 0);
  const opex = Math.max(0, Number(input.opex) || 0);
  const grossProfit = rev - cogs;
  const netProfit = grossProfit - opex;

  const totalAssets =
    Math.max(0, Number(input.cash) || 0) +
    Math.max(0, Number(input.receivables) || 0) +
    Math.max(0, Number(input.inventory) || 0) +
    Math.max(0, Number(input.fixedAssets) || 0);

  const payables = Math.max(0, Number(input.payables) || 0);
  const capital = Math.max(0, Number(input.paidInCapital) || 0);
  const totalLiabilitiesAndEquity = payables + capital + netProfit;
  const balanceDiff = totalAssets - totalLiabilitiesAndEquity;
  const isBalanced = Math.abs(balanceDiff) < 1;
  const netProfitMarginPct = rev > 0 ? Number(((netProfit / rev) * 100).toFixed(1)) : 0;

  return {
    grossProfit,
    netProfit,
    totalAssets,
    totalLiabilitiesAndEquity,
    balanceDiff,
    isBalanced,
    netProfitMarginPct,
  };
}

export interface CashFlowTaxResult {
  netCashFlow: number;
  endingCash: number;
  runwayMonths: number | null;
  pphFinalMonth: number;
  ppnOutputMonth: number;
  ppnPayableMonth: number;
  cashHealth: 'aman' | 'waspada' | 'kritis';
}

export function calculateCashFlowAndTax(input: {
  beginningCash: number;
  cashInMonth: number;
  cashOutMonth: number;
  wpType: 'op' | 'badan';
  annualTurnoverSoFar: number;
  monthTurnover: number;
  isPkp: boolean;
  ppnInputCredit: number;
}): CashFlowTaxResult {
  const beg = Math.max(0, Number(input.beginningCash) || 0);
  const cin = Math.max(0, Number(input.cashInMonth) || 0);
  const cout = Math.max(0, Number(input.cashOutMonth) || 0);
  const netCashFlow = cin - cout;
  const endingCash = beg + netCashFlow;

  let runwayMonths: number | null = null;
  if (netCashFlow < 0) {
    runwayMonths = Number((Math.max(0, endingCash) / Math.abs(netCashFlow)).toFixed(1));
  }

  const mTurn = Math.max(0, Number(input.monthTurnover) || 0);
  const yTurn = Math.max(0, Number(input.annualTurnoverSoFar) || 0);
  let taxableUmkm = mTurn;
  if (input.wpType === 'op') {
    const remainingFree = Math.max(0, 500_000_000 - yTurn);
    taxableUmkm = Math.max(0, mTurn - remainingFree);
  }
  const pphFinalMonth = Math.round(taxableUmkm * 0.005);

  const ppnOutputMonth = input.isPkp ? Math.round(mTurn * 0.12 * (11 / 12)) : 0;
  const ppnCredit = input.isPkp ? Math.max(0, Number(input.ppnInputCredit) || 0) : 0;
  const ppnPayableMonth = Math.max(0, ppnOutputMonth - ppnCredit);

  let cashHealth: 'aman' | 'waspada' | 'kritis' = 'aman';
  if (endingCash <= 0 || (runwayMonths !== null && runwayMonths < 2)) cashHealth = 'kritis';
  else if (netCashFlow < 0 || endingCash < cout * 2) cashHealth = 'waspada';

  return {
    netCashFlow,
    endingCash,
    runwayMonths,
    pphFinalMonth,
    ppnOutputMonth,
    ppnPayableMonth,
    cashHealth,
  };
}

export interface MarketingSalesFunnelResult {
  leads: number;
  customers: number;
  revenue: number;
  cac: number;
  roas: number;
  ltv: number;
  ltvCacRatio: number;
  status: 'unggul' | 'layak' | 'perlu_optimasi';
}

export function evaluateMarketingSalesFunnel(input: {
  adSpend: number;
  traffic: number;
  leadRatePct: number;
  closingRatePct: number;
  aov: number;
  repeatOrdersPerYear: number;
  grossMarginPct: number;
}): MarketingSalesFunnelResult {
  const spend = Math.max(0, Number(input.adSpend) || 0);
  const traffic = Math.max(0, Number(input.traffic) || 0);
  const leadR = Math.max(0, Math.min(100, Number(input.leadRatePct) || 0)) / 100;
  const closeR = Math.max(0, Math.min(100, Number(input.closingRatePct) || 0)) / 100;
  const aov = Math.max(0, Number(input.aov) || 0);
  const rep = Math.max(1, Number(input.repeatOrdersPerYear) || 1);
  const gm = Math.max(1, Math.min(95, Number(input.grossMarginPct) || 35)) / 100;

  const leads = Math.round(traffic * leadR);
  const customers = Math.max(0, Math.round(leads * closeR));
  const revenue = customers * aov;
  const cac = customers > 0 ? Math.round(spend / customers) : spend;
  const roas = spend > 0 ? Number((revenue / spend).toFixed(2)) : 0;
  const ltv = Math.round(aov * rep * gm);
  const ltvCacRatio = cac > 0 ? Number((ltv / cac).toFixed(2)) : 0;

  let status: 'unggul' | 'layak' | 'perlu_optimasi' = 'perlu_optimasi';
  if (ltvCacRatio >= 3 && roas >= 3) status = 'unggul';
  else if (ltvCacRatio >= 1.5 && roas >= 1.8) status = 'layak';

  return { leads, customers, revenue, cac, roas, ltv, ltvCacRatio, status };
}

export interface OpsInventoryPosResult {
  eoqUnits: number;
  ordersPerYear: number;
  reorderPoint: number;
  firstPassYieldPct: number;
  posSubtotal: number;
  posDiscountRp: number;
  posTaxRp: number;
  posTotal: number;
  posChangeRp: number;
}

export function evaluateOpsInventoryAndPos(input: {
  annualDemand: number;
  orderCost: number;
  holdingCostPerUnitYear: number;
  leadTimeDays: number;
  safetyStock: number;
  producedUnits: number;
  defectUnits: number;
  posUnitPrice: number;
  posQty: number;
  posDiscountPct: number;
  posUsePpn: boolean;
  posCashPaid: number;
}): OpsInventoryPosResult {
  const D = Math.max(1, Number(input.annualDemand) || 1);
  const S = Math.max(1, Number(input.orderCost) || 1);
  const H = Math.max(1, Number(input.holdingCostPerUnitYear) || 1);
  const eoqUnits = Math.max(1, Math.round(Math.sqrt((2 * D * S) / H)));
  const ordersPerYear = Number((D / eoqUnits).toFixed(1));
  const dailyDemand = D / 365;
  const reorderPoint = Math.ceil(
    dailyDemand * Math.max(0, Number(input.leadTimeDays) || 0) +
      Math.max(0, Number(input.safetyStock) || 0)
  );

  const prod = Math.max(1, Number(input.producedUnits) || 1);
  const def = Math.max(0, Math.min(prod, Number(input.defectUnits) || 0));
  const firstPassYieldPct = Number((((prod - def) / prod) * 100).toFixed(1));

  const posSubtotal =
    Math.max(0, Number(input.posUnitPrice) || 0) * Math.max(1, Math.round(Number(input.posQty) || 1));
  const posDiscountRp = Math.round(
    posSubtotal * (Math.max(0, Math.min(90, Number(input.posDiscountPct) || 0)) / 100)
  );
  const afterDisc = posSubtotal - posDiscountRp;
  const posTaxRp = input.posUsePpn ? Math.round(afterDisc * 0.11) : 0;
  const posTotal = afterDisc + posTaxRp;
  const posChangeRp = Math.max(0, (Number(input.posCashPaid) || 0) - posTotal);

  return {
    eoqUnits,
    ordersPerYear,
    reorderPoint,
    firstPassYieldPct,
    posSubtotal,
    posDiscountRp,
    posTaxRp,
    posTotal,
    posChangeRp,
  };
}

export interface LegalHrProjectResult {
  recommendedEntity: string;
  entityReason: string;
  payrollRatioPct: number;
  revenuePerEmployee: number;
  cpi: number;
  spi: number;
  eac: number;
  projectDiagnosis: string;
}

export function evaluateLegalHrAndProject(input: {
  founders: number;
  riskLevel: 'rendah' | 'sedang' | 'tinggi';
  seekingInvestorOrB2B: boolean;
  staffCount: number;
  avgSalaryMonth: number;
  monthlyRevenue: number;
  budgetBac: number;
  plannedValue: number;
  earnedValue: number;
  actualCost: number;
}): LegalHrProjectResult {
  const founders = Math.max(1, Math.round(Number(input.founders) || 1));
  let recommendedEntity = 'PT Perorangan / NIB OSS';
  let entityReason = 'Pendiri tunggal risiko rendah; biaya pendirian efisien dengan status badan hukum.';

  if (founders > 1 || input.seekingInvestorOrB2B || input.riskLevel === 'tinggi') {
    recommendedEntity = 'Perseroan Terbatas (PT Umum)';
    entityReason = 'Pemisahan aset pribadi tegas, aman untuk kemitraan multi-founder, investor & tender B2B.';
  } else if (input.riskLevel === 'sedang') {
    recommendedEntity = 'Persekutuan Komanditer (CV) / PT Perorangan';
    entityReason = 'Cocok untuk usaha tumbuh sebelum beralih ke PT saat masuk skala menengah.';
  }

  const staff = Math.max(1, Math.round(Number(input.staffCount) || 1));
  const totalPayroll = staff * Math.max(0, Number(input.avgSalaryMonth) || 0);
  const rev = Math.max(1, Number(input.monthlyRevenue) || 1);
  const payrollRatioPct = Number(((totalPayroll / rev) * 100).toFixed(1));
  const revenuePerEmployee = Math.round(rev / staff);

  const bac = Math.max(1, Number(input.budgetBac) || 1);
  const pv = Math.max(1, Number(input.plannedValue) || 1);
  const ev = Math.max(0, Number(input.earnedValue) || 0);
  const ac = Math.max(1, Number(input.actualCost) || 1);
  const cpi = Number((ev / ac).toFixed(2));
  const spi = Number((ev / pv).toFixed(2));
  const eac = cpi > 0 ? Math.round(bac / cpi) : bac * 2;

  let projectDiagnosis = 'Proyek berjalan sehat sesuai anggaran & jadwal.';
  if (cpi < 1 && spi < 1) {
    projectDiagnosis = 'KRITIS: Proyek terlambat jadwal (SPI < 1) dan boros anggaran (CPI < 1).';
  } else if (cpi < 1) {
    projectDiagnosis = 'WASAPADA BIAYA: Jadwal aman tetapi biaya aktual melebihi rencana (CPI < 1).';
  } else if (spi < 1) {
    projectDiagnosis = 'WASPADA JADWAL: Biaya terkendali tetapi progres fisik tertinggal (SPI < 1).';
  }

  return {
    recommendedEntity,
    entityReason,
    payrollRatioPct,
    revenuePerEmployee,
    cpi,
    spi,
    eac,
    projectDiagnosis,
  };
}

export interface ScaleAnalyticsResult {
  movingAverageForecast: number;
  linearTrendForecast: number;
  paybackYears: number | null;
  npv: number;
  irrPct: number;
  investmentDecision: 'LAYAK (GO)' | 'TINJAU ULANG';
  riskScore: number;
  riskZone: 'Aman' | 'Sedang' | 'Kritis';
}

export function evaluateScaleAnalytics(input: {
  m1: number;
  m2: number;
  m3: number;
  m4: number;
  capex: number;
  annualCashFlow: number;
  years: number;
  discountRatePct: number;
  riskProb: number;
  riskImpact: number;
}): ScaleAnalyticsResult {
  const vals = [
    Math.max(0, Number(input.m1) || 0),
    Math.max(0, Number(input.m2) || 0),
    Math.max(0, Number(input.m3) || 0),
    Math.max(0, Number(input.m4) || 0),
  ];
  const movingAverageForecast = Math.round((vals[1] + vals[2] + vals[3]) / 3);

  // Simple least-squares regression for x = [1, 2, 3, 4], predict x = 5
  const meanX = 2.5;
  const meanY = (vals[0] + vals[1] + vals[2] + vals[3]) / 4;
  let num = 0;
  let den = 0;
  for (let i = 0; i < 4; i++) {
    const dx = i + 1 - meanX;
    num += dx * (vals[i] - meanY);
    den += dx * dx;
  }
  const slope = den > 0 ? num / den : 0;
  const intercept = meanY - slope * meanX;
  const linearTrendForecast = Math.max(0, Math.round(intercept + slope * 5));

  const capex = Math.max(1, Number(input.capex) || 1);
  const cf = Math.max(0, Number(input.annualCashFlow) || 0);
  const yrs = Math.max(1, Math.min(15, Math.round(Number(input.years) || 1)));
  const rate = Math.max(1, Math.min(50, Number(input.discountRatePct) || 10)) / 100;

  const paybackYears = cf > 0 ? Number((capex / cf).toFixed(2)) : null;

  const calcNpvAt = (r: number): number => {
    let pvSum = 0;
    for (let t = 1; t <= yrs; t++) {
      pvSum += cf / Math.pow(1 + r, t);
    }
    return pvSum - capex;
  };

  const npv = Math.round(calcNpvAt(rate));

  // Binary search IRR between -0.5 and 2.0
  let lo = -0.5;
  let hi = 2.0;
  for (let iter = 0; iter < 36; iter++) {
    const mid = (lo + hi) * 0.5;
    if (calcNpvAt(mid) > 0) lo = mid;
    else hi = mid;
  }
  const irrPct = Number((((lo + hi) * 0.5) * 100).toFixed(1));
  const investmentDecision = npv > 0 && irrPct > rate * 100 ? 'LAYAK (GO)' : 'TINJAU ULANG';

  const prob = Math.max(1, Math.min(5, Math.round(Number(input.riskProb) || 1)));
  const imp = Math.max(1, Math.min(5, Math.round(Number(input.riskImpact) || 1)));
  const riskScore = prob * imp;
  const riskZone: 'Aman' | 'Sedang' | 'Kritis' =
    riskScore >= 15 ? 'Kritis' : riskScore >= 8 ? 'Sedang' : 'Aman';

  return {
    movingAverageForecast,
    linearTrendForecast,
    paybackYears,
    npv,
    irrPct,
    investmentDecision,
    riskScore,
    riskZone,
  };
}

export function defaultBusinessAcademyState(): BusinessAcademyState {
  return {
    completedModules: [],
    actionsDone: [],
    boardSolved: [],
    quizBest: {},
    savedBmc: { ...BMC_PRESETS.kedai_kopi },
    posReceipts: [],
    ledgerEntries: [
      { id: 'init_1', desc: 'Modal Awal Usaha Mahasiswa', kind: 'masuk', amount: 10000000 },
      { id: 'init_2', desc: 'Pembelian Bahan Baku Perdana', kind: 'keluar', amount: 2400000 },
    ],
  };
}

export const VALID_BUSINESS_MODULE_IDS: Set<string> = new Set(BUSINESS_MODULES.map((m) => m.id));

export function sanitizeBusinessAcademyState(raw: unknown): BusinessAcademyState {
  const def = defaultBusinessAcademyState();
  if (!raw || typeof raw !== 'object') return def;
  const r = raw as Record<string, unknown>;

  const filterIds = (arr: unknown): string[] =>
    Array.isArray(arr)
      ? Array.from(
          new Set(
            arr.filter(
              (x): x is string => typeof x === 'string' && VALID_BUSINESS_MODULE_IDS.has(x)
            )
          )
        ).slice(0, 30)
      : [];

  const quizBest: Record<string, number> = {};
  if (r.quizBest && typeof r.quizBest === 'object') {
    for (const [k, v] of Object.entries(r.quizBest as Record<string, unknown>)) {
      if (VALID_BUSINESS_MODULE_IDS.has(k) && typeof v === 'number' && Number.isFinite(v)) {
        quizBest[k] = Math.max(0, Math.min(100, Math.round(v)));
      }
    }
  }

  const savedBmc: Record<string, string> = { ...def.savedBmc };
  if (r.savedBmc && typeof r.savedBmc === 'object') {
    for (const k of Object.keys(def.savedBmc)) {
      const val = (r.savedBmc as Record<string, unknown>)[k];
      if (typeof val === 'string') savedBmc[k] = val.slice(0, 220);
    }
  }

  const posReceipts: BusinessAcademyState['posReceipts'] = Array.isArray(r.posReceipts)
    ? r.posReceipts
        .slice(0, 20)
        .filter((x): x is { id: string; label: string; total: number; dayIndex: number } =>
          !!(x && typeof x === 'object' && typeof (x as Record<string, unknown>).label === 'string')
        )
        .map((x, idx) => ({
          id: typeof x.id === 'string' ? x.id.slice(0, 24) : `pos_${idx}`,
          label: String(x.label).slice(0, 60),
          total: Math.max(0, Math.min(1e9, Math.round(Number(x.total) || 0))),
          dayIndex: Math.max(0, Math.min(9999, Math.round(Number(x.dayIndex) || 0))),
        }))
    : [];

  const ledgerEntries: BusinessAcademyState['ledgerEntries'] = Array.isArray(r.ledgerEntries)
    ? r.ledgerEntries
        .slice(0, 30)
        .filter((x): x is { id: string; desc: string; kind: 'masuk' | 'keluar'; amount: number } =>
          !!(x && typeof x === 'object' && typeof (x as Record<string, unknown>).desc === 'string')
        )
        .map((x, idx) => ({
          id: typeof x.id === 'string' ? x.id.slice(0, 24) : `led_${idx}`,
          desc: String(x.desc).slice(0, 80),
          kind: x.kind === 'keluar' ? 'keluar' : 'masuk',
          amount: Math.max(0, Math.min(1e9, Math.round(Number(x.amount) || 0))),
        }))
    : def.ledgerEntries;

  return {
    completedModules: filterIds(r.completedModules),
    actionsDone: filterIds(r.actionsDone),
    boardSolved: filterIds(r.boardSolved),
    quizBest,
    savedBmc,
    posReceipts,
    ledgerEntries,
  };
}

export function getBusinessMasterySummary(st: BusinessAcademyState): {
  modulesCount: number;
  actionsCount: number;
  boardCount: number;
  totalModules: number;
  stageCompletion: Array<{ stageId: number; done: number; total: number }>;
} {
  const doneSet = new Set(st.completedModules || []);
  const stageCompletion = BUSINESS_STAGES.map((s) => {
    const mods = BUSINESS_MODULES.filter((m) => m.stageId === s.id);
    const done = mods.filter((m) => doneSet.has(m.id)).length;
    return { stageId: s.id, done, total: mods.length };
  });
  return {
    modulesCount: doneSet.size,
    actionsCount: new Set(st.actionsDone || []).size,
    boardCount: new Set(st.boardSolved || []).size,
    totalModules: BUSINESS_MODULES.length,
    stageCompletion,
  };
}
