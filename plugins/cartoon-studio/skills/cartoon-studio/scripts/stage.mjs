import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { template } from './stage/assemble.mjs';
import { audit } from './stage/audit.mjs';
import { direct } from './stage/motion.mjs';
import { drawAt, sheet } from './stage/draw.mjs';
const [cmd, src, dest, opt] = process.argv.slice(2);
const json = (obj) => JSON.stringify(obj, null, 2) + '\n';
const write = (name, data) => fs.writeFileSync(name, data, { flag: 'wx' });
if (cmd === 'template') {
  write(dest, json({ school: src, layers: template(src) }));
} else if (cmd === 'build' || cmd === 'pose') {
  const brief = JSON.parse(fs.readFileSync(src, 'utf8'));
  const scene = direct(brief),
    report = audit(scene);
  if (cmd === 'pose') write(dest, drawAt(scene, Number(opt)));
  else {
    const board = (debug) =>
      sheet(scene.marks.map((frame) => ({ scene, frame, label: 'f ' + scene.poseAt(frame).t, debug })));
    const files = {
      'brief.json': json(scene.brief),
      'rig.json': json(scene.rig),
      'checks.json': json({
        ...report,
        marks: scene.marks,
        arrival: scene.arrival,
        contact: brief.cue === 'catch' ? scene.contact : undefined,
        last: scene.last,
      }),
      'sheet.svg': board(false),
      'rig.svg': board(true),
      'pose.svg': drawAt(scene, scene.marks.at(-1)),
    };
    fs.mkdirSync(dest);
    for (const [name, data] of Object.entries(files)) write(path.join(dest, name), data);
    const here = fileURLToPath(new URL('.', import.meta.url));
    for (const item of ['stage.mjs', 'stage', 'schools', 'rig/solve.mjs']) {
      fs.cpSync(path.join(here, item), path.join(dest, 'scripts', item), {
        recursive: true,
        filter: (f) => fs.statSync(f).isDirectory() || f.endsWith('.mjs'),
      });
    }
    console.log(dest, report);
  }
} else
  throw Error('template SCHOOL brief.json | build brief.json NEW_FOLDER | pose brief.json FILE.svg FRAME');
