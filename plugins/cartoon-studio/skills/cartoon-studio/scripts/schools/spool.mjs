import { rep, at, p, l, e, b, ray, wash, rand, pick } from './paint.mjs';
const K = '#192f41',
  W = '#ffedcd',
  A = '#df996b',
  R = '#cd4c42',
  B = '#376366',
  G = '#70ae8f',
  Y = '#ffb747';
const seam = (d, c = W) => l(d, c, 2.4, '6 7');
const flower = (x, y, r) =>
  at(
    x,
    y,
    rep(7, (i) => at(0, 0, e(0, -17, 7, 16, i % 2 ? Y : R) + l('M0 -7 V-24', W, 1.5), (i * 360) / 7)) +
      e(0, 0, 8, 8, W),
    0,
    r,
  );
const cross = (x, y, c) => at(x, y, l('M-3 -3L3 3 M-3 3L3 -3', c, 2));
export function world() {
  return [
    b(-60, -40, 760, 520, K) +
      wash(
        0.52,
        rep(70, (i) => l('M-70 ' + i * 7 + ' h800', B, 1.2, '6 3')),
      ) +
      rep(56, (i) => cross(rand(i) * 720, rand(i + 51) * 342, i % 2 ? Y : G)),
    e(309, 517, 522, 266, B) +
      seam('M-45 326 Q288 179 698 352', G) +
      rep(12, (i) =>
        at(
          i * 72 - 66,
          360,
          l('M0 0 v-66', G, 4) +
            e(-11, -24, 14, 7, G) +
            e(11, -38, 14, 7, G) +
            flower(1, -72, 0.6 + rand(i) * 0.45),
          (i - 5) * 4,
        ),
      ) +
      e(289, 508, 541, 173, G) +
      seam('M-40 382 Q312 306 674 395', W),
    rep(9, (i) => at(i * 97 - 70, 448, e(0, 0, 83, 56, B) + flower(-8, -33, 0.86))),
  ];
}
const ear = (x, y, r) =>
  at(
    x,
    y,
    e(4, -66, 32, 84, K) + e(0, -66, 32, 84, W) + e(0, -68, 19, 64, A) + seam('M0 -130 Q31 -92 11 -19'),
    r,
  );
const apron =
  p('M-47 -40 Q-107 83 -54 84 H64 Q104 74 53 -39Z', R) +
  seam('M-66 63 H65') +
  b(-30, 11, 64, 43, Y, 9) +
  seam('M-25 16 v27 h51 V16', R);
export const costume = { body: apron, pin: [0, 40], cut: [71, 79], arm: W, leg: W, shoe: W };
export function actor(m, role) {
  const fur = '#f18337';
  const fox = role === 'fox';
  const head = rigHead(m, role);
  const tail = at(
    143,
    352,
    p('M0 0 Q-86 -16 -54 -142 Q43 -104 37 -15Z', fur, K, 4) +
      p('M-54 -142 Q-12 -129 6 -96 L-17 -76 -26 -92 -57 -74Z', W) +
      seam('M-44 -129 Q-75 -43 -3 -12', K),
    -25,
  );
  return (
    (fox ? tail : '') +
    e(241, 375, 103, 19, B) +
    e(192, 364, 42, 19, W) +
    e(291, 364, 42, 19, W) +
    at(238, 280, apron) +
    at(306, 302, e(4, 4, 24, 49, K) + e(0, 0, 24, 49, W) + seam('M0 -41 v81', A), pick(m, 49, 15, 85, 130)) +
    at(231, 214, head, pick(m, -8, 0, 8, -11)) +
    at(166, 306, e(0, 0, 26, 38, W) + seam('M0 -30 v57', A), -17) +
    (fox
      ? l('M177 275 Q232 311 308 276', R, 19) + b(209, 299, 61, 33, W, 2) + l('M209 299 l30 19 31 -19', K, 2)
      : '')
  );
}
export const sign = () =>
  at(
    473,
    137,
    ray(6, 7, 72, K, 5, 0.55) +
      ray(0, 0, 72, Y, 5, 0.55) +
      seam('M0 -59 L18 -22 59 -18 27 9 36 48 0 29 -36 48 -26 9 -58 -18 -18 -22Z') +
      flower(0, 0, 0.49),
    12,
  );

export function rigHead(m, role, { blink = false, mouth = '', gaze = 0, gazeX = 0, a = 0 } = {}) {
  const fox = role === 'fox';
  const fur = '#f18337';
  const ears = rep(2, (i) =>
    at(
      i ? 62 : -65,
      -33,
      p('M-43 0 L0 -102 48 0Z', fur, K, 4) + p('M-18 -18 L0 -73 19 -17Z', W) + seam('M-34 -4 L0 -92 37 -5'),
      i ? 26 : -26,
    ),
  );
  const head =
    (fox ? ears : ear(-48, -34, pick(m, -38, -9, -64, -72) + a) + ear(42, -30, pick(m, 15, 4, 27, 17) + a)) +
    e(5, 7, 114, 81, K) +
    e(0, 0, 113, 80, fox ? fur : W) +
    (fox ? p('M-110 8 Q-46 -10 11 19 Q54 -16 111 8 Q93 82 0 80 Q-87 82 -110 8', W) : '') +
    seam('M-99 -9 C-99 -104 114 -84 103 11 C92 98 -108 90 -99 -9Z', A) +
    l('M-8 -78 Q5 -33 -6 -12', A, 2) +
    rep(6, (i) => l('M-9 ' + (-69 + i * 9) + 'l14 -4', A, 2)) +
    rep(2, (i) =>
      at(
        (i ? 58 : -31) + gazeX * 1.6,
        -8 + gaze,
        blink
          ? l('M-10 0 h20', K, 5)
          : m === 2
            ? l('M-11 0 Q0 -17 11 0', K, 5)
            : e(0, 0, m === 1 ? 17 : 12, m === 3 ? 6 : m === 1 ? 17 : 12, K) + cross(0, 0, W),
      ),
    ) +
    e(10, 11, 10, 6, fox ? K : R) +
    (mouth ||
      pick(
        m,
        l('M10 15 v9 q-10 9 -15 1 M10 24 q10 10 16 1', K, 3),
        e(11, 32, 7, 10, K),
        p('M-8 22 Q12 34 31 21 Q15 61 -8 22', K),
        l('M-1 35 l22 -3', K, 4),
      )) +
    rep(2, (i) => e(i ? 76 : -57, 20, 16, 8, A));
  return head;
}
