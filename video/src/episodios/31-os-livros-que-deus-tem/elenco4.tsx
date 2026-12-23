// Ep. 31 — peças da PARTE 4 (ninguém agradeceu): portão e quarto do palácio, rolo do reino, grilo, vassoura, poltrona, caixa da loja.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Nuvem2, Sol2 } from "../../estilo/v2/cenario2";

const L = "#3b2416", s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;

export const ELE4: Pre = { tunica: "#b9a07a", faixa: "#7a5a3a", cabeloTipo: "curto", cabelo: "#4a2f1f", barba: "cheia", barbaCor: "#4a2f1f", pele: PELE.morena };
export const ELA4: Pre = { mulher: true, tunica: "#d9a05c", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#f6e9c8", cabeloTipo: "longo", cabelo: "#3a2517", pele: PELE.media };
export const POVO4: Pre[] = [
  { tunica: "#8f8fb0", faixa: "#5e5a80", cabeca: "turbante", cabecaCor: "#e8d3a8", barba: "curta", barbaCor: "#2f2119", cabelo: "#2f2119", pele: PELE.media },
  { tunica: "#b0705c", faixa: "#6b3f30", cabeloTipo: "longo", cabelo: "#5a3923", barba: "cheia", barbaCor: "#5a3923", pele: PELE.morena },
  { mulher: true, tunica: "#7f9b84", faixa: "#4f6b54", cabeca: "veu", cabecaCor: "#e8c9a0", cabeloTipo: "longo", cabelo: "#2f2119", pele: PELE.media },
];
export const SERVO4: Pre = { tunica: "#4f9a94", faixa: "#d8b04e", cabeca: "turbante", cabecaCor: "#fbf2de", barba: "nenhuma", cabelo: "#2f2119", pele: PELE.morena };

/** VASSOURA de palha; origem = mão que segura em cima, desce até y=200 */
export const Vassoura4: React.FC = () => <g><path d="M0 -60 L0 130" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M0 -60 L0 130" stroke="#b9793f" strokeWidth={8} strokeLinecap="round" /><path d="M-18 118 L18 118 L44 200 L-44 200 Z" fill="#e6b84e" {...J} /><path d="M-20 140 L-28 196 M0 140 L0 196 M20 140 L28 196 M-22 132 L22 132" stroke={L} strokeWidth={3.4} /></g>;
/** cesta de pães; origem = centro da borda */
export const Paes4: React.FC = () => <g>{[[-34, -14], [2, -24], [36, -12]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx={30} ry={20} fill="#e3a75a" {...J} strokeWidth={4} /><path d={`M${x - 14} ${y - 8} l8 12 M${x + 4} ${y - 10} l8 12`} stroke="#9c5f28" strokeWidth={4} /></g>)}<path d="M-72 -6 L72 -6 L56 46 L-56 46 Z" fill="#b9793f" {...J} /><path d="M-64 14 L64 14 M-58 30 L58 30" stroke={L} strokeWidth={3} opacity={0.5} /></g>;

/** PORTÃO DO PALÁCIO persa: muro claro de tijolos azuis, arco, colunas; chão a partir de y=880 */
export const Palacio4: React.FC<{ id: string; a: number }> = ({ id, a }) => <g>
  <Ceu2 id={id} /><Sol2 x={1700} y={130} r={66} /><Nuvem2 x={1100 + 16 * s_(a * 0.4)} y={110} s={0.8} />
  <g filter="url(#t2)">
    <path d="M-200 900 L-200 270 L2120 270 L2120 900 Z" fill="#f3dfb2" {...J} strokeWidth={6} />
    {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${-200 + i * 112} 270 L${-200 + i * 112} 214 L${-144 + i * 112} 214 L${-144 + i * 112} 270`} fill="#f3dfb2" {...J} />)}
    <path d="M-200 310 L2120 310 L2120 390 L-200 390 Z" fill="#4f7fae" {...J} />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={-160 + i * 100} cy={350} r={20} fill="#f2c94c" stroke={L} strokeWidth={3.4} />)}
    <path d="M660 900 L660 620 Q660 420 960 420 Q1260 420 1260 620 L1260 900 Z" fill="#c98f5a" {...J} strokeWidth={9} /><path d="M700 900 L700 630 Q700 462 960 462 Q1220 462 1220 630 L1220 900 Z" fill="#8a5631" {...J} /><path d="M960 462 L960 900" stroke={L} strokeWidth={6} />{[760, 870, 1050, 1160].map((x) => [620, 720, 820].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={10} fill="#f2c94c" stroke={L} strokeWidth={3} />))}
    {[560, 1360].map((x) => <g key={x}><path d={`M${x - 46} 900 L${x - 40} 440 L${x + 40} 440 L${x + 46} 900 Z`} fill="#fffaf0" {...J} strokeWidth={6} />{[-18, 0, 18].map((d) => <path key={d} d={`M${x + d} 470 L${x + d} 870`} stroke={L} strokeWidth={3} opacity={0.3} />)}<path d={`M${x - 66} 440 L${x + 66} 440 L${x + 52} 396 L${x - 52} 396 Z`} fill="#f2c94c" {...J} /></g>)}
  </g>
  <rect x={-200} y={900} width={2400} height={400} fill="#e2c794" /><path d="M-200 900 L2200 900 M-200 990 L2200 990 M-200 1100 L2200 1100" stroke={L} strokeWidth={4} opacity={0.4} />
</g>;

/** QUARTO DO REI de manhã cedinho: janela com o sol nascendo; chão a partir de y=880 */
export const QuartoRei4: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#f4d9ae" />
  {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-160 + i * 150} -200 L${-160 + i * 150} 880`} stroke="#eecb96" strokeWidth={46} />)}
  <g filter="url(#t2)">
    <path d="M120 720 L120 440 Q120 260 320 260 Q520 260 520 440 L520 720 Z" fill="#bfe2f0" {...J} strokeWidth={12} /><path d="M126 640 Q220 590 330 640 T514 620 L514 714 L126 714 Z" fill="#b9cf86" {...J} /><circle cx={330} cy={590 - 6 * s_(a)} r={76} fill="#ffd45e" {...J} />{[-150, -110, -70, -30, 10, 50].map((g) => <path key={g} d="M96 0 L134 0" stroke="#e8a33d" strokeWidth={9} strokeLinecap="round" transform={`translate(330 590) rotate(${g - 40})`} />)}<path d="M126 650 Q220 610 330 660 T514 640 L514 714 L126 714 Z" fill="#a3be72" {...J} /><path d="M320 266 L320 720" stroke={L} strokeWidth={8} /><path d="M96 720 L544 720 L544 756 L96 756 Z" fill="#c98f5a" {...J} />
    <path d="M70 220 Q200 250 130 520 Q120 650 60 760 L20 220 Z M570 220 Q440 250 510 520 Q520 650 580 760 L620 220 Z" fill="#8b4f9f" {...J} /><path d="M0 214 L640 214" stroke="#f2c94c" strokeWidth={20} />
  </g>
  <rect x={-200} y={880} width={2400} height={400} fill="#c8774c" /><path d="M-200 880 L2200 880" stroke={L} strokeWidth={6} /><path d="M-200 940 L2200 940" stroke="#f2c94c" strokeWidth={22} opacity={0.8} />
</g>;

/** CAMA do rei: `tras` = cabeceira e travesseiro; `frente` = cobertor. Base y=0, ~760 */
export const CamaRei4: React.FC<{ parte: "tras" | "frente" }> = ({ parte }) => parte === "tras"
  ? <g><path d="M-400 0 L-400 -460 Q0 -600 400 -460 L400 0 Z" fill="#b9793f" {...J} strokeWidth={7} /><path d="M-356 -40 L-356 -432 Q0 -550 356 -432 L356 -40 Z" fill="#8b4f9f" {...J} />{[-400, 400].map((x) => <circle key={x} cx={x} cy={-480} r={30} fill="#f2c94c" {...J} />)}<path d="M-220 -200 Q-240 -350 -120 -340 L150 -346 Q250 -340 220 -200 Z" fill="#fffaf0" {...J} /></g>
  : <g><path d="M-420 -180 Q-200 -216 0 -190 Q200 -220 420 -180 L430 0 L-430 0 Z" fill="#c8392b" {...J} strokeWidth={7} /><path d="M-420 -180 Q-200 -216 0 -190 Q200 -220 420 -180 L422 -136 Q200 -176 0 -146 Q-200 -172 -422 -136 Z" fill="#fffaf0" {...J} /><path d="M-428 -54 L428 -54" stroke="#f2c94c" strokeWidth={18} />{[-300, -150, 0, 150, 300].map((x) => <path key={x} d={`M${x} -110 l22 22 l-22 22 l-22 -22 Z`} fill="#f2c94c" stroke={L} strokeWidth={3} />)}<path d="M-440 0 L440 0 L430 50 L-430 50 Z" fill="#8a5631" {...J} /></g>;

/** GRILO verdinho, ~110, base y=0 */
export const Grilo4: React.FC<{ a: number }> = ({ a }) => <g><path d="M-10 -24 L-40 -66 L-52 0 M14 -20 L26 0 M34 -24 L52 0" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /><ellipse cx={0} cy={-30} rx={44} ry={20} fill="#8fbf5a" {...J} /><circle cx={44} cy={-44} r={20} fill="#8fbf5a" {...J} /><circle cx={51} cy={-48} r={5} fill={L} /><path d={`M46 -62 q4 -36 ${30 + 5 * s_(a * 9)} -40 M38 -62 q-12 -34 ${6 + 5 * s_(a * 9 + 1)} -48`} fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" /></g>;

/** folhinha de calendário solta */
export const Folhinha4: React.FC<{ n: number }> = ({ n }) => <g><path d="M-70 -86 L70 -90 L74 86 L-68 90 Z" fill="#fffdf6" {...J} /><path d="M-70 -86 L70 -90 L71 -44 L-69 -40 Z" fill="#d8392b" {...J} /><text y={54} fontFamily={FONTE.titulo} fontSize={90} fill={L} textAnchor="middle">{n}</text></g>;

/** rolo aberto pendurado entre as mãos; topo em y=0, desce h */
export const Rolo4: React.FC<{ h: number; w?: number }> = ({ h, w = 180 }) => <g><path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 + 8} ${h} L${-w / 2 - 8} ${h} Z`} fill="#fbf1d6" {...J} />{Array.from({ length: Math.max(0, Math.floor((h - 30) / 34)) }, (_, i) => <path key={i} d={`M${-w / 2 + 24} ${32 + i * 34} q24 -7 48 0 t48 0 ${i % 3 ? "t36 0" : ""}`} fill="none" stroke="#8d7a63" strokeWidth={5} strokeLinecap="round" />)}{[0, h].map((y) => <g key={y}><path d={`M${-w / 2 - 24} ${y - 14} L${w / 2 + 24} ${y - 14} L${w / 2 + 24} ${y + 14} L${-w / 2 - 24} ${y + 14} Z`} fill="#c98f5a" {...J} /></g>)}</g>;

/** POLTRONA: `tras` = encosto; `frente` = cobertor no colo e braços. Base y=0 */
export const Poltrona4: React.FC<{ parte: "tras" | "frente"; sobe?: number }> = ({ parte, sobe = 1 }) => { const y = -150 - 90 * sobe; return parte === "tras"
  ? <g><path d="M-190 -60 L-190 -400 Q-190 -480 -90 -480 L90 -480 Q190 -480 190 -400 L190 -60 Z" fill="#c97a5a" {...J} strokeWidth={6} />{[-80, 80].map((x) => <circle key={x} cx={x} cy={-400} r={8} fill="#8a4a34" stroke={L} strokeWidth={3} />)}</g>
  : <g><path d={`M-150 ${y} Q-70 ${y - 26} 0 ${y} Q80 ${y + 22} 150 ${y - 8} L168 -10 Q0 16 -168 -10 Z`} fill="#8fb8d8" {...J} strokeWidth={6} />{[-90, 0, 90].map((x) => <path key={x} d={`M${x} ${y + 8} L${x * 1.1} -4`} stroke="#fffaf0" strokeWidth={14} opacity={0.75} />)}<path d={`M-156 ${y + 52} Q0 ${y + 78} 158 ${y + 44}`} stroke="#fffaf0" strokeWidth={14} opacity={0.75} fill="none" />{[-1, 1].map((l) => <path key={l} d={`M${l * 160} -4 L${l * 160} -190 Q${l * 162} -224 ${l * 204} -222 Q${l * 246} -220 ${l * 242} -184 L${l * 232} -4 Z`} fill="#c97a5a" {...J} strokeWidth={6} />)}</g>; };

/** LOJA: prateleiras ao fundo, chão em y=900 */
export const Loja4: React.FC = () => <g><rect x={-200} y={-200} width={2400} height={1500} fill="#cfe6df" /><g filter="url(#t2)">{[330, 520, 710].map((y, r) => <g key={y}>{Array.from({ length: 20 }, (_, i) => { const x = -100 + i * 112, h = 80 + ((i * 37 + r * 11) % 60); return <path key={i} d={`M${x} ${y} L${x} ${y - h} L${x + 70} ${y - h} L${x + 70} ${y} Z`} fill={["#e8a24a", "#e2705a", "#9ab86a", "#fffaf0", "#7fa3c4"][(i + r * 2) % 5]} stroke={L} strokeWidth={3.4} />; })}<path d={`M-200 ${y} L2120 ${y} L2120 ${y + 24} L-200 ${y + 24} Z`} fill="#c98f5a" {...J} /></g>)}</g><rect x={-200} y={900} width={2400} height={400} fill="#e9c795" /><path d="M-200 900 L2200 900" stroke={L} strokeWidth={5} /></g>;
/** BALCÃO com caixa registradora, base y=0, x -380..380, tampo em y=-300 */
export const Balcao4: React.FC = () => <g><path d="M-380 -300 L380 -300 L372 80 L-372 80 Z" fill="#b9793f" {...J} strokeWidth={7} /><path d="M-400 -334 L400 -334 L400 -296 L-400 -296 Z" fill="#f1dcae" {...J} strokeWidth={6} />{[-250, 0, 250].map((x) => <path key={x} d={`M${x - 90} -250 L${x + 90} -250 L${x + 90} 40 L${x - 90} 40 Z`} fill="none" stroke={L} strokeWidth={4} opacity={0.5} />)}<g transform="translate(230 -334)"><path d="M-110 0 L-96 -90 L96 -90 L110 0 Z" fill="#8fa0a8" {...J} strokeWidth={6} /><path d="M-70 -90 L-70 -150 L50 -150 L50 -90 Z" fill="#cfe8b4" {...J} />{[-50, -10, 30, 70].map((x) => <circle key={x} cx={x} cy={-46} r={12} fill="#fffaf0" stroke={L} strokeWidth={3.4} />)}</g></g>;
/** papel da CONTA; `pago` mostra o carimbo. Centro na origem, ~150×190 */
export const Conta4: React.FC<{ pago?: number; s?: number }> = ({ pago = 0, s = 1 }) => <g transform={`scale(${s})`}><path d="M-76 -96 L76 -100 L78 92 L58 80 L38 96 L18 80 L-2 96 L-22 80 L-42 96 L-62 80 L-74 94 Z" fill="#fffdf6" {...J} /><text y={-48} fontFamily={FONTE.titulo} fontSize={42} fill={L} textAnchor="middle">CONTA</text>{[-18, 8, 34].map((y) => <path key={y} d={`M-50 ${y} L50 ${y}`} stroke="#a48d6f" strokeWidth={7} strokeLinecap="round" />)}{pago > 0 && <g transform={`translate(4 24) rotate(-14) scale(${pago})`}><rect x={-70} y={-32} width={140} height={64} rx={10} fill="none" stroke="#4f8a4a" strokeWidth={9} /><text y={18} fontFamily={FONTE.titulo} fontSize={52} fill="#4f8a4a" textAnchor="middle">PAGO</text></g>}</g>;
/** PRATO com pano; centro na origem */
export const Prato4: React.FC = () => <g><ellipse rx={66} ry={40} fill="#fffaf0" {...J} /><ellipse rx={44} ry={25} fill="none" stroke="#7fa3c4" strokeWidth={6} /></g>;
