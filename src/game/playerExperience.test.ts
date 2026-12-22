import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TERM_GLOSSARY,
  lookupGlossaryTerm,
  findGlossaryTermsInText,
  computeStarterJourney,
  getRecallMilestoneMessage,
} from './playerExperience.ts';

test('TERM_GLOSSARY lengkap dan findGlossaryTermsInText mendeteksi akronim dengan tepat', () => {
  assert.ok(TERM_GLOSSARY.length >= 20);
  const hpp = lookupGlossaryTerm('hpp');
  assert.ok(hpp && hpp.shortExplain.length > 10);
  assert.equal(lookupGlossaryTerm('istilah_tidak_ada'), null);

  const hits = findGlossaryTermsInText('Hitung HPP dan BEP lalu laporkan lewat PPh Final serta BMC.');
  const names = hits.map((h) => h.term);
  assert.ok(names.includes('HPP'));
  assert.ok(names.includes('BEP'));
  assert.ok(names.includes('BMC'));
  assert.ok(names.includes('PPh Final'));
});

test('computeStarterJourney memandu 3 langkah pertama secara bertahap sampai tuntas', () => {
  const s0 = computeStarterJourney({ krsCount: 0, totalCardsMastered: 0, totalStars: 0, shiftsRun: 0 });
  assert.equal(s0.completedCount, 0);
  assert.equal(s0.allDone, false);
  assert.equal(s0.nextStep?.id, 'krs');

  const s1 = computeStarterJourney({ krsCount: 4, totalCardsMastered: 0, totalStars: 0, shiftsRun: 0 });
  assert.equal(s1.completedCount, 1);
  assert.equal(s1.nextStep?.id, 'learn');

  const s2 = computeStarterJourney({ krsCount: 4, totalCardsMastered: 1, totalStars: 0, shiftsRun: 0 });
  assert.equal(s2.completedCount, 2);
  assert.equal(s2.nextStep?.id, 'venture');

  const s3 = computeStarterJourney({ krsCount: 4, totalCardsMastered: 2, totalStars: 1, shiftsRun: 1 });
  assert.equal(s3.completedCount, 3);
  assert.equal(s3.allDone, true);
  assert.equal(s3.nextStep, null);
});

test('getRecallMilestoneMessage merayakan konsep pertama, kelipatan, dan streak', () => {
  const m1 = getRecallMilestoneMessage({ prevMasteredTotal: 0, newMasteredTotal: 1, streak: 1 });
  assert.equal(m1.celebrate, true);

  const m2 = getRecallMilestoneMessage({ prevMasteredTotal: 4, newMasteredTotal: 5, streak: 2 });
  assert.equal(m2.celebrate, true);

  const m3 = getRecallMilestoneMessage({ prevMasteredTotal: 6, newMasteredTotal: 6, streak: 3 });
  assert.equal(m3.celebrate, true);

  const mNone = getRecallMilestoneMessage({ prevMasteredTotal: 2, newMasteredTotal: 3, streak: 2 });
  assert.equal(mNone.celebrate, false);
});
