// Kit do ep. 38 ("4 mulheres que todo mundo julgou"): casa de Simão, rua cheia, poço de Samaria e a praça das pedras.
// Estilo Mascote v2: traço #3b2416 ~4,5, cor chapada, TUDO DE DIA e claro.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { JESUS2 } from "../../estilo/v2/pessoa2";
export { JESUS2 };
export { Balao, Campo27, Folha26, FundoRaios, J27, Lupa26, Mesa, Nair, Placa, Quadrinho, Ze } from "../27-nao-vai-existir-no-ceu/kit27";
export { Bia, Celular29, Rafa, Sofa29, Tio } from "../29-o-que-deus-nao-faz-por-voce/kit29";
export { Ovelhinha33, Sala33 } from "../33-o-que-o-diabo-nao-sabe/kit33";
export { Coracao32 } from "../32-o-que-jesus-ta-fazendo-agora/kit32";
export { POVO35 } from "../35-o-que-jesus-nunca-fez/kit35";
export { Interroga37 } from "../37-perguntas-que-deus-te-faz/kit37";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ elenco (use <Ps {...X}>)
/** 1: a do perfume (cabelo solto, roupa lilás) */
export const PERFUME38: Pre = { mulher: true, tunica: "#b48ac4", faixa: "#7a5490", cabeloTipo: "longo", cabelo: "#5a3420", pele: PELE.media };
/** 2: a dos doze anos (azul acinzentado, véu; pálida) */
export const DOENTE38: Pre = { mulher: true, tunica: "#8fb0c4", faixa: "#5d7f94", cabeca: "veu", cabecaCor: "#dfe9ee", cabelo: "#6b4a33", pele: PELE.clara };
/** 3: a samaritana (laranja, véu amarelo) */
export const SAMARITANA38: Pre = { mulher: true, tunica: "#e58b4c", faixa: "#a8562c", cabeca: "veu", cabecaCor: "#fbdc8c", cabelo: "#3d271b", pele: PELE.morena };
/** 4: a das pedras (vinho, cabelo preto solto) */
export const PEDRAS38: Pre = { mulher: true, tunica: "#c25b6b", faixa: "#8a3444", cabeloTipo: "longo", cabelo: "#2f2119", pele: PELE.media };
/** SIMÃO, religioso rico */
export const SIMAO38: Pre = { tunica: "#5f8a8b", faixa: "#e0b04a", manto: { tipo: "capa", cor: "#3f6a6e", cor2: "#2f5256" }, cabeca: "turbante", cabecaCor: "#fbf2de", barba: "longa", barbaCor: "#8c7b6a", cabelo: "#8c7b6a", pele: PELE.media };
/** cinco homens da praça (os das pedras); 0 é o mais velho */
export const HOMENS38: Pre[] = [
  { tunica: "#a9a0c4", faixa: "#6f6690", cabeca: "touca", cabecaCor: "#fbf2de", barba: "longa", barbaCor: "#ddd5c8", cabelo: "#ddd5c8", pele: PELE.clara },
  { tunica: "#7f9b6b", faixa: "#55703f", cabeca: "turbante", cabecaCor: "#f0dcae", barba: "cheia", barbaCor: "#8c7b6a", cabelo: "#8c7b6a", pele: PELE.media },
  { tunica: "#d49a5a", faixa: "#8a5631", cabeca: "touca", cabecaCor: "#cfe0dc", barba: "cheia", barbaCor: "#4a2f1f", cabelo: "#4a2f1f", pele: PELE.morena },
  { tunica: "#7fa7c0", faixa: "#4f7690", cabeloTipo: "curto", cabelo: "#3a2419", barba: "curta", barbaCor: "#3a2419", pele: PELE.media },
  { tunica: "#c98468", faixa: "#85492f", cabeloTipo: "cacheado", cabelo: "#2f2119", barba: "curta", barbaCor: "#2f2119", pele: PELE.escura },
];

// ------------------------------------------------------------------ poses
/** AJOELHADO(A): mesma pessoa, de joelhos; chão em (0,0), altura ≈ 285. Passe as props de Pessoa2 (id, expr, maos...). `cor` = cor da túnica no chão. As mãos continuam nas coordenadas normais da pessoa em pé, mas SEMPRE com y <= -190 (mais baixo que isso a manga é cortada). */
export const Ajoelha38: React.FC<Omit<Pessoa2Props, "id"> & { id: string; a?: number }> = ({ a = 0, ...p }) => { const cor = p.tunica ?? "#c9a07a"; return <g>
  <path d="M-112 0 Q-122 -56 -84 -84 Q-62 -106 -48 -112 Q0 -96 48 -112 Q66 -104 88 -82 Q126 -52 124 0 Q60 16 0 12 Q-60 16 -112 0 Z" fill={cor} {...J} /><path d="M-60 -10 Q-46 -46 -18 -62 M62 -8 Q48 -44 22 -60" stroke={L} strokeWidth={3.4} fill="none" opacity={0.45} strokeLinecap="round" />
  <clipPath id={`aj${p.id}`}><rect x={-400} y={-900} width={800} height={808} /></clipPath><g clipPath={`url(#aj${p.id})`} transform={`rotate(${0.8 * s_(a * 1.7)})`}><g transform="translate(0 90)"><Pessoa2 maoE={[-34, -196]} maoD={[34, -196]} {...p} /></g></g>
  <path d="M-49 -110 Q0 -92 49 -110" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; };
/** JESUS SENTADO num banco de madeira (túnica até o pé, pés à mostra); chão em (0,0); altura ≈ 350 */
export const JesusSenta38: React.FC<Omit<Pessoa2Props, "id"> & { id: string; a?: number; banco?: boolean }> = ({ a = 0, banco = true, ...p }) => <g>
  {banco && <g><path d="M-120 -112 L150 -112 L150 -84 L-120 -84 Z" fill="#b87c4c" {...J} />{[-96, 126].map((x) => <path key={x} d={`M${x - 12} -84 L${x + 12} -84 L${x + 8} 4 L${x - 8} 4 Z`} fill="#9a6238" {...J} />)}</g>}
  <clipPath id={`js${p.id}`}><rect x={-400} y={-900} width={800} height={802} /></clipPath><g transform={`rotate(${0.6 * s_(a * 1.5)})`}><g clipPath={`url(#js${p.id})`}><g transform="translate(0 28)"><Pessoa2 {...JESUS2} {...p} /></g></g></g>
  {[-34, 30].map((x) => <path key={x} d={`M${x - 26} 4 Q${x - 30} -22 ${x} -24 Q${x + 32} -22 ${x + 28} 4 Z`} fill="#e9bd97" {...J} />)}
  <path d="M-70 -106 Q-84 -140 0 -142 Q84 -140 74 -104 Q82 -50 72 -16 Q30 -6 0 -12 Q-34 -6 -70 -16 Q-80 -54 -70 -106 Z" fill="#fffaf0" {...J} /><path d="M-6 -96 Q-14 -50 -4 -16 M-46 -84 Q-50 -52 -44 -22 M44 -84 Q50 -52 42 -22" stroke={L} strokeWidth={3} fill="none" opacity={0.35} strokeLinecap="round" /></g>;

// ------------------------------------------------------------------ objetos
/** PEDRA redonda (~70 px) */
export const Pedra38: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-34 8 Q-40 -20 -14 -30 Q12 -40 30 -20 Q44 0 30 20 Q6 36 -18 28 Q-32 22 -34 8 Z" fill="#a9a39a" {...J} /><path d="M-16 -14 Q-4 -24 12 -20" stroke="#d8d2c8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
/** BRAÇO levantado com pedra na mão, entrando da borda. Origem = mão; o braço desce ~620 px. `vazia` = mão aberta sem pedra */
export const BracoPedra38: React.FC<{ manga?: string; pele?: string; s?: number; rot?: number; vazia?: boolean }> = ({ manga = "#7f9b6b", pele = PELE.media, s = 1, rot = 0, vazia }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-27 30 L-31 190 L31 190 L27 30 Z" fill={pele} {...J} strokeWidth={6} /><path d="M-58 150 Q0 126 58 150 L104 640 L-104 640 Z" fill={manga} {...J} strokeWidth={6} /><path d="M-58 150 Q0 178 58 150" stroke={L} strokeWidth={5} fill="none" />
  {!vazia && <g transform="translate(0 -34)"><Pedra38 s={1.55} /></g>}<path d="M-46 -8 Q-52 40 -18 52 L22 52 Q52 38 46 -8 Q40 -22 26 -14 L-26 -14 Q-40 -22 -46 -8 Z" fill={pele} {...J} strokeWidth={6} />{!vazia && [-24, 0, 24].map((x) => <path key={x} d={`M${x} -10 L${x} 16`} stroke={L} strokeWidth={4} strokeLinecap="round" />)}
  {vazia && [-32, -11, 11, 32].map((x, i) => <rect key={x} x={x - 10} y={-52 - (i === 1 || i === 2 ? 10 : 0)} width={20} height={56} rx={10} fill={pele} {...J} strokeWidth={5} />)}</g>;
/** ESCRITA na areia (rabiscos, sem letra legível); `k` 0..1 vai escrevendo. ~420x130, centro na origem */
export const Escrita38: React.FC<{ k?: number }> = ({ k = 1 }) => <g fill="none" stroke="#9a7440" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round">{["M-200 -36 q18 -34 34 0 t34 0 t34 0 M-70 -52 l0 40 M-40 -44 q26 -14 26 14 q-4 24 -28 20 M20 -40 q18 -30 36 0 t36 0 M120 -52 l0 42 l30 0 M176 -46 q26 20 0 36", "M-170 44 l0 -34 l30 34 l0 -34 M-104 30 q20 -30 40 0 t40 0 M10 12 l0 34 M36 16 q30 -10 28 16 q-8 20 -30 12 M96 44 q18 -34 34 0 t34 0"].map((d, i) => <path key={i} d={d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1.05 - 1.05 * c01(k * 2 - i)} />)}</g>;
/** FRASCO de perfume de alabastro; base em (0,0), ~150 px. `vira` = graus */
export const Frasco38: React.FC<{ s?: number; vira?: number }> = ({ s = 1, vira = 0 }) => <g transform={`scale(${s}) rotate(${vira} 0 -70)`}><path d="M-40 0 Q-58 -60 -18 -92 L-18 -120 L18 -120 L18 -92 Q58 -60 40 0 Z" fill="#f6ead8" {...J} /><path d="M-46 -34 Q0 -18 46 -34 L40 0 L-40 0 Z" fill="#e8b9c8" {...J} strokeWidth={3} /><rect x={-24} y={-138} width={48} height={20} rx={8} fill="#d9a441" {...J} /><path d="M-22 -72 Q-32 -52 -28 -34" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
/** GOTA / lágrima (~26 px) */
export const Gota38: React.FC<{ s?: number }> = ({ s = 1 }) => <path transform={`scale(${s})`} d="M0 -18 Q15 2 9 12 Q0 22 -9 12 Q-15 2 0 -18 Z" fill="#9fd3e8" {...J} strokeWidth={3} />;
/** POTE de água (barro); base em (0,0), ~170 px */
export const Pote38: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`scale(${s}) rotate(${rot} 0 -80)`}><path d="M-46 0 Q-92 -70 -40 -124 L-48 -150 L48 -150 L40 -124 Q92 -70 46 0 Z" fill="#cf8152" {...J} /><path d="M-66 -84 Q0 -66 66 -84" stroke="#fbe6b8" strokeWidth={9} fill="none" /><path d="M-54 -120 Q-104 -116 -76 -66" stroke={L} strokeWidth={16} fill="none" /><path d="M-54 -120 Q-104 -116 -76 -66" stroke="#cf8152" strokeWidth={7} fill="none" /></g>;
/** COPO de barro (~70 px), base em (0,0) */
export const Copo38: React.FC<{ s?: number; agua?: boolean }> = ({ s = 1, agua = true }) => <g transform={`scale(${s})`}><path d="M-34 -66 L34 -66 L24 0 L-24 0 Z" fill="#d99a63" {...J} /><ellipse cy={-66} rx={34} ry={9} fill={agua ? "#9fd3e8" : "#a8623a"} {...J} /></g>;
/** POÇO de pedra com roda e balde; base em (0,0), ~330 de largura, 380 de altura. Fundo: `parte="tras"` (postes) e `parte="frente"` (mureta); sem `parte` desenha tudo */
export const Poco38: React.FC<{ parte?: "tras" | "frente"; s?: number; a?: number; balde?: number }> = ({ parte, s = 1, a = 0, balde = 0.4 }) => <g transform={`scale(${s})`}>
  {parte !== "frente" && <g>{[-140, 140].map((x) => <path key={x} d={`M${x - 11} 0 L${x - 9} -350 L${x + 9} -350 L${x + 11} 0 Z`} fill="#a06a41" {...J} />)}<path d="M-172 -352 L172 -356 L172 -330 L-172 -326 Z" fill="#8a5631" {...J} /><circle cy={-318} r={26} fill="#c98f5a" {...J} /><path d={`M8 -300 L${8 + 3 * s_(a * 2)} ${-300 + 130 * balde}`} stroke="#d9b36a" strokeWidth={7} /><g transform={`translate(${8 + 3 * s_(a * 2)} ${-300 + 130 * balde})`}><path d="M-30 14 L30 14 L23 66 L-23 66 Z" fill="#b87c4c" {...J} /><path d="M-28 16 Q0 -22 28 16" fill="none" {...J} /></g><ellipse cy={-128} rx={158} ry={30} fill="#5f8ea0" {...J} /></g>}
  {parte !== "tras" && <g><path d="M-162 -128 Q0 -78 162 -128 L154 -6 Q0 34 -154 -6 Z" fill="#cbbfa8" {...J} /><path d="M-158 -82 Q0 -34 158 -82 M-156 -42 Q0 6 156 -42 M-90 -108 L-88 -66 M0 -92 L0 -48 M92 -108 L90 -66 M-128 -72 L-126 -32 M-44 -52 L-44 -8 M46 -52 L46 -8 M128 -72 L126 -32" stroke={L} strokeWidth={3.4} opacity={0.6} fill="none" /></g>}</g>;

// ------------------------------------------------------------------ cenários (todos claros, de dia)
const nuvem = (x: number, y: number, s: number, a: number) => <path transform={`translate(${x + 14 * s_(a * 0.5 + x)} ${y}) scale(${s})`} d="M-150 34 Q-190 0 -138 -22 Q-124 -74 -68 -60 Q-26 -100 26 -68 Q82 -92 102 -46 Q156 -42 148 0 Q176 30 138 38 Z" fill="#fbf7ea" {...J} strokeWidth={3.5} />;
const casa = (x: number, y: number, w: number, h: number, c: string, t?: string) => <g key={`${x}`}><path d={`M${x} ${y} L${x + 4} ${y - h} L${x + w - 4} ${y - h - 6} L${x + w} ${y} Z`} fill={c} {...J} /><path d={`M${x - 10} ${y - h} L${x + w + 10} ${y - h - 6} L${x + w + 10} ${y - h - 30} L${x - 10} ${y - h - 26} Z`} fill="#e9d3a4" {...J} /><path d={`M${x + w * 0.36} ${y} L${x + w * 0.36} ${y - 120} Q${x + w * 0.5} ${y - 170} ${x + w * 0.64} ${y - 120} L${x + w * 0.64} ${y} Z`} fill="#8a5a3a" {...J} /><rect x={x + w * 0.12} y={y - h + 40} width={44} height={56} rx={20} fill="#7fb3c8" {...J} /><rect x={x + w * 0.72} y={y - h + 44} width={44} height={56} rx={20} fill="#7fb3c8" {...J} />{t && <path d={`M${x + w * 0.24} ${y - 178} L${x + w * 0.76} ${y - 182} L${x + w * 0.86} ${y - 128} L${x + w * 0.14} ${y - 122} Z`} fill={t} {...J} />}</g>;
/** RUA da cidade, casas claras com toldo; chão em y≈800 */
export const Rua38: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c4e4ec" /><circle cx={1010} cy={150} r={78} fill="#f6d365" {...J} />{nuvem(640, 190, 0.9, a)}{nuvem(1330, 120, 0.8, a)}
  <path d="M700 800 L700 560 Q960 480 1230 560 L1230 800 Z" fill="#b9d99a" {...J} />{casa(-60, 800, 420, 520, "#f1dcb2", "#e2705a")}{casa(360, 790, 340, 400, "#e8c79a", "#7fae8f")}{casa(1230, 790, 330, 410, "#f3e2c0", "#e0a93a")}{casa(1560, 800, 430, 540, "#e6c492", "#6fa5b8")}
  <path d="M-400 796 L2400 790 L2400 1500 L-400 1500 Z" fill="#e8cf9c" {...J} />{[[120, 880], [520, 960], [900, 860], [1300, 980], [1700, 890]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q30 -12 60 0 M${x + 120} ${y + 60} q24 -10 48 0`} stroke="#b98d55" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;
/** PRAÇA do templo: colunas claras no fundo e chão de areia; chão em y≈760 */
export const Praca38: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c4e4ec" /><circle cx={330} cy={150} r={80} fill="#f6d365" {...J} />{nuvem(760, 130, 0.85, a)}{nuvem(1560, 170, 1, a)}
  <path d="M-400 340 L2400 330 L2400 420 L-400 430 Z" fill="#f3e4c4" {...J} /><path d="M-400 424 L2400 416 L2400 770 L-400 776 Z" fill="#dcc59a" {...J} />{Array.from({ length: 9 }, (_, i) => { const x = -160 + i * 280; return <g key={i}><path d={`M${x} 770 L${x + 6} 440 L${x + 84} 440 L${x + 90} 770 Z`} fill="#fbf0d8" {...J} /><rect x={x - 14} y={416} width={118} height={30} rx={6} fill="#f0dcb0" {...J} /><rect x={x - 12} y={746} width={114} height={30} rx={6} fill="#f0dcb0" {...J} /><path d={`M${x + 30} 460 L${x + 28} 730 M${x + 60} 460 L${x + 62} 730`} stroke={L} strokeWidth={2.6} opacity={0.3} /></g>; })}
  <path d="M-400 772 L2400 764 L2400 1500 L-400 1500 Z" fill="#ecd3a0" {...J} />{[[200, 850], [760, 960], [1240, 850], [1640, 980]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q30 -12 60 0 M${x + 130} ${y + 50} q24 -10 48 0`} stroke="#c39a5f" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;
/** SALA de Simão: arcos com céu, cortinas ricas, tapete; chão em y≈800 */
export const CasaSimao38: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#f3dfb6" />{[-60, 640, 1340].map((x, i) => <g key={i}><path d={`M${x + 100} 640 L${x + 100} 300 Q${x + 320} 60 ${x + 540} 300 L${x + 540} 640 Z`} fill="#c4e4ec" {...J} /><path d={`M${x + 100} 600 Q${x + 260} 520 ${x + 380} 570 T${x + 540} 540 L${x + 540} 640 L${x + 100} 640 Z`} fill="#a9cf8c" {...J} strokeWidth={3.5} /><path d={`M${x + 86} 250 Q${x + 190 + 6 * s_(a * 1.2 + i)} 420 ${x + 96} 660 L${x + 50} 660 L${x + 50} 250 Z`} fill="#c2654f" {...J} /><path d={`M${x + 554} 250 Q${x + 450 - 6 * s_(a * 1.2 + i)} 420 ${x + 544} 660 L${x + 590} 660 L${x + 590} 250 Z`} fill="#c2654f" {...J} /></g>)}
  <path d="M-400 116 L2400 110 L2400 142 L-400 148 Z" fill="#d9a441" {...J} /><path d="M-400 800 L2400 794 L2400 1500 L-400 1500 Z" fill="#d9b07c" {...J} /><path d="M120 880 L1800 872 L2000 1200 L-60 1200 Z" fill="#7f9fb0" {...J} /><path d="M176 906 L1748 898 L1900 1160 L30 1160 Z" fill="none" stroke="#f3e0b0" strokeWidth={8} strokeDasharray="26 18" /></g>;
/** MESA BAIXA do banquete (pão, uva, jarra), ~900 de largura; tampo em y=0, base em y=130 */
export const MesaBaixa38: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>{[-390, 390].map((x) => <path key={x} d={`M${x - 22} 20 L${x + 22} 20 L${x + 14} 132 L${x - 14} 132 Z`} fill="#8a5631" {...J} />)}<path d="M-450 -16 L450 -20 L462 26 L-462 30 Z" fill="#b87c4c" {...J} /><g transform="translate(-280 -18)"><path d="M-80 0 Q-70 -58 0 -60 Q72 -58 82 0 Z" fill="#e2a660" {...J} /><path d="M-34 -46 l14 22 M0 -54 l12 24 M34 -48 l10 20" stroke={L} strokeWidth={3.4} /></g><g transform="translate(-40 -18)"><path d="M-90 -22 Q0 26 90 -22 L64 0 L-64 0 Z" fill="#f3e4c4" {...J} />{[[-44, -34], [-14, -38], [16, -38], [44, -34], [-28, -60], [2, -64], [30, -60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill={i % 2 ? "#8f5fa8" : "#a676bd"} {...J} strokeWidth={3} />)}</g><g transform="translate(230 -18) scale(0.7)"><Pote38 /></g><g transform="translate(360 -18) scale(0.9)"><Copo38 agua={false} /></g></g>;
/** SAMARIA: colina, estrada e a cidadezinha ao longe (à direita); sol forte no alto; chão em y≈780 */
export const Samaria38: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c9e9f0" /><g transform="translate(960 130)">{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + 6 * a})`} d="M-9 -118 L9 -118 L0 -168 Z" fill="#f2b93c" {...J} strokeWidth={3} />)}<circle r={98} fill="#f8d65a" {...J} /></g>{nuvem(330, 200, 0.8, a)}
  <path d="M-400 640 Q400 460 1000 600 T2400 520 L2400 1500 L-400 1500 Z" fill="#d6dca0" {...J} /><g transform="translate(1530 566) scale(0.36)">{casa(-420, 0, 330, 300, "#f1dcb2")}{casa(-110, -20, 360, 420, "#e8c79a")}{casa(240, 0, 340, 320, "#f3e2c0")}</g>
  <path d="M-400 780 Q500 720 1100 770 T2400 740 L2400 1500 L-400 1500 Z" fill="#e9d49b" {...J} /><path d="M1480 566 Q1420 660 1560 740 Q1700 860 1500 1100 L1900 1100 Q1960 840 1700 720 Q1560 640 1560 566 Z" fill="#f6e8c2" {...J} strokeWidth={3.5} />{[[160, 860], [460, 1000], [860, 850]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M0 0 q-10 -36 -24 -44 M4 0 q0 -40 4 -56 M10 0 q10 -30 26 -40" stroke="#8fa35a" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>;
/** DEDO apontando (acusando). Origem = ponta do dedo; o braço sai pra direita (~700 px). Use scale(-1 1) pra vir da esquerda */
export const Dedo38: React.FC<{ manga?: string; pele?: string; s?: number; rot?: number }> = ({ manga = "#7f9b6b", pele = PELE.media, s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M150 -26 L260 -32 L260 34 L150 34 Z" fill={pele} {...J} strokeWidth={6} /><path d="M236 -62 Q214 0 236 64 L820 112 L820 -108 Z" fill={manga} {...J} strokeWidth={6} /><path d="M92 -34 Q160 -52 176 -20 L176 34 Q158 58 96 48 Q74 40 78 6 Z" fill={pele} {...J} strokeWidth={6} /><path d="M100 -34 L14 -20 Q-6 -8 12 4 L100 4 Z" fill={pele} {...J} strokeWidth={6} />{[14, 30].map((y) => <path key={y} d={`M82 ${y} Q104 ${y - 6} 118 ${y + 2}`} stroke={L} strokeWidth={4.5} fill="none" strokeLinecap="round" />)}</g>;
/** ETIQUETA colada (nome que o povo dá). Centro na origem */
export const Etiqueta38: React.FC<{ txt: string; cor?: string; rot?: number; s?: number }> = ({ txt, cor = "#c8392b", rot = 0, s = 1 }) => { const w = 60 + txt.length * 33; return <g transform={`rotate(${rot}) scale(${s})`}><path d={`M${-w / 2} -44 L${w / 2} -48 L${w / 2 + 4} 42 L${-w / 2 - 4} 46 Z`} fill="#fffaf0" {...J} strokeWidth={6} /><path d={`M-34 -66 L32 -70 L36 -36 L-30 -32 Z`} fill="#f2d98a" opacity={0.9} {...J} strokeWidth={3} /><text y={30} fontSize={72} fill={cor} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{txt}</text></g>; };
