// Ep. 39 — peças da PARTE 2 (o que nem foi chamado): cerca, tapete, coroa imaginária, pensamento, placar, foto e festa.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin;
export const J2 = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const J = J2;

/** CERCA de frente (tábuas com vão), topo em y=0, de x0 a x1 */
export const Cerca2: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => <g transform={`translate(0 ${y})`}>
  {Array.from({ length: Math.ceil((x1 - x0) / 128) }, (_, i) => <path key={i} d={`M${x0 + i * 128} 500 L${x0 + i * 128} ${24 + (i % 2) * 12} L${x0 + i * 128 + 46} ${-18 + (i % 2) * 12} L${x0 + i * 128 + 92} ${24 + (i % 2) * 12} L${x0 + i * 128 + 92} 500 Z`} fill="#c98f5a" {...J} strokeWidth={6} />)}
  {[90, 250].map((h) => <path key={h} d={`M${x0 - 20} ${h} L${x1} ${h - 6} L${x1} ${h + 44} L${x0 - 20} ${h + 50} Z`} fill="#b87c4c" {...J} strokeWidth={6} />)}
</g>;
/** TAPETE vermelho desenrolando: começa em x0 e vai até x1 (o rolo fica na ponta x1) */
export const Tapete2: React.FC<{ x0: number; x1: number; y: number; a: number }> = ({ x0, x1, y }) => { const d = x1 > x0 ? 1 : -1; return <g>
  <path d={`M${x0} ${y - 36} L${x1} ${y - 36} L${x1} ${y + 46} L${x0 - 30 * d} ${y + 46} Z`} fill="#c2513a" {...J} />
  <path d={`M${x0} ${y - 18} L${x1} ${y - 18} M${x0 - 20 * d} ${y + 28} L${x1} ${y + 28}`} stroke="#f2c94c" strokeWidth={9} fill="none" />
  <g transform={`translate(${x1} ${y - 4}) rotate(${d * x1 * 0.9})`}><circle r={58} fill="#c2513a" {...J} /><path d="M0 0 q18 -8 16 14 q-10 24 -36 8 q-22 -26 4 -46 q34 -18 52 16" stroke="#f2c94c" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
</g>; };
/** COROA imaginária (tracejada); centro da base em (0,0), ~230x140 */
export const Coroa2: React.FC<{ s?: number; o?: number; a: number }> = ({ s = 1, o = 1, a }) => (s <= 0 || o <= 0 ? null : <g transform={`scale(${s})`} opacity={o}>
  <path d="M-110 0 L-128 -120 L-58 -62 L0 -146 L58 -62 L128 -120 L110 0 Z" fill="#fff1a8" fillOpacity={0.55} stroke="#b9831c" strokeWidth={10} strokeDasharray="22 18" strokeDashoffset={-a * 40} strokeLinejoin="round" strokeLinecap="round" />
  {[[-128, -128], [0, -156], [128, -128]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill="#fff1a8" stroke="#b9831c" strokeWidth={6} />)}
</g>);
/** BALÃO DE PENSAMENTO (nuvem) com bolinhas até `de` (absoluto) */
export const Pensa2: React.FC<{ x: number; y: number; de: [number, number]; txt: string; s: number; a: number; tam?: number }> = ({ x, y, de, txt, s, a, tam = 130 }) => { if (s <= 0) return null; const w = txt.length * tam * 0.3 + 90, h = tam * 0.95;
  const bolhas = Array.from({ length: 14 }, (_, i) => { const g = (i / 14) * Math.PI * 2; return [Math.cos(g) * w * 0.9, Math.sin(g) * h * 0.82, 74 + 6 * s_(a * 3 + i * 2)] as const; });
  return <g>
    {[0.2, 0.45, 0.72].map((k, i) => <circle key={k} cx={de[0] + (x - w * 0.7 - de[0]) * k} cy={de[1] + (y + h * 0.7 - de[1]) * k} r={(14 + i * 12) * s} fill="#fffdf6" {...J} strokeWidth={6} />)}
    <g transform={`translate(${x} ${y}) scale(${s})`}><g fill={L} stroke={L} strokeWidth={14}>{bolhas.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}<ellipse rx={w * 0.9} ry={h * 0.82} /></g><g fill="#fffdf6">{bolhas.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}<ellipse rx={w * 0.9} ry={h * 0.82} /></g><text y={tam * 0.36} fontSize={tam} fill="#c8392b" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{txt}</text></g>
  </g>; };
/** PLACAR de madeira com os sete riscos; centro na origem, ~760x420. `n` = quantos já passaram */
export const Placar2: React.FC<{ n: number }> = ({ n }) => <g>
  {[-260, 260].map((x) => <path key={x} d={`M${x - 18} 180 L${x + 18} 180 L${x + 16} 560 L${x - 16} 560 Z`} fill="#9a6238" {...J} />)}
  <path d="M-390 -210 L390 -218 L396 206 L-384 212 Z" fill="#b87c4c" {...J} strokeWidth={6} /><path d="M-356 -178 L356 -186 L362 174 L-350 180 Z" fill="#fffaf0" {...J} />
  <text y={-52} fontSize={170} fill="#3b2416" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{n}</text>
  {Array.from({ length: n }, (_, i) => <path key={i} d={i % 5 === 4 ? `M${-296} 130 L${-116} 50` : `M${-270 + i * 46 + (i >= 5 ? 110 : 0)} 36 l-8 108`} stroke="#c8392b" strokeWidth={17} strokeLinecap="round" />)}
</g>;
/** RÉGUA de medir em pé; base em (0,0), altura h */
export const Regua2: React.FC<{ h?: number }> = ({ h = 560 }) => <g><path d={`M-34 0 L-34 ${-h} L34 ${-h} L34 0 Z`} fill="#f2c94c" {...J} />{Array.from({ length: Math.floor(h / 40) }, (_, i) => <path key={i} d={`M-34 ${-20 - i * 40} l${i % 3 ? 24 : 40} 0`} stroke={L} strokeWidth={5} />)}</g>;
/** manchas de TERRA no rosto e na roupa (coordenadas da pessoa; use em `frente`) */
export const Terra2: React.FC = () => <g fill="#8a5a3a" opacity={0.75}><path d="M-44 -282 q11 -8 22 1 q-9 10 -22 -1 Z" /><path d="M20 -328 q10 -6 18 3 q-9 8 -18 -3 Z" /><path d="M-40 -110 q18 -12 34 3 q-14 16 -34 -3 Z" /><path d="M16 -64 q16 -8 28 6 q-14 12 -28 -6 Z" /></g>;
/** bandeirinhas de festa entre x0 e x1 */
export const Bandeirinhas2: React.FC<{ x0: number; x1: number; y: number; a: number }> = ({ x0, x1, y, a }) => <g><path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + 70} ${x1} ${y}`} stroke={L} strokeWidth={4} fill="none" />{Array.from({ length: 8 }, (_, i) => { const u = (i + 0.5) / 8, x = x0 + (x1 - x0) * u, yy = y + 140 * u * (1 - u); return <path key={i} transform={`translate(${x} ${yy}) rotate(${8 * s_(a * 4 + i)})`} d="M-26 0 L26 0 L0 58 Z" fill={["#c2513a", "#f2c94c", "#5f8fb0", "#7fa36b"][i % 4]} {...J} strokeWidth={3.5} />; })}</g>;
