// Ep. 39 — peças da PARTE 4 (Raabe): casa de barro, porta, telhado, moedas, bigode falso, pés no linho, poeira clara, árvore de família e balõezinhos.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";

const L = M.linha, s_ = Math.sin;
export const J4 = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const J = J4;
const nuvem = (x: number, y: number, s: number) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-150 34 Q-190 0 -138 -22 Q-124 -74 -68 -60 Q-26 -100 26 -68 Q82 -92 102 -46 Q156 -42 148 0 Q176 30 138 38 Z" fill="#fbf7ea" {...J} strokeWidth={3.5} />;

/** dentro da casa de Raabe: parede de barro clara, janela com céu, prateleira com jarros */
export const Casa4: React.FC<{ a: number; janela?: number }> = ({ a, janela = 320 }) => <g>
  <rect x={-300} y={-300} width={2520} height={1700} fill="#f3d9a8" />
  {[[120, 640], [760, 190], [1760, 700], [1500, 130]].map(([x, y]) => <path key={x} d={`M${x} ${y} h120 M${x + 40} ${y + 40} h110`} stroke="#dcbb83" strokeWidth={9} strokeLinecap="round" />)}
  <g transform={`translate(${janela} 420)`}><path d="M-170 180 L-170 -90 Q0 -260 170 -90 L170 180 Z" fill="#c4e4ec" {...J} strokeWidth={8} /><circle cx={60} cy={-60} r={44} fill="#f6d365" {...J} />{nuvem(-40 + 10 * s_(a * 0.7), 40, 0.6)}<path d="M-196 180 L196 176 L196 214 L-196 218 Z" fill="#c98f5a" {...J} /></g>
  <path d="M1590 360 L1900 354 L1900 386 L1590 392 Z" fill="#b87c4c" {...J} />{[[1650, "#c2704a", 1], [1750, "#7fa3b8", 0.8], [1840, "#d9a04a", 1.1]].map(([x, c, s]) => <path key={x} transform={`translate(${x} 356) scale(${s})`} d="M-24 0 Q-50 -40 -20 -74 L-16 -96 L16 -96 L20 -74 Q50 -40 24 0 Z" fill={c as string} {...J} />)}
  <path d="M-300 930 L2220 920 L2220 1400 L-300 1400 Z" fill="#d7a56c" {...J} /></g>;

/** parede com a porta da casa (base em y=0, centro x=0); `dentro` é desenhado no vão */
export const Porta4: React.FC<{ abre: number; dentro?: React.ReactNode; folha?: boolean }> = ({ abre, dentro }) => <g>
  <path d="M-340 0 L-340 -1200 L420 -1200 L420 0 Z" fill="#e8c79a" {...J} strokeWidth={6} />
  {[-160, -420, -700, -930].map((y, i) => <path key={y} d={`M${-300 + (i % 2) * 90} ${y} h120 M${190 - (i % 2) * 40} ${y - 60} h130`} stroke="#cfa874" strokeWidth={9} strokeLinecap="round" />)}
  <clipPath id="p4porta"><path d="M-200 0 L-200 -940 Q0 -1110 200 -940 L200 0 Z" /></clipPath>
  <path d="M-200 0 L-200 -940 Q0 -1110 200 -940 L200 0 Z" fill="#8a6a4a" {...J} strokeWidth={8} />
  <g clipPath="url(#p4porta)">{dentro}<g transform={`translate(-200 0) scale(${1 - 0.84 * abre} 1)`}><path d="M0 0 L0 -1110 L400 -1110 L400 0 Z" fill="#a9683f" {...J} />{[100, 200, 300].map((x) => <path key={x} d={`M${x} 0 L${x} -1110`} stroke={L} strokeWidth={5} opacity={0.5} />)}<circle cx={340} cy={-500} r={22} fill="#f2c94c" {...J} /></g></g></g>;

/** telhado de barro, de dia: céu, casas ao longe e mureta */
export const Telhado4: React.FC<{ a: number; sx?: number }> = ({ a, sx = 1700 }) => <g>
  <rect x={-300} y={-300} width={2520} height={1700} fill="#c4e4ec" /><circle cx={sx} cy={190} r={76} fill="#f6d365" {...J} />{nuvem(520 + 14 * s_(a * 0.5), 280, 0.9)}{nuvem(1250 - 12 * s_(a * 0.6), 170, 0.75)}
  {[[60, 560, 200], [300, 620, 160], [1500, 600, 180], [1730, 540, 230]].map(([x, y, w]) => <g key={x}><path d={`M${x} 800 L${x} ${y} L${x + w} ${y} L${x + w} 800 Z`} fill="#ead2a2" {...J} strokeWidth={3.5} /><rect x={x + w * 0.35} y={y + 40} width={w * 0.24} height={60} rx={24} fill="#a98a66" {...J} strokeWidth={3.5} /></g>)}
  <path d="M-300 740 L2220 732 L2220 850 L-300 858 Z" fill="#d9b782" {...J} strokeWidth={6} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-60 + i * 220} 738 l0 112`} stroke={L} strokeWidth={3.5} opacity={0.4} />)}
  <path d="M-300 850 L2220 842 L2220 1400 L-300 1400 Z" fill="#e2bd85" {...J} /><path d="M140 960 h220 M1560 1000 h260 M760 910 h160" stroke="#c99e66" strokeWidth={10} strokeLinecap="round" /></g>;

/** punhado de moedas; centro da base em (0,0), ~150 px */
export const Moedas4: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>{[[-52, -4], [0, 4], [52, -6], [-28, -26], [28, -28], [0, -50], [-52, -44], [48, -46]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={34} ry={20} fill={i % 2 ? "#f2c94c" : "#e0b04a"} {...J} strokeWidth={3.5} /><ellipse cx={x} cy={y - 2} rx={16} ry={8} fill="none" stroke={L} strokeWidth={2.4} opacity={0.5} /></g>)}</g>;

/** bigode falso (coordenadas locais da ovelha) */
export const Bigode4: React.FC = () => <path d="M0 -172 C-10 -184 -28 -180 -36 -168 C-44 -160 -52 -164 -54 -174 C-58 -152 -38 -142 -22 -152 C-12 -156 -4 -160 0 -166 C4 -160 12 -156 22 -152 C38 -142 58 -152 54 -174 C52 -164 44 -160 36 -168 C28 -180 10 -184 0 -172 Z" fill="#4a2f1f" {...J} strokeWidth={3.5} />;

/** um par de pés de sandália saindo do monte; origem = tornozelo, pontas pra +x*l */
export const Pes4: React.FC<{ l: 1 | -1; s?: number; mexe?: number; cor?: string }> = ({ l, s = 1, mexe = 0, cor = "#b9a37a" }) => <g transform={`scale(${l * s} ${s})`}>{[[0, 0, -10], [8, -44, -24]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + mexe * (i ? -1 : 1)})`}><path d="M-60 -20 L12 -18 L12 18 L-60 22 Z" fill={cor} {...J} /><path d="M6 -18 Q34 -34 46 -10 Q62 30 38 34 Q10 34 6 18 Z" fill={PELE.media} {...J} /><path d="M18 -22 Q28 4 16 30" stroke="#8a5631" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}</g>;

/** feixe de palha de linho na mão */
export const Feixe4: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`} fill="none" strokeLinecap="round">{[-52, -34, -17, 0, 17, 34, 52].map((x, i) => <g key={x}><path d={`M${x * 0.2} 40 Q${x * 0.6} -10 ${x} ${-70 - (i % 2) * 18}`} stroke={L} strokeWidth={16} /><path d={`M${x * 0.2} 40 Q${x * 0.6} -10 ${x} ${-70 - (i % 2) * 18}`} stroke={i % 2 ? "#d9b85a" : "#f3de97"} strokeWidth={9} /></g>)}<path d="M-20 16 L20 16" stroke="#8a5631" strokeWidth={12} /></g>;

/** poeira clara e fofa que sobe de (x,y); k 0..1 */
export const Poeira4: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * (0.4 + 0.9 * Math.min(1, k))})`} opacity={k < 0.7 ? 0.97 : Math.max(0.5, 1.4 - k * 0.7)}>{[[-190, 0, 80], [-90, -50, 105], [30, -20, 120], [140, -55, 92], [220, 10, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx + (cx > 0 ? 70 : -70) * k} cy={cy - 40 * k} r={r} fill="#f7ead0" stroke="#c9a877" strokeWidth={4} />)}</g>;

/** marca-texto do ponto (0,0) (ponta) até (dx,dy) */
export const Marcador4: React.FC<{ dx: number; dy: number }> = ({ dx, dy }) => { const g = (Math.atan2(dy, dx) * 180) / Math.PI, n = Math.hypot(dx, dy); return <g transform={`rotate(${g})`}><path d="M0 -10 L44 -26 L44 26 L0 12 Z" fill="#f7d24a" {...J} /><path d={`M44 -34 L${n + 40} -34 Q${n + 60} 0 ${n + 40} 34 L44 34 Z`} fill="#5f9a7c" {...J} strokeWidth={6} /><path d={`M70 -34 L70 34`} {...J} /></g>; };

/** bebê Jesus enrolado, com halo; centro do rosto em (0,0) */
export const Bebe4: React.FC = () => <g><circle r={118} fill="#f8dc8f" stroke="#c99538" strokeWidth={5} /><path d="M-100 40 Q-96 -92 0 -96 Q96 -92 100 40 Q94 190 0 200 Q-94 190 -100 40 Z" fill="#fffaf0" {...J} strokeWidth={6} /><circle r={68} cy={-6} fill={PELE.media} {...J} /><path d="M-10 -72 q18 -16 26 4" fill="none" {...J} /><path d="M-36 -10 q12 -14 24 0 M12 -10 q12 -14 24 0 M-16 22 q16 16 32 0" fill="none" {...J} strokeWidth={5} /><ellipse cx={-42} cy={14} rx={12} ry={7} fill="#f2b7a6" /><ellipse cx={42} cy={14} rx={12} ry={7} fill="#f2b7a6" /><path d="M-92 70 Q0 130 92 66 M-76 130 Q0 170 80 118" fill="none" stroke="#c2513a" strokeWidth={11} strokeLinecap="round" /></g>;

/** retrato redondo da árvore de família: `children` = rosto (centrado em 0,0); nome na faixa embaixo */
export const Medalhao4: React.FC<{ id: string; x: number; y: number; r: number; nome: string; cor: string; s?: number; children: React.ReactNode }> = ({ id, x, y, r, nome, cor, s = 1, children }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}><clipPath id={`md4${id}`}><circle r={r} /></clipPath><circle r={r} fill={cor} /><g clipPath={`url(#md4${id})`}>{children}</g><circle r={r} fill="none" stroke={L} strokeWidth={18} /><circle r={r} fill="none" stroke="#f2c94c" strokeWidth={9} /><path d={`M${-r * 0.8} ${r - 14} L${r * 0.8} ${r - 18} L${r * 0.8} ${r + 58} L${-r * 0.8} ${r + 62} Z`} fill="#fffaf0" {...J} strokeWidth={5} /><text y={r + 44} fontSize={66} fill={nome === "RAABE" ? "#c8392b" : L} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{nome}</text></g>;

/** balãozinho ruim (cinza); centro na origem */
export const Fofoca4: React.FC<{ txt: string; s?: number; rot?: number }> = ({ txt, s = 1, rot = 0 }) => { const w = 90 + txt.length * 31; return s <= 0 ? null : <g transform={`rotate(${rot}) scale(${s})`}><path d={`M${-w / 2} -52 Q${-w / 2} -74 ${-w / 2 + 30} -74 L${w / 2 - 30} -74 Q${w / 2} -74 ${w / 2} -52 L${w / 2} 36 Q${w / 2} 60 ${w / 2 - 30} 60 L${-w / 2 + 90} 60 L${-w / 2 - 6} 100 L${-w / 2 + 30} 58 Q${-w / 2} 56 ${-w / 2} 36 Z`} fill="#d5d0cc" {...J} strokeWidth={6} /><text y={18} fontSize={64} fill={L} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{txt}</text></g>; };
