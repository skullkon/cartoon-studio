// A postal robot catches a parcel from the overhead claw. Units are stage pixels.
// Both takes share the same drawing and keys. Only the acting parameters change.
const ink = '#16243d',
  cream = '#fff1bf',
  red = '#e94b31',
  gold = '#ffa827',
  teal = '#358489',
  mint = '#b6e2cc';
const group = (x, y, art, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${art}</g>`;
const box = (x, y, w, h, r, c, line = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${ink}" stroke-width="${line}"/>`;
const path = (d, c, q = 'none', w = 1) => `<path d="${d}" fill="${c}" stroke="${q}" stroke-width="${w}"/>`;
const line = (d, c, w) => path(d, 'none', c, w);
const circle = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const clamp = (x) => Math.max(0, Math.min(1, x));
function ease(t, a, b) {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
}
const sky =
  box(0, 0, 960, 540, 0, mint) +
  circle(733, 162, 117, cream) +
  repeat(7, (i) => box(17 + i * 152, 56 + ((i * 53) % 138), 107, 5, 3, cream)) +
  repeat(
    17,
    (i) =>
      box(i * 62, 202 + ((i * 39) % 99), 59, 200, 0, '#76b7ab') +
      box(i * 62 + 12, 190 + ((i * 39) % 99), 12, 24, 0, '#76b7ab'),
  ) +
  repeat(3, (i) =>
    group(
      i * 376,
      0,
      line('M52 356V129L111 356M58 162L254 76 41 110 0 157H55 M254 76V192', teal, 7) +
        box(239, 185, 29, 30, 3, teal),
    ),
  ) +
  box(0, 340, 960, 100, 0, teal) +
  repeat(18, (i) => box(i * 61, 355 + ((i * 17) % 60), 44, 3, 0, mint)) +
  box(0, 423, 960, 117, 0, ink) +
  box(0, 423, 960, 9, 0, cream) +
  box(0, 439, 960, 41, 0, '#306172') +
  repeat(19, (i) => path('M' + (i * 57 - 5) + ' 505h29l-15 17h-29Z', gold)) +
  box(0, 0, 960, 26, 0, ink) +
  repeat(18, (i) => box(i * 56, 7, 37, 8, 2, teal)) +
  line('M0 400H960M0 381H960', ink, 5) +
  repeat(11, (i) => box(17 + 97 * i, 377, 7, 48, 2, ink));
const parcel =
  box(-93, -93, 186, 90, 8, red, 6) +
  box(-88, -85, 176, 12, 2, gold) +
  box(-8, -94, 20, 90, 1, cream) +
  box(-79, -65, 56, 35, 3, cream) +
  line('M-76 -61l25 16 26 -16', red, 3) +
  path('M31 -29V-57H23L37 -73 51 -57H43V-29Z M56 -29V-57H48L62 -73 76 -57H68V-29Z', cream);
const beats = [
  [0, 'Подход'],
  [16, 'Отпустил'],
  [30, 'Контакт'],
  [34, 'Вес'],
  [42, 'Возврат'],
  [63, 'Баланс'],
  [83, 'Финал'],
];
export const scene = {
  title: 'Почта у моря',
  fps: 24,
  frames: 84,
  poses: beats.length,
  beats,
  takes: [
    { name: 'Проба', drift: 15, drop: 0, sag: 5, lag: -4 },
    { name: 'С опорой', drift: 0, drop: 1, sag: 36, lag: 0 },
  ],
  checks: [
    { kind: 'lock', a: 'boot', from: 0, to: 83, max: 0.1 },
    { kind: 'distance', a: 'parcel', b: 'tray', from: 30, to: 83, max: 0.1 },
    { kind: 'distance', a: 'parcel', b: 'tray', from: 29, min: 11 },
    { kind: 'y', a: 'tray', from: 0, to: 30, max: 266 },
    { kind: 'y', a: 'tray', from: 34, min: 294 },
    { kind: 'speed', a: 'tray', from: 63, to: 83, max: 0.5 },
  ],
  sample(f, { drift, drop, sag, lag }) {
    const t = clamp((f - 16) / 14),
      flight = drop ? t * t : t * t * (3 - 2 * t);
    const u = f - lag;
    const sink =
      sag * (ease(u, 30, 34) - 0.88 * ease(u, 34, 42) + 0.18 * ease(u, 42, 49) - 0.04 * ease(u, 49, 63));
    const x = 480 + drift * ease(f, 30, 36),
      y = 266 + sink;
    const cx = 480 - 190 * (1 - ease(f, 0, 16)),
      cy = f < 30 ? 151 + 115 * flight : y;
    const open = 40 * ease(f, 15, 19),
      cable = 55 - 70 * ease(f, 18, 33);
    const claw = group(
      cx,
      cable,
      line('M0 -90V10', ink, 9) +
        [-1, 1]
          .map((s) => group(s * (83 + open), 0, box(-15, -12, 30, 36, 7, ink) + box(-7, -6, 14, 20, 4, teal)))
          .join('') +
        box(-105, -17, 210, 25, 7, gold, 5) +
        repeat(5, (i) => box(i * 30 - 68, -10, 15, 11, 0, ink)),
    );
    const legs = [-1, 1]
      .map((s) => {
        const hip = [x + s * 48, y + 107],
          knee = [x + s * (82 + sink * 0.55), 415 + sink * 0.37],
          foot = [x + s * 70, 453];
        const d = 'M' + hip + 'L' + knee + ' ' + foot;
        return (
          line(d, ink, 29) +
          line(d, gold, 16) +
          circle(...knee, 19, ink) +
          circle(...knee, 11, cream) +
          group(...foot, box(-33, -9, 66, 23, 10, red, 5) + box(-37, 9, 74, 9, 3, ink))
        );
      })
      .join('');
    const eyes = [-1, 1]
      .map((s) =>
        group(
          s * 31,
          -1,
          box(-11, -15, 22, 32, 11, cream) +
            circle((cx - 480) * 0.038 + 4 * s * ease(f, 60, 78), -7 + 10 * ease(f, 27, 34), 7, ink) +
            box(-13, -17, 26, 2 + 28 * (ease(f, 29, 32) - ease(f, 33, 38)), 0, ink),
        ),
      )
      .join('');
    const body = group(
      x,
      y,
      box(-103, 44, 206, 50, 18, ink) +
        box(-83, 19, 166, 103, 23, gold, 5) +
        box(-71, 36, 142, 58, 18, ink) +
        group(0, 66, eyes) +
        box(-22, 102, 44, 7, 3, ink) +
        box(-132, 3, 264, 18, 6, teal, 6) +
        box(-102, 7, 204, 5, 2, mint) +
        group(
          88,
          56,
          line('M3 0L42 -19', ink, 5) + circle(42, -19, 10, red),
          0.5 * (y - 266) + 11 * Math.sin((f - 31) * 0.62) * Math.max(0, ease(f, 30, 35) - ease(f, 35, 55)),
        ),
    );
    const art = sky + legs + body + group(cx, cy, parcel) + claw;
    return {
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" stroke-linejoin="round">' +
        art +
        '</svg>',
      points: { boot: [x + 70, 471], parcel: [cx, cy], tray: [x, y] },
    };
  },
};
