import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SKILL_TREE_NODES,
  getSkillModifiers,
  getSkillPointsSummary,
  canUnlockSkill,
  checkVehicleAccess,
  DELIVERY_CONTRACTS,
  PKL_CONTRACTS,
  ARCHIVE_COLLECTIBLES,
  computeStoryArcState,
  resolveDialogueChoice,
  getActiveSeasonalEvent,
  computeAnalyticsSummary,
  sanitizeA11yPrefs,
  recommendSmartNextStep,
  stepTraumaValue,
  computeShakeOffset,
  stepSmoothMeter,
  evaluateExhaustionOutcome,
} from './gameSystems.ts';

test('Skill Tree enforces prerequisites, calculates SP summary, and aggregates passive modifiers', () => {
  assert.equal(SKILL_TREE_NODES.length, 12);
  const emptySp = getSkillPointsSummary({
    completedCourses: 0,
    labSuccess: 0,
    questsDoneCount: 0,
    collectiblesCount: 0,
    contractsDoneCount: 0,
    unlockedSkillIds: [],
  });
  assert.equal(emptySp.availableSp, 1);

  // Cannot skip straight to tier 2 before tier 1
  const blocked = canUnlockSkill('excel_macro', [], 5);
  assert.equal(blocked.ok, false);

  const okTier1 = canUnlockSkill('tax_audit', [], emptySp.availableSp);
  assert.equal(okTier1.ok, true);

  const richSp = getSkillPointsSummary({
    completedCourses: 6,
    labSuccess: 4,
    questsDoneCount: 2,
    collectiblesCount: 4,
    contractsDoneCount: 2,
    unlockedSkillIds: ['tax_audit', 'excel_macro', 'budget_ctrl'],
  });
  assert.equal(richSp.earnedSp, 13);
  assert.equal(richSp.spentSp, 5);
  assert.equal(richSp.availableSp, 8);

  const mods = getSkillModifiers(['tax_audit', 'excel_macro', 'budget_ctrl', 'bizhub_pitch']);
  assert.equal(mods.labBonusExtra, 4);
  assert.equal(mods.labEnergySave, 3);
  assert.equal(mods.livingCostDiscountRate, 0.25);
  assert.equal(mods.unlockExclusiveTender, true);
  assert.ok(mods.contractMoneyMultiplier > 1.3);
});

test('Vehicle career progression gates motor/car until course milestones or license purchase while sandbox stays open', () => {
  assert.equal(checkVehicleAccess('car', 'sandbox', [], 0).allowed, true);
  assert.equal(checkVehicleAccess('bike', 'career', [], 0).allowed, true);
  const blockedCar = checkVehicleAccess('car', 'career', ['walk', 'bike'], 2);
  assert.equal(blockedCar.allowed, false);
  assert.equal(checkVehicleAccess('car', 'career', ['walk', 'bike', 'car'], 2).allowed, true);
  assert.equal(checkVehicleAccess('car', 'career', ['walk', 'bike'], 6).allowed, true);
});

test('Story Arc transitions across all 3 Acts and Archive Collectibles stay clear of center road x=0', () => {
  assert.equal(ARCHIVE_COLLECTIBLES.length, 8);
  assert.equal(DELIVERY_CONTRACTS.length, 4);
  assert.equal(PKL_CONTRACTS.length, 3);

  const act1 = computeStoryArcState({ completedCourses: 1, questsDoneCount: 0, collectiblesCount: 1, contractsDoneCount: 0, capstoneDone: false });
  assert.equal(act1.actNumber, 1);

  const act2 = computeStoryArcState({ completedCourses: 5, questsDoneCount: 1, collectiblesCount: 3, contractsDoneCount: 1, capstoneDone: false });
  assert.equal(act2.actNumber, 2);

  const act3Pre = computeStoryArcState({ completedCourses: 12, questsDoneCount: 3, collectiblesCount: 5, contractsDoneCount: 2, capstoneDone: false });
  assert.equal(act3Pre.actNumber, 3);
  assert.equal(act3Pre.actsCompleted, 2);

  const act3Done = computeStoryArcState({ completedCourses: 12, questsDoneCount: 3, collectiblesCount: 8, contractsDoneCount: 3, capstoneDone: true });
  assert.equal(act3Done.progressPct, 100);
  assert.equal(act3Done.actsCompleted, 3);
});

test('Branching NPC dialogues scale affinity & reputation with HR/Marketing skills', () => {
  const mods = getSkillModifiers(['copy_aida', 'hr_mentor']);
  const res = resolveDialogueChoice('bu_tari', 'help_detail', mods);
  assert.ok(res);
  assert.equal(res.affinityDelta, 16); // 12 + 4 hr_mentor
  assert.ok(res.repDelta >= 7); // 6 * 1.15 rounded
});

test('Seasonal events, learning analytics, a11y sanitizer & smart advisor behave deterministically', () => {
  assert.equal(getActiveSeasonalEvent(2).id, 'pkkmb_maba');
  assert.equal(getActiveSeasonalEvent(8).id, 'bazar_bizhub');
  assert.equal(getActiveSeasonalEvent(15).id, 'brevet_pajak');
  assert.equal(getActiveSeasonalEvent(2, 'brevet_pajak').id, 'brevet_pajak');

  const summary = computeAnalyticsSummary(
    [
      { id: 'tax', name: 'Perpajakan', short: 'Pajak', finalScore: 88, done: true, masteryScore: 90, weakCount: 0 },
      { id: 'lap', name: 'Laporan Keuangan', short: 'Akuntansi', finalScore: 60, done: false, masteryScore: 40, weakCount: 2 },
    ],
    3.4,
    false,
  );
  assert.equal(summary.strongestCourse, 'Pajak');
  assert.deepEqual(summary.focusNeededCourses, ['Akuntansi']);
  assert.ok(summary.examReadinessPct > 50);

  const a11y = sanitizeA11yPrefs({ fontScale: 'large', colorblindMode: true, voiceMode: 'tts', vehicleMode: 'career' });
  assert.equal(a11y.fontScale, 'large');
  assert.equal(a11y.colorblindMode, true);
  assert.equal(a11y.voiceMode, 'tts');
  assert.equal(a11y.vehicleMode, 'career');

  const advice = recommendSmartNextStep({ energy: 20, completedCourses: 3, capstoneDone: false, availableSp: 2, collectiblesCount: 0, isUtsOrUasWeek: false });
  assert.equal(advice.actionTab, 'status');
});

import { computeSpatialGain, pickBgmPhraseNote } from './audioSystem.ts';

test('Audio engine spatial gain and multi-motif BGM phrasing work deterministically', () => {
  assert.equal(computeSpatialGain(0, 40), 1);
  assert.equal(computeSpatialGain(20, 40), 0.25);
  assert.equal(computeSpatialGain(50, 40), 0);
  const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const n0 = pickBgmPhraseNote(scale, 3, 0);
  const n1 = pickBgmPhraseNote(scale, 3, 1);
  assert.notEqual(n0, n1);
});

test('Game feel helpers: trauma shake, smooth meter trailing, and exhaustion recovery never softlock', () => {
  const decayed = stepTraumaValue(0.6, 0.1, 2.0);
  assert.ok(decayed < 0.6 && decayed > 0.3);
  assert.equal(stepTraumaValue(0.05, 0.1, 2.0), 0);

  const off = computeShakeOffset(0.8, 0.5, 0.6, -0.4, true);
  assert.ok(off.ox > 0 && off.oy < 0);
  assert.deepEqual(computeShakeOffset(0.8, 0.5, 0.6, -0.4, false), { ox: 0, oy: 0 });

  const drop = stepSmoothMeter(100, 40, 100, 0.05);
  assert.ok(drop.displayed < 100 && drop.displayed > 40);
  assert.ok(drop.trailing > drop.displayed, 'Trailing bar lags behind rapid drain');

  const gain = stepSmoothMeter(40, 80, 40, 0.05);
  assert.equal(gain.trailing, gain.displayed, 'Trailing bar catches up immediately on heal');

  const paid = evaluateExhaustionOutcome(50000, 15000);
  assert.equal(paid.canPayClinic, true);
  assert.equal(paid.cost, 15000);
  assert.equal(paid.restoredEnergy, 65);

  const broke = evaluateExhaustionOutcome(2000, 15000);
  assert.equal(broke.isBemAid, true);
  assert.equal(broke.cost, 0);
  assert.equal(broke.restoredEnergy, 45);
});

