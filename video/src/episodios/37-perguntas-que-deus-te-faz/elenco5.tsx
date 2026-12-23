// Ep. 37 — peças novas da PARTE 5 (Elias): gente sentada, multidões, contador, bilhete, jarra, placa da ovelha, vento, pedrinhas, foguinho e rodoviária.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Sent = Pessoa2Props & { x: number; y: number; s: number; a: number; frente?: React.ReactNode };

/** sentado no CHÃO, pernas cruzadas. (x,y) = assento; centro do rosto em y - 223*s */
export const Sentado5: React.FC<Sent> = ({ x, y, s, a, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy={4} rx={150} ry={17} fill={L} opacity={0.14} />
  <clipPath id={`${p.id}s`}><rect x={-400} y={-600} width={800} height={500} /></clipPath>
  <g transform="translate(0 75)"><g clipPath={`url(#${p.id}s)`}><Pessoa2 piscar={pisca(a, 2)} {...p} /></g></g>
  <path d="M-118 -8 Q-112 -52 -58 -64 Q0 -48 58 -64 Q112 -52 118 -8 Q60 10 0 4 Q-60 10 -118 -8 Z" fill={p.tunica ?? "#d9c7a0"} {...J} />
  <path d="M-70 -26 Q-20 -8 40 -30 M70 -24 Q30 -6 -4 -14" fill="none" stroke={L} strokeWidth={3} opacity={0.45} />
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 72} cy={-6} rx={24} ry={13} fill={p.pele ?? "#ecbd96"} {...J} />)}</g>;

/** sentado num BANCO, túnica até o pé. (x,y) = chão; centro do rosto em y - 248*s; mãos valem +50 no y */
export const NoBanco5: React.FC<Sent> = ({ x, y, s, a, frente, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <clipPath id={`${p.id}b`}><rect x={-400} y={-600} width={800} height={478} /></clipPath>
  <g transform="translate(0 50)"><g clipPath={`url(#${p.id}b)`}><Pessoa2 piscar={pisca(a, 2)} {...p} />{frente}</g></g>
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 34} cy={-6} rx={22} ry={12} fill={p.pele ?? "#ecbd96"} {...J} />)}
  <path d="M-52 -82 Q0 -92 52 -82 Q80 -72 72 -50 L66 -14 Q0 -2 -66 -14 L-72 -50 Q-80 -72 -52 -82 Z" fill={p.tunica ?? "#e58a45"} {...J} />
  <path d="M-64 -52 Q-30 -38 0 -48 Q30 -38 64 -52 M0 -46 L0 -12" fill="none" stroke={L} strokeWidth={3} opacity={0.45} /></g>;

/** bonequinho de multidão. Pés na origem, ~170 de altura */
const Mini: React.FC<{ i: number; bravo?: boolean; a: number }> = ({ i, bravo, a }) => {
  const cor = bravo ? ["#8f5fa8", "#c8574a", "#6d5a8f", "#b5623c"][i % 4] : ["#7fa36b", "#e0905a", "#7fb3c8", "#f2c063", "#c98aa0", "#b98bb0"][i % 6];
  const pele = ["#ecbd96", "#d8a077", "#f8d3b4", "#b27a54"][(i * 7) % 4], cab = ["#5a3420", "#2f2119", "#8a5631", "#b9b0a2"][(i * 3) % 4];
  return <g>
    <path d="M-28 -92 Q0 -104 28 -92 L42 0 Q0 10 -42 0 Z" fill={cor} {...J} strokeWidth={4} />
    <circle cy={-126} r={36} fill={pele} {...J} strokeWidth={4} />
    {bravo ? <path d="M-38 -140 Q-36 -182 0 -186 Q36 -182 38 -140 Q0 -156 -38 -140 Z" fill={["#f2c94c", "#8a3f50"][i % 2]} {...J} strokeWidth={4} />
      : <path d="M-37 -126 Q-44 -168 0 -166 Q44 -168 37 -126 Q26 -150 0 -148 Q-26 -150 -37 -126 Z" fill={cab} {...J} strokeWidth={4} />}
    <circle cx={-12} cy={-126} r={4.6} fill={L} /><circle cx={12} cy={-126} r={4.6} fill={L} />
    {bravo ? <path d="M-20 -140 L-6 -134 M20 -140 L6 -134 M-8 -108 Q0 -115 8 -108" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
      : <path d="M-10 -113 Q0 -104 10 -113" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />}
    {!bravo && i % 5 === 0 && <g><path d="M24 -80 Q52 -96 56 -128" stroke={L} strokeWidth={15} strokeLinecap="round" fill="none" /><path d="M24 -80 Q52 -96 56 -128" stroke={cor} strokeWidth={8} strokeLinecap="round" fill="none" /><circle cx={57 + 5 * s_(a * 6 + i)} cy={-134} r={10} fill={pele} {...J} strokeWidth={3.5} /></g>}
  </g>;
};
/** fileiras de gente. `filas` do fundo pra frente; `k(fila)` 0..1 = a fileira pulando pra dentro */
export const Multidao5: React.FC<{ a: number; filas: { y: number; s: number; x0: number; x1: number; n: number; k?: number }[]; bravo?: boolean }> = ({ a, filas, bravo }) => <g>
  {filas.map((f, j) => (f.k ?? 1) <= 0 ? null : <g key={j}>{Array.from({ length: f.n }, (_, i) => {
    const x = f.x0 + ((f.x1 - f.x0) * (i + (j % 2) * 0.5)) / Math.max(1, f.n - 1), id = i + j * 13;
    return <g key={i} transform={`translate(${x} ${f.y + 3 * s_(a * 3 + id * 1.7) + (id % 3) * 6}) scale(${f.s * (f.k ?? 1)})`}><Mini i={id} a={a} bravo={bravo} /></g>;
  })}</g>)}</g>;

/** cartão de contador. Origem = centro */
export const Contador5: React.FC<{ x: number; y: number; txt: string; rot?: number; s?: number; w?: number; tam?: number; cor?: string }> = ({ x, y, txt, rot = -3, s = 1, w = 340, tam = 150, cor = "#c8392b" }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-w / 2} y={-105} width={w} height={210} rx={22} fill="#fffaf0" {...J} strokeWidth={8} />
  <text y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor="middle">{txt}</text></g>;

/** bilhete da rainha, carinha emburrada desenhada. Origem = centro, ~170x190 */
export const Bilhete5: React.FC = () => <g>
  <path d="M-86 -96 L84 -102 L90 92 L60 80 L30 98 L0 82 L-30 98 L-60 82 L-88 96 Z" fill="#fffaf0" {...J} strokeWidth={5} />
  <text y={-52} fontFamily={FONTE.titulo} fontSize={38} fill="#c8392b" textAnchor="middle">TE PEGO!</text>
  <circle cy={20} r={44} fill="#f6b545" {...J} strokeWidth={4} /><circle cx={-15} cy={14} r={5.5} fill={L} /><circle cx={15} cy={14} r={5.5} fill={L} />
  <path d="M-30 -4 L-6 8 M30 -4 L6 8 M-16 44 Q0 30 16 44" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;

/** jarra de barro com água. Origem = base */
export const Jarra5: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M34 -108 Q82 -100 66 -58 Q56 -40 40 -42" fill="none" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M34 -108 Q82 -100 66 -58 Q56 -40 40 -42" fill="none" stroke="#c9703f" strokeWidth={12} strokeLinecap="round" />
  <path d="M-30 -130 L30 -130 L22 -112 Q64 -80 50 -36 Q40 0 0 0 Q-40 0 -50 -36 Q-64 -80 -22 -112 Z" fill="#d9844b" {...J} strokeWidth={5} />
  <ellipse cy={-130} rx={32} ry={9} fill="#8ccbe0" {...J} /><path d="M-48 -54 Q0 -42 48 -54" stroke="#f6d99a" strokeWidth={9} fill="none" /></g>;

/** fumacinha de coisa quente */
export const Vapor5: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-30, 0, 30].map((d, i) => { const p = (a * 0.8 + i / 3) % 1; return <path key={i} d={`M${d} ${-30 * p} q-14 -18 0 -34 q14 -16 0 -34`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.95 * (1 - p)} />; })}</g>;

/** placa de papelão segurada pela ovelha (coordenadas da OVELHA, usar em objFrente) */
export const PlacaOv5: React.FC = () => <g transform="translate(0 -74) rotate(-3)">
  <rect x={-104} y={-46} width={208} height={100} rx={10} fill="#e9c48c" {...J} strokeWidth={5} />
  <text y={-4} fontFamily={FONTE.titulo} fontSize={44} fill={L} textAnchor="middle">SEM</text>
  <text y={42} fontFamily={FONTE.titulo} fontSize={48} fill="#c8392b" textAnchor="middle">BRONCA</text>
  {[-106, 106].map((x) => <circle key={x} cx={x} cy={6} r={14} fill="#8a5631" {...J} strokeWidth={4} />)}</g>;

/** riscos de vento e folhas voando pela tela */
export const Vento5: React.FC<{ a: number; op?: number }> = ({ a, op = 1 }) => <g opacity={op}>
  {[[120, 0], [330, 0.4], [560, 0.75], [760, 0.2], [930, 0.6]].map(([y, f], i) => { const p = (a * 0.9 + f) % 1; return <path key={i} transform={`translate(${-700 + 2800 * p} ${y})`} d="M0 0 q120 -34 240 0 t240 0 q40 -8 30 -34 q-12 -22 -36 -6" stroke="#fffdf4" strokeWidth={12} fill="none" strokeLinecap="round" />; })}
  {Array.from({ length: 9 }, (_, i) => { const p = (a * 0.75 + i * 0.137) % 1; return <path key={i} transform={`translate(${-100 + 2100 * p} ${90 + i * 105 + 50 * s_(p * 9 + i)}) rotate(${p * 900})`} d="M0 -22 Q24 0 0 24 Q-24 0 0 -22 Z" fill="#9cc979" {...J} strokeWidth={3.5} />; })}</g>;

/** pedrinhas pulando no terremoto */
export const Pedrinhas5: React.FC<{ a: number; y: number }> = ({ a, y }) => <g>{[90, 330, 560, 760, 1180, 1400, 1630, 1840].map((x, i) => { const h = Math.abs(s_(a * 11 + i * 1.3)) * (60 + (i % 3) * 30); return <path key={i} transform={`translate(${x} ${y + (i % 2) * 70 - h}) rotate(${s_(a * 9 + i) * 30})`} d="M-30 10 L-20 -20 L12 -28 L32 0 L18 22 L-12 24 Z" fill="#c9b79c" {...J} />; })}</g>;

/** foguinho pequeno e simpático. Origem = base */
export const Foguinho5: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`scale(${s})`}><circle cy={-60} r={130} fill="#ffe59a" opacity={0.7} filter="url(#bri2)" />
  {[[-42, 90, "#f08a3c"], [40, 100, "#f08a3c"], [0, 140, "#f6a93f"]].map(([x, h, c], i) => <path key={i} d={`M${(x as number) - 40} 0 Q${(x as number) - 48} ${-(h as number) * 0.55} ${(x as number) + 14 * s_(a * 8 + i * 2)} ${-(h as number) - 14 * s_(a * 11 + i)} Q${(x as number) + 48} ${-(h as number) * 0.5} ${(x as number) + 40} 0 Z`} fill={c as string} {...J} />)}
  <path d={`M-30 0 Q-34 -44 ${6 * s_(a * 9)} -80 Q34 -42 30 0 Z`} fill="#fde58a" /></g>;

/** RODOVIÁRIA clara: parede, cobertura, ônibus passando e relógio. Chão em y=850 */
export const Rodoviaria5: React.FC<{ a: number; bus?: number }> = ({ a, bus = 1250 }) => <g>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#cfe8ee" />
  <g transform={`translate(${bus + 10 * s_(a * 2)} 560)`}><path d="M-330 -200 Q-330 -240 -290 -240 L270 -240 Q330 -230 340 -150 L344 90 L-330 90 Z" fill="#f2c94c" {...J} strokeWidth={6} />{[-290, -160, -30, 100].map((x) => <rect key={x} x={x} y={-200} width={106} height={110} rx={12} fill="#bfe0ec" {...J} />)}<path d="M230 -200 L300 -196 L316 -90 L230 -90 Z" fill="#bfe0ec" {...J} /><path d="M-330 -40 L342 -40" stroke="#e2705a" strokeWidth={24} />{[-200, 200].map((x) => <g key={x} transform={`translate(${x} 96)`}><circle r={58} fill="#4a4458" {...J} strokeWidth={6} /><circle r={22} fill="#b9c2cc" {...J} /></g>)}</g>
  <path d="M-400 700 L2400 700 L2400 1500 L-400 1500 Z" fill="#e4d3b0" {...J} strokeWidth={6} />{[850, 960].map((y) => <path key={y} d={`M-400 ${y} L2400 ${y}`} stroke="#cdb88c" strokeWidth={5} />)}
  <path d="M-400 60 L2400 40 L2400 130 L-400 150 Z" fill="#e2705a" {...J} strokeWidth={6} />{[120, 1800].map((x) => <rect key={x} x={x - 20} y={130} width={40} height={620} fill="#8fa6b3" {...J} />)}</g>;

/** banco de madeira. Origem = chão, meio; assento a 80*s */
export const Banco5: React.FC<{ s?: number; w?: number }> = ({ s = 1, w = 420 }) => <g transform={`scale(${s})`}>
  <rect x={-w / 2} y={-170} width={w} height={34} rx={10} fill="#c98a4b" {...J} /><rect x={-w / 2} y={-92} width={w} height={26} rx={10} fill="#a8683a" {...J} />
  {[-w / 2 + 30, w / 2 - 30].map((x) => <path key={x} d={`M${x} -170 L${x} 0`} stroke="#7a4a2c" strokeWidth={18} strokeLinecap="round" />)}</g>;

/** mala com adesivos. Origem = base */
export const Mala5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-34 -150 L-34 -186 L34 -186 L34 -150" fill="none" stroke={L} strokeWidth={20} strokeLinejoin="round" /><path d="M-34 -150 L-34 -186 L34 -186 L34 -150" fill="none" stroke="#8a5631" strokeWidth={9} />
  <rect x={-90} y={-154} width={180} height={150} rx={22} fill="#6f93b8" {...J} strokeWidth={6} /><path d="M-50 -154 L-50 -4 M50 -154 L50 -4" stroke="#4f7397" strokeWidth={14} /><circle cx={6} cy={-100} r={24} fill="#f2c94c" {...J} /><rect x={-28} y={-62} width={50} height={32} rx={6} fill="#f6c9bb" {...J} />
  {[-60, 60].map((x) => <circle key={x} cx={x} cy={2} r={11} fill="#4a4458" {...J} />)}</g>;
