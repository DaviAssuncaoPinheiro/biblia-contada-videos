// Peças da PARTE 2 (item 1, SEUS DIAS): quadradinhos de dia, página-cena, casa de Jessé, janela, chifre de óleo, retrato, balão feio.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** um dia: folhinha com sol; `aceso` 0..1 fica dourado. Centro na origem, ~110×124 */
export const Dia: React.FC<{ aceso?: number; s?: number; rot?: number }> = ({ aceso = 0, s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {aceso > 0.05 && <circle r={96} fill="#ffe27a" opacity={0.85 * aceso} filter="url(#bri2)" />}
  <rect x={-54} y={-60} width={108} height={120} rx={12} fill={aceso > 0.5 ? "#fff1b0" : "#eaf4f6"} {...J} />
  <path d="M-54 -32 L-54 -48 Q-54 -60 -42 -60 L42 -60 Q54 -60 54 -48 L54 -32 Z" fill={aceso > 0.5 ? "#e0a53a" : "#4f7fae"} {...J} />
  <circle cx={0} cy={6} r={17} fill={aceso > 0.5 ? "#f6c945" : "#fffaf0"} stroke={L} strokeWidth={3.5} />
  <path d="M-30 40 q15 -8 30 0 t30 0" fill="none" stroke="#a48d6f" strokeWidth={5} strokeLinecap="round" />
</g>;
/** grade de dias pra dentro de uma página do livro (origem = centro da página). `n` = quantos acesos (fracionário) */
export const Dias: React.FC<{ cols?: number; lins?: number; n?: number; de?: number }> = ({ cols = 3, lins = 3, n = 0, de = 0 }) => <g>{Array.from({ length: cols * lins }, (_, i) => <g key={i} transform={`translate(${((i % cols) - (cols - 1) / 2) * 134} ${(Math.floor(i / cols) - (lins - 1) / 2) * 156})`}><Dia aceso={Math.max(0, Math.min(1, n - de - i))} /></g>)}</g>;

/** página do livro azul ocupando a tela (a "cena" é desenhada por cima) */
export const PaginaAzul: React.FC<{ cor?: string }> = ({ cor = "#fdf8ea" }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#4f7fae" />
  <path d="M70 46 Q500 16 960 52 Q1420 16 1850 46 L1862 1130 L58 1130 Z" fill="#ead9b4" {...J} strokeWidth={7} />
  <path d="M100 66 Q520 40 960 74 Q1400 40 1820 66 L1830 1130 L90 1130 Z" fill={cor} {...J} />
  <path d="M960 74 L960 1130" stroke="#d9c49a" strokeWidth={16} opacity={0.55} />
</g>;
/** folha virando por cima (0..1) da direita pra esquerda */
export const Vira: React.FC<{ k: number }> = ({ k }) => { if (k <= 0 || k >= 1) return null; const x = 2000 - 2200 * k; return <g><path d={`M${x} -60 Q${x + 230} 500 ${x + 40} 1140 L${x + 420} 1140 Q${x + 560} 500 ${x + 300} -60 Z`} fill="#fffdf6" {...J} strokeWidth={6} /><path d={`M${x + 300} -60 Q${x + 560} 500 ${x + 420} 1140`} fill="none" stroke="#d9c49a" strokeWidth={26} opacity={0.6} /></g>; };

/** sala da casa: parede quente, chão de tábuas a partir de `chao` */
export const Sala: React.FC<{ chao?: number; cor?: string; cor2?: string; potes?: boolean }> = ({ chao = 860, cor = "#f6dfae", cor2 = "#efd29a", potes = true }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill={cor} />
  {[[120, 90], [600, 300], [1500, 120], [1760, 520], [320, 620], [1100, 440], [860, 160]].map(([x, y]) => <path key={x} d={`M${x} ${y} h90 M${x + 30} ${y + 34} h90`} stroke={cor2} strokeWidth={12} strokeLinecap="round" />)}
  <path d="M-200 110 L2120 100 L2120 150 L-200 160 Z" fill="#c98f5a" {...J} />
  <rect x={-200} y={chao} width={2320} height={500} fill="#d9a566" /><path d={`M-200 ${chao} L2120 ${chao} M-200 ${chao + 90} L2120 ${chao + 90}`} stroke={L} strokeWidth={5} opacity={0.7} />
  {[150, 620, 1090, 1560].map((x) => <path key={x} d={`M${x} ${chao} L${x - 40} ${chao + 90} M${x + 210} ${chao + 90} L${x + 150} ${chao + 340}`} stroke={L} strokeWidth={3} opacity={0.4} />)}
  {potes && [[90, chao + 20, 1], [1840, chao + 16, 0.85]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-30 -150 L30 -150 L24 -124 C90 -96 90 -10 40 0 L-40 0 C-90 -10 -90 -96 -24 -124 Z" fill="#c4713d" {...J} strokeWidth={5} /><path d="M-66 -70 q66 26 132 0" fill="none" stroke="#f2c063" strokeWidth={10} /></g>)}
</g>;
/** moldura de janela (o lado de fora é desenhado por children, recortado) — x,y = canto, w×h */
export const Janela: React.FC<{ id: string; x: number; y: number; w: number; h: number; children?: React.ReactNode }> = ({ id, x, y, w, h, children }) => <g>
  <rect x={x - 30} y={y - 30} width={w + 60} height={h + 60} rx={14} fill="#a8693c" {...J} strokeWidth={6} />
  <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
  <rect x={x} y={y} width={w} height={h} fill="#bfe3ef" />
  <g clipPath={`url(#${id})`}>{children}</g>
  <rect x={x} y={y} width={w} height={h} fill="none" stroke={L} strokeWidth={6} />
  <path d={`M${x - 56} ${y + h + 30} L${x + w + 56} ${y + h + 30} L${x + w + 44} ${y + h + 70} L${x - 44} ${y + h + 70} Z`} fill="#c98f5a" {...J} strokeWidth={6} />
</g>;
/** chifre de óleo: a BOCA na origem, o corpo sobe pra direita (~230) */
export const Chifre: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-24 14 C40 -20 120 -90 200 -190 C216 -120 160 -20 24 44 Z" fill="#f1dfb2" {...J} strokeWidth={6} />
  <path d="M60 -30 q22 14 32 40 M110 -74 q22 10 34 32" fill="none" stroke="#c98f2f" strokeWidth={12} strokeLinecap="round" />
  <ellipse cx={0} cy={29} rx={15} ry={34} transform="rotate(-58 0 29)" fill="#edbd4f" {...J} />
</g>;
/** gota de suor */
export const Suor: React.FC<{ a: number; x: number; y: number; f?: number; l?: number }> = ({ a, x, y, f = 0, l = 1 }) => { const u = (a * 1.5 + f) % 1; return <path transform={`translate(${x + l * 70 * u} ${y - 50 * u + 120 * u * u}) rotate(${-l * 30 * (1 - u)})`} d="M0 -22 q18 26 0 40 q-18 -14 0 -40 Z" fill="#a9d6ea" stroke={L} strokeWidth={4} strokeLinejoin="round" opacity={1 - u * u * u} />; };
/** folha de árvore (presa no cabelo) */
export const FolhaCab: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 0 C10 -26 40 -32 56 -26 C50 -6 28 10 0 0 Z" fill="#7ba35a" {...J} strokeWidth={3.5} /><path d="M2 0 L44 -20" stroke={L} strokeWidth={2.5} /></g>;
/** coroa solta */
export const Coroa: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-60 30 L-72 -40 L-34 -10 L0 -58 L34 -10 L72 -40 L60 30 Z" fill="#f6c945" {...J} strokeWidth={6} /><circle cy={6} r={11} fill="#c8392b" stroke={L} strokeWidth={3} /></g>;
/** nota musical */
export const Nota: React.FC<{ a: number; x: number; y: number; f?: number }> = ({ a, x, y, f = 0 }) => { const u = (a * 0.6 + f) % 1; return <g transform={`translate(${x + 60 * s_(u * 7 + f * 9)} ${y - 260 * u}) scale(${0.8 + 0.5 * u})`} opacity={1 - u * u * u}><path d="M10 0 L10 -74 Q44 -62 42 -36" fill="none" stroke={L} strokeWidth={10} strokeLinecap="round" /><ellipse cx={-8} cy={2} rx={21} ry={15} fill="#c8392b" stroke={L} strokeWidth={5} /></g>; };
/** balão FEIO (espinhoso, cinza-roxo). Centro na origem, ~w×h */
export const BalaoFeio: React.FC<{ w: number; h: number; linhas: [string, number][]; ponta?: [number, number]; a: number }> = ({ w, h, linhas, ponta, a }) => {
  const n = 26, pts = Array.from({ length: n }, (_, i) => { const g = (i / n) * Math.PI * 2, r = i % 2 ? 0.9 : 1.13 + 0.035 * s_(a * 14 + i); return `${(Math.cos(g) * w * r) / 2},${(Math.sin(g) * h * r) / 2}`; }).join(" ");
  const alt = linhas.reduce((t, l) => t + l[1] * 1.02, 0); let y = -alt / 2;
  return <g>
    {ponta && <path d={`M-60 ${h * 0.3} L${ponta[0]} ${ponta[1]} L60 ${h * 0.3} Z`} fill="#b9aec4" {...J} strokeWidth={8} />}
    <polygon points={pts} fill="#b9aec4" {...J} strokeWidth={9} />
    <ellipse rx={w * 0.4} ry={h * 0.4} fill="#d8d0df" />
    {linhas.map(([t, tam], i) => { y += tam * 1.02; return <TextoDestaque key={i} txt={t} x={0} y={y - tam * 0.18} tam={tam} />; })}
  </g>;
};
/** número de contagem numa bolinha */
export const Num: React.FC<{ n: number | string; s?: number }> = ({ n, s = 1 }) => s <= 0 ? null : <g transform={`scale(${s})`}><circle r={58} fill="#fffaf0" {...J} strokeWidth={7} /><text y={30} fontFamily={FONTE.titulo} fontSize={86} fill={COR.verm} textAnchor="middle">{n}</text></g>;
