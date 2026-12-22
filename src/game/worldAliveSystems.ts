/**
 * Pure gameplay logic, world events, dynamic NPC routines, vehicle sandbox physics
 * (drift, fuel/EV charging, horn reactions, plaza speed enforcement), live 3D river
 * fishing, parkour rings, stunt ramps, highway time-trial checkpoints, and visual
 * progression (Kos Mahasiswa & Booth BIZHUB) for Kampus Quest v4.
 */

import type { VehicleId, WeatherKind } from './openWorldData';

export interface ParkourRingDef {
  id: string;
  label: string;
  x: number;
  y: number;
  z: number;
  rewardMoney: number;
  rewardRep: number;
}

export const PARKOUR_RINGS: ParkourRingDef[] = [
  { id: 'pk_halte', label: 'Atap Halte Gerbang', x: 20.65, y: 5.4, z: 81.9, rewardMoney: 5000, rewardRep: 2 },
  { id: 'pk_monumen', label: 'Puncak Tugu Plaza', x: 0, y: 4.8, z: 39.4, rewardMoney: 6000, rewardRep: 3 },
  { id: 'pk_gazebo_an', label: 'Atap Gazebo Taman AN', x: -31.15, y: 6.1, z: 43.4, rewardMoney: 5500, rewardRep: 2 },
  { id: 'pk_aa_canopy', label: 'Kanopi Gedung AA', x: 0, y: 7.5, z: -7.35, rewardMoney: 8000, rewardRep: 4 },
  { id: 'pk_ae_roof', label: 'Balkon Gedung AE/Akuntansi', x: -42, y: 8.6, z: -21, rewardMoney: 8000, rewardRep: 4 },
  { id: 'pk_danau_bridge', label: 'Lengkung Jembatan Cinta', x: 14.35, y: 4.1, z: -105, rewardMoney: 6000, rewardRep: 3 },
  { id: 'pk_futsal', label: 'Tribun Sport Center Futsal', x: -96.25, y: 5.8, z: -21, rewardMoney: 6500, rewardRep: 3 },
  { id: 'pk_suhat_balcony', label: 'Balkon Warkop 24J Suhat', x: 154, y: 10.8, z: 110.6, rewardMoney: 9000, rewardRep: 4 },
  { id: 'pk_arjuno_1', label: 'Tangga Menara Arjuno Bawah', x: -22.9, y: 8.1, z: -456.75, rewardMoney: 7500, rewardRep: 3 },
  { id: 'pk_arjuno_2', label: 'Tangga Menara Arjuno Atas', x: -22.9, y: 14.0, z: -449.75, rewardMoney: 9000, rewardRep: 4 },
  { id: 'pk_arjuno_top', label: 'Dek Puncak Menara Arjuno', x: -31.5, y: 19.1, z: -453.25, rewardMoney: 15000, rewardRep: 7 },
  { id: 'pk_pier_tip', label: 'Ujung Dermaga Pantai Selatan', x: 0, y: 2.9, z: 509.25, rewardMoney: 7500, rewardRep: 4 },
  { id: 'pk_jti_roof', label: 'Teras Menara JTI Polinema', x: -171.5, y: 15.8, z: -65.1, rewardMoney: 10000, rewardRep: 5 },
  { id: 'pk_sipil_bridge', label: 'Jembatan Rangka Teknik Sipil', x: -147, y: 5.5, z: -147, rewardMoney: 7000, rewardRep: 3 },
  { id: 'pk_mesin_gantry', label: 'Rangka Gantry Teknik Mesin', x: -147, y: 7.9, z: 38.5, rewardMoney: 8500, rewardRep: 4 },
  { id: 'pk_open_theater', label: 'Panggung Open Theater AV', x: -112, y: 4.2, z: -113.75, rewardMoney: 7000, rewardRep: 3 },
  { id: 'pk_rusunawa_roof', label: 'Balkon Asrama Rusunawa', x: 49, y: 9.2, z: -163.1, rewardMoney: 8500, rewardRep: 4 },
  { id: 'pk_gerbang_utara', label: 'Lengkung Gerbang Utara Polinema', x: 0, y: 9.6, z: -213.5, rewardMoney: 11000, rewardRep: 5 },
];

export function checkParkourRingHit(
  px: number,
  py: number,
  pz: number,
  collectedIds: string[],
  rings: ParkourRingDef[] = PARKOUR_RINGS,
): ParkourRingDef | null {
  const got = new Set(collectedIds || []);
  for (const r of rings) {
    if (got.has(r.id)) continue;
    const dx = px - r.x;
    const dz = pz - r.z;
    const dy = (py + 0.85) - r.y;
    if (Math.hypot(dx, dz) <= 2.25 && Math.abs(dy) <= 2.25) {
      return r;
    }
  }
  return null;
}

export interface StuntRampDef {
  id: string;
  label: string;
  x: number;
  z: number;
  halfW: number;
  halfD: number;
  dirX: number;
  dirZ: number;
  height: number;
}

export const STUNT_RAMPS: StuntRampDef[] = [
  { id: 'ramp_suhat_w', label: 'Tanjakan Ekspres Suhat Barat', x: -201.25, z: 91.0, halfW: 5.8, halfD: 2.8, dirX: -1, dirZ: 0, height: 2.35 },
  { id: 'ramp_suhat_e', label: 'Tanjakan Ekspres Suhat Timur', x: 201.25, z: 97.4, halfW: 5.8, halfD: 2.8, dirX: 1, dirZ: 0, height: 2.35 },
  { id: 'ramp_selatan', label: 'Tanjakan Pantai Selatan', x: 3.5, z: 323.75, halfW: 3.0, halfD: 5.8, dirX: 0, dirZ: 1, height: 2.50 },
  { id: 'ramp_utara', label: 'Tanjakan Lereng Arjuno', x: -3.5, z: -311.5, halfW: 3.0, halfD: 5.8, dirX: 0, dirZ: -1, height: 2.50 },
];

export function computeRampLaunchImpulse(
  px: number,
  py: number,
  pz: number,
  vx: number,
  vz: number,
  grounded: boolean,
  ramp: StuntRampDef,
): { onRamp: boolean; rampY: number; launchVy: number; boostVx: number; boostVz: number } {
  const dx = px - ramp.x;
  const dz = pz - ramp.z;
  if (Math.abs(dx) > ramp.halfW || Math.abs(dz) > ramp.halfD) {
    return { onRamp: false, rampY: 0, launchVy: 0, boostVx: 0, boostVz: 0 };
  }
  const along = ramp.dirX !== 0
    ? ((dx * ramp.dirX + ramp.halfW) / (2 * ramp.halfW))
    : ((dz * ramp.dirZ + ramp.halfD) / (2 * ramp.halfD));
  const progress = Math.max(0, Math.min(1, along));
  const rampY = ramp.height * progress;
  const spd = Math.hypot(vx, vz);
  const dot = spd > 0.1 ? (vx * ramp.dirX + vz * ramp.dirZ) / spd : 0;
  const atLip = grounded && progress >= 0.78 && spd >= 9.0 && dot > 0.45 && py <= rampY + 0.85;
  if (!atLip) {
    return { onRamp: true, rampY, launchVy: 0, boostVx: 0, boostVz: 0 };
  }
  const launchVy = Math.min(13.5, 6.2 + spd * 0.25);
  return {
    onRamp: true,
    rampY,
    launchVy,
    boostVx: ramp.dirX * 5.2,
    boostVz: ramp.dirZ * 5.2,
  };
}

export interface TimeTrialGateDef {
  id: string;
  label: string;
  x: number;
  z: number;
  radius: number;
}

export const TIME_TRIAL_GATES: TimeTrialGateDef[] = [
  { id: 'tt_1', label: 'Gerbang Keluar Suhat', x: 0, z: 94.2, radius: 9.5 },
  { id: 'tt_2', label: 'Koridor Ruko Timur', x: 166.25, z: 94.2, radius: 9.5 },
  { id: 'tt_3', label: 'Simpang Safari Zoo', x: 324, z: 189, radius: 9.5 },
  { id: 'tt_4', label: 'Jembatan Sungai Brantas', x: 0, z: 203, radius: 9.5 },
  { id: 'tt_5', label: 'Boulevard Pasar Malam', x: -210, z: 289, radius: 9.5 },
  { id: 'tt_6', label: 'Finis Gerbang Polinema', x: 0, z: 84, radius: 9.5 },
];

export interface TimeTrialState {
  active: boolean;
  gateIdx: number;
  timeLeft: number;
  elapsed: number;
  bestSec: number | null;
}

export function createTimeTrialState(bestSec: number | null = null): TimeTrialState {
  return {
    active: false,
    gateIdx: 0,
    timeLeft: 0,
    elapsed: 0,
    bestSec,
  };
}

export function startTimeTrialCircuit(bestSec: number | null = null): TimeTrialState {
  return {
    active: true,
    gateIdx: 0,
    timeLeft: 55,
    elapsed: 0,
    bestSec,
  };
}

export function stepTimeTrialCircuit(
  state: TimeTrialState,
  px: number,
  pz: number,
  dt: number,
  gates: TimeTrialGateDef[] = TIME_TRIAL_GATES,
): {
  next: TimeTrialState;
  passedGate: TimeTrialGateDef | null;
  finished: boolean;
  expired: boolean;
  rewardMoney: number;
  rewardRep: number;
} {
  if (!state.active || !gates.length) {
    return { next: state, passedGate: null, finished: false, expired: false, rewardMoney: 0, rewardRep: 0 };
  }
  const timeLeft = Math.max(0, state.timeLeft - dt);
  const elapsed = state.elapsed + dt;
  const gate = gates[state.gateIdx] || gates[0];
  const hit = Math.hypot(px - gate.x, pz - gate.z) <= gate.radius;
  if (hit) {
    const nextIdx = state.gateIdx + 1;
    if (nextIdx >= gates.length) {
      const best = state.bestSec === null ? elapsed : Math.min(state.bestSec, elapsed);
      const speedBonus = Math.max(0, Math.round(timeLeft * 600));
      return {
        next: { active: false, gateIdx: 0, timeLeft: 0, elapsed, bestSec: best },
        passedGate: gate,
        finished: true,
        expired: false,
        rewardMoney: 35000 + speedBonus,
        rewardRep: 14,
      };
    }
    return {
      next: { active: true, gateIdx: nextIdx, timeLeft: Math.min(90, timeLeft + 8), elapsed, bestSec: state.bestSec },
      passedGate: gate,
      finished: false,
      expired: false,
      rewardMoney: 3000,
      rewardRep: 1,
    };
  }
  if (timeLeft <= 0) {
    return {
      next: { active: false, gateIdx: 0, timeLeft: 0, elapsed, bestSec: state.bestSec },
      passedGate: null,
      finished: false,
      expired: true,
      rewardMoney: 0,
      rewardRep: 0,
    };
  }
  return {
    next: { ...state, timeLeft, elapsed },
    passedGate: null,
    finished: false,
    expired: false,
    rewardMoney: 0,
    rewardRep: 0,
  };
}

export interface RiverFishingSpot {
  id: string;
  label: string;
  x: number;
  z: number;
  waterZ: number;
}

export const RIVER_FISHING_SPOTS: RiverFishingSpot[] = [
  { id: 'fish_brantas_e', label: 'Dermaga Pancing Brantas Timur', x: 42, z: 191.6, waterZ: 201.6 },
  { id: 'fish_brantas_w', label: 'Dermaga Pancing Brantas Barat', x: -42, z: 191.6, waterZ: 201.6 },
];

export interface LiveFishingState {
  active: boolean;
  phase: 'idle' | 'waiting' | 'biting';
  spotId: string | null;
  waitTimer: number;
  biteTimer: number;
  cursor: number;
  catchCount: number;
}

export function createLiveFishingState(): LiveFishingState {
  return { active: false, phase: 'idle', spotId: null, waitTimer: 0, biteTimer: 0, cursor: 0.5, catchCount: 0 };
}

export function startLiveFishing(spotId: string, rng: () => number = Math.random): LiveFishingState {
  return {
    active: true,
    phase: 'waiting',
    spotId,
    waitTimer: 1.6 + rng() * 1.9,
    biteTimer: 0,
    cursor: 0.5,
    catchCount: 0,
  };
}

export function stepLiveFishingState(
  st: LiveFishingState,
  dt: number,
  rng: () => number = Math.random,
): { next: LiveFishingState; event: 'none' | 'bite_start' | 'escaped' } {
  if (!st.active) return { next: st, event: 'none' };
  if (st.phase === 'waiting') {
    const wt = st.waitTimer - dt;
    if (wt <= 0) {
      return {
        next: { ...st, phase: 'biting', waitTimer: 0, biteTimer: 3.4, cursor: 0.15 },
        event: 'bite_start',
      };
    }
    return { next: { ...st, waitTimer: wt }, event: 'none' };
  }
  if (st.phase === 'biting') {
    const bt = st.biteTimer - dt;
    const cursor = (st.cursor + dt * 1.45) % 1;
    if (bt <= 0) {
      return {
        next: { ...st, phase: 'waiting', biteTimer: 0, waitTimer: 1.8 + rng() * 1.6 },
        event: 'escaped',
      };
    }
    return { next: { ...st, biteTimer: bt, cursor }, event: 'none' };
  }
  return { next: st, event: 'none' };
}

export function pullLiveFishingHook(
  st: LiveFishingState,
  rng: () => number = Math.random,
): {
  next: LiveFishingState;
  caught: boolean;
  fishName: string;
  rewardMoney: number;
  rewardRep: number;
} {
  if (!st.active || st.phase !== 'biting') {
    return { next: createLiveFishingState(), caught: false, fishName: '', rewardMoney: 0, rewardRep: 0 };
  }
  const sweetSpot = Math.abs(st.cursor - 0.5) <= 0.24 || st.biteTimer > 1.2;
  if (!sweetSpot) {
    return {
      next: { ...st, phase: 'waiting', biteTimer: 0, waitTimer: 1.6 },
      caught: false,
      fishName: '',
      rewardMoney: 0,
      rewardRep: 0,
    };
  }
  const r = rng();
  const fish =
    r > 0.78
      ? { name: 'Ikan Patin Emas Brantas', money: 22000, rep: 5 }
      : r > 0.42
      ? { name: 'Ikan Nila Segar Malang', money: 14000, rep: 3 }
      : { name: 'Ikan Mujair Sungai Brantas', money: 10000, rep: 2 };
  return {
    next: {
      ...st,
      phase: 'waiting',
      biteTimer: 0,
      waitTimer: 1.8 + rng() * 1.6,
      catchCount: st.catchCount + 1,
    },
    caught: true,
    fishName: fish.name,
    rewardMoney: fish.money,
    rewardRep: fish.rep,
  };
}

export interface TrafficSignalIntersection {
  id: string;
  label: string;
  x: number;
  z: number;
  cycleSec: number;
  phaseOffset: number;
}

export const TRAFFIC_LIGHT_SIGNALS: TrafficSignalIntersection[] = [
  { id: 'tl_gerbang', label: 'Simpang Gerbang Suhat', x: 0, z: 94.2, cycleSec: 16, phaseOffset: 0 },
  { id: 'tl_selatan', label: 'Simpang Wisata Selatan', x: 0, z: 289, cycleSec: 16, phaseOffset: 4 },
  { id: 'tl_utara', label: 'Simpang Budaya Utara', x: 0, z: -236, cycleSec: 16, phaseOffset: 8 },
];

export type AxisSignalColor = 'green' | 'yellow' | 'red';

export function getTrafficSignalPhase(
  timeSec: number,
  sig: TrafficSignalIntersection,
): { xColor: AxisSignalColor; zColor: AxisSignalColor } {
  const cyc = Math.max(8, sig.cycleSec);
  const t = ((timeSec + sig.phaseOffset) % cyc + cyc) % cyc;
  const half = cyc * 0.5;
  if (t < half - 1.5) return { xColor: 'green', zColor: 'red' };
  if (t < half) return { xColor: 'yellow', zColor: 'red' };
  if (t < cyc - 1.5) return { xColor: 'red', zColor: 'green' };
  return { xColor: 'red', zColor: 'yellow' };
}

export function shouldTrafficStopAtLight(
  vx: number,
  vz: number,
  yaw: number,
  timeSec: number,
  signals: TrafficSignalIntersection[] = TRAFFIC_LIGHT_SIGNALS,
): boolean {
  const fx = Math.sin(yaw);
  const fz = Math.cos(yaw);
  const movingX = Math.abs(fx) >= Math.abs(fz);
  for (const sig of signals) {
    const dx = sig.x - vx;
    const dz = sig.z - vz;
    const dist = Math.hypot(dx, dz);
    if (dist > 26 || dist < 7.5) continue;
    const dot = (dx * fx + dz * fz) / Math.max(0.001, dist);
    if (dot < 0.72) continue;
    const ph = getTrafficSignalPhase(timeSec, sig);
    const myColor = movingX ? ph.xColor : ph.zColor;
    if (myColor === 'red' || myColor === 'yellow') return true;
  }
  return false;
}

export interface SpkluStationDef {
  id: string;
  name: string;
  x: number;
  z: number;
  radius: number;
}

export const SPKLU_STATIONS: SpkluStationDef[] = [
  { id: 'spklu_suhat', name: 'SPKLU & Pom EV Suhat', x: -96.25, z: 83.65, radius: 9.0 },
  { id: 'spklu_selatan', name: 'SPKLU Jalur Wisata Selatan', x: 14.9, z: 266, radius: 9.0 },
  { id: 'spklu_kampus', name: 'Charger Parkir Kampus', x: 85.75, z: 60.2, radius: 8.5 },
];

export interface VehicleSandboxStepResult {
  fuelPct: number;
  recharging: boolean;
  stationName: string | null;
  drifting: boolean;
  driftCharge: number;
  boostBurst: number;
  speedMul: number;
}

export function stepVehicleFuelAndDrift(
  vehicleId: VehicleId,
  fuelPct: number,
  speed: number,
  px: number,
  pz: number,
  isTurning: boolean,
  isHandbrake: boolean,
  prevDriftCharge: number,
  dt: number,
  stations: SpkluStationDef[] = SPKLU_STATIONS,
): VehicleSandboxStepResult {
  const usesFuel = vehicleId === 'scooter' || vehicleId === 'car' || vehicleId === 'bus';
  let nextFuel = Math.max(0, Math.min(100, fuelPct));
  let recharging = false;
  let stationName: string | null = null;
  if (usesFuel) {
    for (const st of stations) {
      if (Math.hypot(px - st.x, pz - st.z) <= st.radius) {
        recharging = nextFuel < 99.9;
        stationName = st.name;
        nextFuel = Math.min(100, nextFuel + 34 * dt);
        break;
      }
    }
    if (!recharging && speed > 1.5) {
      const rate = vehicleId === 'bus' ? 0.55 : vehicleId === 'car' ? 0.42 : 0.30;
      nextFuel = Math.max(0, nextFuel - rate * (speed / 20) * dt);
    }
  } else {
    nextFuel = 100;
  }

  const drifting = usesFuel && isHandbrake && isTurning && speed > 7.5;
  let driftCharge = drifting ? Math.min(1.5, prevDriftCharge + dt * 1.15) : Math.max(0, prevDriftCharge - dt * 2.5);
  let boostBurst = 0;
  if (!drifting && prevDriftCharge >= 0.45 && speed > 6.5) {
    boostBurst = Math.min(9.5, 4.0 + prevDriftCharge * 3.6);
    driftCharge = 0;
  }
  const fuelSpeedMul = usesFuel && nextFuel <= 0.5 ? 0.48 : 1;
  return {
    fuelPct: nextFuel,
    recharging,
    stationName,
    drifting,
    driftCharge,
    boostBurst,
    speedMul: fuelSpeedMul,
  };
}

export function findNpcsInHornRange<T extends { x: number; z: number }>(
  px: number,
  pz: number,
  npcs: T[],
  radius = 18,
): T[] {
  const hit: T[] = [];
  for (const n of npcs) {
    if (Math.hypot(n.x - px, n.z - pz) <= radius) hit.push(n);
  }
  return hit;
}

export function checkPlazaTrafficViolation(
  vehicleId: VehicleId,
  px: number,
  pz: number,
  speed: number,
): { violating: boolean; speedKmh: number } {
  const motorVeh = vehicleId === 'scooter' || vehicleId === 'car' || vehicleId === 'bus';
  const speedKmh = Math.round(speed * 3.6);
  if (!motorVeh) return { violating: false, speedKmh };
  const insidePedestrianPlaza = Math.abs(px) <= 52 && pz >= -49 && pz <= 74;
  return {
    violating: insidePedestrianPlaza && speedKmh > 22,
    speedKmh,
  };
}

export interface LivingWorldEventDef {
  id: string;
  title: string;
  badge: string;
  icon: string;
  regionId: 'kampus' | 'pasar_malam' | 'mall_pasar' | 'zoo' | 'pantai' | 'pegunungan';
  x: number;
  z: number;
  desc: string;
  bonusLabel: string;
}

export const LIVING_WORLD_EVENTS: LivingWorldEventDef[] = [
  {
    id: 'evt_bazar_bizhub',
    title: 'Bazar & Demo Produk Mahasiswa BIZHUB',
    badge: 'Bazar BIZHUB Aktif',
    icon: '🚀',
    regionId: 'kampus',
    x: 82.25,
    z: 4.2,
    desc: 'Pagi produktif! Stan mahasiswa di BIZHUB ramai pembeli—cek booth usahamu & klaim omzet.',
    bonusLabel: '+50% Laba Booth',
  },
  {
    id: 'evt_time_trial',
    title: 'Tantangan Kurir & Balap Suhat Raya',
    badge: 'Sirkuit Jalan Raya',
    icon: '🏁',
    regionId: 'kampus',
    x: 20.65,
    z: 89.6,
    desc: 'Jam sibuk siang! Lintasi 6 gerbang cahaya sepanjang Soekarno-Hatta ↔ Brantas ↔ Pasar Malam.',
    bonusLabel: 'Hadiah Kurir Kilat',
  },
  {
    id: 'evt_akustik_sore',
    title: 'Konser Akustik UKM & Kopi Senja',
    badge: 'Konser Sore UKM',
    icon: '🎸',
    regionId: 'kampus',
    x: -98.35,
    z: 38.5,
    desc: 'Mahasiswa berkumpul menikmati musik akustik senja di Panggung UKM Barat!',
    bonusLabel: '+Energi & Reputasi',
  },
  {
    id: 'evt_festival_malam',
    title: 'Festival Lampion Pasar Malam Raya',
    badge: 'Festival Malam',
    icon: '🎡',
    regionId: 'pasar_malam',
    x: -324,
    z: 289,
    desc: 'Malam hari waktunya Pasar Malam Raya & Warkop Suhat berpesta lampion meriah!',
    bonusLabel: '+50% Hadiah Wahana',
  },
];

export function getActiveLivingWorldEvent(dayIdx: number, todIdx: number): LivingWorldEventDef {
  const t = Math.floor(todIdx);
  const d = Math.abs(Math.floor(dayIdx));
  if (t <= 0) return (d % 2 === 1) ? LIVING_WORLD_EVENTS[1] : LIVING_WORLD_EVENTS[0];
  if (t === 1) return (d % 2 === 1) ? LIVING_WORLD_EVENTS[0] : LIVING_WORLD_EVENTS[2];
  return LIVING_WORLD_EVENTS[3];
}

export interface LivingNpcBehaviorDecision {
  targetX: number;
  targetZ: number;
  sitting: boolean;
  speedMul: number;
  umbrellaOn: boolean;
  activity: 'sheltering' | 'resting' | 'night_hangout' | 'roaming';
}

export function stepLivingNpcBehavior(
  homeX: number,
  homeZ: number,
  roamX: number,
  roamZ: number,
  weather: WeatherKind,
  todIdx: number,
  npcIdx: number,
  nearestShelter: { x: number; z: number } | null,
  nearestBench: { x: number; z: number } | null,
  hornPanicTimer: number,
  hornFromX: number,
  hornFromZ: number,
  curX: number,
  curZ: number,
): LivingNpcBehaviorDecision {
  if (hornPanicTimer > 0) {
    const dx = curX - hornFromX;
    const dz = curZ - hornFromZ;
    const d = Math.max(0.01, Math.hypot(dx, dz));
    return {
      targetX: curX + (dx / d) * 3.5,
      targetZ: curZ + (dz / d) * 3.5,
      sitting: false,
      speedMul: 1.55,
      umbrellaOn: weather === 'hujan',
      activity: 'roaming',
    };
  }
  if (weather === 'hujan' && nearestShelter && npcIdx % 3 === 0) {
    const dist = Math.hypot(curX - nearestShelter.x, curZ - nearestShelter.z);
    return {
      targetX: nearestShelter.x,
      targetZ: nearestShelter.z,
      sitting: dist < 1.35,
      speedMul: 1.35,
      umbrellaOn: dist >= 1.35,
      activity: 'sheltering',
    };
  }
  if ((todIdx >= 2 || npcIdx % 5 === 0) && nearestBench && npcIdx % 2 === 0) {
    const dist = Math.hypot(curX - nearestBench.x, curZ - nearestBench.z);
    return {
      targetX: nearestBench.x,
      targetZ: nearestBench.z,
      sitting: dist < 1.15,
      speedMul: 0.9,
      umbrellaOn: weather === 'hujan' && dist >= 1.15,
      activity: todIdx >= 3 ? 'night_hangout' : 'resting',
    };
  }
  return {
    targetX: roamX,
    targetZ: roamZ,
    sitting: false,
    speedMul: weather === 'hujan' ? 1.15 : 1.0,
    umbrellaOn: weather === 'hujan',
    activity: 'roaming',
  };
}

export interface CampusNpcRoutineInput {
  npcIdx: number;
  simTimeSec: number;
  weather: WeatherKind;
  todIdx: number;
  curX: number;
  curZ: number;
  roamX: number;
  roamZ: number;
  nearestShelter: { x: number; z: number } | null;
  nearestBench: { x: number; z: number } | null;
  doorTarget: { x: number; z: number } | null;
  chatPartner: { x: number; z: number } | null;
  hornPanicTimer: number;
  hornFromX: number;
  hornFromZ: number;
}

export interface CampusNpcRoutineResult {
  targetX: number;
  targetZ: number;
  lookAtX: number;
  lookAtZ: number;
  sitting: boolean;
  chatActive: boolean;
  speedMul: number;
  umbrellaOn: boolean;
  routineState: 'panic' | 'sheltering' | 'bench_rest' | 'building_visit' | 'chatting' | 'walking';
}

export function computeCampusNpcRoutine(inp: CampusNpcRoutineInput): CampusNpcRoutineResult {
  if (inp.hornPanicTimer > 0) {
    const dx = inp.curX - inp.hornFromX;
    const dz = inp.curZ - inp.hornFromZ;
    const d = Math.max(0.01, Math.hypot(dx, dz));
    const tx = inp.curX + (dx / d) * 3.8;
    const tz = inp.curZ + (dz / d) * 3.8;
    return {
      targetX: tx,
      targetZ: tz,
      lookAtX: tx,
      lookAtZ: tz,
      sitting: false,
      chatActive: false,
      speedMul: 1.55,
      umbrellaOn: inp.weather === 'hujan',
      routineState: 'panic',
    };
  }

  if (inp.weather === 'hujan' && inp.nearestShelter && inp.npcIdx % 3 === 0) {
    const dist = Math.hypot(inp.curX - inp.nearestShelter.x, inp.curZ - inp.nearestShelter.z);
    return {
      targetX: inp.nearestShelter.x,
      targetZ: inp.nearestShelter.z,
      lookAtX: inp.nearestShelter.x,
      lookAtZ: inp.nearestShelter.z,
      sitting: dist < 1.35,
      chatActive: false,
      speedMul: 1.35,
      umbrellaOn: dist >= 1.35,
      routineState: 'sheltering',
    };
  }

  // Deterministic 18-second cycle phase per student for realistic campus habits
  const phase = Math.floor((inp.simTimeSec + inp.npcIdx * 4.3) / 18) % 5;

  if (phase === 1 && inp.nearestBench && inp.npcIdx % 2 === 0) {
    const dist = Math.hypot(inp.curX - inp.nearestBench.x, inp.curZ - inp.nearestBench.z);
    return {
      targetX: inp.nearestBench.x,
      targetZ: inp.nearestBench.z,
      lookAtX: inp.nearestBench.x,
      lookAtZ: inp.nearestBench.z + 1.0,
      sitting: dist < 1.15,
      chatActive: false,
      speedMul: 0.92,
      umbrellaOn: inp.weather === 'hujan' && dist >= 1.15,
      routineState: 'bench_rest',
    };
  }

  if (phase === 2 && inp.doorTarget) {
    const dist = Math.hypot(inp.curX - inp.doorTarget.x, inp.curZ - inp.doorTarget.z);
    return {
      targetX: inp.doorTarget.x,
      targetZ: inp.doorTarget.z,
      lookAtX: inp.doorTarget.x,
      lookAtZ: inp.doorTarget.z - 2.0,
      sitting: false,
      chatActive: dist < 1.35,
      speedMul: dist < 1.35 ? 0 : 1.04,
      umbrellaOn: inp.weather === 'hujan',
      routineState: 'building_visit',
    };
  }

  if (phase === 3 && inp.chatPartner) {
    const dPartner = Math.hypot(inp.curX - inp.chatPartner.x, inp.curZ - inp.chatPartner.z);
    if (dPartner < 3.4) {
      return {
        targetX: inp.curX,
        targetZ: inp.curZ,
        lookAtX: inp.chatPartner.x,
        lookAtZ: inp.chatPartner.z,
        sitting: false,
        chatActive: true,
        speedMul: 0,
        umbrellaOn: inp.weather === 'hujan',
        routineState: 'chatting',
      };
    }
  }

  if (inp.todIdx >= 2 && inp.nearestBench && inp.npcIdx % 3 === 1) {
    const dist = Math.hypot(inp.curX - inp.nearestBench.x, inp.curZ - inp.nearestBench.z);
    return {
      targetX: inp.nearestBench.x,
      targetZ: inp.nearestBench.z,
      lookAtX: inp.nearestBench.x,
      lookAtZ: inp.nearestBench.z + 1.0,
      sitting: dist < 1.15,
      chatActive: false,
      speedMul: 0.9,
      umbrellaOn: inp.weather === 'hujan' && dist >= 1.15,
      routineState: 'bench_rest',
    };
  }

  return {
    targetX: inp.roamX,
    targetZ: inp.roamZ,
    lookAtX: inp.roamX,
    lookAtZ: inp.roamZ,
    sitting: false,
    chatActive: false,
    speedMul: inp.weather === 'hujan' ? 1.15 : 1.0,
    umbrellaOn: inp.weather === 'hujan',
    routineState: 'walking',
  };
}

export interface PropertyUpgradeTier {
  tier: number;
  name: string;
  cost: number;
  benefitText: string;
}

export const KOS_UPGRADE_TIERS: PropertyUpgradeTier[] = [
  { tier: 0, name: 'Kamar Kos Standar', cost: 0, benefitText: 'Kasur lipat & meja belajar dasar (+60 Energi).' },
  { tier: 1, name: 'Kos Rapi Ber-AC & Rak Buku', cost: 45000, benefitText: 'Tambah rak buku, lampu meja & AC (+85 Energi).' },
  { tier: 2, name: 'Studio Mahasiswa Dual-Monitor', cost: 95000, benefitText: 'Setup laptop produktivitas & kursi ergonomis (+100 Energi + 3 XP).' },
  { tier: 3, name: 'Apartemen Mini Mahasiswa Premium', cost: 180000, benefitText: 'Kulkas mini, sofa santai & pajangan trofi (+100 Energi + 15 Mood + 5 Rep).' },
];

export const BIZHUB_BOOTH_TIERS: PropertyUpgradeTier[] = [
  { tier: 0, name: 'Meja Lipat Start-Up Awal', cost: 0, benefitText: 'Pendapatan harian Rp12.000 saat diklaim.' },
  { tier: 1, name: 'Stan Tenda Produk Adbis', cost: 60000, benefitText: 'Pendapatan harian Rp25.000 + banner brand.' },
  { tier: 2, name: 'Kios Kaca & Mesin Kasir POS', cost: 130000, benefitText: 'Pendapatan harian Rp45.000 + etalase menyala.' },
  { tier: 3, name: 'Paviliun Bisnis Juara Polinema', cost: 240000, benefitText: 'Pendapatan harian Rp80.000 + trofi hologram emas.' },
];

export function upgradePlayerPropertyTier(
  money: number,
  currentTier: number,
  tiers: PropertyUpgradeTier[],
): { ok: true; nextTier: number; money: number; tierDef: PropertyUpgradeTier } | { ok: false; error: string } {
  const nextIdx = currentTier + 1;
  if (nextIdx >= tiers.length) {
    return { ok: false, error: 'Properti sudah mencapai level maksimal!' };
  }
  const target = tiers[nextIdx];
  if (money < target.cost) {
    return { ok: false, error: `Saldo kurang (butuh Rp${target.cost.toLocaleString('id-ID')}).` };
  }
  return {
    ok: true,
    nextTier: target.tier,
    money: money - target.cost,
    tierDef: target,
  };
}

export function computePassiveBizhubIncome(tier: number, todIdx: number): number {
  const base = [12000, 25000, 45000, 80000][Math.max(0, Math.min(3, Math.floor(tier)))];
  return todIdx === 0 ? Math.round(base * 1.25) : base;
}

export interface SecretCapsuleDef {
  id: string;
  title: string;
  hint: string;
  x: number;
  y: number;
  z: number;
  rewardMoney: number;
  rewardRep: number;
}

export const SECRET_CAPSULES: SecretCapsuleDef[] = [
  {
    id: 'sec_roof_aa',
    title: 'Kapsul Rahasia Atap Gedung AA',
    hint: 'Naik ke atas atap tertinggi Gedung Pusat AA melalui tangga/kanopi!',
    x: 0,
    y: 12.2,
    z: -21,
    rewardMoney: 30000,
    rewardRep: 12,
  },
  {
    id: 'sec_sawah_karangploso',
    title: 'Kapsul Agrowisata Teras Atas Sawah',
    hint: 'Telusuri pematang tertinggi Sawah Karangploso Barat di utara-barat!',
    x: -206.5,
    y: 1.5,
    z: -321.1,
    rewardMoney: 25000,
    rewardRep: 10,
  },
  {
    id: 'sec_behind_lighthouse',
    title: 'Peti Harta Mercusuar Selatan',
    hint: 'Jelajahi batu karang di sebelah timur Mercusuar Pantai Selatan!',
    x: 91,
    y: 0.45,
    z: 488.25,
    rewardMoney: 30000,
    rewardRep: 12,
  },
  {
    id: 'sec_jti_skydeck',
    title: 'Kapsul Inovasi Menara JTI',
    hint: 'Cari di beranda belakang Gedung JTI Tower di Sayap Barat!',
    x: -191.6,
    y: 0.6,
    z: -77,
    rewardMoney: 28000,
    rewardRep: 10,
  },
  {
    id: 'sec_pertamina_arch',
    title: 'Kapsul Energi Aula Pertamina',
    hint: 'Jelajahi taman panel belakang Aula Pertamina AM di Sayap Timur!',
    x: 193.4,
    y: 0.6,
    z: 31.5,
    rewardMoney: 28000,
    rewardRep: 10,
  },
];

export interface TodSunVectorResult {
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  dirX: number;
  dirY: number;
  dirZ: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
  fillHex: number;
  fillIntensity: number;
  exposure: number;
  archEmissiveFactor: number;
}

export function computeTodSunVector(todIdx: number, weather: string): TodSunVectorResult {
  let ox = 38;
  let oy = 46;
  let oz = 26;
  let hemiSkyHex = 0xb4ddf7;
  let hemiGroundHex = 0x3d5c32;
  let fillHex = 0x8cc2eb;
  let fillIntensity = 0.36;
  let exposure = 1.08;
  let archEmissiveFactor = 0;

  if (todIdx === 1) {
    // Warm golden-amber Malang sunset
    ox = -50;
    oy = 20;
    oz = 30;
    hemiSkyHex = 0xd99272;
    hemiGroundHex = 0x2a3038;
    fillHex = 0x7694c2;
    fillIntensity = 0.30;
    exposure = 1.06;
    archEmissiveFactor = 0.85;
  } else if (todIdx === 2) {
    // Crisp moonlit sapphire night
    ox = -32;
    oy = 46;
    oz = -36;
    hemiSkyHex = 0x4569a1;
    hemiGroundHex = 0x131d2b;
    fillHex = 0x365485;
    fillIntensity = 0.24;
    exposure = 0.96;
    archEmissiveFactor = 1.0;
  }

  if (weather === 'hujan') {
    fillIntensity *= 0.88;
    exposure = Math.min(exposure, 0.96);
    archEmissiveFactor = Math.max(archEmissiveFactor, 0.62);
  } else if (weather === 'berawan') {
    fillIntensity *= 0.94;
    exposure *= 0.98;
  }

  const len = Math.hypot(ox, oy, oz) || 1;
  return {
    offsetX: ox,
    offsetY: oy,
    offsetZ: oz,
    dirX: ox / len,
    dirY: oy / len,
    dirZ: oz / len,
    hemiSkyHex,
    hemiGroundHex,
    fillHex,
    fillIntensity,
    exposure,
    archEmissiveFactor,
  };
}

export interface FoliageWindResult {
  rx: number;
  rz: number;
}

export function computeFoliageWindAngle(
  timeSec: number,
  windStrength: number,
  phase: number,
  tier: number = 0,
): FoliageWindResult {
  const ws = Math.max(0.15, Math.min(2.2, windStrength));
  const tierMul = 1 + Math.max(0, Math.min(2, tier)) * 0.16;
  const gust = 0.72 + 0.28 * Math.sin(timeSec * 0.55 + phase * 0.35);
  const primary = Math.sin(timeSec * 1.55 + phase) * 0.044 * ws * tierMul * gust;
  const secondary = Math.cos(timeSec * 2.65 + phase * 1.37) * 0.018 * ws * tierMul;
  return {
    rx: primary * 0.48 + secondary * 0.65,
    rz: primary * 0.76 - secondary * 0.45,
  };
}

export interface PlayerKinematicsExtrasResult {
  turnBank: number;
  idleWeightShift: number;
  idleShiftX: number;
  dribbleArmDelta: number;
  ballLocalX: number;
  ballLocalY: number;
  ballLocalZ: number;
  ballRotX: number;
  ballRotY: number;
  ballRotZ: number;
}

export function computePlayerKinematicsExtras(
  timeSec: number,
  speedFactor: number,
  yawDeltaRad: number,
  hasBasketball: boolean,
  isIdle: boolean,
  phaseOffset: number = 0,
): PlayerKinematicsExtrasResult {
  const sf = Math.max(0, speedFactor);
  const rawBank = sf > 0.05 ? -yawDeltaRad * 1.35 * Math.min(1.2, sf * 0.75) : 0;
  const turnBank = Math.max(-0.14, Math.min(0.14, rawBank));

  const idleWeightShift = isIdle ? Math.sin(timeSec * 0.92 + phaseOffset) * 0.028 : 0;
  const idleShiftX = isIdle ? Math.sin(timeSec * 0.92 + phaseOffset) * 0.016 : 0;

  if (!hasBasketball) {
    return {
      turnBank,
      idleWeightShift,
      idleShiftX,
      dribbleArmDelta: 0,
      ballLocalX: 0.36,
      ballLocalY: 0.98,
      ballLocalZ: 0.12,
      ballRotX: 0,
      ballRotY: 0,
      ballRotZ: 0,
    };
  }

  if (isIdle) {
    // Rhythmic crisp basketball dribble right next to right hand outside varsity jacket
    const dribT = (timeSec * 1.55 + phaseOffset * 0.2) % 1;
    // Parabolic bounce: hits floor (y=0.14) cleanly at dribT = 0.5, lingers near hand at apex
    const u = dribT * 2 - 1; // -1..1
    const bounceArc = Math.min(1, u * u); // 1 at top, 0 at floor impact
    const ballLocalY = 0.145 + bounceArc * 0.62;
    const dribbleArmDelta = (1 - bounceArc) * 0.24;
    return {
      turnBank,
      idleWeightShift,
      idleShiftX,
      dribbleArmDelta,
      ballLocalX: 0.42,
      ballLocalY,
      ballLocalZ: 0.22,
      ballRotX: timeSec * 1.8,
      ballRotY: timeSec * 1.1,
      ballRotZ: 0.22,
    };
  }

  // While walking/running, cradle the basketball smoothly outside right hip/forearm
  const swing = Math.sin(timeSec * (7.2 + sf * 3.8) + phaseOffset);
  return {
    turnBank,
    idleWeightShift: 0,
    idleShiftX: 0,
    dribbleArmDelta: 0,
    ballLocalX: 0.48,
    ballLocalY: 0.94 + Math.abs(swing) * 0.035,
    ballLocalZ: 0.14 + swing * 0.09,
    ballRotX: timeSec * 0.6 + swing * 0.25,
    ballRotY: 0.4,
    ballRotZ: 0.2,
  };
}

