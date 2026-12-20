import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import "@fontsource-variable/fraunces/opsz.css";
import { continueRender, delayRender } from "remotion";
import { loadFont as loadSpectral } from "@remotion/google-fonts/Spectral";

export const inter = loadInter("normal", { weights: ["700", "800"], subsets: ["latin", "latin-ext"] }).fontFamily;
// Variable Fraunces with the optical-size axis, as on the website (headings use the display cut).
export const fraunces = "Fraunces Variable";
if (typeof document !== "undefined") {
  const handle = delayRender("Loading Fraunces");
  document.fonts.load('500 86px "Fraunces Variable"').finally(() => continueRender(handle));
}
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
