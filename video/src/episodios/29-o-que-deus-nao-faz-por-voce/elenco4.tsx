// Ep. 29 — PARTE 4: peças próprias (pedra, porta de casa, povo de Betânia, ataduras de Lázaro, desenhos das três pedras).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;

/** pedra redonda grande; origem = centro. `rot` gira os riscos; children = desenho que gira junto */
export const Rocha: React.FC<{ r?: number; rot?: number; children?: React.ReactNode }> = ({ r = 220, rot = 0, children }) => <g>
  <ellipse cy={r * 0.98} rx={r * 0.95} ry={r * 0.13} fill={L} opacity={0.16} />
  <g transform={`rotate(${rot}) scale(${r / 220})`}>
    <path d="M-214 -40 C-206 -150 -110 -222 6 -220 C130 -218 218 -124 220 0 C222 124 128 218 0 220 C-132 222 -224 126 -214 -40 Z" fill="#c3ae88" {...J} strokeWidth={8} />
    <path d="M-160 -96 C-120 -160 -40 -188 30 -182" stroke="#dfd0ad" strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d="M-150 60 q36 -28 72 -4 M60 140 q40 16 80 -14 M-60 160 q20 14 50 6 M130 -90 l22 34 M-170 -30 l40 8" stroke={L} strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />
    {children}
  </g>
</g>;

/** porta de casa de hoje, base y=0, ~360×640 */
export const PortaCasa: React.FC = () => <g>
  <path d="M-200 0 L-200 -770 L200 -770 L200 0 Z" fill="#fffaf0" {...J} strokeWidth={8} />
  <path d="M-166 0 L-166 -736 L166 -736 L166 0 Z" fill="#8fb36a" {...J} strokeWidth={6} />
  {[-670, -320].map((y) => <path key={y} d={`M-112 ${y} L112 ${y} L112 ${y + 190} L-112 ${y + 190} Z`} fill="#7f9c5c" {...J} />)}
  <circle cx={120} cy={-330} r={22} fill="#f6c945" {...J} />
</g>;

export const POVO: Pre[] = [
  { tunica: "#c99a5c", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#3a2618", barba: "cheia", pele: PELE.morena, larg: 1.08 },
  { mulher: true, tunica: "#9d82b5", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#7d5f96", cabelo: "#3f2718", pele: PELE.media },
  { tunica: "#7f9a8a", faixa: "#775638", cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "curta", barbaCor: "#2f2018", pele: PELE.escura },
  { tunica: "#d9bd8a", faixa: "#b47543", cabeca: "touca", barba: "longa", barbaCor: "#e3ddd0", pele: PELE.media },
];
/** Lázaro enfaixado: corpo branco + <Ataduras/> na frente */
export const MUMIA: Pre = { tunica: "#f4ecd8", faixa: null, cabeloTipo: "nenhum", barba: "nenhuma", pele: PELE.media };
/** `solta` 0..1: as faixas vão caindo (de baixo pra cima) */
export const Ataduras: React.FC<{ solta?: number; a?: number }> = ({ solta = 0, a = 0 }) => {
  const faixa = (d: string, i: number) => <g key={i}><path d={d} fill="none" stroke={L} strokeWidth={24} strokeLinecap="round" /><path d={d} fill="none" stroke={i % 2 ? "#fffaf0" : "#e9dfc4"} strokeWidth={17} strokeLinecap="round" /></g>;
  const corpo = [[-46, 62], [-78, 64], [-112, 54], [-146, 48], [-180, 50], [-214, 52]];
  return <g>
    {corpo.map(([y, w], i) => solta < (i + 1) / 7 && faixa(`M${-w} ${y + (i % 2 ? -8 : 8)} Q0 ${y + (i % 2 ? 16 : -2)} ${w} ${y + (i % 2 ? 6 : -10)}`, i))}
    {solta < 0.92 && <g><path d="M-55 -312 C-60 -352 -32 -368 0 -368 C32 -368 60 -352 55 -312 C32 -336 -30 -330 -55 -312 Z" fill="#f4ecd8" {...J} /><path d="M-44 -346 Q0 -336 48 -340" stroke={L} strokeWidth={3.4} fill="none" opacity={0.6} />{faixa("M-48 -262 Q0 -238 50 -266", 1)}</g>}
    {solta < 0.98 && <path d={`M58 -112 q${34 + 8 * s_(a * 8)} 14 ${30 + 10 * s_(a * 7)} 56 q-4 26 ${18 + 8 * s_(a * 9)} 40`} fill="none" stroke="#f4ecd8" strokeWidth={15} strokeLinecap="round" />}
  </g>;
};

/** desenhos colados nas pedras da mão do Rafa (origem = centro da pedra de r=220) */
export const Curriculo: React.FC = () => <g transform="rotate(-4)"><path d="M-104 -134 L74 -134 L108 -100 L108 138 L-104 138 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M74 -134 L74 -100 L108 -100 Z" fill="#e9dcbc" {...J} /><rect x={-80} y={-108} width={64} height={70} fill="#a9d6ea" {...J} /><circle cx={-48} cy={-84} r={15} fill="#ecbd96" stroke={L} strokeWidth={4} /><path d="M-70 -40 Q-48 -74 -26 -40 Z" fill="#e58a45" stroke={L} strokeWidth={4} /><path d="M4 -90 L76 -90 M4 -60 L60 -60" stroke={L} strokeWidth={9} strokeLinecap="round" /><text y={24} fontFamily={FONTE.titulo} fontSize={62} fill="#c8392b" textAnchor="middle">CV</text><path d="M-76 60 L78 60 M-76 88 L60 88 M-76 114 L72 114" stroke={L} strokeWidth={8} opacity={0.5} strokeLinecap="round" /></g>;
export const Esteto: React.FC = () => <g fill="none" strokeLinecap="round">
  {[[L, 30], ["#4b8391", 17]].map(([c, w]) => <g key={w} stroke={c as string} strokeWidth={w as number}><path d="M-92 -130 C-104 -20 -70 30 -20 30 C30 30 64 -20 52 -130" /><path d="M-20 30 C-20 110 30 140 72 118 C110 98 108 62 104 42" /></g>)}
  <circle cx={-92} cy={-134} r={17} fill="#fffaf0" stroke={L} strokeWidth={6} /><circle cx={52} cy={-134} r={17} fill="#fffaf0" stroke={L} strokeWidth={6} />
  <circle cx={104} cy={24} r={42} fill="#d9d6d0" stroke={L} strokeWidth={8} /><circle cx={104} cy={24} r={18} fill="#d8392b" stroke={L} strokeWidth={5} />
</g>;
export const Tenis: React.FC = () => <g transform="rotate(-10) scale(1.1)"><path d="M-136 40 L-132 -54 Q-96 -80 -70 -48 Q-44 -26 -12 -52 L36 -8 Q70 14 116 20 Q146 28 142 58 L-136 58 Z" fill="#e2705a" {...J} strokeWidth={7} /><path d="M-140 56 L144 56 Q148 96 112 96 L-118 96 Q-144 92 -140 56 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M92 20 Q76 40 84 56" stroke={L} strokeWidth={5} fill="none" />{[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 30} ${-28 + i * 18} l-22 22`} stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" />)}<path d="M-112 8 L-36 30" stroke="#f6c945" strokeWidth={16} strokeLinecap="round" /></g>;
