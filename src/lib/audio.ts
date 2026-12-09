"use client";

/**
 * Optional, user-triggered cinematic Web Audio soundscape.
 * Never autoplays: AudioContext is created strictly inside an explicit user click handler.
 */
export class CinematicSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private subGain: GainNode | null = null;
  private airGain: GainNode | null = null;
  private airFilter: BiquadFilterNode | null = null;
  private crystalGain: GainNode | null = null;
  private harmonicGain: GainNode | null = null;
  private enabled = false;
  private oscillators: OscillatorNode[] = [];
  private noiseSource: AudioBufferSourceNode | null = null;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public async toggle(): Promise<boolean> {
    if (this.enabled) {
      this.disable();
      return false;
    }
    await this.enable();
    return true;
  }

  public async enable(): Promise<void> {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.buildGraph(this.ctx);
    }

    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    if (this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.24, now + 0.45);
    }
    this.enabled = true;
  }

  public disable(): void {
    this.enabled = false;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0, now + 0.35);
  }

  public updateForProgress(progress: number): void {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    // Scene 01-02: deep subterranean warmth; Scene 03-04: crystalline clarity; Scene 05-06: noble calm
    const inCavern = Math.min(1, Math.max(0, (progress - 0.14) / 0.2));
    const inMineral = Math.max(0, 1 - Math.abs(progress - 0.54) / 0.26);
    const inBrand = Math.min(1, Math.max(0, (progress - 0.72) / 0.18));

    if (this.subGain) {
      this.subGain.gain.setTargetAtTime(0.45 - inBrand * 0.12, now, 0.25);
    }
    if (this.airFilter && this.airGain) {
      const cutoff = 240 + inCavern * 180 + inMineral * 360 - inBrand * 120;
      this.airFilter.frequency.setTargetAtTime(cutoff, now, 0.3);
      this.airGain.gain.setTargetAtTime(0.14 + (1 - inBrand) * 0.08, now, 0.25);
    }
    if (this.crystalGain) {
      this.crystalGain.gain.setTargetAtTime(0.02 + inMineral * 0.16, now, 0.25);
    }
    if (this.harmonicGain) {
      this.harmonicGain.gain.setTargetAtTime(0.04 + inBrand * 0.2, now, 0.35);
    }
  }

  private buildGraph(ctx: AudioContext): void {
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    this.masterGain = master;

    // 1. Subterranean warm drone (D1 = 36.71Hz, A1 = 55Hz)
    const subGain = ctx.createGain();
    subGain.gain.value = 0.42;
    const subFilter = ctx.createBiquadFilter();
    subFilter.type = "lowpass";
    subFilter.frequency.value = 130;
    subGain.connect(subFilter);
    subFilter.connect(master);
    this.subGain = subGain;

    for (const [freq, type] of [
      [36.71, "sine"],
      [55.0, "triangle"],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.connect(subGain);
      osc.start();
      this.oscillators.push(osc);
    }

    // 2. Filtered atmospheric air / mineral wind (looped pink-ish noise buffer)
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.35;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const airFilter = ctx.createBiquadFilter();
    airFilter.type = "bandpass";
    airFilter.frequency.value = 260;
    airFilter.Q.value = 1.4;

    const airGain = ctx.createGain();
    airGain.gain.value = 0.18;

    noise.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(master);
    noise.start();

    this.noiseSource = noise;
    this.airFilter = airFilter;
    this.airGain = airGain;

    // 3. Crystalline mineral resonance (D4 + A4 pure sine shimmer)
    const crystalGain = ctx.createGain();
    crystalGain.gain.value = 0.02;
    crystalGain.connect(master);
    this.crystalGain = crystalGain;

    for (const freq of [293.66, 440.0]) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(crystalGain);
      osc.start();
      this.oscillators.push(osc);
    }

    // 4. Noble brand fifth swell (D2 = 73.42Hz + A2 = 110Hz + D3 = 146.83Hz)
    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = 0.04;
    const harmonicFilter = ctx.createBiquadFilter();
    harmonicFilter.type = "lowpass";
    harmonicFilter.frequency.value = 420;
    harmonicGain.connect(harmonicFilter);
    harmonicFilter.connect(master);
    this.harmonicGain = harmonicGain;

    for (const freq of [73.42, 110.0, 146.83]) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(harmonicGain);
      osc.start();
      this.oscillators.push(osc);
    }
  }

  public dispose(): void {
    this.enabled = false;
    for (const osc of this.oscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    }
    this.oscillators = [];
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch {
        // ignore
      }
      this.noiseSource = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
