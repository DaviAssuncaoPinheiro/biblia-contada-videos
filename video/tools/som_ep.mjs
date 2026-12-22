// Gera som.json["mix"] a partir dos SFX_* e dos cortes (PLANOS) declarados nas cenas do episódio.
// uso: node tools/som_ep.mjs <slug> <exportPlanos> <exportSfx>   (o index.tsx do episódio exporta os dois)
import { buildSync } from "esbuild";
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const [slug, nP, nS] = process.argv.slice(2);
const out = path.resolve("node_modules/.cache/som_ep.mjs"); fs.mkdirSync(path.dirname(out), { recursive: true });
buildSync({ entryPoints: [`src/episodios/${slug}/index.tsx`], bundle: true, platform: "node", format: "esm", outfile: out, external: ["react", "react-dom", "remotion", "react/jsx-runtime"], jsx: "automatic", loader: { ".json": "json" }, logLevel: "error" });
const m = await import(pathToFileURL(out)); const P = m[nP], S = m[nS].filter((x) => x).sort((a, b) => a.t - b.t);
const dir = `episodios/${slug}/audio/sfx`, falta = [...new Set(S.map((x) => x.sfx))].filter((n) => !fs.existsSync(`${dir}/${n}.mp3`));
const solto = new Set(["whoosh", "whoosh_rev", "vento_seco", "passaros", "coral_brilho", "luz", "luz_passa", "multidao", "agua_derramar", "corrida", "pano", "asas", "pagina", "marca_texto", "sinos_alegria", "risadinha"]);
const bat = []; for (const x of S) { const u = bat.filter((b) => b.sfx === x.sfx).pop(); if (u && x.t - u.t < 0.12) continue; const f = Math.min(0.7, x.forca ?? 0.4); bat.push({ sfx: x.sfx, t: +x.t.toFixed(3), pico: +(-26 + f * 13).toFixed(1), alinha: !solto.has(x.sfx), duck: -8 }); }
const p = `episodios/${slug}/som.json`, j = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : {};
j.sfx ??= {}; j.mix = { musica_fala_db: -25, musica_silencio_db: -17, fade_final_s: 0.5, camas: [], ...(j.mix ?? {}), batidas: bat }; fs.writeFileSync(p, JSON.stringify(j, null, 1));
console.log("efeitos", bat.length, "| faltam:", falta.join(" ") || "nenhum"); console.log("planos", P.length); console.log(P.map((x, i) => `${i}:${x.de.toFixed(2)}(${((P[i + 1]?.de ?? NaN) - x.de).toFixed(2)})`).join(" "));
