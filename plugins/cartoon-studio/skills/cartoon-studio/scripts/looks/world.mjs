import { group, many } from './draw.mjs';
import { fox } from './fox.mjs';

// The stage is 600 x 400. Paint beyond the edges for moving cameras.
export function world(p, pose, actor = fox) {
  const {
    sky,
    sun,
    far,
    near,
    ink,
    white,
    coat,
    red,
    bib,
    fur,
    id,
    is,
    width,
    path: P,
    oval: O,
    line: L,
    box: B,
    at,
    star,
    url,
    rand,
  } = p;
  const { frame, layer } = pose;
  const plane = (z, art) => group(layer(z), art, 'data-depth="' + z + '"');
  const flat = is(
    'pen',
    'chalk',
    'crayon',
    'rush',
    'glass',
    'pop',
    'riso',
    'wash',
    'lino',
    'noir',
    'folk',
    'hose',
    'poster',
    'line',
    'prism',
    'shadow',
    'paper',
    'tunnel',
    'fold',
  );
  const bg = B(-200, -150, 1000, 700, flat ? sky : url('sky'), 0, 0.999);
  let heavens = '',
    distant = '',
    middle = '',
    front = '';
  const burst = (x, y, n, c, op, r = 85) =>
    at(
      x,
      y,
      many(n, (i) =>
        at(
          0,
          0,
          P('M' + -r * 0.027 + ' -' + r + ' L-28 -800 26 -800 ' + r * 0.048 + ' -' + r + 'Z', c, 0, op),
          (i * 360) / n,
        ),
      ),
    );
  const moon = (x, y, r) => O(x, y, r, r, sun, is('glass', 'pen', 'chalk') ? width : 0);
  if (is('pop', 'rush')) {
    heavens = burst(413, 146, is('rush') ? 59 : 25, is('rush') ? ink : sun, is('rush') ? 0.86 : 0.95);
    if (is('rush')) heavens += burst(413, 146, 78, ink, 0.56, 145);
  } else if (is('glass')) {
    heavens =
      burst(405, 138, 18, sun, 0.68) +
      many(18, (i) => at(405, 138, L('M0 0 V-700', ink, 6), i * 20)) +
      moon(405, 138, 116) +
      moon(405, 138, 89);
  } else if (is('noir', 'stage')) {
    heavens = P(
      is('stage') ? 'M212 -100 H372 L583 380 H-18Z' : 'M-200 421 L780 -126 780 99 -200 500Z',
      sun,
      0,
      0.92,
    );
    if (is('noir')) heavens += many(7, (i) => L('M-150 ' + (415 + i * 35) + ' l960 -535', ink, 6, 0.42));
  } else if (is('shadow')) {
    heavens = O(308, 206, 254, 232, url('light'), 0) + O(308, 206, 219, 196, sun, 0, 0.8);
  } else if (is('folk')) {
    heavens = at(
      444,
      110,
      many(16, (i) => at(0, 0, O(0, -70, 9, 23, sun, 2), i * 22.5)) +
        moon(0, 0, 56) +
        O(0, 0, 42, 42, fur, 2),
    );
  } else {
    heavens = moon(
      is('wash') ? 478 : 435,
      is('wash') ? 82 : 118,
      is('wash') ? 43 : is('alpine') ? 65 : is('lino') ? 116 : 88,
    );
    if (is('hose'))
      heavens += many(2, (i) =>
        at(
          i ? 24 : 570,
          144,
          L('M0 -180 V43 Q0 6 21 5 Q42 3 39 29 Q36 49 17 42 Q9 34 19 24', ink, 4),
          i ? -5 : 7,
        ),
      );
    if (is('lino'))
      heavens += many(35, (i) =>
        L('M-10 ' + (10 + i * 7) + ' q135 -24 303 -10 T650 ' + (8 + i * 7), white, 1.3, 0.57),
      );
    if (is('hose', 'chalk', 'pen', 'riso', 'poster', 'paper', 'cel', 'crayon', 'line', 'tunnel', 'snow')) {
      const cloud = (c) =>
        is('poster', 'paper', 'riso')
          ? P('M-70 0 L-7 -13 -14 -6 33 -21 19 -8 91 0Z', c, 0)
          : P(
              'M-100 0 Q-94 -24 -54 -18 C-44 -67 18 -59 31 -21 Q59 -38 74 -14 Q108 -14 110 0Z',
              c,
              is('pen', 'line', 'chalk', 'hose') ? width : 0,
            );
      heavens +=
        at(63, 108, cloud(is('chalk') ? near : white), 0, 0.76) +
        at(528, 103, cloud(is('chalk') ? near : white), 0, 0.52);
      if (is('cel')) heavens += at(60, 211, cloud(white), 0, 1.7) + at(571, 226, cloud(white), 0, 1.2);
    }
  }
  if (is('lantern', 'snow', 'stage', 'chalk', 'lino', 'folk', 'tunnel'))
    heavens += many(38, (i) => star(rand(i) * 690 - 40, rand(i + 51) * 226, rand(i + 113) * 5 + 1, white));
  if (is('pen', 'riso', 'hose', 'line', 'poster', 'alpine', 'wash', 'paper', 'cel'))
    heavens += many(3, (i) =>
      at(
        88 + i * 29,
        44 + Math.sin(i * 2) * 16,
        L('M-10 -4 Q-4 -5 0 1 Q4 -7 12 -5', ink, 2),
        -10,
        1 - 0.16 * i,
      ),
    );
  const peaks = (y, c) =>
    many(8, (i) =>
      at(
        i * 138 - 127,
        y + rand(i + 65) * 88,
        P('M-175 260 L-34 28 0 0 27 31 204 260Z', c, is('glass') ? 5 : 0) +
          P('M0 0 L27 31 204 260 27 189 -19 94 11 67Z', ink, 0, 0.23) +
          P('M-68 84 L-34 28 0 0 27 31 50 61 19 43 2 62 -8 41Z', white, 0, 0.75),
      ),
    );
  const ridges = (y, c) =>
    at(
      0,
      y,
      many(10, (i) =>
        at(i * 114 - 155, rand(i + 70) * 49, P('M-176 200 Q-50 -40 3 0 Q45 16 153 200Z', c, 0)),
      ),
    );
  if (is('alpine', 'fold', 'prism', 'glass')) distant = peaks(92, far);
  else if (is('wash', 'shadow', 'tunnel', 'folk', 'lino')) distant = ridges(127, far);
  else if (!is('pen', 'rush'))
    distant = many(26, (i) => B(i * 38 - 130, 188 + rand(70 + i) * 81, 45, 282, far, 0));
  if (is('wash'))
    distant += many(8, (i) => at(rand(i) * 620, rand(i + 80) * 89 + 144, O(0, 0, 120, 7, sky, 0, 0.79)));
  const tree = (x, y, s, c) =>
    at(
      x,
      y,
      P('M-5 0 V-30 H-35 L-13 -65 H-26 L-8 -91 H-18 L0 -152 22 -91 H11 L30 -65 H16 L39 -30 H6 V0Z', c, 0),
      0,
      s,
    );
  const house = (i) => {
    const h = 205 + rand(i + 23) * 90,
      roof = is('noir', 'rush', 'pop', 'lantern');
    const w = is('line', 'pen', 'glass', 'chalk', 'crayon') ? width : 0;
    const win = is('shadow', 'noir', 'lantern', 'stage') ? sun : is('pen', 'chalk') ? sky : far;
    let body =
      B(0, 0, 78, 254, near, w) +
      B(50, -38, 11, 45, near, w) +
      P(
        roof ? 'M-3 -8 H80 V4 H-3Z' : 'M-9 4 L36 -' + (24 + 35 * rand(i + 17)) + ' 85 4Z',
        is('folk') ? red : near,
        w,
      );
    if (is('fold', 'prism', 'paper', 'line')) body += P('M36 -28 L85 4 78 4 V164 H36Z', ink, 0, 0.22);
    if (is('noir')) body += L('M20 -2 v-81 M2 -61 h35', near, 2);
    if (is('snow')) body += L('M-8 3 L36 -' + (24 + 35 * rand(i + 17)) + ' 85 3', white, 6);
    body += many(9, (j) =>
      B(
        (j % 3) * 21 + 10,
        14 + Math.floor(j / 3) * 31,
        10,
        16,
        win,
        w,
        is('pen', 'line') ? 1 : rand(i * 9 + j) > 0.5 ? 0.79 : 0.22,
      ),
    );
    return at(-158 + i * 74, h, body);
  };
  middle = is('alpine', 'wash', 'shadow', 'tunnel')
    ? ridges(212, near) + many(26, (i) => tree(i * 36 - 130, 337, rand(12 + i) * 0.76 + 0.18, near))
    : many(14, house);
  if (is('paper')) middle = at(6, 7, group('', middle, 'opacity=".42"')) + middle;
  const lantern = (x, y, r) =>
    at(
      x,
      y,
      L('M0 0 V-400', ink, 2) +
        O(0, 0, 54, 54, sun, 0, 0.13) +
        O(0, 0, 21, 29, red, 2) +
        O(0, 0, 12, 28, sun, 0) +
        B(-11, -31, 22, 6, ink, 0) +
        B(-11, 25, 22, 6, ink, 0) +
        L('M0 31 V51', red, 4),
      0,
      r,
    );
  if (is('lantern')) {
    middle += many(7, (i) => lantern(i * 102 - 13, 74 + rand(i) * 180, 0.45));
    front += lantern(52, 137, 1.45) + lantern(572, 258, 1.9) + lantern(533, 44, 1);
  }
  if (is('tunnel', 'paper', 'shadow')) {
    const arch = (w, c) =>
      group(
        '',
        P(
          `M-180 -180 H780 V610 H-180Z M${w} 180 Q${w - 25} ${w - 62} 265 ${w - 66} Q${640 - w} ${w - 71} ${600 - w} 208 Q${590 - w} 396 302 402 Q${w - 26} 412 ${w} 180 Z`,
          c,
          0,
        ),
        'fill-rule="evenodd"',
      );
    if (is('tunnel')) {
      distant += arch(20, far);
      middle += arch(31, near);
    }
    front +=
      arch(is('paper') ? 7 : 29, ink) +
      many(14, (i) =>
        at(i % 2 ? 34 : 566, 44 + Math.floor(i / 2) * 55, O(0, 0, 12, 36, ink, 0), i % 2 ? 47 : -47),
      );
  }
  if (is('alpine')) front += tree(17, 449, 2.1, ink) + tree(571, 424, 1.6, ink) + tree(628, 407, 2.1, ink);
  if (is('stage'))
    front +=
      many(2, (i) =>
        group(
          i ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)',
          many(5, (j) =>
            P(
              'M-185 -81 L' +
                (186 - 29 * j) +
                ' -81 Q' +
                (113 - 21 * j) +
                ' 174 ' +
                (49 - j * 12) +
                ' 225 L' +
                (108 - 17 * j) +
                ' 470 H-185Z',
              j % 2 ? near : far,
              2,
            ),
          ),
        ),
      ) + many(16, (i) => O(i * 63 - 150, -40, 69, 67, near, 2));
  if (is('snow')) {
    const snow = (n, r) =>
      many(n, (i) =>
        O(
          rand(i + r) * 800 - 100,
          ((rand(i + 133 + r) * 500 + frame * r * 0.25) % 500) - 50,
          r * rand(i + 19) + 1,
          r * rand(i + 19) + 1,
          white,
          0,
          0.8,
        ),
      );
    middle += snow(105, 2);
    front += snow(22, 6) + L('M42 216 Q42 80 165 38 M534 117 Q574 187 551 263', white, 12, 0.49);
  }
  if (is('paper')) {
    front += many(2, (i) =>
      group(
        i ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)',
        many(9, (j) =>
          at(
            9,
            390 - j * 5,
            P('M0 0 Q-10 -98 0 -' + (110 + j * 7) + ' Q35 -78 0 0', j % 2 ? near : far, 2) +
              L('M0 0 L6 -89', bib, 1.3),
            -16 + j * 11,
          ),
        ),
      ),
    );
  }
  const ground =
    B(-200, 346, 1000, 150, ink, 0) +
    B(-200, 335, 1000, 15, is('chalk') ? near : bib, 2) +
    many(27, (i) => L('M' + (i * 38 - 180) + ' 351 l-30 65', near, 4, 0.78)) +
    L('M-130 367 H750', near, 4);
  const cast = actor(p, pose);
  const shadow = is('paper', 'tunnel') ? at(7, 8, group('', cast, 'opacity=".3"')) : '';
  return (
    bg +
    plane(0.07, heavens) +
    plane(0.26, distant) +
    plane(0.65, middle) +
    plane(1, ground + O(243, 341, 93, 7, ink, 0, 0.38) + shadow + cast) +
    plane(1.7, front)
  );
}
