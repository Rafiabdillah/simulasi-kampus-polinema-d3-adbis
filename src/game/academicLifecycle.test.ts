import test from 'node:test';
import assert from 'node:assert/strict';
import * as rules from './rules.ts';
import type { CourseRef, SaveState } from './rules.ts';

const COURSES: CourseRef[] = [
  { id: 'eng', sks: 2, name: 'English for Business Writing' },
  { id: 'tax', sks: 2, name: 'Perpajakan' },
  { id: 'rit', sks: 2, name: 'Manajemen Ritel' },
];

function makeSave(semNo = 1): SaveState {
  const sem = rules.semDefault();
  sem.no = semNo;
  return {
    name: 'Tester',
    nim: '2431010001',
    scores: {},
    best: {},
    attempts: {},
    final: {},
    sem,
    capstoneDone: false,
  };
}

test('Fase 1.1: Nilai minimum per ujian UTS dan UAS (EXAM_MIN_PCT = 40)', () => {
  const R = rules as Record<string, any>;
  assert.equal(R.EXAM_MIN_PCT, 40, 'Harus memiliki konstanta bernama EXAM_MIN_PCT = 40');

  const st = makeSave(3);
  st.sem.krs = ['eng'];
  st.sem.week = rules.SEM_WEEKS;
  st.sem.att.eng = { hadir: 16, total: 16 };
  // Nilai berbobot: 100*0.1 + 100*0.2 + 100*0.15 + 100*0.2 + 10*0.25 + 100*0.1 = 77.5 (>= 60),
  // TETAPI UAS hanya 10/100 (< 40) sehingga WAJIB GAGAL.
  st.sem.comp.eng = { tugas: 100, kuis: 100, uts: 100, uas: 10, proyek: 100 };
  const fs = rules.finalScore(st.sem, 'eng');
  assert.ok(fs !== null && fs >= rules.PASS_MIN_PCT);
  assert.equal(R.isCoursePassed(st.sem, 'eng'), false, 'UAS 10/100 harus gagal walau nilai akhir >= 60');
  assert.equal(rules.remedialBlock(st.sem, 'eng'), '', 'Remedial UAS harus terbuka jika UAS < EXAM_MIN_PCT');

  assert.equal(rules.closeSemester(st, COURSES), '');
  assert.equal(st.final.eng, undefined, 'Matkul dengan UAS 10/100 tidak boleh tercatat lulus');
  assert.ok(st.sem.retake.includes('eng'), 'Matkul dengan UAS 10/100 harus masuk daftar wajib mengulang');
});

test('Fase 1.1b: Kuis latihan (best) tidak dihitung lulus resmi dan tidak menggantikan komponen kosong di closeSemester', () => {
  const R = rules as Record<string, any>;
  assert.equal(typeof R.officialGradeOf, 'function', 'Harus mengekspor officialGradeOf');

  const st = makeSave(1);
  st.best.eng = 5; // kuis latihan sempurna
  st.scores.eng = 3;
  assert.equal(R.officialGradeOf(st, 'eng'), null, 'Kuis latihan tidak boleh dihitung sebagai nilai resmi');

  st.sem.krs = ['eng'];
  st.sem.week = rules.SEM_WEEKS;
  st.sem.att.eng = { hadir: 16, total: 16 };
  // Komponen tugas/uts/uas/proyek belum lengkap -> finalScore null
  assert.equal(rules.finalScore(st.sem, 'eng'), null);
  assert.equal(rules.closeSemester(st, COURSES), '');
  assert.equal(st.final.eng, undefined, 'closeSemester tidak boleh memakai kuis latihan sebagai nilai pengganti');
  assert.ok(st.sem.retake.includes('eng'), 'Komponen tidak lengkap harus gagal dan wajib mengulang');
});

test('Fase 1.2: Matkul wajib mengulang otomatis masuk KRS semester berikutnya dan terkunci', () => {
  const R = rules as Record<string, any>;
  const st = makeSave(1);
  st.sem.krs = ['eng', 'tax'];
  st.sem.week = rules.SEM_WEEKS;
  st.sem.att.eng = { hadir: 16, total: 16 };
  st.sem.att.tax = { hadir: 16, total: 16 };
  // eng gagal, tax lulus
  st.sem.comp.eng = { tugas: 30, kuis: 30, uts: 30, uas: 30, proyek: 30 };
  st.sem.comp.tax = { tugas: 85, kuis: 85, uts: 85, uas: 85, proyek: 85 };

  assert.equal(rules.closeSemester(st, COURSES), '');
  assert.deepEqual(st.sem.retake, ['eng']);
  assert.ok(st.sem.krs.includes('eng'), 'Matkul gagal harus otomatis masuk KRS semester berikutnya');
  assert.equal(typeof R.krsRemoveBlock, 'function', 'Harus mengekspor krsRemoveBlock');
  assert.match(R.krsRemoveBlock(st.sem, 'eng'), /wajib mengulang/i, 'Matkul wajib mengulang tidak boleh dihapus');
  assert.equal(R.krsRemoveBlock(st.sem, 'tax'), '');
});

test('Fase 1.3: Presensi Minggu 16 ikut dihitung dan butuh sesi kelas (bukan sekadar masuk ruangan)', () => {
  const R = rules as Record<string, any>;
  assert.equal(typeof R.attendClassSession, 'function', 'Harus mengekspor attendClassSession');
  assert.equal(typeof R.recordWeekAttendance, 'function', 'Harus mengekspor recordWeekAttendance');

  const sem = rules.semDefault();
  sem.krs = ['eng'];
  sem.week = 15;
  sem.attRecordedWeek = 14;
  // Belum mengikuti sesi kelas minggu 15
  rules.advanceWeek(sem);
  assert.equal(sem.week, 16);
  assert.equal(sem.att.eng?.total, 1);
  assert.equal(sem.att.eng?.hadir, 0);

  // Ikuti sesi kelas minggu 16
  assert.equal(R.attendClassSession(sem, 'eng'), '');
  // Tutup semester harus mencatat Minggu 16 juga
  const st = makeSave(1);
  st.sem = sem;
  assert.equal(rules.closeSemester(st, COURSES), '');
  assert.equal(st.sem.history.length, 1);
  assert.equal(sem.att.eng?.total, 2, 'Minggu 16 wajib ikut dihitung dalam total pertemuan');
  assert.equal(sem.att.eng?.hadir, 1, 'Sesi kelas Minggu 16 yang diikuti wajib tercatat hadir');

  // Memanggil recordWeekAttendance dua kali untuk minggu sama tidak boleh menggandakan
  R.recordWeekAttendance(sem, 16);
  assert.equal(sem.att.eng?.total, 2);
});

test('Fase 1.4: Energi berkurang saat hadir kelas dan mengerjakan tugas (namun seimbang)', () => {
  const R = rules as Record<string, any>;
  assert.ok(R.CLASS_ENERGY_COST > 0 && R.CLASS_ENERGY_COST <= 15, 'CLASS_ENERGY_COST harus positif dan seimbang');
  assert.ok(R.ASSIGNMENT_ENERGY_COST > 0 && R.ASSIGNMENT_ENERGY_COST <= 15, 'ASSIGNMENT_ENERGY_COST harus positif dan seimbang');

  const sem = rules.semDefault();
  sem.krs = ['eng'];
  sem.energy = 100;
  assert.equal(R.attendClassSession(sem, 'eng'), '');
  assert.equal(sem.energy, 100 - R.CLASS_ENERGY_COST);
  // Panggilan ulang di minggu yang sama tidak memotong energi lagi
  assert.equal(R.attendClassSession(sem, 'eng'), '');
  assert.equal(sem.energy, 100 - R.CLASS_ENERGY_COST);

  const afterClass = sem.energy;
  assert.equal(rules.submitWork(sem, 'eng', 'tugas1', 80), '');
  assert.equal(sem.energy, afterClass - R.ASSIGNMENT_ENERGY_COST);

  // Energi kurang -> ditolak dengan pesan Bahasa Indonesia yang jelas
  sem.energy = 2;
  assert.match(rules.submitWork(sem, 'eng', 'tugas2', 80), /energi/i);
  sem.week = 2;
  assert.match(R.attendClassSession(sem, 'eng'), /energi/i);
});

test('Fase 1.5: Game baru mulai dari Semester 1 (bukan hardcoded Semester 3)', () => {
  const sem = rules.semDefault();
  assert.equal(sem.no, 1, 'semDefault().no harus 1, bukan hardcoded 3');
});

test('Fase 3: IPK kumulatif, batas SKS, PKL & Laporan Akhir mengunci Sidang, dan variasi akhir cerita', () => {
  const R = rules as Record<string, any>;
  assert.equal(rules.SCHEMA_V, 5, 'SCHEMA_V harus naik ke 5');

  const st = makeSave(1);
  // Belum selesai 6 semester & PKL -> Sidang dan Wisuda terkunci
  assert.equal(R.canEnterCapstone(st).allowed, false);
  assert.equal(R.canEnterGraduation(st).allowed, false);

  // Simulasikan lulus 6 semester dengan nilai A (IPK 4.00)
  for (let s = 1; s <= 6; s++) {
    st.sem.no = s;
    st.sem.krs = ['eng'];
    st.sem.week = rules.SEM_WEEKS;
    st.sem.att.eng = { hadir: 16, total: 16 };
    st.sem.comp.eng = { tugas: 95, kuis: 95, uts: 95, uas: 95, proyek: 95 };
    assert.equal(rules.closeSemester(st, COURSES), '');
  }
  assert.equal(st.sem.history.length, 6);
  const ipkInfo = R.cumulativeIpk(st);
  assert.equal(ipkInfo.completedSemesters, 6);
  assert.equal(ipkInfo.ipk, 4.0);
  assert.equal(R.lowIpkWarning(1.75, true).length > 0, true);
  assert.equal(R.lowIpkWarning(3.2, true), '');

  // Walau sudah 6 semester, Sidang tetap terkunci sebelum PKL & Laporan Akhir selesai
  assert.equal(R.canEnterCapstone(st).allowed, false);
  assert.equal(R.submitLaporanAkhir(st.sem, 'Analisis Digital UMKM'), 'Selesaikan PKL/Magang terlebih dahulu sebelum mengajukan Laporan Akhir.');

  assert.equal(R.completePkl(st.sem, 'PT Maju Bersama Malang'), '');
  assert.equal(R.canEnterCapstone(st).allowed, false, 'Masih terkunci sebelum Laporan Akhir');

  assert.equal(R.submitLaporanAkhir(st.sem, 'Optimalisasi Administrasi Penjualan UMKM Malang'), '');
  assert.equal(R.canEnterCapstone(st).allowed, true, 'Terbuka setelah 6 semester + PKL + Laporan Akhir selesai');
  assert.equal(R.canEnterGraduation(st).allowed, false, 'Wisuda tetap terkunci sebelum lulus Sidang');

  st.capstoneDone = true;
  assert.equal(R.canEnterGraduation(st).allowed, true);
  assert.equal(R.computeGraduationEnding(st).id, 'cumlaude');

  // IPK cukup tapi < 3.5 -> lulus tepat waktu
  st.sem.history[0].ips = 3.0;
  st.sem.history[0].grades.eng = { l: 'B', pts: 3.0, sks: 2 };
  st.sem.history[1].grades.eng = { l: 'B', pts: 3.0, sks: 2 };
  st.sem.history[2].grades.eng = { l: 'B', pts: 3.0, sks: 2 };
  st.sem.history[3].grades.eng = { l: 'B', pts: 3.0, sks: 2 };
  assert.equal(R.computeGraduationEnding(st).id, 'tepat_waktu');

  // > 6 semester -> lulus terlambat
  st.sem.history.push({ no: 7, ips: 3.2, grades: { eng: { l: 'B', pts: 3.0, sks: 2 } } });
  assert.equal(R.computeGraduationEnding(st).id, 'terlambat');
});

test('Fase 3.14: Migrasi save lama v4 (Semester 3) ke SCHEMA_V 5 lewat sanitizeImport tanpa error', () => {
  const legacyV4 = {
    app: 'kampus-quest',
    v: 4,
    data: {
      name: 'Budi Lama',
      nim: '2431999',
      scores: { eng: 3 },
      best: { eng: 5 },
      final: { eng: 92 },
      sem: {
        week: 8,
        energy: 75,
        money: 250000,
        krs: ['eng', 'tax'],
        history: [{ no: 3, ips: 3.5, grades: { eng: { l: 'A', pts: 4, sks: 2 } } }],
      },
    },
  };
  const res = rules.sanitizeImport(legacyV4, ['eng', 'tax']);
  assert.equal(res.error, undefined, 'Save v4 harus diterima dan dimigrasikan tanpa error');
  assert.ok(res.state);
  assert.equal(res.state!.sem.no, 3, 'Nomor semester save v4 (3) harus tetap dipertahankan');
  assert.equal(res.state!.sem.week, 8);
  assert.equal(res.state!.final.eng, 92);
  assert.equal((res.state!.sem as any).pklDone, false);
  assert.equal((res.state!.sem as any).laporanAkhirDone, false);
});
