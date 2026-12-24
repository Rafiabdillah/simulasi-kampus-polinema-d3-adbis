/**
 * Mesin Bisnis Nyata Kampus, Relevansi 12 Mata Kuliah & Relasi Pemangku Kepentingan.
 * Murni TypeScript tanpa side-effect DOM sehingga mudah diuji unit-test & dipakai lintas 3D/HUD.
 */

export type VentureTemplateId = 'kopi_vokasi' | 'saas_kasir' | 'fashion_vokasi';

export interface VentureTemplateDef {
  id: VentureTemplateId;
  name: string;
  tagline: string;
  bmcPresetKey: 'kedai_kopi' | 'saas_kasir' | 'fashion_umkm';
  baseHpp: number;
  recommendedPrice: number;
  marketAnchorPrice: number;
  baseDemandUnits: number;
  fixedShiftCost: number;
  restockPackSize: number;
  restockPackCost: number;
}

export const VENTURE_TEMPLATES: Record<VentureTemplateId, VentureTemplateDef> = {
  kopi_vokasi: {
    id: 'kopi_vokasi',
    name: 'Kopi Vokasi Express',
    tagline: 'Minuman kopi susu & camilan cepat saji untuk mahasiswa Polinema',
    bmcPresetKey: 'kedai_kopi',
    baseHpp: 7500,
    recommendedPrice: 15000,
    marketAnchorPrice: 15000,
    baseDemandUnits: 14,
    fixedShiftCost: 22000,
    restockPackSize: 15,
    restockPackCost: 112500,
  },
  saas_kasir: {
    id: 'saas_kasir',
    name: 'KasirKu UMKM Digital',
    tagline: 'Paket setup POS kasir cloud & pembukuan digital untuk stan Malang',
    bmcPresetKey: 'saas_kasir',
    baseHpp: 18000,
    recommendedPrice: 45000,
    marketAnchorPrice: 45000,
    baseDemandUnits: 7,
    fixedShiftCost: 30000,
    restockPackSize: 10,
    restockPackCost: 180000,
  },
  fashion_vokasi: {
    id: 'fashion_vokasi',
    name: 'Vokasi Wear Studio',
    tagline: 'Apparel & totebag batik modern edisi terbatas mahasiswa kreatif',
    bmcPresetKey: 'fashion_umkm',
    baseHpp: 32000,
    recommendedPrice: 68000,
    marketAnchorPrice: 68000,
    baseDemandUnits: 6,
    fixedShiftCost: 34000,
    restockPackSize: 8,
    restockPackCost: 256000,
  },
};

export type ShiftStrategyId = 'balanced' | 'margin' | 'volume' | 'vip';

export interface ShiftStrategyDef {
  id: ShiftStrategyId;
  label: string;
  shortDesc: string;
  demandMult: number;
  priceMult: number;
  loyaltyDeltaBonus: number;
  fixedCostDelta: number;
}

export const SHIFT_STRATEGIES: ShiftStrategyDef[] = [
  {
    id: 'balanced',
    label: 'Seimbang',
    shortDesc: 'Harga standar & arus pembeli stabil.',
    demandMult: 1.0,
    priceMult: 1.0,
    loyaltyDeltaBonus: 0,
    fixedCostDelta: 0,
  },
  {
    id: 'margin',
    label: 'Margin Tinggi',
    shortDesc: 'Harga +15% lebih premium, pembeli sedikit selektif.',
    demandMult: 0.84,
    priceMult: 1.15,
    loyaltyDeltaBonus: -1,
    fixedCostDelta: 0,
  },
  {
    id: 'volume',
    label: 'Ramai Diskon',
    shortDesc: 'Promo -10% tarik antrean +35% lebih ramai.',
    demandMult: 1.35,
    priceMult: 0.90,
    loyaltyDeltaBonus: 2,
    fixedCostDelta: 4000,
  },
  {
    id: 'vip',
    label: 'Layanan VIP',
    shortDesc: 'Kemasan & layanan ekstra: loyalitas +5 & antrean +12%.',
    demandMult: 1.12,
    priceMult: 1.05,
    loyaltyDeltaBonus: 5,
    fixedCostDelta: 10000,
  },
];

export interface ShiftReport {
  demandUnits: number;
  unitsSold: number;
  stockRemaining: number;
  stockShortage: boolean;
  revenue: number;
  cogs: number;
  fixedCost: number;
  pphFinal: number;
  netProfit: number;
  cashDelta: number;
  loyaltyDelta: number;
  repDelta: number;
  strategyLabel?: string;
  tip: string;
  receiptLabel: string;
}

export interface ShiftHistoryEntry {
  id: string;
  dayIndex: number;
  strategyLabel: string;
  unitsSold: number;
  demandUnits: number;
  revenue: number;
  totalCost: number;
  netProfit: number;
  marginPct: number;
}

export interface LiveSaleRecord {
  id: string;
  buyerName: string;
  units: number;
  revenue: number;
  netProfit: number;
  label: string;
  dayIndex: number;
}

export interface CustomerOrder {
  id: string;
  buyerName: string;
  buyerRole: 'Mahasiswa' | 'Dosen' | 'Wisatawan' | 'Himpunan';
  units: number;
  unitPrice: number;
  orderTotal: number;
  payMethod: 'tunai' | 'qris';
  cashPaid: number;
  expectedChange: number;
  patienceSec: number;
  maxPatienceSec: number;
  moodEmoji: string;
  createdDay: number;
}

export interface BusinessVentureState {
  activeVentureId: VentureTemplateId;
  launched: boolean;
  unitPrice: number;
  stockUnits: number;
  marketingLevel: number;
  qualityLevel: number;
  nibRegistered: boolean;
  sopReady: boolean;
  customerLoyalty: number;
  shiftsRun: number;
  totalRevenue: number;
  totalNetProfit: number;
  totalTaxPaid: number;
  lastShiftReport: ShiftReport | null;
  // Extended live business tycoon fields (optional-safe in sanitizers)
  shopOpen?: boolean;
  liveTickAccum?: number;
  autoRestock?: boolean;
  outletCount?: number;
  hiredStaff?: Record<string, number>;
  loanBalance?: number;
  todayDayIndex?: number;
  todayUnitsSold?: number;
  todayRevenue?: number;
  todayProfit?: number;
  todayTax?: number;
  contractClaimedDay?: number;
  shiftHistory?: ShiftHistoryEntry[];
  recentSales?: LiveSaleRecord[];
  // Warung Life Simulator interconnected fields
  cleanliness?: number;
  equipCondition?: number;
  rating?: number;
  qrisBalance?: number;
  supplierDebt?: number;
  billsPaidDay?: number;
  queueOrders?: CustomerOrder[];
  customersServedTotal?: number;
  ordersMissedTotal?: number;
}

export function defaultBusinessVentureState(): BusinessVentureState {
  const tpl = VENTURE_TEMPLATES.kopi_vokasi;
  return {
    activeVentureId: 'kopi_vokasi',
    launched: false,
    unitPrice: tpl.recommendedPrice,
    stockUnits: 15,
    marketingLevel: 1,
    qualityLevel: 1,
    nibRegistered: false,
    sopReady: false,
    customerLoyalty: 45,
    shiftsRun: 0,
    totalRevenue: 0,
    totalNetProfit: 0,
    totalTaxPaid: 0,
    lastShiftReport: null,
    shopOpen: false,
    liveTickAccum: 0,
    autoRestock: false,
    outletCount: 1,
    hiredStaff: {},
    loanBalance: 0,
    todayDayIndex: 0,
    todayUnitsSold: 0,
    todayRevenue: 0,
    todayProfit: 0,
    todayTax: 0,
    contractClaimedDay: -1,
    shiftHistory: [],
    recentSales: [],
    cleanliness: 92,
    equipCondition: 95,
    rating: 4.2,
    qrisBalance: 0,
    supplierDebt: 0,
    billsPaidDay: -1,
    queueOrders: [],
    customersServedTotal: 0,
    ordersMissedTotal: 0,
  };
}

function clampInt(val: unknown, min: number, max: number, fallback: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function sanitizeBusinessVentureState(raw: unknown): BusinessVentureState {
  const def = defaultBusinessVentureState();
  if (!raw || typeof raw !== 'object') return def;
  const r = raw as Record<string, unknown>;
  const vId: VentureTemplateId =
    r.activeVentureId === 'saas_kasir' || r.activeVentureId === 'fashion_vokasi'
      ? r.activeVentureId
      : 'kopi_vokasi';
  const tpl = VENTURE_TEMPLATES[vId];

  let lastReport: ShiftReport | null = null;
  if (r.lastShiftReport && typeof r.lastShiftReport === 'object') {
    const lr = r.lastShiftReport as Record<string, unknown>;
    lastReport = {
      demandUnits: clampInt(lr.demandUnits, 0, 9999, 0),
      unitsSold: clampInt(lr.unitsSold, 0, 9999, 0),
      stockRemaining: clampInt(lr.stockRemaining, 0, 9999, 0),
      stockShortage: !!lr.stockShortage,
      revenue: clampInt(lr.revenue, 0, 1e9, 0),
      cogs: clampInt(lr.cogs, 0, 1e9, 0),
      fixedCost: clampInt(lr.fixedCost, 0, 1e9, 0),
      pphFinal: clampInt(lr.pphFinal, 0, 1e9, 0),
      netProfit: clampInt(lr.netProfit, -1e9, 1e9, 0),
      cashDelta: clampInt(lr.cashDelta, -1e9, 1e9, 0),
      loyaltyDelta: clampInt(lr.loyaltyDelta, -50, 50, 0),
      repDelta: clampInt(lr.repDelta, -20, 50, 0),
      tip: typeof lr.tip === 'string' ? lr.tip.slice(0, 220) : '',
      receiptLabel: typeof lr.receiptLabel === 'string' ? lr.receiptLabel.slice(0, 80) : '',
    };
  }

  const hiredStaff: Record<string, number> = {};
  if (r.hiredStaff && typeof r.hiredStaff === 'object') {
    const hs = r.hiredStaff as Record<string, unknown>;
    const allowedRoles = ['barista_admin', 'kurir_kampus', 'kasir_digital', 'manajer_outlet'];
    for (const rk of allowedRoles) {
      const cap = rk === 'barista_admin' ? 3 : rk === 'kasir_digital' ? 1 : 2;
      const cnt = clampInt(hs[rk], 0, cap, 0);
      if (cnt > 0) hiredStaff[rk] = cnt;
    }
  }

  const shiftHistory: ShiftHistoryEntry[] = [];
  if (Array.isArray(r.shiftHistory)) {
    for (const item of r.shiftHistory.slice(0, 8)) {
      if (!item || typeof item !== 'object') continue;
      const sh = item as Record<string, unknown>;
      shiftHistory.push({
        id: typeof sh.id === 'string' ? sh.id.slice(0, 40) : `sh_${shiftHistory.length}`,
        dayIndex: clampInt(sh.dayIndex, 0, 99999, 0),
        strategyLabel: typeof sh.strategyLabel === 'string' ? sh.strategyLabel.slice(0, 32) : 'Seimbang',
        unitsSold: clampInt(sh.unitsSold, 0, 99999, 0),
        demandUnits: clampInt(sh.demandUnits, 0, 99999, 0),
        revenue: clampInt(sh.revenue, 0, 1e10, 0),
        totalCost: clampInt(sh.totalCost, 0, 1e10, 0),
        netProfit: clampInt(sh.netProfit, -1e10, 1e10, 0),
        marginPct: clampInt(sh.marginPct, -200, 100, 0),
      });
    }
  }

  const recentSales: LiveSaleRecord[] = [];
  if (Array.isArray(r.recentSales)) {
    for (const item of r.recentSales.slice(0, 6)) {
      if (!item || typeof item !== 'object') continue;
      const rs = item as Record<string, unknown>;
      recentSales.push({
        id: typeof rs.id === 'string' ? rs.id.slice(0, 40) : `sl_${recentSales.length}`,
        buyerName: typeof rs.buyerName === 'string' ? rs.buyerName.slice(0, 36) : 'Pembeli',
        units: clampInt(rs.units, 1, 99, 1),
        revenue: clampInt(rs.revenue, 0, 1e9, 0),
        netProfit: clampInt(rs.netProfit, -1e9, 1e9, 0),
        label: typeof rs.label === 'string' ? rs.label.slice(0, 96) : '',
        dayIndex: clampInt(rs.dayIndex, 0, 99999, 0),
      });
    }
  }

  const queueOrders: CustomerOrder[] = [];
  if (Array.isArray(r.queueOrders)) {
    for (const item of r.queueOrders.slice(0, 4)) {
      if (!item || typeof item !== 'object') continue;
      const qo = item as Record<string, unknown>;
      const payMethod: 'tunai' | 'qris' = qo.payMethod === 'qris' ? 'qris' : 'tunai';
      const roleRaw = String(qo.buyerRole || 'Mahasiswa');
      const buyerRole: CustomerOrder['buyerRole'] =
        roleRaw === 'Dosen' || roleRaw === 'Wisatawan' || roleRaw === 'Himpunan' ? roleRaw : 'Mahasiswa';
      const orderTotal = clampInt(qo.orderTotal, 1000, 1e8, tpl.recommendedPrice);
      const cashPaid = payMethod === 'qris' ? orderTotal : clampInt(qo.cashPaid, orderTotal, 1e8, orderTotal);
      const maxPatienceSec = clampInt(qo.maxPatienceSec, 15, 180, 55);
      queueOrders.push({
        id: typeof qo.id === 'string' ? qo.id.slice(0, 40) : `ord_${queueOrders.length}`,
        buyerName: typeof qo.buyerName === 'string' ? qo.buyerName.slice(0, 36) : 'Pembeli',
        buyerRole,
        units: clampInt(qo.units, 1, 20, 1),
        unitPrice: clampInt(qo.unitPrice, 1000, 1e7, tpl.recommendedPrice),
        orderTotal,
        payMethod,
        cashPaid,
        expectedChange: Math.max(0, cashPaid - orderTotal),
        patienceSec: Number.isFinite(Number(qo.patienceSec)) ? Math.max(0, Math.min(maxPatienceSec, Number(qo.patienceSec))) : maxPatienceSec,
        maxPatienceSec,
        moodEmoji: typeof qo.moodEmoji === 'string' ? qo.moodEmoji.slice(0, 4) : '😊',
        createdDay: clampInt(qo.createdDay, 0, 99999, 0),
      });
    }
  }
  const rawRating = Number(r.rating);
  const safeRating = Number.isFinite(rawRating) ? Math.max(1, Math.min(5, Number(rawRating.toFixed(2)))) : 4.2;

  return {
    activeVentureId: vId,
    launched: !!r.launched,
    unitPrice: clampInt(r.unitPrice, Math.round(tpl.baseHpp * 0.8), tpl.marketAnchorPrice * 4, tpl.recommendedPrice),
    stockUnits: clampInt(r.stockUnits, 0, 999, def.stockUnits),
    marketingLevel: clampInt(r.marketingLevel, 0, 3, 1),
    qualityLevel: clampInt(r.qualityLevel, 0, 3, 1),
    nibRegistered: !!r.nibRegistered,
    sopReady: !!r.sopReady,
    customerLoyalty: clampInt(r.customerLoyalty, 0, 100, 45),
    shiftsRun: clampInt(r.shiftsRun, 0, 99999, 0),
    totalRevenue: clampInt(r.totalRevenue, 0, 1e11, 0),
    totalNetProfit: clampInt(r.totalNetProfit, -1e10, 1e11, 0),
    totalTaxPaid: clampInt(r.totalTaxPaid, 0, 1e10, 0),
    lastShiftReport: lastReport,
    shopOpen: !!r.shopOpen,
    liveTickAccum: Number.isFinite(Number(r.liveTickAccum)) ? Math.max(0, Math.min(30, Number(r.liveTickAccum))) : 0,
    autoRestock: !!r.autoRestock,
    outletCount: clampInt(r.outletCount, 1, 4, 1),
    hiredStaff,
    loanBalance: clampInt(r.loanBalance, 0, 1e8, 0),
    todayDayIndex: clampInt(r.todayDayIndex, 0, 99999, 0),
    todayUnitsSold: clampInt(r.todayUnitsSold, 0, 99999, 0),
    todayRevenue: clampInt(r.todayRevenue, 0, 1e10, 0),
    todayProfit: clampInt(r.todayProfit, -1e10, 1e10, 0),
    todayTax: clampInt(r.todayTax, 0, 1e10, 0),
    contractClaimedDay: clampInt(r.contractClaimedDay, -1, 99999, -1),
    shiftHistory,
    recentSales,
    cleanliness: clampInt(r.cleanliness, 0, 100, 92),
    equipCondition: clampInt(r.equipCondition, 0, 100, 95),
    rating: safeRating,
    qrisBalance: clampInt(r.qrisBalance, 0, 1e10, 0),
    supplierDebt: clampInt(r.supplierDebt, 0, 1e9, 0),
    billsPaidDay: clampInt(r.billsPaidDay, -1, 99999, -1),
    queueOrders,
    customersServedTotal: clampInt(r.customersServedTotal, 0, 999999, 0),
    ordersMissedTotal: clampInt(r.ordersMissedTotal, 0, 999999, 0),
  };
}

export interface CourseBusinessLink {
  courseId: string;
  courseName: string;
  businessPillar: string;
  effectLabel: string;
  bonusKind: 'demand' | 'hpp' | 'loyalty' | 'tax' | 'ops' | 'legal';
}

export const COURSE_TO_BUSINESS_LINKS: CourseBusinessLink[] = [
  {
    courseId: 'mkt',
    courseName: 'Manajemen Pemasaran',
    businessPillar: 'Tahap 3 · Akuisisi Pembeli',
    effectLabel: '+8% permintaan pasar per bintang nilai',
    bonusKind: 'demand',
  },
  {
    courseId: 'rit',
    courseName: 'Manajemen Ritel',
    businessPillar: 'Tahap 4 · Display & FEFO',
    effectLabel: '+5% efisiensi biaya & penataan stok',
    bonusKind: 'ops',
  },
  {
    courseId: 'tax',
    courseName: 'Perpajakan',
    businessPillar: 'Tahap 2 · PPh Final UMKM 0,5%',
    effectLabel: 'Pelaporan pajak otomatis bebas denda & efisiensi kas',
    bonusKind: 'tax',
  },
  {
    courseId: 'lap',
    courseName: 'Aplikasi Akuntansi & Laba Rugi',
    businessPillar: 'Tahap 2 · Pembukuan & Arus Kas',
    effectLabel: '-4% pemborosan HPP & overhead per bintang',
    bonusKind: 'hpp',
  },
  {
    courseId: 'sdm',
    courseName: 'Administrasi SDM',
    businessPillar: 'Tahap 5 · Produktivitas Shift',
    effectLabel: '-6% biaya operasional tetap per shift',
    bonusKind: 'ops',
  },
  {
    courseId: 'eth',
    courseName: 'Etika & Hukum Bisnis',
    businessPillar: 'Tahap 5 · NIB, Kontrak & Kepatuhan',
    effectLabel: 'Potongan biaya legalitas & skor kepercayaan B2B',
    bonusKind: 'legal',
  },
  {
    courseId: 'eng',
    courseName: 'English for Communication',
    businessPillar: 'Tahap 3 · Pitch & Wisatawan Global',
    effectLabel: '+4% permintaan segmen ekspat & wisata Malang',
    bonusKind: 'demand',
  },
  {
    courseId: 'man',
    courseName: 'Bahasa Mandarin Komprehensif',
    businessPillar: 'Tahap 4 · Negosiasi Supplier Impor',
    effectLabel: '-3% harga kulakan grosir per bintang',
    bonusKind: 'hpp',
  },
  {
    courseId: 'pri',
    courseName: 'Pengembangan Kepribadian',
    businessPillar: 'Tahap 3 · Service Excellence',
    effectLabel: '+4 poin loyalitas pelanggan per bintang',
    bonusKind: 'loyalty',
  },
  {
    courseId: 'evt',
    courseName: 'Proyek Mengelola Event',
    businessPillar: 'Tahap 5 · Aktivasi Bazar & Pop-up',
    effectLabel: '+6% lonjakan pengunjung saat shift event',
    bonusKind: 'demand',
  },
  {
    courseId: 'web',
    courseName: 'Otomasi Digital & Web Bisnis',
    businessPillar: 'Tahap 4 · POS Kasir & CRM',
    effectLabel: '+5% konversi repeat order digital',
    bonusKind: 'loyalty',
  },
  {
    courseId: 'civ',
    courseName: 'Kewarganegaraan',
    businessPillar: 'Tahap 6 · Tata Kelola & Etika Publik',
    effectLabel: '+2 reputasi tambahan saat usaha patuh aturan',
    bonusKind: 'legal',
  },
];

export interface CourseBusinessBonuses {
  demandMultiplier: number;
  hppDiscountPct: number;
  fixedCostDiscountPct: number;
  loyaltyBonus: number;
  legalDiscountPct: number;
  activeLinksCount: number;
  linkedCourses: Array<CourseBusinessLink & { stars: number; unlocked: boolean }>;
}

export function computeCourseBusinessBonuses(
  bestStars: Record<string, number> | undefined | null,
  academyModulesCount = 0
): CourseBusinessBonuses {
  const starsMap = bestStars || {};
  let demandBonus = 0;
  let hppDisc = 0;
  let opsDisc = 0;
  let loyalty = 0;
  let legalDisc = 0;
  let activeLinksCount = 0;

  const linkedCourses = COURSE_TO_BUSINESS_LINKS.map((lnk) => {
    const s = Math.max(0, Math.min(3, Math.round(Number(starsMap[lnk.courseId]) || 0)));
    const unlocked = s > 0;
    if (unlocked) activeLinksCount++;
    if (lnk.bonusKind === 'demand') demandBonus += s * 0.04;
    if (lnk.bonusKind === 'hpp') hppDisc += s * 0.025;
    if (lnk.bonusKind === 'ops') opsDisc += s * 0.04;
    if (lnk.bonusKind === 'loyalty') loyalty += s * 2;
    if (lnk.bonusKind === 'legal') legalDisc += s * 0.08;
    return { ...lnk, stars: s, unlocked };
  });

  const academyBoost = Math.min(0.25, academyModulesCount * 0.01);
  return {
    demandMultiplier: Number((1 + demandBonus + academyBoost).toFixed(2)),
    hppDiscountPct: Number(Math.min(0.22, hppDisc).toFixed(3)),
    fixedCostDiscountPct: Number(Math.min(0.28, opsDisc).toFixed(3)),
    loyaltyBonus: Math.min(18, loyalty),
    legalDiscountPct: Number(Math.min(0.4, legalDisc).toFixed(2)),
    activeLinksCount,
    linkedCourses,
  };
}

export interface StakeholderDef {
  id: 'mas_bagas' | 'rina_loyal' | 'pak_arif' | 'bu_nadia';
  name: string;
  role: string;
  locationHint: string;
  specialty: string;
  perkSummary: string;
  actions: Array<{
    id: string;
    label: string;
    desc: string;
    costMoney: number;
    costEnergy: number;
    affinityGain: number;
    repGain: number;
    loyaltyGain: number;
    freeStockUnits?: number;
  }>;
}

export const VENTURE_STAKEHOLDERS: StakeholderDef[] = [
  {
    id: 'mas_bagas',
    name: 'Mas Bagas (Pemasok Bahan Malang)',
    role: 'Mitra Rantai Pasok · Tahap 4',
    locationHint: 'Booth Pemasok · Zona BIZHUB',
    specialty: 'Negosiasi Grosir & Lead Time Pengiriman',
    perkSummary: 'Afinitas tinggi memangkas biaya kulakan stok hingga 15%',
    actions: [
      {
        id: 'nego_grosir',
        label: 'Negosiasi Kontrak Pasokan Mingguan',
        desc: 'Tukar proyeksi permintaanmu dengan diskon bahan baku & bonus 4 unit stok uji coba.',
        costMoney: 0,
        costEnergy: 6,
        affinityGain: 12,
        repGain: 3,
        loyaltyGain: 2,
        freeStockUnits: 4,
      },
      {
        id: 'bayar_tempo_cepat',
        label: 'Lunasi Nota Cepat + Kirim Apresiasi',
        desc: 'Membangun kepercayaan supplier kelas utama agar prioritas saat barang langka.',
        costMoney: 25000,
        costEnergy: 3,
        affinityGain: 18,
        repGain: 5,
        loyaltyGain: 3,
        freeStockUnits: 6,
      },
    ],
  },
  {
    id: 'rina_loyal',
    name: 'Rina (Ketua Komunitas Pembeli)',
    role: 'Pelanggan & Duta Word-of-Mouth · Tahap 3',
    locationHint: 'Student Center & BIZHUB',
    specialty: 'Retensi Pelanggan & Uji Rasa/Produk',
    perkSummary: 'Menjaga loyalitas & mendorong repeat order mahasiswa lintas jurusan',
    actions: [
      {
        id: 'survei_rasa',
        label: 'Sesi Testimoni & Perbaikan Komplain',
        desc: 'Dengarkan masukan pembeli dan perbaiki kualitas layanan langsung.',
        costMoney: 10000,
        costEnergy: 5,
        affinityGain: 14,
        repGain: 4,
        loyaltyGain: 10,
      },
      {
        id: 'kartu_loyal',
        label: 'Bagikan Kartu Stempel Beli 5 Gratis 1',
        desc: 'Program retensi cepat untuk menaikkan loyalitas komunitas kampus.',
        costMoney: 20000,
        costEnergy: 4,
        affinityGain: 16,
        repGain: 5,
        loyaltyGain: 14,
      },
    ],
  },
  {
    id: 'pak_arif',
    name: 'Pak Arif W. (Mentor Keuangan & Auditor)',
    role: 'Dosen Praktisi Akuntansi & Pajak · Tahap 2 & 6',
    locationHint: 'Gedung Bisnis Polinema',
    specialty: 'HPP, Arus Kas & Kepatuhan PPh Final 0,5%',
    perkSummary: 'Menjaga pembukuan usaha rapi dan bebas selisih neraca',
    actions: [
      {
        id: 'audit_kas',
        label: 'Review Jurnal Kas & Margin HPP',
        desc: 'Cek kebocoran biaya usaha dan rapikan pencatatan arus kas harian.',
        costMoney: 0,
        costEnergy: 6,
        affinityGain: 12,
        repGain: 4,
        loyaltyGain: 2,
      },
    ],
  },
  {
    id: 'bu_nadia',
    name: 'Bu Nadia R. (Mentor Strategi & Legal)',
    role: 'Dosen Pemasaran & Inkubator BIZHUB · Tahap 1, 3 & 5',
    locationHint: 'Gedung Bisnis Polinema',
    specialty: 'Validasi BMC, Legalitas NIB & Pitching B2B',
    perkSummary: 'Membuka reputasi inkubator dan akses pelanggan institusi kampus',
    actions: [
      {
        id: 'pitch_review',
        label: 'Coaching Pitch & Audit SOP Booth',
        desc: 'Validasi proposisi nilai BMC dan standar pelayanan di depan mentor.',
        costMoney: 0,
        costEnergy: 6,
        affinityGain: 12,
        repGain: 5,
        loyaltyGain: 4,
      },
    ],
  },
];

export function getSupplierAffinityDiscountPct(supplierAffinity: number): number {
  const aff = Math.max(0, supplierAffinity || 0);
  return Number(Math.min(0.15, Math.floor(aff / 10) * 0.025).toFixed(3));
}

export function restockVentureInventory(params: {
  venture: BusinessVentureState;
  playerMoney: number;
  packs: number;
  supplierAffinity?: number;
  courseHppDiscountPct?: number;
}): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  playerMoney: number;
  unitsAdded: number;
  totalCost: number;
  discountAppliedPct: number;
} {
  const packs = Math.max(1, Math.min(10, Math.round(params.packs || 1)));
  const tpl = VENTURE_TEMPLATES[params.venture.activeVentureId];
  const affDisc = getSupplierAffinityDiscountPct(params.supplierAffinity || 0);
  const eoqBulkDisc = packs >= 2 ? 0.08 : 0;
  const courseDisc = Math.min(0.15, (params.courseHppDiscountPct || 0) * 0.5);
  const totalDisc = Math.min(0.32, affDisc + eoqBulkDisc + courseDisc);

  const rawCost = tpl.restockPackCost * packs;
  const totalCost = Math.max(1000, Math.round(rawCost * (1 - totalDisc)));
  if (params.playerMoney < totalCost) {
    return {
      ok: false,
      error: `Kas pribadi kurang! Dibutuhkan Rp${totalCost.toLocaleString('id-ID')} untuk ${packs} paket stok.`,
      venture: params.venture,
      playerMoney: params.playerMoney,
      unitsAdded: 0,
      totalCost,
      discountAppliedPct: Math.round(totalDisc * 100),
    };
  }

  const unitsAdded = tpl.restockPackSize * packs;
  const nextV: BusinessVentureState = {
    ...params.venture,
    launched: true,
    stockUnits: Math.min(999, params.venture.stockUnits + unitsAdded),
  };

  return {
    ok: true,
    venture: nextV,
    playerMoney: params.playerMoney - totalCost,
    unitsAdded,
    totalCost,
    discountAppliedPct: Math.round(totalDisc * 100),
  };
}

export function simulateVentureShift(params: {
  venture: BusinessVentureState;
  bestStars?: Record<string, number>;
  academyModulesCount?: number;
  supplierAffinity?: number;
  weatherKind?: string;
  todIdx?: number;
  seasonalEventId?: string | null;
  dayIndex?: number;
  strategyId?: ShiftStrategyId;
}): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  report: ShiftReport;
} {
  const v = params.venture;
  const tpl = VENTURE_TEMPLATES[v.activeVentureId];
  const strat = SHIFT_STRATEGIES.find((s) => s.id === params.strategyId) || SHIFT_STRATEGIES[0];
  const bonuses = computeCourseBusinessBonuses(params.bestStars, params.academyModulesCount || 0);

  if (v.stockUnits <= 0) {
    const emptyRep: ShiftReport = {
      demandUnits: 0,
      unitsSold: 0,
      stockRemaining: 0,
      stockShortage: true,
      revenue: 0,
      cogs: 0,
      fixedCost: 0,
      pphFinal: 0,
      netProfit: 0,
      cashDelta: 0,
      loyaltyDelta: -3,
      repDelta: 0,
      tip: 'Stok habis (0 unit)! Kulakan paket stok terlebih dahulu agar pembeli tidak kecewa.',
      receiptLabel: `${tpl.name} · Shift Batal (Stok Kosong)`,
    };
    return { ok: false, error: emptyRep.tip, venture: v, report: emptyRep };
  }

  // Price elasticity: fair price sells well, gouging hurts demand
  const priceRatio = Math.max(0.55, v.unitPrice / Math.max(1000, tpl.marketAnchorPrice));
  const elasticity = priceRatio <= 1 ? 1 + (1 - priceRatio) * 0.65 : Math.pow(1 / priceRatio, 1.45);

  const mktFactor = 1 + v.marketingLevel * 0.18;
  const qualFactor = 1 + v.qualityLevel * 0.12;
  const loyaltyTotal = Math.min(100, v.customerLoyalty + bonuses.loyaltyBonus);
  const loyaltyFactor = 0.8 + (loyaltyTotal / 100) * 0.55;
  const nibFactor = v.nibRegistered ? 1.12 : 1.0;
  const sopFactor = v.sopReady ? 1.08 : 1.0;
  const weatherFactor =
    params.weatherKind === 'hujan'
      ? v.activeVentureId === 'kopi_vokasi'
        ? 1.15
        : 0.88
      : params.weatherKind === 'cerah'
        ? 1.08
        : 1.0;
  const todFactor = params.todIdx === 1 ? 1.14 : params.todIdx === 2 ? 0.94 : 1.05;
  const eventFactor = params.seasonalEventId === 'bazar_bizhub' ? 1.32 : 1.0;

  const outletCount = Math.max(1, Math.min(4, Math.round(v.outletCount || 1)));
  const staffBon = computeStaffBonuses(v.hiredStaff);
  const marketCond = getActiveMarketCondition(params.dayIndex || 0, params.todIdx || 0, v.activeVentureId);
  const outletFactor = 1 + (outletCount - 1) * 0.55;

  const cleanPct = Math.max(0, Math.min(100, v.cleanliness ?? 92));
  const equipPct = Math.max(0, Math.min(100, v.equipCondition ?? 95));
  const ratingVal = Math.max(1, Math.min(5, v.rating ?? 4.2));
  const hygieneFactor = cleanPct >= 75 ? 1.05 : cleanPct >= 45 ? 0.94 : 0.78;
  const ratingFactor = 0.78 + ((ratingVal - 1) / 4) * 0.36;
  const equipWastePct = equipPct >= 70 ? 0 : equipPct >= 40 ? 0.06 : 0.14;

  const rawDemand =
    tpl.baseDemandUnits *
    elasticity *
    mktFactor *
    qualFactor *
    loyaltyFactor *
    nibFactor *
    sopFactor *
    bonuses.demandMultiplier *
    weatherFactor *
    todFactor *
    eventFactor *
    strat.demandMult *
    outletFactor *
    staffBon.demandMultiplier *
    marketCond.effectiveDemandMult *
    hygieneFactor *
    ratingFactor;

  const demandUnits = Math.max(1, Math.round(rawDemand));
  const unitsSold = Math.min(v.stockUnits, demandUnits);
  const stockShortage = demandUnits > v.stockUnits;
  const stockRemaining = v.stockUnits - unitsSold;

  const affDisc = getSupplierAffinityDiscountPct(params.supplierAffinity || 0);
  const totalHppDisc = Math.min(0.38, bonuses.hppDiscountPct + affDisc * 0.7 + staffBon.hppWasteReduction);
  const effectiveHpp = Math.round(
    tpl.baseHpp * (1 - totalHppDisc + equipWastePct) * marketCond.effectiveHppMult
  );
  const effectiveUnitPrice = Math.max(1000, Math.round(v.unitPrice * strat.priceMult));

  const revenue = unitsSold * effectiveUnitPrice;
  const cogs = unitsSold * effectiveHpp;
  const loanInterest = Math.round((v.loanBalance || 0) * BUSINESS_LOAN_RATE_PER_SHIFT);
  const debtInterest = Math.round((v.supplierDebt || 0) * 0.02);
  const baseFixed = Math.round(
    tpl.fixedShiftCost * (1 - Math.min(0.45, bonuses.fixedCostDiscountPct + staffBon.fixedCostReduction))
  );
  const fixedCost = baseFixed + strat.fixedCostDelta + staffBon.totalWagePerShift + loanInterest + debtInterest + (outletCount - 1) * 9000;
  const pphFinal = Math.round(revenue * 0.005);
  const netProfit = revenue - cogs - fixedCost - pphFinal;
  // Cash flow for player pocket after shift: revenue minus fixed shift expenses and 0.5% tax
  // (Inventory COGS was paid upfront during restock!)
  const cashDelta = revenue - fixedCost - pphFinal;

  let loyaltyDelta = (unitsSold >= 8 ? 4 : 2) + strat.loyaltyDeltaBonus + staffBon.loyaltyPerShift;
  if (priceRatio > 1.35) loyaltyDelta -= 5;
  if (stockShortage) loyaltyDelta -= 3;
  if (v.sopReady) loyaltyDelta += 2;
  if (marketCond.id === 'kompetitor_baru' && v.qualityLevel < 2) loyaltyDelta -= 2;

  const repDelta = netProfit > 0 ? (v.nibRegistered ? 4 : 2) : 0;

  let tip = 'Operasional sehat! Arus kas shift positif & pajak PPh Final 0,5% tercatat rapi.';
  if (netProfit < 0) {
    tip = 'Margin tipis atau harga kurang menutup biaya tetap & gaji tim. Evaluasi harga jual & BEP!';
  } else if (stockShortage) {
    tip = `Permintaan (${demandUnits} unit) melebihi stok! Kulakan paket EOQ atau aktifkan Auto-Restock.`;
  } else if (loanInterest > 0) {
    tip = `Bunga pinjaman shift Rp${loanInterest.toLocaleString('id-ID')} sudah dipotong. Lunasi cicilan untuk margin lebih lega!`;
  } else if (!v.nibRegistered) {
    tip = 'Daftarkan legalitas NIB (Tahap 5) untuk menarik +12% permintaan B2B & reputasi resmi.';
  }

  const nextLoyalty = Math.max(5, Math.min(100, v.customerLoyalty + loyaltyDelta));
  const shiftReport: ShiftReport = {
    demandUnits,
    unitsSold,
    stockRemaining,
    stockShortage,
    revenue,
    cogs,
    fixedCost,
    pphFinal,
    netProfit,
    cashDelta,
    loyaltyDelta,
    repDelta,
    strategyLabel: strat.label,
    tip,
    receiptLabel: `${tpl.name} · ${strat.label} (${unitsSold}x @ Rp${effectiveUnitPrice.toLocaleString('id-ID')})`,
  };

  const marginPct = revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0;
  const histEntry: ShiftHistoryEntry = {
    id: `sh_${v.shiftsRun + 1}_${params.dayIndex || 0}`,
    dayIndex: params.dayIndex || 0,
    strategyLabel: strat.label,
    unitsSold,
    demandUnits,
    revenue,
    totalCost: cogs + fixedCost + pphFinal,
    netProfit,
    marginPct,
  };
  const nextHistory = [histEntry, ...(Array.isArray(v.shiftHistory) ? v.shiftHistory : [])].slice(0, 8);
  const sameDay = (v.todayDayIndex || 0) === (params.dayIndex || 0);

  const nextVenture: BusinessVentureState = {
    ...v,
    launched: true,
    stockUnits: stockRemaining,
    customerLoyalty: nextLoyalty,
    shiftsRun: v.shiftsRun + 1,
    totalRevenue: v.totalRevenue + revenue,
    totalNetProfit: v.totalNetProfit + netProfit,
    totalTaxPaid: v.totalTaxPaid + pphFinal,
    lastShiftReport: shiftReport,
    shiftHistory: nextHistory,
    todayDayIndex: params.dayIndex || 0,
    todayUnitsSold: (sameDay ? (v.todayUnitsSold || 0) : 0) + unitsSold,
    todayRevenue: (sameDay ? (v.todayRevenue || 0) : 0) + revenue,
    todayProfit: (sameDay ? (v.todayProfit || 0) : 0) + netProfit,
    todayTax: (sameDay ? (v.todayTax || 0) : 0) + pphFinal,
    cleanliness: Math.max(15, Math.min(100, (v.cleanliness ?? 92) - Math.min(18, Math.ceil(unitsSold * 0.7)))),
    equipCondition: Math.max(18, Math.min(100, (v.equipCondition ?? 95) - Math.min(14, Math.ceil(unitsSold * 0.45)))),
    customersServedTotal: (v.customersServedTotal || 0) + unitsSold,
  };

  return { ok: true, venture: nextVenture, report: shiftReport };
}

/* ==================== LIVE BUSINESS TYCOON SYSTEMS ==================== */

export const BUSINESS_LOAN_RATE_PER_SHIFT = 0.03;

export interface MarketConditionDef {
  id: 'normal_stabil' | 'ujian_begadang' | 'tren_tiktok' | 'bahan_naik' | 'gajian_bazar' | 'kompetitor_baru';
  icon: string;
  label: string;
  desc: string;
  demandByVenture: Record<VentureTemplateId, number>;
  hppMult: number;
  tone: 'ok' | 'warn' | 'bad' | 'info';
}

export const MARKET_CONDITIONS: MarketConditionDef[] = [
  {
    id: 'normal_stabil',
    icon: '📊',
    label: 'Pasar Kampus Stabil',
    desc: 'Arus mahasiswa normal. Harga wajar menjaga margin & loyalitas.',
    demandByVenture: { kopi_vokasi: 1.0, saas_kasir: 1.0, fashion_vokasi: 1.0 },
    hppMult: 1.0,
    tone: 'info',
  },
  {
    id: 'ujian_begadang',
    icon: '☕',
    label: 'Musim Ujian & Begadang',
    desc: 'Permintaan kopi melonjak +38%! SaaS ikut naik +10%.',
    demandByVenture: { kopi_vokasi: 1.38, saas_kasir: 1.1, fashion_vokasi: 0.9 },
    hppMult: 1.0,
    tone: 'ok',
  },
  {
    id: 'tren_tiktok',
    icon: '📱',
    label: 'Viral FYP Kampus',
    desc: 'Produk lokal ramai dibahas! Fashion +42%, Kopi +22%, SaaS +18%.',
    demandByVenture: { kopi_vokasi: 1.22, saas_kasir: 1.18, fashion_vokasi: 1.42 },
    hppMult: 1.0,
    tone: 'ok',
  },
  {
    id: 'bahan_naik',
    icon: '📈',
    label: 'Harga Bahan Naik +14%',
    desc: 'Biaya HPP naik sementara. Sesuaikan harga jual atau perkuat relasi supplier!',
    demandByVenture: { kopi_vokasi: 0.92, saas_kasir: 0.96, fashion_vokasi: 0.9 },
    hppMult: 1.14,
    tone: 'warn',
  },
  {
    id: 'gajian_bazar',
    icon: '🎉',
    label: 'Hari Uang Saku & Bazar',
    desc: 'Daya beli mahasiswa tinggi! Semua lini usaha naik +28%.',
    demandByVenture: { kopi_vokasi: 1.28, saas_kasir: 1.28, fashion_vokasi: 1.28 },
    hppMult: 1.0,
    tone: 'ok',
  },
  {
    id: 'kompetitor_baru',
    icon: '⚔️',
    label: 'Promo Stand Sebelah',
    desc: 'Persaingan ketat (-18% permintaan). Andalkan mutu, VIP, atau promosi!',
    demandByVenture: { kopi_vokasi: 0.82, saas_kasir: 0.88, fashion_vokasi: 0.84 },
    hppMult: 1.0,
    tone: 'bad',
  },
];

export function getActiveMarketCondition(
  dayIndex: number,
  todIdx: number,
  ventureId: VentureTemplateId
): MarketConditionDef & { effectiveDemandMult: number; effectiveHppMult: number } {
  const safeDay = Math.max(0, Math.floor(dayIndex || 0));
  const safeTod = Math.max(0, Math.floor(todIdx || 0));
  const idx = (safeDay * 2 + safeTod) % MARKET_CONDITIONS.length;
  const cond = MARKET_CONDITIONS[idx] || MARKET_CONDITIONS[0];
  return {
    ...cond,
    effectiveDemandMult: cond.demandByVenture[ventureId] || 1.0,
    effectiveHppMult: cond.hppMult,
  };
}

export interface StaffRoleDef {
  id: 'barista_admin' | 'kurir_kampus' | 'kasir_digital' | 'manajer_outlet';
  icon: string;
  name: string;
  desc: string;
  hireCost: number;
  wagePerShift: number;
  maxCount: number;
  demandBonus: number;
  liveSpeedBonus: number;
  fixedCostReduction: number;
  hppWasteReduction: number;
  loyaltyPerShift: number;
}

export const VENTURE_STAFF_ROLES: StaffRoleDef[] = [
  {
    id: 'barista_admin',
    icon: '👨‍🍳',
    name: 'Barista / Admin Shift',
    desc: 'Percepat antrean live +35% & dorong permintaan +10%.',
    hireCost: 45000,
    wagePerShift: 12000,
    maxCount: 3,
    demandBonus: 0.1,
    liveSpeedBonus: 0.35,
    fixedCostReduction: 0,
    hppWasteReduction: 0,
    loyaltyPerShift: 0,
  },
  {
    id: 'kurir_kampus',
    icon: '🛵',
    name: 'Kurir Antar Kampus',
    desc: 'Antar pesanan ke gedung kelas: permintaan +22%, kecepatan +25%.',
    hireCost: 60000,
    wagePerShift: 15000,
    maxCount: 2,
    demandBonus: 0.22,
    liveSpeedBonus: 0.25,
    fixedCostReduction: 0,
    hppWasteReduction: 0,
    loyaltyPerShift: 0,
  },
  {
    id: 'kasir_digital',
    icon: '🖥️',
    name: 'Mesin POS & Otomasi',
    desc: 'Sekali beli (tanpa gaji): hemat beban -15% & susut HPP -5%.',
    hireCost: 85000,
    wagePerShift: 0,
    maxCount: 1,
    demandBonus: 0.08,
    liveSpeedBonus: 0.2,
    fixedCostReduction: 0.15,
    hppWasteReduction: 0.05,
    loyaltyPerShift: 1,
  },
  {
    id: 'manajer_outlet',
    icon: '🧑‍💼',
    name: 'Supervisor Outlet',
    desc: 'Jaga mutu layanan: loyalitas +3/shift & permintaan +18%.',
    hireCost: 120000,
    wagePerShift: 24000,
    maxCount: 2,
    demandBonus: 0.18,
    liveSpeedBonus: 0.2,
    fixedCostReduction: 0,
    hppWasteReduction: 0,
    loyaltyPerShift: 3,
  },
];

export function computeStaffBonuses(hiredStaff?: Record<string, number>) {
  const map = hiredStaff || {};
  let totalCount = 0;
  let totalWagePerShift = 0;
  let demandBonus = 0;
  let liveSpeedBonus = 0;
  let fixedCostReduction = 0;
  let hppWasteReduction = 0;
  let loyaltyPerShift = 0;

  for (const role of VENTURE_STAFF_ROLES) {
    const cnt = Math.max(0, Math.min(role.maxCount, Math.round(map[role.id] || 0)));
    if (cnt <= 0) continue;
    totalCount += cnt;
    totalWagePerShift += cnt * role.wagePerShift;
    demandBonus += cnt * role.demandBonus;
    liveSpeedBonus += cnt * role.liveSpeedBonus;
    fixedCostReduction += cnt * role.fixedCostReduction;
    hppWasteReduction += cnt * role.hppWasteReduction;
    loyaltyPerShift += cnt * role.loyaltyPerShift;
  }

  return {
    totalCount,
    totalWagePerShift,
    demandMultiplier: Number((1 + demandBonus).toFixed(2)),
    liveSpeedMultiplier: Number((1 + liveSpeedBonus).toFixed(2)),
    fixedCostReduction: Number(Math.min(0.3, fixedCostReduction).toFixed(2)),
    hppWasteReduction: Number(Math.min(0.15, hppWasteReduction).toFixed(2)),
    loyaltyPerShift,
  };
}

export function hireVentureStaff(
  venture: BusinessVentureState,
  playerMoney: number,
  roleId: StaffRoleDef['id']
): { ok: boolean; error?: string; venture: BusinessVentureState; playerMoney: number; cost: number; role?: StaffRoleDef } {
  const role = VENTURE_STAFF_ROLES.find((r) => r.id === roleId);
  if (!role) return { ok: false, error: 'Peran tim tidak ditemukan.', venture, playerMoney, cost: 0 };
  const map = { ...(venture.hiredStaff || {}) };
  const cur = map[roleId] || 0;
  if (cur >= role.maxCount) {
    return { ok: false, error: `${role.name} sudah mencapai batas maksimal (${role.maxCount}).`, venture, playerMoney, cost: 0, role };
  }
  const cost = role.hireCost;
  if (playerMoney < cost) {
    return { ok: false, error: `Kas kurang! Butuh Rp${cost.toLocaleString('id-ID')} untuk merekrut ${role.name}.`, venture, playerMoney, cost, role };
  }
  map[roleId] = cur + 1;
  return {
    ok: true,
    venture: { ...venture, launched: true, hiredStaff: map },
    playerMoney: playerMoney - cost,
    cost,
    role,
  };
}

export function fireVentureStaff(
  venture: BusinessVentureState,
  roleId: StaffRoleDef['id']
): { ok: boolean; error?: string; venture: BusinessVentureState } {
  const map = { ...(venture.hiredStaff || {}) };
  const cur = map[roleId] || 0;
  if (cur <= 0) return { ok: false, error: 'Tidak ada staf di peran ini untuk dikurangi.', venture };
  if (cur === 1) delete map[roleId];
  else map[roleId] = cur - 1;
  return { ok: true, venture: { ...venture, hiredStaff: map } };
}

export const OUTLET_TIER_NAMES = [
  'Booth Utama BIZHUB',
  'Kios Kantin Barat',
  'Cabang Graha Polinema',
  'Jaringan Malang Raya',
];

export function getOutletUpgradeCost(currentOutletCount: number): number {
  const cur = Math.max(1, Math.min(4, Math.round(currentOutletCount || 1)));
  if (cur >= 4) return 0;
  return 180000 * cur;
}

export function upgradeVentureOutlet(
  venture: BusinessVentureState,
  playerMoney: number
): { ok: boolean; error?: string; venture: BusinessVentureState; playerMoney: number; cost: number; outletName?: string } {
  const cur = Math.max(1, Math.min(4, Math.round(venture.outletCount || 1)));
  if (cur >= 4) return { ok: false, error: 'Seluruh 4 jaringan outlet sudah aktif!', venture, playerMoney, cost: 0 };
  const cost = getOutletUpgradeCost(cur);
  if (playerMoney < cost) {
    return { ok: false, error: `Kas kurang! Butuh Rp${cost.toLocaleString('id-ID')} untuk membuka cabang baru.`, venture, playerMoney, cost };
  }
  const nextCount = cur + 1;
  return {
    ok: true,
    venture: { ...venture, launched: true, outletCount: nextCount },
    playerMoney: playerMoney - cost,
    cost,
    outletName: OUTLET_TIER_NAMES[nextCount - 1] || `Cabang #${nextCount}`,
  };
}

export function computeBusinessLevel(venture: BusinessVentureState): {
  level: number;
  title: string;
  creditLimit: number;
  nextThreshold: number | null;
  progressPct: number;
} {
  const score =
    (venture.totalRevenue || 0) +
    (venture.shiftsRun || 0) * 50000 +
    ((venture.outletCount || 1) - 1) * 350000 +
    (venture.nibRegistered ? 120000 : 0);
  const tiers = [
    { lv: 1, title: 'Rintisan Mahasiswa', min: 0, limit: 150000 },
    { lv: 2, title: 'UMKM Berkembang', min: 350000, limit: 280000 },
    { lv: 3, title: 'Bintang BIZHUB', min: 900000, limit: 450000 },
    { lv: 4, title: 'Juragan Kampus', min: 1900000, limit: 650000 },
    { lv: 5, title: 'Pengusaha Malang', min: 3500000, limit: 900000 },
  ];
  let cur = tiers[0];
  let next: (typeof tiers)[number] | null = tiers[1];
  for (let i = 0; i < tiers.length; i++) {
    if (score >= tiers[i].min) {
      cur = tiers[i];
      next = tiers[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.max(0, Math.min(100, Math.round(((score - cur.min) / Math.max(1, next.min - cur.min)) * 100)))
    : 100;
  return {
    level: cur.lv,
    title: cur.title,
    creditLimit: cur.limit,
    nextThreshold: next ? next.min : null,
    progressPct,
  };
}

export function takeBusinessLoan(
  venture: BusinessVentureState,
  playerMoney: number,
  amount: number
): { ok: boolean; error?: string; venture: BusinessVentureState; playerMoney: number; borrowed: number } {
  const amt = Math.round(amount || 0);
  if (amt < 25000) return { ok: false, error: 'Minimal pinjaman modal usaha Rp25.000.', venture, playerMoney, borrowed: 0 };
  const lvInfo = computeBusinessLevel(venture);
  const curLoan = venture.loanBalance || 0;
  if (curLoan + amt > lvInfo.creditLimit) {
    return {
      ok: false,
      error: `Melebihi plafon kredit Lv.${lvInfo.level} (maks. Rp${lvInfo.creditLimit.toLocaleString('id-ID')}).`,
      venture,
      playerMoney,
      borrowed: 0,
    };
  }
  return {
    ok: true,
    venture: { ...venture, launched: true, loanBalance: curLoan + amt },
    playerMoney: playerMoney + amt,
    borrowed: amt,
  };
}

export function repayBusinessLoan(
  venture: BusinessVentureState,
  playerMoney: number,
  amount: number
): { ok: boolean; error?: string; venture: BusinessVentureState; playerMoney: number; paid: number; fullyPaid: boolean } {
  const curLoan = venture.loanBalance || 0;
  if (curLoan <= 0) return { ok: false, error: 'Tidak ada pinjaman aktif yang perlu dilunasi.', venture, playerMoney, paid: 0, fullyPaid: true };
  const want = Math.min(curLoan, Math.round(amount || curLoan));
  const pay = Math.min(want, Math.max(0, Math.round(playerMoney)));
  if (pay <= 0) return { ok: false, error: 'Kas pribadi belum cukup untuk membayar cicilan.', venture, playerMoney, paid: 0, fullyPaid: false };
  const nextLoan = curLoan - pay;
  return {
    ok: true,
    venture: { ...venture, loanBalance: nextLoan },
    playerMoney: playerMoney - pay,
    paid: pay,
    fullyPaid: nextLoan === 0,
  };
}

export interface BreakEvenMetrics {
  effectiveUnitPrice: number;
  effectiveHpp: number;
  contributionMargin: number;
  marginPct: number;
  totalFixedCost: number;
  bepUnits: number;
  projectedDemandUnits: number;
  projectedNetProfit: number;
  status: 'untung' | 'impas' | 'rugi';
}

export function computeBreakEvenMetrics(params: {
  venture: BusinessVentureState;
  bestStars?: Record<string, number>;
  academyModulesCount?: number;
  supplierAffinity?: number;
  weatherKind?: string;
  todIdx?: number;
  dayIndex?: number;
  strategyId?: ShiftStrategyId;
  seasonalEventId?: string | null;
}): BreakEvenMetrics {
  const v = params.venture;
  const tpl = VENTURE_TEMPLATES[v.activeVentureId];
  const strat = SHIFT_STRATEGIES.find((s) => s.id === params.strategyId) || SHIFT_STRATEGIES[0];
  const bonuses = computeCourseBusinessBonuses(params.bestStars, params.academyModulesCount || 0);
  const staffBon = computeStaffBonuses(v.hiredStaff);
  const marketCond = getActiveMarketCondition(params.dayIndex || 0, params.todIdx || 0, v.activeVentureId);
  const affDisc = getSupplierAffinityDiscountPct(params.supplierAffinity || 0);
  const totalHppDisc = Math.min(0.38, bonuses.hppDiscountPct + affDisc * 0.7 + staffBon.hppWasteReduction);
  const cleanPct = Math.max(0, Math.min(100, v.cleanliness ?? 92));
  const equipPct = Math.max(0, Math.min(100, v.equipCondition ?? 95));
  const ratingVal = Math.max(1, Math.min(5, v.rating ?? 4.2));
  const hygieneFactor = cleanPct >= 75 ? 1.05 : cleanPct >= 45 ? 0.94 : 0.78;
  const ratingFactor = 0.78 + ((ratingVal - 1) / 4) * 0.36;
  const equipWastePct = equipPct >= 70 ? 0 : equipPct >= 40 ? 0.06 : 0.14;

  const effectiveUnitPrice = Math.max(1000, Math.round(v.unitPrice * strat.priceMult));
  const effectiveHpp = Math.round(tpl.baseHpp * (1 - totalHppDisc + equipWastePct) * marketCond.effectiveHppMult);
  const contributionMargin = effectiveUnitPrice - effectiveHpp;
  const marginPct = effectiveUnitPrice > 0 ? Math.round((contributionMargin / effectiveUnitPrice) * 100) : 0;

  const outletCount = Math.max(1, Math.min(4, Math.round(v.outletCount || 1)));
  const loanInterest = Math.round((v.loanBalance || 0) * BUSINESS_LOAN_RATE_PER_SHIFT);
  const debtInterest = Math.round((v.supplierDebt || 0) * 0.02);
  const baseFixed = Math.round(
    tpl.fixedShiftCost * (1 - Math.min(0.45, bonuses.fixedCostDiscountPct + staffBon.fixedCostReduction))
  );
  const totalFixedCost = baseFixed + strat.fixedCostDelta + staffBon.totalWagePerShift + loanInterest + debtInterest + (outletCount - 1) * 9000;
  const bepUnits = contributionMargin > 0 ? Math.ceil(totalFixedCost / contributionMargin) : 999;

  const priceRatio = Math.max(0.55, v.unitPrice / Math.max(1000, tpl.marketAnchorPrice));
  const elasticity = priceRatio <= 1 ? 1 + (1 - priceRatio) * 0.65 : Math.pow(1 / priceRatio, 1.45);
  const loyaltyTotal = Math.min(100, v.customerLoyalty + bonuses.loyaltyBonus);
  const weatherFactor = params.weatherKind === 'hujan' ? (v.activeVentureId === 'kopi_vokasi' ? 1.15 : 0.88) : params.weatherKind === 'cerah' ? 1.08 : 1.0;
  const todFactor = params.todIdx === 1 ? 1.14 : params.todIdx === 2 ? 0.94 : 1.05;
  const eventFactor = params.seasonalEventId === 'bazar_bizhub' ? 1.32 : 1.0;

  const projectedDemandUnits = Math.max(
    1,
    Math.round(
      tpl.baseDemandUnits *
        elasticity *
        (1 + v.marketingLevel * 0.18) *
        (1 + v.qualityLevel * 0.12) *
        (0.8 + (loyaltyTotal / 100) * 0.55) *
        (v.nibRegistered ? 1.12 : 1.0) *
        (v.sopReady ? 1.08 : 1.0) *
        bonuses.demandMultiplier *
        weatherFactor *
        todFactor *
        eventFactor *
        strat.demandMult *
        (1 + (outletCount - 1) * 0.55) *
        staffBon.demandMultiplier *
        marketCond.effectiveDemandMult *
        hygieneFactor *
        ratingFactor
    )
  );
  const estRev = projectedDemandUnits * effectiveUnitPrice;
  const estTax = Math.round(estRev * 0.005);
  const projectedNetProfit = projectedDemandUnits * contributionMargin - totalFixedCost - estTax;
  const status = projectedNetProfit > 5000 ? 'untung' : projectedNetProfit >= -5000 ? 'impas' : 'rugi';

  return {
    effectiveUnitPrice,
    effectiveHpp,
    contributionMargin,
    marginPct,
    totalFixedCost,
    bepUnits,
    projectedDemandUnits,
    projectedNetProfit,
    status,
  };
}

export interface BusinessContractDef {
  id: string;
  title: string;
  desc: string;
  metric: 'units' | 'profit';
  targetValue: number;
  currentValue: number;
  progressPct: number;
  rewardMoney: number;
  rewardRep: number;
  completed: boolean;
  claimed: boolean;
}

export function getActiveBusinessContract(
  venture: BusinessVentureState,
  dayIndex: number
): BusinessContractDef {
  const safeDay = Math.max(0, Math.floor(dayIndex || 0));
  const sameDay = (venture.todayDayIndex || 0) === safeDay;
  const unitsNow = sameDay ? (venture.todayUnitsSold || 0) : 0;
  const profitNow = sameDay ? (venture.todayProfit || 0) : 0;
  const outletScale = Math.max(1, venture.outletCount || 1);
  const pick = safeDay % 3;

  const tpl = VENTURE_TEMPLATES[venture.activeVentureId];
  let title = 'Pesanan Komunitas Himpunan';
  let desc = `Jual ${12 * outletScale} unit ${tpl.name} hari ini.`;
  let metric: 'units' | 'profit' = 'units';
  let targetValue = 12 * outletScale;
  let rewardMoney = 45000 * outletScale;
  let rewardRep = 5;

  if (pick === 1) {
    title = 'Target Laba Harian BIZHUB';
    targetValue = 90000 * outletScale;
    metric = 'profit';
    desc = `Raih laba bersih Rp${targetValue.toLocaleString('id-ID')} hari ini.`;
    rewardMoney = 55000 * outletScale;
    rewardRep = 7;
  } else if (pick === 2) {
    title = 'Pasokan Acara Seminar Kampus';
    targetValue = 18 * outletScale;
    metric = 'units';
    desc = `Penuhi ${targetValue} unit pesanan cepat hari ini.`;
    rewardMoney = 70000 * outletScale;
    rewardRep = 8;
  }

  const currentValue = metric === 'units' ? unitsNow : Math.max(0, profitNow);
  const progressPct = Math.max(0, Math.min(100, Math.round((currentValue / Math.max(1, targetValue)) * 100)));
  const claimed = venture.contractClaimedDay === safeDay;

  return {
    id: `ctr_${safeDay}_${pick}`,
    title,
    desc,
    metric,
    targetValue,
    currentValue,
    progressPct,
    rewardMoney,
    rewardRep,
    completed: currentValue >= targetValue,
    claimed,
  };
}

export function claimBusinessContract(
  venture: BusinessVentureState,
  playerMoney: number,
  dayIndex: number
): { ok: boolean; error?: string; venture: BusinessVentureState; playerMoney: number; rewardMoney: number; rewardRep: number; title?: string } {
  const c = getActiveBusinessContract(venture, dayIndex);
  if (c.claimed) return { ok: false, error: 'Kontrak hari ini sudah diklaim.', venture, playerMoney, rewardMoney: 0, rewardRep: 0 };
  if (!c.completed) return { ok: false, error: 'Target kontrak harian belum tercapai.', venture, playerMoney, rewardMoney: 0, rewardRep: 0 };
  return {
    ok: true,
    venture: { ...venture, contractClaimedDay: Math.max(0, Math.floor(dayIndex || 0)) },
    playerMoney: playerMoney + c.rewardMoney,
    rewardMoney: c.rewardMoney,
    rewardRep: c.rewardRep,
    title: c.title,
  };
}

const LIVE_BUYER_NAMES = [
  'Budi (TI)',
  'Sari (Adbis)',
  'Dimas (Elektro)',
  'Nadia (Akuntansi)',
  'Raka (Sipil)',
  'Tania (Dosen)',
  'Bima (Alumni)',
  'Putri (Himpunan)',
  'Fajar (Mesin)',
  'Laila (BIZHUB)',
];

export function stepLiveBusinessTick(params: {
  venture: BusinessVentureState;
  playerMoney: number;
  dtSec: number;
  bestStars?: Record<string, number>;
  academyModulesCount?: number;
  supplierAffinity?: number;
  weatherKind?: string;
  todIdx?: number;
  dayIndex?: number;
  seasonalEventId?: string | null;
  strategyId?: ShiftStrategyId;
  seed?: number;
}): {
  venture: BusinessVentureState;
  playerMoney: number;
  soldEvent: LiveSaleRecord | null;
  autoRestocked: { unitsAdded: number; totalCost: number } | null;
  soldOutAlert: boolean;
  cashDelta: number;
} {
  const v = params.venture;
  const safeDt = Math.max(0, Math.min(10, params.dtSec || 0));
  const safeDay = Math.max(0, Math.floor(params.dayIndex || 0));
  const sameDay = (v.todayDayIndex || 0) === safeDay;

  if (!v.shopOpen) {
    return {
      venture: sameDay ? v : { ...v, todayDayIndex: safeDay, todayUnitsSold: 0, todayRevenue: 0, todayProfit: 0, todayTax: 0 },
      playerMoney: params.playerMoney,
      soldEvent: null,
      autoRestocked: null,
      soldOutAlert: false,
      cashDelta: 0,
    };
  }

  let curV: BusinessVentureState = sameDay
    ? v
    : { ...v, todayDayIndex: safeDay, todayUnitsSold: 0, todayRevenue: 0, todayProfit: 0, todayTax: 0 };
  let curMoney = params.playerMoney;
  let autoRestocked: { unitsAdded: number; totalCost: number } | null = null;

  // Smart auto-restock when enabled & stock runs low
  if (curV.autoRestock && curV.stockUnits <= 4) {
    const rRes = restockVentureInventory({
      venture: curV,
      playerMoney: curMoney,
      packs: 1,
      supplierAffinity: params.supplierAffinity || 0,
      courseHppDiscountPct: computeCourseBusinessBonuses(params.bestStars, params.academyModulesCount || 0).hppDiscountPct,
    });
    if (rRes.ok) {
      curV = rRes.venture;
      curMoney = rRes.playerMoney;
      autoRestocked = { unitsAdded: rRes.unitsAdded, totalCost: rRes.totalCost };
    }
  }

  if (curV.stockUnits <= 0) {
    return {
      venture: { ...curV, shopOpen: false, liveTickAccum: 0 },
      playerMoney: curMoney,
      soldEvent: null,
      autoRestocked,
      soldOutAlert: true,
      cashDelta: autoRestocked ? -autoRestocked.totalCost : 0,
    };
  }

  const tpl = VENTURE_TEMPLATES[curV.activeVentureId];
  const strat = SHIFT_STRATEGIES.find((s) => s.id === params.strategyId) || SHIFT_STRATEGIES[0];
  const bonuses = computeCourseBusinessBonuses(params.bestStars, params.academyModulesCount || 0);
  const staffBon = computeStaffBonuses(curV.hiredStaff);
  const marketCond = getActiveMarketCondition(safeDay, params.todIdx || 0, curV.activeVentureId);
  const outletCount = Math.max(1, Math.min(4, Math.round(curV.outletCount || 1)));

  const priceRatio = Math.max(0.55, curV.unitPrice / Math.max(1000, tpl.marketAnchorPrice));
  const elasticity = priceRatio <= 1 ? 1 + (1 - priceRatio) * 0.65 : Math.pow(1 / priceRatio, 1.45);
  const weatherFactor = params.weatherKind === 'hujan' ? (curV.activeVentureId === 'kopi_vokasi' ? 1.15 : 0.88) : params.weatherKind === 'cerah' ? 1.08 : 1.0;
  const eventFactor = params.seasonalEventId === 'bazar_bizhub' ? 1.32 : 1.0;

  const cleanPct = Math.max(0, Math.min(100, curV.cleanliness ?? 92));
  const equipPct = Math.max(0, Math.min(100, curV.equipCondition ?? 95));
  const ratingVal = Math.max(1, Math.min(5, curV.rating ?? 4.2));
  const hygieneFactor = cleanPct >= 75 ? 1.05 : cleanPct >= 45 ? 0.94 : 0.78;
  const ratingFactor = 0.78 + ((ratingVal - 1) / 4) * 0.36;
  const equipWastePct = equipPct >= 70 ? 0 : equipPct >= 40 ? 0.06 : 0.14;

  const speedPower =
    elasticity *
    (1 + curV.marketingLevel * 0.14) *
    (1 + curV.qualityLevel * 0.1) *
    (0.85 + (curV.customerLoyalty / 100) * 0.4) *
    (1 + (outletCount - 1) * 0.45) *
    staffBon.liveSpeedMultiplier *
    strat.demandMult *
    marketCond.effectiveDemandMult *
    weatherFactor *
    eventFactor *
    hygieneFactor *
    ratingFactor;

  // Interval between live customer orders: 3.0s to 10.5s
  const intervalSec = Math.max(3.0, Math.min(10.5, 7.2 / Math.max(0.45, speedPower)));
  const accum = (curV.liveTickAccum || 0) + safeDt;

  if (accum < intervalSec) {
    return {
      venture: { ...curV, liveTickAccum: Number(accum.toFixed(2)) },
      playerMoney: curMoney,
      soldEvent: null,
      autoRestocked,
      soldOutAlert: false,
      cashDelta: autoRestocked ? -autoRestocked.totalCost : 0,
    };
  }

  const seed = Math.abs(Math.floor(params.seed !== undefined ? params.seed : (curV.todayUnitsSold || 0) * 7 + safeDay * 13 + (curV.shiftsRun || 0) * 3));
  const maxOrder = Math.min(curV.stockUnits, Math.max(1, outletCount + (staffBon.totalCount >= 2 ? 1 : 0)));
  const units = Math.max(1, Math.min(maxOrder, 1 + (seed % maxOrder)));

  const affDisc = getSupplierAffinityDiscountPct(params.supplierAffinity || 0);
  const totalHppDisc = Math.min(0.38, bonuses.hppDiscountPct + affDisc * 0.7 + staffBon.hppWasteReduction);
  const effectiveHpp = Math.round(tpl.baseHpp * (1 - totalHppDisc + equipWastePct) * marketCond.effectiveHppMult);
  const effectiveUnitPrice = Math.max(1000, Math.round(curV.unitPrice * strat.priceMult));

  const revenue = units * effectiveUnitPrice;
  const cogs = units * effectiveHpp;
  const pphFinal = Math.round(revenue * 0.005);
  const netProfit = revenue - cogs - pphFinal;
  const saleCash = revenue - pphFinal;

  const buyerName = LIVE_BUYER_NAMES[seed % LIVE_BUYER_NAMES.length];
  const soldEvent: LiveSaleRecord = {
    id: `ls_${safeDay}_${(curV.todayUnitsSold || 0) + units}_${seed % 999}`,
    buyerName,
    units,
    revenue,
    netProfit,
    label: `${buyerName} beli ${units}x ${tpl.name} (+Rp${revenue.toLocaleString('id-ID')})`,
    dayIndex: safeDay,
  };

  const nextRecent = [soldEvent, ...(Array.isArray(curV.recentSales) ? curV.recentSales : [])].slice(0, 6);
  const nextStock = curV.stockUnits - units;

  const nextVenture: BusinessVentureState = {
    ...curV,
    launched: true,
    stockUnits: nextStock,
    liveTickAccum: 0,
    totalRevenue: (curV.totalRevenue || 0) + revenue,
    totalNetProfit: (curV.totalNetProfit || 0) + netProfit,
    totalTaxPaid: (curV.totalTaxPaid || 0) + pphFinal,
    todayDayIndex: safeDay,
    todayUnitsSold: (curV.todayUnitsSold || 0) + units,
    todayRevenue: (curV.todayRevenue || 0) + revenue,
    todayProfit: (curV.todayProfit || 0) + netProfit,
    todayTax: (curV.todayTax || 0) + pphFinal,
    cleanliness: Math.max(12, cleanPct - Math.min(4, units)),
    equipCondition: Math.max(15, equipPct - 1),
    customersServedTotal: (curV.customersServedTotal || 0) + 1,
    recentSales: nextRecent,
  };

  return {
    venture: nextVenture,
    playerMoney: curMoney + saleCash,
    soldEvent,
    autoRestocked,
    soldOutAlert: false,
    cashDelta: saleCash - (autoRestocked ? autoRestocked.totalCost : 0),
  };
}

export interface GuidedNextStep {
  code:
    | 'krs'
    | 'class'
    | 'venture_launch'
    | 'venture_restock'
    | 'venture_shift'
    | 'capstone'
    | 'graduation'
    | 'explore';
  title: string;
  actionLabel: string;
  x: number;
  z: number;
  color: number;
  urgency: 'high' | 'normal';
}

export function getGuidedNextStep(ctx: {
  krsIds: string[];
  visitedMap: Record<string, number>;
  week: number;
  completedCourses: number;
  capstoneDone: boolean;
  venture: BusinessVentureState;
  urgentCourse?: { short: string; room: string; x: number; z: number } | null;
}): GuidedNextStep {
  if (ctx.capstoneDone) {
    return {
      code: 'graduation',
      title: 'Wisuda Graha Polinema',
      actionLabel: 'Rayakan Wisuda',
      x: -47.6,
      z: 24.5,
      color: 0xf97316,
      urgency: 'high',
    };
  }
  if (ctx.completedCourses >= 12) {
    return {
      code: 'capstone',
      title: 'Sidang Komprehensif · Plaza',
      actionLabel: 'Mulai Sidang',
      x: 0,
      z: 24.5,
      color: 0xfbbf24,
      urgency: 'high',
    };
  }
  if (!ctx.krsIds.length) {
    return {
      code: 'krs',
      title: 'Isi KRS Semester · Gedung AA',
      actionLabel: 'Isi KRS',
      x: 0,
      z: -7.7,
      color: 0x0e8f9c,
      urgency: 'high',
    };
  }
  if (ctx.urgentCourse) {
    return {
      code: 'class',
      title: `Kuliah ${ctx.urgentCourse.short}`,
      actionLabel: 'Masuk Kelas',
      x: ctx.urgentCourse.x,
      z: ctx.urgentCourse.z,
      color: 0xffb703,
      urgency: 'high',
    };
  }
  if (!ctx.venture.launched) {
    return {
      code: 'venture_launch',
      title: 'Mulai Usaha Nyata · BIZHUB / Gedung Bisnis',
      actionLabel: 'Buka Usaha',
      x: 82.25,
      z: 4.2,
      color: 0x10b981,
      urgency: 'normal',
    };
  }
  if (ctx.venture.stockUnits <= 3) {
    return {
      code: 'venture_restock',
      title: 'Stok Usaha Menipis · Kulakan BIZHUB',
      actionLabel: 'Restock Usaha',
      x: 82.25,
      z: 4.2,
      color: 0xf97316,
      urgency: 'high',
    };
  }
  if (ctx.venture.shiftsRun === 0) {
    return {
      code: 'venture_shift',
      title: 'Buka Shift Bisnis Nyata · Booth BIZHUB',
      actionLabel: 'Jalankan Shift',
      x: 82.25,
      z: 4.2,
      color: 0x0e8f9c,
      urgency: 'normal',
    };
  }
  return {
    code: 'explore',
    title: 'Plaza Utama & Pengembangan Bisnis',
    actionLabel: 'Jelajah Kampus',
    x: 0,
    z: 24.5,
    color: 0x0e8f9c,
    urgency: 'normal',
  };
}

/* ==================== WARUNG LIFE SIMULATOR & INTERCONNECTED ECONOMY ==================== */

export function getSupplierCreditLimit(supplierAffinity: number, ethStars = 0): number {
  const aff = Math.max(0, Math.min(100, supplierAffinity || 0));
  const eth = Math.max(0, Math.min(3, Math.round(ethStars || 0)));
  return 100000 + Math.floor(aff / 10) * 30000 + eth * 35000;
}

export function restockOnTempo(params: {
  venture: BusinessVentureState;
  packs: number;
  supplierAffinity?: number;
  courseHppDiscountPct?: number;
  ethStars?: number;
}): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  unitsAdded: number;
  debtAdded: number;
  creditLimit: number;
  discountAppliedPct: number;
} {
  const packs = Math.max(1, Math.min(6, Math.round(params.packs || 1)));
  const tpl = VENTURE_TEMPLATES[params.venture.activeVentureId];
  const affDisc = getSupplierAffinityDiscountPct(params.supplierAffinity || 0);
  const eoqBulkDisc = packs >= 2 ? 0.08 : 0;
  const courseDisc = Math.min(0.15, (params.courseHppDiscountPct || 0) * 0.5);
  const totalDisc = Math.min(0.32, affDisc + eoqBulkDisc + courseDisc);
  const debtAdded = Math.max(1000, Math.round(tpl.restockPackCost * packs * (1 - totalDisc)));
  const creditLimit = getSupplierCreditLimit(params.supplierAffinity || 0, params.ethStars || 0);
  const curDebt = params.venture.supplierDebt || 0;

  if (curDebt + debtAdded > creditLimit) {
    return {
      ok: false,
      error: `Limit tempo Mas Bagas tidak cukup! (Sisa plafon Rp${Math.max(0, creditLimit - curDebt).toLocaleString('id-ID')})`,
      venture: params.venture,
      unitsAdded: 0,
      debtAdded: 0,
      creditLimit,
      discountAppliedPct: Math.round(totalDisc * 100),
    };
  }
  const unitsAdded = tpl.restockPackSize * packs;
  return {
    ok: true,
    venture: {
      ...params.venture,
      launched: true,
      stockUnits: Math.min(999, (params.venture.stockUnits || 0) + unitsAdded),
      supplierDebt: curDebt + debtAdded,
    },
    unitsAdded,
    debtAdded,
    creditLimit,
    discountAppliedPct: Math.round(totalDisc * 100),
  };
}

export function repaySupplierDebt(
  venture: BusinessVentureState,
  playerMoney: number,
  amount?: number
): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  playerMoney: number;
  paid: number;
  fullyPaid: boolean;
  affinityBonus: number;
} {
  const curDebt = venture.supplierDebt || 0;
  if (curDebt <= 0) {
    return { ok: false, error: 'Tidak ada utang tempo supplier saat ini.', venture, playerMoney, paid: 0, fullyPaid: true, affinityBonus: 0 };
  }
  const want = Math.min(curDebt, Math.max(1000, Math.round(amount || curDebt)));
  const pay = Math.min(want, Math.max(0, Math.round(playerMoney)));
  if (pay <= 0) {
    return { ok: false, error: 'Kas pribadi belum cukup untuk bayar utang tempo.', venture, playerMoney, paid: 0, fullyPaid: false, affinityBonus: 0 };
  }
  const nextDebt = curDebt - pay;
  return {
    ok: true,
    venture: { ...venture, supplierDebt: nextDebt },
    playerMoney: playerMoney - pay,
    paid: pay,
    fullyPaid: nextDebt === 0,
    affinityBonus: nextDebt === 0 ? 6 : 2,
  };
}

export function settleQrisBalance(
  venture: BusinessVentureState,
  playerMoney: number,
  taxStars = 0,
  lapStars = 0
): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  playerMoney: number;
  grossAmount: number;
  mdrFee: number;
  netSettled: number;
} {
  const gross = Math.max(0, Math.round(venture.qrisBalance || 0));
  if (gross <= 0) {
    return { ok: false, error: 'Saldo QRIS masih Rp0. Layani pembeli digital terlebih dahulu!', venture, playerMoney, grossAmount: 0, mdrFee: 0, netSettled: 0 };
  }
  const feeRate = taxStars >= 2 || lapStars >= 2 ? 0 : 0.007;
  const mdrFee = Math.round(gross * feeRate);
  const netSettled = gross - mdrFee;
  return {
    ok: true,
    venture: { ...venture, qrisBalance: 0 },
    playerMoney: playerMoney + netSettled,
    grossAmount: gross,
    mdrFee,
    netSettled,
  };
}

export function computeDailyWarungBills(
  venture: BusinessVentureState,
  weatherKind?: string
): { rent: number; electricity: number; water: number; total: number } {
  const outlets = Math.max(1, Math.min(4, venture.outletCount || 1));
  const rent = 14000 * outlets;
  const electricity = 6000 + outlets * 3500 + (weatherKind === 'cerah' ? 2500 : 0);
  const water = 4000 + outlets * 1500;
  return { rent, electricity, water, total: rent + electricity + water };
}

export function payDailyWarungBills(
  venture: BusinessVentureState,
  playerMoney: number,
  dayIndex: number,
  weatherKind?: string
): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  playerMoney: number;
  paid: number;
} {
  const safeDay = Math.max(0, Math.floor(dayIndex || 0));
  if (venture.billsPaidDay === safeDay) {
    return { ok: false, error: 'Tagihan sewa & listrik hari ini sudah lunas!', venture, playerMoney, paid: 0 };
  }
  const bills = computeDailyWarungBills(venture, weatherKind);
  if (playerMoney < bills.total) {
    return { ok: false, error: `Kas kurang! Butuh Rp${bills.total.toLocaleString('id-ID')} untuk bayar sewa, listrik & air.`, venture, playerMoney, paid: 0 };
  }
  return {
    ok: true,
    venture: {
      ...venture,
      billsPaidDay: safeDay,
      rating: Math.min(5, Number(((venture.rating ?? 4.2) + 0.06).toFixed(2))),
    },
    playerMoney: playerMoney - bills.total,
    paid: bills.total,
  };
}

export function cleanWarungStall(
  venture: BusinessVentureState,
  playerEnergy: number
): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  playerEnergy: number;
  cleanedGain: number;
} {
  const curClean = Math.max(0, Math.min(100, venture.cleanliness ?? 92));
  if (curClean >= 98) {
    return { ok: false, error: 'Warung sudah kinclong dan rapi!', venture, playerEnergy, cleanedGain: 0 };
  }
  if (playerEnergy < 4) {
    return { ok: false, error: 'Energi terlalu rendah! Istirahat di Kos atau makan di Kantin dulu.', venture, playerEnergy, cleanedGain: 0 };
  }
  const cleanedGain = 100 - curClean;
  return {
    ok: true,
    venture: {
      ...venture,
      cleanliness: 100,
      customerLoyalty: Math.min(100, (venture.customerLoyalty || 45) + 2),
      rating: Math.min(5, Number(((venture.rating ?? 4.2) + 0.08).toFixed(2))),
    },
    playerEnergy: Math.max(0, playerEnergy - 4),
    cleanedGain,
  };
}

export function maintainWarungEquip(
  venture: BusinessVentureState,
  playerMoney: number,
  playerEnergy: number
): {
  ok: boolean;
  error?: string;
  venture: BusinessVentureState;
  playerMoney: number;
  playerEnergy: number;
  cost: number;
} {
  const curEq = Math.max(0, Math.min(100, venture.equipCondition ?? 95));
  if (curEq >= 98) {
    return { ok: false, error: 'Peralatan & etalase masih dalam kondisi prima!', venture, playerMoney, playerEnergy, cost: 0 };
  }
  const cost = Math.max(8000, Math.round((100 - curEq) * 350));
  if (playerMoney < cost) {
    return { ok: false, error: `Kas kurang! Butuh Rp${cost.toLocaleString('id-ID')} untuk servis peralatan.`, venture, playerMoney, playerEnergy, cost };
  }
  if (playerEnergy < 3) {
    return { ok: false, error: 'Energi terlalu rendah untuk melakukan servis peralatan.', venture, playerMoney, playerEnergy, cost };
  }
  return {
    ok: true,
    venture: { ...venture, equipCondition: 100 },
    playerMoney: playerMoney - cost,
    playerEnergy: Math.max(0, playerEnergy - 3),
    cost,
  };
}

export function buildChangeOptions(expectedChange: number, cashPaid: number): number[] {
  const exp = Math.max(0, Math.round(expectedChange));
  if (exp === 0) return [0, 1000, 2000, 5000];
  const set = new Set<number>([exp]);
  const deltas = [1000, -1000, 2000, 5000, -2000, -5000];
  for (const d of deltas) {
    const cand = exp + d;
    if (cand >= 0 && cand <= Math.max(cashPaid, exp + 10000)) {
      set.add(cand);
    }
    if (set.size >= 4) break;
  }
  return Array.from(set).sort((a, b) => a - b);
}

const CASH_BILLS = [10000, 20000, 50000, 100000];
const ORDER_MOODS = ['😊', '😄', '🤩', '🙂'];

export function spawnWarungCustomerOrder(params: {
  venture: BusinessVentureState;
  bestStars?: Record<string, number>;
  dayIndex?: number;
  todIdx?: number;
  weatherKind?: string;
  seed?: number;
}): { venture: BusinessVentureState; order: CustomerOrder | null } {
  const v = params.venture;
  const q = Array.isArray(v.queueOrders) ? v.queueOrders : [];
  if (q.length >= 4 || (v.stockUnits || 0) <= 0) return { venture: v, order: null };
  const tpl = VENTURE_TEMPLATES[v.activeVentureId];
  const stars = params.bestStars || {};
  const engS = Math.max(0, Math.min(3, stars.eng || 0));
  const webS = Math.max(0, Math.min(3, stars.web || 0));
  const priS = Math.max(0, Math.min(3, stars.pri || 0));
  const mktS = Math.max(0, Math.min(3, stars.mkt || 0));

  const seed = Math.abs(Math.floor(params.seed !== undefined ? params.seed : Date.now() % 100000 + q.length * 37));
  const maxUnits = Math.min(v.stockUnits, Math.max(1, 2 + (mktS >= 2 ? 1 : 0) + ((v.outletCount || 1) >= 2 ? 1 : 0)));
  const units = 1 + (seed % maxUnits);
  const unitPrice = Math.max(1000, Math.round(v.unitPrice || tpl.recommendedPrice));
  const orderTotal = units * unitPrice;

  const qrisChance = 0.25 + webS * 0.14;
  const payMethod: 'tunai' | 'qris' = ((seed % 100) / 100) < qrisChance ? 'qris' : 'tunai';

  let cashPaid = orderTotal;
  if (payMethod === 'tunai') {
    const pickExact = (seed % 5) === 0;
    if (!pickExact) {
      for (const bill of CASH_BILLS) {
        if (bill >= orderTotal) {
          cashPaid = bill;
          break;
        }
      }
      if (cashPaid < orderTotal) {
        cashPaid = Math.ceil(orderTotal / 50000) * 50000;
      }
    }
  }

  let buyerRole: CustomerOrder['buyerRole'] = 'Mahasiswa';
  if (engS >= 1 && (seed % 7) === 0) buyerRole = 'Wisatawan';
  else if ((seed % 6) === 0) buyerRole = 'Dosen';
  else if (units >= 3) buyerRole = 'Himpunan';

  const buyerName = LIVE_BUYER_NAMES[seed % LIVE_BUYER_NAMES.length];
  const cleanPct = Math.max(0, Math.min(100, v.cleanliness ?? 92));
  const basePatience = 48 + priS * 8 - (cleanPct < 45 ? 14 : 0);
  const maxPatienceSec = Math.max(24, basePatience);

  const order: CustomerOrder = {
    id: `ord_${params.dayIndex || 0}_${seed}_${q.length}`,
    buyerName,
    buyerRole,
    units,
    unitPrice,
    orderTotal,
    payMethod,
    cashPaid,
    expectedChange: Math.max(0, cashPaid - orderTotal),
    patienceSec: maxPatienceSec,
    maxPatienceSec,
    moodEmoji: ORDER_MOODS[seed % ORDER_MOODS.length],
    createdDay: Math.max(0, Math.floor(params.dayIndex || 0)),
  };

  return {
    venture: { ...v, launched: true, queueOrders: [...q, order] },
    order,
  };
}

export function serveWarungCustomerOrder(params: {
  venture: BusinessVentureState;
  orderId: string;
  changeGiven: number;
  playerMoney: number;
  bestStars?: Record<string, number>;
  academyModulesCount?: number;
  supplierAffinity?: number;
  dayIndex?: number;
  todIdx?: number;
}): {
  ok: boolean;
  error?: string;
  outcome: 'exact' | 'qris' | 'overchange' | 'shortchange' | 'missing' | 'nostock';
  venture: BusinessVentureState;
  playerMoney: number;
  tipBonus: number;
  ratingDelta: number;
  loyaltyDelta: number;
  repDelta: number;
  netProfit: number;
  pphFinal: number;
  cashDelta: number;
  qrisDelta: number;
  message: string;
} {
  const v = params.venture;
  const q = Array.isArray(v.queueOrders) ? v.queueOrders : [];
  const ord = q.find((o) => o.id === params.orderId);
  if (!ord) {
    return { ok: false, error: 'Pesanan sudah selesai atau pelanggan telah pergi.', outcome: 'missing', venture: v, playerMoney: params.playerMoney, tipBonus: 0, ratingDelta: 0, loyaltyDelta: 0, repDelta: 0, netProfit: 0, pphFinal: 0, cashDelta: 0, qrisDelta: 0, message: 'Pesanan tidak ditemukan.' };
  }
  if ((v.stockUnits || 0) < ord.units) {
    return { ok: false, error: `Stok kurang (${v.stockUnits}/${ord.units})! Kulakan stok dulu.`, outcome: 'nostock', venture: v, playerMoney: params.playerMoney, tipBonus: 0, ratingDelta: -0.08, loyaltyDelta: -2, repDelta: 0, netProfit: 0, pphFinal: 0, cashDelta: 0, qrisDelta: 0, message: 'Stok tidak cukup!' };
  }

  const tpl = VENTURE_TEMPLATES[v.activeVentureId];
  const bonuses = computeCourseBusinessBonuses(params.bestStars, params.academyModulesCount || 0);
  const staffBon = computeStaffBonuses(v.hiredStaff);
  const affDisc = getSupplierAffinityDiscountPct(params.supplierAffinity || 0);
  const mktCond = getActiveMarketCondition(params.dayIndex || 0, params.todIdx || 0, v.activeVentureId);
  const equipWastePct = (v.equipCondition ?? 95) >= 70 ? 0 : (v.equipCondition ?? 95) >= 40 ? 0.06 : 0.14;
  const effHpp = Math.round(
    tpl.baseHpp *
      (1 - Math.min(0.38, bonuses.hppDiscountPct + affDisc * 0.7 + staffBon.hppWasteReduction) + equipWastePct) *
      mktCond.effectiveHppMult
  );

  let outcome: 'exact' | 'qris' | 'overchange' | 'shortchange' = 'exact';
  let tipBonus = 0;
  let ratingDelta = 0.08;
  let loyaltyDelta = 2;
  let repDelta = 1;
  let cashDelta = 0;
  let qrisDelta = 0;
  let message = '';

  if (ord.payMethod === 'qris') {
    outcome = 'qris';
    qrisDelta = ord.orderTotal;
    tipBonus = ord.buyerRole === 'Wisatawan' ? 2000 : 0;
    cashDelta = tipBonus;
    ratingDelta = 0.07;
    loyaltyDelta = 2;
    repDelta = 1;
    message = `Pembayaran QRIS ${ord.buyerName} terkonfirmasi (+Rp${ord.orderTotal.toLocaleString('id-ID')} masuk Saldo QRIS)!`;
  } else {
    const given = Math.max(0, Math.round(params.changeGiven || 0));
    const diff = given - ord.expectedChange;
    if (diff === 0) {
      outcome = 'exact';
      tipBonus = ord.buyerRole === 'Wisatawan' ? 3000 : (ord.buyerRole === 'Dosen' ? 2000 : 1000);
      cashDelta = ord.orderTotal + tipBonus;
      ratingDelta = 0.10;
      loyaltyDelta = 3;
      repDelta = 2;
      message = `Kembalian PAS! ${ord.buyerName} puas (+tip Rp${tipBonus.toLocaleString('id-ID')}, Rating +0.10)!`;
    } else if (diff > 0) {
      outcome = 'overchange';
      cashDelta = ord.orderTotal - diff;
      ratingDelta = 0.04;
      loyaltyDelta = 1;
      repDelta = 0;
      message = `Kembalian kelebihan Rp${diff.toLocaleString('id-ID')}! Kas berkurang sesuai selisih.`;
    } else {
      outcome = 'shortchange';
      cashDelta = ord.orderTotal;
      ratingDelta = -0.25;
      loyaltyDelta = -5;
      repDelta = -1;
      message = `Kembalian kurang Rp${Math.abs(diff).toLocaleString('id-ID')}! Etika bisnis terganggu (Rating -0.25).`;
    }
  }

  const revenue = ord.orderTotal + tipBonus;
  const cogs = ord.units * effHpp;
  const pphFinal = Math.round(ord.orderTotal * 0.005);
  const netProfit = revenue - cogs - pphFinal;
  const safeDay = Math.max(0, Math.floor(params.dayIndex || 0));
  const sameDay = (v.todayDayIndex || 0) === safeDay;

  const saleRec: LiveSaleRecord = {
    id: `srv_${safeDay}_${ord.id}`,
    buyerName: `${ord.buyerName} (${ord.payMethod === 'qris' ? 'QRIS' : 'Tunai'})`,
    units: ord.units,
    revenue: ord.orderTotal,
    netProfit,
    label: `${ord.buyerName} · ${ord.units}x · ${ord.payMethod.toUpperCase()} (+Rp${ord.orderTotal.toLocaleString('id-ID')})`,
    dayIndex: safeDay,
  };

  const nextVenture: BusinessVentureState = {
    ...v,
    launched: true,
    stockUnits: Math.max(0, v.stockUnits - ord.units),
    queueOrders: q.filter((o) => o.id !== ord.id),
    cleanliness: Math.max(10, (v.cleanliness ?? 92) - (2 + ord.units)),
    equipCondition: Math.max(15, (v.equipCondition ?? 95) - 2),
    rating: Math.max(1, Math.min(5, Number(((v.rating ?? 4.2) + ratingDelta).toFixed(2)))),
    customerLoyalty: Math.max(5, Math.min(100, (v.customerLoyalty || 45) + loyaltyDelta)),
    qrisBalance: (v.qrisBalance || 0) + qrisDelta,
    totalRevenue: (v.totalRevenue || 0) + revenue,
    totalNetProfit: (v.totalNetProfit || 0) + netProfit,
    totalTaxPaid: (v.totalTaxPaid || 0) + pphFinal,
    todayDayIndex: safeDay,
    todayUnitsSold: (sameDay ? (v.todayUnitsSold || 0) : 0) + ord.units,
    todayRevenue: (sameDay ? (v.todayRevenue || 0) : 0) + revenue,
    todayProfit: (sameDay ? (v.todayProfit || 0) : 0) + netProfit,
    todayTax: (sameDay ? (v.todayTax || 0) : 0) + pphFinal,
    customersServedTotal: (v.customersServedTotal || 0) + 1,
    recentSales: [saleRec, ...(Array.isArray(v.recentSales) ? v.recentSales : [])].slice(0, 6),
  };

  return {
    ok: true,
    outcome,
    venture: nextVenture,
    playerMoney: params.playerMoney + cashDelta - pphFinal,
    tipBonus,
    ratingDelta,
    loyaltyDelta,
    repDelta,
    netProfit,
    pphFinal,
    cashDelta: cashDelta - pphFinal,
    qrisDelta,
    message,
  };
}

export function tickWarungQueuePatience(
  venture: BusinessVentureState,
  dtSec: number
): { venture: BusinessVentureState; expiredCount: number } {
  const q = Array.isArray(venture.queueOrders) ? venture.queueOrders : [];
  if (!q.length || !dtSec) return { venture, expiredCount: 0 };
  const staffBon = computeStaffBonuses(venture.hiredStaff);
  // Staff slow down patience decay so hiring helpers genuinely pays off!
  const decayMul = Math.max(0.45, 1 - (staffBon.totalCount * 0.14));
  const nextQ: CustomerOrder[] = [];
  let expiredCount = 0;
  for (const ord of q) {
    const rem = ord.patienceSec - dtSec * decayMul;
    if (rem <= 0) expiredCount++;
    else nextQ.push({ ...ord, patienceSec: Number(rem.toFixed(1)) });
  }
  if (!expiredCount && nextQ.length === q.length) {
    return { venture: { ...venture, queueOrders: nextQ }, expiredCount: 0 };
  }
  return {
    venture: {
      ...venture,
      queueOrders: nextQ,
      customerLoyalty: Math.max(5, (venture.customerLoyalty || 45) - expiredCount * 3),
      rating: Math.max(1, Number(((venture.rating ?? 4.2) - expiredCount * 0.12).toFixed(2))),
      ordersMissedTotal: (venture.ordersMissedTotal || 0) + expiredCount,
    },
    expiredCount,
  };
}

export function computeInterconnectedEconomySummary(params: {
  venture: BusinessVentureState;
  playerMoney: number;
  bestStars?: Record<string, number>;
  academyModulesCount?: number;
  supplierAffinity?: number;
  ipk?: number;
  energy?: number;
  dayIndex?: number;
  todIdx?: number;
  weatherKind?: string;
}): {
  inventoryValue: number;
  netWorth: number;
  inflationPct: number;
  academicMultiplier: number;
  billsDueToday: number;
  billsPaidToday: boolean;
  supplierCreditLimit: number;
  hygieneStatus: 'prima' | 'cukup' | 'kotor';
  equipStatus: 'prima' | 'aus' | 'kritis';
} {
  const v = params.venture;
  const tpl = VENTURE_TEMPLATES[v.activeVentureId];
  const mkt = getActiveMarketCondition(params.dayIndex || 0, params.todIdx || 0, v.activeVentureId);
  const inventoryValue = Math.round((v.stockUnits || 0) * tpl.baseHpp);
  const netWorth = Math.round(
    (params.playerMoney || 0) +
      (v.qrisBalance || 0) +
      inventoryValue -
      (v.loanBalance || 0) -
      (v.supplierDebt || 0)
  );
  const inflationPct = Math.round((mkt.effectiveHppMult - 1) * 100);
  const ipkVal = Math.max(0, Math.min(4, params.ipk || 0));
  const academicMultiplier = Number((1 + (ipkVal / 4) * 0.25 + Math.min(0.15, (params.academyModulesCount || 0) * 0.006)).toFixed(2));
  const bills = computeDailyWarungBills(v, params.weatherKind);
  const safeDay = Math.max(0, Math.floor(params.dayIndex || 0));
  const cleanPct = v.cleanliness ?? 92;
  const eqPct = v.equipCondition ?? 95;
  const ethStars = (params.bestStars && params.bestStars.eth) || 0;

  return {
    inventoryValue,
    netWorth,
    inflationPct,
    academicMultiplier,
    billsDueToday: bills.total,
    billsPaidToday: v.billsPaidDay === safeDay,
    supplierCreditLimit: getSupplierCreditLimit(params.supplierAffinity || 0, ethStars),
    hygieneStatus: cleanPct >= 75 ? 'prima' : cleanPct >= 45 ? 'cukup' : 'kotor',
    equipStatus: eqPct >= 70 ? 'prima' : eqPct >= 40 ? 'aus' : 'kritis',
  };
}

