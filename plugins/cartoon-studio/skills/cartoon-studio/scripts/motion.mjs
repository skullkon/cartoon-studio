import fs from 'node:fs';
import path from 'node:path';
import { review } from './motion/audit.mjs';
import { player, sheet, errors } from './motion/output.mjs';
import { stage, withScene, episode, json, local } from './motion/project.mjs';
const [cmd, src, dest, ...flags] = process.argv.slice(2);
const help = `node scripts/motion.mjs
  init blank|box|ball|parcel|express NEW_DIR
  stage brief.json NEW_DIR
  review SCENE NEW_DIR [--play] [--focus=9] [--window=0:20] [--base=report.json]
                       [--all-takes] [--pick=0] [--beats] [--marks]
  episode SERIES 001-title SCENE [SCENE ...]
Кадры и дубли считаются с нуля. Папка результата должна быть новой.
--beats добавляет лист ключевых моментов. --marks отмечает ошибки на отдельном листе.
--all-takes проверяет все дубли. --pick выбирает дубль при условии, что он прошёл проверку.`;
const save = (name, data) => fs.writeFileSync(path.join(dest, name), data, { flag: 'wx' });
async function main() {
  if (!cmd || ['help', '--help', '-h'].includes(cmd)) return console.log(help);
  if (!src || !dest) throw Error(help);
  if (cmd === 'episode') return episode(src, dest, flags);
  if (fs.existsSync(dest)) throw Error('Папка уже существует: ' + dest);
  if (cmd === 'init' || cmd === 'stage') {
    if (flags.length) throw Error(help);
    if (cmd === 'init' && !['blank', 'box', 'parcel', 'express', 'ball'].includes(src)) throw Error(help);
    fs.mkdirSync(dest);
    if (cmd === 'init') fs.cpSync(local('../examples/motion/' + src), dest, { recursive: true });
    else stage(src, dest);
    return console.log(path.resolve(dest, 'scene.mjs'));
  }
  if (
    cmd !== 'review' ||
    flags.some((f) => !/^--(?:play|beats|marks|all-takes|pick=\d+|focus=\d+|window=\d+:\d+|base=.+)$/.test(f))
  )
    throw Error(help);
  const option = (k) => flags.find((f) => f.startsWith('--' + k + '='))?.slice(k.length + 3);
  const number = (k) => (option(k) === undefined ? undefined : Number(option(k)));
  const [start, end] = option('window')?.split(':').map(Number) ?? [];
  const base = option('base') ? JSON.parse(fs.readFileSync(option('base'), 'utf8')) : undefined;
  await withScene(src, (scene, entry) => {
    const report = review(scene, start, end, base, {
      all: flags.includes('--all-takes'),
      pick: number('pick'),
    });
    const focus = number('focus');
    const files = { 'report.json': json(report), 'poses.svg': sheet(scene, report, focus) };
    if (flags.includes('--beats')) files['beats.svg'] = sheet(scene, report, focus, 'beats');
    if (focus !== undefined) files['contact.svg'] = sheet(scene, report, focus, 'contact');
    if (flags.includes('--marks')) files['errors.svg'] = errors(scene, report);
    if (flags.includes('--play') && report.ok) files['play.html'] = player(entry, scene, report);
    fs.mkdirSync(dest);
    for (const [name, data] of Object.entries(files)) if (data) save(name, data);
    console.log(
      path.resolve(dest),
      report.ok ? 'ok · ' + report.runs[report.winner].name : 'Исправь сцену',
      report.runs.map((r) => ({
        name: r.name,
        errors: r.failures.length,
        extra: r.extra,
        poses: r.poses,
        peak: r.peakElements,
      })),
    );
    if (!report.ok) process.exitCode = 2;
  });
}
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
