// uso: node tools/fundos.mjs <Comp> <pasta_em_public> [nome1,nome2]  — renderiza cada quadro da composição de fundos em PNG (transparente onde não há desenho)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [comp, pasta, so] = process.argv.slice(2);
const browserExecutable = fs.readdirSync("/opt/pw-browsers").filter((d) => d.startsWith("chromium_headless_shell-")).map((d) => {
  const sub = fs.readdirSync(`/opt/pw-browsers/${d}`).find((s) => fs.existsSync(`/opt/pw-browsers/${d}/${s}/chrome-headless-shell`));
  return `/opt/pw-browsers/${d}/${sub}/chrome-headless-shell`;
})[0];
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
const nomes = composition.props?.nomes ?? JSON.parse(fs.readFileSync(`src/episodios/04-como-vai-ser-o-ceu/fundos.json`, "utf8"));
const dir = path.resolve("public", pasta, "fundos"); fs.mkdirSync(dir, { recursive: true });
const filtro = so ? so.split(",") : null;
for (let i = 0; i < nomes.length; i++) {
  if (filtro && !filtro.includes(nomes[i])) continue;
  const t0 = Date.now();
  await renderStill({ composition, serveUrl, frame: i, output: path.join(dir, nomes[i] + ".png"), imageFormat: "png", browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000,
    onBrowserLog: (l) => { if (l.type === "error") console.log("[err]", l.text.slice(0, 300)); } });
  console.log(nomes[i], ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
