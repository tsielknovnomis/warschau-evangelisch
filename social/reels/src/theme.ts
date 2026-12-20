import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadSpectral } from "@remotion/google-fonts/Spectral";

export const inter = loadInter("normal", { weights: ["700", "800"], subsets: ["latin", "latin-ext"] }).fontFamily;
export const fraunces = loadFraunces("normal", { weights: ["500"], subsets: ["latin", "latin-ext"] }).fontFamily;
export const spectral = loadSpectral("normal", { weights: ["400", "600"], subsets: ["latin", "latin-ext"] }).fontFamily;

export const C = {
  aubergine: "#480048",
  aubergineDeep: "#36013a",
  box: "#4d1a57",
  gold: "#a3854f",
  goldSoft: "#d9c491",
  parchment: "#f4efe4",
  ink: "#2c2230",
};

/** White text that stays readable on any footage. */
export const outline: React.CSSProperties = {
  color: "#fff",
  WebkitTextStroke: "8px #3d1445",
  paintOrder: "stroke fill",
  textShadow: "0 3px 8px rgba(0,0,0,0.35)",
};
