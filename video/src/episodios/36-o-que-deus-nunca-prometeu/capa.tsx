// Capas do ep. 36: o navio fura o contrato "VIDA SEM PROBLEMA"; Paulo e a ovelhinha na proa.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov, Ps } from "./comum";
import { J27, OndaFrente36, PAULO34, Placa, Proa36 } from "./kit36";
export const Capa36: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => { const x = v ? 540 : 960, y = v ? 1230 : 800, s = v ? 0.86 : 0.95, k = v ? 1.02 : 1.2; return <CapaBase vertical={v} chao="#74b1c9">
  <g filter="url(#t2)"><g transform={`translate(${x} ${y - (v ? 60 : 250)}) scale(${v ? 0.94 : 1.5} ${v ? 1.42 : 1.05})`}><path d="M-520 -440 L516 -446 L524 430 L-514 438 Z" fill="#fffaf0" {...J27} strokeWidth={9} /><path d="M-410 -150 L-300 -240 L-190 -190 L-70 -270 L60 -210 L190 -262 L300 -190 L420 -160 L390 10 L450 130 L400 480 L-400 480 L-440 140 L-380 10 Z" fill="#74b1c9" {...J27} strokeWidth={8} /></g>
    <g transform={`translate(${x} ${y})`}><Ps id="cp" a={0} k={2} x={150 * k} y={350 * k} s={2.25 * k} {...PAULO34} expr="espanto" maoE={[-86, -128]} maoD={[86, -128]} /><Ov id="co" a={0} k={1} x={-205 * k} y={295 * k} s={2.45 * k} expr="surpresa" maoE={[-84, -196]} maoD={[84, -196]} /><Proa36 s={1.2 * k} /></g></g>
  <OndaFrente36 a={1} y={v ? 1700 : 1010} amp={56} />
  {v ? <Placa x={540} y={470} w={1010} rot={-1.6} linhas={[["4 COISAS QUE DEUS", 104], ["*NUNCA PROMETEU*", 142]]} /> : <Placa x={960} y={118} w={1780} rot={-1.2} linhas={[["4 COISAS QUE DEUS *NUNCA PROMETEU*", 104]]} />}{void s}</CapaBase>; };
