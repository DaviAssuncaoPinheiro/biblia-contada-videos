// Ep. 40, peças da PARTE 2 (O AR): patinhas, varinha, cata-vento, boneco de areia, pó, prancheta, presente, conta e as cenas dos quadrinhos.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin, c_ = Math.cos;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T_ = { fontFamily: FONTE.titulo };
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const rnd = (i: number, k: number) => { const v = s_((i + 1) * 12.9898 * k + 4.1) * 43758.5453; return v - Math.floor(v); };

/** casco da ovelha por cima do que ela segura (coordenadas locais da ovelha) */
export const Pata: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 13 }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={M.casco} {...J} strokeWidth={4} /><path d={`M${-r * 0.5} ${-r * 0.35} q${r * 0.4} ${-r * 0.4} ${r * 0.85} ${-r * 0.25}`} stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" /></g>;
/** dedos da pessoa por cima do objeto (coordenadas locais da pessoa) */
export const Dedos: React.FC<{ pts: [number, number][]; pele?: string }> = ({ pts, pele = "#ecbd96" }) => <g>{pts.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={14} ry={12} fill={pele} {...J} strokeWidth={4} />)}</g>;

/** varinha de apontar, da mão (x0,y0) até a ponta (x1,y1), em coordenadas de tela */
export const Varinha: React.FC<{ x0: number; y0: number; x1: number; y1: number; a: number }> = ({ x0, y0, x1, y1, a }) => <g><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={22} strokeLinecap="round" /><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#c98f5a" strokeWidth={12} strokeLinecap="round" /><path transform={`translate(${x1} ${y1}) rotate(${a * 60}) scale(1.5)`} d="M0 -26 L8 -8 L26 -8 L12 5 L17 23 L0 12 L-17 23 L-12 5 L-26 -8 L-8 -8 Z" fill="#f6d365" {...J} strokeWidth={3} /></g>;

/** cata-vento; origem = mão. `giro` em graus */
export const CataVento: React.FC<{ giro: number; s?: number }> = ({ giro, s = 1 }) => <g transform={`scale(${s})`}><path d="M0 30 L0 -110" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M0 30 L0 -110" stroke="#c98f5a" strokeWidth={7} strokeLinecap="round" /><g transform={`translate(0 -112) rotate(${giro})`}>{["#e2705a", "#f2c94c", "#7fb3c8", "#8fb86a"].map((c, i) => <path key={c} transform={`rotate(${i * 90})`} d="M0 0 L0 -62 Q40 -52 34 -26 Z" fill={c} {...J} strokeWidth={3.5} />)}<circle r={9} fill="#fffaf0" {...J} strokeWidth={3.5} /></g></g>;

/** boneco de areia, base em (0,0), altura ~260. `fica` 0..1: o quanto ainda sobra (some de cima pra baixo) */
export const BonecoAreia: React.FC<{ fica?: number; id: string }> = ({ fica = 1, id }) => { const y = -290 + 300 * (1 - c01(fica)); return <g><clipPath id={id}><path d={`M-200 ${y} q50 -26 100 0 t100 0 t100 0 t100 0 L200 40 L-200 40 Z`} /></clipPath><g clipPath={`url(#${id})`}><path d="M-70 0 Q-78 -40 -44 -52 L-42 -106 L-92 -84 Q-116 -98 -98 -120 L-40 -152 Q-72 -176 -68 -212 Q-58 -266 0 -268 Q58 -266 68 -212 Q72 -176 40 -152 L98 -120 Q116 -98 92 -84 L42 -106 L44 -52 Q78 -40 70 0 Z" fill="#e3bf82" {...J} /><circle cx={-22} cy={-216} r={8} fill={L} /><circle cx={22} cy={-216} r={8} fill={L} /><path d="M-18 -190 q18 16 36 0" fill="none" {...J} />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-52 + 104 * rnd(i, 1.3)} cy={-20 - 220 * rnd(i, 2.1)} r={3} fill="#b9925a" />)}</g></g>; };

/** grãos claros levados pelo vento: k 0..1 (nascem na área do boneco e voam pra direita) */
export const PoVoa: React.FC<{ k: number; n?: number }> = ({ k, n = 110 }) => <g>{Array.from({ length: n }, (_, i) => { const ini = rnd(i, 3.3) * 0.55, p = c01((k - ini) / 0.45); if (p <= 0 || p >= 1) return null; const x = -80 + 160 * rnd(i, 1.1) + p * (420 + 500 * rnd(i, 1.7)), y = -260 + 300 * ini / 0.55 + p * (-160 * rnd(i, 2.9) + 40) + 26 * s_(p * 9 + i); return <circle key={i} cx={x} cy={y} r={(5 + 9 * rnd(i, 4.7)) * (1 - p * 0.5)} fill="#f0d8a6" {...J} strokeWidth={2} opacity={1 - p * p} />; })}</g>;

/** terra de barro em montinho; base (0,0); k = tamanho 0..1 */
export const Monte: React.FC<{ k: number }> = ({ k }) => <g transform={`scale(${0.5 + 0.5 * k} ${0.25 + 0.75 * k})`}><path d="M-250 20 Q-230 -40 -140 -60 Q-90 -150 0 -146 Q100 -150 140 -66 Q230 -44 250 20 Q0 56 -250 20 Z" fill="#b57f50" {...J} strokeWidth={6} />{[[-90, -50], [10, -100], [90, -40], [-20, -20], [-160, -6], [170, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#9a683f" />)}</g>;
/** terra voando pro montinho / em volta do boneco, sobre uma espiral; centro (0,0) */
export const TerraGira: React.FC<{ a: number; rx: number; ry: number; n?: number; o?: number }> = ({ a, rx, ry, n = 36, o = 1 }) => <g opacity={o}>{Array.from({ length: n }, (_, i) => { const t = a * 3.4 + i * 0.77, h = (i / n + a * 0.35) % 1, r = 0.6 + 0.5 * rnd(i, 2); return <circle key={i} cx={c_(t) * rx * r} cy={-h * ry + s_(t) * 40} r={8 + 9 * rnd(i, 3)} fill={i % 3 ? "#c79162" : "#e8c690"} {...J} strokeWidth={2.5} />; })}</g>;

/** prancheta vazia; centro (0,0), ~96x126 (local da ovelha) */
export const Prancheta: React.FC<{ carimbo?: number }> = ({ carimbo = 0 }) => <g><rect x={-48} y={-58} width={96} height={124} rx={8} fill="#c98f5a" {...J} strokeWidth={4} /><rect x={-40} y={-48} width={80} height={106} fill="#fffaf0" {...J} strokeWidth={3} /><rect x={-18} y={-68} width={36} height={18} rx={5} fill="#b9b2a8" {...J} strokeWidth={3} /><text y={-26} fontSize={19} fill={L} textAnchor="middle" style={T_}>PEDIDOS</text>{[-10, 10, 30, 48].map((y) => <path key={y} d={`M-30 ${y} L30 ${y}`} stroke={L} strokeWidth={2} opacity={0.35} />)}{carimbo > 0 && <text transform={`translate(0 30) rotate(-10) scale(${1.8 - 0.8 * c01(carimbo)})`} fontSize={66} fill="#c8392b" textAnchor="middle" style={T_}>0</text>}</g>;

/** caixa de presente; centro (0,0), ~100x80 (local da pessoa); `laco` 0..1 */
export const Presente: React.FC<{ laco: number }> = ({ laco }) => <g><rect x={-50} y={-30} width={100} height={72} rx={6} fill="#7fb3c8" {...J} strokeWidth={4} /><rect x={-56} y={-42} width={112} height={20} rx={5} fill="#a9d2e0" {...J} strokeWidth={4} /><rect x={-9} y={-42} width={18} height={84} fill="#f2c94c" {...J} strokeWidth={3} />{[[-28, 4], [30, 20], [-30, 28], [28, -6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} fill="#fffdf2" />)}<g transform={`translate(0 -44) scale(${c01(laco)})`}>{[-1, 1].map((l) => <path key={l} d={`M0 0 C${l * 16} -34 ${l * 52} -28 ${l * 40} -6 C${l * 32} 4 ${l * 14} 4 0 0 Z`} fill="#f2c94c" {...J} strokeWidth={4} />)}<circle r={9} fill="#e0a93a" {...J} strokeWidth={3} /></g></g>;

/** envelope; centro (0,0), 120x80 (local da ovelha) */
export const Envelope: React.FC = () => <g><path d="M-58 -38 L58 -40 L60 40 L-56 42 Z" fill="#f4e1b9" {...J} strokeWidth={4} /><path d="M-58 -38 L2 -74 L58 -40" fill="#ecd29c" {...J} strokeWidth={4} /><path d="M-56 42 L2 -2 L60 40" fill="none" {...J} strokeWidth={3} /></g>;
/** a conta; centro (0,0), ~480x600 (tela) */
export const Conta: React.FC<{ z: number }> = ({ z }) => <g><path d="M-240 -300 L240 -306 L244 270 L190 300 L140 272 L90 300 L40 272 L-10 300 L-60 272 L-110 300 L-160 272 L-236 300 Z" fill="#fffaf0" {...J} strokeWidth={7} /><text y={-190} fontSize={104} fill={L} textAnchor="middle" style={T_}>A CONTA</text><path d="M-180 -150 L180 -154" {...J} strokeDasharray="18 16" /><text y={-60} fontSize={66} fill="#8a5631" textAnchor="middle" style={T_}>O SEU AR</text><g transform={`translate(0 130) scale(${z})`}><text y={40} fontSize={220} fill="#c8392b" stroke={L} strokeWidth={8} paintOrder="stroke" textAnchor="middle" style={T_}>R$ 0</text></g></g>;

/** contador de mão (clicker) na mão da ovelha; origem = mão */
export const Clicker: React.FC<{ aperta: number }> = ({ aperta }) => <g transform="translate(0 -20)"><rect x={-7} y={-42 + 8 * aperta} width={14} height={20} rx={4} fill="#c8392b" {...J} strokeWidth={3} /><circle r={27} fill="#b9b2a8" {...J} strokeWidth={4} /><rect x={-17} y={-9} width={34} height={18} rx={3} fill="#fffaf0" {...J} strokeWidth={2.5} /><path d="M-10 0 h4 M-1 0 h4 M8 0 h4" stroke={L} strokeWidth={4} strokeLinecap="round" /></g>;
