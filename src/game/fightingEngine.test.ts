import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FIGHTERS,
  FIGHT_STAGES,
  createFightState,
  emptyInput,
  stepFight,
  applyHit,
  getFighterDef,
  advanceTournamentMatch,
  sanitizeFightingStats,
  resetRound,
  grantQuizBonus,
  FIXED_DT,
} from './fightingEngine.ts';

test('FIGHTERS roster and FIGHT_STAGES contain complete balanced definitions', () => {
  assert.equal(FIGHTERS.length, 4);
  assert.equal(FIGHT_STAGES.length, 3);
  for (const f of FIGHTERS) {
    assert.ok(f.maxHp >= 100 && f.maxHp <= 150);
    assert.ok(f.moves.light.damage < f.moves.heavy.damage);
    assert.ok(f.moves.special.meterCost === 50);
    assert.ok(f.specialName.length > 3);
    assert.ok(f.overdriveName.length > 3);
  }
  for (const s of FIGHT_STAGES) {
    assert.ok(s.imageUrl.startsWith('/src/assets/images/arena_'));
  }
});

test('createFightState initializes valid round, meter, and transitions INTRO -> PLAYING', () => {
  const st = createFightState({ mode: 'solo', p1Id: 'rina', p2Id: 'bagas', stageId: 'plaza_polinema' });
  assert.equal(st.phase, 'INTRO');
  assert.equal(st.fighters[0].defId, 'rina');
  assert.equal(st.fighters[1].defId, 'bagas');
  for (let i = 0; i < 120; i++) stepFight(st, emptyInput(), emptyInput(), FIXED_DT);
  assert.equal(st.phase, 'PLAYING');
});

test('melee attack lands damage, builds combo/meter, and triggers guard mitigation', () => {
  const st = createFightState({ mode: 'versus', p1Id: 'rina', p2Id: 'bagas' });
  st.phase = 'PLAYING';
  st.fighters[0].x = 400;
  st.fighters[1].x = 468;

  const p1 = emptyInput();
  p1.light = true;
  stepFight(st, p1, emptyInput(), FIXED_DT);
  for (let i = 0; i < 12; i++) stepFight(st, emptyInput(), emptyInput(), FIXED_DT);

  assert.ok(st.fighters[1].hp < st.fighters[1].maxHp, 'Light jab must damage close opponent');
  assert.ok(st.fighters[0].comboCount >= 1);
  assert.ok(st.fighters[0].meter > 25);

  // Guard reduces damage heavily vs unblocked hit
  const hpBeforeBlock = st.fighters[1].hp;
  const rina = getFighterDef('rina');
  st.fighters[1].invulnFrames = 0;
  st.fighters[1].action = 'block';
  const blk = applyHit(st, 0, 1, rina.moves.heavy, false, 450, 380);
  assert.equal(blk.blocked, true);
  assert.ok(blk.damage < rina.moves.heavy.damage * 0.35);
  assert.ok(hpBeforeBlock - st.fighters[1].hp === blk.damage);
});

test('projectile special fires, travels, hits opponent, and deducts meter', () => {
  const st = createFightState({ mode: 'versus', p1Id: 'arif', p2Id: 'nadia' });
  st.phase = 'PLAYING';
  st.fighters[0].meter = 55;
  st.fighters[0].x = 220;
  st.fighters[1].x = 560;

  const p1 = emptyInput();
  p1.special = true;
  stepFight(st, p1, emptyInput(), FIXED_DT);
  assert.equal(st.fighters[0].meter, 5);

  for (let i = 0; i < 45; i++) stepFight(st, emptyInput(), emptyInput(), FIXED_DT);
  assert.ok(st.fighters[1].hp < st.fighters[1].maxHp, 'Arif projectile special should strike Nadia');
});

test('KO finishes round and Best-of-3 transitions to MATCH_OVER and tournament advances', () => {
  const st = createFightState({ mode: 'tournament', p1Id: 'bagas', difficulty: 'normal' });
  st.phase = 'PLAYING';
  st.fighters[1].hp = 4;
  st.fighters[1].action = 'idle';
  applyHit(st, 0, 1, getFighterDef('bagas').moves.heavy, false, 500, 380);
  assert.equal(st.wins[0], 1);
  assert.equal(st.phase, 'ROUND_OVER');

  resetRound(st, 2);
  st.phase = 'PLAYING';
  st.fighters[1].hp = 4;
  applyHit(st, 0, 1, getFighterDef('bagas').moves.heavy, true, 500, 380);
  assert.equal(st.wins[0], 2);
  assert.equal(st.phase, 'MATCH_OVER');
  assert.equal(st.winnerIdx, 0);

  const hasNext = advanceTournamentMatch(st);
  assert.equal(hasNext, true);
  assert.equal(st.tournamentStep, 1);
  assert.equal(st.wins[0], 0);
});

test('sanitizeFightingStats enforces safe numeric bounds and streaks', () => {
  const clean = sanitizeFightingStats({
    matchesPlayed: 1,
    wins: 5,
    losses: 2,
    tournamentWins: -3,
    bestCombo: 99999,
    currentStreak: 4,
    bestWinStreak: 2,
  });
  assert.equal(clean.matchesPlayed, 7);
  assert.equal(clean.tournamentWins, 0);
  assert.equal(clean.bestCombo, 999);
  assert.equal(clean.bestWinStreak, 4);
});

test('practice mode never triggers KO, disables AI attacks, and regenerates HP/meter after idle', () => {
  const st = createFightState({ mode: 'practice', p1Id: 'rina', p2Id: 'bagas', stageId: 'sport_center' });
  st.phase = 'PLAYING';
  st.fighters[1].hp = 3;
  st.fighters[0].meter = 20;
  applyHit(st, 0, 1, getFighterDef('rina').moves.heavy, true, 520, 380);
  assert.equal(st.phase, 'PLAYING', 'Practice mode must never KO opponent');
  assert.ok(st.fighters[1].hp >= 1, 'Practice opponent HP must stay >= 1');
  const hpAfterHit = st.fighters[1].hp;
  for (let i = 0; i < 160; i++) stepFight(st, emptyInput(), emptyInput(), FIXED_DT);
  assert.ok(st.fighters[1].hp > hpAfterHit, 'Practice opponent HP must regenerate when idle');
  assert.ok(st.fighters[0].meter > 20, 'Practice P1 meter must regenerate smoothly');
  assert.equal(st.telemetry[0].hitsLanded, 1);
  assert.equal(st.roundSeconds, 99, 'Practice clock stays infinite');
});

test('telemetry tracks attacksThrown, hitsBlocked, specialsUsed, and grantQuizBonus rewards correctly', () => {
  const st = createFightState({ mode: 'versus', p1Id: 'arif', p2Id: 'nadia' });
  st.phase = 'PLAYING';
  st.fighters[0].meter = 60;
  st.fighters[0].hp = 80;
  const p1 = emptyInput();
  p1.special = true;
  stepFight(st, p1, emptyInput(), FIXED_DT);
  assert.equal(st.telemetry[0].attacksThrown, 1);
  assert.equal(st.telemetry[0].specialsUsed, 1);

  st.fighters[1].action = 'block';
  st.fighters[1].invulnFrames = 0;
  applyHit(st, 0, 1, getFighterDef('arif').moves.light, false, 450, 380);
  assert.equal(st.telemetry[1].hitsBlocked, 1);

  const meterBefore = st.fighters[0].meter;
  const wrong = grantQuizBonus(st, 0, false);
  assert.equal(wrong.meterGain, 0);
  assert.equal(wrong.hpGain, 0);
  assert.equal(st.fighters[0].meter, meterBefore);
  assert.equal(st.telemetry[0].quizCorrect, 0);

  const right = grantQuizBonus(st, 0, true);
  assert.equal(right.meterGain, 50);
  assert.equal(right.hpGain, 10);
  assert.equal(st.fighters[0].meter, meterBefore + 50);
  assert.equal(st.fighters[0].hp, 90);
  assert.equal(st.telemetry[0].quizCorrect, 1);
});

