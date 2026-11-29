/**
 * Trilha ambiente generativa da Casa Aura (Web Audio API).
 * Pad suave em acorde aberto + "água" filtrada + sinos esparsos, com reverb sintético.
 * Nenhum arquivo de áudio é baixado: tudo é sintetizado no navegador.
 */
type Listener = (playing: boolean) => void;

class Ambience {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private reverb: ConvolverNode | null = null;
  private chimeTimer: number | null = null;
  private suspendTimer: number | null = null;
  private listeners = new Set<Listener>();
  playing = false;

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  private impulse(ctx: AudioContext, seconds: number) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buffer.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.2);
      }
    }
    return buffer;
  }

  private build() {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const reverb = ctx.createConvolver();
    reverb.buffer = this.impulse(ctx, 4.5);
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    reverb.connect(wet).connect(master);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 900;
    padFilter.Q.value = 0.4;
    padFilter.connect(master);
    padFilter.connect(reverb);

    // Acorde aberto (Ré com 9ª e 6ª) - calmo e luminoso
    const notes = [146.83, 220.0, 293.66, 329.63, 369.99, 440.0];
    notes.forEach((freq, idx) => {
      const voice = ctx.createGain();
      voice.gain.value = 0.0;
      voice.connect(padFilter);

      [-4, 4].forEach((detune, j) => {
        const osc = ctx.createOscillator();
        osc.type = j === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        osc.detune.value = detune;
        const g = ctx.createGain();
        g.gain.value = j === 0 ? 0.5 : 0.18;
        osc.connect(g).connect(voice);
        osc.start();
      });

      // Respiração lenta de cada voz
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.04 + idx * 0.017;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.028;
      lfo.connect(lfoGain).connect(voice.gain);
      voice.gain.setValueAtTime(0.034, ctx.currentTime);
      lfo.start();
    });

    // Água: ruído rosa filtrado com ondulação
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 650;
    band.Q.value = 0.7;
    const waterGain = ctx.createGain();
    waterGain.gain.value = 0.05;
    const waterLfo = ctx.createOscillator();
    waterLfo.frequency.value = 0.09;
    const waterLfoGain = ctx.createGain();
    waterLfoGain.gain.value = 0.03;
    waterLfo.connect(waterLfoGain).connect(waterGain.gain);
    noise.connect(band).connect(waterGain).connect(master);
    noise.start();
    waterLfo.start();

    this.ctx = ctx;
    this.master = master;
    this.reverb = reverb;
  }

  private chime() {
    if (!this.ctx || !this.reverb || !this.master || !this.playing) return;
    const ctx = this.ctx;
    const scale = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66];
    const freq = scale[Math.floor(Math.random() * scale.length)];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    const overtone = ctx.createOscillator();
    overtone.type = "sine";
    overtone.frequency.value = freq * 2.76;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.05, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);
    const og = ctx.createGain();
    og.gain.value = 0.18;
    osc.connect(g);
    overtone.connect(og).connect(g);
    g.connect(this.reverb);
    g.connect(this.master);
    osc.start(now);
    overtone.start(now);
    osc.stop(now + 4.5);
    overtone.stop(now + 4.5);
  }

  private scheduleChimes() {
    const next = () => {
      this.chimeTimer = window.setTimeout(() => {
        this.chime();
        next();
      }, 5000 + Math.random() * 7000);
    };
    next();
  }

  async play() {
    if (this.suspendTimer) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    if (!this.ctx) this.build();
    if (!this.ctx || !this.master) return;
    await this.ctx.resume();
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0.32, now + 2.8);
    this.playing = true;
    if (!this.chimeTimer) this.scheduleChimes();
    this.emit();
  }

  pause() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 1.2);
    this.playing = false;
    if (this.chimeTimer) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    this.suspendTimer = window.setTimeout(() => {
      void this.ctx?.suspend();
    }, 1400);
    this.emit();
  }

  toggle() {
    if (this.playing) this.pause();
    else void this.play();
  }
}

export const ambience = new Ambience();
