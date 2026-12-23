// Kit do ep. 41 ("4 vezes que Jesus parou TUDO por uma pessoa só"): casa do teto, porta de Naim, jardim das oliveiras, sala trancada.
// Estilo Mascote v2: traço #3b2416 ~4,5, cor chapada, TUDO DE DIA e claro.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
export { JESUS2 } from "../../estilo/v2/pessoa2";
export { Balao, Campo27, Folha26, FundoRaios, J27, Lupa26, Nair, Placa, Quadrinho } from "../27-nao-vai-existir-no-ceu/kit27";
export { Bia, Celular29, Rafa, Sofa29, Tio } from "../29-o-que-deus-nao-faz-por-voce/kit29";
export { JUDAS30 } from "../30-por-que-deus-nao-acaba-com-o-diabo/kit30";
export { Coracao32 } from "../32-o-que-jesus-ta-fazendo-agora/kit32";
export { Sala33 } from "../33-o-que-o-diabo-nao-sabe/kit33";
export { ANDRE34, PEDRO34 } from "../34-o-que-voce-leva-pro-ceu/kit34";
export { POVO35 } from "../35-o-que-jesus-nunca-fez/kit35";
export { Interroga37 } from "../37-perguntas-que-deus-te-faz/kit37";
export { Ajoelha38, Dedo38, Etiqueta38, HOMENS38, JesusSenta38, Rua38 } from "../38-mulheres-que-todo-mundo-julgou/kit38";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ elenco (use <Ps {...X}>). Pedro = PEDRO34, Judas = JUDAS30, multidão = POVO35 / HOMENS38
/** o homem que não andava (vai na Maca41) */
export const PARADO41: Pre = { tunica: "#7fb8a4", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#5a3420", barba: "curta", barbaCor: "#5a3420", pele: PELE.media };
/** os quatro amigos que carregam */
export const AMIGOS41: Pre[] = [
  { tunica: "#5f9fb0", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#2f2119", barba: "curta", barbaCor: "#2f2119", pele: PELE.morena },
  { tunica: "#86ab5c", faixa: "#5e4a36", cabeca: "turbante", cabecaCor: "#f3e2c0", barba: "cheia", barbaCor: "#6b4a33", cabelo: "#6b4a33", pele: PELE.media },
  { tunica: "#d9775a", faixa: "#fbeed4", cabeloTipo: "curto", cabelo: "#a35c30", barba: "nenhuma", pele: PELE.clara },
  { tunica: "#b9a5cf", faixa: "#7a5490", cabeca: "touca", cabecaCor: "#fbf2de", barba: "longa", barbaCor: "#9c9184", cabelo: "#9c9184", pele: PELE.media },
];
/** a viúva de Naim (roupa de luto azul-acinzentada, clara) */
export const VIUVA41: Pre = { mulher: true, tunica: "#7f93b3", faixa: "#4f6284", cabeca: "touca", cabecaCor: "#c9d3e4", cabelo: "#6f665c", pele: PELE.media };
/** o filho dela */
export const MOCO41: Pre = { tunica: "#fbf4e2", faixa: "#d9c39a", cabeloTipo: "cacheado", cabelo: "#3a2419", barba: "nenhuma", pele: PELE.media };
/** MALCO, servo do sumo sacerdote */
export const MALCO41: Pre = { tunica: "#8a6aa8", faixa: "#e0b04a", cabeloTipo: "curto", cabelo: "#a35c30", barba: "curta", barbaCor: "#a35c30", pele: PELE.media };
/** guardas do templo (com Espada41 / Porrete41 na mão) */
export const GUARDAS41: Pre[] = [
  { tunica: "#a9543c", faixa: "#e0b04a", cabeca: "turbante", cabecaCor: "#7a3426", barba: "cheia", barbaCor: "#2f2119", cabelo: "#2f2119", pele: PELE.media, larg: 1.1 },
  { tunica: "#7a6a52", faixa: "#c2513a", cabeca: "turbante", cabecaCor: "#b98d55", barba: "curta", barbaCor: "#4a2f1f", cabelo: "#4a2f1f", pele: PELE.morena },
  { tunica: "#c98a5a", faixa: "#5e4a36", cabeca: "touca", cabecaCor: "#8a5631", barba: "cheia", barbaCor: "#6b4a33", cabelo: "#6b4a33", pele: PELE.clara, larg: 1.08 },
];
/** TOMÉ */
export const TOME41: Pre = { tunica: "#e0a63f", faixa: "#4f7f96", manto: { tipo: "faixa", cor: "#4f7f96" }, cabeloTipo: "cacheado", cabelo: "#6b3f24", barba: "curta", barbaCor: "#6b3f24", pele: PELE.media };

// ------------------------------------------------------------------ objetos
/** MACA (tábua com varas). children = pessoa sentada nela, com pés em (-110, 150) e s≈1.35: a manta cobre as pernas. Base em y=0, ~640 de largura. `cordas` = comprimento das cordas pra cima (0 = sem). `lenco` = manta branca do enterro */
export const Maca41: React.FC<{ children?: React.ReactNode; cordas?: number; lenco?: boolean; id: string }> = ({ children, cordas = 0, lenco, id }) => <g>
  <clipPath id={`mc41${id}`}><rect x={-700} y={-1200} width={1400} height={1196} /></clipPath>
  {cordas > 0 && [-250, 250].map((x) => <g key={x}><path d={`M${x} -6 L${x * 0.9} ${-cordas}`} stroke={L} strokeWidth={17} /><path d={`M${x} -6 L${x * 0.9} ${-cordas}`} stroke="#d9b27a" strokeWidth={9} /></g>)}
  <path d="M-380 4 L380 -4" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M-380 4 L380 -4" stroke="#b07a48" strokeWidth={20} strokeLinecap="round" />
  <path d="M-300 -26 L300 -30 L306 14 L-306 18 Z" fill="#e6cf9f" {...J} />
  <g clipPath={`url(#mc41${id})`}>{children}</g>
  {children ? <path d="M-236 -14 Q-250 -120 -180 -140 Q-100 -156 -30 -140 Q120 -126 262 -92 Q300 -76 292 2 L-236 6 Z" fill={lenco ? "#fffaf0" : "#c9775a"} {...J} /> : lenco ? <path d="M-280 -16 Q-290 -96 -226 -108 Q-190 -140 -150 -108 Q40 -124 210 -86 Q266 -104 280 -16 Z" fill="#fffaf0" {...J} /> : null}
  {children && <path d="M-150 -100 Q0 -84 180 -60 M-190 -60 Q0 -40 220 -34" fill="none" stroke={L} strokeWidth={3} opacity={0.35} />}
  {lenco && !children && [[-120, -122, "#e58a7a"], [-60, -118, "#f6d365"], [6, -116, "#e58a7a"], [70, -110, "#b9a5cf"], [130, -104, "#f6d365"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} rx={9} ry={14} cy={-12} transform={`rotate(${r})`} fill={c as string} {...J} strokeWidth={2.5} />)}<circle r={7} fill="#fffaf0" {...J} strokeWidth={2.5} /></g>)}
</g>;
/** BARRO caindo do teto: origem no buraco, cai ~700 px; k = intensidade 0..1 */
export const Barro41: React.FC<{ a: number; k?: number; larg?: number }> = ({ a, k = 1, larg = 420 }) => <g>{Array.from({ length: Math.round(16 * c01(k)) }, (_, i) => { const p = (a * 1.1 + i / 16) % 1, x = (((i * 137) % 100) / 100 - 0.5) * larg; return <path key={i} transform={`translate(${x + 20 * s_(p * 5 + i)} ${720 * p * p}) rotate(${i * 50 + 200 * p}) scale(${0.7 + 0.5 * ((i * 53) % 10) / 10})`} d="M-22 -10 L4 -20 L24 -4 L14 18 L-14 16 Z" fill={i % 2 ? "#c99a66" : "#e0b883"} {...J} strokeWidth={3} opacity={Math.min(1, (1 - p) * 4)} />; })}</g>;
/** ESPADA curta; origem = punho (mão), lâmina pra cima (~190) */
export const Espada41: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-13 -20 L-15 -160 L0 -196 L15 -160 L13 -20 Z" fill="#dfe6ea" {...J} /><path d="M0 -30 L0 -166" stroke={L} strokeWidth={3} opacity={0.35} /><path d="M-36 -22 L36 -22 L36 -6 L-36 -6 Z" fill="#e0b04a" {...J} /><path d="M-9 -6 L9 -6 L9 34 L-9 34 Z" fill="#8a5631" {...J} /></g>;
/** PEDAÇO DE PAU; origem = mão */
export const Porrete41: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-10 30 L-20 -150 Q-22 -200 4 -200 Q30 -198 24 -150 L11 30 Z" fill="#a8703f" {...J} /><path d="M-6 -140 q8 16 0 34 M8 -90 q-6 14 0 30" fill="none" stroke={L} strokeWidth={3} opacity={0.5} /></g>;
/** palma da mão de Jesus, grande, com a MARCA (sinal marrom suave, sem ferida); centro na palma, ~300x420 */
export const MaoMarca41: React.FC<{ s?: number; rot?: number; esp?: boolean }> = ({ s = 1, rot = 0, esp }) => <g transform={`rotate(${rot}) scale(${esp ? -s : s} ${s})`}><path d="M-120 430 L-104 150 L104 150 L124 430 Z" fill="#fbf4e2" {...J} strokeWidth={7} /><path d="M-100 170 Q-128 60 -112 -30 Q-122 -170 -92 -176 Q-62 -178 -62 -50 Q-60 -224 -28 -226 Q4 -226 -4 -58 Q6 -218 38 -212 Q66 -206 48 -46 Q66 -160 92 -152 Q118 -142 98 10 Q150 -40 168 -10 Q172 20 118 96 Q104 140 100 170 Z" fill="#e3ab82" {...J} strokeWidth={7} /><path d="M-70 60 Q0 20 66 70 M-60 110 Q-10 80 30 120" fill="none" stroke={L} strokeWidth={4} opacity={0.4} /><ellipse cx={-4} cy={62} rx={19} ry={22} fill="#a8623f" {...J} strokeWidth={4} /></g>;

// ------------------------------------------------------------------ cenários (todos claros, de dia)
const nuvem = (x: number, y: number, s: number, a: number) => <path transform={`translate(${x + 14 * s_(a * 0.5 + x)} ${y}) scale(${s})`} d="M-150 34 Q-190 0 -138 -22 Q-124 -74 -68 -60 Q-26 -100 26 -68 Q82 -92 102 -46 Q156 -42 148 0 Q176 30 138 38 Z" fill="#fbf7ea" {...J} strokeWidth={3.5} />;
const ceu = (a: number, sx = 1640, cor = "#c4e4ec") => <g><rect x={-400} y={-400} width={2800} height={1900} fill={cor} /><circle cx={sx} cy={170} r={82} fill="#f6d365" {...J} />{nuvem(1080, 130, 1, a)}{nuvem(420, 260, 0.8, a)}</g>;
/** CASA cheia por dentro: vigas no teto (y até ~170); `buraco` 0..1 abre em `bx` com facho de luz; porta clara à direita. Chão em y≈830 */
export const Casa41: React.FC<{ a: number; buraco?: number; bx?: number; porta?: boolean }> = ({ a, buraco = 0, bx = 960, porta = true }) => { const b = 290 * c01(buraco); return <g><rect x={-400} y={-400} width={2800} height={1900} fill="#f3dcae" />{[[180, 420], [640, 560], [1180, 380], [420, 700], [1500, 640], [900, 660]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q40 -10 90 0 M${x + 20} ${y + 24} q30 -6 60 0`} stroke={L} strokeWidth={4} opacity={0.22} fill="none" strokeLinecap="round" />)}
  {porta && <g><path d="M1540 840 L1540 420 Q1546 330 1660 330 Q1774 330 1780 420 L1780 840 Z" fill="#c4e4ec" {...J} strokeWidth={8} /><path d="M1544 840 L1544 690 Q1660 640 1776 690 L1776 840 Z" fill="#a9d28a" {...J} /></g>}
  <rect x={-400} y={-400} width={2800} height={560} fill="#b98554" /><path d="M-400 160 L2400 160" {...J} strokeWidth={8} />{[-100, 200, 500, 800, 1100, 1400, 1700, 2000].map((x) => <path key={x} d={`M${x} -300 L${x} 160`} stroke={L} strokeWidth={5} opacity={0.4} />)}{[60, 360, 660, 1260, 1560, 1860].map((x) => <rect key={x} x={x} y={150} width={46} height={46} rx={6} fill="#8a5631" {...J} />)}
  {b > 0 && <g><path d={`M${bx - b * 0.9} 170 L${bx + b * 0.9} 170 L${bx + b * 1.7} 900 L${bx - b * 1.7} 900 Z`} fill="#fff8d6" opacity={0.75} /><path d={`M${bx - b} -300 L${bx - b * 0.92} 40 L${bx - b * 1.04} 90 L${bx - b * 0.86} 168 L${bx + b * 0.9} 172 L${bx + b * 1.02} 100 L${bx + b * 0.9} 40 L${bx + b} -300 Z`} fill="#bfe6f2" {...J} strokeWidth={8} /></g>}
  <path d="M-400 830 Q700 800 2400 836 L2400 1500 L-400 1500 Z" fill="#d9b27a" {...J} /></g>; };
/** TELHADO por fora: laje clara em primeiro plano, escada à esquerda, cidade e mar ao fundo. Pés das pessoas em y≈900; `buraco` 0..1 abre uma boca no chão da laje em (1080, 930) */
export const Telhado41: React.FC<{ a: number; buraco?: number }> = ({ a, buraco = 0 }) => <g>{ceu(a, 1560)}<path d="M-400 560 L2400 550 L2400 700 L-400 700 Z" fill="#8fc7d6" {...J} />{[[60, 620, 260, 200], [380, 580, 200, 240], [1380, 600, 240, 220], [1680, 560, 280, 260]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={i % 2 ? "#ecd3a0" : "#e0bf8c"} {...J} /><rect x={x + w * 0.4} y={y + 60} width={44} height={56} rx={20} fill="#7fa8b8" {...J} strokeWidth={3.5} /></g>)}
  <path d="M-400 760 Q900 730 2400 764 L2400 1500 L-400 1500 Z" fill="#eed8a8" {...J} strokeWidth={7} />{[830, 960, 1050].map((y) => <path key={y} d={`M-400 ${y} Q900 ${y - 24} 2400 ${y + 4}`} stroke={L} strokeWidth={4} opacity={0.18} fill="none" />)}
  <path d="M-60 1200 L40 760 M120 1200 L190 756" stroke={L} strokeWidth={22} /><path d="M-60 1200 L40 760 M120 1200 L190 756" stroke="#a8703f" strokeWidth={13} />{[830, 920, 1010].map((y, i) => <path key={y} d={`M${24 - i * 20} ${y} L${180 - i * 14} ${y - 4}`} stroke={L} strokeWidth={12} />)}
  {buraco > 0 && <g transform={`translate(1080 940) scale(${c01(buraco)})`}><path d="M-300 0 L-250 -70 L-120 -90 L60 -80 L230 -92 L306 -10 L240 70 L80 92 L-140 84 L-260 62 Z" fill="#7a5233" {...J} strokeWidth={8} /><path d="M-230 14 L-180 -34 L200 -40 L240 10 L180 50 L-170 54 Z" fill="#4f3422" /></g>}</g>;
/** PORTA DA CIDADE DE NAIM: muro com arco no meio (vão x 760–1160), estrada saindo dele, morro verde. Chão em y≈830 */
export const Naim41: React.FC<{ a: number }> = ({ a }) => <g>{ceu(a, 300)}<path d="M-400 620 Q500 470 1300 590 T2400 540 L2400 1500 L-400 1500 Z" fill="#b9d98f" {...J} /><path d="M-400 840 L-400 380 L640 370 L640 250 L1280 246 L1280 368 L2400 380 L2400 840 Z" fill="#e6c795" {...J} strokeWidth={7} />{[640, 760, 880, 1000, 1120, 1210].map((x) => <rect key={x} x={x} y={196} width={64} height={60} fill="#e6c795" {...J} />)}<path d="M740 840 L744 520 Q760 360 960 356 Q1160 360 1176 520 L1180 840 Z" fill="#fbeed4" {...J} strokeWidth={8} /><path d="M790 840 L792 640 L900 620 L900 840 M1020 840 L1020 600 L1132 630 L1130 840" fill="#ecd3a0" {...J} />{[[120, 480], [420, 600], [1420, 470], [1700, 620], [240, 700], [1540, 740]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l110 0 l0 50 l-110 0 Z`} fill="none" stroke={L} strokeWidth={4} opacity={0.25} />)}<path d="M-400 840 Q600 810 1200 836 T2400 826 L2400 1500 L-400 1500 Z" fill="#c4e09a" {...J} /><path d="M740 836 Q640 960 380 1500 L1560 1500 Q1300 960 1180 836 Z" fill="#ecd3a0" {...J} /></g>;
/** JARDIM DAS OLIVEIRAS, claro, de dia: troncos tortos dos lados, chão verde-claro em y≈820; meio livre (x 420–1500) */
export const Oliveiras41: React.FC<{ a: number }> = ({ a }) => <g>{ceu(a, 960, "#d6ebe6")}<path d="M-400 640 Q400 500 1100 610 T2400 560 L2400 1500 L-400 1500 Z" fill="#c9d99a" {...J} />{[[180, 850, 1.25], [1740, 850, 1.3], [640, 660, 0.55], [1290, 650, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? -s : s} ${s})`}><path d="M-60 20 Q-20 -60 -50 -140 Q-70 -200 -30 -250 L20 -246 Q0 -190 30 -130 Q50 -60 70 20 Z" fill="#a98a66" {...J} /><path d="M-10 -200 Q-20 -120 6 -30 M20 -120 q-8 40 8 90" fill="none" stroke={L} strokeWidth={3} opacity={0.4} /><path d="M-190 -240 Q-250 -330 -150 -370 Q-120 -470 0 -440 Q110 -480 150 -380 Q240 -340 180 -240 Q60 -190 -190 -240 Z" fill="#9ab274" {...J} />{[[-110, -300], [-20, -370], [80, -310], [20, -270], [-60, -250]].map(([u, v], k) => <ellipse key={k} cx={u} cy={v} rx={9} ry={13} fill="#5f7440" {...J} strokeWidth={2.5} />)}</g>)}<path d="M-400 840 Q600 800 1200 836 T2400 822 L2400 1500 L-400 1500 Z" fill="#dbe6ac" {...J} /></g>;
/** SALA TRANCADA (os amigos escondidos): porta grande com tranca no meio (`px`), janelinha alta com sol. Chão em y≈830. `luz` acende o clarão na frente da porta */
export const Trancada41: React.FC<{ px?: number; luz?: number; treme?: number }> = ({ px = 960, luz = 0, treme = 0 }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#f1dfc0" />{[-200, 100, 400, 700, 1000, 1300, 1600, 1900].map((x) => <path key={x} d={`M${x} -300 L${x} 830`} stroke="#d9bf92" strokeWidth={10} opacity={0.6} />)}<g transform={`translate(${px < 960 ? px + 760 : px - 720} 270)`}><rect x={-100} y={-80} width={200} height={170} rx={16} fill="#c4e4ec" {...J} strokeWidth={8} /><circle cx={30} cy={-16} r={32} fill="#f6d365" {...J} /><path d="M0 -80 L0 90" {...J} strokeWidth={8} /></g>
  <g transform={`translate(${px + treme} 0)`}><path d="M-250 836 L-246 250 Q-240 130 0 126 Q240 130 246 250 L250 836 Z" fill="#8a5631" {...J} strokeWidth={8} /><path d="M-210 836 L-208 266 Q-200 170 0 166 Q200 170 208 266 L210 836 Z" fill="#b97b48" {...J} /><path d="M-104 186 L-106 836 M0 168 L0 836 M104 186 L106 836" stroke={L} strokeWidth={5} opacity={0.5} /><path d="M-290 500 L290 494 L290 560 L-290 566 Z" fill="#d9a863" {...J} strokeWidth={7} />{[-240, 240].map((x) => <path key={x} d={`M${x - 26} 470 L${x + 26} 470 L${x + 26} 590 L${x - 26} 590 Z`} fill="#7f8a90" {...J} />)}<g transform="translate(0 610)"><path d="M-34 -10 Q-34 -66 0 -66 Q34 -66 34 -10" fill="none" stroke={L} strokeWidth={22} /><path d="M-34 -10 Q-34 -66 0 -66 Q34 -66 34 -10" fill="none" stroke="#aeb9be" strokeWidth={12} /><rect x={-54} y={-14} width={108} height={86} rx={12} fill="#e0b04a" {...J} /><path d="M0 14 L0 42" {...J} strokeWidth={12} /></g></g>
  <path d="M-400 830 Q700 806 2400 834 L2400 1500 L-400 1500 Z" fill="#d9b27a" {...J} />{luz > 0 && <ellipse cx={px} cy={520} rx={640 * luz} ry={620 * luz} fill="#fff6cf" opacity={0.9 * luz} filter="url(#bri2)" />}</g>;
