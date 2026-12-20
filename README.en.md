<p align="center">
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Demo.mp4"><img src="docs/cartoon-studio.gif" width="100%" alt="Cartoon Studio. A cat asks a cloud to water a flower. The cloud shelters the flower and soaks the cat."></a>
</p>

<h1 align="center">Cartoon Studio for Codex · Make a 2D cartoon series</h1>
<p align="center"><strong>Design your cast once. Bring them back for the next episode.</strong></p>
<p align="center">
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Cartoon-Studio.zip"><strong>Download ZIP</strong></a> ·
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Demo.mp4">7-second demo with sound</a> ·
  <a href="https://skullkon.github.io/cartoon-studio/en/">Step-by-step guide</a> ·
  <a href="README.md">Русский</a> ·
  <a href="LICENSE">MIT</a>
</p>

**Cartoon Studio by [skullkon](https://github.com/skullkon)** is an open-source skill and plugin for OpenAI Codex. Turn a script into a 2D cartoon, then make more episodes with the same characters. Codex draws SVG artwork and animates it in Remotion. You get **an MP4, editable source files, subtitles and separate audio stems**.

[Watch the captioned demo and see how the shots work](https://skullkon.github.io/cartoon-studio/en/#demo) · [How to reuse your cast](https://skullkon.github.io/cartoon-studio/en/#faq)

## How to install Cartoon Studio in Codex

Paste this into Codex on your computer.

```text
$skill-installer Install Cartoon Studio from this GitHub folder:
https://github.com/skullkon/cartoon-studio/tree/v1.0.0/plugins/cartoon-studio/skills/cartoon-studio
```

Open a fresh project folder and start a new chat. Restart Codex if the skill does not appear. The reference material is in Russian. Ask Codex to work in your preferred language.

<details>
<summary><strong>Other installation options</strong></summary>

Use one method. From the extracted ZIP, run `node install.mjs` to copy the skill into `~/.agents/skills/`. You can also copy the entire `plugins/cartoon-studio/skills/cartoon-studio` directory there by hand.

For a plugin installation using Git and Codex CLI, run

```sh
codex plugin marketplace add skullkon/cartoon-studio
codex plugin add cartoon-studio@cartoon-workshop
```

Select Cartoon Studio in your installed plugins. To remove the plugin, run `codex plugin remove cartoon-studio@cartoon-workshop`. Store your projects outside the installation directory.

</details>

## How to make a cartoon from a script

```text
$cartoon-studio Work in English. Let's make a cartoon about a tiny post office
for giants. Show me three drawings of a mail carrier trying to lift a stamp.
Let me pick a style before we design the characters and plan the pilot.
```

| Stage | What to ask next |
| --- | --- |
| Cast | “Use the second style. Show me both mail carriers side by side. How does each one hide a mistake?” |
| Stories | “Save the cast. Pitch ten stories and show the opening and closing shots for your top three.” |
| Pilot | “Animate the second idea as a 20-second vertical short. Include sound, captions, the MP4 and the editable project. Skip paid services.” |
| Next episode | “Read the series bible and review the pilot. Keep the cast and voices. Pitch three new stories that work without dialogue.” |

**Can I start with a ChatGPT script?** Yes. Save it in your project folder or paste it into Codex. Ask Codex to break it into shots and dialogue, show a storyboard and render a pilot. The workflow requires local file and command access.

**How do I make an animated YouTube Short, Reel or TikTok?** Request a vertical 9:16 composition and short captions with word highlighting. For a landscape episode, request a 16:9 layout.

## How to keep characters consistent across episodes

Keep the whole project folder. Shared drawings live in `art/`, decisions in `bible.md` and pitches in `topics.tsv`. Each episode gets its own copy of the art. The cat and cloud are demo characters only.

## Run the demo without Codex

From the repository root, run

```sh
node plugins/cartoon-studio/skills/cartoon-studio/scripts/studio.mjs demo demo-project
cd demo-project
npm ci
npm run check
npm run frames -- 11 67 140 187
npm run render
npm run qa
```

Watch `out/film.mp4`. Use `npm run dev` for the interactive preview. The demo uses musical chirps and Russian captions. No external API keys are needed. For dialogue, use your own recordings, macOS voices or eSpeak NG. External voice services are optional and billed separately.

## Requirements

- Codex with local file access for guided creation. SVG artwork works without a separate image service.
- [Node.js and npm](https://nodejs.org/) for rendering. Node.js 24 is recommended. First setup downloads dependencies and Chromium.
- [FFmpeg and ffprobe](https://ffmpeg.org/download.html) on PATH for voice imports and final video checks.

The starter supports 1080 × 1920 and 1920 × 1080 at 30 fps. Installation and rendering were tested on macOS.

[Report an issue](https://github.com/skullkon/cartoon-studio/issues/new) with your OS, Node.js version and reproduction steps. Remove secrets and private recordings before posting.

Code and templates use the [MIT license](LICENSE). Dependencies have their own terms, including the [Remotion license](https://www.remotion.dev/license). Independent community project.
