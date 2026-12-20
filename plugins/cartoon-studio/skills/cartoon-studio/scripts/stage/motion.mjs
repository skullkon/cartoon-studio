import { add, rotate, solve, mix } from '../rig/solve.mjs';
import { assemble, sub } from './assemble.mjs';
import { recipe } from '../schools/catalog.mjs';
// duration, distance, foot clearance, compression, lean, arm swing, elbow flexion
const walks = {
  walk: [13, 0.57, 0.17, 0.052, 6, 25, 24],
  sneak: [19, 0.43, 0.24, 0.21, 19, 17, 89],
  tired: [21, 0.41, 0.075, 0.112, 16, 10, 9],
  strut: [12, 0.63, 0.31, 0.033, -5, 40, 44],
};
// Step duration offset, compression amplitude, reaction strength, secondary motion frequency.
const signatures = {
  needle: [0, 1, 1, 15],
  bun: [-2, 1.42, 1.14, 12],
  fault: [5, 0.74, 0.72, 9],
  grid: [1, 0.34, 0.82, 24],
  spool: [2, 1.1, 0.94, 10],
  riot: [-3, 1.26, 1.18, 19],
  kiln: [3, 0.46, 0.59, 17],
  coil: [-1, 1.5, 1.22, 11],
  frost: [3, 0.72, 0.72, 13],
  quill: [2, 0.84, 0.86, 13],
};
const reactions = { notice: 0, shock: 1, joy: 2, doubt: 3 };
const clamp = (t) => Math.max(0, Math.min(1, t));
const ease = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t));
const ramp = (t, a, b) => ease((t - a) / (b - a));
const sin = (t) => Math.sin(t * Math.PI);
// Sparse acting notes. Each track is timed relative to the stop, so it travels with the gait.
function score(tracks, arrival, last, biped) {
  const limits = {
    head: 35,
    sway: 32,
    ...(biped ? { lean: 28, crouch: 0.24, backArm: 110, frontArm: 110, handY: 0.5 } : {}),
  };
  return Object.entries(tracks).map(([name, keys]) => {
    if ((!Object.hasOwn(limits, name) && name !== 'face') || !Array.isArray(keys) || !keys.length)
      throw Error('Неизвестный или пустой канал ' + name);
    let prev = -arrival - 1;
    for (const key of keys) {
      if (!Array.isArray(key) || key.length !== 2) throw Error('Ожидается пара в ' + name);
      const [t, value] = key;
      if (
        !Number.isInteger(t) ||
        t <= prev ||
        t > last - arrival ||
        (name === 'face'
          ? !Object.hasOwn(reactions, value)
          : !Number.isFinite(value) || Math.abs(value) > limits[name])
      )
        throw Error('Проверь ключи ' + name);
      prev = t;
    }
    return [
      name,
      (t) => {
        let from = [-arrival, 0];
        for (const next of keys) {
          if (t < next[0])
            return name === 'face' ? from[1] : from[1] + (next[1] - from[1]) * ramp(t, from[0], next[0]);
          from = next;
        }
        return from[1];
      },
    ];
  });
}
export function direct(input) {
  const rig = assemble(input);
  const { school, role, kind } = rig,
    biped = kind === 'biped';
  const fields = [
    'school',
    'role',
    'gait',
    'cue',
    'hold',
    'steps',
    'layers',
    'direction',
    'world',
    'reaction',
    'exposure',
    'prompt',
    'intent',
    'tracks',
    'gaze',
    'gazeDelay',
    'weight',
  ];
  for (const key of Object.keys(input)) if (!fields.includes(key)) throw Error('Неизвестный параметр ' + key);
  const brief = {
    world: school,
    role,
    cue: 'star',
    gait: biped ? 'walk' : 'react',
    reaction: 'shock',
    steps: 3,
    exposure: school === 'grid' ? 2 : 1,
    direction: 'right',
    ...input,
  };
  const { world, gait, reaction, steps, direction, exposure } = brief;
  recipe(world);
  if (!['star', 'none', 'catch'].includes(brief.cue) || (!biped && brief.cue === 'catch'))
    throw Error('Проверь cue');
  const slope = { needle: -86 / 704, fault: -103 / 717 }[world] ?? 0;
  const ground = (x) =>
    world === 'needle'
      ? 404 + slope * (x + 20)
      : world === 'fault'
        ? 422 + slope * (x + 40)
        : world === 'kiln'
          ? 356
          : ({ coil: 362, grid: 370, spool: 377, frost: 373 }[world] ??
            (world === school ? rig.style?.floor : 375));
  const grade = (Math.atan(slope) * 180) / Math.PI;
  if (
    !(biped ? Object.hasOwn(walks, gait) : gait === 'react') ||
    !Object.hasOwn(reactions, reaction) ||
    ![2, 3, 4].includes(steps) ||
    ![1, 2].includes(exposure) ||
    !['left', 'right'].includes(direction)
  )
    throw Error('Проверь gait, reaction, steps, direction, exposure');
  const [base, stride, lift, bend, tilt, swing, flex] = walks[gait] ?? [10];
  const [tempo, elasticity, strength, hz] = biped ? signatures[school] : [0, 1, 1, 14];
  const duration = base + tempo;
  const arrival = biped ? 8 + (steps + 1) * duration : 30;
  const hold = brief.hold ?? 0;
  if (!Number.isInteger(hold) || hold < 0 || hold > 48 || (hold && brief.cue !== 'catch'))
    throw Error('Пауза 0…48 перед захватом');
  const catching = brief.cue === 'catch';
  const heavy = brief.weight === 'heavy';
  if (brief.weight !== undefined && (!catching || !['light', 'heavy'].includes(brief.weight)))
    throw Error('weight: light или heavy только при catch');
  const last = arrival + 30 + hold,
    focus = arrival - 7,
    contact = arrival + 13 + hold,
    visibleContact = Math.ceil(contact / exposure) * exposure;
  const gaze = brief.gaze ?? (catching ? [[focus - arrival, 'prop']] : []);
  const delay = brief.gazeDelay ?? 0;
  if (
    !Array.isArray(gaze) ||
    (!biped && gaze.length) ||
    !Number.isInteger(delay) ||
    delay < 0 ||
    delay > last
  )
    throw Error('Проверь gaze и gazeDelay');
  let previous = -arrival - 1;
  for (const key of gaze) {
    if (!Array.isArray(key) || key.length !== 2) throw Error('Ожидается пара в gaze');
    const [frame, target] = key;
    if (
      !Number.isInteger(frame) ||
      frame <= previous ||
      frame > last - arrival ||
      !(
        target === 'ahead' ||
        (target === 'prop' && catching) ||
        (Array.isArray(target) && target.length === 2 && target.every(Number.isFinite))
      )
    )
      throw Error('Проверь время и цель в gaze');
    previous = frame;
  }
  const channels = score(brief.tracks ?? {}, arrival, last, biped);
  const distance = biped ? Math.min(rig.size * stride, 177 / steps) : 0;
  const marks = (
    brief.cue === 'catch'
      ? [
          0,
          8 + Math.round(duration * 0.55),
          focus + 2,
          arrival + 3,
          visibleContact - 5,
          visibleContact,
          visibleContact + 3,
          last - 6,
          last,
        ]
      : [0, biped ? 8 + Math.round(0.55 * duration) : 14, focus + 2, arrival + 3, arrival + 10, last]
  ).map((f) => f - (f % exposure));
  function raw(t) {
    const note = Object.fromEntries(channels.map(([k, read]) => [k, read(t - arrival)]));
    const phase = Math.min(steps + 1, Math.max(0, (t - 8) / duration));
    const prep = ramp(t, 0, 6) - ramp(t, 6, 14),
      moving = ramp(t, 4, 14) - ramp(t, arrival - 8, arrival + 1);
    const look = ramp(t, focus, focus + 4),
      hit = ramp(t, focus + 3, arrival + 3),
      settle = ramp(t, arrival + 3, arrival + 17);
    const impulse = hit - settle,
      punch = [0.32, 1, 0.69, 0.47][reactions[reaction]];
    const react = impulse * punch * strength,
      recoil = react * [4, 19, -9, 12][reactions[reaction]];
    const state = {
      t,
      face: note.face ? reactions[note.face] : look > 0.55 ? reactions[reaction] : 0,
      blink: t >= focus - 2 && t < focus,
      gaze: look,
      look,
      react,
      settle,
    };
    if (!biped) {
      const pulse = sin(t / 17);
      if (kind === 'crane')
        return {
          ...state,
          head: [
            298 + 19 * prep - 26 * react + 13 * settle,
            85 + 14 * prep - 37 * react + 9 * settle + 4 * pulse,
          ],
          angle: (note.head ?? 0) + 12 - 16 * look + 9 * settle,
          drive: 3 + 38 * react + 3 * pulse,
        };
      if (kind === 'owl')
        return {
          ...state,
          angle: (note.head ?? 0) - 9 + 12 * prep + 18 * look - 12 * settle,
          drive: 21 + 44 * react + 3 * pulse,
        };
      return {
        ...state,
        x: 225 + t * 0.89,
        y: 174 + 12 * pulse - 28 * react,
        scale: 1 - 0.15 * react + 0.05 * pulse,
        angle: (note.head ?? 0) - 6 + 11 * look - 3 * settle,
        drive: 18 * sin(t / 15) - 21 * react,
      };
    }
    const { size, limbs, style } = rig;
    const progress =
      phase < 1 ? phase ** 2 / 2 : phase > steps ? steps - (steps + 1 - phase) ** 2 / 2 : phase - 0.5;
    const x = 258 + distance * (progress - steps / 2) - size * (0.06 * prep + 0.046 * react);
    const bounce = sin(phase - 0.1) * moving;
    const lean = tilt * (0.4 + 0.6 * moving) + 5 * prep + 2 * bounce - recoil + (note.lean ?? 0);
    const legs = limbs.map(({ hip, heel, toe, sole, leg }, i) => {
      let travel = 0,
        u = 0;
      for (let j = 1 - i; j <= steps; j += 2) {
        const part = clamp((phase - j - 0.08) / 0.84);
        travel += (Math.min(steps, j + 1) - travel) * ease(part);
        if (part > 0 && part < 1) u = part;
      }
      const footAngle = grade + sin(2 * u) * (gait === 'tired' ? 6 : 16);
      const corner = [footAngle > grade ? toe : heel, sole];
      const planted = u === 0;
      // Project the pelvis toward profile. Width is visible at rest but must not bias alternate steps.
      const lateral = Math.sign(hip[0]) * Math.min(Math.abs(hip[0]) * 0.7, distance * 0.3);
      const footX =
        258 + distance * (travel - steps / 2) + lateral * (1 - ease(travel) + ease(travel - steps + 1));
      const socket = [hip[0] * (1 - 0.82 * moving), hip[1]];
      const solePoint = [footX, ground(footX) - size * lift * sin(u) ** 2];
      const target = add(solePoint, sub(rotate([corner[0], 0], grade), rotate(corner, footAngle)));
      const dx = target[0] - x - socket[0];
      const reach = leg[0] + leg[1] - 0.15;
      const limit = target[1] - hip[1] - Math.sqrt(Math.max(0, reach ** 2 - dx ** 2));
      return { target, socket, footAngle, planted, limit, ground: ground(target[0]), slope };
    });
    // The wrist accepts the load first, followed by knee flexion and a partial recovery.
    const sink = heavy
      ? 0.14 * (ramp(t, contact + 1, contact + 5) - 0.72 * ramp(t, contact + 5, contact + 14))
      : 0;
    const compression =
      sink +
      (note.crouch ?? 0) +
      0.046 +
      moving * (bend - 0.046 + elasticity * 0.039 * Math.cos(2 * Math.PI * phase)) +
      0.071 * prep +
      elasticity * 0.034 * sin(phase * 2) * moving +
      0.048 * (reaction === 'joy' ? -1 : 1) * react;
    const root = [
      x,
      Math.max(ground(x) - size * (1 - compression) - limbs[0].sole, ...legs.map((l) => l.limit)),
    ];
    const neck = add(root, rotate(rig.neck, lean));
    const headAngle =
      (note.head ?? 0) +
      lean * 0.58 +
      3 * bounce +
      { sneak: -9, tired: 13, strut: -5, walk: 0 }[gait] * moving -
      12 * look +
      6 * settle +
      (reaction === 'doubt' ? 14 * look : 0);
    const chain = limbs.map(({ side, arm, leg, shoulder, hip }, i) => {
      const sign = i === 0 ? 1 : -1;
      const start = add(root, rotate(shoulder, lean));
      const wave = -Math.cos(Math.PI * phase) * moving * sign;
      const upper =
        ((i ? note.frontArm : note.backArm) ?? 0) -
        swing * wave +
        (gait === 'sneak' ? 19 : 9) +
        sign * 12 * prep +
        sign * 33 * react;
      let elbow = add(start, rotate([0, arm[0]], upper));
      let wrist = add(elbow, rotate([0, arm[1]], upper - flex - 9 * wave - 32 * react));
      if (i === 1 && brief.cue === 'catch') {
        const reach = ramp(t, contact - 12, contact),
          size = arm[0] + arm[1];
        const point = add(start, [
          size * 0.92,
          size *
            ((note.handY ?? 0) +
              0.31 -
              0.23 * reach +
              0.12 * (ramp(t, contact, contact + 3) - ramp(t, contact + 3, contact + 10))),
        ]);
        const hand = solve(start, mix(wrist, point, reach), arm, 1);
        elbow = hand.joint;
        wrist = hand.end;
      }
      return {
        side,
        arm: [start, elbow, wrist],
        ...legs[i],
        leg: solve(add(root, legs[i].socket), legs[i].target, leg, -1),
      };
    });
    const grip = add(chain[1].arm[2], [Math.max(0.7, style.t / 21) * 10, -style.t * 0.36 - 14]);
    const catchPhase = heavy ? clamp((t - contact + 9) / 9) : ramp(t, contact - 9, contact);
    return {
      ...state,
      compression,
      chain,
      root,
      neck,
      lean,
      headAngle,
      grip,
      catchPhase,
      ground: ground(x),
      drive: lean * 0.75 - 11 * bounce + 17 * react,
    };
  }
  // Fixed 96 Hz from frame zero. Exposure affects selection only, never physics.
  const sway = Object.fromEntries(channels).sway;
  const poses = [];
  let v = 0,
    lag = raw(0).drive;
  for (let i = 0; i <= last * 4; i++) {
    const pose = raw(i / 4);
    pose.drive += sway?.(i / 4 - arrival) ?? 0;
    v += ((pose.drive - lag) * hz ** 2 - 1.42 * hz * v) / 96;
    lag += v / 96;
    if (i % 4 === 0) poses.push({ ...pose, lag });
  }
  if (biped) {
    // A thrown weight flies to one fixed meeting point. A light star can home in on a moving hand.
    const meeting = poses[contact].grip;
    const origin = [496, heavy ? Math.min(119, meeting[1] - 40) : 119];
    for (const z of poses) {
      const u = z.catchPhase;
      z.prop = mix(origin, heavy && z.t < contact ? meeting : z.grip, u);
      z.prop[1] -= heavy ? 88 * u * (1 - u) : 42 * sin(u);
    }
    aim(poses, rig, gaze, arrival, delay);
  }
  function poseAt(frame) {
    if (!Number.isInteger(frame) || frame < 0 || frame > last) throw Error('Кадр вне сцены');
    return poses[frame - (frame % exposure)];
  }
  return {
    brief,
    rig,
    marks,
    last,
    focus,
    arrival,
    contact: visibleContact,
    plannedContact: contact,
    poseAt,
    poses,
  };
}

// Sparse eye cues have their own timing. Compute once in head coordinates, before mirroring.
function aim(poses, rig, keys, arrival, delay) {
  if (!keys.length) return;
  const { s, f } = rig.style;
  const profile = rig.school === 'needle';
  let i = -1;
  for (const z of poses) {
    const t = z.t - delay;
    while (i + 1 < keys.length && keys[i + 1][0] <= t - arrival) i++;
    if (i < 0) continue;
    const [start, target] = keys[i];
    const point = target === 'prop' ? poses[t].prop : target;
    let x = 0,
      y = 0;
    if (point !== 'ahead') {
      const [u, v] = rotate(sub(point, z.neck), -z.headAngle);
      const dx = u - (profile ? 12 + 23 * s : 3),
        dy = v + f + (profile ? 12 * s : 0);
      const length = Math.max(1, Math.hypot(dx, dy));
      x = 3.5 * (dx / length - (profile ? 1 : 0));
      y = -(1 + Math.max(-5, Math.min(6.5, (15 * dy) / length))) / 3;
    }
    const turn = ramp(t - arrival, start, start + 2);
    const prior = poses[z.t - 1];
    z.gazeX = (prior?.gazeX ?? 0) * (1 - turn) + x * turn;
    z.gaze = (prior?.gaze ?? 0) * (1 - turn) + y * turn;
  }
}
