import { sameAnswer } from '../game/rules.ts';

export type CaseFormat = 'mc' | 'input' | 'order';

export interface CaseQuestion {
  id: string;
  courseId: string;
  type: CaseFormat;
  title: string;
  q: string;
  o?: string[];
  a?: number;
  accept?: string[];
  items?: string[];
  placeholder?: string;
  hint?: string;
  e: string;
}

export interface PublicCaseQuestion {
  id: string;
  courseId: string;
  type: CaseFormat;
  title: string;
  q: string;
  o?: string[];
  items?: string[];
  placeholder?: string;
  hint?: string;
}

export const COURSE_LABELS: Record<string, string> = {
  eng: 'English for Communication',
  sdm: 'Administrasi SDM',
  man: 'Bahasa Mandarin Bisnis',
  eth: 'Etika & Hukum Bisnis',
  pri: 'Pengembangan Kepribadian',
  mkt: 'Manajemen Pemasaran',
  lap: 'Laporan Bisnis',
  web: 'Web Database & Publish',
  tax: 'Perpajakan (TER & PPN 12%)',
  evt: 'Proyek Mengelola Event',
  civ: 'Kewarganegaraan & Tata Kelola',
  rit: 'Manajemen Ritel',
  capstone: 'Sidang Komprehensif Lintas Matkul',
};

export const CASE_BANK: Record<string, CaseQuestion[]> = {
  eng: [
    {
      id: 'eng-1',
      courseId: 'eng',
      type: 'mc',
      title: 'Klien Ekspor Bali Mengajukan Komplain',
      q: 'Buyer dari Singapura mengirim email komplain karena 40 unit kerajinan rotan dari UMKM binaanmu retak saat pengiriman. Kalimat pembuka balasan email bisnis yang paling profesional adalah…',
      o: [
        'We sincerely apologize for the damaged items in shipment #SG-204 and have already initiated a replacement batch.',
        'It was the shipping courier’s fault, not ours, please contact them directly.',
        'Hey bro, sorry about the broken stuff, maybe next time better luck.',
        'Wait until next month because our manager is currently busy.',
      ],
      a: 0,
      e: 'Korespondensi bisnis profesional mengakui masalah dengan tulus, menyebutkan referensi pengiriman (#SG-204), dan langsung menawarkan solusi penggantian.',
    },
    {
      id: 'eng-2',
      courseId: 'eng',
      type: 'mc',
      title: 'Penutupan Surat Penawaran Resmi',
      q: 'Kamu mengirim Quotation Letter kepada Direktur Pembelian PT Astra Autoparts menggunakan sapaan pembuka "Dear Sir or Madam,". Penutup (complimentary close) baku dalam British Business English adalah…',
      o: [
        'Yours faithfully,',
        'Yours sincerely,',
        'Bestie regards,',
        'See you soon,',
      ],
      a: 0,
      e: 'Aturan korespondensi Inggris: "Dear Sir/Madam" berpasangan dengan "Yours faithfully,", sedangkan jika menyebut nama ("Dear Mr. Budi") memakai "Yours sincerely,".',
    },
    {
      id: 'eng-3',
      courseId: 'eng',
      type: 'input',
      title: 'Negosiasi Diskon Pembelian Massal',
      q: 'Supplier menawarkan harga $20/unit. Untuk pesanan 500 unit ke atas, timmu bernegosiasi dan disepakati diskon 15% (bulk discount). Hitung total nilai kontrak (dalam USD, angka saja):',
      accept: ['8500'],
      placeholder: 'Contoh: 8500',
      hint: '500 × $20 × (1 − 0.15).',
      e: 'Harga per unit setelah diskon = $20 × 85% = $17. Total untuk 500 unit = 500 × $17 = $8.500.',
    },
    {
      id: 'eng-4',
      courseId: 'eng',
      type: 'mc',
      title: 'Penanganan Telepon Klien VIP',
      q: 'Saat bertugas di meja resepsionis kantor pusat, seorang mitra Jepang menelepon menanyakan Manajer Ekspor yang sedang rapat hingga pukul 14.00. Ungkapan paling tepat adalah…',
      o: [
        'He is currently in a meeting until 2:00 PM. May I take a message or arrange a callback?',
        'Wait, I don’t know where he went.',
        'Call back later, he is busy right now.',
        'You should send WhatsApp instead of calling.',
      ],
      a: 0,
      e: 'Etiket telepon bisnis (business telephone etiquette) selalu menjelaskan ketersediaan secara sopan dan menawarkan pesan tertulis atau jadwal telepon balik.',
    },
    {
      id: 'eng-5',
      courseId: 'eng',
      type: 'order',
      title: 'Struktur Presentasi Pitching Bisnis',
      q: 'Susun alur presentasi pitching kerja sama B2B kepada investor asing secara runtut:',
      items: [
        'Welcome audience, state role, and hook with a real market pain point',
        'Present product solution, unit economics, and financial traction data',
        'Outline partnership terms, timeline, and risk mitigation',
        'Summarize key value and invite Q&A professionally',
      ],
      e: 'Presentasi bisnis dimulai dari hook & konteks masalah, solusi berbasis data, skema kerja sama, lalu ringkasan dan sesi tanya jawab.',
    },
  ],

  sdm: [
    {
      id: 'sdm-1',
      courseId: 'sdm',
      type: 'mc',
      title: 'Kasus Tingginya Turnover Staf Gudang',
      q: 'Dalam 6 bulan terakhir, 7 dari 15 staf administrasi gudang di perusahaan distribusi Malang mengundurkan diri karena beban lembur tak terstruktur. Langkah awal HR berbasis data yang paling tepat adalah…',
      o: [
        'Melakukan Exit Interview, mengevaluasi Job Analysis & workload per shift, lalu menyusun ulang jadwal kerja',
        'Langsung memotong gaji karyawan yang masih bertahan',
        'Menghapus seluruh masa orientasi karyawan baru',
        'Melarang karyawan mengambil cuti tahunan',
      ],
      a: 0,
      e: 'Exit interview dan audit beban kerja (workload analysis) mengungkap akar penyebab turnover sebelum memperbaiki sistem kompensasi & shift.',
    },
    {
      id: 'sdm-2',
      courseId: 'sdm',
      type: 'input',
      title: 'Perhitungan Rasio Seleksi Pelamar',
      q: 'Sebuah perusahaan membuka 4 posisi Staf Administrasi Bisnis dan menerima 160 pelamar. Berapa orang per 1 kursi (rasio pelamar : posisi diterima, ketik angkanya saja)?',
      accept: ['40'],
      placeholder: 'Contoh: 25',
      hint: 'Jumlah pelamar ÷ jumlah posisi yang dibutuhkan.',
      e: '160 pelamar ÷ 4 posisi = 40 pelamar memperebutkan setiap 1 posisi (rasio 40:1).',
    },
    {
      id: 'sdm-3',
      courseId: 'sdm',
      type: 'mc',
      title: 'Penempatan PKWT vs PKWTT',
      q: 'Sebuah kafe merekrut kasir tetap harian untuk operasional permanen setiap hari sepanjang tahun tanpa batas waktu proyek musiman. Jenis perjanjian kerja yang sesuai regulasi ketenagakerjaan adalah…',
      o: [
        'PKWTT (Perjanjian Kerja Waktu Tidak Tertentu / karyawan tetap)',
        'PKWT proyek 2 minggu terus-menerus tanpa jeda selamanya',
        'Perjanjian lisan tanpa slip gaji maupun BPJS',
        'Kontrak magang tanpa batas waktu untuk menggantikan posisi kasir penuh',
      ],
      a: 0,
      e: 'Pekerjaan yang bersifat tetap dan terus-menerus tidak boleh terus dipaksakan menjadi PKWT dan wajib didaftarkan dalam PKWTT.',
    },
    {
      id: 'sdm-4',
      courseId: 'sdm',
      type: 'input',
      title: 'Hitung Upah Lembur Jam Pertama Hari Kerja',
      q: 'Upah sebulan seorang staf administrasi adalah Rp3.460.000. Dengan pembagi upah sejam sesuai PP 35/2021 sebesar 1/173 (Rp20.000/jam) dan tarif lembur jam pertama hari kerja = 1,5× upah sejam, berapa upah lembur untuk 1 jam pertama (angka rupiah saja)?',
      accept: ['30000'],
      placeholder: 'Contoh: 30000',
      hint: '1,5 × Rp20.000.',
      e: 'Tarif lembur jam pertama pada hari kerja biasa adalah 1,5 × upah sejam = 1,5 × Rp20.000 = Rp30.000.',
    },
    {
      id: 'sdm-5',
      courseId: 'sdm',
      type: 'order',
      title: 'SOP Rekrutmen & Onboarding Karyawan Baru',
      q: 'Urutkan siklus rekrutmen hingga onboarding yang benar di Divisi HRD:',
      items: [
        'Analisis kebutuhan tenaga kerja & penyusunan Job Description serta Job Specification',
        'Sourcing kandidat, seleksi administrasi, psikotes, dan wawancara kompetensi',
        'Offering letter, verifikasi dokumen, dan penandatanganan kontrak kerja',
        'Program onboarding, pengenalan SOP budaya kerja, dan evaluasi masa percobaan',
      ],
      e: 'Rekrutmen profesional berawal dari analisis kebutuhan jabatan, seleksi terstruktur, kontrak resmi, hingga onboarding dan evaluasi.',
    },
  ],

  man: [
    {
      id: 'man-1',
      courseId: 'man',
      type: 'mc',
      title: 'Menyambut Delegasi Pabrik dari Shenzhen',
      q: 'Direktur utama mitra supplier dari Tiongkok baru tiba di lobi perusahaanmu. Sapaan sopan tingkat hormat yang paling tepat adalah…',
      o: [
        'Nín hǎo! Huānyíng guānglín! (您好！欢迎光临！)',
        'Bù kèqi, zàijiàn! (不客气，再见！)',
        'Duōshao qián? (多少钱？)',
        'Wǒ bù zhīdào. (我不知道。)',
      ],
      a: 0,
      e: '"Nín hǎo" (您好) adalah bentuk hormat dari Nǐ hǎo, dan "Huānyíng guānglín" berarti selamat datang dengan penuh hormat.',
    },
    {
      id: 'man-2',
      courseId: 'man',
      type: 'mc',
      title: 'Menanyakan Harga & Negosiasi MOQ',
      q: 'Saat bernegosiasi pembelian mesin pengemasan di pameran dagang Guangzhou, kamu ingin bertanya "Berapa harganya?". Ungkapan Mandarin yang tepat adalah…',
      o: [
        'Zhège duōshao qián? (这个多少钱？)',
        'Nǐ jiào shénme míngzi? (你叫什么名字？)',
        'Xièxie nín de bāngzhù. (谢谢您的帮助。)',
        'Míngtiān jiàn. (明天见。)',
      ],
      a: 0,
      e: '"Zhège duōshao qián?" menanyakan harga suatu barang secara langsung dalam percakapan transaksi bisnis.',
    },
    {
      id: 'man-3',
      courseId: 'man',
      type: 'input',
      title: 'Konversi Jumlah Pesanan Mandarin',
      q: 'Dalam kontrak supplier tertulis jumlah barang "liǎng bǎi wǔ shí" (两百五十) unit dengan harga 40 RMB/unit. Hitung total tagihan dalam RMB (angka saja):',
      accept: ['10000'],
      placeholder: 'Contoh: 10000',
      hint: 'Liǎng bǎi wǔ shí = 250. Kalikan dengan 40 RMB.',
      e: 'Liǎng bǎi wǔ shí (两百五十) berarti 250. Total tagihan = 250 × 40 = 10.000 RMB.',
    },
    {
      id: 'man-4',
      courseId: 'man',
      type: 'mc',
      title: 'Etiket Penyerahan Kartu Nama (Míngpiàn)',
      q: 'Saat bertukar kartu nama bisnis dengan manajer asal Taiwan atau Tiongkok, etiket yang menunjukkan rasa hormat adalah…',
      o: [
        'Menyerahkan dan menerima kartu nama menggunakan kedua tangan sambil membacanya sejenak',
        'Melempar kartu nama di atas meja rapat agar cepat',
        'Langsung melipat kartu nama dan memasukkannya ke saku belakang celana',
        'Menulis catatan coretan di atas kartu nama mitra di depannya',
      ],
      a: 0,
      e: 'Dalam budaya bisnis Tionghoa, menerima kartu nama (míngpiàn 名片) dengan dua tangan dan melihatnya dengan sopan adalah bentuk penghormatan.',
    },
    {
      id: 'man-5',
      courseId: 'man',
      type: 'order',
      title: 'Alur Percakapan Bisnis Awal dengan Klien Tiongkok',
      q: 'Susun urutan percakapan bisnis formal dalam bahasa Mandarin:',
      items: [
        'Nín hǎo! Wǒ shì Yìnní gōngsī de dàibiǎo. (Sapaan hormat & perkenalan diri)',
        'Qǐngwèn zhège chǎnpǐn de jiàgé shì duōshao? (Bertanya harga produk)',
        'Kěyǐ piányi yīdiǎn ma? Wǒmen dìng yībǎi gè. (Negosiasi diskon & jumlah pesanan)',
        'Xièxie nín, hézuò yúkuài! (Terima kasih & sepakat kerja sama)',
      ],
      e: 'Alur etiket bisnis Mandarin berjalan dari salam perkenalan, penawaran harga, negosiasi volume, hingga penutup kerja sama.',
    },
  ],

  eth: [
    {
      id: 'eth-1',
      courseId: 'eth',
      type: 'mc',
      title: 'Kasus Pelanggaran Syarat Sah Kontrak',
      q: 'Sebuah perjanjian sewa kios ditandatangani oleh seorang pelajar berusia 15 tahun tanpa persetujuan orang tua/wali, disertai ancaman paksa dari pihak penyewa. Menurut Pasal 1320 KUHPerdata, status perjanjian tersebut adalah…',
      o: [
        'Dapat dibatalkan (voidable) karena tidak memenuhi syarat subjektif kecakapan dan kesepakatan bebas',
        'Sah mengikat penuh seperti putusan pengadilan',
        'Otomatis berlaku 20 tahun tanpa bisa digugat',
        'Dianggap sebagai kontrak ekspor internasional',
      ],
      a: 0,
      e: 'Kesepakatan tanpa paksaan dan kecakapan hukum adalah syarat subjektif Pasal 1320 KUHPerdata; pelanggarannya membuat kontrak dapat dimintakan pembatalan.',
    },
    {
      id: 'eth-2',
      courseId: 'eth',
      type: 'mc',
      title: 'Benturan Kepentingan Pengadaan Barang',
      q: 'Sebagai staf pengadaan, sepupumu diam-diam memiliki perusahaan CV yang ikut tender pengadaan laptop kantor dan menawarkan komisi pribadi 5% agar dimenangkan. Tindakan sesuai GCG (Good Corporate Governance) adalah…',
      o: [
        'Menolak komisi, mendeklarasikan benturan kepentingan (conflict of interest), dan menarik diri dari proses evaluasi vendor tersebut',
        'Menerima komisi secara tunai agar tidak tercatat di rekening',
        'Mengubah spesifikasi tender agar hanya CV sepupumu yang lolos',
        'Membagi komisi diam-diam dengan rekan satu divisi',
      ],
      a: 0,
      e: 'Prinsip Transparency, Accountability, dan Fairness dalam GCG mewajibkan deklarasi conflict of interest dan penolakan gratifikasi.',
    },
    {
      id: 'eth-3',
      courseId: 'eth',
      type: 'input',
      title: 'Denda Keterlambatan Kontrak Pengadaan',
      q: 'Dalam kontrak pengadaan jasa senilai Rp200.000.000 disepakati denda keterlambatan 1‰ (1 per mil = 0,1%) per hari keterlambatan. Jika vendor terlambat 6 hari kerja, hitung total denda yang dipotong (angka rupiah saja):',
      accept: ['1200000'],
      placeholder: 'Contoh: 1200000',
      hint: '200.000.000 × 0,001 × 6.',
      e: '1‰ dari Rp200.000.000 = Rp200.000/hari. Terlambat 6 hari = 6 × Rp200.000 = Rp1.200.000.',
    },
    {
      id: 'eth-4',
      courseId: 'eth',
      type: 'mc',
      title: 'Perlindungan Data Pribadi Pelanggan (UU PDP)',
      q: 'Tim marketing meminta daftar lengkap nomor KTP dan alamat rumah seluruh pelanggan dari database admin untuk dijual ke pihak ketiga tanpa persetujuan pelanggan. Sikap etis & legal yang benar adalah…',
      o: [
        'Menolak permintaan tersebut karena melanggar prinsip kerahasiaan data dan UU Perlindungan Data Pribadi',
        'Mengirim file Excel melalui grup chat umum agar cepat',
        'Menjual sebagian data saja agar tidak ketahuan',
        'Menghapus nama kolom KTP lalu tetap menjual nomor WhatsApp pribadi pelanggan',
      ],
      a: 0,
      e: 'Data pribadi pelanggan hanya boleh diproses sesuai tujuan persetujuan awal dan dilarang diperjualbelikan ke pihak ketiga tanpa dasar hukum.',
    },
    {
      id: 'eth-5',
      courseId: 'eth',
      type: 'order',
      title: 'Prosedur Penyelesaian Wanprestasi Vendor',
      q: 'Susun tahapan penyelesaian sengketa wanprestasi vendor secara proporsional & sah:',
      items: [
        'Mengumpulkan bukti kontrak, berita acara keterlambatan, dan tagihan tertulis',
        'Mengirimkan surat teguran resmi (Somasi) disertai tenggat pemenuhan prestasi',
        'Melakukan musyawarah/negosiasi atau mediasi sesuai klausul penyelesaian sengketa',
        'Menempuh arbitrase atau gugatan perdata bila mediasi gagal mencapai kesepakatan',
      ],
      e: 'Penanganan wanprestasi dimulai dari dokumentasi bukti, somasi resmi, penyelesaian damai/mediasi, hingga jalur hukum formal bila buntu.',
    },
    {
      id: 'eth-6',
      courseId: 'eth',
      type: 'mc',
      title: 'Perizinan Usaha Berbasis Risiko (OSS-RBA & NIB)',
      q: 'UMKM katering kampus yang telah berbentuk PT Perorangan ingin mengurus legalitas dasar berusaha, kepesertaan BPJS, dan izin operasional terpadu satu pintu secara daring. Dokumen identitas perizinan utama yang diterbitkan melalui portal OSS-RBA adalah…',
      o: [
        'NIB (Nomor Induk Berusaha) 13 digit beserta sertifikat standar sesuai tingkat risiko KBLI',
        'Surat keterangan lunas ujian semester dari dosen wali',
        'Kuitansi sewa stan pameran satu hari',
        'Kartu member minimarket waralaba',
      ],
      a: 0,
      e: 'Dalam sistem OSS-RBA (PP 5/2021), NIB berfungsi sebagai identitas pelaku usaha sekaligus akses perizinan berusaha berdasarkan kode KBLI.',
    },
  ],

  pri: [
    {
      id: 'pri-1',
      courseId: 'pri',
      type: 'mc',
      title: 'Menjawab Konflik Pelanggan dengan Komunikasi Asertif',
      q: 'Seorang pelanggan marah karena antrean kasir lambat saat jam makan siang dan berbicara dengan nada tinggi. Respons asertif dan empatik yang tepat adalah…',
      o: [
        'Mendengarkan tanpa memotong, mengakui ketidaknyamanan dengan tenang, lalu langsung mengarahkan ke jalur layanan cepat yang tersedia',
        'Membalas dengan nada suara lebih keras agar pelanggan diam',
        'Menyalahkan pelanggan karena datang di jam ramai',
        'Meninggalkan meja pelayanan tanpa berkata apa-apa',
      ],
      a: 0,
      e: 'Komunikasi asertif menggabungkan ketenangan, validasi empatik, dan fokus pada solusi nyata tanpa bersikap agresif ataupun pasif.',
    },
    {
      id: 'pri-2',
      courseId: 'pri',
      type: 'mc',
      title: 'Menyusun Jawaban Wawancara Kerja Metode STAR',
      q: 'Saat wawancara magang di Bank Jatim, pewawancara bertanya "Ceritakan saat kamu mengatasi tenggat tugas yang bertabrakan!". Struktur jawaban metode STAR yang lengkap mencakup…',
      o: [
        'Situation (konteks), Task (tanggung jawab), Action (langkah konkret yang diambil), dan Result (hasil terukur)',
        'Salary, Title, Allowance, dan Rest day',
        'Hanya menyebutkan kelebihan diri tanpa contoh kejadian nyata',
        'Menyalahkan anggota kelompok lain atas keterlambatan',
      ],
      a: 0,
      e: 'Metode STAR (Situation, Task, Action, Result) membuktikan kompetensi perilaku secara konkret dan terukur di hadapan rekruter.',
    },
    {
      id: 'pri-3',
      courseId: 'pri',
      type: 'input',
      title: 'Manajemen Waktu Matriks Eisenhower',
      q: 'Kamu memiliki 4 tugas: (A) Kirim laporan pajak jatuh tempo 2 jam lagi, (B) Rencana proyek bulan depan, (C) Undangan ngopi mendadak teman, (D) Scroll media sosial. Ada berapa tugas yang masuk Kuadran 1 (Penting & Mendesak) dan wajib dikerjakan pertama? (Ketik angka):',
      accept: ['1'],
      placeholder: 'Contoh: 1',
      hint: 'Hanya tugas yang mendesak sekaligus berdampak besar pada target.',
      e: 'Hanya tugas A (laporan pajak jatuh tempo 2 jam lagi) yang berada di Kuadran 1 (Urgent & Important).',
    },
    {
      id: 'pri-4',
      courseId: 'pri',
      type: 'mc',
      title: 'Standar Business Casual & Grooming Kantor',
      q: 'Untuk presentasi proposal di kantor mitra korporat di Surabaya dengan aturan busana Business Casual, pilihan penampilan yang paling tepat adalah…',
      o: [
        'Kemeja rapi atau blus berkerah, celana/rok bahan bersih, sepatu tertutup rapi, serta kebersihan diri terjaga',
        'Kaus oblong santai, celana pendek denim, dan sandal jepit',
        'Memakai topi pantai dan kacamata hitam di dalam ruang rapat',
        'Seragam olahraga lapangan setelah lari pagi',
      ],
      a: 0,
      e: 'Grooming profesional menyesuaikan konteks acara, menjaga kerapian busana, kebersihan, dan bahasa tubuh percaya diri.',
    },
    {
      id: 'pri-5',
      courseId: 'pri',
      type: 'order',
      title: 'Mengelola Kritik Konstruktif dari Atasan',
      q: 'Urutkan langkah merespons umpan balik/kritik dari atasan secara dewasa:',
      items: [
        'Menahan reaksi defensif dan menyimak poin perbaikan dengan penuh perhatian',
        'Mengajukan pertanyaan klarifikasi bila ada standar hasil yang belum jelas',
        'Mencatat poin perbaikan dan menyusun rencana aksi serta tenggat revisi',
        'Menyampaikan hasil perbaikan secara tepat waktu sebagai bukti komitmen',
      ],
      e: 'Kecerdasan emosional terlihat dari kemampuan menerima kritik tanpa defensif, mengklarifikasi, dan menindaklanjutinya dengan aksi nyata.',
    },
  ],

  mkt: [
    {
      id: 'mkt-1',
      courseId: 'mkt',
      type: 'input',
      title: 'Menghitung ROAS Kampanye UMKM Malang',
      q: 'Sebuah brand keripik tempe Malang membelanjakan iklan media sosial Rp2.500.000 dan menghasilkan omzet penjualan langsung Rp12.500.000. Hitung ROAS (Return on Ad Spend, berapa kali lipat, angka saja):',
      accept: ['5'],
      placeholder: 'Contoh: 5',
      hint: 'ROAS = Pendapatan dari Iklan ÷ Biaya Iklan.',
      e: 'ROAS = Rp12.500.000 ÷ Rp2.500.000 = 5× (setiap Rp1 iklan menghasilkan Rp5 omzet).',
    },
    {
      id: 'mkt-2',
      courseId: 'mkt',
      type: 'mc',
      title: 'Strategi STP untuk Kopi Susu Gula Aren',
      q: 'Kedai kopi dekat Kampus Polinema menargetkan mahasiswa aktif usia 18–23 tahun yang gemar bekerja kelompok hingga malam, dengan positioning "Kopi Kafein Berkualitas Harga Ramah Kantong + WiFi Cepat". Unsur P (Positioning) dalam kasus ini adalah…',
      o: [
        'Citra sebagai ruang produktif mahasiswa dengan kopi berkualitas dan harga terjangkau',
        'Lokasi pabrik biji kopi di Lampung',
        'Warna seragam kurir pengantar',
        'Nomor rekening pajak pemilik kedai',
      ],
      a: 0,
      e: 'Positioning menanamkan persepsi nilai unik produk di benak segmen target dibandingkan kompetitor.',
    },
    {
      id: 'mkt-3',
      courseId: 'mkt',
      type: 'input',
      title: 'Penetapan Harga Cost-Plus Pricing',
      q: 'Biaya produksi 1 paket hampers Lebaran adalah Rp80.000. Manajemen menetapkan markup 35% di atas biaya produksi. Berapa harga jual per paket (angka rupiah saja)?',
      accept: ['108000'],
      placeholder: 'Contoh: 108000',
      hint: '80.000 + (35% × 80.000).',
      e: 'Markup = 35% × Rp80.000 = Rp28.000. Harga jual = Rp80.000 + Rp28.000 = Rp108.000.',
    },
    {
      id: 'mkt-4',
      courseId: 'mkt',
      type: 'mc',
      title: 'Konversi Funnel Digital Marketing (AIDA)',
      q: 'Pengunjung sudah melihat iklan video (Awareness) dan mengklik link ke toko online untuk membandingkan paket (Interest/Desire), tetapi banyak yang batal checkout karena ongkir tidak jelas. Perbaikan tercepat pada tahap Action adalah…',
      o: [
        'Menampilkan estimasi ongkir transparan, promo gratis ongkir bersyarat, dan tombol checkout 1-klik',
        'Menghapus seluruh foto produk dari katalog',
        'Menaikkan biaya iklan awareness tanpa memperbaiki halaman checkout',
        'Menutup metode pembayaran transfer bank dan e-wallet',
      ],
      a: 0,
      e: 'Hambatan di tahap Action diselesaikan dengan menghilangkan friksi pada halaman pembayaran dan kejelasan biaya total.',
    },
    {
      id: 'mkt-5',
      courseId: 'mkt',
      type: 'order',
      title: 'Alur Peluncuran Produk Baru berbasis Riset',
      q: 'Susun tahapan strategi pemasaran produk baru dari hulu ke hilir:',
      items: [
        'Riset pasar dan pemetaan Segmenting, Targeting, serta Positioning (STP)',
        'Perancangan bauran pemasaran 4P (Product, Price, Place, Promotion)',
        'Uji coba pasar skala terbatas dan pengumpulan umpan balik pelanggan awal',
        'Peluncuran penuh, pemantauan KPI konversi/CAC/ROAS, dan optimasi kampanye',
      ],
      e: 'Peluncuran efektif selalu berlandaskan riset STP, perancangan 4P terpadu, uji pasar, lalu evaluasi KPI pasca-rilis.',
    },
  ],

  lap: [
    {
      id: 'lap-1',
      courseId: 'lap',
      type: 'mc',
      title: 'Penyusunan Executive Summary untuk Direksi',
      q: 'Direksi hanya punya waktu 5 menit sebelum rapat pemegang saham untuk membaca laporan kinerja penjualan tahunan setebal 45 halaman. Bagian yang harus langsung memuat intisari temuan, angka kunci, dan rekomendasi keputusan adalah…',
      o: [
        'Executive Summary di bagian paling awal laporan',
        'Daftar pustaka di halaman paling belakang',
        'Lampiran foto dokumentasi acara kantor',
        'Catatan kaki font kecil di halaman 38',
      ],
      a: 0,
      e: 'Executive Summary ditulis ringkas di awal agar pengambil keputusan memahami kesimpulan dan rekomendasi tanpa harus membaca seluruh isi terlebih dahulu.',
    },
    {
      id: 'lap-2',
      courseId: 'lap',
      type: 'input',
      title: 'Analisis Pertumbuhan Penjualan Kuartalan',
      q: 'Omzet cabang Malang pada Q1 sebesar Rp400.000.000 dan meningkat menjadi Rp500.000.000 pada Q2. Hitung persentase pertumbuhan (growth %) penjualan Q2 terhadap Q1 (angka saja, tanpa tanda %):',
      accept: ['25'],
      placeholder: 'Contoh: 25',
      hint: '[(500.000.000 − 400.000.000) ÷ 400.000.000] × 100.',
      e: 'Kenaikan = Rp100.000.000. Growth = (100.000.000 ÷ 400.000.000) × 100% = 25%.',
    },
    {
      id: 'lap-3',
      courseId: 'lap',
      type: 'mc',
      title: 'Memilih Grafik yang Tepat untuk Tren Bulanan',
      q: 'Dalam Laporan Bisnis tahunan, kamu ingin menunjukkan naik-turunnya omzet perusahaan dari Januari hingga Desember selama 12 bulan berturut-turut. Visualisasi paling akurat adalah…',
      o: [
        'Line Chart (Grafik Garis)',
        'Pie Chart 12 irisan kecil tanpa persentase',
        'Paragraf teks panjang tanpa tabel maupun grafik',
        'Diagram Venn 3 lingkaran',
      ],
      a: 0,
      e: 'Line Chart sangat efektif memperlihatkan tren perubahan data deret waktu (time-series) secara cepat dan jelas.',
    },
    {
      id: 'lap-4',
      courseId: 'lap',
      type: 'mc',
      title: 'Penggunaan Kalimat Aktif & Objektif dalam Laporan',
      q: 'Manakah kalimat penulisan temuan Laporan Bisnis yang paling objektif, terukur, dan bebas opini emosional?',
      o: [
        'Biaya lembur divisi logistik meningkat 18,4% pada Oktober akibat lonjakan pesanan akhir kuartal.',
        'Divisi logistik sangat boros dan bekerja lambat sekali bulan kemarin!',
        'Kayaknya sih biayanya agak naik dikit gara-gara macet.',
        'Semua karyawan gudang tidak disiplin dalam bekerja.',
      ],
      a: 0,
      e: 'Laporan bisnis harus berbasis fakta, menyajikan angka terukur (18,4%), menyebut periode jelas, dan menghindari kata sifat emosional.',
    },
    {
      id: 'lap-5',
      courseId: 'lap',
      type: 'order',
      title: 'Sistematika Laporan Bisnis Formal',
      q: 'Susun struktur baku Laporan Bisnis analitis dari awal hingga akhir:',
      items: [
        'Halaman Judul, Surat Pengantar, dan Executive Summary',
        'Pendahuluan (Latar belakang, rumusan masalah, tujuan, dan metodologi data)',
        'Pembahasan & Analisis Data (Tabel, grafik, serta temuan utama)',
        'Kesimpulan, Rekomendasi Tindak Lanjut, dan Lampiran Pendukung',
      ],
      e: 'Sistematika ini memudahkan pembaca eksekutif dari ringkasan cepat menuju rincian metodologi, analisis data, dan rekomendasi.',
    },
    {
      id: 'lap-6',
      courseId: 'lap',
      type: 'mc',
      title: 'Prinsip Piramida Minto & Tata Naskah Dinas',
      q: 'Saat menyusun laporan manajerial untuk Direktur Politeknik/Korporasi dengan metode Piramida Minto (Deduktif), di mana gagasan utama dan rekomendasi strategis wajib diletakkan?',
      o: [
        'Di awal paragraf pembuka / Executive Summary lalu diikuti alasan pendukung dan bukti data rinci',
        'Disembunyikan di halaman lampiran terakhir agar pembaca penasaran',
        'Di dalam catatan kaki halaman tengah tanpa judul bab',
        'Di bagian daftar pustaka setelah ucapan terima kasih',
      ],
      a: 0,
      e: 'Struktur Piramida Minto menempatkan simpulan/rekomendasi utama di bagian atas (BLUF: Bottom Line Up Front) agar pimpinan cepat menangkap inti keputusan.',
    },
  ],

  web: [
    {
      id: 'web-1',
      courseId: 'web',
      type: 'input',
      title: 'Query SQL Pengambilan Data Pelanggan Aktif',
      q: 'Lengkapi perintah SQL untuk menampilkan kolom nama dan kota dari tabel "pelanggan" yang statusnya aktif:\n_____ nama, kota FROM pelanggan WHERE status = "aktif";',
      accept: ['select'],
      placeholder: 'Ketik kata kunci SQL...',
      hint: 'Perintah SQL dasar untuk membaca data (6 huruf).',
      e: 'SELECT digunakan untuk mengambil kolom tertentu dari tabel database relasional.',
    },
    {
      id: 'web-2',
      courseId: 'web',
      type: 'mc',
      title: 'Desain Relasi Primary Key & Foreign Key',
      q: 'Sistem kasir web memiliki tabel "produk" (kolom id_produk sebagai Primary Key) dan tabel "detail_transaksi" yang merujuk ke id_produk. Kolom id_produk pada tabel "detail_transaksi" berperan sebagai…',
      o: [
        'Foreign Key yang menjaga integritas referensial antar tabel',
        'File CSS tampilan halaman checkout',
        'Password admin database',
        'Tag HTML paragraf',
      ],
      a: 0,
      e: 'Foreign Key menghubungkan baris anak ke Primary Key tabel induk agar tidak ada transaksi mengacu pada produk yang tidak ada.',
    },
    {
      id: 'web-3',
      courseId: 'web',
      type: 'mc',
      title: 'Pencegahan SQL Injection di Form Login/Pencarian',
      q: 'Seorang mahasiswa membuat form pencarian produk di website toko buku. Cara paling aman menyusun query database agar terhindar dari SQL Injection adalah…',
      o: [
        'Menggunakan Prepared Statements / Parameterized Query',
        'Menggabungkan langsung input user dengan operator + ke string SQL',
        'Mematikan validasi input di server',
        'Menyimpan seluruh password dalam teks biasa di tabel HTML',
      ],
      a: 0,
      e: 'Prepared Statements memisahkan struktur perintah SQL dari nilai parameter input pengguna sehingga karakter injeksi tidak dieksekusi sebagai perintah SQL.',
    },
    {
      id: 'web-4',
      courseId: 'web',
      type: 'input',
      title: 'Query SQL Menghitung Jumlah Baris',
      q: 'Lengkapi fungsi agregasi SQL untuk menghitung total jumlah transaksi pada tabel "penjualan":\nSELECT _____(*) AS total_trx FROM penjualan;',
      accept: ['count'],
      placeholder: 'Ketik fungsi agregasi SQL...',
      hint: 'Fungsi agregasi 5 huruf untuk menghitung jumlah baris.',
      e: 'COUNT(*) menghitung total baris data yang ada di tabel penjualan.',
    },
    {
      id: 'web-5',
      courseId: 'web',
      type: 'order',
      title: 'Alur Publikasi Website Database ke Produksi',
      q: 'Susun tahapan publikasi (deployment) aplikasi web katalog berbasis database:',
      items: [
        'Perancangan ERD ternormalisasi (1NF–3NF) dan skema tabel database',
        'Pengembangan antarmuka HTML/CSS/JS serta koneksi backend parameterized query',
        'Pengujian fungsional, responsivitas, dan keamanan input pada server staging',
        'Konfigurasi domain, sertifikat HTTPS, dan publikasi ke hosting produksi',
      ],
      e: 'Publikasi web database menuntut desain skema bersih, implementasi aman, pengujian menyeluruh, dan konfigurasi HTTPS saat tayang.',
    },
  ],

  tax: [
    {
      id: 'tax-1',
      courseId: 'tax',
      type: 'input',
      title: 'Hitung PPN 12% dengan DPP Nilai Lain (11/12)',
      q: 'PT Sinar Malang (PKP) menjual perlengkapan kantor umum non-barang mewah seharga Rp24.000.000 (belum termasuk PPN). Sesuai ketentuan PPN 12% dengan DPP Nilai Lain = 11/12 dari harga jual, hitung PPN terutang (angka rupiah saja):',
      accept: ['2640000'],
      placeholder: 'Contoh: 2640000',
      hint: 'DPP Nilai Lain = (11/12) × 24.000.000 = 22.000.000, lalu kali 12%.',
      e: 'DPP Nilai Lain = 11/12 × Rp24.000.000 = Rp22.000.000. PPN 12% = 12% × Rp22.000.000 = Rp2.640.000 (tarif efektif 11%).',
    },
    {
      id: 'tax-2',
      courseId: 'tax',
      type: 'input',
      title: 'Hitung PPh Pasal 21 Bulanan Skema TER',
      q: 'Raka berstatus TK/0 (TER Kategori A) menerima penghasilan bruto bulanan sebesar Rp8.000.000 pada bulan Maret. Jika tarif efektif rata-rata (TER A) untuk lapisan penghasilan tersebut adalah 1,5%, berapa PPh 21 yang dipotong perusahaan bulan Maret (angka rupiah saja)?',
      accept: ['120000'],
      placeholder: 'Contoh: 120000',
      hint: 'PPh 21 masa Januari–November = Penghasilan Bruto × Tarif TER (%).',
      e: 'Dengan skema TER (PP 58/2023), PPh 21 masa Maret = Rp8.000.000 × 1,5% = Rp120.000.',
    },
    {
      id: 'tax-3',
      courseId: 'tax',
      type: 'input',
      title: 'Pemotongan PPh Pasal 23 Jasa Manajemen/Konsultan',
      q: 'Perusahaan membayar jasa konsultan manajemen kepada CV Mitra Pajak (ber-NPWP) sebesar Rp15.000.000. Hitung PPh Pasal 23 (tarif 2%) yang wajib dipotong (angka rupiah saja):',
      accept: ['300000'],
      placeholder: 'Contoh: 300000',
      hint: '2% × Rp15.000.000.',
      e: 'Jasa konsultan/manajemen dikenai PPh Pasal 23 sebesar 2% × Rp15.000.000 = Rp300.000.',
    },
    {
      id: 'tax-4',
      courseId: 'tax',
      type: 'mc',
      title: 'Pelaporan PPh Final UMKM 0,5% (PP 55/2022)',
      q: 'Seorang pengusaha konveksi orang pribadi memiliki omzet bruto kumulatif Rp380.000.000 dalam setahun berjalan (di bawah batas omzet bebas pajak Rp500.000.000/tahun untuk WP OP UMKM). Kewajiban PPh Final 0,5%-nya adalah…',
      o: [
        'Rp0 (tidak dikenai PPh Final karena omzet kumulatif belum melampaui Rp500 juta setahun), namun tetap wajib lapor SPT Tahunan',
        'Wajib langsung bayar 12% dari seluruh modal usaha',
        'Dibebaskan dari kewajiban memiliki NPWP maupun lapor SPT selamanya',
        'Dikenai denda otomatis 50% setiap bulan',
      ],
      a: 0,
      e: 'WP Orang Pribadi UMKM mendapat fasilitas bagian peredaran bruto tidak kena pajak hingga Rp500.000.000 per tahun pajak sesuai UU HPP & PP 55/2022.',
    },
    {
      id: 'tax-5',
      courseId: 'tax',
      type: 'order',
      title: 'Siklus Administrasi Pemotongan hingga Pelaporan Pajak Masa',
      q: 'Urutkan siklus kerja staf administrasi pajak perusahaan tiap bulan:',
      items: [
        'Mengumpulkan bukti transaksi, faktur, dan rekap gaji bruto karyawan/vendor',
        'Menghitung pajak terutang (TER PPh 21, PPh 23, PPN Keluaran–Masukan) & menerbitkan e-Bupot/e-Faktur',
        'Membuat kode billing dan menyetor pajak melalui bank/pos persepsi sebelum jatuh tempo',
        'Melaporkan SPT Masa elektronik melalui portal DJP/Coretax dan mengarsipkan BPE',
      ],
      e: 'Kepatuhan pajak masa mengikuti alur: kumpul dokumen → hitung & terbitkan bukti potong/faktur → setor via billing → lapor SPT Masa & arsip BPE.',
    },
    {
      id: 'tax-6',
      courseId: 'tax',
      type: 'mc',
      title: 'Integrasi NIK-NPWP & e-Bupot Unifikasi di Coretax',
      q: 'Seorang staf administrasi pajak membayar honorarium jasa konsultan perorangan yang membawa KTP ber-NIK 16 digit (sudah dipadankan di sistem DJP/Coretax) tanpa kartu NPWP lama. Pengakuan identitas pajak dan pemotongan PPh yang benar adalah…',
      o: [
        'NIK 16 digit yang sudah valid/padan berlaku resmi sebagai NPWP sehingga tarif pemotongan normal tanpa penalti non-NPWP dan diterbitkan Bukti Potong Unifikasi',
        'Langsung dianggap tidak ber-NPWP dan dikenai penalti tarif ganda seumur hidup',
        'Honorarium tidak boleh dibayar sama sekali secara hukum',
        'Wajib memakai NIK milik bagian keuangan perusahaan',
      ],
      a: 0,
      e: 'Implementasi UU HPP dan Coretax DJP mengintegrasikan NIK 16 digit sebagai NPWP Orang Pribadi penduduk Indonesia beserta penerbitan bukti potong digital terintegrasi.',
    },
  ],

  evt: [
    {
      id: 'evt-1',
      courseId: 'evt',
      type: 'input',
      title: 'Break-Even Point (BEP) Seminar Bisnis Polinema',
      q: 'HIMA Adbis menggelar seminar nasional dengan biaya tetap (sewa gedung, pembicara, panggung) Rp9.000.000, biaya variabel konsumsi & sertifikat Rp25.000/peserta, dan harga tiket Rp85.000. Hitung minimal tiket terjual untuk BEP (angka saja):',
      accept: ['150'],
      placeholder: 'Contoh: 150',
      hint: 'BEP Unit = Biaya Tetap ÷ (Harga Tiket − Biaya Variabel).',
      e: 'Margin kontribusi = Rp85.000 − Rp25.000 = Rp60.000/tiket. BEP = Rp9.000.000 ÷ Rp60.000 = 150 peserta.',
    },
    {
      id: 'evt-2',
      courseId: 'evt',
      type: 'mc',
      title: 'Rencana Mitigasi Risiko Cuaca (Contingency Plan)',
      q: 'Kamu menjadi Ketua Pelaksana Festival UMKM di lapangan terbuka, namun prakiraan BMKG memprediksi hujan deras 2 hari sebelum acara. Keputusan manajemen risiko yang paling profesional adalah…',
      o: [
        'Mengaktifkan Plan B: menyewa tenda roder/kanopi rapat, mengamankan instalasi listrik anti-air, atau memindahkan ke aula cadangan',
        'Membiarkan peralatan audio tanpa penutup sambil berharap cuaca cerah',
        'Membatalkan acara sepihak 1 jam sebelum pembukaan tanpa mengabari tenant',
        'Mematikan seluruh kontak panitia agar tidak ditanya sponsor',
      ],
      a: 0,
      e: 'Event manager wajib menyiapkan contingency plan teknis (Plan B lokasi/tenda & proteksi kelistrikan) sebelum hari-H.',
    },
    {
      id: 'evt-3',
      courseId: 'evt',
      type: 'input',
      title: 'Evaluasi Efisiensi Anggaran (Variance RAB)',
      q: 'RAB seksi dekorasi & publikasi ditetapkan Rp6.000.000. Setelah acara selesai, total kuitansi realisasi belanja hanya Rp5.100.000. Berapa persen penghematan (efisiensi) terhadap RAB? (Angka saja, tanpa tanda %):',
      accept: ['15'],
      placeholder: 'Contoh: 15',
      hint: '[(6.000.000 − 5.100.000) ÷ 6.000.000] × 100.',
      e: 'Selisih hemat = Rp900.000. Persentase efisiensi = (900.000 ÷ 6.000.000) × 100% = 15%.',
    },
    {
      id: 'evt-4',
      courseId: 'evt',
      type: 'mc',
      title: 'Fungsi Technical Meeting bagi Tenant Expo',
      q: 'Sebelum pameran bisnis berlangsung, panitia mengundang seluruh UMKM tenant untuk Technical Meeting. Tujuan utamanya adalah…',
      o: [
        'Menyelaraskan jadwal loading-in, denah booth, daya listrik, aturan keamanan, dan alur komplain selama acara',
        'Membagi honor pribadi panitia sebelum acara dimulai',
        'Mengganti seluruh susunan pembicara utama tanpa alasan',
        'Menghapus kewajiban menjaga kebersihan booth',
      ],
      a: 0,
      e: 'Technical meeting memastikan seluruh pihak memahami aturan teknis lapangan (rundown loading, watt listrik, dan titik koordinasi) agar hari-H lancar.',
    },
    {
      id: 'evt-5',
      courseId: 'evt',
      type: 'order',
      title: 'Siklus Manajemen Event Profesional (5 Tahap)',
      q: 'Urutkan siklus pengelolaan event dari konsep hingga pasca-acara:',
      items: [
        'Research & Design: penetapan konsep, audiens target, anggaran awal (RAB), dan proposal sponsor',
        'Planning: pembentukan panitia, kontrak vendor, perizinan tempat, dan penyusunan rundown',
        'Marketing & Registration: promosi publik, penjualan tiket, dan konfirmasi peserta/tenant',
        'Execution & Evaluation: operasional hari-H, pembubaran logistik (loading-out), dan penyusunan LPJ',
      ],
      e: 'Manajemen event mengikuti alur terstruktur: Riset/Konsep → Perencanaan & Kontrak → Promosi → Eksekusi Hari-H & LPJ.',
    },
  ],

  civ: [
    {
      id: 'civ-1',
      courseId: 'civ',
      type: 'mc',
      title: 'Pengambilan Keputusan Musyawarah yang Adil',
      q: 'Dalam rapat koperasi mahasiswa terjadi perbedaan tajam mengenai besaran iuran anggota baru. Keputusan yang paling mencerminkan nilai demokrasi Pancasila Sila ke-4 adalah…',
      o: [
        'Bermusyawarah terbuka mendengarkan aspirasi anggota, menimbang kemampuan ekonomi bersama, dan menyepakati mufakat dengan penuh tanggung jawab',
        'Ketua langsung memaksakan angka iuran sepihak tanpa rapat',
        'Kelompok minoritas diusir dari ruangan rapat',
        'Menghapus seluruh aturan transparansi keuangan koperasi',
      ],
      a: 0,
      e: 'Sila ke-4 Pancasila menekankan hikmat kebijaksanaan dalam permusyawaratan/perwakilan yang menghormati suara anggota dan tanggung jawab bersama.',
    },
    {
      id: 'civ-2',
      courseId: 'civ',
      type: 'mc',
      title: 'Kepatuhan Pajak sebagai Bela Negara Non-Militer',
      q: 'Sebagai calon profesional administrasi bisnis, bentuk nyata kesadaran bela negara dan tanggung jawab kewarganegaraan di bidang ekonomi adalah…',
      o: [
        'Menjalankan usaha jujur, tertib mencatat pembukuan, membayar pajak tepat waktu, dan mendukung produk UMKM dalam negeri',
        'Menghindari pelaporan omzet usaha agar tidak tercatat negara',
        'Membeli dan menjual barang selundupan ilegal',
        'Menolak seluruh perizinan usaha resmi (NIB/OSS)',
      ],
      a: 0,
      e: 'Kepatuhan hukum usaha, transparansi pajak untuk pembangunan publik, dan penguatan UMKM lokal merupakan kontribusi nyata bela negara ekonomi.',
    },
    {
      id: 'civ-3',
      courseId: 'civ',
      type: 'mc',
      title: 'Keadilan Sosial & Aksesibilitas Pelanggan Disabilitas',
      q: 'Sebuah gedung pelayanan publik dan bisnis baru merancang jalur ramp kursi roda, loket ramah lansia, dan papan informasi kontras tinggi. Kebijakan ini sejalan dengan…',
      o: [
        'Pemenuhan hak asasi warga negara dan Sila ke-5 Keadilan Sosial bagi Seluruh Rakyat Indonesia',
        'Diskriminasi layanan berdasarkan status ekonomi',
        'Pengabaian standar keselamatan bangunan',
        'Pembatasan akses hanya bagi staf internal',
      ],
      a: 0,
      e: 'Aksesibilitas layanan tanpa diskriminasi mewujudkan prinsip persamaan kedudukan warga negara dan keadilan sosial.',
    },
    {
      id: 'civ-4',
      courseId: 'civ',
      type: 'mc',
      title: 'Etika Digital Warga Negara di Ruang Siber',
      q: 'Beredar tangkapan layar hoaks tentang penutupan mendadak sebuah bank lokal di grup WhatsApp mahasiswa. Sikap kewarganegaraan digital yang bijak adalah…',
      o: [
        'Tidak langsung meneruskan pesan, memeriksa pengumuman resmi OJK/bank terkait, dan mengedukasi grup secara santun',
        'Langsung menyebarkan ke seluruh media sosial agar viral',
        'Menambahkan narasi provokatif tanpa verifikasi sumber',
        'Menarik seluruh dana teman tanpa memeriksa fakta',
      ],
      a: 0,
      e: 'Literasi digital kewarganegaraan mewajibkan verifikasi informasi ke otoritas resmi sebelum menyebarkan kabar yang berdampak pada stabilitas publik.',
    },
    {
      id: 'civ-5',
      courseId: 'civ',
      type: 'order',
      title: 'Tata Kelola Pelayanan Publik yang Transparan',
      q: 'Susun alur pelayanan perizinan berusaha berbasis tata kelola pemerintahan yang baik (Good Governance):',
      items: [
        'Publikasi standar layanan, syarat dokumen, biaya resmi, dan SLA waktu secara terbuka',
        'Pendaftaran digital terpadu (seperti OSS/NIB) tanpa pungutan liar',
        'Verifikasi objektif sesuai peraturan perundang-undangan yang berlaku',
        'Penerbitan izin tepat waktu disertai kanal pengaduan publik yang akuntabel',
      ],
      e: 'Pelayanan publik modern bertumpu pada transparansi informasi, digitalisasi antri-pungli, verifikasi objektif, dan akuntabilitas.',
    },
  ],

  rit: [
    {
      id: 'rit-1',
      courseId: 'rit',
      type: 'input',
      title: 'Hitung Gross Margin (%) Produk Toko',
      q: 'Sebuah gerai minimarket membeli 1 karton teh kemasan seharga modal (COGS) Rp160.000 dan menjualnya dengan total pendapatan Rp200.000. Hitung Gross Margin (%) gerai tersebut (angka saja, tanpa tanda %):',
      accept: ['20'],
      placeholder: 'Contoh: 20',
      hint: 'Gross Margin = [(Penjualan − COGS) ÷ Penjualan] × 100%.',
      e: 'Laba kotor = Rp200.000 − Rp160.000 = Rp40.000. Gross Margin = (40.000 ÷ 200.000) × 100% = 20%.',
    },
    {
      id: 'rit-2',
      courseId: 'rit',
      type: 'input',
      title: 'Hitung Inventory Turnover (Perputaran Stok)',
      q: 'Selama setahun, total HPP (COGS) gerai alat tulis sebesar Rp720.000.000 dengan nilai rata-rata persediaan di rak & gudang Rp90.000.000. Hitung Inventory Turnover (berapa kali per tahun, angka saja):',
      accept: ['8'],
      placeholder: 'Contoh: 8',
      hint: 'Inventory Turnover = COGS ÷ Rata-rata Persediaan.',
      e: 'Inventory Turnover = Rp720.000.000 ÷ Rp90.000.000 = 8 kali per tahun.',
    },
    {
      id: 'rit-3',
      courseId: 'rit',
      type: 'mc',
      title: 'Penerapan FEFO di Rak Susu & Roti',
      q: 'Staf gudang baru menerima kiriman susu UHT batch baru dengan masa kedaluwarsa 9 bulan lagi, sementara di rak depan masih tersisa batch lama yang kedaluwarsa 2 bulan lagi. Penataan yang benar adalah…',
      o: [
        'Menerapkan FEFO (First Expired, First Out): menempatkan batch yang kedaluwarsa lebih cepat di baris depan agar terjual lebih dulu',
        'Menaruh batch baru di depan dan mendorong batch lama ke belakang hingga kedaluwarsa',
        'Mencampur semua botol tanpa memeriksa tanggal kedaluwarsa',
        'Menurunkan suhu ruang toko menjadi panas',
      ],
      a: 0,
      e: 'Produk makanan & minuman wajib memakai FEFO agar risiko barang kedaluwarsa (shrinkage/waste) di rak bisa ditekan.',
    },
    {
      id: 'rit-4',
      courseId: 'rit',
      type: 'mc',
      title: 'Penanganan Shrinkage & Selisih Stock Opname',
      q: 'Saat stock opname bulanan ditemukan selisih hilang sebesar 2,8% pada kategori kosmetik ukuran saku. Langkah pencegahan (Loss Prevention) ritel yang paling efektif adalah…',
      o: [
        'Menempatkan kategori rawan di dekat meja kasir/CCTV, memakai tag keamanan, dan mengaudit pencatatan penerimaan barang',
        'Berhenti menjual semua produk di toko',
        'Menuduh pelanggan secara sembarangan tanpa bukti',
        'Tidak lagi melakukan stock opname agar selisih tidak terlihat',
      ],
      a: 0,
      e: 'Loss prevention menggabungkan penempatan rak strategis, kontrol akses/CCTV, serta audit administrasi keluar-masuk barang.',
    },
    {
      id: 'rit-5',
      courseId: 'rit',
      type: 'order',
      title: 'SOP Siklus Barang Masuk hingga Penjualan Ritel',
      q: 'Urutkan proses operasional barang dagang di toko ritel modern:',
      items: [
        'Pemesanan ulang (PO) berdasarkan analisis reorder point dan tren penjualan',
        'Penerimaan barang di gudang: cek kuantitas, kualitas, dan tanggal kedaluwarsa',
        'Pelabelan harga/barcode dan penataan di rak sesuai planogram serta prinsip FEFO/FIFO',
        'Transaksi di Point of Sale (POS) yang otomatis memotong stok dan memperbarui laporan',
      ],
      e: 'Siklus ritel rapi menjaga ketersediaan stok (anti out-of-stock), akurasi sistem POS, dan kesegaran barang pajangan.',
    },
  ],

  capstone: [
    {
      id: 'cap-1',
      courseId: 'capstone',
      type: 'mc',
      title: 'Kasus Terpadu: Ritel, Pajak & Hukum Bisnis',
      q: 'Perusahaan ritelmu menandatangani kontrak jasa konsultan sistem kasir sebesar Rp20.000.000 dengan vendor ber-NPWP, sekaligus menjual perlengkapan toko Rp12.000.000 (PKP, sebelum pajak). Kombinasi kewajiban administrasi yang tepat adalah…',
      o: [
        'Memotong PPh 23 sebesar 2% (Rp400.000) atas jasa konsultan, mengenakan PPN 12% DPP 11/12 atas penjualan barang, dan memastikan kontrak sah sesuai Pasal 1320 KUHPerdata',
        'Tidak perlu memungut PPN maupun membuat kontrak tertulis',
        'Memotong PPh 23 sebesar 30% atas jasa konsultan',
        'Menggunakan perjanjian lisan tanpa bukti potong',
      ],
      a: 0,
      e: 'Integrasi lintas matkul: jasa konsultan kena PPh 23 (2%), barang umum PKP kena PPN 12% DPP Nilai Lain 11/12, dan kontrak mematuhi Pasal 1320 KUHPerdata.',
    },
    {
      id: 'cap-2',
      courseId: 'capstone',
      type: 'input',
      title: 'Kasus Terpadu: Event, Pemasaran & Laporan Bisnis',
      q: 'Dalam pameran produk lokal, biaya tetap Rp12.000.000, biaya variabel Rp30.000/pengunjung, dan harga tiket Rp90.000. Hitung minimal tiket terjual agar tercapai BEP (angka saja):',
      accept: ['200'],
      placeholder: 'Contoh: 200',
      hint: '12.000.000 ÷ (90.000 − 30.000).',
      e: 'Margin per tiket = Rp60.000. BEP = Rp12.000.000 ÷ Rp60.000 = 200 tiket.',
    },
    {
      id: 'cap-3',
      courseId: 'capstone',
      type: 'input',
      title: 'Kasus Terpadu: Database & Inventori Ritel',
      q: 'Untuk menarik daftar nama produk yang stoknya kritis (< 5 unit) dari tabel "produk", lengkapi perintah SQL:\n_____ nama_produk, stok FROM produk WHERE stok < 5;',
      accept: ['select'],
      placeholder: 'Ketik perintah SQL...',
      hint: 'Perintah SQL untuk menampilkan data.',
      e: 'SELECT menarik kolom spesifik dari tabel database untuk pelaporan stok kritis.',
    },
    {
      id: 'cap-4',
      courseId: 'capstone',
      type: 'mc',
      title: 'Kasus Terpadu: Komunikasi Global & Etika Bisnis',
      q: 'Investor luar negeri menemukan 3 produk mendekati masa kedaluwarsa saat meninjau toko ritel perusahaanmu. Tindakan pimpinan operasional yang tepat adalah…',
      o: [
        'Mengakui fakta secara transparan, langsung menarik produk sesuai SOP FEFO, dan menyampaikan komitmen perbaikan dalam bahasa Inggris bisnis yang sopan',
        'Menyalahkan staf gudang di depan tamu dan menyembunyikan produk',
        'Menghapus tanggal kedaluwarsa pada kemasan dengan alkohol',
        'Mengabaikan temuan investor',
      ],
      a: 0,
      e: 'Integritas etika bisnis, disiplin SOP FEFO, dan komunikasi profesional menjaga kredibilitas perusahaan di mata investor.',
    },
    {
      id: 'cap-5',
      courseId: 'capstone',
      type: 'order',
      title: 'Kasus Terpadu: Tata Kelola Proyek D3 Adbis',
      q: 'Susun alur manajemen proyek lintas fungsi sejak perencanaan hingga pertanggungjawaban ke direksi:',
      items: [
        'Menyusun Job Description tim (SDM) dan memastikan kontrak legal memenuhi Pasal 1320 KUHPerdata',
        'Merancang strategi STP, RAB proyek, dan struktur database pencatatan transaksi',
        'Menjalankan operasional harian dengan komunikasi asertif, etika layanan, dan SOP ritel/event',
        'Menyusun Laporan Bisnis dengan Executive Summary di awal serta pelaporan pajak & LPJ akurat',
      ],
      e: 'Kompetensi lulusan D3 Administrasi Bisnis Polinema memadukan SDM & Legal → Pemasaran, Anggaran & Sistem → Eksekusi Layanan → Pelaporan & Pajak.',
    },
  ],
};

export function toPublicCaseQuestion(q: CaseQuestion): PublicCaseQuestion {
  const pub: PublicCaseQuestion = {
    id: q.id,
    courseId: q.courseId,
    type: q.type,
    title: q.title,
    q: q.q,
  };
  if (q.o) pub.o = q.o.slice();
  if (q.items) pub.items = q.items.slice();
  if (q.placeholder) pub.placeholder = q.placeholder;
  if (q.hint) pub.hint = q.hint;
  return pub;
}

export function evaluateCaseAnswer(
  q: CaseQuestion,
  rawAnswer: unknown,
): { correct: boolean; correctDisplay: string } {
  if (q.type === 'mc') {
    const picked = typeof rawAnswer === 'number' ? rawAnswer : Number(rawAnswer);
    const ansIdx = q.a ?? 0;
    const correctDisplay = q.o && q.o[ansIdx] ? q.o[ansIdx] : String(ansIdx);
    return { correct: Number.isInteger(picked) && picked === ansIdx, correctDisplay };
  }
  if (q.type === 'input') {
    const txt = typeof rawAnswer === 'string' || typeof rawAnswer === 'number' ? String(rawAnswer) : '';
    const accepts = q.accept || [];
    const ok = txt.trim().length > 0 && accepts.some((acc) => sameAnswer(txt, acc));
    return { correct: ok, correctDisplay: accepts[0] || '' };
  }
  const items = q.items || [];
  const correctDisplay = items.map((s, idx) => `${idx + 1}. ${s}`).join(' → ');
  if (!Array.isArray(rawAnswer) || rawAnswer.length !== items.length) {
    return { correct: false, correctDisplay };
  }
  const ok = rawAnswer.every((val, idx) => Number(val) === idx);
  return { correct: ok, correctDisplay };
}
