import assert from 'node:assert/strict';
import { schools } from '../schools/catalog.mjs';
import { assemble, template } from './assemble.mjs';
import { direct } from './motion.mjs';
import { drawAt } from './draw.mjs';
import { audit } from './audit.mjs';
import { dist } from '../rig/solve.mjs';

function checkContact(scene, report) {
  const { contact, plannedContact, poseAt, marks } = scene;
  assert.equal(report.plannedContact, plannedContact);
  assert.equal(report.contact, contact);
  assert.equal(contact, Math.ceil(plannedContact / scene.brief.exposure) * scene.brief.exposure);
  assert.equal(marks[5], contact);
  assert(marks.every((f) => poseAt(f).t === f));
  const before = poseAt(contact - 1),
    at = poseAt(contact);
  assert(dist(before.prop, before.grip) > 0.001);
  assert(dist(at.prop, at.grip) <= 0.001);
  assert(report.maxErrorPx.gripError <= 0.001);
}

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
          const held = scene.brief.exposure === 2 ? scene : direct({ ...brief, exposure: 2 });
          if (biped) {
            checkContact(scene, report);
            checkContact(held, held === scene ? report : audit(held));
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
            assert.deepEqual(held.poseAt(23), scene.poses[22]);
            assert.deepEqual(held.poseAt(8), scene.poses[8]);
          }
          cases++;
          samples += report.samples;
        }
  }
// The diagram and the automated checks must represent the same visible pose.
const grid = direct({ school: 'grid', cue: 'catch' });
assert.equal(grid.plannedContact, 77);
assert.equal(grid.contact, 78);
assert.throws(() => audit({ ...grid, contact: grid.plannedContact }));
assert.throws(() => audit({ ...grid, contact: grid.contact + 2 }));
const fox = { school: 'needle', role: 'fox', cue: 'catch' };
const light = direct(fox),
  heavy = direct({ ...fox, weight: 'heavy' });
checkContact(heavy, audit(heavy));
const t = heavy.contact;
const drop = (f) => heavy.poseAt(f).prop[1] - heavy.poseAt(f - 1).prop[1];
assert(drop(t) > drop(t - 1) && drop(t - 1) > drop(t - 2));
assert.deepEqual(heavy.poseAt(t).root, light.poseAt(t).root);
assert(heavy.poseAt(t + 5).root[1] > light.poseAt(t + 5).root[1] + 10);
assert.equal(heavy.marks.length, light.marks.length);
const partner = direct({
  ...fox,
  gaze: [
    [-7, 'prop'],
    [13, [80, 40]],
    [23, 'ahead'],
  ],
  gazeDelay: 2,
});
assert.equal(
  partner.poseAt(t + 2).gazeX,
  partner.poseAt(t + 1).gazeX,
  'delayed turn starts at previous value',
);
assert(partner.poseAt(t + 4).gazeX < -4);
assert.equal(partner.poseAt(t + 14).gaze, 0);
assert.equal(partner.poseAt(t + 4).headAngle, light.poseAt(t + 4).headAngle);
assert.deepEqual(partner.poseAt(t + 4).chain, light.poseAt(t + 4).chain);
assert(light.poseAt(t).gaze < light.poseAt(t - 7).gaze);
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
  { gaze: [[0, 'prop']] },
  { gaze: [[0, [10, NaN]]] },
  {
    gaze: [
      [4, 'ahead'],
      [2, 'ahead'],
    ],
  },
  { gazeDelay: -1 },
  { weight: 'heavy' },
  { cue: 'catch', weight: 'lead' },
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
