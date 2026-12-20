import { rep, at, p, l, e, b, ray, wash, rand, gradient, glow, pick } from './paint.mjs';
const K = '#572d48',
  W = '#fff7d9',
  A = '#ff9975',
  G = '#87cbac',
  Y = '#ffcc4b',
  D = '#ce3860',
  R = '#f75255';
const petal = (x, y, s) =>
  at(x, y, rep(5, (i) => at(0, 0, e(0, -14, 10, 15, W), 72 * i)) + e(0, 0, 9, 9, Y), 0, s);
export function world() {
  const puff = (i, c) => e(i * 76 - 57, 278 + rand(i) * 52, 83, 94, c);
  return [
    gradient('bun', ['#ffad96', '#ffdbb0', '#fff2c5']) +
      b(-50, -40, 740, 520, 'url(#bun)') +
      rep(14, (i) =>
        at(rand(i) * 680, rand(83 + i) * 207, e(0, 0, 6, 6, 'none', W, 2) + e(-2, -2, 1.5, 1.5, W)),
      ) +
      rep(11, (i) => puff(i, W)),
    rep(11, (i) => at(i * 85 - 62, 310, e(0, 0, 60, 67, '#bde6aa') + e(10, -16, 11, 26, G), i * 31)) +
      e(291, 495, 540, 200, G) +
      rep(33, (i) =>
        at(rand(i) * 740 - 50, 315 + rand(i + 40) * 136, petal(0, 0, 0.24 + 0.46 * rand(i + 123)), i * 31),
      ) +
      e(242, 373, 152, 23, '#62b39b'),
    rep(7, (i) => at(i * 128 - 67, 459, e(0, 0, 94, 58, '#429f93') + petal(-29, -40, 1.1), i % 2 ? 9 : -11)),
  ];
}
const hoodie = (fox) =>
  e(232, 293, 98, 65, D) + b(179, 298, 107, 48, fox ? W : Y, fox ? 5 : 20) + l('M188 315 q48 27 89 0', D, 4);
export const costume = { body: hoodie(false), pin: [232, 310], cut: [90, 80], arm: D, leg: D, shoe: K };
export function actor(m, role) {
  const fox = role === 'fox';
  const arms = rep(2, (i) =>
    at(i ? 349 : 110, 297, e(0, 0, 27, 53, D) + e(0, -29, 26, 27, W), (i ? 1 : -1) * pick(m, 47, 97, 68, 31)),
  );
  const face = rigHead(m, role);
  const tail =
    p('M170 312 Q10 404 29 229 Q85 225 170 312Z', '#f87834') +
    p('M29 229 Q81 230 104 265 L83 279 102 294 36 301 Q25 281 29 229Z', W);
  return (
    (fox ? tail : '') +
    e(175, 351, 49, 26, K) +
    e(295, 351, 49, 26, K) +
    hoodie(fox) +
    arms +
    at(228, pick(m, 177, 183, 181, 189), face, pick(m, -8, 2, 9, -3), 1, m === 1 ? 1.06 : 0.99) +
    (fox ? l('M157 275 Q241 307 306 266', R, 17) : '')
  );
}
export const sign = () =>
  glow(483, 156, 98, W) +
  at(
    483,
    156,
    ray(0, 6, 73, D, 5, 0.56) +
      ray(0, 0, 73, Y, 5, 0.56) +
      l('M-28 -14 l13 -4 13 -25', W, 6) +
      e(-9, 2, 4, 7, K) +
      e(9, 2, 4, 7, K),
    13,
  ) +
  ray(553, 73, 18, W) +
  ray(547, 221, 11, W);

export function rigHead(m, role, { blink = false, gaze = 0, gazeX = 0 } = {}) {
  const fox = role === 'fox';
  const eye = (x) =>
    blink
      ? l('M' + (x - 12) + ' 0h24', K, 6)
      : at(
          x + 1.8 * gazeX,
          gaze,
          pick(
            m,
            e(0, 0, 12, 17, K) + e(4, -5, 4, 5, W),
            e(0, -4, 17, 25, K) + e(6, -14, 6, 7, W) + e(-3, 6, 3, 3, W),
            l('M-14 4 Q0 -23 14 4', K, 9),
            l('M-14 -6 h29', K, 8) + e(4, 0, 6, 8, K),
          ),
        );
  const mask =
    e(0, 0, 140, 110, '#f87834') +
    p('M-124 0 Q-169 -177 -130 -130 L-34 -73 72 -84 Q165 -155 127 0Z', '#f87834') +
    p('M-122 -101 L-74 -71 -113 -48Z M100 -88 L77 -62 106 -37Z', K) +
    p('M-142 11 Q-61 -8 19 29 Q102 -12 140 9 Q114 112 3 109 Q-109 104 -142 11Z', W) +
    e(14, 11, 13, 7, K);
  const face =
    (fox
      ? mask
      : e(0, 0, 153, 131, D) +
        e(-5, -10, 150, 129, R) +
        e(-6, -4, 136, 117, '#ff7460') +
        e(9, 8, 121, 101, W) +
        p('M-108 -28 Q-56 -119 32 -81 Q-5 -74 -15 -33 Q-28 -44 -26 -62 Q-50 -29 -108 -28', A)) +
    e(-65, 31, 26, 14, '#ffb097') +
    e(85, 31, 22, 14, '#ffb097') +
    eye(-30) +
    eye(57) +
    pick(
      m,
      l('M4 28 q10 12 20 0', K, 5),
      e(14, 44, 13, 16, K),
      p('M-11 24 Q10 34 42 21 Q28 83 -11 24', K) + e(14, 40, 9, 5, R),
      l('M0 36 q7 -9 21 0', K, 5),
    ) +
    (fox
      ? ''
      : at(
          -47,
          -111,
          e(-13, -12, 14, 32, '#3f9982') + at(18, -10, e(0, 0, 14, 32, G), 59) + petal(5, -9, 0.82),
          -22,
        ) + l('M-120 -46 Q-107 -79 -82 -87', W, 7));
  return face;
}
