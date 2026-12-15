// Legenda-guia do ep. 01 (provisória: troca pela Legenda de fx.tsx quando estiver pronta).
import React from "react";
import { C, FONTE } from "../base";
import { FALAS } from "./roteiro";
export const LegendaEp: React.FC<{ a: number }> = ({ a }) => {
  const f = FALAS.find((x) => a >= x.de && a <= x.ate + 0.25);
  if (!f) return null;
  return <text x={960} y={920} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={52} fill="#fff" stroke={C.linha} strokeWidth={12} paintOrder="stroke">{f.texto}</text>;
};
