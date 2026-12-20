import { rep, at, p, l, e, b, ray, wash, rand, pick } from './paint.mjs';
const K = '#231f21',
  W = '#ffe5ad',
  R = '#e53f24',
  S = '#a9261f';
function cuts(x, y, n, h, c) {
  return at(
    x,
    y,
    rep(n, (i) => p('M' + i * 7 + ' 0 l3 ' + h + ' -6 -2Z', c)),
  );
}
export function world() {
  return [
    b(-60, -40, 760, 530, R) +
      at(
        480,
        136,
        rep(20, (i) => at(0, 0, p('M-3 -69 L-35 -688 51 -699Z', W), i * 18)),
      ) +
      e(480, 136, 90, 90, W),
    rep(12, (i) =>
      at(
        i * 74 - 96,
        202 + rand(i) * 152,
        p('M0 198 V0 L33 -47 V-8 L84 -31 V250Z', S) + cuts(9, 1, 7, 111, K),
      ),
    ) +
      p('M-60 387 L730 294 V510 H-60Z', K) +
      l('M-40 422 L677 319', R, 9),
    rep(6, (i) => at(450 + i * 43, 460, p('M-18 25 L-9 -113 17 -71 30 55Z', S), 16)),
  ];
}
const lapels =
  p('M115 208 L184 299 300 237 358 201 328 171 169 167Z', R) + p('M164 197 L193 261 272 220Z', W);
const knuckles = p('M-86 -11 L-45 -65 41 -87 81 -52 94 18 42 72 -68 75Z', K);
const fingers = p(
  rep(4, (i) => 'M' + (-66 + i * 35) + ' ' + (-37 - i * 6) + 'l25 -8 9 62 -26 6Z'),
  W,
);
export const costume = {
  body: p('M79 285L100 184 169 161 319 157 375 182 402 300 368 370 113 370Z', K) + lapels,
  pin: [235, 342],
  cut: [143, 167],
  arm: R,
  shoe: K,
  glove: R,
  fist: knuckles + fingers,
};
export function actor(m) {
  const head = rigHead(m, 'native');
  const fist =
    knuckles +
    rep(4, (i) => at(-66 + i * 35, -45 - i * 6, p('M0 8 L25 0 34 62 8 68Z', i === 0 ? S : W))) +
    p('M-73 26 L13 11 56 33 -41 61Z', R) +
    cuts(-30, 37, 8, 17, K);
  return (
    p('M-52 426 L11 214 110 167 302 151 404 234 459 440Z', K) +
    p('M-15 368 L43 235 151 200 47 313 38 400Z', R) +
    cuts(64, 265, 14, 121, S) +
    lapels +
    at(211, 133, head, pick(m, 6, -11, 11, -6)) +
    p('M194 426 L265 301 386 279 442 346 382 420Z', R) +
    p('M210 412 L324 301 376 328 314 419Z', W) +
    at(403, pick(m, 294, 260, 271, 309), fist, pick(m, -13, -32, 7, -4))
  );
}
export const sign = () => ray(480, 136, 72, K, 5, 0.34) + ray(480, 136, 34, R, 5, 0.44);

export function rigHead(m, role, { blink = false, gaze = 0, gazeX = 0 } = {}) {
  const jaw = pick(m, 0, 29, -7, 4);
  const head =
    p('M-105 -69 L-19 -100 87 -77 103 -8 75 54 42 98 -84 86 -110 5Z', K) +
    p('M-53 -73 L85 -63 78 -9 45 12 48 49 -6 53 -58 8Z', W) +
    p('M-57 -72 L-24 -44 -18 13 3 35 -54 25Z', R) +
    p('M16 -20 L51 12 5 10Z', S) +
    at(0, jaw, p('M-69 45 L78 32 51 84 -55 91Z', W) + p('M-26 57 L62 44 31 66Z', K)) +
    rep(2, (i) =>
      at(
        i ? 62 : -9,
        -20,
        (blink
          ? l('M-14 0h28', K, 5)
          : pick(
              m,
              b(-16 + gazeX, -3 + gaze * 0.65, 31, 9, K),
              e(gazeX, gaze * 0.65, 12, 16, K),
              l('M-10 4l10 -12 12 9', K, 7),
              l('M-16 -7 l30 10', K, 10),
            )) + p('M-26 -21 L12 -31 24 -14 -21 -7Z', K),
        m === 1 ? -8 : i ? -12 : 15,
      ),
    ) +
    pick(
      m,
      l('M-15 26 h65', K, 7),
      p('M-16 21 L58 18 48 61 -17 62Z', K),
      p('M-30 9 Q14 39 61 2 L46 33 -9 39Z', K),
      p('M-18 30 L44 15 57 23 -18 36Z', K),
    ) +
    cuts(-82, -54, 5, 77, S);
  return head;
}
