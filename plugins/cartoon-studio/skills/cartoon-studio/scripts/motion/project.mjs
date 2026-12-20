import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { modules } from './output.mjs';
import { review } from './audit.mjs';

export const local = (rel) => fileURLToPath(new URL('../' + rel, import.meta.url));
export const json = (data) => JSON.stringify(data, null, 2) + '\n';

export function stage(input, dest) {
  const file = fs.statSync(input).isDirectory() ? path.join(input, 'brief.json') : input;
  const brief = JSON.parse(fs.readFileSync(file, 'utf8'));
  const saved = path.join(path.dirname(file), 'scripts');
  const source = fs.existsSync(path.join(saved, 'stage')) ? saved : local('./');
  if (source !== saved && fs.existsSync(path.join(path.dirname(file), 'rig.json')))
    throw Error('Нет локального кода рига. Восстанови папку scripts рядом с brief.json.');
  for (const part of ['stage', 'schools', 'rig/solve.mjs']) {
    fs.cpSync(path.join(source, part), path.join(dest, part), {
      recursive: true,
      filter: (f) => fs.statSync(f).isDirectory() || (f.endsWith('.mjs') && !f.endsWith('check.mjs')),
    });
  }
  const template = fs.readFileSync(local('motion/stage.txt'), 'utf8');
  fs.writeFileSync(
    path.join(dest, 'scene.mjs'),
    template.replace('/*brief*/', () => json(brief)),
    { flag: 'wx' },
  );
}

// Load the actual working scene, including edits made in a stage build.
export async function withScene(src, fn) {
  let tmp;
  try {
    let entry = path.resolve(src, 'scene.mjs');
    if (!fs.existsSync(entry)) {
      if (!fs.existsSync(path.join(src, 'brief.json')))
        throw Error('Нужен scene.mjs или каталог сборки с brief.json');
      tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-review-'));
      stage(src, tmp);
      entry = path.join(tmp, 'scene.mjs');
    }
    entry = fs.realpathSync(entry);
    const { scene } = await import(pathToFileURL(entry));
    return await fn(scene, entry, Boolean(tmp));
  } finally {
    if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
  }
}

// Snapshot only modules that are actually used. Do not copy frame arrays or depend on the skill at playback.
export async function episode(series, slug, sources) {
  if (!sources.length) throw Error('Укажи папки сцен в порядке планов');
  const shots = [],
    clips = [],
    files = new Map(),
    shared = new Map(),
    entries = [];
  let seconds = 0;
  for (const [i, src] of sources.entries()) {
    await withScene(src, (scene, entry, isStage) => {
      const report = review(scene);
      if (!report.ok) throw Error('Сначала исправь сцену ' + src);
      const from = Math.round(seconds * 30);
      seconds += scene.frames / scene.fps;
      const until = Math.round(seconds * 30);
      if (until <= from) throw Error('Слишком короткий план');
      shots.push([from, scene.title]);
      clips.push({ from, until, take: report.winner, fps: scene.fps, frames: scene.frames });
      // Stage builds with byte-identical drawings share a single copy per episode.
      const deps = new Map();
      modules(entry, (f, rel) => deps.set(rel, fs.readFileSync(f, 'utf8')));
      const main = deps.get('scene.mjs');
      deps.delete('scene.mjs');
      const key = isStage ? JSON.stringify([...deps]) : null;
      const folder = shared.get(key) ?? 'shot' + i;
      if (!shared.has(key)) {
        for (const [rel, text] of deps) files.set(path.join(folder, rel), text);
        if (isStage) shared.set(key, folder);
      }
      const name = folder + '/' + (isStage ? 'stage-' + i + '.mjs' : 'scene.mjs');
      entries.push(name);
      files.set(name, main);
    });
  }
  // studio.mjs validates the slug and refuses existing episodes.
  execFileSync(process.execPath, [local('studio.mjs'), 'episode', series, slug], { stdio: 'inherit' });
  const folder = path.resolve(series, 'episodes', slug);
  const save = (file, data) => fs.writeFileSync(path.join(folder, file), data);
  for (const [name, data] of files) {
    const file = path.join('src', 'motion', name);
    fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
    save(file, data);
  }
  const imports = clips
    .map((_, i) => 'import { scene as shot' + i + " } from './" + entries[i] + "';")
    .join('\n');
  const list = clips.map((_, i) => 'shot' + i).join(',');
  save(
    'src/motion/play.mjs',
    imports +
      '\nconst scenes=[' +
      list +
      '];\nconst clips=' +
      json(clips) +
      `
export function picture(frame){
 const i=clips.findIndex(c=>frame>=c.from && frame<c.until);
 const c=clips[i],s=scenes[i];
 const f=Math.min(c.frames-1,Math.round((frame-c.from)*c.fps/30));
 return s.sample(f,s.takes[c.take]).svg;
}
`,
  );
  save('src/motion/play.d.mts', 'export function picture(frame:number): string;\n');
  save(
    'src/Scene.tsx',
    `import React from "react";
import {Frame} from "./timing";
import {picture} from "./motion/play.mjs";
export const Scene = ({f,w,h}:Frame) => {
 const svg=picture(f).replace(/^\\s*<svg\\b([^>]*)>/,(_,attrs:string)=>
    '<svg '+attrs.replace(/\\s(?:width|height)=("[^"]*"|'[^']*')/g,'')+' width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet">');
 return <g dangerouslySetInnerHTML={{__html:svg}} />;
};
`,
  );
  const story = JSON.parse(fs.readFileSync(path.join(folder, 'story.json'), 'utf8'));
  save('story.json', json({ ...story, frames: clips.at(-1).until, shots }));
  execFileSync(process.execPath, ['mix.mjs'], { cwd: folder, stdio: 'inherit' });
}
