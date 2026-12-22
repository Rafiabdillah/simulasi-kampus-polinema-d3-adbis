import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COURSE_SIMULATORS,
  CourseId,
  ENGINEERING_SIMULATORS,
  EngineeringLabSimId,
  runCourseSimulation,
  runEngineeringSimulation,
  computeTerRate,
  runSqlSandboxQuery,
  SQL_PRESET_QUERIES,
  toMandarinNumber,
  scoreRingTossShot,
  createFishingState,
  stepFishingTension,
  scoreDartThrow,
  evaluateWasteSort,
  createLakeBoatState,
  stepLakeBoat,
  evaluateBasketShot2D,
  evaluateFutsalShot2D,
  COURSE_SIM_PRESETS,
  evaluateQuickExpression,
} from './simulations.ts';
import { ROADSIDE_OUTPOSTS, TRASH_BIN_SPOTS, isInWadingWater } from './openWorldData.ts';

const ALL_COURSES: CourseId[] = ['eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit', 'eng', 'man', 'sdm'];

test('All 12 D3 Adbis courses and 5 Engineering sims have interactive simulators and NEVER auto-win on default values', () => {
  for (const cid of ALL_COURSES) {
    const def = COURSE_SIMULATORS[cid];
    assert.ok(def, `Missing simulator for ${cid}`);
    assert.ok(def.fields.length >= 2, `${cid} should have at least 2 interactive inputs`);

    const defaults: Record<string, string | number> = {};
    for (const f of def.fields) defaults[f.key] = f.defaultValue;

    const res = runCourseSimulation(cid, defaults);
    assert.ok(res.summary.length > 5);
    assert.ok(res.lines.length >= 2);
    assert.notEqual(res.challengeSolved, true, `Course simulator ${cid} must not auto-solve on default inputs`);
  }

  const engIds: EngineeringLabSimId[] = ['it_jti', 'ts_sipil', 'tm_mesin', 'te_elektro', 'tk_kimia'];
  for (const eid of engIds) {
    const edef = ENGINEERING_SIMULATORS[eid];
    const defaults: Record<string, string | number> = {};
    for (const f of edef.fields) defaults[f.key] = f.defaultValue;
    const eres = runEngineeringSimulation(eid, defaults);
    assert.notEqual(eres.challengeSolved, true, `Engineering simulator ${eid} must not auto-solve on default inputs`);
  }
});

test('Tax simulator accurately calculates PPh 21 TER across PMK 168/2023 brackets and PPN 12% DPP 11/12', () => {
  assert.equal(computeTerRate(5000000, 'A'), 0);
  assert.equal(computeTerRate(7000000, 'A'), 0.0125);
  assert.equal(computeTerRate(10000000, 'A'), 0.03);
  assert.equal(computeTerRate(15000000, 'A'), 0.06);
  assert.equal(computeTerRate(6000000, 'B'), 0);
  assert.equal(computeTerRate(11500000, 'B'), 0.03);
  assert.equal(computeTerRate(6500000, 'C'), 0);
  assert.equal(computeTerRate(15000000, 'C'), 0.055);
  const res = runCourseSimulation('tax', { bruto: 10000000, ptkp: 'A', hargaJual: 12000000 });
  assert.equal(res.metrics.pph21, 300000);
  assert.equal(res.metrics.dppLain, 11000000);
  assert.equal(res.metrics.ppn12, 1320000);
  assert.equal(res.challengeSolved, true);
});

test('Lap, SDM Payroll, Mandarin, Kepribadian, Web SQL, Ritel, Event, Etika, Civics & English simulators enforce authentic decisions', () => {
  const lapRes = runCourseSimulation('lap', { pendapatan: 120000000, hpp: 72000000, bebanOps: 24000000, totalAset: 200000000, liabilitas: 80000000 });
  assert.equal(lapRes.metrics.netMarginPct, 20);
  assert.equal(lapRes.metrics.roaPct, 12);
  assert.equal(lapRes.metrics.der, 0.67);
  assert.equal(lapRes.challengeSolved, true);

  const sdmRes = runCourseSimulation('sdm', { totalJamKerja: 640, jamEfektifPerOrg: 160, jumlahKaryawan: 4, gajiPokok: 5190000, jamLembur: 6, tunjangan: 500000 });
  assert.equal(sdmRes.metrics.fteNeed, 4);
  assert.equal(sdmRes.metrics.upahLembur, 345000);
  assert.equal(sdmRes.challengeSolved, true);

  const manRes = runCourseSimulation('man', { hargaRmb: 40, qty: 25, kursRmb: 2250, bulan: 11, tanggal: 28, frase: 'duoshao' });
  assert.equal(manRes.metrics.totalRmb, 1000);
  assert.equal(manRes.metrics.totalIdr, 2250000);
  assert.equal(manRes.speechLang, 'zh-CN');
  assert.ok(manRes.speechText && manRes.speechText.includes('一千'));
  assert.equal(manRes.challengeSolved, true);
  assert.equal(toMandarinNumber(105).hanzi, '一百零五');

  const priRes = runCourseSimulation('pri', { jamQ1: 8, jamQ2: 24, jamQ34: 8, gayaKomunikasi: 'asertif', skorGrooming: 90 });
  assert.equal(priRes.metrics.q2SharePct, 60);
  assert.equal(priRes.metrics.readinessScore, 82);
  assert.equal(priRes.challengeSolved, true);

  const webRes = runCourseSimulation('web', { query: 'SELECT nama, harga, stok FROM produk WHERE stok < 20 ORDER BY stok ASC', minMargin: 15000 });
  assert.equal(webRes.metrics.rowCount, 2);
  assert.equal(webRes.challengeSolved, true);
  assert.ok(SQL_PRESET_QUERIES.length >= 4);

  const ethBad = runCourseSimulation('eth', { keputusanSuap: 'terima_parsial', statusKontrak: 'lengkap_1320', transparansi: 100, k3: 100 });
  assert.notEqual(ethBad.challengeSolved, true);
  const ethGood = runCourseSimulation('eth', { keputusanSuap: 'tolak_lapor', statusKontrak: 'lengkap_1320', transparansi: 90, k3: 90 });
  assert.equal(ethGood.challengeSolved, true);

  const civBad = runCourseSimulation('civ', { biayaLokal: 75000000, biayaImpor: 25000000, mekanismePbj: 'penunjukan_tertutup' });
  assert.notEqual(civBad.challengeSolved, true);
  const civGood = runCourseSimulation('civ', { biayaLokal: 75000000, biayaImpor: 25000000, mekanismePbj: 'ekatalog_terbuka' });
  assert.equal(civGood.challengeSolved, true);

  const engBad = runCourseSimulation('eng', { usdBase: 100, qty: 10, kurs: 16000, toneStyle: 'casual_slang' });
  assert.notEqual(engBad.challengeSolved, true);
  const engGood = runCourseSimulation('eng', { usdBase: 100, qty: 10, kurs: 16000, toneStyle: 'diplomatic_formal' });
  assert.equal(engGood.challengeSolved, true);

  const aggSql = runSqlSandboxQuery('SELECT kategori, COUNT(*) FROM produk GROUP BY kategori');
  assert.equal(aggSql.ok, true);
  assert.equal(aggSql.rows.length, 3);

  const blockedSql = runSqlSandboxQuery('DROP TABLE produk');
  assert.equal(blockedSql.ok, false);
  assert.match(blockedSql.error || '', /read-only/i);

  const badSql = runSqlSandboxQuery('SELECT nama FROM tidak_ada');
  assert.equal(badSql.ok, false);

  const ritRes = runCourseSimulation('rit', { biayaTetap: 6000000, hargaJual: 50000, biayaVar: 30000, jualHarian: 25, leadTime: 4 });
  assert.equal(ritRes.metrics.bepUnit, 300);
  assert.equal(ritRes.metrics.rop, 150);
  assert.equal(ritRes.challengeSolved, true);

  const evtRes = runCourseSimulation('evt', { sewaVenue: 8000000, konsumsiPerOrg: 40000, hargaTiket: 90000, sponsor: 3000000 });
  assert.equal(evtRes.metrics.bepTiket, 116);
  assert.equal(evtRes.challengeSolved, true);
});

test('Mini-game physics: Ring Toss, Fishing Tension, Darts, Waste Sort, Lake Boat, Basket 2D & Futsal 2D', () => {
  // Ring toss jackpot peg (x:0.5, y:0.28) -> power ~87.7%
  const jackpot = scoreRingTossShot(0.5, 88);
  assert.equal(jackpot.points, 50);
  assert.equal(jackpot.hitPeg?.label, 'Jackpot');

  const miss = scoreRingTossShot(0.1, 15);
  assert.equal(miss.points, 0);

  // Fishing tension tracking
  let f = createFishingState();
  for (let i = 0; i < 40; i++) {
    f = stepFishingTension(f, f.barPos < f.fishPos, 0.05);
  }
  assert.ok(f.progress > 28);

  // Darts radial scoring
  assert.equal(scoreDartThrow(0.02, 0.02).points, 50);
  assert.equal(scoreDartThrow(0.15, 0).points, 25);
  assert.equal(scoreDartThrow(1.2, 0).points, 0);

  // Waste sort
  assert.equal(evaluateWasteSort('botol_plastik', 'daur_ulang').correct, true);
  assert.equal(evaluateWasteSort('baterai_bekas', 'organik').correct, false);

  // Lake boat steering & movement
  let b = createLakeBoatState();
  const y0 = b.y;
  b = stepLakeBoat(b, 1, 0, 0.05);
  assert.ok(b.y < y0);

  // 2D Basket & Futsal
  assert.equal(evaluateBasketShot2D(52, 64).swish, true);
  assert.equal(evaluateBasketShot2D(30, 30).made, false);
  assert.equal(evaluateFutsalShot2D(0.75, 0.72, -0.4).goal, true);
  assert.equal(evaluateFutsalShot2D(0.1, 0.35, 0.1).goal, false);
});

test('Open-world roadside outposts, trash bins, and water wading zones are valid', () => {
  assert.ok(ROADSIDE_OUTPOSTS.length >= 4);
  assert.ok(TRASH_BIN_SPOTS.length >= 4);
  assert.equal(isInWadingWater(0, 495).zone, 'pantai');
  assert.equal(isInWadingWater(35, -114).zone, 'danau');
  assert.equal(isInWadingWater(35, -105).inWater, false); // On Jembatan Cinta bridge!
  assert.equal(isInWadingWater(0, 24.5).inWater, false);
});

test('All 12 courses have 3 Scenario Presets, Target preset solves challenge, and formulaBreakdown + evaluateQuickExpression work safely', () => {
  for (const cid of ALL_COURSES) {
    const presets = COURSE_SIM_PRESETS[cid];
    assert.ok(presets && presets.length === 3, `${cid} must define 3 scenario presets`);
    const targetPreset = presets.find((p) => p.id === 'target');
    assert.ok(targetPreset, `${cid} must include target preset`);
    const res = runCourseSimulation(cid, targetPreset.values);
    assert.equal(res.challengeSolved, true, `${cid} target preset must solve course challenge`);
    assert.ok(Array.isArray(res.formulaBreakdown) && res.formulaBreakdown.length >= 2, `${cid} must expose formulaBreakdown`);
    assert.ok(typeof res.contextualHint === 'string' && res.contextualHint.length > 5, `${cid} must expose contextualHint`);
    assert.ok(res.statusTag === 'optimal' || res.statusTag === 'caution' || res.statusTag === 'critical');
  }

  assert.equal(evaluateQuickExpression('12000000 / (15000 - 9000)').value, 2000);
  assert.equal(evaluateQuickExpression('10000000 * (11/12) * 0.12').value, 1100000);
  assert.equal(evaluateQuickExpression('alert(1)').ok, false);
  assert.equal(evaluateQuickExpression('10 / 0').ok, false);
});
