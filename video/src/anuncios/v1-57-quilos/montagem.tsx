// Anúncio V1 — montagem: câmera (com tremor e hit-stop), cena SVG + HTML, HUD, faixa de preço, legenda karaokê, flash de corte, papel e áudio.
// Zona segura: nada importante acima de y 300 nem abaixo de y 1400 (legenda em 1400–1500). Corte 4:5 = faixa y 285–1635.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { congela } from "../../estilo/dinamica";
import { Papel } from "../../stories/01-site/comum";
import { COR, FIG, SITE, W, FPS, DURACAO, PASTA, ir, c01, norm } from "./comum";
import type { Plano, Cam, Palavra } from "./comum";

// ------------------------------------------------------------------ legenda: 2–4 palavras, palavra falada em amarelo, números em algarismo
type Tok = { txt: string; de: number; ate: number; bloco: string; pont: string };
const JUNTA: [string[], string][] = [
  [["cinquenta", "e", "sete"], "57"],
  [["sessenta", "e", "seis"], "66"],
  [["vinte", "e", "sete", "reais"], "R$ 27"],
  [["quarenta", "e", "um"], "41"],
  [["cinco", "mil"], "5.000"],
  [["sete", "dias"], "7 dias"],
];
const TOKS: Tok[] = (() => {
  const ws: Palavra[] = W.words;
  const out: Tok[] = [];
  for (let i = 0; i < ws.length; ) {
    const j = JUNTA.find(([seq]) => seq.every((s, k) => ws[i + k] && norm(ws[i + k].text) === s && ws[i + k].block === ws[i].block));
    const n = j ? j[0].length : 1;
    const ult = ws[i + n - 1];
    const pont = (ult.text.match(/[.,:;?!]+$/) ?? [""])[0];
    out.push({ txt: j ? j[1] : ws[i].text.replace(/[.,:;?!]+$/, ""), de: ws[i].start, ate: ult.end, bloco: ws[i].block, pont });
    i += n;
  }
  return out;
})();
type Trecho = { toks: Tok[]; de: number; ate: number };
const FRACAS = new Set(["de", "da", "do", "na", "no", "numa", "que", "e", "a", "o", "os", "em", "por", "pra", "com", "se", "voce"]);
const TRECHOS: Trecho[] = (() => {
  const out: Trecho[] = [];
  let cur: Tok[] = [];
  const fecha = () => { if (cur.length) out.push({ toks: cur, de: cur[0].de, ate: cur[cur.length - 1].ate }); cur = []; };
  TOKS.forEach((t, i) => {
    if (cur.length && cur[0].bloco !== t.bloco) fecha();
    cur.push(t);
    const chars = cur.map((x) => x.txt).join(" ").length;
    const prox = TOKS[i + 1];
    const proxLonga = prox ? (cur.map((x) => x.txt).join(" ") + " " + prox.txt).length > 20 : true;
    const forte = /[.:?!]/.test(t.pont) || (t.pont === "," && cur.length >= 2) || !prox;
    if (forte) { fecha(); return; }
    if (cur.length >= 4 || (cur.length >= 2 && proxLonga) || chars > 18) {
      // não termina o trecho em palavrinha solta ("de", "que", "numa"…): ela passa pro próximo
      const ult = cur[cur.length - 1];
      if (cur.length > 1 && FRACAS.has(norm(ult.txt))) { cur.pop(); fecha(); cur.push(ult); } else fecha();
    }
  });
  return out.map((x, i) => ({ ...x, ate: Math.min(out[i + 1]?.de ?? Infinity, x.ate + 0.45) }));
})();
export const LEGENDA_Y = 1468;
const Legenda: React.FC<{ a: number }> = ({ a }) => {
  const x = TRECHOS.find((t) => a >= t.de - 0.06 && a < t.ate);
  if (!x) return null;
  const txt = x.toks.map((t) => t.txt).join(" ").toUpperCase();
  const tam = Math.min(74, 1700 / Math.max(10, txt.length));
  const k = c01((a - x.de + 0.06) / 0.1);
  return (
    <g transform={`translate(540 ${LEGENDA_Y}) scale(${(0.92 + 0.08 * k).toFixed(3)})`} opacity={k}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FIG} fontWeight={800} fontSize={tam} letterSpacing={-0.5}
        stroke={SITE.tinta} strokeWidth={tam * 0.2} paintOrder="stroke" strokeLinejoin="round">
        {x.toks.map((t, i) => {
          const fala = a >= t.de - 0.03 && a < (x.toks[i + 1]?.de ?? x.ate) - 0.03;
          return <tspan key={i} fill={fala ? "#ffd75e" : "#ffffff"}>{(i ? " " : "") + t.txt.toUpperCase()}</tspan>;
        })}
      </text>
    </g>
  );
};

// ------------------------------------------------------------------ faixa de preço "66 livros · R$ 27" (igual ao selo do topo do site)
export const FaixaPreco: React.FC<{ x?: number; y?: number; s?: number; op?: number }> = ({ x = 540, y = 332, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-176} y={-30} width={352} height={60} rx={30} fill="#000" opacity={0.18} transform="translate(0 4)" />
    <rect x={-176} y={-30} width={352} height={60} rx={30} fill={SITE.lav2} />
    <text x={0} y={11} textAnchor="middle" fontFamily={FIG} fontWeight={800} fontSize={31} fill={SITE.tinta} letterSpacing={-0.4}>66 livros · R$ 27</text>
  </g>
);

// ------------------------------------------------------------------ câmera
const camCss = ([z, x, y]: Cam, tr: [number, number]): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(${540 + tr[0]}px, ${960 + tr[1]}px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};

export const Montagem: React.FC<{ planos: Plano[]; semAudio?: boolean; aFixo?: number; semLegenda?: boolean }> = ({ planos, semAudio, aFixo, semLegenda }) => {
  const PLANOS = [...planos].sort((x, y) => x.de - y.de);
  const frame = useCurrentFrame();
  const a = aFixo ?? frame / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO;
  const aC = p.congela ? congela(a, p.congela, 2) : a;
  const cam = p.cam ? p.cam(aC, p.de, ate) : ([1, 540, 960] as Cam);
  const tr = p.tremor ? p.tremor(a) : ([0, 0] as [number, number]);
  const flash = i > 0 && p.flash !== false ? ir(a, p.de, p.de + 0.1, 0.22, 0) : 0;
  const tinta = p.mundo === "tinta";
  return (
    <AbsoluteFill style={{ background: tinta ? COR.papel : SITE.lav3, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...camCss(cam, tr) }}>
        {p.cena && <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{p.cena(aC)}</svg>}
        {p.cenaHtml?.(aC)}
      </div>
      {p.hud && <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{p.hud(a)}</svg>}
      {p.hudHtml?.(a)}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {p.faixaPreco !== false && <FaixaPreco />}
        {!semLegenda && <Legenda a={a} />}
        {flash > 0 && <rect width={1080} height={1920} fill={tinta ? "#fffaf0" : "#ffffff"} opacity={flash} />}
      </svg>
      {tinta && <Papel />}
      {!semAudio && <Audio src={staticFile(`${PASTA}/mix.wav`)} />}
    </AbsoluteFill>
  );
};
