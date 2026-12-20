// First Snow · Canvas 2D. The host supplies the PNG and canvas implementation.
// A classic script also works offline from file:// without an HTTP server.
function firstSnow(art, lib = globalThis) {
  const canvas = (w) =>
    lib.createCanvas
      ? lib.createCanvas(w, w)
      : Object.assign(document.createElement('canvas'), { width: w, height: w });
  const { sin, cos, PI, atan2, hypot, sqrt, min, max, abs, exp, pow } = Math;
  const clamp = (x) => max(0, min(1, x)),
    mix = (a, b, u) => a + (b - a) * u;
  function ease(a, b, x) {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  function keys(t, ...p) {
    for (let i = 2; i < p.length; i += 2)
      if (t < p[i]) return mix(p[i - 1], p[i + 1], ease(p[i - 2], p[i], t));
    return p[p.length - 1];
  }
  const bell = (t, c, b) => exp(-(((t - c) / b) ** 2));
  let c,
    t,
    seed = 5;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function group(x = 0, y = 0, r = 0, s = 1, h = s) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(s, h);
  }
  const end = () => c.restore();
  function grad(g, colors) {
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  const L = (x, y, u, v, ...a) => grad(c.createLinearGradient(x, y, u, v), a);
  const R = (x, y, r, ...a) => grad(c.createRadialGradient(x, y, 0, x, y, r), a);
  function draw(p, f, l, w) {
    if (f) {
      c.fillStyle = f;
      c.fill(p);
    }
    if (l) {
      c.lineWidth = w;
      c.strokeStyle = l;
      c.stroke(p);
    }
    return p;
  }
  function D(d, f, l, w = 2) {
    return draw(new lib.Path2D(d), f, l, w);
  }
  function S(d, l, w = 1) {
    D(d, null, l, w);
  }
  function E(x, y, rx, ry, f, l, w = 1, r = 0) {
    const p = new lib.Path2D();
    p.ellipse(x, y, rx, ry, r, 0, PI * 2);
    return draw(p, f, l, w);
  }
  function clip(p) {
    c.save();
    c.clip(p);
  }
  function box(x, y, w, h, f) {
    c.fillStyle = f;
    c.fillRect(x, y, w, h);
  }
  function glow(x, y, r, f, s = 1) {
    group(x, y, 0, 1, s);
    E(0, 0, r, r, R(0, 0, r, f, f.slice(0, 7) + '00'));
    end();
  }
  const ink = '#362027',
    deep = '#281920',
    copper = '#aa684d';
  function curve(a, u) {
    let i = min((a.length - 2) / 6 - 1, Math.floor(u)) * 6;
    let v = u - i / 6,
      k = 1 - v;
    return [0, 1].map(
      (j) =>
        a[i + j] * k * k * k +
        3 * a[i + j + 2] * k * k * v +
        3 * a[i + j + 4] * k * v * v +
        a[i + j + 6] * v * v * v,
    );
  }
  // A calligraphic stroke follows the normal of a chain of cubic Beziers.
  function ribbon(a, wd, col, o = 0, from = 0, to = 1) {
    const n = (a.length - 2) / 6,
      m = Math.ceil(16 * n),
      p = new lib.Path2D(),
      right = [];
    for (let i = 0; i <= m; i++) {
      let u = i / m,
        v = mix(from, to, u) * n,
        [x, y] = curve(a, v),
        [j, k] = curve(a, v + 0.001),
        d = hypot(j - x, k - y) || 1;
      let w = typeof wd === 'function' ? wd(u) : wd * pow(sin(PI * u), 0.7),
        offset = typeof o === 'function' ? o(u) : o;
      let dx = (y - k) / d,
        dy = (j - x) / d;
      p[i ? 'lineTo' : 'moveTo'](x + dx * (offset - w / 2), y + dy * (offset - w / 2));
      right.push([x + dx * (offset + w / 2), y + dy * (offset + w / 2)]);
    }
    for (let i = m; i >= 0; i--) p.lineTo(...right[i]);
    p.closePath();
    draw(p, col);
  }
  function blink(...ts) {
    return max(...ts.map((v) => ease(v - 0.092, v, t) * (1 - ease(v + 0.027, v + 0.158, t))));
  }
  const furInk = '#562c28',
    milk = '#ffe4bf';
  function ear(x, y, r, flip) {
    group(x, y, r, flip, 1);
    D(
      'M-34 7 Q-43 -38 -28 -89 Q-26 -97 -20 -94 Q14 -78 48 -22 L12 21',
      L(-41, -70, 24, -20, '#ffc079', '#d3783f', '#ab4f2c'),
      furInk,
      2.4,
    );
    D(
      'M-29 -6 Q-37 -45 -23 -81 Q-1 -67 29 -19 Q-11 -15 -29 -6',
      L(-25, -68, 9, -14, '#bc6561', '#854040', '#592a2a'),
      furInk,
      1.3,
    );
    D(
      'M-31 6 Q-37 -12 -32 -56 L-17 -32 L-20 -51 Q-3 -38 -6 -20 L6 -29 L5 3',
      L(-20, -47, -14, -13, milk, '#ed9964'),
    );
    for (let i = 0; i < 9; i++)
      ribbon(
        [-25 + i * 4, -9, -18 + i * 3, -25, -31 + i * 5, -43, -31 + i * 5, -44 - (i % 4) * 6],
        1.3,
        '#ffdea3bf',
      );
    end();
  }
  function catEye(x, y, s, open, look) {
    group(x, y, 0.06, s, 1);
    glow(0, -2, 32, '#7f341db0', 0.85);
    const yy = 8 - 40 * open,
      bot = 8 + 17 * open;
    let line = `M-24 0 Q-3 ${yy * 1.35} 21 3`;
    clip(
      D(
        line + ` Q-1 ${bot * 1.48} -24 0`,
        L(0, -22, 0, 20, '#302124', '#654735', '#cbae61', '#f7dc8a'),
        furInk,
        1.2,
      ),
    );
    const ix = look * 6,
      iy = -look * 4;
    E(ix, iy, 16, 19, L(0, -18, 0, 16, '#15141c', '#201c23', '#392632'));
    E(ix + 1, iy - 6, 17, 9, L(0, -15, 0, 4, '#748eab95', '#35333a00'));
    E(ix - 7, iy - 9, 5.4, 4.7, '#fff8e4');
    E(ix + 7, iy + 7, 2, 2, '#fffcddc5');
    end();
    S(line, '#381e20', 3.3);
    S(`M-17 11 Q-2 ${bot * 1.5 + 3} 15 13`, '#ffcc92', 1.8);
    end();
  }
  function kittenHead(open, meow, turn, press, tw) {
    ear(71, -52, 0.32 + tw * 0.23 + press * 0.19, -0.84);
    ear(-69, -41, -0.16 + tw * 0.27 - press * 0.56, 1);
    const p =
      'M-105 -22 Q-88 -77 -43 -82 L-53 -87 L-24 -86 L-31 -92 Q-18 -89 2 -89 Q76 -95 104 -35 L111 -42 L109 -22 Q117 -5 116 3 L123 -4 L118 13 L124 16 L116 21 Q109 52 68 65 L46 79 Q36 85 11 80 L-20 79 L-16 74 Q-59 72 -91 53 L-85 51 L-116 35 L-109 33 L-125 21 L-110 21 L-122 5 L-112 9 Q-115 -9 -105 -22Z';
    clip(D(p, R(56, -53, 181, '#ffcb7e', '#ec9149', '#b45930', '#843a26'), furInk, 2.5));
    D(
      'M-131 -13 Q-69 27 -35 14 Q-11 0 11 21 Q28 31 39 -5 L46 -27 Q58 -26 62 -1 Q74 25 83 21 Q111 19 127 1 L132 81 L-120 95Z',
      L(22, 4, 0, 79, '#fff3d6', '#ffe4bb', '#db9d7b'),
    );
    D(
      'M-127 19 Q-83 42 -43 34 L-59 41 Q-27 53 -9 43 Q22 64 37 61 Q68 72 116 28 L99 83 L-83 110Z',
      '#ac57374a',
    );
    for (let [x, y, j, k, w] of [
      [-54, -91, -20, -41, 18],
      [-18, -106, 17, -32, 23],
      [21, -112, 35, -52, 14],
      [46, -111, 56, -31, 17],
      [95, -95, 76, -40, 12],
      [-127, -31, -54, 0, 16],
      [-121, -2, -50, 13, 12],
      [-126, 18, -64, 28, 8],
      [126, -21, 105, -8, 8],
    ]) {
      ribbon([x, y, x + 4, y + 11, j - 6, k - 4, j, k], w, '#9b4229c7');
    }
    glow(12, -83, 90, '#ffd98973', 0.39);
    seed = 551;
    for (let i = 0; i < 178; i++) {
      const x = rand() * 215 - 108,
        y = rand() * 139 - 79,
        u = (x - 38) * 0.15;
      ribbon(
        [x, y, x + u * 0.3, y + 1, x + u * 0.7, y + 6, x + u, y + 6],
        0.3 + rand() * 1.5,
        i % 3 ? '#fff5b847' : '#76242a33',
      );
    }
    end();
    group(-turn * 17, turn * 6);
    catEye(-12, -7, 1.04, open, 0.95 - turn);
    catEye(84, -12, 0.8, open, 0.63 - turn);
    ribbon([-35, -35, -25, -42, -12, -45, -6, -43], 4, '#fff0c1');
    ribbon([73, -45, 82, -49, 88, -44, 93, -44], 3, '#fff0c1');
    group(48, 21, -0.067);
    E(0, 20, 13, 7 + meow * 11, '#da9f7f');
    if (meow > 0.01) {
      clip(E(0, 16 + meow * 6, 12.5, 4 + meow * 11, '#50212b', furInk, 1.2));
      E(0, 26 + meow * 7, 11, 8, '#ef8880');
      end();
    }
    for (let f of [-1, 1]) {
      group(0, 0, 0, f, 1);
      D('M0 9 C9 21 30 18 31 3 Q17 -6 0 -2Z', R(13, 1, 25, '#fff7dd', '#ffe3bd'));
      S('M0 5 L0 9 Q10 22 22 13', '#703431', 1.8);
      for (let j = 0; j < 3; j++) {
        let a = j * 7 - 4;
        E(17 + (j % 2) * 4, a, 1.1, 1, '#9d573c');
        ribbon([18, a, 53, a - 10, 86, a - 16 + j * 11, 113 - 6 * j, a - 8 + j * 14], 1.5, '#fff1cdd9');
      }
      end();
    }
    D('M-11 -4 Q-11 -9 0 -8 Q12 -9 10 -4 L3 3 Q0 6 -4 3Z', L(0, -8, 0, 5, '#ffad94', '#b45147'), furInk, 1.5);
    E(-4, -6, 3, 1.3, '#ffdfc7');
    end();
    end();
  }
  function paw(x, y, r) {
    group(x, y, r);
    D(
      'M-16 -22 Q-21 -10 -23 2 Q-26 13 -15 13 Q-6 19 3 14 Q16 17 20 12 Q31 9 23 -6 Q20 -12 12 -23',
      L(0, -15, 3, 16, '#d58b54', '#ffebc4', '#d29a77'),
      furInk,
      1.8,
    );
    S('M2 14 Q-2 8 3 3 M16 12 Q19 7 12 1', '#af7456', 1.5);
    end();
  }
  function kitten(h) {
    let { x, y, a, press, tw, op, turn, m } = h;
    glow(254, 1082, 243, '#242239a7', 0.18);
    glow(271, 1082, 142, '#2b1f37ca', 0.114);
    let lift = ease(4.5, 6.6, t),
      v = sin(t * 3) * 28 + 9;
    let tail = [
      209,
      1039,
      81,
      1094,
      46 + v * 0.45,
      1007,
      76 + v,
      935 - lift * 84,
      93 + v * 1.5,
      886 - lift * 83,
      75 + v,
      866 - lift * 80,
      48 + v,
      883 - lift * 83,
    ];
    ribbon(tail, (u) => 43 - 18 * u, furInk);
    ribbon(tail, (u) => 39 - 18 * u, L(61, 822, 131, 1057, '#ffe9c2', '#ee9549', '#b65c39', '#793426'));
    for (let i = 2; i < 9; i++)
      ribbon(tail, (u) => 38 - (17 * i) / 10, '#8e3b28b8', 0, i * 0.097, i * 0.097 + 0.036);
    E(48 + v, 883 - lift * 83, 11, 11, '#ffdfaa');
    group(256, 1079, 0, 1, 1 + 0.019 * sin(t * 4) + 0.065 * lift);
    c.translate(-256, -1079);
    D(
      'M279 864 Q175 860 152 979 L146 971 L145 993 Q132 1067 186 1077 Q245 1087 312 1050 L335 905',
      L(179, 921, 287, 1002, '#f8aa58', '#c36533', '#76352a'),
      furInk,
      2.7,
    );
    for (let j = 0; j < 4; j++)
      ribbon(
        [
          184 - 11 * j,
          912 + j * 24,
          202,
          929 + j * 24,
          223 - j * 10,
          909 + j * 28,
          247 - j * 8,
          929 + j * 25,
        ],
        15,
        '#904128bc',
      );
    D(
      'M163 1041 Q147 982 211 975 Q249 968 250 1031 L259 1069 Q184 1088 163 1041',
      L(183, 978, 209, 1064, '#e48845', '#ad4b2a'),
      '#7a362b',
      1.4,
    );
    end();
    paw(222, 1074, 0);
    D(`M${x - 47} ${y + 44} Q392 914 362 1012 L362 1068 L320 1068 L301 964`, '#aa4a28', furInk, 2);
    paw(350, 1068, -0.04);
    D(
      `M${x - 67} ${y + 20} Q${x - 56} 910 256 966 L268 1068 L308 1074 L313 1010 L325 1024 L323 1011 Q357 986 361 950 L366 958 L365 932 L380 939 L${x + 62} ${y + 19}`,
      L(290, 911, 337, 1030, '#753023', '#d7783d', '#ffc479'),
      furInk,
      2,
    );
    D(
      `M${x - 44} ${y + 51} Q276 951 317 990 L315 979 L329 1012 Q352 986 360 948 L366 957 L364 931 L376 936 L${x + 61} ${y + 21}`,
      L(328, 913, 344, 992, '#bb6f4a', '#ffe8c9', '#f7c994'),
    );
    for (let i = 0; i < 3; i++)
      ribbon(
        [258 + i * 2, 975 + i * 27, 277, 986 + i * 27, 283, 983 + i * 27, 296, 980 + i * 27],
        9,
        '#98472c',
      );
    paw(289, 1079, 0.01);
    glow(x - 4, y + 51, 112, '#421e25a7', 0.58);
    group(x, y, a, 1, 1 - 0.045 * press);
    kittenHead(op, m, turn, press, tw);
    end();
  }

  // Stage marks. The first reach stops at the nose. Each stroke follows the crown.
  function pose() {
    const reach = ease(5.1, 6.17, t),
      sniff = bell(t, 6.3, 0.28) + 0.68 * bell(t, 6.65, 0.14);
    const bend = ease(4.9, 6.45, t),
      happy = ease(6.27, 7.53, t);
    let press = 0,
      stroke = 0,
      over = 0,
      raise = 0,
      rest = 0;
    for (let [i, d] of [
      [7.29, 1.14],
      [8.99, 1.18],
      [10.78, 1.48],
    ]) {
      let p = (t - i) / d;
      let held = i === 10.78;
      press += ease(-0.11, 0.16, p) * (held ? 1 : 1 - ease(0.84, 1.18, p));
      if (p > -0.38 && (held || p < 1.38)) {
        stroke +=
          ease(0.01, 1, p) *
          (held ? 0.86 + 0.071 * sin(14 * t) * ease(12.1, 12.58, t) : 1 - ease(0.984, 1.37, p));
        over = ease(6.78, 7.23, t);
      }
      if (!held) raise += 53 * bell(p, 1.236, 0.167);
    }
    rest = ease(12.12, 12.92, t);
    const lift = ease(2.42, 3.18, t),
      tilt = bell(t, 3.56, 0.36);
    const x = 298 + 11 * lift + 26 * sniff + 11 * bend - 24 * stroke + 5 * sin(5 * t) * rest;
    const y =
      882 - 28 * lift - 10 * reach - 11 * sniff + 4 * sin(4 * t) + press * (14 - 21 * stroke) - 10 * rest;
    const a = 0.06 - 0.38 * lift + 0.17 * tilt + 0.21 * reach + 0.28 * press - 0.19 * rest;
    const m = bell(t, 3.28, 0.179) + 0.45 * bell(t, 3.52, 0.11);
    const h = {
      x,
      y,
      a,
      m,
      tw: sin(14 * t) * (bell(t, 2.52, 0.18) + bell(t, 5.19, 0.25) + bell(t, 8.75, 0.23)),
      turn: 1 - lift,
      press,
      op: (1 - blink(2.63, 5.07, 6.36)) * (1 - 0.46 * (1 - lift)) * (1 - min(1, press * 1.35 + 0.53 * happy)),
    };
    let fx = keys(t, 4, 570, 5.02, 540, 5.47, 505, 6.09, 416, 6.61, 407, 6.86, 444, 7.17, 360);
    let fy = keys(t, 4, 825, 5.06, 806, 5.5, 794, 6.07, 846, 6.62, 846, 7.08, 712, 7.31, 749);
    let wx = mix(fx, x + 33 - 119 * stroke, over),
      wy = mix(fy, y - 71 - 4 * sin(PI * stroke) + 10 * stroke, over) - raise;
    let wr =
      keys(t, 4, -0.74, 5.38, -0.53, 6.14, -0.25, 6.67, -0.23, 7.2, -0.064) -
      0.122 * stroke +
      press * 0.038 * sin(6 * t);
    return { h, wx, wy, wr, press, stroke };
  }
  function tree(x, y, s, r, color) {
    group(x, y, r, s);
    D(
      'M-65 9 Q-32 -19 -33 -107 L-26 -440 L-51 -960 L7 -947 Q-1 -547 21 -479 Q8 -616 101 -839 L134 -861 Q31 -636 32 -444 L29 -162 Q29 -17 74 9Z',
      color,
    );
    D('M-51 -3 Q-19 -18 -21 -442 L-6 -111 L-2 -253 L5 -4Z', '#acabdb14');
    for (let j = 0; j < 7; j++) {
      let f = j % 2 ? 1 : -1;
      group(0, -195 - rand() * 464, rand() * 0.45, 1.3 * f, 1);
      let u = 75 + rand() * 172;
      D(`M0 26 Q75 -128 ${u} -250 Q${u - 113} -121 0 -43`, color);
      S(`M31 -61 Q89 -115 190 -118 L305 -182 M78 -113 L122 -185 L120 -264`, color, 4);
      end();
    }
    end();
  }
  function lamp(x, y, s) {
    group(x, y, 0, s);
    D(
      'M-27 4 L-24 -23 L-13 -50 L-11 -466 L11 -466 L14 -61 L26 -14 L26 4',
      L(-20, 0, 23, 0, '#262736', '#525064', '#262430'),
    );
    S('M0 -450 C-1 -556 133 -555 133 -423', '#343340', 15);
    S('M0 -477 C11 -565 129 -536 131 -445', '#a89b9c', 4);
    E(0, -451, 24, 12, '#454558');
    D('M100 -421 L121 -441 L148 -441 L171 -421Z', '#2e2f42');
    glow(135, -392, 179, '#ffb16b56');
    glow(135, -392, 78, '#ffc386af');
    E(135, -393, 34, 37, R(135, -404, 48, '#fffde2', '#ffe1a3', '#feac6b'));
    glow(136, -393, 53, '#fffad9b0');
    end();
  }
  let cache = {};
  function park(id) {
    if (cache[id]) return cache[id];
    let tmp = c,
      w = 1540,
      z = canvas(w);
    c = z.getContext('2d');
    c.scale(w / 1500, w / 1500);
    c.translate(150, 150);
    seed = 348;
    const low = id === 1,
      H = low ? 320 : 499;
    box(-150, -150, 1500, 1500, L(0, -150, 0, H + 250, '#2d334c', '#606d90', '#b3a5ab', '#9298b6'));
    for (let i = 0; i < 33; i++) {
      let x = i * 59 - 200,
        y = H - 62 - rand() * 315;
      box(x, y, 111, H - y, '#494c63a1');
      for (let j = 0; j < 7; j++)
        for (let m = 0; m < 3; m++)
          if (rand() < 0.21) {
            let v = x + 16 + m * 26,
              u = y + 17 + j * 36;
            if (u > H) continue;
            box(v, u, 11, 18, rand() > 0.5 ? '#f5ba88bf' : '#f9dcaab0');
            glow(v, u, 23, '#ffc88057');
          }
    }
    for (let i = 0; i < 57; i++)
      tree(rand() * 1480 - 150, H + rand() * 53, 0.28 + rand() * 0.67, rand() * 0.32 - 0.16, '#3b3b5194');
    box(-150, H - 31, 1500, 155, L(0, H - 30, 0, H + 110, '#9b95b100', '#9797b9'));
    const vx = 572;
    for (let j of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        let s = 0.28 + i * 0.255;
        tree(vx + j * (145 + i * 115) + rand() * 61, H + s * 222, s * 1.35, rand() * 0.21 - 0.1, '#302d39');
      }
    }
    box(-150, H + 54, 1500, 1100, L(0, H, 0, 1320, '#8e98b8', '#c5cde2', '#aebbd8', '#7888a9'));
    for (let j = 0; j < 78; j++) {
      let x = rand() * 1640 - 240;
      E(x, H + 90 + rand() * 122, 112 + rand() * 82, 13 + rand() * 25, rand() < 0.47 ? '#c2cdea' : '#9ba7c9');
    }
    D(
      `M${vx - 5} ${H + 58} Q${vx + 88} ${H + 160} -570 1280 L1999 1370 Q${vx + 216} ${H + 229} ${vx + 79} ${H + 57}`,
      L(600, H, 480, 1180, '#444965', '#727797', '#a2adc9', '#a8b8d5'),
    );
    for (let i = 0; i < 1100; i++) {
      let x = rand() * 1500 - 150,
        k = rand(),
        y = H + 90 + 770 * k;
      E(
        x,
        y,
        rand() * (k + 0.12) * 108,
        rand() * 8 + 0.6,
        rand() > 0.59 ? '#f4edf620' : '#44496a1c',
        null,
        0,
        (-0.08 * (x - vx)) / 500,
      );
    }
    for (let j = 0; j < 6; j++) {
      const s = 0.14 * pow(1.56, j);
      lamp(vx - 337 * s, H + 56 + s * 149, s);
      glow(vx - 212 * s, H + 87 + s * 186, 94 * s, '#ffb57952', 0.18);
    }
    for (let x of [-36, 1155]) tree(x, H + 293, 1.77, x === 1155 ? -0.083 : 0.08, '#27242e');
    if (low) lamp(786, H + 296, 1.12);
    const out = canvas(w);
    let b = out.getContext('2d');
    b.filter = 'blur(' + (low ? 5 : 3.3) + 'px)';
    b.drawImage(z, 0, 0);
    c = tmp;
    return (cache[id] = out);
  }
  function background(id) {
    let k = id === 1 ? 16 * (t - 2.4) : 0;
    c.drawImage(park(id), -150 + k, -150, 1500, 1500);
    if (id > 0) {
      seed = 412;
      for (let i = 0; i < 680; i++) {
        let x = rand() * 1340 - 70,
          y = 716 + rand() * 571;
        E(x, y, rand() * 11, rand() * 2.2, i % 3 ? '#ffffff30' : '#4b50732b');
      }
      glow(347, 1001, 559, '#ffdbb051', 0.3);
    }
  }
  function snow(layer) {
    seed = 328 + layer;
    let count = [173, 74, 16][layer];
    for (let j = 0; j < count; j++) {
      let fall = rand() * 96 + 33 + layer * 63,
        u = rand() * 1800,
        v = rand() * 1500;
      let y = ((v + fall * t) % 1500) - 150,
        x = ((u + t * (28 + fall * 0.19) + sin(t * 1.9 + j) * fall * 0.14) % 1800) - 300;
      let size = (0.6 + rand() * 2.3) * [1, 1.28, 5][layer];
      c.globalAlpha =
        (0.44 + 0.56 * sin(t * 0.97 + j * 0.29) ** 2) * (layer == 0 ? 0.64 : layer == 1 ? 0.8 : 0.51);
      if (layer == 2) glow(x, y, size, '#fff9eeeb');
      else E(x, y, size, size * (1.15 + rand() * 0.47), '#fffdf3', null, 0, -0.4);
    }
    c.globalAlpha = 1;
  }
  function grain() {
    if (!cache.grain) {
      const s = canvas(600),
        b = s.getContext('2d'),
        im = b.createImageData(600, 600);
      seed = 990;
      for (let i = 0; i < im.data.length; i += 4) {
        let v = rand() + rand() - 1;
        im.data[i] = im.data[i + 1] = im.data[i + 2] = v > 0 ? 255 : 0;
        im.data[i + 3] = abs(v) * 20;
      }
      b.putImageData(im, 0, 0);
      cache.grain = s;
    }
    group(0, 0);
    c.globalCompositeOperation = 'overlay';
    c.globalAlpha = 0.87;
    for (let i = 0; i < 4; i++) c.drawImage(cache.grain, (i % 2) * 600, Math.floor(i / 2) * 600, 600, 600);
    end();
  }
  // Keep the original shot clock. The excerpt starts on the kitten.
  const start = 1.7,
    endTime = 13.4,
    fps = 30;
  function frame(cv, sec) {
    t = sec;
    c = cv.getContext('2d');
    group(0, 0, 0, cv.width / 1200);
    c.lineJoin = c.lineCap = 'round';
    if (t < 4.1) {
      const s = ease(1.7, 4.6, t);
      group(600, 600, 0, 2.12 + 0.34 * s);
      c.translate(-269 - 12 * s, -875 + 23 * s);
      background(1);
      snow(0);
      kitten(pose().h);
      end();
    } else {
      let zoom = 1 + 0.018 * ease(4.5, 8.7, t),
        x = 600 - 48 * ease(4.3, 8.7, t),
        y = 591 + 3 * ease(4.3, 8.7, t);
      if (t < 5.4) {
        const drift = ease(4.09, 5.75, t);
        zoom = 2.11 - 0.18 * drift;
        x = 728 - 59 * drift;
        y = 303 + 20 * drift;
      } else if (t >= 8.7 && t < 11.1) {
        zoom = 2.62 + 0.2 * ease(8.7, 11.38, t);
        x = 346 - 24 * ease(8.89, 10.15, t);
        y = 828;
      } else if (t >= 11.1) {
        zoom = 1.104 - ease(11.1, 13.4, t) * 0.038;
        x = 499;
        y = 581 + 5 * sin(t * 2);
      }
      group(600, 600, 0, zoom);
      c.translate(-x, -y);
      background(2);
      snow(0);
      scene();
      end();
    }
    snow(1);
    snow(2);
    box(0, 0, 1200, 1200, R(593, 553, 852, '#1c112100', '#23182d03', '#17172d60'));
    box(0, 0, 1200, 1200, L(300, 0, 1020, 970, '#ffbb7a0a', '#5057970c', '#291b330a'));
    grain();
    end();
  }
  // Masks in the painted figure’s native 1254 × 1254 coordinates.
  function part(mask) {
    clip(new lib.Path2D(mask));
    c.drawImage(art, 0, 0);
    end();
  }
  function pivot(x, y, a, s = 1) {
    group(x, y, a, s);
    c.translate(-x, -y);
  }
  const legMask =
    'M443 762 Q457 698 528 679 L579 605 L755 605 L1005 756 L1244 817 L1254 1254 L345 1254 L355 814 L442 762 Z';
  const headMask =
    'M277 -44 H842 L848 111 C763 170 839 263 733 344 L719 358 Q723 379 683 398 Q642 373 620 397 L572 449 L500 508 L391 468 L346 317Z';
  const chestMask =
    'M517 497 Q550 459 583 425 L622 401 L683 274 L735 82 L893 67 L1254 151 V885 L1169 851 Q1124 804 998 786 L945 796 L697 654 L549 637 L534 558Z';
  const nearArm =
    'M821 385 C836 316 943 267 975 354 L1023 573 L1051 674 Q1045 777 985 801 L828 728 Q712 640 658 627 Q590 625 570 661 L540 722 L525 720 L527 659 Q534 630 562 602 L575 582 Q621 562 707 558 L730 551 L832 586 L898 624 L825 477Z';
  const curls =
    'M371 446 C490 437 501 306 532 386 L569 422 Q600 423 642 393 C603 444 691 423 737 548 L678 565 Q555 599 529 565 L500 512 L411 512Z';
  const forearm =
    'M224 718 L226 694 L314 670 L360 629 L438 592 L486 543 L511 548 L530 617 L510 669 Q480 694 444 746 L403 799 L238 813 L236 775Z';
  const handMask = 'M-10 683 L222 717 Q260 704 265 768 L248 775 L207 784 L169 819 L-10 838Z';
  function joints(p) {
    const { wx, wy, wr, stroke, press } = p;
    const k = 0.815,
      angle = wr,
      tipX = 23,
      tipY = 809;
    let dx = 243 - tipX,
      dy = 749 - tipY;
    let wristX = wx + k * (dx * cos(angle) - dy * sin(angle)),
      wristY = wy + k * (dy * cos(angle) + dx * sin(angle));
    // Resolve the bend on the rear side of the leg. The shoulder stays behind the hair.
    let ax = 812 - 9 * stroke,
      ay = 406 + 6 * stroke,
      d = hypot(wristX - ax, wristY - ay);
    let lower = 258,
      upper = 302;
    let u = (d * d + upper * upper - lower * lower) / (2 * d),
      height = sqrt(max(0, upper * upper - u * u));
    let jx = ax + ((wristX - ax) * u) / d + ((wristY - ay) * height) / d,
      jy = ay + ((wristY - ay) * u) / d - ((wristX - ax) * height) / d;
    return { ax, ay, jx, jy, wristX, wristY, k, tipX, tipY, angle };
  }
  function armRig(p) {
    const { wx, wy } = p;
    const { ax, ay, jx, jy, wristX, wristY, k, tipX, tipY, angle } = joints(p);
    const direction = atan2(jy - wristY, jx - wristX);
    group(ax, ay, atan2(jy - ay, jx - ax));
    let length = hypot(ax - jx, ay - jy);
    D(
      `M0 -70 Q${length * 0.68} -86 ${length} -58 C${length + 75} -52 ${length + 76} 56 ${length} 54 L0 74Z`,
      L(0, -71, 0, 74, '#280f18', '#40141d', '#250e18'),
      '#210f17',
      2,
    );
    end();
    group(wristX, wristY, direction + 0.463, k);
    c.translate(-243, -749);
    // rounded inside of elbow
    E(494, 621, 70, 62, L(474, 574, 499, 679, '#4a1423', '#38111c', '#2c0f1b'));
    part(forearm);
    ribbon([403, 630, 437, 573, 497, 545, 571, 538], 4, '#ae513b70');
    ribbon([448, 694, 489, 638, 520, 612, 554, 594], 34, '#38101a55');
    E(243, 748, 21, 30, '#40181c');
    end();
    group(wx, wy, angle, k);
    c.translate(-tipX, -tipY);
    part(handMask);
    end();
  }
  function eyeAct(open) {
    if (open > 0.999) return;
    group(537, 260, -0.406);
    c.globalAlpha = clamp(2.5 * (1 - open));
    D('M-16 -10 Q4 -18 31 -6 Q22 10 -16 8', L(3, -14, 0, 9, '#744133', '#b77256', '#cb8064'));
    c.globalAlpha = 1;
    const a = 5 - 11 * open;
    if (open > 0.04) {
      clip(D(`M-12 5 Q6 ${a * 1.7} 23 -1 Q9 9 -12 5`, '#d7ad99'));
      E(-1, 4, 8, 9, '#374252');
      E(-2, 4, 4, 5, '#211821');
      E(1, 1, 1.3, 1.3, '#fee6b6');
      end();
    }
    ribbon([-20, 3, -8, 4, 3, a * 1.5, 26, -2], 4, '#291517');
    for (let j = 0; j < 7; j++)
      ribbon(
        [-6 + j * 3, a * 0.68 + 1, -13 + j * 3, a + 3, -13 + j * 3, a, -16 + j * 3, a - 4],
        1.45,
        '#28141a',
      );
    end();
  }
  function figure(p) {
    let settle = ease(4.09, 5.72, t);
    let nod = bell(t, 6.35, 0.53) + 0.53 * bell(t, 7.81, 0.58) + 0.78 * bell(t, 12.31, 0.53);
    let rot = (1 - settle) * 0.191 - 0.098 - 0.061 * nod - 0.038 * p.press - 0.014 * sin(3.9 * t);
    let breathe = 0.01 * sin(3 * t) - 0.018 * p.stroke + 0.042 * (1 - settle);
    glow(907, 1094, 353, '#271b30b0', 0.117);
    group(246, 55, 0, 0.843);
    part(legMask);
    pivot(693, 622, breathe);
    part(chestMask);
    // painted neck and undercoat underneath the moving collar
    D(
      'M517 452 Q527 415 524 378 L617 299 L719 243 L746 293 L778 379 L661 509Z',
      L(532, 400, 628, 414, '#4c2922', '#281516'),
    );
    D('M633 357 L690 255 L729 337 L719 374 Q689 417 650 390Z', L(685, 321, 686, 399, '#562722', '#a96249'));
    part('M644 382 Q686 426 721 365 L803 280 Q799 395 827 490 L738 548 L651 469Z');
    // strands close to the cheek
    pivot(588, 393, 0.038 * sin(3 * t) - 0.069 * bell(t, 5.69, 0.55));
    part(curls);
    end();
    pivot(697, 310, rot);
    part(headMask);
    eyeAct(1 - blink(4.88, 6.56, 8.35, 11.86));
    end();
    end();
    part(nearArm);
    end();
  }
  function scene() {
    const p = pose();
    kitten(p.h);
    if (p.press > 0) {
      c.globalAlpha = 0.55 * p.press;
      glow(p.wx + 55, p.wy + 10, 68, '#61261eea', 0.27);
      c.globalAlpha = 1;
    }
    armRig(p);
    figure(p);
  }

  function sample(seconds) {
    t = seconds;
    const p = pose();
    return { ...p, joints: joints(p) };
  }
  return { frame, sample, start, endTime, fps, beats: [3.3, 4.7, 5.6, 6.3, 9.6, 12.2] };
}
if (typeof module !== 'undefined') module.exports = firstSnow;
