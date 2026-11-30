import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COURSE_SIMULATORS,
  CourseId,
  runCourseSimulation,
  computeTerRate,
  scoreRingTossShot,
  createFishingState,
  stepFishingTension,
  scoreDartThrow,
  evaluateWasteSort,
  createLakeBoatState,
  stepLakeBoat,
  evaluateBasketShot2D,
  evaluateFutsalShot2D,
} from './simulations.ts';
import { ROADSIDE_OUTPOSTS, TRASH_BIN_SPOTS, isInWadingWater } from './openWorldData.ts';

const ALL_COURSES: CourseId[] = ['eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit', 'eng', 'man', 'sdm'];

test('All 12 D3 Adbis Polinema courses have interactive simulators and pass default/challenge evaluation', () => {
  for (const cid of ALL_COURSES) {
    const def = COURSE_SIMULATORS[cid];
    assert.ok(def, `Missing simulator for ${cid}`);
    assert.ok(def.fields.length >= 2, `${cid} should have at least 2 interactive inputs`);

    const defaults: Record<string, string | number> = {};
    for (const f of def.fields) defaults[f.key] = f.defaultValue;

    const res = runCourseSimulation(cid, defaults);
    assert.ok(res.summary.length > 5);
    assert.ok(res.lines.length >= 2);
  }
});

test('Tax simulator accurately calculates PPh 21 TER and PPN 12% DPP 11/12', () => {
  assert.equal(computeTerRate(5000000, 'A'), 0);
  assert.equal(computeTerRate(10000000, 'A'), 0.03);
  const res = runCourseSimulation('tax', { bruto: 10000000, ptkp: 'A', hargaJual: 12000000 });
  assert.equal(res.metrics.pph21, 300000);
  assert.equal(res.metrics.dppLain, 11000000);
  assert.equal(res.metrics.ppn12, 1320000);
  assert.equal(res.challengeSolved, true);
});

test('Payroll & Ritel & Event simulators compute exact business formulas', () => {
  const lapRes = runCourseSimulation('lap', { gajiPokok: 5190000, jamLembur: 6, tunjangan: 500000 });
  assert.equal(lapRes.metrics.upahLembur, 345000);
  assert.equal(lapRes.challengeSolved, true);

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
  assert.equal(isInWadingWater(0, 282).zone, 'pantai');
  assert.equal(isInWadingWater(20, -64).zone, 'danau');
  assert.equal(isInWadingWater(20, -60).inWater, false); // On Jembatan Cinta bridge!
  assert.equal(isInWadingWater(0, 14).inWater, false);
});
