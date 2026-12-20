import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { local, withScene } from './project.mjs';
import { review } from './audit.mjs';
import { errors, sheet } from './output.mjs';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-test-'));
const read = (name) => fs.readFileSync(path.join(tmp, name), 'utf8');
const run = (tool, ...args) => execFileSync(process.execPath, [local(tool + '.mjs'), ...args], { cwd: tmp });
try {
  run('motion', '--help');
  run('motion', 'init', 'blank', 'trial');
  await withScene(path.join(tmp, 'trial'), (s) => {
    const second = { ...s.takes[0], name: 'B' };
    const scene = { ...s, takes: [...s.takes, second] };
    assert.equal(review(scene).runs.length, 1);
    const all = review(scene, undefined, undefined, undefined, { all: true });
    assert.equal(all.winner, 0);
    assert.ok(sheet(scene, all, 12, 'beats').includes('B · f 12'));
    assert.equal(review({ ...scene, preferred: 1 }).winner, 1);
    assert.equal(review({ ...scene, preferred: 1 }, 0, 23, undefined, { pick: 0 }).winner, 0);
    assert.throws(() => review({ ...scene, preferred: 2 }));
    const broken = { ...scene, checks: [{ kind: 'distance', a: 'edge', b: 'floor', from: 11, max: 0 }] };
    const failed = review(broken);
    assert.equal(failed.ok, false);
    assert.equal(failed.runs.length, 2);
    assert.ok(errors(broken, failed).includes('B · f 11'));
    assert.ok(errors(broken, failed).includes('edge ↔ floor'));
    assert.equal(errors(scene, all), null);
    const costly = { ...scene, preferred: 1, takes: [s.takes[0], { ...second, poses: 4 }] };
    assert.equal(review(costly).ok, false);
  });
  run('stage', 'build', local('../examples/stage/quiet.json'), 'local');
  const draw = 'local/scripts/stage/draw.mjs';
  const edit = read(draw).replace('#ffb523', '#6e23ab');
  assert.notEqual(edit, read(draw));
  fs.writeFileSync(path.join(tmp, draw), edit);
  run('motion', 'review', 'local', 'review', '--focus=109', '--play', '--beats');
  assert.ok(read('review/contact.svg').includes('#6e23ab'));
  run('motion', 'stage', 'local/brief.json', 'copy');
  assert.equal(read('copy/stage/draw.mjs'), edit);
  run('studio', 'init', 'series');
  run('motion', 'episode', 'series', '001-test', 'local', 'trial', 'local');
  const dir = 'series/episodes/001-test/';
  const story = JSON.parse(read(dir + 'story.json'));
  assert.equal(story.shots[1][0], Math.round((127 * 30) / 24));
  assert.equal(story.frames, Math.round(((127 + 24 + 127) * 30) / 24));
  assert.ok(fs.existsSync(path.join(tmp, dir, 'src/motion/shot0/stage-2.mjs')));
  assert.ok(!fs.existsSync(path.join(tmp, dir, 'src/motion/shot2')));
  const { picture } = await import(pathToFileURL(path.join(tmp, dir, 'src/motion/play.mjs')));
  for (const [i, name] of ['local', 'trial', 'local'].entries())
    await withScene(path.join(tmp, name), (s) => {
      const start = story.shots[i][0];
      for (const [f] of s.beats) {
        const at = Math.min(story.frames - 1, start + Math.round((f * 30) / s.fps));
        assert.equal(picture(at), s.sample(f, s.takes[0]).svg);
      }
    });
  console.log('Working edits, take selection, error pins and episode timing OK');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
