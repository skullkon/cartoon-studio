// The workshop. Flat stitched felt and glazed clay share the same midnight ink.
const K = '#231f37',
  N = '#352749',
  W = '#fff0c8',
  Y = '#ffbf47',
  R = '#da4045',
  S = '#ee8752',
  T = '#18827e',
  P = '#ae4351',
  F = '#d47850',
  C = '#ffb567';
const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const g = (x, y, a, r = 0, s = 1, t = s) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${t})">${a}</g>`;
const p = (d, c = K, b = 'none', w = 3) => `<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
const l = (d, b, w = 3) => p(d, 'none', b, w);
const seam = (d, c = F) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-dasharray="4 6"/>`;
const e = (x, y, w, h, c, b = 'none', r = 3) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${b}" stroke-width="${r}"/>`;
const b = (x, y, w, h, r, c, a = 'none', q = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${a}" stroke-width="${q}"/>`;
const star = (x, y, r, c) =>
  g(
    x,
    y,
    p('M0 -20L4 -9 14 -14 9 -4 20 0 9 4 14 14 4 9 0 20 -4 9 -14 14 -9 4 -20 0 -9 -4 -14 -14 -4 -9Z', c),
    0,
    r / 20,
  );
const jar = (x, y, s, c) =>
  g(
    x,
    y,
    p('M-25 0Q-64 -51 -22 -74L-17 -88H-23V-98H23V-88H17L22 -74Q64 -51 25 0Z', c) +
      l('M-39 -55H39M-42 -46H42M-36 -19H36', N, 5) +
      star(0, -32, 11, Y),
    0,
    s,
  );
const shelf = g(
  0,
  0,
  b(-24, 0, 142, 443, 0, K) +
    b(-24, 0, 130, 423, 0, N) +
    jar(27, 156, 1.03, P) +
    jar(84, 156, 0.65, T) +
    jar(58, 314, 1.2, F) +
    rep(3, (i) => b(-7, 156 + 158 * i, 132, 11, 1, '#94505b') + b(-7, 156 + 158 * i, 132, 4, 0, F)) +
    b(-4, 0, 135, 49, 0, K) +
    rep(5, (i) => star(i * 28 + 5, 28, 8, F)),
);
const set =
  b(0, 0, 960, 540, 0, '#e28b54') +
  p('M87 438V248C87 -198 873 -198 873 248V438', '#f7be6d', P, 9) +
  p('M123 438V249C123 -147 837 -147 837 249V438', '#ffdb8e') +
  e(480, 212, 183, 183, '#e99251') +
  e(480, 212, 174, 174, W) +
  e(480, 212, 162, 162, '#296574') +
  rep(26, (i) => g(480, 212, star(114 + ((i * 53) % 38), 0, 2 + (i % 4), '#ffde8c'), i * 137)) +
  e(480, 116, 53, 53, '#ffd57c') +
  e(498, 104, 44, 44, '#296574') +
  star(489, 120, 14, W) +
  p('M319 226Q367 180 435 226L508 173 539 205 602 166 641 208Q650 354 479 374Q353 374 319 226', '#204457') +
  p('M340 270L377 234 399 250 446 218 528 250 598 198 633 220Q629 335 480 373Q365 363 340 270', N) +
  rep(9, (i) => b(380 + i * 24, 269 - ((i * 37) % 38), 6, 9, 2, Y)) +
  l('M111 396H849M111 409H849', P, 4) +
  shelf +
  g(960, 0, shelf, 0, -1, 1) +
  b(0, 418, 960, 122, 0, '#934556') +
  p('M0 423H960V488H0Z', '#bd5b50') +
  e(480, 463, 387, 38, '#f3a955') +
  e(480, 461, 365, 31, '#c95345') +
  rep(27, (i) => g(i * 37, 520, p('M0 0L18 -13 36 0 18 13Z', N) + e(18, 0, 4, 4, Y))) +
  l('M0 501H960M0 538H960', Y, 3);
const front = jar(26, 512, 1.86, K) + jar(924, 512, 1.52, K);
const chest =
  b(-85, -61, 170, 114, 10, T, K, 5) +
  p('M-82 36H82V48H-82Z', '#105158') +
  b(-89, -64, 178, 30, 7, '#3bad98', K, 5) +
  l('M-81 -56H81', W, 2) +
  l('M-70 -23H70V34H-70Z', '#78cba5', 2) +
  p('M-83 -33H-64L-83 -14ZM83 -33H64L83 -14ZM-83 48H-60L-83 25ZM83 48H60L83 25Z', Y) +
  b(-11, -64, 22, 116, 0, Y, K, 3) +
  e(0, -11, 28, 28, N, Y, 4) +
  star(0, -11, 21, Y) +
  e(0, -11, 6, 6, R) +
  l('M-81 -12H-96V21H-81 M81 -12H96V21H81', K, 12) +
  l('M-81 -12H-96V21H-81 M81 -12H96V21H81', Y, 6);
const ear = g(
  0,
  0,
  e(0, -49, 21, 76, W, K, 4) + e(1, -58, 10, 53, '#f9b985') + seam('M-11 -98Q-4 -141 11 -98L14 -40'),
);
function rabbit(a) {
  const {
    ears,
    blink,
    eye: [x, y],
    alarm,
    happy,
  } = a;
  const eye = e(0, 0, 12, 12, K) + l('M-4 -4L4 4M-4 4L4 -4', W, 2);
  const pupils = [-13, 45]
    .map((cx, i) =>
      g(
        cx,
        -8,
        g(x, y, eye, 0, 1 + alarm * 0.19, blink * (1 + alarm * 0.19)) +
          l('M-10 0Q0 -7 10 0', K, 4 * (1 - blink)) +
          g(0, -22 - alarm * 6, l('M-10 0Q0 -4 10 0', K, 3), (i ? 1 : -1) * (8 + alarm * 24 - happy * 36)),
      ),
    )
    .join('');
  return (
    g(-36, -32, ear, -16 + ears) +
    g(28, -32, ear, 6 + ears * 0.65) +
    e(0, 0, 81, 62, W, K, 4) +
    seam('M-72 0 C-72 -72 72 -72 72 0 C72 72 -72 72 -72 0Z') +
    seam('M1 -55L4 -8') +
    l('M-3 -47l12 -3M-3 -36l12 -3M-2 -26l12 -3', F, 2) +
    e(-35, 14, 13, 7, '#ffa171') +
    e(61, 14, 10, 6, '#ffa171') +
    pupils +
    p('M10 8Q18 3 27 8Q19 22 10 8', R) +
    g(
      19,
      24,
      p(
        'M-12 0Q0 ' + (6 * happy - 3 * alarm) + ' 12 0 Q0 ' + (18 * happy + 3 + 33 * alarm) + ' -12 0',
        K,
        K,
        2,
      ),
      0,
      1 - 0.6 * alarm,
      1,
    )
  );
}
function keeper(a) {
  const {
    eye: [x, y],
    blink,
    alarm,
    happy,
  } = a;
  return (
    e(52, -30, 42, 45, K) +
    e(53, -29, 32, 34, 'none', F, 2) +
    star(54, -30, 24, Y) +
    p(
      'M54 9L18 60 -27 52 -36 32 -47 30 -43 23 -48 19 -44 12 -74 10 -46 -15Q-40 -69 12 -63Q71 -62 54 9',
      S,
      K,
      4,
    ) +
    p('M-53 -21Q-51 -84 19 -73Q88 -63 53 24L27 29 18 10 11 -34Z', K) +
    l('M-47 -40Q-8 -68 51 -37', Y, 6) +
    star(-16, -52, 14, Y) +
    e(13, 11, 14, 19, F) +
    e(21, 3, 10, 13, Y, K, 3) +
    e(22, 5, 5, 8, R) +
    g(20, 15, l('M0 -1V18', K, 4) + e(0, 22, 7, 9, Y, K, 2), a.swing) +
    g(
      -23,
      -9,
      g(
        0,
        0,
        p('M-19 0Q0 -22 22 0Q1 23 -19 0', W, K, 3) + e(x, y * 0.62, 5.75, 7, K),
        0,
        1,
        blink * (1 + alarm * 0.48),
      ) +
        l('M-20 1Q0 -5 22 -1', K, 4 * (1 - blink)) +
        g(1, -19 - alarm * 8, l('M-17 1Q-1 -5 16 0', K, 5), 10 - 32 * happy - 18 * alarm),
    ) +
    g(
      -42,
      25,
      p('M0 -2Q10 1 24 ' + -7 * happy + 'Q8 ' + (5 + 11 * happy + 17 * alarm) + ' 0 -2', K, K, 2),
      0,
      1 - alarm * 0.62,
      1,
    )
  );
}
const leg = (x, y, u, v) =>
  l('M' + x + ' ' + y + 'Q' + (u + 14) + ' ' + (y + 24) + ' ' + u + ' ' + (v - 7), K, 31) +
  l('M' + x + ' ' + y + 'Q' + (u + 14) + ' ' + (y + 24) + ' ' + u + ' ' + (v - 7), W, 23);
export const bunnyFoot = [294, 467],
  keeperFoot = [661, 467];
const shoe = p('M-26 0Q-35 -19 -15 -25Q36 -29 34 -5L31 0Z', W, K, 4) + seam('M-12 -18L-12 -1');
const apron =
  p('M-31 -26Q-78 3 -60 87 Q0 99 65 87Q75 29 41 -26Z', R, K, 4) +
  seam('M-52 78Q0 90 55 78', W) +
  b(-32, 13, 74, 45, 7, Y, K, 3) +
  seam('M-26 23V52H36V23', R) +
  e(4, 22, 4, 4, R);
function bunnyBody(a) {
  const [x, y] = a.root;
  return (
    leg(x - 30, y + 67, 202, 458) +
    leg(x + 27, y + 66, 294, 458) +
    g(202, 467, shoe) +
    g(...bunnyFoot, shoe) +
    g(x, y, e(-61, 65, 21, 22, W, K, 4) + apron, a.tilt * 0.53)
  );
}
function ladyBody(a) {
  // The shoulders travel towards the chest. Counterbalance at the hips and
  // open the pleats over bent knees, keeping the hem just above both shoes.
  const [x, y] = a.root;
  const depth = Math.max(0, Math.min(1, (y - 260) / 68));
  const shift = Math.round(51 * depth),
    lift = Math.round(25 * depth);
  const waist = 70 - lift,
    length = 453 - y - waist;
  const hemX = Math.round((707 - x - 5 - shift) * depth);
  const spread = Math.round(24 * depth),
    knee = Math.round(49 * depth);
  const edge = (u) => hemX + u * spread;
  const dress =
    p(
      `M-37 0 Q${-57 - knee} ${Math.round(length * 0.38)} ${edge(-1) - 83} ${length} H${edge(1) + 92} Q${73 + knee * 0.32} ${Math.round(length * 0.35)} 42 0Z`,
      K,
    ) +
    rep(8, (i) => {
      const u = i / 7;
      return l(
        `M${-32 + i * 10} 8 Q${Math.round(-48 + i * 14 - knee * (0.87 - u))} ${Math.round(0.38 * length)} ${Math.round(edge(2 * u - 1) - 65 + i * 20)} ${length - 18}`,
        F,
        4,
      );
    }) +
    l(
      `M${edge(-1) - 69} ${length - 21}H${edge(1) + 77} M${edge(-1) - 74} ${length - 11}H${edge(1) + 83} M-34 7H38`,
      Y,
      4,
    );
  return (
    e(keeperFoot[0], keeperFoot[1] - 13, 34, 13, K) +
    e(751, 454, 34, 13, K) +
    g(x + 5 + shift, y + waist, dress) +
    g(
      x,
      y,
      p(
        `M-2 -49L-9 -7 -53 3 ${shift - 40} ${waist + 10} ${shift + 46} ${waist + 10} 61 19 21 -10 26 -41Z`,
        K,
      ) +
        l(`M${shift - 38} ${waist - 6}h76 M${shift - 38} ${waist + 3}h80`, Y, 4) +
        e(shift * 0.23, 18, 26, 26, K, Y, 3) +
        star(shift * 0.23, 18, 21, Y),
    )
  );
}
// Both sleeves pass behind the parcel. The palms curl around the two handles.
function arm(a, end, who, far) {
  const [x, y] = a.root,
    side = who ? 1 : -1;
  const start = [x + side * (far ? -35 : 36), y + 9],
    dx = end[0] - start[0],
    dy = end[1] - start[1],
    d = Math.max(0.001, Math.hypot(dx, dy));
  const bend = Math.min(58, Math.sqrt(Math.max(100, (who ? 102 : 92) ** 2 - d * d * 0.25)));
  // Foreshorten near the chest instead of flipping the elbow at a short reach.
  const fold = who || far ? 0 : Math.min(1, Math.max(0, (105 - d) / 64));
  const u = (end[0] + start[0]) / 2 + ((side * dy) / d) * bend * (1 - fold) - 22 * fold;
  const v = (end[1] + start[1]) / 2 - ((side * dx) / d) * bend * (1 - fold) + 51 * fold;
  const path = 'M' + start + 'L' + [u, v] + ' ' + end;
  return (
    l(path, K, who ? 29 : 34) +
    l(path, who ? (far ? P : F) : far ? '#e0ad88' : W, who ? 21 : 26) +
    (who
      ? g(u, v, l('M-13 0H13M-13 8H13', Y, 3), (Math.atan2(v - y, u - start[0]) * 180) / Math.PI - 90)
      : seam(path))
  );
}
const hand = (xy, c, angle, a) => {
  const u = a.open,
    dir = c === W ? 1 : -1;
  const fingers =
    'M' + (1 + 7 * u) + ' -9L' + (2 + 7 * u) + ' 1 M' + (8 + 6 * u) + ' -7L' + (9 + 6 * u) + ' 0';
  return g(
    ...xy,
    e(0, 0, 18 + 6 * u, 16 - 4 * u, c, K, 4) + l(fingers, K, 2) + e(-12, -7 - 4 * u, 7, 9 + 4 * u, c, K, 2),
    angle * (1 - u) - u * dir * 18,
    dir,
    1,
  );
};
export function stage(a, h, box, r) {
  const braid = rep(9, (i) =>
    e(
      h.head[0] + 61 + Math.sin(((h.swing + i * 3) * Math.PI) / 180) * i * 3,
      h.head[1] + i * 16,
      15 - i * 0.4,
      13,
      K,
      Y,
      1.6,
    ),
  );
  const body =
    arm(a, a.under, 0, true) +
    arm(h, h.under, 1, true) +
    braid +
    ladyBody(h) +
    bunnyBody(a) +
    g(...a.head, rabbit(a), a.tilt) +
    g(...h.head, keeper(h), h.tilt) +
    arm(a, a.palm, 0, false) +
    arm(h, h.palm, 1, false) +
    g(...box, chest, r) +
    hand(a.under, W, r, a) +
    hand(h.under, S, r, h) +
    hand(a.palm, W, r, a) +
    hand(h.palm, S, r, h);
  const art = set + e(244, 466, 108, 14, P) + e(711, 466, 123, 14, P) + body + front;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" stroke-linecap="round" stroke-linejoin="round">' +
    art +
    '</svg>'
  );
}
