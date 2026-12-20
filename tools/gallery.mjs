// Rebuild the standalone players from the installed skill's own renderer.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { review } from '../plugins/cartoon-studio/skills/cartoon-studio/scripts/motion/audit.mjs';
import { player } from '../plugins/cartoon-studio/skills/cartoon-studio/scripts/motion/output.mjs';
const gallery = {
  box: [
    'Light as a Feather',
    ['Delivery', 'Lift', 'Contact', 'Slip', 'Weight', 'Handoff', 'Pause', 'Bow', 'All good'],
    ['Careful', 'Light as a Feather'],
  ],
  express: ['The Last Express', ['Platform', 'Dodge', 'Turn', 'Glance', 'Impact', 'Ticket'], ['Platform']],
  parcel: [
    'Harbor Mail',
    ['Approach', 'Release', 'Contact', 'Weight', 'Rebound', 'Balance', 'End'],
    ['First take', 'Planted'],
  ],
  ball: [
    'Heavy Ball',
    ['Start', 'Contact', 'Squash', 'Lift', 'Bounce', 'Landing', 'Settle', 'Rest'],
    ['Eased fall', 'Heavy ball'],
  ],
};
for (const [id, [title, beats, takes]] of Object.entries(gallery)) {
  const entry = new URL(
    '../plugins/cartoon-studio/skills/cartoon-studio/examples/motion/' + id + '/scene.mjs',
    import.meta.url,
  );
  const { scene } = await import(entry);
  const report = review(scene);
  if (!report.ok || beats.length !== scene.beats.length || takes.length !== scene.takes.length)
    throw Error(id);
  const html = player(fileURLToPath(entry), scene, report);
  const english = html
    .replace('lang="ru"', 'lang="en"')
    .replace('<title>' + scene.title + '</title>', '<title>' + title + '</title>')
    .replace(
      /import \{scene as s\} from ([^;]+);/,
      'import {scene as source} from $1;\nconst s={...source,title:' +
        JSON.stringify(title) +
        ',beats:source.beats.map(([f],i)=>[f,' +
        JSON.stringify(beats) +
        '[i]])};',
    )
    .replace('s.takes[i].name', JSON.stringify(takes) + '[i]')
    .replaceAll('Пуск', 'Play')
    .replaceAll('Пауза', 'Pause')
    .replaceAll('Выключить звук', 'Mute')
    .replaceAll('Звук', 'Sound')
    .replaceAll('Кадр', 'Frame')
    .replaceAll('Дубль', 'Take')
    .replaceAll('Скорость', 'Speed')
    .replaceAll('Вперёд', 'Next')
    .replaceAll('Назад', 'Previous')
    .replaceAll("' с'", "' s'");
  if (!english.includes('const s={...source,') || english.includes('s.takes[i].name'))
    throw Error('Player translation failed for ' + id);
  for (const [prefix, page] of [
    ['', html],
    ['en/', english],
  ]) {
    fs.writeFileSync(new URL('../docs/' + prefix + 'motion/' + id + '.html', import.meta.url), page);
  }
}
