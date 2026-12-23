// Ep. 35 — peças da PARTE 4 (item 2, NOJO): o homem com as faixas de pano, mãos em detalhe, elmo do soldado, casa do servo e risquinhos.
import React from "react";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { c01, Ps } from "./comum";
import { Bandagem35, CURADO35, LEPROSO35 } from "./kit35";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type G = Omit<React.ComponentProps<typeof Ps>, "frente">;

/** o homem da lepra: <Ps> + faixas. `peito={false}` deixa só a da testa (quando as mãos cruzam o peito) */
export const Lep4: React.FC<G & { peito?: boolean }> = ({ peito = true, ...p }) => (
  <Ps {...LEPROSO35} {...p} frente={peito ? <Bandagem35 /> : <g><path d="M-62 -330 Q0 -358 62 -330 L63 -308 Q0 -336 -63 -308 Z" fill="#fbf2de" {...J} strokeWidth={4} /><path d="M-28 -341 L-20 -319 M22 -342 L16 -320" stroke="#cbbd9d" strokeWidth={3.5} strokeLinecap="round" /></g>} />
);
export const Curado4: React.FC<G> = (p) => <Ps {...CURADO35} {...p} />;

/** MÃO grande de perto: dedos pra ESQUERDA, manga saindo pra direita (longa, some fora do quadro). Origem = meio da palma. `faixa` = pano enrolado no pulso */
export const Mao4: React.FC<{ pele?: string; manga?: string; s?: number; rot?: number; esp?: boolean; faixa?: boolean }> = ({ pele = "#ecbd96", manga = "#fffaf0", s = 1, rot = 0, esp, faixa }) => {
  const dedo = (d: string, w: number, k: number) => <g key={k} fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={w + 11 / Math.max(1, s / 1.4)} /><path d={d} stroke={pele} strokeWidth={w} /></g>;
  return <g transform={`rotate(${rot}) scale(${esp ? -s : s} ${s})`}>
    {dedo("M-30 -40 Q-100 -52 -156 -46", 34, 0)}{dedo("M-36 -8 Q-110 -12 -176 -4", 35, 1)}{dedo("M-36 24 Q-104 28 -164 36", 34, 2)}{dedo("M-28 50 Q-78 62 -124 70", 28, 3)}
    <path d="M66 -54 Q10 -70 -44 -58 Q-66 -20 -52 40 Q-38 70 4 66 L68 56 Z" fill={pele} {...J} />
    {dedo("M18 -44 Q-22 -94 -80 -94", 34, 4)}
    <path d="M-30 -10 Q-4 0 -6 34" fill="none" stroke={L} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
    <path d="M52 -66 L900 -108 L900 128 L52 70 Q40 0 52 -66 Z" fill={manga} {...J} />
    <path d="M96 -40 Q300 -20 520 -46 M110 40 Q280 30 460 66" fill="none" stroke={L} strokeWidth={3} opacity={0.3} strokeLinecap="round" />
    {faixa && <g><path d="M46 -68 L98 -72 L104 74 L48 72 Z" fill="#fbf2de" {...J} strokeWidth={4} /><path d="M58 -40 L94 -30 M60 10 L96 24" stroke="#cbbd9d" strokeWidth={4} strokeLinecap="round" /></g>}
  </g>;
};

/** ELMO de soldado romano (usar como `frente` do Pessoa2) */
export const Elmo4: React.FC = () => <g>
  <path d="M-34 -372 Q-30 -424 16 -420 Q58 -414 56 -372 Q14 -396 -34 -372 Z" fill="#c8392b" {...J} strokeWidth={4} />
  <path d="M-58 -316 C-64 -356 -36 -382 0 -382 C36 -382 64 -356 58 -316 C40 -332 -40 -332 -58 -316 Z" fill="#cfd4d8" {...J} strokeWidth={4} />
  <path d="M-58 -316 C-30 -334 30 -334 58 -316" fill="none" stroke="#edbd4f" strokeWidth={8} strokeLinecap="round" />
  {[-1, 1].map((l) => <path key={l} d={`M${l * 56} -318 Q${l * 62} -286 ${l * 46} -268 L${l * 42} -300 Z`} fill="#cfd4d8" {...J} strokeWidth={3.5} />)}
</g>;

/** CASA aberta (corte): paredes, telhado, cama. `dentro` = o servo, desenhado atrás da coberta. base y=0, centro x=0, ~620 x 520 */
export const Casa4: React.FC<{ dentro?: React.ReactNode; luz?: number }> = ({ dentro, luz = 0 }) => <g>
  <path d="M-290 0 L-290 -390 L290 -390 L290 0 Z" fill="#f6e3b2" {...J} strokeWidth={8} />
  <path d="M-340 -376 L0 -520 L340 -376 Z" fill="#c8674c" {...J} strokeWidth={8} />
  <path d="M-250 0 L-250 -350 L250 -350 L250 0 Z" fill="#fdeccb" {...J} strokeWidth={5} />
  <path d="M110 -310 L200 -310 L200 -220 L110 -220 Z M155 -310 L155 -220 M110 -265 L200 -265" fill="#bfe0ec" {...J} strokeWidth={5} />
  {luz > 0 && <circle cx={-40} cy={-170} r={240} fill="#ffe9a0" opacity={luz * 0.85} filter="url(#bri2)" />}
  <path d="M-236 0 L-236 -170 L-196 -170 L-196 0 Z" fill="#a86b3c" {...J} />
  <path d="M-200 -112 Q-150 -150 -90 -118 L-90 -76 L-200 -76 Z" fill="#fffaf0" {...J} />
  {/* corta o que ficaria abaixo da cama */}<clipPath id="c4cama"><rect x={-600} y={-900} width={1200} height={880} /></clipPath><g clipPath="url(#c4cama)">{dentro}</g>
  <path d="M-200 -82 Q-60 -104 80 -92 Q170 -84 214 -96 L218 -36 L-200 -36 Z" fill="#8fb0a6" {...J} />
  <path d="M-206 -38 L224 -38 L224 -10 L-206 -10 Z M-190 -10 L-190 0 M208 -10 L208 0" fill="#a86b3c" {...J} strokeWidth={6} />
</g>;

/** RISQUINHOS de contar dias: grupos de 4 + 1 atravessado. `n` = quantos traços já apareceram (cada grupo = 5) */
export const Riscos4: React.FC<{ n: number; cols?: number; grupos?: number }> = ({ n, cols = 4, grupos = 12 }) => <g stroke="#fff6e0" strokeWidth={13} strokeLinecap="round" fill="none">
  {Array.from({ length: grupos }, (_, g) => { const x = (g % cols) * 190, y = Math.floor(g / cols) * 160;
    return <g key={g}>{[0, 1, 2, 3, 4].map((i) => { const k = c01(n - (g * 5 + i)); if (k <= 0) return null;
      const d = i < 4 ? `M${x + i * 34} ${y + 2 * s_(g + i)} l${4 * s_(i * 3 + g)} ${100 * k}` : `M${x - 24} ${y + 82} l${152 * k} ${-64 * k}`;
      return <g key={i}><path d={d} stroke={L} strokeWidth={22} /><path d={d} /></g>; })}</g>; })}
</g>;
