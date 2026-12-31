/**
 * Synthesized Web Audio API Sound Engine
 * Tasteful, subtle, zero external assets, strictly user-initiated.
 * Persists user preference in sessionStorage.
 */

const STORAGE_KEY = 'pkv_sound_enabled';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientOscs: OscillatorNode[] = [];
  private enabled = false;
  private listeners = new Set<(enabled: boolean) => void>();

  constructor() {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved === 'true') {
        // Remember preference across reloads, but audio context resumes on first user gesture
        this.enabled = true;
      }
    } catch {
      // sessionStorage unavailable
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public subscribe(listener: (enabled: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.ambientOscs.length > 0) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 1.1;

    const ambGain = ctx.createGain();
    ambGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    ambGain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 1.8);

    filter.connect(ambGain);
    ambGain.connect(this.masterGain);

    // Subtle warm fifth drone (D2 + A2 + subtle detuned sine)
    const freqs = [73.42, 110.0, 146.83];
    this.ambientOscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 2 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = idx === 1 ? 2.5 : idx === 2 ? -2 : 0;

      const oscGain = ctx.createGain();
      oscGain.gain.value = idx === 0 ? 0.55 : idx === 1 ? 0.3 : 0.12;
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      return osc;
    });

    this.ambientGain = ambGain;
  }

  private stopAmbient(): void {
    if (!this.ctx || !this.ambientGain) return;
    const now = this.ctx.currentTime;
    const gain = this.ambientGain;
    const oscs = this.ambientOscs;
    this.ambientGain = null;
    this.ambientOscs = [];

    try {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // already stopped
          }
        });
      }, 420);
    } catch {
      // ignore cleanup errors
    }
  }

  public unlockIfRemembered(): void {
    if (this.enabled && !this.ctx) {
      this.ensureContext();
      this.startAmbient();
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    try {
      sessionStorage.setItem(STORAGE_KEY, String(this.enabled));
    } catch {
      // ignore
    }

    if (this.enabled) {
      this.ensureContext();
      this.startAmbient();
      this.playChime(true);
    } else {
      this.stopAmbient();
    }
    this.emit();
    return this.enabled;
  }

  public playHover(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.032);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  public playClick(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.05);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  public playNav(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const notes = [440, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.045;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  public playChime(upward = true): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const freqs = upward ? [392.0, 587.33, 783.99] : [783.99, 587.33, 392.0];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.04;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }
}

export const soundEngine = new SoundEngine();
