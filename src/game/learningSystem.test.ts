import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COURSE_SYNERGY_GRAPH,
  validateSynergyGraph,
  scoreRecallQuality,
  buildMasteryFlashcardQueue,
  computeLearningProfile,
  getCourseSynergyNode,
} from './learningSystem.ts';

const SAMPLE_COURSES = COURSE_SYNERGY_GRAPH.map((n) => ({
  id: n.courseId,
  name: n.courseName,
  short: n.courseName.split(' ').slice(0, 2).join(' '),
}));

test('COURSE_SYNERGY_GRAPH mencakup tepat 12 mata kuliah dengan relasi modul & mentor valid', () => {
  assert.equal(COURSE_SYNERGY_GRAPH.length, 12);
  const validation = validateSynergyGraph();
  assert.equal(validation.ok, true, validation.errors.join('; '));
  assert.equal(getCourseSynergyNode('tax').mentorId, 'pak_arif');
});

test('scoreRecallQuality memetakan 4 tingkat kepercayaan SM-2 secara akurat', () => {
  const u = scoreRecallQuality('ulang', 4, 2.5);
  assert.equal(u.correct, false);
  assert.equal(u.masteredCard, false);
  assert.equal(u.intervalPreviewDays, 1);

  const r = scoreRecallQuality('ragu', 5, 2.5);
  assert.equal(r.correct, true);
  assert.equal(r.masteredCard, false);
  assert.ok(r.intervalPreviewDays >= 5);

  const p = scoreRecallQuality('paham', 2, 2.5);
  assert.equal(p.correct, true);
  assert.equal(p.masteredCard, true);
  assert.ok(p.masteryPoints > r.masteryPoints);

  const m = scoreRecallQuality('mantap', 3, 2.6);
  assert.equal(m.correct, true);
  assert.equal(m.masteredCard, true);
  assert.ok(m.intervalPreviewDays >= p.intervalPreviewDays);
  assert.ok(m.masteryPoints > p.masteryPoints);
});

test('buildMasteryFlashcardQueue memprioritaskan kartu yang belum dikuasai dan mendeteksi mode remedial', () => {
  const cards = [
    { key: 'tax:L0' },
    { key: 'tax:L1' },
    { key: 'tax:L2' },
    { key: 'tax:Q0' },
  ];
  const q1 = buildMasteryFlashcardQueue(cards, ['tax:L0', 'tax:L2'], true);
  assert.equal(q1.priorityMode, 'remedial');
  assert.equal(q1.unmasteredCount, 2);
  assert.equal(q1.masteredCount, 2);
  assert.deepEqual(
    q1.orderedCards.map((c) => c.key),
    ['tax:L1', 'tax:Q0', 'tax:L0', 'tax:L2'],
  );

  const q2 = buildMasteryFlashcardQueue(cards, ['tax:L0', 'tax:L1', 'tax:L2', 'tax:Q0'], false);
  assert.equal(q2.priorityMode, 'review');
  assert.equal(q2.unmasteredCount, 0);
});

test('computeLearningProfile memprioritaskan topik lemah lalu modul bisnis yang siap diterapkan', () => {
  const weakProfile = computeLearningProfile({
    courses: SAMPLE_COURSES,
    bestStars: { lap: 2, mkt: 1 },
    studyMastery: { lap: ['lap:L0', 'lap:L1'] },
    weakTopics: { 'tax:0': 3 },
    srsMap: {
      tax: {
        courseId: 'tax',
        attempts: 3,
        correct: 1,
        streak: 0,
        intervalDays: 1,
        ease: 2.0,
        weakScore: 8,
        lastReviewedWeek: 2,
      },
    },
    completedBusinessModules: ['biz_01_bmc'],
    npcAffinity: { pak_arif: 24 },
  });

  assert.equal(weakProfile.unlockedBridgesCount, 2);
  assert.equal(weakProfile.nextRecommended.kind, 'weak_drill');
  assert.equal(weakProfile.nextRecommended.courseId, 'tax');
  assert.ok(weakProfile.weakCourses.length >= 1);
  assert.ok(weakProfile.overallMasteryPct > 0);

  const applyProfile = computeLearningProfile({
    courses: SAMPLE_COURSES,
    bestStars: { pri: 3 },
    studyMastery: { pri: ['pri:L0', 'pri:L1', 'pri:L2'] },
    weakTopics: {},
    srsMap: {
      pri: {
        courseId: 'pri',
        attempts: 4,
        correct: 4,
        streak: 4,
        intervalDays: 10,
        ease: 2.8,
        weakScore: 0,
        lastReviewedWeek: 3,
      },
    },
    completedBusinessModules: [],
    npcAffinity: { rina_loyal: 10 },
  });
  assert.equal(applyProfile.nextRecommended.kind, 'business_apply');
  assert.equal(applyProfile.nextRecommended.courseId, 'pri');
  assert.equal(applyProfile.nextRecommended.targetTab, 'relasi');
});
