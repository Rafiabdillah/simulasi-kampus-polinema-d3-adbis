/**
 * Bridge exposing modular TypeScript Open-World, Curriculum & Audio engines to index.html.
 */
import * as owData from './openWorldData.ts';
import * as owCurr from './curriculum.ts';
import * as owSim from './simulations.ts';
import * as owRules from './rules.ts';
import * as owPhysics from './physicsAndLogic.ts';
import * as owSystems from './gameSystems.ts';
import * as owAlive from './worldAliveSystems.ts';
import * as owPerf from './perfSystems.ts';
import * as owBusiness from './businessAcademy.ts';
import * as owVenture from './businessVenture.ts';
import * as owLearning from './learningSystem.ts';
import * as owUx from './playerExperience.ts';
import * as owTutorial from './tutorialSystem.ts';
import * as owFirstDay from './firstDayMission.ts';
import * as owCampaign from './campaignFlow.ts';
import * as owKurikulum from './kurikulum.ts';
import * as owGasing from './gasingPedagogy.ts';
import * as owStory from './campusStoryEngine.ts';
import * as owFighting from './fightingEngine.ts';
import { openWorldAudio, VOICE_PROFILES, BGM_PATTERNS, BGM_MOOD_PRESETS } from './audioSystem.ts';

declare global {
  interface Window {
    KQ_OW?: {
      data: typeof owData;
      curriculum: typeof owCurr;
      simulations: typeof owSim;
      rules: typeof owRules;
      physics: typeof owPhysics;
      systems: typeof owSystems;
      alive: typeof owAlive;
      perf: typeof owPerf;
      business: typeof owBusiness;
      venture: typeof owVenture;
      learning: typeof owLearning;
      ux: typeof owUx;
      tutorial: typeof owTutorial;
      firstDay: typeof owFirstDay;
      campaign: typeof owCampaign;
      kurikulum: typeof owKurikulum;
      gasing: typeof owGasing;
      story: typeof owStory;
      fighting: typeof owFighting;
      audio: typeof openWorldAudio;
      VOICE_PROFILES: typeof VOICE_PROFILES;
      BGM_PATTERNS: typeof BGM_PATTERNS;
      BGM_MOOD_PRESETS: typeof BGM_MOOD_PRESETS;
    };
  }
}

if (typeof window !== 'undefined') {
  window.KQ_OW = {
    data: owData,
    curriculum: owCurr,
    simulations: owSim,
    rules: owRules,
    physics: owPhysics,
    systems: owSystems,
    alive: owAlive,
    perf: owPerf,
    business: owBusiness,
    venture: owVenture,
    learning: owLearning,
    ux: owUx,
    tutorial: owTutorial,
    firstDay: owFirstDay,
    campaign: owCampaign,
    kurikulum: owKurikulum,
    gasing: owGasing,
    story: owStory,
    fighting: owFighting,
    audio: openWorldAudio,
    VOICE_PROFILES,
    BGM_PATTERNS,
    BGM_MOOD_PRESETS,
  };
  try {
    window.dispatchEvent(new Event('kq-ow-ready'));
  } catch (_e) {}
}

export { owData, owCurr, owSim, owRules, owPhysics, owSystems, owAlive, owPerf, owBusiness, owVenture, owLearning, owUx, owTutorial, owFirstDay, owCampaign, owKurikulum, owGasing, owStory, owFighting, openWorldAudio, BGM_MOOD_PRESETS };
