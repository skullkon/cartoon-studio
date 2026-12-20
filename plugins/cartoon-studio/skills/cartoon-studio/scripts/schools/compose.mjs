import { g, b, wash } from './paint.mjs';
import { moods, recipe, artist } from './catalog.mjs';

// A neutral stage allows borrowing a world without replacing its character design.
// Offset the planes for a static parallax test. Subject and prop stay on one plane.
export function plate({
  school,
  role = 'native',
  mood = 'notice',
  world = school,
  sign = school,
  shift = 0,
  fog = 0,
  y = 0,
  prefix = 'art',
  actor,
  landscape,
  prop,
}) {
  const info = recipe(school);
  if (role !== 'native' && !(role === 'fox' && info.fox))
    throw Error('Для этой школы нет такой роли. См. list');
  const m = Object.keys(moods).indexOf(mood);
  if (m < 0 || !Number.isInteger(shift) || Math.abs(shift) > 24 || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(prefix))
    throw Error('Проверь mood, shift и prefix');
  if (!Number.isInteger(y) || Math.abs(y) > 60 || !Number.isInteger(fog) || fog < 0 || fog > 85)
    throw Error('Проверь y и fog');
  const [far, mid, near] = (landscape ?? artist(world).world)(m);
  const character = (actor ?? artist(school).actor)(m, role);
  const event = (prop ?? artist(sign).sign)(m);
  const move = (depth, body) =>
    g('translate(' + Math.round(shift * depth) + ' 0)', body, 'data-depth="' + depth + '"');
  const image =
    move(0.1, far) +
    move(0.4, mid) +
    (fog ? wash(fog / 100, b(0, 0, 640, 440, '#fff6dd')) : '') +
    move(1, g('translate(0 ' + y + ')', character) + event) +
    move(1.6, near);
  const unique = image.replaceAll('id="', 'id="' + prefix + '_').replaceAll('url(#', 'url(#' + prefix + '_');
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="440" viewBox="0 0 640 440" overflow="hidden" stroke-linecap="round" stroke-linejoin="round">' +
    unique +
    '</svg>'
  );
}
