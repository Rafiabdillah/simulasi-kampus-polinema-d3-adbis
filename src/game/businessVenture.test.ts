import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VENTURE_TEMPLATES,
  SHIFT_STRATEGIES,
  COURSE_TO_BUSINESS_LINKS,
  VENTURE_STAKEHOLDERS,
  defaultBusinessVentureState,
  sanitizeBusinessVentureState,
  getSupplierAffinityDiscountPct,
  computeCourseBusinessBonuses,
  restockVentureInventory,
  simulateVentureShift,
  getGuidedNextStep,
  MARKET_CONDITIONS,
  getActiveMarketCondition,
  VENTURE_STAFF_ROLES,
  computeStaffBonuses,
  hireVentureStaff,
  fireVentureStaff,
  upgradeVentureOutlet,
  computeBusinessLevel,
  takeBusinessLoan,
  repayBusinessLoan,
  computeBreakEvenMetrics,
  getActiveBusinessContract,
  claimBusinessContract,
  stepLiveBusinessTick,
  getSupplierCreditLimit,
  restockOnTempo,
  repaySupplierDebt,
  settleQrisBalance,
  computeDailyWarungBills,
  payDailyWarungBills,
  cleanWarungStall,
  maintainWarungEquip,
  buildChangeOptions,
  spawnWarungCustomerOrder,
  serveWarungCustomerOrder,
  tickWarungQueuePatience,
  computeInterconnectedEconomySummary,
  type BusinessVentureState,
} from './businessVenture.ts';
import { sanitizeImport, SCHEMA_V } from './rules.ts';
import { computeTodSunVector } from './worldAliveSystems.ts';

test('default & sanitizeBusinessVentureState enforce valid bounds and fallbacks', () => {
  const def = defaultBusinessVentureState();
  assert.equal(def.activeVentureId, 'kopi_vokasi');
  assert.equal(def.launched, false);
  assert.equal(def.stockUnits, 15);
  assert.equal(def.unitPrice, VENTURE_TEMPLATES.kopi_vokasi.recommendedPrice);

  const sanitized = sanitizeBusinessVentureState({
    activeVentureId: 'saas_kasir',
    launched: true,
    unitPrice: 9999999,
    stockUnits: -12,
    marketingLevel: 9,
    qualityLevel: -3,
    customerLoyalty: 180,
    shiftsRun: 4,
    lastShiftReport: {
      demandUnits: 12,
      unitsSold: 10,
      stockRemaining: 5,
      revenue: 450000,
      cogs: 180000,
      fixedCost: 30000,
      pphFinal: 2250,
      netProfit: 237750,
      cashDelta: 417750,
      tip: 'OK',
      receiptLabel: 'KasirKu (10x)',
    },
  });

  assert.equal(sanitized.activeVentureId, 'saas_kasir');
  assert.equal(sanitized.launched, true);
  assert.equal(sanitized.unitPrice, VENTURE_TEMPLATES.saas_kasir.marketAnchorPrice * 4);
  assert.equal(sanitized.stockUnits, 0);
  assert.equal(sanitized.marketingLevel, 3);
  assert.equal(sanitized.qualityLevel, 0);
  assert.equal(sanitized.customerLoyalty, 100);
  assert.equal(sanitized.lastShiftReport?.unitsSold, 10);

  const corrupt = sanitizeBusinessVentureState('invalid');
  assert.deepEqual(corrupt, def);
});

test('sanitizeImport persists world.businessVenture safely across save reload', () => {
  const validIds = COURSE_TO_BUSINESS_LINKS.map((c) => c.courseId);
  const res = sanitizeImport(
    {
      app: 'kampus-quest',
      v: SCHEMA_V,
      data: {
        name: 'Raka',
        nim: '2432610001',
        sem: { week: 4, money: 350000 },
        world: {
          businessVenture: {
            activeVentureId: 'fashion_vokasi',
            launched: true,
            unitPrice: 72000,
            stockUnits: 24,
            nibRegistered: true,
            sopReady: true,
            shiftsRun: 3,
          },
        },
      },
    },
    validIds,
  );
  assert.ok(res.state);
  const bv = res.state.world?.businessVenture as BusinessVentureState | undefined;
  assert.ok(bv);
  assert.equal(bv.activeVentureId, 'fashion_vokasi');
  assert.equal(bv.launched, true);
  assert.equal(bv.stockUnits, 24);
  assert.equal(bv.nibRegistered, true);
  assert.equal(bv.sopReady, true);
});

test('computeCourseBusinessBonuses maps all 12 courses and scales with stars + modules', () => {
  assert.equal(COURSE_TO_BUSINESS_LINKS.length, 12);
  const zero = computeCourseBusinessBonuses({}, 0);
  assert.equal(zero.activeLinksCount, 0);
  assert.equal(zero.demandMultiplier, 1);
  assert.equal(zero.hppDiscountPct, 0);

  const fullStars: Record<string, number> = {};
  for (const l of COURSE_TO_BUSINESS_LINKS) fullStars[l.courseId] = 3;
  const full = computeCourseBusinessBonuses(fullStars, 25);
  assert.equal(full.activeLinksCount, 12);
  assert.ok(full.demandMultiplier > 1.4);
  assert.ok(full.hppDiscountPct > 0.1);
  assert.ok(full.fixedCostDiscountPct > 0.1);
  assert.ok(full.loyaltyBonus >= 12);
  assert.ok(full.legalDiscountPct >= 0.3);
});

test('restockVentureInventory applies EOQ + supplier discounts and guards insufficient cash', () => {
  const base = defaultBusinessVentureState();
  const poor = restockVentureInventory({
    venture: base,
    playerMoney: 5000,
    packs: 1,
    supplierAffinity: 0,
  });
  assert.equal(poor.ok, false);
  assert.equal(poor.unitsAdded, 0);

  const d0 = getSupplierAffinityDiscountPct(0);
  const d40 = getSupplierAffinityDiscountPct(40);
  assert.equal(d0, 0);
  assert.ok(d40 >= 0.1);

  const single = restockVentureInventory({
    venture: base,
    playerMoney: 500000,
    packs: 1,
    supplierAffinity: 40,
    courseHppDiscountPct: 0.1,
  });
  assert.equal(single.ok, true);
  assert.equal(single.unitsAdded, VENTURE_TEMPLATES.kopi_vokasi.restockPackSize);
  assert.equal(single.venture.launched, true);

  const eoq = restockVentureInventory({
    venture: base,
    playerMoney: 500000,
    packs: 2,
    supplierAffinity: 40,
    courseHppDiscountPct: 0.1,
  });
  assert.equal(eoq.ok, true);
  assert.equal(eoq.unitsAdded, VENTURE_TEMPLATES.kopi_vokasi.restockPackSize * 2);
  assert.ok(eoq.discountAppliedPct > single.discountAppliedPct);
});

test('simulateVentureShift computes PPh Final 0.5%, stock cap, price elasticity, and zero-stock guard', () => {
  const empty = { ...defaultBusinessVentureState(), stockUnits: 0 };
  const blocked = simulateVentureShift({ venture: empty });
  assert.equal(blocked.ok, false);
  assert.equal(blocked.report.unitsSold, 0);

  const ready = { ...defaultBusinessVentureState(), launched: true, stockUnits: 40, nibRegistered: true, sopReady: true };
  const normalShift = simulateVentureShift({
    venture: ready,
    bestStars: { mkt: 3, lap: 3, tax: 3 },
    academyModulesCount: 10,
    supplierAffinity: 30,
    weatherKind: 'cerah',
    todIdx: 0,
    seasonalEventId: null,
  });
  assert.equal(normalShift.ok, true);
  assert.ok(normalShift.report.unitsSold > 0);
  assert.equal(normalShift.report.pphFinal, Math.round(normalShift.report.revenue * 0.005));
  assert.equal(
    normalShift.report.cashDelta,
    normalShift.report.revenue - normalShift.report.fixedCost - normalShift.report.pphFinal,
  );
  assert.equal(normalShift.venture.shiftsRun, 1);
  assert.equal(normalShift.venture.stockUnits, 40 - normalShift.report.unitsSold);

  const bazarShift = simulateVentureShift({
    venture: ready,
    bestStars: { mkt: 3, lap: 3, tax: 3 },
    academyModulesCount: 10,
    supplierAffinity: 30,
    weatherKind: 'cerah',
    todIdx: 0,
    seasonalEventId: 'bazar_bizhub',
  });
  assert.ok(bazarShift.report.demandUnits > normalShift.report.demandUnits);

  const tinyStock = { ...ready, stockUnits: 3 };
  const capped = simulateVentureShift({ venture: tinyStock });
  assert.equal(capped.ok, true);
  assert.equal(capped.report.unitsSold, 3);
  assert.equal(capped.report.stockShortage, true);
  assert.equal(capped.venture.stockUnits, 0);
});

test('getGuidedNextStep sequences KRS, Class, Venture launch/restock/shift, Capstone, Graduation', () => {
  const baseV = defaultBusinessVentureState();
  const s1 = getGuidedNextStep({
    krsIds: [],
    visitedMap: {},
    week: 1,
    completedCourses: 0,
    capstoneDone: false,
    venture: baseV,
  });
  assert.equal(s1.code, 'krs');

  const s2 = getGuidedNextStep({
    krsIds: ['mkt'],
    visitedMap: {},
    week: 1,
    completedCourses: 0,
    capstoneDone: false,
    venture: baseV,
    urgentCourse: { short: 'Pemasaran', room: 'R.201', x: 10, z: 20 },
  });
  assert.equal(s2.code, 'class');

  const s3 = getGuidedNextStep({
    krsIds: ['mkt'],
    visitedMap: { mkt: 1 },
    week: 2,
    completedCourses: 1,
    capstoneDone: false,
    venture: baseV,
  });
  assert.equal(s3.code, 'venture_launch');

  const s4 = getGuidedNextStep({
    krsIds: ['mkt'],
    visitedMap: { mkt: 1 },
    week: 2,
    completedCourses: 1,
    capstoneDone: false,
    venture: { ...baseV, launched: true, stockUnits: 2 },
  });
  assert.equal(s4.code, 'venture_restock');

  const s5 = getGuidedNextStep({
    krsIds: ['mkt'],
    visitedMap: { mkt: 1 },
    week: 2,
    completedCourses: 1,
    capstoneDone: false,
    venture: { ...baseV, launched: true, stockUnits: 15, shiftsRun: 0 },
  });
  assert.equal(s5.code, 'venture_shift');

  const s6 = getGuidedNextStep({
    krsIds: ['mkt'],
    visitedMap: { mkt: 1 },
    week: 12,
    completedCourses: 12,
    capstoneDone: false,
    venture: { ...baseV, launched: true, shiftsRun: 2 },
  });
  assert.equal(s6.code, 'capstone');

  const s7 = getGuidedNextStep({
    krsIds: ['mkt'],
    visitedMap: { mkt: 1 },
    week: 12,
    completedCourses: 12,
    capstoneDone: true,
    venture: { ...baseV, launched: true, shiftsRun: 2 },
  });
  assert.equal(s7.code, 'graduation');
});

test('VENTURE_STAKEHOLDERS & upgraded computeTodSunVector expose clean data across TOD', () => {
  assert.equal(VENTURE_STAKEHOLDERS.length, 4);
  const morn = computeTodSunVector(0, 'cerah');
  const dusk = computeTodSunVector(1, 'cerah');
  const night = computeTodSunVector(2, 'cerah');
  assert.ok(morn.exposure > 1.0);
  assert.ok(dusk.archEmissiveFactor > 0.7);
  assert.ok(night.exposure >= 0.9 && night.archEmissiveFactor === 1.0);
});

test('SHIFT_STRATEGIES alter demand, price, fixed cost, and loyalty accurately', () => {
  assert.equal(SHIFT_STRATEGIES.length, 4);
  const v = { ...defaultBusinessVentureState(), stockUnits: 60 };
  const bal = simulateVentureShift({ venture: v, strategyId: 'balanced', weatherKind: 'cerah' });
  const vol = simulateVentureShift({ venture: v, strategyId: 'volume', weatherKind: 'cerah' });
  const mar = simulateVentureShift({ venture: v, strategyId: 'margin', weatherKind: 'cerah' });
  const vip = simulateVentureShift({ venture: v, strategyId: 'vip', weatherKind: 'cerah' });
  assert.ok(vol.report.demandUnits > bal.report.demandUnits);
  assert.ok(mar.report.demandUnits < bal.report.demandUnits);
  assert.ok(vip.report.loyaltyDelta > bal.report.loyaltyDelta);
  assert.equal(vol.report.strategyLabel, 'Ramai Diskon');
});

test('MARKET_CONDITIONS & getActiveMarketCondition rotate dynamically by day and time of day', () => {
  assert.ok(MARKET_CONDITIONS.length >= 6);
  const c0 = getActiveMarketCondition(0, 0, 'kopi_vokasi');
  const c1 = getActiveMarketCondition(0, 1, 'kopi_vokasi');
  const c2 = getActiveMarketCondition(1, 0, 'fashion_vokasi');
  assert.notEqual(c0.id, c1.id);
  assert.ok(c0.effectiveDemandMult > 0 && c0.effectiveHppMult > 0);
  assert.ok(c2.effectiveDemandMult > 0);
});

test('staff hiring/firing, outlet expansion, and business level progression work safely', () => {
  assert.equal(VENTURE_STAFF_ROLES.length, 4);
  let v = defaultBusinessVentureState();
  let money = 500000;

  const h1 = hireVentureStaff(v, money, 'barista_admin');
  assert.equal(h1.ok, true);
  v = h1.venture;
  money = h1.playerMoney;
  const h2 = hireVentureStaff(v, money, 'kasir_digital');
  assert.equal(h2.ok, true);
  v = h2.venture;
  money = h2.playerMoney;
  const dupPos = hireVentureStaff(v, money, 'kasir_digital');
  assert.equal(dupPos.ok, false);

  const bon = computeStaffBonuses(v.hiredStaff);
  assert.equal(bon.totalCount, 2);
  assert.ok(bon.liveSpeedMultiplier > 1.4);
  assert.ok(bon.fixedCostReduction > 0.1);

  const fired = fireVentureStaff(v, 'barista_admin');
  assert.equal(fired.ok, true);
  assert.equal(computeStaffBonuses(fired.venture.hiredStaff).totalCount, 1);

  const poorOutlet = upgradeVentureOutlet(v, 5000);
  assert.equal(poorOutlet.ok, false);
  const upOutlet = upgradeVentureOutlet(v, 300000);
  assert.equal(upOutlet.ok, true);
  assert.equal(upOutlet.venture.outletCount, 2);
  assert.ok(computeBusinessLevel(upOutlet.venture).level >= 2);
});

test('micro-loan borrow/repay respects credit limits and shift interest', () => {
  let v = defaultBusinessVentureState();
  const tooBig = takeBusinessLoan(v, 100000, 999999);
  assert.equal(tooBig.ok, false);

  const loan = takeBusinessLoan(v, 100000, 100000);
  assert.equal(loan.ok, true);
  assert.equal(loan.playerMoney, 200000);
  assert.equal(loan.venture.loanBalance, 100000);

  const shifted = simulateVentureShift({ venture: { ...loan.venture, stockUnits: 25 }, dayIndex: 0 });
  assert.equal(shifted.ok, true);
  assert.ok(shifted.report.fixedCost > VENTURE_TEMPLATES.kopi_vokasi.fixedShiftCost);

  const paid = repayBusinessLoan(loan.venture, loan.playerMoney, 100000);
  assert.equal(paid.ok, true);
  assert.equal(paid.fullyPaid, true);
  assert.equal(paid.venture.loanBalance, 0);
  assert.equal(paid.playerMoney, 100000);
});

test('computeBreakEvenMetrics and shiftHistory capping stay consistent', () => {
  let v = { ...defaultBusinessVentureState(), stockUnits: 100 };
  const bep = computeBreakEvenMetrics({ venture: v, dayIndex: 0, todIdx: 0, strategyId: 'balanced' });
  assert.ok(bep.bepUnits > 0 && bep.bepUnits < 50);
  assert.ok(bep.contributionMargin > 0);
  assert.ok(bep.projectedDemandUnits > 0);

  for (let i = 0; i < 10; i++) {
    v = { ...v, stockUnits: 60 };
    const r = simulateVentureShift({ venture: v, dayIndex: i });
    assert.equal(r.ok, true);
    v = r.venture;
  }
  assert.equal(v.shiftHistory?.length, 8);
});

test('stepLiveBusinessTick stays idle when closed, sells when open, auto-restocks, and handles sold-out', () => {
  const closed = stepLiveBusinessTick({
    venture: { ...defaultBusinessVentureState(), shopOpen: false, stockUnits: 15 },
    playerMoney: 200000,
    dtSec: 5,
    dayIndex: 1,
  });
  assert.equal(closed.soldEvent, null);
  assert.equal(closed.playerMoney, 200000);

  const openLow = stepLiveBusinessTick({
    venture: { ...defaultBusinessVentureState(), shopOpen: true, autoRestock: true, stockUnits: 2, liveTickAccum: 9 },
    playerMoney: 300000,
    dtSec: 2,
    dayIndex: 1,
    seed: 5,
  });
  assert.ok(openLow.autoRestocked && openLow.autoRestocked.unitsAdded > 0);
  assert.ok(openLow.soldEvent && openLow.soldEvent.units >= 1);
  assert.equal(openLow.venture.todayDayIndex, 1);
  assert.ok((openLow.venture.recentSales || []).length === 1);

  const empty = stepLiveBusinessTick({
    venture: { ...defaultBusinessVentureState(), shopOpen: true, autoRestock: false, stockUnits: 0 },
    playerMoney: 100000,
    dtSec: 3,
    dayIndex: 1,
  });
  assert.equal(empty.soldOutAlert, true);
  assert.equal(empty.venture.shopOpen, false);
});

test('daily business contract tracks progress and awards reward once per day', () => {
  const v = { ...defaultBusinessVentureState(), todayDayIndex: 0, todayUnitsSold: 15, todayProfit: 120000 };
  const ctr = getActiveBusinessContract(v, 0);
  assert.equal(ctr.completed, true);
  assert.equal(ctr.claimed, false);

  const claimed = claimBusinessContract(v, 100000, 0);
  assert.equal(claimed.ok, true);
  assert.equal(claimed.playerMoney, 100000 + ctr.rewardMoney);

  const dup = claimBusinessContract(claimed.venture, claimed.playerMoney, 0);
  assert.equal(dup.ok, false);

  const san = sanitizeBusinessVentureState({
    ...claimed.venture,
    outletCount: 9,
    loanBalance: -50,
    hiredStaff: { barista_admin: 10, hacker: 99 },
  });
  assert.equal(san.outletCount, 4);
  assert.equal(san.loanBalance, 0);
  assert.equal(san.hiredStaff?.barista_admin, 3);
  assert.equal(san.hiredStaff?.hacker, undefined);
});

test('Warung tempo credit limit, restockOnTempo, and repaySupplierDebt work with affinity & ethStars', () => {
  const limBase = getSupplierCreditLimit(0, 0);
  const limUp = getSupplierCreditLimit(40, 3);
  assert.equal(limBase, 100000);
  assert.equal(limUp, 100000 + 4 * 30000 + 3 * 35000);

  const base = { ...defaultBusinessVentureState(), stockUnits: 5 };
  const okTempo = restockOnTempo({ venture: base, packs: 1, supplierAffinity: 20, ethStars: 2 });
  assert.equal(okTempo.ok, true);
  assert.ok(okTempo.debtAdded > 0);
  assert.equal(okTempo.venture.supplierDebt, okTempo.debtAdded);
  assert.ok(okTempo.venture.stockUnits > 5);

  const tooMuch = restockOnTempo({
    venture: { ...base, supplierDebt: 99000 },
    packs: 4,
    supplierAffinity: 0,
    ethStars: 0,
  });
  assert.equal(tooMuch.ok, false);

  const paid = repaySupplierDebt(okTempo.venture, 500000);
  assert.equal(paid.ok, true);
  assert.equal(paid.fullyPaid, true);
  assert.equal(paid.venture.supplierDebt, 0);
  assert.equal(paid.affinityBonus, 6);
});

test('settleQrisBalance deducts 0.7% MDR or waives fee with tax/lap mastery', () => {
  const empty = settleQrisBalance({ ...defaultBusinessVentureState(), qrisBalance: 0 }, 100000, 0, 0);
  assert.equal(empty.ok, false);

  const v = { ...defaultBusinessVentureState(), qrisBalance: 100000 };
  const withFee = settleQrisBalance(v, 50000, 0, 0);
  assert.equal(withFee.ok, true);
  assert.equal(withFee.mdrFee, 700);
  assert.equal(withFee.netSettled, 99300);
  assert.equal(withFee.venture.qrisBalance, 0);
  assert.equal(withFee.playerMoney, 149300);

  const waived = settleQrisBalance(v, 50000, 2, 0);
  assert.equal(waived.ok, true);
  assert.equal(waived.mdrFee, 0);
  assert.equal(waived.netSettled, 100000);
});

test('daily warung bills, stall cleaning, and equipment maintenance enforce guards and idempotency', () => {
  const v = { ...defaultBusinessVentureState(), outletCount: 2, cleanliness: 40, equipCondition: 35 };
  const bills = computeDailyWarungBills(v, 'cerah');
  assert.ok(bills.total > bills.rent);

  const paid = payDailyWarungBills(v, bills.total + 20000, 3, 'cerah');
  assert.equal(paid.ok, true);
  assert.equal(paid.venture.billsPaidDay, 3);
  const dup = payDailyWarungBills(paid.venture, 500000, 3, 'cerah');
  assert.equal(dup.ok, false);

  const noEnergy = cleanWarungStall(v, 2);
  assert.equal(noEnergy.ok, false);
  const cleaned = cleanWarungStall(v, 50);
  assert.equal(cleaned.ok, true);
  assert.equal(cleaned.venture.cleanliness, 100);
  assert.equal(cleaned.playerEnergy, 46);

  const poorEq = maintainWarungEquip(v, 1000, 50);
  assert.equal(poorEq.ok, false);
  const fixedEq = maintainWarungEquip(v, 200000, 50);
  assert.equal(fixedEq.ok, true);
  assert.equal(fixedEq.venture.equipCondition, 100);
});

test('buildChangeOptions, spawn/serve Warung orders, and tickWarungQueuePatience behave realistically', () => {
  const optsZero = buildChangeOptions(0, 18000);
  assert.equal(optsZero.length, 4);
  assert.ok(optsZero.includes(0));

  const opts = buildChangeOptions(32000, 50000);
  assert.equal(opts.length, 4);
  assert.ok(opts.includes(32000));
  for (let i = 1; i < opts.length; i++) assert.ok(opts[i] > opts[i - 1]);

  let v: BusinessVentureState = { ...defaultBusinessVentureState(), stockUnits: 30, unitPrice: 18000, cleanliness: 90, equipCondition: 95, rating: 4.2 };
  // Spawn a tunai order (deterministic seed)
  const sp = spawnWarungCustomerOrder({ venture: v, dayIndex: 1, seed: 42, bestStars: { web: 0, eng: 1, pri: 2 } });
  assert.ok(sp.order);
  v = sp.venture;
  const ord = sp.order!;

  // Serve exact change or QRIS
  const srv = serveWarungCustomerOrder({
    venture: v,
    orderId: ord.id,
    changeGiven: ord.expectedChange,
    playerMoney: 100000,
    dayIndex: 1,
  });
  assert.equal(srv.ok, true);
  assert.equal(srv.venture.customersServedTotal, 1);
  assert.equal(srv.venture.queueOrders?.length, 0);
  assert.ok(srv.venture.rating! > 4.2);

  // Explicit tunai overchange vs shortchange test
  const tunaiOrd = {
    id: 'ord_t1',
    buyerName: 'Budi (TI)',
    buyerRole: 'Mahasiswa' as const,
    units: 1,
    unitPrice: 18000,
    orderTotal: 18000,
    payMethod: 'tunai' as const,
    cashPaid: 50000,
    expectedChange: 32000,
    patienceSec: 40,
    maxPatienceSec: 40,
    moodEmoji: '😊',
    createdDay: 1,
  };
  const vQueue = { ...defaultBusinessVentureState(), stockUnits: 10, queueOrders: [tunaiOrd], rating: 4.0 };
  const over = serveWarungCustomerOrder({ venture: vQueue, orderId: 'ord_t1', changeGiven: 35000, playerMoney: 100000, dayIndex: 1 });
  assert.equal(over.outcome, 'overchange');
  assert.ok(over.cashDelta < 18000);

  const short = serveWarungCustomerOrder({ venture: vQueue, orderId: 'ord_t1', changeGiven: 20000, playerMoney: 100000, dayIndex: 1 });
  assert.equal(short.outcome, 'shortchange');
  assert.ok(short.ratingDelta < 0);

  // Patience decay & expiry hurts rating/loyalty
  const ticked = tickWarungQueuePatience(vQueue, 45);
  assert.equal(ticked.expiredCount, 1);
  assert.equal(ticked.venture.queueOrders?.length, 0);
  assert.equal(ticked.venture.ordersMissedTotal, 1);
  assert.ok(ticked.venture.rating! < 4.0);
});

test('computeInterconnectedEconomySummary and sanitizeImport preserve Warung Life fields', () => {
  const v = sanitizeBusinessVentureState({
    ...defaultBusinessVentureState(),
    stockUnits: 20,
    qrisBalance: 45000,
    loanBalance: 50000,
    supplierDebt: 25000,
    cleanliness: 82,
    equipCondition: 65,
    rating: 4.6,
    billsPaidDay: 2,
    customersServedTotal: 14,
    ordersMissedTotal: 1,
  });
  const sum = computeInterconnectedEconomySummary({
    venture: v,
    playerMoney: 200000,
    bestStars: { eth: 2 },
    academyModulesCount: 10,
    supplierAffinity: 20,
    ipk: 3.6,
    dayIndex: 2,
    todIdx: 0,
    weatherKind: 'cerah',
  });
  assert.equal(sum.netWorth, 200000 + 45000 + sum.inventoryValue - 50000 - 25000);
  assert.equal(sum.billsPaidToday, true);
  assert.equal(sum.hygieneStatus, 'prima');
  assert.equal(sum.equipStatus, 'aus');
  assert.ok(sum.academicMultiplier > 1.2);
  assert.equal(sum.supplierCreditLimit, 100000 + 60000 + 70000);

  const validIds = COURSE_TO_BUSINESS_LINKS.map((c) => c.courseId);
  const imp = sanitizeImport(
    {
      app: 'kampus-quest',
      v: SCHEMA_V,
      data: {
        name: 'Sari',
        nim: '2432610099',
        sem: { week: 3, money: 250000 },
        world: { businessVenture: v },
      },
    },
    validIds,
  );
  const bv = imp.state?.world?.businessVenture as BusinessVentureState | undefined;
  assert.ok(bv);
  assert.equal(bv.qrisBalance, 45000);
  assert.equal(bv.supplierDebt, 25000);
  assert.equal(bv.cleanliness, 82);
  assert.equal(bv.equipCondition, 65);
  assert.equal(bv.rating, 4.6);
  assert.equal(bv.billsPaidDay, 2);
});

test('sanitizeImport preserves monotonic dayIndex and housing/booth tiers', () => {
  const validIds = COURSE_TO_BUSINESS_LINKS.map((c) => c.courseId);
  const imp = sanitizeImport(
    {
      app: 'kampus-quest',
      v: SCHEMA_V,
      data: {
        name: 'Bima',
        nim: '2432610123',
        sem: { week: 5, money: 300000 },
        world: {
          dayIndex: 14,
          kosTier: 2,
          bizhubTier: 3,
          bizhubLastClaimDay: 14,
          businessVenture: defaultBusinessVentureState(),
        },
      },
    },
    validIds,
  );
  const w = imp.state?.world as Record<string, unknown> | undefined;
  assert.ok(w);
  assert.equal(w.dayIndex, 14, 'dayIndex must not clamp to 6 on export/import');
  assert.equal(w.kosTier, 2);
  assert.equal(w.bizhubTier, 3);
  assert.equal(w.bizhubLastClaimDay, 14);
});

test('computeBreakEvenMetrics reflects cleanliness, rating, equipCondition, and supplierDebt', () => {
  const cleanV: BusinessVentureState = {
    ...defaultBusinessVentureState(),
    cleanliness: 95,
    rating: 4.8,
    equipCondition: 95,
    supplierDebt: 0,
  };
  const dirtyDebtV: BusinessVentureState = {
    ...cleanV,
    cleanliness: 30,
    rating: 2.0,
    equipCondition: 25,
    supplierDebt: 50000,
  };
  const mClean = computeBreakEvenMetrics({ venture: cleanV, dayIndex: 0, todIdx: 0, weatherKind: 'cerah' });
  const mDirty = computeBreakEvenMetrics({ venture: dirtyDebtV, dayIndex: 0, todIdx: 0, weatherKind: 'cerah' });

  assert.ok(mDirty.projectedDemandUnits < mClean.projectedDemandUnits, 'Dirty/low-rating warung lowers projected demand');
  assert.ok(mDirty.effectiveHpp > mClean.effectiveHpp, 'Worn equipment increases effective HPP waste');
  assert.equal(mDirty.totalFixedCost - mClean.totalFixedCost, Math.round(50000 * 0.02), 'Supplier debt adds 2% interest to fixed cost');
  assert.ok(mDirty.projectedNetProfit < mClean.projectedNetProfit);
});

test('serveWarungCustomerOrder applies academyModulesCount and kasir_digital hppWasteReduction', () => {
  const qrisOrd = {
    id: 'ord_qris_1',
    buyerName: 'Citra (AB)',
    buyerRole: 'Mahasiswa' as const,
    units: 2,
    unitPrice: 18000,
    orderTotal: 36000,
    payMethod: 'qris' as const,
    cashPaid: 36000,
    expectedChange: 0,
    patienceSec: 40,
    maxPatienceSec: 40,
    moodEmoji: '😊',
    createdDay: 1,
  };
  const baseV: BusinessVentureState = { ...defaultBusinessVentureState(), stockUnits: 20, queueOrders: [qrisOrd], hiredStaff: {} };
  const staffV: BusinessVentureState = { ...baseV, hiredStaff: { kasir_digital: 1 } };

  const rBase = serveWarungCustomerOrder({
    venture: baseV,
    orderId: 'ord_qris_1',
    changeGiven: 0,
    playerMoney: 50000,
    academyModulesCount: 0,
    dayIndex: 1,
  });
  const rBoost = serveWarungCustomerOrder({
    venture: staffV,
    orderId: 'ord_qris_1',
    changeGiven: 0,
    playerMoney: 50000,
    academyModulesCount: 12,
    dayIndex: 1,
  });
  assert.equal(rBase.ok, true);
  assert.equal(rBoost.ok, true);
  assert.ok(rBoost.netProfit > rBase.netProfit, 'Academy modules + kasir_digital must reduce HPP and raise netProfit');
});

test('stepLiveBusinessTick degrades hygiene/equipment, tracks customersServedTotal, and reacts to dirty state', () => {
  const cleanV: BusinessVentureState = {
    ...defaultBusinessVentureState(),
    shopOpen: true,
    stockUnits: 25,
    cleanliness: 92,
    equipCondition: 95,
    rating: 4.5,
    liveTickAccum: 0,
    customersServedTotal: 0,
  };
  const rSale = stepLiveBusinessTick({
    venture: cleanV,
    playerMoney: 50000,
    dtSec: 12,
    dayIndex: 1,
    seed: 10,
  });
  assert.ok(rSale.soldEvent, 'Expected a live sale with dtSec=12');
  assert.ok((rSale.venture.cleanliness ?? 92) < 92, 'Live sale should degrade cleanliness');
  assert.ok((rSale.venture.equipCondition ?? 95) < 95, 'Live sale should degrade equipCondition');
  assert.equal(rSale.venture.customersServedTotal, 1, 'Live sale should increment customersServedTotal');

  // Dirty + low rating slows down order speed (accumulated time below threshold for dtSec=5)
  const dirtyV: BusinessVentureState = {
    ...cleanV,
    cleanliness: 20,
    rating: 1.5,
    liveTickAccum: 0,
  };
  const rDirty = stepLiveBusinessTick({ venture: dirtyV, playerMoney: 50000, dtSec: 6.0, dayIndex: 1, seed: 10 });
  const rCleanFast = stepLiveBusinessTick({ venture: cleanV, playerMoney: 50000, dtSec: 6.0, dayIndex: 1, seed: 10 });
  assert.equal(rDirty.soldEvent, null, 'Dirty low-rating stall should have slower order interval');
  assert.ok(rCleanFast.soldEvent !== null, 'Clean high-rating stall should sell within 6s');
});


