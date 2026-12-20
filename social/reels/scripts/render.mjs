// usage: node scripts/render.mjs reel01 [--still <second>]
// Merges data/<reel>.json with public/<reel>/words.json and renders out/<reel>.mp4.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
// Extra sounds (data.voices) may name a wordsFile in public/ for their captions.

const [reel, flag, sec] = process.argv.slice(2);
const props = JSON.parse(readFileSync(`data/${reel}.json`, "utf8"));
props.words = props.audio ? JSON.parse(readFileSync(`public/${reel}/words.json`, "utf8")).words : [];
for (const v of props.voices ?? []) if (v.wordsFile) v.words = JSON.parse(readFileSync(`public/${v.wordsFile}`, "utf8")).words;
mkdirSync("out", { recursive: true });
writeFileSync(`out/${reel}.props.json`, JSON.stringify(props));
const common = ["src/index.ts", "Reel", `--props=out/${reel}.props.json`, "--log=error"];
if (flag === "--still") {
  execFileSync("npx", ["remotion", "still", ...common, `out/${reel}-${sec}.png`, `--frame=${Math.round(Number(sec) * 30)}`, "--scale=0.4"], { stdio: "inherit" });
} else {
  execFileSync("npx", ["remotion", "render", ...common, `out/${reel}.mp4`, "--crf=18"], { stdio: "inherit" });
}
