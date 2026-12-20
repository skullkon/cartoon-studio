import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
const assets = fileURLToPath(new URL("../assets/", import.meta.url));
const [op, dir, slug] = process.argv.slice(2);
const save = (f, data) =>
  fs.writeFileSync(f, JSON.stringify(data, null, 2) + "\n", { flag: "wx" });
function create(dir) {
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  fs.mkdirSync(dir);
  return dir;
}
function copy(src, dst) {
  // Templates share directories (such as src) but must never overwrite files.
  const stat = fs.lstatSync(src);
  if (stat.isSymbolicLink()) throw Error("Remove symlink from source: " + src);
  if (!stat.isDirectory()) {
    fs.copyFileSync(src, dst, fs.constants.COPYFILE_EXCL);
    return;
  }
  fs.mkdirSync(dst, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    if (name.startsWith(".") || ["node_modules", "qa", "out"].includes(name))
      continue;
    copy(path.join(src, name), path.join(dst, name));
  }
}
function episode(dst, kind, canon, config) {
  create(dst);
  copy(path.join(assets, "base"), dst);
  copy(path.join(assets, kind), dst);
  if (canon) {
    copy(path.join(canon, "art"), path.join(dst, "src/art"));
    fs.copyFileSync(
      path.join(canon, "series.json"),
      path.join(dst, "series.json"),
    );
    fs.copyFileSync(path.join(canon, "bible.md"), path.join(dst, "bible.md"));
    const timing = JSON.parse(fs.readFileSync(path.join(dst, "story.json")));
    timing.format = config.format;
    timing.burn = config.format === "vertical";
    fs.writeFileSync(
      path.join(dst, "story.json"),
      JSON.stringify(timing, null, 2) + "\n",
    );
  }
  create(path.join(dst, "takes"));
  const r = spawnSync(process.execPath, ["mix.mjs"], {
    cwd: dst,
    stdio: "inherit",
  });
  if (r.status !== 0) throw Error("mix.mjs failed");
  console.log(path.resolve(dst));
}
try {
  if (op === "doctor") {
    console.log("Node", process.version, process.platform, process.arch);
    for (const app of ["ffmpeg", "ffprobe", "say", "espeak-ng"]) {
      const r = spawnSync(app, app === "say" ? ["-v", "?"] : ["-version"], {
        stdio: "ignore",
      });
      console.log(app, r.error ? "not found" : "found");
    }
    console.log(
      "Check npm -v separately. Only Node and npm are required for the demo.",
    );
  } else if (op === "init" && dir && !slug) {
    create(dir);
    for (const sub of ["art", "concepts", "episodes", "reference"])
      create(path.join(dir, sub));
    save(path.join(dir, "series.json"), {
      title: path.basename(path.resolve(dir)),
      language: null,
      audience: null,
      format: "vertical",
      artMode: "code",
      style: null,
      cast: [],
      pilot: null,
    });
    fs.writeFileSync(
      path.join(dir, "bible.md"),
      "# " +
        path.basename(path.resolve(dir)) +
        "\n\n## Зрители и обещание сериала\n\n## Мир, правила и запреты\n\n## Рисунок, свет, камера и звук\n\n## Герои, пластика и голоса\n\n## Решения автора и эталонные кадры\n",
    );
    fs.writeFileSync(
      path.join(dir, "topics.tsv"),
      "id\tстатус\tкрючок\tугол героя\tдействие\tповорот\tпоследний кадр\tсерия\n",
    );
    console.log(path.resolve(dir));
  } else if (
    op === "episode" &&
    dir &&
    /^[a-z0-9][a-z0-9-]{0,62}$/.test(slug || "") &&
    !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(slug)
  ) {
    const c = JSON.parse(fs.readFileSync(path.join(dir, "series.json")));
    if (!["vertical", "wide"].includes(c.format))
      throw Error("series.json format: vertical | wide");
    episode(path.join(dir, "episodes", slug), "blank", dir, c);
  } else if (op === "demo" && dir && !slug) episode(dir, "demo");
  else
    throw Error(
      "node studio.mjs doctor | init <new-dir> | episode <series-dir> <001-slug> | demo <new-dir>",
    );
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
