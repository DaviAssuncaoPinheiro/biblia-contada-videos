// Ep. 41 — peças da parte 5 (Malco): pés marchando, punhos segurando armas, corda, moedas, espelho, cruzes ao longe.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Espada41, Porrete41 } from "./kit41";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** punho fechado (dedos por cima do cabo); centro em (0,0) */
export const Punho5: React.FC<{ pele?: string; s?: number }> = ({ pele = PELE.media, s = 1 }) => <g transform={`scale(${s})`}><rect x={-16} y={-15} width={32} height={32} rx={13} fill={pele} {...J} strokeWidth={4} /><path d="M-13 -4 L5 -4 M-13 6 L5 6" {...J} strokeWidth={3} fill="none" /></g>;
/** espada já empunhada (usar em objD/objE de Ps) */
export const EspadaMao5: React.FC<{ s?: number; rot?: number; pele?: string }> = ({ s = 1, rot = 0, pele }) => <g transform={`rotate(${rot}) scale(${s})`}><Espada41 /><g transform="translate(0 11)"><Punho5 pele={pele} /></g></g>;
export const PorreteMao5: React.FC<{ s?: number; rot?: number; pele?: string }> = ({ s = 1, rot = 0, pele }) => <g transform={`rotate(${rot}) scale(${s})`}><Porrete41 /><g transform="translate(0 6)"><Punho5 pele={pele} /></g></g>;
/** mão aberta, palma pra frente (origem = punho), em objD/objE */
export const Palma5: React.FC<{ pele?: string; s?: number }> = ({ pele = PELE.media, s = 1 }) => <g transform={`scale(${s})`}>{[[-17, -34, -14], [-6, -42, -4], [6, -42, 5], [17, -34, 15]].map(([x, y, r], i) => <rect key={i} x={x - 6} y={y - 12} width={12} height={34} rx={6} fill={pele} {...J} strokeWidth={3.6} transform={`rotate(${r} ${x} ${y})`} />)}<ellipse cx={-24} cy={-4} rx={7} ry={15} transform="rotate(-48 -24 -4)" fill={pele} {...J} strokeWidth={3.6} /><ellipse cy={-4} rx={22} ry={21} fill={pele} {...J} strokeWidth={4} /></g>;
/** corda grossa por um caminho */
export const Corda5: React.FC<{ d: string; w?: number }> = ({ d, w = 12 }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={L} strokeWidth={w + 8} /><path d={d} stroke="#d9b27a" strokeWidth={w} /><path d={d} stroke="#a8703f" strokeWidth={w * 0.7} strokeDasharray="3 16" /></g>;
/** rolo de corda na mão */
export const Rolo5: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><g transform="translate(0 26)">{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 5 - 5} cy={i * 5} rx={30} ry={38} fill="none" stroke={L} strokeWidth={15} />)}{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 5 - 5} cy={i * 5} rx={30} ry={38} fill="none" stroke="#d9b27a" strokeWidth={8} />)}</g><Punho5 /></g>;
export const Moeda5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><circle r={17} fill="#e8ecef" {...J} strokeWidth={3.5} /><circle r={9} fill="none" stroke={L} strokeWidth={2} opacity={0.5} /></g>;
/** saquinho de moedas; origem = boca do saco (onde a mão segura) */
export const Saco5: React.FC = () => <g><path d="M-12 2 Q-44 36 -34 62 Q-20 82 8 78 Q40 74 36 46 Q32 20 12 2 Z" fill="#a8703f" {...J} /><path d="M-16 -16 L-6 4 L8 4 L18 -16 L4 -8 Z" fill="#a8703f" {...J} /><path d="M-13 4 L13 4" stroke="#e0b04a" strokeWidth={7} strokeLinecap="round" /><circle cx={2} cy={44} r={13} fill="#e8ecef" {...J} strokeWidth={3} /><g transform="translate(-4 0)"><Punho5 /></g></g>;
/** espelho de mão; origem = cabo (na mão). `children` = reflexo (coordenadas do centro do espelho) */
export const Espelho5: React.FC<{ id: string; rot?: number; children?: React.ReactNode }> = ({ id, rot = 0, children }) => <g transform={`rotate(${rot})`}><path d="M-10 26 L-8 -36 L8 -36 L10 26 Z" fill="#b07a48" {...J} /><g transform="translate(0 -100)"><ellipse rx={66} ry={76} fill="#e0b04a" {...J} /><ellipse rx={52} ry={62} fill="#cfe9f2" {...J} strokeWidth={3} /><clipPath id={`es5${id}`}><ellipse rx={50} ry={60} /></clipPath><g clipPath={`url(#es5${id})`}>{children}</g><path d="M-34 -18 Q-28 -40 -8 -48" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g></g>;
/** estrelinhas rodando em volta da cabeça (tontura cômica) */
export const Estrelas5: React.FC<{ a: number; rx?: number; ry?: number; s?: number }> = ({ a, rx = 170, ry = 44, s = 1 }) => <g>{[0, 1, 2, 3].map((i) => { const g = a * 4.5 + i * 1.571; return <path key={i} transform={`translate(${rx * Math.cos(g)} ${ry * s_(g)}) rotate(${a * 90 + i * 30}) scale(${s * (0.8 + 0.2 * s_(g))})`} d="M0 -30 L8 -10 L29 -9 L13 5 L18 26 L0 14 L-18 26 L-13 5 L-29 -9 L-8 -10 Z" fill="#f6d365" {...J} />; })}</g>;
/** pernas marchando: túnica cortada no alto, canela e sandália. origem = chão; ~520 de altura */
export const Pernas5: React.FC<{ a: number; fase?: number; cor: string; pele?: string }> = ({ a, fase = 0, cor, pele = PELE.media }) => {
  const passo = (k: number) => Math.max(0, s_(a * 9 + fase + k * Math.PI));
  return <g><ellipse cy={4} rx={150} ry={18} fill={L} opacity={0.15} />{[-1, 1].map((l, k) => <g key={l} transform={`translate(${l * 56} ${-60 * passo(k)}) rotate(${-10 * passo(k)})`}>
    <path d="M-28 -250 L-24 -34 L24 -34 L28 -250 Z" fill={pele} {...J} strokeWidth={6} />
    <path d="M-36 -34 Q-62 4 -16 6 L40 6 Q66 0 40 -30 Q4 -48 -36 -34 Z" fill={pele} {...J} strokeWidth={6} />
    <path d="M-52 2 Q0 20 54 2 L52 16 Q0 32 -50 16 Z" fill="#8a5631" {...J} strokeWidth={6} />
    <path d="M-30 -30 L14 2 M28 -30 L-20 2 M-24 -74 L24 -62 M24 -96 L-24 -86" stroke="#8a5631" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>)}<path d="M-112 -200 Q0 -170 112 -200 L96 -640 L-96 -640 Z" fill={cor} {...J} strokeWidth={6} /><path d="M-40 -430 Q-50 -320 -62 -196 M40 -430 Q52 -320 64 -198" stroke={L} strokeWidth={5} fill="none" opacity={0.35} /></g>;
};
/** oliveira bem fininha (esconderijo que não esconde); base em (0,0) */
export const Fininha5: React.FC = () => <g><path d="M-26 0 Q-8 -130 -24 -260 Q-34 -380 -10 -470 L14 -468 Q0 -380 14 -270 Q30 -140 28 0 Z" fill="#a98a66" {...J} /><path d="M0 -60 Q10 -160 -4 -240" stroke={L} strokeWidth={3} fill="none" opacity={0.4} /><path d="M-120 -470 Q-160 -560 -70 -580 Q-30 -660 50 -610 Q140 -610 120 -520 Q140 -460 50 -460 Q-40 -420 -120 -470 Z" fill="#9ab274" {...J} />{[[-60, -530], [30, -560], [70, -500]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9} ry={13} fill="#5f7440" {...J} strokeWidth={2.5} />)}</g>;
/** três cruzes pequenas num morro claro; base do morro em (0,0) */
export const Cruzes5: React.FC = () => <g><path d="M-420 0 Q-220 -250 0 -252 Q240 -250 440 0 Z" fill="#d5e8a6" {...J} />{[[-110, -228, 0.72], [0, -250, 1], [112, -228, 0.72]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-9 8 L-9 -96 L-46 -96 L-46 -116 L-9 -116 L-9 -150 L9 -150 L9 -116 L46 -116 L46 -96 L9 -96 L9 8 Z" fill="#b07a48" {...J} /></g>)}</g>;
/** texto de giz no chão */
export const Giz5: React.FC<{ x: number; y: number; t: string; tam?: number }> = ({ x, y, t, tam = 84 }) => <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={tam} fill="#fffaf0" stroke={L} strokeWidth={10} paintOrder="stroke" textAnchor="middle" letterSpacing={3}>{t}</text>;
