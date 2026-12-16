// uso: node tools/render.mjs <Comp> <saida.mp4> <de> <ate>   (render de um trecho, H.264 CRF 18, sem áudio)
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [comp, out, de, ate] = process.argv.slice(2);
const browserExecutable = fs.readdirSync("/opt/pw-browsers").filter((d) => d.startsWith("chromium_headless_shell-")).map((d) => {
  const sub = fs.readdirSync(`/opt/pw-browsers/${d}`).find((s) => fs.existsSync(`/opt/pw-browsers/${d}/${s}/chrome-headless-shell`));
  return `/opt/pw-browsers/${d}/${sub}/chrome-headless-shell`;
})[0];
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
fs.mkdirSync(path.dirname(out), { recursive: true });
const t0 = Date.now(); let last = 0;
await renderMedia({
  composition, serveUrl, codec: "h264", crf: 18, pixelFormat: "yuv420p", outputLocation: out, muted: true,
  frameRange: [Number(de), Number(ate)], concurrency: 1, browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000,
  imageFormat: "jpeg", jpegQuality: 95,
  onProgress: ({ renderedFrames }) => { if (renderedFrames - last >= 25) { last = renderedFrames; console.log(`${out} ${renderedFrames}/${Number(ate) - Number(de) + 1} ${((Date.now() - t0) / 1000).toFixed(0)}s`); } },
});
console.log("FIM", out, ((Date.now() - t0) / 1000).toFixed(0) + "s");
fs.rmSync(serveUrl, { recursive: true, force: true });
