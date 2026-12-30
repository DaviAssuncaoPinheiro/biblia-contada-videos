// uso: node tools/render_planos.mjs <Comp> <pasta> <c0,c1,...,cN> [i,j,...]   (trechos [c_i, c_i+1) em paralelo com um bundle só; a lista final refaz só esses trechos)
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [comp, dir, cortes, so] = process.argv.slice(2), c = cortes.split(",").map(Number), base = "/opt/pw-browsers";
const browserExecutable = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).flatMap((d) => fs.readdirSync(`${base}/${d}`).map((s) => `${base}/${d}/${s}/chrome-headless-shell`)).find((p) => fs.existsSync(p));
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve(process.env.PUB || "public") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
fs.mkdirSync(dir, { recursive: true });
const fila = so ? so.split(",").map(Number) : c.slice(0, -1).map((_, i) => i), t0 = Date.now(); let falhas = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (fila.length) { const i = fila.shift(), out = `${dir}/p${String(i).padStart(2, "0")}.mp4`;
  try { await renderMedia({ composition, serveUrl, codec: "h264", crf: Number(process.env.CRF || 21), colorSpace: "bt709", pixelFormat: "yuv420p", outputLocation: out, muted: true, frameRange: [c[i], c[i + 1] - 1], concurrency: 1, browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000, imageFormat: "jpeg", jpegQuality: 95, logLevel: "error" }); console.log("ok", i, c[i + 1] - c[i], "quadros", ((Date.now() - t0) / 1000).toFixed(0) + "s"); }
  catch (e) { falhas++; console.log("FALHA", i, String(e).slice(0, 300)); } } }));
fs.rmSync(serveUrl, { recursive: true, force: true });
console.log("FIM", falhas, "falhas"); process.exit(falhas ? 1 : 0);
