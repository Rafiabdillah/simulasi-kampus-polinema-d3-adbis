import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSlopeAngles,
  computeWaterDragFactor,
  shouldAllowJump,
  computeFrontWheelSteer,
  stepTrafficVehicle,
  stepCourtBall3D,
  clampCameraWithObstacles,
  computeWeatherGameplayEffects,
  computeWeeklyLivingDelta,
  evaluateStaminaStatus,
  stepRoadRouteVehicle,
  stepCoasterPhysics,
  stepInteractiveProp,
  computeRainEnvironmentState,
} from './physicsAndLogic.ts';

test('slope angles tilt nose up/down and roll sideways within safe bounds', () => {
  const flat = computeSlopeAngles(0, 0, 0, 0, 0.9);
  assert.equal(flat.pitch, 0);
  assert.equal(flat.roll, 0);

  const uphill = computeSlopeAngles(0.5, 0.0, 0, 0, 0.9);
  assert.ok(uphill.pitch < 0, 'higher ground in front pitches nose up');

  const extreme = computeSlopeAngles(10, 0, 10, 0, 0.9);
  assert.ok(Math.abs(extreme.pitch) <= 0.32);
  assert.ok(Math.abs(extreme.roll) <= 0.24);
});

test('water drag slows walkers and stalls motorized vehicles in deep water', () => {
  const dry = computeWaterDragFactor(false, 0.8, 'car');
  assert.equal(dry.speedMul, 1);
  assert.equal(dry.stalled, false);

  const walkShallow = computeWaterDragFactor(true, 0.5, 'walk');
  assert.ok(walkShallow.speedMul > 0.5 && walkShallow.speedMul < 1);
  assert.equal(walkShallow.stalled, false);

  const carDeep = computeWaterDragFactor(true, 0.72, 'car');
  assert.equal(carDeep.stalled, true);
  assert.ok(carDeep.speedMul <= 0.3);
});

test('cars, buses, and scooters cannot bunny-hop in midair while walk and bike follow rules', () => {
  assert.equal(shouldAllowJump('car', true, 0.14, false, 1, 1).allowed, false);
  assert.equal(shouldAllowJump('bus', true, 0.14, false, 1, 1).allowed, false);
  assert.equal(shouldAllowJump('scooter', true, 0.14, false, 1, 1).allowed, false);

  const bikeGround = shouldAllowJump('bike', true, 0.14, false, 1, 1);
  assert.equal(bikeGround.allowed, true);
  assert.ok(bikeGround.jumpVy < 7);
  assert.equal(shouldAllowJump('bike', false, 0, true, 1, 1).allowed, false);

  const walkAir = shouldAllowJump('walk', false, 0, false, 0, 1, false);
  assert.equal(walkAir.allowed, true);
  assert.equal(walkAir.kind, 'air');
});

test('front-wheel steering angle scales proportionally and clamps cleanly', () => {
  assert.equal(computeFrontWheelSteer(0.25, 0), 0);
  const leftTurn = computeFrontWheelSteer(0.15, 8);
  assert.ok(leftTurn > 0 && leftTurn <= 0.42);
  assert.equal(computeFrontWheelSteer(5.0, 10), 0.42);
});

test('traffic vehicles brake smoothly for nearby player and decelerate near U-turn ends', () => {
  const stop = stepTrafficVehicle(0.5, 1, 0.05, 3.0, 0.016);
  assert.equal(stop.braking, true);
  assert.equal(stop.speedMul, 0);
  assert.equal(stop.t, 0.5);

  const turnSlow = stepTrafficVehicle(0.98, 1, 0.05, 40, 0.016);
  assert.equal(turnSlow.turning, true);
  assert.ok(turnSlow.speedMul < 0.6);

  const flip = stepTrafficVehicle(0.999, 1, 0.2, 40, 0.05);
  assert.equal(flip.t, 1);
  assert.equal(flip.dir, -1);
});

test('kickable 3D court ball reacts to player kick impulse, bounces, and detects goals', () => {
  const ball = { x: 0, y: 0.22, z: 0, vx: 0, vy: 0, vz: 0, r: 0.22, cooldown: 0 };
  const kickRes = stepCourtBall3D(
    ball,
    -0.4,
    0,
    0,
    6,
    0,
    0.45,
    { kind: 'futsal', hw: 7.8, hd: 4.8, goalHalfW: 1.5 },
    0.016
  );
  assert.equal(kickRes.kicked, true);
  assert.ok(ball.vx > 4);

  // Move ball into right goal mouth
  ball.x = 7.75;
  ball.z = 0;
  ball.y = 0.5;
  ball.vx = 5;
  const goalRes = stepCourtBall3D(
    ball,
    0,
    0,
    0,
    0,
    0,
    0.45,
    { kind: 'futsal', hw: 7.8, hd: 4.8, goalHalfW: 1.5 },
    0.016
  );
  assert.equal(goalRes.scoredSide, 1);
  assert.equal(ball.x, 0);
});

test('camera clamping catches both wall boxes and cylindrical pillars/trees', () => {
  const blockedByBox = clampCameraWithObstacles(
    0,
    0,
    0,
    -10,
    0,
    [{ x: 0, z: -5, hw: 2, hd: 2, h: 6 }],
    []
  );
  assert.equal(blockedByBox.clipped, true);
  assert.ok(blockedByBox.z > -4.5);

  const blockedByTree = clampCameraWithObstacles(
    0,
    0,
    0,
    -8,
    0,
    [],
    [{ x: 0, z: -4.5, r: 0.9, h: 5 }]
  );
  assert.equal(blockedByTree.clipped, true);
  assert.ok(blockedByTree.z > -4.5);
});

test('weather gameplay effects shield car/bus occupants and slow wet road braking', () => {
  const sunny = computeWeatherGameplayEffects('cerah', 'walk', false, true, 1.0);
  assert.equal(sunny.energyDrain, 0);
  assert.equal(sunny.accelMul, 1);

  const rainCar = computeWeatherGameplayEffects('hujan', 'car', false, true, 1.0);
  assert.equal(rainCar.rainProtected, true);
  assert.equal(rainCar.energyDrain, 0);
  assert.ok(rainCar.decelMul < 0.8);

  const rainWalk = computeWeatherGameplayEffects('hujan', 'walk', false, true, 1.0);
  assert.equal(rainWalk.rainProtected, false);
  assert.ok(rainWalk.energyDrain > 0);
  assert.ok(rainWalk.speedMul < 1);
});

test('weekly living delta & stamina status provide balanced economic & fatigue feedback', () => {
  const econ = computeWeeklyLivingDelta(100000, 35000);
  assert.equal(econ.gross, 100000);
  assert.equal(econ.upkeep, 35000);
  assert.equal(econ.net, 65000);

  assert.equal(evaluateStaminaStatus(50).fatigued, false);
  assert.equal(evaluateStaminaStatus(8).fatigued, true);
  assert.equal(evaluateStaminaStatus(0).exhausted, true);
  assert.ok(evaluateStaminaStatus(0).walkSpeedMul < 0.75);
});

test('multi-waypoint road vehicle turns intersections cleanly and brakes when player blocks lane', () => {
  const loop = [
    { x: 0, z: 0 },
    { x: 100, z: 0 },
    { x: 100, z: 100 },
    { x: 0, z: 100 },
  ];
  const st = { segIdx: 0, segT: 0.996 };
  const turned = stepRoadRouteVehicle(loop, st, 15, 500, 500, 0.1);
  assert.equal(turned.segIdx, 1, 'wraps smoothly onto next perpendicular road segment');
  assert.ok(Math.abs(turned.yaw) < 0.2, 'faces +Z along second road leg');

  const blocked = stepRoadRouteVehicle(loop, { segIdx: 0, segT: 0.5 }, 14, 53, 0, 0.05);
  assert.equal(blocked.braking, true);
  assert.equal(blocked.speedMul, 0);
});

test('coaster physics accelerates down slopes and interactive props bounce within zone tether', () => {
  const uphill = stepCoasterPhysics(0.1, 0.12, 0.6, 0.05);
  const downhill = stepCoasterPhysics(0.1, 0.12, -0.6, 0.05);
  assert.ok(downhill.speed > uphill.speed, 'coaster should gain speed descending hills');

  const prop = { x: 0, z: 0, vx: 0, vz: 0, radius: 0.45, rotX: 0, rotZ: 0, homeX: 0, homeZ: 0, maxRoamRadius: 4 };
  const bump = stepInteractiveProp(prop, -0.5, 0, 6, 0, 0.45, 0.016);
  assert.equal(bump.bumped, true);
  assert.ok(prop.vx > 2);

  prop.x = 5;
  prop.vx = 4;
  stepInteractiveProp(prop, -50, -50, 0, 0, 0.45, 0.016);
  assert.ok(Math.hypot(prop.x - prop.homeX, prop.z - prop.homeZ) <= prop.maxRoamRadius + 0.001);
});

test('rain environment state triggers umbrellas, puddles, wind, and lightning pulse outdoors', () => {
  const dry = computeRainEnvironmentState('cerah', 0.1, false);
  assert.equal(dry.umbrellasOpen, false);
  assert.equal(dry.puddleOpacity, 0);

  const indoorRain = computeRainEnvironmentState('hujan', 0.1, true);
  assert.equal(indoorRain.isRainingOutdoors, false);

  const outdoorRain = computeRainEnvironmentState('hujan', 0.14, false);
  assert.equal(outdoorRain.isRainingOutdoors, true);
  assert.equal(outdoorRain.umbrellasOpen, true);
  assert.ok(outdoorRain.puddleOpacity > 0.4);
  assert.ok(outdoorRain.lightningFlash > 0.5);
});

