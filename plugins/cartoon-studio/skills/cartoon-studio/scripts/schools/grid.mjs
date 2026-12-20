import { rep, at, b, p, pick, rand, g } from './paint.mjs';
const K = '#130f32',
  V = '#302763',
  T = '#7350b3',
  R = '#ff4879',
  Y = '#ffcf54',
  C = '#75fff0',
  W = '#fcf5dd';
const tile = (rows, c) =>
  rows.map((row, y) => [...row].map((s, x) => (s === '.' ? '' : b(x, y, 1, 1, c[s] || c))).join('')).join('');
const px = (body) => g('scale(5)', body, 'shape-rendering="crispEdges"');
export function world() {
  const block = (i) =>
    at(
      14 * i - 14,
      22 + ~~(rand(i) * 32),
      b(0, 0, 13, 71, V) +
        b(3, -5, 1, 6, T) +
        b(3, -6, 1, 1, R) +
        b(10, 0, 3, 71, K) +
        rep(21, (j) => b(1 + (j % 3) * 3, 2 + ~~(j / 3) * 4, 2, 2, rand(i * 17 + j) < 0.25 ? R : T)),
    );
  return [
    px(
      b(-10, -10, 150, 110, K) +
        rep(85, (i) => b(~~(rand(i) * 140), ~~(rand(i + 44) * 57), 1, 1, C)) +
        rep(20, (i) => b(i * 8 - 12, 31 + ~~(rand(i) * 15), 9, 42, T)) +
        rep(11, block),
    ),
    px(
      rep(148, (i) => b(i - 10, ~~(12 * Math.sin(i / 41)), 1, 2, V)) +
        rep(
          9,
          (i) => b(i * 20 - 14, 50, 12, 24, K) + b(i * 20 - 13, 51, 10, 19, V) + b(i * 20 - 12, 52, 1, 17, T),
        ) +
        b(-10, 71, 150, 31, K) +
        b(-10, 73, 150, 1, C) +
        rep(103, (i) =>
          b(~~(rand(i) * 151) - 10, 76 + ~~(rand(i + 81) * 14), 3 + ~~(rand(i + 22) * 9), 1, i % 4 ? V : R),
        ),
    ),
    px(
      b(119, -9, 4, 109, K) +
        b(118, -9, 1, 109, R) +
        b(114, 10, 13, 34, K) +
        b(115, 11, 11, 32, R) +
        b(116, 12, 9, 30, V) +
        rep(3, (i) =>
          at(117, 14 + i * 10, tile(['...#...', '..###..', '.#####.', '#######', '..###..', '..###..'], C)),
        ),
    ),
  ];
}
const chassis =
  b(33, 44, 32, 17, K) +
  b(35, 46, 28, 13, R) +
  b(37, 47, 24, 3, Y) +
  b(43, 52, 13, 5, K) +
  rep(3, (i) => b(44 + i * 4, 53, 3, 3, i === 2 ? Y : C));
export const costume = { body: chassis, pin: [49, 61], cut: [13, 17], arm: Y, leg: T, shoe: R, glove: Y };
export function actor(m, role) {
  const fox = role === 'fox';
  const copper = '#ff763a';
  const head = rigHead(m, role);
  const d = pick(m, 0, -3, 1, 2);
  const arm = at(
    65,
    49,
    rep(10, (i) =>
      b(i * 2, ~~(Math.sin(i * 0.45) * 3 - i * pick(m, 0.7, 1.6, 1.2, 0.3)), 3, 5, i % 2 ? R : Y),
    ) +
      at(
        18,
        pick(m, -10, -19, -15, -6),
        tile(['YY...YY', 'YY...YY', '.YY.YY.', '.YYYYY.', '..RRR..'], { Y, R }),
      ),
  );
  const tail = rep(22, (i) => b(i + 12, 40 + ~~(i * 0.72), 10, 10, i < 7 ? W : copper));
  return px(
    (fox ? tail : '') +
      b(22, 70, 51, 2, V) +
      rep(
        2,
        (i) => b(34 + 20 * i, 57, 7, 13, T) + b(32 + 20 * i, 65, 13, 6, R) + b(33 + i * 20, 65, 10, 2, Y),
      ) +
      arm +
      b(26, 44, 12, 13, K) +
      b(26, 45, 9, 8, R) +
      b(30, 53, 4, 9, Y) +
      b(28, 60, 8, 5, R) +
      b(43, 37 + d, 10, 14 - d, T) +
      chassis +
      at(46, 15 + d, head) +
      (fox
        ? at(
            42,
            53,
            tile(
              [
                'KKKKKKKKKKKKK',
                'KWWWWWWWWWWWK',
                'KWKWWWWWWWKWK',
                'KWWKWWWWWKWWK',
                'KWWWKWWWKWWWK',
                'KWWWWKKKWWWWK',
                'KWWWWWWWWWWWK',
                'KKKKKKKKKKKKK',
              ],
              { W, K },
            ),
          )
        : ''),
  );
}
export const sign = () =>
  px(
    at(
      88,
      19,
      tile(
        [
          '.......Y.......',
          '.......Y.......',
          '......YYY......',
          '......YWY......',
          '.....YYWYY.....',
          '....YYWWWYY....',
          '..YYYWWWWWYYY..',
          'YYYWWWWWWWWWYYY',
          '..YYYWWWWWYYY..',
          '....YYWWWYY....',
          '.....YYWYY.....',
          '......YWY......',
          '......YYY......',
          '.......Y.......',
          '.......Y.......',
        ],
        { W, Y },
      ),
    ),
  );

export function rigHead(m, role, { blink = false, gaze = 0, gazeX = 0 } = {}) {
  const fox = role === 'fox';
  const eye = blink
    ? b(0, 2, 5, 1, C)
    : tile(
        pick(
          m,
          ['.###.', '#####', '#####', '#####', '.###.'],
          ['.###.', '#...#', '#...#', '#...#', '.###.'],
          ['..#..', '.###.', '##.##'],
          ['#####', '.####', '..##.'],
        ),
        C,
      );
  const mouth = tile(
    pick(m, ['.####.'], ['.###.', '#...#', '#...#', '.###.'], ['#.....#', '.#####.'], ['..###.', '.#...#']),
    C,
  );
  const copper = '#ff763a';
  const muzzle =
    rep(2, (i) =>
      at(
        i ? 10 : -17,
        1,
        rep(10, (j) => b(0, j - 10, j + 1, 1, j < 4 ? K : copper)),
      ),
    ) +
    b(-18, 1, 38, 22, copper) +
    b(-18, 15, 37, 8, W) +
    b(-14, 21, 28, 5, W) +
    b(0, 14, 5, 3, K) +
    at(-9 + Math.round(gazeX / 3), 8 + Math.round(gaze / 4), eye.replaceAll(C, K)) +
    at(8 + Math.round(gazeX / 3), 8 + Math.round(gaze / 4), eye.replaceAll(C, K)) +
    at(0, 18, mouth.replaceAll(C, K)) +
    b(-14, 25, 30, 3, R);
  const head = fox
    ? muzzle
    : b(-21, 2, 43, 23, K) +
      b(-18, 0, 37, 27, K) +
      b(-19, 3, 39, 20, Y) +
      b(-17, 2, 35, 23, Y) +
      b(-16, 4, 34, 18, V) +
      b(-15, 5, 32, 15, K) +
      b(-18, 22, 32, 2, R) +
      b(-21, 7, 5, 11, R) +
      b(-20, 8, 2, 8, W) +
      at(-9 + Math.round(gazeX / 3), 8 + Math.round(gaze / 4), eye) +
      at(8 + Math.round(gazeX / 3), 8 + Math.round(gaze / 4), eye) +
      at(0, 16, mouth) +
      b(-11, -6, 2, 7, Y) +
      b(-13, -10, 6, 6, R) +
      b(-12, -9, 2, 2, W);
  return head;
}
