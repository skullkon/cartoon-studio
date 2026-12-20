const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (t) => t * t * (3 - 2 * t);
// 30 samples per second. Columns: frame, reach, spine angle, squash, scarf angle.
// Fingers and the plane share one anchor from frame 30.
export const acting = {
  sail: [
    [0, 0, 0, 0, 8],
    [12, -0.1, -4, -0.05, 16],
    [25, 0.91, 6, 0.02, -8],
    [30, 1, 7, 0.03, -13],
    [38, 0.74, 2, -0.04, 5],
    [48, 0.48, 0, 0, 14],
  ],
  bounce: [
    [0, 0, 0, 0, 0],
    [12, -0.16, -7, -0.16, 22],
    [22, 0.86, 7, 0.13, -13],
    [26, 0.92, 9, 0.07, -20],
    [30, 1, 7, 0.04, -14],
    [36, 0.56, -2, -0.1, 14],
    [42, 0.72, 3, 0.04, 4],
    [48, 0.52, 0, 0, 10],
  ],
  snap: [
    [0, 0, -1, 0, 5],
    [14, -0.07, -5, -0.05, 8],
    [20, -0.07, -5, -0.05, 8],
    [24, 0.94, 9, 0.05, -20],
    [30, 1, 6, 0.02, -5],
    [39, 1, 6, 0.02, -5],
    [43, 0.46, 0, 0, 15],
    [48, 0.46, 0, 0, 12],
  ],
  glide: [
    [0, 0, -2, 0, 5],
    [9, 0.06, -1, 0, 12],
    [23, 0.81, 4, 0, 1],
    [30, 1, 5, 0, -9],
    [48, 0.59, 1, 0, 6],
  ],
  step: [
    [0, 0, 0, 0, 4],
    [9, -0.08, -5, -0.04, 11],
    [18, 0.22, 1, 0, 4],
    [24, 0.82, 8, 0.03, -12],
    [30, 1, 6, 0, -6],
    [36, 0.75, 3, 0, 1],
    [45, 0.48, 0, 0, 9],
    [48, 0.48, 0, 0, 9],
  ],
  whip: [
    [0, 0, 0, 0, 9],
    [15, -0.1, -5, -0.08, 18],
    [21, 0.04, -3, -0.08, 15],
    [25, 1.12, 10, 0.06, -23],
    [30, 1, 7, 0.03, -18],
    [35, 0.93, 6, 0, -4],
    [48, 0.28, -4, 0, 23],
  ],
};
export const cameras = {
  lock: () => [0, 0, 1],
  truck: (t, d) => [-t * d * 34, 0, 1],
  rise: (t, d) => [t * d * 12, t * d * 14, 1],
  push: (t, d) => [0, 0, 1 + 0.075 * (t + 1) * d],
  drift: (t, d) => [Math.sin(t * 2) * 16 * d, 9 * t * d, 1 + 0.015 * d],
};
export function sample(motion, camera, frame) {
  if (!Number.isInteger(frame) || frame < 0 || frame > 48) throw Error('Кадр от 0 до 48');
  if (!Object.hasOwn(acting, motion) || !Object.hasOwn(cameras, camera))
    throw Error('Проверь motion и camera');
  const keys = acting[motion],
    f = ['bounce', 'sail', 'snap'].includes(motion) ? frame - (frame % 2) : frame;
  const i = keys.findLastIndex((k) => k[0] <= f),
    a = keys[i],
    b = keys[i + 1] || a;
  const w = motion === 'step' ? 0 : ease((f - a[0]) / (b[0] - a[0] || 1));
  const [, reach, lean, stretch, wind] = a.map((v, j) => v + w * (b[j] - v));
  const hand = [107 + 58 * reach, -80 - 87 * reach];
  const travel = 1 - ease(clamp(frame / 30));
  const plane =
    frame >= 30
      ? hand
      : [
          165 + travel * 10 + 12 * Math.sin(travel * Math.PI),
          -167 - 18 * travel - 35 * Math.sin(travel * Math.PI),
        ];
  const layer = (d) => {
    const [x, y, z] = cameras[camera](frame / 24 - 1, d);
    return 'translate(' + x + ' ' + y + ') translate(300 200) scale(' + z + ') translate(-300 -200)';
  };
  return { reach, lean, stretch, wind, hand, plane, layer, frame };
}
