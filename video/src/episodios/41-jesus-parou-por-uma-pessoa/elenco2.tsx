// Ep. 41 — peças da PARTE 2 (o homem do teto): costas da multidão, buraco por dentro, maca enrolada, relógio de sol, plaquinha da porta.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";

const L = M.linha, s_ = Math.sin;
export const J2 = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const J = J2;

/** pessoa DE COSTAS (mesmo tamanho do Pessoa2; pés em 0). Túnica curta embaixo pra ficar um vão entre um e outro */
export const Costas: React.FC<{ x: number; y: number; s: number; tunica: string; cabelo: string; pano?: string; rot?: number }> = ({ x, y, s, tunica, cabelo, pano, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <ellipse cx={0} cy={3} rx={92} ry={12} fill={L} opacity={0.14} />
  {[-1, 1].map((l) => <g key={l}><path d={`M${l * 22} -70 L${l * 30} -12`} stroke={L} strokeWidth={24} strokeLinecap="round" /><path d={`M${l * 22} -70 L${l * 30} -12`} stroke={PELE.media} strokeWidth={15} strokeLinecap="round" /><ellipse cx={l * 32} cy={-7} rx={19} ry={11} fill="#8a5631" {...J} strokeWidth={4} /></g>)}
  <path d="M-28 -244 C-52 -242 -60 -230 -58 -214 L-50 -150 L-68 -52 Q0 -36 68 -52 L50 -150 L58 -214 C60 -230 52 -242 28 -244 Z" fill={tunica} {...J} strokeWidth={4} />
  {[-1, 1].map((l) => <g key={l}><path d={`M${l * 50} -232 Q${l * 82} -190 ${l * 74} -130 L${l * 54} -130 Q${l * 56} -180 ${l * 38} -206 Z`} fill={tunica} {...J} strokeWidth={4} /><circle cx={l * 65} cy={-119} r={12} fill={PELE.media} {...J} strokeWidth={4} /></g>)}
  <path d="M-52 -156 Q0 -142 52 -156 L53 -138 Q0 -124 -53 -138 Z" fill="#8a5631" {...J} strokeWidth={4} />
  <path d="M0 -120 L-4 -52 M-30 -116 L-38 -56 M30 -116 L38 -56" stroke={L} strokeWidth={2.6} opacity={0.35} fill="none" />
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 54} cy={-294} rx={8} ry={11} fill={PELE.media} {...J} strokeWidth={4} />)}
  <circle cx={0} cy={-298} r={55} fill={cabelo} {...J} strokeWidth={4} />
  {pano ? <path d="M-56 -312 Q-48 -366 0 -366 Q48 -366 56 -312 L66 -232 Q0 -216 -66 -232 Z" fill={pano} {...J} strokeWidth={4} /> : <path d="M-34 -330 q34 -24 68 0 M-42 -296 q12 26 4 46 M30 -290 q-6 26 4 44" stroke="#f6dcbc" strokeWidth={3} opacity={0.4} fill="none" />}
</g>;

/** dedos por cima de um objeto (vara, rolo): pontos absolutos */
export const Dedos: React.FC<{ pts: number[][]; r?: number; pele?: string }> = ({ pts, r = 17, pele = PELE.media }) => <g>{pts.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={r} ry={r * 0.92} fill={pele} {...J} /><path d={`M${-r * 0.3} ${r * 0.1} l0 ${r * 0.7} M${r * 0.3} ${r * 0.1} l0 ${r * 0.7}`} stroke={L} strokeWidth={3} fill="none" /></g>)}</g>;

/** pedaço de barro do telhado (origem no centro, ~100) */
export const Torrao: React.FC<{ s?: number; rot?: number; cor?: string }> = ({ s = 1, rot = 0, cor = "#c99a66" }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-50 -18 L-14 -44 L34 -34 L52 4 L26 36 L-26 34 L-52 12 Z" fill={cor} {...J} /><path d="M-22 -10 l18 -12 M10 8 l22 -6" stroke={L} strokeWidth={3.4} opacity={0.45} /></g>;

/** maca ENROLADA (esteira), centro na origem, comprimento `w` */
export const Rolo2: React.FC<{ w?: number; h?: number; rot?: number }> = ({ w = 420, h = 110, rot = 0 }) => <g transform={`rotate(${rot})`}>
  <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} Q${w / 2 + h * 0.34} 0 ${w / 2} ${h / 2} L${-w / 2} ${h / 2} Q${-w / 2 - h * 0.34} 0 ${-w / 2} ${-h / 2} Z`} fill="#c9775a" {...J} strokeWidth={6} />
  <ellipse cx={w / 2} cy={0} rx={h * 0.24} ry={h / 2} fill="#e6cf9f" {...J} strokeWidth={5} />
  <path d={`M${w / 2} -4 q${h * 0.1} -${h * 0.18} 0 -${h * 0.22} q-${h * 0.18} 4 -${h * 0.1} ${h * 0.3} q${h * 0.16} ${h * 0.18} ${h * 0.14} -${h * 0.06}`} fill="none" stroke={L} strokeWidth={4} />
  {[-0.26, 0.18].map((k) => <path key={k} d={`M${w * k} ${-h / 2} L${w * k + 22} ${-h / 2} L${w * k + 22} ${h / 2} L${w * k} ${h / 2} Z`} fill="#f2c063" {...J} />)}
</g>;

/** relógio de sol num pedestal; base na origem, ~300 de altura. `h` = ângulo da sombra */
export const RelogioSol: React.FC<{ h?: number }> = ({ h = 40 }) => <g>
  <path d="M-52 0 L-34 -190 L34 -190 L52 0 Z" fill="#e6c795" {...J} strokeWidth={6} />
  <ellipse cx={0} cy={-206} rx={150} ry={60} fill="#c9a870" {...J} strokeWidth={6} /><ellipse cx={0} cy={-220} rx={146} ry={56} fill="#fbeed4" {...J} strokeWidth={6} />
  {Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2; return <path key={i} d={`M${Math.cos(g) * 108} ${-220 + Math.sin(g) * 40} L${Math.cos(g) * 130} ${-220 + Math.sin(g) * 49}`} stroke={L} strokeWidth={6} strokeLinecap="round" />; })}
  <path d={`M0 -220 L${Math.sin((h * Math.PI) / 180) * 104} ${-220 - Math.cos((h * Math.PI) / 180) * 40}`} stroke="#7a5233" strokeWidth={15} strokeLinecap="round" opacity={0.75} />
  <path d="M-10 -220 L4 -312 L14 -218 Z" fill="#e0b04a" {...J} />
</g>;

/** relógio de parede marcando 3h; centro na origem, r=150 */
export const Relogio3: React.FC<{ a: number }> = ({ a }) => <g>
  <circle r={158} fill="#c2654f" {...J} strokeWidth={8} /><circle r={130} fill="#fffaf0" {...J} />
  {[[0, -100, "12"], [100, 14, "3"], [0, 124, "6"], [-100, 14, "9"]].map(([x, y, t]) => <text key={t} x={x as number} y={y as number} fontFamily={FONTE.titulo} fontSize={42} fill={L} textAnchor="middle">{t}</text>)}
  <path d="M0 0 L70 0" stroke={L} strokeWidth={16} strokeLinecap="round" /><path d="M0 0 L0 -96" stroke={L} strokeWidth={9} strokeLinecap="round" />
  <path d={`M0 0 L${Math.sin(Math.floor(a * 2) * 0.5) * 104} ${-Math.cos(Math.floor(a * 2) * 0.5) * 104}`} stroke="#c8392b" strokeWidth={5} strokeLinecap="round" /><circle r={11} fill="#c8392b" {...J} />
</g>;

/** plaquinha pendurada; `vira` 0..1 troca FECHADO por ABERTO. Centro na origem, 400x170; cordões até y=-170 */
export const PlaquinhaPorta: React.FC<{ vira?: number; a?: number }> = ({ vira = 0, a = 0 }) => { const ab = vira > 0.5, w = Math.max(0.04, Math.abs(Math.cos(vira * Math.PI))); return <g transform={`rotate(${2 * s_(a * 3)} 0 -170)`}>
  <path d="M-130 -74 L0 -170 L130 -74" fill="none" stroke={L} strokeWidth={6} /><circle cy={-170} r={12} fill="#7f8a90" {...J} />
  <g transform={`scale(1 ${w})`}><path d="M-200 -82 L200 -86 L204 84 L-196 88 Z" fill={ab ? "#cfe8b4" : "#f3c2b0"} {...J} strokeWidth={8} /><text y={32} fontFamily={FONTE.titulo} fontSize={92} fill={ab ? "#3f7a3a" : "#a8321f"} textAnchor="middle">{ab ? "ABERTO" : "FECHADO"}</text></g>
</g>; };

/** porta de casa de hoje (base na origem, 420x700) */
export const PortaCasa: React.FC = () => <g><path d="M-230 0 L-230 -720 L230 -720 L230 0 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M-190 0 L-190 -680 L190 -680 L190 0 Z" fill="#7fae8f" {...J} strokeWidth={6} />{[-630, -300].map((y) => <path key={y} d={`M-140 ${y} L140 ${y} L140 ${y + 250} L-140 ${y + 250} Z`} fill="none" stroke={L} strokeWidth={5} opacity={0.4} />)}<circle cx={145} cy={-330} r={20} fill="#f2c94c" {...J} /></g>;

/** Bia sentada num banco (pés no chão em 0; altura ≈ 350), no mesmo molde do JesusSenta38 */
export const SaiaSentada: React.FC<{ cor: string }> = ({ cor }) => <g>{[-34, 30].map((x) => <path key={x} d={`M${x - 26} 4 Q${x - 30} -22 ${x} -24 Q${x + 32} -22 ${x + 28} 4 Z`} fill="#c2654f" {...J} />)}<path d="M-70 -108 Q-84 -140 0 -142 Q84 -140 70 -108 Q82 -50 72 -16 Q30 -6 0 -12 Q-34 -6 -70 -16 Q-80 -54 -70 -108 Z" fill={cor} {...J} /><path d="M-6 -96 Q-14 -50 -4 -16 M-46 -84 Q-50 -52 -44 -22 M44 -84 Q50 -52 42 -22" stroke={L} strokeWidth={3} fill="none" opacity={0.35} /></g>;
