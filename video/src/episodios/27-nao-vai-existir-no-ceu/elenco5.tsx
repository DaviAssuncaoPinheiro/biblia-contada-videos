// Ep. 27, parte 5 (MAR): boia de patinho, óculos, balde, guarda-sol, ralo, caranguejo e peixe de malinha, ilha de Patmos, mar que se abre.
import React from "react";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";
import { M } from "../../estilo/v2/ovelha2";
import { Ceu2, Flores2, Morro2, Nuvem2, Pedra2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { FONTE } from "../../estilo/tintaPapel";

const L = M.linha, s_ = Math.sin;
export const J5 = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const J = J5;
const mix = (x: number, y: number, k: number) => x + (y - x) * k;
/** onda em sequência de x0 (largura de cada crista = 2*p) */
const ondas = (x0: number, y: number, n: number, p = 60, h = 18) => `M${x0} ${y} ${Array.from({ length: n }, () => `q${p / 2} ${-h} ${p} 0 t${p} 0`).join(" ")}`;

// ------------------------------------------------------------------ coisas de praia (coordenadas da ovelha: pés em 0,0)
/** óculos escuros no rosto da ovelha (olhos em y ≈ -189). `torto` 0..1 */
export const Escuros: React.FC<{ torto?: number; vira?: number; incl?: number; oy?: number }> = ({ torto = 0, vira = 0, incl = 0, oy = 0 }) => (
  <g transform={`translate(0 ${oy}) rotate(${incl} 0 -134)`}><g transform={`translate(${vira * 16 + 4 * torto} ${-189 + 9 * torto}) rotate(${19 * torto})`}>
    <path d="M-52 -5 L-66 -14 M52 -5 L66 -14 M-9 -5 q9 -9 18 0" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />
    {[-1, 1].map((l) => <g key={l}><path d={`M${l * 8} -12 L${l * 48} -12 Q${l * 54} 15 ${l * 29} 16 Q${l * 8} 15 ${l * 8} -12 Z`} fill="#2f4a5e" stroke={L} strokeWidth={5} strokeLinejoin="round" /><path d={`M${l * 27 - 11} -4 l11 -5`} stroke="#bfe0f0" strokeWidth={5} strokeLinecap="round" /></g>)}
  </g></g>
);
/** boia de patinho na cintura: `frente` desenha a metade da frente + a cabeça do pato */
export const Boia: React.FC<{ frente?: boolean; y?: number; rot?: number }> = ({ frente, y = -76, rot = 0 }) => (
  <g transform={`translate(0 ${y}) rotate(${rot})`}>
    {!frente ? <><path d="M-104 0 C-104 -42 104 -42 104 0" fill="none" stroke={L} strokeWidth={42} strokeLinecap="round" /><path d="M-104 0 C-104 -42 104 -42 104 0" fill="none" stroke="#f2c230" strokeWidth={33} strokeLinecap="round" /></> : <>
      <path d="M-104 0 C-104 48 104 48 104 0" fill="none" stroke={L} strokeWidth={42} strokeLinecap="round" /><path d="M-104 0 C-104 48 104 48 104 0" fill="none" stroke="#f9d441" strokeWidth={33} strokeLinecap="round" />
      <path d="M-74 16 q30 14 62 14" fill="none" stroke="#fff3b8" strokeWidth={8} strokeLinecap="round" />
      <g transform="translate(98 -6)"><path d="M-18 14 C-26 -22 -14 -50 14 -50 C40 -50 46 -20 30 -8 C24 -2 22 6 22 16 Z" fill="#f9d441" {...J} strokeWidth={5} /><path d="M38 -30 C58 -32 66 -24 60 -18 C54 -12 44 -14 36 -18 Z" fill="#ee8a36" {...J} strokeWidth={4} /><circle cx={20} cy={-32} r={5.5} fill={L} /><circle cx={18} cy={-34} r={1.8} fill="#fff" /></g>
    </>}
  </g>
);
/** baldinho com pazinha; origem na alça (na mão) */
export const Baldinho: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}>
  <path d="M-30 22 Q0 -20 30 22" fill="none" stroke={L} strokeWidth={6} />
  <path d="M14 26 L34 -14" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M14 26 L34 -14" stroke="#5f9e6e" strokeWidth={5} strokeLinecap="round" />
  <path d="M-34 20 L34 20 L24 74 L-24 74 Z" fill="#e2705a" {...J} /><path d="M-38 16 L38 16 L36 28 L-36 28 Z" fill="#f29a80" {...J} strokeWidth={4} />
  <path d="M0 40 l5 10 11 1 -8 8 3 11 -11 -6 -11 6 3 -11 -8 -8 11 -1 Z" fill="#fff3c4" />
</g>;
export const GuardaSol: React.FC<{ x: number; y: number; s?: number; a: number }> = ({ x, y, s = 1, a }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={20} cy={4} rx={130} ry={18} fill={L} opacity={0.14} />
  <g transform={`rotate(${8 + 1.4 * s_(a * 2)})`}>
    <path d="M0 0 L0 -350" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 L0 -350" stroke="#e9dcc0" strokeWidth={9} strokeLinecap="round" />
    <path d="M-190 -300 C-160 -450 160 -450 190 -300 Q158 -326 127 -300 Q95 -326 63 -300 Q32 -326 0 -300 Q-32 -326 -63 -300 Q-95 -326 -127 -300 Q-158 -326 -190 -300 Z" fill="#fffaf0" {...J} strokeWidth={6} />
    {[[-190, -127], [-63, 0], [63, 127]].map(([p, q]) => <path key={p} d={`M0 -413 C${p * 0.5} -404 ${p * 0.95} -360 ${p} -300 Q${(p + q) / 2} -326 ${q} -300 C${q * 0.9} -360 ${q * 0.45} -404 0 -413 Z`} fill="#d8604a" {...J} strokeWidth={4} />)}
    <circle cy={-420} r={12} fill="#f2c94c" {...J} />
  </g>
</g>;
export const Estrela: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M0 -38 L11 -13 L38 -11 L17 7 L24 34 L0 19 L-24 34 L-17 7 L-38 -11 L-11 -13 Z" fill="#f0a63c" {...J} /><circle cy={-1} r={3} fill="#fff3c4" /><circle cx={-8} cy={9} r={2.4} fill="#fff3c4" /><circle cx={9} cy={8} r={2.4} fill="#fff3c4" /></g>;
export const Concha: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#f2b7a6" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-30 -6 C-34 -40 34 -40 30 -6 L10 6 L-10 6 Z" fill={cor} {...J} strokeWidth={4} /><path d="M0 4 L0 -30 M-7 3 L-20 -22 M7 3 L20 -22" stroke={L} strokeWidth={2.6} opacity={0.55} /></g>;

// ------------------------------------------------------------------ o mar esvaziando
/** baía de dia; `nivel` 1 = cheia, 0 = só o ralo. O fundo que aparece é areia molhada */
export const Baia: React.FC<{ id: string; a: number; nivel: number; ralo?: [number, number] }> = ({ id, a, nivel, ralo = [960, 820] }) => {
  const k = Math.max(0, Math.min(1, nivel)), [rx, ry] = ralo;
  const kx = Math.min(1, k / 0.74), x0 = mix(rx - 170, -300, kx * kx), x1 = mix(rx + 170, 2220, kx * kx), y0 = mix(ry - 36, 480, k), y1 = mix(ry + 44, 872, Math.sqrt(k)), arred = 1 - kx * kx * kx;
  return <><Ceu2 id={id} /><Sol2 x={1700} y={150} r={66} /><Nuvem2 x={1080 + 10 * s_(a * 0.4)} y={160} s={1} /><Nuvem2 x={330} y={300} s={0.8} />
    <path d="M-200 470 L2120 470 L2120 1300 L-200 1300 Z" fill="#f3dca6" stroke={L} strokeWidth={4} />
    <path d="M-160 480 L2080 480 L2080 850 Q960 930 -160 850 Z" fill="#dfc188" />
    <path d="M40 560 q300 -30 560 0 M1300 590 q280 -34 560 0 M120 700 q300 40 560 60 M1840 690 q-240 70 -560 86" fill="none" stroke="#b9955c" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    <Pedra2 x={260} y={700} s={1.6} /><Pedra2 x={1660} y={640} s={1.2} /><Concha x={520} y={760} s={1.1} /><Estrela x={1520} y={770} s={0.9} rot={14} />
    {/* o ralo */}
    <g transform={`translate(${rx} ${ry})`}><ellipse rx={130} ry={46} fill="#c3ced3" {...J} strokeWidth={7} /><ellipse rx={96} ry={32} fill="#3f5566" {...J} />{[-54, -18, 18, 54].map((x) => <path key={x} d={`M${x} -26 L${x} 26`} stroke="#c3ced3" strokeWidth={13} strokeLinecap="round" />)}</g>
    {k > 0.02 && <g opacity={Math.min(1, k * 6)}>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={((x1 - x0) / 2) * arred} ry={((y1 - y0) / 2) * arred} fill="#7cc0d8" {...J} strokeWidth={6} opacity={0.94} />
      {k > 0.55 && [0, 1, 2].map((i) => <path key={i} d={ondas(-220 + ((a * 50 + i * 70) % 120), y0 + 40 + i * (y1 - y0 - 80) / 2.4, 20)} fill="none" stroke={i % 2 ? "#a9dbe8" : "#fffdf6"} strokeWidth={7} strokeLinecap="round" />)}
      {k <= 0.55 && [1, 0.7, 0.42].map((u, i) => <ellipse key={i} cx={rx} cy={ry - 4} rx={(x1 - x0) * 0.42 * u} ry={(y1 - y0) * 0.36 * u} fill="none" stroke={i % 2 ? "#a9dbe8" : "#fffdf6"} strokeWidth={8} strokeLinecap="round" strokeDasharray="90 60" strokeDashoffset={-a * 420 * (1 + i * 0.4)} />)}
    </g>}
  </>;
};
/** malinha de viagem; base em (0,0) */
export const Malinha: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#b8734a" }) => <g transform={`scale(${s})`}>
  <path d="M-20 -62 L-20 -78 Q-20 -88 -10 -88 L10 -88 Q20 -88 20 -78 L20 -62" fill="none" stroke={L} strokeWidth={9} />
  <rect x={-52} y={-64} width={104} height={64} rx={12} fill={cor} {...J} strokeWidth={5} /><path d="M-26 -64 L-26 0 M26 -64 L26 0" stroke="#e8c15a" strokeWidth={10} /><circle cx={2} cy={-34} r={12} fill="#a9d6ea" {...J} strokeWidth={3} />
</g>;
/** caranguejo de malinha, olhando sem entender. Base em (0,0) */
export const Siri: React.FC<{ x: number; y: number; s?: number; a: number; olha?: number }> = ({ x, y, s = 1, a, olha = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy={4} rx={120} ry={16} fill={L} opacity={0.15} />
  {[-1, 1].map((l) => <g key={l} fill="none" strokeLinecap="round">{[0, 1, 2].map((i) => { const d = `M${l * 46} ${-46 + i * 12} q${l * 34} ${-4 + i * 4} ${l * 42} ${34 - i * 6}`; return <g key={i}><path d={d} stroke={L} strokeWidth={15} /><path d={d} stroke="#e2705a" strokeWidth={7} /></g>; })}</g>)}
  <path d="M-70 -46 C-70 -100 70 -100 70 -46 C70 -8 -70 -8 -70 -46 Z" fill="#e2705a" {...J} strokeWidth={5} />
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 24} ${-84})`}><path d={`M0 0 L0 -30`} stroke={L} strokeWidth={8} /><circle cy={-38} r={19} fill="#fffaf0" {...J} /><circle cx={olha * 6} cy={-36} r={8} fill={L} /><circle cx={olha * 6 - 3} cy={-39} r={2.6} fill="#fff" /></g>)}
  <ellipse cy={-40} rx={9} ry={11} fill="#7a3327" {...J} strokeWidth={3.4} />
  <g transform={`translate(-92 -66) rotate(${-10 + 5 * s_(a * 5)})`}><path d="M0 0 C-44 4 -46 -50 -10 -48 L-14 -30 L4 -44 C20 -28 16 -4 0 0 Z" fill="#e2705a" {...J} /></g>
  <g transform="translate(108 6)"><Malinha s={0.86} /></g><path d="M64 -52 Q100 -96 108 -70" fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" /><path d="M64 -52 Q100 -96 108 -70" fill="none" stroke="#e2705a" strokeWidth={9} strokeLinecap="round" />
</g>;
/** peixinho em pé na cauda, com malinha na nadadeira */
export const PeixeMala: React.FC<{ x: number; y: number; s?: number; a: number }> = ({ x, y, s = 1, a }) => <g transform={`translate(${x} ${y}) rotate(${4 * s_(a * 4)}) scale(${s})`}>
  <ellipse cy={4} rx={80} ry={14} fill={L} opacity={0.15} />
  <path d="M0 -34 L-52 2 Q0 -14 52 2 Z" fill="#f0a63c" {...J} strokeWidth={5} />
  <path d="M0 -30 C-60 -46 -70 -150 0 -190 C70 -150 60 -46 0 -30 Z" fill="#f6c14e" {...J} strokeWidth={5} />
  <path d="M-30 -62 q30 18 60 0 M-38 -84 q38 20 76 0" fill="none" stroke="#fff3b8" strokeWidth={7} strokeLinecap="round" />
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 22} -136)`}><circle r={18} fill="#fffaf0" {...J} /><circle cx={-l * 3} r={8} fill={L} /><circle cx={-l * 3 - 3} cy={-3} r={2.6} fill="#fff" /></g>)}
  <path d="M-10 -106 Q0 -118 10 -106 Q0 -96 -10 -106 Z" fill="#7a3327" {...J} strokeWidth={3} />
  <g transform="translate(74 -18)"><Malinha s={0.68} cor="#8a6aa6" /></g><path d="M38 -80 Q76 -92 74 -66" fill="none" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M38 -80 Q76 -92 74 -66" fill="none" stroke="#f0a63c" strokeWidth={9} strokeLinecap="round" />
</g>;

// ------------------------------------------------------------------ Patmos
/** céu + mar aberto até o fim da tela (horizonte em y) */
export const MarAberto: React.FC<{ id: string; a: number; y?: number }> = ({ id, a, y = 430 }) => <><Ceu2 id={id} /><Sol2 x={1720} y={140} r={62} /><Nuvem2 x={1130 + 12 * s_(a * 0.3)} y={170} s={1} /><Nuvem2 x={360} y={260} s={0.75} />
  <path d={`M-200 ${y} L2120 ${y} L2120 1300 L-200 1300 Z`} fill="#7cc0d8" stroke={L} strokeWidth={5} />
  <path d={`M-200 ${y + 160} L2120 ${y + 160} L2120 1300 L-200 1300 Z`} fill="#69b1cd" />
  {[30, 80, 150, 240, 340, 470, 590].map((dy, i) => <path key={dy} d={ondas(-300 + (((i % 2 ? 1 : -1) * a * (18 + i * 6) + i * 97) % 200) , y + dy, 14 + (i < 3 ? 14 : 0), 44 + i * 9, 6 + i * 2.4)} fill="none" stroke={i % 2 ? "#a9dbe8" : "#fffdf6"} strokeWidth={3 + i * 0.8} strokeLinecap="round" opacity={0.85} />)}
</>;
/** a outra margem: morrinho verde com casinhas. Centro da base em (x,y) */
export const OutraMargem: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-380 26 C-300 -34 -160 -20 -60 -50 C80 -92 220 -40 420 -30 L460 30 Q40 62 -380 26 Z" fill="#a9c77f" {...J} strokeWidth={5} />
  {[[150, -52, 1], [240, -38, 0.8]].map(([cx, cy, e]) => <g key={cx} transform={`translate(${cx} ${cy}) scale(${e})`}><path d="M-34 6 L-34 -40 L34 -40 L34 6 Z" fill="#f6e8c6" {...J} strokeWidth={4} /><path d="M-44 -38 L0 -72 L44 -38 Z" fill="#c25a41" {...J} strokeWidth={4} /></g>)}
  <path d="M-330 34 Q40 70 420 36" fill="none" stroke="#f3dca6" strokeWidth={16} strokeLinecap="round" />
</g>;
/** a ilha rochosa (primeiro plano, à esquerda). Topo em y≈860 */
export const Ilha: React.FC<{ a: number; dir?: number }> = ({ a, dir = 1240 }) => <g filter="url(#t2)">
  <path d={`M-200 850 C80 800 300 880 560 866 C780 850 960 860 ${dir - 120} 900 C${dir + 10} 940 ${dir + 40} 1030 ${dir + 90} 1200 L-200 1200 Z`} fill="#cdb592" {...J} strokeWidth={6} />
  <path d={`M-200 850 C80 800 300 880 560 866 C780 850 960 860 ${dir - 120} 900 C${dir - 60} 924 ${dir - 40} 940 ${dir - 40} 950 C900 912 700 930 500 934 C300 940 80 880 -200 924 Z`} fill="#a9c77f" {...J} />
  <path d={`M80 1000 l90 30 l-30 60 M640 1010 q60 40 40 110 M${dir - 200} 980 l60 50`} fill="none" stroke={L} strokeWidth={4} opacity={0.4} strokeLinecap="round" />
  <Pedra2 x={120} y={866} s={2} /><Pedra2 x={dir - 110} y={915} s={1.5} cor="#bfa888" /><Tufos pts={[[260, 866], [860, 880], [dir - 250, 890]]} /><Flores2 pts={[[340, 900], [900, 910]]} />
  <path d={ondas(dir - 60 + 8 * s_(a * 3), 1085, 3, 40, 14)} fill="none" stroke="#fffdf6" strokeWidth={9} strokeLinecap="round" />
</g>;
/** pedra larga de sentar; topo em (x,y) */
export const PedraBanco: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-230 130 C-250 40 -200 -14 -90 -14 C20 -26 150 -20 200 8 C250 36 240 100 230 140 Z" fill="#b9a283" {...J} strokeWidth={6} />
  <path d="M-170 30 q40 -22 100 -20 M60 4 q70 4 110 34 M-60 60 l30 40" fill="none" stroke={L} strokeWidth={4} opacity={0.4} strokeLinecap="round" />
</g>;
/** a onda que sobe no meio do caminho. Base centrada em (x,y); k 0..1 */
export const OndaAlta: React.FC<{ x: number; y: number; k: number; a: number }> = ({ x, y, k, a }) => k <= 0 ? null : <g transform={`translate(${x + 8 * s_(a * 3)} ${y}) scale(1 ${k * (1 + 0.04 * s_(a * 6))})`}>
  <path d="M-330 40 C-200 0 -180 -250 -20 -370 C90 -450 230 -410 240 -310 C246 -250 180 -220 140 -256 C150 -300 110 -330 66 -300 C0 -250 30 -110 120 -40 C180 0 260 30 330 40 Z" fill="#69b1cd" {...J} strokeWidth={7} />
  <path d="M-250 20 C-150 -60 -140 -220 -20 -320 M-170 30 C-90 -50 -90 -180 0 -270 M-60 30 C-40 -30 -40 -100 -16 -160" fill="none" stroke="#a9dbe8" strokeWidth={11} strokeLinecap="round" />
  <path d="M-20 -370 C90 -450 230 -410 240 -310 C246 -250 180 -220 140 -256 C186 -262 200 -330 140 -360 C90 -388 30 -374 -20 -370 Z" fill="#fffdf6" {...J} strokeWidth={5} />
  {[[260, -340], [276, -270], [226, -420]].map(([px, py], i) => <circle key={i} cx={px} cy={py + 10 * s_(a * 7 + i * 2)} r={13 - i * 2} fill="#fffdf6" {...J} strokeWidth={4} />)}
</g>;

// ------------------------------------------------------------------ plaquinha numa vara
export const PlacaVara: React.FC<{ x: number; y: number; mao: [number, number]; txt: string; k: number; rot?: number; cor?: string }> = ({ x, y, mao, txt, k, rot = 0, cor = "#fffaf0" }) => <g>
  <path d={`M${mao[0]} ${mao[1] + 40} L${x} ${y}`} stroke={L} strokeWidth={24} strokeLinecap="round" /><path d={`M${mao[0]} ${mao[1] + 40} L${x} ${y}`} stroke="#c98a5a" strokeWidth={13} strokeLinecap="round" />
  {k > 0 && <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><path d="M-212 -68 L208 -74 L214 66 L-206 72 Z" fill={cor} {...J} strokeWidth={8} /><g fontFamily={FONTE.titulo}><TextoDestaque txt={txt} x={0} y={30} tam={88} /></g></g>}
</g>;

// ------------------------------------------------------------------ o mar que se abre
/** duas margens separadas por um braço de mar; `abre` 0..1 a água se parte pros lados e vira caminho claro */
export const Canal: React.FC<{ id: string; a: number; abre: number }> = ({ id, a, abre }) => {
  const k = Math.max(0, Math.min(1, abre)), top = 500, bot = 1200;
  /** borda ondulada do braço de mar: g(u) = distância do centro em cada altura */
  const borda = (l: number, g: (u: number) => number, f0: number, volta = false, amp = 1) => { const p = Array.from({ length: 29 }, (_, i) => { const u = i / 28; return `${(960 + l * (g(u) + amp * (4 + 20 * u) * s_(i * 1.15 + f0 + a * 2.2))).toFixed(1)} ${mix(top, bot, u * u * 0.55 + u * 0.45).toFixed(1)}`; }); return (volta ? p.reverse() : p).join(" L"); };
  const fora = (u: number) => mix(170, 560, u * u * 0.55 + u * 0.45), dentro = (u: number) => { const e = fora(u); return mix(-6, e * 0.985, k); };
  return <><Ceu2 id={id} tipo={k > 0.5 ? "gloria" : "dia"} /><Sol2 x={1720} y={150} r={66} />
    <ellipse cx={960} cy={480} rx={520 * k + 1} ry={360 * k + 1} fill="#fff6c8" opacity={0.9 * k} filter="url(#bri2)" />
    <Nuvem2 x={380 + 10 * s_(a * 0.4)} y={190} s={1} /><Nuvem2 x={1330} y={250} s={0.8} />
    {/* mar no horizonte, que dá lugar a morros floridos */}
    <path d={`M-200 440 L2120 440 L2120 600 L-200 600 Z`} fill="#69b1cd" stroke={L} strokeWidth={4} />
    <path d={ondas(-200 + ((a * 30) % 90), 476, 24, 45, 9)} fill="none" stroke="#fffdf6" strokeWidth={4} opacity={0.8} />
    {k > 0 && <g transform={`translate(0 ${(1 - k) * 160})`} opacity={Math.min(1, k * 2)}><Morro2 id={`${id}m`} longe d="M-200 500 Q300 410 780 505 Q960 530 1140 505 Q1600 400 2120 500 L2120 640 L-200 640 Z" cor="#b9d394" /></g>}
    <path d="M-200 540 Q400 510 960 540 Q1500 510 2120 540 L2120 1300 L-200 1300 Z" fill="#f3dca6" stroke={L} strokeWidth={5} />
    {/* caminho / água */}
    <path d={`M790 ${top + 30} L1130 ${top + 30} L1520 ${bot} L400 ${bot} Z`} fill="#fff3cc" opacity={k} />
    {k > 0.6 && <g opacity={(k - 0.6) * 2.5}><Flores2 pts={[[800, 700, 0.8], [1140, 730, 0.8], [700, 860], [1240, 890], [590, 1010, 1.2], [1350, 1030, 1.2]]} /></g>}
    {k < 1 && <g opacity={1 - Math.max(0, k - 0.75) * 4}>
      {[-1, 1].map((l) => <path key={l} d={`M${borda(l, dentro, 0, false, Math.min(1, k * 2.5))} L${borda(l, fora, 1.7, true)} Z`} fill="#69b1cd" {...(k < 0.02 ? {} : J)} strokeWidth={6} />)}
      {[-1, 1].map((l) => <g key={l} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${borda(l, fora, 1.7)}`} stroke={L} strokeWidth={24} /><path d={`M${borda(l, fora, 1.7)}`} stroke="#fffdf6" strokeWidth={15} />{k >= 0.02 && <><path d={`M${borda(l, dentro, 0, false, Math.min(1, k * 2.5))}`} stroke={L} strokeWidth={34} /><path d={`M${borda(l, dentro, 0, false, Math.min(1, k * 2.5))}`} stroke="#fffdf6" strokeWidth={25} /><path d={`M${borda(l, (u) => dentro(u) + 26, 0, false, Math.min(1, k * 2.5))}`} stroke="#a9dbe8" strokeWidth={12} /></>}</g>)}
      {[545, 605, 680, 765, 860, 965, 1080].map((y, i) => { const u = (y - top) / (bot - top), e = mix(170, 560, u), g = mix(0, mix(112, 560, u), k); return [-1, 1].map((l) => { const larg = e - g, p = 18 + i * 6; return larg > p * 2.6 && <path key={`${y}${l}`} d={ondas(960 + l * (g + larg / 2) - p + (i % 2 ? 1 : -1) * larg * 0.16 + 12 * s_(a * 2.4 + i + l), y, 1, p, 8 + i * 1.6)} fill="none" stroke={i % 2 ? "#a9dbe8" : "#fffdf6"} strokeWidth={5 + i} strokeLinecap="round" />; }); })}
    </g>}
    <Pedra2 x={150} y={760} s={1.5} /><Pedra2 x={1800} y={730} s={1.3} /><Tufos pts={[[90, 900], [430, 760], [1500, 750], [1850, 930]]} /><Flores2 pts={[[60, 1000], [1870, 1010]]} />
  </>;
};
