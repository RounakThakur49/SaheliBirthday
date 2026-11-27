"use client";

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlayingAmbient = false;
  private ambientTimer: number | null = null;
  private masterGain: GainNode | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.35;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playSparkleChime(pitchMultiplier = 1) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.5];
    const base = freqs[Math.floor(Math.random() * freqs.length)] * pitchMultiplier;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.02, now + 0.35);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  public playHappyBirthdayMelody() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Classic Happy Birthday melody in F major (warm celesta/bell tone)
    const notes: Array<[number, number, number]> = [
      [261.63, 0.0, 0.25],
      [261.63, 0.28, 0.2],
      [293.66, 0.52, 0.45],
      [261.63, 1.02, 0.45],
      [349.23, 1.52, 0.45],
      [329.63, 2.02, 0.85],

      [261.63, 3.0, 0.25],
      [261.63, 3.28, 0.2],
      [293.66, 3.52, 0.45],
      [261.63, 4.02, 0.45],
      [392.0, 4.52, 0.45],
      [349.23, 5.02, 0.85],

      [261.63, 6.0, 0.25],
      [261.63, 6.28, 0.2],
      [523.25, 6.52, 0.45],
      [440.0, 7.02, 0.45],
      [349.23, 7.52, 0.42],
      [329.63, 7.98, 0.42],
      [293.66, 8.45, 0.75],

      [466.16, 9.3, 0.25],
      [466.16, 9.58, 0.2],
      [440.0, 9.82, 0.45],
      [349.23, 10.32, 0.45],
      [392.0, 10.82, 0.45],
      [349.23, 11.32, 1.1],
    ];

    const start = ctx.currentTime + 0.05;
    for (const [freq, offset, dur] of notes) {
      const t = start + offset;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);

      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2, t);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.22, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.18, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + dur + 0.25);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      overtone.start(t);
      osc.stop(t + dur + 0.3);
      overtone.stop(t + dur + 0.3);
    }
  }

  public startAmbient() {
    if (this.isPlayingAmbient) return;

    // Support optional user-supplied /music/song.mp3 if present; otherwise dreamy WebAudio synth
    if (typeof window !== "undefined" && !this.htmlAudio) {
      fetch("/music/song.mp3", { method: "HEAD" })
        .then((res) => {
          if (res.ok && this.isPlayingAmbient) {
            this.stopSynthLoopOnly();
            this.htmlAudio = new Audio("/music/song.mp3");
            this.htmlAudio.loop = true;
            this.htmlAudio.volume = 0.45;
            this.htmlAudio.play().catch(() => {});
          }
        })
        .catch(() => {});
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.isPlayingAmbient = true;

    // Warm romantic dream-pop chord progression (Fmaj7 -> Em7 -> Dm9 -> Cmaj7)
    const chords = [
      [174.61, 220.0, 261.63, 329.63, 523.25],
      [164.81, 196.0, 246.94, 293.66, 493.88],
      [146.83, 174.61, 220.0, 261.63, 440.0],
      [130.81, 164.81, 196.0, 246.94, 392.0],
    ];

    const triggerChord = () => {
      if (!this.isPlayingAmbient || !this.ctx || !this.masterGain) return;
      const chord = chords[this.step % chords.length];
      this.step += 1;
      const now = this.ctx.currentTime;

      chord.forEach((freq, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = idx === chord.length - 1 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(950, now);

        const peak = idx === chord.length - 1 ? 0.055 : 0.04;
        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(peak, now + idx * 0.08 + 0.55);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now + idx * 0.08);
        osc.stop(now + 3.5);
      });
    };

    triggerChord();
    this.ambientTimer = window.setInterval(triggerChord, 3100);
  }

  private stopSynthLoopOnly() {
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }

  public stopAmbient() {
    this.isPlayingAmbient = false;
    this.stopSynthLoopOnly();
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  public toggleAmbient(): boolean {
    if (this.isPlayingAmbient) {
      this.stopAmbient();
      return false;
    }
    this.startAmbient();
    return true;
  }

  public getIsPlaying(): boolean {
    return this.isPlayingAmbient;
  }
}

export const birthdayAudio = new BirthdayAudioEngine();
