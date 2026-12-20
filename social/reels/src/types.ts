export type Word = { w: string; s: number; e: number };

export type Clip = {
  src: string; // file in public/
  from?: number; // seconds into the source
  dur: number; // seconds on the timeline
  zoom?: [number, number]; // slow scale from → to
  pos?: string; origin?: string; // object-position, e.g. "50% 30%"
};

export type HookPart = { t: string; hl?: boolean };

export type RoseStage = { at: number; label: string }; // seconds on the timeline

/** Extra sound on the timeline: an interview's original sound, a sermon excerpt, room tone. */
export type Voice = {
  audio: string; // file in public/
  at: number; // second on the timeline at which it starts
  from?: number; // seconds into the file
  dur?: number; // seconds played (default: whole file)
  volume?: number; // 0..1, default 1
  words?: Word[]; // captions, timed from the start of the played part
  wordsFile?: string; // or a words.json in public/ (render.mjs loads it into `words`)
};

/** Text in the picture. title = top line, tag = name pill, big = one large word, sub = line under it. */
export type TextCard = { t: string; from: number; to: number; label?: string; kind?: "title" | "tag" | "big" | "sub" | "question" | "line" };

/** Animated site plan; keys are [second, progress 0..1] pairs for the walking dot; shrinkAt = second at which the full map becomes the small card, growAt = second at which it fills the frame again. */
export type RouteMapProps = { from: number; to: number; mode?: "full" | "pip"; keys?: [number, number][]; shrinkAt?: number; growAt?: number };
export type ReelProps = {
  map?: RouteMapProps;
  audio: string; // main voice-over in public/ ("" = none)
  voAt: number; // second at which the voice-over starts
  words: Word[];
  hook: { line1: HookPart[]; line2?: string; until: number };
  voices?: Voice[];
  texts?: TextCard[];
  clips: Clip[]; // played back to back from 0
  titleCard?: { until: number; lines: string[]; sub?: string }; // opening title with the Luther rose over the first shots
  rose?: { from: number; to: number; stages: RoseStage[] }; // Luther rose explainer block
  outro?: Clip & { at: number }; // optional clip after the rose block
  endAt: number; // second at which the end card starts
  endDur: number;
  endBg: string; // still image behind the end card
};
