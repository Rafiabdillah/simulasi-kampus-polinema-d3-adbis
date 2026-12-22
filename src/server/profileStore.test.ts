import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ProfileStore, sanitizeProfileKey } from './profileStore.ts';

test('ProfileStore validates keys, persists cloud snapshots, and computes cohort analytics', () => {
  assert.equal(sanitizeProfileKey('../bad!'), 'bad');
  assert.equal(sanitizeProfileKey('243261001'), '243261001');
  assert.equal(sanitizeProfileKey('a'), '');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kq-prof-'));
  const file = path.join(tmpDir, 'profiles.json');
  const store = new ProfileStore(file);

  const bad = store.save('a', { state: {} });
  assert.equal(bad.ok, false);

  const saved = store.save('243261001', {
    name: 'Rafi Polinema',
    nim: '243261001',
    ipk: 3.85,
    completedCourses: 12,
    capstoneDone: true,
    reputation: 92,
    money: 350000,
    state: { name: 'Rafi Polinema', nim: '243261001', sem: { week: 16 } },
  });
  assert.equal(saved.ok, true);

  const reloaded = new ProfileStore(file);
  const fetched = reloaded.get('243261001');
  assert.ok(fetched);
  assert.equal(fetched.ipk, 3.85);
  assert.equal(fetched.capstoneDone, true);

  const cohort = reloaded.getCohortSummary();
  assert.equal(cohort.totalSyncedStudents, 1);
  assert.equal(cohort.graduatesCount, 1);

  fs.rmSync(tmpDir, { recursive: true, force: true });
});
