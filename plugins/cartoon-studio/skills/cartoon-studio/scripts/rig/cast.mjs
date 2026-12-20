// Dimensions in a 640 × 440 frame. These are starting proportions, not scaled copies.
const long = {
  school: 'needle',
  role: 'native',
  hipY: 271,
  spine: 73,
  shoulder: 22,
  pelvis: 13,
  arm: [82, 79],
  leg: [60, 58],
  headOffset: [9, -47],
  headScale: 0.86,
  armWidth: 15,
  legWidth: 14,
  handScale: 0.79,
  ink: '#18263c',
  coat: '#214963',
  trim: '#f45434',
  hand: '#f7b564',
  paper: '#ffebae',
};
const soft = {
  school: 'spool',
  role: 'native',
  hipY: 303,
  spine: 58,
  shoulder: 43,
  pelvis: 27,
  arm: [68, 64],
  leg: [47, 45],
  headOffset: [0, -66],
  headScale: 0.82,
  armWidth: 34,
  legWidth: 30,
  handScale: 0.94,
  ink: '#202d42',
  coat: '#be3c42',
  trim: '#ffb440',
  hand: '#ffedcd',
  paper: '#ffedcd',
};
const dog = {
  school: 'coil',
  role: 'native',
  hipY: 291,
  spine: 64,
  shoulder: 32,
  pelvis: 21,
  arm: [79, 74],
  leg: [50, 49],
  headOffset: [2, -48],
  headScale: 0.85,
  armWidth: 19,
  legWidth: 19,
  handScale: 1.04,
  ink: '#262122',
  coat: '#262122',
  trim: '#d0422e',
  hand: '#fff4dc',
  paper: '#fff4dc',
};
export const cast = {
  keeper: long,
  postman: { ...long, role: 'fox', headScale: 0.98, hand: '#f97339' },
  rabbit: soft,
  plush: { ...soft, role: 'fox', coat: '#397b79', trim: '#dc463f' },
  pup: dog,
};
export function model(id, edits = {}) {
  if (!Object.hasOwn(cast, id)) throw Error('Неизвестная модель');
  const spec = { ...cast[id], ...edits };
  for (const [key, value] of Object.entries(spec)) {
    if (!Object.hasOwn(cast[id], key)) throw Error('Неизвестный параметр ' + key);
    if (['school', 'role'].includes(key)) {
      if (value !== cast[id][key]) throw Error('Для смены головы выбери другую модель');
      continue;
    }
    if (['arm', 'leg', 'headOffset'].includes(key)) {
      if (
        !Array.isArray(value) ||
        value.length !== 2 ||
        !value.every((v) => Number.isFinite(v) && Math.abs(v) < 500 && (v > 0 || key === 'headOffset'))
      )
        throw Error(key);
    } else if (['ink', 'hand', 'coat', 'trim', 'paper'].includes(key)) {
      if (!/^#[a-fA-F0-9]{6}$/.test(value)) throw Error(key);
    } else if (!Number.isFinite(value) || value <= 0 || value > 500) throw Error(key);
  }
  return spec;
}
