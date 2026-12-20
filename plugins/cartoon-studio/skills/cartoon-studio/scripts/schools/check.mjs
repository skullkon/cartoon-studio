import assert from 'node:assert/strict';
import { schools, moods } from './catalog.mjs';
import { plate } from './compose.mjs';
const all = new Set();
for (const { id: school, fox } of schools) {
  for (const role of fox ? ['native', 'fox'] : ['native']) {
    for (const mood of Object.keys(moods)) {
      const cfg = { school, role, mood };
      const svg = plate(cfg);
      assert.equal(svg, plate(cfg));
      assert(!all.has(svg));
      all.add(svg);
      assert.doesNotMatch(svg, /NaN|undefined|<image|<script|<animate|<video|Infinity/);
      const ids = new Set([...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
      for (const [, key] of svg.matchAll(/url\(#([^)]+)\)/g)) assert(ids.has(key));
    }
  }
  for (const { id: world } of schools)
    assert.match(plate({ school, world, shift: 20, y: 6, fog: 12 }), /^<svg/);
}
for (const bad of [
  { school: 'bad' },
  { world: 'bad' },
  { sign: 'bad' },
  { role: 'fox' },
  { mood: 'bad' },
  { shift: 88 },
  { fog: -2 },
  { y: Infinity },
  { prefix: '!' },
])
  assert.throws(() => plate({ school: 'reed', ...bad }));
console.log(all.size, 'distinct native and fox poses. All world pairs composed.');
