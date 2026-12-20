<h1 align="center">Cartoon Studio · 2D animation in Codex</h1>

<p align="center">
  <a href="https://skullkon.github.io/cartoon-studio/motion/first-snow.mp4"><strong>First Snow with sound</strong></a> ·
  <a href="https://skullkon.github.io/cartoon-studio/en/motion/express.html"><strong>Play the fight with sound</strong></a> ·
  <a href="https://skullkon.github.io/cartoon-studio/en/motion/box.html">Light as a Feather · 1.2</a> ·
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Cartoon-Studio.zip">Download ZIP</a> ·
  <a href="https://skullkon.github.io/cartoon-studio/en/#install">Installation</a> ·
  <a href="README.md">Русский</a> ·
  <a href="LICENSE">MIT</a>
</p>

<p align="center">
  <a href="https://skullkon.github.io/cartoon-studio/motion/first-snow.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/first-snow-still.webp"><img src="docs/motion/first-snow.webp" width="512" alt="A woman hears a kitten in a snowy park and gently strokes its head."></picture></a>
</p>

<p align="center"><strong>First Snow</strong> · 13.4 seconds · 1440 × 1440 · 30 fps<br>
  <a href="https://skullkon.github.io/cartoon-studio/motion/first-snow.mp4"><strong>Watch the film with sound</strong></a> · <a href="plugins/cartoon-studio/skills/cartoon-studio/examples/first-snow">Code and pose sheet</a>
</p>

**Cartoon Studio** is an open-source skill for OpenAI Codex. Describe a scene in plain language. Codex draws the cast in SVG, choreographs the action and plays it in your browser. Keep the same characters, art direction and voices across episodes.

## First Snow · from a painted pose to motion

The opening shot uses a portrait. The rest of the scene uses one painted profile. Code tilts her head, moves the curls and guides her fingers along the kitten’s crown. Canvas draws the kitten and park. Open the example’s `sheet.html` locally to draw six stills without installing packages.

[Generation template](plugins/cartoon-studio/skills/cartoon-studio/references/first-snow.md#prompt) · [Artwork, code and pose checks](plugins/cartoon-studio/skills/cartoon-studio/examples/first-snow) · [Download main branch source](https://github.com/skullkon/cartoon-studio/archive/refs/heads/main.zip)

> $cartoon-studio Use the First Snow technique for a watchmaker opening his hand to release a butterfly. Create a static illustration from my reference, animate the gesture in code and show a pose sheet.

## The Last Express

<a href="https://skullkon.github.io/cartoon-studio/en/motion/express.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/express-still.webp"><img src="docs/motion/express.webp" width="100%" alt="The Last Express. A woman in a red scarf ducks a punch and pivots between two opponents on a rain-soaked platform."></picture></a>

<p align="center"><strong>The Last Express</strong> · 9.25 seconds · 24 fps · <a href="https://skullkon.github.io/cartoon-studio/en/motion/express.html">Full scene and ¼× playback</a> · <a href="plugins/cartoon-studio/skills/cartoon-studio/examples/motion/express">Source</a></p>

In *The Last Express*, three characters share one station platform. Open the player, enable sound and choose **Turn**. Step between frames 65 and 66 with the arrow keys. The boot holds its position while the head snaps back.

## Who hides their surprise first?

<a href="https://skullkon.github.io/cartoon-studio/en/motion/box.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/box-still.webp"><img src="docs/motion/box.webp" width="100%" alt="A rabbit hands a heavy chest to its keeper. They barely catch it in time."></picture></a>

**[Light as a Feather](https://skullkon.github.io/cartoon-studio/en/motion/box.html)** · 6 seconds · 24 fps · [Source](plugins/cartoon-studio/skills/cartoon-studio/examples/motion/box)

Choose Slip and switch from Light as a Feather to Careful. Both takes use 17 key poses. Watch how far the chest drops and when the two characters dare to look at each other.

Version 1.2 adds gaze targets, side-by-side take comparisons and visual markers for missed contacts. Nine styles carry costume details from the sketch into the rig.

## What makes a movement feel heavy?

<table>
<tr>
<td width="50%"><a href="https://skullkon.github.io/cartoon-studio/en/motion/parcel.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/parcel-still.webp"><img src="docs/motion/parcel.webp" width="100%" alt="A mail robot catches a heavy parcel"></picture></a></td>
<td width="50%"><a href="https://skullkon.github.io/cartoon-studio/en/motion/ball.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/ball-still.webp"><img src="docs/motion/ball.webp" width="100%" alt="A ball compresses, bounces and settles"></picture></a></td>
</tr>
<tr>
<td valign="top"><a href="https://skullkon.github.io/cartoon-studio/en/motion/parcel.html"><strong>Harbor Mail ↗</strong></a><br>Choose Weight and switch takes. The legs flex while the feet stay planted. Both takes use seven poses.</td>
<td valign="top"><a href="https://skullkon.github.io/cartoon-studio/en/motion/ball.html"><strong>Heavy Ball ↗</strong></a><br>Compare the falls at ¼×. In the second take the ball keeps accelerating right up to impact.</td>
</tr>
</table>

All four scenes use code for drawing and motion. Try them without installing anything or supplying API keys. For a new scene, start with this prompt.

> $cartoon-studio A cat tries to steal a heavy mug from a table and almost drops it. Tell the story without dialogue. Animate it in code, check foot placement and grip, then show both takes in HTML.

[12 art styles](showcase/Schools.pdf) · [Rigging guide in Russian](plugins/cartoon-studio/skills/cartoon-studio/references/auto-rig.md) · [Motion checks](plugins/cartoon-studio/skills/cartoon-studio/scripts/motion/audit.mjs) · [Cat and cloud in Remotion](https://skullkon.github.io/cartoon-studio/en/#demo)

## How to install Cartoon Studio in Codex

Paste this into Codex on your computer.

```text
$skill-installer Install Cartoon Studio from this GitHub folder:
https://github.com/skullkon/cartoon-studio/tree/v1.2.1/plugins/cartoon-studio/skills/cartoon-studio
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

## Compare two takes

In the extracted folder open `Motion/box/play.en.html`. To edit the scene, run these commands from the project root using Node.js 20 or later.

```sh
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs init box handoff
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs review handoff comparison --all-takes --beats --focus=50 --marks --play
```

Open comparison/beats.svg to compare poses and comparison/play.html to play the scene. Use `init blank` for your own scene.

## Run the fight without Codex

Download the ZIP and open `Motion/express/play.en.html`. To rebuild the original Russian player, run these commands from the project root with Node.js 20 or later.

```sh
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs init express station
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs review station review --focus=65 --play
```

Open `review/play.html` for playback, `poses.svg` for adjacent frames and `report.json` for measurements. Edit `station/`, repeat the second command with a fresh output folder and add `--base=review/report.json`. The check rejects increases in pose or SVG element counts. It measures the points you specify. Watch the result to judge acting and smoothness. Only run trusted scene code.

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
