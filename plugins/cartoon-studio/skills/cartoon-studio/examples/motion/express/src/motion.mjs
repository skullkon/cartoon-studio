import { beats } from './block.mjs';
import { add, dist, rotate, mix, solve } from './solve.mjs';
import { angle, sub } from './cast.mjs';
export const fps = 24,
  total = 222,
  keys = [0, 45, 66, 96, 128, 199];
export const smooth = (x, a, b) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const lerp = (a, b, t) => a + (b - a) * t;
const delta = (a, b) => ((b - a + 540) % 360) - 180;
export function track(t, table) {
  let i = 1;
  while (i < table.length - 1 && table[i][0] < t) i++;
  const a = table[i - 1],
    b = table[i];
  return mix(a.slice(1), b.slice(1), smooth(t, a[0], b[0]));
}
// A breakdown is a new drawing, with the hips, neck and head followed by
// the two bend/endpoint pairs for the legs and then the two arms.
function actorTrack(id) {
  const iris = id === 'iris',
    big = id === 'bull',
    dir = big ? -1 : 1,
    poses = [];
  function original(t, i) {
    const q = structuredClone(beats[i].find((p) => p.id === id));
    // Track each physical leg through the reversal of depth.
    if (iris && i !== 2) q.legs.reverse();
    if (iris && i === 2) q.arms.reverse();
    poses.push({ ...q, t });
  }
  function pose(t, body, feet, hands) {
    const [x, y, u, v, a, b, r] = body,
      h = [x, y],
      n = [u, v];
    const limbs = (arm, coords) =>
      [0, 1].map((i) => {
        const sign = (i ? -1 : 1) * (arm ? (iris || big ? -1 : 1) : big ? -1 : 1);
        const offset = arm
          ? rotate([sign * (big ? 54 : iris ? 32 : 42), 19], angle(sub(n, h)) + 90)
          : [sign * (big ? 26 : 18), 0];
        const [ex, ey, tx, ty, roll = 0] = coords.slice(i * (arm ? 4 : 5));
        return [add(arm ? n : h, offset), [ex, ey], [tx, ty], arm ? {} : { roll, sign }];
      });
    poses.push({ id, t, h, n, face: [a, b, r], legs: limbs(false, feet), arms: limbs(true, hands) });
  }
  original(0, 0);
  if (iris) {
    // Hide the ticket, draw the shoulder away, then slip beneath the punch.
    pose(
      16,
      [790, 470, 779, 296, 766, 254, -4],
      [849, 611, 865, 743, 0, 741, 610, 724, 741, 0],
      [695, 395, 714, 478, 861, 401, 789, 430],
    );
    pose(
      24,
      [782, 472, 758, 301, 738, 261, -6],
      [844, 610, 865, 743, 0, 723, 606, 724, 741, 0],
      [671, 393, 681, 473, 841, 372, 783, 428],
    );
    pose(
      33,
      [801, 490, 767, 317, 747, 278, -1],
      [877, 608, 865, 743, 0, 667, 567, 649, 687, 14],
      [683, 391, 636, 329, 884, 351, 917, 431],
    );
    pose(
      38,
      [773, 501, 784, 335, 769, 293, -8],
      [913, 598, 865, 743, 0, 635, 597, 536, 743, 0],
      [682, 384, 611, 337, 907, 390, 953, 321],
    );
    original(45, 1);
    pose(
      50,
      [778, 573, 872, 446, 888, 411, -12],
      [929, 649, 953, 742, 0, 620, 594, 536, 743, 0],
      [775, 502, 673, 460, 957, 522, 1031, 452],
    );
    // Transfer the weight on a short hop. The kicking leg folds under the thigh.
    pose(
      54,
      [797, 497, 885, 375, 909, 343, -5],
      [888, 588, 865, 693, 8, 661, 556, 571, 678, 26],
      [811, 440, 717, 394, 976, 487, 1028, 416],
    );
    pose(
      58,
      [776, 494, 889, 388, 916, 346, 4],
      [863, 607, 790, 747, 0, 632, 512, 694, 631, 46],
      [782, 404, 700, 357, 976, 452, 991, 355],
    );
    pose(
      61,
      [761, 474, 899, 377, 933, 337, 8],
      [853, 607, 790, 747, 0, 606, 444, 624, 577, 43],
      [786, 391, 704, 328, 987, 453, 991, 359],
    );
    pose(
      63,
      [761, 458, 909, 380, 937, 331, 9],
      [820, 597, 790, 747, 0, 598, 385, 519, 510, 62],
      [758, 353, 688, 289, 984, 440, 989, 355],
    );
    original(65, 2);
    original(66, 2);
    pose(
      70,
      [765, 474, 897, 375, 922, 329, -3],
      [852, 608, 790, 747, 0, 610, 409, 568, 527, 60],
      [743, 358, 674, 298, 963, 452, 1012, 368],
    );
    pose(
      75,
      [762, 513, 860, 352, 877, 306, 4],
      [859, 609, 790, 747, 0, 625, 588, 619, 743, 0],
      [749, 366, 697, 283, 938, 452, 1001, 384],
    );
    pose(
      79,
      [800, 523, 851, 361, 871, 315, 7],
      [922, 599, 894, 706, -14, 667, 603, 619, 743, 0],
      [749, 395, 816, 321, 961, 420, 997, 332],
    );
    pose(
      86,
      [797, 506, 803, 334, 831, 291, -2],
      [910, 596, 951, 738, 0, 679, 605, 619, 743, 0],
      [732, 440, 827, 378, 927, 403, 951, 300],
    );
    // Return from the close-up on the follow-through, heel still raised.
    pose(
      145,
      [838, 500, 929, 350, 946, 298, 4],
      [961, 593, 957, 740, 0, 719, 586, 619, 699, 32],
      [851, 452, 926, 391, 1038, 424, 1019, 320],
    );
    pose(
      151,
      [820, 523, 916, 386, 941, 338, 10],
      [944, 594, 957, 740, 0, 698, 606, 619, 743, 0],
      [830, 450, 907, 398, 1050, 427, 1080, 330],
    );
    pose(
      162,
      [802, 478, 862, 320, 876, 273, 9],
      [895, 597, 957, 740, 0, 703, 609, 619, 743, 0],
      [769, 416, 786, 506, 985, 370, 951, 308],
    );
    pose(
      175,
      [792, 473, 803, 299, 818, 253, 23],
      [893, 578, 957, 740, 0, 695, 605, 619, 743, 0],
      [722, 389, 665, 465, 872, 416, 791, 436],
    );
    pose(
      183,
      [804, 483, 799, 304, 816, 262, 23],
      [907, 593, 957, 740, 0, 718, 605, 619, 743, 0],
      [709, 394, 650, 467, 902, 405, 834, 453],
    );
    original(199, 5);
    poses.at(-1).h[1] += 9;
    poses.at(-1).legs[1] = [[803, 462], [724, 584], [619, 743], {sign:1}];
    poses.at(-1).legs[0][2] = [957,740];
    pose(
      212,
      [823, 460, 806, 285, 822, 241, 5],
      [915, 580, 957, 740, 0, 724, 585, 619, 743, 0],
      [714, 375, 657, 462, 900, 393, 952, 340],
    );
    pose(
      221,
      [823, 461, 803, 286, 820, 243, 4],
      [915, 580, 957, 740, 0, 724, 585, 619, 743, 0],
      [714, 375, 657, 462, 898, 395, 950, 341],
    );
  } else if (!big) {
    pose(
      21,
      [252, 487, 295, 296, 315, 251, 11],
      [343, 606, 378, 734, 0, 162, 605, 119, 744, 0],
      [402, 385, 484, 326, 223, 419, 266, 503],
    );
    pose(
      29,
      [227, 512, 252, 322, 275, 275, 14],
      [349, 609, 378, 734, 0, 152, 626, 119, 744, 0],
      [218, 400, 286, 322, 212, 451, 295, 386],
    );
    pose(
      35,
      [320, 494, 395, 316, 423, 273, 12],
      [481, 521, 461, 663, 7, 203, 568, 119, 744, 0],
      [368, 411, 442, 338, 349, 442, 431, 393],
    );
    pose(
      41,
      [422, 482, 544, 332, 583, 285, 5],
      [584, 561, 635, 730, 0, 267, 567, 119, 744, 0],
      [667, 337, 765, 291, 464, 432, 527, 343],
    );
    original(45, 1);
    pose(
      50,
      [467, 493, 602, 354, 633, 309, 14],
      [612, 590, 635, 730, 0, 318, 586, 212, 704, 27],
      [742, 334, 843, 339, 502, 442, 572, 471],
    );
    pose(
      55,
      [427, 485, 514, 313, 545, 269, 11],
      [559, 560, 564, 692, 15, 263, 588, 174, 742, 0],
      [644, 368, 698, 293, 426, 428, 519, 423],
    );
    pose(
      61,
      [364, 469, 409, 284, 429, 240, 6],
      [489, 582, 487, 732, 0, 229, 588, 174, 742, 0],
      [541, 344, 602, 258, 335, 416, 428, 362],
    );
    pose(
      64,
      [348, 485, 397, 299, 413, 258, 8],
      [473, 589, 487, 732, 0, 215, 594, 174, 742, 0],
      [490, 383, 579, 343, 302, 417, 359, 479],
    );
    original(65, 2);
    // The chin gives first. Keep the pelvis and arms loaded through contact.
    Object.assign(poses.at(-1), {h:[347,485], n:[393,297], face:[388,259,-31]});
    poses.at(-1).arms = [
      [
        [416, 303],
        [490, 389],
        [574, 369],
      ],
      [
        [330, 304],
        [288, 409],
        [326, 481],
      ],
    ];
    original(67, 2);
    Object.assign(poses.at(-1), {n:[335,285], face:[313,238,-56]});
    poses.at(-1).arms = [[[374,300],[462,371],[554,395]], [[296,302],[221,379],[194,466]]];
    pose(
      71,
      [294, 468, 242, 277, 204, 238, -60],
      [449, 568, 487, 732, 0, 182, 586, 174, 742, 0],
      [372, 338, 468, 302, 119, 338, 68, 282],
    );
    pose(
      76,
      [278, 509, 149, 371, 101, 352, -77],
      [436, 595, 502, 719, 8, 138, 566, 156, 707, -34],
      [285, 379, 374, 315, 45, 384, 27, 482],
    );
    pose(
      82,
      [267, 635, 100, 552, 65, 545, -58],
      [392, 580, 492, 702, 12, 271, 736, 409, 756, 5],
      [177, 522, 262, 568, 64, 664, 143, 746],
    );
    original(86, 5);
    original(221, 5);
  } else {
    pose(
      22,
      [1351, 463, 1311, 262, 1295, 219, -8],
      [1247, 595, 1215, 736, 0, 1407, 590, 1476, 737, 0],
      [1174, 368, 1092, 372, 1378, 413, 1317, 501],
    );
    pose(
      33,
      [1344, 482, 1270, 291, 1241, 246, -11],
      [1218, 558, 1168, 689, -14, 1418, 596, 1476, 737, 0],
      [1124, 382, 1026, 333, 1356, 445, 1248, 463],
    );
    original(45, 1);
    original(65, 2);
    pose(
      72,
      [1340, 468, 1236, 288, 1212, 239, -4],
      [1175, 584, 1109, 730, 0, 1454, 584, 1541, 711, -20],
      [1110, 407, 1054, 297, 1386, 380, 1372, 262],
    );
    pose(
      80,
      [1263, 493, 1146, 327, 1111, 286, -14],
      [1106, 585, 1109, 730, 0, 1394, 598, 1461, 733, 0],
      [1034, 402, 1107, 477, 1331, 350, 1239, 254],
    );
    pose(
      86,
      [1199, 497, 1068, 326, 1031, 289, -16],
      [1054, 592, 1041, 725, 0, 1346, 583, 1461, 733, 0],
      [963, 433, 1058, 470, 1133, 294, 1018, 326],
    );
    pose(
      145,
      [1360, 531, 1440, 361, 1480, 348, 45],
      [1212, 581, 1129, 724, 0, 1468, 612, 1557, 732, 0],
      [1252, 419, 1132, 461, 1541, 442, 1606, 551],
    );
    pose(
      152,
      [1402, 570, 1460, 388, 1491, 357, 19],
      [1224, 592, 1129, 724, 0, 1527, 618, 1557, 732, 0],
      [1296, 443, 1178, 504, 1597, 446, 1610, 565],
    );
    pose(
      159,
      [1375, 608, 1319, 420, 1293, 389, -17],
      [1210, 630, 1140, 706, -16, 1512, 681, 1557, 732, 0],
      [1142, 489, 1161, 595, 1440, 564, 1340, 626],
    );
    pose(
      164,
      [1334, 670, 1194, 527, 1143, 532, -38],
      [1237, 736, 1376, 661, -26, 1428, 756, 1557, 732, 0],
      [1141, 639, 1116, 737, 1272, 675, 1199, 736],
    );
    original(169, 5);
    pose(
      172,
      [1326, 708, 1142, 662, 1096, 672, -48],
      [1488, 693, 1580, 667, 0, 1438, 763, 1569, 746, 0],
      [1084, 662, 1024, 719, 1230, 742, 1115, 763],
    );
    original(180, 5);
    original(221, 5);
  }
  return poses;
}
const cast = ['hat', 'bull', 'iris'].map(actorTrack);
export const poseCount=cast.reduce((count,row)=>count+row.length,0);
function interval(poses, f) {
  let i = 1;
  while (i < poses.length - 1 && poses[i].t < f) i++;
  const a = poses[i - 1],
    b = poses[i],
    d = b.t - a.t,
    u = (f - a.t) / d;
  // Monotone cubic: a planted foot with equal endpoints stays put.
  function spline(get) {
    const x = get(a),
      y = get(b),
      v = (y - x) / d;
    if (v === 0) return x;
    function slope(k, key) {
      if (!poses[k]) return 0;
      const w = (get(poses[k]) - get(key)) / (poses[k].t - key.t);
      return v * w > 0 ? (2 * v * w) / (v + w) : 0;
    }
    return (
      x + (y - x) * u * u * (3 - 2 * u) + d * u * (1 - u) * ((1 - u) * slope(i - 2, a) - u * slope(i + 1, b))
    );
  }
  const point = (get) => [0, 1].map((k) => spline((p) => get(p)[k]));
  return { a, b, u, point, spline };
}
export function sample(index, f) {
  const { a, b, u, point, spline } = interval(cast[index], f),
    id = a.id,
    iris = id === 'iris',
    big = id === 'bull';
  const h = point((q) => q.h),
    n = point((q) => q.n),
    face = [...point((q) => q.face), spline((q) => q.face[2]), big || (iris && f < 52) ? -1 : 1];
  function chain(group, i) {
    const arm = group === 'arms',
      get = (q) => q[group][i],
      pa = get(a),
      pb = get(b);
    const start = point((q) => get(q)[0]);
    const progress = u * (0.48 + 0.52 * u * (3 - 2 * u));
    function bone(j) {
      const v = sub(pa[j], pa[j - 1]),
        w = sub(pb[j], pb[j - 1]);
      return rotate(
        [lerp(Math.hypot(...v), Math.hypot(...w), progress), 0],
        angle(v) + progress * delta(angle(v), angle(w)),
      );
    }
    const bend = add(start, bone(1)),
      tip = add(bend, bone(2));
    if (arm) {
      const open = iris
        ? (i === 0 && (f < 32 || f >= 163)) || (i === 1 && f > 38 && f < 54)
        : big
          ? f >= 147
          : (!i && f < 27) || f >= 65;
      // Extend the wrists before contact. Let the elbows absorb the fall.
      if (big && f >= 159) {
        const wrist=lerp(i?148:80,i?166:159,smooth(f,159,163));
        const palm=i?[1199,744]:[1116,737];
        return [start, bend, f<164?tip:palm, {open,wrist}];
      }
      return [start, bend, tip, { open }];
    }
    const foot = point((q) => get(q)[2]),
      guide = point((q) => get(q)[1]);
    const lengths = [1, 2].map((j) => lerp(dist(pa[j - 1], pa[j]), dist(pb[j - 1], pb[j]), u));
    // Only the solution on the drawn knee's side of the hip–ankle line is needed.
    const [dx,dy]=sub(foot,start), [gx,gy]=sub(guide,start);
    const match = solve(start,foot,lengths,dx*gy-dy*gx>0?1:-1).joint;
    const joint = mix(guide, match, Math.max(0, 1 - dist(match, guide) / 95) * Math.sin(Math.PI * u) ** 2);
    const roll = spline((q) => get(q)[3]?.roll ?? 0);
    const sign = (iris ? i === 1 && f < 78 : big ? i === 0 && f < 159 : i === 1 && f < 79) ? -1 : 1;
    return [start, joint, foot, { roll, sign }];
  }
  const legs = [chain('legs', 0), chain('legs', 1)],
    arms = [chain('arms', 0), chain('arms', 1)];
  return {
    f,
    id,
    h,
    n,
    face,
    legs,
    arms,
    dir: big ? -1 : 1,
    bare: id === 'hat' && f >= 65,
    wind: iris ? (f >= 65 && f <= 66 ? 2 : f >= 26 && f < 163 ? 1 : 0) : 0,
  };
}
export function camera(f) {
  const [x, y, z, rot] = track(f, [
    [0, 800, 450, 1.008, 0],
    [24, 797, 446, 1.064, 0],
    [36, 774, 439, 1.13, -2.5],
    [45, 807, 412, 1.26, -6.5],
    [53, 819, 431, 1.23, -4],
    [62, 826, 452, 1.14, 1.5],
    [65, 795, 453, 1.066, 2.4],
    [75, 800, 450, 1.11, 1],
    [86, 960, 393, 1.57, -3],
    [145, 1080, 398, 1.44, -4],
    [159, 952, 452, 1.27, -3],
    [172, 812, 451, 1.065, 0],
    [199, 800, 450, 1, 0],
    [221, 801, 441, 1.035, 0],
  ]);
  const j=f-65, w=j<0?0:Math.exp(-.6*j);
  return [x+9*w*Math.sin(j*1.6), y+4*w*Math.sin(j*1.6),z,rot];
}
