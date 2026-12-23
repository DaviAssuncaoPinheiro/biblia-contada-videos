// Capas do ep. 29: a caixa "SUA PARTE" cai no colo do Rafa, e a ovelhinha aponta.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov } from "./comum";
import { Placa, Rafa, Sofa29 } from "./kit29";
import { Bloco } from "./planos1";
const Cena: React.FC<{ v?: boolean }> = ({ v }) => <g filter="url(#t2)">
  <g transform={v ? "translate(650 1800) scale(2.5)" : "translate(1040 1250) scale(2.5)"}><Sofa29 parte="tras" /><Rafa id="qr" a={0} x={0} y={-24} s={1} expr="espanto" olho={[-4, 12]} maoE={[-88, -160]} maoD={[88, -160]} /><Sofa29 parte="frente" pernas="#4f6f95" /></g>
  <g transform={v ? "translate(668 1540) rotate(2)" : "translate(1050 960) rotate(2)"}><Bloco /></g>
  <Ov id="qo" a={0} k={1} x={v ? 186 : 350} y={v ? 1890 : 1310} s={v ? 2.05 : 2.6} expr="firme" vira={0.5} olho={[20, -4]} maoE={[-62, -96]} maoD={v ? [92, -196] : [118, -178]} /></g>;
export const Capa29: React.FC<{ vertical?: boolean }> = ({ vertical }) => <CapaBase vertical={vertical} chao="#d9a566"><Cena v={vertical} />{vertical ? <Placa x={540} y={540} w={1010} rot={-1.6} linhas={[["4 COISAS QUE DEUS", 112], ["*NÃO FAZ POR VOCÊ*", 116]]} /> : <Placa x={960} y={150} w={1640} rot={-1.2} linhas={[["O QUE DEUS *NÃO FAZ POR VOCÊ*", 112]]} />}</CapaBase>;
