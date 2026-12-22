import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_STAGES,
  BUSINESS_TOOLS,
  BUSINESS_MODULES,
  BMC_PRESETS,
  VALID_BUSINESS_MODULE_IDS,
  calculatePricingAndBep,
  evaluateAccountingStatement,
  calculateCashFlowAndTax,
  evaluateMarketingSalesFunnel,
  evaluateOpsInventoryAndPos,
  evaluateLegalHrAndProject,
  evaluateScaleAnalytics,
  defaultBusinessAcademyState,
  sanitizeBusinessAcademyState,
  getBusinessMasterySummary,
} from './businessAcademy.ts';
import { sanitizeImport } from './rules.ts';

test('Business Academy defines 6 stages, 8 tools, and 25 complete modules', () => {
  assert.equal(BUSINESS_STAGES.length, 6);
  assert.equal(BUSINESS_TOOLS.length, 8);
  assert.equal(BUSINESS_MODULES.length, 25);
  assert.equal(VALID_BUSINESS_MODULE_IDS.size, 25);

  const stageIds = new Set(BUSINESS_STAGES.map((s) => s.id));
  const toolIds = new Set(BUSINESS_TOOLS.map((t) => t.id));

  for (let i = 0; i < BUSINESS_MODULES.length; i++) {
    const mod = BUSINESS_MODULES[i];
    assert.equal(mod.number, i + 1);
    assert.ok(stageIds.has(mod.stageId), `module ${mod.id} has valid stageId`);
    assert.ok(toolIds.has(mod.toolId), `module ${mod.id} has valid toolId`);
    assert.ok(mod.coreConcepts.length >= 2);
    assert.ok(mod.formulasOrFramework.length >= 1);
    assert.ok(mod.boardSpec.summary.length > 10);
    assert.ok(mod.boardSpec.formulaLines.length >= 2);
    assert.ok(mod.boardSpec.chartBars.length >= 2);
    assert.equal(mod.boardSpec.quickQuiz.opts.length, 4);
    assert.ok(mod.boardSpec.quickQuiz.ans >= 0 && mod.boardSpec.quickQuiz.ans <= 3);
    assert.ok(mod.realAction.checklist.length >= 3);
    assert.ok(mod.realAction.rewardMoney >= 10000);
    assert.ok(mod.realAction.rewardRep >= 3);
    assert.ok(mod.quiz.length >= 2);
    for (const q of mod.quiz) {
      assert.equal(q.opts.length, 4);
      assert.ok(q.ans >= 0 && q.ans <= 3);
      assert.ok(q.explain.length > 5);
    }
  }

  assert.ok(Object.keys(BMC_PRESETS.kedai_kopi).length === 9);
  assert.ok(Object.keys(BMC_PRESETS.saas_kasir).length === 9);
  assert.ok(Object.keys(BMC_PRESETS.fashion_umkm).length === 9);
});

test('Pricing, HPP, Tiered Discount, and BEP calculator handles profit and loss zones', () => {
  const healthy = calculatePricingAndBep({
    rawMaterial: 7500,
    directLabor: 3000,
    overhead: 1500,
    sellingPrice: 25000,
    discount1Pct: 10,
    discount2Pct: 10,
    commissionPct: 5,
    fixedCostMonth: 4500000,
    projectedUnits: 1000,
  });
  assert.equal(healthy.hppPerUnit, 12000);
  assert.equal(healthy.effectiveDiscountPct, 19);
  assert.equal(healthy.netSellingPrice, 20250);
  assert.equal(healthy.commissionRp, 1013);
  assert.equal(healthy.contributionMarginPerUnit, 7237);
  assert.equal(healthy.bepUnits, Math.ceil(4500000 / 7237));
  assert.equal(healthy.status, 'sehat');
  assert.ok(healthy.projectedProfit > 0);

  const loss = calculatePricingAndBep({
    rawMaterial: 12000,
    directLabor: 4000,
    overhead: 2000,
    sellingPrice: 20000,
    discount1Pct: 25,
    discount2Pct: 0,
    commissionPct: 10,
    fixedCostMonth: 2000000,
    projectedUnits: 300,
  });
  assert.equal(loss.status, 'rugi');
  assert.ok(loss.contributionMarginPerUnit <= 0);
});

test('Accounting, Cash Flow/Tax, Marketing Funnel, Ops/POS, Legal/HR/Project, and Scale engines work accurately', () => {
  const accBalanced = evaluateAccountingStatement({
    revenue: 40000000,
    cogs: 15000000,
    opex: 10000000,
    cash: 20000000,
    receivables: 5000000,
    inventory: 10000000,
    fixedAssets: 20000000,
    payables: 10000000,
    paidInCapital: 30000000,
  });
  assert.equal(accBalanced.grossProfit, 25000000);
  assert.equal(accBalanced.netProfit, 15000000);
  assert.equal(accBalanced.totalAssets, 55000000);
  assert.equal(accBalanced.isBalanced, true);

  const cfOp = calculateCashFlowAndTax({
    beginningCash: 15000000,
    cashInMonth: 30000000,
    cashOutMonth: 22000000,
    wpType: 'op',
    annualTurnoverSoFar: 480000000,
    monthTurnover: 50000000,
    isPkp: true,
    ppnInputCredit: 1000000,
  });
  assert.equal(cfOp.netCashFlow, 8000000);
  assert.equal(cfOp.endingCash, 23000000);
  assert.equal(cfOp.runwayMonths, null);
  assert.equal(cfOp.pphFinalMonth, 150000); // 30jt taxable above 500jt threshold * 0.5%
  assert.equal(cfOp.ppnOutputMonth, 5500000);
  assert.equal(cfOp.ppnPayableMonth, 4500000);

  const mkt = evaluateMarketingSalesFunnel({
    adSpend: 2000000,
    traffic: 10000,
    leadRatePct: 10,
    closingRatePct: 20,
    aov: 100000,
    repeatOrdersPerYear: 3,
    grossMarginPct: 40,
  });
  assert.equal(mkt.leads, 1000);
  assert.equal(mkt.customers, 200);
  assert.equal(mkt.cac, 10000);
  assert.equal(mkt.roas, 10);
  assert.equal(mkt.ltv, 120000);
  assert.equal(mkt.ltvCacRatio, 12);
  assert.equal(mkt.status, 'unggul');

  const ops = evaluateOpsInventoryAndPos({
    annualDemand: 3650,
    orderCost: 100000,
    holdingCostPerUnitYear: 2000,
    leadTimeDays: 4,
    safetyStock: 20,
    producedUnits: 200,
    defectUnits: 4,
    posUnitPrice: 50000,
    posQty: 2,
    posDiscountPct: 10,
    posUsePpn: true,
    posCashPaid: 120000,
  });
  assert.equal(ops.eoqUnits, Math.round(Math.sqrt((2 * 3650 * 100000) / 2000)));
  assert.equal(ops.reorderPoint, 60);
  assert.equal(ops.firstPassYieldPct, 98);
  assert.equal(ops.posSubtotal, 100000);
  assert.equal(ops.posDiscountRp, 10000);
  assert.equal(ops.posTaxRp, 9900);
  assert.equal(ops.posTotal, 99900);
  assert.equal(ops.posChangeRp, 20100);

  const leg = evaluateLegalHrAndProject({
    founders: 3,
    riskLevel: 'tinggi',
    seekingInvestorOrB2B: true,
    staffCount: 4,
    avgSalaryMonth: 3000000,
    monthlyRevenue: 40000000,
    budgetBac: 100000000,
    plannedValue: 50000000,
    earnedValue: 40000000,
    actualCost: 50000000,
  });
  assert.ok(leg.recommendedEntity.includes('PT Umum'));
  assert.equal(leg.payrollRatioPct, 30);
  assert.equal(leg.cpi, 0.8);
  assert.equal(leg.spi, 0.8);
  assert.ok(leg.projectDiagnosis.includes('KRITIS'));

  const sc = evaluateScaleAnalytics({
    m1: 10000000,
    m2: 12000000,
    m3: 14000000,
    m4: 16000000,
    capex: 60000000,
    annualCashFlow: 30000000,
    years: 4,
    discountRatePct: 10,
    riskProb: 4,
    riskImpact: 4,
  });
  assert.equal(sc.linearTrendForecast, 18000000);
  assert.equal(sc.paybackYears, 2);
  assert.ok(sc.npv > 30000000);
  assert.ok(sc.irrPct > 30);
  assert.equal(sc.investmentDecision, 'LAYAK (GO)');
  assert.equal(sc.riskScore, 16);
  assert.equal(sc.riskZone, 'Kritis');
});

test('BusinessAcademyState sanitizer and rules.sanitizeImport preserve valid business progress', () => {
  const def = defaultBusinessAcademyState();
  assert.equal(def.completedModules.length, 0);
  assert.ok(def.ledgerEntries.length >= 2);

  const sanitized = sanitizeBusinessAcademyState({
    completedModules: ['biz_01_bmc', 'bogus_mod', 'biz_01_bmc'],
    actionsDone: ['biz_05_math'],
    boardSolved: ['biz_01_bmc', 'invalid'],
    quizBest: { biz_01_bmc: 100, bogus: 50 },
    posReceipts: [{ id: 'p1', label: 'Kopi Susu', total: 25000, dayIndex: 2 }],
    ledgerEntries: [{ id: 'l1', desc: 'Omzet Harian', kind: 'masuk', amount: 150000 }],
  });
  assert.deepEqual(sanitized.completedModules, ['biz_01_bmc']);
  assert.deepEqual(sanitized.actionsDone, ['biz_05_math']);
  assert.deepEqual(sanitized.boardSolved, ['biz_01_bmc']);
  assert.deepEqual(sanitized.quizBest, { biz_01_bmc: 100 });
  assert.equal(sanitized.posReceipts.length, 1);
  assert.equal(sanitized.ledgerEntries.length, 1);

  const sum = getBusinessMasterySummary(sanitized);
  assert.equal(sum.modulesCount, 1);
  assert.equal(sum.actionsCount, 1);
  assert.equal(sum.boardCount, 1);
  assert.equal(sum.totalModules, 25);

  const imported = sanitizeImport(
    {
      app: 'kampus-quest',
      v: 4,
      data: {
        sem: { week: 2, energy: 80, money: 50000, term: 1, done: {}, grades: {}, extra: 0 },
        world: {
          businessAcademy: {
            completedModules: ['biz_01_bmc', 'biz_06_hpp'],
            actionsDone: ['biz_06_hpp'],
            boardSolved: ['biz_01_bmc'],
            quizBest: { biz_06_hpp: 100 },
            posReceipts: [{ id: 'pos_x', label: 'Struk Uji', total: 45000, dayIndex: 3 }],
          },
        },
      },
    },
    ['eng', 'tax', 'man']
  );
  assert.ok(imported.state && imported.state.world && imported.state.world.businessAcademy);
  const ba = imported.state.world.businessAcademy as ReturnType<typeof defaultBusinessAcademyState>;
  assert.deepEqual(ba.completedModules, ['biz_01_bmc', 'biz_06_hpp']);
  assert.deepEqual(ba.actionsDone, ['biz_06_hpp']);
  assert.equal(ba.posReceipts[0].total, 45000);
});
