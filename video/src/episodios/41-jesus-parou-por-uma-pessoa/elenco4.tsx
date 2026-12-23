// Ep. 41 — peças da PARTE 4 (a mãe de Naim): lencinho, flor, mochila, estrada, placa de Naim, cortejo, retrato, mãos vazias.
import React from "react";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ps } from "./comum";
import { FONTE } from "../../estilo/tintaPapel";
import { HOMENS38, Maca41 } from "./kit41";

const s_ = Math.sin;
export const L4 = "#3b2416";
const J = { stroke: L4, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;

/** o marido dela (só na lembrança) */
export const MARIDO4: Pre = { tunica: "#c98a5a", faixa: "#5e4a36", cabeloTipo: "curto", cabelo: "#3a2419", barba: "cheia", barbaCor: "#3a2419", pele: PELE.media };
/** ela nos dias felizes (antes do luto) */
export const ANTES4: Pre = { mulher: true, tunica: "#d9775a", faixa: "#a34e37", cabeca: "touca", cabecaCor: "#fbe0a8", cabelo: "#4a2f1f", pele: PELE.media };
/** veste alguém de azul-acinzentado (o lado do enterro) */
export const azul = (p: Pre, i = 0): Pre => ({ ...p, tunica: ["#93a5c1", "#8496b0", "#a3b0c6", "#7f8fae"][i % 4], faixa: "#5d6d8c", cabecaCor: p.cabecaCor ? "#c9d3e4" : undefined, manto: undefined });

/** dedos por cima de um objeto (coordenadas de tela) */
export const Dedos4: React.FC<{ x: number; y: number; s: number; pele?: string; rot?: number }> = ({ x, y, s, pele = PELE.media, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{[-9, 0, 9].map((v) => <ellipse key={v} cx={0} cy={v} rx={13} ry={6} fill={pele} {...J} strokeWidth={3} />)}</g>;
/** casco da ovelha por cima do objeto */
export const Casco4: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <circle cx={x} cy={y} r={12.5 * s} fill="#8a5631" {...J} strokeWidth={3.5 * s} />;
/** lencinho; origem = onde é segurado */
export const Lencinho4: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-70 -44 Q-20 -62 22 -48 Q56 -60 72 -36 Q60 6 76 46 Q30 40 0 62 Q-30 38 -74 44 Q-60 4 -70 -44 Z" fill="#fffdf6" {...J} /><path d="M-52 -28 Q0 -40 52 -26 M-54 28 Q-20 26 0 42 Q24 26 56 28" stroke="#9fc4d6" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
export const Flor4: React.FC<{ x: number; y: number; s?: number; rot?: number; cor?: string; talo?: boolean }> = ({ x, y, s = 1, rot = 0, cor = "#e58a7a", talo }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{talo && <path d="M0 8 Q10 40 -2 74" fill="none" stroke="#6b9150" strokeWidth={9} strokeLinecap="round" />}{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} rx={9} ry={14} cy={-12} transform={`rotate(${r})`} fill={cor} {...J} strokeWidth={2.5} />)}<circle r={7} fill="#fffaf0" {...J} strokeWidth={2.5} /></g>;
/** mochila: desenhe ANTES da ovelha (mesma origem); as alças vão DEPOIS */
export const Mochila4: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-128 -40 Q-142 -156 -88 -166 Q-30 -172 -26 -120 L-28 -40 Q-70 -22 -128 -40 Z" fill="#c2654f" {...J} /><path d="M-124 -92 Q-90 -76 -46 -92" fill="none" {...J} /><rect x={-108} y={-84} width={40} height={30} rx={8} fill="#e0b04a" {...J} strokeWidth={3} /><path d="M-132 -170 Q-84 -192 -34 -172 L-38 -150 Q-84 -166 -128 -148 Z" fill="#8fb0a6" {...J} /></g>;
export const Alcas4: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-1, 1].map((l) => <path key={l} d={`M${l * 44} -122 Q${l * 56} -90 ${l * 42} -58`} fill="none" stroke="#a9412e" strokeWidth={11} strokeLinecap="round" />)}</g>;
/** estrada clara em primeiro plano (sobre o Campo27) */
export const Estrada4: React.FC = () => <g><path d="M-300 850 Q600 812 1100 862 T2300 830 L2300 1400 L-300 1400 Z" fill="#ecd3a0" {...J} />{[[180, 930], [640, 1010], [1040, 920], [1500, 1000], [1780, 910]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q30 -12 60 0 M${x + 90} ${y + 44} q20 -8 40 0`} stroke="#b98d55" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;
/** placa de madeira num poste; origem = pé do poste */
export const PlacaNaim4: React.FC<{ x: number; y: number; bal?: number }> = ({ x, y, bal = 0 }) => <g transform={`translate(${x} ${y})`}><path d="M-22 0 L-18 -560 L18 -560 L22 0 Z" fill="#9a6238" {...J} /><g transform={`translate(0 -480) rotate(${bal})`}><path d="M-270 -100 L200 -104 L296 0 L204 100 L-266 104 Z" fill="#d9a863" {...J} strokeWidth={8} /><text x={-20} y={50} fontSize={150} textAnchor="middle" fill={L4} style={{ fontFamily: FONTE.titulo }}>NAIM</text><circle cx={-236} cy={0} r={10} fill={L4} /></g></g>;
/** o cortejo: maca com lençol e flores levada por dois homens de azul. (mx,my) = varas; sm = escala da maca; s = escala dos homens */
export const Cortejo4: React.FC<{ id: string; a: number; mx: number; my: number; sm: number; s: number; expr?: "triste" | "espanto"; anda?: number }> = ({ id, a, mx, my, sm, s, expr = "triste", anda = 1 }) => { const bob = anda * 7 * Math.abs(s_(a * 5)); return <g transform={`translate(0 ${-bob})`}>
  {[-1, 1].map((l) => <Ps key={l} id={`${id}c${l}`} a={a + l} k={3} x={mx + l * 392 * sm} y={my + 130 * s} s={s} {...azul(HOMENS38[l < 0 ? 1 : 3], l + 1)} expr={expr} vira={-0.45} incl={expr === "triste" ? -7 : 0} maoE={l > 0 ? [(-30 * sm) / s, -130] : [-50, -112]} maoD={l < 0 ? [(30 * sm) / s, -130] : [50, -112]} />)}
  <g transform={`translate(${mx} ${my}) scale(${sm})`}><Maca41 id={id} lenco /></g>
  {[-1, 1].map((l) => <Dedos4 key={l} x={mx + l * 362 * sm} y={my} s={s * 0.8} pele={HOMENS38[l < 0 ? 1 : 3].pele} />)}
</g>; };
/** duas mãos abertas e vazias, vistas de perto (mangas azuis); origem = entre as palmas. `abre` 0..1 */
export const MaosVazias4: React.FC<{ abre?: number }> = ({ abre = 1 }) => <g>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * (150 + 40 * abre)} 0) scale(${l} 1) rotate(${4 + 12 * abre})`}>
  <path d="M-84 110 L96 106 L250 640 L20 660 Z" fill="#7f93b3" {...J} strokeWidth={8} /><path d="M-90 104 L100 98 L108 142 L-80 150 Z" fill="#c9d3e4" {...J} strokeWidth={6} />
  <path d="M-72 112 Q-112 60 -116 0 Q-170 -40 -168 -92 Q-150 -118 -112 -64 L-94 -44 Q-116 -190 -82 -196 Q-52 -198 -44 -72 Q-50 -232 -12 -234 Q24 -232 18 -74 Q34 -212 64 -206 Q94 -196 70 -62 Q100 -164 126 -148 Q148 -132 112 0 Q112 70 82 112 Z" fill="#ecbd96" {...J} strokeWidth={7} />
  <path d="M-84 -8 Q-20 40 62 4 M-50 62 Q0 34 46 56" fill="none" stroke={L4} strokeWidth={4} opacity={0.35} strokeLinecap="round" /></g>)}</g>;
/** silhueta de lembrança (contorno claro tracejado), mesma origem de <Ps> */
export const Sombra4: React.FC<{ a: number }> = ({ a }) => <path d="M-30 -250 C-70 -270 -62 -362 0 -362 C62 -362 70 -270 30 -250 C62 -238 54 -180 52 -160 C62 -100 70 -60 76 -22 Q0 0 -76 -22 C-70 -60 -62 -100 -52 -160 C-54 -180 -62 -238 -30 -250 Z" fill="#fff6cf" stroke="#c99538" strokeWidth={4.5} strokeDasharray="16 13" strokeDashoffset={-a * 18} strokeLinecap="round" />;
