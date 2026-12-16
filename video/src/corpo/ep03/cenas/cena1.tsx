// PROVISÓRIO — substituído pelo animador da cena 1.
import React from "react";
import { CENAS } from "../roteiro";
export const Cena1: React.FC<{ a: number }> = ({ a }) => (
  <g><rect width={1920} height={1080} fill="#f3d6d0" /><text x={960} y={540} fontSize={80} textAnchor="middle" fill="#2a1420">CENA 1 · {(a - CENAS.c1[0]).toFixed(1)}</text></g>
);
