import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PARKOUR_RINGS,
  checkParkourRingHit,
  STUNT_RAMPS,
  computeRampLaunchImpulse,
  TIME_TRIAL_GATES,
  startTimeTrialCircuit,
  stepTimeTrialCircuit,
  RIVER_FISHING_SPOTS,
  startLiveFishing,
  stepLiveFishingState,
  pullLiveFishingHook,
  TRAFFIC_LIGHT_SIGNALS,
  getTrafficSignalPhase,
  shouldTrafficStopAtLight,
  stepVehicleFuelAndDrift,
  findNpcsInHornRange,
  checkPlazaTrafficViolation,
  getActiveLivingWorldEvent,
  stepLivingNpcBehavior,
  computeCampusNpcRoutine,
  KOS_UPGRADE_TIERS,
  BIZHUB_BOOTH_TIERS,
  upgradePlayerPropertyTier,
  computePassiveBizhubIncome,
  SECRET_CAPSULES,
  computeTodSunVector,
  computeFoliageWindAngle,
  computePlayerKinematicsExtras,
} from './worldAliveSystems.ts';

test('parkour rings, secret capsules, and stunt ramps launch physics work cleanly', () => {
  assert.ok(PARKOUR_RINGS.length >= 12);
  assert.ok(SECRET_CAPSULES.length >= 3);
  const hit = checkParkourRingHit(PARKOUR_RINGS[0].x, PARKOUR_RINGS[0].y - 0.8, PARKOUR_RINGS[0].z, []);
  assert.equal(hit?.id, PARKOUR_RINGS[0].id);
  const skipped = checkParkourRingHit(PARKOUR_RINGS[0].x, PARKOUR_RINGS[0].y - 0.8, PARKOUR_RINGS[0].z, [PARKOUR_RINGS[0].id]);
  assert.equal(skipped, null);

  const ramp = STUNT_RAMPS[1]; // dirX = +1
  const lipX = ramp.x + ramp.halfW * 0.85;
  const launch = computeRampLaunchImpulse(lipX, ramp.height * 0.9, ramp.z, 18, 0, true, ramp);
  assert.equal(launch.onRamp, true);
  assert.ok(launch.launchVy >= 6.0);
  assert.ok(launch.boostVx > 0);
});

test('highway time-trial circuit advances through all gates and awards speed bonus', () => {
  let tt = startTimeTrialCircuit(null);
  assert.equal(tt.active, true);
  for (let i = 0; i < TIME_TRIAL_GATES.length; i++) {
    const g = TIME_TRIAL_GATES[i];
    const step = stepTimeTrialCircuit(tt, g.x, g.z, 1.0);
    tt = step.next;
    assert.equal(step.passedGate?.id, g.id);
    if (i < TIME_TRIAL_GATES.length - 1) {
      assert.equal(step.finished, false);
      assert.ok(tt.active);
    } else {
      assert.equal(step.finished, true);
      assert.equal(tt.active, false);
      assert.ok(step.rewardMoney >= 35000);
      assert.ok((tt.bestSec ?? 999) > 0);
    }
  }
});

test('live 3D river fishing transitions waiting -> biting -> catch reward', () => {
  assert.ok(RIVER_FISHING_SPOTS.length >= 2);
  let f = startLiveFishing(RIVER_FISHING_SPOTS[0].id, () => 0.2);
  const w1 = stepLiveFishingState(f, 3.0, () => 0.2);
  assert.equal(w1.event, 'bite_start');
  assert.equal(w1.next.phase, 'biting');
  const pull = pullLiveFishingHook(w1.next, () => 0.85);
  assert.equal(pull.caught, true);
  assert.ok(pull.rewardMoney >= 20000);
  assert.equal(pull.next.catchCount, 1);
});

test('traffic lights alternate orthogonal axes and stop approaching AI traffic on red', () => {
  const sig = TRAFFIC_LIGHT_SIGNALS[0];
  const ph0 = getTrafficSignalPhase(2, sig);
  const ph1 = getTrafficSignalPhase(10, sig);
  assert.equal(ph0.xColor, 'green');
  assert.equal(ph0.zColor, 'red');
  assert.equal(ph1.xColor, 'red');
  assert.equal(ph1.zColor, 'green');

  // Approaching from West (+X yaw = PI/2) when X is red -> must stop
  const stopX = shouldTrafficStopAtLight(sig.x - 8, sig.z, Math.PI / 2, 10, [sig]);
  assert.equal(stopX, true);
  // Approaching from West when X is green -> drives through
  const goX = shouldTrafficStopAtLight(sig.x - 8, sig.z, Math.PI / 2, 2, [sig]);
  assert.equal(goX, false);
});

test('vehicle fuel drain, SPKLU charging, drift boost, horn range & plaza speeding work', () => {
  const drain = stepVehicleFuelAndDrift('car', 80, 25, 100, 94.2, true, true, 0.3, 1.0);
  assert.ok(drain.fuelPct < 80);
  assert.equal(drain.drifting, true);
  assert.ok(drain.driftCharge > 0.3);

  const releaseBoost = stepVehicleFuelAndDrift('car', drain.fuelPct, 22, 100, 94.2, false, false, 0.8, 0.1);
  assert.ok(releaseBoost.boostBurst >= 5.0);

  const charge = stepVehicleFuelAndDrift('car', 40, 0, -96.25, 83.65, false, false, 0, 1.0);
  assert.equal(charge.recharging, true);
  assert.ok(charge.fuelPct > 70);

  const npcs = findNpcsInHornRange(0, 0, [{ x: 4, z: 3 }, { x: 25, z: 0 }]);
  assert.equal(npcs.length, 1);

  assert.equal(checkPlazaTrafficViolation('car', 2, 30, 10).violating, true);
  assert.equal(checkPlazaTrafficViolation('walk', 2, 30, 12).violating, false);
  assert.equal(checkPlazaTrafficViolation('car', 80, 94.2, 28).violating, false);
});

test('dynamic world events, rain-sheltering NPC routines, and Kos/BIZHUB upgrades progress properly', () => {
  const eMorn = getActiveLivingWorldEvent(0, 0);
  const eNight = getActiveLivingWorldEvent(0, 3);
  assert.notEqual(eMorn.id, eNight.id);

  const shelterNpc = stepLivingNpcBehavior(
    0, 0, 10, 10, 'hujan', 1, 0,
    { x: 20.65, z: 85.4 }, { x: 10.5, z: 31.5 },
    0, 0, 0, 19.6, 84.8,
  );
  assert.equal(shelterNpc.activity, 'sheltering');
  assert.equal(shelterNpc.sitting, true);

  const panicNpc = stepLivingNpcBehavior(
    0, 0, 10, 10, 'cerah', 1, 1,
    null, null, 1.2, 0, 0, 4, 3,
  );
  assert.ok(panicNpc.speedMul > 1.4);

  const benchRoutine = computeCampusNpcRoutine({
    npcIdx: 0,
    simTimeSec: 18,
    weather: 'cerah',
    todIdx: 1,
    curX: 10.6,
    curZ: 31.7,
    roamX: 20,
    roamZ: -10,
    nearestShelter: { x: 20.65, z: 85.4 },
    nearestBench: { x: 10.5, z: 31.5 },
    doorTarget: { x: -42, z: -35 },
    chatPartner: null,
    hornPanicTimer: 0,
    hornFromX: 0,
    hornFromZ: 0,
  });
  assert.equal(benchRoutine.routineState, 'bench_rest');
  assert.equal(benchRoutine.sitting, true);

  const chatRoutine = computeCampusNpcRoutine({
    npcIdx: 0,
    simTimeSec: 55,
    weather: 'cerah',
    todIdx: 1,
    curX: 4,
    curZ: 10,
    roamX: 12,
    roamZ: 14,
    nearestShelter: null,
    nearestBench: null,
    doorTarget: null,
    chatPartner: { x: 5.2, z: 10.5 },
    hornPanicTimer: 0,
    hornFromX: 0,
    hornFromZ: 0,
  });
  assert.equal(chatRoutine.routineState, 'chatting');
  assert.equal(chatRoutine.chatActive, true);
  assert.equal(chatRoutine.lookAtX, 5.2);

  const up1 = upgradePlayerPropertyTier(100000, 0, KOS_UPGRADE_TIERS);
  assert.equal(up1.ok, true);
  if (up1.ok) {
    assert.equal(up1.nextTier, 1);
    assert.equal(up1.money, 55000);
  }
  const failUp = upgradePlayerPropertyTier(10000, 0, BIZHUB_BOOTH_TIERS);
  assert.equal(failUp.ok, false);
  assert.ok(computePassiveBizhubIncome(3, 0) > computePassiveBizhubIncome(0, 1));
});

test('TOD sun vectors, foliage wind angles, and player basketball/turn-bank kinematics work deterministically', () => {
  const morn = computeTodSunVector(0, 'cerah');
  const eve = computeTodSunVector(1, 'cerah');
  const night = computeTodSunVector(2, 'cerah');
  assert.ok(morn.offsetX > 0 && eve.offsetX < 0);
  assert.ok(eve.offsetY < morn.offsetY); // golden hour low sun
  assert.ok(night.offsetZ < 0 && night.archEmissiveFactor === 1);
  assert.ok(Math.abs(Math.hypot(eve.dirX, eve.dirY, eve.dirZ) - 1) < 1e-6);

  const windCalm = computeFoliageWindAngle(1.2, 0.4, 0.5, 0);
  const windGust = computeFoliageWindAngle(1.2, 1.5, 0.5, 2);
  assert.ok(Math.abs(windGust.rz) > Math.abs(windCalm.rz));

  const bank = computePlayerKinematicsExtras(1.0, 1.2, 0.08, false, false, 0);
  assert.ok(bank.turnBank < 0 && bank.turnBank >= -0.14);

  const dribTop = computePlayerKinematicsExtras(0.0, 0, 0, true, true, 0);
  const dribFloor = computePlayerKinematicsExtras(0.5 / 1.55, 0, 0, true, true, 0);
  assert.ok(dribTop.ballLocalY > 0.65);
  assert.ok(dribFloor.ballLocalY < 0.20);
  assert.ok(dribTop.ballLocalX >= 0.40);

  const carry = computePlayerKinematicsExtras(0.4, 0.9, 0, true, false, 0);
  assert.ok(carry.ballLocalY > 0.9);
});

