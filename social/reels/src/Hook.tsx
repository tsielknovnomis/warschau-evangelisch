import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, inter, outline } from "./theme";
import type { ReelProps } from "./types";

/** Title question at the top of the first seconds. */
export const Hook: React.FC<{ hook: ReelProps["hook"] }> = ({ hook }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const o = interpolate(t, [0, 0.25, hook.until - 0.3, hook.until], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (o <= 0) return null;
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
      <div style={{ fontWeight: 800, fontSize: 68, letterSpacing: "-0.015em", display: "flex", justifyContent: "center", gap: 4, flexWrap: "wrap" }}>
        {hook.line1.map((p, i) => (
          <span
            key={i}
            style={{
              padding: "4px 12px 8px",
              borderRadius: 12,
              ...(p.hl ? { background: C.box, color: "#fff" } : outline),
            }}
          >
            {p.t}
          </span>
        ))}
      </div>
      {hook.line2 && (
        <div style={{ marginTop: 14, fontWeight: 700, fontSize: 50, ...outline }}>{hook.line2}</div>
      )}
    </div>
  );
};
