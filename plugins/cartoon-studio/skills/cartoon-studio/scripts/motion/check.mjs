import assert from 'node:assert/strict';
import { review } from './audit.mjs';
import { sheet } from './output.mjs';
import { scene as parcel } from '../../examples/motion/parcel/scene.mjs';
import { scene as express } from '../../examples/motion/express/scene.mjs';
import { scene as ball } from '../../examples/motion/ball/scene.mjs';
import { scene as box } from '../../examples/motion/box/scene.mjs';
const exchange = review(box, 0, box.frames - 1, undefined, { all: true });
assert.equal(exchange.winner, 1);
assert.ok(exchange.runs.every((r) => r.ok));
assert.equal(exchange.runs.length, 2);
for (const run of exchange.runs) {
  assert.ok(run.poses <= 17 && run.peakElements <= 418 && run.elements <= 60192);
}
const boxAt = (f) => box.sample(f, box.takes[exchange.winner]).points;
assert.ok(boxAt(50).box[1] > boxAt(54).box[1] && boxAt(50).keeper[1] < boxAt(54).keeper[1]);
assert.equal(review(ball).winner, 1);
const first = review(parcel);
assert.equal(first.winner, 1);
assert.deepEqual(
  first.runs[0].failures.map((f) => f.index),
  [0, 1, 2, 3, 4],
);
assert.equal(first.runs[0].elements, first.runs[1].elements);
assert.equal(first.runs[0].poses, first.runs[1].poses);
assert.ok(review(parcel, 0, 83, first).ok);
assert.throws(() => review(parcel, 20, 34, first), /одинаковые/);
assert.throws(() => review({ ...parcel, checks: [] }), /проверк/);
assert.throws(() => review({ ...parcel, cuts: [30] }), /склейке/);
assert.throws(() => review({ ...parcel, checks: [parcel.checks.at(-1)] }, 63, 63), /нет проверок/);
assert.equal(review(parcel, 63, 64).runs[0].measurements.at(-1).high, 0);
assert.equal(review(parcel, 36, 36).runs[0].failures[0].value, 15);
assert.ok(sheet(parcel, first, 30).includes('С опорой · f 30'));
assert.throws(() => sheet(parcel, first, 84), /focus/);
const tuned = { ...parcel, takes: [parcel.takes[1]] };
assert.equal(review(tuned).winner, 0);
assert.equal(review({ ...tuned, poses: 8 }, 0, 83, first).ok, false);
const heavier = review(
  {
    ...tuned,
    sample(f, t) {
      const out = parcel.sample(f, t);
      return { ...out, svg: out.svg.replace('</svg>', '<g/></svg>') };
    },
  },
  0,
  83,
  first,
);
assert.deepEqual(heavier.runs[0].extra, ['peakElements', 'elements']);
assert.throws(() => review({ ...tuned, checks: [{ kind: 'x', a: 'typo', from: 3, min: 1 }] }), /Нет точки/);
let counter = 0;
assert.throws(
  () =>
    review({
      ...tuned,
      sample(f, t) {
        const out = parcel.sample(f, t);
        out.points.unstable = [0, ++counter];
        return out;
      },
    }),
  /порядка/,
);
const test = review(express);
assert.ok(test.ok);
assert.equal(test.runs[0].poses, 58);
assert.ok(review(express, 120, 132).ok);
assert.equal(review({ ...parcel, takes: [parcel.takes[0]] }).winner, null);
console.log(
  'Motion checks passed. Box, Ball, Parcel and Express, ' +
    (box.frames + ball.frames + parcel.frames + express.frames) +
    ' frames.',
);
