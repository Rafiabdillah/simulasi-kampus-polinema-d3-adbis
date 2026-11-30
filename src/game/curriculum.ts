/**
 * 8-Step Guided Mastery Curriculum, Mistake Diagnostics, Active Recall &
 * Spaced Repetition Engine across all 12 Polinema courses + Open-World destinations.
 */

export interface DrillItem {
  level: 'dasar' | 'menengah' | 'mahir';
  question: string;
  options: [string, string, string, string];
  correctIdx: number;
  mistakeReasons: [string, string, string, string]; // Diagnostic feedback per chosen option
  hint: string;
  principle: string;
}

export interface CoursePedagogyModule {
  courseId: string;
  worldLocationLabel: string;
  worldActionHint: string;
  step1ConceptIntro: string;
  step2SimpleExplain: string;
  step3RealCase: string;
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
  step6ActiveRecall: Array<{
    prompt: string;
    revealAnswer: string;
    memoryHook: string;
  }>;
}

export interface TopicSrsEntry {
  courseId: string;
  attempts: number;
  correct: number;
  streak: number;
  intervalDays: number;
  ease: number;
  weakScore: number; // Higher = needs earlier review
  lastReviewedWeek: number;
}

export type PedagogyState = Record<string, TopicSrsEntry>;

export const COURSE_PEDAGOGY: Record<string, CoursePedagogyModule> = {
  eng: {
    courseId: 'eng',
    worldLocationLabel: 'Pantai Tropis & Gedung Inggris (Blok AB)',
    worldActionHint: 'Praktikkan layanan ramah tamah wisata & korespondensi ekspor di Kafe Pesisir maupun Ruang Kelas Inggris.',
    step1ConceptIntro: 'Business Communication dalam bahasa Inggris menuntut pemilihan register (tingkat keformalan), struktur email komersial (Salutation–Sign-off), serta istilah kontrak dagang internasional (Incoterms).',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan dari ingatan: Apa bedanya penutup email "Yours sincerely" dan "Yours faithfully"?',
        revealAnswer: '"Yours sincerely" dipakai saat nama penerima diketahui (Dear Mr./Ms. X); "Yours faithfully" dipakai saat nama penerima tidak disebut (Dear Sir/Madam).',
        memoryHook: 'S = Specific name (Sincerely) · F = Faceless/Unnamed (Faithfully)',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan tarif pengali lembur hari kerja biasa untuk jam ke-1 dan jam ke-2 dst!',
        revealAnswer: 'Jam ke-1 = 1,5× upah sejam; Jam ke-2 dst = 2× upah sejam (dengan Surat Perintah Lembur / SPL).',
        memoryHook: '1,5 di jam pembuka, 2× untuk jam berikutnya!',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Bagaimana urutan penulisan tanggal dan bulan dalam bahasa Mandarin?',
        revealAnswer: 'Dari besar ke kecil: Tahun (nián) → Bulan (yuè) → Tanggal (hào/rì), mis. 11 yuè 28 hào (28 November).',
        memoryHook: 'Besar dulu baru Kecil (Tahun → Bulan → Hari).',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan 4 syarat sah perjanjian menurut Pasal 1320 KUHPerdata!',
        revealAnswer: '1) Sepakat mereka yang mengikatkan diri, 2) Kecakapan membuat perikatan, 3) Suatu hal tertentu, 4) Suatu sebab yang halal.',
        memoryHook: 'Se-Ca-Hal-Hal: Sepakat, Cakap, Hal tertentu, Halal.',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Apa isi Kuadran II dalam Matriks Manajemen Waktu Eisenhower?',
        revealAnswer: 'Penting & Tidak Mendesak — fokus pada perencanaan, belajar terstruktur, kesehatan, dan relasi.',
        memoryHook: 'Kuadran II = Investasi Masa Depan sebelum jadi krisis Kuadran I.',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan 4P klasik dalam Marketing Mix!',
        revealAnswer: 'Product (Produk), Price (Harga), Place (Tempat/Saluran), Promotion (Promosi).',
        memoryHook: '4P: Apa barangnya (Product), Berapa harganya (Price), Di mana belinya (Place), Gimana kenalnya (Promotion).',
      },
    ],
  },
  lap: {
    courseId: 'lap',
    worldLocationLabel: 'Gedung Laporan, Lab Komputer & Pasar Tradisional',
    worldActionHint: 'Susun laporan keuangan, hitung BEP, dan audit transaksi harian Kantin/Pasar Tradisional.',
    step1ConceptIntro: 'Laporan Bisnis menyajikan kinerja keuangan dan operasional secara objektif melalui Laporan Laba Rugi, Neraca (Aset = Liabilitas + Ekuitas), Arus Kas, serta analisis Titik Impas (BEP).',
    step2SimpleExplain: 'Persamaan dasar akuntansi tak pernah berubah: Aset (harta yang dimiliki bisnis) selalu seimbang dengan Utang (Liabilitas) ditambah Modal Pemilik (Ekuitas). Sementara BEP Unit = Biaya Tetap ÷ (Harga Jual − Biaya Variabel per unit).',
    step3RealCase: 'Kasus Kopma Polinema: Biaya sewa & listrik bulanan (Fixed Cost) Rp1.200.000. Setiap totebag dijual Rp60.000 dengan biaya produksi Rp30.000. BEP = 1.200.000 ÷ (60.000 − 30.000) = 40 unit.',
    step4HandsOn: {
      prompt: 'Hitung BEP (Unit): Biaya Tetap UMKM = Rp800.000, Harga Jual = Rp25.000/unit, Biaya Variabel = Rp15.000/unit. Berapa unit harus terjual agar impas?',
      placeholder: 'Contoh: 80',
      expectedNumeric: 80,
      successExplain: 'Tepat! Margin kontribusi = 25.000 − 15.000 = 10.000/unit. BEP = 800.000 ÷ 10.000 = 80 unit.',
      wrongDiagnostic: 'Jangan bagi Biaya Tetap dengan Harga Jual! Bagi dengan Margin Kontribusi (Harga Jual − Biaya Variabel): 800.000 ÷ 10.000.',
    },
    step5Drills: [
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Tuliskan rumus Break-Even Point (BEP) dalam satuan unit!',
        revealAnswer: 'BEP (Unit) = Biaya Tetap (Fixed Cost) ÷ (Harga Jual per unit − Biaya Variabel per unit).',
        memoryHook: 'Biaya Tetap dibagi Untung Kotor per biji (Margin Kontribusi).',
      },
    ],
  },
  web: {
    courseId: 'web',
    worldLocationLabel: 'Lab Komputer Blok AE & Museum Sains',
    worldActionHint: 'Praktikkan SQL query, normalisasi database, dan logika formula Excel di Lab Komputer maupun Museum Teknologi.',
    step1ConceptIntro: 'Komputer untuk Web Database & Web Publish membekali mahasiswa kemampuan merancang basis data relasional (Primary/Foreign Key, SQL SELECT/WHERE/JOIN), dan mengelola publikasi web aman.',
    step2SimpleExplain: 'Bayangkan tabel database seperti spreadsheet rapi: Primary Key adalah NIM mahasiswa yang unik (tidak boleh kembar), sedangkan Foreign Key menghubungkan tabel Nilai ke tabel Mahasiswa lewat NIM tersebut.',
    step3RealCase: 'Kasus Siakad Polinema: Admin ingin menampilkan seluruh mahasiswa kelas 2A yang nilai kuisnya di atas 80, terurut dari tertinggi. Query SQL: SELECT nama, nilai FROM nilai_mhs WHERE nilai > 80 ORDER BY nilai DESC;',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Apa fungsi Primary Key dan Foreign Key dalam database relasional?',
        revealAnswer: 'Primary Key mengidentifikasi unik setiap baris di tabelnya sendiri; Foreign Key merujuk ke Primary Key tabel lain untuk membentuk relasi.',
        memoryHook: 'Primary = KTP unik sendiri · Foreign = Jembatan ke KTP tabel sebelah.',
      },
    ],
  },
  tax: {
    courseId: 'tax',
    worldLocationLabel: 'Gedung Pajak (Blok AE), Kantor AA & Mal',
    worldActionHint: 'Hitung PPN 12% PMK 131/2024 & PPh di Lab Excel maupun saat mengecek struk transaksi di Mal Dinoyo & Pasar Malam.',
    step1ConceptIntro: 'Perpajakan Indonesia meliputi PPh Pasal 21 (penghasilan karyawan di atas PTKP), PPh Final UMKM 0,5%, serta PPN sesuai ketentuan terbaru PMK 131/2024.',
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
        level: 'menengah',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Bagaimana cara menghitung PPN untuk Barang Kena Pajak (BKP) Non-Mewah menurut PMK 131/2024?',
        revealAnswer: 'PPN = 12% × DPP Nilai Lain (11/12 × Harga Jual), yang menghasilkan tarif efektif 11%.',
        memoryHook: '12% × 11/12 = 11% efektif!',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Sebutkan 5 fase Event Management menurut Goldblatt!',
        revealAnswer: 'Research (Riset) → Design (Konsep) → Planning (Perencanaan) → Coordination (Eksekusi Hari-H) → Evaluation (Evaluasi).',
        memoryHook: 'R-D-P-C-E: Riset, Desain, Plan, Koordinasi, Evaluasi.',
      },
    ],
  },
  civ: {
    courseId: 'civ',
    worldLocationLabel: 'Gedung Kewarganegaraan, AA & Museum Sejarah',
    worldActionHint: 'Pahami konstitusi UUD 1945, hak-kewajiban warga, bela negara profesi, dan integritas antikorupsi di Museum & Gedung AA.',
    step1ConceptIntro: 'Kewarganegaraan menanamkan kesadaran konstitusional UUD 1945, demokrasi Pancasila, otonomi daerah, hak & kewajiban warga negara (Pasal 27–34), serta integritas antikorupsi dalam administrasi publik/bisnis.',
    step2SimpleExplain: 'Bela negara mahasiswa vokasi bukan berarti harus angkat senjata di medan perang, melainkan berkontribusi sesuai profesi: patuh membayar pajak, bekerja profesional, menolak suap/gratifikasi, dan menjaga persatuan digital.',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Bagaimana bentuk nyata Bela Negara bagi mahasiswa Administrasi Bisnis?',
        revealAnswer: 'Bekerja berintegritas, antikorupsi/antigratifikasi, taat pajak, memajukan UMKM/ekonomi nasional, dan menjaga etika ruang digital.',
        memoryHook: 'Bela Negara Vokasi = Integritas + Pajak + Karya Produktif.',
      },
    ],
  },
  rit: {
    courseId: 'rit',
    worldLocationLabel: 'Gedung Ritel (Blok AC), Kantin/Kopma & Pasar Tradisional',
    worldActionHint: 'Praktikkan FIFO/FEFO, visual merchandising, GMROI, dan hitung margin diskon ritel di Pasar Tradisional & Kopma.',
    step1ConceptIntro: 'Manajemen Ritel mengelola toko fisik maupun omnichannel dari tata letak rak (Planogram), rotasi persediaan (FIFO/FEFO), penentuan harga diskon, hingga layanan kasir POS.',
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
    ],
    step6ActiveRecall: [
      {
        prompt: 'Apa perbedaan utama antara FIFO dan FEFO di gudang & toko ritel?',
        revealAnswer: 'FIFO mengutamakan barang yang masuk lebih dulu; FEFO mengutamakan barang yang paling dekat tanggal kedaluwarsanya (Expired).',
        memoryHook: 'In = Masuk dulu (FIFO) · Expired = Basi dulu (FEFO).',
      },
    ],
  },
};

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
    return { ok: false, feedback: ho.wrongDiagnostic, principle: mod.step2SimpleExplain };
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
