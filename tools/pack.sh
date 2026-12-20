#!/usr/bin/env bash
# Run from the repository root with Node.js 20+ and zip.
set -euo pipefail
out=${1:-"$PWD/Cartoon-Studio.zip"}
if [[ -e "$out" ]]; then echo "Archive already exists: $out" >&2; exit 1; fi
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
base="$work/Cartoon-Studio"
skill=plugins/cartoon-studio/skills/cartoon-studio
mkdir -p "$base/Motion"
cp -R plugins install.mjs LICENSE showcase/* "$base/"
cp tools/START.md "$base/README.md"
for pair in box:50 express:65 parcel:30 ball:15; do
  scene=${pair%:*}
  target="$base/Motion/$scene"
  node "$skill/scripts/motion.mjs" review "$skill/examples/motion/$scene" "$target" --play --beats --focus="${pair#*:}"
  cmp "docs/motion/$scene.html" "$target/play.html"
  cp "docs/en/motion/$scene.html" "$target/play.en.html"
done
for cue in quiet showoff; do
  node "$skill/scripts/stage.mjs" build "$skill/examples/stage/$cue.json" "$base/Stage/$cue"
done
HOME="$work/home" node "$base/install.mjs"
node "$work/home/.agents/skills/cartoon-studio/examples/first-snow/check.mjs"

for check in motion/check motion/project-check stage/look-check; do
  node "$work/home/.agents/skills/cartoon-studio/scripts/$check.mjs"
done
(cd "$work" && zip -q -r archive.zip Cartoon-Studio -x '*/.DS_Store' '*/node_modules/*')
mv "$work/archive.zip" "$out"
