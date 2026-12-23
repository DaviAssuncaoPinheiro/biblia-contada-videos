// Capas do ep. 35: Jesus rasga a placa FECHADO; a ovelhinha com a senha 9.999.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov, Ps } from "./comum";
import { J27, JESUS2, Placa, Rasga35, Senha35 } from "./kit35";
export const Capa35: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => { const x = v ? 600 : 1130, y = v ? 1240 : 850, s = v ? 0.86 : 1.02; return <CapaBase vertical={v} chao="#f6e3b2">
  <ellipse cx={x} cy={y - 260} rx={v ? 520 : 760} ry={v ? 560 : 520} fill="#fff6cf" opacity={0.9} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="cj" a={0} k={2} x={x} y={y + 610 * s} s={3.35 * s} {...JESUS2} expr="firme" maoE={[-128, -176]} maoD={[128, -176]} />
    <g transform={`translate(${x} ${y + 20})`}><Rasga35 id="cr" rasga={0.55} s={s} /></g>{[-1, 1].map((l) => <g key={l} transform={`translate(${x + l * 470 * s} ${y + 20 + l * 12}) scale(${l * 1.4 * s} ${1.4 * s})`}><path d="M-30 -34 Q-4 -46 22 -32 Q34 0 22 34 Q-4 46 -30 34 Q-44 24 -30 14 Q-46 6 -32 -4 Q-46 -16 -30 -34 Z" fill="#e0a77b" {...J27} /></g>)}
    <Ov id="co" a={0} k={1} x={v ? 270 : 300} y={v ? 1760 : 1200} s={v ? 1.75 : 2.35} expr="surpresa" vira={0.4} olho={[18, -8]} maoE={[-64, -110]} maoD={[108, -186]} /><g transform={v ? "translate(470 1390)" : "translate(566 712)"}><Senha35 s={v ? 0.62 : 0.8} rot={6} /></g></g>
  {v ? <Placa x={540} y={470} w={1010} rot={-1.6} linhas={[["4 COISAS QUE JESUS", 100], ["*NUNCA FEZ*", 176]]} /> : <Placa x={960} y={122} w={1640} rot={-1.2} linhas={[["4 COISAS QUE JESUS *NUNCA FEZ*", 108]]} />}</CapaBase>; };
