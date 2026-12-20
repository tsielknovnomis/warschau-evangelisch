import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RouteMap } from "./RouteMap";
import { C, fraunces, spectral } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Story clip for the "Anfahrt" highlight: the walk from the street side to the door at the back. `plain` leaves out the text (source for a feed image). */
export const RouteStory: React.FC<{ plain?: boolean }> = ({ plain }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const show = (at: number) => interpolate(t, [at, at + 0.5], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#2c0a31" }}>
      <RouteMap from={0} to={1000} keys={[[1.2, 0], [5.6, 1]]} />
      {plain ? null : (
        <>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(44,10,49,.96) 0%, rgba(44,10,49,.9) 20%, rgba(44,10,49,0) 32%, rgba(44,10,49,0) 72%, rgba(44,10,49,.94) 84%)" }} />
          <div style={{ position: "absolute", left: 84, right: 84, top: 236, opacity: show(0.1) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ background: "#faf8f3", borderRadius: "50%", padding: 7, lineHeight: 0 }}>
                <Img src={staticFile("brand/lutherrose.png")} style={{ width: 58, height: 58 }} />
              </div>
              <div style={{ fontFamily: spectral, fontWeight: 600, fontSize: 25, letterSpacing: "0.2em", textTransform: "uppercase", color: C.goldSoft }}>So findest du uns</div>
            </div>
            <div style={{ fontFamily: fraunces, fontWeight: 500, fontSize: 84, lineHeight: 1.06, color: "#faf8f3", marginTop: 30 }}>
              Der Eingang ist <span style={{ fontStyle: "italic", color: C.goldSoft }}>hinten.</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 84, right: 84, bottom: 250, fontFamily: spectral, fontSize: 38, lineHeight: 1.38, color: "#efe6da", opacity: show(5.4) }}>
            Von der ul. Miodowa um das Haus herum in die ul. Leona Schillera. Dann in den 2. Stock.
            <div style={{ fontSize: 20, marginTop: 18, color: "#b79fbc" }}>Karte: © OpenStreetMap</div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
