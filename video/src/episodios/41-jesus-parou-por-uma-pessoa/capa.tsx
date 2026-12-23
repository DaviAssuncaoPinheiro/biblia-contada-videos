// Capas do ep. 41: a maca descendo pelo teto, Jesus olhando, a ovelhinha com barro na cabeça.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ps } from "./comum";
import { JESUS2, Maca41, PARADO41, Placa } from "./kit41";
import { OvBarro } from "./planos1";
export const Capa41: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => <CapaBase vertical={v} chao="#ecd3a0">
  <g filter="url(#t2)"><g transform={v ? "translate(700 985) scale(1.1)" : "translate(1260 700) scale(1.36)"}><Maca41 id="cp" cordas={v ? 500 : 400}><Ps id="ch" a={0.7} x={-80} y={158} s={1.35} {...PARADO41} expr="espanto" vira={-0.4} olho={[-16, 6]} maoE={[-104, -262]} maoD={[60, -200]} /></Maca41></g>
    <Ps id="cj" a={0.7} k={2} x={v ? 320 : 500} y={v ? 1740 : 1440} s={v ? 2.35 : 2.85} {...JESUS2} expr="sorri" vira={0.45} olho={[20, -10]} incl={3} maoE={[-46, -110]} maoD={[126, -236]} /><OvBarro id="co" a={0} k={1} x={v ? 780 : 1260} y={v ? 1690 : 1075} s={v ? 1.6 : 1.2} expr="surpresa" vira={-0.1} olho={[0, -26]} maoE={[-100, -190]} maoD={[100, -190]} /></g>
  {v ? <Placa x={540} y={430} w={1010} rot={-1.6} linhas={[["JESUS PAROU TUDO", 114], ["*POR UMA PESSOA*", 130]]} /> : <Placa x={960} y={118} w={1720} rot={-1.2} linhas={[["JESUS PAROU TUDO *POR UMA PESSOA*", 108]]} />}</CapaBase>;
