/**
 * Comprehensive Game Systems Engine (Pure TypeScript):
 * - Pillar 1: Skill Tree Vokasi D3, Vehicle License Progression, Supply-Chain Courier & Endgame PKL Contracts
 * - Pillar 2 & 3: 8 Archive Collectibles, 3-Act Story Arc, Malang Raya Lore & Branching NPC Dialogues
 * - Pillar 5: Accessibility Preferences & Smart Next-Step Advisor
 * - Pillar 8: Academic Live-Ops Seasonal Events & Learning Analytics / Certificate Generator
 */

export type SkillBranchId = 'keuangan' | 'marketing' | 'operasional' | 'kewirausahaan';

export interface SkillNodeDef {
  id: string;
  branch: SkillBranchId;
  branchLabel: string;
  tier: 1 | 2 | 3;
  name: string;
  icon: string;
  costSp: number;
  requiresId?: string;
  perkSummary: string;
  effects: {
    labBonusExtra?: number;
    labEnergySave?: number;
    livingCostDiscountRate?: number;
    shopDiscountRate?: number;
    repMultiplier?: number;
    contractMoneyMultiplier?: number;
    rainStaminaSaveRate?: number;
    busDiscountRate?: number;
    affinityBonus?: number;
    unlockExclusiveTender?: boolean;
  };
}

export const SKILL_BRANCH_LABELS: Record<SkillBranchId, { title: string; icon: string; color: string }> = {
  keuangan: { title: 'Keuangan & Pajak', icon: '🧾', color: '#0e8f9c' },
  marketing: { title: 'Marketing & Ritel', icon: '📣', color: '#ec4899' },
  operasional: { title: 'Operasional & HR', icon: '⚙️', color: '#2563eb' },
  kewirausahaan: { title: 'Kewirausahaan BIZHUB', icon: '🚀', color: '#f97316' },
};

export const SKILL_TREE_NODES: SkillNodeDef[] = [
  // Keuangan & Pajak
  {
    id: 'tax_audit',
    branch: 'keuangan',
    branchLabel: 'Keuangan & Pajak',
    tier: 1,
    name: 'Ketelitian Audit & PPh/PPN',
    icon: '🔍',
    costSp: 1,
    perkSummary: '+2 bonus poin Lab Akuntansi/Pajak & +10% Reputasi akademik.',
    effects: { labBonusExtra: 2, repMultiplier: 0.1 },
  },
  {
    id: 'excel_macro',
    branch: 'keuangan',
    branchLabel: 'Keuangan & Pajak',
    tier: 2,
    requiresId: 'tax_audit',
    name: 'Master Rumus & Otomasi Excel',
    icon: '📊',
    costSp: 2,
    perkSummary: 'Total +4 bonus poin Lab Komputer & hemat -3 Energi setiap praktik Lab.',
    effects: { labBonusExtra: 2, labEnergySave: 3 },
  },
  {
    id: 'budget_ctrl',
    branch: 'keuangan',
    branchLabel: 'Keuangan & Pajak',
    tier: 3,
    requiresId: 'excel_macro',
    name: 'Pengendalian Anggaran Pribadi',
    icon: '💼',
    costSp: 2,
    perkSummary: 'Potongan 25% biaya hidup mingguan & +15% imbalan kontrak keuangan.',
    effects: { livingCostDiscountRate: 0.25, contractMoneyMultiplier: 0.15 },
  },

  // Marketing & Ritel
  {
    id: 'copy_aida',
    branch: 'marketing',
    branchLabel: 'Marketing & Ritel',
    tier: 1,
    name: 'Strategi Persuasi & AIDA',
    icon: '✍️',
    costSp: 1,
    perkSummary: '+15% tambahan Reputasi dari setiap aktivitas & misi sosial.',
    effects: { repMultiplier: 0.15 },
  },
  {
    id: 'retail_pricing',
    branch: 'marketing',
    branchLabel: 'Marketing & Ritel',
    tier: 2,
    requiresId: 'copy_aida',
    name: 'Negosiasi Harga & Ritel Modern',
    icon: '🏷️',
    costSp: 2,
    perkSummary: 'Diskon belanja 15% di seluruh Kantin, Pasar Malam & Toko Kampus.',
    effects: { shopDiscountRate: 0.15 },
  },
  {
    id: 'global_comm',
    branch: 'marketing',
    branchLabel: 'Marketing & Ritel',
    tier: 3,
    requiresId: 'retail_pricing',
    name: 'Komunikasi Bisnis Global',
    icon: '🌐',
    costSp: 2,
    perkSummary: '+20% pendapatan kontrak jasa, turis & ekspor.',
    effects: { contractMoneyMultiplier: 0.2, repMultiplier: 0.1 },
  },

  // Operasional & HR
  {
    id: 'stamina_fit',
    branch: 'operasional',
    branchLabel: 'Operasional & HR',
    tier: 1,
    name: 'Manajemen Ritme & Stamina',
    icon: '🏃',
    costSp: 1,
    perkSummary: 'Mengurangi kelelahan hujan di luar ruang sebesar 30%.',
    effects: { rainStaminaSaveRate: 0.3 },
  },
  {
    id: 'sop_lean',
    branch: 'operasional',
    branchLabel: 'Operasional & HR',
    tier: 2,
    requiresId: 'stamina_fit',
    name: 'Alur Kerja Lean SOP',
    icon: '📋',
    costSp: 2,
    perkSummary: 'Hemat -4 Energi tiap latihan Lab & tambahan efisiensi operasional.',
    effects: { labEnergySave: 4 },
  },
  {
    id: 'hr_mentor',
    branch: 'operasional',
    branchLabel: 'Operasional & HR',
    tier: 3,
    requiresId: 'sop_lean',
    name: 'Kepemimpinan & Diplomasi Tim',
    icon: '🤝',
    costSp: 2,
    perkSummary: '+4 bonus afinitas otomatis pada setiap dialog positif NPC.',
    effects: { affinityBonus: 4 },
  },

  // Kewirausahaan & BIZHUB
  {
    id: 'umkm_margin',
    branch: 'kewirausahaan',
    branchLabel: 'Kewirausahaan BIZHUB',
    tier: 1,
    name: 'Optimalisasi Margin UMKM',
    icon: '📈',
    costSp: 1,
    perkSummary: '+15% imbalan dari kontrak kurir suplai & proyek UMKM.',
    effects: { contractMoneyMultiplier: 0.15 },
  },
  {
    id: 'travel_pass',
    branch: 'kewirausahaan',
    branchLabel: 'Kewirausahaan BIZHUB',
    tier: 2,
    requiresId: 'umkm_margin',
    name: 'Kartu Mobilitas Korporat',
    icon: '🚌',
    costSp: 2,
    perkSummary: 'Diskon 50% tarif Bus Wisata & akses cepat antar-wilayah Malang.',
    effects: { busDiscountRate: 0.5 },
  },
  {
    id: 'bizhub_pitch',
    branch: 'kewirausahaan',
    branchLabel: 'Kewirausahaan BIZHUB',
    tier: 3,
    requiresId: 'travel_pass',
    name: 'Direktur Inkubator BIZHUB',
    icon: '🏆',
    costSp: 2,
    perkSummary: 'Buka Tender Eksklusif BIZHUB + bonus 20% imbalan seluruh kontrak PKL.',
    effects: { unlockExclusiveTender: true, contractMoneyMultiplier: 0.2 },
  },
];

export interface SkillModifiers {
  labBonusExtra: number;
  labEnergySave: number;
  livingCostDiscountRate: number;
  shopDiscountRate: number;
  repMultiplier: number;
  contractMoneyMultiplier: number;
  rainStaminaSaveRate: number;
  busDiscountRate: number;
  affinityBonus: number;
  unlockExclusiveTender: boolean;
}

export function getSkillModifiers(unlockedSkillIds: string[]): SkillModifiers {
  const owned = new Set(Array.isArray(unlockedSkillIds) ? unlockedSkillIds : []);
  const mod: SkillModifiers = {
    labBonusExtra: 0,
    labEnergySave: 0,
    livingCostDiscountRate: 0,
    shopDiscountRate: 0,
    repMultiplier: 1,
    contractMoneyMultiplier: 1,
    rainStaminaSaveRate: 0,
    busDiscountRate: 0,
    affinityBonus: 0,
    unlockExclusiveTender: false,
  };
  for (const node of SKILL_TREE_NODES) {
    if (!owned.has(node.id)) continue;
    const fx = node.effects;
    if (fx.labBonusExtra) mod.labBonusExtra += fx.labBonusExtra;
    if (fx.labEnergySave) mod.labEnergySave += fx.labEnergySave;
    if (fx.livingCostDiscountRate) mod.livingCostDiscountRate = Math.min(0.6, mod.livingCostDiscountRate + fx.livingCostDiscountRate);
    if (fx.shopDiscountRate) mod.shopDiscountRate = Math.min(0.45, mod.shopDiscountRate + fx.shopDiscountRate);
    if (fx.repMultiplier) mod.repMultiplier += fx.repMultiplier;
    if (fx.contractMoneyMultiplier) mod.contractMoneyMultiplier += fx.contractMoneyMultiplier;
    if (fx.rainStaminaSaveRate) mod.rainStaminaSaveRate = Math.min(0.7, mod.rainStaminaSaveRate + fx.rainStaminaSaveRate);
    if (fx.busDiscountRate) mod.busDiscountRate = Math.min(0.75, mod.busDiscountRate + fx.busDiscountRate);
    if (fx.affinityBonus) mod.affinityBonus += fx.affinityBonus;
    if (fx.unlockExclusiveTender) mod.unlockExclusiveTender = true;
  }
  return mod;
}

export function getSkillPointsSummary(input: {
  completedCourses: number;
  labSuccess: number;
  questsDoneCount: number;
  collectiblesCount: number;
  contractsDoneCount: number;
  unlockedSkillIds: string[];
}): { earnedSp: number; spentSp: number; availableSp: number } {
  const earnedSp =
    Math.max(0, input.completedCourses) +
    Math.floor(Math.max(0, input.labSuccess) / 2) +
    Math.floor(Math.max(0, input.questsDoneCount) / 2) +
    Math.floor(Math.max(0, input.collectiblesCount) / 2) +
    Math.floor(Math.max(0, input.contractsDoneCount) / 2) +
    1; // 1 starter SP for new students
  const owned = new Set(Array.isArray(input.unlockedSkillIds) ? input.unlockedSkillIds : []);
  let spentSp = 0;
  for (const node of SKILL_TREE_NODES) {
    if (owned.has(node.id)) spentSp += node.costSp;
  }
  return {
    earnedSp,
    spentSp,
    availableSp: Math.max(0, earnedSp - spentSp),
  };
}

export function canUnlockSkill(
  skillId: string,
  unlockedSkillIds: string[],
  availableSp: number,
): { ok: boolean; reason?: string; node?: SkillNodeDef } {
  const node = SKILL_TREE_NODES.find((n) => n.id === skillId);
  if (!node) return { ok: false, reason: 'Keahlian tidak ditemukan.' };
  const owned = new Set(Array.isArray(unlockedSkillIds) ? unlockedSkillIds : []);
  if (owned.has(skillId)) return { ok: false, reason: 'Keahlian ini sudah dikuasai.' };
  if (node.requiresId && !owned.has(node.requiresId)) {
    const req = SKILL_TREE_NODES.find((n) => n.id === node.requiresId);
    return { ok: false, reason: `Pelajari dulu: ${req ? req.name : node.requiresId}.` };
  }
  if (availableSp < node.costSp) {
    return { ok: false, reason: `Butuh ${node.costSp} SP (tersedia ${availableSp} SP).` };
  }
  return { ok: true, node };
}

// ---------- Vehicle Career Rules & Supply-Chain Courier Contracts ----------

export interface VehicleLicenseRule {
  vehicleId: 'walk' | 'bike' | 'scooter' | 'car' | 'bus';
  label: string;
  freeAtCourses: number;
  licenseCost: number;
}

export const VEHICLE_LICENSE_RULES: VehicleLicenseRule[] = [
  { vehicleId: 'walk', label: 'Jalan Kaki / Lari', freeAtCourses: 0, licenseCost: 0 },
  { vehicleId: 'bike', label: 'Sepeda Kampus', freeAtCourses: 0, licenseCost: 0 },
  { vehicleId: 'scooter', label: 'Sepeda Motor (SIM C)', freeAtCourses: 3, licenseCost: 45000 },
  { vehicleId: 'car', label: 'Mobil Kampus (SIM A)', freeAtCourses: 6, licenseCost: 90000 },
  { vehicleId: 'bus', label: 'Pass Bus Wisata VIP', freeAtCourses: 8, licenseCost: 110000 },
];

export function checkVehicleAccess(
  vehicleId: string,
  vehicleMode: 'career' | 'sandbox',
  ownedVehicles: string[],
  completedCourses: number,
): { allowed: boolean; rule?: VehicleLicenseRule; reason?: string } {
  if (vehicleMode !== 'career' || vehicleId === 'walk' || vehicleId === 'bike') {
    return { allowed: true };
  }
  if (Array.isArray(ownedVehicles) && ownedVehicles.includes(vehicleId)) {
    return { allowed: true };
  }
  const rule = VEHICLE_LICENSE_RULES.find((r) => r.vehicleId === vehicleId);
  if (!rule) return { allowed: true };
  if (completedCourses >= rule.freeAtCourses) {
    return { allowed: true, rule };
  }
  return {
    allowed: false,
    rule,
    reason: `Mode Karier: ${rule.label} terbuka otomatis setelah lulus ${rule.freeAtCourses} MK, atau tebus izin Rp${rule.licenseCost.toLocaleString('id-ID')} di Garasi.`,
  };
}

export interface DeliveryContractDef {
  id: string;
  title: string;
  loreChain: string;
  fromLabel: string;
  toLabel: string;
  toX: number;
  toZ: number;
  rewardMoney: number;
  rewardRep: number;
  energyCost: number;
  recommendedVehicle: 'bike' | 'scooter' | 'car';
}

export const DELIVERY_CONTRACTS: DeliveryContractDef[] = [
  {
    id: 'deliv_krs_bizhub',
    title: 'Kurir Berkas Legalitas UMKM (BAAK → BIZHUB)',
    loreChain: 'Mengantarkan dokumen NIB & NPWP mahasiswa inkubator ke kantor BIZHUB timur.',
    fromLabel: 'Gedung AA / BAAK',
    toLabel: 'Gedung BIZHUB (Timur)',
    toX: 94.5,
    toZ: -21,
    rewardMoney: 28000,
    rewardRep: 7,
    energyCost: 8,
    recommendedVehicle: 'bike',
  },
  {
    id: 'deliv_dinoyo_pm',
    title: 'Suplai Bahan Kuliner Malang (Dinoyo → Pasar Malam)',
    loreChain: 'Menghubungkan rantai pasok pedagang Pasar Tradisional Dinoyo ke stan bakso Pasar Malam.',
    fromLabel: 'Mal & Pasar Dinoyo',
    toLabel: 'Stan Bakso Pasar Malam',
    toX: -324,
    toZ: 306.25,
    rewardMoney: 48000,
    rewardRep: 11,
    energyCost: 12,
    recommendedVehicle: 'scooter',
  },
  {
    id: 'deliv_museum_perpus',
    title: 'Ekspedisi Arsip Sejarah Ekonomi (Museum → Graha Pustaka)',
    loreChain: 'Membawa salinan manuskrip administrasi niaga dari Museum Sains ke perpustakaan kampus.',
    fromLabel: 'Museum Sains Barat Laut',
    toLabel: 'Graha Pustaka Polinema',
    toX: -42,
    toZ: -17.5,
    rewardMoney: 52000,
    rewardRep: 12,
    energyCost: 12,
    recommendedVehicle: 'car',
  },
  {
    id: 'deliv_pantai_kopma',
    title: 'Distribusi Kelapa & Suvenir Pesisir (Pantai → Kopma)',
    loreChain: 'Mengirim stok produk kemitraan Kafe Pesisir ke etalase Kopma Polinema.',
    fromLabel: 'Pantai Tropis Selatan',
    toLabel: 'Kantin & Kopma Polinema',
    toX: 43.75,
    toZ: 59.5,
    rewardMoney: 56000,
    rewardRep: 13,
    energyCost: 14,
    recommendedVehicle: 'car',
  },
];

// ---------- Endgame PKL / Startup BIZHUB KPI Contracts ----------

export interface PklContractDef {
  id: string;
  clientName: string;
  title: string;
  minCourses: number;
  requiresExclusiveSkill?: boolean;
  scenario: string;
  metricPrompt: string;
  options: { label: string; kpiScore: number; feedback: string }[];
  basePayout: number;
  baseRep: number;
}

export const PKL_CONTRACTS: PklContractDef[] = [
  {
    id: 'pkl_audit_pajak',
    clientName: 'CV Sinar Agro Malang',
    title: 'Restrukturisasi PPN & Kas Bulanan',
    minCourses: 4,
    scenario: 'Omzet PKP bulan ini Rp200.000.000 dengan PPN Masukan sah Rp14.000.000. PPN Keluaran (12% × DPP 11/12 = 11% efektif) sebesar Rp22.000.000.',
    metricPrompt: 'Berapa setoran PPN Kurang Bayar yang wajib dilaporkan ke kas negara agar terhindar sanksi administrasi?',
    options: [
      { label: 'Rp8.000.000 (PPN Keluaran Rp22jt − PPN Masukan Rp14jt)', kpiScore: 100, feedback: 'Tepat! Rekonsiliasi faktur akurat, CV Sinar Agro terhindar dari denda pajak.' },
      { label: 'Rp22.000.000 tanpa mengkreditkan PPN Masukan', kpiScore: 45, feedback: 'Perusahaan rugi arus kas Rp14 juta karena lupa mengkreditkan Pajak Masukan.' },
      { label: 'Rp36.000.000 dijumlahkan semuanya', kpiScore: 20, feedback: 'Salah hitung total! Manajemen menolak laporan keuangan.' },
    ],
    basePayout: 85000,
    baseRep: 16,
  },
  {
    id: 'pkl_funnel_ritel',
    clientName: 'Kopi Arjuno Roastery',
    title: 'Optimasi ROAS & Margin Kemasan',
    minCourses: 6,
    scenario: 'Biaya iklan digital Rp2.500.000 menghasilkan omzet Rp12.500.000, namun margin kotor produk hanya 30% (Rp3.750.000).',
    metricPrompt: 'Langkah manajerial terbaik untuk meningkatkan laba bersih bulan depan adalah…',
    options: [
      { label: 'Meningkatkan AOV lewat paket bundling & retargeting pelanggan lama agar ROAS & margin bersih naik', kpiScore: 100, feedback: 'Brilian! Bundling menaikkan Average Order Value tanpa membengkakkan biaya akuisisi.' },
      { label: 'Memotong harga jual 40% terus-menerus tanpa menaikkan volume', kpiScore: 30, feedback: 'Margin kotor langsung negatif dan kas terkuras.' },
      { label: 'Menghapus layanan pelanggan agar hemat gaji', kpiScore: 40, feedback: 'Tingkat repeat order anjlok akibat ulasan buruk.' },
    ],
    basePayout: 105000,
    baseRep: 18,
  },
  {
    id: 'pkl_exclusive_tender',
    clientName: 'BUMDes Wisata Malang Raya',
    title: 'Tender Konsultan Ekosistem Wisata Terpadu',
    minCourses: 8,
    requiresExclusiveSkill: true,
    scenario: 'Pasar Malam, Pantai Selatan, dan Pegunungan Arjuno ingin menggabungkan sistem tiket terusan lintas-destinasi agar okupansi hari kerja naik 35%.',
    metricPrompt: 'Skema paket bisnis lintas-wilayah yang paling berkelanjutan secara keuangan & operasional adalah…',
    options: [
      { label: 'Tiket Terusan Dinamis + voucher F&B Kopma/Pasar Malam + pembagian hasil berbasis scan QR per wahana', kpiScore: 100, feedback: 'Tender dimenangkan mutlak! Audit pembagian hasil transparan dan okupansi melonjak.' },
      { label: 'Memberi tiket gratis selamanya tanpa sponsor atau mitra F&B', kpiScore: 25, feedback: 'Defisit operasional tidak tertutup pada minggu kedua.' },
      { label: 'Membatasi wisatawan hanya boleh datang 1 jam di siang hari', kpiScore: 35, feedback: 'Menghancurkan trafik kuliner malam dan sunset pantai.' },
    ],
    basePayout: 160000,
    baseRep: 26,
  },
];

// ---------- Pillar 2 & 3: Archive Collectibles, 3-Act Story & Branching NPC Dialogues ----------

export interface ArchiveCollectibleDef {
  id: string;
  title: string;
  regionLabel: string;
  x: number;
  z: number;
  loreText: string;
  rewardMoney: number;
  rewardRep: number;
}

export const ARCHIVE_COLLECTIBLES: ArchiveCollectibleDef[] = [
  {
    id: 'arsip_aa_statuta',
    title: 'Arsip #1: Piagam Vokasi Polinema 1982',
    regionLabel: 'Taman Timur Plaza AA',
    x: 27.1,
    z: 31.5,
    loreText: 'Catatan sejarah berdirinya pendidikan politeknik bisnis terapan yang menekankan 60% praktik administrasi & niaga nyata.',
    rewardMoney: 20000,
    rewardRep: 5,
  },
  {
    id: 'arsip_danau_inspirasi',
    title: 'Arsip #2: Jurnal Pendiri BIZHUB',
    regionLabel: 'Tepi Utara Danau Cinta',
    x: 35.0,
    z: -84.9,
    loreText: 'Sketsa ide awal mahasiswa tingkat akhir di tepi danau yang mengubah tugas kuliah menjadi inkubator UMKM kampus.',
    rewardMoney: 22000,
    rewardRep: 5,
  },
  {
    id: 'arsip_suhat_niaga',
    title: 'Arsip #3: Peta Koridor Niaga Suhat',
    regionLabel: 'Trotoar Ruko Suhat Barat',
    x: -180.25,
    z: 110.25,
    loreText: 'Studi kepadatan mikro-bisnis mahasiswa sepanjang Jl. Soekarno-Hatta: fotokopi, kedai kopi, hingga laundry ekspres.',
    rewardMoney: 25000,
    rewardRep: 6,
  },
  {
    id: 'arsip_jembatan_brantas',
    title: 'Arsip #4: Dokumen Logistik Jembatan Brantas',
    regionLabel: 'Sisi Selatan Jembatan Batu',
    x: 14.35,
    z: 220.5,
    loreText: 'Analisis efisiensi waktu tempuh kurir antar-kampus menuju koridor wisata selatan sebelum dan sesudah jembatan dibangun.',
    rewardMoney: 25000,
    rewardRep: 6,
  },
  {
    id: 'arsip_pasar_malam_ledger',
    title: 'Arsip #5: Buku Kas Pedagang Bakso Legendaris',
    regionLabel: 'Teras Pasar Malam Raya',
    x: -324.0,
    z: 336.0,
    loreText: 'Catatan arus kas harian sederhana yang membuktikan pemisahan uang pribadi & modal usaha menjaga warung bertahan 15 tahun.',
    rewardMoney: 30000,
    rewardRep: 7,
  },
  {
    id: 'arsip_zoo_ekosistem',
    title: 'Arsip #6: Rencana Induk Konservasi & Ekowisata',
    regionLabel: 'Gerbang Safari Zoo',
    x: 324.0,
    z: 336.0,
    loreText: 'Dokumen tata kelola pakan satwa & edukasi pengunjung tanpa merusak habitat alami.',
    rewardMoney: 30000,
    rewardRep: 7,
  },
  {
    id: 'arsip_museum_arsip',
    title: 'Arsip #7: Katalog Sistem Filing Klasik Nusantara',
    regionLabel: 'Pelataran Museum Sains',
    x: -376.0,
    z: -217.0,
    loreText: 'Evolusi pengarsipan kronologis & subjek dari lemari kartu hingga database relasional SQL.',
    rewardMoney: 32000,
    rewardRep: 8,
  },
  {
    id: 'arsip_arjuno_puncak',
    title: 'Arsip #8: Cetak Biru Manajemen Event Outdoor Arjuno',
    regionLabel: 'Pos Hutan Pinus Arjuno',
    x: -28.0,
    z: -399.0,
    loreText: 'SOP mitigasi cuaca, logistik tenda, dan rute evakuasi wisata alam berstandar nasional.',
    rewardMoney: 40000,
    rewardRep: 10,
  },
];

export interface StoryActSummary {
  actNumber: 1 | 2 | 3;
  actTitle: string;
  subtitle: string;
  objectiveTitle: string;
  narrativeBeat: string;
  progressPct: number;
  actsCompleted: number;
}

export function computeStoryArcState(input: {
  completedCourses: number;
  questsDoneCount: number;
  collectiblesCount: number;
  contractsDoneCount: number;
  capstoneDone: boolean;
}): StoryActSummary {
  const { completedCourses, questsDoneCount, collectiblesCount, contractsDoneCount, capstoneDone } = input;
  if (capstoneDone) {
    return {
      actNumber: 3,
      actTitle: 'Babak III · Sarjana Vokasi & Ekosistem Malang Raya',
      subtitle: 'Sidang Komprehensif Tuntas · Karier & Startup BIZHUB Terbuka',
      objectiveTitle: 'Pimpin kontrak konsultan PKL, kumpulkan 8 Arsip Sejarah & bantu teman di Mabar.',
      narrativeBeat: 'Setelah lulus Sidang Akhir dan Prosesi Wisuda Graha Polinema, namamu dipercaya mitra usaha Malang Raya untuk memimpin proyek ekowisata & UMKM.',
      progressPct: 100,
      actsCompleted: 3,
    };
  }
  if (completedCourses >= 12) {
    return {
      actNumber: 3,
      actTitle: 'Babak III · Sidang Komprehensif & Peluncuran Karier',
      subtitle: 'Menuju Air Mancur Plaza & Graha Polinema',
      objectiveTitle: 'Selesaikan Sidang Komprehensif di Air Mancur Plaza untuk membuka Prosesi Wisuda!',
      narrativeBeat: 'Seluruh 24 SKS telah tuntas. Dewan penguji D3 Adbis menantimu di Bundaran Plaza untuk membuktikan penguasaan kasus bisnis terpadu.',
      progressPct: 88,
      actsCompleted: 2,
    };
  }
  if (completedCourses >= 4 || questsDoneCount >= 2 || contractsDoneCount >= 1) {
    const pct = Math.min(82, Math.round(35 + (completedCourses / 12) * 42 + Math.min(5, collectiblesCount) * 1.5));
    return {
      actNumber: 2,
      actTitle: 'Babak II · Krisis UMKM & Kompetisi Vokasi',
      subtitle: 'Integrasi Kampus, Pasar Malam, BIZHUB & Malang Raya',
      objectiveTitle: `Tuntaskan minimal 12 MK (${completedCourses}/12), proyek BIZHUB/Kurir, dan misi wisata wilayah.`,
      narrativeBeat: 'Jaringan UMKM Pasar Malam, Pasar Dinoyo, dan BIZHUB menghadapi lonjakan biaya & tantangan digitalisasi. Terapkan ilmu Pajak, Ritel, Excel & Pemasaran untuk menyelamatkan mereka!',
      progressPct: pct,
      actsCompleted: 1,
    };
  }
  const act1Pct = Math.min(34, Math.round(10 + completedCourses * 6 + collectiblesCount * 2));
  return {
    actNumber: 1,
    actTitle: 'Babak I · Orientasi & Adaptasi Mahasiswa Baru',
    subtitle: 'Menjelajahi Polinema, Ambil KRS & Membangun Kebiasaan Akademik',
    objectiveTitle: `Ambil KRS di Gedung AA, selesaikan 4 MK pertama (${completedCourses}/4) & temukan Arsip Kampus.`,
    narrativeBeat: 'Hari pertamamu sebagai mahasiswa D3 Administrasi Bisnis Polinema dimulai di Jalur 2 Soekarno-Hatta. Kenali para dosen, kelola uang saku mingguan, dan raih fondasi akademikmu.',
    progressPct: act1Pct,
    actsCompleted: 0,
  };
}

export interface BranchingChoiceDef {
  id: string;
  label: string;
  replyText: string;
  affinityDelta: number;
  repDelta: number;
  moneyDelta: number;
  energyDelta: number;
}

export interface BranchingDialogueDef {
  npcKey: string;
  npcDisplayName: string;
  prompt: string;
  choices: BranchingChoiceDef[];
}

export const BRANCHING_DIALOGUES: Record<string, BranchingDialogueDef> = {
  bu_tari: {
    npcKey: 'bu_tari',
    npcDisplayName: 'Bu Tari (Staf BAAK)',
    prompt: 'Ada mahasiswa baru kebingungan menyusun jadwal KRS dan lupa syarat presensi 75%. Sikapmu?',
    choices: [
      {
        id: 'help_detail',
        label: 'Luangkan 10 menit menjelaskan paket KRS & cara cek KHS dengan ramah',
        replyText: 'Terima kasih banyak! Bantuanmu sangat menenangkan adik tingkat, Bu Tari catat dedikasi kepemimpinanmu.',
        affinityDelta: 12,
        repDelta: 6,
        moneyDelta: 0,
        energyDelta: -3,
      },
      {
        id: 'guide_board',
        label: 'Arahkan langsung ke Mading Kampus & loket Dosen Wali secara ringkas',
        replyText: 'Cepat dan efektif! Alur antrean BAAK tetap lancar berkat arahannya yang jelas.',
        affinityDelta: 7,
        repDelta: 4,
        moneyDelta: 0,
        energyDelta: 0,
      },
      {
        id: 'ignore_rush',
        label: 'Lewati saja karena buru-buru mengejar bonus mini-game',
        replyText: 'Hmm, kecepatan memang penting, tapi kepekaan sosial di lingkungan administrasi juga dinilai lho.',
        affinityDelta: -3,
        repDelta: 0,
        moneyDelta: 0,
        energyDelta: 0,
      },
    ],
  },
  pak_hendra: {
    npcKey: 'pak_hendra',
    npcDisplayName: 'Pak Hendra (Dosen Wali AB)',
    prompt: 'Tim kelompokmu sempat berbeda pendapat soal pembagian tugas analisis laporan laba rugi. Apa strategi komunikasimu?',
    choices: [
      {
        id: 'facilitate_tna',
        label: 'Petakan kekuatan tiap anggota (Excel vs Copywriting) lalu buat jadwal milestone transparan',
        replyText: 'Luar biasa! Pendekatan berbasis kompetensi seperti inilah yang dicari perusahaan saat magang nanti.',
        affinityDelta: 14,
        repDelta: 8,
        moneyDelta: 10000,
        energyDelta: -2,
      },
      {
        id: 'take_all',
        label: 'Kerjakan semua sendirian diam-diam agar cepat selesai',
        replyText: 'Hasilnya memang cepat, tapi tim tidak ikut belajar. Ke depan coba delegasikan lebih sehat ya.',
        affinityDelta: 2,
        repDelta: 2,
        moneyDelta: 0,
        energyDelta: -8,
      },
    ],
  },
  bang_jaka: {
    npcKey: 'bang_jaka',
    npcDisplayName: 'Bang Jaka (Pasar Malam)',
    prompt: 'Penjualan stan UMKM malam ini sepi saat mendung. Strategi promosi dadakan apa yang kamu sarankan?',
    choices: [
      {
        id: 'bundle_promo',
        label: 'Buat paket bundling Bakso + Es Teh + voucher foto Bianglala bagi pembeli berdua',
        replyText: 'Gila, antrean langsung mengular! Ini bonus uang lelah dari paguyuban pedagang Pasar Malam.',
        affinityDelta: 14,
        repDelta: 9,
        moneyDelta: 20000,
        energyDelta: -4,
      },
      {
        id: 'price_war',
        label: 'Banting harga 50% di bawah modal pokok agar laku',
        replyText: 'Pembeli ramai sih, tapi pedagang malah nombok modal kuah dan dagingnya!',
        affinityDelta: 1,
        repDelta: 1,
        moneyDelta: 0,
        energyDelta: 0,
      },
    ],
  },
  pak_tarno: {
    npcKey: 'pak_tarno',
    npcDisplayName: 'Pak Tarno (Zookeeper Zoo)',
    prompt: 'Seorang pengunjung hampir memberi makanan ringan kemasan ke kandang Singa. Tindakanmu?',
    choices: [
      {
        id: 'educate_calm',
        label: 'Tegur sopan dengan edukasi biologi & arahkan ke loket pakan resmi herbivora/flamingo',
        replyText: 'Sikap hospitality & konservasi kelas atas! Satwa aman, pengunjung pun paham tanpa tersinggung.',
        affinityDelta: 15,
        repDelta: 10,
        moneyDelta: 15000,
        energyDelta: -2,
      },
      {
        id: 'shout_harsh',
        label: 'Bentak pengunjung keras-keras di depan umum',
        replyText: 'Satwa memang terselamatkan, namun cara menegur yang kasar membuat suasana wisata tidak nyaman.',
        affinityDelta: 3,
        repDelta: 1,
        moneyDelta: 0,
        energyDelta: 0,
      },
    ],
  },
  pak_arif: {
    npcKey: 'pak_arif',
    npcDisplayName: 'Pak Arif W. (Auditor Keuangan & Pajak)',
    prompt: 'Laporan laba rugimu menunjukkan laba bersih positif, tetapi kas tunai menipis karena stok menumpuk dan piutang menunggak. Langkah perbaikanmu?',
    choices: [
      {
        id: 'audit_cash_eoq',
        label: 'Pangkas overstock pakai EOQ, tagih piutang cepat, dan sisihkan PPh Final 0,5% sejak awal',
        replyText: 'Presisi manajerial! Arus kas kembali sehat dan catatan pajakmu lolos audit tanpa denda.',
        affinityDelta: 14,
        repDelta: 7,
        moneyDelta: 15000,
        energyDelta: -3,
      },
      {
        id: 'ignore_cashflow',
        label: 'Tambah utang konsumtif dulu untuk menutup biaya harian tanpa cek HPP',
        replyText: 'Hati-hati, profit di atas kertas tidak akan menyelamatkan bisnis kalau kas tunainya macet.',
        affinityDelta: 1,
        repDelta: 0,
        moneyDelta: 0,
        energyDelta: 0,
      },
    ],
  },
  bu_nadia: {
    npcKey: 'bu_nadia',
    npcDisplayName: 'Bu Nadia R. (Mentor Strategi & Legal BIZHUB)',
    prompt: 'Produkmu mulai dikenal di kampus dan ada tawaran pasok rutin kantin fakultas. Syarat pertama yang kamu siapkan?',
    choices: [
      {
        id: 'prepare_nib_sop',
        label: 'Resmikan NIB via OSS, tulis SOP kualitas produk, dan rapikan kontrak kerja sama',
        replyText: 'Langkah founder sejati! Dengan NIB dan SOP, booth BIZHUB-mu siap menerima order institusi.',
        affinityDelta: 14,
        repDelta: 8,
        moneyDelta: 15000,
        energyDelta: -3,
      },
      {
        id: 'verbal_only',
        label: 'Setujui lisan saja supaya cepat jalan tanpa perjanjian tertulis',
        replyText: 'Kesepakatan lisan rawan sengketa saat volume order naik. Biasakan hitam di atas putih ya.',
        affinityDelta: 2,
        repDelta: 1,
        moneyDelta: 0,
        energyDelta: 0,
      },
    ],
  },
  mas_bagas: {
    npcKey: 'mas_bagas',
    npcDisplayName: 'Mas Bagas (Pemasok Bahan Malang)',
    prompt: 'Harga bahan baku naik 12% minggu ini. Bagaimana kamu bernegosiasi agar margin usahamu tetap aman?',
    choices: [
      {
        id: 'contract_bulk_schedule',
        label: 'Ajukan komitmen order rutin mingguan 2 paket sekaligus untuk mengunci harga grosir',
        replyText: 'Deal! Komitmen ordermu memudahkan gudang kami, jadi kuota diskon grosir langsung kubuka untukmu.',
        affinityDelta: 15,
        repDelta: 5,
        moneyDelta: 10000,
        energyDelta: -3,
      },
      {
        id: 'switch_low_quality',
        label: 'Paksa minta bahan termurah meski kualitas rasa dan kemasan turun drastis',
        replyText: 'Harga memang turun sesaat, tapi pelanggan bisa kabur kalau kualitas turun.',
        affinityDelta: 2,
        repDelta: 0,
        moneyDelta: 0,
        energyDelta: 0,
      },
    ],
  },
  rina_loyal: {
    npcKey: 'rina_loyal',
    npcDisplayName: 'Rina (Ketua Komunitas Pembeli)',
    prompt: 'Dua pembeli mengeluh antrean lambat saat jam istirahat siang. Apa respon layanan pelangganmu?',
    choices: [
      {
        id: 'fast_recovery_voucher',
        label: 'Minta maaf tulus, percepat alur pre-order QR, dan beri kupon stempel loyalti',
        replyText: 'Keren! Komunitas langsung memuji respons cepatmu dan mengajak teman sekelas ikut order.',
        affinityDelta: 15,
        repDelta: 6,
        moneyDelta: 10000,
        energyDelta: -3,
      },
      {
        id: 'blame_queue',
        label: 'Biarkan saja karena pembeli dianggap wajar menunggu lama',
        replyText: 'Kehilangan satu pelanggan yang kecewa bisa menyebar ke sepuluh calon pembeli lain lho.',
        affinityDelta: -2,
        repDelta: 0,
        moneyDelta: 0,
        energyDelta: 0,
      },
    ],
  },
};

export function resolveDialogueChoice(
  npcKey: string,
  choiceId: string,
  skillModifiers: SkillModifiers,
): BranchingChoiceDef | null {
  const dlg = BRANCHING_DIALOGUES[npcKey];
  if (!dlg) return null;
  const ch = dlg.choices.find((c) => c.id === choiceId);
  if (!ch) return null;
  return {
    ...ch,
    affinityDelta: ch.affinityDelta > 0 ? ch.affinityDelta + skillModifiers.affinityBonus : ch.affinityDelta,
    repDelta: Math.round(ch.repDelta * skillModifiers.repMultiplier),
  };
}

// ---------- Pillar 8: Live-Ops Seasonal Events & Learning Analytics ----------

export interface SeasonalEventDef {
  id: 'pkkmb_maba' | 'bazar_bizhub' | 'brevet_pajak';
  title: string;
  badge: string;
  weeksLabel: string;
  desc: string;
  bannerSubtitle: string;
  repMultiplier: number;
  moneyMultiplier: number;
  labBonusExtra: number;
}

export const SEASONAL_EVENTS: SeasonalEventDef[] = [
  {
    id: 'pkkmb_maba',
    title: 'Pekan PKKMB & Orientasi Kampus Polinema',
    badge: '🎓 Event Awal Semester',
    weeksLabel: 'Minggu 1–5',
    desc: 'Bonus +25% Reputasi dari dialog NPC, aktivitas sosial, dan penjelajahan stampel gedung.',
    bannerSubtitle: 'SELAMAT DATANG MABA D3 ADBIS · BONUS +25% REPUTASI SOSIAL',
    repMultiplier: 1.25,
    moneyMultiplier: 1.0,
    labBonusExtra: 0,
  },
  {
    id: 'bazar_bizhub',
    title: 'Expo Bazar UMKM & Kewirausahaan BIZHUB',
    badge: '🚀 Pekan Bisnis & Pasar Malam',
    weeksLabel: 'Minggu 6–11',
    desc: 'Bonus +30% pendapatan kontrak kurir suplai, PKL & simulasi UMKM di BIZHUB/Pasar Malam.',
    bannerSubtitle: 'EXPO BIZHUB & UMKM MALANG · BONUS +30% PROFIT KONTRAK',
    repMultiplier: 1.1,
    moneyMultiplier: 1.3,
    labBonusExtra: 1,
  },
  {
    id: 'brevet_pajak',
    title: 'Pekan Brevet Pajak, Excel & Persiapan UAS',
    badge: '📊 Pekan Intensif Vokasi',
    weeksLabel: 'Minggu 12–16',
    desc: 'Tambahan +3 poin bonus praktik Lab Komputer & fokus kesiapan Sidang Akhir.',
    bannerSubtitle: 'PEKAN BREVET PAJAK & EXCEL · +3 BONUS LAB KOMPUTER',
    repMultiplier: 1.1,
    moneyMultiplier: 1.15,
    labBonusExtra: 3,
  },
];

export function getActiveSeasonalEvent(week: number, overrideEventId?: string | null): SeasonalEventDef {
  if (overrideEventId) {
    const manual = SEASONAL_EVENTS.find((e) => e.id === overrideEventId);
    if (manual) return manual;
  }
  if (week <= 5) return SEASONAL_EVENTS[0];
  if (week <= 11) return SEASONAL_EVENTS[1];
  return SEASONAL_EVENTS[2];
}

export interface AnalyticsCourseInput {
  id: string;
  name: string;
  short: string;
  finalScore: number;
  done: boolean;
  masteryScore: number;
  weakCount: number;
}

export interface AnalyticsSummary {
  completedCount: number;
  totalCourses: number;
  ipk: number;
  avgMasteryPct: number;
  examReadinessPct: number;
  strongestCourse: string;
  focusNeededCourses: string[];
  certificateTier: 'Sertifikat Dasar' | 'Sertifikat Madya' | 'Sertifikat Utama Vokasi D3';
  certificateEligible: boolean;
}

export function computeAnalyticsSummary(courses: AnalyticsCourseInput[], ipk: number, capstoneDone: boolean): AnalyticsSummary {
  const totalCourses = courses.length || 12;
  const completedCount = courses.filter((c) => c.done).length;
  const masterySum = courses.reduce((s, c) => s + Math.max(0, Math.min(100, c.masteryScore || 0)), 0);
  const avgMasteryPct = Math.round(masterySum / Math.max(1, courses.length));
  const sortedByScore = [...courses].sort((a, b) => (b.finalScore + b.masteryScore) - (a.finalScore + a.masteryScore));
  const strongestCourse = sortedByScore[0] && (sortedByScore[0].finalScore > 0 || sortedByScore[0].masteryScore > 0)
    ? sortedByScore[0].short
    : 'Belum ada data nilai';
  const focusNeededCourses = courses
    .filter((c) => !c.done || c.weakCount > 0 || c.finalScore < 72)
    .sort((a, b) => a.finalScore - b.finalScore)
    .slice(0, 3)
    .map((c) => c.short);
  const examReadinessPct = Math.min(
    100,
    Math.round((completedCount / totalCourses) * 55 + (avgMasteryPct / 100) * 35 + (ipk / 4) * 10),
  );
  let certificateTier: AnalyticsSummary['certificateTier'] = 'Sertifikat Dasar';
  if (capstoneDone || (completedCount >= 10 && ipk >= 3.25)) {
    certificateTier = 'Sertifikat Utama Vokasi D3';
  } else if (completedCount >= 5 && ipk >= 2.6) {
    certificateTier = 'Sertifikat Madya';
  }
  return {
    completedCount,
    totalCourses,
    ipk: Number(ipk.toFixed(2)),
    avgMasteryPct,
    examReadinessPct,
    strongestCourse,
    focusNeededCourses,
    certificateTier,
    certificateEligible: completedCount >= 3,
  };
}

// ---------- Pillar 5: Accessibility Preferences & Smart Next-Step Advisor ----------

export interface AccessibilityPrefs {
  fontScale: 'normal' | 'large';
  colorblindMode: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  voiceMode: 'expressive' | 'tts';
  vehicleMode: 'sandbox' | 'career';
}

export const DEFAULT_A11Y_PREFS: AccessibilityPrefs = {
  fontScale: 'normal',
  colorblindMode: false,
  reducedMotion: false,
  highContrast: false,
  voiceMode: 'expressive',
  vehicleMode: 'sandbox',
};

export function sanitizeA11yPrefs(raw: unknown): AccessibilityPrefs {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_A11Y_PREFS };
  const r = raw as Record<string, unknown>;
  return {
    fontScale: r.fontScale === 'large' ? 'large' : 'normal',
    colorblindMode: !!r.colorblindMode,
    reducedMotion: !!r.reducedMotion,
    highContrast: !!r.highContrast,
    voiceMode: r.voiceMode === 'tts' ? 'tts' : 'expressive',
    vehicleMode: r.vehicleMode === 'career' ? 'career' : 'sandbox',
  };
}

export function recommendSmartNextStep(input: {
  energy: number;
  completedCourses: number;
  capstoneDone: boolean;
  availableSp: number;
  collectiblesCount: number;
  isUtsOrUasWeek: boolean;
}): { title: string; reason: string; actionTab: 'status' | 'skills' | 'story' | 'kurir' | 'analytics' | 'jadwal' } {
  if (input.energy < 30) {
    return {
      title: 'Pulihkan Energi di Kantin atau Bangku Plaza',
      reason: `Energi tinggal ${Math.round(input.energy)}%. Makan atau istirahat dulu agar kecepatan lari dan efektivitas belajar kembali optimal.`,
      actionTab: 'status',
    };
  }
  if (input.availableSp >= 1) {
    return {
      title: `Aktifkan Skill Vokasi (${input.availableSp} SP Tersedia)`,
      reason: 'Poin Keahlianmu bisa langsung dipakai untuk bonus Lab Excel, diskon belanja, atau ekstra profit kontrak!',
      actionTab: 'skills',
    };
  }
  if (input.completedCourses >= 12 && !input.capstoneDone) {
    return {
      title: 'Hadapi Sidang Komprehensif di Bundaran Plaza!',
      reason: 'Semua 12 mata kuliah (24 SKS) sudah lulus. Selesaikan Sidang Akhir untuk membuka Prosesi Wisuda!',
      actionTab: 'story',
    };
  }
  if (input.isUtsOrUasWeek) {
    return {
      title: 'Fokus Pekan Ujian (UTS/UAS)',
      reason: 'Cek kesiapan presensi (>=75%) dan pelajari topik lemah di Dashboard Analitik sebelum ujian.',
      actionTab: 'analytics',
    };
  }
  if (input.collectiblesCount < 4) {
    return {
      title: 'Ambil Kontrak Kurir atau Cari Arsip Sejarah Bisnis',
      reason: 'Dapatkan uang saku tambahan, Reputasi, dan Skill Points ekstra dari jalur logistik Malang Raya.',
      actionTab: 'kurir',
    };
  }
  return {
    title: 'Lanjutkan Kuliah di Ruang Kelas 3D',
    reason: 'Tambah penguasaan materi, kerjakan Lab Excel, dan naikkan IPK menuju predikat Cum Laude.',
    actionTab: 'jadwal',
  };
}

// ---------- Game Feel, Smooth Meter Interpolation & UKS Exhaustion Recovery ----------

export function stepTraumaValue(trauma: number, dt: number, decayRate = 1.9): number {
  const t0 = Number.isFinite(trauma) ? Math.max(0, Math.min(1, trauma)) : 0;
  const safeDt = Number.isFinite(dt) ? Math.max(0, Math.min(0.1, dt)) : 0;
  return Math.max(0, t0 - safeDt * Math.max(0.1, decayRate));
}

export function computeShakeOffset(
  trauma: number,
  maxOffset: number,
  noiseA: number,
  noiseB: number,
  enabled = true,
): { ox: number; oy: number } {
  if (!enabled || !Number.isFinite(trauma) || trauma <= 0.001) {
    return { ox: 0, oy: 0 };
  }
  const t = Math.max(0, Math.min(1, trauma));
  const amp = t * t * Math.max(0, maxOffset);
  return {
    ox: (Math.max(-1, Math.min(1, noiseA)) * 0.5) * amp * 2,
    oy: (Math.max(-1, Math.min(1, noiseB)) * 0.5) * amp * 2,
  };
}

export function stepSmoothMeter(
  displayed: number,
  target: number,
  trailing: number,
  dt: number,
): { displayed: number; trailing: number } {
  const tgt = Number.isFinite(target) ? target : 0;
  const d0 = Number.isFinite(displayed) ? displayed : tgt;
  const tr0 = Number.isFinite(trailing) ? trailing : tgt;
  const safeDt = Number.isFinite(dt) ? Math.max(0, Math.min(0.1, dt)) : 0.016;
  const kFast = 1 - Math.exp(-safeDt * 12);
  const kSlow = 1 - Math.exp(-safeDt * 3.2);
  let nextDisp = d0 + (tgt - d0) * kFast;
  if (Math.abs(tgt - nextDisp) < 0.05) nextDisp = tgt;
  let nextTrail = tr0 < nextDisp ? nextDisp : tr0 + (nextDisp - tr0) * kSlow;
  if (Math.abs(nextDisp - nextTrail) < 0.05) nextTrail = nextDisp;
  return { displayed: nextDisp, trailing: nextTrail };
}

export function evaluateExhaustionOutcome(
  money: number,
  clinicCost = 15000,
): { canPayClinic: boolean; cost: number; restoredEnergy: number; isBemAid: boolean } {
  const safeMoney = Number.isFinite(money) ? Math.max(0, Math.round(money)) : 0;
  const safeCost = Math.max(0, Math.round(clinicCost));
  if (safeMoney >= safeCost) {
    return { canPayClinic: true, cost: safeCost, restoredEnergy: 65, isBemAid: false };
  }
  return { canPayClinic: false, cost: 0, restoredEnergy: 45, isBemAid: true };
}

