import { recipe } from '../schools/catalog.mjs';
import { dist } from '../rig/solve.mjs';
// half-width, spine, leg, arm, face offset, face scale, sleeve width, floor, ink, coat, trim, lining
const cuts = {
  needle: [26, 68, 124, 98, 36, 0.78, 11, 378, '#142336', '#237075', '#e44726', '#ffebae'],
  spool: [49, 59, 80, 74, 47, 0.79, 27, 377, '#192f41', '#376366', '#cd4c42', '#ffedcd'],
  coil: [36, 63, 103, 91, 44, 0.85, 16, 368, '#262122', '#262122', '#d0422e', '#f6ead3'],
  bun: [57, 48, 59, 64, 69, 0.79, 31, 379, '#572d48', '#f75255', '#ffcc4b', '#fff7d9'],
  frost: [58, 73, 85, 81, 59, 0.8, 33, 373, '#172849', '#fff7e2', '#ef623b', '#87b8d0'],
  fault: [70, 95, 96, 116, 43, 0.82, 43, 376, '#231f21', '#e53f24', '#ffe5ad', '#a9261f'],
  grid: [43, 62, 81, 81, 59, 4, 24, 370, '#130f32', '#7350b3', '#ff4879', '#75fff0'],
  quill: [50, 65, 84, 86, 54, 0.67, 21, 375, '#172431', '#172431', '#ffca55', '#fff7dc'],
  kiln: [32, 81, 111, 97, 46, 0.83, 19, 369, '#302123', '#cd6439', '#ffcf80', '#872f27'],
  riot: [37, 54, 78, 78, 61, 0.75, 20, 379, '#201632', '#09b8bc', '#ff3753', '#ffcc31'],
};
export const sides = ['L', 'R'];
export const sub = ([x, y], [a, b]) => [x - a, y - b];
export const angle = ([x, y]) => (Math.atan2(y, x) * 180) / Math.PI;
const pairs = {
  upperArm: 'body',
  forearm: 'upperArm',
  hand: 'forearm',
  thigh: 'body',
  shin: 'thigh',
  foot: 'shin',
};
const parents = { body: null, head: 'body' };
for (const side of sides)
  for (const [part, parent] of Object.entries(pairs))
    parents[part + '.' + side] = parent === 'body' ? parent : parent + '.' + side;
export function template(school) {
  const [w, h, leg, arm, f, s, t] = cuts[school] ?? [];
  if (!w) throw Error('Для этой школы нет двуногой выкройки');
  const d = Math.min(9, t / 2),
    q = w * 0.48,
    k = Math.min(12, t * 0.52),
    a = arm * 0.52,
    l = leg * 0.51;
  const parts = [
    { name: 'body', box: [-w, -h - d, 2 * w, h + 2 * d] },
    { name: 'head', box: [-f, -h - 2 * f, 2 * f, 2 * f + d] },
  ];
  for (const side of sides) {
    const n = side === 'L' ? -1 : 1;
    function push(part, x, y, width, height) {
      parts.push({ name: part + '.' + side, box: [n === 1 ? x : -x - width, y, width, height] });
    }
    push('upperArm', w - 2 * d, -h - d, a + 2 * d, 2 * d);
    push('forearm', w + a - 2 * d, -h - d, arm - a + 2 * d, 2 * d);
    push('hand', w + arm - 2 * d, -h - k, 3 * k, 2 * k);
    push('thigh', q - d, -d, 2 * d, l + 2 * d);
    push('shin', q - d, l - d, 2 * d, leg - l + 2 * d);
    parts.push({ name: 'foot.' + side, box: [n * q - k, leg - d, 3 * k, k + d] });
  }
  return parts;
}
const finite = (a, len) =>
  Array.isArray(a) && a.length === len && a.every((v) => Number.isFinite(v) && Math.abs(v) < 10000);
function normalize(name) {
  const id = String(name)
    .toLowerCase()
    .replace(/[^a-z]/g, '')
    .replace(/^left(.+)$/, '$1l')
    .replace(/^right(.+)$/, '$1r')
    .replace(/left$/, 'l')
    .replace(/right$/, 'r')
    .replace(/^torso$/, 'body')
    .replace(/^lowerarm/, 'forearm')
    .replace(/^lowerleg/, 'shin')
    .replace(/^upperleg/, 'thigh');
  return Object.keys(parents).find((k) => k.toLowerCase().replace('.', '') === id);
}
function connect(part, parent, warnings) {
  if (part.pin) return part.pin;
  const joins = [0, 1].map((i) => {
    const start = Math.max(part.box[i], parent.box[i]),
      end = Math.min(...[part, parent].map((x) => x.box[i] + x.box[i + 2]));
    return [(start + end) / 2, Math.max(0, start - end)];
  });
  const gap = Math.hypot(...joins.map((j) => j[1]));
  if (gap > 16) throw Error(part.name + ' далеко от ' + parent.name + '. Укажи pin.');
  if (gap) warnings.push(part.name + ' зазор ' + gap.toFixed(2) + ', проверь крепление');
  return joins.map((j) => j[0]);
}
export function assemble({ school, role = 'native', layers }) {
  const r = recipe(school);
  if (role !== 'native' && !(role === 'fox' && r.fox)) throw Error('Нет этой роли в школе ' + school);
  const special = { reed: 'crane', gleam: 'jelly', quill: 'owl' }[school];
  if (special && role === 'native') {
    if (layers !== undefined) throw Error('Импорт слоёв поддерживают двуногие');
    return {
      kind: special,
      school,
      role,
      warnings: [],
      chains: {
        crane: ['foot > body > neck > bill', 'body > wing'],
        owl: ['claws > body > head', 'body > wings'],
        jelly: ['bell > 10 tendrils'],
      }[special],
    };
  }
  const [w, h, leg, arm, f, s, t, floor, ink, coat, trim, light] = cuts[school];
  const input = layers === undefined ? template(school) : layers,
    parts = {},
    warnings = [];
  if (!Array.isArray(input)) throw Error('layers должен быть массивом');
  for (const item of input) {
    const { name, box, pin, art } = item,
      key = normalize(name);
    if (!key || parts[key]) throw Error('Неизвестная или повторная часть ' + name);
    if (!finite(box, 4) || box[2] <= 0 || box[3] <= 0 || (pin !== undefined && !finite(pin, 2)))
      throw Error('Неверные box/pin ' + name);
    if (
      art !== undefined &&
      (!Array.isArray(art) ||
        !art.length ||
        art.some(
          (p) =>
            typeof p.d !== 'string' ||
            !/^\s*[Mm][MmZzLlHhVvCcSsQqTtAa0-9+.,eE\s-]+$/.test(p.d) ||
            typeof p.fill !== 'string' ||
            !/^#[0-9a-f]{6}$/i.test(p.fill),
        ))
    )
      throw Error('Нужны контуры d и цвет #rrggbb');
    parts[key] = { name: key, box, pin, art, parent: parents[key] };
  }
  for (const key in parents) if (!parts[key]) throw Error('Не хватает слоя ' + key);
  for (const key in parents)
    if (parents[key]) parts[key].pin = connect(parts[key], parts[parents[key]], warnings);
  const center = (key) => [0, 1].map((i) => (parts[key + '.L'].pin[i] + parts[key + '.R'].pin[i]) / 2);
  const root = parts.body.pin ?? center('thigh');
  parts.body.pin = root;
  const spine = dist(root, parts.head.pin);
  const limbs = sides.map((side) => {
    const p = (name) => parts[name + '.' + side].pin;
    const lengths = (names) => names.slice(1).map((name, i) => dist(p(names[i]), p(name)));
    const leg = lengths(['thigh', 'shin', 'foot']),
      arm = lengths(['upperArm', 'forearm', 'hand']);
    const [x, y, b, h] = parts['foot.' + side].box,
      sole = y + h - p('foot')[1];
    if (Math.min(spine, sole, ...leg, ...arm) < 2 || Math.max(...leg) > 2.4 * Math.min(...leg))
      throw Error('Проверь пропорции ' + side);
    return {
      side,
      hip: sub(p('thigh'), root),
      shoulder: sub(p('upperArm'), root),
      leg,
      arm,
      sole,
      heel: x - p('foot')[0],
      toe: x + b - p('foot')[0],
    };
  });
  const size = Math.min(...limbs.map((l) => l.leg[0] + l.leg[1]));
  return {
    kind: 'biped',
    school,
    role,
    parts,
    root,
    spine,
    neck: sub(parts.head.pin, root),
    limbs,
    size,
    warnings,
    style: { w: parts.body.box[2] / 2, f, s, t, floor, ink, coat, trim, light },
  };
}
