// uso: node tools/_amostra.mjs <Comp> <saida.gif>  (amostra 10 fps, escala 0.2, para medir movimento)
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [comp, out] = process.argv.slice(2);
const browserExecutable = fs.readdirSync("/opt/pw-browsers").filter((d) => d.startsWith("chromium_headless_shell-")).map((d) => {
  const sub = fs.readdirSync(`/opt/pw-browsers/${d}`).find((s) => fs.existsSync(`/opt/pw-browsers/${d}/${s}/chrome-headless-shell`));
  return `/opt/pw-browsers/${d}/${sub}/chrome-headless-shell`;
})[0];
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
const t0 = Date.now(); let last = 0;
await renderMedia({ composition, serveUrl, codec: "gif", everyNthFrame: 3, scale: 0.2, outputLocation: out, muted: true,
  concurrency: 2, browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000,
  onProgress: ({ renderedFrames }) => { if (renderedFrames - last >= 300) { last = renderedFrames; console.log(comp, renderedFrames, ((Date.now()-t0)/1000).toFixed(0)+"s"); } } });
console.log("FIM", comp, ((Date.now() - t0) / 1000).toFixed(0) + "s");
