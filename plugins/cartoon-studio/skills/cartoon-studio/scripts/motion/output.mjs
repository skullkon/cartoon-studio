import fs from 'node:fs';
import path from 'node:path';
const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
export function sheet(s, report, focus) {
  const { start, end } = report.scope;
  const target =
    focus ?? report.runs[0].failures[0]?.frame ?? s.beats.find(([k]) => k > start && k < end)?.[0] ?? start;
  if (!Number.isInteger(target) || target < start || target > end) throw Error('focus вне интервала');
  const which = [...new Set([0, report.winner ?? 0])],
    stride = Math.max(1, Math.round(s.fps / 12));
  const frames = [
    ...new Set(
      [-3 * stride, -stride, -1, 0, 1, stride, 3 * stride].map((k) =>
        Math.min(end, Math.max(start, target + k)),
      ),
    ),
  ];
  const cols = Math.min(4, frames.length),
    rows = Math.ceil(frames.length / cols);
  const cells = [];
  for (const [row, index] of which.entries())
    for (const [i, f] of frames.entries()) {
      const { svg } = s.sample(f, s.takes[index]);
      const x = (i % cols) * 410 + 8,
        y = (row * rows + Math.floor(i / cols)) * 276 + 8;
      const prefix = 'c' + cells.length + '_';
      const mark = svg
        .trim()
        .replace(/^<svg\b([^>]*)>/, (_, attrs) => {
          if (!/\bviewBox=/.test(attrs)) throw Error('Для листа задай viewBox');
          return (
            '<svg ' +
            attrs.replace(/\s(?:x|y|width|height|overflow)=("[^"]*"|'[^']*')/g, '') +
            ' x="' +
            x +
            '" y="' +
            y +
            '" width="402" height="232" overflow="hidden">'
          );
        })
        .replace(/(\bid=["']|\bhref=["']#|url\(#)/g, '$1' + prefix);
      cells.push(
        `${mark}<text x="${x + 4}" y="${y + 256}" font-family="Arial" font-size="16" fill="${f === target ? '#ffba61' : '#def4ee'}">${escape(s.takes[index].name)} · f ${f}</text>`,
      );
    }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cols * 410 + 8}" height="${rows * which.length * 276 + 8}"><rect width="100%" height="100%" fill="#101c29"/>${cells.join('')}</svg>`;
}
// Each local module is embedded once. The browser resolves the graph offline, even from file://.
function modules(entry) {
  const root = path.dirname(entry),
    imports = {};
  function add(file) {
    const key = 'scene/' + path.relative(root, file).split(path.sep).join('/');
    if (Object.hasOwn(imports, key)) return key;
    imports[key] = '';
    const src = fs
      .readFileSync(file, 'utf8')
      .replace(/(\bfrom\s*|\bimport\s*)(['"])(\.{1,2}\/[^'"]+\.mjs)\2/g, (_, before, q, rel) => {
        const dep = fs.realpathSync(path.resolve(path.dirname(file), rel));
        if (!dep.startsWith(root + path.sep)) throw Error('Перенеси модуль в проект ' + rel);
        return before + q + add(dep) + q;
      });
    imports[key] = 'data:text/javascript;base64,' + Buffer.from(src).toString('base64');
    return key;
  }
  const main = add(entry);
  return { main, imports };
}
export function player(entry, s, report) {
  const { main, imports } = modules(fs.realpathSync(entry));
  const html = fs.readFileSync(new URL('./player.html', import.meta.url), 'utf8');
  return html
    .replace('<!--title-->', () => escape(s.title))
    .replace('/*modules*/', () => JSON.stringify({ imports }).replaceAll('<', '\\u003c'))
    .replace('/*entry*/', () => JSON.stringify(main).replaceAll('<', '\\u003c'))
    .replace('/*settings*/', () =>
      JSON.stringify([report.winner ?? 0, report.scope.start, report.scope.end]),
    );
}
