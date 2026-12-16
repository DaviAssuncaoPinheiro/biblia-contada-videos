// EP. 02 · CENA 4 — PROVISÓRIO (o animador substitui este arquivo inteiro).
import React from "react";
import { C, FONTE } from "../../base";
import { CENAS } from "../roteiro";
export const Cena4: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect width={1920} height={1080} fill={["#f6cde2", "#ffe6c2", "#e8707e", "#ffd5c8", "#e3a3c6", "#bfeee0", "#ffc93c"][4 - 1]} />
    <text x={960} y={480} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={140} fill={C.linha}>CENA 4</text>
    <text x={960} y={600} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={60} fill={C.linha}>{(a - CENAS.c4[0]).toFixed(1)} s</text>
  </g>
);
