/**
 * Skenario "Misi Hari Pertama" — Play-First, Zero-Noise Onboarding.
 * Mengubah 2 menit pertama dari tutorial klik-menu menjadi cerita seru:
 * Gerak 3D & Sapa Pak Joko → Tantangan Kilat Ber-Combo → Shift Kopi Vokasi Pertama → Victory & Unlock.
 */

export type FirstDayPhase =
  | 'intro'
  | 'walk_npc'
  | 'quiz_rush'
  | 'shop_rush'
  | 'victory'
  | 'done';

export interface FirstDayQuizQuestion {
  id: string;
  tag: string;
  question: string;
  options: [string, string, string];
  correctIdx: 0 | 1 | 2;
  baseRewardRp: number;
  timeLimitSec: number;
  tip: string;
  usedInShopTip: string;
}

export interface FirstDayShopOption {
  label: string;
  sublabel: string;
  optimal: boolean;
  profitRp: number;
  repDelta: number;
  stars: number;
  reaction: string;
}

export interface FirstDayCustomer {
  id: string;
  name: string;
  role: string;
  emoji: string;
  orderTitle: string;
  quote: string;
  patienceSec: number;
  options: [FirstDayShopOption, FirstDayShopOption, FirstDayShopOption];
  linkTip: string;
}

export interface FirstDayStats {
  quizCorrect: number;
  quizTotal: number;
  quizMaxStreak: number;
  quizEarnedRp: number;
  shopProfitRp: number;
  shopStarsTotal: number;
  shopCustomers: number;
  shopRepDelta: number;
}

export const FIRST_DAY_TARGET_RP = 50000;
export const FIRST_DAY_GRAD_BONUS_RP = 30000;
export const FIRST_DAY_GRAD_REP = 8;

export const FIRST_DAY_QUIZ: FirstDayQuizQuestion[] = [
  {
    id: 'hpp_margin',
    tag: 'HARGA & UNTUNG',
    question: 'Modal 1 cup Es Kopi Rp10.000. Biar untung 50%, jual berapa?',
    options: ['Rp12.000', 'Rp15.000', 'Rp25.000'],
    correctIdx: 1,
    baseRewardRp: 10000,
    timeLimitSec: 15,
    tip: 'Untung 50% dari Rp10.000 = +Rp5.000 → harga jual pas Rp15.000!',
    usedInShopTip: 'Harga pas ini langsung kamu pakai buat layani pembeli pertama!',
  },
  {
    id: 'pph_umkm',
    tag: 'PAJAK UMKM',
    question: 'Omzet booth bulan ini Rp1.000.000. Pajak UMKM (PPh Final 0,5%) = ?',
    options: ['Rp5.000', 'Rp50.000', 'Rp500.000'],
    correctIdx: 0,
    baseRewardRp: 10000,
    timeLimitSec: 15,
    tip: '0,5% × Rp1.000.000 = Rp5.000. Ringan banget buat usaha mahasiswa!',
    usedInShopTip: 'Bisnis legal & patuh pajak bikin reputasi usahamu melesat.',
  },
  {
    id: 'service_recovery',
    tag: 'LAYANAN PELANGGAN',
    question: 'Pembeli antre ramai lalu es kopinya tumpah sedikit. Sikap terbaik?',
    options: [
      'Ganti baru cepat & minta maaf',
      'Bilang itu salah pembelinya',
      'Diam saja biar cepat kelar',
    ],
    correctIdx: 0,
    baseRewardRp: 10000,
    timeLimitSec: 15,
    tip: 'Service recovery cepat bikin pembeli balik lagi & kasih bintang 5!',
    usedInShopTip: 'Trik ini menyelamatkan rating saat dosen sibuk komplain nanti!',
  },
];

export const FIRST_DAY_CUSTOMERS: FirstDayCustomer[] = [
  {
    id: 'raka_maba',
    name: 'Raka',
    role: 'Maba Kelas AB-1A',
    emoji: '🧑',
    orderTitle: 'Es Kopi Vokasi (1 cup)',
    quote: 'Kak, mau beli Es Kopi Vokasi dong! Modal kakak Rp10.000 kan? Kasih harga pas mahasiswa ya!',
    patienceSec: 18,
    linkTip: '💡 Ilmu Tadi Kepake: Ingat untung 50% dari modal Rp10.000!',
    options: [
      {
        label: 'Jual Rp15.000',
        sublabel: 'Untung 50% · Ramah kantong',
        optimal: true,
        profitRp: 18000,
        repDelta: 2,
        stars: 5,
        reaction: 'Mantap kak! Harganya pas banget, besok aku ajak satu kelas ke sini!',
      },
      {
        label: 'Jual Rp8.000',
        sublabel: 'Banting harga di bawah modal',
        optimal: false,
        profitRp: -2000,
        repDelta: 0,
        stars: 4,
        reaction: 'Wah murah banget! Tapi kakak sendiri rugi dong ya…',
      },
      {
        label: 'Jual Rp40.000',
        sublabel: 'Terlalu mahal untuk maba',
        optimal: false,
        profitRp: 0,
        repDelta: -2,
        stars: 1,
        reaction: 'Waduh kemahalan kak, aku beli es teh di kantin sebelah aja deh…',
      },
    ],
  },
  {
    id: 'siti_hima',
    name: 'Siti',
    role: 'Ketua HIMA Adbis',
    emoji: '👩',
    orderTitle: '2 Cup Rapat + Promo',
    quote: 'Beli 2 cup total Rp30.000 buat rapat! Ini uangku Rp50.000. Ada promo buat pelanggan tetap?',
    patienceSec: 18,
    linkTip: '💡 Strategi Retensi: Kembalian akurat + promo stamp bikin repeat order!',
    options: [
      {
        label: 'Kembali Rp10.000 saja',
        sublabel: 'Kurang hitung kembalian',
        optimal: false,
        profitRp: 5000,
        repDelta: -2,
        stars: 2,
        reaction: 'Eh kak, kembaliannya kurang Rp10.000 nih! Lebih teliti lagi ya.',
      },
      {
        label: 'Gratisin semua tanpa syarat',
        sublabel: 'Kas bocor & rugi stok',
        optimal: false,
        profitRp: -10000,
        repDelta: 1,
        stars: 4,
        reaction: 'Makasih sih… tapi usaha baru jangan langsung bagi gratis rugi loh.',
      },
      {
        label: 'Kembali Rp20.000 + Kartu Stamp',
        sublabel: 'Akurat + ajak beli lagi',
        optimal: true,
        profitRp: 24000,
        repDelta: 3,
        stars: 5,
        reaction: 'Keren banget servisnya! Rapat HIMA minggu depan aku borong di sini!',
      },
    ],
  },
  {
    id: 'bu_dian',
    name: 'Bu Dian',
    role: 'Dosen D3 Adbis',
    emoji: '👩‍🏫',
    orderTitle: 'Komplain Kopi Dingin',
    quote: 'Maaf ya, kopiku kurang hangat & agak hambar padahal kelasku mulai 5 menit lagi!',
    patienceSec: 16,
    linkTip: '💡 Ilmu Tadi Kepake: Service Recovery cepat menyelamatkan reputasi!',
    options: [
      {
        label: 'Salahkan bahan baku',
        sublabel: 'Defensif & tidak bertanggung jawab',
        optimal: false,
        profitRp: 0,
        repDelta: -3,
        stars: 1,
        reaction: 'Pelanggan tidak butuh alasan, mereka butuh solusi cepat.',
      },
      {
        label: 'Minta maaf & buat ulang hangat',
        sublabel: 'Cepat 1 menit · Ramah',
        optimal: true,
        profitRp: 20000,
        repDelta: 4,
        stars: 5,
        reaction: 'Sikap bisnis yang profesional! Ini tip tambahan buatmu, terus pertahankan!',
      },
      {
        label: 'Cuekin karena antrean ramai',
        sublabel: 'Menjatuhkan rating booth',
        optimal: false,
        profitRp: 0,
        repDelta: -3,
        stars: 1,
        reaction: 'Sangat mengecewakan… pelayanan seperti ini bisa bikin pelanggan kabur.',
      },
    ],
  },
];

export function scoreQuizAnswer(
  questionIdx: number,
  pickedIdx: number,
  timeLeftSec: number,
  currentStreak: number,
): {
  correct: boolean;
  rewardRp: number;
  streakAfter: number;
  comboMultiplier: number;
  tip: string;
} {
  const q = FIRST_DAY_QUIZ[Math.max(0, Math.min(FIRST_DAY_QUIZ.length - 1, Math.floor(questionIdx)))];
  const isCorrect = pickedIdx === q.correctIdx;
  if (!isCorrect) {
    return {
      correct: false,
      rewardRp: 0,
      streakAfter: 0,
      comboMultiplier: 1,
      tip: q.tip,
    };
  }
  const streakAfter = Math.max(0, Math.floor(Number(currentStreak) || 0)) + 1;
  const comboMultiplier = streakAfter >= 3 ? 2 : streakAfter === 2 ? 1.5 : 1;
  const speedBonus = Math.max(0, Math.min(5000, Math.round(Math.max(0, Number(timeLeftSec) || 0) * 300)));
  const rewardRp = Math.round(q.baseRewardRp * comboMultiplier) + speedBonus;
  return {
    correct: true,
    rewardRp,
    streakAfter,
    comboMultiplier,
    tip: q.tip,
  };
}

export function resolveShopOrder(
  customerIdx: number,
  pickedIdx: number,
  patiencePct: number,
): {
  optimal: boolean;
  profitRp: number;
  speedBonusRp: number;
  repDelta: number;
  stars: number;
  reaction: string;
} {
  const c = FIRST_DAY_CUSTOMERS[Math.max(0, Math.min(FIRST_DAY_CUSTOMERS.length - 1, Math.floor(customerIdx)))];
  const safeOpt = Math.max(0, Math.min(c.options.length - 1, Math.floor(pickedIdx)));
  const opt = c.options[safeOpt];
  const pct = Math.max(0, Math.min(1, Number(patiencePct) || 0));
  const speedBonusRp = opt.optimal && pct >= 0.45 ? 4000 : opt.optimal && pct >= 0.2 ? 2000 : 0;
  return {
    optimal: opt.optimal,
    profitRp: opt.profitRp,
    speedBonusRp,
    repDelta: opt.repDelta,
    stars: opt.stars,
    reaction: opt.reaction,
  };
}

export function computeFirstDaySummary(stats: FirstDayStats): {
  earnedFromPlayRp: number;
  bonusRp: number;
  totalEarnedRp: number;
  avgStars: number;
  totalRep: number;
  rank: 'S' | 'A' | 'B';
  rankLabel: string;
  targetHit: boolean;
} {
  const earnedFromPlayRp = Math.max(0, (Number(stats.quizEarnedRp) || 0) + (Number(stats.shopProfitRp) || 0));
  const avgStars = stats.shopCustomers > 0
    ? Math.round((stats.shopStarsTotal / stats.shopCustomers) * 10) / 10
    : 0;
  const targetHit = earnedFromPlayRp >= FIRST_DAY_TARGET_RP;
  const bonusRp = FIRST_DAY_GRAD_BONUS_RP + (targetHit ? 10000 : 0);
  const totalEarnedRp = earnedFromPlayRp + bonusRp;
  const totalRep = Math.max(3, FIRST_DAY_GRAD_REP + Math.max(0, Number(stats.shopRepDelta) || 0));
  let rank: 'S' | 'A' | 'B' = 'B';
  let rankLabel = 'Maba Berbakat';
  if (stats.quizCorrect === stats.quizTotal && avgStars >= 4.7 && targetHit) {
    rank = 'S';
    rankLabel = 'Bos Muda Polinema';
  } else if (stats.quizCorrect >= 2 && avgStars >= 3.8) {
    rank = 'A';
    rankLabel = 'Pebisnis Andal';
  }
  return {
    earnedFromPlayRp,
    bonusRp,
    totalEarnedRp,
    avgStars,
    totalRep,
    rank,
    rankLabel,
    targetHit,
  };
}

export function claimFirstDayReward(
  world: { firstDayRewardClaimed?: boolean; tutorialRewardClaimed?: boolean; reputation?: number },
  sem: { money?: number; energy?: number },
  totalEarnedRp: number,
  totalRep: number,
  energyMax = 100,
): { granted: boolean; moneyDelta: number; reputationDelta: number; energyAfter: number } {
  if (world.firstDayRewardClaimed) {
    return {
      granted: false,
      moneyDelta: 0,
      reputationDelta: 0,
      energyAfter: Math.max(0, Math.min(energyMax, Number(sem.energy) || 0)),
    };
  }
  world.firstDayRewardClaimed = true;
  world.tutorialRewardClaimed = true;
  const moneyDelta = Math.max(25000, Math.round(Number(totalEarnedRp) || 0));
  const reputationDelta = Math.max(5, Math.round(Number(totalRep) || 0));
  sem.money = Math.max(0, (Number(sem.money) || 0) + moneyDelta);
  world.reputation = Math.max(0, (Number(world.reputation) || 0) + reputationDelta);
  sem.energy = energyMax;
  return {
    granted: true,
    moneyDelta,
    reputationDelta,
    energyAfter: energyMax,
  };
}

export function shouldShowFullHud(phase: FirstDayPhase, overrideShowAll = false): boolean {
  if (overrideShowAll) return true;
  return phase === 'done' || phase === 'victory';
}
