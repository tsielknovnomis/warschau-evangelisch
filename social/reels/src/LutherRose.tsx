import { interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { C, inter } from "./theme";
import type { RoseStage } from "./types";

const PETAL =
  "M -15,-20 C -43,-28 -47,-66 -23,-75 C -12,-79 -4,-75 0,-68 C 4,-75 12,-79 23,-75 C 47,-66 43,-28 15,-20 Z";
const LEAF = "M 0,-56 C -9,-66 -8,-82 0,-93 C 8,-82 9,-66 0,-56 Z";
const HEART = "M 0,27 C -38,3 -33,-28 -15,-28 C -6,-28 0,-21 0,-15 C 0,-21 6,-28 15,-28 C 33,-28 38,3 0,27 Z";
const GREY = { ring: "#cfcfcf", ground: "#e6e6e6", petal: "#f1f1f1", leaf: "#bdbdbd", heart: "#b4b4b4", cross: "#9b9b9b" };
const FULL = { ring: "#e9bb3c", ground: "#2f7ec4", petal: "#ffffff", leaf: "#1f8a2d", heart: "#e2363a", cross: "#0b0b0b" };

/**
 * The Luther rose, colouring itself part by part.
 * Stages in order: cross, heart, rose (petals + leaves), ground, ring.
 */
export const LutherRose: React.FC<{ stages: RoseStage[]; from: number; to: number }> = ({ stages, from, to }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps + from;
  const p = (i: number) =>
    stages[i] ? interpolate(t, [stages[i].at, stages[i].at + 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const col = (i: number, k: keyof typeof GREY) => interpolateColors(p(i), [0, 1], [GREY[k], FULL[k]]);
  const scale = interpolate(t, [from, to], [1.16, 0.98]);
  const fade = interpolate(t, [from, from + 0.5, to - 0.4, to], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const label = [...stages].reverse().find((s) => t >= s.at && t < s.at + 2.2);
  const labelO = label ? interpolate(t, [label.at, label.at + 0.25, label.at + 1.9, label.at + 2.2], [0, 1, 1, 0]) : 0;
  const rays: React.ReactNode[] = [];
  for (let k = 0; k < 5; k++)
    for (let j = -4; j <= 4; j++) {
      const a = ((k * 72 + j * 6.5) * Math.PI) / 180;
      const r1 = 37 + Math.abs(j) * 1.2;
      const r2 = 59 - Math.abs(j) * 1.5;
      rays.push(
        <line key={`${k}-${j}`} x1={Math.sin(a) * r1} y1={-Math.cos(a) * r1} x2={Math.sin(a) * r2} y2={-Math.cos(a) * r2} stroke="#6f6f6f" strokeWidth={0.7} strokeLinecap="round" />,
      );
    }
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, background: `radial-gradient(circle at 50% 40%, #faf6ee 0%, ${C.parchment} 60%, #e9e1d2 100%)` }}>
      {label && (
        <div style={{ position: "absolute", top: "10.2%", left: 0, right: 0, display: "flex", justifyContent: "center", opacity: labelO }}>
          <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 46, color: "#fff", background: C.box, padding: "6px 22px 10px", borderRadius: 14 }}>
            {label.label}
          </span>
        </div>
      )}
      <svg viewBox="-112 -112 224 224" style={{ position: "absolute", left: "8%", width: "84%", top: "16%", transform: `scale(${scale})`, filter: "drop-shadow(0 14px 22px rgba(60,40,20,0.22))" }}>
        <circle r={104} fill={col(4, "ring")} stroke="#8a8a8a" strokeWidth={1.2} />
        <circle r={93} fill={col(3, "ground")} stroke="#8a8a8a" strokeWidth={1} />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={`l${k}`} d={LEAF} fill={col(2, "leaf")} stroke="#5d5d5d" strokeWidth={0.8} transform={`rotate(${k * 72 + 36})`} />
        ))}
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={`p${k}`} d={PETAL} fill={col(2, "petal")} stroke="#5d5d5d" strokeWidth={1.1} strokeLinejoin="round" transform={`rotate(${k * 72})`} />
        ))}
        <circle r={33} fill={col(2, "petal")} />
        {rays}
        <path d={HEART} fill={col(1, "heart")} stroke="#5d5d5d" strokeWidth={1} />
        <path d="M -3.5,-10 h 7 v 7 h 7.5 v 7 h -7.5 v 13 h -7 v -13 h -7.5 v -7 h 7.5 Z" fill={col(0, "cross")} />
      </svg>
    </div>
  );
};
