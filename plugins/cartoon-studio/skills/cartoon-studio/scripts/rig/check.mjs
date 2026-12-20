import assert from 'node:assert/strict';
import { cast } from './cast.mjs';
import { dist, solve, add, rotate } from './solve.mjs';
import { pose, methods, actions } from './acting.mjs';
import { frameSVG } from './draw.mjs';
let count = 0;
const close = (v, u) => assert(Math.abs(v - u) < 1e-6, String(v) + ' != ' + u);
for (const id of Object.keys(cast))
  for (const action of actions)
    for (const motion of Object.keys(methods)) {
      for (let frame = 0; frame <= 48; frame++) {
        const options = { id, action, motion, frame };
        const state = pose(options);
        const { legs, arms, feet, t, roll, grip, lamp, spec } = state;
        close(state.error, 0);
        for (const chain of [...arms, ...legs]) {
          const len = arms.includes(chain) ? spec.arm : spec.leg;
          close(dist(chain.start, chain.joint), len[0]);
          close(dist(chain.end, chain.joint), len[1]);
        }
        for (let i = 0; i < 2; i++) {
          const foot = legs[i].end;
          close(dist(foot, feet[i]), 0);
          if (action !== 'walk') close(dist(foot, [202 + 94 * i, 368]), 0);
          else {
            if (t <= 24 * i) close(dist(foot, [174 + i * 76, 368]), 0);
            if (t >= 24 * (i + 1)) close(dist(foot, [326 + i * 76, 368]), 0);
            for (const x of [-18, 42]) assert(add(foot, rotate([x, 12], roll[i]))[1] <= 380.00001);
          }
        }
        if (action === 'lift') {
          assert.equal(grip, t >= 20);
          if (grip) close(dist(lamp, arms[1].end), 0);
          if (t <= 20 || (motion === 'heavy' && t <= 29)) close(dist(lamp, [424, 284]), 0);
        }
        if (frame % 6 === 0) {
          const svg = frameSVG(options);
          assert.equal(svg, frameSVG({ ...options, frame: t }));
          assert.doesNotMatch(svg, /NaN|undefined|<script|<image|<animate|Infinity/);
        }
        count++;
      }
    }
close(solve([0, 0], [4, 0], [1, 1], 1).miss, 2);
assert(pose({ controls: { right: [999, 102] } }).error > 0);
for (const input of [
  { frame: -1 },
  { id: 'missing' },
  { motion: 'bad' },
  { edits: { arm: [0, 0] } },
  { controls: { tilt: 'bad' } },
])
  assert.throws(() => pose(input));
console.log(count, 'sampled poses OK');
