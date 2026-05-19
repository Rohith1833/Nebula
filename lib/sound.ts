'use client';

// Web Audio API Synthesizer to guarantee cinematic sounds work 100% offline without assets
class SoundSynth {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.isMuted = localStorage.getItem('nebula_mute') === 'true';
    }
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  setMute(mute: boolean) {
    this.isMuted = mute;
    if (typeof window !== 'undefined') {
      localStorage.setItem('nebula_mute', String(mute));
    }
  }

  playClick() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playAgentActivate() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    // Low frequency deep thud
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.frequency.setValueAtTime(80, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playIncidentDetected() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    // Resonant deep tone (similar to Interstellar thud)
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(90, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(50, this.ctx.currentTime + 1.2);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(45, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 1.2);

    osc.start();
    osc2.start();
    osc.stop(this.ctx.currentTime + 1.2);
    osc2.stop(this.ctx.currentTime + 1.2);
  }

  playResolved() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    // Warm cinematic chord (sine waves major triad: C3, G3, C4)
    const freqs = [130.81, 196.00, 261.63];
    const gain = this.ctx.createGain();
    gain.connect(this.ctx.destination);

    freqs.forEach(freq => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.connect(gain);
      osc.start();
      osc.stop(this.ctx.currentTime + 1.5);
    });

    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.5);
  }

  startAmbientHum() {
    // Return custom stop action
    if (this.isMuted) return () => {};
    this.initCtx();
    if (!this.ctx) return () => {};

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = 55; // Low A hum

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    gain.gain.value = 0.02;

    osc.start();
    return () => {
      try {
        osc.stop();
      } catch (e) {}
    };
  }
}

export const sound = new SoundSynth();
export default sound;
