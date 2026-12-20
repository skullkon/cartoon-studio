import raw from "./edit.json";
export type Line = {
  id: string;
  who: string;
  start: number;
  end: number;
  amp: number[];
  text: string;
  words: number[];
  mode: string;
};
export type Frame = { f: number; w: number; h: number };
export const edit = raw as unknown as {
  frames: number;
  format: string;
  burn: boolean;
  shots: [number, string][];
  lines: Line[];
};
export const smooth = (f: number, a: number, b: number) => {
  const x = Math.max(0, Math.min(1, (f - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export const bump = (f: number, at: number, d = 4) =>
  smooth(d - Math.abs(f - at), 0, d);
export const mouth = (who: string, f: number) => {
  const l = edit.lines.find((x) => x.who === who && f >= x.start && f < x.end);
  return l?.amp[f - l.start] ?? 0;
};
