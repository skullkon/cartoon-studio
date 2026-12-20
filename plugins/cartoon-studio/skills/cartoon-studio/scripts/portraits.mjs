// Static SVG drawing study. Usage: node portraits.mjs output.svg [cast|lights|acting]
import { writeFileSync } from "node:fs";
const [output, mode = "cast"] = process.argv.slice(2);
if (!output?.endsWith(".svg") || !["cast", "lights", "acting"].includes(mode))
  throw Error("node portraits.mjs <new.svg> [cast|lights|acting]");
const moods = ["doubt", "alarm", "side", "sure", "tired", "joy"];
const forms = [
  // Skull path, bun centre and size, position of glasses, nose, jaw, hat slope
  [
    "M99 164Q90 57 215 68Q302 71 312 170Q380 263 260 290Q120 303 99 164Z",
    90,
    115,
    66,
    235,
    168,
    26,
    252,
    238,
    -9,
  ],
  [
    "M132 100L264 68L277 171L291 279L218 301L128 213Z",
    97,
    82,
    52,
    224,
    151,
    46,
    242,
    235,
    -14,
  ],
  [
    "M124 147Q107 50 259 87Q279 104 278 148Q390 222 312 282Q224 344 104 248Q65 210 124 147Z",
    95,
    136,
    68,
    226,
    144,
    18,
    259,
    215,
    7,
  ],
  [
    "M110 101L254 89L272 160L295 209L332 285L218 249L116 199Z",
    86,
    123,
    52,
    231,
    141,
    72,
    270,
    218,
    3,
  ],
  [
    "M104 73L269 68L306 164L326 262L183 276L97 230Z",
    78,
    124,
    62,
    233,
    165,
    33,
    258,
    233,
    -4,
  ],
  [
    "M99 153Q73 51 228 62Q374 71 299 208L337 256L232 278Q123 273 99 153Z",
    83,
    118,
    62,
    235,
    205,
    20,
    270,
    258,
    8,
  ],
];
const palettes = [
  [
    "#ffedcd",
    "#112741",
    "#ffa443",
    "#ffbe81",
    "#da623b",
    "#d8dfe0",
    "#738da1",
    "#fff3d4",
  ],
  [
    "#151726",
    "#0b0c15",
    "#31333c",
    "#70635d",
    "#49424b",
    "#dbcdc1",
    "#464556",
    "#fff6d8",
  ],
  [
    "#230f49",
    "#16123c",
    "#ff508b",
    "#fc9470",
    "#b93178",
    "#6ef3f7",
    "#1382b4",
    "#fffdaf",
  ],
];
function portrait(i, lighting, mood, key) {
  const [head, bx, by, r, x, y, n, mx, my, angle] = forms[i];
  const [paper, ink, coat, skin, shadow, hair, mid, milk] = palettes[lighting];
  const stroke = (color, w) =>
    ' stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"';
  const path = (d, c, st = "") =>
    '<path d="' + d + '" fill="' + c + '"' + st + "/>";
  const circle = (cx, cy, r, c) =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '"/>';
  const group = (id, inside, m = "") =>
    '<g id="' + key + "-" + id + '" transform="' + m + '">' + inside + "</g>";
  const b = "none";
  const surprised = mood === "alarm",
    joy = mood === "joy",
    tired = mood === "tired",
    side = mood === "side";
  const glassY = surprised ? 19 : 12,
    iris = side ? -9 : mood === "sure" ? 0 : 9;
  const eyes = [-1, 1]
    .map((s) => {
      const u = x + s * 32;
      const h = surprised ? 19 : tired ? 4 : 11;
      return group(
        s < 0 ? "nearEye" : "farEye",
        (joy
          ? path("M-20 1Q0 -19 20 1", b, stroke(ink, 5))
          : path(
              "M-23 0Q-2 " + -h * 1.9 + " 23 0Q0 " + h * 1.85 + " -23 0",
              milk,
            ) +
            '<ellipse cx="' +
            iris +
            '" cy="0" rx="5" ry="' +
            0.78 * h +
            '" fill="' +
            ink +
            '"/>' +
            circle(iris + 1, -1.7, 1.3, milk)) +
          path("M-23 0 Q0 " + -h * 1.95 + " 23 0", b, stroke(ink, 3)) +
          path(
            "M-24 0Q-12 -6 22 0L-17 4Z",
            ink,
            ' transform="translate(0 ' +
              (surprised ? -32 : s === -1 && side ? -26 : -18) +
              ") rotate(" +
              (surprised ? 0 : joy ? s * 16 : -s * 19) +
              ')"',
          ),
        "translate(" + u + " " + y + ")",
      );
    })
    .join("");
  const lens = [-1, 1]
    .map((s) => path("M-28 0L26 0Q8 38 -18 15Z", b, stroke(ink, 4)))
    .map((v, j) =>
      group(
        "lens" + j,
        v,
        "translate(" + (x - 30 + j * 66) + " " + (y + glassY) + ")",
      ),
    )
    .join("");
  const smile = joy
    ? "M-21 -4 Q2 9 23 -6 Q6 27 -21 -4"
    : surprised
      ? "M-8 2a9 12 0 1 0 18 0a9 12 0 1 0 -18 0"
      : mood === "sure"
        ? "M-20 0 Q0 6 22 -6Q9 11 -20 0"
        : "M-20 6Q-2 -10 19 3Q-2 -2 -20 6";
  const rim = lighting === 2 ? stroke(hair, 4) : "";
  return (
    '<defs><clipPath id="' +
    key +
    '-skull">' +
    path(head, "white") +
    "</clipPath></defs>" +
    '<rect width="400" height="360" fill="' +
    paper +
    '"/>' +
    (lighting === 2
      ? circle(261, 170, 152, "#471477")
      : circle(263, 166, 135, lighting === 1 ? "#34323B" : "#f6dbac")) +
    group(
      "bun",
      circle(0, 0, r, mid) +
        Array.from({ length: 9 }, (_, j) =>
          path(
            "M-1 0Q-6 -38 " + r * 0.7 + " " + -r * 0.7 + "Q10 -23 0 0",
            hair,
            ' transform="rotate(' + j * 40 + ')"',
          ),
        ).join("") +
        circle(0, 0, 9, mid),
      "translate(" + bx + " " + by + ")",
    ) +
    group(
      "coat",
      path("M-12 360L76 235L44 182L131 209L217 215L323 360Z", coat, rim) +
        path("M44 182L155 314L130 245Z", ink) +
        path("M26 360L111 307L73 350L154 343Z", ink) +
        path("M158 274L232 360H197Z", shadow) +
        circle(254, 328, 11, ink) +
        circle(251, 324, 3, milk),
    ) +
    group(
      "face",
      path(head, skin, rim) +
        '<g clip-path="url(#' +
        key +
        '-skull)">' +
        path("M77 72H320L110 197L160 244L283 277L273 330H60Z", shadow) +
        path("M71 52H216Q196 146 92 214Z", hair) +
        path("M112 176Q166 149 190 96Q184 168 112 176", mid) +
        (lighting === 1
          ? path(
              "M0 " +
                (y + 50) +
                "L400 " +
                (y - 62) +
                "v53L0 " +
                (y + 103) +
                "Z",
              "#ffba43",
            )
          : "") +
        circle(x - 64, y + 46, 27, shadow) +
        path(
          "M" + (x - 79) + " " + (y + 50) + "l8 -13m2 15 9 -15m0 15 8 -14",
          b,
          stroke(skin, 2),
        ) +
        "</g>",
    ) +
    group(
      "cap",
      path("M-92 0L-127 -59L67 -34L71 9Z", ink, rim) +
        path("M-103 -15L61 -23L70 -5L-85 0Z", mid) +
        path("M-92 -2L157 -10L92 16Z", ink) +
        circle(-66, -10, 11, coat) +
        circle(-69, -13, 3, milk),
      "translate(202 101) rotate(" + angle + ")",
    ) +
    group("gaze", eyes) +
    group(
      "nose",
      path("M1 -3L" + (n + 9) + " 32L-5 38Z", shadow) +
        path(
          "M5 6L" + (n + 5) + " 31L3 25Z",
          lighting === 1 ? "#ffc653" : coat,
        ),
      "translate(" + (x + 4) + " " + (y + 1) + ")",
    ) +
    group(
      "glasses",
      lens +
        path(
          "M" +
            (x - 4) +
            " " +
            (y + glassY) +
            "h14M" +
            (x - 58) +
            " " +
            (y + glassY) +
            "l-62 -25",
          b,
          stroke(ink, 3),
        ),
    ) +
    group(
      "mouth",
      path(smile, ink),
      "translate(" + mx + " " + my + ") rotate(" + (side ? -13 : 0) + ")",
    ) +
    (lighting === 1
      ? path("M400 " + (y - 62) + "l-85 24 6 46 79 -17Z", "#ffc34b")
      : "")
  );
}
const panels = Array.from({ length: 6 }, (_, i) => {
  const face = mode === "cast" ? i : mode === "acting" ? 0 : i < 3 ? 0 : 4;
  const color = mode === "lights" ? i % 3 : 0;
  const acting = mode === "acting" ? moods[i] : "doubt";
  return (
    '<svg x="' +
    (i % 3) * 406 +
    '" y="' +
    Math.floor(i / 3) * 366 +
    '" width="400" height="360" viewBox="0 0 400 360">' +
    portrait(face, color, acting, "p" + i) +
    "</svg>"
  );
});
writeFileSync(
  output,
  '<svg xmlns="http://www.w3.org/2000/svg" width="1212" height="726" viewBox="0 0 1212 726"><rect width="1212" height="726" fill="#fffaf0"/>' +
    panels.join("\n") +
    "</svg>\n",
  { flag: "wx" },
);
