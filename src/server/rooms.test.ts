import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { CASE_BANK, COURSE_LABELS } from './cases.ts';
import { RoomManager, WORLD_QUEST_ZONES } from './rooms.ts';

const EXPECTED_COURSES = ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit', 'capstone'];

test('CASE_BANK and COURSE_LABELS contain all 13 courses with >= 8 cases each', () => {
  for (const cid of EXPECTED_COURSES) {
    assert.ok(COURSE_LABELS[cid], `Missing label for ${cid}`);
    const list = CASE_BANK[cid];
    assert.ok(Array.isArray(list) && list.length >= 8, `Expected >= 8 cases for ${cid}, got ${list?.length}`);
  }
});

test('WORLD_QUEST_ZONES aligns Museum and Mal Dinoyo to z=-268', () => {
  const museum = WORLD_QUEST_ZONES.find((z) => z.landmark.includes('Museum'));
  const mall = WORLD_QUEST_ZONES.find((z) => z.landmark.includes('Mal Dinoyo'));
  assert.ok(museum && museum.z === -268, `Expected museum z=-268, got ${museum?.z}`);
  assert.ok(mall && mall.z === -268, `Expected mall z=-268, got ${mall?.z}`);
});

test('RoomManager records idempotent reward grants, exports/imports snapshots, and persists to disk', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kq-rooms-'));
  const persistFile = path.join(tmpDir, 'rooms.json');

  try {
    const mgr1 = new RoomManager(10, persistFile);
    const { room, player } = mgr1.createRoom({ name: 'Rina', nim: '243101', courseId: 'web', roomTitle: 'Ruang Data 3NF' }, 1_700_000_000_000);
    mgr1.joinRoom(room.code, { name: 'Budi', nim: '243102' }, 1_700_000_000_100);

    // Reward grant idempotency
    assert.equal(mgr1.recordRewardGrant(room.code, 'grant-abc', 'study', 1_700_000_000_200), true);
    assert.equal(mgr1.recordRewardGrant(room.code, 'grant-abc', 'study', 1_700_000_000_300), false);

    // Save snapshot to disk and restore into a new RoomManager instance
    assert.equal(mgr1.saveToFile(), true);
    assert.equal(fs.existsSync(persistFile), true);

    const mgr2 = new RoomManager(10, persistFile);
    // Original player reconnects cleanly using token
    const rejoin = mgr2.joinRoom(room.code, { playerId: player.id, token: player.token }, 1_700_000_001_200);
    assert.equal(rejoin.ok, true);
    if (!rejoin.ok) return;
    assert.equal(rejoin.rejoined, true);
    assert.equal(rejoin.room.players.size, 2);
    assert.equal(rejoin.room.config.courseId, 'web');
    // Replayed reward grant remains blocked after reload
    assert.equal(mgr2.recordRewardGrant(room.code, 'grant-abc', 'study', 1_700_000_001_300), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('RoomManager syncs vertical y/vy/grounded, prevents impossible instant teleports, and syncs vehicle passengers', () => {
  const mgr = new RoomManager(10);
  const t0 = 1_700_000_000_000;
  const { room, player: driver } = mgr.createRoom({ name: 'Dika', courseId: 'tax' }, t0);
  const joined = mgr.joinRoom(room.code, { name: 'Sari' }, t0 + 100);
  assert.equal(joined.ok, true);
  if (!joined.ok) return;
  const passenger = joined.player;

  // Vertical parkour y/vy/grounded sync
  const climbed = mgr.updatePosition(room.code, driver.id, { x: 2, y: 3.7, z: 84.35, vy: 1.5, grounded: false, vehicle: 'car' }, t0 + 250);
  assert.ok(climbed);
  assert.equal(climbed.y, 3.7);
  assert.equal(climbed.vy, 1.5);
  assert.equal(climbed.grounded, false);

  // Anti-teleport clamps sudden >500m jump within 100ms when warp is false
  const jumped = mgr.updatePosition(room.code, driver.id, { x: 2, y: 0, z: -450, vy: 0, grounded: true, vehicle: 'car' }, t0 + 350);
  assert.ok(jumped);
  assert.ok(jumped.z > 0, `Expected anti-teleport clamp near z=84, got ${jumped.z}`);

  // Explicit warp (e.g. fast-travel shuttle) succeeds cleanly
  const warped = mgr.updatePosition(room.code, driver.id, { x: 0, y: 0.25, z: 446, warp: true }, t0 + 450);
  assert.ok(warped && warped.z === 446);

  // Passenger boarding & automatic sync when driver moves
  const boarded = mgr.boardVehicle(room.code, passenger.id, driver.id, t0 + 500);
  assert.equal(boarded.ok, true);
  assert.equal(passenger.passengerOf, driver.id);
  mgr.updatePosition(room.code, driver.id, { x: 4, y: 0.3, z: 448, face: 0, vehicle: 'car' }, t0 + 700);
  assert.ok(Math.hypot(passenger.x - driver.x, passenger.z - driver.z) < 2.0);
  assert.equal(passenger.y, driver.y);

  // Leaving ride clears passengerOf
  const left = mgr.leaveVehicleRide(room.code, passenger.id, t0 + 800);
  assert.equal(left.ok, true);
  assert.equal(passenger.passengerOf, null);
});

test('RoomManager caps implausible instant mini-game score spikes', () => {
  const mgr = new RoomManager(10);
  const t0 = 1_700_000_000_000;
  const { room, player } = mgr.createRoom({ name: 'Raka', courseId: 'mkt' }, t0);
  const start = mgr.startMiniGame(room.code, player.id, 'basket', undefined, t0);
  assert.equal(start.ok, true);
  if (!start.ok) return;

  const cheatAttempt = mgr.submitMiniGameProgress(room.code, player.id, start.miniGame.id, { score: 1200, progress: 10 }, t0 + 500);
  assert.equal(cheatAttempt.ok, true);
  if (!cheatAttempt.ok) return;
  assert.ok(cheatAttempt.miniGame.participants[player.id].score < 300, 'Instant 1200 score in 0.5s should be capped');
});

