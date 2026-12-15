// CENA 1 — provisória (será substituída pelo animador da cena). Contrato: recebe `a` = tempo GLOBAL do vídeo (s)
// e devolve um <g> que desenha o quadro inteiro 1920x1080 (cenário + personagens + FX + câmera própria).
import React from "react";
import { C, FONTE } from "../../base";
export const Cena1: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect width={1920} height={1080} fill={["#f7a1ad", "#ffd2d7", "#f6b3cf", "#a6f23a", "#e8707e", "#7fd8f5", "#ffc93c", "#ffcfa8"][1 - 1]} />
    <text x={960} y={540} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={120} fill={C.linha}>CENA 1 · {a.toFixed(1)}s</text>
  </g>
);
