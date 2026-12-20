import React from "react";
import { Frame, bump, smooth, mouth } from "./timing";
const ink = "#362340",
  cream = "#fff0c8",
  fur = "#fe8943",
  aqua = "#2cc6b3";
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const Eyes = ({
  gap,
  dx,
  dy,
  blink,
  scale = 1,
}: {
  gap: number;
  dx: number;
  dy: number;
  blink: number;
  scale?: number;
}) => (
  <g transform={"scale(" + scale + ")"}>
    {[-1, 1].map((s) => (
      <g
        key={s}
        transform={
          "translate(" +
          s * gap +
          " 0) scale(1 " +
          Math.max(0.05, 1 - blink) +
          ")"
        }
      >
        <ellipse rx="25" ry="31" fill="#fffae5" strokeWidth="5" />
        <g transform={"translate(" + dx + " " + dy + ")"} stroke="none">
          <ellipse rx="13" ry="19" fill={ink} />
          <circle cx="-4" cy="-9" r="5" fill="white" />
          <circle cx="6" cy="5" r="2" fill="#94dff9" />
        </g>
      </g>
    ))}
  </g>
);
const Cloud = ({ f }: { f: number }) => {
  const talk = mouth("cloud", f),
    puff = bump(f, 85, 6),
    joy = smooth(f, 89, 101);
  return (
    <g
      transform={
        "translate(" +
        (310 + 9 * Math.sin(f / 21)) +
        " " +
        (211 + 8 * Math.sin(f / 9) + puff * 19) +
        ") scale(" +
        (1 + 0.08 * puff) +
        " " +
        (1 - 0.17 * puff) +
        ")"
      }
    >
      <path
        d="M-94 47C-157 44 -148 -43 -93 -40C-86 -101 -16 -112 16 -71C62 -97 99 -56 94 -29C155 -18 143 54 93 51Q69 52 54 44Q14 71 -29 47Q-61 65 -94 47Z"
        fill="#a69bf1"
      />
      <path
        stroke="none"
        fill="#ede5ff"
        d="M-101 24C-148 16 -137 -38 -89 -36C-79 -94 -19 -105 14 -64C49 -86 97 -60 87 -19Q123 -24 125 15Q100 36 65 18Q44 48 10 25Q-24 47 -57 21Q-88 38 -101 24"
      />
      <path
        d="M-74 -48Q-55 -78 -32 -73M-116 -12L-111 -17"
        stroke="#fff"
        strokeWidth="9"
        fill="none"
      />
      <g fill="#f88592" stroke="none">
        <ellipse cx="-58" cy="15" rx="14" ry="7" />
        <ellipse cx="46" cy="16" rx="14" ry="7" />
      </g>
      <g transform="translate(-7 -6)">
        <Eyes
          gap={42}
          scale={0.65}
          dx={-7 + 10 * joy}
          dy={8}
          blink={Math.max(bump(f, 53, 3), puff, bump(f, 137, 3))}
        />
        <path
          d={
            "M-10 18 Q0 " +
            (28 + talk * 32) +
            " 11 18 Q0 " +
            (23 - talk * 17) +
            " -10 18"
          }
          fill={ink}
          strokeWidth="4"
        />
      </g>
    </g>
  );
};
const Cat = ({ f }: { f: number }) => {
  const wet = smooth(f, 115, 126),
    shock = bump(f, 119, 6),
    turn = smooth(f, 140, 147),
    dead = smooth(f, 166, 172);
  const talk = mouth("cat", f),
    blink = Math.max(
      bump(f, 39, 4),
      bump(f, 117, 3),
      bump(f, 160, 4),
      0.46 * dead,
    );
  const nod = 7 * bump(f, 17, 7) + 9 * bump(f, 30, 7) - 9 * shock + wet * 8;
  return (
    <g transform="translate(194 506)">
      <path
        d={
          "M-34 124Q-148 146 -124 " + (62 + Math.sin(f / 10) * 23) + "T-177 80"
        }
        fill="none"
        strokeWidth="41"
      />
      <path
        d={
          "M-34 124Q-148 146 -124 " + (62 + Math.sin(f / 10) * 23) + "T-177 80"
        }
        fill="none"
        strokeWidth="29"
        stroke={fur}
      />
      <path
        d="M-65 29Q-104 93 -76 138L-88 159Q-89 173 -32 169L-30 149H20L24 169Q85 175 78 152L68 136Q94 92 62 37Z"
        fill={fur}
      />
      <ellipse cx="4" cy="101" rx="46" ry="42" stroke="none" fill={cream} />
      <path
        d={
          "M-36 37Q-99 21 -143 " +
          (23 + 8 * Math.sin(f / 8) + wet * 69) +
          "l27 9 -14 14 Q-96 62 -36 53Z"
        }
        fill={aqua}
      />
      <rect x="-76" y="12" width="154" height="49" rx="24" fill={aqua} />
      <path
        d="M-62 41Q-2 65 55 42"
        stroke="#128797"
        strokeWidth="8"
        fill="none"
      />
      <g
        transform={
          "translate(0 " +
          (nod - 34) +
          ") rotate(" +
          (-6 + wet * 10 + 2 * Math.sin(f / 8)) +
          ")"
        }
      >
        <path
          d="M-110 -37L-115 -122Q-114 -141 -98 -132L-42 -94Q0 -105 45 -95L100 -134Q114 -138 114 -120L109 -42C156 57 78 78 3 78C-77 78 -151 55 -110 -37Z"
          fill={fur}
        />
        <path
          d="M-98 -73L-100 -112L-66 -87ZM98 -73L100 -112L66 -87Z"
          fill="#b84a44"
          stroke="none"
        />
        <path
          d="M-34 -94L-21 -69L-13 -97M-3 -97L8 -59L22 -96M-117 1L-85 13L-117 17M118 1L91 12L119 18"
          fill="#ba4636"
          stroke="none"
        />
        <path
          d="M-110 27Q-92 10 -53 24Q7 -4 57 21Q102 8 113 31Q91 75 4 74Q-86 74 -110 27"
          fill={cream}
          stroke="none"
        />
        <g
          transform={
            "translate(" + (11 - 11 * turn) + " " + (-13 + 10 * wet) + ")"
          }
        >
          <Eyes gap={37} dx={8 - turn * 8} dy={-8 + wet * 11} blink={blink} />
          <path
            d={
              "M-59 -43l24 " +
              (-7 + wet * 17) +
              " M59 -43l-24 " +
              (-7 + wet * 17)
            }
            fill="none"
          />
          <path d="M-7 19Q0 16 7 19L0 25Z" fill={ink} strokeWidth="4" />
          <path
            d={
              "M-16 36Q0 " +
              (49 - 21 * wet + talk * 29) +
              " 16 36Q0 " +
              (49 - 21 * wet - talk * 19) +
              " -16 36Z"
            }
            fill="#b04053"
            strokeWidth="4"
          />
        </g>
        {[-1, 1].map((s) => (
          <g key={s} transform={"scale(" + s + " 1)"}>
            <ellipse
              cx="85"
              cy="19"
              rx="16"
              ry="8"
              fill="#f3634e"
              stroke="none"
            />
            <path d="M94 30l45 -4M92 39l37 9" strokeWidth="4" />
          </g>
        ))}
        <g opacity={wet} fill="#85e4f2" strokeWidth="3">
          {[
            [-76, -20],
            [76, 2],
            [-42, 35],
          ].map(([x, y], i) => (
            <path
              key={i}
              transform={
                "translate(" + x + " " + (y + ((f + 7 * i) % 25)) + ")"
              }
              d="M0 -9Q15 9 0 10Q-13 9 0 -9Z"
            />
          ))}
        </g>
      </g>
      <path d="M-57 71Q-45 100 66 78L79 112Q-43 151 -70 109" fill={fur} />
    </g>
  );
};
const Flower = ({ f }: { f: number }) => {
  const lift = -13 * bump(f, 21, 17),
    open = smooth(f, 95, 103) + 0.09 * bump(f, 105, 4);
  return (
    <g transform={"translate(359 " + (565 + lift) + ")"}>
      <path
        d="M0 5Q-4 -39 7 -90"
        fill="none"
        stroke="#286962"
        strokeWidth="10"
      />
      <path
        d="M0 -19Q-37 -16 -39 -57Q-5 -54 0 -19M1 -32Q11 -69 44 -54Q35 -28 1 -32"
        fill={aqua}
        strokeWidth="4"
      />
      <g transform={"translate(7 -93) rotate(" + Math.sin(f / 10) * 8 + ")"}>
        {seq(8).map((i) => (
          <ellipse
            key={i}
            transform={"rotate(" + i * 45 + ")"}
            cy="-23"
            rx="13"
            ry="20"
            fill="#fffbed"
            strokeWidth="4"
          />
        ))}
        <circle r="19" fill="#ffca36" strokeWidth="4" />
      </g>
      <path d="M-54 4L-40 66Q0 76 40 66L54 4" fill="#dd5546" />
      <rect x="-63" y="-6" width="126" height="32" fill="#fa7954" rx="9" />
      <path d="M-31 34L-28 50M-44 8H-27" stroke="#ffb483" />
      <g transform="translate(-80 32) rotate(-17)">
        <rect x="-31" y="-20" width="70" height="43" rx="20" fill={fur} />
        <path d="M17 1v15M3 4v14" strokeWidth="4" />
      </g>
      <g transform={"translate(16 -151) scale(" + open + ") rotate(9)"}>
        <path d="M40 43Q62 59 62 38V-22" fill="none" />
        <path
          d="M-106 0C-75 -83 77 -88 106 0Q72 -20 54 0Q0 -21 -52 0Q-75 -20 -106 0Z"
          fill="#f5405c"
        />
        <path
          d="M-52 -1Q-44 -52 0 -62Q40 -54 54 -1Q0 -21 -52 -1Z"
          fill="#fff1ba"
          strokeWidth="4"
        />
        <path d="M0 -61v-12" />
      </g>
    </g>
  );
};
export const Scene = ({ f, w, h }: Frame) => {
  const shot = f < 51 ? 0 : f < 90 ? 1 : f < 151 ? 2 : 3;
  const z = [
    1 + 0.055 * smooth(f, 0, 50),
    1.71 + 0.1 * smooth(f, 51, 81),
    1,
    1.33 + 0.09 * smooth(f, 151, 202),
  ][shot];
  const x = [270, 305, 270, 238][shot],
    y = [480, 278, 480, 486][shot];
  return (
    <g
      stroke={ink}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#ff9a79" />
          <stop offset=".54" stopColor="#ffdf90" />
          <stop offset="1" stopColor="#fff8d8" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill="url(#sky)" stroke="none" />
      <circle
        cx={123 - f * 0.12}
        cy="247"
        r="84"
        fill="#fff4b1"
        stroke="none"
      />
      <g
        transform={
          "translate(270 480) scale(" + z + ") translate(" + -x + " " + -y + ")"
        }
      >
        <g stroke="none">
          <path
            d="M-150 478L147 354L279 541L442 326L700 480V960H-150"
            fill="#ef9974"
          />
          <path
            d="M-150 609Q93 406 290 585Q494 421 700 465V960H-150"
            fill="#ab6491"
          />
          <path
            d="M-150 667Q43 488 300 628Q538 491 700 595V1100H-150"
            fill="#25898b"
          />
          <path
            d="M-150 688Q60 595 315 648Q540 614 700 697V1100H-150"
            fill="#65c7a0"
          />
          <ellipse cx="253" cy="670" rx="208" ry="23" fill="#25898b" />
          {seq(60).map((i) => (
            <path
              key={i}
              d={
                "M" +
                ((i * 73) % 590) +
                " " +
                (699 + ((i * 29) % 263)) +
                "l-7 -13 14 9 10 -13 -3 16"
              }
              fill={i % 3 ? "#3dac91" : "#d6ec89"}
            />
          ))}
        </g>
        <Cat f={f} />
        <Flower f={f} />
        <g stroke="#c5f8ff" strokeWidth="4">
          {seq(105).map((i) => {
            const t = (f - 109) * 23 - i * 7;
            if (t < 0) return null;
            const y = 245 + (t % 446),
              x = 185 + ((i * 137) % 245) - (y - 245) * 0.24;
            if (
              (x > 262 && y > 346) ||
              (x > 133 && x < 255 && y > 423 && y < 498)
            )
              return null;
            return (
              <path key={i} opacity=".88" d={"M" + x + " " + y + "l-3 19"} />
            );
          })}
        </g>
        <Cloud f={f} />
        <path
          d="M-60 1050V796Q19 771 38 855Q17 729 97 735Q165 749 116 875Q193 789 221 838L282 1040M650 1040V736Q530 734 524 846Q534 759 460 784Q395 818 431 886Q343 832 337 987"
          fill="#185568"
          stroke="none"
        />
      </g>
    </g>
  );
};
