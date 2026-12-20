import assert from 'node:assert/strict';
import { schools } from '../schools/catalog.mjs';
import { assemble, template } from './assemble.mjs';
import { direct } from './motion.mjs';
import { drawAt } from './draw.mjs';
import { audit } from './audit.mjs';
let cases = 0,
  samples = 0;
for (const { id: school, fox } of schools)
  for (const role of fox ? ['native', 'fox'] : ['native']) {
    const biped = assemble({ school, role }).kind === 'biped';
    for (const gait of biped ? ['walk', 'sneak', 'tired', 'strut'] : ['react'])
      for (const reaction of ['notice', 'shock', 'joy', 'doubt'])
        for (const steps of biped ? [2, 3, 4] : [3]) {
          const brief = { school, role, gait, reaction, steps, cue: biped ? 'catch' : 'star' };
          const scene = direct(brief),
            report = audit(scene);
          if (biped) {
            const duration = (scene.arrival - 8) / (steps + 1);
            for (let i = 1; i <= steps; i++) {
              const pose = scene.poses[8 + duration * i];
              assert(pose.chain.every((c) => c.planted));
              const separation = pose.chain[1].leg.end[0] - pose.chain[0].leg.end[0];
              assert(separation * (i % 2 ? 1 : -1) > 0, JSON.stringify(brief));
            }
          }
          if (steps === 3) {
            for (const f of scene.marks)
              assert.doesNotMatch(drawAt(scene, f, { debug: true }), /NaN|Infinity|undefined/);
            const held = direct({ ...brief, exposure: 2 });
            assert.deepEqual(held.poseAt(23), scene.poses[22]);
            assert.deepEqual(held.poseAt(8), scene.poses[8]);
          }
          cases++;
          samples += report.samples;
        }
  }
const layers = template('needle').reverse(),
  arm = layers.find((x) => x.name === 'upperArm.L');
arm.name = 'left upper arm';
arm.art = [{ d: 'M-24 -62 L-69 -62 -73 -78 -20 -78Z', fill: '#1234ab' }];
const scene = direct({ school: 'needle', layers });
assert.match(drawAt(scene, 0), /#1234ab/);
const hand = layers.find((x) => x.name === 'hand.L');
const length = scene.rig.limbs[0].arm[1];
hand.box[0] -= 13;
const changed = assemble({ school: 'needle', layers });
assert.equal(changed.warnings.length, 1);
assert(changed.limbs[0].arm[1] > length);
hand.pin = [-123, -68];
assert.equal(assemble({ school: 'needle', layers }).warnings.length, 0);
for (const opts of [
  { layers: layers.slice(1) },
  { layers: [...layers, arm] },
  { gait: 'fly' },
  { school: 'reed', gait: 'walk' },
  {
    tracks: {
      lean: [
        [10, 8],
        [6, 1],
      ],
    },
  },
  { role: 'alien' },
  { school: 'bad' },
])
  assert.throws(() => direct({ school: 'needle', ...opts }));
arm.art[0].d = 'M0 0" onclick="';
assert.throws(() => assemble({ school: 'needle', layers }));
console.log({ cases, samples });
