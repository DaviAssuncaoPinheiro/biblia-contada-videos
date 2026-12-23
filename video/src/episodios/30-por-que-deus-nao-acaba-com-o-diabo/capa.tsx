// Capas do ep. 30: o dedo de Deus a um palmo do diabinho encolhido, e a ovelhinha sem entender.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov } from "./comum";
import { Diabo26, MaoDeus30, Placa } from "./kit30";
const Cena: React.FC<{ v?: boolean }> = ({ v }) => <g filter="url(#t2)">
  <g transform={v ? "translate(650 1290)" : "translate(1120 640)"}><MaoDeus30 s={v ? 0.95 : 0.9} /></g>
  <Diabo26 x={v ? 650 : 1120} y={v ? 1830 : 1090} s={v ? 1.75 : 1.5} ss={[1.08, 0.9]} expr="medo" olho={[0, -16]} maoE={[-84, -300]} maoD={[84, -300]} suor />
  <Ov id="qo" a={0} k={1} x={v ? 235 : 480} y={v ? 1890 : 1310} s={v ? 2.2 : 2.6} expr="surpresa" vira={0.5} olho={[20, -10]} maoE={[-60, -96]} maoD={[40, -156]} /></g>;
export const Capa30: React.FC<{ vertical?: boolean }> = ({ vertical }) => <CapaBase vertical={vertical} ceu="#cfe6ec" raio="#e4f1ee" chao="#bcd08e"><Cena v={vertical} />{vertical ? <Placa x={540} y={520} w={1010} rot={-1.6} linhas={[["POR QUE DEUS NÃO", 112], ["*ACABA COM ELE?*", 128]]} /> : <Placa x={480} y={200} w={860} rot={-1.6} linhas={[["POR QUE DEUS NÃO", 100], ["*ACABA COM ELE?*", 112]]} />}</CapaBase>;
