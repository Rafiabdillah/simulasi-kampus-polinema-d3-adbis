/**
 * Polinema Campus Story, Living Routine & Cross-System Correlation Engine.
 * Menghubungkan cerita 5 Bab, pilihan berdampak nyata, 6 tokoh utama Polinema,
 * ritme harian/cuaca kampus, matriks 8 korelasi lintas sistem, jurnal kehidupan
 * mahasiswa, dan ending karier personal saat Wisuda.
 */

import type { ChapterId } from './campaignFlow.ts';

export type StoryCastId =
  | 'pak_joko'
  | 'pak_arif'
  | 'bu_nadia'
  | 'mas_bagas'
  | 'rina_loyal'
  | 'bu_siti';

export interface StoryCastMember {
  id: StoryCastId;
  name: string;
  role: string;
  location: string;
  courseIds: string[];
  accentHex: string;
  personality: string;
  bondPerk: string;
  worldTarget: 'gerbang' | 'tax' | 'bizhub' | 'pasar' | 'evt' | 'kantin';
}

export interface StoryChoiceEffect {
  moneyDelta: number;
  repDelta: number;
  energyDelta: number;
  affinityBoosts: Partial<Record<StoryCastId, number>>;
  journalNote: string;
}

export interface StoryChoiceOption {
  id: string;
  label: string;
  shortTag: string;
  consequenceText: string;
  effect: StoryChoiceEffect;
}

export interface ChapterStoryBeat {
  chapterId: ChapterId;
  setting: string;
  sceneTitle: string;
  narrative: string;
  highlightQuote: string;
  speakerId: StoryCastId;
  options: [StoryChoiceOption, StoryChoiceOption];
}

export interface CampusLifePulseInput {
  todIdx: number; // 0=Pagi, 1=Siang, 2=Sore, 3=Malam
  weather: string; // 'cerah' | 'berawan' | 'hujan'
  week: number;
  energy: number;
  money: number;
  ipk: number;
  hasVenture: boolean;
  kosTier: number;
}

export interface CampusLifePulse {
  timeLabel: string;
  moodTitle: string;
  moodSummary: string;
  demandMul: number;
  studyBonusPct: number;
  restBonus: number;
  weatherTip: string;
  urgentAlert: string | null;
}

export interface CorrelationEvaluationInput {
  energy: number;
  ipk: number;
  totalStars: number;
  taxStars: number;
  mktStars: number;
  ritStars: number;
  sdmStars: number;
  lapStars: number;
  gasingSolvedTotal: number;
  hasVenture: boolean;
  ventureSalesCount: number;
  ventureRevenue: number;
  questsDoneCount: number;
  kosTier: number;
  bizhubTier: number;
  weather: string;
  todIdx: number;
  npcAffinity: Record<string, number>;
  storyChoicesCount: number;
}

export interface CorrelationLinkStatus {
  id: string;
  title: string;
  pairLabel: string;
  status: 'active' | 'growing' | 'attention';
  statusLabel: string;
  liveMetric: string;
  effectDesc: string;
  ctaLabel: string;
  ctaAction: 'kantin' | 'gasing' | 'bizhub' | 'class' | 'relasi' | 'kos' | 'quests' | 'story';
}

export interface CampusEndingResult {
  id: 'legenda_polinema' | 'juragan_kampus' | 'akademisi_teladan' | 'penggerak_komunitas' | 'pejuang_mandiri';
  title: string;
  subtitle: string;
  epilogue: string;
  score: number;
  highlights: string[];
}

export const STORY_CAST: StoryCastMember[] = [
  {
    id: 'pak_joko',
    name: 'Pak Joko',
    role: 'Satpam Senior Gerbang Suhat',
    location: 'Gerbang Utama Jl. Soekarno-Hatta',
    courseIds: ['civ', 'eth'],
    accentHex: '#132a52',
    personality: 'Hangat, disiplin, hafal hampir semua wajah mahasiswa baru.',
    bondPerk: 'Panduan cepat & tips hemat saat masuk kampus pagi.',
    worldTarget: 'gerbang',
  },
  {
    id: 'pak_arif',
    name: 'Pak Arif W.',
    role: 'Dosen & Auditor Keuangan Polinema',
    location: 'Gedung Pajak & Lab AE.202',
    courseIds: ['tax', 'lap', 'web'],
    accentHex: '#0e8f9c',
    personality: 'Teliti tapi sabar; percaya metode visual Prof. Surya bikin angka terasa ramah.',
    bondPerk: 'Proteksi kepatuhan pajak & akurasi arus kas BIZHUB.',
    worldTarget: 'tax',
  },
  {
    id: 'bu_nadia',
    name: 'Bu Nadia R.',
    role: 'Kepala Inkubator Bisnis BIZHUB',
    location: 'Gedung BIZHUB & Student Center',
    courseIds: ['mkt', 'sdm', 'eth', 'eng', 'civ'],
    accentHex: '#2563eb',
    personality: 'Energik, tajam melihat peluang pasar anak muda Malang.',
    bondPerk: 'Dorongan permintaan pelanggan & reputasi B2B.',
    worldTarget: 'bizhub',
  },
  {
    id: 'mas_bagas',
    name: 'Mas Bagas',
    role: 'Pemasok Kopi & Grosir Malang',
    location: 'Koridor Ruko Suhat & Pasar Dinoyo',
    courseIds: ['rit', 'man'],
    accentHex: '#d97706',
    personality: 'Supel, adil soal harga; sangat menghargai mahasiswa yang konsisten bayar tepat waktu.',
    bondPerk: 'Potongan harga kulakan & kelancaran stok saat bazar ramai.',
    worldTarget: 'pasar',
  },
  {
    id: 'rina_loyal',
    name: 'Rina',
    role: 'Sahabat Sekelas & Ketua Komunitas',
    location: 'Plaza Polinema & Graha Pustaka',
    courseIds: ['pri', 'evt'],
    accentHex: '#16a34a',
    personality: 'Ceria, jago ngajak belajar bareng & bikin event kampus selalu pecah.',
    bondPerk: 'Repeat order pelanggan & semangat belajar bareng.',
    worldTarget: 'evt',
  },
  {
    id: 'bu_siti',
    name: 'Bu Siti',
    role: 'Pemilik Kantin & Kopma Legendaris',
    location: 'Kantin Polinema & Kopma',
    courseIds: ['lap', 'rit'],
    accentHex: '#b45309',
    personality: 'Penyelamat mahasiswa akhir bulan dengan porsi kenyang dan nasihat hidup.',
    bondPerk: 'Pemulihan energi optimal & peluang audit stok kantin.',
    worldTarget: 'kantin',
  },
];

export const CHAPTER_STORY_BEATS: Record<ChapterId, ChapterStoryBeat> = {
  ch1_first_day: {
    chapterId: 'ch1_first_day',
    setting: 'Pagi di Gerbang Utama Jl. Soekarno-Hatta',
    sceneTitle: 'Hujan Pertama & Saku Rp300.000',
    narrative:
      'Langkah pertamamu sebagai maba D3 Administrasi Bisnis Polinema diiringi aroma kopi hangat dari Kantin. Dengan bekal kiriman awal Rp300.000, Pak Joko dan Rina menantangmu membuktikan mental vokasi sejak hari pertama.',
    highlightQuote: '“Anak Polinema itu bukan cuma hafal teori, tapi paham cara bertahan dan bikin karya nyata.”',
    speakerId: 'pak_joko',
    options: [
      {
        id: 'ch1_service',
        label: 'Utamakan sapaan hangat & relasi pembeli',
        shortTag: '+Rep & +Rina',
        consequenceText: 'Rina terkesan dan ikut mempromosikan namamu ke teman sekelas.',
        effect: {
          moneyDelta: 0,
          repDelta: 6,
          energyDelta: 10,
          affinityBoosts: { rina_loyal: 10, pak_joko: 6 },
          journalNote: 'Hari 1: Memilih membangun kepercayaan & sapaan ramah di Gerbang Suhat.',
        },
      },
      {
        id: 'ch1_margin',
        label: 'Catat rapi biaya & nego harga bahan awal',
        shortTag: '+Rp15.000 & +Bagas',
        consequenceText: 'Mas Bagas salut dengan ketelitianmu dan memberi potongan harga perdana.',
        effect: {
          moneyDelta: 15000,
          repDelta: 3,
          energyDelta: 5,
          affinityBoosts: { mas_bagas: 10, pak_joko: 4 },
          journalNote: 'Hari 1: Mengamankan margin hemat Rp15.000 lewat negosiasi awal bersama Mas Bagas.',
        },
      },
    ],
  },
  ch2_first_class: {
    chapterId: 'ch2_first_class',
    setting: 'Ruang Kelas & Lab AE.202 Polinema',
    sceneTitle: 'Papan Smartboard Prof. Surya',
    narrative:
      'Bel kuliah perdana berbunyi. Di depan papan Smartboard, Pak Arif membuka pelajaran bukan dengan rumus menakutkan, melainkan cerita kotak susu dan kopi harian. Ia membutuhkan satu mahasiswa yang siap memimpin ritme belajar kelas.',
    highlightQuote: '“Tidak ada mahasiswa yang bodoh — hanya belum menemukan titik kritis yang tepat.”',
    speakerId: 'pak_arif',
    options: [
      {
        id: 'ch2_leader',
        label: 'Maju jadi koordinator diskusi kelas',
        shortTag: '+Rep & +Pak Arif',
        consequenceText: 'Pak Arif mencatat kepemimpinanmu dan teman kelas makin mengenalmu.',
        effect: {
          moneyDelta: 0,
          repDelta: 8,
          energyDelta: 0,
          affinityBoosts: { pak_arif: 12, bu_nadia: 5 },
          journalNote: 'Bab 2: Memberanikan diri menjadi koordinator diskusi di Lab AE.202.',
        },
      },
      {
        id: 'ch2_notes',
        label: 'Rangkum visual & ajak belajar bareng Rina',
        shortTag: '+Energi & +Rina',
        consequenceText: 'Catatan visualmu bikin satu geng kelas paham lebih cepat dan semangat!',
        effect: {
          moneyDelta: 0,
          repDelta: 5,
          energyDelta: 15,
          affinityBoosts: { rina_loyal: 10, pak_arif: 6 },
          journalNote: 'Bab 2: Membagikan catatan visual Metode Prof. Surya bersama komunitas kelas.',
        },
      },
    ],
  },
  ch3_bizhub: {
    chapterId: 'ch3_bizhub',
    setting: 'Booth Inkubator BIZHUB, Sore Berawan',
    sceneTitle: 'Krisis Es Batu Saat Jam Pulang',
    narrative:
      'Booth pertamamu baru saja ramai ketika antrean mahasiswa memanjang dan awan hujan mulai turun di atas Student Center. Es batu tinggal setengah ember, tapi kopi hangat siap diseduh. Bu Nadia memperhatikan keputusan cepatmu.',
    highlightQuote: '“Bisnis nyata itu terasa saat rencana A gagal dan kamu tetap tersenyum di depan pembeli.”',
    speakerId: 'bu_nadia',
    options: [
      {
        id: 'ch3_promo',
        label: 'Luncurkan bundling Kopi Panas & Payung',
        shortTag: '+Rep & +Bu Nadia',
        consequenceText: 'Mahasiswa menyukai ide cepatmu saat hujan; booth makin dikenal!',
        effect: {
          moneyDelta: 12000,
          repDelta: 10,
          energyDelta: 0,
          affinityBoosts: { bu_nadia: 12, rina_loyal: 6 },
          journalNote: 'Bab 3: Mengubah cuaca hujan di BIZHUB menjadi peluang bundling kopi panas.',
        },
      },
      {
        id: 'ch3_supply',
        label: 'Telepon Mas Bagas untuk pasokan darurat',
        shortTag: '+Rp25.000 & +Bagas',
        consequenceText: 'Pasokan tiba tepat waktu dan omzet jam pulang terselamatkan.',
        effect: {
          moneyDelta: 25000,
          repDelta: 5,
          energyDelta: 5,
          affinityBoosts: { mas_bagas: 12, bu_nadia: 4 },
          journalNote: 'Bab 3: Menyelamatkan jam sibuk BIZHUB berkat jaringan pasokan Mas Bagas.',
        },
      },
    ],
  },
  ch4_midterm: {
    chapterId: 'ch4_midterm',
    setting: 'Minggu ke-8 · Kantin & Graha Pustaka',
    sceneTitle: 'Badai UTS & Laporan Arus Kas',
    narrative:
      'Tengah semester menguji segalanya sekaligus: UTS menumpuk, laporan keuangan BIZHUB harus seimbang, dan rumor denda pajak UMKM bikin deg-degan. Malam ini kamu perlu memilih strategi bertahan yang sehat.',
    highlightQuote: '“Tenang. Makan dulu di Kantin, lalu urai satu titik kritis pada satu waktu.”',
    speakerId: 'bu_siti',
    options: [
      {
        id: 'ch4_audit',
        label: 'Bimbingan pagi & bereskan audit bareng Pak Arif',
        shortTag: '+Pak Arif & +Bu Siti',
        consequenceText: 'Laporan pajak rapi, pikiran tenang, dan nilai akademik siap melonjak.',
        effect: {
          moneyDelta: 10000,
          repDelta: 8,
          energyDelta: 12,
          affinityBoosts: { pak_arif: 14, bu_siti: 8 },
          journalNote: 'Bab 4: Menyelesaikan audit arus kas & UTS bersama Pak Arif dan Bu Siti.',
        },
      },
      {
        id: 'ch4_collab',
        label: 'Camp belajar mencongak kilat bareng komunitas',
        shortTag: '+Energi & +Rina',
        consequenceText: 'Semua saling menyemangati; persiapan UTS terasa ringan dan seru!',
        effect: {
          moneyDelta: 0,
          repDelta: 10,
          energyDelta: 25,
          affinityBoosts: { rina_loyal: 14, bu_nadia: 6 },
          journalNote: 'Bab 4: Mengadakan camp belajar mencongak seru menjelang UTS di Graha Pustaka.',
        },
      },
    ],
  },
  ch5_graduation: {
    chapterId: 'ch5_graduation',
    setting: 'Pagi Cerah di Bundaran Plaza Polinema',
    sceneTitle: 'Jubah Toga & Langkah Besar Berikutnya',
    narrative:
      'Seluruh 12 mata kuliah dan Sidang Akhir terlewati. Di depan Bundaran Plaza Polinema, seluruh mentor yang pernah mendampingimu berkumpul. Investor lokal menanyakan ke mana usahamu akan melangkah setelah wisuda.',
    highlightQuote: '“Lulus bukan titik akhir — inilah hari pertama kamu membangun dampak nyata di Malang.”',
    speakerId: 'bu_nadia',
    options: [
      {
        id: 'ch5_scale',
        label: 'Ekspansi waralaba alumni di sekitar Suhat',
        shortTag: '+Rp50.000 & +Rep',
        consequenceText: 'Investor menyambut rencana ekspansimu dan membuka jaringan ruko baru!',
        effect: {
          moneyDelta: 50000,
          repDelta: 16,
          energyDelta: 15,
          affinityBoosts: { bu_nadia: 12, mas_bagas: 12, pak_arif: 8 },
          journalNote: 'Bab 5: Memutuskan ekspansi waralaba alumni Polinema di koridor Soekarno-Hatta.',
        },
      },
      {
        id: 'ch5_coop',
        label: 'Bangun koperasi belajar & beasiswa adik tingkat',
        shortTag: '+Semua Mentor & +Rep',
        consequenceText: 'Seluruh tokoh kampus terharu dan mendukung koperasi mahasiswa warisanmu.',
        effect: {
          moneyDelta: 20000,
          repDelta: 22,
          energyDelta: 20,
          affinityBoosts: {
            pak_joko: 10,
            pak_arif: 10,
            bu_nadia: 10,
            mas_bagas: 10,
            rina_loyal: 14,
            bu_siti: 12,
          },
          journalNote: 'Bab 5: Mendirikan koperasi & program mentoring gratis untuk maba Polinema.',
        },
      },
    ],
  },
};

export function getStoryCastMember(id: string): StoryCastMember {
  return STORY_CAST.find((c) => c.id === id) || STORY_CAST[0];
}

export function getChapterStoryBeat(chapterId: ChapterId): ChapterStoryBeat {
  return CHAPTER_STORY_BEATS[chapterId] || CHAPTER_STORY_BEATS.ch1_first_day;
}

export function applyStoryChoice(
  world: {
    storyChoices?: Record<string, string>;
    npcAffinity?: Record<string, number>;
    reputation?: number;
    journalEntries?: string[];
  },
  sem: { money?: number; energy?: number },
  chapterId: ChapterId,
  optionId: string,
  energyMax = 100,
): {
  applied: boolean;
  alreadyChosen: boolean;
  option: StoryChoiceOption | null;
} {
  const beat = CHAPTER_STORY_BEATS[chapterId];
  if (!beat) return { applied: false, alreadyChosen: false, option: null };
  const option = beat.options.find((o) => o.id === optionId) || null;
  if (!option) return { applied: false, alreadyChosen: false, option: null };

  if (!world.storyChoices || typeof world.storyChoices !== 'object') {
    world.storyChoices = {};
  }
  if (world.storyChoices[chapterId]) {
    return { applied: false, alreadyChosen: true, option };
  }

  world.storyChoices[chapterId] = option.id;
  sem.money = Math.max(0, Math.round((Number(sem.money) || 0) + option.effect.moneyDelta));
  world.reputation = Math.max(0, Math.round((Number(world.reputation) || 0) + option.effect.repDelta));
  sem.energy = Math.max(0, Math.min(energyMax, Math.round((Number(sem.energy) || 0) + option.effect.energyDelta)));

  if (!world.npcAffinity || typeof world.npcAffinity !== 'object') {
    world.npcAffinity = {};
  }
  for (const [npcId, delta] of Object.entries(option.effect.affinityBoosts)) {
    const d = Number(delta) || 0;
    if (d > 0) {
      world.npcAffinity[npcId] = Math.min(100, Math.round((Number(world.npcAffinity[npcId]) || 0) + d));
    }
  }

  appendJournalEntry(world, option.effect.journalNote);
  return { applied: true, alreadyChosen: false, option };
}

export function appendJournalEntry(
  world: { journalEntries?: string[] },
  entry: string,
  maxItems = 24,
): boolean {
  const clean = String(entry || '').trim().slice(0, 140);
  if (!clean) return false;
  if (!Array.isArray(world.journalEntries)) {
    world.journalEntries = [];
  }
  if (world.journalEntries[0] === clean) return false;
  world.journalEntries.unshift(clean);
  if (world.journalEntries.length > maxItems) {
    world.journalEntries.length = maxItems;
  }
  return true;
}

export function computeCampusLifePulse(inp: CampusLifePulseInput): CampusLifePulse {
  const tod = Math.max(0, Math.min(3, Math.floor(Number(inp.todIdx) || 0)));
  const isRain = inp.weather === 'hujan';
  const energy = Number(inp.energy) || 0;
  const money = Number(inp.money) || 0;
  const kosTier = Math.max(0, Math.min(3, Math.floor(Number(inp.kosTier) || 0)));

  const timeLabels = ['Pagi Kuliah · 07.30', 'Siang Kantin · 12.15', 'Sore UKM & BIZHUB · 16.00', 'Malam Kos & Nugas · 20.30'];
  const baseMoods = [
    {
      title: 'Pagi Segar di Polinema',
      summary: 'Otak paling fokus untuk Titik Kritis & Mencongak Metode Prof. Surya.',
      demandMul: 1.05,
      studyBonusPct: 15,
      restBonus: 5,
    },
    {
      title: 'Jam Sibuk Kantin & BIZHUB',
      summary: 'Antrean makan siang & kopi mahasiswa meningkat tajam di seluruh plaza.',
      demandMul: 1.25,
      studyBonusPct: 5,
      restBonus: 8,
    },
    {
      title: 'Sore Hangat Komunitas & Event',
      summary: 'Cocok untuk ngobrol mentor, kegiatan UKM, dan dorong penjualan sore.',
      demandMul: 1.18,
      studyBonusPct: 8,
      restBonus: 10,
    },
    {
      title: 'Malam Tenang & Evaluasi Kos',
      summary: 'Waktu terbaik merapikan jurnal belajar, istirahat Kos, dan refleksi usaha.',
      demandMul: 0.92,
      studyBonusPct: 10,
      restBonus: 18 + kosTier * 6,
    },
  ];

  const base = baseMoods[tod];
  const demandMul = Number((base.demandMul * (isRain ? 1.12 : 1.0)).toFixed(2));
  const weatherTip = isRain
    ? 'Hujan Malang turun: mahasiswa berteduh & minuman hangat makin dicari!'
    : inp.weather === 'berawan'
      ? 'Cuaca sejuk berawan: enak jalan keliling kampus & survei pasar.'
      : 'Langit Malang cerah: trafik luar ruangan & aktivitas plaza sedang ramai.';

  let urgentAlert: string | null = null;
  if (energy < 25) {
    urgentAlert = 'Energi mulai menipis! Mampir ke Kantin Bu Siti atau istirahat di Kos.';
  } else if (money < 40000 && !inp.hasVenture) {
    urgentAlert = 'Kas tipis — buka booth BIZHUB atau tuntaskan misi harian di kampus.';
  } else if (inp.week >= 7 && inp.ipk < 2.2) {
    urgentAlert = 'Menjelang evaluasi tengah semester: sempatkan 5 menit latihan Prof. Surya!';
  }

  return {
    timeLabel: timeLabels[tod],
    moodTitle: base.title,
    moodSummary: base.summary,
    demandMul,
    studyBonusPct: base.studyBonusPct,
    restBonus: base.restBonus,
    weatherTip,
    urgentAlert,
  };
}

export function evaluateCorrelationMatrix(inp: CorrelationEvaluationInput): CorrelationLinkStatus[] {
  const aff = inp.npcAffinity || {};
  const avgMentor = Math.round(
    ((aff.pak_arif || 0) + (aff.bu_nadia || 0) + (aff.mas_bagas || 0) + (aff.rina_loyal || 0)) / 4,
  );
  const coreBizStars = (inp.taxStars || 0) + (inp.mktStars || 0) + (inp.ritStars || 0) + (inp.sdmStars || 0) + (inp.lapStars || 0);
  const hasStrongEnergy = inp.energy >= 55;
  const gasingTotal = Math.max(0, Math.round(inp.gasingSolvedTotal || 0));

  return [
    {
      id: 'energy_study',
      title: 'Energi ↔ Fokus Belajar',
      pairLabel: 'Kantin Bu Siti → Studio & Ujian',
      status: hasStrongEnergy ? 'active' : 'attention',
      statusLabel: hasStrongEnergy ? 'Optimal' : 'Perlu Isi',
      liveMetric: Math.round(inp.energy) + '/100 Energi',
      effectDesc: hasStrongEnergy
        ? 'Kondisi prima untuk ujian, sprint 60 detik, dan jaga booth.'
        : 'Energi rendah! Makan di Kantin Bu Siti agar performa tidak turun.',
      ctaLabel: 'Ke Kantin',
      ctaAction: 'kantin',
    },
    {
      id: 'gasing_academic',
      title: 'Metode Prof. Surya ↔ IPK',
      pairLabel: 'Mencongak Kilat → Kelas 3D',
      status: gasingTotal >= 6 ? 'active' : gasingTotal > 0 ? 'growing' : 'attention',
      statusLabel: gasingTotal >= 6 ? 'Mantap' : gasingTotal > 0 ? 'Bertumbuh' : 'Mulai Yuk',
      liveMetric: gasingTotal + ' Mencongak · IPK ' + inp.ipk.toFixed(2),
      effectDesc: 'Pemahaman Konkret → Titik Kritis memperkuat skor ujian dan kepercayaan diri.',
      ctaLabel: 'Latih Prof. Surya',
      ctaAction: 'gasing',
    },
    {
      id: 'course_bizhub',
      title: 'Bintang Kuliah ↔ Laba BIZHUB',
      pairLabel: 'Tax · Mkt · Ritel · SDM · Lap → Booth',
      status: coreBizStars >= 6 ? 'active' : coreBizStars > 0 ? 'growing' : 'attention',
      statusLabel: coreBizStars >= 6 ? 'Sinergi Tinggi' : coreBizStars > 0 ? 'Aktif' : 'Belum Aktif',
      liveMetric: coreBizStars + '/15 Bintang Inti',
      effectDesc: 'Langsung mendorong permintaan, menekan HPP, dan mengamankan pajak UMKM.',
      ctaLabel: 'Masuk Kelas',
      ctaAction: 'class',
    },
    {
      id: 'mentor_perks',
      title: 'Afinitas Mentor ↔ Diskon & Bantuan',
      pairLabel: 'Bagas · Arif · Nadia · Rina → Usaha',
      status: avgMentor >= 30 ? 'active' : avgMentor > 0 ? 'growing' : 'attention',
      statusLabel: avgMentor >= 30 ? 'Akrab' : avgMentor > 0 ? 'Kenal' : 'Sapa Dulu',
      liveMetric: 'Rata-rata ' + avgMentor + '/100',
      effectDesc: 'Bagas memberi diskon kulakan, Arif lindungi pajak, Nadia dorong demand, Rina bawa repeat order.',
      ctaLabel: 'Lihat Tokoh',
      ctaAction: 'relasi',
    },
    {
      id: 'weather_demand',
      title: 'Cuaca & Waktu ↔ Trafik Kampus',
      pairLabel: 'Malang Real-Time → NPC & Pembeli',
      status: 'active',
      statusLabel: inp.weather === 'hujan' ? 'Hujan (+12%)' : 'Hidup',
      liveMetric: inp.weather === 'hujan' ? 'Hujan · Minuman Hangat' : inp.weather === 'berawan' ? 'Sejuk Berawan' : 'Cerah Ramai',
      effectDesc: 'Mahasiswa berteduh saat hujan & ramai di BIZHUB saat jam makan siang.',
      ctaLabel: 'Cek Booth',
      ctaAction: 'bizhub',
    },
    {
      id: 'kos_stamina',
      title: 'Level Kos ↔ Pemulihan Harian',
      pairLabel: 'Kos Mahasiswa → Energi Pagi',
      status: inp.kosTier >= 2 ? 'active' : inp.kosTier >= 1 ? 'growing' : 'attention',
      statusLabel: 'Tier ' + inp.kosTier + '/3',
      liveMetric: '+' + (18 + inp.kosTier * 6) + ' Bonus Istirahat',
      effectDesc: 'Upgrade Kos meningkatkan kualitas tidur malam & kesiapan menghadapi minggu sibuk.',
      ctaLabel: 'Upgrade Kos',
      ctaAction: 'kos',
    },
    {
      id: 'city_reputation',
      title: 'Misi Kota Malang ↔ Reputasi',
      pairLabel: 'Kantin · Pasar Malam · Zoo · Pantai',
      status: inp.questsDoneCount >= 3 ? 'active' : inp.questsDoneCount > 0 ? 'growing' : 'attention',
      statusLabel: inp.questsDoneCount + '/7 Misi',
      effectDesc: 'Setiap misi samping memberi modal usaha, pengalaman lapangan & reputasi publik.',
      liveMetric: inp.questsDoneCount + ' Selesai',
      ctaLabel: 'Buka Misi',
      ctaAction: 'quests',
    },
    {
      id: 'story_ending',
      title: 'Pilihan Cerita ↔ Takdir Wisuda',
      pairLabel: '5 Keputusan Bab → Epilog Karier',
      status: inp.storyChoicesCount >= 4 ? 'active' : inp.storyChoicesCount > 0 ? 'growing' : 'attention',
      statusLabel: inp.storyChoicesCount + '/5 Bab',
      liveMetric: inp.storyChoicesCount + ' Keputusan',
      effectDesc: 'Pilihanmu menentukan gelar & cerita epilog spesial saat Sidang & Wisuda.',
      ctaLabel: 'Pilih Cerita',
      ctaAction: 'story',
    },
  ];
}

export function computeCampusEnding(inp: {
  ipk: number;
  ventureRevenue: number;
  ventureSalesCount: number;
  totalAffinity: number;
  gasingSolvedTotal: number;
  questsDoneCount: number;
  reputation: number;
  storyChoices: Record<string, string>;
}): CampusEndingResult {
  const ipk = Number(inp.ipk) || 0;
  const rev = Number(inp.ventureRevenue) || 0;
  const sales = Number(inp.ventureSalesCount) || 0;
  const aff = Number(inp.totalAffinity) || 0;
  const gasing = Number(inp.gasingSolvedTotal) || 0;
  const quests = Number(inp.questsDoneCount) || 0;
  const rep = Number(inp.reputation) || 0;
  const coopPicked = inp.storyChoices && inp.storyChoices.ch5_graduation === 'ch5_coop';

  const score = Math.round(ipk * 20 + Math.min(40, rev / 5000) + Math.min(25, aff / 8) + gasing * 1.5 + quests * 4 + rep * 0.4);
  const highlights = [
    'IPK Akhir ' + ipk.toFixed(2),
    sales + ' Penjualan BIZHUB (Rp' + Math.round(rev).toLocaleString('id-ID') + ')',
    gasing + ' Latihan Mencongak Prof. Surya',
    'Total Afinitas Tokoh ' + aff,
  ];

  if (ipk >= 3.4 && rev >= 150000 && aff >= 100 && quests >= 3) {
    return {
      id: 'legenda_polinema',
      title: 'Legenda Vokasi Polinema',
      subtitle: 'Cemerlang di kelas, tangguh di bisnis, dan dicintai seluruh kampus.',
      epilogue:
        'Namamu dikenang di mading Graha Pustaka dan BIZHUB. Dengan IPK tinggi, bisnis nyata yang sehat, dan dukungan penuh seluruh mentor, angkatan baru Polinema menjadikan perjalananmu sebagai inspirasi utama.',
      score,
      highlights,
    };
  }
  if (rev >= 120000 || (sales >= 10 && !coopPicked)) {
    return {
      id: 'juragan_kampus',
      title: 'Juragan Muda Soekarno-Hatta',
      subtitle: 'Menaklukkan pasar mahasiswa lewat strategi & keberanian.',
      epilogue:
        'Usaha rintisanmu dari booth kecil BIZHUB kini berkembang menjadi rujukan kuliner & ritel anak muda Malang. Mas Bagas dan Bu Nadia siap menjadi mitra ekspansi pertamamu.',
      score,
      highlights,
    };
  }
  if (ipk >= 3.25 || gasing >= 12) {
    return {
      id: 'akademisi_teladan',
      title: 'Akademisi Teladan Prof. Surya',
      subtitle: 'Menguasai inti konsep secara nyata hingga mencongak cepat.',
      epilogue:
        'Pak Arif memujimu sebagai contoh nyata bahwa belajar dengan gampang, asyik, dan menyenangkan bisa membawa mahasiswa meraih prestasi tertinggi dan dipercaya menjadi asisten lab.',
      score,
      highlights,
    };
  }
  if (coopPicked || aff >= 80 || quests >= 3) {
    return {
      id: 'penggerak_komunitas',
      title: 'Penggerak Komunitas Kampus',
      subtitle: 'Menghubungkan teman, kantin, UMKM lokal & dunia nyata.',
      epilogue:
        'Kamu bukan hanya lulus membawa ijazah, tapi meninggalkan jaringan belajar bersama, koperasi mahasiswa, dan kisah hangat yang dikenang Bu Siti, Pak Joko, dan Rina.',
      score,
      highlights,
    };
  }
  return {
    id: 'pejuang_mandiri',
    title: 'Pejuang Mandiri Vokasi',
    subtitle: 'Langkah awal kuat menuju masa depan yang terus tumbuh.',
    epilogue:
      'Setiap tantangan di kampus Malang telah menempa mentalmu. Kini saatnya melangkah lebih jauh dengan bekal keterampilan nyata dari Polinema!',
    score,
    highlights,
  };
}

export function getLivingNpcLine(
  npcId: string,
  ctx: { weather: string; todIdx: number; affinity: number; ipk: number; hasVenture: boolean; activeChapterNum: number },
): string {
  const isRain = ctx.weather === 'hujan';
  const aff = Number(ctx.affinity) || 0;
  const tod = Math.max(0, Math.min(3, Math.floor(Number(ctx.todIdx) || 0)));

  switch (npcId) {
    case 'pak_joko':
      if (isRain) return 'Hujan deras di Suhat, Nak. Pelan-pelan di koridor dan jangan lupa berteduh dulu.';
      if (aff >= 30) return 'Wah, andalan kita lewat! Semangat terus ngejar Bab ' + ctx.activeChapterNum + ', ya!';
      return tod === 0
        ? 'Selamat pagi di Polinema! Kelas pagi bikin otak makin tajam.'
        : 'Kalau butuh arah ke BIZHUB atau Lab AE, ikuti saja panah emas di plaza.';
    case 'pak_arif':
      if (ctx.ipk >= 3.0) return 'IPK kamu solid (' + ctx.ipk.toFixed(2) + '). Sekarang saatnya menajamkan Titik Kritis di bisnis nyata!';
      return 'Ingat pesan Prof. Surya: jangan hafal rumus dulu. Pahami kotak susu & kopi nyatanya di papan kelas.';
    case 'bu_nadia':
      if (ctx.hasVenture && isRain) return 'Momen hujan begini pembeli suka kopi hangat & promo bundling — cek booth BIZHUB sekarang!';
      if (ctx.hasVenture) return 'Jaga margin & loyalitas pembeli, ya. Bintang Pemasaran & Ritel langsung bantu trafikmu!';
      return 'Buka usaha kecil dulu di BIZHUB — belajar paling cepat adalah dari transaksi pertamamu.';
    case 'mas_bagas':
      if (aff >= 35) return 'Buat sahabat langganan seperti kamu, harga grosir selalu saya kasih terbaik!';
      return 'Stok biji kopi & kemasan aman. Makin akrab kita, makin ringan ongkos kulakanmu.';
    case 'rina_loyal':
      if (tod >= 2) return 'Sore gini enak nugas bareng di Graha Pustaka sambil latihan mencongak kilat!';
      return 'Aku sudah cerita soal usahamu ke anak-anak kelas. Yuk jaga kualitas layanan bareng!';
    case 'bu_siti':
      if (tod === 1) return 'Pas jam makan siang! Mampir dulu, jangan sampai kuliah atau jaga booth pakai perut kosong.';
      return 'Uang kiriman hemat bukan berarti lupa makan. Ambil porsi hangat biar energi penuh lagi, Nak.';
    default:
      return isRain
        ? 'Wah Malang sedang hujan sejuk — enak minum yang hangat di Kantin!'
        : 'Senang lihat suasana Polinema hari ini tetap hidup dan penuh semangat.';
  }
}

export function sanitizeStoryChoices(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<string, string> = {};
  const validChapters = Object.keys(CHAPTER_STORY_BEATS) as ChapterId[];
  for (const chId of validChapters) {
    const val = (raw as Record<string, unknown>)[chId];
    if (typeof val === 'string') {
      const beat = CHAPTER_STORY_BEATS[chId];
      if (beat.options.some((o) => o.id === val)) {
        out[chId] = val;
      }
    }
  }
  return out;
}

export function sanitizeJournalEntries(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (let i = 0; i < raw.length && out.length < 24; i++) {
    const it = raw[i];
    if (typeof it === 'string') {
      const trimmed = it.trim().slice(0, 140);
      if (trimmed) out.push(trimmed);
    }
  }
  return out;
}

export type CastSocialAction = 'greet' | 'coffee';

export function makeCastCooldownKey(
  dayIndex: number,
  todIdx: number,
  npcId: string,
  action: CastSocialAction,
): string {
  const d = Math.max(0, Math.floor(Number(dayIndex) || 0));
  const t = Math.max(0, Math.min(3, Math.floor(Number(todIdx) || 0)));
  return `${d}_${t}_${npcId}_${action}`;
}

export function canInteractWithCast(
  world: { dailyCastInteractions?: Record<string, boolean> },
  dayIndex: number,
  todIdx: number,
  npcId: string,
  action: CastSocialAction,
): boolean {
  const map = world && world.dailyCastInteractions;
  if (!map || typeof map !== 'object') return true;
  return !map[makeCastCooldownKey(dayIndex, todIdx, npcId, action)];
}

export function recordCastInteraction(
  world: { dailyCastInteractions?: Record<string, boolean> },
  dayIndex: number,
  todIdx: number,
  npcId: string,
  action: CastSocialAction,
): boolean {
  if (!canInteractWithCast(world, dayIndex, todIdx, npcId, action)) return false;
  if (!world.dailyCastInteractions || typeof world.dailyCastInteractions !== 'object') {
    world.dailyCastInteractions = {};
  }
  const key = makeCastCooldownKey(dayIndex, todIdx, npcId, action);
  world.dailyCastInteractions[key] = true;
  const keys = Object.keys(world.dailyCastInteractions);
  if (keys.length > 64) {
    for (let i = 0; i < keys.length - 48; i++) {
      delete world.dailyCastInteractions[keys[i]];
    }
  }
  return true;
}

export function sanitizeDailyCastInteractions(raw: unknown): Record<string, boolean> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>).slice(0, 64)) {
    if (v === true && k.length <= 48) out[k] = true;
  }
  return out;
}

