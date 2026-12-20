import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import map from "./mapData.json";
import { inter } from "./theme";
import type { RouteMapProps } from "./types";

type Pt = [number, number];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ROAD_W: Record<string, number> = { tertiary: 11, residential: 8, pedestrian: 5, service: 3.6 };
const INK = { ground: "#2c0a31", road: "#4b2452", house: "#3a1340", edge: "#5b3162", cream: "#fffaf3", sand: "#e7d8c2", gold: "#f2c14e", dim: "#b79fbc" };

const d = (pts: Pt[], close = false) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ") + (close ? "Z" : "");
const route = map.route as Pt[];
const legs = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
const total = legs.reduce((a, b) => a + b, 0);
const along = (p: number): Pt => {
  let rest = Math.max(0, Math.min(1, p)) * total;
  for (let i = 0; i < legs.length; i++) {
    if (rest <= legs[i]) {
      const k = rest / legs[i];
      return [route[i][0] + (route[i + 1][0] - route[i][0]) * k, route[i][1] + (route[i + 1][1] - route[i][1]) * k];
    }
    rest -= legs[i];
  }
  return route[route.length - 1];
};

/** Site plan of Miodowa 21 with the walk from the street side to the door at the back. */
export const RouteMap: React.FC<RouteMapProps> = ({ from, to, mode = "full", keys, shrinkAt, growAt }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps + from;
  const o = interpolate(t, [from, from + 0.3, to - 0.3, to], [0, 1, 1, 0], clamp);
  const k = keys ?? [[from + 0.6, 0], [to - 1.2, 1]];
  const p = interpolate(t, k.map((x) => x[0]), k.map((x) => x[1]), clamp);
  // m: 0 = fills the frame, 1 = small card at the top; shrinkAt moves from one to the other
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const m =
    shrinkAt === undefined
      ? mode === "pip" ? 1 : 0
      : interpolate(t, [shrinkAt, shrinkAt + 1], [0, 1], ease) - (growAt === undefined ? 0 : interpolate(t, [growAt, growAt + 1], [0, 1], ease));
  const mix = (full: number, small: number) => full + (small - full) * m;
  const s = mix(13.2, 10.6); // pixels per metre
  const box = { w: mix(1080, 740), h: mix(1920, 690), x: mix(0, 170), y: mix(0, 140) };
  const mid: Pt = [mix(-10, -9), mix(-14, -13)];
  const origin: Pt = [box.w / 2 - mid[0] * s, mix(830, 345) - mid[1] * s];
  const dot = along(p);
  const end = route[route.length - 1];
  const arrived = interpolate(p, [0.9, 1], [0, 1], clamp);
  const px = (n: number) => n / s; // screen pixels expressed in map metres
  const label = (x: number, y: number, text: string, size: number, fill: string, rotate = 0, weight = 700) => (
    <text x={x} y={y} transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined} textAnchor="middle" dominantBaseline="central" fontFamily={inter} fontWeight={weight} fontSize={px(size)} fill={fill}>
      {text}
    </text>
  );
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w, height: box.h, overflow: "hidden", background: INK.ground, borderRadius: mix(0, 44), boxShadow: `0 14px 40px rgba(0,0,0,${0.45 * m})`, border: `${mix(0, 5)}px solid #fffaf3`, boxSizing: "border-box" }}>
        <svg width={box.w} height={box.h} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${origin[0]} ${origin[1]}) scale(${s})`}>
            {map.roads.map((r, i) => (
              <path key={`r${i}`} d={d(r.p as Pt[])} fill="none" stroke={INK.road} strokeWidth={ROAD_W[r.k] ?? 4} strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {map.buildings.filter((b) => !b.k).map((b, i) => (
              <path key={`b${i}`} d={d(b.p as Pt[], true)} fill={INK.house} stroke={INK.edge} strokeWidth={px(2)} />
            ))}
            {map.buildings.filter((b) => b.k).map((b, i) => (
              <path key={`c${i}`} d={d(b.p as Pt[], true)} fill={b.k === "main" ? INK.cream : INK.sand} stroke={INK.cream} strokeWidth={px(2)} strokeLinejoin="round" />
            ))}
            {label(-30, 13.4, "ul. Miodowa", mix(34, 28), INK.dim)}
            {label(13.9, -33, "ul. Leona Schillera", mix(34, 28), INK.dim, -90)}
            {label(-21, -17.3, "Lutherisches Zentrum", mix(30, 25), "#480048", 0, 800)}
            {label(-21, -13.2, "Miodowa 21", mix(27, 22), "#7a4a7f")}
            <path d={d(route)} fill="none" stroke={INK.gold} strokeOpacity={0.28} strokeWidth={px(mix(14, 10))} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${px(2)} ${px(mix(26, 20))}`} />
            <path d={d(route)} fill="none" stroke={INK.gold} strokeWidth={px(mix(14, 10))} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${total} ${total}`} strokeDashoffset={total * (1 - p)} />
            <circle cx={route[0][0]} cy={route[0][1]} r={px(mix(15, 11))} fill={INK.ground} stroke={INK.gold} strokeWidth={px(mix(7, 5))} />
            <g opacity={arrived} transform={`translate(${end[0]} ${end[1]})`}>
              <circle r={px((mix(30, 22)) + 26 * (1 - arrived))} fill="none" stroke={INK.gold} strokeWidth={px(4)} opacity={0.6} />
              <rect x={px(mix(-104, -74))} y={px(mix(-116, -84))} width={px(mix(208, 148))} height={px(mix(60, 44))} rx={px(mix(30, 22))} fill={INK.gold} />
              {label(0, px(mix(-86, -62)), "Eingang", mix(36, 30), "#36013a", 0, 800)}
            </g>
            <circle cx={dot[0]} cy={dot[1]} r={px(mix(18, 14))} fill="#fff" stroke={INK.gold} strokeWidth={px(mix(8, 6))} />
          </g>
        </svg>
        <div style={{ position: "absolute", right: mix(28, 16), bottom: mix(24, 10), fontFamily: inter, fontWeight: 700, fontSize: mix(18, 14), color: INK.dim, opacity: 0.8 }}>Karte: © OpenStreetMap</div>
      </div>
    </AbsoluteFill>
  );
};
