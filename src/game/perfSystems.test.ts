import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSpatialGrid,
  addBoxToSpatialGrid,
  addObstacleToSpatialGrid,
  querySpatialGrid,
  hasCullCameraPoseChanged,
  shouldUpdateShadowMap,
  detectDeviceQualityProfile,
  createPerfGovernorState,
  computeTargetPixelRatio,
  sampleFrameMs,
  stepPerfGovernor,
  stepPerfGovernorDetailed,
  type CullCameraPose,
} from './perfSystems.ts';
import type { BoxVolume, ObstacleCylinder } from './physicsAndLogic.ts';

test('createSpatialGrid & querySpatialGrid: handles multi-cell boxes with zero duplicates', () => {
  const boxes: BoxVolume[] = [
    // Large building straddling (0,0) across multiple 16m cells (-16..+16)
    { x: 0, z: 0, hw: 18, hd: 18, h: 12 },
    // Far away building at +240,+240
    { x: 240, z: 240, hw: 6, hd: 6, h: 8 },
    // Negative quadrant building
    { x: -120, z: -85, hw: 5, hd: 4, h: 6 },
  ];
  const obstacles: ObstacleCylinder[] = [
    { x: 2, z: -2, r: 1.5, h: 3 },
    { x: 242, z: 242, r: 2, h: 4 },
  ];

  const grid = createSpatialGrid(boxes, obstacles, 16);
  const outBoxes: BoxVolume[] = [];
  const outObs: ObstacleCylinder[] = [];

  // Query near origin with radius 20 -> spans multiple cells covering box[0] several times
  querySpatialGrid(grid, 1, 1, 20, outBoxes, outObs);
  assert.equal(outBoxes.length, 1, 'Multi-cell box must appear exactly once');
  assert.equal(outBoxes[0], boxes[0]);
  assert.equal(outObs.length, 1);
  assert.equal(outObs[0], obstacles[0]);

  // Query near far building -> reuses same arrays cleanly
  querySpatialGrid(grid, 238, 241, 12, outBoxes, outObs);
  assert.equal(outBoxes.length, 1);
  assert.equal(outBoxes[0], boxes[1]);
  assert.equal(outObs.length, 1);
  assert.equal(outObs[0], obstacles[1]);

  // Query negative coordinates
  querySpatialGrid(grid, -120, -85, 6, outBoxes, outObs);
  assert.equal(outBoxes.length, 1);
  assert.equal(outBoxes[0], boxes[2]);
  assert.equal(outObs.length, 0);
});

test('addBoxToSpatialGrid & addObstacleToSpatialGrid work incrementally and reset token rollover', () => {
  const grid = createSpatialGrid([], [], 16);
  const extraBox: BoxVolume = { x: 45, z: -30, hw: 3, hd: 3, h: 4 };
  const extraObs: ObstacleCylinder = { x: 48, z: -28, r: 1.2, h: 2.5 };

  addBoxToSpatialGrid(grid, extraBox);
  addObstacleToSpatialGrid(grid, extraObs);

  // Force token rollover edge
  grid.queryToken = 2147483640;

  const outBoxes: BoxVolume[] = [];
  const outObs: ObstacleCylinder[] = [];
  querySpatialGrid(grid, 46, -29, 10, outBoxes, outObs);

  assert.equal(grid.queryToken, 1);
  assert.equal(outBoxes.length, 1);
  assert.equal(outBoxes[0], extraBox);
  assert.equal(outObs.length, 1);
  assert.equal(outObs[0], extraObs);
});

test('hasCullCameraPoseChanged detects meaningful motion and ignores micro-jitter', () => {
  const base: CullCameraPose = {
    x: 10,
    y: 4,
    z: 20,
    yaw: 1.0,
    pitch: -0.2,
    fov: 55,
    indoors: false,
    cullScale: 1,
  };

  assert.equal(hasCullCameraPoseChanged(null, base), true);
  assert.equal(hasCullCameraPoseChanged(base, { ...base }), false);
  assert.equal(
    hasCullCameraPoseChanged(base, { ...base, x: 10.02, z: 20.02, yaw: 1.002 }),
    false
  );
  assert.equal(hasCullCameraPoseChanged(base, { ...base, x: 10.2 }), true);
  assert.equal(hasCullCameraPoseChanged(base, { ...base, yaw: 1.03 }), true);
  assert.equal(hasCullCameraPoseChanged(base, { ...base, indoors: true }), true);
  assert.equal(hasCullCameraPoseChanged(base, { ...base, fov: 56 }), true);
});

test('shouldUpdateShadowMap maintains responsive updates and stops when shadows disabled', () => {
  assert.equal(shouldUpdateShadowMap(0, true, false, true, 10), false);
  assert.equal(shouldUpdateShadowMap(1, false, false, true, 0), true);
  assert.equal(shouldUpdateShadowMap(1, false, false, false, 6), true);
  assert.equal(shouldUpdateShadowMap(1, false, false, false, 0.2), false);
  assert.equal(shouldUpdateShadowMap(2, false, false, false, 0.2), true);
  assert.equal(shouldUpdateShadowMap(2, false, true, false, 0.2), false);
  assert.equal(shouldUpdateShadowMap(4, false, true, false, 0.2), true);
  assert.equal(shouldUpdateShadowMap(2, false, false, false, 0.2, 3), false);
  assert.equal(shouldUpdateShadowMap(3, false, false, false, 0.2, 3), true);
  assert.equal(shouldUpdateShadowMap(0, false, false, true, 100, 4), false);
});

test('detectDeviceQualityProfile classifies software GL, light mode, desktop, mid-range, and low-end devices', () => {
  const sw = detectDeviceQualityProfile({ isSoftwareGl: true, deviceMemoryGb: 32, hardwareConcurrency: 16 });
  assert.equal(sw.tier, 'software');
  assert.equal(sw.maxDpr, 1);
  assert.equal(sw.shadowEnabled, false);
  assert.equal(sw.shadowMapSize, 0);

  const lt = detectDeviceQualityProfile({ isSoftwareGl: false, isLightMode: true, deviceMemoryGb: 16 });
  assert.equal(lt.tier, 'light');
  assert.equal(lt.shadowEnabled, false);

  const high = detectDeviceQualityProfile({
    isSoftwareGl: false,
    devicePixelRatio: 2,
    deviceMemoryGb: 16,
    hardwareConcurrency: 12,
    maxTextureSize: 16384,
    gpuRenderer: 'ANGLE (NVIDIA GeForce RTX 3060)',
  });
  assert.equal(high.tier, 'ultra');
  assert.equal(high.shadowMapSize, 2048);
  assert.equal(high.shadowType, 'pcf_soft');

  const mid = detectDeviceQualityProfile({
    isSoftwareGl: false,
    devicePixelRatio: 2,
    deviceMemoryGb: 4,
    hardwareConcurrency: 8,
    maxTextureSize: 8192,
  });
  assert.equal(mid.tier, 'balanced');
  assert.equal(mid.shadowMapSize, 1024);
  assert.equal(mid.shadowType, 'pcf');

  const low = detectDeviceQualityProfile({
    isSoftwareGl: false,
    devicePixelRatio: 3,
    deviceMemoryGb: 2,
    hardwareConcurrency: 4,
    maxTextureSize: 4096,
    gpuRenderer: 'Mali-T830',
    isCoarsePointer: true,
    viewportWidth: 390,
    viewportHeight: 844,
  });
  assert.equal(low.tier, 'eco');
  assert.equal(low.shadowEnabled, false);
  assert.equal(low.shadowMapSize, 0);
  assert.equal(low.maxDpr, 1);

  const neutral = detectDeviceQualityProfile({ isSoftwareGl: false });
  assert.equal(neutral.tier, 'ultra');
  assert.equal(neutral.shadowMapSize, 2048);
});

test('computeTargetPixelRatio scales DPR even on 1.0 DPR low-end devices and pins software/light to 1.0', () => {
  const gov = createPerfGovernorState();
  assert.equal(computeTargetPixelRatio(3, gov, false, false), 2);
  assert.equal(computeTargetPixelRatio(3, gov, true, false), 1);
  assert.equal(computeTargetPixelRatio(2, gov, false, true), 1);

  // When governor lowers dprScale on a 1.0 DPR display, pixel ratio drops below 1.0 to save fillrate
  gov.dprScale = 0.8;
  assert.equal(computeTargetPixelRatio(1, gov, false, false), 0.8);
  gov.dprScale = 0.5;
  assert.equal(computeTargetPixelRatio(1, gov, false, false), 0.7);
});

test('sampleFrameMs filters pause/resume gaps and clamps outlier spikes', () => {
  assert.equal(sampleFrameMs(16.6, 1200, false), 16.6);
  assert.equal(sampleFrameMs(16.6, 30, true), 16.6);
  assert.equal(sampleFrameMs(16.6, 0, false), 16.6);
  const afterSpike = sampleFrameMs(16.6, 250, false, 0.1);
  // Clamped to 80ms -> 16.6 + (80 - 16.6) * 0.1 = 22.94
  assert.ok(Math.abs(afterSpike - 22.94) < 0.05);
});

test('stepPerfGovernor scales down gracefully under slow frame times and recovers cleanly at >60fps', () => {
  const gov = createPerfGovernorState();
  assert.equal(gov.tier, 'ultra');
  assert.equal(gov.dprScale, 1);

  // Software GL or light mode stays untouched
  assert.equal(stepPerfGovernor(gov, 35, 1000, true, false), false);
  assert.equal(stepPerfGovernor(gov, 35, 1000, false, true), false);

  // Slow frame time (<48 FPS) triggers step-down
  assert.equal(stepPerfGovernor(gov, 26, 1000, false, false), true);
  assert.ok(gov.dprScale < 1);
  assert.ok(gov.cullScale < 1);
  assert.ok(gov.particleFrac < 1);
  assert.equal(gov.shadowStride, 3);

  // Hysteresis prevents immediate oscillation within 650ms
  assert.equal(stepPerfGovernor(gov, 12, 1200, false, false), false);

  // Fast frame times (>63 FPS) step back up toward ultra
  assert.equal(stepPerfGovernor(gov, 13, 2000, false, false), true);
  assert.ok(gov.dprScale > 0.94);
});

test('stepPerfGovernorDetailed escalates shadow map size down 2048 -> 1024 -> 512 -> off with cooldown and recovers cleanly', () => {
  const gov = createPerfGovernorState();
  assert.equal(gov.shadowMapSize, 2048);
  assert.equal(gov.shadowType, 'pcf_soft');

  // First slow window (< 27ms) lowers DPR only (waits for streak >= 2 for shadow rebuild)
  const r1 = stepPerfGovernorDetailed(gov, 24, 1000, false, false);
  assert.equal(r1.dprChanged, true);
  assert.equal(r1.shadowChanged, false);
  assert.equal(gov.shadowMapSize, 2048);

  // Second sustained slow window drops shadow 2048/pcf_soft -> 1024/pcf
  const r2 = stepPerfGovernorDetailed(gov, 24, 1800, false, false);
  assert.equal(r2.shadowChanged, true);
  assert.equal(gov.shadowMapSize, 1024);
  assert.equal(gov.shadowType, 'pcf');

  // Cooldown blocks shadow thrashing immediately after a rebuild (< 2400ms)
  const rCool = stepPerfGovernorDetailed(gov, 32, 2600, false, false);
  assert.equal(rCool.shadowChanged, false);
  assert.equal(gov.shadowMapSize, 1024);

  // After cooldown, sustained heavy load drops 1024/pcf -> 512/basic
  const r3 = stepPerfGovernorDetailed(gov, 32, 4400, false, false);
  assert.equal(r3.shadowChanged, true);
  assert.equal(gov.shadowMapSize, 512);
  assert.equal(gov.shadowType, 'basic');

  // After cooldown with low DPR and severe load, disables shadows (0/off -> eco)
  const r4 = stepPerfGovernorDetailed(gov, 38, 7000, false, false);
  assert.equal(r4.shadowChanged, true);
  assert.equal(gov.shadowEnabled, false);
  assert.equal(gov.shadowMapSize, 0);
  assert.equal(gov.tier, 'eco');

  // Sustained fast frames recover DPR first, then step shadows back up after upgrade cooldown
  stepPerfGovernorDetailed(gov, 13, 8000, false, false);
  stepPerfGovernorDetailed(gov, 13, 9000, false, false);
  stepPerfGovernorDetailed(gov, 13, 10000, false, false);
  stepPerfGovernorDetailed(gov, 13, 11000, false, false);
  stepPerfGovernorDetailed(gov, 13, 12000, false, false);
  assert.equal(gov.shadowEnabled, true);
  assert.equal(gov.shadowMapSize, 512);
});

test('stepPerfGovernorDetailed respects deviceTier ceiling when upgrading a low-end device', () => {
  const boostProfile = detectDeviceQualityProfile({
    isSoftwareGl: false,
    devicePixelRatio: 2,
    deviceMemoryGb: 4,
    hardwareConcurrency: 4,
    maxTextureSize: 8192,
  });
  assert.equal(boostProfile.tier, 'boost60');
  const gov = createPerfGovernorState(boostProfile);
  assert.equal(gov.shadowMapSize, 512);

  // Even after many fast checks, boost60 device can climb to balanced (1024) but never ultra (2048)
  for (let t = 1000; t <= 20000; t += 1000) {
    stepPerfGovernorDetailed(gov, 12, t, false, false);
  }
  assert.equal(gov.shadowMapSize, 1024);
  assert.equal(gov.shadowType, 'pcf');
  assert.equal(gov.tier, 'balanced');
});

