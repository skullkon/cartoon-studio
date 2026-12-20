import { at, b, e, g, l } from '../schools/paint.mjs';
import { draw, wrap, swapArt, layersFor } from './draw.mjs';
import { pose } from './acting.mjs';
const ink = '#15263a',
  paper = '#fff9eb',
  rust = '#a6351a',
  sea = '#146e70';
const text = (x, y, s, size = 21, color = ink) =>
  `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-weight="bold" font-size="${size}" fill="${color}">${s}</text>`;
const stage = (title, sub, width, height, body) =>
  wrap(
    b(0, 0, width, height, paper) +
      text(24, 38, 'CARTOON STUDIO    /    ' + sub, 17, rust) +
      text(22, 87, title, 39) +
      body,
    width,
    height,
  );
const pin = (x, y) => e(x, y, 6, 6, '#ef4e48', paper, 2);
const names = {
  keeper: 'Фонарщик',
  postman: 'Лис-почтальон',
  rabbit: 'Заяц',
  plush: 'Текстильный лис',
  pup: 'Музыкант',
};
export function modelSheet(options) {
  const state = pose({ ...options, action: 'lift', motion: 'heavy', frame: 20 });
  const art = swapArt(state);
  const layers = layersFor(state);
  const { id, arms, root, shoulder, legs } = state;
  const crop = (anchor, x, y, body, marks, scale = 1) =>
    at(x, y, at(-anchor[0], -anchor[1], body + marks.map((v) => pin(...v)).join('')), 0, scale);
  const limb = (chain, name, x, y) =>
    crop(chain.start, x, y, layers[name], [chain.start, chain.joint, chain.end], 1.28);
  const large = at(24, 122, wrap(draw(state, 'scene'))) + at(682, 122, wrap(draw(state, 'rig')));
  const parts =
    b(1340, 122, 516, 440, '#f2e7cd') +
    text(1362, 157, 'ОПОРНЫЕ ТОЧКИ', 18, sea) +
    crop(root, 1493, 302, layers.coat + layers.scarf, [root, shoulder], 0.96) +
    limb(arms[1], 'nearSleeve', 1653, 239) +
    limb(legs[1], 'nearLeg', 1440, 390) +
    crop(legs[0].end, 1722, 445, layers.farFoot, [legs[0].end], 1.65) +
    text(1362, 538, 'Корпус, рукав, нога и стопа', 21);
  const hands = art.hands
    .map(
      (body, i) =>
        at(207 + i * 470, 737, body, 0, 2.4) +
        text(145 + i * 470, 815, ['Ладонь', 'Указание', 'Хват', 'Кулак'][i], 22),
    )
    .join('');
  const faces = art.faces
    .map(
      (body, i) =>
        at(196 + i * 370, 1091, body, 0, 1.22) +
        text(170 + i * 370, 1214, ['Покой', 'А', 'О', 'Э', 'М'][i], 24),
    )
    .join('');
  return stage(
    names[id] + '    /    Как устроен рисунок',
    'РИГ    /    ' + id.toUpperCase(),
    1880,
    1250,
    large +
      parts +
      text(25, 615, 'СМЕННЫЕ КИСТИ', 18, sea) +
      hands +
      l('M25 842 H1855', '#dacbac', 2) +
      text(25, 880, 'ФОРМЫ РТА', 18, sea) +
      faces,
  );
}
const timing = {
  flow: 'Плавно',
  cut: 'Перекладка',
  cel: 'На двойках',
  hose: 'Пружина',
  heavy: 'С весом',
};
export function board(options, kind = 'motion') {
  const { id, motion, action, view } = options;
  const rows = kind === 'cast' ? Object.keys(names) : kind === 'motion' ? Object.keys(timing) : [motion];
  const frames =
    action === 'lift'
      ? [6, 20, 26, 32, 38, 48]
      : action === 'walk'
        ? [0, 5, 12, 19, 24, 36]
        : [0, 10, 16, 24, 32, 44];
  const width = 2100,
    rowHeight = 276;
  const body = rows
    .map((r, j) => {
      const y = 114 + j * rowHeight;
      const label = kind === 'cast' ? names[r] : timing[r];
      return (
        text(24, y + 12, label + '    /    ' + r, 19, sea) +
        frames
          .map((frame, i) => {
            const x = 22 + i * 344;
            const state = pose({
              ...options,
              id: kind === 'cast' ? r : id,
              motion: kind === 'cast' ? motion : r,
              frame,
            });
            return (
              at(x, y + 24, wrap(draw(state, view)), 0, 0.52) +
              b(x + 8, y + 32, 41, 27, ink, 6) +
              text(x + 18, y + 52, String(frame).padStart(2, '0'), 16, paper)
            );
          })
          .join('')
      );
    })
    .join('');
  const title = { lift: 'Подъём фонаря', walk: 'Два шага', wave: 'Приветствие' }[action];
  return stage(
    title + '    /    ' + (kind === 'cast' ? 'Пять моделей' : names[id]),
    'КЛЮЧЕВЫЕ ПОЗЫ    /    24 КАДРА В СЕКУНДУ',
    width,
    129 + rowHeight * rows.length,
    body,
  );
}
