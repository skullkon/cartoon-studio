// Geometry only. This check needs neither a browser nor a Canvas dependency.
import assert from 'node:assert/strict';
import firstSnow from './scene.js';

const scene = firstSnow();
const first = Math.round(scene.start * scene.fps);
const last = Math.round(scene.endTime * scene.fps);
let previous;
let strokes = 0;
for (let frame = first; frame < last; frame++) {
  const pose = scene.sample(frame / scene.fps);
  const {ax, ay, jx, jy, wristX, wristY} = pose.joints;
  assert.ok(Math.abs(Math.hypot(ax - jx, ay - jy) - 302) < 1e-6, 'shoulder at ' + frame);
  assert.ok(Math.abs(Math.hypot(jx - wristX, jy - wristY) - 258) < 1e-6, 'wrist at ' + frame);
  if (previous) {
    // At 30 fps the fastest return moves about 18 units across the 1200-unit stage.
    assert.ok(Math.hypot(pose.wx - previous.wx, pose.wy - previous.wy) < 21, 'hand jump at ' + frame);
    if (pose.press >= 0.5 && previous.press < 0.5) strokes++;
  }
  if (pose.press > 0.95) {
    assert.equal(pose.h.op, 0, 'eyes during contact at ' + frame);
    const depth = pose.wy - (pose.h.y - 89);
    assert.ok(depth > 5 && depth < 32, 'finger height at ' + frame);
  }
  previous = pose;
}
assert.equal(strokes, 3);
console.log('First Snow · ' + (last - first) + ' poses · ' + strokes + ' strokes');
