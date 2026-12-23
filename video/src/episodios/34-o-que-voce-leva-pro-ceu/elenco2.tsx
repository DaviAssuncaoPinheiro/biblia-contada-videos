// Ep. 34 — peças da parte 2 (item 1, O QUE VOCÊ DEU): presente, celeiro que desmonta, baú, cama, bilhete PAGO, trilho de nuvem, linha e agulha.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Celeiro34, J27, Tunica34 } from "./kit34";

const L = M.linha, s_ = Math.sin;
const J = J27;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

/** túnica embrulhada de presente: fita cruzada e laço. Centro na origem (~260x300) */
export const Presente2: React.FC<{ s?: number; rot?: number; cor?: string }> = ({ s = 1, rot = 0, cor = "#7fb3c8" }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <g transform="translate(0 -135)"><Tunica34 cor={cor} coracao={false} /></g>
  <path d="M-15 -112 L15 -112 L17 130 L-17 130 Z" fill="#e2705a" {...J} /><path d="M-78 4 Q0 20 78 4 L79 34 Q0 50 -79 34 Z" fill="#e2705a" {...J} />
  <g transform="translate(0 24)">{[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d="M4 0 C30 -56 84 -44 74 -12 C68 10 30 8 4 0 Z" fill="#f2c94c" {...J} strokeWidth={5} /><path d="M6 6 L44 58 L24 54 L16 70 L-2 12 Z" fill="#f2c94c" {...J} /></g>)}<circle r={17} fill="#f2c94c" {...J} strokeWidth={5} /></g></g>;

/** celeiro velho desmontando como recorte de papel (mesmo desenho do Celeiro34). `k` 0..1 cai. base (0,0) */
export const CeleiroCai: React.FC<{ s?: number; k: number }> = ({ s = 1, k }) => { if (k <= 0) return <Celeiro34 s={s} cheio={1} />; const q = c01(k), e = q * q;
  return <g transform={`scale(${s})`}>
    {/* trigo que fica no chão */}
    <path d={`M-220 0 Q-140 ${-150 * (1 - 0.4 * e)} -10 ${-130 * (1 - 0.3 * e)} Q120 ${-170 * (1 - 0.4 * e)} 260 0 Z`} fill="#f2c94c" {...J} strokeWidth={5} />
    {/* parede esquerda e direita tombam pra fora */}
    {[-1, 1].map((l) => <g key={l} transform={`rotate(${l * 86 * e} ${l * 190} 0) translate(${l * 40 * e} 0)`}><path d={`M${l * 190} 0 L${l * 190} -240 L${l * 120} -350 L${l * 100} -300 L${l * 118} -250 L${l * 96} -200 L${l * 100} 0 Z`} fill="#c8674c" {...J} strokeWidth={7} /><path d={`M${l * 150} -206 L${l * 150} -6`} stroke="#a34e37" strokeWidth={8} /></g>)}
    {/* porta / miolo cai de cara */}
    <g transform={`translate(${30 * e} 0) rotate(${-14 * e}) scale(1 ${1 - 0.85 * e})`}><path d="M-100 0 L-104 -200 L-60 -188 L-20 -208 L30 -190 L104 -206 L100 0 Z" fill="#5e3a26" {...J} strokeWidth={6} /></g>
    {/* frontão sobe e desce girando */}
    <g transform={`translate(${-90 * e} ${-120 * s_(q * Math.PI) + 120 * e}) rotate(${-22 * e} 0 -290)`}><path d="M-118 -250 L-120 -350 L120 -350 L118 -250 L60 -232 L20 -252 L-30 -230 L-70 -256 Z" fill="#c8674c" {...J} strokeWidth={7} /><circle cy={-292} r={28} fill="#f6e3b2" {...J} /></g>
    {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 190 * e} ${-160 * s_(q * Math.PI) + 260 * e}) rotate(${l * 55 * e} ${l * 150} -300)`}><path d={l < 0 ? "M-216 -226 L-134 -362 L0 -362 L0 -332 L-118 -332 L-190 -212 Z" : "M216 -226 L134 -362 L0 -362 L0 -332 L118 -332 L190 -212 Z"} fill="#8a4a35" {...J} strokeWidth={6} /></g>)}
  </g>; };

/** baú de madeira, base (0,0), ~460 de largura. `abre` 0..1 */
export const Bau2: React.FC<{ s?: number; abre?: number }> = ({ s = 1, abre = 0 }) => { const k = c01(abre); return <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={4} rx={260} ry={22} fill={L} opacity={0.14} />
  {k > 0 && <><path d={`M-220 -180 L-206 ${-180 - 150 * k} Q0 ${-180 - 200 * k} 206 ${-180 - 150 * k} L220 -180 Z`} fill="#7a4a2c" {...J} strokeWidth={7} /><path d="M-220 -180 L-190 -214 L190 -214 L220 -180 Z" fill="#3f2a1c" {...J} strokeWidth={6} /></>}
  <path d="M-220 -182 L220 -182 L208 0 L-208 0 Z" fill="#b97a48" {...J} strokeWidth={7} />
  <path d="M-214 -122 L214 -122 M-210 -60 L210 -60" stroke={L} strokeWidth={3} opacity={0.4} />
  {[-150, 150].map((x) => <path key={x} d={`M${x - 18} -182 L${x + 18} -182 L${x + 17} 0 L${x - 17} 0 Z`} fill="#8a8f96" {...J} />)}
  {k <= 0 && <><path d="M-224 -182 Q-220 -290 0 -292 Q220 -290 224 -182 Z" fill="#c98a54" {...J} strokeWidth={7} />{[-150, 150].map((x) => <path key={x} d={`M${x - 18} -184 L${x - 16} -266 L${x + 20} -270 L${x + 18} -184 Z`} fill="#8a8f96" {...J} />)}</>}
  <g transform={`translate(0 ${-170 + (k > 0 ? 8 : 0)})`}><rect x={-34} y={-26} width={68} height={66} rx={10} fill="#f2c94c" {...J} strokeWidth={6} /><circle cy={2} r={9} fill={L} /><path d="M0 4 L0 22" stroke={L} strokeWidth={7} /></g>
</g>; };

/** cama de madeira de lado: cabeceira à esquerda; o colchão tem o tampo em y=0, de x=-520 a 520 */
export const CamaFundo2: React.FC = () => <g>
  <path d="M-560 250 L-560 -240 Q-520 -300 -470 -240 L-470 250 Z" fill="#9c6338" {...J} strokeWidth={7} /><circle cx={-515} cy={-286} r={30} fill="#f2c94c" {...J} />
  <path d="M-480 -6 L520 -6 L520 100 L-480 100 Z" fill="#fffaf0" {...J} strokeWidth={7} />
  <path d="M-440 -10 Q-456 -122 -330 -116 Q-224 -124 -232 -10 Z" fill="#fff3da" {...J} strokeWidth={6} />
</g>;
export const CamaFrente2: React.FC<{ topo?: number }> = ({ topo = -70 }) => <g>
  <path d={`M-150 ${topo} Q40 ${topo - 34} 250 ${topo - 6} Q420 ${topo + 14} 530 ${topo} L540 128 L-170 128 Z`} fill="#e2705a" {...J} strokeWidth={7} />
  {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-90 + i * 130} ${topo + 30} l44 44 l-44 44 l-44 -44 Z`} fill={i % 2 ? "#f2c94c" : "#7fb3c8"} {...J} strokeWidth={4} />)}
  <path d={`M-150 ${topo} Q40 ${topo - 34} 250 ${topo - 6} Q420 ${topo + 14} 530 ${topo} L530 ${topo + 26} Q420 ${topo + 40} 250 ${topo + 20} Q40 ${topo - 8} -152 ${topo + 26} Z`} fill="#fffaf0" {...J} strokeWidth={5} />
  <path d="M-500 100 L540 100 L540 160 L-500 160 Z" fill="#9c6338" {...J} strokeWidth={7} />
  <path d="M520 250 L520 -90 Q548 -126 580 -90 L580 250 Z" fill="#9c6338" {...J} strokeWidth={7} />
</g>;

/** bilhete de embarque com cruz pequena e carimbo PAGO. Centro na origem, 560x280 */
export const Bilhete2: React.FC<{ s?: number; rot?: number; pago?: number }> = ({ s = 1, rot = 0, pago = 1 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-280 -140 L280 -140 L280 -30 Q250 -26 250 0 Q250 26 280 30 L280 140 L-280 140 L-280 30 Q-250 26 -250 0 Q-250 -26 -280 -30 Z" fill="#fff3d0" {...J} strokeWidth={8} />
  <path d="M-280 -140 L280 -140 L280 -84 L-280 -84 Z" fill="#7dbcd3" {...J} strokeWidth={6} />
  <text y={-92} fontFamily={FONTE.titulo} fontSize={46} fill="#fffaf0" stroke={L} strokeWidth={6} paintOrder="stroke" textAnchor="middle">ENTRADA · CÉU</text>
  <g transform="translate(-178 26)"><path d="M-13 -74 L13 -74 L13 -38 L48 -38 L48 -12 L13 -12 L13 74 L-13 74 L-13 -12 L-48 -12 L-48 -38 L-13 -38 Z" fill="#b97a48" {...J} /></g>
  <g transform={`translate(62 30) rotate(-8) scale(${pago > 0 ? 2.1 - 1.1 * c01(pago) : 0})`}><rect x={-150} y={-70} width={300} height={140} rx={16} fill="none" stroke="#4f8a36" strokeWidth={11} /><text y={42} fontFamily={FONTE.titulo} fontSize={118} fill="#4f8a36" textAnchor="middle">PAGO</text></g>
</g>;

/** trilho de nuvem subindo de (x0,y0) a (x1,y1) — a esteira do céu */
export const Trilho2: React.FC<{ a: number; x0: number; y0: number; x1: number; y1: number }> = ({ a, x0, y0, x1, y1 }) => { const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), g = (Math.atan2(dy, dx) * 180) / Math.PI, p = (a * 120) % 90;
  return <g transform={`translate(${x0} ${y0}) rotate(${g})`}>
    <path d={`M-40 0 L${len} 0 L${len} 56 L-40 56 Z`} fill="#fffaf0" {...J} strokeWidth={6} />
    {Array.from({ length: Math.floor(len / 90) }, (_, i) => <path key={i} d={`M${i * 90 + p} 8 l24 20 l-24 20`} stroke="#8fc9de" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    {Array.from({ length: Math.ceil(len / 150) + 1 }, (_, i) => <g key={i} transform={`translate(${i * 150} 78)`}><circle r={30} fill="#fffaf0" {...J} /><path d="M-18 0 L18 0 M0 -18 L0 18" stroke="#9aa5ab" strokeWidth={6} transform={`rotate(${a * 200})`} /></g>)}
  </g>; };

/** agulha com linha, na posição (x,y); `fio` = onde a linha termina */
export const Agulha2: React.FC<{ x: number; y: number; fio: [number, number]; rot?: number }> = ({ x, y, fio, rot = -40 }) => <g>
  <path d={`M${x} ${y} Q${(x + fio[0]) / 2 - 40} ${Math.max(y, fio[1]) + 70} ${fio[0]} ${fio[1]}`} stroke="#c8392b" strokeWidth={6} fill="none" strokeLinecap="round" />
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><path d="M-6 0 L84 -5 L84 5 Z" fill="#dfe6ea" {...J} strokeWidth={3.5} /></g>
</g>;
