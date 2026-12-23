// compara variantes de filtro renderizando o MESMO trecho ao mesmo tempo: node tools/bench_quadro.mjs <Comp> <q0> <n>  (ENTRY, OUT; VAR='{"nome":[["de","para"]]}' troca texto no bundle)
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path"; import fs from "node:fs";
const [comp, ini, n] = process.argv.slice(2), base = "/opt/pw-browsers";
const browserExecutable = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).flatMap((d) => fs.readdirSync(`${base}/${d}`).map((s) => `${base}/${d}/${s}/chrome-headless-shell`)).find((p) => fs.existsSync(p));
const chromiumOptions = { gl: process.env.GL || "swangle" }, um = await bundle({ entryPoint: path.resolve(process.env.ENTRY), publicDir: path.resolve("public"), symlinkPublicDir: true });
await Promise.all(Object.entries(JSON.parse(process.env.VAR)).map(async ([nome, trocas]) => {
  const u = `${um}-${nome}`; fs.cpSync(um, u, { recursive: true, verbatimSymlinks: true }); let t = fs.readFileSync(`${u}/bundle.js`, "utf8"), k = 0; for (const [de, para] of trocas) { k += t.split(de).length - 1; t = t.split(de).join(para); } fs.writeFileSync(`${u}/bundle.js`, t);
  const composition = await selectComposition({ serveUrl: u, id: comp, browserExecutable, chromiumOptions }); let t1 = 0;
  await renderMedia({ composition, serveUrl: u, codec: "h264", crf: 18, outputLocation: `${process.env.OUT}/${nome}.mp4`, muted: true, frameRange: [+ini, +ini + +n - 1], concurrency: 1, browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000, imageFormat: "jpeg", jpegQuality: 95, logLevel: "error", onProgress: ({ renderedFrames }) => { if (renderedFrames >= 3 && !t1) t1 = [Date.now(), renderedFrames]; if (renderedFrames === +n) console.log(nome, "trocas", k, "s/quadro", ((Date.now() - t1[0]) / 1000 / (+n - t1[1])).toFixed(2)); } });
  fs.rmSync(u, { recursive: true, force: true }); }));
fs.rmSync(um, { recursive: true, force: true }); process.exit(0);
