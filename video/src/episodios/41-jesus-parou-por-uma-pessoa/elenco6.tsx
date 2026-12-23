// Ep. 41 — peças novas da PARTE 6 (Tomé): janela com o morro, mesa e cadeira vazia, cesto, balão de desenho,
// Jesus de costas, nuvem de pensamento, porta batendo, Bíblia no colo, calendário e contorno de luz.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { FONTE } from "../../estilo/tintaPapel";

const L = M.linha;
export const J6 = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const J = J6;

/** parede lisa com rodapé e chão em y≈830 */
export const Parede6: React.FC<{ cor?: string }> = ({ cor = "#f1dfc0" }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill={cor} />{[-200, 100, 400, 700, 1000, 1300, 1600, 1900].map((x) => <path key={x} d={`M${x} -300 L${x} 830`} stroke="#d9bf92" strokeWidth={10} opacity={0.5} />)}<path d="M-400 830 Q700 806 2400 834 L2400 1500 L-400 1500 Z" fill="#d9b27a" {...J} /></g>;

/** janela grande em arco (~560x520, centro em 0,0) com o morro LONGE e três cruzes pequeninas; `sol` 0..1 nasce */
export const JanelaMorro6: React.FC<{ sol: number }> = ({ sol }) => <g>
  <clipPath id="j6m"><path d="M-260 240 L-260 -90 Q-250 -260 0 -262 Q250 -260 260 -90 L260 240 Z" /></clipPath>
  <g clipPath="url(#j6m)"><rect x={-280} y={-280} width={560} height={540} fill={sol > 0.4 ? "#fde9b0" : "#b9cfdc"} />
    <circle cx={-120} cy={170 - 270 * sol} r={62} fill="#f6d365" {...J} />
    <path d="M-280 150 Q-120 80 10 130 Q110 40 180 62 Q240 80 290 130 L290 260 L-280 260 Z" fill="#b9d59a" {...J} />
    {[[138, 62, 1], [174, 56, 1.25], [212, 66, 1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 6 L0 -34 M-10 -24 L10 -24" stroke="#6b4a33" strokeWidth={5} strokeLinecap="round" fill="none" />)}
    <path d="M-280 210 Q0 150 290 214 L290 260 L-280 260 Z" fill="#9fc27e" {...J} /></g>
  <path d="M-260 240 L-260 -90 Q-250 -260 0 -262 Q250 -260 260 -90 L260 240 Z" fill="none" stroke={L} strokeWidth={26} strokeLinejoin="round" /><path d="M-260 240 L-260 -90 Q-250 -260 0 -262 Q250 -260 260 -90 L260 240 Z" fill="none" stroke="#a8703f" strokeWidth={14} strokeLinejoin="round" />
  <path d="M-300 236 L300 236 L292 276 L-292 276 Z" fill="#fffaf0" {...J} />
</g>;

/** mesa comprida de madeira; tampo em y=0 */
export const Mesa6: React.FC = () => <g><path d="M-60 0 L1980 -6 L1984 66 L-56 72 Z" fill="#b97b48" {...J} strokeWidth={7} /><path d="M-60 68 L1984 62 L1984 500 L-60 500 Z" fill="#9a6238" {...J} />{[240, 660, 1100, 1560].map((x) => <path key={x} d={`M${x} 90 L${x} 420`} stroke={L} strokeWidth={5} opacity={0.35} />)}{[140, 520, 900, 1320].map((x) => <g key={x} transform={`translate(${x} 6)`}><path d="M-44 -6 C-46 -42 46 -42 44 -6 C40 12 -40 12 -44 -6 Z" fill="#dba460" {...J} /><path d="M-20 -26 l8 14 M4 -28 l8 14" {...J} strokeWidth={3} opacity={0.6} /></g>)}</g>;
/** cadeira vazia (encosto aparece atrás da mesa); origem = altura do tampo */
export const Cadeira6: React.FC = () => <g>{[-92, 92].map((x) => <path key={x} d={`M${x - 16} 20 L${x - 14} -300 Q${x} -326 ${x + 14} -300 L${x + 16} 20 Z`} fill="#a8703f" {...J} strokeWidth={6} />)}{[-270, -170].map((y) => <path key={y} d={`M-82 ${y} Q0 ${y - 22} 82 ${y} L82 ${y + 46} Q0 ${y + 24} -82 ${y + 46} Z`} fill="#c98f5a" {...J} strokeWidth={6} />)}</g>;
/** etiqueta pendurada por um barbante; origem = prego */
export const Pendurada6: React.FC<{ txt: string; a: number }> = ({ txt, a }) => <g transform={`rotate(${5 * Math.sin(a * 3)})`}><path d="M0 0 L-80 62 M0 0 L80 62" {...J} fill="none" /><circle r={9} fill="#7f8a90" {...J} /><path d="M-130 58 L130 56 L132 156 L-128 160 Z" fill="#fffaf0" {...J} strokeWidth={6} /><text y={136} fontSize={80} fill="#c8392b" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{txt}</text></g>;

/** cesto de pães; origem = centro da boca, ~200 de largura (coordenada de pessoa: use scale ~0.62) */
export const Cesto6: React.FC = () => <g>{[[-52, -10], [2, -26], [56, -8]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${[-20, 0, 20][i]})`}><path d="M-42 8 C-44 -30 44 -30 42 8 C38 26 -38 26 -42 8 Z" fill="#dba460" {...J} /><path d="M-18 -10 l8 14 M6 -12 l8 14" {...J} strokeWidth={3} opacity={0.6} /></g>)}<path d="M-100 0 L100 0 L76 92 Q0 108 -76 92 Z" fill="#b97b48" {...J} /><path d="M-94 26 Q0 42 94 26 M-86 54 Q0 70 86 54" {...J} fill="none" strokeWidth={3} opacity={0.55} />{[-52, 0, 52].map((x) => <path key={x} d={`M${x} 6 L${x * 0.8} 94`} {...J} strokeWidth={3} opacity={0.45} />)}</g>;
/** dedinhos cor da pele por cima de objeto segurado */
export const Dedos6: React.FC<{ pts: [number, number][]; pele?: string }> = ({ pts, pele = PELE.media }) => <g>{pts.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={13} ry={11} fill={pele} stroke={L} strokeWidth={4} />)}</g>;

/** balão redondo com desenho dentro; rabicho pra baixo (lado = -1 esq, 1 dir) */
export const Bolha6: React.FC<{ tipo: "sol" | "coracao" | "exclama"; s: number; lado?: number }> = ({ tipo, s, lado = 1 }) => s <= 0 ? null : <g transform={`scale(${s})`}><path d={`M${lado * 40} 70 L${lado * 100} 168 L${lado * 96} 40 Z`} fill="#fffaf0" {...J} strokeWidth={7} /><ellipse rx={130} ry={98} fill="#fffaf0" {...J} strokeWidth={7} />{tipo === "coracao" ? <path d="M0 52 C-90 -4 -66 -72 -26 -60 Q-6 -52 0 -34 Q6 -52 26 -60 C66 -72 90 -4 0 52 Z" fill="#d9604a" {...J} /> : tipo === "sol" ? <g>{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -52 L0 -76" transform={`rotate(${i * 36})`} {...J} strokeWidth={9} />)}<circle r={38} fill="#f6d365" {...J} /></g> : <g fill="#c8392b">{[-30, 30].map((x) => <g key={x} transform={`translate(${x} 0) rotate(${x / 4})`}><path d="M-17 -64 L17 -64 L9 18 L-9 18 Z" {...J} fill="#c8392b" /><circle cy={48} r={15} {...J} fill="#c8392b" /></g>)}</g>}</g>;

/** JESUS DE COSTAS (mesma altura e auréola do Ps; pés em 0) */
export const Costas6: React.FC = () => <g>
  <ellipse cx={4} cy={3} rx={96} ry={12} fill={L} opacity={0.14} />
  <circle cx={0} cy={-300} r={82} fill="#f8dc8f" stroke="#c99538" strokeWidth={4} /><circle cx={0} cy={-300} r={70} fill="none" stroke="#c99538" strokeWidth={2.6} strokeDasharray="2 10" />
  {[-28, 28].map((x) => <ellipse key={x} cx={x} cy={-9} rx={17} ry={11} fill={PELE.media} {...J} />)}
  <path d="M-28 -244 C-56 -238 -60 -200 -48 -156 C-56 -108 -68 -62 -76 -20 C-44 -8 44 -8 76 -20 C68 -62 56 -108 48 -156 C60 -200 56 -238 28 -244 Z" fill="#fffaf0" {...J} />
  <path d="M28 -244 L62 -230 L-44 -128 L-54 -160 Z" fill="#c2513a" {...J} /><path d="M-22 -130 Q-30 -76 -38 -30 M20 -130 Q28 -76 36 -28 M0 -110 L0 -34" stroke={L} strokeWidth={2.6} opacity={0.35} fill="none" />
  {[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><circle cx={68} cy={-122} r={13} fill={PELE.media} {...J} /><path d="M38 -232 Q66 -224 80 -132 L56 -128 Q48 -180 34 -206 Z" fill="#fffaf0" {...J} /></g>)}
  <path d="M-54 -310 C-62 -368 62 -368 54 -310 C66 -270 68 -236 56 -218 C36 -200 -36 -200 -56 -218 C-68 -236 -66 -270 -54 -310 Z" fill="#7a4a2b" {...J} />
  <path d="M-22 -340 Q-34 -270 -26 -222 M20 -340 Q34 -272 26 -220 M0 -350 Q-4 -290 2 -224" stroke={L} strokeWidth={2.6} opacity={0.4} fill="none" />
</g>;

/** nuvem de pensamento (centro 0,0, ~520x380); bolinhas descem pro lado `lado` */
export const Pensa6: React.FC<{ s: number; lado?: number; children: React.ReactNode; id: string }> = ({ s, lado = -1, children, id }) => { if (s <= 0) return null; const d = "M-200 140 Q-290 110 -256 30 Q-310 -60 -210 -100 Q-196 -200 -80 -170 Q0 -236 90 -176 Q200 -206 214 -100 Q306 -60 254 30 Q292 116 196 140 Q150 206 60 170 Q-20 214 -100 176 Q-176 206 -200 140 Z"; return <g transform={`scale(${s})`}>{[[230, 196, 30], [286, 244, 18]].map(([x, y, r], i) => <circle key={i} cx={x * lado} cy={y} r={r} fill="#fffaf0" {...J} strokeWidth={6} />)}<path d={d} fill="#fffaf0" {...J} strokeWidth={8} /><clipPath id={`pn6${id}`}><path d={d} /></clipPath><g clipPath={`url(#pn6${id})`}>{children}</g></g>; };
/** porta batendo (pro pensamento), ~180x270, centro 0,0; k 1 = fechada */
export const PortaBate6: React.FC<{ k: number }> = ({ k }) => <g><rect x={-90} y={-130} width={180} height={270} rx={12} fill="#fbe0a8" {...J} strokeWidth={7} /><g transform={`translate(-84 0) scale(${0.3 + 0.7 * k} 1)`}><path d="M0 -122 L168 -122 L168 134 L0 134 Z" fill="#b97b48" {...J} strokeWidth={6} /><path d="M56 -122 L56 134 M112 -122 L112 134" {...J} opacity={0.4} /><circle cx={140} cy={10} r={13} fill="#e0b04a" {...J} /></g>{k > 0.96 && [-1, 1].map((l) => <path key={l} d={`M${l * 108} -70 l${l * 40} -22 M${l * 112} 0 l${l * 48} 0 M${l * 108} 70 l${l * 40} 22`} {...J} strokeWidth={9} fill="none" />)}</g>;

/** Bíblia aberta deitada no colo; centro 0,0, ~130 de largura */
export const Biblia6: React.FC = () => <g><path d="M-68 -20 Q-34 -32 0 -18 Q34 -32 68 -20 L70 24 Q34 14 0 28 Q-34 14 -70 24 Z" fill="#8a3f2c" {...J} /><path d="M-60 -24 Q-30 -36 0 -22 Q30 -36 60 -24 L60 14 Q30 4 0 18 Q-30 4 -60 14 Z" fill="#fffaf0" {...J} strokeWidth={3.5} /><path d="M0 -22 L0 18 M-48 -16 Q-30 -22 -12 -14 M-48 -4 Q-30 -10 -12 -2 M12 -14 Q30 -22 48 -16 M12 -2 Q30 -10 48 -4" stroke={L} strokeWidth={2.4} fill="none" opacity={0.55} /></g>;

/** folha de calendário (~260x280, centro 0,0) */
export const Calendario6: React.FC<{ dia: number }> = ({ dia }) => <g><path d="M-130 -130 L130 -134 L134 146 L-128 150 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M-130 -130 L130 -134 L131 -66 L-129 -62 Z" fill="#c8392b" {...J} /><text y={-78} fontSize={50} fill="#fffaf0" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>DIA</text><text y={110} fontSize={170} fill={L} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{dia}</text>{[-66, 66].map((x) => <path key={x} d={`M${x} -160 L${x} -112`} {...J} strokeWidth={14} />)}</g>;

/** contorno tracejado de luz em volta de uma pessoa (mesma âncora do Ps) */
export const Contorno6: React.FC<{ a: number }> = ({ a }) => <path d="M-104 -4 C-92 -90 -90 -170 -88 -232 C-122 -300 -108 -414 0 -416 C108 -414 122 -300 88 -232 C90 -170 92 -90 104 -4" fill="none" stroke="#d99a2b" strokeWidth={6} strokeDasharray="18 16" strokeDashoffset={-a * 40} strokeLinecap="round" />;

/** véu claro sobre quem CONGELOU (desenhe depois deles e antes de quem se mexe) */
export const Veu6: React.FC<{ o: number }> = ({ o }) => <rect x={-400} y={-400} width={2800} height={1900} fill="#fff8e4" opacity={o} />;
