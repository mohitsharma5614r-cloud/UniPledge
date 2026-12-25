/** Synthesised wind and a slow pad. Nothing is downloaded; starts only from a click. */
const CHORDS = [
  [146.83, 220, 277.18, 329.63], [123.47, 185, 293.66, 369.99], [98, 196, 293.66, 369.99], [110, 220, 277.18, 329.63],
];

export class FlightSound {
  private readonly context = new AudioContext();
  private readonly master = this.context.createGain();
  private readonly windGain = this.context.createGain();
  private readonly windFilter = this.context.createBiquadFilter();
  private readonly voices: OscillatorNode[] = [];
  private readonly noise: AudioBuffer;
  private leg = 0;

  constructor() {
    const { context, master } = this;
    master.gain.value = 0;
    master.connect(context.destination);

    const seconds = 4, rate = context.sampleRate;
    this.noise = context.createBuffer(1, rate * seconds, rate);
    const data = this.noise.getChannelData(0);
    let brown = 0;
    for (let i = 0; i < data.length; i++) { brown = (brown + 0.02 * (Math.random() * 2 - 1)) / 1.02; data[i] = brown * 3.2; }
    // Fade the seam so the loop does not click.
    const seam = rate / 4;
    for (let i = 0; i < seam; i++) data[data.length - seam + i] = data[data.length - seam + i] * (1 - i / seam) + data[i] * (i / seam);
    const wind = context.createBufferSource();
    wind.buffer = this.noise; wind.loop = true; wind.loopStart = 0.25;
    this.windFilter.type = 'bandpass'; this.windFilter.frequency.value = 320; this.windFilter.Q.value = 0.5;
    this.windGain.gain.value = 0.35;
    wind.connect(this.windFilter).connect(this.windGain).connect(master);
    wind.start();

    const room = context.createConvolver(), impulse = context.createBuffer(2, rate * 3, rate);
    for (let c = 0; c < 2; c++) { const d = impulse.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
    room.buffer = impulse;
    const soft = context.createBiquadFilter(), pad = context.createGain();
    soft.type = 'lowpass'; soft.frequency.value = 760; pad.gain.value = 0.9;
    soft.connect(pad).connect(master); soft.connect(room).connect(master);
    CHORDS[0].forEach((frequency, i) => {
      const voice = context.createOscillator(), gain = context.createGain(), swell = context.createOscillator(), depth = context.createGain();
      voice.type = i ? 'triangle' : 'sine'; voice.frequency.value = frequency; voice.detune.value = i * 3 - 4;
      gain.gain.value = 0.045; swell.frequency.value = 0.05 + i * 0.023; depth.gain.value = 0.026;
      swell.connect(depth).connect(gain.gain); voice.connect(gain).connect(soft);
      voice.start(); swell.start();
      this.voices.push(voice);
    });
  }

  setOn(on: boolean) {
    const now = this.context.currentTime;
    if (on) void this.context.resume();
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(on ? 0.6 : 0, now, on ? 0.7 : 0.15);
  }

  /** speed: 0 at rest to about 1 on a fast scroll. */
  setSpeed(speed: number) {
    const now = this.context.currentTime;
    this.windGain.gain.setTargetAtTime(0.3 + speed * 1.3, now, 0.18);
    this.windFilter.frequency.setTargetAtTime(300 + speed * 900, now, 0.22);
  }

  setLeg(leg: number) {
    if (leg === this.leg) return;
    this.leg = leg;
    const now = this.context.currentTime;
    CHORDS[leg % CHORDS.length].forEach((frequency, i) => this.voices[i].frequency.setTargetAtTime(frequency, now, 0.5));
  }

  dispose() { void this.context.close(); }
}
