import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fraunces, inter, outline } from "./theme";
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
          const o = interpolate(
            t,
            [c.from, c.from + 0.25, c.to - 0.25, c.to],
            [0, 1, 1, 0],
            clamp,
          );
          const kind = c.kind ?? "title";
          const base: React.CSSProperties = {
            position: "absolute",
            left: 60,
            right: 60,
            textAlign: "center",
            fontFamily: inter,
            opacity: o,
          };
          if (kind === "tag")
            return (
              <div key={i} style={{ ...base, top: "62%" }}>
                <span
                  style={{
                    display: "inline-block",
                    fontWeight: 700,
                    fontSize: 54,
                    color: C.aubergine,
                    background: "#fffaf3",
                    padding: "10px 32px 13px",
                    borderRadius: 44,
                    boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
                  }}
                >
                  {c.t}
                </span>
              </div>
            );
          if (kind === "big")
            return (
              <div
                key={i}
                style={{
                  ...base,
                  top: "34%",
                  fontWeight: 800,
                  fontSize: 150,
                  letterSpacing: "-0.02em",
                  ...outline,
                  WebkitTextStroke: "14px #3d1445",
                }}
              >
                {c.t}
              </div>
            );
          if (kind === "sub")
            return (
              <div
                key={i}
                style={{
                  ...base,
                  top: "45.5%",
                  fontWeight: 700,
                  fontSize: 50,
                  ...outline,
                }}
              >
                {c.t}
              </div>
            );
          if (kind === "line") {
            const words = c.t.split(" ");
            const per = Math.min(0.45, (c.to - c.from - 1.2) / words.length);
            const cur = Math.floor((t - c.from - 0.3) / per);
            const out = interpolate(t, [c.to - 0.3, c.to], [1, 0], clamp);
            const inn = interpolate(t, [c.from, c.from + 0.3], [0, 1], clamp);
            return (
              <div key={i} style={{ ...base, top: "65%", opacity: out * inn }}>
                {/* soft aubergine band so the line stays readable on bright shots */}
                <div
                  style={{
                    position: "absolute",
                    left: -60,
                    right: -60,
                    top: -70,
                    height: 300,
                    background: "linear-gradient(180deg, rgba(54,1,58,0) 0%, rgba(54,1,58,0.62) 38%, rgba(54,1,58,0.62) 62%, rgba(54,1,58,0) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    fontFamily: inter,
                    fontWeight: 700,
                    fontSize: 30,
                    letterSpacing: "0.22em",
                    color: C.goldSoft,
                    textShadow: "0 2px 8px rgba(0,0,0,0.6)",
                  }}
                >
                  {c.label}
                </div>
                <div
                  style={{
                    position: "relative",
                    fontFamily: fraunces,
                    fontWeight: 500,
                    fontSize: 60,
                    marginTop: 10,
                    textShadow: "0 3px 14px rgba(0,0,0,0.7)",
                  }}
                >
                  {words.map((w, j) => (
                    <span
                      key={j}
                      style={{
                        display: "inline-block",
                        marginRight: "0.24em",
                        color: "#fff",
                        opacity: j <= cur ? 1 : 0.38,
                      }}
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            );
          }
          if (kind === "question")
            return (
              <div
                key={i}
                style={{
                  ...base,
                  left: 90,
                  right: 90,
                  top: "12.5%",
                  fontWeight: 800,
                  fontSize: 62,
                  lineHeight: 1.15,
                  letterSpacing: "-0.015em",
                  ...outline,
                }}
              >
                {c.t}
              </div>
            );
          return (
            <div
              key={i}
              style={{
                ...base,
                top: "15.5%",
                fontWeight: 800,
                fontSize: Math.min(72, Math.round(810 / (c.t.length * 0.53))),
                letterSpacing: "-0.015em",
                ...outline,
              }}
            >
              {c.t}
            </div>
          );
        })}
    </>
  );
};
