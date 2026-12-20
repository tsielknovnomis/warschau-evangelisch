import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import { EndCard } from "./EndCard";
import { Hook } from "./Hook";
import { TitleCard } from "./TitleCard";
import { LutherRose } from "./LutherRose";
import { RouteMap } from "./RouteMap";
import { Texts } from "./Texts";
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
      {p.map && (
        <Sequence from={f(p.map.from)} durationInFrames={f(p.map.to - p.map.from)}>
          <RouteMap {...p.map} />
        </Sequence>
      )}
      {p.audio && (
        <Sequence from={f(p.voAt)}>
          <Audio src={staticFile(p.audio)} />
        </Sequence>
      )}
      {(p.voices ?? []).map((v, i) => (
        <Sequence key={`v${i}`} from={f(v.at)} durationInFrames={v.dur ? f(v.dur) : undefined}>
          <Audio src={staticFile(v.audio)} startFrom={f(v.from ?? 0)} volume={v.volume ?? 1} />
        </Sequence>
      ))}
      <Sequence durationInFrames={f(p.endAt)}>
        <Hook hook={p.hook} />
        {p.titleCard && <TitleCard {...p.titleCard} />}
        {p.texts && <Texts texts={p.texts} />}
        {(p.voices ?? []).map((v, i) => (v.words?.length ? (
          <Sequence key={`c${i}`} durationInFrames={v.dur ? f(v.at + v.dur) : undefined}>
            <Captions words={v.words} offset={v.at} />
          </Sequence>
        ) : null))}
        <Captions words={p.words} offset={p.voAt} top={p.rose && t >= p.rose.from && t < p.rose.to ? "76.5%" : undefined} />
      </Sequence>
      <Sequence from={f(p.endAt) - 6} durationInFrames={f(p.endDur) + 6}>
        <EndCard bg={p.endBg} />
      </Sequence>
    </AbsoluteFill>
  );
};
