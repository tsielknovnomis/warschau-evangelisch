import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, inter, outline } from "./theme";
import type { TextCard } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Timed text in the picture: titles at the top, name tags, one big word. */
export const Texts: React.FC<{ texts: TextCard[] }> = ({ texts }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  return (
    <>
      {texts
        .filter((c) => t >= c.from && t < c.to)
        .map((c, i) => {
          const o = interpolate(t, [c.from, c.from + 0.25, c.to - 0.25, c.to], [0, 1, 1, 0], clamp);
          const kind = c.kind ?? "title";
          const base: React.CSSProperties = { position: "absolute", left: 60, right: 60, textAlign: "center", fontFamily: inter, opacity: o };
          if (kind === "tag")
            return (
              <div key={i} style={{ ...base, top: "62%" }}>
                <span style={{ display: "inline-block", fontWeight: 700, fontSize: 54, color: C.aubergine, background: "#fffaf3", padding: "10px 32px 13px", borderRadius: 44, boxShadow: "0 6px 18px rgba(0,0,0,0.25)" }}>
                  {c.t}
                </span>
              </div>
            );
          if (kind === "big")
            return (
              <div key={i} style={{ ...base, top: "34%", fontWeight: 800, fontSize: 150, letterSpacing: "-0.02em", ...outline, WebkitTextStroke: "14px #3d1445" }}>
                {c.t}
              </div>
            );
          if (kind === "sub")
            return (
              <div key={i} style={{ ...base, top: "45.5%", fontWeight: 700, fontSize: 50, ...outline }}>
                {c.t}
              </div>
            );
          if (kind === "box")
            return (
              <div key={i} style={{ ...base, top: "14.5%" }}>
                <span style={{ display: "inline-block", fontWeight: 800, fontSize: 66, letterSpacing: "-0.015em", color: "#fff", background: C.box, padding: "8px 26px 14px", borderRadius: 16 }}>
                  {c.t}
                </span>
              </div>
            );
          if (kind === "info") {
            // words come in one after another, like a spoken line
            const words = c.t.split(" ");
            const out = interpolate(t, [c.to - 0.3, c.to], [1, 0], clamp);
            return (
              <div key={i} style={{ ...base, top: "66%", opacity: out }}>
                <span style={{ display: "inline-block", fontWeight: 700, fontSize: 52, letterSpacing: "-0.01em", color: "#fff", background: C.box, padding: "8px 26px 13px", borderRadius: 16, opacity: interpolate(t, [c.from, c.from + 0.3], [0, 1], clamp) }}>
                  {words.map((w, j) => {
                    const p = interpolate(t, [c.from + 0.15 + j * 0.24, c.from + 0.45 + j * 0.24], [0, 1], clamp);
                    return (
                      <span key={j} style={{ display: "inline-block", marginRight: j < words.length - 1 ? "0.26em" : 0, opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
                        {w}
                      </span>
                    );
                  })}
                </span>
              </div>
            );
          }
          if (kind === "question")
            return (
              <div key={i} style={{ ...base, left: 90, right: 90, top: "12.5%", fontWeight: 800, fontSize: 62, lineHeight: 1.15, letterSpacing: "-0.015em", ...outline }}>
                {c.t}
              </div>
            );
          return (
            <div key={i} style={{ ...base, top: "15.5%", fontWeight: 800, fontSize: Math.min(72, Math.round(810 / (c.t.length * 0.53))), letterSpacing: "-0.015em", ...outline }}>
              {c.t}
            </div>
          );
        })}
    </>
  );
};
