// Ep. 32 — peças da PARTE 5 (item 3, SEGURANDO TUDO): as mãos grandes de Jesus, o que cabe nelas, o sol com cara, a poltrona, o apito, o balde, a boia.
import React from "react";
import { M as MASC } from "../../estilo/v2/ovelha2";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const PE = "#ecbd96";

const Dedo: React.FC<{ d: string; w?: number; cor?: string }> = ({ d, w = 62, cor = PE }) => <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={w + 11} /><path d={d} stroke={cor} strokeWidth={w} /></g>;
/** MÃO GRANDE de Jesus, palma pra cima, dedos apontando pra −x, manga branca saindo pra direita e pra baixo. Origem = meio da palma (o que ela segura apoia em y≈−4).
 *  Vai de x≈−290 até +190; a manga segue até fora da tela. A outra mão é a mesma com scale(-1,1). */
export const MaoG: React.FC = () => (
  <g>
    <Dedo d="M40 8 Q-90 4 -178 -88" w={54} cor="#dfab83" />
    <Dedo d="M50 34 Q-110 34 -232 -72" w={58} cor="#e3b18a" />
    <Dedo d="M60 62 Q-110 76 -258 -36" w={62} />
    <Dedo d="M150 14 Q112 -70 46 -92" w={60} cor="#e3b18a" />
    <path d="M196 -34 C120 -6 40 4 -40 -2 Q-120 22 -150 62 C-100 118 -30 138 50 134 C130 130 196 104 232 70 Z" fill={PE} />
    <path d="M-150 62 C-100 118 -30 138 50 134 C130 130 196 104 232 70" fill="none" {...J} strokeWidth={6} />
    <Dedo d="M70 90 Q-84 118 -224 6" w={64} />
    <path d="M30 70 Q120 92 190 50" fill="none" stroke={PE} strokeWidth={70} strokeLinecap="round" />
    <path d="M-20 40 Q70 52 150 14 M10 72 Q80 84 140 62" fill="none" stroke="#c68f68" strokeWidth={5} strokeLinecap="round" />
    <path d="M178 -50 C330 -20 520 190 760 560 L500 720 C390 470 290 250 190 112 Z" fill="#fffaf0" {...J} strokeWidth={8} />
    <path d="M300 70 Q420 220 520 420 M250 150 Q330 300 410 470" fill="none" stroke="#dccfb4" strokeWidth={8} strokeLinecap="round" />
    <path d="M170 -58 Q236 -34 254 -8 L214 128 Q176 120 160 96 Q212 30 170 -58 Z" fill="#f2c94c" {...J} strokeWidth={6} />
  </g>
);
/** as duas mãos em concha, centro (x,y); `ab` = meia distância */
export const Maos: React.FC<{ x: number; y: number; s?: number; ab?: number; a?: number }> = ({ x, y, s = 1, ab = 290, a = 0 }) => (
  <g transform={`translate(${x} ${y + 5 * s_(a * 1.8)})`}>
    <ellipse cy={-60} rx={720 * s} ry={300 * s} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />
    <g transform={`translate(${ab * s} 0) scale(${s})`}><MaoG /></g>
    <g transform={`translate(${-ab * s} 0) scale(${-s} ${s})`}><MaoG /></g>
  </g>
);

/** montanha com neve, ~300×240, base (0,0) */
export const Montanha: React.FC = () => <g><path d="M-160 0 L-36 -208 Q-20 -232 -4 -208 L44 -128 L66 -160 Q80 -178 94 -160 L170 0 Z" fill="#8fae7a" {...J} strokeWidth={6} /><path d="M-78 -138 L-36 -208 Q-20 -232 -4 -208 L32 -148 L6 -132 L-14 -156 L-38 -128 L-54 -150 Z" fill="#fffaf0" {...J} /><path d="M-34 -62 q12 10 24 0 M34 -62 q12 10 24 0" fill="none" {...J} strokeWidth={6} /><path d="M-8 -36 Q12 -14 32 -36" fill="none" {...J} strokeWidth={6} /></g>;
/** passarinho azul, ~130×120, pés em (0,0) */
export const Passarinho: React.FC<{ a: number }> = ({ a }) => <g><path d="M-14 -16 L-16 0 M18 -16 L20 0" {...J} strokeWidth={6} /><path d="M40 -54 L96 -76 L86 -36 Z" fill="#5f93b8" {...J} /><ellipse cx={4} cy={-58} rx={54} ry={46} fill="#8cc4e0" {...J} strokeWidth={5} /><path d="M-4 -56 Q30 -46 44 -62 Q34 -28 2 -34 Z" transform={`rotate(${-16 * Math.abs(s_(a * 12))} -4 -52)`} fill="#5f93b8" {...J} /><circle cx={-20} cy={-72} r={7} fill={L} /><circle cx={-22} cy={-75} r={2.4} fill="#fff" /><path d="M-46 -66 L-74 -56 L-46 -46 Z" fill="#f2b632" {...J} /></g>;
/** flor num vasinho de terra, ~160×240, base (0,0) */
export const FlorG: React.FC<{ a: number }> = ({ a }) => <g><path d="M-52 -60 L52 -60 L38 0 L-38 0 Z" fill="#d07a52" {...J} strokeWidth={5} /><path d="M-60 -78 L60 -78 L58 -56 L-58 -56 Z" fill="#e2906a" {...J} strokeWidth={5} /><g transform={`rotate(${4 * s_(a * 3)} 0 -70)`}><path d="M0 -74 Q-8 -120 0 -166" stroke="#5f8a4a" strokeWidth={11} fill="none" /><path d="M-2 -104 Q-46 -130 -58 -104 Q-32 -84 -2 -104 Z" fill="#8fb86a" {...J} />{[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx={0} cy={-216} rx={24} ry={38} transform={`rotate(${r} 0 -180)`} fill="#f29ab0" {...J} />)}<circle cy={-180} r={30} fill="#fbd65a" {...J} /><circle cx={-11} cy={-184} r={4.5} fill={L} /><circle cx={11} cy={-184} r={4.5} fill={L} /><path d="M-10 -172 q10 10 20 0" fill="none" {...J} strokeWidth={4} /></g></g>;

/** SOL com carinha; `boceja` 0..1 (boca abre, olhos fechados e bracinhos esticam) */
export const SolCara: React.FC<{ a: number; boceja?: number; r?: number }> = ({ a, boceja = 0, r = 190 }) => { const b = Math.max(0, Math.min(1, boceja)); return <g>
  <circle r={r * 1.9} fill="#fff0b0" opacity={0.75} filter="url(#bri2)" />
  <g transform={`rotate(${a * 8})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d={`M${r + 28} 0 L${r + (i % 2 ? 72 : 108)} 0`} stroke="#eaa436" strokeWidth={20} strokeLinecap="round" />)}</g>
  {b > 0.05 && [-1, 1].map((l) => <Dedo key={l} d={`M${l * r * 0.86} 20 Q${l * (r + 90)} ${20 - 40 * b} ${l * (r + 70 + 20 * b)} ${20 - 190 * b}`} w={40} cor="#fbd05a" />)}
  <circle r={r} fill="#fbd05a" {...J} strokeWidth={8} />
  {b > 0.35 ? <g fill="none" {...J} strokeWidth={11}><path d="M-92 -44 q26 20 52 0 M40 -44 q26 20 52 0" /></g> : <g>{[-64, 64].map((x) => <g key={x}><circle cx={x} cy={-42} r={20} fill={L} /><circle cx={x - 6} cy={-49} r={6.5} fill="#fff" /></g>)}</g>}
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 118} cy={18} rx={28} ry={17} fill="#f29a6a" opacity={0.75} />)}
  {b > 0.35 ? <g><ellipse cy={56} rx={34 + 10 * b} ry={62 * b} fill="#7a3327" {...J} strokeWidth={8} /><ellipse cy={56 + 36 * b} rx={24} ry={16 * b} fill="#ee9a8e" /></g> : <path d="M-60 34 Q0 100 60 34" fill="none" {...J} strokeWidth={11} />}
</g>; };
/** despertador de sinos, ~180, centro (0,0); `toca` 0..1 treme */
export const Despertador: React.FC<{ a: number; toca?: number }> = ({ a, toca = 0 }) => <g transform={`rotate(${toca * 11 * s_(a * 46)})`}><path d="M-46 62 L-66 96 M46 62 L66 96" {...J} strokeWidth={13} />{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 58} -70) rotate(${l * 38})`}><path d="M-40 12 Q-38 -34 0 -34 Q38 -34 40 12 Z" fill="#f2c94c" {...J} strokeWidth={6} /></g>)}<path d="M0 -84 L0 -108" {...J} strokeWidth={10} /><circle r={82} fill="#e2604a" {...J} strokeWidth={7} /><circle r={60} fill="#fffdf6" {...J} strokeWidth={5} /><path d="M0 0 L0 -40 M0 0 L28 14" {...J} strokeWidth={8} />{[0, 90, 180, 270].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -52 L0 -44" {...J} strokeWidth={5} />)}{toca > 0.1 && [-1, 1].map((l) => <path key={l} d={`M${l * 112} -82 q${l * 20} 20 ${l * 4} 46 M${l * 136} -100 q${l * 32} 32 ${l * 8} 76`} fill="none" {...J} strokeWidth={7} />)}</g>;
/** poltrona: "fundo" antes da pessoa, "frente" depois. Base (0,0), assento a y=−190 */
export const Poltrona: React.FC<{ parte: "fundo" | "frente"; cor?: string; cor2?: string }> = ({ parte, cor = "#6f9a78", cor2 = "#5d8565" }) => parte === "fundo"
  ? <g><path d="M-250 -150 L-262 -640 Q-262 -760 -140 -764 L140 -764 Q262 -760 262 -640 L250 -150 Z" fill={cor} {...J} strokeWidth={8} /><path d="M-200 -200 L-208 -630 Q-206 -706 -130 -708 L130 -708 Q206 -706 208 -630 L200 -200" fill="none" stroke={cor2} strokeWidth={14} /></g>
  : <g>{[-1, 1].map((l) => <path key={l} d={`M${l * 236} 0 L${l * 236} -360 Q${l * 240} -420 ${l * 300} -420 Q${l * 368} -420 ${l * 362} -350 L${l * 350} 0 Z`} fill={cor} {...J} strokeWidth={8} />)}<path d="M-240 -230 Q0 -262 240 -230 L240 -20 L-240 -20 Z" fill={cor} {...J} strokeWidth={8} /><path d="M-240 -140 Q0 -164 240 -140" fill="none" stroke={cor2} strokeWidth={10} />{[-300, 300].map((x) => <path key={x} d={`M${x - 20} 0 L${x + 20} 0 L${x + 12} 36 L${x - 12} 36 Z`} fill="#8a5631" {...J} />)}</g>;
/** apito, origem = bocal */
export const Apito: React.FC = () => <g><path d="M-6 -14 L44 -16 Q56 -40 84 -34 Q112 -22 108 10 Q100 40 70 38 Q46 34 44 10 L-6 10 Z" fill="#f2c94c" {...J} strokeWidth={5} /><circle cx={76} cy={4} r={11} fill={L} /></g>;
/** nota musical desenhada */
export const Nota: React.FC<{ cor?: string }> = ({ cor = "#3b2416" }) => <g><path d="M14 0 L14 -74 Q40 -64 42 -40" fill="none" stroke={cor} strokeWidth={9} strokeLinecap="round" /><ellipse rx={20} ry={15} transform="rotate(-24)" fill={cor} /></g>;
/** balde de madeira, origem = alça (mão) */
export const Balde: React.FC<{ cheio?: boolean }> = ({ cheio = true }) => <g><path d="M-42 34 Q0 -34 42 34" fill="none" {...J} strokeWidth={8} /><path d="M-50 30 L50 30 L36 116 L-36 116 Z" fill="#b9793f" {...J} strokeWidth={6} /><path d="M-46 54 L46 54 M-40 94 L40 94" stroke="#6b4329" strokeWidth={9} />{cheio && <ellipse cy={30} rx={50} ry={11} fill="#8cc4d6" {...J} />}</g>;
/** metade da FRENTE da boia (desenhar depois da ovelha, na mesma posição/escala dela) */
export const Boia: React.FC = () => <g fill="none" strokeLinecap="round"><path d="M-92 -92 Q-100 -36 0 -34 Q100 -36 92 -92" stroke={L} strokeWidth={46} /><path d="M-92 -92 Q-100 -36 0 -34 Q100 -36 92 -92" stroke="#fffaf0" strokeWidth={36} /><path d="M-92 -92 Q-100 -36 0 -34 Q100 -36 92 -92" stroke="#d8492f" strokeWidth={36} strokeDasharray="44 50" strokeLinecap="butt" /></g>;
/** casinha, ~300×270, base (0,0) */
export const Casinha: React.FC = () => <g><path d="M62 -210 L62 -270 L100 -270 L100 -180 Z" fill="#c98f5a" {...J} /><path d="M-120 0 L-120 -160 L120 -160 L120 0 Z" fill="#fbeed4" {...J} strokeWidth={6} /><path d="M-156 -148 L0 -272 L156 -148 Z" fill="#c25a41" {...J} strokeWidth={7} /><path d="M-30 0 L-30 -82 Q0 -110 30 -82 L30 0 Z" fill="#a8683a" {...J} />{[-76, 76].map((x) => <g key={x}><rect x={x - 26} y={-120} width={52} height={52} rx={6} fill="#a9d6ea" {...J} /><path d={`M${x} -120 L${x} -68 M${x - 26} -94 L${x + 26} -94`} stroke={L} strokeWidth={3.4} /></g>)}</g>;
/** maço de contas (boletos amarrados), ~190×170, base (0,0) */
export const Contas: React.FC = () => <g>{[[-8, 0], [7, -30], [-5, -60], [8, -90]].map(([r, y], i) => <g key={i} transform={`translate(0 ${y}) rotate(${r})`}><path d="M-92 -44 L92 -44 L92 0 L-92 0 Z" fill={i % 2 ? "#fffdf6" : "#f4ead2"} {...J} /><path d="M-70 -28 L10 -28 M-70 -14 L-20 -14 M40 -16 L70 -16" stroke={L} strokeWidth={4} opacity={0.45} /></g>)}<path d="M-6 -134 L-2 0" stroke="#d8392b" strokeWidth={16} /><circle cx={56} cy={-126} r={30} fill="#d8392b" {...J} /><text x={56} y={-113} fontSize={40} fontFamily="Arial Black, sans-serif" fill="#fffaf0" textAnchor="middle">$</text></g>;
