// Ep. 39 — PARTE 5 (Mateus): peças novas (moedas, bolsinha, cano e baú de Roma, mão com pena, folha da dívida, estetoscópio, bandeja, porta, bagunça e pano).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const T = { fontFamily: FONTE.titulo };

/** moeda de frente (~56 px); `giro` achata como se rodasse */
export const Moeda5: React.FC<{ s?: number; giro?: number }> = ({ s = 1, giro = 0 }) => <g transform={`scale(${s * (0.35 + 0.65 * Math.abs(Math.cos(giro)))} ${s})`}><circle r={28} fill="#f2c94c" {...J} /><circle r={17} fill="none" stroke="#b98a22" strokeWidth={4} /><path d="M0 -9 L0 9" stroke="#b98a22" strokeWidth={5} strokeLinecap="round" /></g>;
/** BOLSINHA de moedas; origem = boca amarrada (na mão), corpo pendurado ~120 */
export const Bolsinha5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-18 -4 Q-74 40 -62 90 Q-48 124 0 122 Q48 124 62 90 Q74 40 18 -4 Z" fill="#c98f5a" {...J} /><path d="M-18 -4 L-32 -34 Q0 -18 32 -34 L18 -4 Z" fill="#c98f5a" {...J} /><path d="M-24 -2 Q0 8 24 -2" stroke="#8c1f18" strokeWidth={10} fill="none" strokeLinecap="round" /><g transform="translate(0 66)"><Moeda5 s={0.9} /></g></g>;
/** CANO que leva as moedas pro BAÚ de Roma (coordenadas de tela). `a` anima moedas; boca do cano em (x0,y0), baú com base em (x1,y1) */
export const CanoRoma5: React.FC<{ a: number; de: number; x0: number; y0: number; x1: number; y1: number }> = ({ a, de, x0, y0, x1, y1 }) => {
  const P = [[x0, y0], [x0 + 40, y0 + 250], [x1 - 420, y0 - 330], [x1 - 40, y1 - 300]];
  const pt = (t: number) => { const u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map((i) => k.reduce((s, v, j) => s + v * P[j][i], 0)); };
  const d = `M${P[0]} C${P[1]} ${P[2]} ${P[3]}`;
  return <g>
    {/* bandeira */}
    <path d={`M${x1 + 190} ${y1} L${x1 + 190} ${y1 - 660}`} stroke={L} strokeWidth={22} strokeLinecap="round" /><path d={`M${x1 + 190} ${y1} L${x1 + 190} ${y1 - 660}`} stroke="#c98f5a" strokeWidth={11} />
    <path d={`M${x1 + 184} ${y1 - 650} Q${x1 + 60} ${y1 - 680 + 14 * s_(a * 4)} ${x1 - 160} ${y1 - 646} L${x1 - 156} ${y1 - 466} Q${x1 + 40} ${y1 - 500 - 14 * s_(a * 4)} ${x1 + 184} ${y1 - 470} Z`} fill="#c8392b" {...J} strokeWidth={6} />
    <text x={x1 + 12} y={y1 - 528} fontSize={112} fill="#fbeed4" textAnchor="middle" style={T}>ROMA</text>
    <circle cx={x1 + 190} cy={y1 - 678} r={22} fill="#f2c94c" {...J} />
    {/* funil + cano */}
    <path d={d} stroke={L} strokeWidth={84} fill="none" strokeLinecap="round" /><path d={d} stroke="#9fb9c4" strokeWidth={70} fill="none" strokeLinecap="round" /><path d={d} stroke="#c9dde4" strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d={`M${x0 - 84} ${y0 - 70} L${x0 + 84} ${y0 - 70} L${x0 + 36} ${y0 + 16} L${x0 - 36} ${y0 + 16} Z`} fill="#9fb9c4" {...J} strokeWidth={6} />
    {/* moedas dentro do cano */}
    {Array.from({ length: 6 }, (_, i) => { const t = ((a - de) * 0.75 + i / 6) % 1, [x, y] = pt(t); return <g key={i} transform={`translate(${x} ${y})`}><Moeda5 s={0.95} giro={a * 5 + i} /></g>; })}
    {/* baú */}
    <g transform={`translate(${x1 - 40} ${y1})`}><path d="M-190 -200 Q-190 -330 0 -330 Q190 -330 190 -200 Z" fill="#8a5631" {...J} strokeWidth={6} />{[[-90, -214], [-30, -232], [36, -222], [96, -208], [2, -260], [-60, -256], [70, -254]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Moeda5 s={1.1} /></g>)}<path d="M-196 -200 L196 -200 L184 0 L-184 0 Z" fill="#a9683f" {...J} strokeWidth={6} />{[-130, 130].map((x) => <path key={x} d={`M${x - 16} -198 L${x + 16} -198 L${x + 14} -2 L${x - 14} -2 Z`} fill="#e0b04a" {...J} />)}<rect x={-34} y={-168} width={68} height={74} rx={12} fill="#e0b04a" {...J} /><circle cy={-134} r={10} fill={L} /></g>
  </g>;
};
/** MÃO grande segurando a PENA; (0,0) = ponta da pena. A manga verde (Mateus) sai pra direita e pra baixo */
export const MaoPena5: React.FC<{ pele: string; s?: number }> = ({ pele, s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M0 0 L40 -70 Q10 -250 170 -420 Q250 -300 190 -190 Q150 -100 70 -64 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M22 -36 Q80 -220 174 -376" stroke={L} strokeWidth={5} fill="none" />
  <path d="M170 0 L600 190 L520 420 L130 120 Z" fill="#4f8a68" {...J} strokeWidth={7} /><path d="M196 2 Q150 60 148 134" stroke="#e0b04a" strokeWidth={24} fill="none" />
  <path d="M70 -96 Q150 -150 214 -84 Q268 -16 210 60 Q166 112 108 84 Q50 62 36 2 Q32 -58 70 -96 Z" fill={pele} {...J} strokeWidth={6} />
  <path d="M120 -70 Q60 -104 24 -66 Q6 -40 34 -34 Q66 -34 96 -30" fill={pele} {...J} strokeWidth={6} />
  <path d="M100 -20 Q40 -26 28 2 Q30 28 62 18 Q92 10 112 18" fill={pele} {...J} strokeWidth={6} />
  <path d="M112 34 Q76 34 76 58 Q88 80 126 64" fill={pele} {...J} strokeWidth={6} />
</g>;
/** FOLHA de contas com DÍVIDA; centro na origem, 1000x760. `risco` 0..1 passa o risco em DÍVIDA */
export const FolhaDivida5: React.FC<{ risco: number }> = ({ risco }) => <g><path d="M-500 -380 L500 -390 L512 380 L-490 392 Z" fill="#fbeed0" {...J} strokeWidth={8} />
  {[["PÃO", "3", -250], ["AZEITE", "5", -150], ["TRIGO", "8", 230]].map(([t, n, y]) => <g key={t as string} fill={L} style={T} fontSize={68}><text x={-400} y={y as number}>{t}</text><text x={360} y={y as number} textAnchor="end">{n}</text><path d={`M-120 ${y} L300 ${y}`} stroke={L} strokeWidth={4} strokeDasharray="4 20" opacity={0.5} /></g>)}
  <text x={-30} y={70} fontSize={228} fill="#c8392b" textAnchor="middle" style={T}>DÍVIDA</text>
  {risco > 0 && <path d={`M-390 4 L${-390 + 720 * c01(risco)} ${4 - 30 * c01(risco)}`} stroke={L} strokeWidth={30} strokeLinecap="round" fill="none" />}</g>;
/** ESTETOSCÓPIO em coordenadas de tela: fones em volta de (hx,hy) e disco em (px,py) */
export const Esteto5: React.FC<{ hx: number; hy: number; px: number; py: number; larg?: number }> = ({ hx, hy, px, py, larg = 140 }) => { const d = `M${hx - larg} ${hy} Q${hx - larg} ${hy + 210} ${hx} ${hy + 210} Q${hx + larg} ${hy + 210} ${hx + larg} ${hy} M${hx} ${hy + 210} Q${(hx + px) / 2} ${hy + 420} ${px} ${py}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={24} /><path d={d} stroke="#5f8fb0" strokeWidth={14} />{[-1, 1].map((l) => <circle key={l} cx={hx + l * larg} cy={hy} r={19} fill="#d5dde0" {...J} />)}<circle cx={px} cy={py} r={46} fill="#d5dde0" {...J} strokeWidth={6} /><circle cx={px} cy={py} r={22} fill="#9fb9c4" {...J} /></g>; };
/** CURATIVO (band-aid), ~110x40 */
export const Curativo5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><rect x={-56} y={-21} width={112} height={42} rx={21} fill="#f0c39a" {...J} /><rect x={-20} y={-19} width={40} height={38} fill="#fbe0c4" {...J} strokeWidth={3} />{[-38, 38].map((x) => <circle key={x} cx={x} cy={0} r={4} fill="#c99a70" />)}</g>;
/** BANDEJA com pão e uva; origem = mão (meio da bandeja) */
export const Bandeja5: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-110 -6 L110 -8 L96 14 L-96 16 Z" fill="#c98f5a" {...J} /><path d="M-86 -8 Q-80 -56 -36 -56 Q10 -56 12 -8 Z" fill="#e2a660" {...J} />{[[34, -22], [60, -24], [84, -20], [46, -42], [72, -44]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} fill="#8f5fa8" {...J} strokeWidth={3} />)}</g>;
/** parede da casa com PORTA aberta (vão x 800..1700, chão y 940); desenhe os religiosos por cima */
export const Porta5: React.FC = () => <g><rect x={-300} y={-300} width={2500} height={1700} fill="#e8c79a" />{[[120, 240], [420, 620], [1860, 300], [160, 820], [1880, 760]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l110 -3 M${x + 50} ${y + 46} l110 -3`} stroke={L} strokeWidth={4} opacity={0.3} strokeLinecap="round" />)}
  <path d="M760 960 L760 330 Q760 40 1260 40 Q1760 40 1760 330 L1760 960 Z" fill="#c98f5a" {...J} strokeWidth={8} /><clipPath id="p5porta"><path d="M820 960 L820 340 Q820 100 1260 100 Q1700 100 1700 340 L1700 960 Z" /></clipPath><g clipPath="url(#p5porta)"><rect x={800} y={0} width={920} height={1000} fill="#c4e4ec" /><path d="M800 640 Q1100 520 1400 600 T1720 560 L1720 1000 L800 1000 Z" fill="#b9d99a" {...J} /><path d="M800 760 L1720 750 L1720 1000 L800 1000 Z" fill="#ead29a" {...J} /></g><path d="M820 960 L820 340 Q820 100 1260 100 Q1700 100 1700 340 L1700 960" fill="none" {...J} strokeWidth={8} /><path d="M-300 940 L2200 932 L2200 1400 L-300 1400 Z" fill="#d9a566" {...J} strokeWidth={6} /></g>;
/** BAGUNÇA em cima da mesa: contas, louça e celular. Base (tampo) em y=0, ~900 de largura */
export const Bagunca5: React.FC<{ a: number }> = ({ a }) => <g>
  {[[-360, -16, -12], [-300, -34, 8], [-230, -14, -4]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-80 -56 L80 -60 L84 26 L-76 30 Z" fill="#fffaf0" {...J} /><path d="M-52 -30 L50 -32 M-52 -8 L30 -10" stroke={L} strokeWidth={4} opacity={0.45} /></g>)}
  <g transform="translate(-300 -74) rotate(-6)"><text fontSize={50} fill="#c8392b" textAnchor="middle" style={T}>CONTA</text></g>
  <g transform="translate(-20 0)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2) * 26 - 12} ${-18 - i * 30}) rotate(${(i % 2 ? 7 : -8) + (i === 3 ? 2 * s_(a * 7) : 0)})`}><ellipse rx={100} ry={22} fill="#dfe9ee" {...J} /><ellipse rx={54} ry={9} fill="#c79a6a" opacity={0.8} /></g>)}<g transform="translate(20 -150) rotate(16)"><path d="M-34 -30 L34 -30 L26 36 L-26 36 Z" fill="#e2705a" {...J} /><path d="M32 -18 q34 8 -2 36" fill="none" {...J} strokeWidth={9} /></g></g>
  <g transform="translate(180 -46) rotate(14)"><rect x={-46} y={-84} width={92} height={160} rx={18} fill="#2f2a3a" {...J} /><rect x={-35} y={-70} width={70} height={128} rx={8} fill="#bfe0ec" /><circle cx={28} cy={-78} r={20} fill="#c8392b" {...J} /><text x={28} y={-68} fontSize={28} fill="#fffaf0" textAnchor="middle" style={T}>9</text></g>
  <path transform="translate(330 -24) rotate(-20)" d="M-90 0 Q-60 -60 -10 -40 Q40 -80 70 -30 Q110 -10 80 20 Q20 40 -30 20 Q-80 34 -90 0 Z" fill="#8fb0c4" {...J} />
</g>;
/** MESA de casa (tampo em y=0, ~960 de largura, pernas até y=300) */
export const Mesa5: React.FC = () => <g>{[-420, 420].map((x) => <path key={x} d={`M${x - 28} 20 L${x + 28} 20 L${x + 22} 300 L${x - 22} 300 Z`} fill="#8a5631" {...J} />)}<path d="M-480 -10 L480 -14 L488 36 L-488 40 Z" fill="#b87c4c" {...J} strokeWidth={6} /></g>;
/** PANO xadrez cobrindo a bagunça (base em y=0); `puxa` 0..1 sai pra esquerda */
export const Pano5: React.FC<{ puxa?: number; a?: number }> = ({ puxa = 0, a = 0 }) => <g><path d={`M-440 24 Q-450 -110 -330 -130 Q-260 -90 -170 -130 Q-60 -240 40 -190 Q120 -130 190 -170 Q290 -130 350 -90 Q470 -60 450 34 Q380 ${70 + 4 * s_(a * 6)} 300 40 Q180 84 60 44 Q-60 90 -190 46 Q-310 82 -440 24 Z`} fill="#f2c063" {...J} strokeWidth={6} />{[-320, -180, -40, 100, 240, 360].map((x) => <path key={x} d={`M${x} -88 Q${x + 16} -20 ${x + 4} 40`} stroke="#d67a36" strokeWidth={14} fill="none" opacity={0.75} />)}<path d="M-418 -34 Q0 -96 424 -30" stroke="#fffaf0" strokeWidth={10} fill="none" opacity={0.6} /></g>;
