import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FIRST_DAY_QUIZ,
  FIRST_DAY_CUSTOMERS,
  FIRST_DAY_TARGET_RP,
  scoreQuizAnswer,
  resolveShopOrder,
  computeFirstDaySummary,
  claimFirstDayReward,
  shouldShowFullHud,
} from './firstDayMission.ts';

test('FIRST_DAY_QUIZ and FIRST_DAY_CUSTOMERS contain valid playable content', () => {
  assert.equal(FIRST_DAY_QUIZ.length, 3);
  for (const q of FIRST_DAY_QUIZ) {
    assert.equal(q.options.length, 3);
    assert.ok(q.correctIdx >= 0 && q.correctIdx <= 2);
    assert.ok(q.timeLimitSec >= 10);
    assert.ok(q.tip.length > 10);
  }
  assert.equal(FIRST_DAY_CUSTOMERS.length, 3);
  for (const c of FIRST_DAY_CUSTOMERS) {
    assert.equal(c.options.length, 3);
    assert.ok(c.options.some((o) => o.optimal));
    assert.ok(c.patienceSec >= 10);
  }
});

test('scoreQuizAnswer scales combo multipliers and speed bonus cleanly', () => {
  const wrong = scoreQuizAnswer(0, 0, 12, 2);
  assert.equal(wrong.correct, false);
  assert.equal(wrong.streakAfter, 0);
  assert.equal(wrong.rewardRp, 0);

  const hit1 = scoreQuizAnswer(0, 1, 10, 0);
  assert.equal(hit1.correct, true);
  assert.equal(hit1.streakAfter, 1);
  assert.equal(hit1.comboMultiplier, 1);
  assert.equal(hit1.rewardRp, 13000);

  const hit2 = scoreQuizAnswer(1, 0, 10, 1);
  assert.equal(hit2.comboMultiplier, 1.5);
  assert.equal(hit2.rewardRp, 18000);

  const hit3 = scoreQuizAnswer(2, 0, 15, 2);
  assert.equal(hit3.comboMultiplier, 2);
  assert.equal(hit3.rewardRp, 24500);
});

test('resolveShopOrder rewards optimal fast service and penalizes bad choices', () => {
  const best = resolveShopOrder(0, 0, 0.8);
  assert.equal(best.optimal, true);
  assert.equal(best.stars, 5);
  assert.equal(best.speedBonusRp, 4000);
  assert.ok(best.profitRp > 0);

  const bad = resolveShopOrder(0, 2, 0.9);
  assert.equal(bad.optimal, false);
  assert.equal(bad.stars, 1);
  assert.equal(bad.speedBonusRp, 0);
  assert.ok(bad.repDelta < 0);
});

test('computeFirstDaySummary ranks S/A/B and detects target profit accurately', () => {
  const rankS = computeFirstDaySummary({
    quizCorrect: 3,
    quizTotal: 3,
    quizMaxStreak: 3,
    quizEarnedRp: 55000,
    shopProfitRp: 70000,
    shopStarsTotal: 15,
    shopCustomers: 3,
    shopRepDelta: 9,
  });
  assert.equal(rankS.rank, 'S');
  assert.equal(rankS.targetHit, true);
  assert.ok(rankS.earnedFromPlayRp >= FIRST_DAY_TARGET_RP);

  const rankB = computeFirstDaySummary({
    quizCorrect: 0,
    quizTotal: 3,
    quizMaxStreak: 0,
    quizEarnedRp: 0,
    shopProfitRp: 5000,
    shopStarsTotal: 4,
    shopCustomers: 3,
    shopRepDelta: -4,
  });
  assert.equal(rankB.rank, 'B');
  assert.equal(rankB.targetHit, false);
});

test('claimFirstDayReward is strictly idempotent and shouldShowFullHud hides clutter during mission', () => {
  assert.equal(shouldShowFullHud('walk_npc'), false);
  assert.equal(shouldShowFullHud('quiz_rush'), false);
  assert.equal(shouldShowFullHud('shop_rush'), false);
  assert.equal(shouldShowFullHud('walk_npc', true), true);
  assert.equal(shouldShowFullHud('victory'), true);
  assert.equal(shouldShowFullHud('done'), true);

  const world: { firstDayRewardClaimed?: boolean; reputation?: number } = { reputation: 10 };
  const sem = { money: 300000, energy: 45 };
  const first = claimFirstDayReward(world, sem, 110000, 12, 100);
  assert.equal(first.granted, true);
  assert.equal(sem.money, 410000);
  assert.equal(world.reputation, 22);
  assert.equal(sem.energy, 100);

  const second = claimFirstDayReward(world, sem, 110000, 12, 100);
  assert.equal(second.granted, false);
  assert.equal(sem.money, 410000);
});
