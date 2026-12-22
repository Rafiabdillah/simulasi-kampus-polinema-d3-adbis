import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPAIGN_CHAPTERS,
  evaluateCampaign,
  getHudGuidanceDots,
  claimChapterReward,
  sanitizeChapterRewardsClaimed,
  type CampaignSnapshot,
} from './campaignFlow.ts';

function baseSnap(overrides: Partial<CampaignSnapshot> = {}): CampaignSnapshot {
  return {
    firstDayRewardClaimed: false,
    onboardingDone: false,
    krsCount: 0,
    visitedCount: 0,
    completedCourses: 0,
    totalStars: 0,
    ipk: 0,
    week: 1,
    hasVenture: false,
    ventureSalesCount: 0,
    ventureRevenue: 0,
    capstoneDone: false,
    chapterRewardsClaimed: [],
    ...overrides,
  };
}

test('fresh player starts at Bab 1 (Maba Cuan Pertama) with 0% progress', () => {
  const ev = evaluateCampaign(baseSnap());
  assert.equal(ev.totalChapters, 5);
  assert.equal(ev.completedCount, 0);
  assert.equal(ev.pct, 0);
  assert.equal(ev.activeChapter.id, 'ch1_first_day');
  assert.equal(ev.activeNumber, 1);
  assert.equal(ev.chapters[0].state, 'active');
  assert.equal(ev.chapters[1].state, 'locked');
  assert.equal(ev.unclaimedIds.length, 0);
  assert.equal(ev.allDone, false);

  const dots = getHudGuidanceDots(baseSnap());
  assert.equal(dots.flow, true);
  assert.equal(dots.khs, false);
  assert.equal(dots.biz, false);
  assert.equal(dots.study, false);
});

test('after Bab 1 completes, player moves smoothly to Bab 2 with KRS dot', () => {
  const snap = baseSnap({ firstDayRewardClaimed: true, onboardingDone: true });
  const ev = evaluateCampaign(snap);
  assert.equal(ev.completedCount, 1);
  assert.equal(ev.pct, 20);
  assert.equal(ev.activeChapter.id, 'ch2_first_class');
  assert.deepEqual(ev.unclaimedIds, ['ch1_first_day']);
  assert.equal(ev.chapters[0].claimable, true);
  assert.equal(ev.chapters[1].ctaAction, 'krs');

  const dotsNoKrs = getHudGuidanceDots(snap);
  assert.equal(dotsNoKrs.khs, true);
  assert.equal(dotsNoKrs.map, false);
  assert.equal(dotsNoKrs.flow, true);

  const dotsWithKrs = getHudGuidanceDots({ ...snap, krsCount: 4, chapterRewardsClaimed: ['ch1_first_day'] });
  assert.equal(dotsWithKrs.khs, false);
  assert.equal(dotsWithKrs.map, true);
  assert.equal(dotsWithKrs.flow, false);
});

test('Bab 3 unlocks and highlights BIZHUB once KRS + 1 class visited', () => {
  const snap = baseSnap({
    firstDayRewardClaimed: true,
    onboardingDone: true,
    krsCount: 6,
    visitedCount: 1,
    chapterRewardsClaimed: ['ch1_first_day', 'ch2_first_class'],
  });
  const ev = evaluateCampaign(snap);
  assert.equal(ev.completedCount, 2);
  assert.equal(ev.activeChapter.id, 'ch3_bizhub');
  assert.equal(ev.chapters[2].ctaAction, 'bizhub');

  const dots = getHudGuidanceDots(snap);
  assert.equal(dots.biz, true);
  assert.equal(dots.khs, false);
  assert.equal(dots.study, false);
});

test('Bab 4 triggers via IPK >= 2.5, totalStars >= 6, or week >= 8', () => {
  const base = {
    firstDayRewardClaimed: true,
    krsCount: 12,
    visitedCount: 3,
    hasVenture: true,
    ventureSalesCount: 2,
    ventureRevenue: 45000,
    chapterRewardsClaimed: ['ch1_first_day', 'ch2_first_class', 'ch3_bizhub'],
  };
  assert.equal(evaluateCampaign(baseSnap(base)).activeChapter.id, 'ch4_midterm');
  assert.equal(getHudGuidanceDots(baseSnap(base)).study, true);

  assert.equal(evaluateCampaign(baseSnap({ ...base, ipk: 2.5 })).activeChapter.id, 'ch5_graduation');
  assert.equal(evaluateCampaign(baseSnap({ ...base, totalStars: 6 })).activeChapter.id, 'ch5_graduation');
  assert.equal(evaluateCampaign(baseSnap({ ...base, week: 8 })).activeChapter.id, 'ch5_graduation');
});

test('Bab 5 completes only when all 12 courses AND capstone are done', () => {
  const almost = baseSnap({
    firstDayRewardClaimed: true,
    krsCount: 12,
    visitedCount: 12,
    completedCourses: 12,
    totalStars: 24,
    ipk: 3.6,
    week: 16,
    hasVenture: true,
    ventureSalesCount: 10,
    ventureRevenue: 300000,
    capstoneDone: false,
  });
  const evAlmost = evaluateCampaign(almost);
  assert.equal(evAlmost.allDone, false);
  assert.equal(evAlmost.activeChapter.id, 'ch5_graduation');
  assert.equal(evAlmost.activeChapter.ctaAction, 'capstone');

  const done = { ...almost, capstoneDone: true };
  const evDone = evaluateCampaign(done);
  assert.equal(evDone.allDone, true);
  assert.equal(evDone.completedCount, 5);
  assert.equal(evDone.pct, 100);
  assert.equal(evDone.activeChapter.ctaAction, 'graduation');
});

test('claimChapterReward is strictly idempotent and sanitizes unknown entries', () => {
  const world: { chapterRewardsClaimed?: string[]; reputation?: number } = { reputation: 10 };
  const sem: { money?: number; energy?: number } = { money: 100000, energy: 60 };

  const first = claimChapterReward(world, sem, 'ch2_first_class', 100);
  assert.equal(first.granted, true);
  assert.equal(first.moneyDelta, 35000);
  assert.equal(first.reputationDelta, 6);
  assert.equal(first.energyAfter, 85);
  assert.equal(sem.money, 135000);
  assert.equal(world.reputation, 16);

  const dup = claimChapterReward(world, sem, 'ch2_first_class', 100);
  assert.equal(dup.granted, false);
  assert.equal(dup.moneyDelta, 0);
  assert.equal(sem.money, 135000);
  assert.equal(world.reputation, 16);

  // Energy cap check
  const cap = claimChapterReward(world, sem, 'ch3_bizhub', 100);
  assert.equal(cap.granted, true);
  assert.equal(cap.energyAfter, 100);

  // Unknown chapter id rejected
  const bad = claimChapterReward(world, sem, 'bogus' as never, 100);
  assert.equal(bad.granted, false);

  // Sanitizer strips duplicates and unknown ids
  const clean = sanitizeChapterRewardsClaimed(['ch1_first_day', 'evil', 'ch1_first_day', 42, 'ch5_graduation']);
  assert.deepEqual(clean, ['ch1_first_day', 'ch5_graduation']);

  // Every chapter has positive reward
  CAMPAIGN_CHAPTERS.forEach((c) => {
    assert.ok(c.rewardRp > 0);
    assert.ok(c.rewardRep > 0);
  });
});
