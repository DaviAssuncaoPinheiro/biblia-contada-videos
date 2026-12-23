// Ep. 36 — peças novas da PARTE 5 (Jó e o avestruz): manual em branco, folhas de Jó, Jó sentado, céu de luz, casa vazia, cavalo, neve e pernas no sofá.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Raios27 } from "../27-nao-vai-existir-no-ceu/kit27";

const L = M.linha, s_ = Math.sin, c_ = Math.cos;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** MANUAL aberto, ~1100×640, centro na origem. As páginas viram sem parar e estão todas em branco */
export const Manual5: React.FC<{ a: number }> = ({ a }) => { const u = (a * 1.3) % 1, sx = c_(u * Math.PI), sobe = 90 * s_(u * Math.PI);
  return <g><path d="M-590 -330 Q-300 -380 0 -320 Q300 -380 590 -330 L600 350 Q300 310 0 370 Q-300 310 -600 350 Z" fill="#b0413a" {...J} strokeWidth={9} />
    {[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d="M0 -290 Q260 -352 550 -302 L556 300 Q270 262 0 326 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M520 -290 L530 288 M490 -296 L498 280" stroke="#e3d6bb" strokeWidth={5} fill="none" /></g>)}
    <path d={`M0 -290 Q${270 * sx} ${-350 - sobe} ${540 * sx} ${-300 - sobe * 0.4} L${546 * sx} ${296 - sobe * 0.4} Q${270 * sx} ${262 - sobe} 0 326 Z`} fill={sx > 0 ? "#fdf5e2" : "#f6ecd4"} {...J} strokeWidth={5} />
    <path d="M0 -300 L0 330" stroke={L} strokeWidth={5} opacity={0.5} /></g>; };

/** FOLHA de capítulo, ~300×390, centro na origem. `motivo` = verso com "MOTIVO:" e a linha vazia */
export const Folha5: React.FC<{ n: number; s?: number; rot?: number; motivo?: boolean; sx?: number }> = ({ n, s = 1, rot = 0, motivo, sx = 1 }) => <g transform={`rotate(${rot}) scale(${s * sx} ${s})`}>
  <path d="M-152 -196 L148 -200 L154 192 L-148 198 Z" fill="#fffaf0" {...J} strokeWidth={6} />
  {motivo ? <g><text y={-60} fontFamily={FONTE.titulo} fontSize={76} fill={L} textAnchor="middle">MOTIVO:</text><path d="M-116 62 L116 58" stroke={L} strokeWidth={7} strokeLinecap="round" /></g>
    : <g><text y={-66} fontFamily={FONTE.titulo} fontSize={88} fill="#c8392b" textAnchor="middle">JÓ</text><text y={70} fontFamily={FONTE.titulo} fontSize={150} fill={L} textAnchor="middle">{n}</text><path d="M-96 116 L96 112 M-96 150 L60 148" stroke="#d8c9a6" strokeWidth={13} strokeLinecap="round" /></g>}</g>;

/** pessoa SENTADA no chão, pernas cruzadas. (x,y) = onde senta; centro do rosto em y - 223*s; mãos em coordenada da pessoa */
export const Sentado5: React.FC<Pessoa2Props & { x: number; y: number; s: number; a: number }> = ({ x, y, s, a, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy={4} rx={150} ry={17} fill={L} opacity={0.14} />
  <clipPath id={`${p.id}s`}><rect x={-400} y={-600} width={800} height={500} /></clipPath>
  <g transform="translate(0 75)"><g clipPath={`url(#${p.id}s)`}><Pessoa2 piscar={pisca(a, 2)} {...p} /></g></g>
  <path d="M-118 -8 Q-112 -52 -58 -64 Q0 -48 58 -64 Q112 -52 118 -8 Q60 10 0 4 Q-60 10 -118 -8 Z" fill={p.tunica ?? "#d9c7a0"} {...J} />
  <path d="M-70 -26 Q-20 -8 40 -30 M70 -24 Q30 -6 -4 -14" fill="none" stroke={L} strokeWidth={3} opacity={0.45} />
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 72} cy={-6} rx={24} ry={13} fill={p.pele ?? "#ecbd96"} {...J} />)}</g>;

/** céu claro com a LUZ (Deus: só luz, sem rosto) em (x,y); morro macio embaixo a partir de `chao` */
export const CeuLuz5: React.FC<{ a: number; x?: number; y?: number; k?: number; chao?: number }> = ({ a, x = 960, y = 140, k = 1, chao = 880 }) => <g>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#cfe6ee" />
  <g transform={`translate(${x} ${y})`}><g opacity={0.75 * k}><Raios27 a={a} r={1500} op={0.55} /></g><ellipse rx={(520 + 30 * s_(a * 2)) * k} ry={(400 + 24 * s_(a * 2)) * k} fill="#fff3bf" opacity={0.95} filter="url(#bri2)" /><circle r={130 * k} fill="#fffdf2" filter="url(#bri2)" /></g>
  {[[300, 330, 1.1], [1640, 300, 1.3]].map(([nx, ny, s], i) => <path key={i} transform={`translate(${nx + 16 * s_(a * 0.6 + i * 2)} ${ny}) scale(${s})`} d="M-190 40 Q-236 0 -176 -30 Q-160 -92 -90 -76 Q-40 -126 24 -88 Q96 -118 122 -62 Q190 -62 184 -8 Q226 26 178 44 Z" fill="#fffdf6" {...J} strokeWidth={3.5} />)}
  <path d={`M-400 ${chao + 40} Q500 ${chao - 70} 1100 ${chao + 10} T2400 ${chao - 10} L2400 1500 L-400 1500 Z`} fill="#c2d796" {...J} /></g>;

/** CASA VAZIA de Jó: parede de barro clara, janela, prateleiras sem nada e marcas do que tinha. Chão em y=840 */
export const Vazia5: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#f3e3bd" />
  <g transform="translate(960 340)"><path d="M-170 210 L-170 -60 Q-170 -210 0 -210 Q170 -210 170 -60 L170 210 Z" fill="#c4e2ee" {...J} strokeWidth={8} /><circle cx={70} cy={-90} r={44} fill="#ffe08a" {...J} /><path d="M-166 130 Q-40 70 60 130 T166 120 L166 206 L-166 206 Z" fill="#b9d59a" {...J} /></g>
  {[[210, 430], [1490, 380]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} l340 -4 l0 26 l-340 4 Z`} fill="#a86b3c" {...J} />{[50, 150, 250].map((d) => <ellipse key={d} cx={x + d} cy={y - 6} rx={36} ry={7} fill="none" stroke="#c9ae7c" strokeWidth={5} strokeDasharray="8 10" />)}</g>)}
  <rect x={1540} y={520} width={230} height={170} fill="#ecd7a8" stroke="#c9ae7c" strokeWidth={6} strokeDasharray="14 12" />
  <path d="M-400 840 L2400 840 L2400 1500 L-400 1500 Z" fill="#d9b27a" {...J} strokeWidth={6} />
  {[0, 1, 2, 3, 4].map((i) => { const u = (a * 0.45 + i * 0.23) % 1; return <path key={i} transform={`translate(${1150 - 900 * u} ${700 + 190 * u + 40 * s_(u * 12 + i)}) rotate(${u * 500 + i * 70})`} d="M-22 0 Q0 -18 22 0 Q0 18 -22 0 Z" fill="#c9a24e" {...J} strokeWidth={3} />; })}</g>;

/** CAVALO visto de lado (olha pra direita), cascos em y=0, ~400 de altura. `corre` liga as pernas; língua de cansado */
export const Cavalo5: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => { const f = a * 12, perna = (x: number, o: number, cor: string) => { const dx = 46 * s_(f + o), dy = -30 * Math.max(0, c_(f + o)); return <g><path d={`M${x} -160 Q${x + dx * 0.3 + 14} -84 ${x + dx} ${-16 + dy}`} fill="none" stroke={L} strokeWidth={40} strokeLinecap="round" /><path d={`M${x} -160 Q${x + dx * 0.3 + 14} -84 ${x + dx} ${-16 + dy}`} fill="none" stroke={cor} strokeWidth={31} strokeLinecap="round" /><path d={`M${x + dx - 20} ${dy} l6 -28 l28 0 l8 28 Z`} fill="#4a3020" {...J} /></g>; };
  return <g transform={`scale(${s})`}>{perna(-92, 2, "#a5713f")}{perna(92, 4.6, "#a5713f")}<g transform={`translate(0 ${7 * s_(f * 2)})`}>
    <path d="M-140 -228 Q-240 -250 -250 -150 Q-200 -180 -186 -130 Q-166 -184 -126 -186 Z" fill="#5a3520" {...J} />
    <path d="M70 -230 L140 -358 L214 -330 L152 -180 Z" fill="#c08a52" {...J} strokeWidth={5.5} />
    <path d="M-154 -206 Q-154 -272 -60 -262 Q0 -238 66 -262 Q150 -270 152 -200 Q140 -126 0 -134 Q-148 -124 -154 -206 Z" fill="#c08a52" {...J} strokeWidth={5.5} />
    <path d="M136 -402 Q200 -414 232 -360 L280 -312 Q290 -270 250 -268 L176 -300 Q124 -340 136 -402 Z" fill="#c08a52" {...J} strokeWidth={5.5} />
    <path d="M146 -396 L138 -452 L182 -406 Z" fill="#c08a52" {...J} /><path d="M140 -404 Q72 -380 92 -300 Q104 -330 126 -320 Q98 -270 72 -240 Q128 -262 150 -330 Z" fill="#5a3520" {...J} />
    <ellipse cx={192} cy={-362} rx={13} ry={16} fill="#fffdf6" {...J} strokeWidth={4} /><circle cx={196} cy={-360} r={7} fill={L} /><path d="M176 -386 L212 -378" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <path d="M238 -280 q14 40 34 30 q12 -12 -6 -34 Z" fill="#e88f7a" {...J} /><circle cx={266} cy={-298} r={5} fill={L} />
    {[0, 1, 2].map((i) => { const u = (a * 2.2 + i / 3) % 1; return <path key={i} transform={`translate(${150 - 110 * u} ${-430 - 30 * u + i * 18})`} d="M0 -14 q11 15 0 22 q-11 -7 0 -22 z" fill="#bfdcea" {...J} strokeWidth={3} opacity={1 - u} />; })}</g>{perna(-60, 0, "#c08a52")}{perna(122, 3, "#c08a52")}</g>; };

/** NEVE caindo na tela inteira */
export const Neve5: React.FC<{ a: number; n?: number }> = ({ a, n = 46 }) => <g>{Array.from({ length: n }, (_, i) => { const u = (a * (0.22 + (i % 5) * 0.03) + i * 0.137) % 1; return <circle key={i} cx={((i * 397) % 1980) - 20 + 24 * s_(a * 2 + i)} cy={-40 + 1140 * u} r={8 + (i % 4) * 4} fill="#fffdf9" stroke="#8fb4c6" strokeWidth={3} />; })}</g>;

/** pernas dobradas de quem senta no sofá (mesmas coordenadas do Sofa29: desenhe depois da `frente`) */
export const Pernas5: React.FC<{ x: number; cor: string }> = ({ x, cor }) => <g transform={`translate(${x} 0)`}>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 34} 0) rotate(${l * -4} 0 -110)`}><path d="M-27 -132 Q-27 -154 0 -154 Q27 -154 27 -132 L23 -14 L-23 -14 Z" fill={cor} {...J} /><path d={`M${l > 0 ? -24 : -40} 14 Q${l > 0 ? -28 : -44} -18 0 -20 Q${l > 0 ? 44 : 28} -18 ${l > 0 ? 40 : 24} 14 Z`} fill="#e9c58f" {...J} /></g>)}</g>;
