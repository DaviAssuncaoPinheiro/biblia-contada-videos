// uso: node tools/stills4.mjs <Comp> <pasta> <f1,f2,...> [escala]   (um bundle só, 4 navegadores ao mesmo tempo; ENTRY= escolhe a entrada)
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [comp, dir, frames, scale = "0.33"] = process.argv.slice(2);
const base = "/opt/pw-browsers", shell = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).flatMap((d) => fs.readdirSync(`${base}/${d}`).map((s) => `${base}/${d}/${s}/chrome-headless-shell`)).find((p) => fs.existsSync(p));
const chromiumOptions = { gl: process.env.GL || "swangle" }, browserExecutable = shell;
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve(process.env.PUB || "public") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
fs.mkdirSync(dir, { recursive: true });
const fila = frames.split(",").map(Number), t0 = Date.now(), n = fila.length;
await Promise.all([0, 1, 2, 3].map(async () => {
  const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions });
  while (fila.length) { const f = fila.shift(); await renderStill({ composition, serveUrl, frame: f, output: `${dir}/q_${String(f).padStart(4, "0")}.jpg`, imageFormat: "jpeg", jpegQuality: 90, scale: Number(scale), browserExecutable, chromiumOptions, puppeteerInstance, timeoutInMilliseconds: 300000, onBrowserLog: (l) => l.type === "error" && console.log("[erro]", l.text.slice(0, 300)) }); }
  await puppeteerInstance.close({ silent: true });
}));
console.log(n, "quadros", ((Date.now() - t0) / 1000).toFixed(0) + "s");
fs.rmSync(serveUrl, { recursive: true, force: true });
