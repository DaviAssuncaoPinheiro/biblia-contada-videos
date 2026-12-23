// Ep. 39, peças da PARTE 6 (João Marcos): mapa da viagem, placa CASA, calendário, Bíblia com xícara, cela clara, estante, globo, porta e cadeira.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { RAFA } from "../29-o-que-deus-nao-faz-por-voce/kit29";
import { MARCOS39, PAULO34, Rafa } from "./kit39";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T_ = { fontFamily: FONTE.titulo };
const c01 = (x: number) => Math.max(0, Math.min(1, x));

/** Paulo anos depois: barba branca */
export const PAULO_VELHO6: Partial<Pessoa2Props> = { ...PAULO34, barbaCor: "#e3ddd0", cabelo: "#e3ddd0" };
/** Marcos anos depois: de barba curta */
export const MARCOS_GRANDE6: Partial<Pessoa2Props> = { ...MARCOS39, barba: "curta", barbaCor: "#7a4526" };

/** mapa da viagem, centro na origem, ~1200x700. `k` 0..1 traça o caminho */
export const Mapa6: React.FC<{ a: number; k: number }> = ({ a, k }) => { const C: [number, number][] = [[-420, 140], [-190, -130], [100, 90], [400, -150]]; return <g>
  <path d="M-600 -340 L-200 -310 L200 -350 L600 -320 L590 340 L200 310 L-200 346 L-592 318 Z" fill="#f6e3b2" {...J} strokeWidth={7} />
  <path d="M-200 -310 L-200 346 M200 -350 L200 310" stroke={L} strokeWidth={4} opacity={0.25} />
  <path d="M-560 -290 Q-420 -200 -470 -60 Q-330 30 -430 150 Q-330 250 -170 200 Q-60 300 80 270 L80 318 L-560 300 Z" fill="#b9d99a" {...J} />
  <path d="M-150 -300 Q-60 -220 -190 -120 Q-60 -40 40 -110 Q140 -200 240 -130 Q330 -260 470 -190 Q560 -130 560 -290 Z" fill="#b9d99a" {...J} />
  <path d="M-30 150 Q90 20 240 90 Q380 60 560 140 L556 290 L240 280 Q80 270 -30 150 Z" fill="#cfe6a8" {...J} />
  <path d="M-420 140 Q-360 -60 -190 -130 Q0 -60 100 90 Q300 40 400 -150" pathLength={1} strokeDasharray={`${c01(k)} 2`} fill="none" stroke="#c8392b" strokeWidth={14} strokeLinecap="round" />
  {C.map(([x, y], i) => { const on = k >= i / 3 - 0.02; return <g key={i} transform={`translate(${x} ${y}) scale(${on ? 1 + 0.08 * s_(a * 6 + i) : 0.8})`}><path d="M-40 6 L-40 -40 L0 -74 L40 -40 L40 6 Z" fill={on ? "#f2c94c" : "#fffaf0"} {...J} /><path d="M-12 6 L-12 -18 Q0 -34 12 -18 L12 6 Z" fill="#8a5a3a" {...J} strokeWidth={3} /></g>; })}
  <g transform={`translate(${-60 + 210 * k} ${230 + 8 * s_(a * 4)}) rotate(${5 * s_(a * 3)})`}><path d="M-80 0 L80 0 L52 44 L-52 44 Z" fill="#a9683f" {...J} /><path d="M0 0 L0 -100" stroke={L} strokeWidth={9} /><path d="M8 -96 Q76 -60 8 -18 Z" fill="#fffaf0" {...J} /></g></g>; };

/** metade de mapa rasgado; lado -1/1; altura ~380, borda do rasgo em x=0 */
export const Rasgo6: React.FC<{ l: 1 | -1 }> = ({ l }) => <g>
  <path d={`M0 -190 L${l * 230} -176 L${l * 222} 180 L0 190 L${l * 24} 130 L${-l * 10} 70 L${l * 28} 10 L${-l * 6} -60 L${l * 22} -120 Z`} fill="#f6e3b2" {...J} strokeWidth={6} />
  <path d={`M${l * 50} -110 Q${l * 180} -60 ${l * 90} 20 Q${l * 40} 90 ${l * 190} 120`} fill="none" stroke="#c8392b" strokeWidth={11} strokeDasharray="22 18" strokeLinecap="round" />
  <circle cx={l * 90} cy={20} r={16} fill="#f2c94c" {...J} /></g>;

/** placa de estrada de madeira; base em (0,0), seta pra esquerda */
export const PlacaCasa6: React.FC = () => <g><path d="M-16 0 L-12 -330 L16 -330 L18 0 Z" fill="#a06a41" {...J} /><path d="M-230 -360 L-150 -430 L150 -436 L154 -296 L-146 -292 Z" fill="#c98f5a" {...J} strokeWidth={6} /><text x={14} y={-328} fontSize={104} fill="#fffaf0" stroke={L} strokeWidth={10} paintOrder="stroke" textAnchor="middle" style={T_}>CASA</text></g>;

/** mochila (desenhe ANTES da ovelha, mesma origem) */
export const Mochila6: React.FC = () => <g><path d="M-150 -150 Q-160 -200 -108 -200 L-50 -196 L-50 -50 L-140 -52 Q-162 -60 -158 -96 Z" fill="#c2513a" {...J} /><path d="M-160 -200 Q-164 -228 -112 -230 Q-66 -226 -70 -200 Z" fill="#e6c48c" {...J} /><path d="M-146 -120 L-90 -120" stroke="#e0b04a" strokeWidth={12} strokeLinecap="round" /></g>;

/** folha de calendário; centro na origem, ~380x340 */
export const Calendario6: React.FC<{ mes: string }> = ({ mes }) => <g><path d="M-190 -150 L190 -154 L194 180 L-188 184 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M-190 -150 L190 -154 L191 -56 L-189 -52 Z" fill="#c8392b" {...J} strokeWidth={6} />{[-110, 110].map((x) => <path key={x} d={`M${x} -184 L${x} -128`} stroke={L} strokeWidth={18} strokeLinecap="round" />)}<text y={-80} fontSize={mes.length > 7 ? 68 : 80} fill="#fffaf0" textAnchor="middle" style={T_}>{mes}</text>{[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={-156 + c * 66} y={-20 + r * 62} width={46} height={42} rx={8} fill={r === 0 && c === 0 ? "#f2c94c" : "#efe2c4"} stroke={L} strokeWidth={3} />))}</g>;

/** Bíblia fechada deitada (vista de frente, levemente de cima); base em (0,0), ~440x110 */
export const BibliaDeitada6: React.FC = () => <g><path d="M-214 -12 L214 -16 L216 -76 L-212 -72 Z" fill="#fffaf0" {...J} />{[-56, -40].map((y) => <path key={y} d={`M-190 ${y} L206 ${y - 3}`} stroke={L} strokeWidth={2.5} opacity={0.35} />)}<path d="M-226 0 L218 -4 L220 -22 L-224 -18 Z" fill="#5f3720" {...J} /><path d="M-224 -70 L-190 -122 L234 -126 L218 -74 Z" fill="#7a4526" {...J} strokeWidth={6} /><text x={8} y={-84} fontSize={48} fill="#f2d98a" textAnchor="middle" style={T_}>BÍBLIA</text></g>;
/** xícara de café; base em (0,0), ~130x120; fumaça */
export const Xicara6: React.FC<{ a: number }> = ({ a }) => <g><path d="M46 -86 Q94 -86 86 -50 Q76 -26 44 -30" fill="none" stroke={L} strokeWidth={20} /><path d="M46 -86 Q94 -86 86 -50 Q76 -26 44 -30" fill="none" stroke="#5f9aa8" strokeWidth={11} /><path d="M-60 -104 L60 -104 L46 -6 Q0 8 -46 -6 Z" fill="#5f9aa8" {...J} /><ellipse cy={-104} rx={60} ry={15} fill="#7a4a2a" {...J} />{[-22, 18].map((x, i) => <path key={x} d={`M${x} -130 q${16 * s_(a * 3 + i)} -22 0 -44 q${-16 * s_(a * 3 + i)} -22 0 -44`} stroke="#fffaf0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.95} />)}</g>;
/** tampo de mesa de fora a fora, com o tampo em y */
export const Tampo6: React.FC<{ y: number }> = ({ y }) => <g><path d={`M-200 ${y} L2120 ${y - 6} L2120 ${y + 70} L-200 ${y + 76} Z`} fill="#c98f5a" {...J} strokeWidth={6} /><path d={`M-200 ${y + 76} L2120 ${y + 70} L2120 1500 L-200 1500 Z`} fill="#a9683f" {...J} /></g>;

/** cela CLARA: parede de pedra creme, janela com sol e grades, chão em y=900 */
export const Cela6: React.FC<{ a: number; jx?: number }> = ({ a, jx = 1450 }) => <g><rect x={-300} y={-300} width={2600} height={1700} fill="#f3e2bd" />{[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M-300 ${90 + r * 150} L2300 ${86 + r * 150} ${Array.from({ length: 10 }, (_, i) => `M${-200 + i * 260 + (r % 2) * 130} ${90 + r * 150} l0 -140`).join(" ")}`} stroke="#c9ab77" strokeWidth={5} fill="none" />)}
  <path d={`M${jx - 40} 560 L${jx - 620} 1100 L${jx + 80} 1100 L${jx + 180} 560 Z`} fill="#fff3a8" opacity={0.55 + 0.05 * s_(a * 2)} />
  <path d={`M${jx - 210} 600 L${jx - 210} 340 Q${jx - 210} 150 ${jx} 150 Q${jx + 210} 150 ${jx + 210} 340 L${jx + 210} 600 Z`} fill="#bfe4ee" {...J} strokeWidth={10} /><circle cx={jx + 70} cy={300} r={60} fill="#ffe08a" {...J} />{[-105, 0, 105].map((x) => <path key={x} d={`M${jx + x} ${x ? 180 : 154} L${jx + x} 598`} stroke="#8c8174" strokeWidth={16} />)}<path d={`M${jx - 240} 600 L${jx + 240} 596 L${jx + 236} 640 L${jx - 236} 644 Z`} fill="#d9b782" {...J} />
  <path d="M-300 900 L2300 890 L2300 1500 L-300 1500 Z" fill="#d9b782" {...J} /></g>;
/** argola de algema no pulso; corrente até (dx,dy) */
export const Algema6: React.FC<{ dx: number; dy: number }> = ({ dx, dy }) => <g fill="none"><path d={`M0 6 Q${dx / 2} ${dy / 2 + 46} ${dx} ${dy + 6}`} stroke={L} strokeWidth={11} strokeDasharray="10 7" strokeLinecap="round" />{[[0, 0], [dx, dy]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={14} ry={17} stroke={L} strokeWidth={13} /><ellipse cx={x} cy={y} rx={14} ry={17} stroke="#a9a39a" strokeWidth={6} /></g>)}</g>;
/** algemas simples nos PULSOS de quem está com as mãos em (±52,-150): duas pulseiras acima das mãos e a corrente (coordenadas da pessoa) */
export const Pulseiras6: React.FC = () => <g><path d="M-52 -164 Q0 -122 52 -164" fill="none" stroke={L} strokeWidth={8} strokeDasharray="9 6" strokeLinecap="round" />{[-1, 1].map((l) => <rect key={l} x={l * 52 - 18} y={-171} width={36} height={14} rx={6} fill="#a9a39a" {...J} strokeWidth={3.5} />)}</g>;
/** tinteiro; base em (0,0) */
export const Tinteiro6: React.FC = () => <g><path d="M-34 0 Q-46 -46 -20 -56 L-18 -70 L18 -70 L20 -56 Q46 -46 34 0 Z" fill="#5f86ad" {...J} /><ellipse cy={-70} rx={20} ry={7} fill={L} /></g>;

/** ampulheta; centro na origem, ~170x260; `k` 0..1 areia desce */
export const Ampulheta6: React.FC<{ k: number }> = ({ k }) => <g><path d="M-66 -112 L66 -112 Q66 -50 12 0 Q66 50 66 112 L-66 112 Q-66 50 -12 0 Q-66 -50 -66 -112 Z" fill="#dff0f2" {...J} /><path d={`M${-48 + 30 * k} ${-78 + 56 * k} L${48 - 30 * k} ${-78 + 56 * k} L6 -6 L-6 -6 Z`} fill="#e6b85c" /><path d={`M-58 108 Q0 ${108 - 110 * k - 10} 58 108 Z`} fill="#e6b85c" /><path d="M0 0 L0 100" stroke="#e6b85c" strokeWidth={5} />{[-124, 124].map((y) => <rect key={y} x={-86} y={y - 14} width={172} height={28} rx={10} fill="#a9683f" {...J} />)}</g>;

/** prateleira de madeira de x0 a x1 */
export const Prateleira6: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => <g><path d={`M${x0} ${y} L${x1} ${y - 4} L${x1} ${y + 40} L${x0} ${y + 44} Z`} fill="#b87c4c" {...J} strokeWidth={6} />{[x0 + 70, x1 - 90].map((x) => <path key={x} d={`M${x} ${y + 44} L${x + 20} ${y + 44} L${x + 20} ${y + 120} Z`} fill="#9a6238" {...J} />)}</g>;

/** globo do mundo; centro na origem, raio 300 */
export const Globo6: React.FC<{ a: number }> = ({ a }) => <g><circle r={300} fill="#7fc0d8" {...J} strokeWidth={8} /><clipPath id="gl6"><circle r={296} /></clipPath><g clipPath="url(#gl6)" transform={`rotate(${3 * a % 6})`}><path d="M-250 -150 Q-150 -260 -40 -200 Q20 -130 -70 -90 Q-60 -20 -150 -10 Q-270 -40 -250 -150 Z M60 -240 Q200 -250 250 -130 Q200 -60 130 -100 Q40 -130 60 -240 Z M-60 40 Q40 10 80 90 Q70 210 -10 250 Q-30 150 -90 110 Z M140 30 Q270 0 300 100 Q230 200 160 150 Z" fill="#a9c77f" {...J} /></g></g>;

/** cadeira de madeira vazia; chão em (0,0), assento na altura do sentado (s=1) */
export const Cadeira6: React.FC = () => <g><path d="M-92 -250 L-70 -252 L-68 0 L-88 0 Z M70 -252 L92 -250 L88 0 L68 0 Z" fill="#9a6238" {...J} /><path d="M-90 -250 Q0 -276 90 -250 L86 -200 Q0 -222 -86 -200 Z" fill="#c98f5a" {...J} /><path d="M-86 -168 Q0 -186 86 -168" stroke={L} strokeWidth={20} fill="none" /><path d="M-86 -168 Q0 -186 86 -168" stroke="#c98f5a" strokeWidth={11} fill="none" /><path d="M-108 -108 L108 -108 L104 -80 L-104 -80 Z" fill="#b87c4c" {...J} /></g>;
/** Rafa sentado (chão em (0,0), altura ≈ 350). Mãos com y <= -150 */
export const RafaSentado6: React.FC<Omit<React.ComponentProps<typeof Rafa>, "x" | "y" | "s">> = ({ id, a, ...p }) => { const cor = RAFA.tunica as string; return <g>
  <clipPath id={`rs6${id}`}><rect x={-400} y={-900} width={800} height={802} /></clipPath><g clipPath={`url(#rs6${id})`}><Rafa id={id} a={a} x={0} y={28} s={1} {...p} /></g>
  {[-32, 32].map((x) => <path key={x} d={`M${x - 24} 4 Q${x - 28} -22 ${x} -24 Q${x + 30} -22 ${x + 26} 4 Z`} fill={PELE.morena} {...J} />)}
  <path d="M-64 -106 Q-78 -140 0 -142 Q78 -140 68 -104 Q76 -50 68 -18 Q30 -8 0 -14 Q-32 -8 -66 -18 Q-74 -54 -64 -106 Z" fill={cor} {...J} /><path d="M-6 -96 Q-14 -50 -4 -18 M-42 -84 Q-46 -52 -40 -24 M40 -84 Q46 -52 38 -24" stroke={L} strokeWidth={3} fill="none" opacity={0.35} strokeLinecap="round" /></g>; };

/** porta de casa na parede; base em (0,0), vão 340x700. `fecha` 0..1 (dobradiça na direita) */
export const Porta6: React.FC<{ fecha: number }> = ({ fecha }) => { const w = 0.2 + 0.8 * c01(fecha); return <g><path d="M-196 0 L-196 -726 L196 -726 L196 0 Z" fill="#c98f5a" {...J} strokeWidth={6} /><path d="M-170 0 L-170 -700 L170 -700 L170 0 Z" fill="#bfe4ee" {...J} /><path d="M-170 -150 Q-40 -230 170 -170 L170 0 L-170 0 Z" fill="#b9d99a" {...J} /><g transform={`translate(170 0) scale(${w} 1)`}><path d="M-340 0 L-340 -700 L0 -700 L0 0 Z" fill="#a8683a" {...J} strokeWidth={6} />{[-255, -170, -85].map((x) => <path key={x} d={`M${x} -696 L${x} -4`} stroke={L} strokeWidth={4} opacity={0.5} />)}<circle cx={-290} cy={-340} r={24} fill="#f2c94c" {...J} /></g></g>; };
