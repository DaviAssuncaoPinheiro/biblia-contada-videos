// Ep. 29 — peças da PARTE 5 (Naamã): carroça, roupas de festa, turbante gigante, braço com manchas, touca da ovelha, plaquinha, lista, presente.
import React from "react";
import { FONTE, COR } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { J27 } from "./kit29";

const L = M.linha, s_ = Math.sin;
const J = J27;

const Moeda: React.FC<{ x: number; y: number; ouro?: boolean }> = ({ x, y, ouro }) => <g transform={`translate(${x} ${y})`}><ellipse rx={26} ry={17} fill={ouro ? "#f6c945" : "#dfe4ea"} {...J} strokeWidth={3.6} /><ellipse rx={13} ry={7} fill="none" stroke={ouro ? "#c98f2f" : "#9aa6b4"} strokeWidth={3} /></g>;
/** monte de prata ou de ouro (base y=0) */
export const Monte: React.FC<{ ouro?: boolean; s?: number }> = ({ ouro, s = 1 }) => s <= 0 ? null : <g transform={`scale(${s})`}>
  <path d="M-110 0 Q-70 -110 0 -118 Q70 -110 110 0 Z" fill={ouro ? "#e7ae35" : "#c3ccd6"} {...J} />
  {[[-72, -14], [-24, -12], [26, -15], [74, -12], [-48, -44], [4, -42], [50, -46], [-22, -74], [28, -76], [2, -104]].map(([x, y], i) => <Moeda key={i} x={x} y={y} ouro={ouro} />)}
</g>;
/** carroça de madeira, ~520 de largura; base das rodas y=0. `giro` = ângulo das rodas; children = carga (base em y=-170) */
export const Carroca: React.FC<{ giro?: number; children?: React.ReactNode }> = ({ giro = 0, children }) => <g>
  <path d="M250 -130 L430 -90" stroke={L} strokeWidth={24} strokeLinecap="round" /><path d="M250 -130 L430 -90" stroke="#a8683a" strokeWidth={14} strokeLinecap="round" />
  <g transform="translate(0 -170)">{children}</g>
  <path d="M-270 -180 L270 -180 L244 -80 L-244 -80 Z" fill="#c08a52" {...J} strokeWidth={6} /><path d="M-260 -146 L260 -146 M-252 -112 L252 -112" stroke={L} strokeWidth={4} opacity={0.5} />
  <path d="M-278 -196 L278 -196 L278 -172 L-278 -172 Z" fill="#dcae74" {...J} />
  {[-160, 160].map((x) => <g key={x} transform={`translate(${x} -72) rotate(${giro})`}><circle r={72} fill="#8a5631" {...J} strokeWidth={6} /><circle r={52} fill="#e8c999" {...J} />{[0, 45, 90, 135].map((g) => <path key={g} d="M-50 0 L50 0" transform={`rotate(${g})`} stroke={L} strokeWidth={8} />)}<circle r={16} fill="#8a5631" {...J} /></g>)}
</g>;
export const CORES_ROUPA = ["#d8604a", "#f2c063", "#6fab8a", "#7f9fc4", "#a97bc0", "#e58a45", "#e98ba0", "#5f9aa8", "#c9b24a", "#8fb86a"];
/** roupa de festa pendurada (topo em y=0), ~96×170 */
export const Roupa: React.FC<{ i: number; s?: number; a: number }> = ({ i, s = 1, a }) => s <= 0 ? null : <g transform={`rotate(${4 * s_(a * 3 + i)}) scale(${s})`}>
  <path d="M-22 6 L22 6 L58 34 L44 62 L28 50 L48 168 Q0 186 -48 168 L-28 50 L-44 62 L-58 34 Z" fill={CORES_ROUPA[i % 10]} {...J} strokeWidth={4} />
  <path d="M-22 6 Q0 34 22 6" fill="#fffaf0" {...J} strokeWidth={3.4} /><path d="M-31 74 Q0 86 31 74 L32 90 Q0 102 -32 90 Z" fill="#f6c945" {...J} strokeWidth={3} />
  <rect x={-8} y={-10} width={16} height={28} rx={5} fill="#e8c999" {...J} strokeWidth={3} />
</g>;
/** turbante do Naamã que cresce (coordenadas da Pessoa2); k = tamanho extra */
export const Turbantao: React.FC<{ k: number; tomba?: number }> = ({ k, tomba = 0 }) => <g transform={`translate(0 -326) rotate(${tomba}) scale(${1 + k} ${1 + k * 1.25}) translate(0 326)`}>
  <path d="M-58 -312 C-72 -356 -38 -384 0 -384 C38 -384 72 -356 58 -312 C40 -328 -40 -328 -58 -312 Z" fill="#edbd4f" stroke={L} strokeWidth={4 / (1 + k * 0.6)} strokeLinejoin="round" />
  <path d="M-60 -332 C-30 -354 20 -358 60 -342 M-56 -350 C-28 -370 14 -374 50 -362" stroke={L} strokeWidth={1.8} fill="none" opacity={0.55} />
  <circle cy={-340} r={10} fill="#d8392b" stroke={L} strokeWidth={2.4} /><path d="M0 -350 C-14 -384 4 -402 18 -396 C6 -386 8 -368 6 -350 Z" fill="#fffaf0" stroke={L} strokeWidth={2.4} />
</g>;
/** braço estendido com a manga arregaçada e manchas (coordenadas da Pessoa2): do cotovelo até perto da mão */
export const BracoLepra: React.FC<{ de: [number, number]; ate: [number, number]; k: number }> = ({ de, ate, k }) => { const [x0, y0] = de, [x1, y1] = ate; const p = (t: number) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]; return <g>
  <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={34} strokeLinecap="round" /><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#ecbd96" strokeWidth={26} strokeLinecap="round" />
  <circle cx={x1} cy={y1} r={17} fill="#ecbd96" stroke={L} strokeWidth={4} />
  {[[0.3, -4, 7], [0.55, 5, 8], [0.78, -5, 6], [1.02, 3, 7]].map(([t, d, r], i) => <circle key={i} cx={p(t)[0]} cy={p(t)[1] + d} r={r * Math.min(1, Math.max(0, k * 1.6 - i * 0.2))} fill="#e8866c" stroke="#b9553c" strokeWidth={2} />)}
  <g transform={`translate(${x0} ${y0})`}><ellipse rx={14} ry={24} fill="#7d4f9a" stroke={L} strokeWidth={4} /><path d="M-4 -20 q8 20 0 40" stroke={L} strokeWidth={2.4} fill="none" opacity={0.6} /></g>
</g>; };
/** touca de banho (coordenadas da Ovelha2) */
export const ToucaBanho: React.FC = () => <g><path d="M-74 -222 C-80 -300 80 -300 74 -222 Q37 -240 0 -236 Q-37 -240 -74 -222 Z" fill="#8fd0e0" {...J} /><path d="M-76 -224 q12 -16 25 -6 q12 -16 25 -8 q13 -14 26 -6 q13 -14 26 -4 q12 -12 25 0 q12 -8 25 12" fill="none" stroke="#fffaf0" strokeWidth={9} strokeLinecap="round" />{[[-34, -260], [8, -274], [40, -252], [-4, -250]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="#fffaf0" />)}</g>;
/** plaquinha com número (centro na origem) */
export const Numero: React.FC<{ n: string; s?: number; rot?: number }> = ({ n, s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-130 -130 L128 -136 L134 126 L-126 132 Z" fill="#fffaf0" {...J} strokeWidth={8} /><text y={78} fontFamily={FONTE.titulo} fontSize={220} fill={n === "7" || n === "7?" ? "#d8392b" : COR.tinta} textAnchor="middle">{n}</text></g>;
/** presente simples: papel pardo e laço vermelho (base y=0) */
export const Presente: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-90 -130 L90 -130 L86 0 L-86 0 Z" fill="#dcae74" {...J} strokeWidth={5} /><path d="M-102 -164 L102 -164 L102 -126 L-102 -126 Z" fill="#e8c999" {...J} strokeWidth={5} /><path d="M-14 -164 L14 -164 L14 0 L-14 0 Z" fill="#d8392b" {...J} /><path d="M0 -164 C-70 -224 -100 -170 0 -164 C100 -170 70 -224 0 -164 Z" fill="#d8392b" {...J} strokeWidth={5} /></g>;
