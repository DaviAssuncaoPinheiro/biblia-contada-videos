// Capas do ep. 45: a cena do quadro 0 (a plaquinha partindo na cabeça da ovelha) com o título gigante. Tudo cabe no corte 3:4 da grade.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Estr45, Ov, Placa, Plaquinha45 } from "./capaPecas";
const a = 0.6;
const Cena: React.FC<{ id: string; x: number; y: number; s: number }> = ({ id, x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g filter="url(#t2)"><Ov id={`ov${id}`} a={a} k={1} x={0} y={380} s={3.3} expr="surpresa" olho={[-4, -22]} maoE={[-112, -196]} maoD={[112, -196]} /><Plaquinha45 id={`pl${id}`} x={4} y={-800} s={1.14} r={4} racha={0.85} cai={0.6} prego={false} /></g><Impacto a={0.1} de={0} x={0} y={-500} r={470} n={16} /><Estr45 a={a} pts={[[-430, -330, 0.8], [440, -300, 0.9], [-380, -40, 0.6], [420, 0, 0.6]]} c="#ffd93b" /></g>;
export const Capa45Img: React.FC<{ vertical?: boolean }> = ({ vertical }) => vertical
  ? <CapaBase vertical ceu="#fbe7bd" raio="#f4d79b"><Cena id="v" x={540} y={1510} s={0.9} /><Placa x={540} y={555} w={860} rot={-2} linhas={[["TEM CASA QUE", 146], ["DEUS *NÃO*", 166], ["*ABENÇOA*", 172]]} /></CapaBase>
  : <CapaBase ceu="#fbe7bd" raio="#f4d79b"><Cena id="h" x={1390} y={905} s={0.98} /><Placa x={490} y={500} w={840} rot={-3} linhas={[["TEM CASA", 214], ["QUE DEUS", 200], ["*NÃO* ABENÇOA", 158]]} /></CapaBase>;
