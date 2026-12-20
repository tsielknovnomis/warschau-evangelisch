import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, inter, outline } from "./theme";
import type { Word } from "./types";

/** 2–3 words per caption; a clause end always closes the group. */
export function groupWords(words: Word[]): Word[][] {
  const groups: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    const chars = cur.reduce((n, x) => n + x.w.length + 1, 0) + w.w.length;
    if (cur.length > 0 && (cur.length >= 3 || chars > 20)) {
      groups.push(cur);
      cur = [];
    }
    cur.push(w);
    if (/[.,?!:;]$/.test(w.w)) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);
  return groups;
}

export const Captions: React.FC<{ words: Word[]; offset: number; top?: string }> = ({
  words,
  offset,
  top = "68.5%",
}) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps - offset;
  const groups = groupWords(words);
  const gi = groups.findIndex((g, i) => {
    // a caption leaves 0.6 s after its last word, so it never sits under the next sound
    const end = Math.min(i + 1 < groups.length ? groups[i + 1][0].s : Infinity, g[g.length - 1].e + 0.6);
    return t >= g[0].s - 0.05 && t < end;
  });
  if (gi < 0) return null;
  const g = groups[gi];
  const appear = interpolate(t, [g[0].s - 0.05, g[0].s + 0.08], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // the word being spoken; the last word stays lit until the group changes
  let active = 0;
  g.forEach((w, i) => {
    if (t >= w.s) active = i;
  });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        gap: 0,
        fontFamily: inter,
        fontWeight: 800,
        fontSize: 76,
        letterSpacing: "-0.01em",
        opacity: appear,
        transform: `translateY(${(1 - appear) * 10}px)`,
      }}
    >
      {g.map((w, i) => (
        <span
          key={i}
          style={{
            padding: "5px 9px 10px",
            borderRadius: 16,
            ...(i === active
              ? { background: C.box, color: "#fff", boxShadow: "0 4px 14px rgba(0,0,0,0.25)" }
              : { ...outline, opacity: i > active ? 0.8 : 1 }),
          }}
        >
          {w.w}
        </span>
      ))}
    </div>
  );
};
