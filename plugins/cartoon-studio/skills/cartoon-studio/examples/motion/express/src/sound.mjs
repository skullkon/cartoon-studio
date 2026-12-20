// Original Foley generated at playback. A short mono noise buffer feeds
// separate filters for the roof, train, coat, shoes and two impacts.
export function foley() {
  const ctx = new AudioContext(),
    master = ctx.createGain(),
    comp = ctx.createDynamicsCompressor();
  master.gain.value = 0;
  master.connect(comp);
  comp.connect(ctx.destination);
  const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate),
    arr = buf.getChannelData(0);
  let seed = 3819;
  for (let i = 0; i < arr.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    arr[i] = seed / 2147483648 - 1;
  }
  function noise(hz, q = 1) {
    const n = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      amp = ctx.createGain();
    n.buffer = buf;
    n.loop = true;
    filter.type = 'bandpass';
    filter.frequency.value = hz;
    filter.Q.value = q;
    n.connect(filter);
    filter.connect(amp);
    amp.connect(master);
    return { n, amp, filter };
  }
  const rain = noise(4100, 0.6),
    road = noise(105, 0.72),
    brake = noise(690, 6);
  for (const l of [rain, road, brake]) {
    l.amp.gain.value = 0;
    l.n.start();
  }
  function hit(pitch, end, duration, volume, body = false, attack = 0.005) {
    const t = ctx.currentTime;
    const { n, amp, filter } = body
      ? (() => {
          const n = ctx.createOscillator(),
            amp = ctx.createGain();
          n.connect(amp);
          amp.connect(master);
          return { n, amp, filter: n };
        })()
      : noise(pitch, 0.85);
    filter.frequency.setValueAtTime(pitch, t);
    filter.frequency.exponentialRampToValueAtTime(end, t + duration * 0.74);
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(volume, t + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    n.start(t);
    n.stop(t + duration + 0.01);
  }
  const cues = [
    [17, 1],
    [30, 2],
    [38, 3],
    [41, 2],
    [49, 1],
    [55, 3],
    [58, 2],
    [61, 3],
    [65, 4],
    [73, 1],
    [75, 2],
    [85, 5],
    [90, 3],
    [97, 6],
    [113, 1],
    [121, 3],
    [126, 7],
    [128, 6],
    [143, 3],
    [154, 2],
    [164, 2],
    [170, 5],
    [180, 1],
    [195, 1],
  ];
  function fire(which) {
    if (which === 1) hit(2350, 710, 0.18, 0.11);
    if (which === 2) {
      hit(156, 51, 0.12, 0.19, true);
      hit(1800, 410, 0.16, 0.17);
    }
    if (which === 3) hit(960, 94, 0.32, 0.55, false, 0.103);
    if (which === 4 || which === 7) {
      hit(which === 4 ? 157 : 127, 43, which === 4 ? .26 : .4, .58, true);
      hit(which === 4 ? 1690 : 930, 189, .21, .74);
      hit(4500, 2100, 0.072, 0.44);
    }
    if (which === 5) {
      hit(88, 39, 0.33, 0.32, true);
      hit(350, 120, 0.31, 0.52);
      hit(4500, 880, 0.4, 0.14);
    }
    if (which === 6) hit(7500, 1700, 0.48, 0.13);
  }
  return {
    ctx,
    gate(on) {
      master.gain.setTargetAtTime(on ? 0.55 : 0, ctx.currentTime, 0.015);
    },
    tick(prev, f) {
      const train = Math.max(0, 1 - Math.abs(f - 92) / 77),
        hush = f >= 87 && f < 113 ? 0.38 : 1;
      for (const [a, v] of [
        [rain, 0.064 * hush],
        [road, (0.13 + 0.6 * train) * hush],
        [brake, 0.18 * train * hush],
      ])
        a.amp.gain.setTargetAtTime(v, ctx.currentTime, 0.06);
      brake.filter.frequency.setTargetAtTime(810 - 370 * train, ctx.currentTime, 0.1);
      for (const [index, which] of cues) if (prev < index && f >= index) fire(which);
    },
  };
}
