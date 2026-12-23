// Peças novas da PARTE 4 (a chance nova): folha borrada, prato vazio, flocos caindo, placas, pote com tampa, barraca, lixeira.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** dedos por cima do objeto segurado (coordenadas de tela) */
export const Dedos4: React.FC<{ pts: [number, number][]; s: number; cor?: string }> = ({ pts, s, cor = "#ecbd96" }) => <g>{pts.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={14 * s} ry={12 * s} fill={cor} stroke={L} strokeWidth={4 * s} />)}</g>;
/** casco da ovelha por cima do objeto (coordenadas de tela) */
export const Cascos4: React.FC<{ pts: [number, number][]; s: number }> = ({ pts, s }) => <g>{pts.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle r={13} fill={M.casco} {...J} strokeWidth={4} /><path d="M-6 -5 q5 -5 11 -3" stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" /></g>)}</g>;

/** FOLHA de papel ~520x390, centro na origem; `limpa` = branquinha com um sol */
export const Folha4: React.FC<{ limpa: boolean; a: number }> = ({ limpa, a }) => <g>
  <path d="M-260 -195 L256 -201 L262 192 L-256 198 Z" fill={limpa ? "#fffefa" : "#ece2c8"} {...J} strokeWidth={7} />
  {limpa ? <g><g transform={`rotate(${a * 20})`}>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -78 L0 -106" transform={`rotate(${i * 45})`} stroke="#e8ad35" strokeWidth={12} strokeLinecap="round" />)}</g><circle r={56} fill="#f6d365" {...J} /><path d="M-22 6 q22 22 44 0 M-22 -16 l0 2 M22 -16 l0 2" fill="none" {...J} strokeWidth={6} /></g>
    : <g fill="none" strokeLinecap="round" stroke="#6d6273"><path d="M-200 -120 q40 -50 70 0 t70 0 q30 -60 10 30 q-60 50 -90 -10 q80 -30 190 20 t150 -30" strokeWidth={13} opacity={0.8} /><path d="M-190 30 L120 -10 L-150 80 L180 50 L-90 130 L200 120" strokeWidth={10} opacity={0.65} /><g fill="#6d6273" stroke="none" opacity={0.6}><path d="M90 -110 q70 -30 80 30 q40 30 -20 50 q-30 40 -70 0 q-50 -10 -20 -40 q-6 -34 30 -40 Z" /><circle cx={-190} cy={140} r={28} /><circle cx={-140} cy={160} r={10} /><circle cx={210} cy={-20} r={14} /></g></g>}
</g>;
/** PRATO vazio, centro na origem, ~280x80 */
export const Prato4: React.FC = () => <g><ellipse cy={8} rx={140} ry={42} fill="#c9764a" {...J} strokeWidth={6} /><ellipse cy={-2} rx={140} ry={40} fill="#e39a6a" {...J} strokeWidth={6} /><ellipse cy={0} rx={96} ry={24} fill="#c9764a" {...J} /></g>;
/** floco grande de maná (pra segurar), r ~ 34 */
export const Floco4: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-34 4 Q-40 -22 -12 -22 Q0 -40 20 -24 Q44 -20 34 4 Q42 28 12 26 Q-4 40 -18 24 Q-42 26 -34 4 Z" fill="#fffdf4" {...J} /><path d="M-14 -6 q8 -10 20 -8" fill="none" stroke="#e8dcb8" strokeWidth={6} strokeLinecap="round" /></g>;
/** flocos caindo feito neve clara */
export const Queda4: React.FC<{ a: number; n?: number; de?: number; s?: number; x0?: number; larg?: number; alt?: number }> = ({ a, n = 40, de = 0, s = 1, x0 = 0, larg = 1920, alt = 1080 }) => <g>{Array.from({ length: n }, (_, i) => { const r = (k: number) => { const v = s_((i + 1) * 12.9898 * k + 4.1) * 43758.5453; return v - Math.floor(v); }; const t = a - de - r(3) * 0.5; const y = -60 + ((r(2) * alt * 0.6 + t * (260 + 180 * r(4))) % (alt + 60)); return t < 0 ? null : <g key={i} transform={`translate(${x0 + r(1) * larg + 24 * s_(a * 2 + i)} ${y}) rotate(${a * 40 + i * 50}) scale(${s * (0.4 + 0.45 * r(5))})`}><Floco4 /></g>; })}</g>;
/** PLACA num cabo; (0,0) = onde a mão segura o cabo, tábua em cima */
export const Plaquinha4: React.FC<{ linhas: [string, number][]; w?: number; h?: number }> = ({ linhas, w = 420, h = 230 }) => { let y = -130 - h; return <g><path d="M-13 60 L-11 -140 L11 -140 L13 60 Z" fill="#a86b3c" {...J} /><path d={`M${-w / 2} ${-130 - h} L${w / 2} ${-138 - h} L${w / 2 + 6} -130 L${-w / 2 + 4} -124 Z`} fill="#f3dca6" {...J} strokeWidth={7} />{linhas.map(([t, tam], i) => { y += tam * 1.02; return <text key={i} y={y + (h - linhas.reduce((z, l) => z + l[1] * 1.02, 0)) / 2 - 8} fontFamily={FONTE.titulo} fontSize={tam} fill={i ? "#c8392b" : L} textAnchor="middle">{t}</text>; })}</g>; };
/** POTE de barro com tampa; base em (0,0), ~230x250. `sobe` levanta a tampa; `bichos` 0..1 espiam; `etq` etiqueta */
export const Pote4: React.FC<{ sobe?: number; bichos?: number; a?: number; etq?: string; semTampa?: boolean }> = ({ sobe = 0, bichos = 0, a = 0, etq, semTampa }) => <g>
  <ellipse cy={-236} rx={92} ry={22} fill="#8a5a3a" {...J} />
  {bichos > 0 && [[-44, -250], [14, -264], [56, -246]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 40 * (1 - bichos) + 6 * s_(a * 6 + i * 2)})`}><path d="M-17 26 Q-22 -18 0 -24 Q22 -18 17 26 Z" fill="#cfe39a" {...J} strokeWidth={3} /><circle cx={-6} cy={-5} r={3.6} fill={L} /><circle cx={7} cy={-5} r={3.6} fill={L} /><path d="M-6 5 q6 7 13 0" fill="none" {...J} strokeWidth={2.6} /></g>)}
  <path d="M-86 -236 Q-130 -120 -84 -4 L84 -4 Q130 -120 86 -236 Q0 -206 -86 -236 Z" fill="#c9764a" {...J} /><path d="M-96 -180 Q-104 -120 -84 -60" fill="none" stroke="#e39a6a" strokeWidth={14} strokeLinecap="round" />
  {!semTampa && <g transform={`translate(0 ${-236 - sobe}) rotate(${-sobe * 0.09})`}><path d="M-100 6 Q-90 -44 0 -46 Q90 -44 100 6 Q0 28 -100 6 Z" fill="#a85c38" {...J} /><ellipse cy={-52} rx={26} ry={17} fill="#8a5a3a" {...J} /></g>}
  {etq && <g transform="translate(0 -100) rotate(-5)"><rect x={-88} y={-36} width={176} height={72} rx={8} fill="#fffaf0" {...J} /><text y={20} fontFamily={FONTE.titulo} fontSize={56} fill="#c8392b" textAnchor="middle">{etq}</text></g>}
</g>;
/** ondas de cheiro verde subindo */
export const Cheiro4: React.FC<{ a: number; xs: number[]; y: number; s?: number }> = ({ a, xs, y, s = 1 }) => <g>{xs.map((x, i) => <path key={i} transform={`translate(${x} ${y - ((a * 60 + i * 37) % 70)}) scale(${s})`} d={`M0 0 q${30 * s_(a * 3 + i)} -48 0 -96 t0 -96`} stroke="#8fb84a" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.8} />)}</g>;
/** PREGADOR de roupa (no nariz), centro na origem */
export const Pregador4: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s}) rotate(-12)`}><path d="M-13 -6 L-6 -46 L4 -44 L0 -4 Z M13 -6 L18 -46 L8 -47 L0 -4 Z" fill="#e7b96a" {...J} strokeWidth={3.4} /><path d="M-15 -8 L0 -12 L15 -8 L11 10 L0 2 L-11 10 Z" fill="#d9a04f" {...J} strokeWidth={3.4} /><circle cy={-20} r={5} fill="#c3ced3" {...J} strokeWidth={2} /></g>;
/** LIXEIRA; base em (0,0), ~300x340. parte "frente" por cima do que entra */
export const Lixeira4: React.FC<{ abre?: number }> = ({ abre = 1 }) => <g><g transform={`translate(-140 -330) rotate(${-78 * abre})`}><path d="M-6 0 L292 0 Q280 -40 146 -44 Q10 -40 -6 0 Z" fill="#5f9fb0" {...J} strokeWidth={6} /></g><path d="M-140 -326 L140 -326 L112 0 L-112 0 Z" fill="#7cb6c4" {...J} strokeWidth={6} /><path d="M-70 -290 L-58 -34 M0 -290 L0 -34 M70 -290 L58 -34" stroke={L} strokeWidth={5} opacity={0.4} strokeLinecap="round" /></g>;
/** etiqueta HOJE pendurada no cesto */
export const Hoje4: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s}) rotate(-4)`}><rect x={-98} y={-42} width={196} height={84} rx={10} fill="#fffaf0" {...J} strokeWidth={5} /><text y={26} fontFamily={FONTE.titulo} fontSize={76} fill="#c8392b" textAnchor="middle">HOJE</text></g>;
