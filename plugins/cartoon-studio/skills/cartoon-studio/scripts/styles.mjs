import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { styles, lookup } from './looks/catalog.mjs';
import { frameSVG } from './looks/index.mjs';
import { acting, cameras } from './looks/motion.mjs';

const help = `node styles.mjs list
node styles.mjs recipe <style>
node styles.mjs take <style> <new-folder>
node styles.mjs frame <style> <out.svg> [--frame=30]
node styles.mjs strip <style> <out.svg>
node styles.mjs compare <style,style,style> <out.svg> [--frame=30]
node styles.mjs sheet <2D|2.5D|all> <out.svg> [--frame=30]
[--motion=${Object.keys(acting).join('|')}] [--camera=${Object.keys(cameras).join('|')}] [--seed=5]`;
function main([cmd, key, out, ...args]) {
  if (!cmd || cmd === '--help') return console.log(help);
  if (cmd === 'list')
    return console.table(
      styles.map(({ id, title, space, motion, camera }) => ({ id, title, space, motion, camera })),
    );
  if (cmd === 'recipe') return console.log(JSON.stringify(lookup(key), null, 2));
  if (
    !out ||
    (cmd !== 'take' &&
      (extname(out).toLowerCase() !== '.svg' || !['frame', 'strip', 'sheet', 'compare'].includes(cmd)))
  )
    throw Error(help);
  const opts = {};
  for (const arg of args) {
    const match = /^--(frame|motion|camera|seed)=(.+)$/.exec(arg);
    if (!match || (cmd === 'strip' && match[1] === 'frame')) throw Error(help);
    const [, k, v] = match;
    opts[k] = ['seed', 'frame'].includes(k) ? Number(v) : v;
  }
  if (cmd === 'take') {
    const { motion, camera } = lookup(key);
    const settings = { style: key, motion, camera, frame: 30, seed: 5, ...opts };
    const reference = frameSVG(settings);
    mkdirSync(dirname(out), { recursive: true });
    mkdirSync(out);
    cpSync(new URL('./looks/', import.meta.url), join(out, 'looks'), { recursive: true });
    writeFileSync(join(out, 'look.json'), JSON.stringify(settings, null, 2) + '\n');
    writeFileSync(join(out, 'reference.svg'), reference);
    writeFileSync(
      join(out, 'sample.mjs'),
      `import { readFileSync, writeFileSync } from 'node:fs';
import { frameSVG } from './looks/index.mjs';
const settings = JSON.parse(readFileSync(new URL('./look.json',import.meta.url),'utf8'));
// Pass your own actor or scene here to keep the reference drawing intact.
const svg = frameSVG(settings);
writeFileSync(process.argv[2] || 'sample.svg', svg, {flag: 'wx'});
`,
    );
    return console.log(out);
  }
  const ids =
    cmd === 'sheet'
      ? styles.filter((s) => key === 'all' || s.space === key).map((s) => s.id)
      : cmd === 'compare'
        ? key.split(',')
        : [key];
  if (!ids.length || ids.length > 24) throw Error(help);
  const cells = ids.flatMap((id) =>
    (cmd === 'strip' ? [0, 12, 24, 30, 48] : [opts.frame ?? 30]).map((frame) => ({ style: id, frame })),
  );
  const cols = Math.min(cmd === 'strip' ? 5 : 4, cells.length);
  const images = cells
    .map(({ style, frame }, i) => {
      const s = lookup(style);
      const svg = frameSVG({ ...opts, style, frame, prefix: 'tile' + i + '_' });
      if (cmd === 'frame') return svg;
      const x = 20 + (i % cols) * 620,
        y = 20 + Math.floor(i / cols) * 480;
      const label = s.id + '   /   ' + s.title + '   ·   ' + frame;
      return (
        svg.replace('<svg ', `<svg x="${x}" y="${y}" `) +
        `<text x="${x}" y="${y + 429}" fill="#152744" font-size="21" font-weight="bold">${label}</text><text x="${x}" y="${y + 452}" font-size="16" fill="#43556b">${opts.motion ?? s.motion}    /    ${opts.camera ?? s.camera}</text>`
      );
    })
    .join('');
  const width = cols * 620 + 20,
    height = Math.ceil(cells.length / cols) * 480 + 12;
  const svg =
    cmd === 'frame'
      ? images
      : `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Arial,sans-serif"><rect width="100%" height="100%" fill="#fffaf0"/>${images}</svg>`;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, svg, { flag: 'wx' });
  console.log(out);
}
try {
  main(process.argv.slice(2));
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
