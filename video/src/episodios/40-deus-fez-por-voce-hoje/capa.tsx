// Capas do ep. 40: a Bia no celular, Jesus segurando a pedra gigante por trás, a ovelhinha espantada.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov, Ps } from "./comum";
import { JESUS2, Pedrao40, Placa } from "./kit40";
import { BiaFone40 } from "./planos1";
export const Capa40: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => { return <CapaBase vertical={v} chao="#ecd3a0">
  <g filter="url(#t2)"><Ps id="cj" a={0.8} k={2} x={v ? 730 : 1250} y={v ? 1610 : 1530} s={v ? 2 : 2.35} {...JESUS2} expr="calmo" vira={-0.15} maoE={[-118, -396]} maoD={[118, -396]} /><g transform={`translate(${v ? 590 : 1110} ${v ? 640 : 330})`}><Pedrao40 s={v ? 1.02 : 1.15} rot={-2} /></g>
    <BiaFone40 id="cb" a={0.8} x={v ? 400 : 850} y={v ? 1690 : 1540} s={v ? 2.15 : 2.5} expr="calmo" vira={0.05} incl={2} olho={[2, 16]} /><Ov id="co" a={0} k={1} x={v ? 170 : 370} y={v ? 1700 : 1060} s={v ? 1.3 : 1.85} expr="surpresa" vira={0.35} olho={[16, -24]} maoE={[-100, -190]} maoD={[100, -190]} /></g>
  {v ? <Placa x={540} y={430} w={1010} rot={-1.6} linhas={[["DEUS FEZ ISSO HOJE", 104], ["*E VOCÊ NEM VIU*", 138]]} /> : <Placa x={960} y={118} w={1720} rot={-1.2} linhas={[["DEUS FEZ ISSO HOJE. *E VOCÊ NEM VIU*", 104]]} />}</CapaBase>; };
