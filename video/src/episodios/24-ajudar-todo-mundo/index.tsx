// Ep. 24 — "Você tem que ajudar todo mundo?" · 1920x1080, 30 fps, QUADRINHO: a história é uma revista; a câmera vai de quadro em quadro.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTES_CSS } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { c01, DefsHq, k01, K, lerp, Pam, Papel, R, Raios } from "./kit";
import { De, ESQ, PAGINAS, RASGA } from "./paginas";
import { DURACAO } from "./tempos";

export const QUADROS_EP24 = Math.ceil(DURACAO * 30);
const VIRA = 0.13; // meia-duração da virada de página
export const Ep24: React.FC<{ mudo?: boolean }> = ({ mudo }) => {
  const a = useCurrentFrame() / 30;
  let i = 0; while (i < PAGINAS.length - 1 && a >= PAGINAS[i + 1].de) i++;
  const p = PAGINAS[i], [tx, ty] = tremor(a, p.tremor ?? [], 16, 0.35);
  // virada: a página nova entra da direita empurrando a antiga
  const vai = (d: number) => { const u = k01(a, d - VIRA, d + VIRA); return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; };
  const cam: [number, number][] = []; // [índice, deslocamento]
  const nx = PAGINAS[i + 1];
  if (nx && nx.entra !== "corte" && a > nx.de - VIRA) { const e = vai(nx.de); cam.push([i, -1980 * e], [i + 1, 1980 * (1 - e)]); }
  else if (p.entra !== "corte" && a < p.de + VIRA) { const e = vai(p.de); cam.push([i - 1, -1980 * e], [i, 1980 * (1 - e)]); }
  else cam.push([i, 0]);
  const e = a >= ESQ ? lerp(3.2, 1, c01((a - ESQ) / 0.1)) * (1 + 0.05 * Math.sin((a - ESQ) * 12) * Math.exp(-(a - ESQ) * 4)) : 0, ras = k01(a, RASGA, RASGA + 0.32) ** 2;
  const splash = (l: number) => <g clipPath={`url(#ras${l})`} transform={`translate(${l * ras * 1300} ${l * ras * 260}) rotate(${l * ras * 14} 960 540)`}><rect width={1920} height={1080} fill="#ffd34f" /><Raios cx={960} cy={540} cor={R} n={18} g={a * 24} /><rect width={1920} height={1080} fill="url(#rA)" opacity={0.6} /><g transform={`translate(960 540) scale(${amassa(a, [ESQ + 0.1], 0.18).join(" ")}) translate(-960 -540)`}><Pam x={960} y={540} txt="ESQUECE." tam={330} s={e} rot={-6} r={0.92} fundo={K} /></g></g>;
  return (
    <AbsoluteFill style={{ background: "#fbf3df" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs><style>{FONTES_CSS}</style><clipPath id="ras-1"><path d="M-900 -900 H1000 L930 120 L1010 300 L900 480 L1000 700 L910 900 L980 2000 H-900 Z" /></clipPath><clipPath id="ras1"><path d="M2900 -900 H1000 L930 120 L1010 300 L900 480 L1000 700 L910 900 L980 2000 H2900 Z" /></clipPath></defs>
        <Defs2 /><DefsHq /><Papel />
        <g transform={`translate(${tx} ${ty})`}>
          {cam.map(([q, x]) => <g key={q} transform={`translate(${x} 0)`}><Papel /><De.Provider value={PAGINAS[q].de}>{PAGINAS[q].cena(a)}</De.Provider></g>)}
          {a >= ESQ && a < RASGA + 0.32 && <>{splash(-1)}{splash(1)}</>}
        </g>
      </svg>
      {!mudo && <Audio src={staticFile("episodios/24-ajudar-todo-mundo/mix.wav")} />}
    </AbsoluteFill>
  );
};
