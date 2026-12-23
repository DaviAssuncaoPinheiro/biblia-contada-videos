// Ep. 37 — peças novas da PARTE 2 (Adão): a luz de Deus, a árvore fininha, o mapa riscado, a roupa com laço, a fita métrica e o celular.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin, c_ = Math.cos;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Deus é SÓ LUZ: bola de luz com raios girando (desenhe ATRÁS dos personagens) */
export const Luz2: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <circle r={260 + 14 * s_(a * 3)} fill="#ffe89a" opacity={0.85} filter="url(#bri2)" />
  {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + a * 14})`} d={`M-16 -150 L0 ${-250 - 26 * s_(a * 4 + i * 2)} L16 -150 Z`} fill="#fff3bf" />)}
  <circle r={132 + 8 * s_(a * 4)} fill="#fff6cf" /><circle r={84} fill="#fffdf0" /></g>;

/** árvore NOVINHA e fininha. Origem = pé; tronco 46 de largura, copa redonda a ~300 de altura */
export const ArvoreFina2: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-34 4 Q-20 -20 -22 -270 L22 -270 Q20 -20 36 4 Q4 -6 -34 4 Z" fill="#a87048" {...J} strokeWidth={5} />
  <path d="M-6 -40 L-4 -200" stroke="#7d4f30" strokeWidth={6} strokeLinecap="round" />
  <path d="M-106 -270 Q-150 -340 -80 -366 Q-76 -430 0 -416 Q72 -434 82 -370 Q150 -346 108 -276 Q70 -232 20 -252 Q-50 -226 -106 -270 Z" fill="#7fb35f" {...J} strokeWidth={5} />
  {[[-56, -310], [34, -366], [62, -292]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={15} fill="#e2574c" {...J} strokeWidth={3} />)}</g>;

/** mapa do jardim; `risca` 0..1 desenha o X vermelho. Origem = centro, 300×170 */
export const Mapa2: React.FC<{ risca: number }> = ({ risca }) => { const r = Math.max(0, Math.min(1, risca)); return <g>
  <path d="M-150 -80 L-50 -96 L50 -78 L150 -92 L146 80 L50 94 L-50 76 L-146 90 Z" fill="#f6e3b6" {...J} />
  <path d="M-50 -96 L-50 76 M50 -78 L50 94" stroke="#c9a96c" strokeWidth={4} fill="none" />
  <path d="M-116 56 Q-90 0 -40 26 T40 0 T100 -36" stroke="#8a5631" strokeWidth={6} strokeDasharray="4 14" fill="none" strokeLinecap="round" />
  {[[-100, -40], [0, -40], [88, 40]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 8 L0 24" stroke="#8a5631" strokeWidth={6} /><circle r={18} fill="#7fb35f" {...J} strokeWidth={3} /></g>)}
  <circle cx={104} cy={-42} r={13} fill="#f2c94c" {...J} strokeWidth={3} />
  {r > 0 && <path d="M-110 -70 L110 70" stroke="#d8392b" strokeWidth={22} strokeLinecap="round" strokeDasharray={270} strokeDashoffset={270 * (1 - Math.min(1, r * 2))} />}
  {r > 0.5 && <path d="M110 -70 L-110 70" stroke="#d8392b" strokeWidth={22} strokeLinecap="round" strokeDasharray={270} strokeDashoffset={270 * (1 - (r * 2 - 1))} />}</g>; };

/** roupa dobrada com laço, trazida por duas mãos de luz. Origem = centro da roupa, ~380 de largura */
export const Roupa2: React.FC<{ a: number }> = ({ a }) => <g>
  <ellipse rx={300} ry={220} fill="#fff1b0" opacity={0.9} filter="url(#bri2)" />
  <path d="M-170 -76 Q0 -100 170 -76 L182 66 Q0 90 -182 66 Z" fill="#d3a469" {...J} strokeWidth={6} />
  <path d="M-176 -6 Q0 16 176 -6" stroke="#8a5631" strokeWidth={6} fill="none" /><path d="M-60 -88 Q0 -36 60 -88" fill="#b9854e" {...J} />
  <path d="M-18 -84 L18 -84 L20 76 L-18 76 Z" fill="#c8392b" {...J} />
  <g transform={`translate(0 -84) scale(${1 + 0.05 * s_(a * 6)})`}><path d="M0 0 C-30 -66 -100 -50 -84 -8 C-70 24 -28 12 0 0 C28 12 70 24 84 -8 C100 -50 30 -66 0 0 Z" fill="#e2574c" {...J} strokeWidth={5} /><circle r={18} fill="#c8392b" {...J} /></g>
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 150} 84) scale(${l} 1)`}><path d="M70 60 Q60 4 20 -8 Q-10 -20 -56 -14 Q-72 -2 -54 8 L-20 12 Q-48 22 -34 36 Q10 44 30 70 Z" fill="#fffbe6" stroke="#e0ab3d" strokeWidth={5} strokeLinejoin="round" /></g>)}</g>;

/** fita métrica amarela esticada entre dois pontos */
export const Fita2: React.FC<{ a: number; x0: number; y0: number; x1: number; y1: number }> = ({ a, x0, y0, x1, y1 }) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 70 + 12 * s_(a * 5), d = `M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={34} /><path d={d} stroke="#f6d365" strokeWidth={25} /><path d={d} stroke={L} strokeWidth={14} strokeDasharray="3 22" strokeLinecap="butt" /></g>; };

/** celular na mão (origem = mão) */
export const Fone2: React.FC = () => <g transform="translate(8 -18) rotate(8)"><rect x={-20} y={-38} width={40} height={70} rx={8} fill="#2f2a3a" {...J} strokeWidth={4} /><rect x={-14} y={-30} width={28} height={52} rx={3} fill="#bfe0ec" /></g>;

/** coração de papel (origem = centro, ~100 de largura) */
export const Coracao2: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 46 C-70 0 -60 -56 -26 -56 C-8 -56 0 -40 0 -32 C0 -40 8 -56 26 -56 C60 -56 70 0 0 46 Z" fill="#e2453a" {...J} strokeWidth={5} />;

/** nuvenzinhas de poeira de corrida */
export const Poeira2: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => <g>{[0, 1, 2, 3].map((i) => { const p = (a * 2.2 + i / 4) % 1; return <circle key={i} cx={x - 260 * p} cy={y - 50 * p - (i % 2) * 24} r={20 + 34 * p} fill="#f6e9c8" {...J} strokeWidth={3} opacity={1 - p} />; })}</g>;

/** arcos de voz saindo da luz (origem = luz), pra esquerda */
export const Chamado2: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">{[0, 1, 2].map((i) => { const p = (a * 0.9 + i / 3) % 1, r = 170 + 330 * p; return <path key={i} d={`M${-r * c_(0.6)} ${-r * s_(0.6)} A${r} ${r} 0 0 0 ${-r * c_(0.6)} ${r * s_(0.6)}`} stroke="#e0ab3d" strokeWidth={14 * (1 - p) + 3} opacity={1 - p * 0.8} />; })}</g>;
