// Capas do ep. 34: na porta do céu, a ovelhinha com a mala que não fecha (casa, carro e dinheiro saindo).
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov } from "./comum";
import { Carro34, Casa34, ChaoNuvem, Dinheiro34, Mala34, Placa, PortaCeu, Rafa } from "./kit34";
export const Capa34: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => <CapaBase vertical={v} chao="#fffdf6">
  <g filter="url(#t2)"><g transform={v ? "translate(540 1330)" : "translate(960 900)"}><PortaCeu s={v ? 1.5 : 1.35} a={0} abre={1} /></g></g><g transform={v ? "translate(-420 0)" : ""}><ChaoNuvem y={v ? 1330 : 880} a={0} /></g>{v && <rect y={1430} width={1080} height={500} fill="#fffdf6" />}
  <g filter="url(#t2)"><Rafa id="cr" a={0} x={v ? 850 : 1580} y={v ? 1690 : 1290} s={v ? 2.2 : 2.6} expr="espanto" vira={-0.4} maoE={[-80, -170]} maoD={[80, -170]} />
    <g transform={v ? "translate(560 1840) scale(1.5)" : "translate(1010 1130) scale(1.72)"}><Mala34 aberta={0.96} adesivo="CÉU"><g transform="translate(0 66)"><g transform="translate(120 0) rotate(13)"><Dinheiro34 s={0.95} /></g><g transform="translate(-104 -4) rotate(-10)"><Casa34 s={0.92} /></g><g transform="translate(24 -74) rotate(7)"><Carro34 s={0.62} /></g></g></Mala34></g>
    <Ov id="co" a={0} k={1} x={v ? 220 : 400} y={v ? 1850 : 1270} s={v ? 1.9 : 2.5} expr="surpresa" vira={0.4} olho={[18, -8]} maoE={[-74, -190]} maoD={[120, -190]} /></g>
  {v ? <Placa x={540} y={480} w={1010} rot={-1.6} linhas={[["4 COISAS QUE", 128], ["VOCÊ *LEVA PRO CÉU*", 106]]} /> : <Placa x={960} y={126} w={1640} rot={-1.2} linhas={[["4 COISAS QUE VOCÊ *LEVA PRO CÉU*", 108]]} />}</CapaBase>;
