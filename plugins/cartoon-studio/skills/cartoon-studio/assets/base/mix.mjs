import fs from "node:fs";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const story = read("story.json");
const { frames, format, burn, shots, lines, sounds } = story;
const gain = story.masterGain ?? 1;
assert(Number.isFinite(gain) && gain > 0, "Invalid masterGain");
const N = 1600,
  R = 48000,
  len = frames * N;
const frame = (x) => Number.isInteger(x) && x >= 0 && x < frames;
assert(
  Number.isInteger(frames) &&
    frames > 0 &&
    ["vertical", "wide"].includes(format) &&
    typeof burn === "boolean",
  "Bad format, frames or burn",
);
assert(
  shots[0]?.[0] === 0 &&
    shots.every(([f, s], i) => frame(f) && s && (!i || f > shots[i - 1][0])),
  "Shots must start at 0 and increase",
);
const track = () => new Float32Array(len);
const dialogue = track(),
  score = track(),
  foley = track();
const srt = [],
  ids = new Set(),
  captions = [];
let seed = 53,
  prev = 0;
function tone(dst, at, n, hz, end, gain, kind) {
  assert(
    Number.isInteger(n) &&
      n > 0 &&
      frame(at) &&
      at + n <= frames &&
      gain > 0 &&
      gain <= 1 &&
      hz > 0 &&
      end > 0,
    "Bad sound at " + at,
  );
  let phase = 0,
    low = 0;
  for (let j = 0; j < n * N; j++) {
    const t = j / (n * N);
    phase += (Math.PI * 2 * (hz + (end - hz) * t)) / R;
    const env = Math.min(1, j / 250, (n * N - 1 - j) / 550);
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const r = seed / 2147483648 - 1;
    low = 0.91 * low + 0.09 * r;
    const x =
      kind === "rain"
        ? 0.45 * r + low
        : kind === "hit"
          ? (r * 0.4 + Math.sin(phase)) * (1 - t) ** 4
          : kind === "voice"
            ? (Math.sin(phase) +
                0.28 * Math.sin(2 * phase) +
                0.17 * Math.sin(3 * phase)) *
              Math.sin(Math.PI * t)
            : (Math.sin(phase) + 0.17 * Math.sin(phase * 2.005)) *
              Math.exp(-3.8 * t);
    dst[at * N + j] += env * gain * x;
  }
}
function stamp(f) {
  return new Date(Math.round((f * 1000) / 30))
    .toISOString()
    .slice(11, 23)
    .replace(".", ",");
}
function record(l) {
  const path = "takes/" + l.id;
  const meta = read(path + ".json");
  assert(
    meta.text === l.text &&
      meta.who === l.who &&
      meta.voice === l.voice &&
      l.voice,
    "Stale take or voice: " + l.id,
  );
  const p = spawnSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-i",
      path + ".wav",
      "-ar",
      "48000",
      "-ac",
      "1",
      "-f",
      "f32le",
      "pipe:1",
    ],
    { maxBuffer: 128 * 1024 * 1024 },
  );
  if (p.error) throw p.error;
  assert(p.status === 0, p.stderr.toString());
  const v = new Float32Array(
    p.stdout.buffer.slice(
      p.stdout.byteOffset,
      p.stdout.byteOffset + p.stdout.length,
    ),
  );
  assert(
    v.length && l.start * N + v.length <= len,
    "Extend frames for take " + l.id,
  );
  dialogue.set(v, l.start * N);
  l.end = l.start + Math.ceil(v.length / N);
  l.words = meta.words;
}
for (const l of lines) {
  assert(
    /^[a-z0-9_-]+$/.test(l.id) &&
      !ids.has(l.id) &&
      l.who &&
      l.text.trim() === l.text &&
      l.text.length &&
      frame(l.start) &&
      l.start >= prev,
    "ID, text, overlap or start: " + l.id,
  );
  ids.add(l.id);
  if (l.mode === "take") record(l);
  else {
    assert(["chirp", "thought", "card"].includes(l.mode), "Unknown line mode");
    if (l.mode === "chirp")
      for (const [offset, n, a, b] of l.notes) {
        assert(
          offset >= 0 && offset + n <= l.end - l.start,
          "Notes outside line",
        );
        tone(dialogue, l.start + offset, n, a, b, 0.22, "voice");
      }
  }
  assert(
    Number.isInteger(l.end) && l.end > l.start && l.end <= frames,
    "Bad end " + l.id,
  );
  prev = l.end;
  const words = l.text.split(/\s+/),
    n = l.end - l.start;
  if (!l.words) {
    console.warn("Estimated word timing:", l.id);
    l.words = words.map((_, i) => Math.floor((n * i) / words.length));
  }
  assert(
    l.words.length === words.length &&
      l.words.every(
        (v, i) =>
          Number.isInteger(v) && v >= 0 && v < n && (!i || v > l.words[i - 1]),
      ),
    "Bad word starts " + l.id,
  );
  l.amp = Array.from({ length: n }, (_, i) => {
    let e = 0;
    for (let j = (l.start + i) * N; j < (l.start + i + 1) * N; j++)
      e += dialogue[j] ** 2;
    return +Math.max(0, Math.min(1, (Math.sqrt(e / N) - 0.006) * 7)).toFixed(3);
  });
  if (["take", "chirp"].includes(l.mode))
    assert(
      l.amp.some((x) => x > 0),
      "Silent take " + l.id,
    );
  if (l.mode === "thought") l.amp.fill(0);
  words.forEach((s, i) =>
    captions.push({
      text: (i ? " " : "") + s,
      startMs: Math.round(((l.start + l.words[i]) * 1000) / 30),
      endMs: Math.round(((l.start + (l.words[i + 1] ?? n)) * 1000) / 30),
      timestampMs: null,
      confidence: null,
      pageBreakAfter: i === words.length - 1,
    }),
  );
  srt.push(
    [
      srt.length + 1,
      stamp(l.start + l.words[0]) + " --> " + stamp(l.end),
      l.text,
      "",
    ].join("\n"),
  );
}
for (const [bus, kind, ...args] of sounds) {
  assert(
    ["score", "foley"].includes(bus) &&
      ["rain", "hit", "bell"].includes(kind) &&
      args.length === 5,
    "Bad sound",
  );
  tone(bus === "score" ? score : foley, ...args, kind);
}
fs.mkdirSync("public", { recursive: true });
fs.mkdirSync("stems", { recursive: true });
function wave(name, signal) {
  const b = Buffer.alloc(44 + len * 2);
  b.write("RIFF");
  b.writeUInt32LE(36 + len * 2, 4);
  b.write("WAVEfmt ", 8);
  [16, 1, 1, R, R * 2, 2, 16].forEach((v, i) => {
    const a = [16, 20, 22, 24, 28, 32, 34][i];
    if ([0, 3, 4].includes(i)) b.writeUInt32LE(v, a);
    else b.writeUInt16LE(v, a);
  });
  b.write("data", 36);
  b.writeUInt32LE(len * 2, 40);
  for (let i = 0; i < len; i++) {
    const v = signal(i);
    assert(
      Number.isFinite(v) && Math.abs(v) <= 1,
      "Clipping " + name + " frame " + Math.floor(i / N),
    );
    b.writeInt16LE(Math.round(32767 * v), 44 + 2 * i);
  }
  fs.writeFileSync(name + ".wav", b);
}
for (const [k, v] of Object.entries({ dialogue, score, foley }))
  wave("stems/" + k, (i) => v[i]);
wave(
  "public/master",
  (i) => 0.87 * Math.tanh(1.45 * gain * (dialogue[i] + foley[i] + score[i])),
);
fs.writeFileSync(
  "src/edit.json",
  JSON.stringify({ frames, format, burn, shots, lines }),
);
fs.writeFileSync("captions.json", JSON.stringify(captions, null, 2));
fs.writeFileSync("episode.srt", srt.join("\n"));
fs.writeFileSync(
  "shots.tsv",
  shots
    .map(([f, s], i) => [f, (shots[i + 1]?.[0] ?? frames) - 1, s].join("\t"))
    .join("\n") + "\n",
);
console.log(frames, "frames,", lines.length, "lines,", sounds.length, "sounds");
