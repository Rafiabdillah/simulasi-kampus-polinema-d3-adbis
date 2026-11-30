/**
 * Bridge exposing modular TypeScript Open-World, Curriculum & Audio engines to index.html.
 */
import * as owData from './openWorldData.ts';
import * as owCurr from './curriculum.ts';
import * as owSim from './simulations.ts';
import { openWorldAudio, VOICE_PROFILES, BGM_PATTERNS } from './audioSystem.ts';

declare global {
  interface Window {
    KQ_OW?: {
      data: typeof owData;
      curriculum: typeof owCurr;
      simulations: typeof owSim;
      audio: typeof openWorldAudio;
      VOICE_PROFILES: typeof VOICE_PROFILES;
      BGM_PATTERNS: typeof BGM_PATTERNS;
    };
  }
}

if (typeof window !== 'undefined') {
  window.KQ_OW = {
    data: owData,
    curriculum: owCurr,
    simulations: owSim,
    audio: openWorldAudio,
    VOICE_PROFILES,
    BGM_PATTERNS,
  };
}

export { owData, owCurr, owSim, openWorldAudio };
