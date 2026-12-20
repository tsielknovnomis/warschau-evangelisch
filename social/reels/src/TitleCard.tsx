import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fraunces, spectral } from "./theme";
import type { ReelProps } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Opening title over the first shots: Luther rose, serif title, one small line. */
export const TitleCard: React.FC<NonNullable<ReelProps["titleCard"]>> = ({ until, lines, sub }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const out = interpolate(t, [until - 0.4, until], [1, 0], clamp);
  if (out <= 0) return null;
  const step = (at: number) => interpolate(t, [at, at + 0.3], [0, 1], clamp);
  const rise = (at: number): React.CSSProperties => ({ opacity: step(at), transform: `translateY(${(1 - step(at)) * 18}px)` });
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(72,0,72,0.78) 0%, rgba(54,1,58,0.62) 50%, rgba(72,0,72,0.82) 100%)" }} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 470, color: "#f7f0e8", textAlign: "center" }}>
        <Img
          src={staticFile("brand/lutherrose.png")}
          style={{ width: 230, height: 230, borderRadius: "50%", boxShadow: "0 0 0 4px rgba(217,196,145,0.9)", opacity: step(0), transform: `scale(${0.7 + 0.3 * step(0)})` }}
        />
        <div style={{ fontFamily: fraunces, fontWeight: 500, fontSize: 104, lineHeight: 1.16, marginTop: 70, fontVariationSettings: '"opsz" 144', ...rise(0.15) }}>
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
        <div style={{ width: 110, height: 3, marginTop: 44, background: C.goldSoft, opacity: 0.8 * step(0.4) }} />
        {sub && (
          <div style={{ fontFamily: spectral, fontSize: 50, letterSpacing: "0.02em", marginTop: 40, color: C.goldSoft, ...rise(0.5) }}>{sub}</div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
