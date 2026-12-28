// Capas do ep. 44: a mesma cena do quadro 0 (ovelha de peito tatuado "MÃE", dedão apontando) com o título gigante. Tudo cabe no corte 3:4 da grade.
import React from "react";
import { COR } from "../../estilo/tintaPapel";
import { CapaBase } from "../../estilo/v2/capaBase";
import { G, OvTatu, Placa } from "./kit44";
const a = 0.6;
const Dedo: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <G x={x} y={y} s={s} r={r}><path d="M-1200 -120 L-250 -72 L-246 74 L-1200 150 Z" fill="#6f93bf" stroke={COR.tinta} strokeWidth={9} strokeLinejoin="round" /><path d="M-250 -54 L-120 -66 C-84 -70 -60 -58 -48 -40 L70 -34 C98 -32 98 8 70 10 L-10 14 C-4 30 -10 44 -28 46 C-30 62 -48 72 -70 70 L-250 60 Z" fill="#e8b992" stroke={COR.tinta} strokeWidth={9} strokeLinejoin="round" /><path d="M-10 14 L-70 18 M-28 46 L-80 46" stroke={COR.tinta} strokeWidth={6} fill="none" strokeLinecap="round" /></G>;
export const Capa44Img: React.FC<{ vertical?: boolean }> = ({ vertical }) => vertical
  ? <CapaBase vertical ceu="#d8f0f2" raio="#bfe3ee"><g filter="url(#t2)"><OvTatu id="cv44" a={a} k={1} x={600} y={1800} s={3.3} expr="surpresa" olho={[-14, 6]} maoE={[-74, -96]} maoD={[74, -96]} /><Dedo x={345} y={1570} s={0.92} r={-3} /></g><Placa x={540} y={535} w={930} rot={-2} linhas={[["TATUAGEM", 214], ["É *PECADO?*", 200]]} /></CapaBase>
  : <CapaBase ceu="#d8f0f2" raio="#bfe3ee"><g filter="url(#t2)"><OvTatu id="ch44" a={a} k={1} x={1390} y={1190} s={3.3} expr="surpresa" olho={[-14, 6]} maoE={[-74, -96]} maoD={[74, -96]} /><Dedo x={1040} y={950} s={1.05} r={-3} /></g><Placa x={560} y={400} w={980} rot={-3} linhas={[["TATUAGEM", 226], ["É *PECADO?*", 210]]} /></CapaBase>;
