// Anúncio V2 — legenda queimada do início ao fim: 2–4 palavras por vez, quebra na pontuação, palavra falada em amarelo.
// Figtree 800 branca com contorno tinta. Linha de base em y 1462 (acima da faixa de interface de baixo do 9:16 e dentro do corte 4:5).
import React from "react";
import { W, FIG, c01, T_PRODUTO } from "./comum";
import type { Palavra } from "./comum";

type Pagina = { ws: Palavra[]; de: number; ate: number };
const PAGINAS: Pagina[] = (() => {
  // frases (quebra na pontuação ou troca de bloco) → páginas de até 4 palavras, com tamanhos equilibrados
  const frases: Palavra[][] = [];
  let cur: Palavra[] = [];
  W.words.forEach((p, i) => {
    if (cur.length && cur[0].block !== p.block) { frases.push(cur); cur = []; }
    cur.push(p);
    if (/[.,:;?!]$/.test(p.text) || i === W.words.length - 1) { frases.push(cur); cur = []; }
  });
  if (cur.length) frases.push(cur);
  const out: Palavra[][] = [];
  frases.forEach((f) => {
    const n = Math.ceil(f.length / 4), base = Math.floor(f.length / n), resto = f.length % n;
    let k = 0;
    for (let i = 0; i < n; i++) { const t = base + (i < resto ? 1 : 0); out.push(f.slice(k, k + t)); k += t; }
  });
  return out.map((ws, i) => ({ ws, de: ws[0].start, ate: Math.min(out[i + 1]?.[0].start ?? Infinity, ws[ws.length - 1].end + 0.6) }));
})();

const limpa = (s: string) => s.replace(/[.,:;]$/g, "").toUpperCase();

export const Legenda: React.FC<{ a: number; y?: number }> = ({ a, y = 1462 }) => {
  const p = PAGINAS.find((x) => a >= x.de - 0.06 && a < x.ate);
  if (!p || (p.ws[0].block.startsWith("H") && a >= T_PRODUTO)) return null; // a frase da abertura não invade o corte pro site
  const txt = p.ws.map((x) => limpa(x.text)).join(" ");
  const tam = Math.min(68, 1240 / Math.max(14, txt.length));
  const k = p === PAGINAS[0] ? 1 : c01((a - p.de + 0.06) / 0.1);
  return (
    <text x={540} y={y} textAnchor="middle" fontFamily={FIG} fontWeight={800} fontSize={tam} letterSpacing={-0.5} opacity={k} transform={`translate(0 ${6 * (1 - k)})`}
      stroke="#121214" strokeWidth={15} strokeLinejoin="round" paintOrder="stroke">
      {p.ws.map((x, i) => {
        const fala = a >= x.start - 0.03 && a < (p.ws[i + 1]?.start ?? x.end + 0.25);
        return <tspan key={i} fill={fala ? "#ffd24a" : "#ffffff"}>{(i ? " " : "") + limpa(x.text)}</tspan>;
      })}
    </text>
  );
};
export const PAGINAS_LEGENDA = PAGINAS;
