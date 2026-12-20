// Ep. 21 — peças compartilhadas: HUD (rastreador das 4 histórias) e tempos do rastreador.
// Rastreador: 4 cartinhas no alto à esquerda (x 70–620, y 250–420). Entra em H3 "quatro", some no CTA e em M1.
import React from "react";
import { Easing } from "remotion";
import { T, w, L, FONTE, pk } from "./comum";
import { DOURADO } from "./comum";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eo = (x: number) => Easing.out(Easing.back(2.2))(c01(x));

export const RASTRO = {
  aparece: w("H3", "quatro") - 0.05,
  /** quando cada cartinha acende (início do item) */
  ativa: [T.I1a, T.I2a, T.I3a, T.I4a],
  /** a 4ª cartinha revela "VOCÊ" (era "?") */
  revela: T.I4a + 0.2,
  some: T.M1 - 0.15,
};
export const ROTULO_RASTRO = ["JACÓ", "BALAÃO", "PEDRO", "VOCÊ"];
export const HUD_POS = { cartas: [[120, 318], [270, 318], [420, 318], [570, 318]] as [number, number][] };

/** HUD do rastreador. visivel=0 esconde (ex.: quando um letreiro ocupa o topo). Some sozinho no CTA e em M1. */
export const Hud21: React.FC<{ a: number; visivel?: number }> = ({ a, visivel = 1 }) => {
  const noCTA = a >= T.Q1 - 0.2 && a < T.I2a - 0.15;
  const v = Math.min(visivel, noCTA ? 0 : 1, 1 - c01((a - RASTRO.some) / 0.25));
  const ap = c01((a - RASTRO.aparece) / 0.35);
  if (v <= 0.001 || ap <= 0.001) return null;
  const atual = RASTRO.ativa.reduce((s, t, i) => (a >= t - 0.05 ? i : s), -1);
  return (
    <g opacity={v}>
      {[0, 1, 2, 3].map((i) => {
        const [x, y] = HUD_POS.cartas[i];
        const ativa = i === atual, passou = atual > i;
        const kAt = c01((a - RASTRO.ativa[i]) / 0.3);
        const pop = eo((a - RASTRO.aparece - i * 0.1) / 0.3);
        const s = pop * (ativa ? 1 + 0.2 * eo(kAt) : 1);
        const revela = i === 3 ? c01((a - RASTRO.revela) / 0.25) : 1;
        const fundo = ativa ? "#fff4d6" : passou ? "#efe6d4" : "#fbf6ea";
        const rot = [-4, 3, -2, 4][i];
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(s)})`}>
            {ativa && <rect x={-70} y={-70} width={140} height={140} rx={26} fill={DOURADO} opacity={0.35 + 0.1 * Math.sin(a * 4)} filter="url(#bri2)" />}
            <rect x={-56} y={-56} width={112} height={112} rx={18} fill={fundo} stroke={L} strokeWidth={6} />
            <rect x={-46} y={-46} width={92} height={92} rx={12} fill="none" stroke={ativa ? DOURADO : "#d8c7a4"} strokeWidth={4} />
            {/* asinha: o selo de cada história */}
            <path d="M-30 -22 q-14 -18 -6 -30 q10 8 18 22 q2 -16 14 -20 q4 14 -6 28 Z" transform="translate(30 0) scale(0.55)" fill={ativa ? "#f2c14e" : "#e6d6b4"} stroke={L} strokeWidth={4} opacity={0.9} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={ativa ? "#c8392b" : L} stroke="#fffaf0" strokeWidth={4} paintOrder="stroke">{i + 1}</text>
            <text x={0} y={100} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={i === 3 ? 30 : 26} fill="#ffffff" stroke={L} strokeWidth={8} paintOrder="stroke" letterSpacing={1}
              opacity={atual === -1 || ativa ? 1 : 0.82}>
              {i === 3 && revela < 1 ? "?" : ROTULO_RASTRO[i]}
            </text>
            {passou && (
              <g transform="translate(44 -44)">
                <circle r={18} fill="#3f7a3a" stroke={L} strokeWidth={3.4} />
                <path d="M-8 0 L-2 7 L9 -7" fill="none" stroke="#fffaf0" strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
export { pk };
