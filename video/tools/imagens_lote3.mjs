// uso: node tools/imagens_lote3.mjs <pasta> [escala=0.5] [I6,I7,I8]   (um bundle, todas as imagens 4:5, 9:16 e 1:1; "Quad" = só as 1:1, "Larga" = só as 1.91:1 e o painel dos vídeos)
import { bundle } from "@remotion/bundler";
import { renderStill, getCompositions } from "@remotion/renderer";
import path from "node:path"; import fs from "node:fs";
const [dir, escala = "0.5", so] = process.argv.slice(2), base = "/opt/pw-browsers", NOMES = { ImagemI6: "I6_2027", ImagemI7: "I7_levitico", ImagemI8: "I8_sem_mensalidade", PainelVideo: "painel_video" };
const browserExecutable = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).flatMap((d) => fs.readdirSync(`${base}/${d}`).map((s) => `${base}/${d}/${s}/chrome-headless-shell`)).find((p) => fs.existsSync(p));
const serveUrl = await bundle({ entryPoint: path.resolve("src/entradas/lote3-imagens.tsx"), publicDir: path.resolve(process.env.PUB || "public") });
fs.mkdirSync(dir, { recursive: true });
await Promise.all((await getCompositions(serveUrl, { browserExecutable })).filter((c) => !so || so.split(",").some((s) => c.id.includes(s))).map((composition) => {
  const formato = composition.id.endsWith("Feed") ? "4x5" : composition.id.endsWith("Quad") ? "1x1" : composition.id.endsWith("Larga") ? "1.91x1" : "9x16", output = `${dir}/${NOMES[composition.id.replace(/Feed|Quad|Larga/, "")]}_${formato}.jpg`;
  return renderStill({ composition, serveUrl, output, imageFormat: "jpeg", jpegQuality: 93, scale: Number(escala), browserExecutable, timeoutInMilliseconds: 120000 }).then(() => console.log(output));
}));
fs.rmSync(serveUrl, { recursive: true, force: true });
