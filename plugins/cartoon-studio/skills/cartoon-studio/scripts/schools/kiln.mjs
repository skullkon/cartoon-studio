import { rep, at, p, l, e, b, ray, wash, rand, pick } from './paint.mjs';
const K = '#302123',
  A = '#cd6439',
  W = '#ffcf80',
  R = '#872f27';
function border(y) {
  return (
    b(-65, y, 770, 49, K) +
    at(
      0,
      y,
      rep(19, (i) => l('M' + (i * 44 - 66) + ' 39 v-29 h34 v20 h-21 v-9 h11', W, 4)),
    )
  );
}
const wave = (x, y) =>
  at(
    x,
    y,
    p('M0 0 Q25 -72 67 -39 Q29 -48 32 -16 Q51 -46 78 -17 L87 0Z', K) + l('M15 -7 q8 -17 13 -24', W, 2),
  );
export function world() {
  return [
    b(-60, -32, 760, 500, A) +
      rep(33, (i) => at(0, 42 + i * 11, wash(0.37, l('M-70 0 q370 10 766 0', R, 0.9)))) +
      rep(128, (i) => e(rand(i) * 680, rand(i + 51) * 431, 1, 1, R)),
    border(-7) +
      border(391) +
      rep(10, (i) => wave(i * 83 - 99, 389)) +
      at(
        543,
        365,
        l('M24 0 V-245', K, 8) +
          rep(9, (i) =>
            at(24, -29 * i, p('M0 0 Q31 -22 55 -20 Q30 5 0 0 M0 -5 Q-52 -3 -46 -31 Q-15 -28 0 -5Z', K)),
          ),
      ),
    '',
  ];
}
const dress =
  p('M102 354 L184 194 171 163 261 172 283 203 249 247 289 353Z', K) +
  l(
    rep(8, (i) => 'M' + (192 + i * 7) + ' 252 L' + (135 + 19 * i) + ' 343'),
    A,
    4,
  ) +
  l('M187 235 h69 M178 246 h72 M137 328 h136', W, 4);
const badge = e(0, 0, 25, 25, K, W, 3) + ray(0, 0, 19, W, 8, 0.35);
// The overlapping beads share one closed path and the same direction of winding.
const braid = p(
  rep(9, (i) => {
    const r = 16 - i * 0.8,
      arc = 'a' + r + ' 13 0 1 0 ';
    return 'M' + (-6 * i - r) + ' ' + i * 18 + arc + 2 * r + ' 0' + arc + -2 * r + ' 0Z';
  }),
  K,
  A,
  1.3,
);
export const costume = {
  body: dress + at(180, 198, badge),
  pin: [211, 260],
  cut: [44, 103],
  braid,
  arm: K,
  shoe: K,
  glove: K,
};
export function actor(m) {
  const head = rigHead(m, 'native');
  const arms = rep(2, (i) =>
    at(
      242,
      192 + i * 15,
      p('M0 0 L95 43 151 -28 149 -44 162 -73 163 -47 186 -58 164 -22 112 74 0 30Z', K) +
        l('M139 -14 l23 12 M137 -10 l22 14', W, 3),
      pick(m, 12, -2, 19, 23) - i * 29,
      i ? 0.72 : 0.9,
    ),
  );
  return dress + at(213, 107, head, pick(m, 2, -10, 8, 5)) + at(143, 110, braid) + arms + at(195, 184, badge);
}
export const sign = () =>
  at(
    456,
    122,
    e(0, 0, 54, 54, K) + e(0, 0, 48, 48, 'none', W, 2) + ray(0, 0, 45, W, 8, 0.41) + e(0, 0, 10, 10, A),
  );

export function rigHead(m, role, { blink = false, gaze = 0, gazeX = 0 } = {}) {
  const head =
    p('M-47 -40 Q6 -84 40 -32 L42 -9 76 8 44 8 44 15 56 19 43 23 49 34 8 32 -9 67 -64 56 -33 17Z', K) +
    e(-51, -20, 46, 44, K) +
    l('M-46 -51 Q-15 -20 -42 18', W, 5) +
    rep(3, (i) => e(-56, -20, 12 + i * 9, 11 + i * 9, 'none', A, 3)) +
    at(
      21,
      -10,
      blink
        ? l('M-12 0h26', W, 2)
        : m === 2
          ? l('M-12 0 q11 -13 21 0', W, 3)
          : p('M-18 0 Q-1 -12 16 0 Q0 12 -18 0', W) + e(2 + gazeX * 1.65, gaze * 0.38, 4, 5, K),
      m === 3 ? 18 : 0,
      1,
      m === 1 ? 1.6 : 1,
    ) +
    l('M4 -22 l32 -6', W, 2) +
    e(-12, 10, 9, 13, 'none', W, 4) +
    e(-12, 30, 4, 6, W) +
    pick(
      m,
      l('M34 20 h11', A, 2),
      e(41, 21, 5, 6, W),
      l('M20 14 q11 11 23 6', W, 2),
      l('M29 24 l16 -5', W, 3),
    );
  return head;
}
