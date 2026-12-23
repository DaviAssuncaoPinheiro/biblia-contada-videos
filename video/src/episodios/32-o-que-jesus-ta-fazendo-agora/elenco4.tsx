// Ep. 32 — peças da PARTE 4 (SEU LUGAR): capacete e avental, rua das casinhas de luz, oficina de Nazaré, porta do quarto, tralha dos fundos, mala, mão estendida.
import React from "react";
import { Nuvem2, Sol2 } from "../../estilo/v2/cenario2";
import { ChaoNuvem } from "../27-nao-vai-existir-no-ceu/kit27";

const L = "#3b2416", s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** capacete de obra + lápis na orelha da ovelha (use em objFrente; `incl` igual ao da ovelha) */
export const Capacete4: React.FC<{ incl?: number; vira?: number }> = ({ incl = 0, vira = 0 }) => <g transform={`rotate(${incl} 0 -134) translate(${vira * 4} 0)`}>
  <g transform="translate(84 -222) rotate(34)"><path d="M-8 -44 L8 -44 L8 30 L0 48 L-8 30 Z" fill="#f2c94c" {...J} strokeWidth={4} /><path d="M-8 30 L8 30 L0 48 Z" fill="#f3d7ac" {...J} strokeWidth={3} /><path d="M-8 -44 L8 -44 L8 -30 L-8 -30 Z" fill="#e2705a" {...J} strokeWidth={3} /></g>
  <path d="M-72 -252 Q-74 -318 0 -322 Q74 -318 72 -252 Z" fill="#f6b73c" {...J} strokeWidth={5} /><path d="M-14 -321 L-14 -262 L14 -262 L14 -321 Q0 -326 -14 -321 Z" fill="#fbd36a" {...J} strokeWidth={4} /><path d="M-92 -258 Q0 -274 92 -258 Q96 -240 82 -242 Q0 -256 -82 -242 Q-96 -240 -92 -258 Z" fill="#f6b73c" {...J} strokeWidth={5} /><path d="M-54 -284 q8 -18 26 -26" stroke="#fff6d6" strokeWidth={7} fill="none" strokeLinecap="round" />
</g>;
/** avental de carpinteiro (use em `frente` do Ps) */
export const Avental4: React.FC = () => <g><path d="M-44 -168 Q0 -156 44 -168" fill="none" stroke={L} strokeWidth={13} /><path d="M-44 -168 Q0 -156 44 -168" fill="none" stroke="#8a5631" strokeWidth={6} /><path d="M-38 -162 L38 -162 L48 -52 Q0 -40 -48 -52 Z" fill="#c08a52" {...J} strokeWidth={4} /><path d="M-24 -122 L24 -122 L22 -88 L-22 -88 Z" fill="#d6a46c" {...J} strokeWidth={3.4} /><path d="M-8 -122 L-10 -146 M8 -122 L12 -142" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M-8 -122 L-10 -146 M8 -122 L12 -142" stroke="#f2c94c" strokeWidth={3.6} strokeLinecap="round" /></g>;
/** dedos por cima do cabo (ponto do mundo) */
export const Dedos4: React.FC<{ x: number; y: number; s: number; cor?: string }> = ({ x, y, s, cor = "#ecbd96" }) => <g><circle cx={x} cy={y} r={13 * s} fill={cor} stroke={L} strokeWidth={4 * s} /><path d={`M${x - 8 * s} ${y - 3 * s} q${8 * s} ${5 * s} ${16 * s} 0`} fill="none" stroke={L} strokeWidth={2.4 * s} strokeLinecap="round" /></g>;
/** serragem voando a partir de (x,y) */
export const Serragem4: React.FC<{ a: number; x: number; y: number; n?: number }> = ({ a, x, y, n = 14 }) => <g>{Array.from({ length: n }, (_, i) => { const u = (a * 1.5 + i / n) % 1, d = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${x + d * u * (60 + (i % 5) * 34)} ${y - s_(Math.PI * u) * (60 + (i % 4) * 30) + u * u * 90}) rotate(${u * 400 + i * 40}) scale(${1 - 0.4 * u})`} d="M-14 0 q14 -16 26 0 q-8 12 -16 4" fill="none" stroke={i % 3 ? "#d99f5c" : "#a86b3c"} strokeWidth={8} strokeLinecap="round" />; })}</g>;

/** casinha de luz; base y=0, ~300 de largura, ~380 de altura */
export const Casinha4: React.FC<{ porta?: string; telhado?: string; luz?: boolean }> = ({ porta = "#c8674c", telhado = "#e9a75a", luz = true }) => <g>
  {luz && <ellipse cy={-180} rx={230} ry={230} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />}
  <path d="M70 -300 L70 -368 L108 -368 L108 -266 Z" fill="#dcae74" {...J} />
  <path d="M-130 0 L-130 -230 L130 -230 L130 0 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M-166 -216 L0 -366 L166 -216 Z" fill={telhado} {...J} strokeWidth={6} />
  <path d="M-42 0 L-42 -108 Q-42 -156 0 -156 Q42 -156 42 -108 L42 0 Z" fill={porta} {...J} strokeWidth={5} /><circle cx={22} cy={-70} r={7} fill="#f2c94c" {...J} strokeWidth={3} />
  {[-88, 88].map((x) => <g key={x}><path d={`M${x - 28} -90 L${x - 28} -152 Q${x} -186 ${x + 28} -152 L${x + 28} -90 Z`} fill="#ffe08a" {...J} /><path d={`M${x} -170 L${x} -90 M${x - 28} -126 L${x + 28} -126`} stroke={L} strokeWidth={3.4} /></g>)}
  <path d="M-58 0 L58 0 L70 18 L-70 18 Z" fill="#f6dc8e" {...J} />
</g>;
const PORTAS = ["#c8674c", "#6f93b8", "#7fa36b", "#d8b04e", "#b98bb0", "#4f9a94"];
const TELHAS = ["#e9a75a", "#d98a6a", "#8fb6c9", "#c9a45a"];
/** RUA DO CÉU: casinhas sem fim dos dois lados de um caminho claro que some no horizonte */
export const RuaCeu4: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#c4e3ee" /><ellipse cx={960} cy={470} rx={760} ry={420} fill="#fff6d6" opacity={0.9} filter="url(#bri2)" /><Nuvem2 x={1150 + 14 * s_(a * 0.5)} y={120} s={0.9} /><Nuvem2 x={460 - 12 * s_(a * 0.4)} y={270} s={0.7} />
  <ChaoNuvem y={620} a={a} />
  <path d="M930 560 L990 560 L1460 1200 L460 1200 Z" fill="#fbe6ae" {...J} />{[640, 730, 850, 1000].map((y, i) => <path key={y} d={`M${930 - (y - 560) * 0.72} ${y} L${990 + (y - 560) * 0.72} ${y}`} stroke="#e8c873" strokeWidth={4 + i} />)}
  <g filter="url(#t2)">{[5, 4, 3, 2, 1, 0].map((i) => { const k = Math.pow(0.72, i), y = 560 + 420 * k, dx = 100 + 640 * k; return [-1, 1].map((l) => <g key={`${i}${l}`} transform={`translate(${960 + l * dx} ${y}) scale(${1.15 * k})`}><Casinha4 porta={PORTAS[(i * 2 + (l > 0 ? 1 : 0)) % 6]} telhado={TELHAS[(i + (l > 0 ? 2 : 0)) % 4]} luz={i < 3} /></g>); })}</g>
</g>;

/** SALA CLARA (de dia): parede, janela com sol, chão a partir de y=900 */
export const Sala4: React.FC<{ a: number; parede?: string; lista?: string; janelaX?: number }> = ({ a, parede = "#f8e2b6", lista = "#f3d79c", janelaX = 1180 }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill={parede} />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 900`} stroke={lista} strokeWidth={30} />)}
  <g transform={`translate(${janelaX} 340)`}><rect x={-150} y={-190} width={300} height={320} rx={16} fill="#bfe2ee" {...J} strokeWidth={8} /><Sol2 x={60} y={-90} r={36} /><Nuvem2 x={-50 + 10 * s_(a)} y={40} s={0.7} /><path d="M0 -190 L0 130 M-150 -30 L150 -30" stroke={L} strokeWidth={7} /><path d="M-176 130 L176 130 L182 160 L-182 160 Z" fill="#fffaf0" {...J} /></g>
  <rect x={-200} y={900} width={2320} height={400} fill="#d9a566" /><path d="M-200 900 L2120 900 M-200 990 L2120 990 M-200 1090 L2120 1090" stroke={L} strokeWidth={4} opacity={0.5} />
</g>;

/** OFICINA DE NAZARÉ: parede de pedra clara, ferramentas, porta aberta pro sol (vão x 300..900); `gente` aparece lá fora */
export const Oficina4: React.FC<{ a: number; gente?: React.ReactNode }> = ({ a, gente }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#e9cb98" />{Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${-180 + (i % 10) * 232 + (Math.floor(i / 10) % 2) * 110} ${40 + Math.floor(i / 10) * 150} q70 -18 140 0`} fill="none" stroke="#cfa972" strokeWidth={7} strokeLinecap="round" />)}
  <clipPath id="p4porta"><path d="M300 900 L300 360 Q300 190 600 190 Q900 190 900 360 L900 900 Z" /></clipPath>
  <g clipPath="url(#p4porta)"><rect x={280} y={160} width={640} height={760} fill="#bfe2ee" /><Sol2 x={420} y={320} r={46} /><Nuvem2 x={740 + 16 * s_(a * 0.6)} y={290} s={0.8} /><path d="M280 640 Q520 540 720 620 T920 600 L920 920 L280 920 Z" fill="#c9dcae" {...J} /><path d="M430 640 L430 560 L520 560 L520 640 Z M790 610 L790 520 L880 520 L880 610 Z" fill="#fbf0d2" {...J} /><path d="M280 780 L920 770 L920 920 L280 920 Z" fill="#f0d8a4" {...J} />{gente}</g>
  <path d="M300 900 L300 360 Q300 190 600 190 Q900 190 900 360 L900 900" fill="none" stroke={L} strokeWidth={34} /><path d="M300 900 L300 360 Q300 190 600 190 Q900 190 900 360 L900 900" fill="none" stroke="#b9793f" strokeWidth={22} />
  <g transform="translate(1000 420)"><path d="M0 0 L860 0 L860 30 L0 30 Z" fill="#b9793f" {...J} />{[60, 180].map((x) => <g key={x} transform={`translate(${x} 30)`}><path d="M0 0 L0 110" stroke={L} strokeWidth={18} /><path d="M0 0 L0 110" stroke="#c98f5a" strokeWidth={9} /><path d="M-34 100 L34 100 L34 140 L-34 140 Z" fill="#8d9aa0" {...J} /></g>)}<g transform="translate(760 -2)"><path d="M-40 0 L-30 -70 L30 -70 L40 0 Z" fill="#c8674c" {...J} /></g></g>
  <rect x={-200} y={900} width={2320} height={400} fill="#c9955c" /><path d="M-200 900 L2120 900" stroke={L} strokeWidth={6} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${60 + i * 127} ${950 + (i % 3) * 40} q16 -20 32 0 q-10 16 -20 4`} fill="none" stroke="#e8bf88" strokeWidth={9} strokeLinecap="round" />)}
</g>;

/** PORTA do quarto no céu; base y=0, 480x800. `abre` 0..1 abre pra esquerda com luz */
export const Porta4: React.FC<{ abre?: number; a?: number; cor?: string }> = ({ abre = 0, a = 0, cor = "#6f93b8" }) => <g>
  <ellipse cy={-400} rx={420} ry={520} fill="#fff1b8" opacity={0.55 + 0.35 * abre} filter="url(#bri2)" />
  <path d="M-270 0 L-270 -650 Q-270 -860 0 -860 Q270 -860 270 -650 L270 0 Z" fill="#fffaf0" {...J} strokeWidth={7} />
  <path d="M-220 0 L-220 -640 Q-220 -810 0 -810 Q220 -810 220 -640 L220 0 Z" fill="#fff3b8" {...J} strokeWidth={5} />
  {abre > 0 && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 -360 L${-190 + i * 63} -700 L${-160 + i * 63} -700 Z`} fill="#fffdf0" opacity={0.7 + 0.3 * s_(a * 3 + i)} />)}
  <g transform={`translate(-220 0) scale(${1 - 0.76 * abre} 1) translate(220 0)`}><path d="M-220 0 L-220 -640 Q-220 -810 0 -810 Q220 -810 220 -640 L220 0 Z" fill={cor} {...J} strokeWidth={6} /><path d="M-170 -60 L-170 -330 L170 -330 L170 -60 Z" fill="none" stroke={L} strokeWidth={5} opacity={0.5} /><circle cx={160} cy={-390} r={22} fill="#f2c94c" {...J} /></g>
  <path d="M-310 0 L310 0 L330 34 L-330 34 Z" fill="#f6dc8e" {...J} strokeWidth={6} />
  {[-330, 330].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M-44 -90 L44 -90 L30 10 L-30 10 Z" fill="#e2705a" {...J} /><g transform={`translate(0 -90) rotate(${3 * s_(a * 2 + x)})`}>{[[-30, -50, "#f2c94c"], [28, -62, "#e2a0b8"], [0, -96, "#fffaf0"]].map(([px, py, c], i) => <g key={i}><path d={`M0 0 L${px} ${py}`} stroke="#6b9a5f" strokeWidth={8} />{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={(px as number) + 17 * Math.cos(r / 57.3)} cy={(py as number) + 17 * s_(r / 57.3)} r={13} fill={c as string} stroke={L} strokeWidth={3} />)}<circle cx={px as number} cy={py as number} r={10} fill="#c98f5a" stroke={L} strokeWidth={3} /></g>)}</g></g>)}
</g>;

/** tralha dos fundos */
export const Vassoura4b: React.FC = () => <g><path d="M0 -430 L0 -110" stroke={L} strokeWidth={28} strokeLinecap="round" /><path d="M0 -430 L0 -110" stroke="#c98f5a" strokeWidth={16} strokeLinecap="round" /><path d="M-34 -130 L34 -130 L74 6 L-74 6 Z" fill="#e6b84e" {...J} strokeWidth={6} /><path d="M-40 -96 L40 -96 M-44 -100 L-56 4 M-14 -90 L-18 4 M16 -90 L20 4 M46 -96 L58 4" stroke={L} strokeWidth={4} /></g>;
export const Balde4: React.FC = () => <g><path d="M-74 -136 Q0 -240 74 -136" fill="none" stroke={L} strokeWidth={9} /><path d="M-86 -136 L86 -136 L62 0 L-62 0 Z" fill="#9fb6c2" {...J} strokeWidth={6} /><ellipse cy={-136} rx={86} ry={18} fill="#6f8794" {...J} strokeWidth={5} /><path d="M-76 -90 L76 -90 M-68 -36 L68 -36" stroke="#5f7a86" strokeWidth={9} /></g>;
export const Teia4: React.FC = () => <g fill="none" stroke="#8d8478" strokeWidth={4} strokeLinecap="round"><path d="M0 0 L190 20 M0 0 L150 110 M0 0 L60 180" /><path d="M70 7 Q66 40 56 40 Q44 52 23 68 M140 15 Q130 74 111 81 Q90 100 45 134" /></g>;
/** colchão furado com mola saindo; base y=0, ~560 */
export const Colchao4: React.FC<{ a: number }> = ({ a }) => <g><path d="M-280 -30 Q-290 -140 -250 -150 Q-60 -110 90 -148 Q250 -180 284 -130 Q296 -30 260 -6 Q0 16 -260 0 Z" fill="#d8cbb0" {...J} strokeWidth={7} />{[-180, -80, 20, 120, 210].map((x) => <path key={x} d={`M${x} -124 q-8 60 4 118`} fill="none" stroke="#a99a7c" strokeWidth={9} />)}<path d="M-150 -92 q24 -30 52 -6 q-8 34 -40 26 Z M110 -70 q34 -22 46 10 q-20 30 -46 -10 Z" fill="#8a7a5c" {...J} /><g transform={`translate(-122 -96) rotate(${8 * s_(a * 9)})`}><path d="M0 0 q34 -14 0 -28 q-34 -14 0 -30 q34 -14 0 -30 q-20 -8 -4 -20" fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 0 q34 -14 0 -28 q-34 -14 0 -30 q34 -14 0 -30 q-20 -8 -4 -20" fill="none" stroke="#c3ced3" strokeWidth={5} strokeLinecap="round" /></g></g>;
export const Caixa4: React.FC = () => <g><path d="M-130 -200 L130 -200 L124 0 L-124 0 Z" fill="#c99a62" {...J} strokeWidth={7} /><path d="M-130 -200 L-190 -250 L-60 -262 L-6 -206 Z M130 -200 L188 -236 L70 -272 L6 -206 Z" fill="#dcb47c" {...J} strokeWidth={6} /><path d="M-24 -198 L-22 -120 L20 -124 L22 -198" fill="#e8d7b2" {...J} /><path d="M-70 -70 l40 40 M-30 -70 l-40 40" stroke="#8a5631" strokeWidth={8} /><path d="M-60 -226 l22 -76 l30 70 M40 -230 q30 -80 60 -10" fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" /></g>;
/** mala de viagem; origem = alça (mão) */
export const Mala4: React.FC = () => <g><path d="M-30 22 Q-30 -8 0 -8 Q30 -8 30 22" fill="none" stroke={L} strokeWidth={15} /><path d="M-30 22 Q-30 -8 0 -8 Q30 -8 30 22" fill="none" stroke="#8a5631" strokeWidth={6} /><rect x={-86} y={18} width={172} height={128} rx={18} fill="#c8674c" {...J} strokeWidth={6} /><path d="M-52 18 L-52 146 M52 18 L52 146" stroke="#8a3f2f" strokeWidth={14} /><path d="M-22 66 L22 62 L24 96 L-20 100 Z" fill="#fbf2de" {...J} /></g>;
/** colchonete enrolado, ~230 */
export const Colchonete4: React.FC = () => <g><rect x={-105} y={-46} width={210} height={92} rx={44} fill="#7fa36b" {...J} strokeWidth={5} /><ellipse cx={-70} cy={0} rx={30} ry={44} fill="#a9c77f" {...J} /><path d="M-70 -16 q18 4 12 22 q-10 14 -22 0 q-4 -12 8 -12" fill="none" stroke={L} strokeWidth={3.4} /><path d="M-18 -46 L-18 46 M48 -46 L48 46" stroke="#8a5631" strokeWidth={13} /></g>;
/** MÃO ESTENDIDA pra câmera (palma aberta); centro na palma, ~300 em s=1 */
export const MaoAberta4: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {[[-72, -46, -34, 108], [-30, -68, -10, 128], [20, -68, 8, 124], [66, -50, 28, 104]].map(([x, y, r, h], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M0 30 L0 ${-h + 40}`} stroke={L} strokeWidth={54} strokeLinecap="round" /><path d={`M0 30 L0 ${-h + 40}`} stroke="#ecbd96" strokeWidth={43} strokeLinecap="round" /></g>)}
  <g transform="translate(76 34) rotate(68)"><path d="M0 10 L0 -66" stroke={L} strokeWidth={64} strokeLinecap="round" /><path d="M0 10 L0 -66" stroke="#ecbd96" strokeWidth={53} strokeLinecap="round" /></g>
  <path d="M-96 -46 Q0 -96 92 -48 Q112 30 66 88 Q0 116 -62 84 Q-108 30 -96 -46 Z" fill="#ecbd96" {...J} strokeWidth={6} /><path d="M-92 -44 Q0 -80 88 -46" stroke="#ecbd96" strokeWidth={12} fill="none" />
  <path d="M-52 -6 Q0 22 50 -14 M-28 36 Q8 50 40 30" fill="none" stroke="#c98f6a" strokeWidth={6} strokeLinecap="round" />
</g>;
