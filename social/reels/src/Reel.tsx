import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import { EndCard } from "./EndCard";
import { Hook } from "./Hook";
import { LutherRose } from "./LutherRose";
import type { Clip, ReelProps } from "./types";

const Shot: React.FC<{ clip: Clip }> = ({ clip }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const [z0, z1] = clip.zoom ?? [1, 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo
        src={staticFile(clip.src)}
        startFrom={Math.round((clip.from ?? 0) * fps)}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: clip.pos ?? "50% 50%", transformOrigin: clip.origin ?? "50% 50%", transform: `scale(${interpolate(t, [0, clip.dur], [z0, z1])})` }}
      />
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = (p) => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);
  const t = useCurrentFrame() / fps;
  let at = 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {p.clips.map((c, i) => {
        const from = at;
        at += c.dur;
        return (
          <Sequence key={i} from={f(from)} durationInFrames={f(c.dur)}>
            <Shot clip={c} />
          </Sequence>
        );
      })}
      {p.outro && (
        <Sequence from={f(p.outro.at)} durationInFrames={f(p.outro.dur)}>
          <Shot clip={p.outro} />
        </Sequence>
      )}
      {p.rose && (
        <Sequence from={f(p.rose.from)} durationInFrames={f(p.rose.to - p.rose.from)}>
          <LutherRose {...p.rose} />
        </Sequence>
      )}
      <Sequence from={f(p.voAt)}>
        <Audio src={staticFile(p.audio)} />
      </Sequence>
      <Sequence durationInFrames={f(p.endAt)}>
        <Hook hook={p.hook} />
        <Captions words={p.words} offset={p.voAt} top={p.rose && t >= p.rose.from && t < p.rose.to ? "76.5%" : undefined} />
      </Sequence>
      <Sequence from={f(p.endAt) - 6} durationInFrames={f(p.endDur) + 6}>
        <EndCard bg={p.endBg} />
      </Sequence>
    </AbsoluteFill>
  );
};
