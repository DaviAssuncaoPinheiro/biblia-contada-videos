// Pequenos efeitos reutilizados nos planos do ep. 7.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { ir } from "../04-como-vai-ser-o-ceu/kit";
import { popK } from "../06-miguel-vs-diabo/elenco";

const T = COR.tinta;
export const k01 = (a: number, t0: number, t1: number) => ir(a, t0, t1, 0, 1);
/** escala de "pop" (0 antes de t, overshoot e assenta em 1) */
export const pk = (a: number, t: number, dur = 0.35) => (a < t ? 0 : popK((a - t) / dur));

/** grupo que pipoca em (x,y) no tempo t */
export const PopIn: React.FC<{ a: number; t: number; x: number; y: number; s?: number; rot?: number; dur?: number; children: React.ReactNode }> = ({ a, t, x, y, s = 1, rot = 0, dur = 0.35, children }) => {
  const k = pk(a, t, dur);
  if (k <= 0.001) return null;
  return <g transform={`translate(${x} ${y}) rotate(${rot * (1 - Math.min(1, k)) + rot * 0.2}) scale(${s * k})`}>{children}</g>;
};

/** visto (✔) */
export const Visto: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#5f8a4e" }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-40 0 L-10 30 L44 -36" stroke={T} strokeWidth={26} />
    <path d="M-40 0 L-10 30 L44 -36" stroke={cor} strokeWidth={16} />
  </g>
);

/** ponto de interrogação grande */
export const Interroga: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = COR.verm }) => (
  <text transform={`scale(${s})`} x={0} y={40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={140} fill={cor} stroke={T} strokeWidth={4} paintOrder="stroke">?</text>
);

/** texto de tinta solto (sem fundo) */
export const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string; rot?: number; anc?: "middle" | "start" | "end" }> = ({ x, y, t, tam = 60, cor = T, rot = 0, anc = "middle" }) => (
  <text transform={`translate(${x} ${y}) rotate(${rot})`} textAnchor={anc} fontFamily={FONTE.titulo} fontSize={tam} fill={cor}>{t}</text>
);

/** silhueta simples de pessoa (fila ao longe) */
export const Silhueta: React.FC<{ cor?: string; s?: number }> = ({ cor = "#5a5260", s = 1 }) => (
  <g transform={`scale(${s})`} fill={cor} stroke={T} strokeWidth={3}>
    <path d="M-34 0 C-38 -60 -36 -120 -20 -150 L20 -150 C36 -120 38 -60 34 0 Z" />
    <circle cx={0} cy={-176} r={26} />
  </g>
);

/** grades de prisão (ícone) */
export const Grade: React.FC = () => (
  <g strokeLinejoin="round">
    <rect x={-80} y={-90} width={160} height={180} rx={10} fill="#d9cdb4" stroke={T} strokeWidth={6} />
    {[-50, -17, 17, 50].map((x) => <path key={x} d={`M${x} -90 L${x} 90`} stroke="#5a5a62" strokeWidth={12} />)}
    {[-50, -17, 17, 50].map((x) => <path key={"c" + x} d={`M${x} -90 L${x} 90`} stroke={T} strokeWidth={2} />)}
  </g>
);

/** pão (ícone) */
export const PaoIc: React.FC = () => (
  <g strokeLinejoin="round" stroke={T} strokeWidth={5}>
    <path d="M-90 20 C-100 -50 -40 -70 0 -70 C40 -70 100 -50 90 20 Z" fill="#d9a15e" />
    <path d="M-40 -50 l-10 30 M0 -56 l-6 34 M40 -50 l0 30" strokeWidth={4} />
  </g>
);

/** saco de dinheiro */
export const SacoDinheiro: React.FC = () => (
  <g strokeLinejoin="round" stroke={T} strokeWidth={5}>
    <path d="M-60 60 C-90 20 -60 -40 -20 -50 L-30 -70 L30 -70 L20 -50 C60 -40 90 20 60 60 Z" fill="#c9b07a" />
    <text x={0} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={T} stroke="none">$</text>
  </g>
);

/** placa (texto numa tabuleta) */
export const Placa: React.FC<{ texto: string; tam?: number; cor?: string; fundo?: string }> = ({ texto, tam = 48, cor = T, fundo = COR.papelClaro }) => {
  const w = texto.length * tam * 0.52 + tam;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} ${-tam * 0.8} L${w / 2} ${-tam * 0.85} L${w / 2 + 4} ${tam * 0.7} L${-w / 2 - 2} ${tam * 0.75} Z`} fill={fundo} stroke={T} strokeWidth={5} />
      <text x={0} y={tam * 0.34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor}>{texto}</text>
    </g>
  );
};

/** coração (ícone) */
export const Coracao: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <path transform={`scale(${s})`} d="M0 30 C-60 -10 -60 -60 -28 -60 C-12 -60 0 -46 0 -36 C0 -46 12 -60 28 -60 C60 -60 60 -10 0 30 Z" fill={COR.verm} stroke={T} strokeWidth={5} strokeLinejoin="round" />
);
