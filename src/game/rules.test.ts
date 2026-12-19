import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {
  WORLD_REGIONS,
  VEHICLE_DEFS,
  SHOP_ITEMS,
  ZOO_ANIMALS,
  SIDE_QUESTS,
  defaultWorldEconomy,
  buyShopItem,
  useShopItem,
  feedZooAnimal,
  generatePasarMalamCase,
  generateRoadsideEncounter,
  getWeatherFromSeed,
  getNpcRoutineText,
  HERO_AVATAR_PRESETS,
  getHeroAvatarPreset,
} from './openWorldData.ts';
import {
  COURSE_PEDAGOGY,
  evaluateHandsOnAnswer,
  diagnoseDrillChoice,
  recordSrsReview,
  getDueReviewQueue,
} from './curriculum.ts';
import { BGM_PATTERNS, VOICE_PROFILES, OpenWorldAudioEngine } from './audioSystem.ts';
import {
  BENCH_REST_ENERGY,
  BENCH_REST_MAX_WEEK,
  ENERGY_MAX,
  FOOD_ENERGY,
  FOOD_PRICE,
  KOMPEN_COST_ENERGY,
  KOPI_ENERGY,
  KOPI_PRICE,
  LAB_BONUS,
  LAB_COST,
  LAB_KINDS,
  LAB_MAX_WEEK,
  PASS_MIN_PCT,
  PRINT_BONUS,
  PRINT_PRICE,
  SEM_WEEKS,
  UTS_WEEK,
  UAS_WEEK,
  advanceWeek,
  advisorAdvice,
  attendancePct,
  benchRest,
  buyKopi,
  buyPrintService,
  canTakeUas,
  closeSemester,
  doKompen,
  doMagang,
  eatFood,
  evaluateAchievements,
  evaluateExcelFormula,
  examEligibility,
  finalScore,
  gradeFromCorrect,
  gradeFromPct,
  groupBonus,
  makeLiveExcelChallenge,
  pickKompenTask,
  ACHIEVEMENT_DEFS,
  groupFinish,
  groupHelp,
  himaJoin,
  krsAddBlock,
  labAnswer,
  makeLabQuestion,
  makeSubjectLabQuestion,
  parseNum,
  printBonus,
  readBonus,
  readModule,
  remedialBlock,
  resolveBoxCollision,
  resolveCircleCollision,
  sameAnswer,
  sanitizeImport,
  semDefault,
  COMPONENT_WEIGHTS,
  GRADE_SCALE,
  QUESTIONS_PER_EXAM,
  sksLimit,
  startRemedial,
  submitWork,
  takeFullKrsPackage,
  type CourseRef,
  type SaveState,
} from './rules.ts';
import { CASE_BANK, COURSE_LABELS, evaluateCaseAnswer } from '../server/cases.ts';
import { RoomManager, sanitizeAvatar } from '../server/rooms.ts';

const SAMPLE_COURSES: CourseRef[] = [
  { id: 'eng', sks: 2, name: 'English' },
  { id: 'tax', sks: 2, name: 'Perpajakan' },
  { id: 'rit', sks: 2, name: 'Ritel' },
];

test('grade scales, SKS limits, and answer parsers', () => {
  assert.equal(gradeFromPct(90).l, 'A');
  assert.equal(gradeFromPct(80).l, 'B+');
  assert.equal(gradeFromPct(60).l, 'C');
  assert.equal(gradeFromPct(59.9).l, 'D');
  assert.equal(gradeFromCorrect(5).l, 'A');
  assert.equal(gradeFromCorrect(3).l, 'C');

  assert.equal(sksLimit(3.5), 24);
  assert.equal(sksLimit(2.7), 21);
  assert.equal(sksLimit(2.1), 18);
  assert.equal(sksLimit(1.5), 15);

  assert.equal(parseNum('Rp165.000,-'), 165000);
  assert.equal(parseNum('165.000,00 rupiah'), 165000);
  assert.equal(sameAnswer('Rp6.000.000', '6000000'), true);
  assert.equal(sameAnswer('Yours faithfully,', 'yours faithfully'), true);
});

test('KRS package, examEligibility gating, attendance & deadlines', () => {
  const sem = semDefault();
  assert.equal(examEligibility(sem, 'eng').allowed, false);

  const pkg = takeFullKrsPackage(sem, SAMPLE_COURSES, 24, []);
  assert.equal(pkg.added, 3);
  assert.equal(krsAddBlock(sem, SAMPLE_COURSES, 'eng', 24, []), 'Sudah ada di KRS.');

  // Before UTS_WEEK (week 1..7), official exam is locked
  assert.equal(examEligibility(sem, 'eng').allowed, false);

  // At UTS_WEEK (8), UTS is allowed once
  sem.week = UTS_WEEK;
  assert.deepEqual(examEligibility(sem, 'eng'), { allowed: true, slot: 'uts', reason: '' });
  sem.comp.eng = { kuis: 80, uts: 85 };
  assert.equal(examEligibility(sem, 'eng').allowed, false);

  // At UAS_WEEK (16), requires >= 75% attendance
  sem.week = UAS_WEEK;
  sem.att.eng = { hadir: 10, total: 16 };
  assert.equal(examEligibility(sem, 'eng').allowed, false);
  assert.equal(doKompen(sem, 'eng'), '');
  assert.equal(doKompen(sem, 'eng'), '');
  assert.equal(attendancePct(sem, 'eng'), 0.75);
  assert.equal(canTakeUas(sem, 'eng'), true);
  assert.deepEqual(examEligibility(sem, 'eng'), { allowed: true, slot: 'uas', reason: '' });

  sem.comp.eng.uas = 90;
  assert.equal(submitWork(sem, 'eng', 'tugas1', 80, 5), '');
  assert.equal(submitWork(sem, 'eng', 'tugas2', 80), ''); // 4 weeks late -> -80 -> 0
  assert.equal(submitWork(sem, 'eng', 'proyek', 90), '');

  const fsScore = finalScore(sem, 'eng');
  assert.ok(fsScore !== null && fsScore >= PASS_MIN_PCT);
});

test('remedial allows 1 retry and clears UAS', () => {
  const sem = semDefault();
  sem.krs.push('eng');
  sem.att.eng = { hadir: 12, total: 16 };
  sem.comp.eng = { tugas: 40, kuis: 40, uts: 40, uas: 40, proyek: 40 };
  assert.equal(remedialBlock(sem, 'eng'), '');
  assert.equal(startRemedial(sem, 'eng'), '');
  assert.equal(sem.comp.eng.uas, undefined);
  sem.comp.eng.uas = 50;
  assert.match(remedialBlock(sem, 'eng'), /sudah dipakai/);
});

test('benchRest restores +10 energy for Rp0 up to 2x per week and resets next week', () => {
  const sem = semDefault();
  assert.match(benchRest(sem), /penuh/);

  sem.energy = 70;
  const startMoney = sem.money;
  assert.equal(benchRest(sem), '');
  assert.equal(sem.energy, 70 + BENCH_REST_ENERGY);
  assert.equal(sem.money, startMoney);
  assert.equal(benchRest(sem), '');
  assert.equal(sem.energy, 70 + BENCH_REST_ENERGY * 2);
  assert.equal(BENCH_REST_MAX_WEEK, 2);
  assert.match(benchRest(sem), /habis/);

  advanceWeek(sem);
  sem.energy = 60;
  assert.equal(benchRest(sem), '');
  assert.equal(sem.energy, 70);
});

test('makeLabQuestion produces >= 6 distinct valid spreadsheet variations & enforces LAB_MAX_WEEK cap', () => {
  assert.ok(LAB_KINDS.length >= 6);
  const sem = semDefault();
  sem.krs.push('eng');

  let seed = 13;
  const detRnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  for (const kind of LAB_KINDS) {
    sem.week++;
    const q = makeLabQuestion(detRnd, kind);
    assert.equal(q.kind, kind);
    assert.ok(q.rows.length >= 2);
    assert.ok(Number.isFinite(q.answer) && q.answer > 0);
    assert.equal(Number.isInteger(q.answer), true, `Expected integer answer for ${kind}, got ${q.answer}`);

    sem.energy = ENERGY_MAX;
    const prevKuis = sem.comp.eng?.kuis || 0;
    const okRes = labAnswer(sem, 'eng', q, String(q.answer));
    assert.equal(okRes.ok, true);
    assert.equal(sem.energy, ENERGY_MAX - LAB_COST);
    assert.equal(sem.comp.eng.kuis, Math.min(100, prevKuis + LAB_BONUS));

    const badRes = labAnswer(sem, 'eng', q, String(q.answer + 123));
    assert.equal(badRes.ok, false);
  }

  // Verify LAB_MAX_WEEK cap prevents infinite kuis grinding in the same week
  sem.week++;
  sem.comp.eng.kuis = 0;
  sem.energy = 100;
  const q1 = makeLabQuestion(detRnd, 'sum');
  for (let i = 0; i < LAB_MAX_WEEK; i++) {
    assert.equal(labAnswer(sem, 'eng', q1, String(q1.answer)).ok, true);
  }
  assert.equal(sem.comp.eng.kuis, LAB_BONUS * LAB_MAX_WEEK);
  const capped = labAnswer(sem, 'eng', q1, String(q1.answer));
  assert.equal(capped.ok, true);
  assert.match(capped.msg, /sudah penuh/);
  assert.equal(sem.comp.eng.kuis, LAB_BONUS * LAB_MAX_WEEK);
});

test('facilities, koperasi, kompen, org life, closeSemester & collision resolver', () => {
  const sem = semDefault();
  sem.krs.push('eng');
  sem.energy = 20;
  assert.equal(eatFood(sem), '');
  assert.equal(sem.energy, 20 + FOOD_ENERGY);
  assert.equal(sem.money, 300000 - FOOD_PRICE);

  assert.equal(buyKopi(sem), '');
  assert.equal(sem.energy, 20 + FOOD_ENERGY + KOPI_ENERGY);
  assert.equal(sem.money, 300000 - FOOD_PRICE - KOPI_PRICE);

  assert.equal(buyPrintService(sem, 'eng'), '');
  assert.equal(printBonus(sem, 'eng'), PRINT_BONUS);
  assert.equal(sem.money, 300000 - FOOD_PRICE - KOPI_PRICE - PRINT_PRICE);

  assert.equal(readModule(sem, 'eng'), '');
  assert.equal(readBonus(sem, 'eng'), 5);

  assert.equal(himaJoin(sem), '');
  assert.match(himaJoin(sem), /sudah diikuti/);
  assert.equal(doMagang(sem), '');

  sem.att.eng = { hadir: 10, total: 16 };
  sem.energy = 50;
  assert.equal(doKompen(sem, 'eng'), '');
  assert.equal(sem.att.eng.hadir, 11);
  assert.equal(sem.energy, 50 - KOMPEN_COST_ENERGY);

  sem.comp.eng = { kuis: 80, tugas: 80, uts: 80, uas: 85, proyek: 80 };
  assert.equal(groupHelp(sem, 'eng'), '');
  assert.equal(groupFinish(sem, 'eng'), '');
  assert.ok(groupBonus(sem, 'eng') > 0);

  sem.week = SEM_WEEKS;
  sem.att.eng = { hadir: 14, total: 16 };
  const save: SaveState = {
    name: 'Rina',
    nim: '2431',
    scores: {},
    best: {},
    attempts: {},
    final: {},
    sem,
    capstoneDone: false,
  };
  assert.equal(closeSemester(save, SAMPLE_COURSES), '');
  assert.equal(save.sem.no, 4);
  assert.equal(save.sem.history.length, 1);
  assert.equal(save.sem.history[0].grades.eng.l, 'B+');
  assert.ok(save.final.eng >= PASS_MIN_PCT);
  assert.ok(advisorAdvice(save.sem, SAMPLE_COURSES).length >= 1);

  const pushed = resolveCircleCollision(0, 10.6, [{ x: 0, z: 10.6, r: 1.0 }], 0.5);
  assert.ok(Math.hypot(pushed.x - 0, pushed.z - 10.6) >= 1.49);

  const boxPushed = resolveBoxCollision(10, 4.2, [{ x: 10, z: 0, hw: 4, hd: 4 }], 0.5);
  assert.ok(boxPushed.z >= 4.49, 'Should push player cleanly out of rectangular building box');
  const boxInside = resolveBoxCollision(13.8, 0, [{ x: 10, z: 0, hw: 4, hd: 4 }], 0.5);
  assert.ok(boxInside.x >= 14.49, 'Should push player out along nearest edge when inside box');
});

test('sanitizeImport clamps untrusted fields and preserves history grades', () => {
  const res = sanitizeImport(
    {
      app: 'kampus-quest',
      v: 4,
      data: {
        name: 'A'.repeat(100),
        nim: '123\u0007',
        best: { eng: 99, bogus: 5 },
        sem: {
          week: 99,
          energy: -10,
          benchRestWeek: 2,
          benchRestCount: 99,
          labWeek: 3,
          labCount: 99,
          krs: ['eng', 'eng', 'bogus'],
          history: [{ no: 3, ips: 3.5, grades: { eng: { l: 'A', pts: 4, sks: 2 }, bogus: { l: 'Z', pts: 9, sks: 2 } } }],
        },
      },
    },
    ['eng', 'tax'],
  );
  assert.ok(res.state);
  assert.equal(res.state!.name.length, 60);
  assert.equal(res.state!.nim, '123');
  assert.equal(res.state!.best.eng, 5);
  assert.equal(res.state!.best.bogus, undefined);
  assert.equal(res.state!.sem.week, SEM_WEEKS);
  assert.equal(res.state!.sem.energy, 0);
  assert.equal(res.state!.sem.benchRestCount, BENCH_REST_MAX_WEEK);
  assert.equal(res.state!.sem.labCount, LAB_MAX_WEEK);
  assert.deepEqual(res.state!.sem.krs, ['eng']);
  assert.equal(res.state!.sem.history[0].grades.eng.l, 'A');
  assert.equal(res.state!.sem.history[0].grades.bogus, undefined);
});

test('makeSubjectLabQuestion generates tailored drills for all 12 Polinema courses', () => {
  const courseIds = ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit'];
  let seed = 7;
  const detRnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (const cid of courseIds) {
    const drill = makeSubjectLabQuestion(cid, detRnd);
    assert.equal(drill.courseId, cid);
    assert.ok(drill.title.length > 6);
    assert.ok(drill.prompt.length > 10);
    assert.ok(Number.isFinite(drill.answer) && drill.answer >= 0);
    assert.equal(sameAnswer(String(drill.answer), String(drill.answer)), true);
  }
});

test('CASE_BANK and evaluateCaseAnswer cover all 12 courses + capstone cleanly', () => {
  const keys = Object.keys(COURSE_LABELS);
  assert.equal(keys.length, 13);
  for (const k of keys) {
    const bank = CASE_BANK[k];
    assert.ok(Array.isArray(bank) && bank.length >= 5, `CASE_BANK[${k}] must have >=5 real cases`);
    for (const q of bank) {
      assert.ok(q.q.length > 12);
      assert.ok(q.e.length > 10);
      if (q.type === 'mc') {
        assert.equal(evaluateCaseAnswer(q, q.a).correct, true);
        assert.equal(evaluateCaseAnswer(q, ((q.a ?? 0) + 1) % 4).correct, false);
      } else if (q.type === 'input') {
        assert.equal(evaluateCaseAnswer(q, q.accept?.[0]).correct, true);
        assert.equal(evaluateCaseAnswer(q, 'jawaban_ngawur_999').correct, false);
      } else if (q.type === 'order') {
        const rightOrder = (q.items || []).map((_, idx) => idx);
        assert.equal(evaluateCaseAnswer(q, rightOrder).correct, true);
        assert.equal(evaluateCaseAnswer(q, rightOrder.slice().reverse()).correct, false);
      }
    }
  }
});

test('RoomManager supports >2 players via room code, host transfer, chat & arena scoring without token leaks', () => {
  const mgr = new RoomManager(10);
  const t0 = 1_700_000_000_000;
  const { room, player: p1 } = mgr.createRoom(
    { name: 'Rina <script>', nim: '243101', courseId: 'tax', roundCount: 4, roundSec: 30 },
    t0,
  );
  assert.ok(room.code.length === 6);
  assert.equal(p1.isHost, true);
  assert.equal(p1.name.includes('<'), false, 'Sanitizes angle brackets from player name');

  const j2 = mgr.joinRoom(room.code.toLowerCase(), { name: 'Budi', nim: '243102' }, t0 + 100);
  const j3 = mgr.joinRoom(room.code, { name: 'Sari', nim: '243103' }, t0 + 200);
  const j4 = mgr.joinRoom(room.code, { name: 'Dimas', nim: '243104' }, t0 + 300);
  assert.equal(j2.ok && j3.ok && j4.ok, true);
  if (!j2.ok || !j3.ok || !j4.ok) return;

  assert.equal(room.players.size, 4);
  const snapLobby = mgr.toPublicSnapshot(room);
  assert.equal(snapLobby.players.length, 4);
  assert.equal((snapLobby.players[0] as unknown as Record<string, unknown>).token, undefined, 'Never leak player token in snapshot');

  // Rejoin preserves identity
  const rej = mgr.joinRoom(room.code, { playerId: j2.player.id, token: j2.player.token }, t0 + 400);
  assert.equal(rej.ok, true);
  if (rej.ok) assert.equal(rej.rejoined, true);

  // Sanitized chat + position clamp
  const chat = mgr.addChat(room.code, j3.player.id, '  Halo   <b>tim!</b>  ', 'chat', t0 + 500);
  assert.ok(chat && !chat.text.includes('<'));
  const pos = mgr.updatePosition(room.code, j3.player.id, { x: 999, z: -999, face: 1.5, zone: 'Gedung AA' }, t0 + 600);
  assert.ok(pos && pos.x <= 320 && pos.z >= -310);

  // Non-host cannot configure or start
  assert.equal(mgr.updateConfig(room.code, j2.player.id, { courseId: 'mkt' }).ok, false);
  assert.equal(mgr.startArena(room.code, j2.player.id).ok, false);

  // Host configures and starts arena
  assert.equal(mgr.updateConfig(room.code, p1.id, { courseId: 'tax', roundCount: 3, roundSec: 30 }).ok, true);
  assert.equal(mgr.startArena(room.code, p1.id, t0 + 1000).ok, true);

  const q0 = room.questions[0];
  assert.ok(q0);
  const snapQ = mgr.toPublicSnapshot(room);
  assert.equal(snapQ.phase, 'question');
  assert.equal((snapQ.question as unknown as Record<string, unknown>)?.a, undefined, 'Never leak MC answer before reveal');
  assert.equal((snapQ.question as unknown as Record<string, unknown>)?.accept, undefined, 'Never leak input answer before reveal');

  const correctPayload =
    q0.type === 'mc' ? q0.a : q0.type === 'input' ? q0.accept?.[0] : (q0.items || []).map((_, i) => i);
  const s1 = mgr.submitAnswer(room.code, p1.id, correctPayload, t0 + 2000);
  const s2 = mgr.submitAnswer(room.code, j2.player.id, 'salah_total', t0 + 3000);
  const s3 = mgr.submitAnswer(room.code, j3.player.id, correctPayload, t0 + 8000);
  const s4 = mgr.submitAnswer(room.code, j4.player.id, correctPayload, t0 + 15000);
  assert.equal(s1.ok && s2.ok && s3.ok && s4.ok, true);
  if (s4.ok) assert.equal(s4.allAnswered, true);

  const revealed = mgr.revealCurrentRound(room.code, t0 + 15000);
  assert.ok(revealed && revealed.phase === 'reveal' && revealed.lastReveal);
  assert.ok(p1.score > j3.player.score, 'Faster accurate answer earns higher speed score');
  assert.equal(j2.player.score, 0);

  // Host leave transfers host role cleanly to remaining active player
  const left = mgr.disconnectOrLeave(room.code, p1.id, true, t0 + 16000);
  assert.ok(left.hostTransferredTo !== null);
  assert.equal(room.players.size, 3);

  // New host can kick another player, non-host cannot
  const newHostId = left.hostTransferredTo!;
  const victim = [...room.players.values()].find((pl) => pl.id !== newHostId)!;
  assert.equal(mgr.kickPlayer(room.code, victim.id, newHostId).ok, false);
  const kicked = mgr.kickPlayer(room.code, newHostId, victim.id, t0 + 17000);
  assert.equal(kicked.ok, true);
  assert.equal(room.players.size, 2);

  // Activity sync
  const act = mgr.setActivity(room.code, newHostId, 'Di Arena Mabar', t0 + 18000);
  assert.equal(act?.activity, 'Di Arena Mabar');
});

test('Open-world multiplayer: avatar sync, world pings, proximity high-five & co-op campus quests', () => {
  const av = sanitizeAvatar({ style: 'hijab_navy', bag: 954268, glasses: true });
  assert.deepEqual(av, { style: 'hijab_navy', bag: 954268, glasses: true });
  assert.deepEqual(sanitizeAvatar({ gender: 'female', style: 'wavy', skin: 15845797, bag: 954268, glasses: true }), {
    style: 'wavy',
    bag: 954268,
    glasses: true,
    gender: 'female',
    skin: 15845797,
  });
  for (const st of ['short', 'fade', 'parted', 'wavy', 'ponytail', 'bun', 'hijab_navy', 'hijab_orange', 'hijab_teal']) {
    assert.equal(sanitizeAvatar({ style: st }).style, st);
  }
  assert.deepEqual(sanitizeAvatar({ style: 'invalid', gender: 'other', skin: -1, bag: -5, glasses: 0 }), {
    style: 'short',
    bag: 0xf97316,
    glasses: false,
  });

  const mgr = new RoomManager(10);
  const t0 = 1_700_000_000_000;
  const { room, player: host } = mgr.createRoom(
    { name: 'Rina', nim: '243101', avatar: { style: 'hijab_orange', bag: 954268, glasses: true } },
    t0,
    () => 0.25,
  );
  assert.ok(room.worldQuest, 'Room should auto-spawn an open-world campus quest');
  assert.equal(host.avatar.style, 'hijab_orange');

  const j2 = mgr.joinRoom(room.code, { name: 'Budi', avatar: { style: 'short', bag: 1973563, glasses: false } }, t0 + 100);
  assert.equal(j2.ok, true);
  if (!j2.ok) return;

  // Snapshot must expose avatar & worldQuest without leaking answers
  const snap0 = mgr.toPublicSnapshot(room, t0 + 150);
  assert.equal(snap0.players.find((x) => x.id === host.id)?.avatar.glasses, true);
  assert.ok(snap0.worldQuest);
  assert.equal((snap0.worldQuest?.question as unknown as Record<string, unknown>)?.a, undefined);
  assert.equal((snap0.worldQuest?.question as unknown as Record<string, unknown>)?.accept, undefined);

  // Avatar update
  mgr.setAvatar(room.code, j2.player.id, { style: 'bun', bag: 16498468, glasses: true }, t0 + 200);
  assert.equal(j2.player.avatar.style, 'bun');

  // Proximity interaction (+10 score once within 15s cooldown)
  const hf1 = mgr.interactPlayer(room.code, host.id, j2.player.id, 'highfive', t0 + 300);
  assert.equal(hf1.ok, true);
  if (hf1.ok) assert.equal(hf1.bonus, 10);
  assert.equal(host.score, 10);
  assert.equal(j2.player.score, 10);

  const hf2 = mgr.interactPlayer(room.code, host.id, j2.player.id, 'highfive', t0 + 1000);
  assert.equal(hf2.ok, true);
  if (hf2.ok) assert.equal(hf2.bonus, 0);

  // World ping clamped to expanded open-world boundaries and pruned after expiry
  const pg = mgr.addWorldPing(room.code, host.id, { x: 999, z: -999, zone: 'Bundaran Plaza', label: 'Kumpul!' }, t0 + 2000);
  assert.equal(pg.ok, true);
  if (pg.ok) {
    assert.ok(pg.ping.x <= 320 && pg.ping.z >= -310);
  }
  mgr.updatePosition(room.code, host.id, { x: -185, z: 165, vehicle: 'scooter' }, t0 + 2100);
  assert.equal(host.vehicle, 'scooter');
  assert.equal(host.x, -185);
  assert.equal(host.z, 165);
  assert.equal(mgr.toPublicSnapshot(room, t0 + 2500).pings.length, 1);
  assert.equal(mgr.toPublicSnapshot(room, t0 + 100_000).pings.length, 0);

  // Open-world quest answer (both players solve co-op)
  const qst = room.worldQuest!;
  const rightAns =
    qst.question.type === 'mc'
      ? qst.question.a
      : qst.question.type === 'input'
        ? qst.question.accept?.[0]
        : (qst.question.items || []).map((_, i) => i);

  const a1 = mgr.answerWorldQuest(room.code, host.id, rightAns, t0 + 3000);
  assert.equal(a1.ok, true);
  if (a1.ok) {
    assert.equal(a1.correct, true);
    assert.equal(a1.gain, 80);
    assert.equal(a1.questCompleted, false);
  }

  const a2 = mgr.answerWorldQuest(room.code, j2.player.id, rightAns, t0 + 4000);
  assert.equal(a2.ok, true);
  if (a2.ok) {
    assert.equal(a2.correct, true);
    assert.equal(a2.gain, 100);
    assert.equal(a2.questCompleted, true);
  }

  // Non-host cannot spawn next world quest; host can
  assert.equal(mgr.spawnWorldQuest(room.code, j2.player.id, t0 + 5000).ok, false);
  const prevLandmark = room.worldQuest!.landmark;
  const nextQ = mgr.spawnWorldQuest(room.code, host.id, t0 + 5100, () => 0.65);
  assert.equal(nextQ.ok, true);
  assert.notEqual(room.worldQuest!.landmark, prevLandmark);
  assert.equal(mgr.toPublicSnapshot(room, t0 + 5150).worldQuestCount, 1);
});

test('Open-world multiplayer: enterable building sync, indoor bounds, 3D emotes, building pings & 1v1 case duel', () => {
  const mgr = new RoomManager(10);
  const t0 = 1_700_000_000_000;
  const { room, player: p1 } = mgr.createRoom({ name: 'Rina', nim: '243101' }, t0, () => 0.25);
  const j2 = mgr.joinRoom(room.code, { name: 'Budi', nim: '243102' }, t0 + 50);
  assert.equal(j2.ok, true);
  if (!j2.ok) return;
  const p2 = j2.player;

  // Building sync & indoor [-980, 980] vs outdoor [-320, 320] position clamping
  const b1 = mgr.setBuilding(room.code, p1.id, 'aa', 'Gedung AA (Rektorat)', t0 + 100);
  assert.equal(b1?.building, 'aa');
  mgr.updatePosition(room.code, p1.id, { x: 640, z: 608, building: 'aa' }, t0 + 120);
  assert.equal(p1.x, 640);
  assert.equal(p1.z, 608);
  mgr.updatePosition(room.code, p1.id, { x: 1200, z: -1200 }, t0 + 140);
  assert.equal(p1.x, 980);
  assert.equal(p1.z, -980);

  // Course room building ID, unsafe character stripping, and returning outdoors ('')
  mgr.setBuilding(room.code, p1.id, 'course:tax', 'Ruang Pajak', t0 + 150);
  assert.equal(p1.building, 'course:tax');
  mgr.setBuilding(room.code, p1.id, 'bad<script>', 'Luar', t0 + 160);
  assert.equal(p1.building, 'badscript');
  mgr.setBuilding(room.code, p1.id, '', 'Luar', t0 + 165);
  assert.equal(p1.building, '');
  mgr.updatePosition(room.code, p1.id, { x: 420, z: 420 }, t0 + 170);
  assert.equal(p1.x, 320);
  assert.equal(p1.z, 320);

  // Building-aware world ping
  mgr.setBuilding(room.code, p1.id, 'kantin', 'Kantin & Kopma', t0 + 180);
  const indoorPing = mgr.addWorldPing(room.code, p1.id, { x: 300, z: 300, zone: 'Kantin', label: 'Ngopi yuk' }, t0 + 190);
  assert.equal(indoorPing.ok, true);
  if (indoorPing.ok) {
    assert.equal(indoorPing.ping.building, 'kantin');
    assert.equal(indoorPing.ping.x, 300);
  }

  // Emotes appear in snapshot within 3500ms window and expire afterwards
  const em = mgr.triggerEmote(room.code, p2.id, 'dance', t0 + 200);
  assert.equal(em.ok, true);
  assert.equal(mgr.toPublicSnapshot(room, t0 + 1000).players.find((x) => x.id === p2.id)?.emote, 'dance');
  assert.equal(mgr.toPublicSnapshot(room, t0 + 4000).players.find((x) => x.id === p2.id)?.emote, '');

  // 1v1 Quick Case Duel + anti-leak before finish
  const duelRes = mgr.startDuel(room.code, p1.id, p2.id, 'tax', t0 + 5000, () => 0.1);
  assert.equal(duelRes.ok, true);
  if (!duelRes.ok) return;

  const snapDuring = mgr.toPublicSnapshot(room, t0 + 5200);
  assert.ok(snapDuring.activeDuel);
  assert.equal(snapDuring.activeDuel?.finished, false);
  assert.equal(snapDuring.activeDuel?.correctDisplay, undefined, 'Duel must not leak correct answer before finishing');
  assert.equal(snapDuring.activeDuel?.explanation, undefined, 'Duel must not leak explanation before finishing');
  assert.equal((snapDuring.activeDuel?.question as unknown as Record<string, unknown>)?.a, undefined);

  const qd = duelRes.duel.question;
  const rightAns = qd.type === 'mc' ? qd.a : qd.type === 'input' ? qd.accept?.[0] : (qd.items || []).map((_, i) => i);
  const dA1 = mgr.answerDuel(room.code, p1.id, duelRes.duel.id, rightAns, t0 + 6000);
  assert.equal(dA1.ok, true);
  if (dA1.ok) {
    assert.equal(dA1.correct, true);
    assert.equal(dA1.justFinished, false);
  }
  const dA2 = mgr.answerDuel(room.code, p2.id, duelRes.duel.id, 'jawaban_salah', t0 + 7000);
  assert.equal(dA2.ok, true);
  if (dA2.ok) {
    assert.equal(dA2.correct, false);
    assert.equal(dA2.justFinished, true);
  }

  const snapAfter = mgr.toPublicSnapshot(room, t0 + 7500);
  assert.equal(snapAfter.activeDuel?.finished, true);
  assert.equal(snapAfter.activeDuel?.winnerId, p1.id);
  assert.ok(snapAfter.activeDuel?.correctDisplay && snapAfter.activeDuel?.explanation);
  assert.equal(p1.score, 45);
  assert.equal(p2.score, 10);
});

test('RoomManager Mini-Game sync (Basket/Kantin/Ketik) & Co-op Belajar Bareng anti-leak flow', () => {
  const mgr = new RoomManager(10);
  const t0 = 1_700_000_000_000;
  const { room, player: p1 } = mgr.createRoom({ name: 'Rina', nim: '243101' }, t0, () => 0.35);
  const j2 = mgr.joinRoom(room.code, { name: 'Budi', nim: '243102' }, t0 + 50);
  assert.equal(j2.ok, true);
  if (!j2.ok) return;
  const p2 = j2.player;

  // 1v1 Mini-Game launch with shared seed
  const mgStart = mgr.startMiniGame(room.code, p1.id, 'kantin', p2.id, t0 + 100, () => 0.42);
  assert.equal(mgStart.ok, true);
  if (!mgStart.ok) return;
  assert.equal(mgStart.miniGame.kind, 'kantin');
  assert.ok(mgStart.miniGame.seed >= 1);
  assert.equal(Object.keys(mgStart.miniGame.participants).length, 2);

  // Progress updates & auto-finalize when all participants complete
  const pr1 = mgr.submitMiniGameProgress(room.code, p1.id, mgStart.miniGame.id, { score: 140, progress: 100, done: true }, t0 + 1200);
  assert.equal(pr1.ok, true);
  if (pr1.ok) assert.equal(pr1.justFinished, false);

  const pr2 = mgr.submitMiniGameProgress(room.code, p2.id, mgStart.miniGame.id, { score: 95, progress: 100, done: true }, t0 + 1500);
  assert.equal(pr2.ok, true);
  if (pr2.ok) assert.equal(pr2.justFinished, true);

  const snapMg = mgr.toPublicSnapshot(room, t0 + 1600);
  assert.equal(snapMg.activeMiniGame?.finished, true);
  assert.equal(snapMg.activeMiniGame?.winnerId, p1.id);
  assert.equal(p1.score, 45);
  assert.equal(p2.score, 20);

  // Co-op Belajar Bareng session
  const stStart = mgr.startStudySession(room.code, p1.id, 'tax', t0 + 2000, () => 0.2);
  assert.equal(stStart.ok, true);
  if (!stStart.ok) return;

  const snapDuring = mgr.toPublicSnapshot(room, t0 + 2100);
  assert.equal(snapDuring.activeStudy?.phase, 'answer');
  assert.equal(snapDuring.activeStudy?.correctDisplay, undefined, 'Must not leak correct answer before discuss phase');
  assert.equal(snapDuring.activeStudy?.explanation, undefined, 'Must not leak explanation before discuss phase');

  const q0 = stStart.study.questions[0];
  const rightAns = q0.type === 'mc' ? q0.a : q0.type === 'input' ? q0.accept?.[0] : (q0.items || []).map((_, i) => i);
  const sa1 = mgr.answerStudyStep(room.code, p1.id, stStart.study.id, rightAns, t0 + 2200);
  assert.equal(sa1.ok, true);
  assert.equal(stStart.study.phase, 'answer');

  const sa2 = mgr.answerStudyStep(room.code, p2.id, stStart.study.id, rightAns, t0 + 2300);
  assert.equal(sa2.ok, true);
  assert.equal(stStart.study.phase, 'discuss', 'Moves to discuss automatically when all online teammates answer');

  const snapDiscuss = mgr.toPublicSnapshot(room, t0 + 2400);
  assert.ok(snapDiscuss.activeStudy?.correctDisplay && snapDiscuss.activeStudy?.explanation);
  assert.equal(snapDiscuss.activeStudy?.teamScore, 70);

  const nx = mgr.nextStudyStep(room.code, p1.id, stStart.study.id, 'next', t0 + 2500);
  assert.equal(nx.ok, true);
  assert.equal(stStart.study.stepIdx, 1);
  assert.equal(stStart.study.phase, 'answer');
});

test('RoomManager online sitting sync, romantic couple actions, futsal mini-game & avatar options', () => {
  const avFull = sanitizeAvatar({
    gender: 'female',
    style: 'wavy',
    hairColor: 0x3b2219,
    outfit: 'varsity',
    acc: 'ribbon',
    bag: 0xf472b6,
    glasses: false,
  });
  assert.equal(avFull.outfit, 'varsity');
  assert.equal(avFull.acc, 'ribbon');
  assert.equal(avFull.hairColor, 0x3b2219);

  const mgr = new RoomManager(10);
  const t0 = 1_700_000_000_000;
  const { room, player: rina } = mgr.createRoom({ name: 'Rina', nim: '243101' }, t0);
  const j2 = mgr.joinRoom(room.code, { name: 'Budi', nim: '243102' }, t0 + 50);
  assert.equal(j2.ok, true);
  if (!j2.ok) return;
  const budi = j2.player;

  // Sitting sync & auto-stand on significant movement
  mgr.setSitting(room.code, rina.id, true, { x: 20, z: -58, face: 0, activity: 'Duduk di Danau' }, t0 + 100);
  assert.equal(rina.sitting, true);
  assert.equal(mgr.toPublicSnapshot(room, t0 + 110).players.find((p) => p.id === rina.id)?.sitting, true);
  mgr.updatePosition(room.code, rina.id, { x: 22, z: -58 }, t0 + 120);
  assert.equal(rina.sitting, false, 'Moving away automatically clears sitting state');

  // Couple request + accept + romantic actions
  const req = mgr.interactPlayer(room.code, budi.id, rina.id, 'couple_request', t0 + 200);
  assert.equal(req.ok, true);
  assert.equal(rina.partnerId, null);

  const acc = mgr.interactPlayer(room.code, rina.id, budi.id, 'couple_accept', t0 + 300);
  assert.equal(acc.ok, true);
  assert.equal(rina.partnerId, budi.id);
  assert.equal(budi.partnerId, rina.id);
  assert.equal(rina.coupleHearts, 1);

  const flw = mgr.interactPlayer(room.code, budi.id, rina.id, 'flower', t0 + 500);
  assert.equal(flw.ok, true);
  if (flw.ok) assert.equal(flw.bonus, 15);
  assert.equal(rina.coupleHearts, 2);

  const csit = mgr.interactPlayer(room.code, budi.id, rina.id, 'couple_sit', t0 + 700);
  assert.equal(csit.ok, true);
  assert.equal(rina.sitting, true);
  assert.equal(budi.sitting, true);

  // Futsal mini-game support
  const fut = mgr.startMiniGame(room.code, rina.id, 'futsal', budi.id, t0 + 900);
  assert.equal(fut.ok, true);
  if (fut.ok) assert.equal(fut.miniGame.kind, 'futsal');

  // Partner leaves completely -> clears partnerId cleanly
  mgr.disconnectOrLeave(room.code, budi.id, true, t0 + 1100);
  assert.equal(rina.partnerId, null);
});

test('evaluateExcelFormula, makeLiveExcelChallenge, pickKompenTask, and evaluateAchievements work deterministically', () => {
  const cells = { B2: 1200000, B3: 800000, B4: 500000, B5: 1500000, C2: 82 };
  const rSum = evaluateExcelFormula('=SUM(B2:B5)', cells);
  assert.equal(rSum.ok, true);
  if (rSum.ok) assert.equal(rSum.value, 4000000);

  const rAvg = evaluateExcelFormula('=AVERAGE(B2:B5)', cells);
  assert.equal(rAvg.ok, true);
  if (rAvg.ok) assert.equal(rAvg.value, 1000000);

  const rPpn = evaluateExcelFormula('=B2*11/12*12%', cells);
  assert.equal(rPpn.ok, true);
  if (rPpn.ok) assert.equal(rPpn.value, 132000);

  const rIf = evaluateExcelFormula('=IF(C2>=75,"Lulus","Remedial")', cells);
  assert.equal(rIf.ok, true);
  if (rIf.ok) assert.equal(rIf.value, 'Lulus');

  const rBad = evaluateExcelFormula('=SUM(Z9:Z12)', cells);
  assert.equal(rBad.ok, false);

  for (let i = 0; i < 5; i++) {
    const ch = makeLiveExcelChallenge(() => 0.4, i);
    assert.ok(ch.title && Object.keys(ch.cells).length >= 2);
  }
  const kmp = pickKompenTask(() => 0.25);
  assert.ok(kmp.q && kmp.o.length === 3);

  const baseState = {
    name: 'Rina',
    nim: '243101',
    scores: { tax: 3, rit: 3, mkt: 2, sdm: 2, lap: 3, eng: 2 },
    best: {},
    attempts: {},
    final: {},
    sem: { ...semDefault(), krs: ['tax', 'rit', 'mkt', 'sdm', 'lap', 'eng'], labCount: 1, org: { hima: 1, himaWeek: 1, magang: 0 } },
    capstoneDone: true,
  };
  const unlocked = evaluateAchievements(baseState, { labSuccessCount: 1, arenaPlayed: 1 });
  assert.equal(unlocked.length, ACHIEVEMENT_DEFS.length);
});

test('standalone index.html syntax, zero placeholders, zero native confirm, >=20 questions, collision, audio & multiplayer checks', () => {
  const htmlPath = path.resolve(process.cwd(), 'index.html');
  if (!fs.existsSync(htmlPath)) return;
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (!html.includes('Kampus Quest')) return;

  assert.equal(html.includes('[Placeholder]'), false, 'HTML must contain zero [Placeholder] strings');
  assert.equal(html.includes('backdrop-filter'), false, 'Must not use backdrop-filter over WebGL');
  assert.equal(/\bconfirm\(/.test(html), false, 'Must use custom modal instead of native window.confirm');
  assert.match(html, /boardTex\.dispose\(\)/, 'Must explicitly dispose old boardTex');
  assert.match(html, /InstancedMesh/, 'Must use InstancedMesh for repeated decorative props');
  assert.match(html, /resolveCircleCollision/, 'Must enforce 3D circle obstacle collision');
  assert.match(html, /resolveBoxCollision/, 'Must enforce 3D rectangular building collision');
  assert.match(html, /POLINEMA_SLOTS/, 'Must arrange 12 courses in walkable Polinema campus blocks');
  assert.match(html, /P=\{x:0,z:48\./, 'Must spawn player at Gerbang Utama Polinema');
  assert.match(html, /enterGraduation/, 'Must provide 3D Graha Polinema graduation ceremony');
  assert.match(html, /bannerTex\.dispose\(\)/, 'Must dispose graduation LED banner texture on exit');
  assert.match(html, /btnBgm/, 'Must provide dedicated BGM toggle control');
  assert.match(html, /doKompen/, 'Must include Polinema Kompen attendance recovery');
  assert.match(html, /id="multiModal"/, 'Must include real-time multiplayer room modal');
  assert.match(html, /syncRemotePlayers3D/, 'Must render live 3D multiplayer teammates');
  assert.match(html, /makeSubjectLabQuestion/, 'Must provide subject-matched lab praktikum generator');
  assert.match(html, /id="btnOrient"/, 'Must provide mobile landscape fullscreen toggle button');
  assert.match(html, /id="inpAvGender"/, 'Must provide male/female character selector');
  assert.match(html, /id="inpAvSkin"/, 'Must provide realistic skin tone selector');
  assert.match(html, /openShuttleMenu/, 'Must provide interactive Halte Shuttle Kampus fast travel');
  assert.match(html, /flagWaves/, 'Must animate fluttering gate flags in living campus');
  assert.match(html, /campusBirds/, 'Must include ambient circling campus birds');
  assert.match(html, /COUPLE_BENCHES/, 'Must include romantic couple benches');
  assert.match(html, /perpus/, 'Must include Graha Pustaka enterable library');
  assert.match(html, /inkubator/, 'Must include BIZHUB incubator building');
  assert.match(html, /studentcenter/, 'Must include Student Center building');
  assert.match(html, /futsal/, 'Must include Futsal Sport Center mini-game');

  // Extract inline main game script (last <script>...</script>)
  const matches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(matches.length >= 1, 'Expected inline game <script>');
  const scriptSrc = matches[matches.length - 1][1];

  // Validate syntax cleanly via vm.Script
  new vm.Script(scriptSrc);

  const coursesMatch = scriptSrc.match(/var COURSES=(\[[\s\S]*?\n\]);\s*\n\s*\/\* ---------- Ujian Komprehensif/);
  assert.ok(coursesMatch, 'Could not locate COURSES array in index.html');
  const helperPrelude = `
    var p=function(t){return t};
    var ul=function(a){return a.join('')};
    var ol=function(a){return a.join('')};
    var two=function(a,b){return a[0]+b[0]};
    var flow=function(a){return a.join('')};
    var chips=function(a){return a.join('')};
    var tbl=function(r,h){return ''};
    var note=function(t){return t};
    var fml=function(t){return t};
    var rp=function(n){return 'Rp'+n};
    return ${coursesMatch[1]};
  `;
  const courses = new Function(helperPrelude)() as Array<{
    id: string;
    name: string;
    lessons: Array<{ t: string; s: string; b: string }>;
    quiz: Array<{ type?: string; q: string; o?: string[]; a?: number; accept?: string[]; items?: string[]; e: string; gen?: () => any }>;
  }>;

  assert.equal(courses.length, 12, 'Must have all 12 courses');
  const slotsMatch = scriptSrc.match(/var POLINEMA_SLOTS=(\{[\s\S]*?\});/);
  assert.ok(slotsMatch, 'Could not locate POLINEMA_SLOTS object');
  const slotsObj = new Function(`return ${slotsMatch[1]};`)() as Record<string, { x: number; z: number }>;
  for (const c of courses) {
    assert.ok(slotsObj[c.id], `Course ${c.id} must have an explicit entry in POLINEMA_SLOTS`);
    assert.ok(c.lessons.length >= 6, `Course ${c.id} lessons >= 6`);
    assert.ok(c.quiz.length >= 20, `Course ${c.id} quiz count ${c.quiz.length} must be >= 20`);
    const seenQ = new Set<string>();
    for (let i = 0; i < c.quiz.length; i++) {
      const q = c.quiz[i];
      assert.ok(q.q && q.q.length > 12, `Course ${c.id} q[${i}] text valid`);
      assert.ok(q.e && q.e.length > 8, `Course ${c.id} q[${i}] explanation valid`);
      assert.equal(seenQ.has(q.q), false, `Duplicate question in ${c.id}: ${q.q}`);
      seenQ.add(q.q);
      if (q.type === 'mc' || !q.type) {
        assert.ok(Array.isArray(q.o) && q.o.length === 4, `Course ${c.id} q[${i}] has 4 options`);
        assert.ok(typeof q.a === 'number' && q.a >= 0 && q.a < 4, `Course ${c.id} q[${i}] valid answer index`);
      } else if (q.type === 'input') {
        assert.ok(Array.isArray(q.accept) && q.accept.length >= 1, `Course ${c.id} q[${i}] has accept[]`);
      } else if (q.type === 'order') {
        assert.ok(Array.isArray(q.items) && q.items.length >= 3, `Course ${c.id} q[${i}] has items[]`);
      }
      if (q.gen) {
        const g = q.gen();
        assert.ok(g && g.q && Array.isArray(g.accept) && g.e);
      }
    }
  }
});

test('Open-world destinations, vehicles, Pasar Malam economics, Zoo biology feeding, shop & weather systems', () => {
  assert.ok(WORLD_REGIONS.length >= 7, 'Must define Kampus + 6 distant tourism zones');
  const pasar = WORLD_REGIONS.find((r) => r.id === 'pasar_malam');
  const zoo = WORLD_REGIONS.find((r) => r.id === 'zoo');
  assert.ok(pasar && Math.hypot(pasar.x, pasar.z) > 150, 'Pasar Malam must be genuinely distant from campus');
  assert.ok(zoo && Math.hypot(zoo.x, zoo.z) > 150, 'Zoo must be genuinely distant from campus');

  assert.equal(VEHICLE_DEFS.walk.indoorAllowed, true);
  assert.equal(VEHICLE_DEFS.car.rainProtected, true);
  assert.ok(VEHICLE_DEFS.scooter.speed > VEHICLE_DEFS.bike.speed);
  assert.ok(VEHICLE_DEFS.car.speed > VEHICLE_DEFS.scooter.speed);

  let world = defaultWorldEconomy();
  const b1 = buyShopItem(100000, world, 'bakso_malang', 2);
  assert.equal(b1.ok, true);
  if (!b1.ok) return;
  assert.equal(b1.money, 100000 - 36000);
  assert.equal(b1.world.inventory.bakso_malang, 2);

  const u1 = useShopItem(40, 100, b1.world, 'bakso_malang');
  assert.equal(u1.ok, true);
  if (!u1.ok) return;
  assert.equal(u1.energy, 78);
  assert.equal(u1.world.inventory.bakso_malang, 1);

  const feedGajah = feedZooAnimal('gajah', u1.world);
  assert.equal(feedGajah.ok, true);
  if (feedGajah.ok) assert.equal(feedGajah.world.dailyStats.animalsFed, 1);

  const feedSinga = feedZooAnimal('singa', u1.world);
  assert.equal(feedSinga.ok, false, 'Feeding carnivore directly must be blocked for safety');

  assert.ok(ZOO_ANIMALS.length >= 5);
  assert.ok(SHOP_ITEMS.length >= 10);
  assert.ok(SIDE_QUESTS.length >= 7);

  const pmCase = generatePasarMalamCase(() => 0.3);
  assert.equal(
    pmCase.expectedNetProfit,
    (pmCase.hargaJualPerPorsi - pmCase.modalPerPorsi) * pmCase.terjual - pmCase.biayaSewaLapak,
  );
  const enc = generateRoadsideEncounter('car', () => 0.5);
  assert.ok(enc.title && enc.text);
  assert.ok(['cerah', 'berawan', 'hujan'].includes(getWeatherFromSeed(5, 2).kind));
  assert.ok(getNpcRoutineText('zoo', 0, 2).length > 10);
});

test('8-step curriculum, mistake diagnostics, Active Recall & Spaced Repetition across all 12 courses', () => {
  const courseIds = ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit'];
  for (const id of courseIds) {
    const mod = COURSE_PEDAGOGY[id];
    assert.ok(mod, `Pedagogy missing for ${id}`);
    assert.ok(mod.step1ConceptIntro.length > 20);
    assert.ok(mod.step2SimpleExplain.length > 20);
    assert.ok(mod.step3RealCase.length > 20);
    assert.ok(mod.step5Drills.length >= 1);
    assert.ok(mod.step6ActiveRecall.length >= 1);
  }

  const taxRight = evaluateHandsOnAnswer('tax', '660000');
  assert.equal(taxRight.ok, true);
  const taxWrong = evaluateHandsOnAnswer('tax', '720000');
  assert.equal(taxWrong.ok, false);
  assert.ok(taxWrong.feedback.includes('11/12'), 'Wrong-answer diagnostic must explain PMK 131/2024 rule');

  const dr = diagnoseDrillChoice(COURSE_PEDAGOGY.sdm.step5Drills[0], 0);
  assert.equal(dr.correct, false);
  assert.ok(dr.explanation.length > 15 && dr.principle.includes('1/173'));

  let ped = {};
  ped = recordSrsReview(ped, 'tax', false, 'lupa', 2);
  ped = recordSrsReview(ped, 'eng', true, 'paham', 2);
  const queue = getDueReviewQueue(ped, courseIds, 3);
  assert.equal(queue[0].courseId, 'tax', 'Missed topics must be prioritized first in spaced repetition queue');
});

test('Adaptive audio patterns, expressive voice profiles & AudioEngine mix controls', () => {
  for (const zone of ['campus', 'library', 'pasar_malam', 'zoo', 'museum', 'beach', 'mountain', 'night', 'challenge', 'graduation'] as const) {
    assert.ok(BGM_PATTERNS[zone].scale.length >= 6);
  }
  assert.ok(VOICE_PROFILES.dosen_female.baseHz > VOICE_PROFILES.dosen_male.baseHz);
  assert.ok(VOICE_PROFILES.student_f.formantHz > VOICE_PROFILES.student_m.formantHz);

  const eng = new OpenWorldAudioEngine();
  const s = eng.setSettings({ bgmVol: 0.4, sfxVol: 0.9, voiceVol: 0.75, muted: false });
  assert.equal(s.bgmVol, 0.4);
  assert.equal(s.sfxVol, 0.9);
  assert.equal(s.voiceVol, 0.75);
});

test('Hero character presets match male varsity and female hoodie-plaid silhouettes and pass sanitizeAvatar', () => {
  const m = getHeroAvatarPreset('male');
  const f = getHeroAvatarPreset('female');
  assert.equal(m.style, 'fade');
  assert.equal(m.outfit, 'varsity');
  assert.equal(f.style, 'ponytail');
  assert.equal(f.outfit, 'casual');
  assert.deepEqual(sanitizeAvatar(m), {
    gender: 'male',
    style: 'fade',
    hairColor: HERO_AVATAR_PRESETS.male.hairColor,
    outfit: 'varsity',
    skin: HERO_AVATAR_PRESETS.male.skin,
    bag: HERO_AVATAR_PRESETS.male.bag,
    acc: 'none',
    glasses: false,
  });
  assert.deepEqual(sanitizeAvatar(f), {
    gender: 'female',
    style: 'ponytail',
    hairColor: HERO_AVATAR_PRESETS.female.hairColor,
    outfit: 'casual',
    skin: HERO_AVATAR_PRESETS.female.skin,
    bag: HERO_AVATAR_PRESETS.female.bag,
    acc: 'none',
    glasses: false,
  });
});



// ---------------------------------------------------------------------------
// Regresi: kuis latihan tidak boleh menggantikan nilai resmi semester.
// Bug 1: Sidang/Wisuda terbuka di minggu 1 hanya dengan kuis latihan 3/5.
// Bug 2: remedial dibatalkan -> nilai komponen hilang -> lulus lewat kuis latihan.
// ---------------------------------------------------------------------------
function extractFn(src: string, name: string): string {
  const start = src.indexOf('function ' + name + '(');
  assert.ok(start > -1, 'index.html harus punya function ' + name);
  let i = src.indexOf('{', start);
  let depth = 0;
  for (; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}' && --depth === 0) return src.slice(start, i + 1);
  }
  throw new Error('kurung tidak seimbang di ' + name);
}

function loadHtmlGradeLogic(state: SaveState) {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const code = ['attendancePct', 'finalScore', 'gradeFromPct', 'officialGradeOf', 'isDone', 'closeSemester']
    .map((n) => extractFn(html, n))
    .join('\n');
  const ctx: Record<string, unknown> = {
    state,
    COMPONENT_WEIGHTS,
    GRADE_SCALE,
    PASS_MIN_PCT,
    SEM_WEEKS,
    QUESTIONS_PER_EXAM,
    semDefault,
  };
  vm.createContext(ctx);
  vm.runInContext(
    code + '\nthis.api={officialGradeOf:officialGradeOf,isDone:isDone,closeSemester:closeSemester};',
    ctx,
  );
  return ctx.api as {
    officialGradeOf: (id: string) => { l: string; minPct: number } | null;
    isDone: (id: string) => boolean;
    closeSemester: (st: SaveState, courses: CourseRef[]) => string;
  };
}

function freshSave(): SaveState {
  return { name: 'T', nim: '1', scores: {}, best: {}, attempts: {}, final: {}, sem: semDefault(), capstoneDone: false };
}

test('regresi bug 1: kuis latihan di minggu 1 tanpa KRS tidak menghitung matkul selesai', () => {
  const st = freshSave();
  SAMPLE_COURSES.forEach((c) => {
    st.best[c.id] = 3;
    st.scores[c.id] = 2;
  });
  const api = loadHtmlGradeLogic(st);
  SAMPLE_COURSES.forEach((c) => {
    assert.equal(api.officialGradeOf(c.id), null, c.id + ' tidak boleh punya nilai resmi dari kuis latihan');
    assert.equal(api.isDone(c.id), false, c.id + ' tidak boleh dianggap selesai');
  });
});

test('regresi bug 2: komponen UAS hilang (remedial dibatalkan) = tidak lulus, bukan fallback kuis latihan', () => {
  const full = { kuis: 40, tugas: 40, proyek: 40, uts: 40 };
  for (const impl of ['html', 'rules'] as const) {
    const st = freshSave();
    st.sem.week = SEM_WEEKS;
    st.sem.krs = ['eng'];
    st.sem.att.eng = { hadir: 15, total: 15 };
    st.sem.comp.eng = { ...full }; // uas sengaja tidak ada
    st.best.eng = 4; // 80% di kuis latihan
    const err = impl === 'html' ? loadHtmlGradeLogic(st).closeSemester(st, SAMPLE_COURSES) : closeSemester(st, SAMPLE_COURSES);
    assert.equal(err, '', impl);
    assert.equal(st.final.eng, undefined, impl + ': tidak boleh lulus lewat kuis latihan');
    assert.ok(st.sem.retake.includes('eng'), impl + ': harus masuk daftar mengulang');
  }
});

test('regresi: jalur jujur tetap lulus dan dihitung selesai setelah semester ditutup', () => {
  const st = freshSave();
  st.sem.week = SEM_WEEKS;
  st.sem.krs = ['eng'];
  st.sem.att.eng = { hadir: 15, total: 15 };
  st.sem.comp.eng = { kuis: 80, tugas: 80, proyek: 80, uts: 80, uas: 80 };
  const api = loadHtmlGradeLogic(st);
  assert.equal(api.isDone('eng'), true, 'nilai berbobot >= 60 dihitung selesai sebelum tutup semester');
  assert.equal(api.closeSemester(st, SAMPLE_COURSES), '');
  assert.ok(st.final.eng >= PASS_MIN_PCT);
  assert.equal(api.isDone('eng'), true, 'tetap selesai lewat state.final');
});
