// Peças da PARTE 6 do ep. 37 (tanque de Betesda e o "quer ficar curado?" de hoje).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Betesda37 } from "./kit37";

const L = M.linha, s_ = Math.sin, c_ = Math.cos;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T: React.FC<{ x?: number; y?: number; tam: number; cor?: string; children: React.ReactNode }> = ({ x = 0, y = 0, tam, cor = L, children }) => <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor="middle">{children}</text>;

/** o tanque aproximado: o ponto (cx,cy) do cenário vai pra (tx,ty) da tela, com zoom z */
export const Tanque6: React.FC<{ a: number; z?: number; cx?: number; cy?: number; tx?: number; ty?: number; mexe?: number }> = ({ a, z = 1, cx = 960, cy = 540, tx = 960, ty = 540, mexe = 0 }) => <g transform={`translate(${tx} ${ty}) scale(${z}) translate(${-cx} ${-cy})`}><Betesda37 a={a} mexe={mexe} /></g>;

/** muletinha de madeira deitada/encostada (origem = pé, 230 de altura) */
export const Muleta6: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{[["M0 0 L0 -90 M-26 -220 L0 -90 L26 -220 M-20 -150 L20 -150"]].map(([d]) => <g key={d}><path d={d} fill="none" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d={d} fill="none" stroke="#b57a48" strokeWidth={13} strokeLinecap="round" /></g>)}<path d="M-46 -226 L46 -226" stroke={L} strokeWidth={32} strokeLinecap="round" /><path d="M-46 -226 L46 -226" stroke="#e9c58f" strokeWidth={22} strokeLinecap="round" /></g>;

/** respingo de água: bolas voando de (x,y) a partir do tempo t0, em ciclo se `ciclo` */
export const Respingo6: React.FC<{ a: number; t0: number; x: number; y: number; r?: number; n?: number; ciclo?: boolean }> = ({ a, t0, x, y, r = 220, n = 11, ciclo }) => { if (a < t0) return null; const u = ciclo ? ((a - t0) * 1.3) % 1 : (a - t0) / 0.8; if (u > 1) return null; return <g>{Array.from({ length: n }, (_, i) => { const g = Math.PI * (1.08 + (0.84 * i) / (n - 1)), d = r * (0.25 + 0.75 * u) * (i % 2 ? 1 : 0.72); return <circle key={i} cx={x + c_(g) * d * 1.2} cy={y + s_(g) * d + 180 * u * u} r={(i % 3 ? 17 : 26) * (1 - u * 0.55)} fill="#cfeaf3" {...J} />; })}</g>; };

/** frente da água (cobre quem mergulhou); topo em y */
export const Agua6: React.FC<{ a: number; x: number; y: number; w?: number; h?: number }> = ({ a, x, y, w = 560, h = 190 }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2} 0 ${`q${w / 16} ${-26} ${w / 8} 0 t${w / 8} 0 `.repeat(4)} Q${w / 2 + 70} ${h * 0.6} ${w / 2 - 40} ${h} L${-w / 2 + 40} ${h} Q${-w / 2 - 70} ${h * 0.6} ${-w / 2} 0 Z`} fill="#7fc3da" {...J} strokeWidth={5} />{[0, 1].map((i) => <path key={i} d={`M${-w * 0.3 + i * 40} ${50 + i * 55} q40 -16 80 0 t80 0 t80 0`} transform={`translate(${16 * s_(a * 5 + i)} 0)`} stroke="#d5eff6" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>;

/** medalha "1º" (origem = centro) */
export const Medalha6: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`rotate(${6 * s_(a * 4)}) scale(${s})`}>{[-1, 1].map((l) => <path key={l} d={`M${l * 20} 60 L${l * 96} 210 L${l * 52} 200 L${l * 30} 236 L${l * -6} 90 Z`} fill="#c8392b" {...J} />)}<circle r={122} fill="#f2c94c" {...J} strokeWidth={8} /><circle r={94} fill="#fbe07a" {...J} /><T y={46} tam={140}>1º</T></g>;

/** calendário de argolas com o número de anos (origem = centro, 560×540) */
export const Calendario6: React.FC<{ n: number; vira?: number }> = ({ n, vira = 0 }) => <g><path d="M-280 -250 L280 -258 L286 270 L-276 278 Z" fill="#fffaf0" {...J} strokeWidth={9} /><path d="M-280 -250 L280 -258 L282 -130 L-278 -122 Z" fill="#c8392b" {...J} strokeWidth={8} /><T y={-160} tam={86} cor="#fffaf0">ESPERANDO</T>{[-170, 0, 170].map((x) => <path key={x} d={`M${x} -290 L${x} -232`} stroke={L} strokeWidth={22} strokeLinecap="round" />)}<T y={130} tam={300}>{n}</T><T y={235} tam={96}>{n === 1 ? "ANO" : "ANOS"}</T>
  {vira > 0 && <g transform={`translate(${70 * (1 - vira)} ${60 - 420 * (1 - vira)}) rotate(${40 * (1 - vira)})`} opacity={vira}><path d="M230 100 L380 90 L390 250 L240 262 Z" fill="#fbf1d6" {...J} /><path d="M262 140 L360 134 M264 180 L362 174 M266 220 L330 216" stroke="#cbbd9d" strokeWidth={9} strokeLinecap="round" /></g>}</g>;

/** SACO pesado com etiqueta (origem = centro, ~380×400) */
export const Saco6: React.FC<{ txt: string; s?: number; cor?: string; rot?: number }> = ({ txt, s = 1, cor = "#a9845c", rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-60 -168 Q-90 -130 -130 -96 Q-220 0 -200 110 Q-180 196 0 196 Q180 196 200 110 Q220 0 130 -96 Q90 -130 60 -168 Q30 -150 0 -166 Q-30 -150 -60 -168 Z" fill={cor} {...J} strokeWidth={8} /><path d="M-60 -168 Q-96 -216 -46 -214 Q-20 -192 0 -222 Q24 -192 52 -216 Q96 -212 60 -168" fill={cor} {...J} strokeWidth={8} /><path d="M-70 -160 Q0 -140 70 -160" stroke="#6b4329" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-160 -30 L158 -38 L164 82 L-156 90 Z" fill="#fffaf0" {...J} strokeWidth={6} /><T y={56} tam={txt.length > 5 ? 88 : 112} cor="#c8392b">{txt}</T><path d="M-150 130 q30 20 60 12 M110 142 q26 -4 44 -22" stroke="#7a5c3c" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;

/** crachá "MEU JEITO" (origem = centro, 136×60; vai colado no peito, em coordenada da pessoa) */
export const Cracha6: React.FC<{ s?: number; rot?: number; escreve?: number }> = ({ s = 1, rot = -4, escreve = 1 }) => <g transform={`rotate(${rot}) scale(${s})`}><rect x={-68} y={-32} width={136} height={64} rx={10} fill="#fffaf0" stroke={L} strokeWidth={3.5} /><path d="M-68 -22 Q-68 -32 -58 -32 L58 -32 Q68 -32 68 -22 L68 -14 L-68 -14 Z" fill="#c8392b" stroke={L} strokeWidth={2.6} /><clipPath id={`cr6${Math.round(escreve * 100)}`}><rect x={-66} y={-14} width={132 * escreve} height={46} /></clipPath><g clipPath={`url(#cr6${Math.round(escreve * 100)})`}><T y={20} tam={29}>MEU JEITO</T></g></g>;

/** lápis grandão (origem = ponta) apontando pra baixo-direita */
export const Lapis6: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 0 L-24 -54 L24 -54 Z" fill="#f4d7a8" {...J} /><path d="M0 0 L-9 -21 L9 -21 Z" fill={L} /><path d="M-24 -54 L-24 -270 L24 -270 L24 -54 Z" fill="#f2c94c" {...J} /><path d="M-24 -270 L-24 -306 Q0 -322 24 -306 L24 -270 Z" fill="#f0a99a" {...J} /></g>;

/** folha comprida de desculpas: centro x, topo y; `k` 0..1 desenrola */
export const Lista6: React.FC<{ x: number; y: number; k: number; linhas: string[] }> = ({ x, y, k, linhas }) => { const h = 90 + (linhas.length * 112) * k; return <g transform={`translate(${x} ${y})`}><path d={`M-330 0 L330 -8 L336 ${h} L-324 ${h + 8} Z`} fill="#fffaf0" {...J} strokeWidth={7} />{linhas.map((t, i) => (i * 112 + 110 < h ? <g key={t}><circle cx={-276} cy={88 + i * 112} r={13} fill="#c8392b" {...J} strokeWidth={3} /><T x={24} y={112 + i * 112} tam={62}>{t}</T><path d={`M-290 ${140 + i * 112} L290 ${136 + i * 112}`} stroke="#d8c9a6" strokeWidth={5} /></g> : null))}<rect x={-352} y={-34} width={704} height={52} rx={26} fill="#e9c48c" {...J} strokeWidth={6} /><g transform={`translate(0 ${h})`}><rect x={-348} y={-20} width={696} height={58} rx={29} fill="#e9c48c" {...J} strokeWidth={6} /></g></g>; };

/** cartão da pergunta com duas caixinhas EM BRANCO (origem = centro, 660×720) */
export const Caixas6: React.FC<{ a: number; k: number }> = ({ a, k }) => <g><path d="M-330 -360 L328 -368 L336 362 L-322 368 Z" fill="#fffaf0" {...J} strokeWidth={9} /><T y={-228} tam={112} cor="#c8392b">ELE QUER?</T><path d="M-240 -188 L240 -194" stroke={L} strokeWidth={5} opacity={0.4} strokeLinecap="round" />{["SIM", "NÃO"].map((t, i) => { const y = -40 + i * 220, e = Math.max(0, Math.min(1, k * 2 - i)); return <g key={t} opacity={e}><rect x={-220} y={y - 76} width={150} height={150} rx={22} fill="#fbf1d6" {...J} strokeWidth={9} /><T x={110} y={y + 50} tam={140}>{t}</T></g>; })}<T x={-145} y={-4 + 6 * s_(a * 5)} tam={100} cor="#b9a98a">?</T></g>;

/** silhueta tracejada de "ninguém" (pés em 0, altura ~370) */
export const Ninguem6: React.FC<{ a: number }> = ({ a }) => <g fill="#fffaf0" fillOpacity={0.55} stroke={L} strokeWidth={5} strokeDasharray="18 16" strokeDashoffset={-a * 30} strokeLinejoin="round"><circle cy={-298} r={58} /><path d="M-30 -240 L30 -240 Q60 -230 58 -190 L76 -14 L-76 -14 L-58 -190 Q-60 -230 -30 -240 Z" /></g>;

/** moldura de lembrança (borda de papel rasgado em volta da tela) */
export const Lembranca6: React.FC = () => <g><path fillRule="evenodd" d="M-200 -200 L2120 -200 L2120 1280 L-200 1280 Z M52 60 Q200 34 420 52 Q700 30 960 48 Q1240 28 1500 54 Q1750 34 1868 58 Q1890 300 1866 540 Q1892 780 1864 1018 Q1650 1046 1420 1024 Q1180 1048 960 1028 Q700 1048 470 1026 Q240 1046 56 1020 Q30 780 54 540 Q28 290 52 60 Z" fill="#e8d3a6" stroke={L} strokeWidth={7} /></g>;

/** plaquinha num cabo (origem = ponto da mão) */
export const Plaquinha6: React.FC<{ txt: string; w?: number; alto?: number; tam?: number }> = ({ txt, w = 520, alto = 300, tam = 110 }) => <g><path d={`M0 40 L0 ${-alto}`} stroke={L} strokeWidth={26} strokeLinecap="round" /><path d={`M0 40 L0 ${-alto}`} stroke="#b57a48" strokeWidth={15} strokeLinecap="round" /><g transform={`translate(0 ${-alto - 80}) rotate(-3)`}><path d={`M${-w / 2} -100 L${w / 2} -108 L${w / 2 + 6} 96 L${-w / 2 + 4} 104 Z`} fill="#fffaf0" {...J} strokeWidth={9} /><T y={tam * 0.34} tam={tam} cor="#c8392b">{txt}</T></g></g>;
