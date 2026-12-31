/**
 * Gentle procedural music-box & ambient pad synthesizer using Web Audio API.
 * Plays a dreamy romantic lullaby in F Major 9 without external audio assets.
 * Only starts after an explicit user interaction.
 */

const CHORDS: number[][] = [
  // Fmaj9
  [174.61, 220.0, 261.63, 329.63, 392.0],
  // Dm9
  [146.83, 220.0, 261.63, 329.63, 349.23],
  // Bbmaj7
  [116.54, 174.61, 220.0, 261.63, 293.66],
  // C6/9
  [130.81, 196.0, 220.0, 261.63, 293.66],
];

const MELODY_PATTERN: number[][] = [
  [523.25, 659.25, 587.33, 659.25, 783.99, 659.25, 523.25, 440.0],
  [523.25, 440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 392.0],
  [440.0, 523.25, 587.33, 659.25, 587.33, 440.0, 392.0, 349.23],
  [392.0, 440.0, 523.25, 587.33, 659.25, 523.25, 440.0, 392.0],
];

class RomanticMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private playing = false;
  private barIndex = 0;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playPadChord(freqs: number[], durationSec: number) {
    const ctx = this.ctx;
    const dest = this.masterGain;
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    freqs.slice(0, 4).forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, now);

      const peak = idx === 0 ? 0.045 : 0.022;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.9);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      osc.start(now);
      osc.stop(now + durationSec + 0.1);
    });
  }

  private playCelestaNote(freq: number, delaySec = 0, volume = 0.065) {
    const ctx = this.ctx;
    const dest = this.masterGain;
    if (!ctx || !dest) return;

    const start = ctx.currentTime + delaySec;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.2);

    harmGain.gain.setValueAtTime(0.0001, start);
    harmGain.gain.linearRampToValueAtTime(volume * 0.25, start + 0.012);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.8);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(dest);

    osc.start(start);
    harmonic.start(start);
    osc.stop(start + 2.3);
    harmonic.stop(start + 0.9);
  }

  private tick = () => {
    if (!this.playing) return;
    const bar = this.barIndex % CHORDS.length;
    const step = this.stepIndex % 8;

    if (step === 0) {
      this.playPadChord(CHORDS[bar], 4.8);
    }

    const noteFreq = MELODY_PATTERN[bar][step];
    // Skip a few notes softly for breathing space
    if (step !== 3 || bar % 2 === 0) {
      this.playCelestaNote(noteFreq, 0, step % 4 === 0 ? 0.068 : 0.048);
    }

    // Soft echo shimmer
    if (step === 0 || step === 4) {
      this.playCelestaNote(noteFreq * 0.5, 0.28, 0.028);
    }

    this.stepIndex += 1;
    if (this.stepIndex >= 8) {
      this.stepIndex = 0;
      this.barIndex = (this.barIndex + 1) % CHORDS.length;
    }
  };

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.playing) return true;
    this.playing = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 0.8);

    this.tick();
    this.timer = window.setInterval(this.tick, 620);
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  public playSparkleChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.playing) return;
    [659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playCelestaNote(f, i * 0.075, 0.045);
    });
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const musicEngine = new RomanticMusicEngine();
