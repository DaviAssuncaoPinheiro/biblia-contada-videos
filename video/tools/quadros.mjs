// uso: ENTRY=... PUB=... node tools/quadros.mjs <Comp> <prefixo> <f1,f2,...|de:ate:passo> [escala] [abas]   (um bundle, um navegador, várias abas: bem mais rápido que stills.mjs)
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [comp, prefix, lista, scale = "0.4", abas = "3"] = process.argv.slice(2), base = "/opt/pw-browsers", t0 = Date.now();
const browserExecutable = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).flatMap((d) => fs.readdirSync(`${base}/${d}`).map((s) => `${base}/${d}/${s}/chrome-headless-shell`)).find((p) => fs.existsSync(p));
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve(process.env.PUB || "public") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
const fila = lista.includes(":") ? (([a, b, p]) => Array.from({ length: Math.ceil((b - a) / p) }, (_, i) => a + i * p))(lista.split(":").map(Number)) : lista.split(",").map(Number);
fs.mkdirSync(path.dirname(prefix), { recursive: true }); let ok = 0, ruim = 0;
await Promise.all(Array.from({ length: Number(abas) }, async () => {
  const b = await openBrowser("chrome", { browserExecutable, chromiumOptions });
  while (fila.length) { const f = fila.shift();
    try { await renderStill({ composition, serveUrl, frame: f, output: `${prefix}${String(f).padStart(4, "0")}.jpg`, imageFormat: "jpeg", jpegQuality: 88, scale: Number(scale), puppeteerInstance: b, browserExecutable, chromiumOptions, timeoutInMilliseconds: 120000 }); ok++; }
    catch (e) { ruim++; console.log("FALHA", f, String(e).slice(0, 400)); } }
  await b.close({ silent: true }); }));
fs.rmSync(serveUrl, { recursive: true, force: true });
console.log("quadros:", ok, "falhas:", ruim, ((Date.now() - t0) / 1000).toFixed(0) + "s"); process.exit(ruim ? 1 : 0);
