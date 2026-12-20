// SVG primitives. Each drawing owns its own defs, with stable ids on a sheet.
export const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const group = (t, body, attrs = '') => `<g transform="${t}" ${attrs}>${body}</g>`;
export function drawing(style, prefix, seed = 5) {
  const { id, shape, colors } = style;
  const [sky, sun, far, near, ink, fur, bib, coat, red, white] = colors;
  const is = (...ids) => ids.includes(id);
  const url = (name) => 'url(#' + prefix + name + ')';
  const grad = (name, a, b) =>
    `<linearGradient id="${prefix + name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const fx = (name, body) =>
    `<pattern id="${prefix + name}" width="12" height="12" patternUnits="userSpaceOnUse">${body}</pattern>`;
  const width =
    {
      pop: 5,
      glass: 5,
      chalk: 3,
      hose: 4,
      cel: 2,
      rush: 3,
      crayon: 3,
      line: 2,
      pen: 2.2,
      folk: 2,
      tunnel: 3,
      stage: 3,
      snow: 2,
      lantern: 2,
    }[id] || 0;
  const pen = (color, w, op = 1) =>
    `fill="${color}" stroke="${w ? ink : 'none'}" stroke-width="${w}" opacity="${op}"`;
  function shapeTag(tag, coords, color, w = width, op = 1) {
    const geo = '<' + tag + ' ' + coords + ' ';
    let svg = geo + pen(color, w, op) + '/>';
    if (op < 1 || color === 'none' || color === ink || color === white || color.startsWith('url')) return svg;
    if (is('pop', 'rush', 'riso', 'lino', 'crayon', 'chalk', 'wash'))
      svg += geo + pen(url('texture'), 0) + '/>';
    if (is('chalk', 'crayon')) svg += geo + pen('none', 1.4, 0.65) + ' transform="translate(-2 2)"/>';
    if (is('riso') && [fur, red, coat].includes(color))
      svg += geo + pen('none', 4, 0.68) + ' transform="translate(4 -2)"/>';
    return svg;
  }
  const path = (d, c, w, op) => shapeTag('path', 'd="' + d + '"', c, w, op);
  const oval = (x, y, a, b, c, w, op) =>
    shapeTag('ellipse', `cx="${x}" cy="${y}" rx="${a}" ry="${b}"`, c, w, op);
  const box = (x, y, a, b, c, w, op) =>
    shapeTag('rect', `x="${x}" y="${y}" width="${a}" height="${b}"`, c, w, op);
  const line = (d, c = ink, w = 2, op = 1) =>
    `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" opacity="${op}"/>`;
  const at = (x, y, body, r = 0, s = 1) => group(`translate(${x} ${y}) rotate(${r}) scale(${s})`, body);
  const rand = (i) => {
    const v = Math.sin(23.531 * (seed + i)) * 8143;
    return v - Math.floor(v);
  };
  const star = (x, y, r, c) => at(x, y, path('M0 -10 L2 -2 9 0 2 2 0 10 -2 2 -9 0 -2 -2Z', c, 0), 0, r / 10);
  const texture = is('pop', 'rush', 'riso')
    ? oval(3, 3, 1.7, 1.7, ink, 0, 0.4) + oval(9, 9, 1.7, 1.7, ink, 0, 0.4)
    : line(
        'M-3 10 L9 -2 M3 16 L15 4',
        is('wash') ? ink : white,
        is('lino') ? 1.4 : 2,
        is('wash') ? 0.09 : 0.35,
      );
  const defs =
    grad('sky', sky, is('lantern', 'snow', 'stage', 'alpine') ? far : white) +
    grad('light', sun, sky) +
    fx('texture', texture);
  return {
    id,
    shape,
    colors,
    sky,
    sun,
    far,
    near,
    ink,
    fur,
    bib,
    coat,
    red,
    white,
    is,
    width,
    path,
    oval,
    box,
    line,
    at,
    star,
    rand,
    defs,
    url,
  };
}
