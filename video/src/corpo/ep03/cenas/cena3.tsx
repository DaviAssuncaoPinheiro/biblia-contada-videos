// PROVISÓRIO — substituído pelo animador da cena 3.
import React from "react";
import { CENAS } from "../roteiro";
export const Cena3: React.FC<{ a: number }> = ({ a }) => (
  <g><rect width={1920} height={1080} fill="#f3d6d0" /><text x={960} y={540} fontSize={80} textAnchor="middle" fill="#2a1420">CENA 3 · {(a - CENAS.c3[0]).toFixed(1)}</text></g>
);
