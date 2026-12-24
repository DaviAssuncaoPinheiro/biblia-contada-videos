// Lote 2 — grava as telas reais do site (modo comprador) usadas nos anúncios V3 e V4.
// uso (em video/): BASE=http://localhost:3100 node episodios/anuncio-v4-por-dentro/gravacoes.mjs [nome...]
// Saída: public/anuncios/lote2/<nome>.mp4 (780x1688, 30 fps).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const OUT = "public/anuncios/lote2"; fs.mkdirSync(OUT, { recursive: true });
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "lote2-"));
/** marca-texto amarelo passando por cima de um trecho (n quadros) */
const marca = (trecho, n = 14) => {
  const passos = [{ js: `(() => { const t = ${JSON.stringify(trecho)};
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let x = tw.nextNode(); x; x = tw.nextNode()) { const i = x.nodeValue.indexOf(t); if (i < 0 || !x.parentElement.offsetParent) continue;
      const r = document.createRange(); r.setStart(x, i); r.setEnd(x, i + t.length); const s = document.createElement("span"); s.id = "__hl";
      s.style.cssText = "background-image:linear-gradient(#ffe27a,#ffe27a);background-repeat:no-repeat;background-size:0% 100%;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone;font-weight:700";
      r.surroundContents(s); break; } })()` }];
  for (let k = 1; k <= n; k++) passos.push({ js: `document.getElementById("__hl").style.backgroundSize = "${((1 - Math.pow(1 - k / n, 2)) * 100).toFixed(1)}% 100%"` }, { p: 1 / 30 });
  return passos;
};
const DG = "/livros/1-samuel/davi-golias", MC = "/livros/marcos/comeco";
const G = {
  // V3
  versiculo: [{ ir: "/biblia/1-samuel/17" }, { rolarAte: "text=cinco mil siclos de bronze", folga: 330, s: 1 / 30 }, { p: 0.1 }, ...marca("cinco mil siclos de bronze", 24), { p: 3 }],
  sabia: [{ ir: DG }, { rolarAte: "text=O gigante", folga: 120, s: 1 / 30 }, { p: 0.1 }, { rolarAte: "text=Você sabia?", folga: 330, s: 0.8 }, { p: 0.1 }, ...marca("5 mil siclos de bronze, uns 57 quilos"), { p: 5 }],
  biblioteca: [{ ir: "/biblioteca" }, { p: 0.3 }, { rolar: 4900, s: 2.6 }, { p: 0.6 }],
  mapa: [{ ir: "/mapa/1-samuel" }, { rolar: 70, s: 1 / 30 }, { p: 0.15 }, { toque: 'button:has-text("Davi foge de Saul")', s: 0.25, pausa: 450 }, { p: 1.4 }],
  linha: [{ ir: "/linha-do-tempo/reino-unido" }, { rolarAte: "text=Davi vence Golias", folga: 420, s: 1 / 30 }, { p: 0.15 }, { rolarSuave: 200, s: 1.0 }, { p: 0.8 }],
  quiz: [{ ir: DG }, { rolarAte: "text=Pergunta rápida", folga: 260, s: 1 / 30 }, { p: 0.3 }, { toque: "text=Cajado, funda e cinco pedras", s: 0.3, pausa: 450 }, { p: 2 }],
  cenasdavi: [{ ir: DG }, { rolarAte: "text=O gigante", folga: 120, s: 1 / 30 }, { p: 0.2 }, { rolarSuave: 2000, s: 3.6 }, { p: 0.8 }],
  cartoes: [{ ir: DG }, { rolar: 190, s: 1 / 30 }, { p: 0.5 }, ...[1, 2, 3, 4, 5].flatMap(() => [{ toque: 'button:has-text("Próximo")', s: 0.2, pausa: 300 }, { p: 0.45 }])],
  cartoesmarcos: [{ ir: MC }, { rolar: 190, s: 1 / 30 }, { p: 0.5 }, ...[1, 2, 3, 4].flatMap(() => [{ toque: 'button:has-text("Próximo")', s: 0.2, pausa: 300 }, { p: 0.45 }])],
  // V4 (Marcos 1: Jesus e o leproso)
  marcos: [{ ir: MC }, { rolarAte: "text=O leproso", folga: 520, s: 1 / 30 }, { p: 2.2 }, { rolarSuave: 560, s: 2.6 }, { p: 0.6 }],
  leproso: [{ ir: MC }, { rolarAte: "text=O leproso", folga: 160, s: 1 / 30 }, { p: 0.3 }, { rolarAte: "text=A lei de Moisés mandava quem tinha lepra", folga: 420, s: 0.8 }, { p: 0.15 }, ...marca("mandava quem tinha lepra morar sozinho", 18), { p: 4.5 }],
};
const quais = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(G);
const roda = (n) => new Promise((ok) => { const c = spawn("node", ["episodios/anuncio-v1-57-quilos/grava.cjs", path.join(TMP, n), JSON.stringify(G[n]), path.join(OUT, `${n}.mp4`)], { stdio: "inherit" }); c.on("close", ok); });
const fila = [...quais]; await Promise.all(Array.from({ length: 4 }, async () => { while (fila.length) await roda(fila.shift()); }));
fs.rmSync(TMP, { recursive: true, force: true });
