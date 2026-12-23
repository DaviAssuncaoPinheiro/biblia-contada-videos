// Ep. 28 — peças da PARTE 4 (o estábulo): estábulo de barro com telhado solto, colher de pau, teatrinho, porta da hospedaria, mesa simples, celular.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin;
export const J4 = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const J = J4;

/** paredes do estábulo de enfeite (mesmas medidas do Presepio28): base y=0, x ±307 */
export const Paredes: React.FC = () => <g><path d="M-290 -6 L-290 -330 L290 -330 L290 -6 Z" fill="#e6c08a" {...J} strokeWidth={5} />{[-240, -180, -120, -60, 0, 60, 120, 180, 240].map((x) => <path key={x} d={`M${x} -326 L${x} -8`} stroke={L} strokeWidth={2.6} opacity={0.35} />)}{[-290, 290].map((x) => <rect key={x} x={x - 17} y={-340} width={34} height={338} fill="#8a5631" {...J} strokeWidth={5} />)}</g>;
/** telhado solto (a "tampa"). Beirais em (±370,-318), cume (0,-520) */
export const Telhado: React.FC = () => <g><path d="M-370 -318 L0 -520 L370 -318 L346 -290 L0 -478 L-346 -290 Z" fill="#c25a41" {...J} strokeWidth={6} /><path d="M-346 -302 L0 -492 L346 -302" stroke="#f2cf6a" strokeWidth={10} fill="none" strokeDasharray="34 12" /></g>;
/** colher de pau; origem = mão, colher pra cima */
export const ColherPau: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-6 26 L-8 -78 L8 -78 L6 26 Z" fill="#c98a4b" {...J} strokeWidth={4} /><ellipse cy={-104} rx={26} ry={36} fill="#d9a05f" {...J} strokeWidth={4} /><ellipse cy={-106} rx={13} ry={21} fill="#b9793f" /></g>;

/** PALCO do teatrinho de Natal: céu claro pintado, chão de tábuas, cortinas vermelhas. Chão em y≈850 */
export const Palco4: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-100} y={-100} width={2120} height={1300} fill="#cfe8ee" /><circle cx={1500} cy={290} r={80} fill="#fbdc7c" stroke={L} strokeWidth={4} />
  {[[640, 250], [1180, 180]].map(([x, y], i) => <path key={i} transform={`translate(${x + 14 * s_(a * 0.8 + i * 2)} ${y})`} d="M-110 30 C-150 30 -150 -30 -96 -28 C-90 -80 -10 -90 10 -44 C50 -76 116 -52 104 -8 C146 -6 140 30 104 30 Z" fill="#fffaf0" {...J} />)}
  <path d="M-100 700 Q420 560 960 690 T2020 650 L2020 900 L-100 900 Z" fill="#b5cc84" {...J} strokeWidth={5} />
  <path d="M-100 840 L2020 840 L2020 1200 L-100 1200 Z" fill="#d9a566" {...J} strokeWidth={5} />{[920, 1010].map((y) => <path key={y} d={`M-100 ${y} L2020 ${y}`} stroke={L} strokeWidth={3} opacity={0.3} />)}{[200, 620, 1040, 1460].map((x) => <path key={x} d={`M${x} 842 L${x - 60} 1100`} stroke={L} strokeWidth={3} opacity={0.3} />)}
  {[1, -1].map((l) => <g key={l} transform={`translate(${l > 0 ? 0 : 1920} 0) scale(${l} 1)`}><path d="M-100 -100 L190 -100 C150 200 90 420 140 560 C90 700 120 900 170 1180 L-100 1180 Z" fill="#c2453a" {...J} strokeWidth={6} /><path d="M40 -100 C50 200 0 420 60 560 C20 760 40 940 60 1180" fill="none" stroke="#8f2f2a" strokeWidth={16} opacity={0.6} /><path d="M60 540 Q130 580 150 552" stroke="#f2c94c" strokeWidth={22} fill="none" strokeLinecap="round" /></g>)}
  <path d="M-100 -100 L2020 -100 L2020 40 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 q-90 90 -180 0 Z" fill="#a9372f" {...J} strokeWidth={6} />
</g>;
/** estábulo de tábuas do teatrinho que DESMONTA (k 0..1). base y=0, ~640×500 */
export const EstabuloCai: React.FC<{ k: number }> = ({ k }) => {
  const q = k * k, P: React.FC<{ dx: number; dy: number; r: number; cx: number; cy: number; children: React.ReactNode }> = ({ dx, dy, r, cx, cy, children }) => <g transform={`translate(${dx * q} ${dy * q}) rotate(${r * q} ${cx} ${cy})`}>{children}</g>;
  return <g>
    {[-220, -132, -44, 44, 132, 220].map((x, i) => <P key={x} dx={(i - 2.5) * 74} dy={300 - (i % 2) * 40} r={(i < 3 ? -1 : 1) * (76 + i * 4)} cx={x} cy={-170}><rect x={x - 45} y={-320} width={90} height={316} fill={i % 2 ? "#dcb27c" : "#e6c08a"} {...J} strokeWidth={5} /><circle cx={x} cy={-290} r={5} fill={L} /></P>)}
    {[-1, 1].map((l) => <P key={l} dx={l * 250} dy={310} r={l * 92} cx={l * 270} cy={-170}><rect x={l * 280 - 18} y={-336} width={36} height={334} fill="#8a5631" {...J} strokeWidth={5} /></P>)}
    {[-1, 1].map((l) => <P key={l} dx={l * 190} dy={420} r={l * 40} cx={l * 180} cy={-410}><path d={`M${l * 370} -310 L0 -512 L0 -464 L${l * 344} -280 Z`} fill="#c25a41" {...J} strokeWidth={6} /></P>)}
  </g>;
};
/** porta da hospedaria de papelão: base y=0 (dobradiça), 360×600. `cai` 0..1 ela tomba pra frente */
export const PortaHosp: React.FC<{ cai: number; treme?: number }> = ({ cai, treme = 0 }) => { const q = cai * cai; return <g transform={`translate(${treme} 0) matrix(1 0 0 ${1 - 1.16 * q} 0 0)`}>
  <path d="M-180 0 L-180 -470 Q-180 -600 0 -600 Q180 -600 180 -470 L180 0 Z" fill="#a8713f" {...J} strokeWidth={8} /><path d="M-148 -8 L-148 -462 Q-148 -566 0 -566 Q148 -566 148 -462 L148 -8 Z" fill="#c98a56" {...J} />
  {[-74, 0, 74].map((x) => <path key={x} d={`M${x} -556 L${x} -10`} stroke={L} strokeWidth={4} opacity={0.45} />)}{[-440, -130].map((y) => <g key={y}><rect x={-148} y={y} width={180} height={34} rx={8} fill="#6b5a50" {...J} />{[-120, -60, 0].map((x) => <circle key={x} cx={x} cy={y + 17} r={6} fill="#cfc4ba" />)}</g>)}
  <circle cx={92} cy={-270} r={34} fill="none" stroke={L} strokeWidth={18} /><circle cx={92} cy={-270} r={34} fill="none" stroke="#f2c94c" strokeWidth={9} />
</g>; };

/** mesa simples: tampo em y=0, largura w, toalha; pão, velinha e dois pratos */
export const MesaSimples: React.FC<{ a: number; w?: number; itens?: boolean }> = ({ a, w = 620, itens = true }) => <g>
  {[-1, 1].map((l) => <path key={l} d={`M${l * (w / 2 - 50)} 40 L${l * (w / 2 - 30)} 300`} stroke="#8a5631" strokeWidth={30} strokeLinecap="round" />)}
  <path d={`M${-w / 2} -4 L${w / 2} -4 L${w / 2 + 14} 90 ${Array.from({ length: 8 }, (_, i) => `q${-(w + 28) / 16} 34 ${-(w + 28) / 8} 0`).join(" ")} Z`} fill="#fffaf0" {...J} strokeWidth={5} /><path d={`M${-w / 2 - 8} 56 L${w / 2 + 8} 56`} stroke="#e2705a" strokeWidth={10} />
  {itens && <g>{[-w * 0.32, w * 0.32].map((x) => <g key={x}><ellipse cx={x} cy={-8} rx={74} ry={18} fill="#dfe9ea" {...J} strokeWidth={4} /><ellipse cx={x} cy={-10} rx={46} ry={10} fill="#fffaf0" stroke={L} strokeWidth={2.4} /></g>)}
    <g transform="translate(-56 -6)"><path d="M-78 0 C-86 -66 -40 -92 0 -92 C40 -92 86 -66 78 0 Z" fill="#e0a552" {...J} strokeWidth={5} /><path d="M-40 -74 l20 34 M-2 -84 l16 36 M36 -74 l12 32" stroke="#f6d79a" strokeWidth={10} strokeLinecap="round" /></g>
    <Vela a={a} x={74} y={-6} /></g>}
</g>;
export const Vela: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-140} r={90} fill="#fff1b8" opacity={0.75 + 0.1 * s_(a * 9)} filter="url(#bri2)" /><ellipse rx={34} ry={10} fill="#c98a4b" {...J} strokeWidth={4} /><rect x={-16} y={-96} width={32} height={94} rx={6} fill="#fbeed4" {...J} strokeWidth={4} /><path d={`M0 -154 C${14 + 3 * s_(a * 11)} -134 16 -116 0 -104 C-16 -116 -14 -134 0 -154 Z`} fill="#f2a83c" {...J} strokeWidth={4} /></g>;
/** celular em pé, visto de quem filma (costas). origem = mão */
export const Celular4: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><rect x={-34} y={-104} width={68} height={120} rx={13} fill="#4b6f96" {...J} /><circle cx={-16} cy={-86} r={9} fill="#cfe8ee" {...J} strokeWidth={3} /><path d="M-4 -40 c-12 -16 -28 4 4 24 c32 -20 16 -40 4 -24 z" fill="#f2b7a6" /></g>;
