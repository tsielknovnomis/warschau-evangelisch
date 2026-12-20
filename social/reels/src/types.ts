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

export type ReelProps = {
  audio: string; // voice-over in public/
  voAt: number; // second at which the voice-over starts
  words: Word[];
  hook: { line1: HookPart[]; line2?: string; until: number };
  clips: Clip[]; // played back to back from 0
  rose?: { from: number; to: number; stages: RoseStage[] }; // Luther rose explainer block
  outro?: Clip & { at: number }; // optional clip after the rose block
  endAt: number; // second at which the end card starts
  endDur: number;
  endBg: string; // still image behind the end card
};
