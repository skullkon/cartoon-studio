import { add, rotate } from './src/solve.mjs';
import { still } from './src/movie.mjs';
import { sample, fps, total, keys, poseCount, camera } from './src/motion.mjs';
import { foley } from './src/sound.mjs';
const contacts = [
  ['irisR', 0, 38],
  ['irisL', 38, 50],
  ['irisR', 58, 75],
  ['irisL', 75, 86],
  ['irisR', 145, 221],
  ['irisL', 151, 221],
  ['hatL', 0, 41],
  ['hatR', 61, 71],
  ['bullFoot', 45, 80],
  ['backPalm', 164, 221],
  ['frontPalm', 164, 221],
];
export const scene = {
  title: 'Последний экспресс',
  fps,
  frames: total,
  foley,
  poses: poseCount,
  cuts: [87, 113, 145],
  beats: keys.map((f, i) => [f, ['Перрон', 'Уклон', 'Разворот', 'Взгляд', 'Удар', 'Билет'][i]]),
  takes: [{ name: 'Перрон' }],
  checks: [
    ...contacts.map(([a, from, to]) => ({ kind: 'lock', a, from, to, max: 0.001 })),
    { kind: 'distance', a: 'sole', b: 'jaw', from: 65, max: 3 },
    { kind: 'distance', a: 'sole', b: 'jaw', from: 66, min: 25 },
    { kind: 'speed', a: 'facePivot', from: 87, to: 112, max: 65 },
    { kind: 'y', a: 'facePivot', from: 101, to: 102, min: 715 },
    { kind: 'y', a: 'facePivot', from: 111, to: 112, max: 630 },
    { kind: 'speed', a: 'bodyPivot', from: 113, to: 144, max: 50 },
    { kind: 'y', a: 'chin', from: 125, to: 126, min: 445 },
    { kind: 'y', a: 'chin', from: 129, max: 350 },
    { kind: 'y', a: 'bodyPivot', from: 129, min: 425 },
    { kind: 'dy', a: 'shoulders', from: 164, to: 172, min: 0, max: 160 },
    { kind: 'y', a: 'shoulders', from: 172, min: 645 },
  ],
  sample(f) {
    const points = {};
    let poses;
    if (f < 87 || f >= 145) {
      poses = [0, 1, 2].map((i) => sample(i, f));
      const [hat, bull, iris] = poses;
      Object.assign(points, {
        irisR: iris.legs[0][2],
        irisL: iris.legs[1][2],
        hatL: hat.legs[1][2],
        hatR: hat.legs[0][2],
        bullFoot: bull.legs[0][2],
        backPalm: bull.arms[0][2],
        frontPalm: bull.arms[1][2],
        shoulders: bull.n,
      });
      // The special kick drawing is on screen for two exposures. Its sole stays
      // put on the second one while the cheek has already recoiled.
      if (f === 65 || f === 66) {
        points.sole = [420, 261];
        points.jaw = add(hat.face, rotate([27, 18], hat.face[2]));
      }
    }
    function project(p) {
      if (!poses) return p;
      const [x, y, z, angle] = camera(f);
      return add([800, 450], rotate([(p[0] - x) * z, (p[1] - y) * z], angle));
    }
    return { svg: still(f, poses, points), points, project };
  },
};
