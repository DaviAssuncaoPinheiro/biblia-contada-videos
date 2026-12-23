// Ep. 38 — peças da PARTE 4 (a que encostou escondida): barra da roupa de Jesus, braço esticado, calendário, médicos, discípulos.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PEDRO2, PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Coracao32 } from "./kit38";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;
type Pt = [number, number];

export const MEDICOS38: Pre[] = [
  { tunica: "#7fb08a", faixa: "#4f7a58", cabeca: "turbante", cabecaCor: "#fbf2de", barba: "longa", barbaCor: "#cfc8bd", cabelo: "#cfc8bd", pele: PELE.media },
  { tunica: "#e0b04a", faixa: "#8a5631", cabeloTipo: "nenhum", barba: "cheia", barbaCor: "#4a2f1f", cabelo: "#4a2f1f", pele: PELE.clara },
  { tunica: "#b98bb0", faixa: "#7a5478", cabeca: "touca", cabecaCor: "#cfe0dc", barba: "curta", barbaCor: "#2f2119", cabelo: "#2f2119", pele: PELE.morena },
];
export const DISC38: Pre[] = [
  PEDRO2,
  { tunica: "#a9c77f", faixa: "#6f8f4e", cabeloTipo: "cacheado", cabelo: "#6b4329", barba: "nenhuma", pele: PELE.clara },
  { tunica: "#e0905a", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#2f2119", barba: "cheia", barbaCor: "#2f2119", pele: PELE.media },
];
/** óculos redondos (vai no `frente` do Ps) */
export const Oculos38: React.FC<{ vira?: number }> = ({ vira = 0 }) => <g transform={`translate(${vira * 10} -298)`} fill="none" stroke={L} strokeWidth={4}>{[-20, 20].map((x) => <circle key={x} cx={x} r={15} fill="#fff" fillOpacity={0.18} />)}<path d="M-5 -2 q5 -5 10 0" /></g>;

/** BARRA da túnica de Jesus em detalhe. Origem = meio da barra; sobe ~1100 px. Pés aparecem embaixo. */
export const BarraJesus38: React.FC<{ a: number }> = ({ a }) => { const o = 7 * s_(a * 3); return <g>
  <ellipse cx={0} cy={92} rx={390} ry={34} fill={L} opacity={0.14} />
  {[-118, 112].map((x) => <g key={x} transform={`translate(${x} 56)`}><path d="M-86 30 Q-96 -46 0 -50 Q98 -46 88 30 Q0 50 -86 30 Z" fill={PELE.media} {...J} strokeWidth={7} /><path d="M-50 -46 Q-34 -6 -58 34 M40 -46 Q24 -6 50 34" stroke={M.casco} strokeWidth={15} fill="none" strokeLinecap="round" /></g>)}
  <path d={`M-240 -1150 L240 -1150 Q270 -520 ${350 + o} 0 Q180 ${46 - o} 0 14 Q-180 ${-14 + o} ${-350 + o} 6 Q-270 -520 -240 -1150 Z`} fill="#fffaf0" {...J} strokeWidth={8} />
  <path d={`M-90 -700 Q-130 -330 ${-160 + o} -24 M60 -760 Q80 -360 ${60 + o} -10 M170 -600 Q200 -300 ${224 + o} -30`} stroke={L} strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" />
  <path d={`M-300 -56 Q-150 -40 0 -36 Q160 -26 312 -56`} stroke="#e8c98a" strokeWidth={16} fill="none" strokeLinecap="round" />
  <path d={`M-236 -900 L-96 -900 L${-60 + o} -330 L${-200 + o} -296 Z`} fill="#c2513a" {...J} strokeWidth={7} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-188 + i * 28 + o} ${-300 - i * 7} l2 34`} stroke="#a9412e" strokeWidth={10} strokeLinecap="round" />)}</g>; };

/** BRAÇO esticado (manga + mão aberta) de `de` até `ate`, em coordenadas da cena. `w` = grossura */
export const BracoEstica38: React.FC<{ de: Pt; ate: Pt; manga: string; pele?: string; w?: number }> = ({ de, ate, manga, pele = PELE.clara, w = 50 }) => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI, k = w / 50;
  return <g transform={`translate(${de[0]} ${de[1]}) rotate(${ang})`}>
    <path d={`M${d - 100 * k} ${-w * 0.34} L${d - 40 * k} ${-w * 0.3} L${d - 40 * k} ${w * 0.3} L${d - 100 * k} ${w * 0.34} Z`} fill={pele} {...J} strokeWidth={5} />
    <path d={`M0 ${-w * 0.66} L${d - 84 * k} ${-w * 0.46} Q${d - 70 * k} 0 ${d - 84 * k} ${w * 0.46} L0 ${w * 0.66} Z`} fill={manga} {...J} strokeWidth={5} />
    <g transform={`translate(${d} 0) scale(${k})`}>
      <path d="M-30 -18 Q-20 -46 4 -40 Q10 -34 -4 -26 L-8 -14 Z" fill={pele} {...J} strokeWidth={5} />
      <path d="M-46 -20 L-14 -22 L14 -22 Q26 -16 14 -9 L20 -8 Q34 -1 20 6 L16 7 Q28 16 12 20 L-10 22 Q-34 26 -46 18 Z" fill={pele} {...J} strokeWidth={5} />
      <path d="M-6 -8 L18 -8 M-6 7 L16 7" stroke={L} strokeWidth={4} strokeLinecap="round" /></g></g>; };

/** CALENDÁRIO de folhinha: número dos anos; `vira` 0..1 = folha caindo. Centro na origem, ~440x500 */
export const Calendario38: React.FC<{ n: number; vira: number }> = ({ n, vira }) => <g>
  <path d="M-220 -230 L220 -236 L226 250 L-226 256 Z" fill="#fffaf0" {...J} strokeWidth={8} />
  <path d="M-220 -230 L220 -236 L221 -120 L-221 -114 Z" fill="#c8392b" {...J} strokeWidth={8} />
  <text y={-140} fontSize={84} fill="#fffaf0" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{n === 1 ? "ANO" : "ANOS"}</text>
  <text y={188} fontSize={300} fill={L} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{n}</text>
  {[-130, 130].map((x) => <g key={x}><circle cx={x} cy={-222} r={14} fill="#8a5631" {...J} /><path d={`M${x} -222 Q${x - 26} -290 ${x} -276`} stroke={L} strokeWidth={12} fill="none" strokeLinecap="round" /></g>)}
  {vira > 0 && vira < 1 && <g transform={`translate(${-190 * vira} ${30 + 330 * vira * vira}) rotate(${-55 * vira})`} opacity={1 - vira}><path d="M-200 -130 L200 -134 L204 190 L-204 194 Z" fill="#fbf2de" {...J} /></g>}</g>;

/** MOEDA (~60 px) */
export const Moeda38: React.FC<{ rot?: number; s?: number }> = ({ rot = 0, s = 1 }) => <g transform={`rotate(${rot}) scale(${s})`}><circle r={30} fill="#f2c94c" {...J} /><circle r={18} fill="none" stroke="#c99538" strokeWidth={5} /></g>;
/** BOLSINHA de pano; centro na origem. `cheia` 1..0 */
export const Bolsinha38: React.FC<{ s?: number; cheia?: number; rot?: number }> = ({ s = 1, cheia = 1, rot = 0 }) => { const w = 30 + 34 * cheia; return <g transform={`rotate(${rot}) scale(${s})`}>
  <path d={`M-18 -30 Q${-w - 20} 10 ${-w} 40 Q0 ${56 + 10 * cheia} ${w} 40 Q${w + 20} 10 18 -30 L30 -54 L0 -44 L-30 -54 Z`} fill="#c98f5a" {...J} /><path d="M-22 -28 L22 -28" stroke="#c8392b" strokeWidth={10} strokeLinecap="round" /></g>; };

/** PERGAMINHO da lei; centro na origem, ~300x190 */
export const Lei38: React.FC = () => <g><path d="M-140 -90 L140 -94 L140 90 L-140 94 Z" fill="#f4e1b9" {...J} strokeWidth={6} /><text y={-24} fontSize={76} fill="#8a3b22" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>A LEI</text><path d="M-96 14 L96 12 M-96 44 L96 42 M-96 70 L40 69" stroke={L} strokeWidth={6} opacity={0.4} strokeLinecap="round" />{[-148, 148].map((x) => <path key={x} d={`M${x - 16} -114 L${x + 16} -114 L${x + 16} 114 L${x - 16} 114 Z`} fill="#a06a41" {...J} />)}</g>;

/** CORAÇÃO machucado com curativo */
export const Curativo38: React.FC<{ s?: number; cara?: "feliz" | "sono" }> = ({ s = 1, cara = "sono" }) => <g transform={`scale(${s})`}><Coracao32 cara={cara} />{[38, -38].map((r) => <g key={r} transform={`translate(58 -52) rotate(${r})`}><path d="M-58 -19 L58 -19 Q76 0 58 19 L-58 19 Q-76 0 -58 -19 Z" fill="#f3d7a6" {...J} />{[-44, 44].map((x) => <circle key={x} cx={x} r={4} fill="#c99a64" />)}</g>)}</g>;

/** NUVEM de pensamento; centro na origem, ~800x420 */
export const Nuvem38: React.FC = () => <path d="M-390 60 Q-440 -90 -290 -120 Q-290 -250 -110 -210 Q0 -290 130 -215 Q310 -250 320 -110 Q450 -80 390 60 Q430 190 260 185 Q170 260 40 200 Q-90 270 -190 195 Q-370 220 -390 60 Z" fill="#fffdf6" {...J} strokeWidth={8} />;

/** ombro e véu DELA vistos de trás (primeiro plano, sem rosto). Origem = centro da cabeça */
export const Costas38: React.FC = () => <g><path d="M-230 620 Q-250 200 -110 120 L110 120 Q250 200 250 620 Z" fill="#8fb0c4" {...J} strokeWidth={8} /><path d="M-40 -190 Q-190 -180 -196 30 Q-200 180 -250 300 Q-120 260 -60 310 Q0 270 80 320 Q140 270 240 296 Q196 180 190 20 Q180 -186 -40 -190 Z" fill="#dfe9ee" {...J} strokeWidth={8} /><path d="M-110 -110 Q-150 60 -160 240 M50 -130 Q100 60 130 250" stroke={L} strokeWidth={5} fill="none" opacity={0.3} strokeLinecap="round" /><path d="M-240 286 Q-120 246 -60 296 Q0 256 80 306 Q140 256 232 282" stroke="#b47543" strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
