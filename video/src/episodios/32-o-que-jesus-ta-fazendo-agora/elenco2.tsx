// Peças da parte 2 do ep. 32 (item 1, "orando por você"): a sala da ceia, o galo, os marcos da linha do tempo, Jerusalém e a beira da cama.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Nuvem2, Sol2 } from "../../estilo/v2/cenario2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const c01 = (x: number) => Math.max(0, Math.min(1, x));

/** sala da ceia: parede de pedra clara e janela de dia */
export const SalaCeia2: React.FC<{ a: number; id: string; jx?: number }> = ({ a, id, jx = 1180 }) => <g>
  <rect x={-200} y={-200} width={2320} height={1500} fill="#f3ddb0" />
  {[[80, 330], [420, 140], [1680, 640], [1780, 260], [180, 720], [760, 90], [1620, 90]].map(([x, y], i) => <g key={i} fill="none" stroke="#dcbf85" strokeWidth={6} strokeLinecap="round"><path d={`M${x} ${y} h110 M${x + 40} ${y + 44} h120`} /></g>)}
  <g transform={`translate(${jx} 420)`}><path d="M-190 210 L-190 -70 Q-190 -240 0 -240 Q190 -240 190 -70 L190 210 Z" fill="#bfe2ee" {...J} strokeWidth={9} /><clipPath id={id}><path d="M-186 206 L-186 -70 Q-186 -236 0 -236 Q186 -236 186 -70 L186 206 Z" /></clipPath><g clipPath={`url(#${id})`}><Sol2 x={80} y={-100} r={46} /><Nuvem2 x={-60 + 16 * s_(a * 0.8)} y={60} s={0.85} /><path d="M-200 150 Q-60 90 60 150 Q130 110 200 140 L200 220 L-200 220 Z" fill="#a9c77f" {...J} /></g><path d="M0 -236 L0 210 M-188 10 L188 10" stroke={L} strokeWidth={8} /><path d="M-224 206 L224 206 L230 246 L-230 246 Z" fill="#dcae74" {...J} strokeWidth={6} /></g>
</g>;

/** lamparina de barro APAGADA com fiapo de fumaça; base na origem */
export const LamparinaApagada2: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`scale(${s})`}>
  <path d={`M28 -22 q${8 * s_(a * 3)} -18 0 -34 q-10 -16 2 -32`} fill="none" stroke="#a89c8a" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  <path d="M-34 -16 C-34 -24 -10 -24 0 -21 C10 -24 24 -24 32 -20 C44 -28 56 -16 44 -8 C38 -4 32 -5 30 -9 C24 0 -26 2 -34 -16 Z" fill="#b47543" {...J} /><path d="M-22 0 L18 0" stroke={L} strokeWidth={5} strokeLinecap="round" /><path d="M36 -20 L32 -30" stroke={L} strokeWidth={4} strokeLinecap="round" />
</g>;

/** GALO (~260 de altura), pés na origem, virado pra ESQUERDA; `canta` 0..1 estica o pescoço e abre o bico */
export const Galo2: React.FC<{ canta?: number; s?: number; a?: number }> = ({ canta = 0, s = 1, a = 0 }) => { const k = c01(canta); return <g transform={`scale(${s})`}>
  <path d="M-12 -52 L-16 0 M-16 0 l-22 4 M-16 0 l14 6 M26 -52 L30 0 M30 0 l-22 4 M30 0 l16 5" stroke="#e8a02f" strokeWidth={10} strokeLinecap="round" fill="none" />
  <g transform={`rotate(${3 * s_(a * 3)} 40 -90)`}>{[["#3f6f8f", "M40 -100 C80 -230 190 -230 190 -130 C160 -180 110 -150 90 -90 Z"], ["#5f8f5a", "M46 -92 C110 -180 214 -150 188 -66 C172 -120 118 -110 84 -70 Z"], ["#c8452f", "M46 -80 C110 -130 200 -70 156 -14 C158 -70 110 -70 70 -60 Z"]].map(([c, d]) => <path key={c} d={d} fill={c} {...J} strokeWidth={5} />)}</g>
  <path d="M-66 -128 C-78 -70 -40 -38 14 -40 C74 -42 100 -86 82 -126 C52 -106 6 -116 -18 -150 Z" fill="#d9772f" {...J} strokeWidth={5.5} />
  <path d="M-12 -96 C20 -112 58 -104 60 -80 C40 -56 4 -62 -12 -96 Z" fill="#b95b24" {...J} />
  <g transform={`rotate(${22 * k} -40 -130)`}>
    <path d="M-72 -118 C-76 -150 -66 -170 -70 -200 C-70 -230 -44 -248 -20 -234 C4 -220 -8 -180 2 -150 C10 -128 -20 -100 -72 -118 Z" fill="#f2a83c" {...J} strokeWidth={5.5} />
    <path d="M-66 -234 C-78 -262 -54 -270 -48 -250 C-48 -278 -22 -276 -24 -250 C-10 -268 6 -250 -12 -232 Z" fill="#d8392b" {...J} />
    <path d="M-68 -186 C-84 -176 -80 -146 -66 -152 C-56 -158 -58 -176 -62 -188 Z" fill="#d8392b" {...J} />
    <path d={`M-66 -214 L-108 ${-208 - 16 * k} L-68 -200 Z`} fill="#f6c945" {...J} />
    <path d={`M-68 -198 L-${102 - 4 * k} ${-198 + 16 * k} L-66 -188 Z`} fill="#e8a02f" {...J} />
    {k > 0.3 ? <path d="M-58 -216 q8 -9 16 0" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /> : <><circle cx={-50} cy={-216} r={8} fill={L} /><circle cx={-53} cy={-219} r={2.6} fill="#fff" /></>}
  </g>
</g>; };

/** muro de pedra clara: topo em y, de x até fora da tela */
export const Muro2: React.FC<{ x: number; y: number }> = ({ x, y }) => <g><path d={`M${x} ${y} L2200 ${y - 8} L2200 1300 L${x} 1300 Z`} fill="#d8c39a" {...J} strokeWidth={6} />{Array.from({ length: 6 }, (_, r) => <g key={r}><path d={`M${x} ${y + 40 + r * 92} L2200 ${y + 36 + r * 92}`} stroke={L} strokeWidth={3} opacity={0.4} />{Array.from({ length: 7 }, (_, i) => { const xx = x + 80 + i * 190 + (r % 2) * 90; return <path key={i} d={`M${xx} ${y + 40 + r * 92} l4 92`} stroke={L} strokeWidth={3} opacity={0.4} />; })}</g>)}<path d={`M${x - 22} ${y - 30} L2200 ${y - 38} L2200 ${y + 4} L${x - 22} ${y + 10} Z`} fill="#e9d7ae" {...J} strokeWidth={6} /></g>;

/** placa de madeira fincada: centro da tábua na origem, estaca até +alt */
export const PlacaChao2: React.FC<{ txt: string; w?: number; alt?: number; tam?: number }> = ({ txt, w = 600, alt = 420, tam = 150 }) => <g>
  <path d={`M-30 60 L30 60 L26 ${alt} L0 ${alt + 46} L-26 ${alt} Z`} fill="#a86b3c" {...J} strokeWidth={6} />
  <path d={`M${-w / 2} -104 L${w / 2} -112 L${w / 2 + 8} 102 L${-w / 2 - 4} 108 Z`} fill="#dcae74" {...J} strokeWidth={8} /><path d={`M${-w / 2 + 24} -82 L${w / 2 - 24} -88 L${w / 2 - 18} 80 L${-w / 2 + 24} 84 Z`} fill="#fffaf0" {...J} />
  <text y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill="#c8392b" textAnchor="middle">{txt}</text>
  {[[-w / 2 + 12, -92], [w / 2 - 12, -98], [-w / 2 + 14, 92], [w / 2 - 8, 88]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill="#8d9aa0" stroke={L} strokeWidth={3} />)}
</g>;

/** marco da linha do tempo: disco com desenho num poste; `aceso` 0..1. Centro do disco na origem, poste até +300 */
export const Marco2: React.FC<{ tipo: "oracao" | "erro" | "choro" | "ajuda"; aceso?: number; a?: number }> = ({ tipo, aceso = 0, a = 0 }) => { const k = c01(aceso), on = k > 0.5; return <g>
  {on && <circle r={190} fill="#fff1a8" opacity={0.9 * k} filter="url(#bri2)" />}
  <path d="M-18 80 L18 80 L20 300 L-20 300 Z" fill="#a86b3c" {...J} strokeWidth={5} />
  <g transform={`scale(${1 + 0.1 * s_(Math.PI * k)})`}><circle r={112} fill={on ? "#ffe680" : "#e9e0cb"} {...J} strokeWidth={8} /><circle r={88} fill="#fffaf0" {...J} />
    {tipo === "oracao" && <g>{[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d="M2 -58 C16 -46 24 -20 26 8 L44 42 L18 60 L2 34 Z" fill="#ecbd96" {...J} /><path d="M20 58 L46 40 L60 62 L34 80 Z" fill="#fffaf0" {...J} /></g>)}</g>}
    {tipo === "erro" && <g><path d="M-34 -46 L-6 -46 L-16 -10 L6 14 L-8 56 L-22 56 C-60 40 -62 -8 -34 -24 Z" fill="#c98f5a" {...J} /><path d="M10 -48 L34 -46 L34 -24 C62 -8 58 40 24 56 L8 56 L24 12 L2 -12 Z" fill="#c98f5a" {...J} /></g>}
    {tipo === "choro" && <path transform={`translate(0 ${4 * s_(a * 5)})`} d="M0 -62 C26 -20 44 2 44 24 C44 52 24 66 0 66 C-24 66 -44 52 -44 24 C-44 2 -26 -20 0 -62 Z" fill="#8fc7e0" {...J} strokeWidth={6} />}
    {tipo === "ajuda" && <g transform={`rotate(${8 * s_(a * 7)} 0 50)`}><path d="M-34 60 L-36 8 L-52 -16 Q-46 -30 -32 -18 L-26 -8 L-28 -50 Q-18 -62 -10 -50 L-8 -14 L-4 -60 Q6 -72 14 -60 L14 -14 L20 -50 Q30 -60 38 -48 L34 -6 Q44 -24 52 -14 L34 30 L30 60 Z" fill="#ecbd96" {...J} /></g>}
  </g>
</g>; };

/** ruas de Jerusalém: casas claras em camadas e o piso de pedra a partir de y=800 */
export const Jerusalem2: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-200} y={-200} width={2320} height={1500} fill="#bfe0ec" /><Sol2 x={880} y={210} r={66} /><Nuvem2 x={300 + 20 * s_(a * 0.4)} y={320} s={1} /><Nuvem2 x={1150} y={300} s={0.8} />
  {[[-60, 470, 300, "#ecd6a2"], [220, 560, 260, "#e3c48e"], [470, 440, 330, "#f2deb0"], [790, 540, 280, "#e6c995"], [1060, 420, 320, "#f0d9a8"], [1370, 500, 300, "#e3c48e"], [1650, 390, 340, "#ecd6a2"]].map(([x, y, w, c], i) => <g key={i}><path d={`M${x} ${y} h${w} V860 H${x} Z`} fill={c as string} {...J} /><path d={`M${(x as number) - 10} ${y} h${(w as number) + 20} v-26 h${-(w as number) - 20} Z`} fill="#fbeac4" {...J} />{[0.22, 0.62].map((u) => <path key={u} d={`M${(x as number) + (w as number) * u} ${(y as number) + 110} v-44 q22 -28 44 0 v44 Z`} fill="#8a6c4d" {...J} strokeWidth={3.5} />)}</g>)}
  <path d="M-200 800 L2120 800 L2120 1300 L-200 1300 Z" fill="#ddc69a" {...J} strokeWidth={6} />
  {[860, 940, 1030].map((y, r) => <path key={y} d={`M-200 ${y} ${"h150 m60 0 ".repeat(12)}`} transform={`translate(${r * 70} 0)`} stroke="#c4a878" strokeWidth={6} fill="none" strokeLinecap="round" />)}
</g>;
/** degraus de pedra: topo em (x,y), 3 níveis */
export const Degraus2: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}>{[[240, 0], [330, 70], [430, 140]].map(([w, yy], i) => <path key={i} d={`M${-w} ${yy} L${w} ${yy - 4} L${w + 8} ${yy + 70} L${-w - 8} ${yy + 72} Z`} fill={["#f4e6c2", "#e9d7ae", "#dcc69a"][i]} {...J} strokeWidth={6} />)}</g>;

/** chama da fé, ~150; centro na origem */
export const Chama2: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => s <= 0 ? null : <g transform={`scale(${s})`}>
  <circle r={130} fill="#ffe27a" opacity={0.85} filter="url(#bri2)" />
  <path d={`M${8 * s_(a * 9)} -86 C36 -44 58 -18 52 20 C48 52 26 70 0 70 C-28 70 -52 50 -52 20 C-52 -6 -36 -20 -30 -40 C-22 -24 -14 -18 -8 -18 C-12 -44 -4 -66 ${8 * s_(a * 9)} -86 Z`} fill="#f2873a" {...J} strokeWidth={5} />
  <path d={`M${5 * s_(a * 11)} -26 C22 0 30 16 26 34 C22 52 12 58 0 58 C-14 58 -26 48 -26 32 C-26 14 -8 4 ${5 * s_(a * 11)} -26 Z`} fill="#fde27a" />
</g>;

/** quarto de hoje, de dia: parede, janela, criado-mudo. Chão em y=930 */
export const QuartoHoje2: React.FC<{ a: number; id: string }> = ({ a, id }) => <g>
  <rect x={-200} y={-200} width={2320} height={1500} fill="#dcecea" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-150 + i * 120} -200 L${-150 + i * 120} 930`} stroke="#d0e4e2" strokeWidth={32} />)}
  <rect x={-200} y={930} width={2320} height={400} fill="#d9a566" /><path d="M-200 930 L2120 930" stroke={L} strokeWidth={6} />
  <g transform="translate(1090 370)"><rect x={-170} y={-200} width={340} height={360} rx={12} fill="#bfe2ee" {...J} strokeWidth={9} /><clipPath id={id}><rect x={-166} y={-196} width={332} height={352} /></clipPath><g clipPath={`url(#${id})`}><Sol2 x={70} y={-100} r={44} /><Nuvem2 x={-60 + 18 * s_(a * 0.7)} y={40} s={0.8} /></g><path d="M0 -198 L0 158 M-168 -20 L168 -20" stroke={L} strokeWidth={8} /><path d="M-204 158 L204 158 L208 192 L-208 192 Z" fill="#fffaf0" {...J} strokeWidth={6} />{[-1, 1].map((l) => <path key={l} d={`M${l * 168} -230 Q${l * 250} -30 ${l * (214 + 8 * s_(a * 1.3))} 150 L${l * 262} 150 Q${l * 290} -60 ${l * 240} -230 Z`} fill="#f2c063" {...J} />)}<path d="M-270 -232 L270 -232" stroke={L} strokeWidth={12} strokeLinecap="round" /></g>
</g>;
/** CAMA de lado a lado, centro x=0, colchão em y=0. "tras" antes da pessoa; "frente" = colchão + pernas dobradas de quem senta na beira */
export const Cama2: React.FC<{ parte: "tras" | "frente"; pernas?: string }> = ({ parte, pernas }) => parte === "tras"
  ? <g><path d="M-520 330 L-520 -250 Q-520 -290 -480 -290 Q-440 -290 -440 -250 L-440 330 Z" fill="#b9793f" {...J} strokeWidth={7} /><path d="M-440 -70 L480 -70 L480 0 L-440 0 Z" fill="#a9d6ea" {...J} strokeWidth={6} /><path d="M-430 -60 Q-440 -170 -340 -166 Q-236 -170 -240 -60 Q-340 -40 -430 -60 Z" fill="#fffdf6" {...J} strokeWidth={6} /></g>
  : <g><path d="M-446 -6 Q0 14 486 -6 L492 120 L-446 124 Z" fill="#a9d6ea" {...J} strokeWidth={6} /><path d="M-200 10 q-16 50 4 106 M300 8 q18 50 0 108" stroke="#7fb6cf" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-450 122 L494 118 L494 196 L-450 200 Z" fill="#c98f5a" {...J} strokeWidth={6} /><path d="M430 196 L486 196 L478 300 L440 300 Z" fill="#b9793f" {...J} strokeWidth={6} />
    {pernas && [-1, 1].map((l) => <g key={l} transform={`translate(${l * 66} 0)`}><path d="M-52 -26 Q-54 -56 0 -56 Q54 -56 52 -26 L44 250 L-44 250 Z" fill={pernas} {...J} strokeWidth={6} /><path d="M-40 -16 Q0 10 40 -16" stroke={L} strokeWidth={4} fill="none" opacity={0.45} /><path d={`M${l > 0 ? -46 : -74} 300 Q${l > 0 ? -52 : -82} 240 0 236 Q${l > 0 ? 82 : 52} 240 ${l > 0 ? 74 : 46} 300 Z`} fill="#fffaf0" {...J} strokeWidth={6} /></g>)}</g>;
