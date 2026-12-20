import { mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { plate } from './schools/compose.mjs';
import { moods, schools, recipe } from './schools/catalog.mjs';

const help = `node schools.mjs list
node schools.mjs recipe <id>
node schools.mjs frame <id> <out.svg>
node schools.mjs strip <id> <out.svg>
node schools.mjs compare <id,id,...|all> <out.svg>
node schools.mjs take <id> <new-folder>
[--role=fox|native] [--mood=notice|shock|joy|doubt] [--world=<id>] [--sign=<id>] [--shift=-24..24] [--y=-60..60] [--fog=0..85]`;
function take(path, settings) {
  const ref = plate(settings);
  mkdirSync(dirname(path), { recursive: true });
  mkdirSync(path);
  cpSync(new URL('./schools/', import.meta.url), join(path, 'schools'), { recursive: true });
  writeFileSync(join(path, 'settings.json'), JSON.stringify(settings, null, 2) + '\n');
  writeFileSync(join(path, 'reference.svg'), ref);
  writeFileSync(
    join(path, 'sample.mjs'),
    `import {readFileSync,writeFileSync} from 'node:fs'
import {plate} from './schools/compose.mjs'
const settings=JSON.parse(readFileSync(new URL('./settings.json',import.meta.url),'utf8'))
// Replace any of actor, landscape and prop with your own drawing function.
const image=plate(settings)
writeFileSync(process.argv[2]||'proof.svg',image,{flag:'wx'})
`,
  );
}
function main([cmd, key, out, ...args]) {
  if (!cmd || cmd === '--help') return console.log(help);
  if (cmd === 'list')
    return console.table(schools.map(({ id, title, use, fox }) => ({ id, title, use, fox })));
  if (cmd === 'recipe') return console.log(JSON.stringify(recipe(key), null, 2));
  if (!out || !['take', 'frame', 'strip', 'compare'].includes(cmd)) throw Error(help);
  const opts = { role: 'native', mood: 'notice', shift: 0 };
  for (const arg of args) {
    const [, k, v] = /^--(role|world|sign|mood|shift|fog|y)=(.+)$/.exec(arg) || [];
    if (!k || (cmd === 'strip' && k === 'mood')) throw Error(help);
    opts[k] = ['shift', 'fog', 'y'].includes(k) ? Number(v) : v;
  }
  if (cmd === 'take') return take(out, { school: key, world: key, sign: key, ...opts });
  if (extname(out).toLowerCase() !== '.svg') throw Error(help);
  const ids =
    cmd !== 'compare'
      ? [key]
      : key === 'all'
        ? schools.filter((s) => opts.role !== 'fox' || s.fox).map((s) => s.id)
        : key.split(',');
  if (!ids.length || ids.length > schools.length) throw Error(help);
  const cells = ids.flatMap((school) =>
    (cmd === 'strip' ? Object.keys(moods) : [opts.mood]).map((mood) => ({ school, ...opts, mood })),
  );
  const cols = cmd === 'strip' ? 4 : Math.min(3, ids.length);
  const w = cols * 660 + 20,
    h = Math.ceil(cells.length / cols) * 520 + 20;
  const body = cells
    .map((item, i) => {
      const svg = plate({ ...item, prefix: 'sample' + i });
      if (cmd === 'frame') return svg;
      const x = (i % cols) * 660 + 20,
        y = Math.floor(i / cols) * 520 + 20;
      const { title, id } = recipe(item.school);
      return (
        svg.replace('<svg ', `<svg x="${x}" y="${y}" `) +
        `<text x="${x}" y="${y + 477}" font-size="24" font-weight="bold" fill="#192b3a">${title}   /   ${id}   ·   ${moods[item.mood]}</text>`
      );
    })
    .join('');
  const svg =
    cmd === 'frame'
      ? body
      : `<svg xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#fffaf0"/>${body}</svg>`;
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
