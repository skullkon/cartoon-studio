import { at, b, e, g, glow, l, p, ray, rep, wash } from '../schools/paint.mjs';
import { rigHead as needle } from '../schools/needle.mjs';
import { rigHead as spool } from '../schools/spool.mjs';
import { rigHead as coil } from '../schools/coil.mjs';
import { mix } from './solve.mjs';
import { pose } from './acting.mjs';

const part = (name, svg) => g('', svg, 'data-part="' + name + '"');
const heads = { needle, spool, coil };
const outline = '#142035',
  ivory = '#fff4d6',
  gold = '#ffc44b';
const base = (saddle) =>
  b(0, 0, 640, 440, '#a4ced0') +
  e(370, 166, 209, 209, '#fff0c7') +
  p('M-80 261 L61 213 99 241 178 201 276 255 483 231 602 173 687 186 V418 H-80Z', '#6a9f9e') +
  rep(11, (i) =>
    at(
      i * 65 - 18,
      309 + Math.sin(12 * i) * 27,
      p('M-27 90 V-4 L0 -35 39 -5 V96Z', '#386876') + b(-15, 8, 7, 17, '#90bab5') + b(1, 8, 7, 17, '#90bab5'),
    ),
  ) +
  b(0, 369, 640, 71, '#29415b') +
  b(0, 369, 640, 18, '#f8c779') +
  rep(19, (i) => l('M' + i * 39 + ' 393 l-43 50', '#416277', 3)) +
  (saddle ? b(362, 366, 124, 11, '#17243b', 4) + b(377, 373, 94, 15, '#855036', 2) : '');
function lantern({ lamp, grip, swing }) {
  const lit = grip ? '#ffcd49' : '#648b95';
  return at(
    ...lamp,
    l('M-19 29 Q-18 -1 -6 0 H6 Q18 -1 19 29', outline, 4) +
      b(-26, 23, 52, 54, lit, 9, outline, 5) +
      p('M-30 30 L-14 15 14 15 30 30Z', outline) +
      l('M-18 29 v44 M18 29 v44', outline, 3) +
      b(-29, 72, 58, 10, outline, 4) +
      ray(0, 51, grip ? 18 : 10, ivory, 5, 0.44),
    swing,
  );
}
function chainPath(c, bend) {
  const { start: a, joint: j, end: z } = c;
  const u = mix(j, a, bend * 0.86),
    v = mix(j, z, bend * 0.86);
  return 'M' + a + ' L' + u + ' Q' + j + ' ' + v + ' L' + z;
}
function limb(state, c, arm, back = false) {
  const { spec: s, arc, motion } = state;
  const w = arm ? s.armWidth : s.legWidth,
    core = back ? s.ink : arm ? s.coat : s.ink;
  const path = chainPath(c, arc);
  const cuff = mix(c.joint, c.end, 0.79),
    angle = (Math.atan2(c.end[1] - c.joint[1], c.end[0] - c.joint[0]) * 180) / Math.PI;
  const trim = at(
    ...cuff,
    b(-7, -w * 0.61, 15, w * 1.22, s.trim, 3) + b(-5, -w * 0.57, 3, w * 1.14, s.paper, 1),
    angle,
  );
  const pin =
    motion === 'cut'
      ? e(...c.joint, w * 0.59, w * 0.59, core, s.ink, 1.5) + e(...c.joint, w * 0.23, w * 0.23, gold)
      : '';
  return (
    l(path, s.ink, w + 3) +
    l(path, core, w) +
    pin +
    (s.school === 'spool' ? l(path, '#ffe7ba', 1.8, '4 7') : '') +
    (arm ? trim : '')
  );
}
function glove(s, shape) {
  const { hand: h, ink: k } = s;
  const form = {
    grip: 'M-16 -7 Q-13 -21 -7 -12 Q-3 -19 2 -12 Q8 -18 13 -10 Q22 -1 13 9 L-7 12 Q-19 10 -16 -7Z',
    fist: 'M-17 1 L-12 -14 Q-9 -18 -3 -12 Q1 -19 8 -13 Q15 -15 17 -8 Q22 14 5 15 L-9 13Z',
    open: 'M-12 8 Q-29 -6 -20 -10 L-11 -5 Q-21 -31 -12 -32 L-4 -14 Q-9 -43 1 -39 L5 -15 Q12 -39 17 -29 L13 -9 Q25 -24 26 -14 L13 9 Q0 24 -12 8Z',
    point: 'M-16 0 Q-13 -18 1 -13 Q30 -22 38 -14 Q40 -10 15 -5 Q25 15 4 15 Q-16 15 -16 0Z',
  }[shape];
  const marks =
    shape === 'grip'
      ? p('M-15 -1 Q-5 -9 8 -3 Q14 3 3 5 L-5 7', h, k, 2) + l('M0 -12 v5 M8 -11 v5', k, 2)
      : shape === 'open'
        ? l('M-7 0 Q-2 -5 6 -1', k, 2)
        : l('M-9 -1 Q0 -8 9 -3', k, 2);
  return p(form, h, k, 2.7) + marks;
}
function shoe(s, foot, roll) {
  const soft = s.school === 'spool';
  return at(
    ...foot,
    p(
      'M-16 -8 Q-3 -17 11 -8 C22 -11 46 -7 41 11 L-18 11Z',
      soft ? s.hand : s.school === 'coil' ? s.paper : s.ink,
      s.ink,
      3,
    ) +
      l('M-13 6 H36', soft ? s.coat : s.trim, 3) +
      l('M9 -7 l-2 6 M16 -7 l-2 6', s.trim, 2),
    roll,
  );
}
function coat(state) {
  const { spec: s, angle, root, follow } = state;
  const w = s.shoulder,
    h = s.spine,
    soft = s.school === 'spool',
    dog = s.school === 'coil';
  const jacket = soft
    ? 'M-41 -61 Q-75 3 -44 19 Q0 36 49 18 Q75 2 43 -60Z'
    : dog
      ? 'M-36 -60 Q-75 20 1 24 Q67 20 38 -58Z'
      : 'M-25 -78 L23 -76 39 15 -32 10 -84 32 -47 -2Z';
  const trim = soft
    ? l('M-46 6 Q0 29 49 5', s.paper, 2, '5 6')
    : dog
      ? p('M-43 -17 Q0 -4 43 -17 L44 9 Q0 34 -43 9Z', s.trim) +
        e(0, 0, 5, 6, s.paper) +
        e(23, -2, 5, 6, s.paper)
      : p('M-13 -73 L19 -69 12 -23Z', s.paper) + e(9, -12, 3, 3, s.trim);
  const bag =
    s.role === 'fox'
      ? l('M' + -w + ' ' + -h + ' L25 6', s.trim, 7) +
        at(2, -9, b(-26, -15, 52, 32, s.paper, 4, s.ink, 3) + l('M-25 -14 L0 3 25 -14', s.ink, 2), -9)
      : '';
  return at(
    ...root,
    at(0, 0, p(jacket, s.coat, s.ink, 3) + trim + bag, 0, 1, h / (soft ? 58 : dog ? 64 : 73)),
    angle,
  );
}
function face(state) {
  const { head, tilt, spec: s, mood, blink, mouth, follow, action, grip } = state;
  const [x, y] = s.school === 'needle' ? [24, 25] : s.school === 'spool' ? [11, 31] : [17, 25];
  const lips = {
    auto: '',
    rest: l('M-9 0 H10', s.ink, 3),
    M: l('M-12 0 Q0 5 12 0', s.ink, 4),
    A: e(0, 1, 13, 11, s.ink) + e(0, 6, 7, 3, s.trim),
    E: b(-14, -4, 28, 10, ivory, 5, s.ink, 2),
    O: e(0, 0, 7, 10, s.ink),
  };
  const art = heads[s.school](mood, s.role, {
    blink,
    mouth: mouth === 'auto' ? '' : at(x, y, lips[mouth]),
    gaze: action === 'lift' && !grip ? 4 : -2,
    a: follow * 0.55,
  });
  return at(...head, art, tilt, s.headScale);
}
function scarf({ shoulder, angle, spec: s, follow }) {
  const ribbon =
    p('M5 8 Q-44 -29 -87 -6 L-147 -24 -133 -5 -161 6 -82 16 -45 8Z', s.trim) +
    l('M-113 -10 L-120 12 M-105 -9 L-112 13', s.paper, 3);
  return at(
    ...shoulder,
    at(0, 0, ribbon, follow) + b(-s.shoulder - 7, -11, 2 * s.shoulder + 15, 24, s.trim, 10, s.ink, 2),
    angle * 0.5,
  );
}
function tail({ root, spec: s, follow }) {
  if (s.role !== 'fox') return '';
  return at(
    ...root,
    p('M0 0 Q-124 78 -177 -43 L-135 -38 -147 -64 Q-76 -50 0 0', '#ed612c', s.ink, 3) +
      p('M-175 -42 L-135 -38 -147 -63 -92 -41 -118 -27 -108 -12 -135 4Z', s.paper),
    follow * 0.9,
  );
}
function bones(state) {
  const c = '#ffe04d';
  const segment = (pts) =>
    l('M' + pts.join('L'), outline, 7) +
    l('M' + pts.join('L'), c, 3) +
    pts.map((v) => e(...v, 5.5, 5.5, '#ff5770', outline, 2)).join('');
  return (
    segment([state.root, state.shoulder, state.head]) +
    state.arms
      .concat(state.legs)
      .map((chain) => segment([chain.start, chain.joint, chain.end]))
      .join('') +
    segment(state.arms.map((c) => c.start)) +
    segment(state.legs.map((c) => c.start))
  );
}
export function layersFor(state) {
  const { spec: s, arms, legs, action, hand, grip, tilt } = state;
  const active = arms[1].end;
  const layers = {
    tail: tail(state),
    farLeg: limb(state, legs[0], false, true),
    farFoot: shoe(s, legs[0].end, state.roll[0]),
    nearLeg: limb(state, legs[1], false),
    nearFoot: shoe(s, legs[1].end, state.roll[1]),
    farSleeve: limb(state, arms[0], true, true),
    farHand: at(...arms[0].end, glove(s, 'fist'), -26, s.handScale),
    neck: l('M' + state.shoulder + ' L' + state.head, s.ink, s.armWidth),
    coat: coat(state),
    scarf: scarf(state),
    nearSleeve: limb(state, arms[1], true),
    head: face(state),
    lamp: action === 'lift' ? lantern(state) : '',
    nearHand: at(
      ...active,
      glove(s, hand),
      grip ? 0 : action === 'wave' ? tilt : hand === 'point' ? -24 : 24,
      s.handScale,
    ),
  };
  return layers;
}
export function draw(state, view = 'scene', custom = {}) {
  const { action } = state;
  const layers = layersFor(state);
  for (const [key, render] of Object.entries(custom)) {
    if (!Object.hasOwn(layers, key) || typeof render !== 'function') throw Error('Проверь слой ' + key);
    layers[key] = render(state, layers[key]);
  }
  const art = Object.entries(layers)
    .map(([name, value]) => part(name, value))
    .join('');
  if (!['scene', 'rig', 'bare', 'bones'].includes(view)) throw Error('Неизвестный вид');
  return (
    (view === 'scene'
      ? base(action === 'lift')
      : view === 'bare'
        ? ''
        : b(0, 0, 640, 440, '#bcd5d4') + l('M0 380 H640', outline, 2)) +
    (state.grip && view === 'scene' ? glow(state.lamp[0], state.lamp[1] + 48, 107, gold) : '') +
    (view === 'rig' ? wash(0.52, art) : view === 'bones' ? '' : art) +
    (view === 'rig' || view === 'bones' ? bones(state) : '')
  );
}
export const wrap = (body, w = 640, h = 440) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke-linecap="round" stroke-linejoin="round" overflow="hidden">${body}</svg>`;
export function frameSVG(options = {}) {
  return wrap(draw(pose(options), options.view, options.custom));
}

export function swapArt(state) {
  const s = state.spec;
  return {
    hands: ['open', 'point', 'grip', 'fist'].map((shape) => glove(s, shape)),
    faces: ['rest', 'A', 'O', 'E', 'M'].map((mouth) =>
      face({ ...state, mouth, mood: 0, head: [0, 0], follow: 0, tilt: 0, blink: false }),
    ),
  };
}
