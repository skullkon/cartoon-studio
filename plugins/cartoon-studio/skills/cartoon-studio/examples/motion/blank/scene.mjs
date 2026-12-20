// A small working stage. Replace the actor, cues and checks together.
const beats = [
  [0, 'Подготовка'],
  [12, 'Касание'],
  [23, 'Покой'],
];
export const scene = {
  title: 'Проба движения',
  fps: 24,
  frames: 24,
  poses: beats.length,
  beats,
  takes: [{ name: 'Первая проба', power: 2 }],
  checks: [
    { kind: 'speed', a: 'edge', from: 11, to: 12, min: 14 },
    { kind: 'distance', a: 'edge', b: 'floor', from: 12, to: 23, max: 0 },
  ],
  sample(f, take) {
    const y = 45 + 100 * Math.min(1, f / 12) ** take.power;
    return {
      points: { edge: [160, y], floor: [160, 145] },
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
        <path fill="#fff1d2" d="M0 0H320V180H0Z"/><path fill="#193853" d="M0 145H320V180H0Z"/>
        <circle cx="160" cy="${y - 16}" r="16" fill="#d9422e"/>
      </svg>`,
    };
  },
};
