// Ep. 38 — peças da PARTE 2 (a do perfume): porta com cortina, pés de Jesus, mecha de cabelo, bacia vazia, jarro, nuvem de pensamento, abano, lenço, cartão.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const PELE_J = "#ecbd96";

/** PORTA em arco com duas cortinas; `k` 0..1 abre (entra luz). Vão de x 610 a 1310, chão em y 930 */
export const Entrada2: React.FC<{ a: number; k: number }> = ({ a, k }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#f3dfb6" />
  {[[140, 420], [320, 700], [1680, 300], [1560, 760], [1820, 560]].map(([x, y], i) => <path key={i} d={`M${x - 40} ${y} l80 -4 M${x - 20} ${y + 44} l60 2`} stroke={L} strokeWidth={3} opacity={0.25} strokeLinecap="round" />)}
  <path d="M580 930 L580 340 Q580 30 960 30 Q1340 30 1340 340 L1340 930 Z" fill="#e2c48c" {...J} strokeWidth={7} />
  <path d="M620 930 L620 345 Q620 74 960 74 Q1300 74 1300 345 L1300 930 Z" fill="#c4e4ec" {...J} />
  <path d="M622 700 Q790 590 960 660 T1298 620 L1298 930 L622 930 Z" fill="#a9cf8c" {...J} strokeWidth={3.5} />
  <ellipse cx={960} cy={520} rx={320} ry={440} fill="#fffbe0" opacity={0.85 * k} filter="url(#bri2)" />
  {[-1, 1].map((l) => <g key={l} transform={`translate(${960 + l * 340} 0) scale(${-l * (1 - 0.72 * k)} 1)`}><path d={`M0 92 L344 92 Q${356 + 10 * s_(a * 2 + l)} 500 344 930 L0 930 Z`} fill="#c2654f" {...J} />{[86, 172, 258].map((x) => <path key={x} d={`M${x} 110 Q${x + 18} 520 ${x - 4} 912`} stroke="#8f4331" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>)}
  <path d="M590 92 L1330 92 L1330 120 L590 120 Z" fill="#d9a441" {...J} />
  <path d="M-200 926 L2120 920 L2120 1280 L-200 1280 Z" fill="#d9b07c" {...J} />
</g>;

/** chão de tapete visto de perto (pros detalhes) */
export const Tapete2: React.FC = () => <g><rect x={-300} y={-300} width={2520} height={1700} fill="#f3dfb6" />{[260, 1660].map((x) => <path key={x} d={`M${x - 130} -300 Q${x} 160 ${x - 90} 640 L${x + 90} 640 Q${x} 160 ${x + 130} -300 Z`} fill="#c2654f" {...J} />)}<path d="M-300 640 L2220 630 L2220 1400 L-300 1400 Z" fill="#d9b07c" {...J} /><path d="M20 760 L1900 750 L2060 1200 L-140 1200 Z" fill="#7f9fb0" {...J} /><path d="M80 796 L1842 786 L1960 1150 L-40 1150 Z" fill="none" stroke="#f3e0b0" strokeWidth={9} strokeDasharray="28 20" /></g>;

/** OS PÉS DE JESUS de perto: barra da túnica e dois pés descalços. Chão em (0,0); ~580 de largura */
export const Pes2: React.FC<{ brilho?: number }> = ({ brilho = 0 }) => <g>
  {[-120, 120].map((x) => <g key={x} transform={`translate(${x} 0)`}>
    <path d="M-48 -150 L-44 -66 L44 -66 L48 -150 Z" fill={PELE_J} {...J} />
    <path d="M-78 -18 Q-86 -74 -44 -88 Q0 -100 44 -88 Q86 -74 78 -18 Q74 8 48 6 Q34 20 18 9 Q2 22 -14 10 Q-30 22 -46 8 Q-74 14 -78 -18 Z" fill={PELE_J} {...J} strokeWidth={5.5} />
    <path d="M-46 8 Q-48 -10 -40 -18 M-14 10 Q-16 -12 -8 -20 M18 9 Q16 -12 24 -19 M48 6 Q46 -10 52 -16" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-40 -66 Q-30 -76 -12 -76" stroke="#fff" strokeWidth={8} opacity={0.4 + 0.6 * brilho} fill="none" strokeLinecap="round" /></g>)}
  <path d="M-210 -640 L210 -640 Q240 -360 282 -130 Q140 -96 0 -128 Q-140 -96 -282 -130 Q-240 -360 -210 -640 Z" fill="#fffaf0" {...J} strokeWidth={6} />
  <path d="M96 -640 L170 -640 L214 -236 L188 -206 L162 -232 Z" fill="#c2513a" {...J} />
  <path d="M-120 -560 Q-150 -350 -170 -140 M10 -520 Q-6 -320 4 -150 M130 -560 Q160 -350 176 -140" stroke={L} strokeWidth={4} opacity={0.3} fill="none" strokeLinecap="round" />
</g>;

/** MECHA de cabelo dela (em coordenadas de tela): d = caminho central */
export const Mecha2: React.FC<{ d: string; w?: number }> = ({ d, w = 62 }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={L} strokeWidth={w + 11} /><path d={d} stroke="#5a3420" strokeWidth={w} /><path d={d} stroke="#8a5a3a" strokeWidth={5} transform="translate(0 -13)" /><path d={d} stroke="#8a5a3a" strokeWidth={4} transform="translate(0 14)" /></g>;

/** BACIA de água de Simão, VAZIA, com toalha seca na borda. Base em (0,0), ~520 de largura */
export const Bacia2: React.FC = () => <g>
  <path d="M-250 -170 Q-230 -10 -130 0 L130 0 Q230 -10 250 -170 Z" fill="#d9a441" {...J} strokeWidth={6} />
  <ellipse cy={-170} rx={252} ry={58} fill="#f2c96a" {...J} strokeWidth={6} /><ellipse cy={-166} rx={214} ry={40} fill="#a9742f" {...J} />
  <path d="M-60 -168 l40 10 l26 -8 l34 14 M70 -178 l22 10" stroke="#6b4720" strokeWidth={4} fill="none" strokeLinecap="round" />
  <path d="M-200 -84 Q0 -48 200 -84" stroke="#fbe6b8" strokeWidth={10} fill="none" />
  <path d="M120 -196 Q180 -214 222 -196 L236 -58 Q196 -40 150 -54 Z" fill="#fffaf0" {...J} /><path d="M146 -90 L232 -94 M148 -70 L234 -74" stroke="#c2654f" strokeWidth={7} />
</g>;

/** JARRO vazio; (0,0) = onde as mãos seguram, `rot` vira */
export const Jarro2: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`scale(${s}) rotate(${rot})`}><path d="M-34 56 Q-64 4 -26 -34 L-30 -66 L30 -66 L26 -34 Q64 4 34 56 Z" fill="#cf8152" {...J} /><ellipse cy={-66} rx={30} ry={9} fill="#7a3f22" {...J} /><path d="M-46 4 Q0 22 46 4" stroke="#fbe6b8" strokeWidth={8} fill="none" /></g>;

/** NUVEM de pensamento; centro na origem, ~860x300 */
export const Nuvem2P: React.FC<{ linhas: string[]; tam?: number; s?: number }> = ({ linhas, tam = 98, s = 1 }) => s <= 0 ? null : <g transform={`scale(${s})`}>
  <path d="M-360 100 Q-460 80 -420 0 Q-450 -90 -340 -96 Q-310 -176 -190 -146 Q-110 -200 -10 -158 Q90 -204 190 -150 Q310 -176 340 -96 Q450 -90 420 0 Q460 80 360 100 Q330 170 210 140 Q120 190 20 146 Q-90 192 -190 142 Q-320 172 -360 100 Z" fill="#fffdf6" {...J} strokeWidth={9} />
  {linhas.map((t, i) => <text key={i} y={(i - (linhas.length - 1) / 2) * tam * 1.05 + tam * 0.34} fontFamily={FONTE.titulo} fontSize={tam} fill={i === linhas.length - 1 ? "#c8392b" : L} textAnchor="middle">{t}</text>)}
</g>;

/** ABANO de folha; (0,0) = a mão */
export const Abano2: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><path d="M0 8 L0 -60" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M0 8 L0 -60" stroke="#8a5631" strokeWidth={7} strokeLinecap="round" /><path d="M0 -56 Q-92 -80 -78 -170 Q0 -232 78 -170 Q92 -80 0 -56 Z" fill="#8fb36b" {...J} /><path d="M0 -60 L0 -190 M0 -74 L-54 -160 M0 -74 L54 -160" stroke="#5f8347" strokeWidth={5} strokeLinecap="round" /></g>;

/** LENCINHO; (0,0) = a mão */
export const Lenco2: React.FC = () => <g transform="rotate(8)"><path d="M-12 -12 L44 -26 L58 34 L30 24 L16 46 L2 22 L-22 30 Z" fill="#fffaf0" {...J} strokeWidth={3.5} /><path d="M-10 14 L40 0" stroke="#7fb3c8" strokeWidth={5} /></g>;

/** CARTÃO de papel pro antes/depois; centro na origem */
export const Cartao2: React.FC<{ titulo: string; cor: string; children?: React.ReactNode }> = ({ titulo, cor, children }) => <g filter="url(#t2)"><path d="M-370 -360 L366 -368 L374 356 L-364 364 Z" fill="#fffaf0" {...J} strokeWidth={9} /><path d="M-334 -232 L332 -238 L336 322 L-330 326 Z" fill={cor} {...J} /><text y={-266} fontFamily={FONTE.titulo} fontSize={92} fill="#c8392b" textAnchor="middle">{titulo}</text>{children}</g>;
