// Ep. 27 — peças da PARTE 6 (vergonha): praça (cor viva ou desbotada), banco, gente sentada, lembranças que flutuam, mão aberta.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";
import { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ps } from "./comum";
import { J27 } from "./kit27";

const L = M.linha, s_ = Math.sin, J = J27;
type Pt = [number, number];

// ------------------------------------------------------------------ praça
const VIVA = { ceu: "#bfe3ee", ceu2: "#eaf6ee", sol: "#fbe2a0", nuvem: "#fffaf0", longe: "#c9dcae", grama: "#a9c77f", copa: "#8fb56a", copa2: "#a9c97c", tronco: "#a37450", piso: "#efdcae", pedra: "#d9c398", agua: "#9fd3e2", flor: ["#e2705a", "#f2b934", "#b79ad0", "#fffaf0"], casa: ["#f6c9a8", "#f7e2a6", "#cfe0ea"], telha: "#c25a41" };
const PALIDA: typeof VIVA = { ceu: "#dcdcd6", ceu2: "#eeeae0", sol: "#efe6cc", nuvem: "#f4f1ea", longe: "#d2d1c2", grama: "#c2bfa8", copa: "#aeab95", copa2: "#bbb8a2", tronco: "#9a8c7c", piso: "#e2dbc8", pedra: "#cfc7b4", agua: "#c6cdca", flor: ["#c3b6a8", "#cfc5ac", "#bdb6bb", "#eee9dc"], casa: ["#ddd2c4", "#e2dcc6", "#d3d6d3"], telha: "#ab9283" };

const Arv: React.FC<{ x: number; y: number; s: number; p: typeof VIVA }> = ({ x, y, s, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-22 0 C-16 -70 -18 -130 -24 -190 L24 -190 C18 -130 16 -70 22 0 Z" fill={p.tronco} {...J} />
  <g fill={L} stroke={L} strokeWidth={10}><circle cx={-74} cy={-230} r={78} /><circle cx={70} cy={-236} r={84} /><circle cx={0} cy={-314} r={96} /></g>
  <g fill={p.copa}><circle cx={-74} cy={-230} r={78} /><circle cx={70} cy={-236} r={84} /><circle cx={0} cy={-314} r={96} /></g>
  <g fill={p.copa2}><circle cx={-30} cy={-340} r={44} /><circle cx={-90} cy={-250} r={32} /><circle cx={60} cy={-270} r={36} /></g>
</g>;
export const Flor6: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M0 0 L0 -34 M0 -12 q-18 -2 -22 -16 q18 0 22 16" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />
  {[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={13 * Math.cos((g * Math.PI) / 180)} cy={-44 + 13 * s_((g * Math.PI) / 180)} r={11} fill={cor} stroke={L} strokeWidth={3} />)}<circle cy={-44} r={8} fill="#fbd064" stroke={L} strokeWidth={3} />
</g>;
/** praça de bairro de dia: casas, árvores, fonte, poste, canteiros. Calçada a partir de y≈800 */
export const Praca: React.FC<{ a: number; palida?: boolean }> = ({ a, palida }) => { const p = palida ? PALIDA : VIVA; return <g>
  <rect x={-300} y={-300} width={2520} height={1700} fill={p.ceu} /><rect x={-300} y={430} width={2520} height={400} fill={p.ceu2} />
  <circle cx={1660} cy={190} r={130} fill={p.sol} opacity={0.45} /><circle cx={1660} cy={190} r={78} fill={p.sol} {...J} />
  {[[430, 210, 1], [1130, 140, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x + 14 * s_(a * 0.5 + x)} ${y}) scale(${s})`}><path d="M-120 30 C-150 -10 -100 -46 -62 -30 C-52 -86 38 -90 56 -36 C100 -56 150 -14 122 30 Z" fill={p.nuvem} {...J} /></g>)}
  <path d="M-200 660 Q420 520 1020 640 T2200 590 L2200 1300 L-200 1300 Z" fill={p.longe} {...J} strokeWidth={4} />
  <g filter="url(#t2)">
    {[[330, 700, 0], [520, 690, 1], [1260, 700, 2], [1460, 706, 0]].map(([x, y, i]) => <g key={x} transform={`translate(${x} ${y})`}><rect x={-80} y={-130} width={160} height={150} fill={p.casa[i]} {...J} /><path d="M-100 -122 L0 -206 L100 -122 Z" fill={p.telha} {...J} /><rect x={-22} y={-56} width={44} height={76} rx={20} fill={p.tronco} {...J} />{[-52, 52].map((dx) => <rect key={dx} x={dx - 17} y={-100} width={34} height={38} fill="#fffaf0" {...J} strokeWidth={3.6} />)}</g>)}
    <path d="M-200 740 Q500 690 1100 736 T2200 720 L2200 1300 L-200 1300 Z" fill={p.grama} {...J} />
    <Arv x={130} y={830} s={1.25} p={p} /><Arv x={1800} y={820} s={1.15} p={p} />
    <path d="M-200 850 Q960 792 2200 850 L2200 1300 L-200 1300 Z" fill={p.piso} {...J} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-60 + i * 205} 866 l-60 260`} stroke={p.pedra} strokeWidth={5} />)}<path d="M-200 960 Q960 920 2200 960" fill="none" stroke={p.pedra} strokeWidth={5} />
    <g transform="translate(1530 812)"><ellipse rx={150} ry={34} fill={p.pedra} {...J} /><ellipse cy={-8} rx={122} ry={20} fill={p.agua} {...J} strokeWidth={3.6} /><path d="M-16 -8 L-10 -96 L10 -96 L16 -8 Z" fill={p.pedra} {...J} /><ellipse cy={-98} rx={54} ry={13} fill={p.pedra} {...J} />{[-1, 1].map((l) => <path key={l} d={`M0 -104 q${l * 34} -${50 + 8 * s_(a * 5 + l)} ${l * 62} 34`} fill="none" stroke={p.agua} strokeWidth={9} strokeLinecap="round" />)}</g>
    <g transform="translate(380 850)"><path d="M0 0 L0 -330" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 L0 -330" stroke="#6f8f86" strokeWidth={8} /><path d="M-28 -330 L28 -330 L20 -386 L-20 -386 Z" fill="#fff3c4" {...J} /><path d="M-32 -386 L0 -414 L32 -386 Z" fill="#6f8f86" {...J} /></g>
    {[[60, 900], [250, 872], [1690, 876], [1870, 920]].map(([x, y], i) => <g key={x}><ellipse cx={x} cy={y} rx={82} ry={30} fill={p.copa} {...J} /><Flor6 x={x - 36} y={y - 8} cor={p.flor[i % 4]} /><Flor6 x={x + 30} y={y - 2} cor={p.flor[(i + 1) % 4]} /></g>)}
  </g>
</g>; };
/** fundo simples e quente, pra hora do close: parede de luz, folhas desfocadas, bolinhas */
export const FundoQuente: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-300} y={-300} width={2520} height={1700} fill="#f8dfae" /><ellipse cx={960} cy={420} rx={900} ry={620} fill="#fff1c8" opacity={0.85} filter="url(#bri2)" />
  {[[110, 210, 90], [1790, 320, 120], [1620, 760, 70], [230, 700, 60], [1420, 130, 50], [620, 130, 40]].map(([x, y, r], i) => <circle key={i} cx={x + 12 * s_(a * 0.6 + i)} cy={y + 10 * s_(a * 0.8 + i * 2)} r={r} fill={i % 2 ? "#f3c98a" : "#fff6da"} opacity={0.6} />)}
  <path d="M-200 900 Q500 820 1100 880 T2200 860 L2200 1300 L-200 1300 Z" fill="#e8c88e" />
</g>;

// ------------------------------------------------------------------ banco e gente sentada
/** banco de praça, visto de frente. y = chão; assento em y - 66*s */
export const BancoPraca: React.FC<{ x: number; y: number; w: number; s: number }> = ({ x, y, w, s }) => { const h = w / s / 2; return <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">
  <ellipse cy={8} rx={h + 20} ry={12} fill={L} opacity={0.14} />
  {[-h + 24, 0, h - 24].map((u) => <path key={u} d={`M${u} -186 L${u} 6`} stroke={L} strokeWidth={13} strokeLinecap="round" />)}
  {[-178, -134].map((v) => <rect key={v} x={-h} y={v} width={2 * h} height={30} rx={9} fill="#c98a4e" {...J} />)}
  <rect x={-h - 8} y={-74} width={2 * h + 16} height={24} rx={8} fill="#dba466" {...J} />
  {[-1, 1].map((l) => <path key={l} d={`M${l * h} -112 q${l * 24} 0 ${l * 20} 40`} fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" />)}
</g>; };
type SP = Omit<Pessoa2Props, "maoE" | "maoD"> & { x: number; y: number; s: number; a: number; k?: number; maoE?: Pt; maoD?: Pt; saia: string; saia2?: string; enfeite?: React.ReactNode; frente?: React.ReactNode };
/** pessoa SENTADA de frente: tronco da Pessoa2 (cortado na cintura) + colo e pernas. Origem = chão; rosto em y - 238*s.
 *  maoE/maoD em coordenadas do tronco (como na Pessoa2); na tela ficam 60 abaixo. */
export const Sentado: React.FC<SP> = ({ id, x, y, s, a, k = 2, maoE = [-34, -124], maoD = [34, -124], saia, saia2, enfeite, frente, pele = "#ecbd96", ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy={10} rx={104} ry={13} fill={L} opacity={0.14} />
  <clipPath id={`${id}cl`}><rect x={-400} y={-800} width={800} height={682} /></clipPath>
  <g transform="translate(0 60)"><g clipPath={`url(#${id}cl)`}><Ps id={id} x={0} y={0} a={a} k={k} maoE={maoE} maoD={maoD} pele={pele} {...p} frente={frente} /></g></g>
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 30} cy={6} rx={21} ry={11} fill={pele} {...J} strokeWidth={4} />)}
  <path d="M-52 -60 C-76 -56 -90 -40 -84 -24 C-80 -14 -68 -16 -66 -8 L-64 2 C-40 10 40 10 64 2 L66 -8 C68 -16 80 -14 84 -24 C90 -40 76 -56 52 -60 Z" fill={saia} {...J} strokeWidth={4} />
  <path d="M-72 -28 q30 18 62 2 M10 -26 q32 16 62 -2 M0 -20 L0 2" fill="none" stroke={L} strokeWidth={3} opacity={0.45} strokeLinecap="round" />
  {saia2 && <path d="M36 -58 L62 -54 L78 -8 L52 0 Z" fill={saia2} {...J} strokeWidth={4} />}
  {enfeite}
  {[maoE, maoD].map((m, i) => m[1] > -150 && <circle key={i} cx={m[0]} cy={m[1] + 62} r={13} fill={pele} {...J} strokeWidth={4} />)}
</g>;

// ------------------------------------------------------------------ lembranças
/** post-it rabiscado ou foto borrada (nunca se lê nem se vê o que é). ~150, centro na origem */
export const Lembranca: React.FC<{ n: number; s?: number; rot?: number }> = ({ n, s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {n % 2 === 0 ? <g><path d="M-66 -66 L66 -68 L70 44 L44 68 L-68 66 Z" fill={n % 4 ? "#f5b8a8" : "#fbe27a"} {...J} strokeWidth={5} /><path d="M70 44 L46 46 L44 68" fill="#fffaf0" {...J} strokeWidth={4} /><path d="M-44 -34 q18 -20 34 0 t34 0 t20 -4 M-42 0 q16 18 34 -2 t36 2 M-40 32 q20 -14 40 2" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" opacity={0.55} /></g>
    : <g><rect x={-72} y={-80} width={144} height={164} rx={6} fill="#fffaf0" {...J} strokeWidth={5} /><rect x={-58} y={-66} width={116} height={108} fill="#b9b3b0" {...J} strokeWidth={3} /><g filter="url(#sb2)" opacity={0.85}><circle cx={-18} cy={-22} r={24} fill="#8d8591" /><circle cx={22} cy={-6} r={28} fill="#d8c9bb" /><circle cx={-6} cy={22} r={22} fill="#7f8a94" /></g></g>}
</g>;
/** mão grande aberta, palma pra cima, com a marca discreta do cravo. Origem = punho; dedos pra esquerda */
export const MaoAberta: React.FC<{ s?: number; rot?: number; pele?: string }> = ({ s = 1, rot = 0, pele = "#ecbd96" }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M8 -12 C-6 -18 -20 -22 -24 -34 C-30 -40 -38 -34 -34 -24 L-28 -14 C-42 -14 -62 -16 -66 -9 C-68 -3 -60 -1 -46 -1 C-66 1 -68 12 -56 12 L-42 11 C-58 16 -54 26 -40 23 C-28 24 -8 24 10 14 Z" fill={pele} {...J} strokeWidth={3.6} />
  <ellipse cx={-14} cy={5} rx={6} ry={4.5} fill="#b5654c" stroke={L} strokeWidth={1.8} />
</g>;
