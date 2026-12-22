/**
 * Pure physics, vehicle dynamics, camera occlusion, traffic behavior,
 * weather gameplay modifiers, and economy/fatigue helpers for Kampus Quest v4.
 */

export type VehicleKind = 'walk' | 'bike' | 'scooter' | 'car' | 'bus';

export interface BoxVolume {
  x: number;
  z: number;
  hw: number;
  hd: number;
  minY?: number;
  h?: number;
}

export interface ObstacleCylinder {
  x: number;
  z: number;
  r: number;
  minY?: number;
  h?: number;
}

export interface SlopeAngles {
  pitch: number;
  roll: number;
}

export function clampNum(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Compute smooth terrain slope pitch & roll for grounded vehicles.
 * Positive pitch tilts nose down (+Z forward); negative tilts nose up.
 */
export function computeSlopeAngles(
  hFront: number,
  hBack: number,
  hRight: number,
  hLeft: number,
  sampleDist = 0.9
): SlopeAngles {
  const span = Math.max(0.2, sampleDist * 2);
  const rawPitch = Math.atan2(hBack - hFront, span);
  const rawRoll = Math.atan2(hLeft - hRight, span);
  return {
    pitch: clampNum(rawPitch, -0.32, 0.32),
    roll: clampNum(rawRoll, -0.24, 0.24),
  };
}

/**
 * Water depth drag and deep-water stall detection for walking & riding vehicles.
 */
export function computeWaterDragFactor(
  inWater: boolean,
  depth: number,
  vehicleId: VehicleKind
): { speedMul: number; stalled: boolean } {
  if (!inWater || depth <= 0.02) {
    return { speedMul: 1, stalled: false };
  }
  const d = clampNum(depth, 0, 1);
  if (vehicleId === 'walk') {
    return { speedMul: clampNum(1 - d * 0.45, 0.52, 1), stalled: false };
  }
  if (vehicleId === 'bike') {
    return { speedMul: clampNum(1 - d * 0.7, 0.3, 1), stalled: d > 0.65 };
  }
  // Motorized scooter / car / bus bog down and stall in deep water
  if (d > 0.45) {
    return { speedMul: 0.24, stalled: true };
  }
  return { speedMul: clampNum(1 - d * 0.85, 0.42, 1), stalled: false };
}

/**
 * Enforce realistic jump eligibility per transportation mode:
 * Cars, buses, and scooters cannot bunny-hop in midair.
 */
export function shouldAllowJump(
  vehicleId: VehicleKind,
  grounded: boolean,
  coyoteT: number,
  touchingWall: boolean,
  wallBoosts: number,
  airJumps: number,
  fromBuffer = false
): {
  allowed: boolean;
  kind: 'none' | 'primary' | 'wall' | 'air';
  jumpVy: number;
  reason?: string;
} {
  if (vehicleId === 'car' || vehicleId === 'bus' || vehicleId === 'scooter') {
    return { allowed: false, kind: 'none', jumpVy: 0, reason: 'vehicle_no_jump' };
  }
  if (vehicleId === 'bike') {
    if (grounded || coyoteT > 0) {
      return { allowed: true, kind: 'primary', jumpVy: 5.6 };
    }
    return { allowed: false, kind: 'none', jumpVy: 0, reason: 'bike_air_locked' };
  }
  if (grounded || coyoteT > 0) {
    return { allowed: true, kind: 'primary', jumpVy: 9.4 };
  }
  if (touchingWall && wallBoosts > 0) {
    return { allowed: true, kind: 'wall', jumpVy: 8.8 };
  }
  if (airJumps > 0 && !fromBuffer) {
    return { allowed: true, kind: 'air', jumpVy: 8.4 };
  }
  return { allowed: false, kind: 'none', jumpVy: 0 };
}

/**
 * Compute visible front-wheel steering yaw angle from turn angular velocity.
 */
export function computeFrontWheelSteer(
  angularDelta: number,
  speed: number,
  maxSteer = 0.42
): number {
  if (speed < 0.2) return 0;
  return clampNum(angularDelta * 2.2, -maxSteer, maxSteer);
}

/**
 * Step a road traffic vehicle along t in [0..1], braking when player is in lane
 * and decelerating smoothly before reversing at road ends.
 */
export function stepTrafficVehicle(
  curT: number,
  dir: number,
  baseSpeed: number,
  playerAheadDist: number,
  dt: number
): {
  t: number;
  dir: number;
  speedMul: number;
  braking: boolean;
  turning: boolean;
} {
  const safeDt = clampNum(dt, 0, 0.1);
  let brakeMul = 1;
  let braking = false;
  if (playerAheadDist >= 0 && playerAheadDist < 8.5) {
    braking = true;
    brakeMul = playerAheadDist <= 4.2 ? 0 : (playerAheadDist - 4.2) / 4.3;
  }

  let turnMul = 1;
  let turning = false;
  if (dir > 0 && curT > 0.94) {
    turning = true;
    turnMul = clampNum((1 - curT) / 0.06, 0.18, 1);
  } else if (dir < 0 && curT < 0.06) {
    turning = true;
    turnMul = clampNum(curT / 0.06, 0.18, 1);
  }

  const effMul = brakeMul * turnMul;
  let nextT = curT + baseSpeed * dir * effMul * safeDt;
  let nextDir = dir;
  if (nextT >= 1) {
    nextT = 1;
    nextDir = -1;
    turning = true;
  } else if (nextT <= 0) {
    nextT = 0;
    nextDir = 1;
    turning = true;
  }
  return {
    t: nextT,
    dir: nextDir,
    speedMul: effMul,
    braking,
    turning,
  };
}

export interface CourtBallState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  cooldown: number;
}

export interface CourtBounds {
  kind: 'futsal' | 'basket';
  hw: number;
  hd: number;
  goalHalfW?: number;
}

/**
 * Physics step for a 3D court ball (Futsal or Basketball) in local court coordinates.
 */
export function stepCourtBall3D(
  ball: CourtBallState,
  localPx: number,
  localPz: number,
  localPy: number,
  pvx: number,
  pvz: number,
  playerRadius: number,
  bounds: CourtBounds,
  dt: number
): {
  kicked: boolean;
  scoredSide: -1 | 0 | 1;
} {
  const safeDt = clampNum(dt, 0, 0.05);
  let kicked = false;
  let scoredSide: -1 | 0 | 1 = 0;
  if (ball.cooldown > 0) {
    ball.cooldown = Math.max(0, ball.cooldown - safeDt);
  }

  // Player kick / dribble impulse when close to ground height of ball
  const dx = ball.x - localPx;
  const dz = ball.z - localPz;
  const dist = Math.hypot(dx, dz);
  const hitR = playerRadius + ball.r + 0.18;
  if (dist < hitR && localPy < 1.35 && ball.y < 1.25 && ball.cooldown <= 0.1) {
    const nx = dist > 0.001 ? dx / dist : 0;
    const nz = dist > 0.001 ? dz / dist : 1;
    const pSpd = Math.hypot(pvx, pvz);
    const kickPower = Math.max(4.8, Math.min(13.5, 4.2 + pSpd * 0.95));
    ball.vx = nx * kickPower + pvx * 0.35;
    ball.vz = nz * kickPower + pvz * 0.35;
    ball.vy = bounds.kind === 'basket' ? Math.max(ball.vy, 4.6) : Math.max(ball.vy, 2.2);
    ball.x = localPx + nx * (hitR + 0.04);
    ball.z = localPz + nz * (hitR + 0.04);
    ball.cooldown = 0.16;
    kicked = true;
  }

  // Gravity & air integration
  ball.vy -= 18.5 * safeDt;
  ball.x += ball.vx * safeDt;
  ball.y += ball.vy * safeDt;
  ball.z += ball.vz * safeDt;

  if (ball.y <= ball.r) {
    ball.y = ball.r;
    if (Math.abs(ball.vy) > 1.1) {
      ball.vy = -ball.vy * (bounds.kind === 'basket' ? 0.68 : 0.56);
    } else {
      ball.vy = 0;
    }
    const groundDrag = Math.exp(-safeDt * 2.1);
    ball.vx *= groundDrag;
    ball.vz *= groundDrag;
  } else {
    const airDrag = Math.exp(-safeDt * 0.45);
    ball.vx *= airDrag;
    ball.vz *= airDrag;
  }

  // Side walls bounce
  if (ball.z > bounds.hd - ball.r) {
    ball.z = bounds.hd - ball.r;
    ball.vz = -Math.abs(ball.vz) * 0.72;
  } else if (ball.z < -bounds.hd + ball.r) {
    ball.z = -bounds.hd + ball.r;
    ball.vz = Math.abs(ball.vz) * 0.72;
  }

  // Endlines & Goal / Hoop check
  if (bounds.kind === 'futsal') {
    const gw = bounds.goalHalfW ?? 1.48;
    if (Math.abs(ball.x) >= bounds.hw - ball.r) {
      if (Math.abs(ball.z) <= gw && ball.y <= 2.05) {
        scoredSide = ball.x > 0 ? 1 : -1;
        ball.x = 0;
        ball.z = 0;
        ball.y = ball.r + 0.35;
        ball.vx = 0;
        ball.vy = 1.5;
        ball.vz = 0;
        ball.cooldown = 0.8;
      } else {
        ball.x = Math.sign(ball.x) * (bounds.hw - ball.r);
        ball.vx = -ball.vx * 0.72;
      }
    }
  } else {
    // Basketball court endlines + backboard/hoop zone
    if (Math.abs(ball.x) >= bounds.hw - ball.r) {
      if (Math.abs(ball.z) <= 0.85 && ball.y >= 1.55) {
        scoredSide = ball.x > 0 ? 1 : -1;
        ball.x = 0;
        ball.z = 0;
        ball.y = ball.r + 0.55;
        ball.vx = 0;
        ball.vy = 1.8;
        ball.vz = 0;
        ball.cooldown = 0.8;
      } else {
        ball.x = Math.sign(ball.x) * (bounds.hw - ball.r);
        ball.vx = -ball.vx * 0.72;
      }
    }
  }

  if (Math.hypot(ball.vx, ball.vz) < 0.04 && ball.y <= ball.r + 0.01) {
    ball.vx = 0;
    ball.vz = 0;
  }

  return { kicked, scoredSide };
}

/**
 * Clamp camera position against solid boxes AND solid obstacles (trees, pillars, walls).
 */
export function clampCameraWithObstacles(
  px: number,
  pz: number,
  cx: number,
  cz: number,
  py: number,
  boxes: BoxVolume[],
  obstacles: ObstacleCylinder[] = [],
  minT = 0.14
): { x: number; z: number; clipped: boolean } {
  let bestT = 1;
  let clipped = false;
  const camFloorY = Number.isFinite(py) ? py : 0;

  for (let bi = 0; bi < boxes.length; bi++) {
    const b = boxes[bi];
    const bMinY = typeof b.minY === 'number' ? b.minY : 0;
    const bTop = bMinY + (typeof b.h === 'number' ? b.h : 8.0);
    if (b.hd < 0.35 || b.hw < 0.35 || camFloorY >= bTop - 0.1 || bMinY > camFloorY + 3.2) {
      continue;
    }
    for (let s = 0.16; s <= 1.001; s += 0.06) {
      const sx = px + (cx - px) * s;
      const sz = pz + (cz - pz) * s;
      if (Math.abs(sx - b.x) < b.hw + 0.72 && Math.abs(sz - b.z) < b.hd + 0.72) {
        const safeT = Math.max(minT, s - 0.08);
        if (safeT < bestT) {
          bestT = safeT;
          clipped = true;
        }
        break;
      }
    }
  }

  for (let oi = 0; oi < obstacles.length; oi++) {
    const o = obstacles[oi];
    const oMinY = typeof o.minY === 'number' ? o.minY : 0;
    const oTop = oMinY + (typeof o.h === 'number' ? o.h : 4.0);
    if (o.r < 0.35 || oTop < camFloorY + 1.2 || oMinY > camFloorY + 3.2) {
      continue;
    }
    for (let s = 0.18; s <= 1.001; s += 0.07) {
      const sx = px + (cx - px) * s;
      const sz = pz + (cz - pz) * s;
      if (Math.hypot(sx - o.x, sz - o.z) < o.r + 0.52) {
        const safeT = Math.max(minT, s - 0.08);
        if (safeT < bestT) {
          bestT = safeT;
          clipped = true;
        }
        break;
      }
    }
  }

  return {
    x: px + (cx - px) * bestT,
    z: pz + (cz - pz) * bestT,
    clipped,
  };
}

/**
 * Weather effects on movement traction and player energy fatigue.
 */
export function computeWeatherGameplayEffects(
  weatherKind: 'cerah' | 'berawan' | 'hujan',
  vehicleId: VehicleKind,
  isIndoors: boolean,
  isMoving: boolean,
  dt: number
): {
  energyDrain: number;
  accelMul: number;
  decelMul: number;
  speedMul: number;
  rainProtected: boolean;
} {
  if (isIndoors || weatherKind !== 'hujan') {
    return {
      energyDrain: 0,
      accelMul: 1,
      decelMul: 1,
      speedMul: 1,
      rainProtected: true,
    };
  }
  const rainProtected = vehicleId === 'car' || vehicleId === 'bus';
  const isWheeled = vehicleId !== 'walk';
  const energyDrain = rainProtected
    ? 0
    : (isMoving ? 0.52 : 0.22) * Math.max(0, dt);
  return {
    energyDrain,
    accelMul: isWheeled ? 0.82 : 0.92,
    decelMul: isWheeled ? 0.68 : 0.88,
    speedMul: rainProtected ? 0.95 : 0.88,
    rainProtected,
  };
}

/**
 * Compute balanced weekly stipend minus living/transport upkeep.
 */
export function computeWeeklyLivingDelta(
  baseAllowance = 100000,
  baseUpkeep = 35000
): {
  gross: number;
  upkeep: number;
  net: number;
} {
  const gross = Math.max(0, Math.round(baseAllowance));
  const upkeep = Math.min(gross, Math.max(0, Math.round(baseUpkeep)));
  return {
    gross,
    upkeep,
    net: gross - upkeep,
  };
}

/**
 * Evaluate stamina fatigue speed penalty & exhaustion threshold.
 */
export function evaluateStaminaStatus(energy: number): {
  fatigued: boolean;
  exhausted: boolean;
  walkSpeedMul: number;
} {
  if (energy <= 0) {
    return { fatigued: true, exhausted: true, walkSpeedMul: 0.68 };
  }
  if (energy < 15) {
    return { fatigued: true, exhausted: false, walkSpeedMul: 0.82 };
  }
  return { fatigued: false, exhausted: false, walkSpeedMul: 1 };
}

export interface RoadWaypoint {
  x: number;
  z: number;
}

export interface RouteVehicleState {
  segIdx: number;
  segT: number;
  x: number;
  z: number;
  yaw: number;
  speedMul: number;
  braking: boolean;
  turning: boolean;
}

/**
 * Step a closed-loop road vehicle across multiple intersection waypoints with
 * smooth cornering slowdown, player proximity braking, and exact yaw/steering computation.
 */
export function stepRoadRouteVehicle(
  waypoints: RoadWaypoint[],
  state: { segIdx: number; segT: number },
  baseSpeedMps: number,
  playerX: number,
  playerZ: number,
  dt: number
): RouteVehicleState {
  if (!waypoints.length) {
    return { segIdx: 0, segT: 0, x: 0, z: 0, yaw: 0, speedMul: 0, braking: false, turning: false };
  }
  if (waypoints.length === 1) {
    return { segIdx: 0, segT: 0, x: waypoints[0].x, z: waypoints[0].z, yaw: 0, speedMul: 0, braking: false, turning: false };
  }
  const safeDt = clampNum(dt, 0, 0.1);
  const n = waypoints.length;
  let segIdx = ((state.segIdx % n) + n) % n;
  let segT = clampNum(state.segT, 0, 1);

  const a = waypoints[segIdx];
  const b = waypoints[(segIdx + 1) % n];
  const segDx = b.x - a.x;
  const segDz = b.z - a.z;
  const segLen = Math.max(0.5, Math.hypot(segDx, segDz));
  const dirX = segDx / segLen;
  const dirZ = segDz / segLen;
  const curX = a.x + segDx * segT;
  const curZ = a.z + segDz * segT;

  // Check if player is directly in front of vehicle along its travel lane
  const toPx = playerX - curX;
  const toPz = playerZ - curZ;
  const fwdDist = toPx * dirX + toPz * dirZ;
  const latDist = Math.abs(-toPx * dirZ + toPz * dirX);
  let brakeMul = 1;
  let braking = false;
  if (fwdDist >= 0 && fwdDist < 9.2 && latDist < 2.5) {
    braking = true;
    brakeMul = fwdDist <= 4.3 ? 0 : (fwdDist - 4.3) / 4.9;
  }

  // Slow slightly near intersection corners (segT near 0 or 1)
  const distToCorner = Math.min(segT * segLen, (1 - segT) * segLen);
  const turning = distToCorner < 7.5;
  const cornerMul = turning ? clampNum(0.42 + (distToCorner / 7.5) * 0.58, 0.42, 1) : 1;

  const effMul = brakeMul * cornerMul;
  const advanceM = Math.max(0, baseSpeedMps) * effMul * safeDt;
  segT += advanceM / segLen;
  while (segT >= 1) {
    segT -= 1;
    segIdx = (segIdx + 1) % n;
  }

  const na = waypoints[segIdx];
  const nb = waypoints[(segIdx + 1) % n];
  const nx = na.x + (nb.x - na.x) * segT;
  const nz = na.z + (nb.z - na.z) * segT;
  const yaw = Math.atan2(nb.x - na.x, nb.z - na.z);

  return {
    segIdx,
    segT,
    x: nx,
    z: nz,
    yaw,
    speedMul: effMul,
    braking,
    turning,
  };
}

/**
 * Energy-conserving 3D roller coaster speed update: climbs slowly up hills
 * and accelerates down drops for authentic coaster rhythm.
 */
export function stepCoasterPhysics(
  tCur: number,
  curSpeed: number,
  slopeDy: number,
  dt: number
): { t: number; speed: number } {
  const safeDt = clampNum(dt, 0, 0.05);
  // Downward slope (slopeDy < 0) boosts coaster speed; steep climb slows toward lift-hill min
  const accel = -slopeDy * 0.22;
  const targetMin = 0.068;
  const targetMax = 0.21;
  const nextSpeed = clampNum(curSpeed + accel * safeDt, targetMin, targetMax);
  const nextT = (tCur + nextSpeed * safeDt) % 1;
  return { t: nextT < 0 ? nextT + 1 : nextT, speed: nextSpeed };
}

export interface InteractivePropState {
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  rotX: number;
  rotZ: number;
  homeX: number;
  homeZ: number;
  maxRoamRadius: number;
}

/**
 * Lightweight physical prop simulation (pushable cones, crates, beach balls)
 * with player/vehicle bump impulse, friction decay, and elastic tether within area.
 */
export function stepInteractiveProp(
  prop: InteractivePropState,
  playerX: number,
  playerZ: number,
  playerVx: number,
  playerVz: number,
  playerRadius: number,
  dt: number
): { bumped: boolean; speed: number } {
  const safeDt = clampNum(dt, 0, 0.05);
  let bumped = false;

  const dx = prop.x - playerX;
  const dz = prop.z - playerZ;
  const dist = Math.hypot(dx, dz);
  const minDist = prop.radius + playerRadius;

  if (dist < minDist) {
    const nx = dist > 0.001 ? dx / dist : 0;
    const nz = dist > 0.001 ? dz / dist : 1;
    const pushOut = minDist - dist + 0.03;
    prop.x += nx * pushOut;
    prop.z += nz * pushOut;
    const pSpd = Math.hypot(playerVx, playerVz);
    const impulse = Math.max(2.6, Math.min(11.5, 2.2 + pSpd * 0.88));
    prop.vx = nx * impulse + playerVx * 0.28;
    prop.vz = nz * impulse + playerVz * 0.28;
    bumped = true;
  }

  prop.x += prop.vx * safeDt;
  prop.z += prop.vz * safeDt;
  prop.rotZ -= (prop.vx * safeDt) / Math.max(0.15, prop.radius);
  prop.rotX += (prop.vz * safeDt) / Math.max(0.15, prop.radius);

  // Soft bounce inside zone tether radius so props never vanish into ocean/infinity
  const hDx = prop.x - prop.homeX;
  const hDz = prop.z - prop.homeZ;
  const hDist = Math.hypot(hDx, hDz);
  if (hDist > prop.maxRoamRadius && hDist > 0.001) {
    const hnx = hDx / hDist;
    const hnz = hDz / hDist;
    prop.x = prop.homeX + hnx * prop.maxRoamRadius;
    prop.z = prop.homeZ + hnz * prop.maxRoamRadius;
    const vn = prop.vx * hnx + prop.vz * hnz;
    if (vn > 0) {
      prop.vx -= 1.65 * vn * hnx;
      prop.vz -= 1.65 * vn * hnz;
    }
  }

  const drag = Math.exp(-safeDt * 3.4);
  prop.vx *= drag;
  prop.vz *= drag;
  const speed = Math.hypot(prop.vx, prop.vz);
  if (speed < 0.03) {
    prop.vx = 0;
    prop.vz = 0;
  }

  return { bumped, speed };
}

/**
 * Evaluate atmospheric & environmental response to current weather and time of day.
 */
export function computeRainEnvironmentState(
  weatherKind: 'cerah' | 'berawan' | 'hujan',
  timeSec: number,
  isIndoors: boolean
): {
  isRainingOutdoors: boolean;
  umbrellasOpen: boolean;
  puddleOpacity: number;
  windStrength: number;
  lightningFlash: number;
} {
  if (isIndoors || weatherKind !== 'hujan') {
    const breeze = weatherKind === 'berawan' ? 0.45 : 0.24;
    return {
      isRainingOutdoors: false,
      umbrellasOpen: false,
      puddleOpacity: 0,
      windStrength: isIndoors ? 0 : breeze,
      lightningFlash: 0,
    };
  }
  // Occasional dramatic lightning pulse every ~19s during heavy rain
  const cyc = ((timeSec % 19) + 19) % 19;
  const flash = cyc < 0.28 ? Math.sin((cyc / 0.28) * Math.PI) * 0.85 : 0;
  return {
    isRainingOutdoors: true,
    umbrellasOpen: true,
    puddleOpacity: 0.48,
    windStrength: 1.0,
    lightningFlash: flash,
  };
}

