// Ep. 18 — personagem-fio: a "Ovelha de terno" (o espectador). Padrão-ouro do episódio: Ovelha2 + paletó azul-marinho,
// camisa, gravata vermelha, crachá "VOCÊ" e (opcional) Bíblia grande debaixo do braço. Pés na origem, altura ≈ 300.
// `terno` 0..1 = quanto do paletó está no corpo (0 = sem paletó, só a camisa/gravata some junto) — no item 4 e no final ela está sem terno.
import React from "react";
import { Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Fio } from "../../estilo/v2/base";
import { FONTE } from "../../estilo/tintaPapel";

const L = "#3b2416";
export const TERNO = { pano: "#2f3f63", panoS: "#24304d", camisa: "#fbf6ea", gravata: "#c8392b", gravataS: "#9e2a20", cracha: "#fffdf6", ouro: "#e9b949" } as const;

/** Bíblia grande, capa marrom com cruz dourada (de pé, centro na origem). w ≈ 70, h ≈ 90. */
export const BibliaTerno: React.FC<{ ab?: number }> = ({ ab = 0 }) => (
  <g>
    <rect x={-36} y={-46} width={72} height={92} rx={6} fill="#6e3b22" stroke={L} strokeWidth={4} />
    <rect x={30} y={-42} width={8} height={84} rx={3} fill="#f4e6c6" stroke={L} strokeWidth={2.6} />
    <path d="M0 -26 L0 20 M-14 -10 L14 -10" stroke={TERNO.ouro} strokeWidth={6} strokeLinecap="round" />
    {ab > 0 && <path d="M-36 -46 L-36 46" stroke={TERNO.ouro} strokeWidth={3} opacity={ab} />}
  </g>
);

/** frente do paletó (vai em objPeito da Ovelha2, por cima da lã e da faixa) */
export const PeitoTerno: React.FC<{ terno?: number; cracha?: boolean; sentada?: boolean }> = ({ terno = 1, cracha = true, sentada }) => {
  const oy = sentada ? 18 : 0;
  return (
    <g transform={`translate(0 ${oy})`}>
      {terno > 0.02 && <g opacity={Math.min(1, terno * 1.6)}>
      {/* camisa (V do colarinho) */}
      <path d="M-30 -136 L0 -96 L30 -136 L26 -60 L-26 -60 Z" fill={TERNO.camisa} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {/* gravata */}
      <path d="M-8 -126 L8 -126 L5 -116 L-5 -116 Z" fill={TERNO.gravataS} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-5 -116 L5 -116 L11 -74 L0 -62 L-11 -74 Z" fill={TERNO.gravata} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      </g>}
      {terno > 0 && (
        <g opacity={Math.min(1, terno * 1.6)} transform={`translate(0 ${(1 - terno) * 40})`}>
          {[-1, 1].map((l) => (
            <g key={l} transform={`scale(${l} 1)`}>
              {/* metade do paletó */}
              <path d="M-26 -140 C-50 -138 -68 -126 -74 -100 C-80 -72 -76 -46 -66 -30 C-50 -24 -24 -24 -4 -28 L-4 -60 L-30 -100 Z" fill={TERNO.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
              <path d="M-66 -30 C-50 -24 -24 -24 -4 -28 L-4 -40 C-24 -36 -50 -36 -70 -44 Z" fill={TERNO.panoS} opacity={0.7} />
              {/* lapela */}
              <path d="M-26 -140 L-40 -112 L-30 -104 L-38 -96 L-8 -62 L-30 -100 Z" fill={TERNO.panoS} stroke={L} strokeWidth={3} strokeLinejoin="round" />
              <Fio d="M-60 -78 q8 -6 18 -2" sw={2.4} op={0.45} cor="#9fb0d6" />
            </g>
          ))}
          {/* botões */}
          <circle cx={0} cy={-50} r={3.6} fill={TERNO.ouro} stroke={L} strokeWidth={2} />
        </g>
      )}
      {cracha && (
        <g transform="translate(-30 -98) rotate(-5) scale(0.8)">
          <rect x={-28} y={-16} width={56} height={32} rx={5} fill={TERNO.cracha} stroke={L} strokeWidth={3} />
          <rect x={-28} y={-16} width={56} height={9} rx={4} fill={TERNO.gravata} />
          <text x={0} y={12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={19} fill={L}>VOCÊ</text>
        </g>
      )}
    </g>
  );
};

export type OvelhaTernoProps = Ovelha2Props & { terno?: number; cracha?: boolean; biblia?: boolean };
/** Ovelha de terno. `biblia` = Bíblia debaixo do braço esquerdo (o braço esquerdo fica colado no corpo). */
export const OvelhaTerno: React.FC<OvelhaTernoProps> = ({ terno = 1, cracha = true, biblia, maoE, objE, objPeito, ...p }) => (
  <Ovelha2
    {...p}
    maoE={biblia ? [-84, -70] : maoE}
    objE={biblia ? <g transform="translate(-6 -8) rotate(-10) scale(0.66)"><BibliaTerno /></g> : objE}
    objPeito={<>{objPeito}<PeitoTerno terno={terno} cracha={cracha} sentada={p.sentada} /></>}
  />
);
