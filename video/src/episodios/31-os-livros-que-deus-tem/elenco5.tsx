// Ep. 31 — peças da PARTE 5 (o livro do que você fez): palma aberta, celular, lista do Rafa, fita de lista no chão, cruzes ao longe.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** mão aberta (palma pra cima), centro na origem, ~90 de largura */
export const Palma5: React.FC = () => <g stroke={L} strokeWidth={4} fill="#ecbd96" strokeLinejoin="round">{[-21, -7, 7, 21].map((x, i) => <rect key={x} x={x - 7} y={-52 + (i === 0 || i === 3 ? 7 : 0)} width={14} height={44} rx={7} />)}<path d="M-28 -16 Q-30 30 0 30 Q30 30 28 -16 Q0 -30 -28 -16 Z" /><path d="M24 2 Q46 -18 42 -28 Q32 -30 20 -10" /></g>;

/** CELULAR grande (520×880), centro na origem. `volta` 0..1 = a mensagem apagada reaparece */
export const Celular5: React.FC<{ volta: number }> = ({ volta }) => <g>
  <rect x={-270} y={-440} width={540} height={880} rx={64} fill="#3d4654" {...J} strokeWidth={8} />
  <rect x={-242} y={-400} width={484} height={790} rx={30} fill="#e9f1e4" {...J} />
  <rect x={-60} y={-426} width={120} height={14} rx={7} fill={L} />
  <path d="M-242 -370 Q-242 -400 -212 -400 L212 -400 Q242 -400 242 -370 L242 -270 L-242 -270 Z" fill="#6b9a5f" {...J} />
  <circle cx={-170} cy={-335} r={42} fill="#f2c063" {...J} /><path d="M-90 -345 L90 -345 M-90 -315 L30 -315" stroke="#fffaf0" strokeWidth={14} strokeLinecap="round" />
  <path d="M-200 -200 L40 -200 Q70 -200 70 -170 L70 -130 Q70 -100 40 -100 L-200 -100 Z" fill="#fff" {...J} /><path d="M-160 -150 L20 -150" stroke="#b9ae9a" strokeWidth={14} strokeLinecap="round" />
  {volta <= 0 ? <g><rect x={-180} y={-30} width={400} height={150} rx={30} fill="#dcd8cc" {...J} strokeDasharray="16 12" /><text x={20} y={68} fontFamily={FONTE.titulo} fontSize={76} fill="#8d8478" textAnchor="middle">APAGADA</text></g>
    : <g transform={`translate(20 90) scale(${volta}) translate(-20 -90)`}><path d="M-218 -40 L232 -44 Q240 -44 240 -20 L238 210 L-218 214 Z" fill="#ffe08a" {...J} strokeWidth={6} /><text x={10} y={64} fontFamily={FONTE.titulo} fontSize={76} fill={COR.tinta} textAnchor="middle">VIU A</text><text x={10} y={160} fontFamily={FONTE.titulo} fontSize={88} fill="#c8392b" textAnchor="middle">FULANA?!</text></g>}
  <rect x={-212} y={290} width={350} height={66} rx={33} fill="#fff" {...J} /><circle cx={190} cy={323} r={36} fill="#6b9a5f" {...J} /><path d="M176 308 L210 323 L176 338 Z" fill="#fffaf0" />
</g>;

/** a LISTA do Rafa: origem no topo, meio; largura 300, altura h */
export const MinhaLista5: React.FC<{ h: number }> = ({ h }) => <g><path d={`M-150 0 L150 -4 L156 ${h} Q0 ${h + 22} -154 ${h} Z`} fill="#fffaf0" {...J} strokeWidth={5} />
  {Array.from({ length: Math.max(0, Math.floor((h - 50) / 44)) }, (_, i) => <path key={i} d={`M-112 ${48 + i * 44} q32 -8 64 0 t64 0 t${40 + (i * 37) % 56} 0`} fill="none" stroke={i % 4 === 2 ? "#c4513d" : "#8d7a63"} strokeWidth={7} strokeLinecap="round" />)}
  <path d="M-168 -22 L168 -26 L168 12 L-168 16 Z" fill="#c98f5a" {...J} strokeWidth={5} /><path d={`M-166 ${h - 8} Q0 ${h + 18} 166 ${h - 12} L166 ${h + 24} Q0 ${h + 52} -166 ${h + 26} Z`} fill="#c98f5a" {...J} strokeWidth={5} /></g>;

/** fita da lista rolando no chão: caminho desenhado até `k` (0..1) */
export const Fita5: React.FC<{ d: string; k: number }> = ({ d, k }) => k <= 0 ? null : <g fill="none" strokeLinejoin="round">
  <path d={d} stroke={L} strokeWidth={104} pathLength={1} strokeDasharray={`${k} 2`} />
  <path d={d} stroke="#fffaf0" strokeWidth={92} pathLength={1} strokeDasharray={`${k} 2`} />
  <mask id="p5fm" maskUnits="userSpaceOnUse" x={-600} y={-200} width={3200} height={1600}><path d={d} stroke="#fff" strokeWidth={92} fill="none" pathLength={1} strokeDasharray={`${k} 2`} /></mask>
  <g mask="url(#p5fm)"><path d={d} stroke="#8d7a63" strokeWidth={8} strokeDasharray="44 24 70 30" transform="translate(0 -16)" /><path d={d} stroke="#c4513d" strokeWidth={8} strokeDasharray="60 40 30 50" transform="translate(0 18)" /></g>
</g>;

/** três cruzes vazias ao longe, claras, ao sol */
export const Cruzes5: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#cfa878" stroke="#a98456" strokeWidth={4} strokeLinejoin="round">{[[-210, 0.8], [0, 1], [210, 0.8]].map(([dx, k]) => <path key={dx} transform={`translate(${dx} 0) scale(${k})`} d="M-14 0 L-14 -220 L-78 -220 L-78 -250 L-14 -250 L-14 -310 L14 -310 L14 -250 L78 -250 L78 -220 L14 -220 L14 0 Z" />)}</g>;
