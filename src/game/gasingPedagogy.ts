/**
 * Pedagogik Prof. Yohanes Surya (GASING: Gampang, Asyik, dan Menyenangkan)
 * Diterapkan seragam untuk seluruh 12 mata kuliah D3 Administrasi Bisnis Polinema
 * dan 5 laboratorium teknik mitra kampus.
 *
 * Tahapan: Konkret (Nyata) -> Titik Kritis (Gerbang Pemahaman) ->
 * Abstrak (Simbol/Rumus) -> Mencongak (Latihan Kilat Mental).
 */

export interface GasingMentalDrill {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIdx: number;
  shortcut: string;
  praise: string;
}

export interface GasingCourseGuide {
  courseId: string;
  courseShort: string;
  tagline: string;
  concreteTitle: string;
  concreteStory: string;
  concreteVisualSvg: string;
  criticalPointTitle: string;
  criticalPointTrap: string;
  criticalPointUnlock: string;
  abstractFormula: string;
  abstractSteps: [string, string, string];
  funMnemonic: string;
  encouragement: string;
  mentalDrills: [GasingMentalDrill, GasingMentalDrill, GasingMentalDrill];
}

export const GASING_PHILOSOPHY = {
  title: 'Metode Prof. Yohanes Surya (GASING)',
  subtitle: 'Gampang · Asyik · Menyenangkan',
  quote: 'Tidak ada mahasiswa yang bodoh — hanya belum menemukan cara belajar yang tepat.',
  stages: [
    { id: 'konkret', num: 1, label: 'Konkret', desc: 'Mulai dari benda & situasi nyata sehari-hari' },
    { id: 'titik', num: 2, label: 'Titik Kritis', desc: 'Pahami 1–2 gerbang kunci agar bab terbuka lebar' },
    { id: 'abstrak', num: 3, label: 'Abstrak', desc: 'Ubah cerita nyata jadi pola & rumus ringkas' },
    { id: 'mencongak', num: 4, label: 'Mencongak', desc: 'Latihan kilat di luar kepala tanpa stres' },
  ],
} as const;

export const GASING_GUIDES: Record<string, GasingCourseGuide> = {
  tax: {
    courseId: 'tax',
    courseShort: 'Perpajakan',
    tagline: 'Pajak itu seperti iuran patungan yang adil — bukan rumus menakutkan.',
    concreteTitle: 'Bayangkan 10 Kotak Susu & Patungan Kelas',
    concreteStory: 'Saat beli kopi Rp12.000 di kafe, ada porsi kecil yang dititipkan kasir ke negara (PPN). Untuk gaji karyawan, perusahaan langsung menyisihkan porsi kecil tiap bulan (PPh 21) agar akhir tahun tidak kaget membayar sekaligus.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Ilustrasi Konkret Pajak Kopi dan Gaji"><rect x="10" y="14" width="100" height="70" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="60" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Harga Jual</text><text x="60" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Rp12.000</text><text x="60" y="73" text-anchor="middle" font-size="9" fill="#78350f">12 kotak (11/12)</text><path d="M114 49h20" stroke="#0e8f9c" stroke-width="2.5"/><polygon points="134,44 142,49 134,54" fill="#0e8f9c"/><rect x="146" y="14" width="96" height="70" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="194" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">DPP 11/12</text><text x="194" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Rp11.000</text><text x="194" y="73" text-anchor="middle" font-size="9" fill="#0c4a6e">Kali 12%</text><path d="M246 49h16" stroke="#16a34a" stroke-width="2.5"/><polygon points="262,44 270,49 262,54" fill="#16a34a"/><rect x="274" y="14" width="76" height="70" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="312" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">PPN</text><text x="312" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Rp1.320</text><text x="312" y="73" text-anchor="middle" font-size="9" fill="#166534">Setara 11%</text></svg>',
    criticalPointTitle: 'Angka 12% × (11/12) selalu sama dengan 11%!',
    criticalPointTrap: 'Banyak yang panik mengalikan 12% lalu bingung membagi 12. Akhirnya salah hitung PPN barang umum.',
    criticalPointUnlock: 'Coret angka 12 di atas dan 12 di bawah! Begitu dicoret, tersisa tepat 11% × Harga Jual. Untuk UMKM omzet < Rp500 jt/thn, PPh Final = Rp0!',
    abstractFormula: 'PPN = 12% × (11/12) × Harga  =  11% × Harga',
    abstractSteps: [
      'Cek dulu: barang umum atau UMKM bebas pajak?',
      'Hitung cepat 10% (geser koma 1 digit ke kiri) + 1% (geser 2 digit).',
      'Jumlahkan 10% + 1% langsung di kepala — selesai!',
    ],
    funMnemonic: 'GAMPANG: "12 ketemu 11/12? Coret 12-nya, tinggal 10% + 1%!"',
    encouragement: 'Hebat! Pajak terasa mudah begitu kamu melihat angka 11% di balik pecahan 12% × 11/12.',
    mentalDrills: [
      { id: 'tax-m1', question: 'Harga kopi Rp100.000. PPN 12% × DPP 11/12 sama dengan…', options: ['Rp10.000', 'Rp11.000', 'Rp12.000', 'Rp9.000'], correctIdx: 1, shortcut: 'Coret 12 dengan 12 → 11% × Rp100.000 = Rp11.000!', praise: 'Mantap! Coret 12-nya langsung ketemu Rp11.000.' },
      { id: 'tax-m2', question: 'Hitung cepat 11% × Rp200.000 di luar kepala:', options: ['Rp20.000', 'Rp21.000', 'Rp22.000', 'Rp24.000'], correctIdx: 2, shortcut: '10% = Rp20.000, 1% = Rp2.000 → Rp20.000 + Rp2.000 = Rp22.000.', praise: 'Keren! Pecah 10% + 1% bikin mencongak secepat kilat.' },
      { id: 'tax-m3', question: 'UMKM pribadi beromzet Rp300 juta/tahun. PPh Final 0,5% terutang:', options: ['Rp0 (bebas s.d. Rp500 jt)', 'Rp1.500.000', 'Rp15.000.000', 'Rp500.000'], correctIdx: 0, shortcut: 'Ingat batas sakti UMKM pribadi: omzet s.d. Rp500 juta = Rp0!', praise: 'Tepat sekali! Titik kritis PTKP UMKM pribadi sudah kamu kuasai.' },
    ],
  },
  lap: {
    courseId: 'lap',
    courseShort: 'Laporan Bisnis',
    tagline: 'Menyusun laporan seperti bercerita ke bos yang hanya punya 1 menit.',
    concreteTitle: 'Bayangkan Pesan WhatsApp Penting ke Dosen',
    concreteStory: 'Kalau bos/dosen sibuk, kamu pasti menulis intinya di kalimat pertama: "Omzet naik 15%, Bu!" lalu baru alasannya di bawah — bukan cerita panjang dari pagi.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Piramida Minto BLUF Terbalik"><polygon points="180,10 110,44 250,44" fill="#0e8f9c"/><text x="180" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">1. INTI (BLUF)</text><polygon points="106,48 70,70 290,70 254,48" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="180" y="63" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">2. 3 Alasan Utama</text><polygon points="66,74 36,92 324,92 294,74" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="180" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">3. Bukti Angka &amp; Grafik Tabel</text></svg>',
    criticalPointTitle: 'Kesimpulan di Atas (BLUF), Bukan di Akhir!',
    criticalPointTrap: 'Kebiasaan menulis novel: latar belakang panjang dulu, baru kesimpulan di halaman terakhir membuat pembaca kehilangan fokus.',
    criticalPointUnlock: 'Pakai Piramida Minto (BLUF = Bottom Line Up Front): jawaban utama ditaruh di paragraf 1, didukung 3 bukti ringkas.',
    abstractFormula: 'BLUF = Kesimpulan (1 kalimat) + 3 Pilar Bukti + Aksi',
    abstractSteps: [
      'Tulis hasil/keputusan utama di kalimat pertama.',
      'Kelompokkan fakta jadi maksimal 3 alasan sejajar.',
      'Tutup dengan 1 rekomendasi aksi & angka target jelas.',
    ],
    funMnemonic: 'GAMPANG: "Bos sibuk 10 detik: JAWAB dulu, ALASAN nyusul!"',
    encouragement: 'Laporanmu langsung terlihat seperti konsultan profesional begitu BLUF dipakai!',
    mentalDrills: [
      { id: 'lap-m1', question: 'Kalimat pembuka laporan terbaik saat penjualan turun 12% adalah…', options: ['Sejak tahun 2020 kami berdiri…', 'Penjualan turun 12%; perlu promo paket hemat minggu ini.', 'Cuaca minggu lalu cukup mendung.', 'Berdasarkan rapat tadi malam…'], correctIdx: 1, shortcut: 'Cari kalimat yang langsung menyebut INTI + ANGKA + AKSI.', praise: 'Juara! Pembaca langsung paham dalam 3 detik.' },
      { id: 'lap-m2', question: 'Hitung cepat margin kotor: Jual Rp20.000, HPP Rp12.000. Laba kotor:', options: ['Rp6.000 (30%)', 'Rp8.000 (40%)', 'Rp10.000 (50%)', 'Rp8.000 (66%)'], correctIdx: 1, shortcut: '20 - 12 = 8; 8 ÷ 20 = 4/10 = 40%!', praise: 'Tajam! 8 ÷ 20 selalu langsung 40% di kepala.' },
      { id: 'lap-m3', question: 'Rumus Excel menjumlahkan omzet HANYA cabang Malang di B2:B9 adalah…', options: ['=SUM(B2:B9)', '=AVERAGE(B2:B9)', '=SUMIF(A2:A9,"Malang",B2:B9)', '=COUNT(B2:B9)'], correctIdx: 2, shortcut: 'Ada kata "HANYA/syarat"? Langsung pilih fungsi berakhiran -IF!', praise: 'Mantap! Kata "syarat" = pakai SUMIF.' },
    ],
  },
  mkt: {
    courseId: 'mkt',
    courseShort: 'Manajemen Pemasaran',
    tagline: 'Pemasaran = membuat orang merasa produkmu memang dibuat untuk mereka.',
    concreteTitle: 'Kenapa Kopi Kampus Ramai di Jam Istirahat?',
    concreteStory: 'Bukan cuma karena kopinya enak, tapi karena tempatnya dekat gerbang (Place), harganya pas uang saku Rp15rb (Price), rasanya segar (Product), dan ada promo stiker lucu (Promotion).',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="4P Pemasaran dan Rasio LTV CAC"><rect x="10" y="16" width="76" height="66" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="48" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Product</text><text x="48" y="59" text-anchor="middle" font-size="9" fill="#334155">Solusi nyata</text><rect x="96" y="16" width="76" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="134" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Price</text><text x="134" y="59" text-anchor="middle" font-size="9" fill="#78350f">Pas kantong</text><rect x="182" y="16" width="76" height="66" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="220" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Place</text><text x="220" y="59" text-anchor="middle" font-size="9" fill="#0c4a6e">Mudah dijangkau</text><rect x="268" y="16" width="82" height="66" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="309" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Promo</text><text x="309" y="59" text-anchor="middle" font-size="9" fill="#166534">LTV ≥ 3× CAC</text></svg>',
    criticalPointTitle: 'Angka Sehat LTV ≥ 3 × CAC!',
    criticalPointTrap: 'Jualan ramai tapi boncos karena biaya iklan untuk 1 pembeli (CAC) lebih besar daripada untung dari pembeli itu (LTV).',
    criticalPointUnlock: 'Cukup bandingkan dua angka: Untung Seumur Hidup Pembeli (LTV) minimal 3 kali lipat biaya iklan mendapatkannya (CAC).',
    abstractFormula: 'BEP Unit = Biaya Tetap ÷ (Harga − HPP)  |  LTV ≥ 3× CAC',
    abstractSteps: [
      'Cari margin per cup dulu: Harga Jual − HPP.',
      'Bagi Biaya Tetap dengan margin itu → ketemu jumlah cup balik modal.',
      'Pastikan pembeli kembali minimal 3× agar iklan untung!',
    ],
    funMnemonic: 'GAMPANG: "Dapat 1 pelanggan modal Rp10rb? Dia harus bawa pulang untung ≥ Rp30rb!"',
    encouragement: 'Asyik! Sekarang kamu bisa melihat bisnis mana yang benar-benar untung dalam sekejap.',
    mentalDrills: [
      { id: 'mkt-m1', question: 'Biaya tetap Rp100.000, Harga Rp15.000, HPP Rp10.000. BEP berapa cup?', options: ['10 cup', '15 cup', '20 cup', '25 cup'], correctIdx: 2, shortcut: 'Margin = 15rb - 10rb = Rp5rb. 100rb ÷ 5rb = 20 cup!', praise: 'Brilian! 100 ÷ 5 = 20 cup langsung terbayang.' },
      { id: 'mkt-m2', question: 'Biaya iklan per pelanggan baru (CAC) Rp20.000. Agar sehat (3×), LTV minimal:', options: ['Rp20.000', 'Rp40.000', 'Rp60.000', 'Rp100.000'], correctIdx: 2, shortcut: 'Rasio sakti LTV:CAC = 3:1 → 3 × 20rb = Rp60.000.', praise: 'Top! Bisnis iklanmu pasti sehat.' },
      { id: 'mkt-m3', question: 'Segmentasi → Targeting → Positioning (STP). Urutan pertama adalah…', options: ['Pasang iklan dulu', 'Bagi kelompok pembeli (Segmentasi)', 'Beri diskon besar', 'Sewa ruko mahal'], correctIdx: 1, shortcut: 'Kenali dulu kelompoknya (S), pilih 1 (T), tancapkan ciri khas (P).', praise: 'Tepat! Jangan menembak sebelum tahu siapa targetnya.' },
    ],
  },
  rit: {
    courseId: 'rit',
    courseShort: 'Manajemen Ritel',
    tagline: 'Stok cerdas = barang segar laku dulu, gudang tidak pernah kosong atau numpuk.',
    concreteTitle: 'Bayangkan Menata Kulkas Susu di Minimarket',
    concreteStory: 'Susu yang tanggal kedaluwarsanya paling dekat pasti ditaruh di depan agar terambil lebih dulu (FEFO). Dan kamu pesan ulang ke pemasok SEBELUM rak benar-benar habis (ROP).',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Diagram Stok FEFO dan Titik Pesan Ulang ROP"><rect x="12" y="16" width="160" height="66" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="92" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">FEFO Rak Susu</text><rect x="28" y="45" width="38" height="26" rx="4" fill="#ef4444"/><text x="47" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">H-2</text><rect x="73" y="45" width="38" height="26" rx="4" fill="#f59e0b"/><text x="92" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">H-5</text><rect x="118" y="45" width="38" height="26" rx="4" fill="#10b981"/><text x="137" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">H-14</text><rect x="188" y="16" width="160" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="268" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Titik Pesan (ROP)</text><line x1="206" y1="68" x2="332" y2="46" stroke="#132a52" stroke-width="2"/><line x1="206" y1="60" x2="332" y2="60" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="2"/><circle cx="252" cy="60" r="5" fill="#dc2626"/><text x="268" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">Pesan saat menyentuh garis!</text></svg>',
    criticalPointTitle: 'Pesan Sebelum Habis: ROP = (Jual/Hari × Tunggu) + Cadangan',
    criticalPointTrap: 'Menunggu stok 0 baru menelepon pemasok membuat pembeli kecewa karena barang masih di jalan.',
    criticalPointUnlock: 'Hitung kebutuhan selama pemasok mengirim (mis. 5 cup/hari × 3 hari = 15 cup), lalu tambah stok jaga-jaga!',
    abstractFormula: 'ROP = (Permintaan Harian × Lead Time) + Safety Stock',
    abstractSteps: [
      'Tahu rata-rata laku per hari (mis. 10 unit/hari).',
      'Kalikan lama pengiriman pemasok (mis. 2 hari → 20 unit).',
      'Tambahkan cadangan aman (mis. 5 unit → pesan di angka 25!).',
    ],
    funMnemonic: 'GAMPANG: "FEFO = Expired dulu keluar! ROP = Jual × Hari Tunggu + Cadangan."',
    encouragement: 'Ritel itu seru — tinggal bayangkan rak susunya, semua rumus langsung masuk akal!',
    mentalDrills: [
      { id: 'rit-m1', question: 'Laku 10 cup/hari, pemasok kirim 2 hari, cadangan 5 cup. ROP =', options: ['17 cup', '20 cup', '25 cup', '30 cup'], correctIdx: 2, shortcut: '(10 × 2) + 5 = 25 cup!', praise: 'Cepat & tepat! Rakmu tidak bakal kosong.' },
      { id: 'rit-m2', question: 'Untuk produk makanan cepat basi, metode keluar barang terbaik adalah…', options: ['LIFO (terbaru keluar)', 'FEFO (kedaluwarsa terdekat keluar)', 'Acak', 'Simpan di gudang belakang'], correctIdx: 1, shortcut: 'F-E-F-O = First Expired, First Out.', praise: 'Mantap! Nol produk basi terbuang.' },
      { id: 'rit-m3', question: 'Diskon 20% pada barang Rp50.000. Harga bayar bersih:', options: ['Rp35.000', 'Rp40.000', 'Rp42.000', 'Rp45.000'], correctIdx: 1, shortcut: '10% = Rp5.000 → 20% = Rp10.000 → 50rb - 10rb = Rp40.000.', praise: 'Super kilat! Cara 10% bikin hitung diskon tanpa kalkulator.' },
    ],
  },
  sdm: {
    courseId: 'sdm',
    courseShort: 'Administrasi SDM',
    tagline: 'Mengurus tim dengan adil: gaji transparan, jam lembur akurat, KPI jelas.',
    concreteTitle: 'Bayangkan Membagi Tugas & Lembur Tim Bazar',
    concreteStory: 'Kalau teman ikut lembur 2 jam membantu jaga bazar, adilnya jam ke-1 dibayar 1,5× upah normal, dan jam ke-2 dibayar 2× karena makin lelah.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Tangga Upah Lembur 1,5x dan 2x"><rect x="16" y="48" width="90" height="34" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="61" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Normal 1×</text><rect x="120" y="34" width="102" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="171" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Jam 1: 1,5×</text><text x="171" y="72" text-anchor="middle" font-size="9" fill="#78350f">Tenaga awal</text><rect x="236" y="16" width="108" height="66" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="290" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Jam 2+: 2×</text><text x="290" y="62" text-anchor="middle" font-size="9" fill="#166534">Basis ÷ 173 jam</text></svg>',
    criticalPointTitle: 'Angka Ajaib Upah/Jam = Gaji Sebulan ÷ 173!',
    criticalPointTrap: 'Langsung mengalikan gaji harian dengan 1,5× atau menyamakan semua jam lembur menjadi 1,5×.',
    criticalPointUnlock: 'Ingat angka 173 (rata-rata jam kerja sebulan). Jam pertama lembur = 1,5×, jam kedua dst = 2×!',
    abstractFormula: 'Upah/Jam = Gaji ÷ 173  |  Lembur 2 jam = (1,5 + 2) × Upah/Jam',
    abstractSteps: [
      'Ubah gaji bulanan jadi upah per jam (bagi 173).',
      'Hitung faktor lembur: 1 jam = 1,5 | 2 jam = 3,5 | 3 jam = 5,5.',
      'Kalikan faktor dengan upah/jam → selesai!',
    ],
    funMnemonic: 'GAMPANG: "Jam 1 setengah (1,5), jam seterusnya dobel (2)! Total 2 jam = 3,5×."',
    encouragement: 'Luar biasa! Menghitung lembur & slip gaji sekarang terasa sangat manusiawi dan cepat.',
    mentalDrills: [
      { id: 'sdm-m1', question: 'Karyawan lembur 2 jam di hari kerja. Total pengali upah/jam adalah…', options: ['3×', '3,5×', '4×', '2,5×'], correctIdx: 1, shortcut: 'Jam ke-1 (1,5) + Jam ke-2 (2) = 3,5×!', praise: 'Mantap! Menjumlahkan 1,5 + 2 sangat ringan.' },
      { id: 'sdm-m2', question: 'Jika upah/jam Rp20.000, upah lembur 2 jam hari kerja =', options: ['Rp60.000', 'Rp70.000', 'Rp80.000', 'Rp50.000'], correctIdx: 1, shortcut: '3,5 × 20rb = (3 × 20) + (0,5 × 20) = 60 + 10 = Rp70.000.', praise: 'Top! Pecah 3 + 0,5 bikin hitung super cepat.' },
      { id: 'sdm-m3', question: 'Metode wawancara berbasis bukti nyata disebut STAR. Huruf "R" artinya…', options: ['Rencana', 'Result (Hasil nyata)', 'Reputasi', 'Refleksi'], correctIdx: 1, shortcut: 'Situation → Task → Action → Result (Hasil terukur).', praise: 'Tepat! Selalu ukur hasil akhir.' },
    ],
  },
  eng: {
    courseId: 'eng',
    courseShort: 'English Business',
    tagline: 'Bahasa Inggris bisnis itu sopan, singkat, dan langsung pada intinya.',
    concreteTitle: 'Bayangkan Menyapa Rektor vs Teman Kos',
    concreteStory: 'Ke teman kos kamu bilang "Send the file now!". Ke klien internasional kamu bilang lembut: "Could you please send the file by Friday?" — maknanya sama, kesannya jauh lebih profesional.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Pasangan Salam dan Penutup Email Inggris"><rect x="12" y="16" width="160" height="66" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="92" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Nama Dikenal (S)</text><text x="92" y="56" text-anchor="middle" font-size="10" fill="#0f172a">Dear Ms. Rina,</text><text x="92" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="#16a34a">→ Yours sincerely,</text><rect x="188" y="16" width="160" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="268" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Tanpa Nama (F)</text><text x="268" y="56" text-anchor="middle" font-size="10" fill="#0f172a">Dear Sir/Madam,</text><text x="268" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="#0e8f9c">→ Yours faithfully,</text></svg>',
    criticalPointTitle: 'Pasangan Sakti: S ↔ Specific Name, F ↔ Faceless!',
    criticalPointTrap: 'Menukar "Yours sincerely" untuk "Dear Sir/Madam" atau menulis nada perintah kasar ke klien.',
    criticalPointUnlock: 'Cek salam pembuka: ada namanya (Specific) → Sincerely! Tidak ada nama (Faceless) → Faithfully!',
    abstractFormula: 'Polite = Modal (Could/Would) + Inti Jelas + Deadline',
    abstractSteps: [
      'Cocokkan pembuka & penutup (S↔Specific, F↔Faceless).',
      'Ubah perintah jadi permintaan sopan dengan Could/Would.',
      'Akhiri dengan 1 tindakan jelas + batas waktu.',
    ],
    funMnemonic: 'GAMPANG: "S = Sebut nama → Sincerely. F = Foto tak kelihatan → Faithfully!"',
    encouragement: 'Confidence first! Bahasa Inggris bisnis langsung terdengar rapi begitu pola ini kamu pakai.',
    mentalDrills: [
      { id: 'eng-m1', question: 'Pembuka "Dear Mr. Budi," wajib ditutup dengan…', options: ['Yours faithfully,', 'Yours sincerely,', 'Bye bro,', 'See ya,'], correctIdx: 1, shortcut: 'Nama disebut jelas = S → Sincerely!', praise: 'Spot on! Langsung ingat pasangan S!' },
      { id: 'eng-m2', question: 'Pada syarat ekspor FOB, risiko barang pindah ke pembeli saat…', options: ['Keluar pabrik penjual', 'Barang naik di atas kapal muat', 'Sampai rumah pembeli', 'Setelah lunas'], correctIdx: 1, shortcut: 'FOB = Free On "Board" (papan dek kapal).', praise: 'Awesome! Satu kata "Board" mengunci seluruh konsep.' },
      { id: 'eng-m3', question: 'Ubah "Give me discount!" jadi kalimat diplomatis:', options: ['Discount please now.', 'Could we explore a 10% bulk discount?', 'You must lower price.', 'No discount no deal.'], correctIdx: 1, shortcut: 'Pilih yang diawali kata modal halus: Could / Would.', praise: 'Sangat elegan dan profesional!' },
    ],
  },
  man: {
    courseId: 'man',
    courseShort: 'Mandarin Dasar',
    tagline: 'Mandarin seperti menyanyi: 4 nada sederhana + urutan logis Besar ke Kecil.',
    concreteTitle: 'Bayangkan Membaca Alamat dari Benua ke Rumah',
    concreteStory: 'Bahasa Mandarin selalu mulai dari hal paling besar ke paling kecil: Tahun → Bulan → Tanggal. Nada suaranya pun seperti lagu: datar, naik, turun-naik, turun tegas!',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="4 Nada Pinyin seperti Kontur Musik"><rect x="10" y="16" width="76" height="66" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><line x1="24" y1="32" x2="72" y2="32" stroke="#2563eb" stroke-width="3"/><text x="48" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">1 mā</text><text x="48" y="70" text-anchor="middle" font-size="9" fill="#334155">Datar (Ibu)</text><rect x="98" y="16" width="76" height="66" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><line x1="112" y1="42" x2="160" y2="26" stroke="#16a34a" stroke-width="3"/><text x="136" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">2 má</text><text x="136" y="70" text-anchor="middle" font-size="9" fill="#166534">Naik (Rami)</text><rect x="186" y="16" width="76" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><polyline points="200,32 224,44 248,26" fill="none" stroke="#d97706" stroke-width="3"/><text x="224" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">3 mǎ</text><text x="224" y="70" text-anchor="middle" font-size="9" fill="#78350f">Ayun (Kuda)</text><rect x="274" y="16" width="76" height="66" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><line x1="288" y1="26" x2="336" y2="42" stroke="#dc2626" stroke-width="3"/><text x="312" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">4 mà</text><text x="312" y="70" text-anchor="middle" font-size="9" fill="#7f1d1d">Turun (Marah)</text></svg>',
    criticalPointTitle: 'Beda Nada = Beda Arti! Tanggal selalu Besar → Kecil',
    criticalPointTrap: 'Mengucapkan "mǎ" (kuda) saat ingin memanggil "mā" (ibu), atau menulis tanggal dari hari dulu baru tahun.',
    criticalPointUnlock: 'Gerakkan tangan mengikuti garis nada saat melafalkan, dan ingat: Tahun(年) → Bulan(月) → Tanggal(日).',
    abstractFormula: 'Waktu = 年 (Tahun) → 月 (Bulan) → 日 (Tanggal)',
    abstractSteps: [
      'Amati tanda nada di atas vokal sebelum membaca.',
      'Ikuti arah garis nada (datar, naik, ayun, turun).',
      'Susun kalimat waktu selalu dari unit terbesar!',
    ],
    funMnemonic: 'GAMPANG: "1 Datar Ibu, 2 Naik Bertanya, 3 Ayun Kuda, 4 Turun Tegas!"',
    encouragement: 'Hěn hǎo (Bagus sekali)! Mandarin itu ritmis dan asyik saat dipakai dengan gerak tangan.',
    mentalDrills: [
      { id: 'man-m1', question: 'Urutan penulisan tanggal 18 Mei 2026 dalam Mandarin:', options: ['18日 05月 2026年', '05月 18日 2026年', '2026年 05月 18日', '2026年 18日 05月'], correctIdx: 2, shortcut: 'Selalu Besar → Kecil: Tahun → Bulan → Hari!', praise: 'Hěn hǎo! Pola besar ke kecil sudah nempel.' },
      { id: 'man-m2', question: 'Sapaan sopan untuk bertanya harga barang ke pemasok:', options: ['多少钱？ (Duōshǎo qián?)', '你好吗？', '再见！', '谢谢！'], correctIdx: 0, shortcut: 'Duōshǎo qián = Berapa uang/harga?', praise: 'Siap tawar grosir di Tiongkok!' },
      { id: 'man-m3', question: 'Nada ke-3 pada kata "mǎ" (马) memiliki gerak suara:', options: ['Datar tinggi', 'Naik lurus', 'Turun lalu naik', 'Turun cepat'], correctIdx: 2, shortcut: 'Bentuk tanda ˇ persis seperti mangkuk turun-naik.', praise: 'Keren! Tanda di huruf langsung jadi petunjuk.' },
    ],
  },
  web: {
    courseId: 'web',
    courseShort: 'Web Database',
    tagline: 'Database itu seperti lemari arsip rapi — tiap laci punya 1 fungsi jelas.',
    concreteTitle: 'Bayangkan Buku Kas Warung Tanpa Duplikat',
    concreteStory: 'Kalau kamu menulis alamat lengkap pemasok di setiap baris nota, saat alamat berubah kamu harus menghapus 100 baris! Solusinya: pisahkan tabel Pemasok dan sambungkan dengan ID (kunci unik).',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Relasi Tabel Database Primary dan Foreign Key"><rect x="14" y="16" width="128" height="66" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="78" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Tabel PRODUK</text><text x="78" y="54" text-anchor="middle" font-size="9.5" fill="#0f172a">🔑 id_produk (PK)</text><text x="78" y="70" text-anchor="middle" font-size="9.5" fill="#334155">nama, harga</text><path d="M146 49h68" stroke="#0e8f9c" stroke-width="2.5"/><text x="180" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#0e8f9c">1 → Banyak</text><rect x="218" y="16" width="128" height="66" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="282" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Tabel TRANSAKSI</text><text x="282" y="54" text-anchor="middle" font-size="9.5" fill="#0f172a">🔗 id_produk (FK)</text><text x="282" y="70" text-anchor="middle" font-size="9.5" fill="#166534">qty, tanggal</text></svg>',
    criticalPointTitle: '1 Fakta di 1 Tempat! (Primary Key ↔ Foreign Key)',
    criticalPointTrap: 'Menumpuk semua data dalam satu tabel raksasa sehingga data ganda dan rawan salah edit.',
    criticalPointUnlock: 'Setiap benda punya 1 tabel & 1 Primary Key unik (seperti NIM). Tabel lain cukup meminjam ID-nya (Foreign Key)!',
    abstractFormula: 'SELECT kolom FROM tabel WHERE syarat  (Normalisasi 1NF→3NF)',
    abstractSteps: [
      'Pisahkan entitas utama (Pelanggan, Produk, Transaksi).',
      'Beri 1 kunci unik (Primary Key) di tiap tabel.',
      'Query SQL dibaca seperti kalimat bahasa Inggris biasa!',
    ],
    funMnemonic: 'GAMPANG: "SQL itu ngobrol biasa: SELECT (ambil apa) FROM (dari mana) WHERE (syaratnya)."',
    encouragement: 'Asyik! Struktur database ternyata serapi menyusun folder tugas kuliah.',
    mentalDrills: [
      { id: 'web-m1', question: 'Kunci unik yang tidak boleh kembar di satu tabel (seperti NIM) disebut:', options: ['Foreign Key', 'Primary Key', 'Password', 'Cache'], correctIdx: 1, shortcut: 'Primary = Utama & Unik.', praise: 'Mantap! NIM = contoh nyata Primary Key.' },
      { id: 'web-m2', question: 'Perintah SQL mengambil semua produk berharga > 10000 adalah…', options: ['DELETE FROM produk', 'SELECT * FROM produk WHERE harga > 10000', 'INSERT INTO produk', 'UPDATE produk'], correctIdx: 1, shortcut: 'Mengambil = SELECT, syarat = WHERE.', praise: 'Tepat! Kamu sudah lancar ngobrol dengan database.' },
      { id: 'web-m3', question: 'Menyimpan satu nomor telepon pemasok di 100 baris nota melanggar:', options: ['Prinsip Normalisasi', 'Warna HTML', 'Resolusi layar', 'Ukuran font'], correctIdx: 0, shortcut: 'Data kembar di mana-mana = belum dinormalisasi.', praise: 'Cerdas! Nol duplikat bikin data selalu konsisten.' },
    ],
  },
  eth: {
    courseId: 'eth',
    courseShort: 'Etika & Hukum Bisnis',
    tagline: 'Hukum & etika = sabuk pengaman yang menjaga usahamu tumbuh tenang.',
    concreteTitle: 'Bayangkan Mendirikan Warung Bersama Teman',
    concreteStory: 'Awalnya akur, tapi bagaimana kalau satu orang ingin keluar dan bawa modalnya? Perjanjian tertulis & badan usaha yang tepat (UD/CV/PT) melindungi semua orang sebelum masalah muncul.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Bentuk Badan Usaha UD CV PT"><rect x="12" y="16" width="104" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="64" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">UD (Pribadi)</text><text x="64" y="57" text-anchor="middle" font-size="9" fill="#78350f">Cepat &amp; murah</text><text x="64" y="71" text-anchor="middle" font-size="9" fill="#b45309">Harta gabung</text><rect x="128" y="16" width="104" height="66" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="180" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">CV (Mitra)</text><text x="180" y="57" text-anchor="middle" font-size="9" fill="#0c4a6e">Sekutu Aktif</text><text x="180" y="71" text-anchor="middle" font-size="9" fill="#0369a1">&amp; Pasif</text><rect x="244" y="16" width="104" height="66" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="296" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">PT / Persero</text><text x="296" y="57" text-anchor="middle" font-size="9" fill="#166534">Harta terpisah</text><text x="296" y="71" text-anchor="middle" font-size="9" fill="#15803d">Siap investor</text></svg>',
    criticalPointTitle: 'Beda Besar: Harta Pribadi Terpisah Hanya di PT!',
    criticalPointTrap: 'Mengira CV otomatis melindungi harta pribadi semua pendiri saat terjadi utang besar.',
    criticalPointUnlock: 'Cukup ingat tangga tanggung jawab: UD/Aktif CV = harta pribadi ikut terbawa; PT = risiko terbatas sebatas modal saham!',
    abstractFormula: 'Risiko Pribadi Aman = Badan Hukum PT + Kontrak + NIB/HKI',
    abstractSteps: [
      'Cek skala & jumlah mitra untuk pilih UD / CV / PT.',
      'Catat hak, modal, dan bagi hasil dalam kontrak tertulis.',
      'Lindungi nama merek dengan daftar HKI sejak dini.',
    ],
    funMnemonic: 'GAMPANG: "PT = Perisai Terpisah (harta rumah aman)!"',
    encouragement: 'Mantap! Pebisnis hebat bukan hanya pandai jualan, tapi juga pintar melindungi usahanya.',
    mentalDrills: [
      { id: 'eth-m1', question: 'Usaha yang paling memisahkan harta pribadi dengan utang bisnis adalah…', options: ['Usaha Dagang (UD)', 'PT (Perseroan Terbatas)', 'Tanpa akta', 'Arisan'], correctIdx: 1, shortcut: 'PT = "Terbatas" tanggung jawabnya hanya sebatas saham!', praise: 'Benar! Kata "Terbatas" langsung jadi kunci.' },
      { id: 'eth-m2', question: 'Supaya logo & nama brand kopi tidak ditiru pesaing, daftarkan ke…', options: ['HKI (Merek)', 'SIM', 'Paspor', 'KRS'], correctIdx: 0, shortcut: 'Hak Kekayaan Intelektual (DJKI) melindungi merek.', praise: 'Top! Brand unikmu terlindungi secara hukum.' },
      { id: 'eth-m3', question: 'Prinsip utama etika layanan saat produk cacat ditemukan:', options: ['Sembunyikan', 'Transparan & ganti rugi cepat', 'Salahkan pembeli', 'Hapus ulasan'], correctIdx: 1, shortcut: 'Jujur + cepat tanggung jawab = reputasi jangka panjang.', praise: 'Luar biasa! Kepercayaan pelanggan tidak ternilai.' },
    ],
  },
  pri: {
    courseId: 'pri',
    courseShort: 'Pengembangan Kepribadian',
    tagline: 'Sikap hangat & tenang membuka pintu peluang bahkan sebelum kamu bicara.',
    concreteTitle: 'Bayangkan Menyambut Pembeli yang Lelah',
    concreteStory: 'Saat pelanggan datang cemberut karena salah pesanan, orang yang defensif akan membuat suasana panas. Senyum tenang + dengarkan dulu + tawarkan solusi langsung mengubah komplain jadi langganan setia.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Siklus Empati Layanan HEARD"><rect x="12" y="18" width="60" height="62" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="42" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">H</text><text x="42" y="64" text-anchor="middle" font-size="9" fill="#334155">Hear</text><rect x="82" y="18" width="60" height="62" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="112" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#0369a1">E</text><text x="112" y="64" text-anchor="middle" font-size="9" fill="#334155">Empathize</text><rect x="152" y="18" width="60" height="62" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="182" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">A</text><text x="182" y="64" text-anchor="middle" font-size="9" fill="#78350f">Apologize</text><rect x="222" y="18" width="60" height="62" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="252" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#14532d">R</text><text x="252" y="64" text-anchor="middle" font-size="9" fill="#166534">Resolve</text><rect x="292" y="18" width="56" height="62" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="2"/><text x="320" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#9d174d">D</text><text x="320" y="64" text-anchor="middle" font-size="9" fill="#831843">Diagnose</text></svg>',
    criticalPointTitle: 'Dengarkan Dulu Sebelum Menjawab (Self-Regulation)!',
    criticalPointTrap: 'Langsung memotong kalimat orang atau panik saat proyektor mati/komplain datang.',
    criticalPointUnlock: 'Ambil napas 2 detik, validasi perasaannya dulu ("Saya mengerti…"), baru beri langkah solusi konkret.',
    abstractFormula: 'Komplain → Loyalitas  =  Tenang + Empati + Solusi Nyata',
    abstractSteps: [
      'Dengarkan utuh tanpa memotong (Hear).',
      'Akui perasaan lawan bicara & minta maaf tulus (Empathize & Apologize).',
      'Tawarkan solusi cepat & cegah terulang (Resolve & Diagnose).',
    ],
    funMnemonic: 'GAMPANG: "Dengar-Hati-Maaf-Solusi (HEARD) — bikin marah jadi ramah!"',
    encouragement: 'Kamu punya aura positif! Kecerdasan emosional membuatmu selalu dipercaya di tim.',
    mentalDrills: [
      { id: 'pri-m1', question: 'Saat proyektor macet di tengah sidang, langkah pertama EQ terbaik:', options: ['Keluar ruangan', 'Tetap tenang & lanjutkan dengan catatan/papan', 'Salahkan panitia', 'Diam saja'], correctIdx: 1, shortcut: 'Ketenangan + Plan B = tanda matang profesional.', praise: 'Hebat! Penguji pasti kagum melihat ketenanganmu.' },
      { id: 'pri-m2', question: 'Tahap paling pertama dalam menangani komplain (HEARD):', options: ['Debat', 'Hear (Dengarkan sampai selesai)', 'Tawarkan diskon', 'Tutup telepon'], correctIdx: 1, shortcut: 'H = Hear selalu duluan sebelum bicara!', praise: 'Mantap! Didengarkan saja emosi sudah turun setengah.' },
      { id: 'pri-m3', question: 'Umpan balik rekan kerja paling efektif menggunakan kalimat:', options: ['"Kamu selalu telat!"', '"Saat rapat mulai tepat waktu, tim bisa selesai lebih cepat."', '"Terserah deh."', 'Diamkan saja'], correctIdx: 1, shortcut: 'Fokus pada perilaku & dampak, bukan menyerang pribadi.', praise: 'Sangat bijak! Komunikasi asertif menjaga pertemanan.' },
    ],
  },
  civ: {
    courseId: 'civ',
    courseShort: 'Kewarganegaraan',
    tagline: 'Integritas = melakukan hal benar bahkan saat tidak ada yang melihat.',
    concreteTitle: 'Bayangkan Menjaga Uang Kas Kelas Secara Jujur',
    concreteStory: 'Pancasila & UUD 1945 bukan hafalan teks kaku — wujud nyatanya ada di transparansi nota kas himpunan, musyawarah adil, dan sikap anti-suap saat mengurus izin usaha.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="3 Pilar Integritas Warga Negara"><rect x="14" y="18" width="104" height="62" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="66" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Pancasila</text><text x="66" y="59" text-anchor="middle" font-size="9" fill="#334155">Nilai dasar adil</text><rect x="128" y="18" width="104" height="62" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="180" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">UUD 1945</text><text x="180" y="59" text-anchor="middle" font-size="9" fill="#78350f">Aturan main sah</text><rect x="242" y="18" width="104" height="62" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="294" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Anti-Korupsi</text><text x="294" y="59" text-anchor="middle" font-size="9" fill="#166534">Jujur &amp; transparan</text></svg>',
    criticalPointTitle: 'Hak & Kewajiban Selalu Seimbang!',
    criticalPointTrap: 'Hanya menuntut hak (fasilitas kampus/negara) tanpa menjalankan kewajiban (pajak, aturan, kejujuran).',
    criticalPointUnlock: 'Lihat aturan negara seperti aturan main sepak bola: semua patuh wasit agar pertandingan seru dan adil.',
    abstractFormula: 'Tata Kelola Baik = Transparan + Akuntabel + Partisipatif',
    abstractSteps: [
      'Uji keputusan dengan nilai keadilan & aturan hukum.',
      'Laporkan setiap uang kas dengan bukti asli (tanpa markup).',
      'Selesaikan perbedaan pendapat lewat musyawarah.',
    ],
    funMnemonic: 'GAMPANG: "TAP: Transparan (terbuka) · Akuntabel (berbukti) · Patuh aturan!"',
    encouragement: 'Bangga! Pebisnis berintegritas adalah fondasi Indonesia maju.',
    mentalDrills: [
      { id: 'civ-m1', question: 'Praktik paling nyata antikorupsi dalam panitia event kampus:', options: ['Markup nota konsumsi', 'Upload laporan & nota asli terbuka', 'Bagi sisa uang diam-diam', 'Terima suap vendor'], correctIdx: 1, shortcut: 'Transparansi bukti asli memutus peluang korupsi.', praise: 'Top! Kejujuranmu menjaga kepercayaan seluruh tim.' },
      { id: 'civ-m2', question: 'Keseimbangan warga negara yang sehat berarti:', options: ['Hak saja', 'Kewajiban dulu tanpa hak', 'Hak & kewajiban seimbang', 'Abaikan aturan'], correctIdx: 2, shortcut: 'Seperti dua sisi koin yang tak terpisahkan.', praise: 'Benar sekali! Fondasi demokrasi yang dewasa.' },
      { id: 'civ-m3', question: 'Konstitusi tertinggi yang menjadi dasar hukum di Indonesia:', options: ['Surat edaran', 'UUD NRI 1945', 'Peraturan RT', 'Catatan rapat'], correctIdx: 1, shortcut: 'UUD 1945 = hukum dasar tertinggi negara.', praise: 'Tepat dan mantap!' },
    ],
  },
  evt: {
    courseId: 'evt',
    courseShort: 'Mengelola Event',
    tagline: 'Event sukses = jadwal mundur rapi + anggaran punya dana darurat.',
    concreteTitle: 'Bayangkan Merencanakan Pesta Ulang Tahun Kejutan',
    concreteStory: 'Kamu tidak membeli kue 10 menit sebelum acara! Kamu hitung mundur H-30 (venue), H-7 (undangan), H-1 (gladi bersih), dan siapkan uang cadangan 10% kalau hujan turun.',
    concreteVisualSvg: '<svg viewBox="0 0 360 98" width="100%" height="98" role="img" aria-label="Timeline Event dan Indikator CPI SPI"><rect x="12" y="20" width="76" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="50" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">H-30</text><text x="50" y="61" text-anchor="middle" font-size="9" fill="#334155">Konsep &amp; Venue</text><path d="M90 49h14" stroke="#0e8f9c" stroke-width="2"/><rect x="106" y="20" width="76" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="144" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">H-14</text><text x="144" y="61" text-anchor="middle" font-size="9" fill="#78350f">Sponsor &amp; Promo</text><path d="M184 49h14" stroke="#0e8f9c" stroke-width="2"/><rect x="200" y="20" width="68" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="234" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">H-1</text><text x="234" y="61" text-anchor="middle" font-size="9" fill="#0c4a6e">Gladi</text><path d="M270 49h14" stroke="#16a34a" stroke-width="2"/><rect x="286" y="20" width="64" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="318" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Hari-H</text><text x="318" y="61" text-anchor="middle" font-size="9" fill="#166534">CPI/SPI ≥1</text></svg>',
    criticalPointTitle: 'Patokan Emas Proyek: CPI ≥ 1 & SPI ≥ 1!',
    criticalPointTrap: 'Merasa acara aman padahal biaya sudah melampaui anggaran atau tugas mundur dari jadwal.',
    criticalPointUnlock: 'Bandingkan skor dengan angka 1! Skor ≥ 1 = hemat/tepat waktu. Skor < 1 = boros/terlambat!',
    abstractFormula: 'Dana Aman = Total Biaya + 10% Cadangan  |  Sehat bila CPI ≥ 1 & SPI ≥ 1',
    abstractSteps: [
      'Susun jadwal mundur dari Hari-H (Backward Planning).',
      'Tambahkan dana darurat 10–15% di anggaran.',
      'Pantau CPI (biaya) & SPI (jadwal) selalu ≥ 1,0!',
    ],
    funMnemonic: 'GAMPANG: "C = Cost (Biaya), S = Schedule (Jadwal). Di atas 1 = Joss!"',
    encouragement: 'Asyik! Mengelola bazar & konser kampus jadi semudah checklist liburan.',
    mentalDrills: [
      { id: 'evt-m1', question: 'Indeks CPI sebuah event bernilai 0,85. Artinya:', options: ['Hemat biaya', 'Overbudget (boros)', 'Tepat jadwal', 'Batal'], correctIdx: 1, shortcut: 'Kurang dari 1 = merah (boros/telat)!', praise: 'Tepat! Angka < 1 langsung alarm evaluasi.' },
      { id: 'evt-m2', question: 'Estimasi biaya acara Rp10.000.000. Dengan cadangan risiko 10%, total anggaran:', options: ['Rp10.100.000', 'Rp11.000.000', 'Rp12.000.000', 'Rp9.000.000'], correctIdx: 1, shortcut: '10% dari 10 jt = 1 jt → total Rp11 juta!', praise: 'Mantap! Panitia tidak bakal pusing saat ada biaya tak terduga.' },
      { id: 'evt-m3', question: 'Mitigasi paling realistis untuk event luar ruang di musim hujan:', options: ['Berdoa saja', 'Siapkan tenda/ruang cadangan (Plan B)', 'Batal di pagi hari', 'Naikkan tiket'], correctIdx: 1, shortcut: 'Manajemen risiko selalu punya Plan B yang siap pakai.', praise: 'Keren! Acara tetap meriah hujan maupun cerah.' },
    ],
  },
  // === 5 LABORATORIUM TEKNIK POLINEMA ===
  it_jti: {
    courseId: 'it_jti',
    courseShort: 'Lab IT (JTI)',
    tagline: 'Coding itu seperti menulis resep masak untuk robot yang sangat teliti.',
    concreteTitle: 'Bayangkan Menjelaskan Resep Indomie ke Robot',
    concreteStory: 'Setiap langkah harus urut dan jelas: rebus air → masukkan mie → tiriskan. Kalau ada kondisi ("jika pedas, tambah cabai"), itu adalah percabangan IF!',
    concreteVisualSvg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Alur Input Proses Output Lab IT"><rect x="14" y="18" width="96" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="62" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">INPUT</text><text x="62" y="61" text-anchor="middle" font-size="9" fill="#334155">Data / Tombol</text><path d="M114 47h14" stroke="#0e8f9c" stroke-width="2.5"/><rect x="132" y="18" width="96" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="180" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">PROSES</text><text x="180" y="61" text-anchor="middle" font-size="9" fill="#78350f">Logika IF/Loop</text><path d="M232 47h14" stroke="#16a34a" stroke-width="2.5"/><rect x="250" y="18" width="96" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="298" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">OUTPUT</text><text x="298" y="61" text-anchor="middle" font-size="9" fill="#166534">Layar &amp; Aksi</text></svg>',
    criticalPointTitle: 'Pecah Masalah Besar Jadi Kotak Kecil (Input → Proses → Output)!',
    criticalPointTrap: 'Langsung menulis kode panjang sekaligus tanpa merancang langkah.',
    criticalPointUnlock: 'Tentukan dulu apa inputnya, logika prosesnya, dan outputnya.',
    abstractFormula: 'Program = Input → (Algoritma IF / Loop) → Output',
    abstractSteps: ['Catat input & output.', 'Tulis logika dalam 3 kalimat.', 'Uji dengan 1 kasus normal & 1 kasus ekstrem.'],
    funMnemonic: 'GAMPANG: "I-P-O: Input masuk, Proses mikir, Output tampil!"',
    encouragement: 'Logika kamu tajam! Robot pun langsung paham instruksimu.',
    mentalDrills: [
      { id: 'it-m1', question: 'Dalam biner, angka 101 sama dengan desimal:', options: ['3', '5', '6', '7'], correctIdx: 1, shortcut: '4 + 0 + 1 = 5!', praise: 'Mantap! Posisi 4-2-1 langsung beres.' },
      { id: 'it-m2', question: 'Jika butuh mengulang 10 kali, struktur yang dipakai:', options: ['Loop (For)', 'Komentar', 'Font', 'Margin'], correctIdx: 0, shortcut: 'Mengulang otomatis = Loop!', praise: 'Tepat!' },
      { id: 'it-m3', question: 'Struktur memilih jalur berdasarkan syarat adalah:', options: ['IF / ELSE', 'CSS Color', 'PNG', 'Border'], correctIdx: 0, shortcut: 'Syarat = IF!', praise: 'Keren!' },
    ],
  },
  ts_sipil: {
    courseId: 'ts_sipil',
    courseShort: 'Lab Sipil',
    tagline: 'Jembatan kuat karena beban selalu disalurkan rapi ke tumpuan.',
    concreteTitle: 'Bayangkan Jembatan Stik Es Krim & Penggaris',
    concreteStory: 'Penggaris yang tipis mudah melengkung bila ditekan di tengah. Bentuk segitiga (rangka batang) membagi gaya merata sehingga super kuat dan hemat bahan.',
    concreteVisualSvg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Rangka Segitiga Jembatan Sipil"><polygon points="60,72 130,22 200,72" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><polygon points="130,22 200,72 270,22" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><polygon points="200,72 270,22 310,72" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><text x="180" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#132a52">Segitiga membagi beban merata ke kiri &amp; kanan</text></svg>',
    criticalPointTitle: 'Bentuk Segitiga = Paling Stabil Tanpa Melengkung!',
    criticalPointTrap: 'Mengira makin berat bahan selalu makin kuat.',
    criticalPointUnlock: 'Distribusi gaya lewat segitiga & faktor keamanan (Safety Factor) menjaga jembatan kokoh.',
    abstractFormula: 'Tegangan (σ) = Gaya (F) ÷ Luas Penampang (A)',
    abstractSteps: ['Hitung total beban yang bekerja.', 'Bagi beban ke luas penampang.', 'Pastikan masih jauh di bawah batas kuat bahan!'],
    funMnemonic: 'GAMPANG: "F bagi A = Beban dibagi Luas tahan!"',
    encouragement: 'Kokoh! Desainmu membuat struktur aman dan efisien.',
    mentalDrills: [
      { id: 'ts-m1', question: 'Bentuk geometri paling kaku untuk rangka jembatan:', options: ['Persegi panjang', 'Segitiga', 'Lingkaran', 'Pentagon'], correctIdx: 1, shortcut: 'Segitiga tidak berubah bentuk saat ditekan.', praise: 'Betul!' },
      { id: 'ts-m2', question: 'Gaya 100 N bekerja pada luas 5 m². Tegangan =', options: ['20 Pa', '50 Pa', '500 Pa', '10 Pa'], correctIdx: 0, shortcut: '100 ÷ 5 = 20 N/m² (Pa).', praise: 'Cepat & akurat!' },
      { id: 'ts-m3', question: 'Jika penampang diperbesar 2× untuk beban sama, tegangan jadi:', options: ['2× lebih besar', 'Setengahnya (lebih aman)', 'Tetap', 'Nol'], correctIdx: 1, shortcut: 'Luas di bawah pecahan → makin besar luas, makin kecil tekanan!', praise: 'Mantap!' },
    ],
  },
  tm_mesin: {
    courseId: 'tm_mesin',
    courseShort: 'Lab Mesin',
    tagline: 'Roda gigi itu permainan trade-off antara tenaga (torsi) dan kecepatan.',
    concreteTitle: 'Bayangkan Gigi Sepeda Saat Menanjak Gunung',
    concreteStory: 'Saat menanjak bukit, kamu pakai gigi ringan (depan kecil, belakang besar) supaya kayuhan enteng meski laju pelan. Di jalan datar, dibalik agar ngebut!',
    concreteVisualSvg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Roda Gigi Kecil dan Besar Lab Mesin"><circle cx="110" cy="48" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="110" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">10G</text><circle cx="182" cy="48" r="42" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><text x="182" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">20G</text><text x="290" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Rasio 2 : 1</text><text x="290" y="59" text-anchor="middle" font-size="9.5" fill="#166534">Torsi naik 2×</text></svg>',
    criticalPointTitle: 'Gir Kecil → Besar = Torsi Kuat, Putaran Pelan!',
    criticalPointTrap: 'Mengira kecepatan dan torsi naik bersamaan tanpa tenaga tambahan.',
    criticalPointUnlock: 'Bandingkan jumlah gigi: Rasio = Gigi Belakang ÷ Gigi Depan.',
    abstractFormula: 'Rasio Gear = Z_keluar ÷ Z_masuk  |  Daya = Torsi × Kecepatan',
    abstractSteps: ['Hitung gigi penggerak & digerakkan.', 'Cari rasionya.', 'Cek: butuh kuat (tanjakan) atau cepat (datar)?'],
    funMnemonic: 'GAMPANG: "Belakang gede = Enteng nanjak!"',
    encouragement: 'Mulus! Konsep fisika di balik sepeda langsung kamu kuasai.',
    mentalDrills: [
      { id: 'tm-m1', question: 'Gir masuk 10 gigi memutar gir keluar 30 gigi. Rasio =', options: ['3 : 1', '1 : 3', '20 : 1', '40 : 1'], correctIdx: 0, shortcut: '30 ÷ 10 = 3!', praise: 'Top!' },
      { id: 'tm-m2', question: 'Agar kuat menanjak curam, pilih kombinasi:', options: ['Gir keluar lebih besar', 'Gir keluar lebih kecil', 'Tanpa gir', 'Rem terus'], correctIdx: 0, shortcut: 'Gigi besar belakang = torsi besar!', praise: 'Mantap!' },
      { id: 'tm-m3', question: 'Efisiensi mesin selalu < 100% karena sebagian berubah jadi:', options: ['Panas & gesekan', 'Cahaya bulan', 'Suara hilang', 'Emas'], correctIdx: 0, shortcut: 'Gesekan selalu membuang sedikit energi sebagai panas.', praise: 'Benar!' },
    ],
  },
  te_elektro: {
    courseId: 'te_elektro',
    courseShort: 'Lab Elektro',
    tagline: 'Hukum Ohm persis seperti selang air: tekanan, arus, dan sumbatan.',
    concreteTitle: 'Bayangkan Air Mengalir di Dalam Selang',
    concreteStory: 'Volt (V) adalah tekanan pompa air, Ampere (I) adalah deras air yang keluar, dan Ohm (R) adalah jepitan/hambatan pada selang.',
    concreteVisualSvg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Segitiga Ajaib Hukum Ohm V I R"><polygon points="180,10 112,82 248,82" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><line x1="146" y1="48" x2="214" y2="48" stroke="#0369a1" stroke-width="2"/><line x1="180" y1="48" x2="180" y2="82" stroke="#0369a1" stroke-width="2"/><text x="180" y="39" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">V</text><text x="155" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#0e8f9c">I</text><text x="205" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#d97706">R</text><text x="302" y="45" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Tutup huruf</text><text x="302" y="61" text-anchor="middle" font-size="10" fill="#166534">yang dicari!</text></svg>',
    criticalPointTitle: 'Segitiga Ajaib V–I–R (Tutup yang Dicari)!',
    criticalPointTrap: 'Bingung kapan membagi dan kapan mengalikan V, I, dan R.',
    criticalPointUnlock: 'Taruh V di atas! Tutup V → I × R. Tutup I → V ÷ R. Tutup R → V ÷ I.',
    abstractFormula: 'V = I × R   |   I = V ÷ R   |   P = V × I',
    abstractSteps: ['Gambar segitiga V di atas, I dan R di bawah.', 'Tutup huruf yang ditanya soal.', 'Langsung kalikan (sejajar) atau bagi (atas ÷ bawah)!'],
    funMnemonic: 'GAMPANG: "V di atas atap, I dan R duduk di lantai!"',
    encouragement: 'Cerdas! Hukum Ohm jadi permainan tutup-jari yang menyenangkan.',
    mentalDrills: [
      { id: 'te-m1', question: 'V = 12 V, R = 4 Ω. Berapa arus listrik I?', options: ['3 A', '8 A', '16 A', '48 A'], correctIdx: 0, shortcut: 'Tutup I → V ÷ R = 12 ÷ 4 = 3 A!', praise: 'Brilian!' },
      { id: 'te-m2', question: 'Arus 2 A melewati hambatan 5 Ω. Tegangan V =', options: ['2,5 V', '7 V', '10 V', '3 V'], correctIdx: 2, shortcut: 'Tutup V → I × R = 2 × 5 = 10 V!', praise: 'Kilat!' },
      { id: 'te-m3', question: 'Jika hambatan R diperbesar sedangkan V tetap, arus I:', options: ['Naik', 'Turun', 'Tetap', 'Meledak'], correctIdx: 1, shortcut: 'Selang makin dijepit → air (arus) makin kecil!', praise: 'Tepat sekali!' },
    ],
  },
  tk_kimia: {
    courseId: 'tk_kimia',
    courseShort: 'Lab Kimia',
    tagline: 'Skala pH seperti warna pelangi: asam di kiri, netral di 7, basa di kanan.',
    concreteTitle: 'Bayangkan Jus Jeruk, Air Putih, dan Air Sabun',
    concreteStory: 'Jus jeruk terasa masam (pH rendah < 7), air minum netral (pH = 7), sedangkan air sabun terasa licin (pH tinggi > 7).',
    concreteVisualSvg: '<svg viewBox="0 0 360 94" width="100%" height="94" role="img" aria-label="Skala pH Warna 0 sampai 14"><rect x="18" y="30" width="108" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="72" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">Asam (0–6)</text><rect x="130" y="24" width="100" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="180" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Netral = 7</text><text x="180" y="60" text-anchor="middle" font-size="9" fill="#166534">Air murni</text><rect x="234" y="30" width="108" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="288" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Basa (8–14)</text></svg>',
    criticalPointTitle: 'Patokan Tengah: Angka 7 = Netral!',
    criticalPointTrap: 'Tertukar antara pH kecil (lebih asam) dan pH besar (lebih basa).',
    criticalPointUnlock: 'Cukup ingat angka tengah 7. Makin ke kiri (0) makin asam; makin ke kanan (14) makin basa!',
    abstractFormula: 'Pengenceran: C1 × V1 = C2 × V2  |  Netral pH = 7',
    abstractSteps: ['Cek pH relatif terhadap angka 7.', 'Untuk pengenceran, jumlah zat tetap sama!', 'Utamakan APD (kacamata & sarung tangan) di lab.'],
    funMnemonic: 'GAMPANG: "Jeruk di kiri (<7), Air di tengah (7), Sabun di kanan (>7)!"',
    encouragement: 'Aman & seru! Kimia terasa dekat dengan dapur kita sendiri.',
    mentalDrills: [
      { id: 'tk-m1', question: 'Larutan dengan pH = 3 bersifat:', options: ['Asam kuat', 'Netral', 'Basa lemah', 'Basa kuat'], correctIdx: 0, shortcut: 'Di bawah 7 = asam!', praise: 'Mantap!' },
      { id: 'tk-m2', question: 'Titik netral air murni pada skala pH berada di angka:', options: ['0', '5', '7', '14'], correctIdx: 2, shortcut: 'Tengah antara 0 dan 14 adalah 7!', praise: 'Cepat & tepat!' },
      { id: 'tk-m3', question: 'Larutan 100 mL pekat 20% diencerkan jadi 200 mL. Konsentrasi baru:', options: ['40%', '20%', '10%', '5%'], correctIdx: 2, shortcut: 'Volume jadi 2× → kepekatan jadi setengahnya (10%)!', praise: 'Hebat! Mencongak pengenceran secepat kilat.' },
    ],
  },
};

export const ALL_GASING_COURSE_IDS = [
  'eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit',
  'it_jti', 'ts_sipil', 'tm_mesin', 'te_elektro', 'tk_kimia',
] as const;

export function getCourseGasing(courseId: string): GasingCourseGuide {
  return GASING_GUIDES[courseId] || GASING_GUIDES.mkt;
}

export function evaluateGasingMentalDrill(
  drill: GasingMentalDrill,
  choiceIdx: number,
): { ok: boolean; message: string; points: number } {
  const ok = choiceIdx === drill.correctIdx;
  if (ok) {
    return {
      ok: true,
      message: `${drill.praise} ${drill.shortcut}`,
      points: 10,
    };
  }
  return {
    ok: false,
    message: `Belum tepat — tidak apa-apa! Trik Prof. Surya: ${drill.shortcut}`,
    points: 2,
  };
}

export function computeGasingProgress(
  courseId: string,
  solvedMap: Record<string, boolean> | null | undefined,
): { solved: number; total: number; pct: number; isMastered: boolean } {
  const g = getCourseGasing(courseId);
  const map = solvedMap || {};
  let solved = 0;
  for (const d of g.mentalDrills) {
    if (map[d.id]) solved++;
  }
  const total = g.mentalDrills.length;
  return {
    solved,
    total,
    pct: total > 0 ? Math.round((solved / total) * 100) : 0,
    isMastered: solved >= total,
  };
}

export interface GasingCourseMasteryRow {
  courseId: string;
  courseShort: string;
  solved: number;
  total: number;
  pct: number;
  isMastered: boolean;
  weakCount: number;
}

export interface GasingOverallMastery {
  totalSolved: number;
  totalDrills: number;
  overallPct: number;
  masteredCourses: number;
  totalCourses: number;
  rows: GasingCourseMasteryRow[];
}

export function computeAllGasingMastery(
  solvedMap: Record<string, boolean> | null | undefined,
  weakTopics?: Record<string, number> | null | undefined,
): GasingOverallMastery {
  const map = solvedMap || {};
  const weak = weakTopics || {};
  const rows: GasingCourseMasteryRow[] = [];
  let totalSolved = 0;
  let totalDrills = 0;
  let masteredCourses = 0;
  for (const g of Object.values(GASING_GUIDES)) {
    let solved = 0;
    for (const d of g.mentalDrills) {
      if (map[d.id]) solved++;
    }
    const total = g.mentalDrills.length;
    const isMastered = solved >= total;
    totalSolved += solved;
    totalDrills += total;
    if (isMastered) masteredCourses++;
    rows.push({
      courseId: g.courseId,
      courseShort: g.courseShort,
      solved,
      total,
      pct: total > 0 ? Math.round((solved / total) * 100) : 0,
      isMastered,
      weakCount: Math.max(0, Math.round(Number(weak[g.courseId]) || 0)),
    });
  }
  return {
    totalSolved,
    totalDrills,
    overallPct: totalDrills > 0 ? Math.round((totalSolved / totalDrills) * 100) : 0,
    masteredCourses,
    totalCourses: rows.length,
    rows,
  };
}

export function getWeakestGasingCourseId(
  solvedMap: Record<string, boolean> | null | undefined,
  weakTopics?: Record<string, number> | null | undefined,
): string {
  const all = computeAllGasingMastery(solvedMap, weakTopics);
  const sorted = all.rows.slice().sort((a, b) => {
    if (b.weakCount !== a.weakCount) return b.weakCount - a.weakCount;
    if (a.pct !== b.pct) return a.pct - b.pct;
    return a.courseId.localeCompare(b.courseId);
  });
  return sorted[0] ? sorted[0].courseId : 'tax';
}

export function pickInterleavedMentalDrill(
  seed: number,
  solvedMap?: Record<string, boolean> | null | undefined,
  courseFilter?: string[] | null,
): { courseId: string; courseShort: string; drill: GasingMentalDrill } {
  const map = solvedMap || {};
  const allow = courseFilter && courseFilter.length ? new Set(courseFilter) : null;
  const pool: { courseId: string; courseShort: string; drill: GasingMentalDrill; unsolved: boolean }[] = [];
  for (const g of Object.values(GASING_GUIDES)) {
    if (allow && !allow.has(g.courseId)) continue;
    for (const d of g.mentalDrills) {
      pool.push({
        courseId: g.courseId,
        courseShort: g.courseShort,
        drill: d,
        unsolved: !map[d.id],
      });
    }
  }
  const unsolvedPool = pool.filter((p) => p.unsolved);
  const src = unsolvedPool.length ? unsolvedPool : pool;
  const idx = Math.abs(Math.floor(seed)) % Math.max(1, src.length);
  const pick = src[idx] || pool[0];
  return { courseId: pick.courseId, courseShort: pick.courseShort, drill: pick.drill };
}

export interface GasingAhaInteraction {
  prompt: string;
  beforeTokens: string[];
  strikeIdx?: number[];
  actionLabel: string;
  afterHighlight: string;
  afterNote: string;
}

export const GASING_AHA_INTERACTIONS: Record<string, GasingAhaInteraction> = {
  tax: {
    prompt: 'Klik tombol di bawah untuk mencoret angka kembar 12!',
    beforeTokens: ['12%', '×', '11', '/', '12'],
    strikeIdx: [0, 4],
    actionLabel: 'Coret Angka 12!',
    afterHighlight: '= 11% × Harga Jual',
    afterNote: 'Tinggal 10% (geser koma 1×) + 1% (geser koma 2×). Langsung ketemu di kepala!',
  },
  lap: {
    prompt: 'Balik urutan laporan panjang menjadi format BLUF 10 detik!',
    beforeTokens: ['Sejarah', '→', 'Rapat', '→', 'Inti'],
    strikeIdx: [0, 2],
    actionLabel: 'Pindahkan Inti ke Atas!',
    afterHighlight: 'INTI + ANGKA → 3 Bukti → Aksi',
    afterNote: 'Pembaca sibuk langsung menangkap keputusanmu di kalimat pertama!',
  },
  mkt: {
    prompt: 'Cek cepat apakah biaya iklan Rp10rb sudah sehat!',
    beforeTokens: ['LTV Rp35rb', 'vs', '3× CAC Rp30rb'],
    strikeIdx: [],
    actionLabel: 'Bandingkan Rasio LTV : CAC!',
    afterHighlight: '3,5× ≥ 3× → IKLAN SEHAT ✓',
    afterNote: 'Selama untung pelanggan minimal 3× biaya iklan, promosi aman diperbesar.',
  },
  sdm: {
    prompt: 'Ubah tugas kabur menjadi target terukur yang bikin tim tenang!',
    beforeTokens: ['“Kerja', 'lebih', 'baik”'],
    strikeIdx: [0, 1, 2],
    actionLabel: 'Ubah ke Rumus SMART!',
    afterHighlight: '“20 Cup/Shift · Komplain 0 · Jumat”',
    afterNote: 'Target jelas mengurangi salah paham dan konflik antar-shift.',
  },
  rit: {
    prompt: 'Lihat mana stok yang harus dipajang di baris paling depan rak!',
    beforeTokens: ['Lama (Besok Exp)', '|', 'Baru (Bulan Depan)'],
    strikeIdx: [],
    actionLabel: 'Terapkan FEFO!',
    afterHighlight: 'EXPIRED TERDEKAT → BARIS DEPAN ✓',
    afterNote: 'Barang yang hampir kedaluwarsa terjual dulu → rugi basi turun drastis.',
  },
  web: {
    prompt: 'Pisahkan data yang berulang agar database rapi (3NF)!',
    beforeTokens: ['Nama', '+', 'Alamat', '+', '10 Transaksi'],
    strikeIdx: [0, 2],
    actionLabel: 'Pecah Jadi Tabel Relasi!',
    afterHighlight: 'Tabel Pelanggan ↔ Tabel Transaksi',
    afterNote: 'Ganti nomor HP cukup 1 kali, tidak perlu edit ratusan baris transaksi.',
  },
  eth: {
    prompt: 'Periksa syarat aman sebelum membuka usaha resmi!',
    beforeTokens: ['Jualan Ramai', 'tanpa', 'Izin & Kontrak'],
    strikeIdx: [1, 2],
    actionLabel: 'Lengkapi Payung Hukum!',
    afterHighlight: 'NIB + Kontrak Jelas → Bisnis Tenang',
    afterNote: 'Aturan yang disepakati di awal menjaga persahabatan dan reputasi B2B.',
  },
  evt: {
    prompt: 'Baca cepat kondisi anggaran event dari angka CPI!',
    beforeTokens: ['Nilai Rp12jt', '÷', 'Biaya Rp10jt'],
    strikeIdx: [],
    actionLabel: 'Hitung CPI!',
    afterHighlight: 'CPI = 1,20 (≥ 1 → HEMAT ✓)',
    afterNote: 'Angka ≥ 1 selalu berarti aman/hemat; di bawah 1 berarti harus rem biaya.',
  },
  eng: {
    prompt: 'Ubah kalimat sapaan kaku menjadi kalimat bisnis hangat!',
    beforeTokens: ['“Send me', 'price', 'now.”'],
    strikeIdx: [0, 1, 2],
    actionLabel: 'Tambahkan Sopan Santun!',
    afterHighlight: '“Could you kindly share the price list?”',
    afterNote: 'Satu kata “kindly/could” langsung meningkatkan peluang deal internasional.',
  },
  man: {
    prompt: 'Uji kekuatan arti hanya dari perubahan nada suara!',
    beforeTokens: ['mā (datar)', 'mǎ (turun-naik)', 'mà (tegas)'],
    strikeIdx: [],
    actionLabel: 'Bedakan Nada Pinyin!',
    afterHighlight: 'Ibu · Kuda · Memarahi — beda nada = beda arti!',
    afterNote: 'Dengar nada dulu seperti lagu, kosakata Mandarin langsung menempel.',
  },
  pri: {
    prompt: 'Hadapi pembeli marah dengan urutan HEARD!',
    beforeTokens: ['Debat', '→', 'Salahkan Sistem'],
    strikeIdx: [0, 2],
    actionLabel: 'Aktifkan Empati HEARD!',
    afterHighlight: 'Dengar → Empati → Maaf → Solusi → Cek',
    afterNote: 'Redakan emosi dulu sebelum menjelaskan solusi teknis.',
  },
  civ: {
    prompt: 'Lihat pondasi kepercayaan publik yang utuh!',
    beforeTokens: ['Aturan', 'tanpa', 'Kejujuran'],
    strikeIdx: [1],
    actionLabel: 'Padukan 3 Pilar!',
    afterHighlight: 'Pancasila + UUD + Anti-Korupsi = Amanah',
    afterNote: 'Integritas membuat bisnis dan organisasi bertahan jangka panjang.',
  },
  it_jti: {
    prompt: 'Baca cepat angka biner 101 dengan kartu bobot lampu!',
    beforeTokens: ['[4: ON]', '[2: OFF]', '[1: ON]'],
    strikeIdx: [1],
    actionLabel: 'Jumlahkan Lampu Menyala!',
    afterHighlight: '4 + 1 = 5 (Desimal ✓)',
    afterNote: 'Setiap lampu dari kanan nilainya selalu 1, 2, 4, 8, 16!',
  },
  ts_sipil: {
    prompt: 'Bandingkan bentuk rangka yang paling tahan beban!',
    beforeTokens: ['Kotak (Bergeser)', 'vs', 'Segitiga (Kaku)'],
    strikeIdx: [0],
    actionLabel: 'Uji Tekanan Beban!',
    afterHighlight: 'SEGITIGA → Beban Terbagi Merata ✓',
    afterNote: 'Inilah alasan semua jembatan rangka memakai susunan segitiga.',
  },
  tm_mesin: {
    prompt: 'Pasangkan gigi kecil 10G dengan gigi besar 20G!',
    beforeTokens: ['10G (2× Putar)', '→', '20G (1× Putar)'],
    strikeIdx: [],
    actionLabel: 'Lihat Rasio Torsi!',
    afterHighlight: 'Kecepatan ÷2  |  Tenaga Torsi ×2!',
    afterNote: 'Sama seperti gigi 1 motor saat menanjak curam: pelan tapi kuat!',
  },
  te_elektro: {
    prompt: 'Gunakan Segitiga Ajaib V–I–R untuk mencari arus (I)!',
    beforeTokens: ['Tutup I:', 'V di atas', 'R di bawah'],
    strikeIdx: [],
    actionLabel: 'Tutup Huruf I!',
    afterHighlight: 'I = V ÷ R  (12V ÷ 4Ω = 3A)',
    afterNote: 'Tutup huruf yang dicari — rumus langsung terlihat otomatis.',
  },
  tk_kimia: {
    prompt: 'Encerkan larutan pekat 20% menjadi volume 2× lipat!',
    beforeTokens: ['100 mL (20%)', '+ 100 mL Air', '→ 200 mL'],
    strikeIdx: [],
    actionLabel: 'Cek Kepekatan Baru!',
    afterHighlight: 'Volume ×2 → Kepekatan ÷2 = 10% ✓',
    afterNote: 'Jumlah zat tetap sama, hanya ruangnya melebar dua kali lipat.',
  },
};

export function getGasingAhaInteraction(courseId: string): GasingAhaInteraction {
  return GASING_AHA_INTERACTIONS[courseId] || GASING_AHA_INTERACTIONS.mkt;
}

export interface GasingPersistedState {
  gasingSolved: Record<string, boolean>;
  gasingCritAck: Record<string, boolean>;
  gasingStreak: number;
  gasingBestStreak: number;
}

export function sanitizeGasingState(raw: unknown): GasingPersistedState {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const gasingSolved: Record<string, boolean> = {};
  const gasingCritAck: Record<string, boolean> = {};
  const rawSolved = src.gasingSolved;
  if (rawSolved && typeof rawSolved === 'object') {
    for (const [k, v] of Object.entries(rawSolved as Record<string, unknown>).slice(0, 100)) {
      if (v === true && k.length <= 32) gasingSolved[k] = true;
    }
  }
  const rawCrit = src.gasingCritAck;
  if (rawCrit && typeof rawCrit === 'object') {
    for (const [k, v] of Object.entries(rawCrit as Record<string, unknown>).slice(0, 40)) {
      if (v === true && k.length <= 24) gasingCritAck[k] = true;
    }
  }
  const streak = Math.max(0, Math.min(999, Math.round(Number(src.gasingStreak) || 0)));
  const bestRaw = Math.max(0, Math.min(999, Math.round(Number(src.gasingBestStreak) || 0)));
  return {
    gasingSolved,
    gasingCritAck,
    gasingStreak: streak,
    gasingBestStreak: Math.max(bestRaw, streak),
  };
}

export interface BoardStageContent {
  badge: string;
  title: string;
  body: string;
  highlight: string;
  footer: string;
  accentHex: string;
  bgHex: string;
}

export function getBoardStageContent(courseId: string, stageIdx: 1 | 2 | 3 | 4): BoardStageContent {
  const g = getCourseGasing(courseId);
  const aha = getGasingAhaInteraction(courseId);
  if (stageIdx === 1) {
    return {
      badge: '01 · KONKRET (MULAI DARI NYATA)',
      title: g.concreteTitle,
      body: g.concreteStory,
      highlight: g.tagline,
      footer: 'Bayangkan dulu benda & kejadian nyatanya sebelum melihat simbol.',
      accentHex: '#d97706',
      bgHex: '#fffbeb',
    };
  }
  if (stageIdx === 2) {
    return {
      badge: '02 · TITIK KRITIS (KUNCI PEMBUKA)',
      title: g.criticalPointTitle,
      body: g.criticalPointUnlock,
      highlight: aha.afterHighlight,
      footer: 'Jebakan umum: ' + g.criticalPointTrap,
      accentHex: '#0e8f9c',
      bgHex: '#f0fdfa',
    };
  }
  if (stageIdx === 3) {
    return {
      badge: '03 · ABSTRAK (POLA & RUMUS RINGKAS)',
      title: g.abstractFormula,
      body: g.abstractSteps.map((s, i) => `${i + 1}. ${s}`).join('\n'),
      highlight: g.funMnemonic,
      footer: g.encouragement,
      accentHex: '#132a52',
      bgHex: '#eff6ff',
    };
  }
  const d = g.mentalDrills[0];
  return {
    badge: '04 · MENCONGAK KILAT (COBA DI KEPALA!)',
    title: d ? d.question : 'Latih refleks hitung cepat tanpa stres!',
    body: d ? d.options.map((o, i) => `${['A', 'B', 'C', 'D'][i]}. ${o}`).join('   ·   ') : '',
    highlight: d ? 'Trik: ' + d.shortcut : g.funMnemonic,
    footer: 'Buka tombol Studio Belajar untuk mengerjakan seluruh soal & naikkan streak!',
    accentHex: '#16a34a',
    bgHex: '#f0fdf4',
  };
}

