import { actor, hat, at, p, e, l, rep, K, R, F, T, B } from './cast.mjs';
import { stills, station } from './terminal.mjs';
import { sample, smooth, camera, total } from './motion.mjs';
import { closeup } from './closeup.mjs';
import { impact } from './impact.mjs';
const seed = (i) => Math.abs(Math.sin(i * 1.2147 + 13.27) * 14421.023) % 1;
const rain = Array.from({length:477},(_,k)=>{const j=k%159,i=Math.floor(k/159);return [11+seed(j*7+i)*27,1780*seed(j*4+i),1120*seed(j*3-i),.68+seed(j+19*i)*1.46]});
const reflective = rep(110, (j) =>
  p(
    'M' + ((j * 97) % 1600) + ' ' + (780 + ((j * 43) % 127)) + 'l' + (60 + (j % 15) * 5) + ' -1 -43 3Z',
    j % 3 ? K : B,
  ),
);
export const defs = '<defs>' + stills + '<clipPath id="wet"><path d="M0 770H1600V935H0Z"/></clipPath><g id="ripples">' + reflective + '</g></defs>';
function drops(f) {
  return rep(
    3,
    (i) =>
      '<path fill="' +
      (i === 1 ? T : F) +
      '" opacity="' +
      [0.3, 0.51, 0.42][i] +
      '" d="' +
      rep(159, (j) => {
        const [rate,dx,dy,size]=rain[i*159+j], h=rate*size;
        const x = ((dx - f * 0.43 * rate + 7200) % 1780) - 30,
          y = ((dy + f * rate) % 1120) - 110;
        return (
          'M' +
          (x | 0) +
          ' ' +
          (y | 0) +
          'l-' +
          ((h * 0.43) | 0) +
          ' ' +
          (h | 0) +
          ' ' +
          (((h * 0.43) | 0) + 1.4) +
          ' -' +
          (h | 0) +
          'Z'
        );
      }) +
      '"/>',
  );
}
function splash(x, y, t, k, arc) {
  if (t < 0 || t > 13) return '';
  const u = t / 13;
  return at(
    x,
    y,
    '<g opacity="' +
      (1 - u ** 2) +
      '">' +
      rep(43, (i) => {
        const r = (0.24 + seed(i * 13)) * (17 + u * 231) * k,
          a = arc + seed(23 * i) * Math.PI;
        const sx = r * Math.cos(a),
          sy = r * Math.sin(a) + u * u * 80;
        return at(
          sx,
          sy,
          p('M-3 -1L' + (5 + seed(i * 11) * 33 * (1 - u)) + ' 0 -3 2Z', i % 5 ? F : B) +
            e(-7, 1, 2.1, 2.1, F),
          a * 57.2958,
        );
      }) +
      '</g>',
  );
}
function fly(t) {
  if (t < 65) return '';
  // Ballistic flight instead of easing to a halt on the floor.
  const u=Math.min(1,(t-65)/21);
  return at(369-205*u+146*u*u,202-720*u+1316*u*u,hat(),-14-334*u);
}
function surface(o) {
  return o.legs
    .map((leg) => {
      const [x, y] = leg[2];
      return '<g opacity="' + smooth(y, 627, 735) + '">' + e(x, Math.max(754, y + 30), 95, 7, K) + '</g>';
    })
    .join('');
}
function ghosts(f) {
  const age = f - 65;
  const air =
    age >= 0 && age < 6
      ? '<g opacity="' +
        (1 - age / 6) +
        '">' +
        p('M402 278Q413 532 679 644Q410 541 402 278 M417 323Q433 472 569 576Q424 470 417 323Z', F) +
        l('M441 387Q468 478 569 558M534 574Q630 661 706 674', T, 2) +
        '</g>'
      : '';
  const slip =
    f >= 41 && f <= 47
      ? at((f - 45) * 31, 0, p('M647 284L864 266 747 282Z M729 333L944 284 797 328Z', F))
      : '';
  return air + slip;
}
function wide(f, poses) {
  const [x, y, z, rot] = camera(f);
  poses ??= [0, 1, 2].map((i) => sample(i, f));
  const figures = '<g id="figures">' + poses.map(actor).join('') + '</g>';
  const ground = poses.map(surface).join('');
  const mirror =
    '<g opacity=".36" clip-path="url(#wet)">' +
    at(0, 1282, '<use href="#figures"/>', 0, 1, -0.66) +
    '<use href="#ripples"/></g>';
  const jolt = f === 65 ? '<path fill="#fff9dc" opacity=".23" d="M0 0H1600V900H0Z"/>' : '';
  const world =
    station(f) +
    mirror +
    ground +
    jolt +
    ghosts(f) +
    figures +
    fly(f) +
    splash(424, 258, f - 65, 1, 2.58) +
    splash(630, 756, f - 41, 0.42, Math.PI) +
    splash(792, 769, f - 58, 0.54, Math.PI) +
    splash(260, 767, f - 85, 0.68, Math.PI) +
    splash(1054, 769, f - 164, 0.52, Math.PI) +
    splash(1282, 765, f - 170, 0.71, Math.PI) +
    drops(f);
  return at(800, 450, at(-x, -y, world), rot, z);
}
export function draw(f, poses, points) {
  if (!Number.isInteger(f) || f < 0 || f >= total) throw Error('Кадр вне сцены');
  const scene =
    f < 87 || f >= 145
      ? wide(f, poses)
      : f < 113
        ? closeup((f - 87) / 25, points)
        : impact((f - 113) / 32, points);
  return '<path fill="' + K + '" d="M0 0H1600V900H0Z"/>' + scene;
}
export function still(f, poses, points) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 1600 900">' +
    defs +
    draw(f, poses, points) +
    '</svg>'
  );
}
