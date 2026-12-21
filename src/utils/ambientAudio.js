// Lightweight Web Audio API soundscape for Kashi temple bell & warm tanpura drone.
// Zero external MP3 files required — runs completely offline in every modern browser.

class KashiAudioEngine {
  constructor() {
    this.ctx = null;
    this.droneGain = null;
    this.oscillators = [];
    this.chimeTimer = null;
    this.isPlaying = false;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Plays a single warm brass temple bell resonance (great for haveli door opening!)
  playTempleBell() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Harmonic partials inspired by a cast brass Kashi temple ghanta
    const partials = [
      { freq: 392, gain: 0.12, decay: 3.4 },
      { freq: 784, gain: 0.06, decay: 2.6 },
      { freq: 1176, gain: 0.04, decay: 1.9 },
      { freq: 1568, gain: 0.025, decay: 1.4 },
    ];

    partials.forEach(({ freq, gain, decay }) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.996, now + decay);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(gain, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(env);
      env.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });
  }

  playSoftChime() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33]; // Warm pentatonic (Raag Bhupali feel)
    const freq = notes[Math.floor(Math.random() * notes.length)];

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.028, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(env);
    env.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 3.3);
  }

  startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return false;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.045, now + 1.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Warm tanpura drone frequencies: Sa (D3), Pa (A3), Sa (D4)
    const freqs = [146.83, 220.0, 293.66];
    const oscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(idx === 0 ? 0.55 : 0.25, now);

      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      return osc;
    });

    this.droneGain = masterGain;
    this.oscillators = oscs;
    this.isPlaying = true;

    this.playSoftChime();
    this.chimeTimer = window.setInterval(() => {
      if (this.isPlaying) {
        this.playSoftChime();
      }
    }, 4200);

    return true;
  }

  stopAmbient() {
    if (!this.isPlaying || !this.ctx) return false;
    const now = this.ctx.currentTime;
    this.isPlaying = false;

    if (this.chimeTimer) {
      clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }

    if (this.droneGain) {
      try {
        this.droneGain.gain.cancelScheduledValues(now);
        this.droneGain.gain.setValueAtTime(this.droneGain.gain.value || 0.04, now);
        this.droneGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
      } catch {
        // Ignore fade errors
      }
    }

    const oldOscs = this.oscillators;
    this.oscillators = [];
    setTimeout(() => {
      oldOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      });
    }, 650);

    return false;
  }

  toggle() {
    if (this.isPlaying) {
      return this.stopAmbient();
    }
    return this.startAmbient();
  }
}

export const kashiAudio = new KashiAudioEngine();
