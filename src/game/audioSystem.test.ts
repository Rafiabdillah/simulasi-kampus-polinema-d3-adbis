import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BGM_PATTERNS,
  BGM_MOOD_PRESETS,
  stepDurationSec,
  OpenWorldAudioEngine,
  type BgmZone,
} from './audioSystem.ts';

test('every BGM zone has a complete 4-bar composed multi-track arrangement', () => {
  const zones = Object.keys(BGM_PATTERNS) as BgmZone[];
  assert.equal(zones.length, 10);
  zones.forEach((z) => {
    const p = BGM_PATTERNS[z];
    assert.ok(p.title.length >= 4, z + ' title missing');
    assert.ok(p.genre.length >= 4, z + ' genre missing');
    assert.ok(p.bpm >= 65 && p.bpm <= 140, z + ' bpm out of range: ' + p.bpm);
    assert.ok(p.scale.length >= 6, z + ' scale too short');
    assert.equal(p.chords.length, 4, z + ' should have 4 chords');
    assert.equal(p.bassRoots.length, 4, z + ' should have 4 bass roots');
    assert.equal(p.melody.length, 32, z + ' melody should span 32 eighth-note steps');
    assert.equal(p.bassSteps.length, 8, z + ' bassSteps should span 8 eighth-notes per bar');
    assert.ok(p.melody.some((n) => n >= 0), z + ' melody must contain playable notes');
    assert.ok(p.arpOrder.length >= 3, z + ' arpOrder missing');
  });
});

test('stepDurationSec scales accurately with BPM and clamps extreme values', () => {
  assert.ok(Math.abs(stepDurationSec(120) - 0.25) < 1e-6);
  assert.ok(Math.abs(stepDurationSec(60) - 0.5) < 1e-6);
  assert.ok(stepDurationSec(NaN) > 0.2 && stepDurationSec(NaN) < 0.4);
  assert.ok(stepDurationSec(5) > 0.2);
});

test('mood override cleanly overrides zone track and falls back to auto', () => {
  const eng = new OpenWorldAudioEngine();
  eng.setZone('library');
  assert.equal(eng.getEffectiveZone(), 'library');
  assert.equal(eng.getActiveTrackInfo().overridden, false);

  eng.setMoodOverride('beach');
  assert.equal(eng.getEffectiveZone(), 'beach');
  assert.equal(eng.getActiveTrackInfo().title, BGM_PATTERNS.beach.title);
  assert.equal(eng.getActiveTrackInfo().overridden, true);

  // Invalid mood safely reverts to auto
  eng.setMoodOverride('invalid_mood' as never);
  assert.equal(eng.getEffectiveZone(), 'library');
  assert.equal(eng.getActiveTrackInfo().overridden, false);

  assert.ok(BGM_MOOD_PRESETS.some((x) => x.id === 'auto'));
  assert.ok(BGM_MOOD_PRESETS.length >= 6);
});
