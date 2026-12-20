import assert from 'node:assert/strict';
import { artist, schools } from '../schools/catalog.mjs';
import { plate } from '../schools/compose.mjs';
import { template } from './assemble.mjs';
import { direct } from './motion.mjs';
import { drawAt } from './draw.mjs';

// Probe the same distinctive strokes in both paths. These signatures test provenance,
// not visibility: also inspect the full-colour thumbnails before approving a design.
const marks = {
  spool: ['M-47 -40 Q-107', 'M-25 16 v27 h51'],
  kiln: ['M187 235 h69', 'rx="25" ry="25"', artist('kiln').costume.braid],
  coil: ['M158 264 Q226', 'M0 0 L-48 -15'],
  grid: ['x="43" y="52" width="13"'],
  needle: ['M-98 17 L3', 'M-124 0 l-7'],
  bun: ['M188 315 q48'],
  fault: ['M115 208 L184'],
  frost: ['M96 334 L83', 'M172 150 L218'],
  riot: ['M141 302 L69'],
};
for (const [school, labels] of Object.entries(marks)) {
  const shot = direct({ school, cue: 'catch' });
  for (const art of [plate({ school }), ...shot.marks.map((f) => drawAt(shot, f))]) {
    for (const label of labels) assert.ok(art.includes(label), school + ' lost ' + label);
  }
  assert.match(drawAt(shot, shot.contact), /fill="#ffb523" stroke="#241932"/);
  const layers = template(school);
  layers.find((p) => p.name === 'body').art = [{ d: 'M0 0L42 18L41 6Z', fill: '#aace01' }];
  const custom = drawAt(direct({ school, layers }), 0);
  assert.match(custom, /#aace01/);
  assert.ok(!custom.includes(labels[0]));
}
for (const { id: school, fox } of schools) {
  if (fox && marks[school]) assert.ok(!drawAt(direct({ school, role: 'fox' }), 0).includes(marks[school][0]));
}
for (const school of [...Object.keys(marks), 'quill']) {
  const head = artist(school).rigHead;
  const role = school === 'quill' ? 'fox' : 'native';
  assert.notEqual(head(1, role, { gazeX: -3 }), head(1, role, { gazeX: 3 }), school);
  assert.notEqual(head(1, role, { gaze: -4 }), head(1, role, { gaze: 7 }), school);
}
console.log('Nine costumes verified on key poses. Custom torsos, fox, prop outline and ten gaze styles OK.');
