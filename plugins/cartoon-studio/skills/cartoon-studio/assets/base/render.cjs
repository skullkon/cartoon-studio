const { bundle } = require("@remotion/bundler");
const {
  openBrowser,
  selectComposition,
  renderStill,
  renderMedia,
} = require("@remotion/renderer");
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
(async () => {
  execFileSync(process.execPath, ["mix.mjs"], { stdio: "inherit" });
  const { shots, frames } = require("./src/edit.json");
  const [mode, ...args] = process.argv.slice(2);
  fs.mkdirSync("out", { recursive: true });
  const serveUrl = await bundle({
    entryPoint: require("node:path").resolve("src/index.tsx"),
  });
  const browser = await openBrowser("chrome", {
    chromiumOptions: { flags: { "in-process-gpu": true } },
  });
  try {
    const opts = { serveUrl, puppeteerInstance: browser };
    const composition = await selectComposition({ ...opts, id: "Film" });
    if (mode === "frames") {
      const picks = args.length
        ? args.map(Number)
        : [
            ...new Set(
              [
                0,
                ...shots.flatMap(([n]) => [n - 1, n, n + 1]),
                frames - 1,
              ].filter((n) => n >= 0 && n < frames),
            ),
          ];
      for (const frame of picks)
        await renderStill({
          ...opts,
          composition,
          frame,
          scale: 0.5,
          imageFormat: "png",
          output: "out/frame-" + frame + ".png",
        });
    } else if (mode === "video") {
      await renderMedia({
        ...opts,
        composition,
        concurrency: 3,
        codec: "h264",
        crf: 16,
        audioCodec: "aac",
        audioBitrate: "256k",
        jpegQuality: 97,
        outputLocation: "out/film.mp4",
      });
    } else throw Error("Use npm run frames or npm run render");
  } finally {
    await browser.close({ silent: true });
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
