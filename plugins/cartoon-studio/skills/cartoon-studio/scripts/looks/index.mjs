import { lookup } from './catalog.mjs';
import { drawing } from './draw.mjs';
import { sample } from './motion.mjs';
import { world } from './world.mjs';

export function frameSVG({
  style,
  frame = 30,
  motion,
  camera,
  seed = 5,
  prefix = 'art',
  actor,
  scene = world,
}) {
  if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(prefix) || !Number.isSafeInteger(seed))
    throw Error('Проверь prefix и seed');
  const look = lookup(style);
  const pose = sample(motion ?? look.motion, camera ?? look.camera, frame);
  const p = drawing(look, prefix, seed);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400" overflow="hidden" stroke-linejoin="round" stroke-linecap="round"><defs>${p.defs}</defs>${scene(p, pose, actor)}</svg>`;
}
