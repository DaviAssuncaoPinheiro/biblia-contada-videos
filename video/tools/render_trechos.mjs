// uso: node tools/render_trechos.mjs <Comp> <pasta> <de-ate> [<de-ate> ...]   (um bundle só, até 4 trechos ao mesmo tempo; H.264 CRF 18 mudo, <pasta>/t_<de>_<ate>.mp4)
// Serve para refazer só as cenas corrigidas; depois tools/troca_trechos.py encaixa por cima do vídeo pronto.
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [comp, dir, ...faixas] = process.argv.slice(2);
const browserExecutable = fs.readdirSync("/opt/pw-browsers").filter((d) => d.startsWith("chromium_headless_shell-")).map((d) => { const sub = fs.readdirSync(`/opt/pw-browsers/${d}`).find((s) => fs.existsSync(`/opt/pw-browsers/${d}/${s}/chrome-headless-shell`)); return `/opt/pw-browsers/${d}/${sub}/chrome-headless-shell`; })[0];
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve(process.env.PUB || "public") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
fs.mkdirSync(dir, { recursive: true }); const t0 = Date.now(), fila = faixas.map((f) => f.split("-").map(Number)).sort((x, y) => y[1] - y[0] - (x[1] - x[0]));
await Promise.all([0, 1, 2, 3].map(async () => { for (let x = fila.shift(); x; x = fila.shift()) {
  await renderMedia({ composition, serveUrl, codec: "h264", crf: 18, pixelFormat: "yuv420p", outputLocation: `${dir}/t_${x[0]}_${x[1]}.mp4`, muted: true, frameRange: x, concurrency: 1, browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000, imageFormat: "jpeg", jpegQuality: 95 });
  console.log(`${x[0]}-${x[1]} pronto ${((Date.now() - t0) / 1000).toFixed(0)}s`); } }));
console.log("FIM"); fs.rmSync(serveUrl, { recursive: true, force: true });
