import { add, rotate, dist } from '../rig/solve.mjs';
import { artist } from '../schools/catalog.mjs';
import { at, g, b, l, p, e, wash, ray, rep } from '../schools/paint.mjs';
import { angle, sub } from './assemble.mjs';
function bones(...points) {
  const path = 'M' + points.map((pt) => pt.join(' ')).join('L');
  return (
    l(path, '#142642', 6) +
    l(path, '#2bfac2', 3) +
    points.map((pt) => e(...pt, 4, 4, '#ffffbe', '#15223a', 1.8)).join('')
  );
}
function player(r, z, debug) {
  const {
    school: id,
    role,
    parts,
    style: { ink, coat, light, trim, w, t, f, s, floor },
    spine: h,
  } = r;
  const squared = id === 'grid',
    sewn = id === 'spool',
    sharp = ['fault', 'frost', 'kiln'].includes(id);
  // The catalogue and animated role share the very same costume paths. A school
  // supplies the waist pin and half-width / spine in its local illustration units.
  const suit = role === 'native' && !parts.body.art ? artist(id).costume : undefined;
  const skin = suit?.glove ?? light;
  const shoe = suit?.shoe ?? (id === 'coil' ? light : trim);
  const custom = (key, pin, turn, defaultArt) => {
    const piece = parts[key];
    return piece.art
      ? at(...pin, at(...piece.pin.map((n) => -n), piece.art.map((a) => p(a.d, a.fill)).join('')), turn)
      : defaultArt;
  };
  const limb = (chain, arm, near, section = 'all') => {
    const { side } = chain;
    const [a, c, d] = arm ? chain.arm : [chain.leg.start, chain.leg.joint, chain.leg.end];
    const names = (arm ? ['upperArm', 'forearm', 'hand'] : ['thigh', 'shin', 'foot']).map(
      (n) => n + '.' + side,
    );
    const width = arm ? t : t * (id === 'needle' ? 0.76 : 0.85);
    const pants = suit?.leg ?? (id === 'kiln' || id === 'frost' ? coat : ink);
    const color = near ? (arm ? (suit?.arm ?? coat) : pants) : ink;
    function link(i, x, y) {
      const turn = angle(sub(y, x)),
        len = dist(x, y),
        radius = width / 2;
      const angleDelta = turn - angle(sub(parts[names[i + 1]].pin, parts[names[i]].pin));
      const outline = sharp
        ? p(
            'M-' +
              radius +
              ' -' +
              radius +
              'L' +
              (len + radius * 0.42) +
              ' -' +
              radius * 0.81 +
              'v' +
              width * 0.84 +
              'L-' +
              radius * 0.5 +
              ' ' +
              radius +
              'Z',
            color,
            ink,
            2,
          )
        : b(-radius, -radius, len + width, width, color, squared ? 0 : radius, ink, 2.4);
      const stitch = sewn
        ? l('M0 ' + -radius * 0.53 + 'H' + len, suit && near ? trim : light, 1.5, '4 4')
        : '';
      const sleeve = !suit && arm && i ? b(len - 10, -radius - 1, 10, width + 2, trim, 2) : '';
      return custom(names[i], x, angleDelta, at(...x, outline + stitch + sleeve, turn));
    }
    const { sole, heel, toe } = r.limbs[near ? 1 : 0];
    const open = near && z.catchPhase !== undefined && z.palm;
    const glove = open
      ? at(
          ...d,
          b(-10, -5, 25, 11, skin, 5, ink, 2) +
            l('M5 0 q10 2 15 -7', ink, 8) +
            l('M5 0 q10 2 15 -7', skin, 4),
          -7,
          Math.max(0.7, width / 21),
        )
      : suit?.fist
        ? at(...d, suit.fist, angle(sub(d, c)) + 40, width / 101)
        : at(
            ...d,
            e(0, 0, width * 0.67, width * 0.67, skin, ink, 2.7) +
              e(4, -width * 0.4, width * 0.35, width * 0.35, skin, ink, 1.7),
            angle(sub(d, c)) - 90,
          );
    const shoeEdge = suit && id === 'coil' ? ink : 'none';
    const boot = at(
      ...d,
      b(heel, -sole, toe - heel, sole * 2, shoe, squared ? 0 : sole * 0.72, shoeEdge, 2) +
        b(heel, sole * 0.53, toe - heel, sole * 0.47, squared && suit ? suit.arm : ink, 1),
      chain.footAngle,
    );
    const control = [0, 1].map((i) => 2 * c[i] - (a[i] + d[i]) * 0.5);
    const curve = 'M' + a.join(' ') + 'Q' + control.join(' ') + ' ' + d.join(' ');
    const tube = id === 'coil' && !names.slice(0, 2).some((k) => parts[k].art);
    const patch =
      (sewn || id === 'coil') && !names.slice(0, 2).some((k) => parts[k].art)
        ? e(...c, width / 2 - 0.5, width / 2 - 0.5, color)
        : '';
    if (section === 'upper') return link(0, a, c);
    return (
      (section === 'lower'
        ? link(1, c, d) + patch
        : tube
          ? l(curve, ink, width + 2) + (color === ink ? '' : l(curve, color, width))
          : link(0, a, c) + link(1, c, d) + patch) +
      custom(
        names[2],
        d,
        arm ? angle(sub(d, c)) - angle(sub(parts[names[2]].pin, parts[names[1]].pin)) : chain.footAngle,
        arm ? glove : boot,
      )
    );
  };
  const [far, near] = z.chain;
  const torso = suit
    ? g(
        `translate(${z.root.join(' ')}) rotate(${z.lean}) scale(${w / suit.cut[0]} ${h / suit.cut[1]}) translate(${-suit.pin[0]} ${-suit.pin[1]})`,
        suit.body,
      )
    : squared
      ? b(-w, -h - 8, 2 * w, h + 18, coat, 0, ink, 6) +
        b(-w + 8, -h + 16, 2 * w - 16, 14, ink) +
        b(0, -h + 20, 26, 6, light)
      : sharp
        ? p('M-' + w + ' -' + h + 'H' + w + 'L' + w * 0.72 + ' 11H-' + w * 0.58 + 'Z', coat, ink, 3) +
          p(
            'M-' + w + ' -' + h + ' L' + w * 0.3 + ' 10 H-' + w * 0.58 + 'Z',
            id === 'frost' ? '#cfdce3' : ink,
          ) +
          l('M-' + w * 0.62 + ' -4 H' + w * 0.66, light, 5)
        : id === 'bun' || sewn || id === 'coil'
          ? e(0, -h * 0.45, w + 3, h * 0.75, coat, ink, 3) +
            e(7, -h * 0.37, w * 0.58, h * 0.43, id === 'coil' ? trim : light) +
            (sewn ? l('M-16 -32 Q0 -42 32 -22', ink, 2, '4 4') : '')
          : p(
              'M-' +
                w +
                ' -' +
                h +
                ' H' +
                w +
                ' L' +
                w * 0.76 +
                ' -19 L' +
                w +
                ' 5 L-10 5 L-' +
                w * 1.35 +
                ' 25 L-' +
                w * 0.72 +
                ' -23Z',
              coat,
              ink,
              3,
            ) + rep(3, (i) => e(w * 0.39, -10 - i * h * 0.23, 3, 3, light));
  const scarf = suit
    ? suit.scarf
      ? at(...z.neck, suit.scarf, z.lag, s)
      : ''
    : at(...z.neck, p('M8 0 Q-38 16 -96 -10 L-86 2 L-102 8 Q-46 27 9 10Z', trim, ink, 2), z.lag * 0.98);
  const tail =
    role === 'fox'
      ? at(
          ...z.root,
          p(
            'M-6 2 C-58 45 -123 13 -125 -65 Q-98 -31 -66 -33 Q-28 -29 -6 2Z',
            id === 'quill' ? ink : '#ee8a45',
            ink,
            3,
          ) + p('M-122 -59 Q-105 -38 -81 -35 L-96 -19 L-96 -31 L-110 -18Z', light),
          z.lag - 10,
        )
      : '';
  const headPos = add(z.neck, rotate([id === 'needle' ? 12 : 3, -f], z.headAngle));
  const head = artist(id).rigHead(z.face, role, {
    blink: z.blink,
    gaze: -3 * z.gaze,
    gazeX: z.gazeX ?? 0,
    a: z.lag,
  });
  const body = suit ? torso : custom('body', z.root, z.lean, at(...z.root, torso, z.lean));
  const squash = id === 'bun' ? 1 - 0.34 * (z.compression - 0.05) : 1;
  const face = custom(
    'head',
    z.neck,
    z.headAngle,
    at(...headPos, squared ? at(0, -11, head) : head, z.headAngle, s / squash, s * squash),
  );
  const braid =
    suit?.braid && !parts.head.art
      ? at(...add(headPos, rotate([-66 * s, 5 * s], z.headAngle)), suit.braid, z.lag * 0.5, s)
      : '';
  const collar = suit ? '' : at(...z.neck, b(-w * 0.86, -7, w * 1.72, 17, trim, 6, ink, 2), z.lean);
  const split = ['bun', 'spool', 'riot', 'frost', 'quill'].includes(id);
  const figure =
    tail +
    limb(far, true, false) +
    limb(far, false, false) +
    limb(near, false, true) +
    braid +
    (suit ? '' : scarf) +
    body +
    l('M' + z.neck.join(' ') + 'L' + headPos.join(' '), ink, t) +
    (suit ? scarf : collar) +
    (split ? limb(near, true, true, 'upper') : '') +
    face +
    (suit?.bow ? at(...z.neck, suit.bow, z.lean, s) : '') +
    limb(near, true, true, split ? 'lower' : 'all');
  const overlay = debug
    ? bones(z.root, z.neck, headPos) +
      z.chain
        .map(
          (c) =>
            bones(z.root, c.leg.start, c.leg.joint, c.leg.end) +
            bones(z.neck, ...c.arm) +
            (c.planted
              ? l(
                  'M' + (c.target[0] - 12) + ' ' + (c.ground - 12 * c.slope) + 'l29 ' + 29 * c.slope,
                  '#ff4862',
                  5,
                )
              : ''),
        )
        .join('')
    : '';
  return (
    wash(
      0.24,
      at(z.root[0], z.ground + 1, e(0, 0, w + 34, 8, ink), (Math.atan(near.slope) * 180) / Math.PI),
    ) +
    wash(debug ? 0.6 : 1, figure) +
    overlay
  );
}
function animal(r, z, debug) {
  const art = artist(r.school).actor(z.face, r.role, z);
  if (!debug) return art;
  const overlay =
    r.kind === 'crane'
      ? bones([201, 382], [190, 252], [236, 245], z.head) +
        bones([236, 245], add([236, 245], rotate([-122, 0], z.lag)))
      : r.kind === 'owl'
        ? bones([206, 361], [241, 257], [246, 161]) +
          bones([150, 223], add([150, 223], rotate([0, 105], z.lag))) +
          bones([341, 213], add([341, 213], rotate([0, 105], 3 - z.lag)))
        : at(z.x, z.y, bones([-119, 22], [0, -30], [106, 22]), z.angle, z.scale, 1 / z.scale);
  return wash(0.58, art) + overlay;
}
export function drawAt(scene, frame, { debug = false, prefix = 'stage', plain = false } = {}) {
  const { rig: r, brief } = scene,
    z = scene.poseAt(frame);
  const [far, mid, near] = artist(brief.world).world(0);
  const palm = brief.cue === 'catch' && z.t >= scene.contact - 6;
  const actor = r.kind === 'biped' ? player(r, { ...z, palm }, debug) : animal(r, z, debug);
  const sign =
    z.t < scene.focus || brief.cue === 'none'
      ? ''
      : brief.cue === 'catch'
        ? at(
            ...z.prop,
            ray(0, 0, 17, '#ffb523', 5, 0.55, '#241932', 2.4) + ray(0, 0, 9, '#fff9b7', 5, 0.55),
            -45 * z.catchPhase,
            1.8 - 0.8 * z.catchPhase,
          )
        : artist(r.school).sign(z.face);
  const thumb =
    palm && z.t >= scene.contact - 1 && !r.parts['hand.R'].art
      ? at(
          ...z.chain[1].arm[2],
          p(
            'M-6 2 Q-10 -9 0 -16 Q6 -20 7 -12 L8 -3Z',
            r.role === 'native' && !r.parts.body.art
              ? (artist(r.school).costume?.glove ?? r.style.light)
              : r.style.light,
            r.style.ink,
            2,
          ),
          0,
          Math.min(1.2, Math.max(0.69, r.style.t / 21)),
        )
      : '';
  let art = plain ? b(0, 0, 640, 440, '#f3ecdd') + actor : far + mid + actor + sign + thumb + near;
  if (brief.direction === 'left') art = at(640, 0, art, 0, -1, 1);
  if (!/^[a-zA-Z0-9_-]+$/.test(prefix)) throw Error('prefix');
  return svg(
    640,
    440,
    art.replaceAll('id="', 'id="' + prefix + '_').replaceAll('url(#', 'url(#' + prefix + '_'),
  );
}
export function svg(w, h, body) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    w +
    '" height="' +
    h +
    '" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" overflow="hidden" stroke-linecap="round" stroke-linejoin="round">' +
    body +
    '</svg>'
  );
}
export function sheet(cells, cols = 3) {
  const w = cols * 650 + 10,
    h = Math.ceil(cells.length / cols) * 490 + 10;
  return svg(
    w,
    h,
    b(0, 0, w, h, '#101d2b') +
      cells
        .map(({ scene, frame, label, debug = false, plain = false }, i) =>
          at(
            10 + (i % cols) * 650,
            10 + Math.floor(i / cols) * 490,
            drawAt(scene, frame, { prefix: 'a' + i, debug, plain }) +
              '<text x="12" y="473" font-family="Arial" font-weight="bold" font-size="23" fill="#fff3d4">' +
              String(label ?? frame)
                .replaceAll('&', '&amp;')
                .replaceAll('<', '&lt;') +
              '</text>',
          ),
        )
        .join(''),
  );
}
