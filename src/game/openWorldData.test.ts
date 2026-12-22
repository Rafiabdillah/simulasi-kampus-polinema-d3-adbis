import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WORLD_BOUNDS,
  clampToWorldBounds,
  NEIGHBORHOOD_BLOCKS,
  DESTINATION_VISITORS,
  OVERWORLD_RUKO_SPOTS,
  HIGHWAY_NETWORK,
  WORLD_REGIONS,
  COURSE_INTERIOR_THEMES,
  ROADSIDE_VIGNETTES,
  RUKO_KIOSK_OFFERS,
  sampleCoasterTrack3D,
  computeTerrainHeightAt,
  isInWadingWater,
} from './openWorldData.ts';

test('world bounds clamp coordinates cleanly inside playable perimeter', () => {
  const inside = clampToWorldBounds(120, -140);
  assert.equal(inside.clamped, false);
  assert.equal(inside.x, 120);
  assert.equal(inside.z, -140);

  const outside = clampToWorldBounds(600, -600);
  assert.equal(outside.clamped, true);
  assert.equal(outside.x, WORLD_BOUNDS.maxX);
  assert.equal(outside.z, WORLD_BOUNDS.minZ);
});

test('overworld rukos, neighborhood blocks, and all 6 tourist regions have complete world definitions', () => {
  assert.equal(OVERWORLD_RUKO_SPOTS.length, 8);
  for (const ruko of OVERWORLD_RUKO_SPOTS) {
    assert.ok(ruko.name.length > 5);
    assert.ok(ruko.floors === 2 || ruko.floors === 3);
    assert.equal(typeof ruko.accentHex, 'number');
    assert.equal(typeof ruko.wallHex, 'number');
    assert.ok(RUKO_KIOSK_OFFERS[`ruko_kiosk_${ruko.id}`], `Ruko ${ruko.id} must have interactive kiosk offers`);
    assert.equal(RUKO_KIOSK_OFFERS[`ruko_kiosk_${ruko.id}`].options.length, 3);
  }

  assert.ok(NEIGHBORHOOD_BLOCKS.length >= 8);
  const visitedRegions = new Set(DESTINATION_VISITORS.map((v) => v.regionId));
  for (const req of ['pasar_malam', 'zoo', 'museum', 'mall_pasar', 'pantai', 'pegunungan'] as const) {
    assert.ok(visitedRegions.has(req), `region ${req} must have roaming visitors`);
  }
});

test('All 12 courses have unique classroom interior themes and 12 roadside vignettes sit clear of highways and river', () => {
  const all12 = ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit'];
  for (const cid of all12) {
    assert.ok(COURSE_INTERIOR_THEMES[cid], `Course ${cid} must have an interior theme`);
    assert.ok(COURSE_INTERIOR_THEMES[cid].tagline.length > 10);
  }

  assert.equal(ROADSIDE_VIGNETTES.length, 12);
  for (const vig of ROADSIDE_VIGNETTES) {
    // Clear of Sungai Brantas water corridor (z in 190..216)
    assert.ok(vig.z < 190 || vig.z > 216, `Vignette ${vig.id} overlaps Sungai Brantas`);
    // Clear of all highway asphalt rectangles (with 3.5m margin)
    for (const seg of HIGHWAY_NETWORK) {
      const inX = Math.abs(vig.x - seg.x) < seg.w / 2 + 3.5;
      const inZ = Math.abs(vig.z - seg.z) < seg.d / 2 + 3.5;
      assert.equal(inX && inZ, false, `Vignette ${vig.id} (${vig.x},${vig.z}) overlaps road ${seg.label}`);
    }
    // Clear of region cores
    for (const reg of WORLD_REGIONS) {
      const dist = Math.hypot(vig.x - reg.x, vig.z - reg.z);
      assert.ok(dist >= 25, `Vignette ${vig.id} too close to ${reg.id} (${dist.toFixed(1)}m)`);
    }
  }
});

test('Sungai Brantas channel is continuous across world width while bridge stays dry', () => {
  const farWestRiver = isInWadingWater(-420, 203);
  const farEastRiver = isInWadingWater(420, 203);
  assert.equal(farWestRiver.inWater, true);
  assert.equal(farEastRiver.inWater, true);

  const bridgeDeck = isInWadingWater(0, 203);
  assert.equal(bridgeDeck.inWater, false);
  assert.ok(computeTerrainHeightAt(0, 203) > 0.5);
});

test('3D roller coaster track has true vertical hills and finite orientation angles', () => {
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < 40; i++) {
    const s = sampleCoasterTrack3D(i / 40);
    minY = Math.min(minY, s.y);
    maxY = Math.max(maxY, s.y);
    assert.ok(Number.isFinite(s.pitch) && Number.isFinite(s.yaw) && Number.isFinite(s.bank));
  }
  assert.ok(maxY - minY > 4.5, 'coaster track must have > 4.5m vertical hill relief');
});
