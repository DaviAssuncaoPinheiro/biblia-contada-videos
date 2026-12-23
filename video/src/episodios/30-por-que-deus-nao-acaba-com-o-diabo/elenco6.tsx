// Ep. 30 — peças da PARTE 6 (um nome): roça arada, soneca, sementes roxas, enxada, gente de costas, quarto da mãe, ampulheta, espelho.
import React from "react";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const c01 = (x: number) => Math.max(0, Math.min(1, x));
type Pre = Partial<Pessoa2Props>;

export const MARIDO6: Pre = { tunica: "#7f9f7a", faixa: null, cabeloTipo: "curto", cabelo: "#d8d2c8", barba: "curta", barbaCor: "#d8d2c8", pele: PELE.media };
export const GENTE6: Pre[] = [
  { tunica: "#e2705a", faixa: null, cabeloTipo: "cacheado", cabelo: "#2f2018", pele: PELE.escura },
  { mulher: true, tunica: "#6fab8a", faixa: null, cabeloTipo: "longo", cabelo: "#a5643a", pele: PELE.media },
  { tunica: "#7f9fc4", faixa: null, cabeloTipo: "nenhum", barba: "curta", barbaCor: "#8a6a4a", cabelo: "#8a6a4a", pele: PELE.clara },
  { mulher: true, tunica: "#b79ad0", faixa: null, cabeloTipo: "curto", cabelo: "#f3efe8", pele: PELE.morena },
];

/** terra arada com sulcos, de y pra baixo */
export const Arado6: React.FC<{ y?: number }> = ({ y = 800 }) => <g><path d={`M-200 ${y} Q960 ${y - 50} 2120 ${y} L2120 1400 L-200 1400 Z`} fill="#c99560" {...J} strokeWidth={6} />{[-900, -520, -180, 180, 520, 900].map((x) => <path key={x} d={`M${960 + x * 0.35} ${y - 12} Q${960 + x * 0.8} ${y + 140} ${960 + x * 1.7} 1400`} fill="none" stroke="#a8703f" strokeWidth={22} strokeLinecap="round" />)}</g>;

export const SacoSemente: React.FC<{ cor?: string; grao?: string }> = ({ cor = "#d9b98c", grao = "#f2c94c" }) => <g><path d="M-30 -18 Q-52 40 -24 46 L24 46 Q52 40 30 -18 Z" fill={cor} {...J} /><ellipse cy={-18} rx={32} ry={11} fill="#8a5631" {...J} />{[[-14, -20], [2, -24], [15, -19]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} fill={grao} stroke={L} strokeWidth={3} />)}</g>;

/** sementes jogadas em arco a partir de (x,y) */
export const Sementes6: React.FC<{ a: number; x: number; y: number; dx?: number; chao: number; cor?: string; r?: number; n?: number }> = ({ a, x, y, dx = -420, chao, cor = "#f2c94c", r = 10, n = 12 }) => <g>{Array.from({ length: n }, (_, i) => { const u = (a * 1.25 + i / n + (i * 0.37) % 0.2) % 1; return <ellipse key={i} cx={x + dx * u * (0.6 + (i % 4) * 0.16)} cy={y + (chao - y) * u * u - 130 * u * (1 - u)} rx={r} ry={r * 1.35} fill={cor} stroke={L} strokeWidth={3} transform={`rotate(0)`} />; })}</g>;

export const ChapeuPalha: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><ellipse rx={92} ry={30} fill="#e9c46a" {...J} strokeWidth={5} /><path d="M-48 -4 Q-46 -66 0 -66 Q46 -66 48 -4 Q0 14 -48 -4 Z" fill="#f2d27a" {...J} strokeWidth={5} /><path d="M-48 -12 Q0 6 48 -12" fill="none" stroke="#c2513a" strokeWidth={10} /></g>;

/** enxada: o cabo passa pela mão (0,0), lâmina pra cima */
export const Enxada6: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><path d="M0 70 L0 -130" stroke={L} strokeWidth={17} strokeLinecap="round" /><path d="M0 70 L0 -130" stroke="#b9793f" strokeWidth={9} strokeLinecap="round" /><path d="M-6 -138 L48 -132 L54 -96 L4 -112 Z" fill="#c3ced3" {...J} /></g>;

/** pessoa de COSTAS (ainda não voltou), pés em (0,0), ~370 */
export const Costas6: React.FC<{ a: number; anda?: number }> = ({ a, anda = 1 }) => { const p = s_(a * 6) * anda; return <g><ellipse cy={3} rx={90} ry={12} fill={L} opacity={0.16} />{[-1, 1].map((l) => <ellipse key={l} cx={l * 28} cy={-10 - Math.max(0, l * p) * 16} rx={19} ry={11} fill="#8a5631" {...J} />)}<path d="M-30 -244 C-56 -236 -52 -190 -48 -156 C-56 -108 -68 -62 -74 -28 C-44 -16 44 -16 74 -28 C68 -62 56 -108 48 -156 C52 -190 56 -236 30 -244 Z" fill="#6f8fb0" {...J} />{[-1, 1].map((l) => <g key={l}><path d={`M${l * 46} -222 Q${l * 72} -180 ${l * 68} ${-126 + l * p * 8}`} fill="none" stroke={L} strokeWidth={36} strokeLinecap="round" /><path d={`M${l * 46} -222 Q${l * 72} -180 ${l * 68} ${-126 + l * p * 8}`} fill="none" stroke="#6f8fb0" strokeWidth={28} strokeLinecap="round" /><circle cx={l * 68} cy={-114 + l * p * 8} r={13} fill={PELE.morena} {...J} /></g>)}<circle cx={-52} cy={-298} r={11} fill={PELE.morena} {...J} /><circle cx={52} cy={-298} r={11} fill={PELE.morena} {...J} /><circle cy={-298} r={54} fill="#2f2018" {...J} /><path d="M-22 -334 q22 -14 46 0" fill="none" stroke="#6b4a36" strokeWidth={5} strokeLinecap="round" /></g>; };

/** quarto de dia, parede quente, janela com sol, prateleira/mesa em `mesa` */
export const Quarto6: React.FC<{ a: number; mesa?: number; janela?: boolean; luzX?: number }> = ({ a, mesa = 900, janela = true, luzX = 1100 }) => <g><rect x={-200} y={-200} width={2400} height={1500} fill="#fbe3b4" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} ${mesa}`} stroke="#f5d597" strokeWidth={34} />)}<ellipse cx={luzX} cy={470} rx={700 + 14 * s_(a * 1.6)} ry={520} fill="#fff6c8" opacity={0.85} filter="url(#bri2)" />
  {janela && <g transform="translate(1680 400)"><path d="M-150 -190 L150 -190 L150 190 L-150 190 Z" fill="#b9e0ee" {...J} strokeWidth={14} /><circle cx={50} cy={-80} r={46} fill="#fbe2a0" {...J} /><path d="M-150 120 Q-40 40 60 110 Q110 80 150 100 L150 190 L-150 190 Z" fill="#a9c77f" {...J} /><path d="M0 -190 L0 190 M-150 0 L150 0" stroke={L} strokeWidth={8} /><path d="M-170 -210 Q-100 -40 -190 170 L-200 -210 Z M170 -210 Q100 -40 190 170 L200 -210 Z" fill="#d98c73" {...J} /></g>}
  <rect x={-200} y={mesa} width={2400} height={500} fill="#c98f5a" /><path d={`M-200 ${mesa} L2200 ${mesa} M-200 ${mesa + 46} L2200 ${mesa + 46}`} stroke={L} strokeWidth={6} /></g>;

/** ampulheta ~360×560 centrada; `k` = quanto da areia já caiu; `rot` gira */
export const Ampulheta6: React.FC<{ a: number; k: number; rot?: number }> = ({ a, k, rot = 0 }) => { const c = c01(k), hT = 190 * (1 - c), hB = 190 * c, deitada = Math.abs(rot % 180) > 3; return <g transform={`rotate(${rot})`}>
  <path d="M-140 -240 C-140 -110 -30 -60 -16 0 C-30 60 -140 110 -140 240 L140 240 C140 110 30 60 16 0 C30 -60 140 -110 140 -240 Z" fill="#e4f4f8" {...J} strokeWidth={7} />
  <clipPath id="p6amp"><path d="M-132 -240 C-132 -112 -26 -60 -10 0 C-26 60 -132 112 -132 240 L132 240 C132 112 26 60 10 0 C26 -60 132 -112 132 -240 Z" /></clipPath>
  <g clipPath="url(#p6amp)" fill="#f2b94c">{hT > 2 && <rect x={-160} y={-hT} width={320} height={hT} />}{hB > 2 && <path d={`M-160 240 L-160 ${240 - hB * 0.7} Q0 ${240 - hB * 1.35} 160 ${240 - hB * 0.7} L160 240 Z`} />}{!deitada && c < 0.98 && <path d="M0 0 L0 236" stroke="#f2b94c" strokeWidth={9} strokeDasharray="16 8" strokeDashoffset={-a * 90} />}</g>
  <path d="M-108 -212 Q-112 -130 -60 -86" fill="none" stroke="#fffdf6" strokeWidth={14} strokeLinecap="round" />
  {[-1, 1].map((l) => <path key={l} d={`M-180 ${l * 240} L180 ${l * 240} L180 ${l * 282} L-180 ${l * 282} Z`} fill="#b9793f" {...J} strokeWidth={7} />)}{[-164, 164].map((x) => <path key={x} d={`M${x} -240 L${x} 240`} stroke={L} strokeWidth={22} />)}{[-164, 164].map((x) => <path key={x} d={`M${x} -240 L${x} 240`} stroke="#c98f5a" strokeWidth={13} />)}</g>; };

/** vidro de espelho dentro do porta-retrato (-120..120 × -150..150); `varre` 0..1 = reflexo passando */
export const Espelho6: React.FC<{ varre: number; children?: React.ReactNode }> = ({ varre, children }) => <g><rect x={-120} y={-150} width={240} height={300} fill="#cfeaf0" /><ellipse cy={-20} rx={104} ry={130} fill="#fff6c8" opacity={0.9} />{children}<path d="M-104 -96 L-60 -138 M-104 -56 L-26 -134" stroke="#fffdf6" strokeWidth={9} strokeLinecap="round" opacity={0.85} />{varre > 0 && varre < 1 && <path d={`M${-260 + 420 * varre} 170 L${-160 + 420 * varre} -170 L${-90 + 420 * varre} -170 L${-190 + 420 * varre} 170 Z`} fill="#fffdf6" opacity={0.9} />}</g>;
