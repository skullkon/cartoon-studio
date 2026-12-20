// Short resonances of the latch and wood. Nothing runs until sound is enabled.
export function foley() {
  const ctx = new AudioContext(),
    master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  // frame, frequency, release in seconds, volume, pitch ratio
  const notes = [
    [22, 141, 0.13, 0.06, 1.3],
    [38, 640, 0.08, 0.08, 0.6],
    [39, 1240, 0.19, 0.04, 1],
    [50, 127, 0.23, 0.28, 0.44],
    [50, 320, 0.09, 0.16, 0.34],
    [51, 811, 0.11, 0.08, 0.83],
    [54, 75, 0.22, 0.21, 0.65],
    [54, 185, 0.15, 0.1, 0.55],
    [60, 780, 0.23, 0.05, 1],
    [68, 231, 0.12, 0.07, 1.22],
    [72, 492, 0.12, 0.08, 0.81],
    [73, 985, 0.3, 0.04, 1],
    [116, 523.25, 0.25, 0.07, 1],
    [119, 659.26, 0.4, 0.055, 1],
    [122, 1046.5, 0.65, 0.045, 1],
  ];
  return {
    ctx,
    gate(on) {
      master.gain.setTargetAtTime(on ? 0.75 : 0, ctx.currentTime, 0.01);
    },
    tick(prev, frame) {
      for (const [f, hz, release, amp, end] of notes) {
        if (f <= prev || f > frame) continue;
        const t = ctx.currentTime,
          o = ctx.createOscillator(),
          v = ctx.createGain();
        o.type = end === 1 ? 'sine' : 'triangle';
        o.frequency.setValueAtTime(hz, t);
        o.frequency.exponentialRampToValueAtTime(hz * end, t + release);
        v.gain.setValueAtTime(0, t);
        v.gain.linearRampToValueAtTime(amp, t + 0.005);
        v.gain.exponentialRampToValueAtTime(0.0001, t + release);
        o.connect(v).connect(master);
        o.start(t);
        o.stop(t + release + 0.005);
      }
    },
  };
}
