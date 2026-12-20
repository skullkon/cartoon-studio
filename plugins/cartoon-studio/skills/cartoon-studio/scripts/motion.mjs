import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { review } from './motion/audit.mjs';
import { player, sheet } from './motion/output.mjs';
const [cmd, src, dest, ...flags] = process.argv.slice(2);
const save = (name, data) => fs.writeFileSync(path.join(dest, name), data, { flag: 'wx' });
const local = (rel) => fileURLToPath(new URL(rel, import.meta.url));
const json = (data) => JSON.stringify(data, null, 2) + '\n';
if (cmd === 'init' || cmd === 'stage') {
  if (flags.length) throw Error('Неожиданные параметры');
  if (cmd === 'init' && !['ball', 'parcel', 'express'].includes(src))
    throw Error('init ball|parcel | express');
  const brief = cmd === 'stage' ? JSON.parse(fs.readFileSync(src, 'utf8')) : null;
  fs.mkdirSync(dest);
  if (cmd === 'init') fs.cpSync(local('../examples/motion/' + src), dest, { recursive: true });
  else {
    for (const part of ['stage', 'schools', 'rig/solve.mjs'])
      fs.cpSync(local('./' + part), path.join(dest, part), {
        recursive: true,
        filter: (f) => fs.statSync(f).isDirectory() || (f.endsWith('.mjs') && !f.endsWith('check.mjs')),
      });
    save(
      'scene.mjs',
      fs.readFileSync(local('./motion/stage.txt'), 'utf8').replace('/*brief*/', () => json(brief)),
    );
  }
  console.log(path.resolve(dest, 'scene.mjs'));
} else if (cmd === 'review') {
  if (flags.some((f) => !/^--(?:play|focus=\d+|window=\d+:\d+|base=.+)$/.test(f)))
    throw Error('Проверь параметры review');
  const option = (k) => flags.find((f) => f.startsWith('--' + k + '='))?.slice(k.length + 3);
  const entry = path.resolve(src, 'scene.mjs');
  const { scene } = await import(pathToFileURL(entry));
  const [start, end] = option('window')?.split(':').map(Number) ?? [];
  const base = option('base') ? JSON.parse(fs.readFileSync(option('base'), 'utf8')) : undefined;
  const report = review(scene, start, end, base);
  const svg = sheet(scene, report, option('focus') === undefined ? undefined : Number(option('focus')));
  const html = flags.includes('--play') && report.ok ? player(entry, scene, report) : null;
  fs.mkdirSync(dest);
  save('report.json', json(report));
  save('poses.svg', svg);
  if (html) save('play.html', html);
  console.log(
    path.resolve(dest),
    report.ok ? 'ok · ' + report.runs.at(-1).name : 'Исправь сцену',
    report.runs.map((r) => ({
      name: r.name,
      errors: r.failures.length,
      extra: r.extra,
      poses: r.poses,
      peak: r.peakElements,
    })),
  );
  if (!report.ok) process.exitCode = 2;
} else
  throw Error(
    'init ball|parcel|express DIR | stage brief.json DIR | review DIR NEW_DIR [--play] [--window=0:20] [--focus=9] [--base=report.json]',
  );
