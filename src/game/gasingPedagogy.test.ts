import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALL_GASING_COURSE_IDS,
  GASING_GUIDES,
  GASING_PHILOSOPHY,
  GASING_AHA_INTERACTIONS,
  computeGasingProgress,
  evaluateGasingMentalDrill,
  getCourseGasing,
  getGasingAhaInteraction,
  sanitizeGasingState,
  getBoardStageContent,
  computeAllGasingMastery,
  getWeakestGasingCourseId,
  pickInterleavedMentalDrill,
} from './gasingPedagogy.ts';

test('GASING_PHILOSOPHY defines all 4 Prof. Yohanes Surya stages', () => {
  assert.equal(GASING_PHILOSOPHY.stages.length, 4);
  assert.deepEqual(
    GASING_PHILOSOPHY.stages.map((s) => s.id),
    ['konkret', 'titik', 'abstrak', 'mencongak'],
  );
});

test('All 12 D3 Adbis courses and 5 engineering labs have complete GASING guides & valid SVGs', () => {
  assert.equal(ALL_GASING_COURSE_IDS.length, 17);
  for (const id of ALL_GASING_COURSE_IDS) {
    const g = GASING_GUIDES[id];
    assert.ok(g, `Missing GASING guide for ${id}`);
    assert.equal(g.courseId, id);
    assert.ok(g.concreteTitle.length > 5);
    assert.ok(g.concreteStory.length > 20);
    assert.ok(g.concreteVisualSvg.startsWith('<svg') && g.concreteVisualSvg.endsWith('</svg>'));
    assert.ok(g.criticalPointTitle.length > 5);
    assert.ok(g.criticalPointTrap.length > 10);
    assert.ok(g.criticalPointUnlock.length > 10);
    assert.ok(g.abstractFormula.length > 5);
    assert.equal(g.abstractSteps.length, 3);
    assert.ok(g.funMnemonic.length > 8);
    assert.ok(g.encouragement.length > 8);
    assert.equal(g.mentalDrills.length, 3);
    for (const d of g.mentalDrills) {
      assert.equal(d.options.length, 4);
      assert.ok(d.correctIdx >= 0 && d.correctIdx < 4);
      assert.ok(d.shortcut.length > 5);
      assert.ok(d.praise.length > 3);
    }
  }
});

test('evaluateGasingMentalDrill returns encouraging feedback and points', () => {
  const tax = getCourseGasing('tax');
  const d0 = tax.mentalDrills[0];
  const okRes = evaluateGasingMentalDrill(d0, d0.correctIdx);
  assert.equal(okRes.ok, true);
  assert.equal(okRes.points, 10);
  const wrongRes = evaluateGasingMentalDrill(d0, (d0.correctIdx + 1) % 4);
  assert.equal(wrongRes.ok, false);
  assert.equal(wrongRes.points, 2);
  assert.match(wrongRes.message, /Trik Prof\. Surya/);
});

test('computeGasingProgress computes mastery cleanly', () => {
  const tax = getCourseGasing('tax');
  assert.deepEqual(computeGasingProgress('tax', {}), {
    solved: 0,
    total: 3,
    pct: 0,
    isMastered: false,
  });
  const solvedAll: Record<string, boolean> = {};
  for (const d of tax.mentalDrills) solvedAll[d.id] = true;
  assert.deepEqual(computeGasingProgress('tax', solvedAll), {
    solved: 3,
    total: 3,
    pct: 100,
    isMastered: true,
  });
});

test('All 17 modules have Aha! interactions and clean single-focus 3D board stages', () => {
  for (const id of ALL_GASING_COURSE_IDS) {
    assert.ok(GASING_AHA_INTERACTIONS[id], `Missing Aha interaction for ${id}`);
    const aha = getGasingAhaInteraction(id);
    assert.ok(aha.beforeTokens.length >= 2);
    assert.ok(aha.actionLabel.length > 4);
    assert.ok(aha.afterHighlight.length > 4);
    for (const s of [1, 2, 3, 4] as const) {
      const b = getBoardStageContent(id, s);
      assert.ok(b.badge.length > 4);
      assert.ok(b.title.length > 4);
    }
  }
});

test('sanitizeGasingState preserves valid booleans and enforces best streak >= streak', () => {
  const clean = sanitizeGasingState({
    gasingSolved: { 'tax-m1': true, 'bad': 'yes' },
    gasingCritAck: { tax: true, mkt: false },
    gasingStreak: 5,
    gasingBestStreak: 2,
  });
  assert.deepEqual(clean.gasingSolved, { 'tax-m1': true });
  assert.deepEqual(clean.gasingCritAck, { tax: true });
  assert.equal(clean.gasingStreak, 5);
  assert.equal(clean.gasingBestStreak, 5);
});

test('computeAllGasingMastery and getWeakestGasingCourseId prioritize weak topics accurately', () => {
  const solved: Record<string, boolean> = {};
  for (const d of getCourseGasing('tax').mentalDrills) solved[d.id] = true;
  const ov = computeAllGasingMastery(solved, { mkt: 3, tax: 1 });
  assert.equal(ov.totalCourses, 17);
  assert.equal(ov.totalDrills, 51);
  assert.equal(ov.totalSolved, 3);
  assert.equal(ov.masteredCourses, 1);
  assert.equal(getWeakestGasingCourseId(solved, { mkt: 3, tax: 1 }), 'mkt');
});

test('pickInterleavedMentalDrill prefers unsolved drills and respects courseFilter', () => {
  const tax = getCourseGasing('tax');
  const solved: Record<string, boolean> = { [tax.mentalDrills[0].id]: true, [tax.mentalDrills[1].id]: true };
  const filtered = pickInterleavedMentalDrill(0, solved, ['tax']);
  assert.equal(filtered.courseId, 'tax');
  assert.equal(filtered.drill.id, tax.mentalDrills[2].id);

  const cross = pickInterleavedMentalDrill(7, solved);
  assert.ok(!solved[cross.drill.id], 'Must pick an unsolved drill when available');
});


