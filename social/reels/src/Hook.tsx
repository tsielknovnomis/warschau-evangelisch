import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, inter, outline } from "./theme";
import type { ReelProps } from "./types";

/** Title question at the top of the first seconds. */
export const Hook: React.FC<{ hook: ReelProps["hook"] }> = ({ hook }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  if (hook.line1.length === 0 || hook.until <= 0.6) return null;
  const o = interpolate(t, [0, 0.25, hook.until - 0.3, hook.until], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (o <= 0) return null;
  // the first line always spans about three quarters of the width, as in the reference reels
  const chars = hook.line1.reduce((n, part) => n + part.t.length + 1, -1);
  const size = Math.min(88, Math.round(810 / (chars * 0.53)));
  return (
    <div
      style={{
        position: "absolute",
        top: "15.5%",
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: inter,
        opacity: o,
      }}
    >
      <div style={{ fontWeight: 800, fontSize: size, letterSpacing: "-0.015em", display: "flex", justifyContent: "center", gap: 0, flexWrap: "wrap" }}>
        {hook.line1.map((p, i) => (
          <span
            key={i}
            style={{
              padding: "4px 9px 8px",
              borderRadius: 12,
              ...(p.hl ? { background: C.box, color: "#fff" } : outline),
            }}
          >
            {p.t}
          </span>
        ))}
      </div>
      {hook.line2 && (
        <div style={{ marginTop: 14, fontWeight: 700, fontSize: Math.round(size * 0.72), ...outline }}>{hook.line2}</div>
      )}
    </div>
  );
};
