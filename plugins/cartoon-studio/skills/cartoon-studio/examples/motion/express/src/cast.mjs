// The stage coordinates are the drawings. Each pose has named anchors, in pixels.
// Profiles are drawn looking right and mirrored locally where the acting changes.
export const K = '#080f18',
  F = '#fbf6db',
  R = '#e92838',
  B = '#41747a',
  T = '#95cbc3',
  D = '#17333e',
  M = '#accbc4';
export const at = (x, y, body, r = 0, s = 1, sy = s) =>
  '<g transform="translate(' +
  x +
  ' ' +
  y +
  ') rotate(' +
  r +
  ') scale(' +
  s +
  ' ' +
  sy +
  ')">' +
  body +
  '</g>';
export const p = (d, c = K, q = 'none', w = 1) =>
  '<path d="' + d + '" fill="' + c + '" stroke="' + q + '" stroke-width="' + w + '"/>';
export const l = (d, c = K, w = 2) => p(d, 'none', c, w);
export const e = (x, y, r, h, c = K) =>
  '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + h + '" fill="' + c + '"/>';
export const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const sub = ([x, y], [a, b]) => [x - a, y - b];
export const angle = ([x, y]) => (Math.atan2(y, x) * 180) / Math.PI;
const d2 = ([x, y], [u, v]) => Math.hypot(x - u, y - v);
const stroke = (d, c, w = 4) => p(d, c, K, w);
function woman(fly, f) {
  if (f >= 50 && f <= 53) {
    const turn = f === 50 || f === 53 ? 13 : 3;
    return (
      stroke('M-34 -21L-12 -49 21 -49 39 -22 31 16 11 38 1 40 -28 18Z', F, 3) +
      p('M-34 -18L-5 -45 15 -31 -4 5 7 11 0 15 13 34 3 39 -26 18Z', M) +
      at(
        turn,
        0,
        p('M-32 -11L-6 -5 -12 1 -21 -3L-9 -4Z M5 -6L27 -14 15 -3 8 -2Z M1 -4L6 10 0 12Z') +
          p('M-10 21L11 20 2 24Z', R),
      ) +
      p(
        'M-49 37L-45 -30Q-21 -81 26 -56L54 -23 48 -28 58 22 35 33 32 -17 23 -28 23 -17 0 -29 -14 -7 -12 -24 -34 3 -30 36 -55 46Z',
      ) +
      l('M-44 -13Q-34 -66 9 -57', B, 5) +
      l('M-28 15Q-40 40 -24 27', F, 3)
    );
  }
  return (
    stroke(
      'M-28 25L-19 0 -18 -31 9 -49 36 -26 37 -9 35 -5 45 10 38 12 38 19 34 21 36 24 31 34 12 33 -4 57 -34 39Z',
      F,
      3,
    ) +
    p('M-28 15L14 -34 38 -17 22 -17 8 -5 1 11 22 28 34 25 31 34 12 33 -2 48 -22 44Z', '#79a6a4') +
    p('M-32 19L-5 6 13 32 26 33 12 34 -9 50 -30 42Z') +
    p('M17 -9L36 -5 29 1 21 -3 32 -2Z M11 -17L34 -10 33 -7Z M41 11L35 13 33 9Z') +
    p('M25 19L38 16 35 21 29 22Z', R) +
    (f === 18 || f === 19 || f === 51 || f === 185 || f === 186
      ? l('M20 -2L34 -1', K, 3)
      : p('M25 -3L33 -3 30 0Z', F) + e(30, -2, 1.5, 2)) +
    p(
      'M-70 26 Q-51 9 -51 -22 Q-44 -64 0 -61 Q42 -60 49 -24 L35 -37 45 -16 29 -21 19 -38 23 -18 13 -25 6 19 1 1 -11 37 -22 29 -45 39 -36 21Z',
    ) +
    (fly
      ? p(
          'M-31 -51Q-63 -32 -96 -35 L-73 -24 -110 -6 -77 -10 -105 12 Q-67 3 -32 23Z M8 -46 Q28 -38 19 24L13 3 6 34Z',
        )
      : p('M-43 -17L-59 31 -44 21 -53 40 -27 29Z M9 -42L17 -4 9 32 7 11 1 27Z')) +
    p('M-51 -19Q-43 -59 -6 -57L-26 -45 -6 -48 -37 -24 -24 -42Z M-46 -10L-42 -25 -63 15Z', B) +
    l('M-56 -10 Q-50 -54 -14 -60M-67 20L-53 4', T, 2.4) +
    l('M-16 -57Q44 -70 51 -17 M-44 -13 Q-60 11 -78 19 M20 -44 Q41 -22 32 -9', K, 2.3) +
    p('M-7 8Q-15 -6 -21 3L-17 13 -12 14Z', M) +
    l('M-13 13C-25 34 -2 30 -9 16', F, 3) +
    l('M-15 14L-12 17', R, 3)
  );
}
export function hat() {
  return (
    stroke('M-48 5L-43 -27 -36 -36 -18 -32 25 -40 35 -35 42 -5 80 0 32 9 -36 14 -85 13Z', K, 3) +
    p('M-44 -24L-37 -33 -20 -29 -36 -26 -41 -5Z M-84 10L-43 3 -44 0 -1 4Z M32 -33L36 -9 40 -8Z', T) +
    p('M-44 -8L38 -15 41 -6 -44 0Z', D) +
    l('M-41 -9L33 -15', B, 2)
  );
}
function man(big, noHat) {
  return (
    stroke(
      big
        ? 'M-48 -13 Q-45 -63 -4 -66 Q31 -69 40 -42 L46 -15 43 -8 52 6 45 10 46 27 38 40 14 41 -2 63 -48 32Z'
        : 'M-42 -14L-26 -50 12 -52 39 -30 40 -11 37 -7 49 9 41 11 39 27 27 41 9 38 -18 58 -42 37Z',
      big ? B : M,
      4,
    ) +
    p('M-46 -10L-36 25 -8 32 11 38 2 56 -43 43Z M-34 -21L-10 -25 1 -12 -3 5 4 25 -19 13 -35 18Z') +
    (big
      ? p(
          'M-36 -39 Q-9 -78 25 -53L38 -39 31 -25 7 -26 22 -31 -3 -46Z M25 -14L40 -23 42 -14 46 1 35 -2 40 4 32 2Z M37 13L44 11 43 23 30 35 18 32 39 22 26 21Z',
          M,
        ) + l('M-45 -26Q-34 -67 4 -64', F, 3)
      : p(
          'M-41 -34L23 -57 39 -38 6 -29 2 3 -7 -10 -17 11 -31 10 -36 31 -49 1Z M16 25L40 19 36 30 26 39 6 31Z',
        )) +
    p('M3 -18L40 -11 35 -5 40 -1 21 -3 30 -6Z M21 16L45 13 41 18Z M11 7L26 27 14 23Z M43 8L39 12 36 8Z') +
    p('M23 -7L34 -6 33 -3Z', F) +
    e(32, -5, 1.6, 2) +
    p('M-16 -2L-10 2 -12 14 -20 11 -24 -4Z', T) +
    l('M-20 1L-16 7 -13 5', K, 2) +
    (big ? l('M-28 -29L-16 -20 -22 -23 M11 -46L28 -20', K, 2) : !noHat ? at(-6, -23, hat(), 6) : '')
  );
}
function glove(open) {
  return open
    ? stroke(
        'M-6 -15L16 -17 36 -28 44 -26 28 -12 58 -15 61 -10 37 -4 65 -4 67 0 37 4 58 7 55 12 32 11 47 17 43 21 16 15 -7 14Z',
        K,
        3,
      ) + p('M0 -13L17 -14 34 -21 16 -9Z M9 -3L35 1 23 4Z', B)
    : stroke('M-8 -15L6 -16 19 -24 42 -20 48 -13 49 -4 45 0 46 9 36 20 24 21 11 15 -7 13Z', K, 3) +
        p('M7 -15L21 -22 39 -19 45 -13 21 -16Z M15 -6L40 -10 42 -7 25 -5 32 7 21 2Z M25 17L41 6 34 16Z', B) +
        l('M28 -19L32 -13 M37 -18L40 -15 M12 -14L4 7', K, 2);
}
function shoe() {
  return (
    stroke('M-23 -7L20 -10 24 5 42 13 Q65 15 62 32L37 35 -3 32 -5 28 -9 32 -28 32Z', K) +
    p('M13 1L21 5 48 17 31 17Z M-25 27L-22 -1 -18 8Z', B) +
    l('M-26 33L-10 33 M2 33L57 34', T, 2)
  );
}
function segment(a, b, base, end, tone, edge, arm = false, lower = false) {
  const len = d2(a, b);
  return at(
    ...a,
    at(
      0,
      0,
      stroke(
        'M-14 -39 L5 -52 69 -40 81 -44 77 -37 104 -35 109 1 101 36 87 36 79 42 65 34 9 48 -13 35Z',
        tone,
        3,
      ) +
        p('M-11 5L-5 33 26 38 19 28 73 32 32 13 88 22 76 8 103 20 102 35 72 33 79 40 15 44 -12 37Z', edge) +
        p('M-11 -34L10 -49 57 -39 21 -35 69 -31 5 -34 -8 -17Z', tone === K ? B : F) +
        p(
          'M70 -40L88 -32 57 -16 73 -33 42 -22Z M71 34L88 18 97 24 88 23Z M6 45L33 23 15 44Z',
          tone === K ? D : K,
        ) +
        (arm && lower
          ? stroke('M88 -35L102 -38 105 33 90 36Z', tone === K ? F : edge, 2) + e(96, -19, 2.6, 4, K)
          : '') +
        (lower ? '' : l('M0 -49L-12 -36 -13 -10', M, 2)),
      0,
      len / 100,
      base / 45,
    ),
    angle(sub(b, a)),
  );
}
function chain(pts, rad, tone, edge, arm, opts = {}) {
  const [a, b, c] = pts;
  return (
    segment(a, b, rad, rad * 0.86, tone, edge, arm) +
    segment(b, c, rad * 0.83, rad * 0.62, tone, edge, arm, true) +
    (arm
      ? at(...c, glove(opts.open), opts.wrist ?? angle(sub(c, b)), rad / 27)
      : at(...c, shoe(), opts.roll ?? 0, ((opts.sign ?? 1) * rad) / 34, rad / 34))
  );
}
function kick() {
  return (
    stroke(
      'M746 413L679 378 587 337 576 328 544 320 470 270 444 298 544 371 566 375 626 425 704 459 743 463Z',
      K,
      4,
    ) +
    p(
      'M706 451L634 422 583 381 644 411 608 379 695 426 680 429Z M578 360L528 328 480 300 516 328 544 351Z',
      D,
    ) +
    p('M465 271L539 318 561 322 541 324 519 318Z M583 336L651 367 603 350 630 368Z', T) +
    l('M464 310L548 370 560 370M604 405L661 441', M, 2) +
    stroke(
      'M474 276L462 264 461 227Q456 205 440 201L430 205 419 253 415 281 442 301 456 305 477 290Z',
      K,
      3,
    ) +
    p('M433 210L422 278 438 292 425 276 436 224Z M444 206L453 221 455 244 457 215Z', T) +
    l('M440 274L455 267M425 252L418 283 436 296', F, 2)
  );
}
function chest(h, n, w, white, dir) {
  const hgt = d2(n, h);
  return at(
    ...h,
    at(
      0,
      0,
      stroke(
        'M-49 14L-62 4 -46 -63 -66 -150 -55 -172 -18 -193 25 -187 58 -167 68 -128 50 -92 38 -56 57 4 28 18Z',
        white ? F : K,
      ) +
        p(
          'M-52 -164L-19 -184 -41 -147 -19 -75 14 -53 -18 -55 14 -36 -31 -49 -4 -26 -48 -36 -54 -85Z',
          white ? M : D,
        ) +
        p('M-60 -145L-53 -170 -27 -184 -42 -154 -37 -122 -48 -139 -41 -79Z', white ? B : M) +
        p('M-23 -190L32 -187 43 -127 20 -65 -6 -143Z', white ? K : F) +
        p('M-9 -181L20 -162 9 -152 30 -119 20 -86 9 -108 0 -153Z', white ? D : K) +
        stroke('M-18 -193L-39 -163 -16 -153 -24 -139 20 -75 2 -139Z', white ? F : D, 2.6) +
        stroke('M27 -189L52 -169 43 -153 55 -146 21 -79 37 -144Z', white ? M : D, 2.6) +
        l('M41 -155L52 -147 25 -93 M-54 -171L-21 -190', white ? K : M, 2) +
        stroke('M-47 -50L40 -46 41 -32 -50 -35Z', white ? M : D, 2) +
        stroke('M13 -48H33V-33H13Z', white ? F : B, 2) +
        p('M-41 -31L-8 -29 -49 6Z M34 -28L50 -8 36 1Z', white ? B : D) +
        rep(3, (i) => e(11, -78 - i * 16, 3, 3, white ? K : M)),
      0,
      (dir * w) / 60,
      hgt / 182,
    ),
    angle(sub(n, h)) + 90,
  );
}
function wardrobe(h, n, f) {
  const wave = (f, a, b) => {
    let u = Math.min(1, Math.max(0, (f - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  const flow = wave(f, 19, 44) - wave(f, 145, 176),
    whip = wave(f, 50, 65) - wave(f, 69, 85);
  const billow = (t) => Math.sin(f * 0.36 - t * 6) * 12 + Math.sin(f * 0.19 + t * 7) * 4;
  const reach = 150 + 125 * flow + 112 * whip,
    rise = 145 - 182 * flow - 168 * whip;
  const ribbon = (t, w) => [
    -reach * t,
    rise * t + billow(t) * t + Math.sin(7 * t - 1.6) * 29 * t + w * (0.66 + t * 0.5),
  ];
  const A = ribbon(0.33, -14),
    C = ribbon(0.68, -14),
    L = ribbon(1, -14);
  const fabric = at(
    ...n,
    stroke(
      'M0 -13C' +
        A +
        ' ' +
        C +
        ' ' +
        L +
        'L' +
        ribbon(0.95, 1) +
        ' ' +
        ribbon(1.05, 15) +
        'C' +
        ribbon(0.68, 13) +
        ' ' +
        ribbon(0.33, 13) +
        ' 0 12Z',
      R,
      2.5,
    ) +
      p(
        'M0 5C' +
          ribbon(0.33, -14) +
          ' ' +
          ribbon(0.68, 11) +
          ' ' +
          ribbon(0.98, 9) +
          'Q' +
          ribbon(0.54, 29) +
          ' 0 5Z',
        '#aa1326',
      ),
  );
  const flare = flow * 0.8 + whip * 0.2;
  function flap(side) {
    const bend = (1 - side) * 0.5;
    const left = -48 - 110 * bend - (145 - 40 * bend) * flare;
    const bottom = 127 - 18 * flow - 271 * whip + bend * 62 + billow(0.7 + bend);
    const x = left + (1 - flow) * 125 * (1 - bend);
    const rot = (Math.atan2(-bottom, -x) * 180) / Math.PI;
    const len = Math.hypot(bottom, x);
    return at(
      ...h,
      at(
        0,
        0,
        stroke('M26 -34Q-127 -66 -221 -35L-195 -28 -236 3Q-132 -19 -53 21L22 24Z', F, 3) +
          p('M-196 -22Q-136 -31 -27 -1L15 10 -41 -16Z', M) +
          l('M-34 -34L-132 -37', B, 2),
        0,
        len / 224,
        1,
      ),
      rot,
    );
  }
  return fabric + flap(-1) + flap(1);
}
export function actor(o) {
  const { id, h, n, legs, arms, face, wind = 0, dir = 1, spin = 0, bare = false } = o;
  const white = id === 'iris',
    big = id === 'bull',
    scale = big ? 1.18 : white ? 0.94 : 1;
  const arm = (i) =>
    chain(arms[i].slice(0, 3), white ? 23 : big ? 37 : 28, white ? F : K, white ? M : D, true, arms[i][3]);
  const leg = (i) =>
    wind === 2 && i === 1
      ? kick()
      : chain(legs[i].slice(0, 3), white ? 30 : big ? 44 : 36, K, D, false, legs[i][3]);
  const stub =
    stroke('M0 0H63V10Q57 14 63 18V32H0Z', R, 2) +
    l('M5 5H57 M6 26H57 M44 6V25', F, 1.3) +
    p('M8 11H34V15H8Z M8 18H26V20H8Z', F) +
    e(52, 15, 4, 4, F);
  const f = o.f;
  const hand = arms[1][2],
    reach = arms[1][1];
  const grip = angle(sub(hand, reach));
  const carried = f < 17 || f >= 175;
  const ticket = !white
    ? ''
    : carried
      ? at(...hand, at(19, -10, stub, 0, 0.92), grip)
      : at(
          h[0] - 4,
          h[1] - 44,
          stub + p('M0 22H63V34H0Z', M) + l('M0 22H63', K, 3),
          angle(sub(n, h)) + 90,
          0.62,
        );
  const head = at(
    face[0],
    face[1],
    white ? woman((f > 49 && f < 80) || (f >= 145 && f < 152), f) : man(big, bare),
    face[2],
    (face[3] ?? dir) * scale,
    scale,
  );
  const neck = l('M' + n + 'L' + face.slice(0, 2), K, 55 * scale);
  const collar = at(
    ...n,
    stroke('M-34 -12L-17 -24 9 -14 28 -21 40 -9 29 16 -22 18 -40 3Z', R, 3) +
      p('M-35 -7L12 8 32 -5 27 9 -25 13Z', '#ac122d') +
      l('M-32 -11L-11 0 12 -2', '#ff7b55', 2),
    angle(sub(n, h)) + 90,
  );
  return (
    (white ? wardrobe(h, n, f) : '') +
    arm(0) +
    leg(0) +
    leg(1) +
    chest(h, n, big ? 83 : white ? 49 : 64, white, dir) +
    neck +
    head +
    (white ? collar : '') +
    ticket +
    arm(1)
  );
}
