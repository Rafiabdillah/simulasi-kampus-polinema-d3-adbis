import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TUTORIAL_STEPS,
  TUTORIAL_REWARD,
  computeTutorialProgressPct,
  evaluateWaypointReached,
  evaluateMoveSubtasks,
  evaluateTutorialCompletion,
  claimTutorialReward,
} from './tutorialSystem.ts';

test('TUTORIAL_STEPS covers welcome, 3 core mastery scenarios (3D, NPC, KRS), 3 pillars, and complete reward', () => {
  assert.equal(TUTORIAL_STEPS.length, 8);
  assert.deepEqual(
    TUTORIAL_STEPS.map((s) => s.id),
    ['welcome', 'move', 'npc', 'krs', 'study', 'business', 'map_vehicle', 'complete'],
  );
  assert.equal(TUTORIAL_STEPS[0].layout, 'modal');
  assert.equal(TUTORIAL_STEPS[TUTORIAL_STEPS.length - 1].layout, 'modal');

  for (const step of TUTORIAL_STEPS) {
    assert.ok(step.title.length > 5);
    assert.ok(step.desc.length > 15);
    assert.ok(step.keycaps.length > 0);
    assert.ok(step.touchKeycaps.length > 0);
  }
});

test('computeTutorialProgressPct clamps and scales across 8 steps', () => {
  assert.equal(computeTutorialProgressPct(-2), 0);
  assert.equal(computeTutorialProgressPct(0), 0);
  assert.equal(computeTutorialProgressPct(1), 14);
  assert.equal(computeTutorialProgressPct(4), 57);
  assert.equal(computeTutorialProgressPct(7), 100);
  assert.equal(computeTutorialProgressPct(99), 100);
});

test('evaluateWaypointReached and evaluateMoveSubtasks track walk, camera 360, and jump cleanly', () => {
  assert.equal(evaluateWaypointReached(5.6, 63.0, 5.6, 54.0, 2.35), false);
  assert.equal(evaluateWaypointReached(5.6, 56.0, 5.6, 54.0, 2.35), true);
  assert.equal(evaluateWaypointReached(6.5, 55.2, 5.6, 54.0, 2.35), true);

  const partial = evaluateMoveSubtasks({ movedDistM: 3.5, yawAccumRad: 0.2, jumpCount: 0 });
  assert.equal(partial.moved, true);
  assert.equal(partial.camera, false);
  assert.equal(partial.jumped, false);
  assert.equal(partial.doneCount, 1);
  assert.equal(partial.allDone, false);

  const viaWaypoint = evaluateMoveSubtasks({ reachedWaypoint: true, yawAccumRad: 0.5, jumpCount: 1 });
  assert.equal(viaWaypoint.moved, true);
  assert.equal(viaWaypoint.camera, true);
  assert.equal(viaWaypoint.jumped, true);
  assert.equal(viaWaypoint.doneCount, 3);
  assert.equal(viaWaypoint.allDone, true);
});

test('evaluateTutorialCompletion detects real player actions across move, NPC, KRS, and pillars', () => {
  // Move requires all 3 subtasks
  assert.equal(evaluateTutorialCompletion('move', { movedDistM: 5, yawAccumRad: 0.1, jumpCount: 1 }), false);
  assert.equal(evaluateTutorialCompletion('move', { movedDistM: 3.2, yawAccumRad: 0.5, jumpCount: 1 }), true);

  // NPC requires talking to an NPC
  assert.equal(evaluateTutorialCompletion('npc', { npcTalked: false }), false);
  assert.equal(evaluateTutorialCompletion('npc', { npcTalked: true }), true);

  // KRS first run requires enrolling (>=1 course); replay allows opening the KRS tab
  assert.equal(evaluateTutorialCompletion('krs', { krsCountAtStart: 0, krsCount: 0, openedKrsTab: true }), false);
  assert.equal(evaluateTutorialCompletion('krs', { krsCountAtStart: 0, krsCount: 6, openedKrsTab: true }), true);
  assert.equal(evaluateTutorialCompletion('krs', { krsCountAtStart: 6, krsCount: 6, openedKrsTab: false }), false);
  assert.equal(evaluateTutorialCompletion('krs', { krsCountAtStart: 6, krsCount: 6, openedKrsTab: true }), true);

  // Pillars
  assert.equal(evaluateTutorialCompletion('study', { openedStudy: false, enteredBuilding: false }), false);
  assert.equal(evaluateTutorialCompletion('study', { openedStudy: true }), true);
  assert.equal(evaluateTutorialCompletion('study', { enteredBuilding: true }), true);
  assert.equal(evaluateTutorialCompletion('business', { openedBiz: false }), false);
  assert.equal(evaluateTutorialCompletion('business', { openedBiz: true }), true);
  assert.equal(evaluateTutorialCompletion('map_vehicle', {}), false);
  assert.equal(evaluateTutorialCompletion('map_vehicle', { openedMap: true }), true);
  assert.equal(evaluateTutorialCompletion('map_vehicle', { openedLife: true }), true);
  assert.equal(evaluateTutorialCompletion('map_vehicle', { usedVehicle: true }), true);

  assert.equal(evaluateTutorialCompletion('welcome', { movedDistM: 100 }), false);
  assert.equal(evaluateTutorialCompletion('complete', { movedDistM: 100 }), false);
});

test('claimTutorialReward is strictly idempotent and restores energy', () => {
  const world: { tutorialRewardClaimed?: boolean; reputation?: number } = { reputation: 15 };
  const sem = { money: 300000, energy: 40 };

  const first = claimTutorialReward(world, sem, 100);
  assert.equal(first.granted, true);
  assert.equal(first.moneyDelta, TUTORIAL_REWARD.money);
  assert.equal(first.reputationDelta, TUTORIAL_REWARD.reputation);
  assert.equal(sem.money, 300000 + TUTORIAL_REWARD.money);
  assert.equal(world.reputation, 15 + TUTORIAL_REWARD.reputation);
  assert.equal(sem.energy, 100);
  assert.equal(world.tutorialRewardClaimed, true);

  // Replay must NOT grant duplicate reward
  sem.energy = 60;
  const second = claimTutorialReward(world, sem, 100);
  assert.equal(second.granted, false);
  assert.equal(second.moneyDelta, 0);
  assert.equal(second.reputationDelta, 0);
  assert.equal(sem.money, 300000 + TUTORIAL_REWARD.money);
  assert.equal(world.reputation, 15 + TUTORIAL_REWARD.reputation);
  assert.equal(sem.energy, 60);
});
