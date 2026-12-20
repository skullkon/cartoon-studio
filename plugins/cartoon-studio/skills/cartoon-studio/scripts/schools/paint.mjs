// Local coordinates are 640 × 440. Helpers return isolated, static vector marks.
export const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const g = (t, body, attrs = '') => `<g transform="${t}" ${attrs}>${body}</g>`;
export const at = (x, y, body, r = 0, s = 1, sy = s) =>
  g(`translate(${x} ${y}) rotate(${r}) scale(${s} ${sy})`, body);
export const wash = (a, body) => g('', body, `opacity="${a}"`);
const style = (c, q = 'none', w = 1) => `fill="${c}" stroke="${q}" stroke-width="${w}"`;
export const p = (d, c, q, w) => `<path d="${d}" ${style(c, q, w)}/>`;
export const l = (d, q, w = 2, dash = '') =>
  `<path d="${d}" ${style('none', q, w)} stroke-dasharray="${dash || 'none'}"/>`;
export const e = (x, y, a, b, c, q, w) =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${style(c, q, w)}/>`;
export const b = (x, y, a, h, c, r = 0, q, w) =>
  `<rect x="${x}" y="${y}" width="${a}" height="${h}" rx="${r}" ${style(c, q, w)}/>`;
export const ray = (x, y, r, c, n = 4, k = 0.26, stroke, weight) =>
  p(
    'M' +
      Array.from({ length: n * 2 }, (_, i) => {
        const a = (i * Math.PI) / n,
          t = r * (i % 2 ? k : 1);
        return [x + Math.sin(a) * t, y - Math.cos(a) * t].join(' ');
      }).join('L') +
      'Z',
    c,
    stroke,
    weight,
  );
export const rand = (i) => {
  const x = Math.sin((i + 12) * 91.73) * 48311;
  return x - Math.floor(x);
};
export const spark = (n, c) =>
  rep(n, (i) => ray(rand(i) * 680 - 20, rand(111 + i) * 370, rand(i + 213) * 6 + 1, c));
export function gradient(id, colors, radial = false) {
  const kind = radial ? 'radialGradient' : 'linearGradient';
  return (
    `<${kind} id="${id}" ${radial ? '' : 'x2="0" y2="1"'}>` +
    colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('') +
    `</${kind}>`
  );
}
export const glow = (x, y, r, c) =>
  rep(7, (i) => wash(0.088, e(x, y, r * (1 - i * 0.125), r * (1 - i * 0.125), c)));
export const pick = (m, ...v) => v[m];
