import fs from "node:fs";
import path from "node:path";
import { execFileSync as run } from "node:child_process";
import assert from "node:assert/strict";
const [id, source] = process.argv.slice(2);
const l = JSON.parse(fs.readFileSync("story.json")).lines.find(
  (x) => x.id === id,
);
assert(
  l?.mode === "take" && /^[a-z0-9_-]+$/.test(id) && l.voice && source,
  "node voice.mjs <id> <file | --say | --espeak> requires mode take and voice",
);
const base = "takes/" + id;
assert(
  !fs.existsSync(base + ".wav") && !fs.existsSync(base + ".json"),
  "Take exists. Choose a new id.",
);
const temp = fs.mkdtempSync("takes/work-");
try {
  let file = path.resolve(source);
  if (source === "--say") {
    file = path.join(temp, "say.aiff");
    run("say", ["-v", l.voice, "-o", file, "--", l.text]);
  } else if (source === "--espeak") {
    file = path.join(temp, "voice.wav");
    run("espeak-ng", ["-v", l.voice, "-w", file, "--stdin"], { input: l.text });
  }
  const wav = path.join(temp, "out.wav");
  run("ffmpeg", [
    "-v",
    "error",
    "-i",
    file,
    "-ac",
    "1",
    "-ar",
    "48000",
    "-c:a",
    "pcm_s16le",
    wav,
  ]);
  const buf = run(
    "ffmpeg",
    ["-v", "error", "-i", wav, "-f", "s16le", "pipe:1"],
    { maxBuffer: 64 * 1024 * 1024 },
  );
  assert(
    buf.length > 0 &&
      buf.some((_, i) => !(i % 2) && Math.abs(buf.readInt16LE(i)) > 300),
    "Silent file. Check voice and system permissions.",
  );
  const frames = Math.ceil(buf.length / 3200);
  const meta = { who: l.who, voice: l.voice, text: l.text, frames };
  fs.copyFileSync(wav, base + ".wav", fs.constants.COPYFILE_EXCL);
  fs.writeFileSync(base + ".json", JSON.stringify(meta, null, 2) + "\n", {
    flag: "wx",
  });
  console.log(id, frames, "frames, ends before frame", l.start + frames);
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
