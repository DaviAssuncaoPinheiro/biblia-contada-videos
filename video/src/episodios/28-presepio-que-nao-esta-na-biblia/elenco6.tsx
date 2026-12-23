// Ep. 28 — PARTE 6: Hoje28 (a pessoa de hoje: moça de uniforme, mochila, cara de cansaço; a parte 7 também usa) e objetos da cena.
import React from "react";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ps } from "../14-trombetas-nao-sao-o-fim/comum";

const L = "#3b2416", s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pt = [number, number];
const JEANS = "#5d7396";

export const HOJE_PRE: Partial<Pessoa2Props> = { mulher: true, tunica: "#5f9e94", faixa: null, cabeloTipo: "longo", cabelo: "#3a2418", pele: PELE.morena };
export type HojeProps = Partial<Pessoa2Props> & { id: string; x: number; y: number; s?: number; a: number; olho?: Pt; esp?: boolean; rot?: number; k?: number; mochila?: boolean; joelhos?: boolean; cansada?: number };

/** A PESSOA DE HOJE. Origem = chão (pés ou joelhos). Em pé: altura ≈ 372·s. `joelhos`: ajoelhada (≈ 312·s; mãos com y ≤ -170).
 *  `mochila` = nas costas (padrão true). `cansada` 0..1 = olheiras. */
export const Hoje28: React.FC<HojeProps> = ({ mochila = true, joelhos, cansada = 1, incl = 0, vira = 0, x, y, s = 1, rot = 0, esp, id, a, k = 2, maoE, maoD, ...p }) => {
  const dx = vira * 10;
  const atras = mochila ? <g><path d="M-84 -236 C-92 -250 92 -250 84 -236 L92 -122 C80 -104 -80 -104 -92 -122 Z" fill="#c9764a" {...J} /><path d="M-86 -160 L-60 -160 M60 -160 L86 -160" stroke={L} strokeWidth={4} /></g> : null;
  const frente = <g>
    <path d="M-48 -154 C-56 -108 -68 -62 -74 -28 C-44 -16 44 -16 74 -28 C68 -62 56 -108 48 -154 Z" fill={JEANS} {...J} strokeWidth={4} />
    <path d="M0 -110 L0 -22 M-46 -142 L46 -142 M-30 -142 q-4 22 -24 26 M30 -142 q4 22 24 26" fill="none" stroke={L} strokeWidth={3} opacity={0.6} />
    {[-28, 28].map((u) => <path key={u} d={`M${u - 20} -6 C${u - 20} -24 ${u + 20} -24 ${u + 20} -6 C${u + 16} 3 ${u - 16} 3 ${u - 20} -6 Z`} fill="#f4efe4" {...J} strokeWidth={4} />)}
    {mochila && [-1, 1].map((l) => <g key={l} fill="none" strokeLinecap="round"><path d={`M${l * 34} -240 Q${l * 46} -200 ${l * 40} -168`} stroke={L} strokeWidth={15} /><path d={`M${l * 34} -240 Q${l * 46} -200 ${l * 40} -168`} stroke="#c9764a" strokeWidth={7} /></g>)}
    <path d="M-24 -242 L-6 -224 L0 -238 L6 -224 L24 -242" fill="#fffaf0" {...J} strokeWidth={3.4} />
    <path d="M-8 -228 L-20 -202 M8 -228 L-4 -202" stroke="#b8432e" strokeWidth={3.4} fill="none" /><rect x={-28} y={-204} width={32} height={26} rx={4} fill="#fffaf0" {...J} strokeWidth={3} /><circle cx={-19} cy={-191} r={5} fill="#a9cfe0" stroke={L} strokeWidth={2} /><path d="M-10 -195 L0 -195 M-10 -188 L-2 -188" stroke={L} strokeWidth={2.4} />
    {cansada > 0 && <g transform={`rotate(${incl} 0 -246)`} opacity={cansada}><path d={`M${dx - 29} -286 q9 7 18 0 M${dx + 11} -286 q9 7 18 0`} fill="none" stroke="#8a5a78" strokeWidth={3.4} strokeLinecap="round" /><path d={`M${dx + 30} -346 q20 6 22 34`} fill="none" stroke="#3a2418" strokeWidth={5} strokeLinecap="round" /></g>}
  </g>;
  const comum = { ...HOJE_PRE, ...p, a, k, vira, incl, atras, frente };
  if (!joelhos) return <Ps id={id} x={x} y={y} s={s} rot={rot} esp={esp} maoE={maoE} maoD={maoD} {...comum} />;
  const mE: Pt = maoE ?? [-12, -184], mD: Pt = maoD ?? [12, -184], pele = comum.pele ?? PELE.morena;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${esp ? -s : s} ${s})`}>
    <ellipse cy={8} rx={104} ry={13} fill={L} opacity={0.14} />
    <clipPath id={`${id}cl`}><rect x={-400} y={-800} width={800} height={684} /></clipPath>
    <g transform="translate(0 60)"><g clipPath={`url(#${id}cl)`}><Ps id={id} x={0} y={0} maoE={mE} maoD={mD} {...comum} /></g></g>
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 66} cy={-4} rx={24} ry={12} fill="#f4efe4" {...J} strokeWidth={4} />)}
    <path d="M-52 -60 C-66 -44 -84 -26 -78 -6 C-66 12 -24 10 -8 -4 L0 -16 L8 -4 C24 10 66 12 78 -6 C84 -26 66 -44 52 -60 Z" fill={JEANS} {...J} strokeWidth={4} />
    <path d="M-66 -22 q26 16 52 2 M14 -20 q26 14 52 -2" fill="none" stroke={L} strokeWidth={3} opacity={0.45} />
    {[mE, mD].map((m, i) => m[1] > -150 && <circle key={i} cx={m[0]} cy={m[1] + 60} r={13} fill={pele} {...J} strokeWidth={4} />)}
  </g>;
};

/** remendos e costuras na roupa dos pastores (passar em `frente` da Pessoa2) */
export const Remendos: React.FC<{ n?: 0 | 1 | 2 }> = ({ n = 0 }) => {
  const q = [[[-34, -112, -8, "#8a5a3a"], [20, -74, 10, "#7a8f5a"], [-6, -54, -4, "#b8745a"]], [[16, -120, 8, "#c98f5a"], [-40, -70, -10, "#6f8a9a"]], [[-28, -90, 6, "#8a5a3a"], [22, -58, -8, "#7a8f5a"]]][n] as [number, number, number, string][];
  return <g>{q.map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-15} y={-14} width={30} height={28} rx={4} fill={c} {...J} strokeWidth={3} /><rect x={-10} y={-9} width={20} height={18} fill="none" stroke="#fbf0d8" strokeWidth={2.2} strokeDasharray="4 4" /></g>)}<path d="M-52 -34 l10 -8 l6 10 l10 -8 M34 -30 l8 -10 l8 8" fill="none" stroke={L} strokeWidth={3} opacity={0.6} /></g>;
};

/** contorno tracejado do lugar vazio (alguém ajoelhado); origem = chão, ~340 de altura em s=1. `acende` 0..1 */
export const LugarVazio: React.FC<{ a: number; s?: number; acende?: number }> = ({ a, s = 1, acende = 0 }) => <g transform={`scale(${s})`}>
  <ellipse cy={-150} rx={150 + 90 * acende} ry={200 + 90 * acende} fill="#fff1b8" opacity={0.6 + 0.15 * s_(a * 4) + 0.25 * acende} filter="url(#bri2)" />
  <path d="M-84 6 C-104 -30 -70 -60 -56 -70 C-60 -130 -74 -170 -40 -186 C-70 -210 -72 -306 0 -308 C72 -306 70 -210 40 -186 C74 -170 60 -130 56 -70 C70 -60 104 -30 84 6 Z" fill="#fffdf0" fillOpacity={0.4 + 0.4 * acende} stroke={acende > 0.5 ? "#e8ad35" : "#d8392b"} strokeWidth={9} strokeDasharray="22 16" strokeDashoffset={-a * 34} strokeLinecap="round" />
</g>;

/** mochila aberta no chão; base y=0, ~260 de largura */
export const MochilaAberta: React.FC = () => <g>
  <ellipse cy={6} rx={150} ry={16} fill={L} opacity={0.16} />
  <path d="M-110 -122 C-130 -200 -40 -230 60 -206 L96 -150 Z" fill="#e0946a" {...J} strokeWidth={5} />
  <path d="M-112 -124 L112 -124 L124 -10 C90 12 -90 12 -124 -10 Z" fill="#c9764a" {...J} strokeWidth={6} />
  <path d="M-112 -124 C-60 -96 60 -96 112 -124 C60 -146 -60 -146 -112 -124 Z" fill="#7a432a" {...J} strokeWidth={5} />
  <rect x={-66} y={-70} width={132} height={56} rx={14} fill="#e0946a" {...J} /><path d="M-40 -46 L40 -46" stroke={L} strokeWidth={6} />
</g>;
/** conta a pagar (boleto); ~150×190, centro na origem */
export const Conta: React.FC = () => <g><path d="M-74 -96 L74 -96 L74 90 L56 80 L37 92 L18 80 L0 92 L-18 80 L-37 92 L-56 80 L-74 92 Z" fill="#fffaf0" {...J} strokeWidth={5} /><rect x={-58} y={-80} width={116} height={28} fill="#d8553f" {...J} strokeWidth={3} /><path d="M-54 -32 L40 -32 M-54 -10 L54 -10 M-54 12 L20 12" stroke={L} strokeWidth={6} opacity={0.5} strokeLinecap="round" />{[-52, -42, -36, -24, -14, -8, 6, 18, 24, 38, 50].map((u, i) => <path key={u} d={`M${u} 34 L${u} 66`} stroke={L} strokeWidth={i % 3 ? 4 : 8} />)}</g>;
/** remédio: frasco e cartela; base y=0 */
export const Remedio: React.FC = () => <g><rect x={-46} y={-118} width={76} height={118} rx={16} fill="#e8a14e" {...J} strokeWidth={5} /><rect x={-38} y={-146} width={60} height={32} rx={8} fill="#fffaf0" {...J} strokeWidth={5} /><rect x={-46} y={-86} width={76} height={50} fill="#fffaf0" {...J} strokeWidth={4} /><path d="M-8 -76 L-8 -46 M-23 -61 L7 -61" stroke="#d8392b" strokeWidth={10} /><g transform="translate(62 -18) rotate(12)"><rect x={-34} y={-30} width={68} height={52} rx={8} fill="#c3ced3" {...J} strokeWidth={4} />{[-16, 14].map((u) => [-14, 6].map((v) => <ellipse key={`${u}${v}`} cx={u} cy={v} rx={11} ry={8} fill="#f6b8b0" stroke={L} strokeWidth={2.4} />))}</g></g>;
/** foto da família num porta-retrato; ~190×160, centro na origem */
export const Foto: React.FC = () => <g><rect x={-95} y={-80} width={190} height={160} rx={10} fill="#a8683a" {...J} strokeWidth={5} /><rect x={-78} y={-64} width={156} height={128} fill="#bfe0ea" {...J} strokeWidth={4} /><path d="M-78 34 Q0 12 78 34 L78 64 L-78 64 Z" fill="#a9c77f" stroke={L} strokeWidth={3} />{[[-38, -6, 24, "#5f9e94", "#d8a077", "#3a2418"], [34, -14, 24, "#c25a41", "#ecbd96", "#8a8a8a"], [0, 18, 19, "#f2c94c", "#d8a077", "#3a2418"]].map(([x, y, r, c, p, h], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={`M${-(r as number)} 46 Q0 ${-4} ${r} 46 Z`} fill={c as string} stroke={L} strokeWidth={3} /><circle r={r as number} fill={p as string} stroke={L} strokeWidth={3} /><path d={`M${-(r as number)} -2 Q0 ${-(r as number) * 1.9} ${r} -2 Q0 ${-(r as number) * 0.6} ${-(r as number)} -2 Z`} fill={h as string} stroke={L} strokeWidth={2.4} /><circle cx={-7} cy={4} r={3} fill={L} /><circle cx={7} cy={4} r={3} fill={L} /><path d="M-6 12 q6 6 12 0" fill="none" stroke={L} strokeWidth={2.4} /></g>)}</g>;
