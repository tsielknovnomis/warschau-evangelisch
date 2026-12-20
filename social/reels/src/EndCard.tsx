import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fraunces, spectral } from "./theme";

/** Closing card, the same on every reel. Kept in the upper middle: Instagram covers the bottom quarter. */
export const EndCard: React.FC<{ bg: string }> = ({ bg }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const step = (at: number) =>
    interpolate(t, [at, at + 0.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rise = (at: number): React.CSSProperties => ({
    opacity: step(at),
    transform: `translateY(${(1 - step(at)) * 16}px)`,
  });
  return (
    <AbsoluteFill style={{ background: C.aubergineDeep, opacity: step(0) }}>
      <Img
        src={staticFile(bg)}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(14px) saturate(0.4)", opacity: 0.16, transform: "scale(1.1)" }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(72,0,72,0.55) 0%, rgba(54,1,58,0.35) 45%, rgba(72,0,72,0.7) 100%)" }} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 345, color: "#f7f0e8", textAlign: "center" }}>
        <Img
          src={staticFile("brand/lutherrose.png")}
          style={{ width: 132, height: 132, borderRadius: "50%", boxShadow: "0 0 0 3px rgba(217,196,145,0.9)", ...rise(0.1) }}
        />
        <div style={{ fontFamily: fraunces, fontWeight: 500, fontSize: 84, lineHeight: 1.22, marginTop: 92, ...rise(0.3) }}>
          Feier mit uns
          <br />
          Gottesdienst.
        </div>
        <div style={{ width: 110, height: 3, marginTop: 44, background: C.goldSoft, opacity: 0.8 * step(0.6) }} />
        <div style={{ fontFamily: spectral, fontSize: 42, lineHeight: 1.5, letterSpacing: "0.02em", marginTop: 44, color: C.goldSoft, ...rise(0.75) }}>
          Jeden 2. &amp; 4. Sonntag, 9:30
          <br />
          Miodowa 21 · auf Deutsch
        </div>
        <div
          style={{
            marginTop: 64,
            padding: "30px 50px 32px",
            borderRadius: 80,
            background: "#fffaf3",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
            fontFamily: spectral,
            ...rise(1.1),
          }}
        >
          <div style={{ fontSize: 36, fontWeight: 600, color: C.aubergine, letterSpacing: "0.02em" }}>
            Tritt unserer WhatsApp-Gruppe bei
          </div>
          <div style={{ fontSize: 31, color: C.gold, marginTop: 8, letterSpacing: "0.03em" }}>Link im Profil</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
