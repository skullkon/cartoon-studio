// Последний экспресс. Camera looks across the tracks between the last two iron piers.
const K = '#090e16',
  D = '#182b35',
  B = '#34606a',
  M = '#74acab',
  A = '#b1ddd2',
  W = '#edfff1',
  R = '#f12b35';
const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const rnd = (i) => (((Math.sin(i * 321.72 + 3.1) * 124778.01) % 1) + 1) % 1;
const p = (d, c = K) => '<path fill="' + c + '" d="' + d + '"/>';
const l = (d, c = K, w = 2) =>
  '<path fill="none" stroke="' + c + '" stroke-width="' + w + '" d="' + d + '"/>';
const b = (x, y, w, h, c = K, r = 0) =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + c + '"/>';
const e = (x, y, rx, ry, c = K) =>
  '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '"/>';
const g = (t, body, a = 1) => '<g transform="' + t + '" opacity="' + a + '">' + body + '</g>';
const at = (x, y, body, a = 1) => g('translate(' + x + ' ' + y + ')', body, a);
const grad = (id, colors, radial = false) => {
  const tag = radial ? 'radialGradient' : 'linearGradient';
  return (
    '<' +
    tag +
    ' id="term' +
    id +
    '" ' +
    (radial ? '' : 'x2="0" y2="100%"') +
    '>' +
    colors
      .map(([s, c, a = 1]) => '<stop offset="' + s + '%" stop-color="' + c + '" stop-opacity="' + a + '"/>')
      .join('') +
    '</' +
    tag +
    '>'
  );
};
const url = (id) => 'url(#term' + id + ')';
function city() {
  const tower = (x, y, s, i) =>
    g(
      'translate(' + x + ' ' + y + ') scale(' + s + ')',
      p('M-65 430V96H-45V51H-34V20H-15V-2H-4L0 -107L5 -2H15V20H34V51H45V96H65V430Z', B) +
        p('M-65 430V96H-45V51H-34V20H-15V-2H-3V430Z', M) +
        rep(7, (k) => b(k * 16 - 51, 116 + Math.abs(3 - k) * 4, 4, 236, A)) +
        rep(5, (k) => b(k * 11 - 24, 69, 4, 26, W)) +
        rep(3, (k) => b(k * 10 - 12, 31, 4, 19, A)) +
        e(0, -105, 3, 3, R),
    );
  return (
    b(-100, -100, 1800, 730, url('sky')) +
    e(806, 408, 967, 403, url('mist')) +
    rep(30, (i) =>
      at(
        rnd(i + 36) * 1820 - 190,
        106 + rnd(i + 41) * 314,
        p('M0 0l' + (112 + rnd(i + 54) * 350) + ' -21l-97 13l-71 3l-43 9Z', i % 3 ? W : A),
        rnd(597 + i) * 0.44,
      ),
    ) +
    rep(32, (i) =>
      at(
        i * 56 - 85,
        240 + rnd(i + 120) * 220,
        b(0, 0, 45 + rnd(i) * 45, 385, M) +
          b(12, -15, 31, 21, M) +
          l('M37 0v-53', M, 2) +
          rep(15, (j) => b(7 + (j % 3) * 13, 12 + Math.floor(j / 3) * 14, 6, 6, A)),
        0.23,
      ),
    ) +
    tower(240, 219, 0.82) +
    tower(1380, 216, 0.71) +
    tower(569, 349, 0.42) +
    tower(1089, 316, 0.42) +
    rep(23, (i) =>
      at(
        i * 73 - 18,
        360 + rnd(i + 15) * 87 - (110 * Math.abs(i - 11)) / 11,
        b(0, 0, 92, 306, B) +
          b(14, -22, 54, 24, B) +
          l('M24 0v-82M28 0v-52', B) +
          b(58, -5, 6, 272, M) +
          rep(7, (j) => b(6, 10 + j * 19, 46 - rnd(i * j + 2) * 26, 5, A)) +
          b(72, 10, 8, 105, W),
        0.5,
      ),
    ) +
    b(-80, 247, 1770, 380, url('vapor')) +
    g(
      'translate(0 0)',
      l('M-40 93Q425 388 930 102 M-40 106Q425 402 930 108 M820 117Q1298 372 1690 165', B, 2),
      0.6,
    ) +
    rep(32, (i) =>
      at(58 + rnd(i + 35) * 1520, 360 + rnd(i + 33) * 163, b(0, 0, rnd(i + 32) * 18 + 3, 1.3, W), 0.46),
    ) +
    b(0, 570, 1600, 55, B) +
    b(0, 574, 1600, 4, A) +
    b(0, 580, 1600, 8, D) +
    rep(25, (i) => b(i * 70, 534, 4, 41, D)) +
    l('M-10 534h1630M-10 544h1630', B, 3)
  );
}
function dial() {
  return at(
    1048,
    128,
    b(-13, -144, 26, 66) +
      b(-23, -92, 46, 16) +
      e(0, 0, 90, 90) +
      e(0, 0, 84, 84, B) +
      e(0, 0, 81, 81) +
      e(0, 0, 70, 70, W) +
      rep(60, (i) => g('rotate(' + 6 * i + ')', b(i % 5 ? -1 : -3, -66, i % 5 ? 2 : 6, i % 5 ? 5 : 13))) +
      p('M-5 9L-6 -46L3 -44L4 9Z M-4 -1L-10 -59L-5 -59L4 5Z') +
      l('M-62 56Q-14 102 48 69', M, 2),
  );
}
function span() {
  const frame =
    p('M-70 -50H860V134H410L267 160Q77 196 80 466H-70Z') +
    p('M0 0H712L764 81L377 79Z', D) +
    rep(8, (i) => p('M' + (-170 + i * 96) + ' -4h41L' + (262 + i * 57) + ' 94h-18Z')) +
    p('M0 70L773 86V110H230L0 103Z') +
    p('M76 282L78 153H267Q127 174 76 282Z', B) +
    p('M95 240V169H196Q124 197 95 240Z') +
    l('M78 337Q93 146 360 142H815', D, 6) +
    rep(32, (i) => at(103 + 5 * i, 86, l('M0 0l20 13', D, 1))) +
    rep(52, (i) => at(58 + 5.3 * i, 2, l('M0 0l58 20', D, 1))) +
    b(119, 103, 700, 17, D) +
    b(90, 118, 719, 4, B) +
    b(158, 123, 654, 3, A) +
    rep(8, (i) => b(204 + 83 * i, 106, 5, 8, K)) +
    p('M251 12H531L682 95H585Z') +
    p('M285 18H486L658 90H603Z', M) +
    p('M307 23H491L645 85H596Z', W) +
    l('M418 17L633 91', B, 3) +
    b(-16, 292, 87, 350) +
    b(65, 320, 10, 298, D) +
    b(77, 319, 4, 299, M) +
    b(14, 195, 5, 407, D) +
    b(11, 413, 67, 113) +
    b(20, 423, 43, 87, D) +
    rep(3, (i) => b(26 + i * 10, 431, 5, 63, R)) +
    b(-16, 543, 124, 101) +
    p('M42 547H105V640H87L85 568Z', D) +
    l('M103 551V627', M, 3) +
    l('M82 421L201 183L233 146', D, 5) +
    l('M82 411L193 179L220 146', K, 2);
  return (
    frame +
    g('translate(1600 0) scale(-1 1)', frame) +
    b(712, -10, 180, 69) +
    b(772, -10, 58, 136) +
    b(781, -9, 4, 80, B) +
    b(814, -9, 5, 80, B) +
    b(129, 133, 1326, 4, K) +
    rep(21, (i) => p('M' + (175 + 63 * i) + ' 135h26l-13 9Z', D)) +
    at(353, 143, b(-53, -11, 106, 14) + b(-49, -6, 98, 6, W) + e(0, 2, 128, 55, url('glow'))) +
    dial()
  );
}
function floor(beat) {
  const xAxis = 786;
  return (
    b(-100, 608, 1800, 390, url('floor')) +
    b(-30, 604, 1680, 7, K) +
    b(-10, 611, 1650, 2, W) +
    b(-10, 616, 1650, 7, D) +
    p('M-80 639H1670V649H-80Z', A) +
    rep(61, (i) => p('M' + (i * 28 - 56) + ' 641h17l' + (i - 30) * 0.4 + ' 6h-18Z', B)) +
    rep(25, (i) => {
      const x = i * 75 - 81;
      return p('M' + x + ' 624l' + (x - xAxis) * 1.57 + ' 349h-6Z', D);
    }) +
    rep(4, (i) => b(-80, 667 + i ** 2 * 20, 1800, 1.3 + i, K)) +
    p('M0 622H128L363 946H-66Z M1600 622H1473L1225 946H1700Z') +
    g(
      'translate(0 0)',
      p(
        'M298 620H452L366 775L112 936H-35Z M614 621H1020L1170 914L482 933Z M1346 620L1604 924H1324L1119 620Z',
        url('wet'),
      ),
      0.64,
    ) +
    rep(80, (i) => {
      const x = 85 + rnd(i + 150) * 1425,
        w = 4 + 36 * rnd(i * 19),
        h = 107 + 220 * rnd(i + 30);
      return at(
        x,
        626,
        p('M0 0h' + w + 'l' + (x - xAxis) * h * 0.002 + ' ' + h + 'Z', i % 3 ? A : W),
        rnd(i + 100) * 0.24,
      );
    }) +
    rep(155, (i) => {
      const x = rnd(i + 17) * 1670 - 76,
        y = 629 + rnd(i) * 316;
      return at(
        x,
        y,
        p(
          'M0 0L' +
            (14 + rnd(i + 121) * 210) +
            ' ' +
            rnd(i + 8) * 4 +
            'L' +
            (26 + rnd(i + 33) * 40) +
            ' ' +
            (2 + rnd(i + 5) * 6) +
            'Z',
          i % 4 ? K : W,
        ),
        0.12 + 0.54 * rnd(i + 98),
      );
    }) +
    rep(49, (i) => {
      const x = 38 + rnd(i + 128) * 86;
      return at(
        i % 2 ? x : 1600 - x,
        643 + rnd(i) * 256,
        l('M0 0h' + (2 + rnd(i + 71) * 29), R, 1 + rnd(i + 19) * 5),
        0.28 + rnd(i + 300) * 0.54,
      );
    })
  );
}
function train() {
  const car = (n) =>
    at(
      n * 892,
      0,
      b(0, 0, 883, 261, D, 25) +
        b(6, 8, 872, 225, M, 20) +
        b(9, 27, 866, 164, B, 18) +
        rep(6, (i) =>
          at(
            26 + 139 * i,
            40,
            b(0, 0, 125, 133, A, 10) +
              b(5, 5, 115, 121, url('glass'), 8) +
              b(2, 20, 120, 4, M) +
              p('M3 109L71 4H94L23 125H5Z', W),
          ),
        ) +
        rep(2, (i) =>
          at(
            148 + i * 556,
            11,
            b(0, 0, 9, 180, D) +
              b(9, 0, 3, 179, A) +
              b(-39, 1, 86, 13, K) +
              b(-30, 5, 45, 4, R) +
              b(24, 5, 14, 4, W),
          ),
        ) +
        rep(5, (i) => b(16, 246 + i * 3, 864, 1.4, B)) +
        rep(4, (i) => b(255 + i * 82, -5, 75, 6, D)) +
        b(0, 195, 884, 12, R) +
        b(0, 213, 884, 4, D) +
        b(0, 223, 886, 8, B) +
        b(0, 234, 882, 2, A),
    );
  return at(
    0,
    0,
    at(230, 0, rep(4, car)) +
      p('M244 0H167Q113 1 77 94L7 201L0 238L30 265H250Z', D) +
      p('M250 6H185Q137 6 119 48L42 173L15 215H256Z', M) +
      p('M218 24H155L78 151H224Z') +
      p('M206 36H166L100 138H210Z', A) +
      p('M100 138L163 100L213 125V140Z', B) +
      b(43, 177, 72, 17, W, 5) +
      e(58, 185, 300, 129, url('glow')) +
      p('M78 176L-1030 -22L-894 260L60 197Z', '#e7fff266') +
      b(50, 217, 180, 7, R) +
      b(127, 204, 101, 6, W) +
      b(3720, 194, 81, 12, R),
  );
}
function decor(beat = 0) {
  return (
    '<defs>' +
    grad('sky', [
      [0, D],
      [42, M],
      [78, A],
      [100, W],
    ]) +
    grad(
      'mist',
      [
        [0, W],
        [57, W, 0.67],
        [100, A, 0],
      ],
      true,
    ) +
    grad('vapor', [
      [0, W, 0],
      [56, W, 0.67],
      [91, A, 0.85],
      [100, B, 0.3],
    ]) +
    grad(
      'ruby',
      [
        [0, R, 0.57],
        [100, R, 0],
      ],
      true,
    ) +
    grad(
      'glow',
      [
        [0, W],
        [100, A, 0],
      ],
      true,
    ) +
    grad('floor', [
      [0, B],
      [14, M],
      [53, D],
      [100, K],
    ]) +
    grad('wet', [
      [0, W],
      [100, M, 0],
    ]) +
    grad('glass', [
      [0, A],
      [45, W],
      [100, A],
    ]) +
    '</defs>' +
    '<g id="platform">' +
    city() +
    '</g><g id="cars">' +
    train() +
    '</g><g id="deck">' +
    floor(0) +
    '</g><g id="roof">' +
    span() +
    '</g>'
  );
}
export const stills = decor();
export function station(f) {
  const x = 3260 - 46 * f;
  const light = Math.max(0, Math.min(1, (1810 - x) / 450, (x + 4000) / 600));
  return (
    '<use href="#platform"/>' +
    at(x, 342, '<use href="#cars"/>') +
    '<use href="#deck"/>' +
    '<g opacity="' +
    light +
    '">' +
    e(x + 76, 661, 410, 58, url('ruby')) +
    b(0, 648, 1600, 4, R) +
    '</g><use href="#roof"/>' +
    at(1048,128,g('rotate('+(320+40*f/220)+')',b(-1,-66,2,86,R))+e(0,0,6,6)+e(0,0,3,3,R))
  );
}
