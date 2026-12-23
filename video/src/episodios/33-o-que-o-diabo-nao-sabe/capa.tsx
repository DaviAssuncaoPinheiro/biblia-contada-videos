// Capas do ep. 33: o Diabinho de olho gigante na lupa, a nuvem de pensamento trancada e a ovelhinha.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov } from "./comum";
import { Diabo26, Lupa26, Pensa33, Placa } from "./kit33";
import { OlhoLupa } from "./planos1";
export const Capa33: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => <CapaBase vertical={v} chao="#cfe0a6">
  <g filter="url(#t2)"><Diabo26 x={v ? 760 : 1420} y={v ? 1800 : 1230} s={v ? 2.35 : 2.6} expr="sonso" olho={[-8, 2]} maoE={[-96, -70]} maoD={[118, -96]} garraD />
    <g transform={v ? "translate(842 1346)" : "translate(1510 728)"}><Lupa26 s={v ? 1.18 : 1.3}><OlhoLupa a={0.4} /></Lupa26></g>
    <g transform={v ? "translate(330 960)" : "translate(700 470)"}><Pensa33 id="cp" s={v ? 0.82 : 0.8} ponta={v ? [-40, 380] : [-280, 260]} tranca={1} /></g>
    <Ov id="co" a={0} k={1} x={v ? 290 : 330} y={v ? 1820 : 1260} s={v ? 2.0 : 2.5} expr="surpresa" vira={0.4} olho={[20, -8]} maoE={[-74, -180]} maoD={[90, -186]} /></g>
  {v ? <Placa x={540} y={480} w={1010} rot={-1.6} linhas={[["O QUE O DIABO", 128], ["*NÃO SABE* DE VOCÊ", 112]]} /> : <Placa x={960} y={126} w={1760} rot={-1.2} linhas={[["O QUE O DIABO *NÃO SABE* DE VOCÊ", 112]]} />}</CapaBase>;
