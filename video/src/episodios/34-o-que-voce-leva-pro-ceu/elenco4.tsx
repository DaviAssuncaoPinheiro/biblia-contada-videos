// Ep. 34 — PARTE 4: peças do item 2 (cesta de 5 pães e 2 peixes, coroa de rostinhos, multidão, púlpito vazio, bilhete "VEM VER").
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { salta } from "./comum";
import { J27 as J } from "./kit34";

const L = M.linha, s_ = Math.sin, abs = Math.abs;

/** cesta com 5 pães e 2 peixes; base (0,0), ~200 */
export const Cesta4: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-86 -62 Q0 -176 86 -62" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
  {[[-56, -70, -20], [-20, -92, -6], [22, -92, 8], [56, -70, 20], [0, -68, 0]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={30} ry={21} fill="#e3a75a" {...J} /><path d="M-12 -7 l7 11 M4 -9 l7 11" stroke="#f8dda0" strokeWidth={5} strokeLinecap="round" /></g>)}
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 62} -92) scale(${l} 1) rotate(-34)`}><path d="M-38 0 C-20 -20 14 -20 28 -2 L48 -18 L46 18 L28 2 C14 20 -20 20 -38 0 Z" fill="#9fccdd" {...J} /><circle cx={-24} cy={-4} r={4} fill={L} /></g>)}
  <path d="M-98 -64 L98 -64 L74 0 Q0 14 -74 0 Z" fill="#c98a4e" {...J} strokeWidth={6} />
  <path d="M-88 -42 Q0 -26 88 -42 M-80 -20 Q0 -4 80 -20 M-50 -58 L-42 2 M0 -56 L0 6 M50 -58 L42 2" fill="none" stroke={L} strokeWidth={3.4} opacity={0.6} />
</g>;

/** carinha redonda sorridente (para a coroa), raio ~46 */
export const Carinha4: React.FC<{ i: number }> = ({ i }) => { const pele = [PELE.media, PELE.clara, PELE.morena, PELE.escura, PELE.clara][i % 5], cab = ["#4a2f1f", "#c98f3c", "#2f2119", "#2f2119", "#d9d4ca"][i % 5]; return <g>
  <circle r={48} fill="#fffaf0" {...J} strokeWidth={6} /><circle cy={4} r={36} fill={pele} {...J} />
  <path d={i % 2 ? "M-36 4 Q-46 -40 0 -40 Q46 -40 36 4 Q26 -22 0 -20 Q-26 -22 -36 4 Z" : "M-36 -2 Q-34 -42 0 -40 Q34 -42 36 -2 Q12 -12 8 -24 Q-10 -6 -36 -2 Z"} fill={cab} {...J} strokeWidth={4} />
  {[-1, 1].map((l) => <path key={l} d={`M${l * 13 - 7} 6 q7 -10 14 0`} stroke={L} strokeWidth={4.5} fill="none" strokeLinecap="round" />)}
  <path d="M-12 20 q12 14 24 0" stroke={L} strokeWidth={4.5} fill="none" strokeLinecap="round" />{[-1, 1].map((l) => <ellipse key={l} cx={l * 23} cy={18} rx={7} ry={4.5} fill="#f2a58f" />)}</g>; };

/** COROA grande de ouro, ~900×430, base em (0,0). No lugar das pedras, rostinhos que entram em `t` (um a um) */
export const CoroaGente4: React.FC<{ a: number; t: number; s?: number }> = ({ a, t, s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-420 -30 L-460 -350 L-270 -190 L-150 -420 L0 -210 L150 -420 L270 -190 L460 -350 L420 -30 Q0 40 -420 -30 Z" fill="#f6c945" {...J} strokeWidth={10} />
  <path d="M-424 -68 Q0 0 424 -68 L420 -30 Q0 40 -420 -30 Z" fill="#e0a53a" {...J} strokeWidth={8} />
  <path d="M-418 -120 L-434 -270 M150 -370 L190 -310" stroke="#ffe9a0" strokeWidth={16} strokeLinecap="round" />
  {[[-460, -362], [-150, -432], [150, -432], [460, -362]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={28} fill="#e2705a" {...J} strokeWidth={6} />)}
  {[[-300, -108], [-152, -150], [0, -96], [152, -150], [300, -108]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - 6 * abs(s_(a * 4 + i))}) scale(${1.32 * salta(a, t + i * 0.13, 0.26, 2.2)})`}><Carinha4 i={i} /></g>)}
</g>;

/** uma cabecinha de gente vista de frente (multidão): origem no queixo */
export const Cabeca4: React.FC<{ i: number; feliz?: boolean }> = ({ i, feliz }) => { const pele = [PELE.media, PELE.clara, PELE.morena, PELE.escura][i % 4], roupa = ["#e2705a", "#7fb3c8", "#f2c063", "#9fbf7a", "#b98bb0", "#d9a566"][i % 6], cab = ["#4a2f1f", "#2f2119", "#6b3f24", "#d9d4ca", "#c98f3c"][i % 5]; return <g>
  <path d="M-52 74 Q-50 -6 0 -8 Q50 -6 52 74 Z" fill={roupa} {...J} /><circle cy={-38} r={36} fill={pele} {...J} />
  {i % 3 === 0 ? <path d="M-44 -30 Q-48 -84 0 -84 Q48 -84 44 -30 L32 -34 Q34 -66 0 -64 Q-34 -66 -32 -34 Z" fill="#f2e3c4" {...J} /> : <path d="M-36 -40 Q-40 -82 0 -78 Q40 -82 36 -40 Q18 -62 0 -60 Q-18 -62 -36 -40 Z" fill={cab} {...J} />}
  <circle cx={-12} cy={-40} r={4.6} fill={L} /><circle cx={12} cy={-40} r={4.6} fill={L} /><path d={feliz ? "M-11 -24 q11 14 22 0" : "M-8 -22 q8 6 16 0"} stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; };

/** púlpito vazio com teia; base (0,0), ~340×470 */
export const Pulpito4: React.FC = () => <g>
  <path d="M-190 0 L190 0 L172 -46 L-172 -46 Z" fill="#8a5631" {...J} strokeWidth={6} />
  <path d="M-118 -46 L-140 -400 L140 -400 L118 -46 Z" fill="#c98a4e" {...J} strokeWidth={7} />
  <path d="M-80 -90 L-96 -350 L96 -350 L80 -90 Z" fill="#dcae74" {...J} />
  <path d="M0 -300 L0 -150 M-46 -255 L46 -255" stroke="#8a5631" strokeWidth={20} strokeLinecap="round" />
  <path d="M-178 -398 L178 -398 L160 -462 L-160 -462 Z" fill="#a86b3c" {...J} strokeWidth={7} />
  <g stroke="#fffdf6" strokeWidth={5} fill="none" strokeLinecap="round"><path d="M138 -396 L262 -368 M138 -396 L232 -292 M138 -396 L150 -262" /><path d="M176 -387 Q168 -366 172 -362 Q154 -358 142 -350 M214 -379 Q196 -340 204 -330 Q172 -322 146 -306" /></g>
  <g stroke={L} strokeWidth={3}><path d="M232 -292 L232 -232" /><circle cx={232} cy={-220} r={13} fill={L} /><path d="M220 -228 l-14 -10 M220 -216 l-16 6 M244 -228 l14 -10 M244 -216 l16 6" /></g>
</g>;

/** bilhete "VEM VER", centro (0,0), ~340×210 */
export const Bilhete4: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-170 -100 L170 -106 L174 100 L-166 106 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M-170 -100 L0 -34 L170 -106" fill="none" stroke={L} strokeWidth={4} opacity={0.35} />
  <text y={58} fontFamily={FONTE.titulo} fontSize={88} fill="#c8392b" textAnchor="middle">VEM VER</text></g>;
