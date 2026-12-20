// Two-link chains in absolute stage coordinates. Positive y points down.
export const add = ([x, y], [u, v]) => [x + u, y + v];
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const dist = ([x, y], [u, v]) => Math.hypot(u - x, v - y);
export const rotate = ([x, y], degrees) => {
  const a = (degrees * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
export function solve(start, target, [upper, lower], bend) {
  const actual = dist(start, target);
  const d = Math.min(upper + lower, Math.max(Math.abs(upper - lower), actual, 1e-6));
  const [x, y] = actual ? [(target[0] - start[0]) / actual, (target[1] - start[1]) / actual] : [1, 0];
  const along = (upper ** 2 - lower ** 2 + d ** 2) / (2 * d);
  const offset = bend * Math.sqrt(Math.max(0, upper ** 2 - along ** 2));
  const joint = add(start, [x * along - y * offset, y * along + x * offset]);
  const end = add(start, [x * d, y * d]);
  return { start, joint, end, target, miss: dist(end, target) };
}
