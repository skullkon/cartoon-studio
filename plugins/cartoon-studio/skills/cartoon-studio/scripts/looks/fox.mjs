import { group, many } from './draw.mjs';

export function fox(p, pose) {
  const {
    shape,
    ink,
    white,
    fur,
    bib,
    coat,
    red,
    near,
    sun,
    is,
    width,
    path: P,
    oval: O,
    line: L,
    at,
    star,
  } = p;
  const {
    lean,
    stretch,
    reach,
    wind,
    hand: [x, y],
    plane: [u, v],
    frame,
  } = pose;
  const round = shape === 'round',
    angular = ['flat', 'facet', 'sharp'].includes(shape),
    facet = shape === 'facet';
  const hose = is('hose'),
    long = shape === 'sharp',
    big = is('crayon', 'snow', 'folk');
  const bright = is('shadow', 'noir') ? sun : white;
  const legs = [-1, 1]
    .map((s) =>
      at(
        s * 26,
        0,
        L('M0 -64 L' + s * 8 + ' -10', ink, 18) +
          at(s * 8, 0, P('M-11 0 Q-16 -23 -3 -20 Q29 -17 30 -1Z', ink, 0) + L('M-6 -5 H24', bright, 2)),
      ),
    )
    .join('');
  const tail = at(
    -28,
    -65,
    angular
      ? P('M16 5 L-75 22 -139 -4 -167 -86 -120 -60 -138 -87 -60 -53Z', fur) +
          P('M-167 -86 L-120 -60 -138 -87 -92 -67 -103 -48 -89 -39 -111 -14 -139 -4Z', bib)
      : P('M22 -3 C-65 59 -176 23 -166 -86 Q-151 -70 -110 -77 C-35 -91 -82 -20 22 -3Z', fur) +
          P(
            'M-166 -86 Q-151 -70 -110 -77 Q-90 -79 -82 -74 L-102 -55 -88 -46 -114 -32 -109 -16 Q-129 -14 -139 -19 Q-168 -42 -166 -86Z',
            bib,
          ),
    wind * 0.42,
  );
  const ear = (mirror) =>
    group(
      'scale(' + mirror * (long ? 0.78 : big ? 0.84 : 1) + ' ' + (long ? 1.16 : big ? 0.75 : 1) + ')',
      P(round ? 'M-69 -20 Q-91 -124 -62 -104 Q-26 -80 -9 -41Z' : 'M-61 -18 L-80 -111 -5 -40Z', fur) +
        P('M-55 -41 L-68 -88 -32 -50Z', ink, 0),
    );
  const skull = round
    ? 'M-68 5 C-84 -81 68 -95 77 0 Q96 68 -5 69 Q-72 66 -68 5Z'
    : angular
      ? 'M-76 -7 L-49 -50 -3 -64 55 -42 74 -1 106 9 23 62 -45 49 -88 18 -61 14 -95 -4Z'
      : 'M-72 -2 Q-75 -58 2 -62 Q60 -66 75 -5 L102 8 Q77 55 18 61 Q-45 60 -86 15 L-66 11 -92 -4Z';
  const cheeks = angular
    ? 'M-88 18 L-34 10 4 25 61 10 99 10 23 62 -45 49Z'
    : 'M-64 19 Q-31 -6 11 22 Q42 3 91 9 Q78 55 22 62 Q-39 62 -64 19Z';
  const eye = (ex, ey, sz) => {
    const shut = frame >= 11 && frame <= 13;
    let result = shut
      ? L('M-9 1 Q0 -5 9 0', ink, 4)
      : is('shadow')
        ? O(0, 0, 6, 9, sun, 0)
        : hose
          ? O(0, 0, 17, 26, bib, 0) + O(5, 1, 11, 18, ink, 0) + P('M5 -2 L17 -9 17 2Z', bib, 0)
          : is('folk')
            ? L('M-8 -3 Q-4 9 8 -4', ink, 3.8)
            : is('snow', 'crayon')
              ? O(0, 0, 11, 14, ink, 0) + O(4, -4, 4, 4, white, 0)
              : round
                ? O(0, 0, 12, 19, ink, 0) + P('M1 -2 L13 -9 14 2Z', bib, 0)
                : shape === 'cel' || shape === 'bold'
                  ? O(0, 0, 14, 18, white, 2) +
                    O(4, -2, 9, 14, ink, 0) +
                    O(8, -8, 3, 4, white, 0) +
                    O(2, 5, 2, 2, sun, 0)
                  : O(0, 0, 5.5, 10, ink, 0) + O(2, -4, 1.8, 2, white, 0);
    return at(
      ex,
      ey,
      result + L('M-11 -25 Q-6 ' + (-31 - 6 * reach) + ' 6 ' + (-27 - 2 * reach), ink, 3.8),
      6,
      sz,
    );
  };
  const face =
    ear(-1) +
    ear(1) +
    P(skull, fur) +
    P(cheeks, bib, 0) +
    (facet || shape === 'cel' ? P('M-72 -5 L-18 -53 -34 9 8 25 -45 43 -79 16 -54 12Z', ink, 0, 0.24) : '') +
    P(
      angular
        ? 'M-28 -44 L-54 -77 -13 -64 -10 -79 25 -54Z'
        : 'M-32 -44 Q-47 -51 -47 -74 L-20 -64 -21 -78 Q4 -61 26 -56Z',
      fur,
      0,
    ) +
    eye(hose ? 14 : 7, hose ? -10 : -3, 1) +
    eye(57, hose ? -14 : -8, 0.81) +
    P('M75 5 Q76 -5 105 0 Q116 4 94 18 Q79 17 75 5Z', ink, 0) +
    O(91, 4, 6, 1.7, white, 0) +
    (frame < 15
      ? O(47, 32, 5, 6, ink, 0)
      : L(frame < 34 ? 'M27 29 Q40 37 63 23' : 'M27 26 Q43 49 67 22', ink, 3.5)) +
    (is('noir') ? L('M-62 -128 L-21 -69 M26 -53 L62 -128 53 -44 74 -1', sun, 3) : '') +
    many(3, (i) => O(-25 + i * 8, 16 + (i % 2) * 4, 2, 2, fur, 0)) +
    (is('folk') ? O(-19, 0, 10, 10, red, 0) : '');
  const head = at(
    long ? -5 : -3,
    big ? -174 : -189,
    group(
      'scale(' +
        (long
          ? '1.08 .85'
          : big
            ? '1.12 1.06'
            : facet
              ? '.93 1.06'
              : shape === 'cel'
                ? '.95 1.03'
                : hose
                  ? '.91 .96'
                  : '1 1') +
        ')',
      face,
    ),
    frame < 15 ? -10 : frame < 31 ? -6 : 4,
    big ? 1.12 : hose ? 1.1 : 1,
  );
  const scarf = at(
    -19,
    -127,
    P(
      angular
        ? 'M9 10 L-61 -10 -114 -5 -172 -31 -136 -34 -157 -61 -91 -31 -46 -32Z'
        : 'M9 10 C-52 -41 -121 24 -168 -42 L-139 -38 -149 -61 C-100 -18 -46 -64 9 10Z',
      red,
    ) + L('M-115 -37 L-126 -14 M-106 -33 L-116 -10', bib, 4),
    wind * 0.51 - 6,
    big ? 0.72 : 0.87,
  );
  const jacket =
    P(
      long
        ? 'M-28 -132 L25 -128 64 -30 -48 -42Z'
        : big
          ? 'M-20 -121 Q-83 -116 -65 -48 Q0 -11 60 -49 Q72 -125 25 -124Z'
          : angular
            ? 'M-44 -129 L34 -129 56 -44 -61 -44Z'
            : 'M-38 -132 Q-70 -82 -60 -47 Q0 -32 49 -44 Q56 -89 28 -132Z',
      coat,
    ) +
    L('M-47 -113 L28 -44', is('shadow') ? ink : red, 8) +
    L('M15 -119 L29 -49', bib, 1.6) +
    many(3, (i) => O(29 + i * 3, -97 + i * 19, 3, 3, sun, 0)) +
    (is('folk') ? many(5, (i) => at(-50 + i * 15, -55, P('M0 -7 L5 0 0 7 -5 0Z', sun, 0))) : '') +
    P('M-55 -87 Q-82 -59 -44 -48 Q-26 -45 -19 -62 L-35 -73Z', coat) +
    O(-25, -60, 14, 12, ink, 0) +
    P('M-69 -72 L-14 -72 -17 -31 -69 -31Z', is('shadow') ? ink : fur, Math.max(1.7, width)) +
    L('M-69 -70 L-41 -50 -14 -70', ink, 2.4) +
    O(-41, -50, 4, 4, sun, 0);
  const arm = 'M26 -108 Q' + (x - 28) + ' ' + (-46 - 44 * reach) + ' ' + x + ' ' + y;
  const thick = long ? 21 : hose ? 19 : big ? 40 : 32;
  const sleeve =
    L(arm, ink, thick + width * 2) +
    L(arm, coat, thick) +
    at(
      x,
      y,
      L('M-20 1 H7', red, 12) +
        P('M-17 1 Q-26 -23 -16 -22 L-11 -14 Q14 -23 20 -15 Q28 -2 6 6Z', ink, 0) +
        L('M3 -12 L17 -14', bib, 2),
      -9,
    );
  const plane = at(
    u,
    v - 13,
    P('M-28 -28 L73 -52 1 1Z', white, Math.max(1.7, width * 0.8)) +
      P('M-10 -12 L73 -52 1 1Z', is('pen') ? ink : near, 1.5) +
      P('M1 1 L73 -52 40 -6Z', bright, Math.max(1.7, width * 0.7)) +
      L('M11 -5 L31 -10', red, 3),
    -12 + 22 * (1 - Math.min(frame / 30, 1)) + Math.max(frame - 30, 0) * 1.6,
  );
  const sparks =
    frame >= 20 && frame < 35
      ? at(
          u,
          v - 16,
          star(-23, -53, 8, bright) +
            star(53, 4, 6, bright) +
            L('M-34 -40 l-12 -8 M-20 -46 l-2 -13', bright, 3),
        )
      : '';
  return at(
    245,
    344,
    legs +
      group(
        'translate(0 -38) rotate(' + lean + ') scale(1 ' + (1 + stretch) + ') translate(0 38)',
        tail +
          scarf +
          jacket +
          sleeve +
          (big ? '' : head) +
          P('M-54 -143 Q-5 -120 42 -141 L41 -120 Q-3 -102 -56 -124Z', red) +
          (big ? head : '') +
          plane +
          sparks,
      ),
  );
}
