import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORY_CAST,
  CHAPTER_STORY_BEATS,
  applyStoryChoice,
  appendJournalEntry,
  computeCampusLifePulse,
  evaluateCorrelationMatrix,
  computeCampusEnding,
  getLivingNpcLine,
  sanitizeStoryChoices,
  sanitizeJournalEntries,
  canInteractWithCast,
  recordCastInteraction,
  sanitizeDailyCastInteractions,
} from './campusStoryEngine.ts';
import { CAMPAIGN_CHAPTERS } from './campaignFlow.ts';

test('STORY_CAST and CHAPTER_STORY_BEATS cover all 6 Polinema cast members and 5 chapters', () => {
  assert.equal(STORY_CAST.length, 6);
  const castIds = new Set(STORY_CAST.map((c) => c.id));
  assert.equal(CAMPAIGN_CHAPTERS.length, 5);
  for (const ch of CAMPAIGN_CHAPTERS) {
    const beat = CHAPTER_STORY_BEATS[ch.id];
    assert.ok(beat, `Missing story beat for ${ch.id}`);
    assert.ok(castIds.has(beat.speakerId), `Invalid speaker ${beat.speakerId} in ${ch.id}`);
    assert.equal(beat.options.length, 2);
    assert.notEqual(beat.options[0].id, beat.options[1].id);
    assert.ok(beat.narrative.length > 40);
  }
});

test('applyStoryChoice grants real cross-system rewards once and records journal entry', () => {
  const world: {
    storyChoices?: Record<string, string>;
    npcAffinity?: Record<string, number>;
    reputation?: number;
    journalEntries?: string[];
  } = { reputation: 15, npcAffinity: { mas_bagas: 5 } };
  const sem = { money: 300000, energy: 70 };

  const first = applyStoryChoice(world, sem, 'ch1_first_day', 'ch1_margin', 100);
  assert.equal(first.applied, true);
  assert.equal(first.alreadyChosen, false);
  assert.equal(sem.money, 315000);
  assert.equal(world.reputation, 18);
  assert.equal(world.npcAffinity?.mas_bagas, 15);
  assert.equal(world.storyChoices?.ch1_first_day, 'ch1_margin');
  assert.equal(world.journalEntries?.length, 1);

  const dup = applyStoryChoice(world, sem, 'ch1_first_day', 'ch1_service', 100);
  assert.equal(dup.applied, false);
  assert.equal(dup.alreadyChosen, true);
  assert.equal(sem.money, 315000);
  assert.equal(world.storyChoices?.ch1_first_day, 'ch1_margin');
});

test('computeCampusLifePulse reflects weather, time of day, Kos upgrades, and urgent alerts', () => {
  const lunchRain = computeCampusLifePulse({
    todIdx: 1,
    weather: 'hujan',
    week: 4,
    energy: 20,
    money: 90000,
    ipk: 3.1,
    hasVenture: true,
    kosTier: 2,
  });
  assert.ok(lunchRain.demandMul > 1.3);
  assert.ok(lunchRain.weatherTip.toLowerCase().includes('hujan'));
  assert.ok(lunchRain.urgentAlert && lunchRain.urgentAlert.includes('Energi'));

  const nightKos = computeCampusLifePulse({
    todIdx: 3,
    weather: 'cerah',
    week: 3,
    energy: 80,
    money: 120000,
    ipk: 3.4,
    hasVenture: true,
    kosTier: 3,
  });
  assert.equal(nightKos.restBonus, 36);
  assert.equal(nightKos.urgentAlert, null);
});

test('evaluateCorrelationMatrix returns all 8 connected campus life links with live statuses', () => {
  const links = evaluateCorrelationMatrix({
    energy: 80,
    ipk: 3.5,
    totalStars: 18,
    taxStars: 3,
    mktStars: 3,
    ritStars: 2,
    sdmStars: 2,
    lapStars: 2,
    gasingSolvedTotal: 9,
    hasVenture: true,
    ventureSalesCount: 12,
    ventureRevenue: 180000,
    questsDoneCount: 4,
    kosTier: 2,
    bizhubTier: 2,
    weather: 'hujan',
    todIdx: 1,
    npcAffinity: { pak_arif: 40, bu_nadia: 35, mas_bagas: 45, rina_loyal: 50 },
    storyChoicesCount: 4,
  });
  assert.equal(links.length, 8);
  assert.ok(links.every((l) => l.status === 'active'));
});

test('computeCampusEnding distinguishes player archetypes accurately', () => {
  const legend = computeCampusEnding({
    ipk: 3.7,
    ventureRevenue: 240000,
    ventureSalesCount: 22,
    totalAffinity: 160,
    gasingSolvedTotal: 15,
    questsDoneCount: 5,
    reputation: 90,
    storyChoices: { ch5_graduation: 'ch5_scale' },
  });
  assert.equal(legend.id, 'legenda_polinema');

  const academic = computeCampusEnding({
    ipk: 3.55,
    ventureRevenue: 15000,
    ventureSalesCount: 2,
    totalAffinity: 25,
    gasingSolvedTotal: 14,
    questsDoneCount: 1,
    reputation: 30,
    storyChoices: {},
  });
  assert.equal(academic.id, 'akademisi_teladan');

  const community = computeCampusEnding({
    ipk: 2.8,
    ventureRevenue: 30000,
    ventureSalesCount: 3,
    totalAffinity: 110,
    gasingSolvedTotal: 4,
    questsDoneCount: 4,
    reputation: 65,
    storyChoices: { ch5_graduation: 'ch5_coop' },
  });
  assert.equal(community.id, 'penggerak_komunitas');
});

test('getLivingNpcLine and sanitizers behave safely', () => {
  const rainLine = getLivingNpcLine('pak_joko', {
    weather: 'hujan',
    todIdx: 0,
    affinity: 10,
    ipk: 2.5,
    hasVenture: false,
    activeChapterNum: 1,
  });
  assert.ok(rainLine.toLowerCase().includes('hujan'));

  const cleanChoices = sanitizeStoryChoices({
    ch1_first_day: 'ch1_margin',
    ch2_first_class: 'invalid_option',
    bogus: 'x',
  });
  assert.deepEqual(cleanChoices, { ch1_first_day: 'ch1_margin' });

  const w: { journalEntries?: string[] } = {};
  assert.equal(appendJournalEntry(w, '  Momen seru di BIZHUB  '), true);
  assert.equal(appendJournalEntry(w, 'Momen seru di BIZHUB'), false);
  assert.deepEqual(sanitizeJournalEntries([' A ', '', 42, 'B']), ['A', 'B']);
});

test('daily cast cooldown blocks repeat spam within same time block and resets next session', () => {
  const w: { dailyCastInteractions?: Record<string, boolean> } = {};
  assert.equal(canInteractWithCast(w, 0, 0, 'bu_siti', 'greet'), true);
  assert.equal(recordCastInteraction(w, 0, 0, 'bu_siti', 'greet'), true);
  assert.equal(canInteractWithCast(w, 0, 0, 'bu_siti', 'greet'), false);
  assert.equal(recordCastInteraction(w, 0, 0, 'bu_siti', 'greet'), false);
  // Different action or next time block is allowed
  assert.equal(canInteractWithCast(w, 0, 0, 'bu_siti', 'coffee'), true);
  assert.equal(canInteractWithCast(w, 0, 1, 'bu_siti', 'greet'), true);
  assert.deepEqual(sanitizeDailyCastInteractions({ '0_0_bu_siti_greet': true, bad: 'x' }), {
    '0_0_bu_siti_greet': true,
  });
});

