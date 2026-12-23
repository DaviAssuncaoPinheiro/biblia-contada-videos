// Ep. 38, peças da PARTE 5 (a do poço): abanador, alianças, janela das vizinhas, varal de retratos, papel da oração, banco comprido e gente sentada.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { BIA } from "../29-o-que-deus-nao-faz-por-voce/kit29";
import { Bia } from "./kit38";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** abanador de palha; origem = cabo (a mão) */
export const Abanador5: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`scale(${s}) rotate(${-22 + 26 * s_(a * 13)})`}>
  <path d="M0 8 L0 -38" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M0 8 L0 -38" stroke="#b87c4c" strokeWidth={6} strokeLinecap="round" />
  <path d="M0 -34 C-70 -44 -76 -130 0 -138 C76 -130 70 -44 0 -34 Z" fill="#f2d28a" {...J} />{[-44, -22, 0, 22, 44].map((x) => <path key={x} d={`M0 -40 L${x} -122`} stroke="#b98d55" strokeWidth={4} strokeLinecap="round" />)}</g>;

/** aliança dourada; centro na origem, raio ~62 */
export const Alianca5: React.FC<{ n: number }> = ({ n }) => <g>
  <circle r={78} fill="#fffaf0" {...J} strokeWidth={6} /><circle cy={8} r={44} fill="none" stroke={L} strokeWidth={26} /><circle cy={8} r={44} fill="none" stroke="#f2c04a" strokeWidth={16} />
  <path d="M-14 -40 L0 -58 L14 -40 L0 -30 Z" fill="#9fd3e8" {...J} strokeWidth={3.5} /><g transform="translate(58 52)"><circle r={28} fill="#c8392b" {...J} /><text y={14} fontSize={42} fill="#fffaf0" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{n}</text></g></g>;

/** retrato de papel pendurado por um pregador; origem = o ponto na corda. `tipo` 0 menina, 1 casa, 2 aliança, 3 pote, 4 lágrima */
export const Retrato5: React.FC<{ tipo: number; rot?: number }> = ({ tipo, rot = 0 }) => <g transform={`rotate(${rot})`}>
  <path d="M-118 14 L118 10 L122 270 L-122 274 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M-98 34 L98 32 L100 220 L-100 222 Z" fill={["#f6d9c9", "#cfe6ee", "#fbeab0", "#e2eecb", "#e6dcf0"][tipo]} {...J} strokeWidth={3.5} />
  {tipo === 0 && <g transform="translate(0 130)"><path d="M-44 4 Q-58 -74 0 -76 Q58 -74 44 4 Z" fill="#3d271b" {...J} /><path d="M-52 90 Q-44 26 0 28 Q44 26 52 90 Z" fill="#e58b4c" {...J} /><circle cy={-22} r={38} fill={PELE.morena} {...J} /><circle cx={-13} cy={-22} r={5} fill={L} /><circle cx={13} cy={-22} r={5} fill={L} /><path d="M-12 -4 q12 11 24 0" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
  {tipo === 1 && <g transform="translate(0 205)"><path d="M-60 0 L-60 -90 L60 -90 L60 0 Z" fill="#f1dcb2" {...J} /><path d="M-78 -86 L0 -150 L78 -86 Z" fill="#e2705a" {...J} /><path d="M-18 0 L-18 -48 Q0 -70 18 -48 L18 0 Z" fill="#8a5a3a" {...J} /></g>}
  {tipo === 2 && <g transform="translate(0 130)">{[-30, 30].map((x) => <g key={x}><circle cx={x} r={44} fill="none" stroke={L} strokeWidth={22} /><circle cx={x} r={44} fill="none" stroke="#f2c04a" strokeWidth={12} /></g>)}</g>}
  {tipo === 3 && <g transform="translate(0 205)"><path d="M-34 0 Q-70 -56 -30 -100 L-36 -124 L36 -124 L30 -100 Q70 -56 34 0 Z" fill="#cf8152" {...J} /><path d="M-50 -66 Q0 -52 50 -66" stroke="#fbe6b8" strokeWidth={8} fill="none" /></g>}
  {tipo === 4 && <g transform="translate(0 130)"><path d="M0 62 C-90 4 -66 -66 -30 -62 C-10 -60 0 -44 0 -32 C0 -44 10 -60 30 -62 C66 -66 90 4 0 62 Z" fill="#e2705a" {...J} /><path d="M-6 -30 L10 -4 L-10 16 L4 56" stroke="#fffaf0" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
  <rect x={-18} y={-26} width={36} height={66} rx={8} fill="#c98f5a" {...J} /></g>;

/** silhueta clara de um homem num quadro; `risco` 0..1 passa um traço suave. Centro na origem, 280x340 */
export const Silhueta5: React.FC<{ n: number; risco: number }> = ({ n, risco }) => <g>
  <path d="M-140 -168 L140 -172 L144 170 L-144 172 Z" fill="#fffaf0" {...J} strokeWidth={6} />
  <path d={n % 2 ? "M-86 140 Q-80 30 0 32 Q80 30 86 140 Z" : "M-100 140 Q-84 44 0 36 Q84 44 100 140 Z"} fill="#d9ccb4" {...J} strokeDasharray="16 10" /><circle cy={-42} r={n % 2 ? 60 : 66} fill="#d9ccb4" {...J} strokeDasharray="16 10" />
  <text y={-22} fontSize={66} fill="#8c7b6a" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{n}</text>
  {risco > 0 && <path d="M-112 130 L112 -130" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1.02 - 1.02 * Math.min(1, risco)} stroke="#c8392b" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.85} />}</g>;

/** parede de casa com um janelão; `children` = quem está dentro (coordenadas de tela). Vão: x0..x1, y 240..880 */
export const Janela5: React.FC<{ x0: number; x1: number; a: number; id: string; children: React.ReactNode }> = ({ x0, x1, id, children }) => <g>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#f1dcb2" />{[[140, 300], [1780, 420], [230, 760], [1700, 900], [1860, 180]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l90 -3 M${x + 40} ${y + 44} l80 -2`} stroke="#c9a873" strokeWidth={7} strokeLinecap="round" />)}
  <path d={`M${x0} 890 L${x0} 270 Q${x0} 225 ${x0 + 60} 225 L${x1 - 60} 222 Q${x1} 222 ${x1} 268 L${x1} 890 Z`} fill="#b5764a" {...J} strokeWidth={8} />
  <clipPath id={id}><rect x={x0 + 26} y={250} width={x1 - x0 - 52} height={622} /></clipPath><rect x={x0 + 26} y={250} width={x1 - x0 - 52} height={622} fill="#8fb6b0" />
  <g clipPath={`url(#${id})`}><g filter="url(#t2)">{children}</g></g>
  <path d={`M${x0 - 46} 872 L${x1 + 46} 866 L${x1 + 34} 934 L${x0 - 34} 940 Z`} fill="#e9d3a4" {...J} strokeWidth={7} />
  <path d={`M${x0 - 40} 232 L${x1 + 40} 226 L${x1 + 10} 172 L${x0 - 10} 178 Z`} fill="#e2705a" {...J} strokeWidth={6} /></g>;

/** folha com a oração ensaiada. Centro na origem, ~120x150 */
export const Papel5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-60 -76 L60 -80 L64 74 L-58 78 Z" fill="#fffdf6" {...J} />{[-48, -24, 0, 24, 48].map((y, i) => <path key={y} d={`M-40 ${y} q10 -8 20 0 t20 0 t20 0 ${i % 2 ? "" : "t20 0"}`} stroke="#6b8fa6" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;
/** bolinha de papel amassado, raio ~44 */
export const Bola5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-44 -6 L-30 -36 L-4 -30 L12 -46 L38 -26 L32 -6 L48 14 L22 40 L-2 30 L-26 42 L-36 16 Z" fill="#fffdf6" {...J} /><path d="M-30 -36 L-8 -4 L-36 16 M-8 -4 L32 -6 M-8 -4 L-2 30 M12 -46 L6 -22" stroke={L} strokeWidth={3} fill="none" opacity={0.55} /></g>;

/** banco comprido (assento na altura do JesusSenta38 com s=1); chão em 0, de x0 a x1 */
export const BancoLongo5: React.FC<{ x0: number; x1: number }> = ({ x0, x1 }) => <g>{[x0 + 30, x1 - 30].map((x) => <path key={x} d={`M${x - 14} -90 L${x + 14} -90 L${x + 9} 4 L${x - 9} 4 Z`} fill="#9a6238" {...J} />)}<path d={`M${x0} -116 L${x1} -118 L${x1} -84 L${x0} -82 Z`} fill="#b87c4c" {...J} /></g>;
/** BIA sentada (mesma construção do JesusSenta38); chão em (0,0). Mãos com y <= -150 */
export const BiaSentada5: React.FC<Omit<React.ComponentProps<typeof Bia>, "x" | "y" | "s">> = ({ id, a, ...p }) => { const cor = BIA.tunica as string; return <g>
  <clipPath id={`bs${id}`}><rect x={-400} y={-900} width={800} height={802} /></clipPath><g clipPath={`url(#bs${id})`}><Bia id={id} a={a} x={0} y={28} s={1} {...p} /></g>
  {[-32, 32].map((x) => <path key={x} d={`M${x - 24} 4 Q${x - 28} -22 ${x} -24 Q${x + 30} -22 ${x + 26} 4 Z`} fill={PELE.media} {...J} />)}
  <path d="M-64 -106 Q-78 -140 0 -142 Q78 -140 68 -104 Q76 -50 68 -18 Q30 -8 0 -14 Q-32 -8 -66 -18 Q-74 -54 -64 -106 Z" fill={cor} {...J} /><path d="M-6 -96 Q-14 -50 -4 -18 M-42 -84 Q-46 -52 -40 -24 M40 -84 Q46 -52 38 -24" stroke={L} strokeWidth={3} fill="none" opacity={0.35} strokeLinecap="round" /></g>; };
