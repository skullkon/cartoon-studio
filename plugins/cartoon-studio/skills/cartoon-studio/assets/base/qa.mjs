import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "out/film.mp4";
const { frames, format } = JSON.parse(readFileSync("story.json"));
const { streams } = JSON.parse(
  execFileSync("ffprobe", [
    "-v",
    "error",
    "-show_streams",
    "-of",
    "json",
    file,
  ]),
);
const v = streams.find((s) => s.codec_type === "video"),
  a = streams.find((s) => s.codec_type === "audio");
assert(
  v.codec_name === "h264" &&
    +v.nb_frames === frames &&
    v.avg_frame_rate === "30/1",
);
assert(
  v.width === (format === "wide" ? 1920 : 1080) &&
    v.height === (format === "wide" ? 1080 : 1920),
);
assert(a?.codec_name === "aac" && Math.abs(+a.duration - frames / 30) < 0.1);
execFileSync(
  "ffmpeg",
  ["-v", "error", "-xerror", "-i", file, "-f", "null", "-"],
  { stdio: "inherit" },
);
console.log(v.width, v.height, frames, "frames, AAC", a.sample_rate, "Hz");
execFileSync(
  "ffmpeg",
  [
    "-hide_banner",
    "-nostats",
    "-i",
    file,
    "-vn",
    "-af",
    "ebur128=peak=true:framelog=verbose",
    "-f",
    "null",
    "-",
  ],
  { stdio: "inherit" },
);
