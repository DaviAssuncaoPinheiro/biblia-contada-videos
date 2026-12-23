// Ep. 33 — peças da PARTE 5 (item 3, QUEM VOCÊ VAI SER): vaso com broto, árvore de amanhã, cachos, anjo sentado, muro, soldadinhos, amanhecer, livro, foto velha, etiqueta de ERRO e pedrinha branca.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin, abs = Math.abs;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** vaso de barro com um brotinho; base em (0,0), ~230 de altura, ~270 de largura. `tag` = plaquinha no vaso */
export const Vaso5: React.FC<{ a: number; tag?: string; s?: number }> = ({ a, tag, s = 1 }) => <g transform={`scale(${s})`}>
  <g transform={`translate(0 -205) rotate(${5 * s_(a * 3)})`}><path d="M0 10 Q-6 -30 0 -74" stroke={L} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M0 10 Q-6 -30 0 -74" stroke="#7ba35a" strokeWidth={8} fill="none" strokeLinecap="round" />{[-1, 1].map((l) => <path key={l} d={`M0 -68 q${l * 20} -46 ${l * 66} -34 q${-l * 10} 40 ${-l * 66} 34 Z`} fill="#94bb6c" {...J} strokeWidth={5} />)}</g>
  <path d="M-112 -176 L112 -176 L84 0 L-84 0 Z" fill="#c98a5a" {...J} strokeWidth={7} /><path d="M-134 -220 L134 -220 L128 -170 L-128 -170 Z" fill="#d99c6c" {...J} strokeWidth={7} /><path d="M-116 -220 Q0 -244 116 -220" fill="#8a5631" {...J} strokeWidth={5} /><path d="M-100 -160 L-80 -24" stroke="#e3ab7e" strokeWidth={12} strokeLinecap="round" />
  {tag && <g transform="translate(0 -92) rotate(-3)"><path d="M-112 -46 L112 -50 L114 44 L-110 48 Z" fill="#fffaf0" {...J} strokeWidth={5} /><text y={26} fontFamily={FONTE.titulo} fontSize={78} fill="#c8392b" textAnchor="middle">{tag}</text></g>}
</g>;

/** regador azul; origem = alça */
export const Regador5: React.FC<{ a: number; agua?: boolean }> = ({ a, agua = true }) => <g transform="rotate(14)"><path d="M-6 -16 Q22 -50 52 -16" fill="none" stroke={L} strokeWidth={14} /><path d="M-6 -16 Q22 -50 52 -16" fill="none" stroke="#7fa3c4" strokeWidth={6} /><path d="M-10 -16 L56 -16 L50 46 L-4 46 Z" fill="#7fa3c4" {...J} /><path d="M52 8 L104 -22 L112 -8 L54 30 Z" fill="#7fa3c4" {...J} />{agua && [0, 1, 2, 3].map((i) => { const u = (a * 2.2 + i / 4) % 1; return <path key={i} transform={`translate(${116 + 46 * u + (i % 2) * 8} ${-12 + 92 * u * u})`} d="M0 -9 q8 12 0 16 q-8 -4 0 -16 Z" fill="#a9dbe8" stroke={L} strokeWidth={2.6} />; })}</g>;

/** árvore de AMANHÃ: copa grande com frutos; base (0,0), ~560 de altura */
export const Arvore5: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`scale(${s}) rotate(${1.2 * s_(a * 2)})`}>
  <path d="M-42 0 Q-22 -130 -38 -270 L38 -270 Q22 -130 46 0 Z" fill="#a8683a" {...J} strokeWidth={7} />
  <path d="M-170 -230 C-280 -250 -270 -400 -170 -410 C-190 -520 -40 -580 20 -510 C90 -580 220 -520 190 -420 C290 -400 280 -250 170 -236 C150 -170 40 -180 10 -224 C-40 -170 -150 -170 -170 -230 Z" fill="#8fc06a" {...J} strokeWidth={8} />
  <path d="M-180 -330 q10 -50 60 -60 M-40 -470 q40 -34 80 -6 M120 -380 q34 6 40 44" stroke="#b5d98c" strokeWidth={14} fill="none" strokeLinecap="round" />
  {[[-140, -300], [-60, -420], [70, -450], [150, -310], [20, -320], [-20, -250]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={24} fill="#e2453a" {...J} /><circle cx={x - 8} cy={y - 8} r={6} fill="#ffe9e0" /></g>)}
</g>;

/** cacho de uva */
export const Cacho5: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -20 Q6 -44 24 -48" stroke={L} strokeWidth={7} fill="none" />{[[-22, 0], [2, -4], [26, 0], [-10, 22], [14, 22], [2, 44]].map(([u, v], i) => <circle key={i} cx={u} cy={v} r={16} fill="#8a6bab" {...J} strokeWidth={4} />)}</g>;

/** manto comprido de quem senta na borda (cai até os pés, que balançam); (0,0) = borda */
export const PernasSentado5: React.FC<{ a: number; cor?: string; pele?: string }> = ({ a, cor = "#fffdf6", pele = "#f6d2b0" }) => <g>
  <g transform={`rotate(${2.5 * s_(a * 3)})`}>
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 48} cy={196 + 5 * s_(a * 3 + l * 2)} rx={32} ry={20} fill={pele} {...J} />)}
    <path d="M-110 -18 Q0 -34 110 -18 L122 178 Q62 198 0 182 Q-62 198 -122 178 Z" fill={cor} {...J} />
    <path d="M-106 166 Q-60 182 -4 168 M4 168 Q60 182 106 166" fill="none" stroke="#f2c94c" strokeWidth={11} strokeLinecap="round" />
    <path d="M-46 34 L-58 150 M0 46 L0 160 M46 34 L58 150" stroke={L} strokeWidth={3.5} opacity={0.3} strokeLinecap="round" />
  </g>
</g>;

/** muro de pedra claro ao sol (fundo inteiro) */
export const Muro5: React.FC = () => <g><rect x={-200} y={-200} width={2400} height={1200} fill="#ecd9ac" />{Array.from({ length: 8 }, (_, r) => Array.from({ length: 10 }, (_, c) => <path key={`${r}-${c}`} d={`M${-180 + c * 250 + (r % 2) * 125} ${-60 + r * 132} q110 -10 224 0 q10 56 -2 108 q-112 10 -222 0 q-12 -54 0 -108 Z`} fill={(r * 3 + c) % 4 === 0 ? "#e2ca94" : "#f3e3bb"} stroke="#b89c68" strokeWidth={5} strokeLinejoin="round" />))}<rect x={-200} y={950} width={2400} height={400} fill="#c99d60" /><path d="M-200 950 L2200 950" stroke={L} strokeWidth={6} /></g>;

/** soldadinho; pés em (0,0), ~150 de altura. `anda` balança as pernas */
export const Soldado5: React.FC<{ a: number; f?: number; s?: number; cor?: string; anda?: boolean; lanca?: boolean }> = ({ a, f = 0, s = 1, cor = "#c8674c", anda, lanca = true }) => { const p = anda ? 12 * s_(a * 11 + f) : 0; return <g transform={`scale(${s}) translate(0 ${-3 * abs(s_(a * (anda ? 11 : 3) + f))})`}>
  <path d={`M-14 -34 L${-16 - p} -2 M14 -34 L${16 + p} -2`} stroke={L} strokeWidth={13} strokeLinecap="round" />
  {lanca && <g><path d="M38 -6 L38 -156" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M38 -178 L28 -152 L48 -152 Z" fill="#cfd6da" {...J} strokeWidth={4} /></g>}
  <path d="M-30 -92 Q0 -104 30 -92 L36 -30 Q0 -22 -36 -30 Z" fill={cor} {...J} strokeWidth={5} /><path d="M-32 -56 L32 -56" stroke="#8a5631" strokeWidth={9} />
  <circle cy={-118} r={27} fill="#e0b08a" {...J} strokeWidth={5} /><path d="M-30 -120 Q-32 -156 0 -156 Q32 -156 30 -120 Q0 -134 -30 -120 Z" fill="#b9a98c" {...J} strokeWidth={5} /><circle cx={-9} cy={-114} r={4} fill={L} /><circle cx={9} cy={-114} r={4} fill={L} />
</g>; };

/** céu dourado de amanhecer com sol nascendo e um morro */
export const Amanhecer5: React.FC<{ a: number }> = ({ a }) => <g><rect x={-200} y={-200} width={2400} height={1500} fill="#bfe0ec" /><rect x={-200} y={180} width={2400} height={200} fill="#f8e8b8" /><rect x={-200} y={360} width={2400} height={900} fill="#f9d98c" />
  <g transform="translate(1520 470)"><ellipse rx={420} ry={340} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" />{Array.from({ length: 13 }, (_, i) => <path key={i} transform={`rotate(${-90 + i * 15 + 3 * s_(a)})`} d="M-14 -150 L0 -330 L14 -150 Z" fill="#fff3bf" />)}<circle r={130} fill="#ffe08a" {...J} strokeWidth={6} /></g>
  {[[360, 200, 1], [1060, 130, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 14 * s_(a * 0.6 + i)} ${y}) scale(${s})`} d="M-120 20 q-10 -46 46 -46 q14 -44 74 -30 q50 -30 82 22 q56 0 46 54 Z" fill="#fffdf6" {...J} />)}
  <path d="M-200 640 Q240 520 660 610 T1500 590 Q1850 540 2120 610 L2120 1300 L-200 1300 Z" fill="#c9d59a" {...J} /></g>;

/** livro aberto grande, ~1300×560, centro na origem */
export const Livro5: React.FC<{ a: number; folheia?: number; children?: React.ReactNode }> = ({ a, folheia = 1, children }) => <g>
  <path d="M-690 -270 L0 -240 L690 -270 L706 310 L0 350 L-706 310 Z" fill="#8a5631" {...J} strokeWidth={8} />
  <path d="M-650 -296 Q-330 -350 0 -262 L0 312 Q-330 240 -650 290 Z" fill="#fbf1d6" {...J} strokeWidth={6} /><path d="M650 -296 Q330 -350 0 -262 L0 312 Q330 240 650 290 Z" fill="#fffaf0" {...J} strokeWidth={6} />
  <path d="M0 -262 L0 312" stroke={L} strokeWidth={7} />
  {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-590 ${-200 + i * 76} Q-330 ${-240 + i * 76} -70 ${-190 + i * 76}`} stroke="#c9b48c" strokeWidth={11} fill="none" strokeLinecap="round" />)}
  {folheia < 1 && <path d={`M0 -262 Q${lerpN(-330, 330, folheia)} ${-350 - 130 * s_(Math.PI * folheia)} ${lerpN(-650, 650, folheia)} -296 L${lerpN(-650, 650, folheia)} 290 Q${lerpN(-330, 330, folheia)} ${240 - 130 * s_(Math.PI * folheia)} 0 312 Z`} fill="#fbf1d6" {...J} strokeWidth={6} />}
  {children}
</g>;
function lerpN(a: number, b: number, k: number) { return a + (b - a) * k; }

/** etiqueta colada "ERRO", ~230×130, centro na origem */
export const Erro5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => s <= 0 ? null : <g transform={`rotate(${rot}) scale(${s})`}><path d="M-116 -62 L114 -68 L120 60 L-110 66 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M-116 -62 L114 -68 L115 -40 L-115 -34 Z" fill="#e2453a" {...J} /><text y={42} fontFamily={FONTE.titulo} fontSize={88} fill="#c8392b" textAnchor="middle">ERRO</text></g>;

/** pedrinha branca com aro dourado e uma estrela, raio ~60 */
export const Pedrinha5: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`scale(${s})`}><circle r={130 + 10 * s_(a * 4)} fill="#ffe9a0" opacity={0.85} filter="url(#bri2)" /><path d="M-66 -12 Q-58 -58 0 -60 Q64 -56 68 0 Q62 52 0 54 Q-70 48 -66 -12 Z" fill="#fffdf6" stroke="#e0a53a" strokeWidth={13} /><path d="M-66 -12 Q-58 -58 0 -60 Q64 -56 68 0 Q62 52 0 54 Q-70 48 -66 -12 Z" fill="none" {...J} strokeWidth={4} /><path d="M0 -32 L9 -10 L33 -9 L14 6 L21 30 L0 16 L-21 30 L-14 6 L-33 -9 L-9 -10 Z" fill="#f2c94c" {...J} strokeWidth={4} /></g>;
