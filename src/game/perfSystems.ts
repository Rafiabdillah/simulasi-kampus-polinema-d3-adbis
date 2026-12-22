/**
 * Performance & Spatial Indexing Systems for Kampus Quest v4.
 * Pure TypeScript helpers designed for zero-allocation per-frame lookups,
 * camera-culling dirty checks, and smart shadow update scheduling.
 */
import type { BoxVolume, ObstacleCylinder } from './physicsAndLogic.ts';

export interface SpatialHashGrid2D {
  cellSize: number;
  invCellSize: number;
  boxes: BoxVolume[];
  obstacles: ObstacleCylinder[];
  boxCells: Map<number, number[]>;
  obsCells: Map<number, number[]>;
  boxStamp: number[];
  obsStamp: number[];
  queryToken: number;
}

export interface CullCameraPose {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  fov: number;
  indoors: boolean;
  cullScale: number;
}

const CELL_OFFSET = 2048;
const CELL_STRIDE = 4096;

function packCellKey(cx: number, cz: number): number {
  return (cx + CELL_OFFSET) * CELL_STRIDE + (cz + CELL_OFFSET);
}

function insertBoxIndex(grid: SpatialHashGrid2D, idx: number, box: BoxVolume): void {
  const inv = grid.invCellSize;
  const hw = Math.max(0.01, box.hw || 0);
  const hd = Math.max(0.01, box.hd || 0);
  const minCx = Math.floor((box.x - hw) * inv);
  const maxCx = Math.floor((box.x + hw) * inv);
  const minCz = Math.floor((box.z - hd) * inv);
  const maxCz = Math.floor((box.z + hd) * inv);

  for (let cx = minCx; cx <= maxCx; cx++) {
    for (let cz = minCz; cz <= maxCz; cz++) {
      const key = packCellKey(cx, cz);
      let bucket = grid.boxCells.get(key);
      if (!bucket) {
        bucket = [];
        grid.boxCells.set(key, bucket);
      }
      bucket.push(idx);
    }
  }
}

function insertObstacleIndex(grid: SpatialHashGrid2D, idx: number, obs: ObstacleCylinder): void {
  const inv = grid.invCellSize;
  const r = Math.max(0.01, obs.r || 0);
  const minCx = Math.floor((obs.x - r) * inv);
  const maxCx = Math.floor((obs.x + r) * inv);
  const minCz = Math.floor((obs.z - r) * inv);
  const maxCz = Math.floor((obs.z + r) * inv);

  for (let cx = minCx; cx <= maxCx; cx++) {
    for (let cz = minCz; cz <= maxCz; cz++) {
      const key = packCellKey(cx, cz);
      let bucket = grid.obsCells.get(key);
      if (!bucket) {
        bucket = [];
        grid.obsCells.set(key, bucket);
      }
      bucket.push(idx);
    }
  }
}

/**
 * Build a 2D spatial hash grid indexing static AABB boxes and cylindrical obstacles.
 */
export function createSpatialGrid(
  boxes: readonly BoxVolume[],
  obstacles: readonly ObstacleCylinder[],
  cellSize = 16
): SpatialHashGrid2D {
  const safeCellSize = Math.max(2, cellSize);
  const grid: SpatialHashGrid2D = {
    cellSize: safeCellSize,
    invCellSize: 1 / safeCellSize,
    boxes: boxes.slice(),
    obstacles: obstacles.slice(),
    boxCells: new Map(),
    obsCells: new Map(),
    boxStamp: new Array(boxes.length).fill(0),
    obsStamp: new Array(obstacles.length).fill(0),
    queryToken: 0,
  };

  for (let i = 0; i < grid.boxes.length; i++) {
    insertBoxIndex(grid, i, grid.boxes[i]);
  }
  for (let i = 0; i < grid.obstacles.length; i++) {
    insertObstacleIndex(grid, i, grid.obstacles[i]);
  }
  return grid;
}

/**
 * Incrementally add a static box after grid creation (e.g. dynamic props).
 */
export function addBoxToSpatialGrid(grid: SpatialHashGrid2D, box: BoxVolume): void {
  const idx = grid.boxes.length;
  grid.boxes.push(box);
  grid.boxStamp.push(0);
  insertBoxIndex(grid, idx, box);
}

/**
 * Incrementally add a static obstacle after grid creation.
 */
export function addObstacleToSpatialGrid(grid: SpatialHashGrid2D, obs: ObstacleCylinder): void {
  const idx = grid.obstacles.length;
  grid.obstacles.push(obs);
  grid.obsStamp.push(0);
  insertObstacleIndex(grid, idx, obs);
}

/**
 * Query boxes & obstacles overlapping a 2D square region centered at (x, z) with half-extent radius.
 * Writes directly into caller-provided arrays (cleared via .length = 0) with zero duplicates
 * and zero per-call object/Set allocations.
 */
export function querySpatialGrid(
  grid: SpatialHashGrid2D,
  x: number,
  z: number,
  radius: number,
  outBoxes: BoxVolume[],
  outObstacles: ObstacleCylinder[]
): void {
  outBoxes.length = 0;
  outObstacles.length = 0;

  let token = grid.queryToken + 1;
  if (token >= 2147483640) {
    grid.boxStamp.fill(0);
    grid.obsStamp.fill(0);
    token = 1;
  }
  grid.queryToken = token;

  const inv = grid.invCellSize;
  const r = Math.max(0.1, radius);
  const minCx = Math.floor((x - r) * inv);
  const maxCx = Math.floor((x + r) * inv);
  const minCz = Math.floor((z - r) * inv);
  const maxCz = Math.floor((z + r) * inv);

  for (let cx = minCx; cx <= maxCx; cx++) {
    for (let cz = minCz; cz <= maxCz; cz++) {
      const key = packCellKey(cx, cz);

      const bBucket = grid.boxCells.get(key);
      if (bBucket) {
        for (let i = 0; i < bBucket.length; i++) {
          const idx = bBucket[i];
          if (grid.boxStamp[idx] !== token) {
            grid.boxStamp[idx] = token;
            outBoxes.push(grid.boxes[idx]);
          }
        }
      }

      const oBucket = grid.obsCells.get(key);
      if (oBucket) {
        for (let i = 0; i < oBucket.length; i++) {
          const idx = oBucket[i];
          if (grid.obsStamp[idx] !== token) {
            grid.obsStamp[idx] = token;
            outObstacles.push(grid.obstacles[idx]);
          }
        }
      }
    }
  }
}

/**
 * Dirty check for camera pose changes before running frustum culling across hundreds of world objects.
 */
export function hasCullCameraPoseChanged(prev: CullCameraPose | null, next: CullCameraPose): boolean {
  if (!prev) return true;
  if (prev.indoors !== next.indoors) return true;
  if (prev.cullScale !== next.cullScale) return true;

  const dx = next.x - prev.x;
  const dy = next.y - prev.y;
  const dz = next.z - prev.z;
  if (dx * dx + dy * dy + dz * dz >= 0.015) return true;

  let dYaw = Math.abs(next.yaw - prev.yaw);
  if (dYaw > Math.PI) dYaw = Math.abs(Math.PI * 2 - dYaw);
  if (dYaw >= 0.008) return true;

  if (Math.abs(next.pitch - prev.pitch) >= 0.008) return true;
  if (Math.abs(next.fov - prev.fov) >= 0.25) return true;

  return false;
}

/**
 * Smart directional shadow map refresh cadence:
 * Keeps shadows permanently enabled and visually crisp while avoiding redundant shadow-pass
 * re-renders when the camera/sun hasn't snapped and frame cadence permits reuse.
 */
export function shouldUpdateShadowMap(
  frameIdx: number,
  isIndoors: boolean,
  isSoftwareGl: boolean,
  sunSnapped: boolean,
  cameraMovedDistSq: number,
  shadowStride = 1
): boolean {
  if (isIndoors) return false;
  if (shadowStride >= 4) return false;
  if (sunSnapped) return true;
  if (isSoftwareGl) {
    return cameraMovedDistSq > 9 || (frameIdx & 3) === 0;
  }
  const stride = shadowStride > 1 ? shadowStride : 1;
  if (stride > 1) {
    if (cameraMovedDistSq > 16) return true;
    return frameIdx % stride === 0;
  }
  if (cameraMovedDistSq > 4) return true;
  return (frameIdx & 1) === 0;
}

export type PerfTier = 'ultra' | 'balanced' | 'boost60' | 'eco' | 'software' | 'light';
export type ShadowMapQuality = 'pcf_soft' | 'pcf' | 'basic' | 'off';
export type ShadowMapResolution = 2048 | 1024 | 512 | 0;

export interface DeviceCapabilities {
  isSoftwareGl: boolean;
  isLightMode?: boolean;
  devicePixelRatio?: number;
  deviceMemoryGb?: number | null;
  hardwareConcurrency?: number | null;
  saveData?: boolean;
  effectiveType?: string | null;
  maxTextureSize?: number | null;
  gpuRenderer?: string | null;
  viewportWidth?: number;
  viewportHeight?: number;
  isCoarsePointer?: boolean;
}

export interface QualityTierProfile {
  tier: PerfTier;
  dprScale: number;
  maxDpr: number;
  minDpr: number;
  cullScale: number;
  particleFrac: number;
  shadowEnabled: boolean;
  shadowMapSize: ShadowMapResolution;
  shadowType: ShadowMapQuality;
  shadowStride: 1 | 2 | 3 | 4;
}

export interface PerfGovernorState {
  dprScale: number;
  cullScale: number;
  particleFrac: number;
  shadowStride: number;
  shadowEnabled: boolean;
  shadowMapSize: ShadowMapResolution;
  shadowType: ShadowMapQuality;
  maxDpr: number;
  minDpr: number;
  deviceTier: PerfTier;
  tier: PerfTier;
  lastAdjustAtMs: number;
  lastShadowChangeAtMs: number;
  slowStreak: number;
  fastStreak: number;
}

export interface PerfGovernorStepResult {
  changed: boolean;
  dprChanged: boolean;
  shadowChanged: boolean;
  tierChanged: boolean;
}

const SHADOW_LADDER: ReadonlyArray<{
  tier: 'ultra' | 'balanced' | 'boost60' | 'eco';
  enabled: boolean;
  mapSize: ShadowMapResolution;
  type: ShadowMapQuality;
  stride: 1 | 2 | 3 | 4;
}> = [
  { tier: 'eco', enabled: false, mapSize: 0, type: 'off', stride: 4 },
  { tier: 'boost60', enabled: true, mapSize: 512, type: 'basic', stride: 3 },
  { tier: 'balanced', enabled: true, mapSize: 1024, type: 'pcf', stride: 2 },
  { tier: 'ultra', enabled: true, mapSize: 2048, type: 'pcf_soft', stride: 1 },
];

function shadowLadderIndex(size: ShadowMapResolution, enabled: boolean): number {
  if (!enabled || size <= 0) return 0;
  if (size <= 512) return 1;
  if (size <= 1024) return 2;
  return 3;
}

function tierCeilingShadowIndex(deviceTier: PerfTier): number {
  if (deviceTier === 'software' || deviceTier === 'light') return 0;
  if (deviceTier === 'eco') return 1;
  if (deviceTier === 'boost60') return 2;
  return 3;
}

const LOW_TIER_GPU_RE =
  /Mali-[4TG]|Adreno\s*\(TM\)\s*[2-5]\d\d|PowerVR|Intel.*HD\s*(2|3|4|5)\d\d|Intel.*GMA|Vega\s*[36]|Apple\s*A(?:7|8|9|10)\b/i;
const HIGH_TIER_GPU_RE =
  /RTX|GTX\s*1[06]|GTX\s*[2-9]|Radeon\s*RX\s*[5-9]|Apple\s*M[1-9]|Apple\s*A1[4-9]|Adreno\s*\(TM\)\s*[78]\d\d/i;

/**
 * Classifies device rendering capabilities to select a conservative, smooth initial profile.
 * Software WebGL detection uses the GPU renderer string (passed via isSoftwareGl), never UA sniffing,
 * and only affects rendering cost (pixel ratio & shadows) without altering scene content.
 */
export function detectDeviceQualityProfile(caps: DeviceCapabilities): QualityTierProfile {
  if (caps.isSoftwareGl) {
    return {
      tier: 'software',
      dprScale: 1.0,
      maxDpr: 1.0,
      minDpr: 1.0,
      cullScale: 1.0,
      particleFrac: 1.0,
      shadowEnabled: false,
      shadowMapSize: 0,
      shadowType: 'off',
      shadowStride: 4,
    };
  }
  if (caps.isLightMode) {
    return {
      tier: 'light',
      dprScale: 1.0,
      maxDpr: 1.0,
      minDpr: 1.0,
      cullScale: 0.9,
      particleFrac: 0.6,
      shadowEnabled: false,
      shadowMapSize: 0,
      shadowType: 'off',
      shadowStride: 4,
    };
  }

  let score = 0;
  const mem = caps.deviceMemoryGb;
  if (typeof mem === 'number' && Number.isFinite(mem) && mem > 0) {
    if (mem <= 2) score -= 3;
    else if (mem <= 4) score -= 2;
    else if (mem >= 8) score += 1;
  }

  const cores = caps.hardwareConcurrency;
  if (typeof cores === 'number' && Number.isFinite(cores) && cores > 0) {
    if (cores <= 2) score -= 3;
    else if (cores <= 4) score -= 1;
    else if (cores >= 8) score += 1;
  }

  if (caps.saveData) score -= 2;
  if (caps.effectiveType === 'slow-2g' || caps.effectiveType === '2g') score -= 1;

  const maxTex = caps.maxTextureSize;
  if (typeof maxTex === 'number' && Number.isFinite(maxTex) && maxTex > 0) {
    if (maxTex < 4096) score -= 3;
    else if (maxTex < 8192) score -= 1;
  }

  const gpu = typeof caps.gpuRenderer === 'string' ? caps.gpuRenderer : '';
  if (gpu) {
    if (LOW_TIER_GPU_RE.test(gpu)) score -= 2;
    else if (HIGH_TIER_GPU_RE.test(gpu)) score += 1;
  }

  const dpr = typeof caps.devicePixelRatio === 'number' && Number.isFinite(caps.devicePixelRatio)
    ? Math.max(1, caps.devicePixelRatio)
    : 1;
  const vw = typeof caps.viewportWidth === 'number' && Number.isFinite(caps.viewportWidth) ? caps.viewportWidth : 0;
  const vh = typeof caps.viewportHeight === 'number' && Number.isFinite(caps.viewportHeight) ? caps.viewportHeight : 0;
  if (caps.isCoarsePointer && vw * vh * dpr * dpr > 2_500_000) {
    score -= 1;
  }

  let profile: QualityTierProfile;
  if (score <= -4) {
    profile = {
      tier: 'eco',
      dprScale: 0.75,
      maxDpr: 1.0,
      minDpr: 0.65,
      cullScale: 0.72,
      particleFrac: 0.5,
      shadowEnabled: false,
      shadowMapSize: 0,
      shadowType: 'off',
      shadowStride: 4,
    };
  } else if (score <= -2) {
    profile = {
      tier: 'boost60',
      dprScale: 0.85,
      maxDpr: 1.25,
      minDpr: 0.68,
      cullScale: 0.82,
      particleFrac: 0.7,
      shadowEnabled: true,
      shadowMapSize: 512,
      shadowType: 'basic',
      shadowStride: 3,
    };
  } else if (score === -1) {
    profile = {
      tier: 'balanced',
      dprScale: 0.92,
      maxDpr: 1.5,
      minDpr: 0.7,
      cullScale: 0.92,
      particleFrac: 0.85,
      shadowEnabled: true,
      shadowMapSize: 1024,
      shadowType: 'pcf',
      shadowStride: 2,
    };
  } else {
    profile = {
      tier: 'ultra',
      dprScale: 1.0,
      maxDpr: 2.0,
      minDpr: 0.7,
      cullScale: 1.0,
      particleFrac: 1.0,
      shadowEnabled: true,
      shadowMapSize: 2048,
      shadowType: 'pcf_soft',
      shadowStride: 1,
    };
  }

  if (typeof maxTex === 'number' && maxTex > 0 && maxTex < 2048 && profile.shadowMapSize > 1024) {
    profile.shadowMapSize = 1024;
  }
  return profile;
}

export function createPerfGovernorState(initialProfile?: QualityTierProfile): PerfGovernorState {
  if (initialProfile) {
    return {
      dprScale: initialProfile.dprScale,
      cullScale: initialProfile.cullScale,
      particleFrac: initialProfile.particleFrac,
      shadowStride: initialProfile.shadowStride,
      shadowEnabled: initialProfile.shadowEnabled,
      shadowMapSize: initialProfile.shadowMapSize,
      shadowType: initialProfile.shadowType,
      maxDpr: initialProfile.maxDpr,
      minDpr: initialProfile.minDpr,
      deviceTier: initialProfile.tier,
      tier: initialProfile.tier,
      lastAdjustAtMs: 0,
      lastShadowChangeAtMs: -10000,
      slowStreak: 0,
      fastStreak: 0,
    };
  }
  return {
    dprScale: 1.0,
    cullScale: 1.0,
    particleFrac: 1.0,
    shadowStride: 1,
    shadowEnabled: true,
    shadowMapSize: 2048,
    shadowType: 'pcf_soft',
    maxDpr: 2.0,
    minDpr: 0.7,
    deviceTier: 'ultra',
    tier: 'ultra',
    lastAdjustAtMs: 0,
    lastShadowChangeAtMs: -10000,
    slowStreak: 0,
    fastStreak: 0,
  };
}

/**
 * Computes the effective WebGLRenderer pixel ratio from the hardware DPR and governor state.
 * Unlike clamping only the upper bound, scaling the clamped base DPR lets even 1.0 DPR low-end
 * laptops drop down to minDpr (0.65-0.70) to cut fragment fillrate by up to ~55%.
 */
export function computeTargetPixelRatio(
  devicePixelRatio: number,
  state: Pick<PerfGovernorState, 'dprScale' | 'maxDpr' | 'minDpr'>,
  isSoftwareGl: boolean,
  isLightMode: boolean
): number {
  if (isSoftwareGl || isLightMode) return 1;
  const rawDpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
  const baseDpr = Math.min(Math.max(rawDpr, 1), state.maxDpr || 2);
  const minDpr = Math.max(0.5, state.minDpr || 0.7);
  const scaled = Math.min(state.maxDpr || 2, Math.max(minDpr, baseDpr * state.dprScale));
  return Math.round(scaled * 100) / 100;
}

/**
 * Outlier-resistant exponential moving average for raw frame durations (ms).
 * Ignores pause/tab-resume spikes (>= 500ms) and clamps transient GC hitches to 80ms so
 * single-frame pauses never trigger false quality downgrades.
 */
export function sampleFrameMs(
  prevAvgMs: number,
  rawMs: number,
  isResuming: boolean,
  alpha = 0.14
): number {
  if (isResuming || !Number.isFinite(rawMs) || rawMs <= 0 || rawMs >= 500) {
    return prevAvgMs;
  }
  const clamped = Math.min(80, Math.max(4, rawMs));
  return prevAvgMs + (clamped - prevAvgMs) * alpha;
}

/**
 * Detailed adaptive 60 FPS governor:
 * - Never scales down under software WebGL (already capped) or light mode.
 * - Uses hysteresis (< 15.8ms vs > 20.5ms) + streak counters + shadow rebuild cooldown
 *   so hardware at 60 FPS stays crisp and shadow maps never thrash.
 * - Dynamically tunes DPR scale, shadow map size (2048 -> 1024 -> 512 -> off),
 *   shadow filter type (pcf_soft -> pcf -> basic -> off), shadow stride, culling, and particles.
 */
export function stepPerfGovernorDetailed(
  state: PerfGovernorState,
  avgFrameMs: number,
  nowMs: number,
  isSoftwareGl: boolean,
  isLightMode: boolean
): PerfGovernorStepResult {
  const result: PerfGovernorStepResult = {
    changed: false,
    dprChanged: false,
    shadowChanged: false,
    tierChanged: false,
  };
  if (isSoftwareGl || isLightMode || !Number.isFinite(avgFrameMs) || avgFrameMs <= 0) {
    return result;
  }
  if (nowMs - state.lastAdjustAtMs < 650) {
    return result;
  }

  const prevTier = state.tier;
  const maxShadowIdx = tierCeilingShadowIndex(state.deviceTier || 'ultra');
  const curShadowIdx = shadowLadderIndex(state.shadowMapSize, state.shadowEnabled);
  const shadowCooldownOk = nowMs - (state.lastShadowChangeAtMs ?? -10000) >= 2400;
  const shadowUpgradeCooldownOk = nowMs - (state.lastShadowChangeAtMs ?? -10000) >= 3500;

  if (avgFrameMs > 20.5) {
    state.slowStreak = (state.slowStreak || 0) + 1;
    state.fastStreak = 0;

    const dprDrop = avgFrameMs > 28 ? 0.1 : 0.06;
    const nextDpr = Math.max(0.68, Math.round((state.dprScale - dprDrop) * 100) / 100);
    const nextCull = Math.max(0.7, Math.round((state.cullScale - 0.05) * 100) / 100);
    const nextPart = Math.max(0.5, Math.round((state.particleFrac - 0.15) * 100) / 100);
    const nextStride = !state.shadowEnabled ? 4 : avgFrameMs > 25 ? 3 : 2;

    if (nextDpr !== state.dprScale) {
      state.dprScale = nextDpr;
      result.dprChanged = true;
      result.changed = true;
    }
    if (nextCull !== state.cullScale || nextPart !== state.particleFrac || nextStride !== state.shadowStride) {
      state.cullScale = nextCull;
      state.particleFrac = nextPart;
      state.shadowStride = nextStride;
      result.changed = true;
    }

    if (shadowCooldownOk && curShadowIdx > 0) {
      let targetShadowIdx = curShadowIdx;
      if (curShadowIdx === 3 && (state.slowStreak >= 2 || avgFrameMs > 27)) {
        targetShadowIdx = 2;
      } else if (curShadowIdx === 2 && (state.slowStreak >= 3 || avgFrameMs > 30)) {
        targetShadowIdx = 1;
      } else if (curShadowIdx === 1 && state.dprScale <= 0.8 && (state.slowStreak >= 4 || avgFrameMs > 36)) {
        targetShadowIdx = 0;
      }
      if (targetShadowIdx !== curShadowIdx) {
        const step = SHADOW_LADDER[targetShadowIdx];
        state.shadowEnabled = step.enabled;
        state.shadowMapSize = step.mapSize;
        state.shadowType = step.type;
        state.shadowStride = Math.max(state.shadowStride, step.stride);
        state.lastShadowChangeAtMs = nowMs;
        result.shadowChanged = true;
        result.changed = true;
      }
    }

    state.tier = !state.shadowEnabled
      ? 'eco'
      : state.dprScale <= 0.84 || state.shadowMapSize <= 512
        ? 'boost60'
        : 'balanced';
    state.lastAdjustAtMs = nowMs;
  } else if (avgFrameMs < 15.8) {
    state.fastStreak = (state.fastStreak || 0) + 1;
    state.slowStreak = 0;

    const canRecoverDpr = state.dprScale < 1.0 || state.cullScale < 1.0 || state.particleFrac < 1.0 || state.shadowStride > 1;
    const canRecoverShadow = curShadowIdx < maxShadowIdx;

    if (canRecoverDpr || (canRecoverShadow && shadowUpgradeCooldownOk && state.fastStreak >= 3)) {
      const nextDpr = Math.min(1.0, Math.round((state.dprScale + 0.04) * 100) / 100);
      const nextCull = Math.min(1.0, Math.round((state.cullScale + 0.04) * 100) / 100);
      const nextPart = Math.min(1.0, Math.round((state.particleFrac + 0.12) * 100) / 100);

      if (nextDpr !== state.dprScale) {
        state.dprScale = nextDpr;
        result.dprChanged = true;
        result.changed = true;
      }
      if (nextCull !== state.cullScale || nextPart !== state.particleFrac) {
        state.cullScale = nextCull;
        state.particleFrac = nextPart;
        result.changed = true;
      }

      if (canRecoverShadow && shadowUpgradeCooldownOk && avgFrameMs < 15.2 && state.fastStreak >= 3 && state.dprScale >= 0.88) {
        const nextIdx = Math.min(maxShadowIdx, curShadowIdx + 1);
        const step = SHADOW_LADDER[nextIdx];
        state.shadowEnabled = step.enabled;
        state.shadowMapSize = step.mapSize;
        state.shadowType = step.type;
        state.shadowStride = step.stride;
        state.lastShadowChangeAtMs = nowMs;
        state.fastStreak = 0;
        result.shadowChanged = true;
        result.changed = true;
      } else if (state.shadowEnabled && state.dprScale >= 0.96 && state.shadowStride !== SHADOW_LADDER[curShadowIdx].stride) {
        state.shadowStride = SHADOW_LADDER[curShadowIdx].stride;
        result.changed = true;
      }

      const finalShadowIdx = shadowLadderIndex(state.shadowMapSize, state.shadowEnabled);
      state.tier = !state.shadowEnabled
        ? 'eco'
        : finalShadowIdx >= 3 && state.dprScale >= 0.99 && state.cullScale >= 0.99
          ? 'ultra'
          : finalShadowIdx <= 1 || state.dprScale <= 0.84
            ? 'boost60'
            : 'balanced';
      state.lastAdjustAtMs = nowMs;
    }
  } else {
    // Inside hysteresis deadband (15.8ms .. 20.5ms): decay streaks smoothly to avoid jitter.
    state.slowStreak = Math.max(0, (state.slowStreak || 0) - 1);
    state.fastStreak = Math.max(0, (state.fastStreak || 0) - 1);
  }

  result.tierChanged = prevTier !== state.tier;
  return result;
}

/**
 * Invisible adaptive 60 FPS governor (boolean convenience wrapper).
 */
export function stepPerfGovernor(
  state: PerfGovernorState,
  avgFrameMs: number,
  nowMs: number,
  isSoftwareGl: boolean,
  isLightMode: boolean
): boolean {
  return stepPerfGovernorDetailed(state, avgFrameMs, nowMs, isSoftwareGl, isLightMode).changed;
}
