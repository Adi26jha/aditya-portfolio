class SoundManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private pitchMultiplier: number = 1.0;

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMute(muted: boolean) {
    this.isMuted = muted;
    if (!muted) {
      this.initCtx();
    }
  }

  getMuted() {
    return this.isMuted;
  }

  setPitchMultiplier(mult: number) {
    this.pitchMultiplier = mult;
  }

  // Ultra-short tick sound (for links hover)
  playTick() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      const ctx = this.ctx!;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400 * this.pitchMultiplier, ctx.currentTime);

      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.015);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.02);
    } catch (e) {
      console.warn("Audio feedback playTick failed:", e);
    }
  }

  // Mechanical click sound (for button clicks)
  playClick() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      const ctx = this.ctx!;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800 * this.pitchMultiplier, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80 * this.pitchMultiplier, ctx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      console.warn("Audio feedback playClick failed:", e);
    }
  }

  // Continuous hum sound (for project hovers)
  startHum(): { stop: () => void } {
    if (this.isMuted) return { stop: () => {} };
    try {
      this.initCtx();
      const ctx = this.ctx!;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Low frequency hum
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(55 * this.pitchMultiplier, ctx.currentTime);

      // Simple low pass filter to make the hum rich and warm
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(150 * this.pitchMultiplier, ctx.currentTime);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 0.08); // Fade in

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();

      return {
        stop: () => {
          try {
            const now = ctx.currentTime;
            gain.gain.cancelScheduledValues(now);
            gain.gain.setValueAtTime(gain.gain.value, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.08); // Fade out
            osc.stop(now + 0.12);
          } catch (err) {
            // Ignore if context or nodes are already closed
          }
        }
      };
    } catch (e) {
      console.warn("Audio feedback startHum failed:", e);
      return { stop: () => {} };
    }
  }

  // Analog white noise transition static burst (for loaded / page events)
  playStaticBurst() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      const ctx = this.ctx!;

      const bufferSize = ctx.sampleRate * 0.15; // 0.15s burst
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Populate buffer with random noise
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      // Bandpass filter to make it sound like a radio click
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1000 * this.pitchMultiplier;
      filter.Q.value = 1.5;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
    } catch (e) {
      console.warn("Audio feedback playStaticBurst failed:", e);
    }
  }

  // Decay power-down shutdown sweep sound (for reboot sequence)
  playShutdown() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      const ctx = this.ctx!;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(400 * this.pitchMultiplier, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40 * this.pitchMultiplier, ctx.currentTime + 0.5);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300 * this.pitchMultiplier, ctx.currentTime);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      console.warn("Audio feedback playShutdown failed:", e);
    }
  }

  // Pet chirp beeps for speech and interactive clicks
  playPetBeep(frequency: number = 800) {
    if (this.isMuted) return;
    try {
      this.initCtx();
      const ctx = this.ctx!;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(frequency * this.pitchMultiplier, ctx.currentTime);

      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
      console.warn("Audio feedback playPetBeep failed:", e);
    }
  }
}

export const soundManager = new SoundManager();
export default soundManager;
