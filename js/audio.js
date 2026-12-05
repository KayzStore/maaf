// ==========================================================
// AUDIO & INTERACTIVE MUSICAL SFX ENGINE (Key: F Major)
// Semua efek suara ditala ke tangga nada F Mayor / D Minor
// agar selalu harmonis menyatu dengan lagu latar felt-piano.
// ==========================================================
class SoundEngine {
  constructor(audioSrc) {
    this.audioSrc = audioSrc;
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.bgAudio = null;
    this.isMuted = false;
    this.isStarted = false;
    this.bgTargetVol = 0.62;
    this.fadeInterval = null;

    // F Major Pentatonic / Lydian notes for gentle screen tap droplets
    this.tapScale = [698.46, 783.99, 880.0, 1046.5, 1174.66, 1318.51]; // F5 G5 A5 C6 D6 E6
    this.tapIndex = 0;
    this.lastTapTime = 0;

    // Ascending music-box notes for the 4 promises (F5, A5, C6, E6)
    this.promiseScale = [698.46, 880.0, 1046.5, 1318.51];

    // Init HTMLAudio element
    this.bgAudio = new Audio();
    this.bgAudio.src = this.audioSrc;
    this.bgAudio.loop = true;
    this.bgAudio.preload = "auto";
    this.bgAudio.volume = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Master bus
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.85;
      this.masterGain.connect(this.ctx.destination);

      // Lush subtle stereo-like acoustic echo bus for SFX warmth
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.28;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.28;

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 2100;

      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.26;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      delayFilter.connect(delayWet);
      delayWet.connect(this.masterGain);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  startMusic() {
    this.ensureContext();
    if (this.isStarted) {
      if (!this.isMuted && this.bgAudio.paused) {
        this.bgAudio.play().catch(() => {});
      }
      return;
    }
    this.isStarted = true;
    if (this.isMuted) return;

    this.bgAudio.volume = 0;
    const playPromise = this.bgAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => this.fadeBgTo(this.bgTargetVol, 2200))
        .catch(() => {
          // Fallback: if browser blocked, retry on next user gesture
          this.isStarted = false;
        });
    }
  }

  fadeBgTo(targetVol, durationMs = 900) {
    if (this.fadeInterval) clearInterval(this.fadeInterval);
    const startVol = this.bgAudio.volume;
    const steps = 30;
    const stepTime = durationMs / steps;
    let current = 0;
    this.fadeInterval = setInterval(() => {
      current++;
      const progress = current / steps;
      const eased = 1 - Math.pow(1 - progress, 2);
      const nextVol = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * eased));
      this.bgAudio.volume = nextVol;
      if (current >= steps) {
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
        if (targetVol === 0) {
          this.bgAudio.pause();
        }
      }
    }, stepTime);
  }

  toggleMute() {
    this.ensureContext();
    this.isMuted = !this.isMuted;

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0.0001 : 0.85, now, 0.06);
    }

    if (this.isMuted) {
      this.fadeBgTo(0, 450);
    } else {
      if (this.isStarted) {
        this.bgAudio.play().catch(() => {});
        this.fadeBgTo(this.bgTargetVol, 700);
      }
      this.playToggleClick();
    }
    return !this.isMuted;
  }

  // --- Core acoustic felt-chime / kalimba voice ---
  playTone({
    freq = 440,
    timeOffset = 0,
    duration = 1.4,
    volume = 0.14,
    type = "triangle",
    cutoff = 2200,
    attack = 0.012,
    pan = 0,
    wetSend = true
  }) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + timeOffset;
    const osc = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle warm 2nd harmonic shimmer
    oscOver.type = "sine";
    oscOver.frequency.setValueAtTime(freq * 2.001, now);
    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.18, now);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.45);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(380, cutoff * 0.32), now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    oscOver.connect(overGain);
    overGain.connect(filter);
    filter.connect(env);

    // Optional stereo panner (safe fallback for older Safari)
    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-0.7, Math.min(0.7, pan)), now);
      env.connect(panner);
      panner.connect(this.masterGain);
      if (wetSend && this.delayNode) panner.connect(this.delayNode);
    } else {
      env.connect(this.masterGain);
      if (wetSend && this.delayNode) env.connect(this.delayNode);
    }

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + duration + 0.05);
    oscOver.stop(now + duration + 0.05);
  }

  // Subtle filtered paper / linen rustle burst
  playPaperRustle(duration = 0.22, volume = 0.045) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1150;
    bp.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.value = volume;

    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.masterGain);
    src.start();
  }

  // 1. Background screen tap: delicate felt-celesta waterdrop
  playTapDrop(xRatio = 0.5) {
    if (this.isMuted) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTapTime < 120) return; // gentle throttle
    this.lastTapTime = nowMs;

    const freq = this.tapScale[this.tapIndex % this.tapScale.length];
    this.tapIndex = (this.tapIndex + 1 + Math.floor(Math.random() * 2)) % this.tapScale.length;
    const pan = (xRatio - 0.5) * 0.9;

    this.playTone({
      freq,
      duration: 1.05,
      volume: 0.068,
      type: "sine",
      cutoff: 2400,
      attack: 0.01,
      pan
    });
  }

  // 2. Envelope seal opened: paper unfold + tender harp arpeggio (Fmaj9)
  playEnvelopeOpen() {
    this.playPaperRustle(0.32, 0.055);
    const notes = [349.23, 440.0, 523.25, 659.25, 783.99]; // F4 A4 C5 E5 G5
    notes.forEach((f, idx) => {
      this.playTone({
        freq: f,
        timeOffset: 0.06 + idx * 0.085,
        duration: 2.1,
        volume: 0.11 - idx * 0.008,
        type: "triangle",
        cutoff: 2000,
        attack: 0.015,
        pan: -0.3 + idx * 0.15
      });
    });
  }

  // 3. Scene navigation button: soft felt key pair
  playNavSoft(isNext = true) {
    const pair = isNext ? [523.25, 698.46] : [587.33, 440.0]; // C5->F5 | D5->A4
    pair.forEach((f, idx) => {
      this.playTone({
        freq: f,
        timeOffset: idx * 0.065,
        duration: 0.95,
        volume: 0.085,
        type: "triangle",
        cutoff: 1650,
        attack: 0.012
      });
    });
  }

  // 4. Paragraph soft highlight tap
  playParagraphWhisper(idx = 0) {
    const notes = [440.0, 523.25, 659.25, 783.99]; // A4, C5, E5, G5
    this.playTone({
      freq: notes[idx % notes.length],
      duration: 1.25,
      volume: 0.075,
      type: "sine",
      cutoff: 1700,
      attack: 0.02
    });
  }

  // 5. Polaroid flip: analog shutter rustle + warm kalimba interval
  playPolaroidFlip(isOpening = true) {
    this.playPaperRustle(0.14, 0.04);
    const notes = isOpening ? [440.0, 659.25] : [659.25, 523.25]; // A4->E5 | E5->C5
    notes.forEach((f, i) => {
      this.playTone({
        freq: f,
        timeOffset: i * 0.07,
        duration: 1.35,
        volume: 0.105,
        type: "triangle",
        cutoff: 2100,
        attack: 0.009,
        pan: isOpening ? 0.18 : -0.18
      });
    });
  }

  // 6. Promise sealed: ascending music-box note (plus chord when all 4 complete)
  playPromiseNote(index, allDone = false) {
    const f = this.promiseScale[index % this.promiseScale.length];
    this.playTone({
      freq: f,
      duration: 1.55,
      volume: 0.12,
      type: "sine",
      cutoff: 2800,
      attack: 0.008,
      pan: -0.25 + index * 0.16
    });

    if (allDone) {
      const chord = [349.23, 523.25, 698.46, 880.0, 1046.5]; // Fmaj warm glow
      chord.forEach((cf, i) => {
        this.playTone({
          freq: cf,
          timeOffset: 0.24 + i * 0.075,
          duration: 2.6,
          volume: 0.09,
          type: "triangle",
          cutoff: 2200,
          attack: 0.025,
          pan: -0.35 + i * 0.17
        });
      });
    }
  }

  // 7. "Masih kesel dikit" button: tender empathetic Dm9 chord
  playStillMad() {
    const chord = [293.66, 349.23, 440.0, 659.25]; // D4 F4 A4 E5 (Dm9)
    chord.forEach((f, i) => {
      this.playTone({
        freq: f,
        timeOffset: i * 0.055,
        duration: 1.9,
        volume: 0.088,
        type: "triangle",
        cutoff: 1500,
        attack: 0.022,
        pan: -0.2 + i * 0.14
      });
    });
  }

  // 8. "Aku maafin" finale: lush resolving Fmaj9 harp bloom
  playForgiveBloom() {
    const bloom = [174.61, 261.63, 349.23, 440.0, 523.25, 659.25, 783.99, 880.0];
    bloom.forEach((f, i) => {
      this.playTone({
        freq: f,
        timeOffset: i * 0.09,
        duration: 3.4,
        volume: i < 2 ? 0.12 : 0.095,
        type: "triangle",
        cutoff: 2400,
        attack: 0.02,
        pan: -0.4 + i * 0.11
      });
    });
  }

  // 9. Audio toggle micro-click
  playToggleClick() {
    this.playTone({
      freq: 698.46,
      duration: 0.45,
      volume: 0.075,
      type: "sine",
      cutoff: 1800,
      attack: 0.006,
      wetSend: false
    });
  }
}

window.SoundEngine = SoundEngine;
