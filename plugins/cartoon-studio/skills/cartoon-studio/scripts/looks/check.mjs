import assert from 'node:assert/strict';
import { styles } from './catalog.mjs';
import { frameSVG } from './index.mjs';
import { acting, cameras, sample } from './motion.mjs';

const outputs = new Set();
for (const { id: style, colors } of styles) {
  assert.equal(colors.length, 10);
  const ref = frameSVG({ style });
  assert.equal(ref, frameSVG({ style, frame: 30 }));
  outputs.add(ref);
  for (const motion of Object.keys(acting)) {
    for (const camera of Object.keys(cameras)) {
      const svg = frameSVG({ style, motion, camera, frame: 24 });
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|<image|<script|<animate|<video/);
      const ids = new Set([...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
      for (const [, name] of svg.matchAll(/url\(#([^)]+)\)/g)) assert(ids.has(name));
    }
  }
}
assert.equal(outputs.size, styles.length);
for (const motion of Object.keys(acting)) {
  for (let frame = 30; frame <= 48; frame++) {
    const pose = sample(motion, 'lock', frame);
    assert.deepEqual(pose.hand, pose.plane);
  }
}
for (const bad of [
  { style: 'unknown' },
  { frame: -1 },
  { frame: 49 },
  { camera: 'toString' },
  { motion: 'bad' },
])
  assert.throws(() => frameSVG({ style: 'poster', ...bad }));
console.log(styles.length, 'styles OK');
