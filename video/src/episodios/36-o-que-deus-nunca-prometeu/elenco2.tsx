// Ep. 36 — peças da PARTE 2 (Paulo e o navio): caminho que vira ladeira, convés, corrente, calendário, recado, bacia com barquinhos, boia, toalha e gotas.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { MarBravo36 } from "./kit36";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const c01 = (x: number) => Math.max(0, Math.min(1, x));

/** CAMINHO retinho e florido; `h` = quanto o trecho da direita (a partir de x=1080) sobe e vira ladeira. Topo do chão plano em y=900 */
export const Caminho2: React.FC<{ h: number; a: number }> = ({ h, a }) => { const yy = (x: number) => (x < 1080 ? 900 : 900 - h * Math.pow((x - 1080) / 900, 1.25));
  const xs = [-300, 300, 1080, 1220, 1360, 1500, 1640, 1780, 1920, 2200], top = xs.map((x) => `${x} ${yy(x)}`).join(" L");
  return <g><path d={`M${top} L2200 1500 L-300 1500 Z`} fill="#a9c77f" {...J} strokeWidth={6} />
    <path d={`M${top} L2200 ${yy(2200) + 150} ${xs.slice(0, -1).reverse().map((x) => `L${x} ${yy(x) + 150}`).join(" ")} Z`} fill="#fbeec6" {...J} strokeWidth={6} />
    {[80, 250, 430, 620, 800, 990, 1190, 1370, 1550, 1730, 1870].map((x, i) => <g key={x} transform={`translate(${x} ${yy(x) - 6})`}><path d={`M0 6 L${4 * s_(a * 3 + i)} -34`} stroke="#5f8a45" strokeWidth={7} strokeLinecap="round" /><g transform={`translate(${4 * s_(a * 3 + i)} -40) rotate(${a * 30 + i * 40})`}>{[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cy={-13} rx={9} ry={13} transform={`rotate(${g})`} fill={["#f6a6a0", "#fffaf0", "#c9a7e0"][i % 3]} stroke={L} strokeWidth={3} />)}<circle r={8} fill="#f2c94c" stroke={L} strokeWidth={3} /></g></g>)}</g>; };

/** CONVÉS visto de dentro: mar ao fundo, mastro com vela e piso. Use <Amurada2> depois da gente se quiser a borda na frente */
export const Conves2: React.FC<{ a: number; mastro?: number | null; amp?: number }> = ({ a, mastro = 320, amp = 34 }) => <g>
  <MarBravo36 a={a} y={640} amp={amp} />
  {mastro !== null && <g transform={`translate(${mastro} 0)`}><path d="M-34 1100 L-26 -200 L26 -200 L34 1100 Z" fill="#a37450" {...J} strokeWidth={7} /><g transform={`scale(${1 + 0.04 * s_(a * 3)} 1)`}><path d="M-300 -20 L300 -20 L300 14 L-300 14 Z" fill="#a37450" {...J} /><path d="M-270 14 Q-220 220 -262 410 Q0 480 262 410 Q310 220 270 14 Z" fill="#fbf1d6" {...J} strokeWidth={6} /><path d="M-130 20 Q-90 220 -122 436 M130 20 Q170 220 130 436" fill="none" stroke="#dcc795" strokeWidth={7} /></g></g>}
  <g transform={`rotate(${1.2 * s_(a * 2.4)} 960 860)`}><path d="M-300 830 L2220 830 L2220 1500 L-300 1500 Z" fill="#c99260" {...J} strokeWidth={7} />{[880, 950, 1040].map((y) => <path key={y} d={`M-300 ${y} L2220 ${y}`} stroke="#8a5a36" strokeWidth={5} />)}
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-100 + i * 180} 830 L${-100 + i * 180} 750`} stroke={L} strokeWidth={30} strokeLinecap="round" />)}{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-100 + i * 180} 830 L${-100 + i * 180} 750`} stroke="#b98154" strokeWidth={20} strokeLinecap="round" />)}<path d="M-300 734 L2220 734 L2220 768 L-300 768 Z" fill="#a37450" {...J} /></g></g>;

/** CORRENTE de elos entre dois pontos (tela), com barriga */
export const Corrente2: React.FC<{ de: [number, number]; ate: [number, number]; barriga?: number; n?: number }> = ({ de, ate, barriga = 60, n = 12 }) => <g>{Array.from({ length: n + 1 }, (_, i) => { const u = i / n, x = de[0] + (ate[0] - de[0]) * u, y = de[1] + (ate[1] - de[1]) * u + 4 * u * (1 - u) * barriga, dy = ate[1] - de[1] + 4 * (1 - 2 * u) * barriga, g = (Math.atan2(dy, ate[0] - de[0]) * 180) / Math.PI; return <g key={i} transform={`translate(${x} ${y}) rotate(${g})`}><ellipse rx={24} ry={i % 2 ? 7 : 15} fill="none" stroke={L} strokeWidth={14} /><ellipse rx={24} ry={i % 2 ? 7 : 15} fill="none" stroke="#c3ced3" strokeWidth={6} /></g>; })}</g>;

/** CALENDÁRIO de parede grande (~560x600, centro na origem) mostrando o dia `n` */
export const Calendario2: React.FC<{ n: number; vira?: number }> = ({ n, vira = 0 }) => <g><path d="M-280 -290 L276 -296 L284 300 L-276 306 Z" fill="#fffaf0" {...J} strokeWidth={9} /><path d="M-280 -290 L276 -296 L278 -150 L-279 -144 Z" fill="#d8553f" {...J} strokeWidth={8} /><text y={-188} fontFamily={FONTE.titulo} fontSize={100} fill="#fffaf0" textAnchor="middle">DIA</text>
  {[-160, 160].map((x) => <g key={x}><path d={`M${x} -340 L${x} -262`} stroke={L} strokeWidth={26} strokeLinecap="round" /><path d={`M${x} -340 L${x} -262`} stroke="#c3ced3" strokeWidth={12} strokeLinecap="round" /></g>)}
  <text y={222} fontFamily={FONTE.titulo} fontSize={380} fill={L} textAnchor="middle">{n}</text><path d={`M-278 -146 L278 -150 L${280 - 60 * vira} ${-150 + 40 * vira} L${-278 + 60 * vira} ${-146 + 40 * vira} Z`} fill="#f3e2b8" {...J} opacity={vira > 0.02 ? 1 : 0} /></g>;

/** RECADO: rolo de papel ~760x520 (centro na origem). `abre` 0..1 desenrola; `linhas` aparecem uma a uma conforme `k` (0..1 cada) */
export const Recado2: React.FC<{ abre: number; k: number[] }> = ({ abre, k }) => { const h = 90 + 430 * c01(abre); return <g transform={`translate(0 ${-h / 2})`}>
  <path d={`M-360 0 L360 0 L366 ${h} L-366 ${h} Z`} fill="#fffaf0" {...J} strokeWidth={8} />
  {[["NINGUÉM", 160, 196, L], ["VAI", 120, 312, L], ["MORRER", 176, 466, "#c8392b"]].map(([t, tam, y, cor], i) => c01(k[i]) > 0 && <g key={t as string} transform={`translate(0 ${(y as number) - 30}) scale(${1.5 - 0.5 * c01(k[i])})`} opacity={c01(k[i])}><text y={30} fontFamily={FONTE.titulo} fontSize={tam as number} fill={cor as string} textAnchor="middle">{t}</text></g>)}
  {[0, h].map((y, i) => <g key={i} transform={`translate(0 ${y})`}><rect x={-396} y={-28} width={792} height={56} rx={28} fill="#e9d3a0" {...J} strokeWidth={7} /><circle cx={-414} r={22} fill="#a86b3c" {...J} /><circle cx={414} r={22} fill="#a86b3c" {...J} /></g>)}</g>; };

/** BARQUINHO de papel, ~330 de largura, linha d'água em y=0. `rasga` 0..1 parte no meio */
export const Barquinho2: React.FC<{ nome?: string; s?: number; rot?: number; rasga?: number }> = ({ nome, s = 1, rot = 0, rasga = 0 }) => { const r = c01(rasga); return <g transform={`rotate(${rot}) scale(${s})`}>
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 34 * r} ${10 * r}) rotate(${l * 16 * r}) scale(${l} 1)`}><path d="M0 -218 L104 -76 L0 -76 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M0 -76 L182 -96 L120 36 L0 36 Z" fill="#fffdf6" {...J} strokeWidth={6} /><path d="M0 -76 L120 36" stroke="#d8c9a6" strokeWidth={5} /></g>)}
  {nome && <g transform={`translate(0 ${-30 + 6 * r})`}><rect x={-nome.length * 19 - 20} y={-36} width={nome.length * 38 + 40} height={70} rx={10} fill="#fbe0a8" {...J} /><text y={22} fontFamily={FONTE.titulo} fontSize={60} fill={L} textAnchor="middle">{nome}</text></g>}</g>; };

/** BACIA azul (boca em y=0, ~`w` de largura). parte "fundo" = água; "frente" = parede da frente, desenhada depois dos barcos */
export const Bacia2: React.FC<{ parte: "fundo" | "frente"; w?: number; h?: number; a?: number }> = ({ parte, w = 1200, h = 250, a = 0 }) => parte === "fundo"
  ? <g><ellipse rx={w / 2} ry={h * 0.42} fill="#5f93b4" {...J} strokeWidth={8} /><ellipse cy={10} rx={w / 2 - 30} ry={h * 0.42 - 18} fill="#9fd2e2" {...J} />{[-0.26, 0.05, 0.3].map((u, i) => <path key={u} d={`M${u * w - 70 + 14 * s_(a * 2 + i)} ${(i % 2 ? 40 : -24)} q35 -18 70 0 t70 0`} fill="none" stroke="#eaf6f8" strokeWidth={8} strokeLinecap="round" />)}</g>
  : <g><path d={`M${-w / 2} 0 C${-w / 2} ${h * 0.56} ${w / 2} ${h * 0.56} ${w / 2} 0 L${w / 2 - 70} ${h} Q0 ${h * 1.36} ${-w / 2 + 70} ${h} Z`} fill="#7fb0c9" {...J} strokeWidth={8} /><path d={`M${-w / 2 + 60} ${h * 0.56} Q0 ${h * 0.95} ${w / 2 - 60} ${h * 0.56}`} fill="none" stroke="#eaf6f8" strokeWidth={12} strokeLinecap="round" /></g>;

/** BOIA redonda (centro na origem, ~340 de largura). "tras" e depois "frente", com a pessoa no meio */
export const Boia2: React.FC<{ parte: "tras" | "frente"; s?: number }> = ({ parte, s = 1 }) => { const d = parte === "tras" ? "M-150 0 A150 56 0 0 1 150 0" : "M150 0 A150 56 0 0 1 -150 0"; return <g transform={`scale(${s})`} fill="none"><path d={d} stroke={L} strokeWidth={66} strokeLinecap="round" /><path d={d} stroke="#fffaf0" strokeWidth={54} strokeLinecap="round" /><path d={d} stroke="#d8553f" strokeWidth={54} strokeDasharray="62 72" /></g>; };

/** dedinhos agarrando uma borda */
export const Dedos2: React.FC<{ x: number; y: number; cor: string; s?: number }> = ({ x, y, cor, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-27, -9, 9, 27].map((dx) => <rect key={dx} x={dx - 10} y={-16} width={20} height={40} rx={10} fill={cor} {...J} />)}</g>;

/** pingos caindo (gente molhada): pontos [x,y] */
export const Gotas2: React.FC<{ a: number; pts: [number, number][]; queda?: number; s?: number }> = ({ a, pts, queda = 110, s = 1 }) => <g>{pts.map(([x, y], i) => { const p = (a * 1.4 + i * 0.29) % 1; return <path key={i} transform={`translate(${x} ${y + queda * p * p}) scale(${s})`} d="M0 -18 q14 22 0 30 q-14 -8 0 -30 z" fill="#bfe4f2" stroke={L} strokeWidth={3.4} opacity={1 - p * p} />; })}</g>;

/** TOALHA nos ombros: vai no `frente` da pessoa (coordenada local) */
export const Toalha2: React.FC = () => <g><path d="M-30 -246 C-70 -236 -92 -200 -88 -112 L-36 -104 C-40 -160 -36 -196 -22 -214 Q0 -196 22 -214 C36 -196 40 -160 36 -104 L88 -112 C92 -200 70 -236 30 -246 Q0 -222 -30 -246 Z" fill="#8fd0c4" {...J} />{[-1, 1].map((l) => <path key={l} d={`M${l * 40} -130 L${l * 86} -137 M${l * 40} -150 L${l * 87} -157`} stroke="#fffaf0" strokeWidth={8} />)}</g>;

/** CORAÇÃO cheio (centro na origem, ~200) */
export const Coracao2: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M0 96 C-150 0 -124 -110 -56 -104 Q-14 -100 0 -60 Q14 -100 56 -104 C124 -110 150 0 0 96 Z" fill="#e2453a" {...J} strokeWidth={8} /><path d="M-78 -48 q8 -28 38 -28" stroke="#ffb3a8" strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
