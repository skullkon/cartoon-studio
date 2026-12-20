import { rep, at, p, l, e, b, ray, wash, rand, pick, gradient, glow } from './paint.mjs';
const K = '#14173c',
  G = '#38e1cf',
  W = '#d4fff2',
  P = '#c070fb',
  R = '#ff768d',
  Y = '#ffe8a8';
export function world() {
  const weed = (i) =>
    at(
      49 * i - 65,
      465,
      p(
        'M-26 0 Q11 -78 -20 -121 Q22 -85 21 -10 Q40 -121 4 -186 Q72 -134 35 0Z',
        i % 2 ? '#152356' : '#291754',
      ),
      (i - 5) * 5,
      0.5 + rand(i),
    );
  return [
    gradient('abyss', ['#036488', '#162358', '#180f35']) +
      b(-60, -40, 760, 540, 'url(#abyss)') +
      wash(
        0.06,
        rep(6, (i) => p('M' + i * 160 + ' -45 l-318 531 195 -558Z', G)),
      ) +
      rep(70, (i) =>
        wash(0.32, e(rand(i) * 740, rand(i + 51) * 492, rand(i + 24) * 6, rand(i + 24) * 6, 'none', G, 1.5)),
      ),
    rep(18, weed) +
      rep(22, (i) =>
        at(
          425 + rand(i) * 270,
          245 + rand(i + 98) * 84,
          p('M-20 1 Q-2 -10 14 0 L23 -7 21 7 13 1 Q-10 11 -20 1', K),
          -11,
          0.33 + rand(i + 4) * 0.68,
        ),
      ),
    wash(
      0.68,
      rep(8, (i) =>
        at(
          i * 115 - 94,
          440,
          e(0, 17, 95, 52, K) + e(4, -26, 14, 8, P) + e(34, -17, 6, 4, G),
          0,
          0.8 + rand(i + 21),
        ),
      ),
    ),
  ];
}
export function actor(m, role, drive) {
  const bell =
    'M-156 30 C-146 -148 118 -183 154 12 Q141 45 100 19 Q82 49 40 22 Q14 58 -24 27 Q-51 63 -92 30 Q-139 64 -156 30Z';
  const tentacles = rep(10, (i) =>
    at(
      -119 + i * 25,
      22,
      l(
        (drive
          ? 'M0 0 C' + (-50 + drive.drive) + ' 79 ' + (65 + drive.lag) + ' 114 '
          : 'M0 0 C-74 79 82 114 ') +
          (-31 + rand(i) * 68 + (drive ? Math.sin((drive.t - i) * 0.19) * 28 : 0)) +
          ' ' +
          (108 + rand(i + 41) * 95),
        [G, P, R][i % 3],
        i % 3 ? 4 : 9,
      ) + l('M0 0 Q-38 57 9 98', W, 1, '2 8'),
      ((drive ? 9 + drive.lag * 0.51 : pick(m, 8, 2, 31, -12)) * (i - 4)) / 4,
    ),
  );
  const eyes = rep(2, (i) =>
    at(
      i ? 79 : -3,
      -30,
      pick(
        m,
        e(0, 0, 10, 14, K) + e(3, -5, 3, 3, W),
        e(0, -6, 15, 23, K) + e(4, -14, 6, 6, W),
        l('M-13 0 Q0 -25 13 0', K, 7),
        l('M-14 -8 L13 1', K, 6),
      ),
    ),
  );
  return (
    gradient('bell', [W, G, '#859dfa', P]) +
    at(
      drive?.x ?? 250,
      drive?.y ?? pick(m, 178, 151, 183, 196),
      glow(0, 0, 205, G) +
        tentacles +
        wash(0.89, p(bell, 'url(#bell)', W, 3)) +
        wash(
          0.5,
          rep(7, (i) => at(-130 + i * 39, 19, l('M0 0 Q-6 -65 ' + (111 - i * 38) + ' -106', W, 2))),
        ) +
        l('M-124 -13 Q-88 -99 -8 -99', W, 10) +
        rep(20, (i) => e(i * 14 - 136, 11 + Math.sin(i * 1.5) * 7, 4, 3, W)) +
        eyes +
        pick(
          m,
          e(42, -20, 4, 5, K),
          e(39, -20, 8, 13, K),
          l('M26 -22 Q42 -4 57 -22', K, 5),
          l('M25 -18 L50 -18', K, 4),
        ),
      drive?.angle ?? pick(m, -7, -13, 4, 6),
      drive?.scale ?? pick(m, 1, 0.81, 1.12, 1.06),
      drive ? 1 / drive.scale : pick(m, 1, 1.11, 0.84, 0.83),
    )
  );
}
export const sign = () =>
  glow(503, 139, 112, R) +
  ray(503, 139, 77, R, 6, 0.29) +
  ray(503, 139, 58, Y, 6, 0.3) +
  ray(503, 139, 19, W);
