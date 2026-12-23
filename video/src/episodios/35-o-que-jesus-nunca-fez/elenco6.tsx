// Ep. 35 — PARTE 6: peças do item 4 (promessa rasgada, dedo gigante, túmulo vazio, praia ao longe, balão de pensamento, placar, caderno, café).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const T: React.FC<{ y?: number; x?: number; t: number; c?: string; children: React.ReactNode }> = ({ x = 0, y = 0, t, c = L, children }) => <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={t} fill={c} textAnchor="middle">{children}</text>;

/** o papel "EU PROMETO" (540×600, centro na origem) */
const FolhaProm = () => <g><path d="M-270 -300 L262 -306 L272 300 L-264 306 Z" fill="#fffaf0" {...J} strokeWidth={8} /><T y={-196} t={104} c="#c8392b">EU PROMETO</T>{[0, 1, 2].map((i) => <g key={i} transform={`translate(-190 ${-96 + i * 120})`}><rect x={-34} y={-34} width={68} height={68} rx={8} fill="#fffaf0" {...J} strokeWidth={6} /><path d={`M66 -6 L${360 - i * 50} -8`} stroke="#cbbd9d" strokeWidth={18} strokeLinecap="round" /></g>)}</g>;
const CORTES = [
  "M-290 -330 L20 -330 L-16 -190 L30 -110 L-10 -10 L-90 -30 L-170 10 L-290 -20 Z",
  "M20 -330 L290 -330 L290 40 L190 16 L110 50 L-10 -10 L30 -110 L-16 -190 Z",
  "M-290 -20 L-170 10 L-90 -30 L-10 -10 L-40 80 L20 180 L-20 330 L-290 330 Z",
  "M-10 -10 L110 50 L190 16 L290 40 L290 330 L-20 330 L20 180 L-40 80 Z",
];
/** centro aproximado de cada pedaço dentro da folha */
export const MEIO6: [number, number][] = [[-135, -165], [140, -140], [-140, 160], [130, 170]];
/** um pedaço rasgado (0..3), desenhado na posição que ocupa na folha inteira */
export const Pedaco6: React.FC<{ id: string; p: number }> = ({ id, p }) => <g><clipPath id={`${id}${p}`}><path d={CORTES[p]} /></clipPath><g clipPath={`url(#${id}${p})`}><FolhaProm /><path d={CORTES[p]} fill="none" stroke={L} strokeWidth={10} strokeLinejoin="round" /></g></g>;
/** pedaço solto centrado em (x,y), deitado no chão (achata) */
export const Solto6: React.FC<{ id: string; p: number; x: number; y: number; rot?: number; s?: number; chato?: number }> = ({ id, p, x, y, rot = 0, s = 1, chato = 0.62 }) => <g transform={`translate(${x} ${y}) scale(${s} ${s * chato}) rotate(${rot}) translate(${-MEIO6[p][0]} ${-MEIO6[p][1]})`}><Pedaco6 id={id} p={p} /></g>;

/** MÃO GIGANTE apontando pra esquerda: ponta do dedo em (0,0), braço sai pra direita */
export const Dedo6: React.FC = () => <g>
  <path d="M560 -90 L1700 -150 L1700 250 L560 190 Z" fill="#8a7fa8" {...J} strokeWidth={9} /><path d="M560 -100 L660 -106 L660 200 L560 194 Z" fill="#6f648c" {...J} strokeWidth={7} />
  <path d="M46 -52 L280 -62 Q300 -130 380 -128 L520 -108 Q590 -90 588 0 L580 150 Q560 204 470 200 L330 190 Q250 176 258 120 Q232 90 262 62 L46 52 Q0 46 0 0 Q0 -46 46 -52 Z" fill={PELE.media} {...J} strokeWidth={10} />
  <path d="M262 62 L400 58 M258 120 L396 124 M280 -62 Q330 -50 390 -54" fill="none" {...J} strokeWidth={8} /><path d="M40 -26 Q22 -20 24 4" fill="none" {...J} strokeWidth={6} />
</g>;

/** TÚMULO vazio num morrinho florido, pedra rolada pro lado. base (0,0), ~900×620 */
export const Tumulo6: React.FC<{ a: number }> = ({ a }) => <g>
  <path d="M-470 0 Q-430 -520 0 -560 Q420 -540 470 0 Z" fill="#cbbfa4" {...J} strokeWidth={8} /><path d="M-400 -250 q50 -40 110 -20 M230 -380 q60 10 90 60 M-190 -470 q40 -24 90 -18" stroke="#ab9e82" strokeWidth={9} fill="none" strokeLinecap="round" />
  <path d="M-190 0 L-190 -250 Q-190 -420 -10 -420 Q170 -420 170 -250 L170 0 Z" fill="#fff1b8" {...J} strokeWidth={8} /><ellipse cx={-10} cy={-170} rx={130} ry={180} fill="#fffdf0" opacity={0.85 + 0.1 * s_(a * 4)} filter="url(#bri2)" />
  <path d="M-100 -96 Q-30 -124 60 -100 L70 -60 L-110 -56 Z" fill="#fffaf0" {...J} />
  <g transform="translate(330 -170) rotate(14)"><circle r={172} fill="#b9ad9c" {...J} strokeWidth={8} /><circle r={120} fill="none" stroke="#9d9180" strokeWidth={9} /><path d="M-60 -50 q30 -20 60 -10 M20 60 q30 0 50 -20" stroke="#9d9180" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
  {[[-420, -10], [-330, 10], [-260, -6], [520, 0], [220, 16]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${6 * s_(a * 2 + i)})`}><path d="M0 0 L0 -44" stroke="#5f8347" strokeWidth={7} />{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={14 * Math.cos((r * Math.PI) / 180)} cy={-52 + 14 * s_((r * Math.PI) / 180)} r={11} fill={i % 2 ? "#e2705a" : "#fffaf0"} stroke={L} strokeWidth={3} />)}<circle cy={-52} r={8} fill="#f2c94c" /></g>)}
</g>;

/** faixa de PRAIA ao longe (pra cima do mar), com pedrinhas; base em y=0, de x=0 a 1100 */
export const PraiaLonge6: React.FC<{ a: number }> = ({ a }) => <g><path d="M0 40 Q160 -60 420 -54 Q700 -96 1100 -60 L1100 70 Q560 96 0 40 Z" fill="#f3dca6" {...J} strokeWidth={5} /><path d="M620 -74 Q720 -200 860 -150 Q960 -200 1100 -130 L1100 -62 Q860 -84 620 -74 Z" fill="#a9c77f" {...J} strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => { const p = (a * 0.5 + i / 5) % 1; return <circle key={i} cx={440 + 26 * p + 12 * s_(a * 2 + i)} cy={-80 - 250 * p} r={13 + 26 * p} fill="#fffdf6" stroke={L} strokeWidth={3} opacity={1 - p * 0.8} />; })}</g>;

/** BALÃO DE PENSAMENTO (w×h) centrado; bolinhas descem até `ate` (coords relativas) */
export const Pensa6: React.FC<{ w: number; h: number; ate: [number, number]; a: number; children?: React.ReactNode }> = ({ w, h, ate, a, children }) => { const n = 18; const pts = Array.from({ length: n }, (_, i) => { const g = (i / n) * Math.PI * 2; return [(w / 2 - 50) * Math.cos(g), (h / 2 - 50) * s_(g), 78 + 10 * s_(i * 2.3) + 3 * s_(a * 3 + i)]; }); const dx = ate[0], dy = ate[1];
  return <g>{[0.62, 0.8, 0.95].map((u, i) => <circle key={u} cx={dx * u} cy={dy * u} r={52 - i * 16} fill="#e9edf4" {...J} strokeWidth={6} />)}<g fill={L} stroke={L} strokeWidth={12}>{pts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g><g fill="#e9edf4">{pts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}<ellipse rx={w / 2 - 40} ry={h / 2 - 40} /></g>{children}</g>; };

/** lista da bronca: "EU TE AVISEI" + dedinho apontando */
export const Bronca6: React.FC<{ k?: number }> = ({ k = 1 }) => <g>
  <path d="M-250 -230 L246 -236 L254 230 L-246 236 Z" fill="#fffaf0" {...J} strokeWidth={8} />
  <T y={-120} t={94} c="#c8392b">EU TE</T><T y={-22} t={94} c="#c8392b">AVISEI!</T>
  <g transform={`translate(${-170 + 18 * k} 128) scale(0.23)`}><Dedo6 /></g>
</g>;

/** X vermelho desenhado (k 0..1) */
export const Xis6: React.FC<{ k?: number; r?: number }> = ({ k = 1, r = 60 }) => { const q = c01(k); return q <= 0 ? null : <g transform={`scale(${2 - q})`}><path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke={L} strokeWidth={r * 0.62} strokeLinecap="round" /><path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke="#d8392b" strokeWidth={r * 0.4} strokeLinecap="round" /></g>; };
/** placar "NEGOU" com três casas (casas em x=-230,0,230 y=50); 800×380 */
export const Placar6: React.FC<{ k: number[] }> = ({ k }) => <g><path d="M-400 -186 L396 -192 L404 188 L-396 192 Z" fill="#fffaf0" {...J} strokeWidth={9} /><T y={-74} t={110}>NEGOU</T>{[-230, 0, 230].map((x, i) => <g key={x} transform={`translate(${x} 60)`}><rect x={-92} y={-92} width={184} height={184} rx={18} fill="#f3ead6" {...J} strokeWidth={5} /><Xis6 k={k[i]} r={52} /></g>)}</g>;
/** coração "EU TE AMO" (~250 de largura), centro na origem; vazio = só o contorno tracejado */
export const Amo6: React.FC<{ s?: number; vazio?: boolean }> = ({ s = 1, vazio }) => <g transform={`scale(${s})`}><path d="M0 116 C-176 20 -168 -116 -80 -116 C-38 -116 -10 -94 0 -70 C10 -94 38 -116 80 -116 C168 -116 176 20 0 116 Z" fill={vazio ? "#fffaf0" : "#e2604a"} {...J} strokeWidth={8} strokeDasharray={vazio ? "22 18" : undefined} />{!vazio && <g><T y={-34} t={56} c="#fffaf0">EU TE</T><T y={32} t={72} c="#fffaf0">AMO</T></g>}</g>;

/** rede de pesca VAZIA pendurada na mão (coords locais da pessoa) */
export const Rede6: React.FC = () => <g fill="none" stroke="#8a7355" strokeWidth={3} strokeLinecap="round"><path d="M0 0 Q-60 40 -52 128 Q-6 164 46 124 Q50 44 0 0 Z" fill="#e8d9b0" fillOpacity={0.5} stroke={L} />{[-34, -12, 10, 30].map((x) => <path key={x} d={`M${x * 0.3} 8 Q${x * 1.5} 74 ${x} 144`} />)}{[34, 64, 94, 122].map((y) => <path key={y} d={`M-48 ${y} Q-4 ${y + 18} 42 ${y - 2}`} />)}</g>;
/** gotinhas pingando em volta de quem saiu da água: caixa de largura w, de y0 a y1 */
export const Gotas6: React.FC<{ a: number; x: number; y0: number; y1: number; w: number }> = ({ a, x, y0, y1, w }) => <g>{Array.from({ length: 9 }, (_, i) => { const u = (a * 1.1 + i * 0.37) % 1, lado = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${x + lado * w * (0.34 + 0.16 * ((i * 7) % 5) / 4)} ${y0 + (y1 - y0) * u})`} d="M0 -22 q18 28 0 40 q-18 -12 0 -40 z" fill="#9fd3e6" {...J} strokeWidth={4} />; })}</g>;
/** pedra onde Jesus senta: centro x=0, topo em y=0 */
export const Pedra6: React.FC<{ w?: number }> = ({ w = 560 }) => <g><path d={`M${-w / 2} 420 Q${-w / 2 - 20} 30 ${-w * 0.24} 6 Q0 -30 ${w * 0.26} 8 Q${w / 2 + 20} 40 ${w / 2} 420 Z`} fill="#c4b8a3" {...J} strokeWidth={8} /><path d={`M${-w * 0.3} 70 q50 -30 110 -12 M${w * 0.12} 130 q40 -16 90 4`} stroke="#a2957f" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
/** metade de pão na mão (coords locais); l = lado do miolo */
export const Meio6p: React.FC<{ l: 1 | -1 }> = ({ l }) => <g transform={`scale(${l} 1)`}><path d="M2 -30 Q-44 -30 -46 4 Q-30 22 4 16 Z" fill="#e0a45a" {...J} strokeWidth={3.6} /><path d="M2 -30 Q16 -16 6 -6 Q18 6 4 16 Q-10 -6 2 -30 Z" fill="#fbe6b8" {...J} strokeWidth={3.6} /><path d="M-30 -18 l8 12 M-16 -24 l6 10" stroke="#a8641a" strokeWidth={3.6} strokeLinecap="round" /></g>;
/** caneca de café com fumaça, base (0,0) */
export const Cafe6: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`scale(${s})`}>{[0, 1].map((i) => <path key={i} d={`M${-20 + i * 38} -130 q${22 * s_(a * 3 + i * 2)} -30 0 -60 q${-22 * s_(a * 3 + i * 2)} -30 0 -56`} fill="none" stroke="#fffdf6" strokeWidth={13} strokeLinecap="round" opacity={0.9} />)}<path d="M52 -88 Q104 -84 96 -52 Q88 -26 48 -34" fill="none" stroke={L} strokeWidth={24} strokeLinecap="round" /><path d="M52 -88 Q104 -84 96 -52 Q88 -26 48 -34" fill="none" stroke="#5f8f9a" strokeWidth={13} strokeLinecap="round" /><path d="M-60 -112 L60 -112 L50 0 Q0 16 -50 0 Z" fill="#5f8f9a" {...J} strokeWidth={6} /><ellipse cy={-112} rx={60} ry={14} fill="#7a4a2c" {...J} strokeWidth={5} /></g>;
export const Prato6: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><ellipse rx={120} ry={30} fill="#fffaf0" {...J} strokeWidth={6} /><ellipse rx={78} ry={17} fill="none" stroke="#cbbd9d" strokeWidth={4} /></g>;
/** cadeira de madeira, pés em (0,0), encosto até -520 */
export const Cadeira6: React.FC = () => <g fill="#b9793f" {...J} strokeWidth={7}><path d="M-130 0 L-118 -520 L-86 -520 L-94 0 Z M130 0 L118 -520 L86 -520 L94 0 Z" /><path d="M-120 -500 Q0 -540 120 -500 L118 -430 Q0 -466 -118 -430 Z M-108 -360 Q0 -390 108 -360 L108 -316 Q0 -344 -108 -316 Z M-150 -250 L150 -250 L150 -200 L-150 -200 Z" /></g>;
/** guardanapo no pescoço da ovelhinha (passar em objPeito) */
export const Guardanapo6 = <g><path d="M-52 -138 Q0 -122 52 -138 L6 -52 Q0 -44 -6 -52 Z" fill="#fffaf0" {...J} strokeWidth={4} /><path d="M-30 -112 L30 -112 M-18 -90 L18 -90" stroke="#d8604a" strokeWidth={7} opacity={0.6} /></g>;
/** caderno de espiral (w×h) centrado */
export const Caderno6: React.FC<{ w: number; h: number; children?: React.ReactNode }> = ({ w, h, children }) => <g><path d={`M${-w / 2 - 6} ${-h / 2 + 18} L${w / 2 + 20} ${-h / 2 + 10} L${w / 2 + 26} ${h / 2 + 18} L${-w / 2 + 6} ${h / 2 + 26} Z`} fill="#c8674c" {...J} strokeWidth={7} /><path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 6} L${w / 2 + 4} ${h / 2} L${-w / 2 - 2} ${h / 2 + 6} Z`} fill="#fffaf0" {...J} strokeWidth={8} />{Array.from({ length: Math.floor(w / 90) }, (_, i) => <path key={i} d={`M${-w / 2 + 60 + i * 90} ${-h / 2 + 24} q-22 -30 0 -56 q22 -10 22 14`} fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" />)}{children}</g>;
/** risco vermelho em zigue-zague de -w/2 a w/2 (k 0..1) */
export const Risco6: React.FC<{ w: number; k: number; sw?: number }> = ({ w, k, sw = 18 }) => k <= 0 ? null : <path d={`M${-w / 2} 10 L${-w / 4} -14 L0 8 L${w / 4} -16 L${w / 2} 2`} fill="none" stroke="#d8392b" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={`${100 * c01(k)} 100`} />;
/** mão grande segurando caneta; ponta da caneta em (0,0), braço sai pra baixo-direita */
export const MaoCaneta6: React.FC<{ cor?: string }> = ({ cor = "#e0913a" }) => <g><path d="M150 190 L560 520 L380 660 L70 290 Z" fill={cor} {...J} strokeWidth={8} /><path d="M0 0 L40 14 L210 214 L170 248 L12 44 Z" fill="#4f7f96" {...J} strokeWidth={7} /><path d="M0 0 L40 14 L12 44 Z" fill="#fbe6b8" {...J} strokeWidth={5} /><path d="M62 96 Q96 66 126 100 Q200 120 232 200 Q250 270 190 300 Q120 330 74 270 Q30 220 52 180 Q26 140 62 96 Z" fill={PELE.media} {...J} strokeWidth={8} /><path d="M70 150 q30 -14 60 6 M80 210 q28 -10 52 8" fill="none" {...J} strokeWidth={6} /></g>;
/** fumacinha que estoura (k 0..1) */
export const Puf6: React.FC<{ k: number; r?: number }> = ({ k, r = 260 }) => k <= 0 || k >= 1 ? null : <g opacity={1 - k * k}>{Array.from({ length: 11 }, (_, i) => { const g = (i / 11) * Math.PI * 2, d = r * (0.3 + 0.9 * k); return <circle key={i} cx={d * Math.cos(g)} cy={d * 0.8 * s_(g) - 80 * k} r={(70 + 20 * s_(i * 3)) * (1 - 0.4 * k)} fill="#fffdf6" {...J} strokeWidth={6} />; })}</g>;
