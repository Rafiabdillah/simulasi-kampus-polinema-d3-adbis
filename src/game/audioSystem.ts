/**
 * Studio-Grade Adaptive Procedural Web Audio Engine for Kampus Quest Polinema:
 * - Multi-track 4-bar composed OST per zone (lead melody, Rhodes/pad chords, plucked bass, arpeggio shimmer, kick/snare/shaker groove)
 * - Master DynamicsCompressor + filtered echo/delay reverb bus + smooth lowpass shelter/indoor muffle
 * - High-precision Web Audio lookahead scheduler for rock-solid tempo under heavy 3D rendering
 * - Optional Mood Override so players can pick their favorite soundtrack anytime
 * - Expressive surface footsteps, SFX, rain ambience, and character voice synth
 */

export type BgmZone =
  | 'campus'
  | 'library'
  | 'pasar_malam'
  | 'zoo'
  | 'museum'
  | 'beach'
  | 'mountain'
  | 'night'
  | 'challenge'
  | 'graduation';

export type StepSurface = 'grass' | 'paving' | 'wood' | 'tile' | 'sand';
export type VoiceRole =
  | 'dosen_male'
  | 'dosen_female'
  | 'student_f'
  | 'student_m'
  | 'vendor_f'
  | 'vendor_m'
  | 'zookeeper'
  | 'mascot'
  | 'player_m'
  | 'player_f';
export type VoiceEmotion = 'neutral' | 'happy' | 'sad' | 'surprised' | 'disappointed';

export interface VoiceProfileSpec {
  baseHz: number;
  rangeHz: number;
  formantHz: number;
  cadenceMs: number;
  wave: OscillatorType;
}

export const VOICE_PROFILES: Record<VoiceRole, VoiceProfileSpec> = {
  dosen_male: { baseHz: 142, rangeHz: 32, formantHz: 720, cadenceMs: 115, wave: 'triangle' },
  dosen_female: { baseHz: 248, rangeHz: 46, formantHz: 1180, cadenceMs: 105, wave: 'sine' },
  student_f: { baseHz: 285, rangeHz: 62, formantHz: 1320, cadenceMs: 92, wave: 'sine' },
  student_m: { baseHz: 168, rangeHz: 42, formantHz: 860, cadenceMs: 98, wave: 'triangle' },
  vendor_f: { baseHz: 264, rangeHz: 58, formantHz: 1220, cadenceMs: 95, wave: 'triangle' },
  vendor_m: { baseHz: 155, rangeHz: 44, formantHz: 790, cadenceMs: 100, wave: 'sawtooth' },
  zookeeper: { baseHz: 175, rangeHz: 48, formantHz: 910, cadenceMs: 108, wave: 'triangle' },
  mascot: { baseHz: 350, rangeHz: 85, formantHz: 1550, cadenceMs: 80, wave: 'sine' },
  player_m: { baseHz: 176, rangeHz: 40, formantHz: 880, cadenceMs: 95, wave: 'triangle' },
  player_f: { baseHz: 292, rangeHz: 65, formantHz: 1350, cadenceMs: 90, wave: 'sine' },
};

export type LeadTimbre = 'rhodes' | 'marimba' | 'flute' | 'celesta' | 'synth' | 'bell' | 'pluck';

export interface BgmMoodPattern {
  title: string;
  genre: string;
  bpm: number;
  swing: number; // 0..0.35 fractional delay on odd 8th/16th steps
  scale: number[];
  chords: number[][]; // 4 bars of rich chord voicings (Hz)
  bassRoots: number[]; // 4 chord roots (Hz)
  tempoMs: number; // 8th-note or 16th-note pulse interval (kept for compatibility)
  leadWave: OscillatorType;
  padWave: OscillatorType;
  leadTimbre: LeadTimbre;
  brightness: number; // 0..1
  delayMix: number; // 0..0.5
  drumStyle: 'lofi' | 'bossa' | 'festival' | 'soft' | 'drive' | 'fanfare' | 'none';
  melody: number[]; // 32 steps (2 bars repeating with chord transposition feel; -1 = rest)
  bassSteps: number[]; // 8 steps per bar (0 = rest, 1 = root, 2 = fifth, 3 = octave)
  arpOrder: number[]; // chord-tone indices cycled gently
}

export const BGM_PATTERNS: Record<BgmZone, BgmMoodPattern> = {
  // Sunny Lo-Fi Indie Pop (Fmaj7 - G6 - Em7 - Am7)
  campus: {
    title: 'Mentari Polinema',
    genre: 'Lo-Fi Indie Pop',
    bpm: 94,
    swing: 0.14,
    scale: [349.23, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 783.99], // F Lydian / C major bright
    chords: [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 329.63], // G6
      [164.81, 196.0, 246.94, 293.66], // Em7
      [220.0, 261.63, 329.63, 392.0],  // Am7
    ],
    bassRoots: [87.31, 98.0, 82.41, 110.0],
    tempoMs: 319,
    leadWave: 'sine',
    padWave: 'triangle',
    leadTimbre: 'rhodes',
    brightness: 0.78,
    delayMix: 0.28,
    drumStyle: 'lofi',
    melody: [
      4, -1, 6, 4, 2, -1, 4, -1,
      5, -1, 4, 2, 1, -1, -1, -1,
      2, -1, 4, 6, 7, -1, 6, 4,
      5, -1, 4, 2, 2, -1, -1, -1,
    ],
    bassSteps: [1, 0, 0, 2, 1, 0, 2, 0],
    arpOrder: [0, 2, 1, 3],
  },
  // Cozy Study Lo-Fi Piano (Dm9 - G13 - Cmaj9 - A7sus4)
  library: {
    title: 'Sudut Pustaka Tenang',
    genre: 'Study Lo-Fi',
    bpm: 72,
    swing: 0.16,
    scale: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25],
    chords: [
      [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
      [196.0, 246.94, 293.66, 329.63],         // G6
      [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj9
      [110.0, 146.83, 196.0, 220.0],           // A7sus4
    ],
    bassRoots: [73.42, 98.0, 65.41, 110.0],
    tempoMs: 417,
    leadWave: 'sine',
    padWave: 'sine',
    leadTimbre: 'rhodes',
    brightness: 0.50,
    delayMix: 0.36,
    drumStyle: 'soft',
    melody: [
      4, -1, -1, 2, 1, -1, -1, 2,
      4, -1, -1, 5, 4, -1, -1, -1,
      6, -1, -1, 4, 2, -1, -1, 1,
      0, -1, -1, 2, 1, -1, -1, -1,
    ],
    bassSteps: [1, 0, 0, 0, 2, 0, 0, 0],
    arpOrder: [0, 1, 2, 3],
  },
  // Festive Nusantara Night Market (G - D - Em7 - Cmaj7)
  pasar_malam: {
    title: 'Lampion Alun-Alun',
    genre: 'Festival Nusantara',
    bpm: 114,
    swing: 0.08,
    scale: [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99],
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [146.83, 220.0, 293.66, 329.63],
      [164.81, 196.0, 246.94, 329.63],
      [130.81, 196.0, 246.94, 329.63],
    ],
    bassRoots: [98.0, 73.42, 82.41, 65.41],
    tempoMs: 263,
    leadWave: 'triangle',
    padWave: 'triangle',
    leadTimbre: 'marimba',
    brightness: 0.92,
    delayMix: 0.24,
    drumStyle: 'festival',
    melody: [
      2, 4, 5, -1, 4, 5, 7, -1,
      6, 5, 4, -1, 3, 2, 1, -1,
      2, -1, 4, 2, 5, -1, 4, 3,
      2, 1, 2, 4, 5, -1, 2, -1,
    ],
    bassSteps: [1, 0, 2, 0, 1, 0, 3, 2],
    arpOrder: [0, 3, 1, 2],
  },
  // Playful Tropical Acoustic (C - Fmaj7 - Am7 - G6)
  zoo: {
    title: 'Safari Ceria',
    genre: 'Tropical Marimba',
    bpm: 104,
    swing: 0.1,
    scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
    chords: [
      [130.81, 196.0, 261.63, 329.63],
      [174.61, 220.0, 261.63, 329.63],
      [110.0, 164.81, 196.0, 261.63],
      [196.0, 246.94, 293.66, 329.63],
    ],
    bassRoots: [65.41, 87.31, 110.0, 98.0],
    tempoMs: 288,
    leadWave: 'triangle',
    padWave: 'sine',
    leadTimbre: 'marimba',
    brightness: 0.85,
    delayMix: 0.22,
    drumStyle: 'bossa',
    melody: [
      0, -1, 2, 3, 5, -1, 3, -1,
      4, -1, 3, 2, 1, -1, 0, -1,
      2, 3, 5, -1, 7, 5, 4, -1,
      3, -1, 2, 1, 3, -1, -1, -1,
    ],
    bassSteps: [1, 0, 0, 2, 1, 0, 2, 3],
    arpOrder: [0, 2, 3, 1],
  },
  // Elegant Heritage Chamber (Am - Fmaj7 - Dm7 - E7sus4)
  museum: {
    title: 'Galeri Warisan',
    genre: 'Chamber Celesta',
    bpm: 78,
    swing: 0.04,
    scale: [220.0, 246.94, 261.63, 293.66, 329.63, 349.23, 392.0, 440.0],
    chords: [
      [110.0, 164.81, 220.0, 261.63],
      [174.61, 220.0, 261.63, 329.63],
      [146.83, 174.61, 220.0, 261.63],
      [164.81, 220.0, 246.94, 329.63],
    ],
    bassRoots: [110.0, 87.31, 73.42, 82.41],
    tempoMs: 385,
    leadWave: 'sine',
    padWave: 'triangle',
    leadTimbre: 'celesta',
    brightness: 0.62,
    delayMix: 0.42,
    drumStyle: 'none',
    melody: [
      7, -1, 4, -1, 2, -1, 4, -1,
      5, -1, 4, -1, 2, -1, -1, -1,
      3, -1, 5, -1, 7, -1, 6, -1,
      4, -1, 2, -1, 1, -1, -1, -1,
    ],
    bassSteps: [1, 0, 0, 0, 2, 0, 0, 0],
    arpOrder: [0, 1, 2, 3],
  },
  // Breezy Bossa Nova Sunset (Cmaj7 - Am7 - Dm7 - G13)
  beach: {
    title: 'Senja Balekambang',
    genre: 'Sunset Bossa Nova',
    bpm: 88,
    swing: 0.12,
    scale: [261.63, 293.66, 329.63, 392.0, 440.0, 493.88, 523.25, 659.25],
    chords: [
      [130.81, 164.81, 196.0, 246.94],
      [110.0, 164.81, 196.0, 261.63],
      [146.83, 174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66, 329.63],
    ],
    bassRoots: [65.41, 110.0, 73.42, 98.0],
    tempoMs: 341,
    leadWave: 'sine',
    padWave: 'sine',
    leadTimbre: 'flute',
    brightness: 0.72,
    delayMix: 0.34,
    drumStyle: 'bossa',
    melody: [
      5, -1, 6, -1, 7, 6, 4, -1,
      3, -1, 4, -1, 5, -1, -1, -1,
      4, -1, 3, -1, 2, 3, 4, -1,
      3, -1, 1, -1, 2, -1, -1, -1,
    ],
    bassSteps: [1, 0, 0, 2, 0, 1, 0, 2],
    arpOrder: [0, 3, 2, 1],
  },
  // Atmospheric Highland Breeze (Dmaj9 - Bm7 - Gmaj7 - Asus4)
  mountain: {
    title: 'Angin Puncak Batu',
    genre: 'Alpine Ambient',
    bpm: 80,
    swing: 0.05,
    scale: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99],
    chords: [
      [146.83, 185.0, 220.0, 277.18],
      [123.47, 146.83, 185.0, 220.0],
      [196.0, 246.94, 293.66, 369.99],
      [110.0, 146.83, 164.81, 220.0],
    ],
    bassRoots: [73.42, 123.47, 98.0, 110.0],
    tempoMs: 375,
    leadWave: 'sine',
    padWave: 'sine',
    leadTimbre: 'celesta',
    brightness: 0.66,
    delayMix: 0.44,
    drumStyle: 'none',
    melody: [
      5, -1, -1, 6, 7, -1, 5, -1,
      3, -1, -1, 4, 3, -1, -1, -1,
      2, -1, 3, -1, 5, -1, 6, -1,
      3, -1, -1, 1, 2, -1, -1, -1,
    ],
    bassSteps: [1, 0, 0, 0, 1, 0, 2, 0],
    arpOrder: [0, 1, 3, 2],
  },
  // Chill Malang Night Synthwave / Lo-Fi (Em9 - Cmaj7 - Gmaj7 - Dadd9)
  night: {
    title: 'Malam Kota Malang',
    genre: 'Dreamy Synth Lo-Fi',
    bpm: 82,
    swing: 0.12,
    scale: [246.94, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 587.33],
    chords: [
      [164.81, 196.0, 246.94, 293.66],
      [130.81, 164.81, 196.0, 246.94],
      [196.0, 246.94, 293.66, 369.99],
      [146.83, 185.0, 220.0, 329.63],
    ],
    bassRoots: [82.41, 65.41, 98.0, 73.42],
    tempoMs: 366,
    leadWave: 'sine',
    padWave: 'triangle',
    leadTimbre: 'synth',
    brightness: 0.56,
    delayMix: 0.42,
    drumStyle: 'lofi',
    melody: [
      6, -1, 4, -1, 2, -1, 4, -1,
      5, -1, 4, -1, 2, -1, 1, -1,
      4, -1, 6, -1, 7, -1, 6, -1,
      4, -1, 3, -1, 1, -1, -1, -1,
    ],
    bassSteps: [1, 0, 0, 1, 2, 0, 1, 0],
    arpOrder: [0, 2, 3, 1],
  },
  // Upbeat Quiz / Business Rush (Dm - Bb - F - C)
  challenge: {
    title: 'Duel Bisnis Kilat',
    genre: 'Upbeat Synth Pop',
    bpm: 118,
    swing: 0.04,
    scale: [293.66, 329.63, 349.23, 392.0, 440.0, 466.16, 523.25, 587.33],
    chords: [
      [146.83, 174.61, 220.0, 293.66],
      [116.54, 174.61, 233.08, 293.66],
      [174.61, 220.0, 261.63, 349.23],
      [130.81, 196.0, 261.63, 329.63],
    ],
    bassRoots: [73.42, 58.27, 87.31, 65.41],
    tempoMs: 254,
    leadWave: 'triangle',
    padWave: 'triangle',
    leadTimbre: 'pluck',
    brightness: 0.90,
    delayMix: 0.22,
    drumStyle: 'drive',
    melody: [
      7, 4, 2, 4, 7, -1, 6, 4,
      5, 4, 2, 0, 2, -1, 4, -1,
      5, 6, 7, -1, 6, 4, 3, 2,
      4, -1, 6, 4, 7, -1, -1, -1,
    ],
    bassSteps: [1, 1, 2, 1, 1, 0, 3, 2],
    arpOrder: [0, 1, 2, 3],
  },
  // Triumphant Graduation Fanfare Groove (G - C - Em - D)
  graduation: {
    title: 'Puncak Wisuda Polinema',
    genre: 'Celebration Orchestra',
    bpm: 110,
    swing: 0.04,
    scale: [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 739.99, 783.99],
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [130.81, 164.81, 196.0, 261.63],
      [164.81, 196.0, 246.94, 329.63],
      [146.83, 185.0, 220.0, 293.66],
    ],
    bassRoots: [98.0, 65.41, 82.41, 73.42],
    tempoMs: 273,
    leadWave: 'triangle',
    padWave: 'triangle',
    leadTimbre: 'bell',
    brightness: 0.96,
    delayMix: 0.30,
    drumStyle: 'fanfare',
    melody: [
      0, -1, 2, 4, 7, -1, 5, 4,
      3, -1, 4, 5, 7, -1, -1, -1,
      5, -1, 4, 2, 4, -1, 2, 0,
      1, -1, 2, 4, 7, -1, -1, -1,
    ],
    bassSteps: [1, 0, 1, 2, 1, 0, 3, 2],
    arpOrder: [0, 1, 2, 3],
  },
};

export interface MoodPresetOption {
  id: BgmZone | 'auto';
  label: string;
}

export const BGM_MOOD_PRESETS: MoodPresetOption[] = [
  { id: 'auto', label: '🌐 Otomatis Zona' },
  { id: 'campus', label: '☀️ Mentari Polinema (Lo-Fi)' },
  { id: 'library', label: '📚 Sudut Pustaka (Fokus)' },
  { id: 'pasar_malam', label: '🏮 Lampion Festival' },
  { id: 'beach', label: '🌊 Senja Bossa Nova' },
  { id: 'night', label: '🌙 Malam Kota Malang' },
  { id: 'challenge', label: '⚡ Duel Bisnis Kilat' },
];

export interface AudioMixSettings {
  bgmVol: number;
  sfxVol: number;
  voiceVol: number;
  muted: boolean;
}

export function computeSpatialGain(dist: number, maxDist: number): number {
  if (!Number.isFinite(dist) || !Number.isFinite(maxDist) || maxDist <= 0) return 0;
  const norm = Math.max(0, Math.min(1, 1 - dist / maxDist));
  return norm * norm;
}

export function pickBgmPhraseNote(scale: number[], stepIdx: number, motifIdx: number): number {
  if (!Array.isArray(scale) || !scale.length) return 261.63;
  const patterns = [
    [0, 2, 4, 5, 4, 2, 3, 1],
    [0, 4, 2, 6, 5, 4, 2, 0],
    [2, 3, 4, 7, 5, 4, 3, 2],
  ];
  const pat = patterns[Math.abs(motifIdx) % patterns.length];
  const rawIdx = pat[Math.abs(stepIdx) % pat.length];
  return scale[rawIdx % scale.length];
}

export function stepDurationSec(bpm: number): number {
  const safeBpm = Number.isFinite(bpm) && bpm >= 40 ? Math.min(200, bpm) : 94;
  return 60 / safeBpm / 2; // 8th-note step duration
}

export class OpenWorldAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private bgmGain: GainNode | null = null;
  private bgmFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private delayWet: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private rainFilter: BiquadFilterNode | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private currentZone: BgmZone = 'campus';
  private moodOverride: BgmZone | 'auto' = 'auto';
  private stepIdx = 0;
  private nextNoteTime = 0;
  private lastBgmTick = 0;
  private lastSpatialTick = 0;
  private timerId: number | null = null;
  private sheltered = false;
  private voiceMode: 'expressive' | 'tts' = 'expressive';
  private settings: AudioMixSettings = {
    bgmVol: 0.65,
    sfxVol: 0.8,
    voiceVol: 0.85,
    muted: false,
  };
  private paused = false;
  private bgmEnabled = true;

  public getEffectiveZone(): BgmZone {
    return this.moodOverride !== 'auto' ? this.moodOverride : this.currentZone;
  }

  public getActiveTrackInfo(): { zone: BgmZone; title: string; genre: string; bpm: number; overridden: boolean; playing: boolean } {
    const z = this.getEffectiveZone();
    const p = BGM_PATTERNS[z] || BGM_PATTERNS.campus;
    return {
      zone: z,
      title: p.title,
      genre: p.genre,
      bpm: p.bpm,
      overridden: this.moodOverride !== 'auto',
      playing: !this.paused && !this.settings.muted && this.bgmEnabled,
    };
  }

  public setMoodOverride(mood: BgmZone | 'auto'): void {
    const valid = mood === 'auto' || Object.prototype.hasOwnProperty.call(BGM_PATTERNS, mood);
    const nextMood: BgmZone | 'auto' = valid ? mood : 'auto';
    if (this.moodOverride === nextMood) return;
    this.moodOverride = nextMood;
    this.triggerZoneCrossfade();
  }

  public getMoodOverride(): BgmZone | 'auto' {
    return this.moodOverride;
  }

  public bindContext(existingCtx: AudioContext | null): void {
    if (!existingCtx) return;
    if (this.ctx === existingCtx && this.masterGain) return;
    this.ctx = existingCtx;
    try {
      this.masterGain = existingCtx.createGain();
      this.compressor = existingCtx.createDynamicsCompressor();
      this.compressor.threshold.value = -16;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 3.5;
      this.compressor.attack.value = 0.015;
      this.compressor.release.value = 0.18;

      this.bgmGain = existingCtx.createGain();
      this.bgmFilter = existingCtx.createBiquadFilter();
      this.bgmFilter.type = 'lowpass';
      this.bgmFilter.frequency.value = 3600;
      this.bgmFilter.Q.value = 0.7;

      // Filtered stereo-feel echo delay bus for lush musical space
      this.delayNode = existingCtx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.32;
      this.delayFeedback = existingCtx.createGain();
      this.delayFeedback.gain.value = 0.34;
      const delayTone = existingCtx.createBiquadFilter();
      delayTone.type = 'lowpass';
      delayTone.frequency.value = 1850;
      this.delayWet = existingCtx.createGain();
      this.delayWet.gain.value = 0.28;

      this.sfxGain = existingCtx.createGain();
      this.voiceGain = existingCtx.createGain();
      this.rainGain = existingCtx.createGain();

      // Main BGM path + parallel delay send
      this.bgmGain.connect(this.bgmFilter);
      this.bgmFilter.connect(this.masterGain);
      this.bgmGain.connect(this.delayNode);
      this.delayNode.connect(delayTone);
      delayTone.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      delayTone.connect(this.delayWet);
      this.delayWet.connect(this.masterGain);

      this.sfxGain.connect(this.masterGain);
      this.voiceGain.connect(this.masterGain);
      this.rainGain.connect(this.sfxGain);

      this.masterGain.connect(this.compressor);
      this.compressor.connect(existingCtx.destination);

      this.noiseBuffer = this.buildWhiteNoiseBuffer(existingCtx);
      this.nextNoteTime = existingCtx.currentTime + 0.05;
      this.applyMix();
      this.setupRainAmbience();
    } catch {
      // Ignore Web Audio graph init issues in headless/restricted environments
    }
  }

  private buildWhiteNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const sr = ctx.sampleRate;
    const len = Math.max(1024, Math.floor(sr * 0.5));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  private setupRainAmbience(): void {
    if (!this.ctx || !this.rainGain) return;
    try {
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, sr * 2, sr);
      const ch = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < ch.length; i++) {
        const w = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.05 * w) / 1.05;
        ch[i] = lastOut * 2.4;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      this.rainFilter = this.ctx.createBiquadFilter();
      this.rainFilter.type = 'bandpass';
      this.rainFilter.frequency.value = 1100;
      this.rainFilter.Q.value = 0.6;
      src.connect(this.rainFilter);
      this.rainFilter.connect(this.rainGain);
      this.rainGain.gain.value = 0;
      if (this.rainSource) {
        try {
          this.rainSource.stop();
          this.rainSource.disconnect();
        } catch {
          // ignore previous source stop
        }
      }
      this.rainSource = src;
      src.start();
    } catch {
      // Ignore if AudioBuffer creation blocked
    }
  }

  public setSettings(partial: Partial<AudioMixSettings>): AudioMixSettings {
    this.settings = {
      bgmVol: clamp01(partial.bgmVol ?? this.settings.bgmVol),
      sfxVol: clamp01(partial.sfxVol ?? this.settings.sfxVol),
      voiceVol: clamp01(partial.voiceVol ?? this.settings.voiceVol),
      muted: partial.muted ?? this.settings.muted,
    };
    this.applyMix();
    return { ...this.settings };
  }

  public getSettings(): AudioMixSettings {
    return { ...this.settings };
  }

  public setBgmEnabled(enabled: boolean): void {
    this.bgmEnabled = !!enabled;
    this.applyMix();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.applyMix();
  }

  private triggerZoneCrossfade(): void {
    if (!this.ctx || !this.bgmGain) return;
    const pat = BGM_PATTERNS[this.getEffectiveZone()] || BGM_PATTERNS.campus;
    const now = this.ctx.currentTime;
    if (this.delayNode) {
      // Musical dotted-8th delay synced to track BPM!
      const dTime = Math.min(0.62, Math.max(0.18, (60 / pat.bpm) * 0.75));
      this.delayNode.delayTime.setTargetAtTime(dTime, now, 0.12);
    }
    if (this.delayWet) {
      this.delayWet.gain.setTargetAtTime(this.bgmEnabled ? pat.delayMix * this.settings.bgmVol : 0, now, 0.14);
    }
    if (!this.settings.muted && this.bgmEnabled) {
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setTargetAtTime(0.03, now, 0.07);
      this.bgmGain.gain.setTargetAtTime(this.settings.bgmVol * 0.34, now + 0.18, 0.22);
    }
    this.nextNoteTime = Math.max(this.nextNoteTime, now + 0.04);
  }

  public setZone(zone: BgmZone): void {
    if (this.currentZone === zone) return;
    this.currentZone = zone;
    if (this.moodOverride === 'auto') {
      this.triggerZoneCrossfade();
    }
  }

  public setWeather(isRainy: boolean): void {
    if (!this.ctx || !this.rainGain) return;
    const now = this.ctx.currentTime;
    const baseGain = this.sheltered ? 0.045 : 0.14;
    const target = isRainy && !this.settings.muted ? baseGain : 0;
    this.rainGain.gain.setTargetAtTime(target, now, 0.45);
  }

  public setEnvironmentMuffle(sheltered: boolean, isRainy = false): void {
    this.sheltered = !!sheltered;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.rainFilter) {
      this.rainFilter.frequency.setTargetAtTime(this.sheltered ? 480 : 1150, now, 0.25);
    }
    if (this.bgmFilter) {
      // Cozy muffled cafe effect indoors vs open airy outdoor sound
      this.bgmFilter.frequency.setTargetAtTime(this.sheltered ? 1850 : 4200, now, 0.25);
    }
    if (this.rainGain && isRainy && !this.settings.muted) {
      this.rainGain.gain.setTargetAtTime(this.sheltered ? 0.045 : 0.14, now, 0.3);
    }
  }

  public setVoiceMode(mode: 'expressive' | 'tts'): void {
    this.voiceMode = mode === 'tts' ? 'tts' : 'expressive';
  }

  public getVoiceMode(): 'expressive' | 'tts' {
    return this.voiceMode;
  }

  private applyMix(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const pat = BGM_PATTERNS[this.getEffectiveZone()] || BGM_PATTERNS.campus;
    this.masterGain.gain.setTargetAtTime(this.settings.muted || this.paused ? 0 : 1, now, 0.04);
    if (this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(this.bgmEnabled ? this.settings.bgmVol * 0.34 : 0, now, 0.08);
    }
    if (this.delayWet) {
      this.delayWet.gain.setTargetAtTime(this.bgmEnabled ? pat.delayMix * this.settings.bgmVol : 0, now, 0.1);
    }
    if (this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(this.settings.sfxVol, now, 0.05);
    }
    if (this.voiceGain) {
      this.voiceGain.gain.setTargetAtTime(this.settings.voiceVol, now, 0.05);
    }
  }

  public startLoop(): void {
    if (this.timerId !== null || typeof window === 'undefined') return;
    // Fast 30ms lookahead timer keeps groove rock-solid even under heavy WebGL frames
    this.timerId = window.setInterval(() => {
      this.tickBgm(Date.now());
    }, 30);
  }

  public stopLoop(): void {
    if (this.timerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public dispose(): void {
    this.stopLoop();
    if (this.rainSource) {
      try {
        this.rainSource.stop();
        this.rainSource.disconnect();
      } catch {
        // ignore audio teardown errors
      }
      this.rainSource = null;
    }
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.bgmGain = null;
    this.bgmFilter = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.delayWet = null;
    this.sfxGain = null;
    this.voiceGain = null;
    this.rainGain = null;
    this.rainFilter = null;
    this.noiseBuffer = null;
  }

  public tickBgm(nowMs: number): void {
    if (!this.ctx || this.ctx.state !== 'running' || !this.bgmGain || this.paused || this.settings.muted || !this.bgmEnabled) {
      return;
    }
    const ctx = this.ctx;
    const pat = BGM_PATTERNS[this.getEffectiveZone()] || BGM_PATTERNS.campus;
    const stepDur = stepDurationSec(pat.bpm);
    const lookahead = 0.12;

    // Catch up cleanly if tab was backgrounded
    if (this.nextNoteTime < ctx.currentTime - 0.15) {
      this.nextNoteTime = ctx.currentTime + 0.03;
    }
    let guard = 0;
    while (this.nextNoteTime < ctx.currentTime + lookahead && guard < 4) {
      const swingOffset = (this.stepIdx % 2 === 1) ? stepDur * pat.swing : 0;
      const playAt = this.nextNoteTime + swingOffset;
      this.scheduleStep(pat, this.stepIdx, playAt, stepDur);
      this.stepIdx = (this.stepIdx + 1) % 32;
      this.nextNoteTime += stepDur;
      this.lastBgmTick = nowMs;
      guard++;
    }
  }

  private scheduleStep(pat: BgmMoodPattern, step: number, t: number, stepDur: number): void {
    if (!this.ctx || !this.bgmGain) return;
    const barIdx = Math.floor(step / 8) % pat.chords.length;
    const beatInBar = step % 8; // 8 eighth-notes per bar
    const chord = pat.chords[barIdx];
    const rootHz = pat.bassRoots[barIdx % pat.bassRoots.length];

    try {
      // 1) Warm Rhodes / Pad Chords on bar downbeat (+ gentle re-articulation on beat 4.5 for bossa/lofi)
      if (beatInBar === 0 || (pat.drumStyle === 'bossa' && beatInBar === 3)) {
        const chordDur = pat.drumStyle === 'bossa' ? stepDur * 4.2 : stepDur * 7.8;
        this.playChordPad(chord, t, chordDur, pat.padWave, beatInBar === 0 ? 0.044 : 0.028);
      }

      // 2) Bassline Groove (warm triangle + sine fundamental)
      const bassAct = pat.bassSteps[beatInBar % pat.bassSteps.length];
      if (bassAct > 0) {
        const bFreq = bassAct === 2 ? rootHz * 1.5 : bassAct === 3 ? rootHz * 2 : rootHz;
        this.playBassNote(bFreq, t, stepDur * 1.45, pat.drumStyle === 'drive' ? 0.14 : 0.105);
      }

      // 3) Composed Lead Melody
      const mDeg = pat.melody[step % pat.melody.length];
      if (mDeg >= 0) {
        const freq = pat.scale[mDeg % pat.scale.length];
        const vel = (beatInBar === 0 || beatInBar === 4 ? 0.088 : 0.068) * pat.brightness;
        this.playLeadNote(freq, t, stepDur * 1.65, pat.leadTimbre, vel);
      }

      // 4) Soft Shimmer Arpeggio on off-beats for lush texture
      if (beatInBar === 2 || beatInBar === 6 || (pat.drumStyle === 'soft' && beatInBar === 4)) {
        const arpIdx = pat.arpOrder[(step >> 1) % pat.arpOrder.length] % chord.length;
        const arpFreq = chord[arpIdx] * 2;
        this.playLeadNote(arpFreq, t + 0.008, stepDur * 1.35, 'celesta', 0.026 * pat.brightness);
      }

      // 5) Musical Percussion Groove
      this.schedulePercussion(pat.drumStyle, beatInBar, t);
    } catch {
      // Ignore oscillator schedule races
    }
  }

  private playChordPad(freqs: number[], t: number, dur: number, wave: OscillatorType, volPerNote: number): void {
    if (!this.ctx || !this.bgmGain) return;
    const scaleDown = 1 / Math.max(1.8, Math.sqrt(freqs.length));
    for (let i = 0; i < freqs.length; i++) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = wave;
      // Subtle micro-detune creates warm analog chorus shimmer
      o.detune.setValueAtTime((i % 2 === 0 ? -4 : 4), t);
      o.frequency.setValueAtTime(freqs[i], t);
      const peak = volPerNote * scaleDown;
      g.gain.setValueAtTime(0.0008, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.065);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.6), t + dur * 0.55);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(this.bgmGain);
      o.start(t);
      o.stop(t + dur + 0.04);
    }
  }

  private playBassNote(freq: number, t: number, dur: number, vol: number): void {
    if (!this.ctx || !this.bgmGain) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = this.ctx.createBiquadFilter();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(420, t);
    f.frequency.exponentialRampToValueAtTime(160, t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f);
    f.connect(g);
    g.connect(this.bgmGain);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  private playLeadNote(freq: number, t: number, dur: number, timbre: LeadTimbre, vol: number): void {
    if (!this.ctx || !this.bgmGain) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    if (timbre === 'rhodes') {
      // Electric piano body + gentle 2nd harmonic tine
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.15);
      o.connect(g);
      g.connect(this.bgmGain);
      o.start(t);
      o.stop(t + dur * 1.2 + 0.02);

      const tine = this.ctx.createOscillator();
      const tg = this.ctx.createGain();
      tine.type = 'triangle';
      tine.frequency.setValueAtTime(freq * 2, t);
      tg.gain.setValueAtTime(0.0005, t);
      tg.gain.linearRampToValueAtTime(vol * 0.24, t + 0.008);
      tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      tine.connect(tg);
      tg.connect(this.bgmGain);
      tine.start(t);
      tine.stop(t + 0.16);
      return;
    }

    if (timbre === 'marimba' || timbre === 'bell' || timbre === 'celesta') {
      o.type = timbre === 'marimba' ? 'sine' : 'triangle';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol * (timbre === 'celesta' ? 0.85 : 1.05), t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (timbre === 'bell' ? dur * 1.4 : dur * 0.72));
      o.connect(g);
      g.connect(this.bgmGain);
      o.start(t);
      o.stop(t + (timbre === 'bell' ? dur * 1.45 : dur * 0.78) + 0.02);

      if (timbre === 'bell' || timbre === 'celesta') {
        const over = this.ctx.createOscillator();
        const og = this.ctx.createGain();
        over.type = 'sine';
        over.frequency.setValueAtTime(freq * (timbre === 'bell' ? 3 : 2.01), t);
        og.gain.setValueAtTime(0.0005, t);
        og.gain.linearRampToValueAtTime(vol * 0.22, t + 0.006);
        og.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.55);
        over.connect(og);
        og.connect(this.bgmGain);
        over.start(t);
        over.stop(t + dur * 0.6 + 0.02);
      }
      return;
    }

    if (timbre === 'flute') {
      o.type = 'sine';
      o.frequency.setValueAtTime(freq * 0.992, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + 0.045);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol * 0.92, t + 0.075);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.15);
      o.connect(g);
      g.connect(this.bgmGain);
      o.start(t);
      o.stop(t + dur * 1.2 + 0.02);
      return;
    }

    // pluck / synth
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(timbre === 'pluck' ? 2800 : 1900, t);
    flt.frequency.exponentialRampToValueAtTime(520, t + dur * 0.75);
    o.type = timbre === 'pluck' ? 'sawtooth' : 'triangle';
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol * (timbre === 'pluck' ? 0.55 : 0.9), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.95);
    o.connect(flt);
    flt.connect(g);
    g.connect(this.bgmGain);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  private schedulePercussion(style: BgmMoodPattern['drumStyle'], beat: number, t: number): void {
    if (style === 'none' || !this.ctx || !this.bgmGain) return;
    if (style === 'soft') {
      if (beat % 2 === 1) this.playNoiseDrum(t, 0.045, 5200, 0.014);
      if (beat === 0) this.playKick(t, 0.065);
      return;
    }
    if (style === 'lofi') {
      if (beat === 0 || beat === 5) this.playKick(t, 0.13);
      if (beat === 2 || beat === 6) this.playNoiseDrum(t, 0.09, 1750, 0.045);
      this.playNoiseDrum(t, 0.035, 5800, beat % 2 === 0 ? 0.018 : 0.026);
      return;
    }
    if (style === 'bossa') {
      if (beat === 0 || beat === 4 || beat === 7) this.playKick(t, 0.11);
      if (beat === 0 || beat === 3 || beat === 6) this.playNoiseDrum(t, 0.04, 2400, 0.036);
      this.playNoiseDrum(t, 0.028, 6400, 0.018);
      return;
    }
    if (style === 'festival') {
      if (beat === 0 || beat === 3 || beat === 4 || beat === 6) this.playKick(t, 0.13);
      if (beat === 2 || beat === 6) this.playNoiseDrum(t, 0.075, 2200, 0.048);
      this.playNoiseDrum(t, 0.032, 6800, 0.024);
      return;
    }
    if (style === 'drive' || style === 'fanfare') {
      if (beat === 0 || beat === 4) this.playKick(t, 0.15);
      if (beat === 2 || beat === 6) this.playNoiseDrum(t, 0.095, 1950, 0.056);
      this.playNoiseDrum(t, 0.032, 7200, beat % 2 === 1 ? 0.028 : 0.018);
    }
  }

  private playKick(t: number, vol: number): void {
    if (!this.ctx || !this.bgmGain) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(142, t);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g);
    g.connect(this.bgmGain);
    o.start(t);
    o.stop(t + 0.18);
  }

  private playNoiseDrum(t: number, dur: number, freq: number, vol: number): void {
    if (!this.ctx || !this.bgmGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = freq > 3500 ? 'highpass' : 'bandpass';
    f.frequency.setValueAtTime(freq, t);
    f.Q.value = freq > 3500 ? 0.8 : 1.5;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.bgmGain);
    src.start(t);
    src.stop(t + dur + 0.015);
  }

  public playSpatialAmbience(kind: 'fountain' | 'waves' | 'ferris' | 'traffic', dist: number, maxDist = 42, nowMs = Date.now()): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running' || this.paused || this.settings.muted) return;
    if (nowMs - this.lastSpatialTick < 950) return;
    const gainScale = computeSpatialGain(dist, maxDist);
    if (gainScale < 0.06) return;
    this.lastSpatialTick = nowMs;
    const now = this.ctx.currentTime;
    const peak = (this.sheltered ? 0.012 : 0.028) * gainScale;
    try {
      const o = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      flt.type = kind === 'traffic' ? 'lowpass' : 'bandpass';
      flt.frequency.value = kind === 'fountain' ? 920 : kind === 'waves' ? 420 : kind === 'ferris' ? 680 : 210;
      o.type = kind === 'traffic' ? 'sawtooth' : 'sine';
      const f0 = kind === 'waves' ? 140 : kind === 'fountain' ? 320 : kind === 'ferris' ? 440 : 92;
      const f1 = kind === 'waves' ? 95 : kind === 'fountain' ? 380 : kind === 'ferris' ? 523.25 : 74;
      o.frequency.setValueAtTime(f0, now);
      o.frequency.exponentialRampToValueAtTime(f1, now + 0.52);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(peak, now + 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);
      o.connect(flt);
      flt.connect(g);
      g.connect(this.sfxGain);
      o.start(now);
      o.stop(now + 0.62);
    } catch {
      // ignore
    }
  }

  public playStep(surface: StepSurface): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running' || this.settings.muted) return;
    const now = this.ctx.currentTime;
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const baseFreq =
        surface === 'grass' ? 115 :
        surface === 'sand' ? 95 :
        surface === 'wood' ? 185 :
        surface === 'tile' ? 245 :
        155;
      osc.type = surface === 'sand' || surface === 'grass' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq + Math.random() * 26, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + 0.055);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(surface === 'tile' ? 0.045 : 0.032, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // ignore
    }
  }

  public playSfx(kind: 'door' | 'chair' | 'type' | 'coin' | 'eat' | 'carnival' | 'horn' | 'engine' | 'bell'): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running' || this.settings.muted) return;
    const now = this.ctx.currentTime;
    const tone = (f0: number, f1: number, dur: number, delay: number, wave: OscillatorType, vol: number) => {
      if (!this.ctx || !this.sfxGain) return;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = wave;
      o.frequency.setValueAtTime(f0, now + delay);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(40, f1), now + delay + dur);
      g.gain.setValueAtTime(0.001, now + delay);
      g.gain.exponentialRampToValueAtTime(vol, now + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      o.connect(g);
      g.connect(this.sfxGain);
      o.start(now + delay);
      o.stop(now + delay + dur + 0.02);
    };
    try {
      if (kind === 'door') {
        tone(220, 340, 0.14, 0, 'triangle', 0.07);
        tone(175, 130, 0.12, 0.14, 'sine', 0.05);
      } else if (kind === 'chair') {
        tone(190, 140, 0.09, 0, 'triangle', 0.06);
      } else if (kind === 'type') {
        tone(680 + Math.random() * 180, 520, 0.035, 0, 'square', 0.024);
      } else if (kind === 'coin') {
        tone(987.77, 987.77, 0.08, 0, 'sine', 0.08);
        tone(1318.51, 1318.51, 0.18, 0.07, 'sine', 0.09);
      } else if (kind === 'eat') {
        tone(340, 260, 0.08, 0, 'triangle', 0.06);
        tone(420, 320, 0.08, 0.1, 'triangle', 0.06);
      } else if (kind === 'carnival') {
        tone(523.25, 523.25, 0.11, 0, 'triangle', 0.08);
        tone(659.25, 659.25, 0.11, 0.09, 'triangle', 0.08);
        tone(783.99, 783.99, 0.12, 0.18, 'triangle', 0.085);
        tone(1046.5, 1046.5, 0.24, 0.27, 'sine', 0.095);
      } else if (kind === 'bell') {
        tone(1180, 1180, 0.16, 0, 'sine', 0.075);
        tone(1560, 1560, 0.14, 0.09, 'sine', 0.06);
      } else if (kind === 'horn') {
        tone(349.23, 349.23, 0.18, 0, 'sawtooth', 0.065);
        tone(440, 440, 0.18, 0, 'sawtooth', 0.055);
      } else if (kind === 'engine') {
        tone(95, 145, 0.22, 0, 'sawtooth', 0.055);
      }
    } catch {
      // ignore
    }
  }

  public playAnimalCall(animalId: string): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running' || this.settings.muted) return;
    const now = this.ctx.currentTime;
    try {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      if (animalId === 'gajah') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(190, now);
        o.frequency.exponentialRampToValueAtTime(520, now + 0.18);
        o.frequency.exponentialRampToValueAtTime(240, now + 0.45);
      } else if (animalId === 'singa') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(125, now);
        o.frequency.exponentialRampToValueAtTime(72, now + 0.55);
      } else if (animalId === 'flamingo') {
        o.type = 'sine';
        o.frequency.setValueAtTime(780, now);
        o.frequency.exponentialRampToValueAtTime(1120, now + 0.12);
      } else {
        o.type = 'triangle';
        o.frequency.setValueAtTime(320, now);
        o.frequency.exponentialRampToValueAtTime(260, now + 0.22);
      }
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.075, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      o.connect(g);
      g.connect(this.sfxGain);
      o.start(now);
      o.stop(now + 0.56);
    } catch {
      // ignore
    }
  }

  public speakCharacterVoice(role: VoiceRole, emotion: VoiceEmotion = 'neutral', syllables = 4): void {
    if (!this.ctx || !this.voiceGain || this.ctx.state !== 'running' || this.settings.muted) return;
    const prof = VOICE_PROFILES[role] || VOICE_PROFILES.student_f;
    const now = this.ctx.currentTime;
    const pitchMul =
      emotion === 'happy' ? 1.15 :
      emotion === 'surprised' ? 1.24 :
      emotion === 'sad' || emotion === 'disappointed' ? 0.86 :
      1.0;
    const count = Math.max(2, Math.min(7, syllables));

    for (let i = 0; i < count; i++) {
      try {
        const t0 = now + i * (prof.cadenceMs / 1000);
        const dur = (prof.cadenceMs * 0.72) / 1000;
        const osc = this.ctx.createOscillator();
        const flt = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();

        const curve = emotion === 'sad' ? -i * 10 : emotion === 'happy' ? Math.sin(i * 1.4) * prof.rangeHz : Math.cos(i * 1.2) * (prof.rangeHz * 0.7);
        const fStart = Math.max(80, prof.baseHz * pitchMul + curve);
        const fEnd = emotion === 'surprised' ? fStart * 1.18 : emotion === 'disappointed' ? fStart * 0.82 : fStart * 0.96;

        osc.type = prof.wave;
        osc.frequency.setValueAtTime(fStart, t0);
        osc.frequency.exponentialRampToValueAtTime(Math.max(70, fEnd), t0 + dur);

        flt.type = 'bandpass';
        flt.frequency.setValueAtTime(prof.formantHz * (0.9 + ((i % 3) * 0.14)), t0);
        flt.Q.value = 2.4;

        g.gain.setValueAtTime(0.001, t0);
        g.gain.exponentialRampToValueAtTime(0.085, t0 + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        osc.connect(flt);
        flt.connect(g);
        g.connect(this.voiceGain);
        osc.start(t0);
        osc.stop(t0 + dur + 0.015);
      } catch {
        // ignore
      }
    }
  }
}

function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0.7;
  return Math.max(0, Math.min(1, n));
}

export const openWorldAudio = new OpenWorldAudioEngine();
