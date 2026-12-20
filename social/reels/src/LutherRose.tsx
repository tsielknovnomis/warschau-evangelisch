import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, inter } from "./theme";
import type { RoseStage } from "./types";

// Colour layers of the real Luther rose, made by scripts/rose_layers.py. Order = stage order.
const LAYERS = ["cross", "heart", "rose", "ground", "ring"];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * The Luther rose, colouring itself part by part.
 * Stages in order: cross, heart, rose (petals + leaves), ground, ring.
 */
export const LutherRose: React.FC<{ stages: RoseStage[]; from: number; to: number }> = ({ stages, from, to }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps + from;
  const p = (i: number) => (stages[i] ? interpolate(t, [stages[i].at, stages[i].at + 0.6], [0, 1], clamp) : 0);
  // grows in, holds large for cross and heart, then settles smaller
  const scale = interpolate(t, [from, from + 3.6, from + 8.5, from + 16, to], [0.62, 1, 0.98, 0.88, 0.88], clamp);
  const fade = interpolate(t, [from, from + 0.5, to - 0.4, to], [0, 1, 1, 0], clamp);
  const label = [...stages].reverse().find((s) => t >= s.at && t < s.at + 2.2);
  const labelO = label ? interpolate(t, [label.at, label.at + 0.25, label.at + 1.9, label.at + 2.2], [0, 1, 1, 0]) : 0;
  const img: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, background: `radial-gradient(circle at 50% 40%, #faf6ee 0%, ${C.parchment} 60%, #e9e1d2 100%)` }}>
      <div
        style={{
          position: "absolute",
          left: 20,
          width: 1040,
          top: 787 - 514,
          height: 1028,
          transform: `scale(${scale})`,
          filter: "drop-shadow(0 14px 22px rgba(60,40,20,0.22))",
        }}
      >
        <Img src={staticFile("brand/rose/grey.png")} style={img} />
        {LAYERS.map((n, i) => (
          <Img key={n} src={staticFile(`brand/rose/${n}.png`)} style={{ ...img, opacity: p(i) }} />
        ))}
      </div>
      {label && (
        <div style={{ position: "absolute", top: "10.2%", left: 0, right: 0, display: "flex", justifyContent: "center", opacity: labelO }}>
          <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 58, color: "#fff", background: C.box, padding: "8px 28px 12px", borderRadius: 18 }}>
            {label.label}
          </span>
        </div>
      )}
    </div>
  );
};
