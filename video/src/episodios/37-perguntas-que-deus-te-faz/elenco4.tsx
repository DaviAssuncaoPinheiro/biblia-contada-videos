// Ep. 37 — peças novas da PARTE 4 (Moisés e o cajado): Egito, Faraó, cobra pelo rabo, mão grande, objetos de hoje.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Raios27 } from "../27-nao-vai-existir-no-ceu/kit27";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** a LUZ (Deus é só luz) descendo do alto, sempre atrás dos personagens */
export const Luz4: React.FC<{ a: number; x: number; y: number; k?: number }> = ({ a, x, y, k = 1 }) => <g opacity={Math.max(0, Math.min(1, k))}><g transform={`translate(${x} ${y})`}><Raios27 a={a} r={1500} op={0.6} /><ellipse rx={520 + 30 * s_(a * 2.4)} ry={400 + 24 * s_(a * 2.4)} fill="#fff3bf" opacity={0.95} filter="url(#bri2)" /><circle r={120} fill="#fffdf2" filter="url(#bri2)" /></g></g>;

/** EGITO claro: pirâmides, palmeira e areia; chão em y≈800 */
export const Egito4: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#d5e9ec" /><circle cx={880} cy={400} r={80} fill="#f6d365" {...J} />
  {[[290, 780, 390, 470], [690, 760, 260, 300], [1860, 790, 420, 500]].map(([x, y, w, h], i) => <g key={i}><path d={`M${x - w} ${y} L${x} ${y - h} L${x + w} ${y} Z`} fill="#e9c778" {...J} strokeWidth={6} /><path d={`M${x} ${y - h} L${x + w} ${y} L${x + w * 0.3} ${y} Z`} fill="#d1a957" {...J} />{[0.25, 0.5, 0.75].map((u) => <path key={u} d={`M${x - w * u} ${y - h * (1 - u)} L${x + w * u * 0.55} ${y - h * (1 - u)}`} stroke="#b8924a" strokeWidth={4} fill="none" />)}</g>)}
  <path d="M-300 760 Q500 720 1100 770 T2300 750 L2300 1500 L-300 1500 Z" fill="#f1dcae" {...J} />
  {[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 520 + 12 * s_(a + i)} ${900 + (i % 2) * 80} q60 -22 120 0`} stroke="#cda868" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;

export const FARAO4: Partial<Pessoa2Props> = { tunica: "#fffaf0", faixa: "#f2c94c", cabeloTipo: "nenhum", barba: "nenhuma", pele: PELE.morena };
/** toucado listrado do Faraó (use `atras` e `frente` do Ps) */
export const NemesAtras4: React.FC = () => <g><path d="M-52 -356 Q0 -384 52 -356 L100 -236 L56 -214 L-56 -214 L-100 -236 Z" fill="#f2c94c" {...J} />{[-74, -54, 54, 74].map((x) => <path key={x} d={`M${x * 0.75} -322 L${x * 1.15} -228`} stroke="#3f6fa8" strokeWidth={9} />)}</g>;
export const NemesFrente4: React.FC = () => <g><path d="M-55 -316 Q-60 -372 0 -374 Q60 -372 55 -316 Q0 -340 -55 -316 Z" fill="#f2c94c" {...J} />{[-30, 0, 30].map((x) => <path key={x} d={`M${x} -370 L${x * 1.1} -334`} stroke="#3f6fa8" strokeWidth={9} />)}<circle cy={-340} r={9} fill="#e2574c" {...J} strokeWidth={3} /><path d="M-48 -236 Q0 -196 48 -236" fill="none" stroke="#3f6fa8" strokeWidth={15} /><path d="M-48 -236 Q0 -196 48 -236" fill="none" stroke="#f2c94c" strokeWidth={5} /></g>;
/** TRONO dourado. Origem = pé, desenhe antes do Faraó */
export const Trono4: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-128 40 L-122 -330 Q0 -470 122 -330 L128 40 Z" fill="#c8574a" {...J} strokeWidth={6} /><path d="M-100 40 L-96 -312 Q0 -420 96 -312 L100 40 Z" fill="none" stroke="#f2c94c" strokeWidth={14} />{[-1, 1].map((l) => <g key={l}><path d={`M${l * 110} 40 L${l * 112} -140 L${l * 170} -140 L${l * 168} 40 Z`} fill="#f2c94c" {...J} strokeWidth={5} /><circle cx={l * 141} cy={-160} r={28} fill="#f2c94c" {...J} strokeWidth={5} /></g>)}</g>;

/** cobra PENDURADA pelo rabo: origem = ponta do rabo (na mão), cabeça embaixo, ~260 de comprimento. Carinha sem graça */
export const CobraPendurada4: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => { const o = 18 * s_(a * 6), d = `M0 0 Q${34 + o} 56 0 112 Q${-34 - o} 168 ${o * 0.6} 214`; return <g transform={`scale(${s})`}><path d={d} fill="none" stroke={L} strokeWidth={34} strokeLinecap="round" /><path d={d} fill="none" stroke="#8cc276" strokeWidth={26} strokeLinecap="round" /><path d={d} fill="none" stroke="#6ea65a" strokeWidth={7} strokeDasharray="2 28" strokeLinecap="round" />
  <g transform={`translate(${o * 0.6} 240) rotate(${7 * s_(a * 5)})`}><ellipse rx={38} ry={34} fill="#8cc276" {...J} /><ellipse cx={-13} cy={2} rx={6} ry={8} fill={L} /><ellipse cx={13} cy={2} rx={6} ry={8} fill={L} /><circle cx={-25} cy={-12} r={7} fill="#f0a99a" opacity={0.7} /><circle cx={25} cy={-12} r={7} fill="#f0a99a" opacity={0.7} /><path d="M-9 -15 q9 -8 18 0" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /></g></g>; };

/** MÃO GRANDE segurando o cajado (detalhe): origem = meio do punho; manga sai pra direita */
export const MaoGrande4: React.FC = () => <g><path d="M60 -90 Q300 -130 900 -60 L900 330 Q340 190 60 100 Z" fill="#c9d3a0" {...J} strokeWidth={8} /><path d="M60 -96 Q110 0 60 108" fill="none" stroke="#8a5631" strokeWidth={30} strokeLinecap="round" /><path d="M-52 -92 Q30 -128 84 -84 Q112 0 76 96 Q20 128 -50 100 Z" fill="#ecbd96" {...J} strokeWidth={8} />{[-66, -20, 26, 72].map((y) => <rect key={y} x={-76} y={y - 23} width={112} height={45} rx={22} fill="#ecbd96" {...J} strokeWidth={7} />)}<path d="M50 -92 Q-6 -120 -36 -88 Q-20 -60 46 -52" fill="#ecbd96" {...J} strokeWidth={7} /></g>;

/** ETIQUETA pendurada por um barbante: origem = nó */
export const Tag4: React.FC<{ a: number; l1: string; l2: string }> = ({ a, l1, l2 }) => <g transform={`rotate(${7 * s_(a * 3)})`}><path d="M0 0 L0 80" stroke={L} strokeWidth={5} /><path d="M-190 108 L-40 76 L40 76 L190 108 L186 286 L-186 290 Z" fill="#fffaf0" {...J} strokeWidth={7} /><circle cy={102} r={12} fill="#d9b27a" {...J} /><text y={186} fontFamily={FONTE.titulo} fontSize={72} fill={L} textAnchor="middle">{l1}</text><text y={262} fontFamily={FONTE.titulo} fontSize={72} fill="#c8392b" textAnchor="middle">{l2}</text></g>;

/** CARTEIRA aberta e vazia (origem = centro, ~440 de largura) com uma traça saindo */
export const Carteira4: React.FC<{ a: number }> = ({ a }) => { const u = (a * 0.7) % 1; return <g><path d="M-220 -130 L0 -116 L220 -130 L226 130 L0 146 L-226 130 Z" fill="#a86b3c" {...J} strokeWidth={7} /><path d="M-196 -72 L-16 -60 L-14 112 L-198 100 Z M16 -60 L196 -72 L198 100 L14 112 Z" fill="#8a5631" {...J} /><path d="M-176 -30 L-34 -20 M34 -20 L176 -30" stroke="#d9a86a" strokeWidth={6} strokeDasharray="14 12" /><path d="M0 -116 L0 146" stroke={L} strokeWidth={5} />
  <g transform={`translate(${60 + 90 * u + 24 * s_(a * 9)} ${-130 - 170 * u})`} opacity={1 - u * 0.7}>{[-1, 1].map((l) => <ellipse key={l} cx={l * 20} cy={-4} rx={20} ry={12 + 5 * s_(a * 30)} fill="#e3d6bb" {...J} strokeWidth={3} />)}<ellipse rx={8} ry={17} fill="#8a7a5c" {...J} strokeWidth={3} /></g></g>; };

/** DIPLOMA em branco (origem = centro, ~420×300) */
export const Diploma4: React.FC = () => <g><path d="M-210 -150 L206 -156 L212 150 L-206 156 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M-184 -126 L180 -130 L186 126 L-180 130 Z" fill="none" stroke="#e0ab3d" strokeWidth={8} /><text y={-58} fontFamily={FONTE.titulo} fontSize={70} fill={L} textAnchor="middle">DIPLOMA</text><path d="M-120 4 L120 2 M-140 50 L140 48 M-100 94 L40 94" stroke="#c9b48c" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" /></g>;

/** PANELA grande com vapor (origem = meio da panela, ~260 de largura) */
export const Panela4: React.FC<{ a: number }> = ({ a }) => <g>{[0, 1, 2].map((i) => { const u = (a * 0.8 + i / 3) % 1; return <path key={i} d={`M${-70 + i * 70} ${-80 - 40 * u} q-18 -22 0 -40 q18 -20 0 -40`} fill="none" stroke="#fffdf6" strokeWidth={16} strokeLinecap="round" opacity={1 - u} />; })}{[-1, 1].map((l) => <path key={l} d={`M${l * 120} -46 q${l * 56} -6 ${l * 46} 36 q${-l * 12} 20 ${-l * 46} 8`} fill="none" stroke={L} strokeWidth={20} strokeLinecap="round" />)}<path d="M-132 -62 L132 -62 Q130 90 80 100 L-80 100 Q-130 90 -132 -62 Z" fill="#e2705a" {...J} strokeWidth={7} /><ellipse cy={-62} rx={140} ry={26} fill="#f2c063" {...J} strokeWidth={7} /><path d="M-98 -20 Q-96 40 -70 66" fill="none" stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" /></g>;

/** MICROFONE de mão: origem = mão, bola pra cima */
export const Micro4: React.FC = () => <g transform="rotate(-18)"><path d="M-9 34 L-13 -34 L13 -34 L9 34 Z" fill="#4a4458" {...J} /><circle cy={-52} r={25} fill="#b9c2cc" {...J} /><path d="M-18 -60 L18 -60 M-22 -50 L22 -50 M-18 -40 L18 -40" stroke="#7d8894" strokeWidth={3} /></g>;
/** nota musical */
export const Nota4: React.FC<{ cor: string }> = ({ cor }) => <g><ellipse cx={-16} cy={40} rx={26} ry={19} fill={cor} {...J} /><path d="M8 40 L8 -54 Q44 -44 44 -8" fill="none" stroke={L} strokeWidth={13} strokeLinecap="round" /></g>;

/** COPO de barro com água (origem = meio) */
export const Copo4: React.FC = () => <g><path d="M-22 -24 L22 -24 L15 26 L-15 26 Z" fill="#c9702f" {...J} strokeWidth={3.5} /><ellipse cy={-24} rx={22} ry={7} fill="#8ccbe0" {...J} strokeWidth={3} /></g>;

/** CARRO velho (origem = chão, meio; ~1300 de largura). `dentro` são os passageiros, vistos pelas janelas */
export const Carro4: React.FC<{ a: number; dentro?: React.ReactNode }> = ({ a, dentro }) => { const roda = (x: number) => <g transform={`translate(${x} -90)`}><circle r={104} fill="#4a4458" {...J} strokeWidth={7} /><g transform={`rotate(${a * 420})`}><circle r={52} fill="#d9d3c4" {...J} /><path d="M-48 0 L48 0 M0 -48 L0 48" stroke={L} strokeWidth={7} /></g></g>; return <g><g transform={`translate(0 ${6 * s_(a * 13)})`}>
  <path d="M-420 -330 Q-390 -660 -270 -680 L260 -690 Q380 -670 450 -330 Z" fill="#8fc0b6" {...J} strokeWidth={8} />
  <clipPath id="c4car"><path d="M-370 -360 Q-350 -630 -250 -640 L-30 -642 L-30 -360 Z M30 -360 L30 -642 L240 -646 Q340 -630 394 -360 Z" /></clipPath>
  <path d="M-370 -360 Q-350 -630 -250 -640 L-30 -642 L-30 -360 Z M30 -360 L30 -642 L240 -646 Q340 -630 394 -360 Z" fill="#e4f3f6" {...J} strokeWidth={7} />
  <g clipPath="url(#c4car)">{dentro}</g>
  <path d="M-640 -130 Q-660 -320 -520 -340 L-420 -350 L450 -350 L560 -330 Q660 -300 646 -130 Q600 -100 520 -110 L-520 -110 Q-610 -100 -640 -130 Z" fill="#8fc0b6" {...J} strokeWidth={8} />
  <path d="M0 -350 L0 -120 M-600 -240 L600 -240" stroke={L} strokeWidth={5} opacity={0.5} /><path d="M70 -290 L130 -290 M-90 -290 L-30 -290" stroke={L} strokeWidth={14} strokeLinecap="round" />
  <path d="M250 -230 l90 -10 l16 78 l-84 20 Z" fill="#e2b25a" {...J} />{[[268, -212], [330, -220], [280, -160], [342, -168]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill={L} />)}<circle cx={612} cy={-232} r={34} fill="#ffe08a" {...J} /></g>
  {roda(-390)}{roda(390)}</g>; };
