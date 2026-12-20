import { add, rotate, solve, mix, dist } from './solve.mjs';
import { model } from './cast.mjs';

// Exposure, anticipation, reach, height after contact, sleeve geometry.
// Timings are fractions of a beat, with a specific contact at frame 20 of 48.
export const methods = {
  flow: { step: 1, prep: 0.25, reach: [0, 0.13, 0.8, 1], lift: [0, 0.07, 0.45, 0.86, 1, 1], arc: 0.12 },
  cut: { step: 4, prep: 0.12, reach: [0, 0, 0.37, 1], lift: [0, 0, 0.48, 0.96, 1, 1], arc: 0 },
  cel: { step: 2, prep: 0.62, reach: [0, -0.08, 0.82, 1], lift: [0, 0.04, 0.84, 1.08, 0.97, 1], arc: 0.2 },
  hose: { step: 1, prep: 1, reach: [0, -0.18, 0.92, 1], lift: [0, 0.24, 1.16, 0.85, 1.07, 1], arc: 1 },
  heavy: { step: 1, prep: 0.42, reach: [0, 0.12, 0.89, 1], lift: [0, 0, 0.09, 0.43, 0.85, 1], arc: 0.04 },
};
export const actions = ['lift', 'wave', 'walk'];
const clamp = (t) => Math.max(0, Math.min(1, t));
function curve(t, keys, values) {
  let i = keys.findLastIndex((k) => k <= t);
  if (i < 0) return values[0];
  if (i === keys.length - 1) return values[i];
  // Carry velocity across in-betweens. Only stop at a reversal or an explicit hold.
  const slope = (j) => (values[j + 1] - values[j]) / (keys[j + 1] - keys[j]);
  const tangent = (j) => {
    if (!j || j === keys.length - 1) return 0;
    const a = slope(j - 1),
      b = slope(j);
    return a * b > 0 ? (2 * a * b) / (a + b) : 0;
  };
  const duration = keys[i + 1] - keys[i],
    f = (t - keys[i]) / duration;
  return (
    values[i] +
    (values[i + 1] - values[i]) * f * f * (3 - 2 * f) +
    duration * f * (1 - f) * ((1 - f) * tangent(i) - f * tangent(i + 1))
  );
}
function beat(time, method) {
  const t = time - (time % method.step);
  const reach = curve(t, [0, 8, 16, 20], method.reach);
  const lift =
    method === methods.heavy
      ? curve(t, [20, 27, 30, 36, 42, 48], method.lift)
      : curve(t, [20, 24, 30, 36, 42, 48], method.lift);
  const spring =
    method.prep * curve(t, [0, 8, 16, 20, 24, 30, 40, 48], [0, 1, -0.28, 0, 0.68, -0.65, 0.2, 0]);
  return { t, reach, lift, spring };
}
const hold = [424, 284];
export function pose({
  id = 'postman',
  action = 'lift',
  motion = 'flow',
  frame = 20,
  edits = {},
  controls = {},
} = {}) {
  if (
    !Number.isInteger(frame) ||
    frame < 0 ||
    frame > 48 ||
    !actions.includes(action) ||
    !Object.hasOwn(methods, motion)
  )
    throw Error('Проверь action, motion, frame');
  for (const [k, v] of Object.entries(controls)) {
    if (['root', 'left', 'right'].includes(k)) {
      if (!Array.isArray(v) || v.length !== 2 || !v.every(Number.isFinite)) throw Error(k);
    } else if (['tilt', 'lean'].includes(k)) {
      if (!Number.isFinite(v)) throw Error(k);
    } else if (k === 'blink') {
      if (typeof v !== 'boolean') throw Error(k);
    } else if (!['hand', 'mouth', 'mood'].includes(k)) throw Error('Неизвестный контрол ' + k);
  }
  const spec = model(id, edits),
    method = methods[motion];
  const { t, reach, lift, spring } = beat(frame, method);
  const walk = action === 'walk',
    lifting = action === 'lift',
    wave = action === 'wave';
  const phase = (Math.PI * t) / 24,
    sway = Math.sin(phase);
  const crouch = lifting ? reach * (1 - lift) : 0;
  const ankleY = 368;
  let root = [249 + 28 * crouch - 11 * spring, spec.hipY + 25 * crouch + spring * 12];
  let feet = [
    [202, ankleY],
    [296, ankleY],
  ];
  let angle = 23 * crouch - 9 * spring - 4 * lift;
  let tilt = 17 * crouch - 11 * lift + 4 * spring;
  const weighted = lifting && motion === 'heavy';
  let roll = [0, 0];
  if (weighted) {
    // The eyes lead. Settle into the grip, push from the ground, let the object drag behind.
    const stage = [0, 6, 12, 20, 26, 32, 38, 43, 48];
    const channel = (...v) => curve(t, stage, v);
    root = [
      249 + channel(0, -7, 7, 28, 37, 11, -8, 3, 1),
      spec.hipY + channel(0, 4, 12, 24, 38, -3, 14, 9, 10),
    ];
    angle = channel(0, -6, 9, 25, 32, 12, -13, -5, -7);
    tilt = channel(0, 17, 26, 14, 21, -4, 9, 8, 6);
  }
  if (walk) {
    // Two advancing steps. Only the swinging foot gets the height arc.
    const stride = 76;
    const cycle = t % 24;
    const bob = curve(cycle, [0, 4, 12, 18, 24], [0, 9, 1, -6, 0]);
    root = [212 + (stride * t) / 24, spec.hipY + bob * (0.65 + method.prep * 0.6)];
    roll = [0, 1].map((i) => curve(t - 24 * i, [0, 5, 10, 16, 21, 24], [0, 29, 25, 3, -14, 0]));
    feet = [0, 1].map((i) => {
      const u = clamp((t - 24 * i) / 24);
      const pivot = roll[i] > 0 ? 42 : -18;
      const [x, y] = rotate([pivot, 12], roll[i]);
      const advance = curve(u, [0, 0.15, 0.49, 0.9, 1], [0, 0.01, 0.46, 0.99, 1]);
      const clearance = curve(u, [0, 0.16, 0.49, 0.79, 1], [0, 0, 20, 9, 0]);
      return [174 + stride * i + 2 * stride * advance + pivot - x, ankleY + 12 - y - clearance];
    });
    angle = 7 + 4 * Math.sin(2 * phase - 0.6);
    tilt = -2 + 3 * Math.cos(phase * 2 - 0.5);
  } else if (wave) {
    root = [250 + 7 * sway, spec.hipY + 5 * Math.sin(2 * phase) * method.prep];
    angle = -6 * reach + 4 * sway;
    tilt = -13 * reach + 7 * sway;
  }
  if (spec.school === 'coil' && weighted) {
    angle *= 0.8;
    root[0] = 249 + (root[0] - 249) * 0.85;
  }
  if (spec.school === 'spool' && lifting) {
    root[1] = spec.hipY + (root[1] - spec.hipY) * 0.55;
    root[0] = 249 + (root[0] - 249) * 0.72;
    angle *= 0.78;
  }
  if (controls.root) root = controls.root;
  angle += controls.lean ?? 0;
  const shoulder = add(root, rotate([0, -spec.spine], angle));
  const head = add(shoulder, rotate(spec.headOffset, angle * 0.64));
  const shoulders = [-1, 1].map((side) =>
    add(shoulder, rotate([side * spec.shoulder * (walk ? 0.48 : 1), 0], angle * 0.48)),
  );
  const hips = [-1, 1].map((side) => add(root, [side * spec.pelvis * (walk ? 0.24 : 1), 0]));
  const legs = feet.map((foot, i) => solve(hips[i], foot, spec.leg, walk ? -1 : i ? -1 : 1));
  const length = spec.arm[0] + spec.arm[1];
  const local = (i, x, y) => add(shoulders[i], [x * length, y * length]);
  const free = walk
    ? local(0, 0.57 * Math.cos(phase - 0.22), 0.63)
    : local(0, -0.32 - crouch * 0.4, -0.01 + 0.54 * (1 - crouch));
  const home = local(1, 0.32, 0.7);
  const high = local(1, 0.76, -0.39);
  let target = mix(home, hold, clamp(reach));
  if (lifting && t >= 20) {
    target = mix(hold, high, lift);
    target[0] += 9 * Math.sin(lift * Math.PI);
  }
  if (weighted && t >= 20) {
    // Keep the handle pinned during the extra push. Lift in an arc towards the torso.
    target = [
      curve(t, [20, 29, 33, 39, 44, 48], [424, 424, 399, 362, 373, 371]),
      curve(t, [20, 29, 33, 38, 43, 48], [284, 284, 264, 207, 230, 224]),
    ];
  }
  if (wave)
    target = mix(
      home,
      local(1, 0.743 + 0.115 * Math.sin(phase * 3), -0.435 + 0.07 * Math.cos(phase * 3)),
      clamp(reach),
    );
  if (walk) target = local(1, -0.57 * Math.cos(phase - 0.22), 0.65);
  const arms = [
    solve(shoulders[0], controls.left ?? free, spec.arm, 1),
    solve(shoulders[1], controls.right ?? target, spec.arm, 1),
  ];
  const grip = lifting && t >= 20;
  const delay = beat(Math.max(0, t - 4), method);
  const follow = weighted
    ? curve(t, [0, 10, 20, 27, 33, 40, 44, 48], [0, 6, -5, 2, -19, 10, -4, 1])
    : walk
      ? 7 * Math.sin(phase * 2)
      : wave
        ? 6 * Math.sin(phase * 3)
        : (lift - delay.lift) * 24 + (reach - delay.reach) * 12;
  const lamp = grip ? arms[1].end : hold;
  const mood =
    controls.mood ??
    (weighted
      ? t < 11
        ? 0
        : t < 31
          ? 3
          : t < 40
            ? 1
            : 2
      : walk
        ? 0
        : wave
          ? t >= 16
            ? 2
            : 0
          : t < 10
            ? 0
            : t <= 24
              ? 3
              : lift < 0.86
                ? 1
                : 2);
  const blink = controls.blink ?? (weighted ? t >= 25 && t <= 29 : t >= 8 && t < 10);
  const mouth = controls.mouth ?? (weighted && t >= 25 && t < 31 ? 'E' : 'auto');
  const swing = weighted
    ? curve(t, [0, 29, 34, 41, 46, 48], [0, 0, -12, 9, -3, 0])
    : grip
      ? follow * 0.44
      : 0;
  const hand = controls.hand ?? (grip ? 'grip' : wave ? 'open' : walk ? 'fist' : t >= 12 ? 'open' : 'point');
  if (
    ![0, 1, 2, 3].includes(mood) ||
    !['auto', 'rest', 'A', 'O', 'E', 'M'].includes(mouth) ||
    !['point', 'open', 'grip', 'fist'].includes(hand)
  )
    throw Error('Проверь лицо и кисть');
  const error = Math.max(...legs.concat(arms).map((c) => c.miss));
  return {
    id,
    spec,
    roll,
    swing,
    action,
    motion,
    frame,
    t,
    root,
    shoulder,
    legs,
    arms,
    feet,
    head,
    angle,
    tilt: tilt + (controls.tilt ?? 0),
    lamp,
    grip,
    hand,
    follow,
    mood,
    blink,
    mouth,
    arc: method.arc,
    error,
  };
}
