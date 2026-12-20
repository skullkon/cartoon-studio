import fs from 'node:fs';
import path from 'node:path';
const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const indices = (report) =>
  report.all || !report.ok ? report.runs.map((_, i) => i) : [...new Set([0, report.winner])];

// Keep drawings clean in the contact strip. Only the diagnostic copy gets pins.
function pins(sample, rule) {
  const at = sample.project ?? ((p) => p);
  const a = at(sample.points[rule.a]);
  const b = rule.kind === 'distance' ? at(sample.points[rule.b]) : null;
  const extent = sample.svg
    .match(/viewBox=["']([^"']+)["']/)?.[1]
    .split(/[ ,]+/)
    .map(Number);
  const u = (extent?.[2] || 640) / 400;
  const dot = ([x, y], r, c) =>
    `<circle cx="${x}" cy="${y}" r="${r * u}" fill="none" stroke="#101c29" stroke-width="${4 * u}"/><circle cx="${x}" cy="${y}" r="${r * u}" fill="none" stroke="${c}" stroke-width="${2 * u}"/>`;
  return (
    (b ? `<path d="M${a}L${b}" stroke="white" stroke-width="${u}"/>` + dot(b, 9, '#35ffee') : '') +
    dot(a, 5, '#ff4968')
  );
}

function board(s, rows, columns) {
  const cols = Math.min(columns, Math.max(...rows.map((row) => row.length)));
  const cells = [];
  let y = 8;
  for (const row of rows) {
    for (const [i, { index, f, highlight, label = '', rule }] of row.entries()) {
      const out = s.sample(f, s.takes[index]);
      const x = (i % cols) * 410 + 8,
        top = y + Math.floor(i / cols) * 276;
      const prefix = 'c' + cells.length + '_';
      let svg = out.svg.trim();
      if (rule) svg = svg.replace(/<\/svg>$/, () => pins(out, rule) + '</svg>');
      const mark = svg
        .replace(/^<svg\b([^>]*)>/, (_, attrs) => {
          if (!/\bviewBox=/.test(attrs)) throw Error('Для листа задай viewBox');
          const attr = attrs.replace(/\s(?:x|y|width|height|overflow)=("[^"]*"|'[^']*')/g, '');
          return `<svg ${attr} x="${x}" y="${top}" width="402" height="232" overflow="hidden">`;
        })
        .replace(/(\bid=["']|\bhref=["']#|url\(#)/g, '$1' + prefix);
      const text = escape(s.takes[index].name + ' · f ' + f + (label ? ' · ' + label : ''));
      cells.push(
        `${mark}<text x="${x + 4}" y="${top + 256}" font-family="Arial" font-size="16" fill="${highlight ? '#ffba61' : '#def4ee'}">${text}</text>`,
      );
    }
    y += Math.ceil(row.length / cols) * 276;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cols * 410 + 8}" height="${y}"><rect width="100%" height="100%" fill="#101c29"/>${cells.join('')}</svg>`;
}
export function sheet(s, report, focus, mode = 'poses') {
  const { start, end } = report.scope;
  const target =
    focus ?? report.runs[0].failures[0]?.frame ?? s.beats.find(([k]) => k > start && k < end)?.[0] ?? start;
  if (!Number.isInteger(target) || target < start || target > end) throw Error('focus вне интервала');
  const stride = Math.max(1, Math.round(s.fps / 12));
  const offsets = mode === 'contact' ? [-1, 0, 1] : [-3 * stride, -stride, -1, 0, 1, stride, 3 * stride];
  const frames =
    mode === 'beats'
      ? s.beats.filter(([f]) => f >= start && f <= end)
      : [...new Set(offsets.map((k) => Math.min(end, Math.max(start, target + k))))].map((f) => [f, '']);
  if (!frames.length) throw Error('В окне нет меток beats');
  return board(
    s,
    indices(report).map((index) =>
      frames.map(([f, label]) => ({
        index,
        f,
        label,
        highlight: mode === 'beats' ? index === report.winner : f === target,
      })),
    ),
    frames.length % 3 === 0 ? 3 : 4,
  );
}
export function errors(s, report) {
  const rows = report.runs
    .map(({ failures }, index) =>
      failures.map(({ frame: f, value, rule }) => {
        const pair = rule.kind === 'distance' ? rule.a + ' ↔ ' + rule.b : rule.kind + ' ' + rule.a;
        return { index, f, rule, highlight: true, label: pair + ' = ' + Number(value.toFixed(3)) };
      }),
    )
    .filter((row) => row.length);
  return rows.length ? board(s, rows, 3) : null;
}
// Each local module is embedded once. The browser resolves the graph offline, even from file://.
export function modules(entry, visit) {
  const root = path.dirname(entry),
    imports = {};
  function add(file) {
    const key = 'scene/' + path.relative(root, file).split(path.sep).join('/');
    if (Object.hasOwn(imports, key)) return key;
    imports[key] = '';
    visit?.(file, path.relative(root, file));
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
      JSON.stringify([report.winner ?? 0, report.scope.start, report.scope.end, indices(report)]),
    );
}
