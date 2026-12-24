// Anúncio V1 — grava as telas do site usadas no celular (como comprador, sem aviso de cookies).
// uso (na pasta video/): BASE=http://localhost:3100 node episodios/anuncio-v1-57-quilos/gravacoes.mjs [nome...]
// Saída: public/anuncios/v1-57-quilos/<nome>.mp4 (780x1688, 30 fps). Quadros temporários em /tmp.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const OUT = "public/anuncios/v1-57-quilos";
fs.mkdirSync(OUT, { recursive: true });
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "v1grava-"));

/** marca-texto amarelo passando por cima de um trecho do "Você sabia?" (n quadros) */
const marca = (trecho, n = 14) => {
  const prep = {
    js: `(() => {
      const t = ${JSON.stringify(trecho)};
      const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let x = tw.nextNode(); x; x = tw.nextNode()) {
        const i = x.nodeValue.indexOf(t); if (i < 0) continue;
        const r = document.createRange(); r.setStart(x, i); r.setEnd(x, i + t.length);
        const s = document.createElement("span"); s.id = "__hl";
        s.style.cssText = "background-image:linear-gradient(#ffe27a,#ffe27a);background-repeat:no-repeat;background-size:0% 100%;background-position:0 0;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone;font-weight:700";
        r.surroundContents(s); break;
      }
    })()`,
  };
  const passos = [prep];
  for (let k = 1; k <= n; k++) {
    const e = 1 - Math.pow(1 - k / n, 2);
    passos.push({ js: `document.getElementById("__hl").style.backgroundSize = "${(e * 100).toFixed(1)}% 100%"` }, { p: 1 / 30 });
  }
  return passos;
};

const DG = "/livros/1-samuel/davi-golias";
const G = {
  // H3 "E a Bíblia tá cheia de detalhe assim": fala do Golias → "Você sabia?" com os 57 quilos marcados
  sabia: [
    { ir: DG }, { rolarAte: "text=O gigante", folga: 110, s: 1 / 30 }, { p: 0.5 },
    { rolarAte: "text=Você sabia?", folga: 250, s: 1.25 }, { p: 0.25 },
    ...marca("5 mil siclos de bronze, uns 57 quilos"), { p: 1.6 },
  ],
  // P1 "os sessenta e seis livros": a biblioteca passando
  biblioteca: [{ ir: "/biblioteca" }, { p: 0.35 }, { rolar: 4900, s: 2.1 }, { p: 0.5 }],
  // P1 "viram cenas ilustradas, com a explicação do lado": cartões ilustrados → cenas com o rosto de quem fala
  cenas: [
    { ir: DG }, { rolar: 250, s: 1 / 30 }, { p: 0.25 },
    { toque: 'button:has-text("Próximo")', s: 0.22, pausa: 250 }, { p: 0.12 },
    { toque: 'button:has-text("Próximo")', s: 0.22, pausa: 250 }, { p: 0.12 },
    { toque: 'button:has-text("Próximo")', s: 0.22, pausa: 250 }, { p: 0.55 },
    { rolarAte: "text=Davi se oferece", folga: 140, s: 1.1 }, { p: 0.5 },
    { rolarSuave: 260, s: 1.0 }, { p: 0.8 },
  ],
  // P2 "Tem mapa"
  mapa: [{ ir: "/mapa/1-samuel" }, { rolar: 70, s: 1 / 30 }, { p: 0.2 }, { toque: 'button:has-text("Davi foge de Saul")', s: 0.25, pausa: 450 }, { p: 1.0 }],
  // P2 "linha do tempo"
  linha: [{ ir: "/linha-do-tempo/reino-unido" }, { rolarAte: "text=Davi vence Golias", folga: 420, s: 1 / 30 }, { p: 0.15 }, { rolarSuave: 160, s: 0.8 }, { p: 0.6 }],
  // P2 "e quiz pra fixar o que você leu"
  quiz: [{ ir: DG }, { rolarAte: "text=Pergunta rápida", folga: 260, s: 1 / 30 }, { p: 0.3 }, { toque: "text=Cajado, funda e cinco pedras", s: 0.3, pausa: 450 }, { p: 1.8 }],
};

const quais = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(G);
for (const nome of quais) {
  execFileSync("node", ["episodios/anuncio-v1-57-quilos/grava.cjs", path.join(TMP, nome), JSON.stringify(G[nome]), path.join(OUT, `${nome}.mp4`)], { stdio: "inherit" });
}
fs.rmSync(TMP, { recursive: true, force: true });
