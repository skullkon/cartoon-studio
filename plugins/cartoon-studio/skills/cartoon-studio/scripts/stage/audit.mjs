import { dist, rotate } from '../rig/solve.mjs';
export function audit(scene) {
  const { poses, rig, brief } = scene;
  const result = { fps: 24, samples: poses.length, kind: rig.kind, warnings: rig.warnings };
  if (rig.kind !== 'biped') {
    if (!poses.every((p) => [p.lag, p.drive, p.angle].every(Number.isFinite)))
      throw Error('Некорректная поза');
    return result;
  }
  let drift = 0,
    miss = 0,
    penetration = 0,
    gripError = 0,
    lengthError = 0,
    contactError = 0;
  for (const z of poses) {
    if (!z.chain.some((c) => c.planted)) throw Error('Нет опоры');
    z.chain.forEach((c, i) => {
      const previous = poses[z.t - 1]?.chain[i],
        actual = c.leg.end;
      if (c.planted && previous?.planted) drift = Math.max(drift, dist(actual, previous.leg.end));
      miss = Math.max(miss, c.leg.miss);
      const { heel, toe, sole, arm, leg } = rig.limbs[i];
      for (const x of [heel, toe]) {
        const [dx, dy] = rotate([x, sole], c.footAngle);
        const depth = actual[1] + dy - c.ground - (actual[0] + dx - c.target[0]) * c.slope;
        penetration = Math.max(penetration, depth);
        if (c.planted) contactError = Math.max(contactError, Math.abs(depth));
      }
      const points = [c.leg.start, c.leg.joint, c.leg.end];
      for (let k = 0; k < 2; k++)
        lengthError = Math.max(
          lengthError,
          Math.abs(dist(c.arm[k], c.arm[k + 1]) - arm[k]),
          Math.abs(dist(points[k], points[k + 1]) - leg[k]),
        );
    });
    if (brief.cue === 'catch' && z.t >= scene.contact) {
      const shown = scene.poseAt(z.t);
      gripError = Math.max(gripError, dist(shown.prop, shown.grip));
    }
    if (!Number.isFinite(z.gaze) || !Number.isFinite(z.gazeX ?? 0))
      throw Error('Проверь направление взгляда');
  }
  const metrics = { drift, miss, penetration, contactError, lengthError };
  if (brief.cue === 'catch') {
    metrics.gripError = gripError;
    result.plannedContact = scene.plannedContact;
    result.contact = scene.contact;
    const prior = scene.poseAt(scene.contact - 1);
    if (scene.poseAt(scene.contact).t !== scene.contact || dist(prior.prop, prior.grip) <= 0.001)
      throw Error('Неверная метка захвата');
  }
  for (const [key, value] of Object.entries(metrics)) {
    if (!Number.isFinite(value) || value > 0.001)
      throw Error(
        rig.school + ' ' + brief.gait + ' ' + key + ' ' + value + ' px. Проверь длины и точки привязки.',
      );
  }
  return { ...result, maxErrorPx: metrics };
}
