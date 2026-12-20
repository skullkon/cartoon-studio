// Мяч отдаёт бо́льшую часть энергии полу. Касание ведёт нижняя точка.
// Полёт до удара занимает 15 кадров, после отрыва до вершины всего 3.
const floor = 382,
  drop = 244,
  r = 54,
  x = 380;
const beats = [
  [0, 'Старт'],
  [15, 'Контакт'],
  [16, 'Сжатие'],
  [17, 'Отрыв'],
  [20, 'Отскок'],
  [23, 'Приземление'],
  [24, 'Осадка'],
  [25, 'Покой'],
];
export const scene = {
  title: 'Тяжёлый мяч',
  fps: 30,
  frames: 55,
  poses: beats.length,
  beats,
  cuts: [],
  takes: [
    { name: 'Плавное падение', gravity: false },
    { name: 'Тяжёлый мяч', gravity: true },
  ],
  checks: [
    { kind: 'speed', a: 'base', from: 0, to: 2, max: 4 },
    { kind: 'speed', a: 'base', from: 13, to: 15, min: 28 },
    { kind: 'y', a: 'base', from: 0, to: 54, max: floor },
    { kind: 'y', a: 'base', from: 15, to: 17, min: floor },
    { kind: 'dy', a: 'top', from: 15, to: 16, min: 0, max: 10 },
    { kind: 'y', a: 'top', from: 16, min: 282, max: 284 },
    { kind: 'y', a: 'base', from: 18, to: 22, min: 371, max: 377 },
    { kind: 'y', a: 'base', from: 20, max: 373 },
    { kind: 'y', a: 'base', from: 23, to: 54, min: floor },
    { kind: 'lock', a: 'top', from: 25, to: 54, max: 0 },
    { kind: 'lock', a: 'base', from: 23, to: 54, max: 0 },
  ],
  sample(f, take) {
    const t = Math.min(f / 15, 1);
    const fall = take.gravity ? t * t : (1 - Math.cos(Math.PI * t)) / 2;
    const gap = drop * (1 - fall) + (drop * Math.max(0, 9 - (f - 20) ** 2)) / 225;
    const sy = f === 16 ? 0.92 : f === 24 ? 0.98 : 1;
    const y = floor - gap;
    const near = 1 - gap / drop;
    return {
      points: { base: [x, y], top: [x, y - 2 * r * sy] },
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 440">
        <path fill="#f2e7ca" d="M0 0H760V440H0Z"/>
        <path fill="#e1ceac" d="M0 356H760V440H0Z"/>
        <path stroke="#b89971" stroke-width="2" d="M0 356H760M0 407H760M145 356L0 395M615 356L760 395"/>
        <ellipse cx="380" cy="382" rx="${87 - 27 * near}" ry="${12 - 5 * near}" fill="#372932" opacity="${0.1 + 0.36 * near ** 5}"/>
        <g transform="translate(380 ${y - r * sy}) scale(${1 / sy} ${sy})">
          <circle r="54" fill="#192b3b"/>
          <path fill="#365568" d="M-50 0a50 50 0 0 1 92-27Q37 27-40 29Q-50 16-50 0Z"/>
          <path fill="#ef572e" d="M-50-12Q-10 15 44-27A52 52 0 0 1 51-6Q8 32-50 10A52 52 0 0 1-50-12"/>
          <path fill="none" stroke="#132433" stroke-width="3" d="M-19-49Q12-7 9 51M-49-2Q5 21 49-18"/>
          <path stroke="#b1d1cb" stroke-width="5" stroke-linecap="round" fill="none" d="M-36-25Q-33-31-26-35"/>
        </g>
      </svg>`,
    };
  },
};
