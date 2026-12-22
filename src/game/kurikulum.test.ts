import test from 'node:test';
import assert from 'node:assert/strict';
import {
  KURIKULUM_SEMESTER,
  TOTAL_PROGRAM_SEMESTERS,
  getSemesterCurriculum,
  getSemesterTotalSks,
  getProgramTotalSks,
  listTodoVerifikasi,
} from './kurikulum.ts';

test('kurikulum mencakup Semester 1 sampai 6 dengan Semester 3 tetap 12 matkul / 24 SKS', () => {
  assert.equal(TOTAL_PROGRAM_SEMESTERS, 6);
  assert.equal(KURIKULUM_SEMESTER.length, 6);

  const sem3 = getSemesterCurriculum(3);
  assert.equal(sem3.verifikasi, 'eksisting');
  assert.equal(sem3.matkul.length, 12);
  assert.equal(getSemesterTotalSks(3), 24);

  const expectedIds = ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit'];
  assert.deepEqual(
    sem3.matkul.map((m) => m.id),
    expectedIds,
  );
});

test('Semester 5 menandai PKL, Semester 6 menandai Laporan Akhir, dan entri belum resmi bertanda TODO-VERIFIKASI', () => {
  assert.equal(getSemesterCurriculum(5).isPkl, true);
  assert.equal(getSemesterCurriculum(6).isLaporanAkhir, true);
  assert.ok(getProgramTotalSks() >= 90);

  const todos = listTodoVerifikasi();
  assert.ok(todos.length > 0, 'Entri di luar Semester 3 harus bertanda TODO-VERIFIKASI');
  for (const t of todos) {
    assert.notEqual(t.semester, 3, 'Semester 3 eksisting tidak boleh bertanda TODO-VERIFIKASI');
    assert.ok(t.kode.startsWith('TODO-VERIFIKASI'));
  }
});
