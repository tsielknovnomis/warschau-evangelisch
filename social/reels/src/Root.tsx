import { Composition } from "remotion";
import { Reel } from "./Reel";
import { RouteStory } from "./RouteStory";
import type { ReelProps } from "./types";

const empty: ReelProps = {
  audio: "",
  voAt: 0.3,
  words: [],
  hook: { line1: [], until: 4 },
  clips: [],
  endAt: 5,
  endDur: 3.6,
  endBg: "brand/endbg.jpg",
};

/** One composition; each reel is a props file in data/ (see scripts/render.mjs). */
export const Root: React.FC = () => (
  <>
  <Composition id="RouteStory" component={RouteStory} width={1080} height={1920} fps={30} durationInFrames={255} defaultProps={{ plain: false }} />
  <Composition
    id="Reel"
    component={Reel}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={300}
    defaultProps={empty}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.round((props.endAt + props.endDur) * 30) })}
  />
  </>
);
