import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COURSE_PEDAGOGY,
  COURSE_WORLD_LINKS,
  evaluateHandsOnAnswer,
  diagnoseInputMistake,
  getCourseSlideVisual,
  ENGINEERING_LAB_ORDER,
  ENGINEERING_LAB_MODULES,
  diagnoseDrillChoice,
  evaluateStep8WorldLink,
  recordSrsReview,
  getDueReviewQueue,
  DAILY_MASTERY_TARGET,
  createDefaultDailyMastery,
  recordMasteryActivity,
  getDailyMasterySummary,
  inferPrincipleSlideIndex,
  getQuizDiagnosisAndSlide,
  buildSprintDeck,
  scoreSprintRun,
} from './curriculum.ts';

const ALL_12_COURSES = ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit'];

test('All 12 courses have complete 3-tier step5Drills (with 4 mistakeReasons) and 6 step6ActiveRecall cards', () => {
  for (const cid of ALL_12_COURSES) {
    const mod = COURSE_PEDAGOGY[cid];
    assert.ok(mod, `Missing COURSE_PEDAGOGY for ${cid}`);
    assert.equal(mod.step5Drills.length, 3, `${cid} must have 3 tiered drills (dasar/menengah/mahir)`);
    assert.deepEqual(
      mod.step5Drills.map((d) => d.level),
      ['dasar', 'menengah', 'mahir'],
      `${cid} drills must follow dasar->menengah->mahir`,
    );
    for (const d of mod.step5Drills) {
      assert.equal(d.options.length, 4, `${cid} drill options must have 4 choices`);
      assert.equal(d.mistakeReasons.length, 4, `${cid} drill must explain all 4 choices`);
      assert.ok(d.correctIdx >= 0 && d.correctIdx < 4);
      const diagOk = diagnoseDrillChoice(d, d.correctIdx);
      assert.equal(diagOk.correct, true);
      const wrongIdx = (d.correctIdx + 1) % 4;
      const diagBad = diagnoseDrillChoice(d, wrongIdx);
      assert.equal(diagBad.correct, false);
      assert.ok(diagBad.explanation.length > 10);
    }

    assert.equal(mod.step6ActiveRecall.length, 6, `${cid} must have 6 active recall flashcards`);
    for (const card of mod.step6ActiveRecall) {
      assert.ok(card.prompt.length > 8);
      assert.ok(card.revealAnswer.length > 8);
      assert.ok(card.memoryHook.length > 5);
    }
  }

  // English & Mandarin include native speech metadata for pronunciation practice
  assert.ok(COURSE_PEDAGOGY.eng.step6ActiveRecall.some((c) => c.speechText && c.speechLang === 'en-US'));
  assert.ok(COURSE_PEDAGOGY.man.step6ActiveRecall.some((c) => c.speechText && c.speechLang === 'zh-CN'));
});

test('COURSE_WORLD_LINKS covers all 12 courses at 1:1 world coordinates and evaluateStep8WorldLink handles map and array simChallenges', () => {
  for (const cid of ALL_12_COURSES) {
    const link = COURSE_WORLD_LINKS[cid];
    assert.ok(link, `Missing world link for ${cid}`);
    assert.ok(link.stamps.length >= 1);
    assert.ok(link.quests.length >= 1);
  }
  assert.equal(COURSE_WORLD_LINKS.eng.z, 464);
  assert.equal(COURSE_WORLD_LINKS.sdm.z, -429);
  assert.deepEqual({ x: COURSE_WORLD_LINKS.tax.x, z: COURSE_WORLD_LINKS.tax.z }, { x: 376, z: -268 });
  assert.deepEqual({ x: COURSE_WORLD_LINKS.web.x, z: COURSE_WORLD_LINKS.web.z }, { x: -376, z: -268 });
  assert.deepEqual({ x: COURSE_WORLD_LINKS.eth.x, z: COURSE_WORLD_LINKS.eth.z }, { x: 324, z: 289 });
  assert.deepEqual({ x: COURSE_WORLD_LINKS.mkt.x, z: COURSE_WORLD_LINKS.mkt.z }, { x: -324, z: 289 });

  const partial = evaluateStep8WorldLink(
    'web',
    { questsDone: ['sq_museum_riset'], simChallenges: { web: true } },
    ['museum'],
  );
  assert.equal(partial.completedCount, 3);
  assert.equal(partial.totalCount, 4);
  assert.match(partial.nextActionHint, /Target berikutnya/i);

  const fullArray = evaluateStep8WorldLink(
    'web',
    { questsDone: ['sq_museum_riset'], simChallenges: ['web'] },
    ['museum', 'kelas'],
  );
  assert.equal(fullArray.completedCount, 4);
  assert.equal(fullArray.totalCount, 4);
  assert.match(fullArray.nextActionHint, /tuntas/i);
});

test('Step 4 hands-on evaluation and SRS priority queue ordering behave deterministically', () => {
  assert.equal(evaluateHandsOnAnswer('eng', '5100').ok, true);
  assert.equal(evaluateHandsOnAnswer('man', 'zao shang hao').ok, true);
  assert.equal(evaluateHandsOnAnswer('sdm', '137500').ok, true);

  let srs = {};
  srs = recordSrsReview(srs, 'web', false, 'lupa', 3);
  srs = recordSrsReview(srs, 'man', true, 'paham', 3);
  const due = getDueReviewQueue(srs, ALL_12_COURSES, 3);
  assert.equal(due[0].courseId, 'web');
});

test('diagnoseInputMistake detects 11/12 PMK 131 factor, percent-decimal swaps, scale errors, and unit ratios', () => {
  const missing1112 = diagnoseInputMistake('1200000', [1100000], 'tax');
  assert.ok(missing1112 && /11\/12|PMK 131/i.test(missing1112));

  const pctSwap = diagnoseInputMistake('0.25', [25], 'lap');
  assert.ok(pctSwap && /persen|100/i.test(pctSwap));

  const scale10 = diagnoseInputMistake('510', [5100], 'eng');
  assert.ok(scale10 && /10×|Skala/i.test(scale10));

  const missingQty = diagnoseInputMistake('50000', [250000], 'rit');
  assert.ok(missingQty && /5×|kuantitas/i.test(missingQty));
});

test('All 12 courses have 3 distinct SVG visuals and all 5 Engineering Labs have 3-slide concept decks', () => {
  for (const cid of ALL_12_COURSES) {
    const svgs = new Set<string>();
    for (let i = 0; i < 3; i++) {
      const vis = getCourseSlideVisual(cid, i);
      assert.ok(vis && vis.svg.includes('<svg') && vis.title.length > 5, `${cid} slide ${i} must return valid SVG visual`);
      svgs.add(vis.svg);
    }
    assert.equal(svgs.size, 3, `${cid} must have 3 distinct SVG diagrams`);
  }
  for (const labId of ENGINEERING_LAB_ORDER) {
    const lab = ENGINEERING_LAB_MODULES[labId];
    assert.ok(lab.slides.length === 3, `${labId} must have 3 structured concept slides`);
    for (const sl of lab.slides) {
      assert.ok(sl.title.length > 5 && sl.formulaOrRule.length > 5 && sl.body.length > 15);
    }
  }
});

test('Daily Mastery tracks points across activities, claims completion streak, and resets cleanly on day rollover', () => {
  let dm = createDefaultDailyMastery(1);
  assert.equal(DAILY_MASTERY_TARGET, 100);
  dm = recordMasteryActivity(dm, 1, 'concept', 20).nextState;
  dm = recordMasteryActivity(dm, 1, 'simulator', 45).nextState;
  const r3 = recordMasteryActivity(dm, 1, 'sprint', 40);
  dm = r3.nextState;
  assert.equal(r3.justReachedGoal, true);
  const sum = getDailyMasterySummary(dm, 1);
  assert.equal(sum.points, 105);
  assert.equal(sum.pct, 100);
  assert.equal(sum.completed, true);
  assert.equal(sum.streak, 1);

  const nextDay = recordMasteryActivity(dm, 2, 'drill', 15).nextState;
  assert.equal(nextDay.dayIndex, 2);
  assert.equal(nextDay.points, 15);
  assert.equal(nextDay.streak, 1);
});

test('Quiz diagnosis, slide remediation mapping, Sprint 60s deck & scoring work across all 12 courses', () => {
  for (const cid of ALL_12_COURSES) {
    const deck = buildSprintDeck(cid, 5);
    assert.ok(deck.length >= 3 && deck.length <= 5, `${cid} sprint deck should have 3..5 items`);
    for (const item of deck) {
      assert.equal(item.options.length, 4);
      assert.ok(item.correctIdx >= 0 && item.correctIdx < 4);
      assert.ok(item.recommendedSlideIdx >= 0 && item.recommendedSlideIdx <= 2);
    }
  }

  const taxDiag = getQuizDiagnosisAndSlide('tax', {
    question: 'Hitung PPN 12% atas transaksi Rp12.000.000 menggunakan DPP Lain!',
    type: 'input',
    rawInput: '1440000',
    expectedList: [1320000],
    explanation: 'DPP 11/12 x 12.000.000 x 12% = 1.320.000',
  });
  assert.ok(taxDiag.reason.length > 10);
  assert.ok(taxDiag.recommendedSlideIdx >= 0 && taxDiag.recommendedSlideIdx <= 2);
  assert.ok(inferPrincipleSlideIndex('rit', 'Safety Stock dan Reorder Point') >= 0);

  const spScore = scoreSprintRun(4, 5, 22, 3);
  assert.equal(spScore.accuracyPct, 80);
  assert.ok(spScore.sprintScore > 100);
  assert.ok(spScore.masteryPts >= 20);
});
