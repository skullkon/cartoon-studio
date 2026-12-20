import { foley } from './sound.mjs';
import { stage, bunnyFoot, keeperFoot } from './art.mjs';
const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => x * x * (3 - 2 * x);
const cue = (f, a, b) => smooth(clamp((f - a) / (b - a)));
const pulse = (f, a, b, c) => cue(f, a, b) - cue(f, b, c);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function rotate([x, y], r) {
  const a = (r * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
}
// Synchronized staging. One row per authored group pose. The two performances
// differ in spacing, depth of compression and the timing of their eye contact.
// frame, parcel x/y/roll, rabbit shoulders x/y/lean, keeper shoulders x/y/lean.
const keys = [
  [0, 393, 296, -4, 242, 300, -8, 714, 237, 0],
  [12, 395, 289, -1, 244, 296, -2, 714, 237, 4],
  [22, 386, 311, -6, 235, 312, -12, 700, 245, -7],
  [34, 468, 265, 3, 278, 292, 9, 687, 252, -10],
  [38, 480, 268, 1, 279, 294, 7, 681, 251, -9],
  [44, 486, 271, 0, 275, 296, 4, 678, 249, -6],
  [50, 492, 374, 12, 290, 319, 17, 663, 300, -21],
  [54, 490, 366, 6, 291, 340, 19, 666, 328, -18],
  [60, 485, 355, -4, 280, 333, 10, 676, 312, -8],
  [68, 489, 283, 3, 269, 290, 1, 690, 249, -3],
  [72, 492, 295, 0, 275, 298, 4, 691, 253, -6],
  [83, 554, 306, -4, 233, 288, -13, 710, 259, 7],
  [92, 567, 292, 1, 242, 295, -5, 723, 248, 3],
  [105, 567, 292, 1, 242, 295, -5, 723, 248, 3],
  [116, 570, 290, -1, 254, 302, 13, 721, 254, -7],
  [127, 568, 294, 1, 238, 290, -7, 723, 248, 5],
  [143, 568, 294, 1, 238, 290, -7, 723, 248, 5],
];
function pose(f, take) {
  const i = Math.max(
    1,
    keys.findIndex((row) => row[0] >= f),
  );
  f = Math.max(0, f);
  const [t, ...b] = keys[i],
    [prev, ...a] = keys[i - 1];
  const u = (f - prev) / (t - prev);
  // Free fall until frame 50. The shoulders absorb the weight four frames later.
  const out = mix(a, b, smooth(u));
  if (t === 50) out.splice(0, 3, ...mix(a.slice(0, 3), b, u ** take.gravity));
  const load = pulse(f, 44, 50, 68) + 0.58 * pulse(f, 50, 60, 68);
  out[1] -= load * take.reserve;
  out[2] *= take.tilt;
  out[4] -= load * take.reserve * 0.37;
  out[7] -= load * take.reserve * 0.7;
  out[5] *= take.tilt;
  out[8] *= take.tilt;
  return out;
}
function act(f, take) {
  const [x, y, r, ax, ay, ar, hx, hy, hr] = pose(f, take);
  const box = [x, y],
    local = (u, v) => rotate([u, v], r).map((v, i) => v + box[i]);
  const left = local(-96, 4),
    right = local(96, 4);
  const give = cue(f, 72, 85),
    receive = cue(f, 19, 38);
  const lag = pose(f - 3, take),
    q = take.acting;
  function actor(human) {
    const root = human ? [hx, hy] : [ax, ay],
      tilt = human ? hr : ar;
    const head = rotate([human ? -13 : 3, human ? -80 : -76], tilt).map((v, i) => v + root[i]);
    const focus =
      cue(f, human ? 12 : 19, human ? 19 : 22) -
      cue(f, human ? take.look : take.look + 9, human ? take.look + 3 : take.look + 12);
    const goal = mix(human ? [ax, ay - 76] : [hx, hy - 80], box, focus);
    const [dx, dy] = rotate([goal[0] - head[0], goal[1] - head[1]], -tilt);
    const eye = [(human ? 6 : 4) * Math.tanh(dx / 145), 4.3 * Math.tanh(dy / 44)];
    const close = human ? 110 : 106;
    const blink =
      1 - 0.97 * Math.max(pulse(f, 13, 15, 17), pulse(f, 48, 50, 52), pulse(f, close, close + 2, close + 6));
    const alarm =
      q * (cue(f, 45, 51) - cue(f, human ? 67 : 82, human ? 71 : 86)) + 0.26 * pulse(f, 90, 94, 105);
    const happy = 0.58 * (1 - cue(f, 32, 39)) + q * cue(f, close - 1, close + 5);
    const swing = (lag[8] - hr) * 1.6;
    const ears =
      (lag[5] - ar) * 2.1 -
      44 * q * pulse(f, 50, 56, 66) -
      26 * q * pulse(f, 79, 85, 96) -
      17 * q * cue(f, 114, 128);
    const hand = (handle, idle, rest) => (human ? mix(idle, handle, receive) : mix(handle, rest, give));
    const palm = hand(
      human ? right : left,
      [hx - 17, hy + 67],
      [ax - 13 + 19 * cue(f, 95, 108), ay + 84 - 70 * cue(f, 95, 108)],
    );
    // Scoop underneath before the catch. On release the palm clears the
    // lower left corner, then springs back up once the load is gone.
    const under = hand(
      local(human ? 40 : -40, 54),
      [hx - 85, hy + 55],
      [ax + 116 - 58 * cue(f, 88, 102), ay - 11 + 85 * cue(f, 88, 102)],
    );
    under[1] += human ? 32 * pulse(f, 19, 29, 38) : 62 * pulse(f, 72, 77, 85);
    const open = human ? 1 - receive : give * (1 - cue(f, 94, 105));
    return { root, head, tilt, eye, blink, happy, alarm, ears, swing, palm, under, open };
  }
  const a = actor(false),
    h = actor(true);
  return {
    svg: stage(a, h, box, r),
    points: {
      box,
      left,
      right,
      giver: a.palm,
      receiver: h.palm,
      bunny: a.root,
      keeper: h.root,
      bunnyFoot,
      keeperFoot,
    },
  };
}
export const scene = {
  foley,
  title: 'Ничуть не тяжело',
  fps: 24,
  frames: 144,
  loop: false,
  poses: keys.length,
  preferred: 1,
  beats: [
    [0, 'Посылка'],
    [22, 'Подъём'],
    [38, 'Контакт'],
    [50, 'Срыв'],
    [54, 'Вес'],
    [72, 'Передача'],
    [96, 'Пауза'],
    [116, 'Поклон'],
    [138, 'Всё хорошо'],
  ],
  takes: [
    { name: 'Осторожно', gravity: 1.55, reserve: 23, tilt: 0.63, look: 78, acting: 0.45 },
    { name: 'Ничуть не тяжело', gravity: 2.1, reserve: 0, tilt: 1, look: 91, acting: 1 },
  ],
  checks: [
    ...['bunnyFoot', 'keeperFoot'].map((a) => ({ kind: 'lock', a, from: 0, to: 143, max: 0 })),
    { kind: 'distance', a: 'giver', b: 'left', from: 0, to: 72, max: 0.001 },
    { kind: 'distance', a: 'receiver', b: 'right', from: 38, to: 143, max: 0.001 },
    { kind: 'distance', a: 'receiver', b: 'right', from: 30, min: 20 },
    { kind: 'distance', a: 'giver', b: 'left', from: 82, min: 100 },
    { kind: 'speed', a: 'box', from: 49, to: 50, min: 19 },
    { kind: 'y', a: 'box', from: 50, min: 349, max: 380 },
    { kind: 'dy', a: 'keeper', from: 50, to: 54, min: 0, max: 45 },
    { kind: 'y', a: 'keeper', from: 54, min: 310 },
    { kind: 'y', a: 'bunny', from: 54, min: 330 },
    { kind: 'lock', a: 'box', from: 92, to: 105, max: 0 },
  ],
  sample: act,
};
