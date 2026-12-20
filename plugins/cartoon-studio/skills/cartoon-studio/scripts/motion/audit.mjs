// Measurements are computed in the scene's own coordinate system, before camera transforms.
const gap = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const valid = (p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);
function ensure(ok, msg) {
  if (!ok) throw Error(msg);
}
export function validate(s) {
  const { fps, frames, beats, cuts = [], checks, takes } = s;
  ensure(Number.isFinite(fps) && fps > 0 && Number.isInteger(frames) && frames > 1, 'fps / frames');
  ensure(
    typeof s.sample === 'function' && s.title && Number.isInteger(s.poses) && s.poses > 0,
    'sample / title / poses',
  );
  const inRange = (f) => Number.isInteger(f) && f >= 0 && f < frames;
  ensure(
    Array.isArray(beats) &&
      beats.length &&
      beats.every(([f, name], i) => inRange(f) && name && (!i || f > beats[i - 1][0])),
    'beats',
  );
  ensure(
    cuts.every((f, i) => inRange(f) && f > 0 && (!i || f > cuts[i - 1])),
    'cuts',
  );
  ensure(
    Array.isArray(takes) &&
      takes.length > 0 &&
      new Set(takes.map((t) => t.name)).size === takes.length &&
      takes.every((t) => typeof t.name === 'string' && t.name),
    'takes',
  );
  ensure(Array.isArray(checks) && checks.length, 'Нужна хотя бы одна проверка действия');
  for (const c of checks) {
    const { kind, a, b, from, to = from, min, max } = c;
    ensure(
      ['lock', 'distance', 'speed', 'x', 'y', 'dx', 'dy'].includes(kind) &&
        a &&
        inRange(from) &&
        inRange(to) &&
        to >= from,
      'Проверь правило ' + JSON.stringify(c),
    );
    ensure(kind !== 'distance' || b, 'distance требует две точки');
    ensure(!['lock', 'speed', 'dx', 'dy'].includes(kind) || to > from, 'Для движения нужен интервал');
    ensure(
      (min !== undefined || max !== undefined) &&
        [min, max].every((x) => x === undefined || Number.isFinite(x)) &&
        (min === undefined || max === undefined || min <= max),
      'Нужны границы min или max',
    );
    ensure(
      !cuts.some((f) => from < f && to >= f),
      'Раздели проверку на монтажной склейке ' + from + '…' + to,
    );
  }
}
export function inspect(s, take, start, end) {
  const points = new Map(),
    failures = [],
    active = [],
    measurements = [],
    selected = new Map();
  const beats = new Set(s.beats.map(([frame]) => frame));
  const clock = performance.now();
  let peakElements = 0,
    elements = 0,
    bytes = 0;
  function sample(f) {
    const out = s.sample(f, take);
    ensure(
      typeof out.svg === 'string' &&
        /^\s*<svg\b/.test(out.svg) &&
        /<\/svg>\s*$/.test(out.svg) &&
        !/(?:NaN|Infinity|undefined|<script\b|<animate\b|<video\b)/i.test(out.svg),
      'Проверь SVG, кадр ' + f,
    );
    ensure(out.points && Object.values(out.points).every(valid), 'Некорректная точка, кадр ' + f);
    return out;
  }
  for (let f = start; f <= end; f++) {
    const { svg, points: pts } = sample(f);
    points.set(f, structuredClone(pts));
    const n = svg.match(/<[a-zA-Z]/g)?.length || 0;
    elements += n;
    peakElements = Math.max(peakElements, n);
    bytes += Buffer.byteLength(svg);
    if (f === start || f === end || beats.has(f)) selected.set(f, JSON.stringify([svg, pts]));
  }
  const sampleMs = Math.round((performance.now() - clock) * 100) / 100;
  for (const [f, expected] of [...selected].reverse()) {
    const { svg, points: pts } = sample(f);
    ensure(JSON.stringify([svg, pts]) === expected, 'Поза зависит от порядка просмотра, кадр ' + f);
  }
  const point = (f, k) => {
    if (!points.has(f)) points.set(f, structuredClone(sample(f).points));
    const p = points.get(f)[k];
    ensure(valid(p), 'Нет точки ' + k + ', кадр ' + f);
    return p;
  };
  for (const [index, c] of s.checks.entries()) {
    const { kind, a, b, from, to = from, min = -Infinity, max = Infinity } = c;
    const first = from + Number(kind === 'speed');
    if (to < start || first > end) continue;
    active.push(index);
    let worst,
      low = Infinity,
      high = -Infinity;
    for (let f = Math.max(first, start); f <= Math.min(to, end); f++) {
      const now = point(f, a);

      const value =
        kind === 'lock'
          ? gap(now, point(from, a))
          : kind === 'distance'
            ? gap(now, point(f, b))
            : kind === 'speed'
              ? gap(now, point(f - 1, a))
              : kind === 'x'
                ? now[0]
                : kind === 'y'
                  ? now[1]
                  : now[kind === 'dx' ? 0 : 1] - point(from, a)[kind === 'dx' ? 0 : 1];
      low = Math.min(low, value);
      high = Math.max(high, value);
      const error = Math.max(min - value, value - max, 0);
      if (error > 1e-6 && (!worst || error > worst.error)) worst = { index, frame: f, value, error, rule: c };
    }
    measurements.push({ index, low, high });
    if (worst) failures.push(worst);
  }
  ensure(active.length, 'В интервале нет проверок. Расширь его или добавь правило.');
  return {
    name: take.name,
    active,
    measurements,
    sampleMs,
    failures,
    poses: take.poses ?? s.poses,
    peakElements,
    elements,
    bytes,
  };
}
export function compare(run, base) {
  // Hard limits on drawn poses and peak markup. Timing is recorded separately, never used as a flaky gate.
  const extra = [];
  for (const k of ['poses', 'peakElements', 'elements']) if (run[k] > base[k]) extra.push(k);
  return extra;
}
export function review(s, start = 0, end = s.frames - 1, previous, { all = false, pick = s.preferred } = {}) {
  validate(s);
  ensure(
    [start, end].every(Number.isInteger) && start >= 0 && end < s.frames && start <= end,
    'Границы проверки',
  );
  const scope = { frames: s.frames, fps: s.fps, start, end, cuts: s.cuts ?? [], checks: s.checks };
  if (previous) {
    const ref = previous.runs?.[previous.winner ?? 0];
    ensure(
      ref && ['poses', 'peakElements', 'elements'].every((k) => Number.isInteger(ref[k]) && ref[k] > 0),
      'Нужен исходный report.json',
    );
  }
  if (previous)
    ensure(
      JSON.stringify(scope) === JSON.stringify(previous.scope),
      'Для сравнения нужны одинаковые кадры, частота, склейки и правила',
    );
  ensure(
    pick === undefined || (Number.isInteger(pick) && pick >= 0 && pick < s.takes.length),
    'Нет такого дубля (нумерация с 0)',
  );
  const runs = [];
  let winner = null;
  for (const [i, take] of s.takes.entries()) {
    const run = inspect(s, take, start, end);
    ensure(Number.isInteger(run.poses) && run.poses > 0, 'poses');
    run.extra = compare(run, previous?.runs[previous.winner ?? 0] ?? runs[0] ?? run);
    runs.push(run);
    run.ok = !run.failures.length && !run.extra.length;
    if (run.ok && (pick === undefined || pick === i) && winner === null) {
      winner = i;
      if (!all) break;
    }
  }
  return { title: s.title, scope, runs, all, pick, winner, ok: winner !== null };
}
