/**
 * Adaptive Web Audio Engine:
 * - Zone & Time-of-Day crossfading BGM (campus, library, pasar_malam, zoo, museum, beach, mountain, night, challenge, graduation)
 * - Separate BGM / SFX / Voice volume controls
 * - Detailed procedural SFX (surface footsteps, doors, seats, typing, vehicles, animals, transactions, weather rain)
 * - Expressive non-monotone procedural Character Voice synth with modular adapter interface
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

export interface BgmMoodPattern {
  scale: number[];
  chords: number[][];
  tempoMs: number;
  leadWave: OscillatorType;
  padWave: OscillatorType;
  brightness: number;
}

export const BGM_PATTERNS: Record<BgmZone, BgmMoodPattern> = {
  campus: {
    scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
    chords: [
      [130.81, 196.0],
      [146.83, 220.0],
      [174.61, 261.63],
      [196.0, 293.66],
    ],
    tempoMs: 500,
    leadWave: 'sine',
    padWave: 'sine',
    brightness: 0.72,
  },
  library: {
    scale: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 493.88, 523.25],
    chords: [
      [110.0, 164.81],
      [130.81, 196.0],
      [146.83, 220.0],
      [164.81, 246.94],
    ],
    tempoMs: 680,
    leadWave: 'sine',
    padWave: 'sine',
    brightness: 0.42,
  },
  pasar_malam: {
    scale: [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99],
    chords: [
      [146.83, 220.0, 293.66],
      [196.0, 246.94, 293.66],
      [174.61, 220.0, 261.63],
      [196.0, 293.66, 392.0],
    ],
    tempoMs: 360,
    leadWave: 'triangle',
    padWave: 'triangle',
    brightness: 0.92,
  },
  zoo: {
    scale: [246.94, 293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25],
    chords: [
      [123.47, 196.0],
      [146.83, 220.0],
      [164.81, 246.94],
      [146.83, 220.0],
    ],
    tempoMs: 460,
    leadWave: 'triangle',
    padWave: 'sine',
    brightness: 0.78,
  },
  museum: {
    scale: [220.0, 246.94, 293.66, 329.63, 440.0, 493.88, 587.33, 659.25],
    chords: [
      [110.0, 164.81, 220.0],
      [146.83, 220.0, 293.66],
      [130.81, 196.0, 261.63],
      [123.47, 185.0, 246.94],
    ],
    tempoMs: 620,
    leadWave: 'sine',
    padWave: 'triangle',
    brightness: 0.56,
  },
  beach: {
    scale: [261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 587.33, 392.0],
    chords: [
      [130.81, 164.81, 196.0, 246.94],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
      [130.81, 196.0, 246.94],
    ],
    tempoMs: 560,
    leadWave: 'sine',
    padWave: 'sine',
    brightness: 0.65,
  },
  mountain: {
    scale: [293.66, 329.63, 440.0, 493.88, 587.33, 659.25, 880.0, 587.33],
    chords: [
      [146.83, 220.0],
      [164.81, 246.94],
      [110.0, 164.81],
      [146.83, 220.0],
    ],
    tempoMs: 640,
    leadWave: 'sine',
    padWave: 'sine',
    brightness: 0.6,
  },
  night: {
    scale: [196.0, 220.0, 261.63, 293.66, 329.63, 392.0, 329.63, 293.66],
    chords: [
      [98.0, 146.83],
      [110.0, 164.81],
      [130.81, 196.0],
      [110.0, 164.81],
    ],
    tempoMs: 620,
    leadWave: 'sine',
    padWave: 'sine',
    brightness: 0.45,
  },
  challenge: {
    scale: [293.66, 349.23, 440.0, 523.25, 587.33, 440.0, 392.0, 349.23],
    chords: [
      [146.83, 220.0],
      [174.61, 261.63],
      [196.0, 246.94],
      [130.81, 196.0],
    ],
    tempoMs: 420,
    leadWave: 'triangle',
    padWave: 'sine',
    brightness: 0.8,
  },
  graduation: {
    scale: [392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 523.25, 659.25],
    chords: [
      [196.0, 246.94, 293.66],
      [261.63, 329.63, 392.0],
      [220.0, 261.63, 329.63],
      [293.66, 349.23, 440.0],
    ],
    tempoMs: 460,
    leadWave: 'triangle',
    padWave: 'triangle',
    brightness: 0.95,
  },
};

export interface AudioMixSettings {
  bgmVol: number;
  sfxVol: number;
  voiceVol: number;
  muted: boolean;
}

export class OpenWorldAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private rainFilter: BiquadFilterNode | null = null;
  private currentZone: BgmZone = 'campus';
  private stepIdx = 0;
  private lastBgmTick = 0;
  private timerId: number | null = null;
  private settings: AudioMixSettings = {
    bgmVol: 0.65,
    sfxVol: 0.8,
    voiceVol: 0.85,
    muted: false,
  };
  private paused = false;
  private bgmEnabled = true;

  public bindContext(existingCtx: AudioContext | null): void {
    if (!existingCtx) return;
    if (this.ctx === existingCtx && this.masterGain) return;
    this.ctx = existingCtx;
    try {
      this.masterGain = existingCtx.createGain();
      this.bgmGain = existingCtx.createGain();
      this.sfxGain = existingCtx.createGain();
      this.voiceGain = existingCtx.createGain();
      this.rainGain = existingCtx.createGain();

      this.bgmGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.voiceGain.connect(this.masterGain);
      this.rainGain.connect(this.sfxGain);
      this.masterGain.connect(existingCtx.destination);
      this.applyMix();
      this.setupRainAmbience();
    } catch {
      // Ignore Web Audio graph init issues in headless/restricted environments
    }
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

  public setZone(zone: BgmZone): void {
    if (this.currentZone === zone) return;
    this.currentZone = zone;
    if (this.ctx && this.bgmGain && !this.settings.muted && this.bgmEnabled) {
      // Brief crossfade dip for smooth zone musical transition
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setTargetAtTime(0.02, now, 0.08);
      this.bgmGain.gain.setTargetAtTime(this.settings.bgmVol * 0.22, now + 0.24, 0.22);
    }
  }

  public setWeather(isRainy: boolean): void {
    if (!this.ctx || !this.rainGain) return;
    const now = this.ctx.currentTime;
    const target = isRainy && !this.settings.muted ? 0.14 : 0;
    this.rainGain.gain.setTargetAtTime(target, now, 0.45);
  }

  private applyMix(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.settings.muted || this.paused ? 0 : 1, now, 0.04);
    if (this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(this.bgmEnabled ? this.settings.bgmVol * 0.22 : 0, now, 0.08);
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
    this.timerId = window.setInterval(() => {
      this.tickBgm(Date.now());
    }, 120);
  }

  public tickBgm(nowMs: number): void {
    if (!this.ctx || this.ctx.state !== 'running' || !this.bgmGain || this.paused || this.settings.muted || !this.bgmEnabled) {
      return;
    }
    const pat = BGM_PATTERNS[this.currentZone] || BGM_PATTERNS.campus;
    if (nowMs - this.lastBgmTick < pat.tempoMs) return;
    this.lastBgmTick = nowMs;

    const now = this.ctx.currentTime;
    const idx = (this.stepIdx + Math.floor(Math.sin(this.stepIdx * 0.85) * 1.5 + 2)) % pat.scale.length;
    const freq = pat.scale[Math.max(0, idx)];
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = pat.leadWave;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.075 * pat.brightness, now + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (pat.tempoMs / 1000) * 1.15);
      osc.connect(g);
      g.connect(this.bgmGain);
      osc.start(now);
      osc.stop(now + (pat.tempoMs / 1000) * 1.25);

      if (this.stepIdx % 4 === 0) {
        const ch = pat.chords[(this.stepIdx / 4) % pat.chords.length];
        for (const cf of ch) {
          const co = this.ctx.createOscillator();
          const cg = this.ctx.createGain();
          co.type = pat.padWave;
          co.frequency.setValueAtTime(cf, now);
          cg.gain.setValueAtTime(0.001, now);
          cg.gain.exponentialRampToValueAtTime(0.036, now + 0.14);
          cg.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
          co.connect(cg);
          cg.connect(this.bgmGain);
          co.start(now);
          co.stop(now + 1.55);
        }
      }
      this.stepIdx = (this.stepIdx + 1) % 64;
    } catch {
      // Ignore oscillator schedule races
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
