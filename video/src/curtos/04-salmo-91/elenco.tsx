// Curto 04 — elenco novo: o TENTADOR (diabo, v2) e a GARRA com tesoura. Dono: módulo Templo.
// (stub provisório — o módulo Templo substitui o desenho mantendo os mesmos nomes e props)
import { React, L } from "./comum";
import type { Pt } from "./comum";

export type ExprT = "sorri" | "fala" | "bravo" | "recua";
/** O Tentador, pés na origem, altura ≈ 400 (um pouco mais alto que Pessoa2). `id` único por instância. */
export const Tentador2: React.FC<{ id: string; expr?: ExprT; maoE?: Pt; maoD?: Pt; vira?: number; piscar?: number; boca?: number; objD?: React.ReactNode; objE?: React.ReactNode }> = ({ expr = "sorri" }) => (
  <g>
    <path d="M-90 0 L-60 -300 Q0 -420 60 -300 L90 0 Z" fill="#4a3466" stroke={L} strokeWidth={4} />
    <circle cy={-300} r={60} fill="#b9aac8" stroke={L} strokeWidth={4} />
    <text y={-290} textAnchor="middle" fontSize={20}>{expr}</text>
  </g>
);
/** Garra do Tentador segurando uma tesoura. Origem = ponto de corte (vértice das lâminas); lâminas apontam pra +x; braço vem de -x. abre 0..1 = tesoura aberta. */
export const Garra: React.FC<{ abre?: number }> = ({ abre = 0.5 }) => (
  <g>
    <path d={`M0 0 L120 ${-30 * abre} M0 0 L120 ${30 * abre}`} stroke={L} strokeWidth={8} />
    <path d="M0 0 L-260 80" stroke="#4a3466" strokeWidth={60} strokeLinecap="round" />
  </g>
);
