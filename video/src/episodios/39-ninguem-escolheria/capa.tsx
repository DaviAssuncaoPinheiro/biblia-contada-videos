// Capas do ep. 39: a luz caindo no menino esquecido, os irmãos "perfeitos" de cara feia dos lados, a ovelhinha espantada.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov, Ps } from "./comum";
import { DAVI31, IRMAOS39, Placa } from "./kit39";
export const Capa39: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => { const x = v ? 540 : 960, y = v ? 1690 : 1240, d = v ? 350 : 600, k = v ? 0.86 : 1; return <CapaBase vertical={v} chao="#e2cf98">
  <path d={`M${x - 170} ${v ? 560 : 160} L${x + 170} ${v ? 560 : 160} L${x + 440 * k} ${y + 200} L${x - 440 * k} ${y + 200} Z`} fill="#fff3a8" opacity={0.75} />
  <g filter="url(#t2)"><Ps id="cq0" a={0.7} k={0} x={x - d} y={y - 30} s={2.45 * k} {...IRMAOS39[0]} expr="firme" vira={0.45} olho={[20, 4]} maoE={[-46, -110]} maoD={[46, -110]} /><Ps id="cq1" a={0} k={1} x={x + d} y={y - 30} s={2.45 * k} {...IRMAOS39[2]} expr="firme" vira={-0.45} olho={[-20, 4]} maoE={[-46, -110]} maoD={[46, -110]} />
    <Ps id="cqd" a={0} k={2} x={x} y={y + 90} s={2.7 * k} {...DAVI31} expr="espanto" maoE={[-34, -176]} maoD={[34, -176]} /><g fill="#8a5a3a" opacity={0.75} transform={`translate(${x} ${y + 90}) scale(${2.7 * k})`}><path d="M-44 -276 q8 -6 16 1 q-7 7 -16 -1 Z" /><path d="M28 -282 q7 -5 13 2 q-6 6 -13 -2 Z" /></g><Ov id="cqo" a={0} k={1} x={v ? x + 258 : x + 330} y={v ? y + 95 : 1085} s={v ? 1.38 : 1.55} expr="surpresa" vira={-0.4} olho={[-18, -12]} maoE={[-104, -180]} maoD={[70, -170]} /></g>
  {v ? <Placa x={540} y={500} w={1010} rot={-1.6} linhas={[["DEUS ESCOLHEU", 134], ["*QUEM?!*", 236]]} /> : <Placa x={960} y={128} w={1560} rot={-1.2} linhas={[["DEUS ESCOLHEU *QUEM?!*", 150]]} />}</CapaBase>; };
