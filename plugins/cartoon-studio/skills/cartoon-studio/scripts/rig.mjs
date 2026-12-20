import { mkdirSync, writeFileSync, cpSync, copyFileSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { cast } from './rig/cast.mjs';
import { pose, methods, actions } from './rig/acting.mjs';
import { frameSVG } from './rig/draw.mjs';
import { board, modelSheet } from './rig/boards.mjs';

const help = `node rig.mjs list
node rig.mjs build <model> <new-folder>
node rig.mjs frame|parts|strip|motion|cast <model> <out.svg>
[--action=lift|walk|wave] [--motion=heavy|flow|cut|cel|hose] [--frame=0..48] [--view=scene|rig|bones|bare]`;
function build(path, opts) {
  mkdirSync(dirname(path), { recursive: true });
  mkdirSync(path);
  cpSync(new URL('./rig/', import.meta.url), join(path, 'rig'), { recursive: true });
  mkdirSync(join(path, 'schools'));
  for (const name of ['paint', 'needle', 'coil', 'spool'])
    copyFileSync(
      new URL('./schools/' + name + '.mjs', import.meta.url),
      join(path, 'schools', name + '.mjs'),
    );
  writeFileSync(join(path, 'reference.svg'), frameSVG(opts));
  writeFileSync(join(path, 'parts.svg'), modelSheet(opts));
  writeFileSync(
    join(path, 'model.json'),
    JSON.stringify({ ...opts, edits: cast[opts.id], controls: {} }, null, 2) + '\n',
  );
  writeFileSync(
    join(path, 'sample.mjs'),
    `import {readFileSync,writeFileSync} from 'node:fs'
import {pose} from './rig/acting.mjs'
import {frameSVG} from './rig/draw.mjs'
const opts=JSON.parse(readFileSync(new URL('./model.json',import.meta.url),'utf8'))
if(process.argv[3]!==undefined)opts.frame=Number(process.argv[3])
const result=pose(opts)
if(result.error>0.01)throw Error('Цель за пределами досягаемости. Ошибка '+result.error.toFixed(2))
const custom={} // e.g. nearHand: (state,original)=>original
writeFileSync(process.argv[2]||'proof.svg',frameSVG({...opts,custom}),{flag:'wx'})
`,
  );
}
function main([cmd, id, out, ...args]) {
  if (cmd === 'list')
    return console.log({ models: Object.keys(cast), motions: Object.keys(methods), actions });
  if (!cmd || cmd === '--help') return console.log(help);
  if (!out || !['frame', 'parts', 'strip', 'motion', 'cast', 'build'].includes(cmd)) throw Error(help);
  const opts = { id, action: 'lift', motion: 'heavy', frame: 20, view: 'scene' };
  for (const a of args) {
    const [, key, v] = /^--(frame|motion|action|view)=(.+)$/.exec(a) || [];
    if (!key) throw Error(help);
    opts[key] = key === 'frame' ? Number(v) : v;
  }
  const svg = frameSVG(opts);
  if (cmd === 'build') build(out, opts);
  else {
    if (extname(out) !== '.svg') throw Error(help);
    const content = cmd === 'frame' ? svg : cmd === 'parts' ? modelSheet(opts) : board(opts, cmd);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, content, { flag: 'wx' });
  }
  console.log(out);
}
try {
  main(process.argv.slice(2));
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
