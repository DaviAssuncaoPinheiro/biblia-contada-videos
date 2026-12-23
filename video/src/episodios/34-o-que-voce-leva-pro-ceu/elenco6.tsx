// Ep. 34 — peças da PARTE 6 (item 4, o que ninguém viu): estante dos copinhos, Jesus sentado, celular grande, cadeiras, cama, pão, foto remendada.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Ps } from "./comum";
import { J27, JESUS2 } from "./kit34";

const L = M.linha, s_ = Math.sin;
const J = J27;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

/** halo quente barato (sem filter): use <HaloDef/> uma vez no svg e <Halo/> à vontade */
export const HaloDef: React.FC = () => <defs><radialGradient id="p6halo"><stop offset="0" stopColor="#ffffff" stopOpacity="1" /><stop offset="0.42" stopColor="#fff2a8" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe070" stopOpacity="0" /></radialGradient></defs>;
export const Halo: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => <circle cx={x} cy={y} r={r} fill="url(#p6halo)" opacity={o} />;
/** copinho de barro colorido com água, base (0,0), com um desenho opcional do que ele guarda */
export const Copo: React.FC<{ s?: number; a?: number; cor?: string; icone?: string }> = ({ s = 1, a = 0, cor = "#c98a5a", icone }) => <g transform={`scale(${s})`}>
  <path d="M-56 -140 L56 -140 L42 -8 Q0 8 -42 -8 Z" fill={cor} {...J} strokeWidth={6} /><ellipse cy={-140} rx={56} ry={17} fill="#fff3d6" {...J} strokeWidth={5} /><ellipse cy={-138} rx={44} ry={11} fill="#8fd0e6" stroke={L} strokeWidth={3} />
  <path d={`M-24 ${-139 + 2 * s_(a * 5)} q12 -5 24 0`} stroke="#fffdf6" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M-41 -108 L-33 -34" stroke="#fffdf6" strokeWidth={9} strokeLinecap="round" opacity={0.55} />
  {icone && <g transform="translate(4 -68)"><circle r={33} fill="#fffaf0" {...J} />
    {icone === "cruz" && <path d="M-7 -21 L7 -21 L7 -7 L21 -7 L21 7 L7 7 L7 21 L-7 21 L-7 7 L-21 7 L-21 -7 L-7 -7 Z" fill="#e2483a" {...J} strokeWidth={3} />}
    {icone === "pao" && <g><path d="M-23 10 Q-26 -18 0 -18 Q26 -18 23 10 Z" fill="#dba460" {...J} strokeWidth={3.5} /><path d="M-9 -10 l5 9 M6 -11 l5 9" stroke="#8a5631" strokeWidth={4} strokeLinecap="round" /></g>}
    {icone === "carta" && <g><rect x={-22} y={-14} width={44} height={30} rx={4} fill="#f2c063" {...J} strokeWidth={3.5} /><path d="M-22 -13 L0 4 L22 -13" fill="none" {...J} strokeWidth={3.5} /></g>}
    {icone === "coracao" && <path d="M0 20 C-30 0 -26 -22 -11 -22 C-4 -22 0 -14 0 -11 C0 -14 4 -22 11 -22 C26 -22 30 0 0 20 Z" fill="#e2483a" {...J} strokeWidth={3.5} />}
    {icone === "folha" && <g><path d="M-18 18 Q-24 -22 22 -22 Q22 20 -18 18 Z" fill="#7fbf5a" {...J} strokeWidth={3.5} /><path d="M-18 18 L10 -10" {...J} strokeWidth={3.5} /></g>}
  </g>}
</g>;
/** copinho guardado: halo + copo. base em (x,y) */
export const Copinho: React.FC<{ x: number; y: number; s: number; a: number; f?: number; luz?: number; cor?: string; icone?: string }> = ({ x, y, s, a, f = 0, luz = 1, cor, icone }) => <g>
  <Halo x={x} y={y - 80 * s} r={(150 + 14 * s_(a * 2.6 + f)) * s} o={luz * (0.85 + 0.15 * s_(a * 3 + f))} />
  <g transform={`translate(${x} ${y})`}><Copo s={s} a={a + f} cor={cor} icone={icone} /></g>
</g>;
/** etiqueta de papel pendurada por um barbante; (0,0) = prego na prateleira */
export const Etiq: React.FC<{ txt: string; a: number; f?: number }> = ({ txt, a, f = 0 }) => { const w = txt.length * 35 + 62; return <g transform={`rotate(${1.6 * s_(a * 2 + f)})`}>
  <path d={`M${-w * 0.28} 44 L0 8 L${w * 0.28} 44`} fill="none" stroke={L} strokeWidth={4} /><circle cy={8} r={9} fill="#f2c94c" {...J} />
  <path d={`M${-w / 2} 40 L${w / 2} 38 L${w / 2 + 3} 132 L${-w / 2 - 3} 134 Z`} fill="#fffaf0" {...J} strokeWidth={6} />
  <text y={110} fontFamily={FONTE.titulo} fontSize={66} fill={L} textAnchor="middle">{txt}</text>
</g>; };
/** prateleira clara com borda dourada */
export const Prateleira: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -300, x1 = 3500 }) => <g>
  <path d={`M${x0} ${y} L${x1} ${y} L${x1} ${y + 34} L${x0} ${y + 34} Z`} fill="#fff3d6" {...J} strokeWidth={6} />
  <path d={`M${x0} ${y + 24} L${x1} ${y + 24} L${x1} ${y + 34} L${x0} ${y + 34} Z`} fill="#f2c94c" stroke={L} strokeWidth={4} />
</g>;
/** Jesus SENTADO numa pedra. (x,y) = chão; s como no Ps. Mãos em coordenadas locais normais (o corpo desce 46) */
export const JesusSentado: React.FC<{ id: string; a: number; x: number; y: number; s: number; maoE: [number, number]; maoD: [number, number]; expr?: any; vira?: number; incl?: number; boca?: number }> = ({ x, y, s, maoE, maoD, ...p }) => <g>
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={4} rx={150} ry={20} fill={L} opacity={0.14} /><path d="M-118 0 Q-132 -76 -74 -96 L84 -98 Q136 -80 122 0 Z" fill="#cdbf9f" {...J} strokeWidth={4} /><path d="M-96 -40 q24 -10 44 2 M50 -62 q20 -6 34 6" fill="none" stroke="#a8977a" strokeWidth={4} strokeLinecap="round" /></g>
  <clipPath id={`${p.id}cl`}><rect x={x - 900} y={y - 1600} width={1800} height={1600 - 96 * s} /></clipPath>
  <g clipPath={`url(#${p.id}cl)`}><Ps {...JESUS2} {...p} k={2} x={x} y={y + 46 * s} s={s} maoE={maoE} maoD={maoD} /></g>
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 34} -8)`}><ellipse rx={21} ry={11} fill="#ecbd96" {...J} strokeWidth={4} /><path d={`M${-l * 6} -10 q${l * 4} 10 ${-l * 2} 20`} stroke="#8a5631" strokeWidth={4} fill="none" /></g>)}
    <path d="M-60 -100 Q0 -112 60 -100 Q88 -86 76 -62 Q66 -40 62 -14 Q0 0 -62 -14 Q-66 -40 -76 -62 Q-88 -86 -60 -100 Z" fill="#fffaf0" {...J} strokeWidth={4} />
    <path d="M-64 -76 Q-38 -54 -12 -72 M64 -76 Q38 -54 12 -72 M0 -58 L0 -12" fill="none" stroke={L} strokeWidth={3} opacity={0.45} strokeLinecap="round" />
    <path d="M22 -108 L58 -104 Q80 -74 72 -30 L50 -34 Q50 -72 22 -108 Z" fill="#c2513a" {...J} strokeWidth={4} />
  </g>
</g>;
/** celular GRANDE (tela 440×760), centro na origem; children = conteúdo da tela */
export const CelularG: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g>
  <rect x={-250} y={-420} width={500} height={840} rx={62} fill="#2f2a3a" {...J} strokeWidth={8} /><rect x={-218} y={-382} width={436} height={764} rx={34} fill="#f3ead6" stroke={L} strokeWidth={4} /><rect x={-60} y={-408} width={120} height={16} rx={8} fill="#6b6478" />{children}
</g>;
/** cadeira vazia de auditório, base (0,0), ~170×230 */
export const Cadeira: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#d8604a" }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-62 -10 L-70 40 M62 -10 L70 40" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M-74 -206 Q0 -236 74 -206 L68 -70 L-68 -70 Z" fill={cor} {...J} strokeWidth={6} /><path d="M-50 -188 Q0 -208 50 -188" fill="none" stroke="#fffaf0" strokeWidth={7} strokeLinecap="round" opacity={0.55} /><path d="M-88 -56 L88 -56 L82 -8 L-82 -8 Z" fill={cor} {...J} strokeWidth={6} />
</g>;
/** metade de um pão; lado -1 esquerda, 1 direita; corte em x=0 */
export const MeioPao: React.FC<{ l: 1 | -1; s?: number }> = ({ l, s = 1 }) => <g transform={`scale(${l * s} ${s})`}><path d="M0 -92 C70 -96 134 -62 128 -22 Q124 8 80 10 L0 10 Z" fill="#dba460" {...J} strokeWidth={6} /><path d="M0 -90 Q14 -40 0 10 Q-10 -40 0 -90 Z" fill="#f6e3b2" {...J} /><path d="M34 -66 l16 22 M70 -54 l14 20" stroke="#a8682a" strokeWidth={8} strokeLinecap="round" /></g>;
/** FOTO rasgada e colada com fita, 280×320, centro na origem */
export const FotoRemendada: React.FC<{ a: number }> = () => <g>
  <path d="M-140 -160 L-8 -160 L12 -104 L-16 -46 L14 24 L-12 92 L6 160 L-140 160 Z" fill="#fffaf0" {...J} strokeWidth={5} transform="rotate(-2)" />
  <path d="M-4 -164 L140 -160 L140 160 L10 162 L-8 94 L18 26 L-12 -44 L16 -106 Z" fill="#fffaf0" {...J} strokeWidth={5} transform="translate(4 4) rotate(2)" />
  <rect x={-116} y={-134} width={232} height={232} fill="#bfe0ec" stroke={L} strokeWidth={4} />
  <path d="M-92 98 Q-90 22 0 20 Q90 22 92 98 Z" fill="#7fa36b" {...J} /><circle cy={-36} r={60} fill="#e0a77b" {...J} /><path d="M-62 -44 Q-64 -108 0 -106 Q64 -108 62 -44 Q30 -84 -62 -44 Z" fill="#4a2f1e" {...J} /><circle cx={-22} cy={-34} r={7} fill={L} /><circle cx={22} cy={-34} r={7} fill={L} /><path d="M-22 -6 Q0 12 22 -6" fill="none" {...J} strokeWidth={5} />
  <path d="M-4 -160 L12 -104 L-16 -46 L14 24 L-12 92 L6 160" fill="none" stroke={L} strokeWidth={5} />
  {[[-2, -90, -14], [0, 60, 12]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-58} y={-22} width={116} height={44} fill="#f2e2a8" opacity={0.85} stroke={L} strokeWidth={3} /></g>)}
</g>;
/** raios de luz saindo de um ponto (para a frestinha da mala) */
export const Leque: React.FC<{ x: number; y: number; k: number; a: number; r?: number }> = ({ x, y, k, a, r = 700 }) => k <= 0 ? null : <g transform={`translate(${x} ${y})`} opacity={0.75 * c01(k)}>{[-70, -46, -22, 2, 26, 50, 72].map((g, i) => <path key={g} transform={`rotate(${g + 3 * s_(a * 2 + i)})`} d={`M-10 0 L${-46} ${-r * (0.7 + 0.3 * c01(k))} L46 ${-r * (0.7 + 0.3 * c01(k))} L10 0 Z`} fill="#fff1a8" />)}</g>;
