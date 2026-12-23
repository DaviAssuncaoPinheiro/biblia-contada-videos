// Ep. 27 — PARTE 7: peças do final (mesa da festa, caixinha que vira vaso, braço do abraço, sala de casa, pincel do X).
import React from "react";
import { manga, Forma } from "../../estilo/v2/base";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Caixinha, J27 as J } from "./kit27";

const L = MASC.linha, s_ = Math.sin;
type Pt = [number, number];

export const Coracao7: React.FC<{ x: number; y: number; s: number; rot?: number; cor?: string }> = ({ x, y, s, rot = 0, cor = "#e2705a" }) => (s > 0 ? <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M0 -10 C-12 -30 -40 -16 -24 6 L0 28 L24 6 C40 -16 12 -30 0 -10 Z" fill={cor} stroke={L} strokeWidth={3.6} strokeLinejoin="round" /> : null);
export const Flor7: React.FC<{ x: number; y: number; s: number; cor?: string; rot?: number; cabo?: number }> = ({ x, y, s, cor = "#e2705a", rot = 0, cabo = 34 }) => (s > 0 ? <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>{cabo > 0 && <path d={`M0 ${cabo} L0 0`} stroke="#5f7f46" strokeWidth={6} />}{[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cy={-15} rx={10} ry={15} transform={`rotate(${g})`} fill={cor} stroke={L} strokeWidth={3} />)}<circle r={8} fill="#f2c94c" stroke={L} strokeWidth={3} /></g> : null);
export const Petalas7: React.FC<{ a: number; n?: number }> = ({ a, n = 26 }) => <g>{Array.from({ length: n }, (_, i) => { const q = (a * (0.16 + (i % 5) * 0.035) + i * 0.137) % 1, x = ((i * 197) % 1960) + 60 * s_(a * 2 + i), y = -60 + q * 1140; return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + a * (i % 2 ? 90 : -70)}) scale(${1 + (i % 3) * 0.35})`} d="M0 -16 C14 -12 14 8 0 16 C-14 8 -14 -12 0 -16 Z" fill={["#f2a7a0", "#fffaf0", "#e2705a", "#ffd9a0"][i % 4]} stroke={L} strokeWidth={2.4} />; })}</g>;

/** braço que passa POR CIMA do outro (abraço): manga + mão. `l` = lado da curva; `marca` = sinal discreto do cravo */
export const Braco7: React.FC<{ de: Pt; ate: Pt; l: number; cor?: string; pele?: string; larg?: number; marca?: boolean }> = ({ de, ate, l, cor = "#fffaf0", pele = PELE.media, larg = 1, marca }) => {
  const m = manga(de, ate, 0.24, l, 17 * larg, 20 * larg);
  return <g><g transform={`translate(${ate[0]} ${ate[1]}) rotate(${m.ang}) scale(${larg})`}><circle cx={9} r={15} fill={pele} {...J} strokeWidth={4} /><path d={`M6 ${l * -13} q7 ${l * -8} 12 ${l * -1}`} fill={pele} stroke={L} strokeWidth={3.4} strokeLinecap="round" />{marca && <ellipse cx={9} cy={1} rx={3.4} ry={4} fill="#a9503f" />}</g><Forma d={m.d} fill={cor} linha={L} sw={4} peso={0} pig={false} /></g>;
};

/** pincelão do X: cabo de `de` (casco) até a ponta `ate`, com tinta vermelha */
export const Pincel7: React.FC<{ de: Pt; ate: Pt }> = ({ de, ate }) => {
  const g = (Math.atan2(ate[1] - de[1], ate[0] - de[0]) * 180) / Math.PI, d = Math.hypot(ate[0] - de[0], ate[1] - de[1]);
  return <g transform={`translate(${de[0]} ${de[1]}) rotate(${g})`}>
    <path d={`M-70 0 L${d - 60} 0`} stroke={L} strokeWidth={30} strokeLinecap="round" /><path d={`M-70 0 L${d - 60} 0`} stroke="#d9a566" strokeWidth={20} strokeLinecap="round" />
    <path d={`M${d - 76} -22 L${d - 40} -28 L${d - 40} 28 L${d - 76} 22 Z`} fill="#c3ced3" {...J} strokeWidth={5} />
    <path d={`M${d - 40} -28 C${d - 6} -34 ${d + 16} -16 ${d + 22} 0 C${d + 16} 18 ${d - 6} 34 ${d - 40} 28 Z`} fill="#d8392b" {...J} strokeWidth={5} />
  </g>;
};

/** a caixinha da Lia virada em VASO: flores brotam de dentro (k 0..1) */
export const CaixaVaso: React.FC<{ a: number; k: number; s?: number }> = ({ a, k, s = 1 }) => {
  const fl: [number, number, number, string][] = [[-66, -150, 1.5, "#e2705a"], [-30, -214, 1.8, "#fffaf0"], [14, -172, 1.6, "#f2a7a0"], [52, -226, 1.7, "#e2705a"], [76, -142, 1.35, "#b79ad0"], [-4, -266, 1.5, "#f0a63c"]];
  return <g transform={`scale(${s})`}>
    <Caixinha abre={Math.min(1, k * 2.2)} cadeado={k < 0.1} />
    {fl.map(([x, y, fs, cor], i) => { const q = Math.max(0, Math.min(1, k * 1.8 - i * 0.14)); if (q <= 0) return null; const yy = -84 + (y + 84) * q, xx = x * q + 4 * s_(a * 2.4 + i) * q; return <g key={i}><path d={`M${x * 0.4} -76 Q${x * 0.4} ${(yy - 76) / 2} ${xx} ${yy}`} fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d={`M${x * 0.4} -76 Q${x * 0.4} ${(yy - 76) / 2} ${xx} ${yy}`} fill="none" stroke="#7f9c5c" strokeWidth={5} strokeLinecap="round" /><path d={`M${x * 0.55} ${(yy - 76) * 0.55} q${x > 0 ? 34 : -34} -14 ${x > 0 ? 40 : -40} 8 q${x > 0 ? -26 : 26} 10 ${x > 0 ? -40 : 40} -8 z`} fill="#8fb36a" stroke={L} strokeWidth={3} opacity={q} /><Flor7 x={xx} y={yy} s={fs * q} cor={cor} cabo={0} rot={6 * s_(a * 2 + i)} /></g>; })}
    {k > 0.05 && <path d="M-98 -88 L98 -88 L94 -68 L-94 -68 Z" fill="#c0804a" {...J} strokeWidth={5} />}
  </g>;
};

/** regador pequeno (origem = alça, bico pra direita) */
export const Regador7: React.FC<{ a: number; agua: number }> = ({ a, agua }) => <g>
  <path d="M-22 -10 C-22 -58 40 -58 40 -10" fill="none" stroke={L} strokeWidth={15} /><path d="M-22 -10 C-22 -58 40 -58 40 -10" fill="none" stroke="#8fbfc9" strokeWidth={7} />
  <path d="M40 8 L96 -30 L108 -14 L52 36 Z" fill="#8fbfc9" {...J} /><path d="M92 -40 L122 -6 L108 0 L88 -24 Z" fill="#a9d6ea" {...J} />
  <path d="M-34 -12 L52 -12 L44 56 L-26 56 Z" fill="#8fbfc9" {...J} strokeWidth={5} /><path d="M-30 6 L48 6" stroke="#fffaf0" strokeWidth={7} />
  {agua > 0 && Array.from({ length: 9 }, (_, i) => { const f = (a * 2.2 + i / 9) % 1; return <path key={i} transform={`translate(${118 + f * 74 + (i % 3) * 7} ${-8 + f * f * 130}) scale(${agua})`} d="M0 -12 q10 16 0 24 q-10 -8 0 -24 z" fill="#bfdcea" stroke={L} strokeWidth={3} />; })}
</g>;

/** bandeirinhas num fio entre x0 e x1, barriga `cai` */
export const Bandeirinhas7: React.FC<{ a: number; x0: number; x1: number; y: number; cai?: number; n?: number; seed?: number }> = ({ a, x0, x1, y, cai = 80, n = 12, seed = 0 }) => <g>
  <path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + cai * 2} ${x1} ${y}`} fill="none" stroke={L} strokeWidth={4.5} />
  {Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, yy = y + cai * 4 * t * (1 - t); return <path key={i} transform={`translate(${x} ${yy}) rotate(${5 * s_(a * 3 + i + seed)})`} d="M-30 0 L30 0 L0 58 Z" fill={["#e2705a", "#f6d27a", "#8fc0a9", "#a9d6ea", "#b79ad0"][(i + seed) % 5]} {...J} strokeWidth={4} />; })}
</g>;

/** comida da festa em cima da mesa (y = tampo) */
export const Banquete7: React.FC<{ y: number; a: number }> = ({ y, a }) => {
  const pao = (x: number, s: number) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-64 0 C-70 -52 70 -52 64 0 Z" fill="#d89a52" {...J} /><path d="M-30 -30 l14 14 M0 -36 l14 14 M28 -30 l12 12" stroke="#fbe2a0" strokeWidth={6} strokeLinecap="round" /></g>;
  const uva = (x: number) => <g key={x} transform={`translate(${x} ${y - 14})`}><path d="M-70 14 Q0 40 70 14 L52 26 L-52 26 Z" fill="#c98a4e" {...J} />{[[-44, -2], [-22, -6], [0, -4], [22, -8], [44, -2], [-30, -24], [-8, -26], [14, -28], [32, -22], [-14, -46], [6, -48], [-2, -64]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={15} fill={i % 3 ? "#8b5fa8" : "#a678c0"} stroke={L} strokeWidth={3.4} />)}<path d="M0 -76 q6 -20 24 -20" stroke="#5f7f46" strokeWidth={7} fill="none" /></g>;
  const taca = (x: number) => <g key={x} transform={`translate(${x} ${y})`}><path d="M-22 4 L22 4 M0 4 L0 -28" stroke={L} strokeWidth={10} strokeLinecap="round" /><path d="M-32 -82 L32 -82 Q30 -28 0 -28 Q-30 -28 -32 -82 Z" fill="#f2c94c" {...J} /><path d="M-24 -72 Q-20 -46 -8 -40" stroke="#fff3c4" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  const jarro = (x: number) => <g key={x} transform={`translate(${x} ${y})`}><g transform="translate(0 -92)">{[[-30, -40, "#e2705a"], [2, -66, "#fffaf0"], [32, -38, "#f2a7a0"]].map(([fx, fy, c], i) => <Flor7 key={i} x={fx as number} y={(fy as number) + 3 * s_(a * 2.2 + i + x)} s={1.3} cor={c as string} />)}</g><path d="M-26 -96 L26 -96 Q18 -76 38 -52 Q52 -16 26 4 L-26 4 Q-52 -16 -38 -52 Q-18 -76 -26 -96 Z" fill="#7fa3c4" {...J} /></g>;
  return <g>{[jarro(150), taca(330), uva(560), taca(700), pao(890, 1.1), jarro(1070), taca(1220), pao(1370, 0.9), uva(1700), taca(1830)]}</g>;
};

/** sala de casa de dia: parede clara, janela com sol, quadro, planta, piso de madeira */
export const Sala7: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-300} y={-300} width={2520} height={1600} fill="#fbe6b8" />
  {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-240 + i * 112} -300 L${-240 + i * 112} 900`} stroke="#f3d596" strokeWidth={30} />)}
  <rect x={-300} y={880} width={2520} height={500} fill="#d9a566" /><path d="M-300 880 L2220 880 M-300 960 L2220 960 M-300 1050 L2220 1050" stroke={L} strokeWidth={4} opacity={0.35} />
  <g filter="url(#t2)">
    <rect x={760} y={130} width={400} height={340} rx={16} fill="#a9d6ea" {...J} strokeWidth={14} />
    <circle cx={1070} cy={220} r={48} fill="#fbe2a0" {...J} />
    <path d="M768 400 Q880 320 970 390 Q1060 340 1152 392 L1152 462 L768 462 Z" fill="#a9c77f" {...J} />
    <path d="M960 130 L960 470 M760 300 L1160 300" stroke={L} strokeWidth={9} />
    {[-1, 1].map((l) => <path key={l} d={`M${960 + l * 214} 106 L${960 + l * 292} 106 Q${960 + l * 262} 300 ${960 + l * 300 + 6 * s_(a * 1.6 + l)} 500 L${960 + l * 214} 490 Q${960 + l * 240} 300 ${960 + l * 214} 106 Z`} fill="#e2705a" {...J} />)}
    <path d="M640 106 L1280 106" stroke={L} strokeWidth={14} strokeLinecap="round" />
    <g transform="translate(1560 250) rotate(2)"><rect x={-120} y={-100} width={240} height={200} fill="#fffaf0" {...J} strokeWidth={12} /><Coracao7 x={0} y={-6} s={2.2} /></g>
    <g transform="translate(1850 880)"><path d="M-60 -110 L60 -110 L44 0 L-44 0 Z" fill="#c25a41" {...J} />{[-44, -20, 6, 30, 48].map((g, i) => <path key={g} transform={`translate(0 -108) rotate(${g + 3 * s_(a * 1.8 + i)})`} d="M0 0 C-34 -60 -24 -150 0 -190 C24 -150 34 -60 0 0 Z" fill={i % 2 ? "#8fb36a" : "#7f9c5c"} {...J} />)}</g>
  </g>
</g>;
