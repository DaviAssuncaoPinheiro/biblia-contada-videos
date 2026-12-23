// Ep. 38 — peças da PARTE 6 (a mulher das pedras): pergaminho, lugar vazio do homem, braço que escreve, areia, pedras no chão.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Pedra38 } from "./kit38";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pt = [number, number];

/** PERGAMINHO da lei aberto (vai no `frente` do Ps). Mãos em [-62,-176] e [62,-176]; `k` 0..1 desenrola */
export const Pergaminho6: React.FC<{ k?: number; pele: string }> = ({ k = 1, pele }) => { const w = 18 + 40 * Math.max(0, k); return <g transform="translate(0 -176)">
  <path d={`M${-w} -44 L${w} -44 L${w} 46 L${-w} 46 Z`} fill="#fbeec6" {...J} strokeWidth={3.4} />
  {k > 0.75 && <g><text y={-6} fontFamily={FONTE.titulo} fontSize={34} fill="#8a3444" textAnchor="middle">A LEI</text><path d="M-36 8 L36 8 M-36 21 L36 21 M-36 34 L16 34" stroke={L} strokeWidth={3} opacity={0.55} strokeLinecap="round" /></g>}
  {[-w, w].map((x) => <g key={x}><rect x={x - 9} y={-58} width={18} height={118} rx={9} fill="#b87c4c" {...J} strokeWidth={3.4} /><circle cx={x} cy={0} r={13} fill={pele} {...J} strokeWidth={3.6} /></g>)}
</g>; };

/** LUGAR VAZIO: contorno tracejado de um homem, com "?" no rosto. Pés em (0,0), mesma altura de uma pessoa */
export const Vazio6: React.FC<{ a: number; q?: number }> = ({ a, q = 1 }) => <g>
  <g fill="#fffaf0" fillOpacity={0.75} stroke={L} strokeWidth={5} strokeDasharray="14 13" strokeDashoffset={-a * 26} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-28 -244 C-50 -242 -62 -232 -66 -208 L-84 -132 L-62 -124 L-48 -170 C-56 -108 -68 -62 -74 -10 L-12 -10 L0 -70 L12 -10 L74 -10 C68 -62 56 -108 48 -170 L62 -124 L84 -132 L66 -208 C62 -232 50 -242 28 -244 Z" />
    <circle cy={-300} r={56} />
  </g>
  <g transform={`translate(0 -300) scale(${q}) rotate(${6 * s_(a * 4)})`}><text y={33} fontFamily={FONTE.titulo} fontSize={96} fill="#c8392b" stroke={L} strokeWidth={3} textAnchor="middle">?</text></g>
</g>;

/** BRAÇO de Jesus escrevendo no chão: vai POR CIMA do Ajoelha38 (coordenadas dele; ombro direito em 46,-132; dedo toca o chão em 128,0). Use maoD={[62,-198]} */
export const BracoEscreve6: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => { const m: Pt = [106 + 9 * s_(a * 13) * k, -28 + 3 * s_(a * 9) * k]; return <g>
  <path d={`M${m[0]} ${m[1]} L${m[0] + 24} -2`} stroke={L} strokeWidth={15} strokeLinecap="round" fill="none" />
  <path d={`M${m[0]} ${m[1]} L${m[0] + 24} -2`} stroke={PELE.media} strokeWidth={7} strokeLinecap="round" fill="none" />
  <circle cx={m[0]} cy={m[1]} r={15} fill={PELE.media} {...J} strokeWidth={4} />
  <path d={`M34 -140 Q66 -138 82 -108 L${m[0] + 6} ${m[1] - 13} L${m[0] - 18} ${m[1] + 6} L50 -84 Q34 -106 34 -140 Z`} fill="#fffaf0" {...J} strokeWidth={4} />
</g>; };

/** CHÃO de areia visto de perto (tela toda) */
export const Areia6: React.FC = () => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#ecd3a0" />
  {Array.from({ length: 46 }, (_, i) => { const x = (i * 431) % 2000 - 40, y = (i * 277) % 1100; return i % 3 ? <circle key={i} cx={x} cy={y} r={4 + (i % 4)} fill="#c39a5f" opacity={0.6} /> : <path key={i} d={`M${x} ${y} q34 -14 68 0`} stroke="#c39a5f" strokeWidth={6} fill="none" strokeLinecap="round" />; })}</g>;

/** pedras paradas no chão: [x, y, escala, rot] */
export const Chao6: React.FC<{ pts: [number, number, number, number][] }> = ({ pts }) => <g>{pts.map(([x, y, s, r], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cy={26 * s} rx={42 * s} ry={9 * s} fill={L} opacity={0.14} /><Pedra38 s={s} rot={r} /></g>)}</g>;

/** pedrona com uma palavra escrita; base em (0,0), ~340 de largura */
export const PedraNome6: React.FC<{ txt: string; rot?: number }> = ({ txt, rot = 0 }) => <g transform={`rotate(${rot})`}>
  <path d="M-170 0 Q-196 -110 -100 -170 Q-6 -218 96 -178 Q190 -128 172 -14 Q120 16 -10 10 Q-120 14 -170 0 Z" fill="#b4aea4" {...J} strokeWidth={6} />
  <path d="M-124 -122 Q-90 -160 -34 -170" stroke="#d8d2c8" strokeWidth={14} fill="none" strokeLinecap="round" />
  <text y={-56} fontFamily={FONTE.titulo} fontSize={98} fill="#fffaf0" stroke={L} strokeWidth={9} paintOrder="stroke" textAnchor="middle">{txt}</text>
</g>;

/** lencinho (objeto de mão da ovelha) */
export const Lenco6: React.FC = () => <path d="M-6 -6 L44 -16 Q40 14 52 40 Q26 30 2 38 Q8 14 -6 -6 Z" fill="#bfe0ea" {...J} strokeWidth={3.4} />;

/** MÃO ABERTA de Jesus (palma pra quem olha, dedos separados, nada dentro). Origem = meio da palma; o braço desce ~640 px */
export const Palma6: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => { const dedos: [number, number, number][] = [[-34, -24, -19], [-12, -32, -6], [12, -32, 6], [34, -24, 19]]; const polegar = "M-34 22 L-76 -10"; const d = dedos.map(([x, y, g], i) => { const c = i === 1 || i === 2 ? 62 : 52, r = (g * Math.PI) / 180; return `M${x} ${y} l${c * Math.sin(r)} ${-c * Math.cos(r)}`; }).concat(polegar); return <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-30 30 L-32 190 L32 190 L30 30 Z" fill={PELE.media} {...J} strokeWidth={6} />
  {d.map((p) => <path key={p} d={p} stroke={L} strokeWidth={30} strokeLinecap="round" fill="none" />)}
  <path d="M-44 -30 Q0 -44 44 -30 Q52 30 30 52 Q0 64 -30 52 Q-52 36 -44 -30 Z" fill={PELE.media} {...J} strokeWidth={6} />
  {d.map((p) => <path key={p} d={p} stroke={PELE.media} strokeWidth={18} strokeLinecap="round" fill="none" />)}
  <path d="M-22 -2 Q0 12 26 -4 M-20 18 Q-2 30 6 50" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
  <path d="M-58 150 Q0 126 58 150 L104 640 L-104 640 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M-58 150 Q0 178 58 150" stroke={L} strokeWidth={5} fill="none" />
</g>; };
