// EP. 02 · peças auxiliares da CENA 6 (objeção): carta "fixa de fábrica", selo MUDA e seta que sobe.
import React from "react";
import { C, FONTE, Massa, c01, mola } from "../../base";
import { CartaNum } from "../../props2";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** carta já revelada (frente), com corrente + cadeado; `cinza` apaga a carta (fixa de fábrica) */
export const CartaFixa: React.FC<{ num: number; cadeado: number; cinza: number; a: number }> = ({ num, cadeado, cinza, a }) => (
  <g>
    <CartaNum num={num} vira={1} cadeado={cadeado} cinza={cinza} a={a} />
    <rect x={-130} y={-180} width={260} height={360} rx={24} fill="#6e6878" opacity={0.3 * c01(cinza)} />
  </g>
);

const SETA = "M0 -120 L70 -40 L32 -40 L32 60 L-32 60 L-32 -40 L-70 -40 Z";

/** selo verde "MUDA" com seta pra cima (pula com mola e balança) */
export const MudaSelo: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const m = mola(a, t, 13, 6);
  if (m <= 0) return null;
  const rot = -8 + Math.sin((a - t) * 5) * 3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${f1(rot)}) scale(${Math.round(m * 100) / 100})`}>
      <Massa d="M-150 -62 L150 -62 A30 30 0 0 1 180 -32 L180 32 A30 30 0 0 1 150 62 L-150 62 A30 30 0 0 1 -180 32 L-180 -32 A30 30 0 0 1 -150 -62 Z" cor="#5ed46a" sombra="#2f9e44" luz={10} brilho={[-90, -40, 70, 10, 0]} corBrilho="#c8ffc8" opBrilho={0.6} />
      <g transform={`translate(-112 ${f1(6 - Math.abs(Math.sin((a - t) * 7)) * 10)}) scale(0.5)`}>
        <path d={SETA} fill="#fff" stroke={C.linha} strokeWidth={10} strokeLinejoin="round" />
      </g>
      <text x={36} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill="#fff" stroke={C.linha} strokeWidth={13} paintOrder="stroke" strokeLinejoin="round" letterSpacing={3}>MUDA</text>
    </g>
  );
};

/** seta grande verde que cresce pra cima a partir da base e fica quicando */
export const SetaSobe: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const m = mola(a, t + 0.08, 11, 5);
  if (m <= 0) return null;
  const quica = -Math.abs(Math.sin((a - t) * 6)) * 22 * c01((a - t - 0.4) * 3);
  return (
    <g transform={`translate(${x} ${f1(y + quica)}) scale(0.9 ${Math.round(m * 150) / 100})`}>
      <path d={SETA} fill="#5ed46a" stroke={C.linha} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-14 -40 L-14 44" stroke="#c8ffc8" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};
