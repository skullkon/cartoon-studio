import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";
import "@fontsource-variable/montserrat";
import { edit } from "./timing";
import { Scene } from "./Scene";
const vertical = edit.format === "vertical";
const w = vertical ? 540 : 960,
  h = vertical ? 960 : 540;
const Picture = ({ offset }: { offset: number }) => {
  const f = useCurrentFrame() + offset;
  return (
    <svg width="100%" height="100%" viewBox={"0 0 " + w + " " + h}>
      <Scene f={f} w={w} h={h} />
    </svg>
  );
};
const Captions = () => {
  const f = useCurrentFrame();
  const line = edit.lines.find((l) => l.start <= f && f < l.end);
  if (!line) return null;
  const i = line.words.filter((t) => t <= f - line.start).length - 1;
  if (i < 0) return null;
  const a = 3 * Math.floor(i / 3),
    words = line.text.split(/\s+/).slice(a, a + 3);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        top: vertical ? "72%" : "81%",
        height: "auto",
        bottom: "auto",
        width: "94%",
        fontFamily: "Montserrat Variable",
        fontWeight: 900,
      }}
    >
      <div
        style={{
          fontSize: Math.min(
            vertical ? 78 : 66,
            Math.floor((1.42 * w) / (0.69 * words.join(" ").length)),
          ),
          color: "#fffbed",
          WebkitTextStroke: "10px #211934",
          paintOrder: "stroke fill",
          textShadow: "0 6px #211934",
        }}
      >
        {words.map((s, j) => (
          <span
            key={j}
            style={{
              color:
                i === a + j
                  ? line.mode === "thought"
                    ? "#9BF9FF"
                    : "#FFDB48"
                  : undefined,
            }}
          >
            {j ? " " : ""}
            {s}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const Film = () => (
  <AbsoluteFill>
    {edit.shots.map(([start, title], i) => (
      <Sequence
        key={start}
        from={start}
        name={title}
        durationInFrames={(edit.shots[i + 1]?.[0] ?? edit.frames) - start}
      >
        <Picture offset={start} />
      </Sequence>
    ))}
    {edit.burn && <Captions />}
    <Audio src={staticFile("master.wav")} />
  </AbsoluteFill>
);
const Root = () => (
  <Composition
    id="Film"
    component={Film}
    width={w * 2}
    height={h * 2}
    fps={30}
    durationInFrames={edit.frames}
  />
);
registerRoot(Root);
