// Capas do ep. 32: o trono vazio na luz, Jesus de pé fora dele e a ovelhinha espantada apontando.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov, Ps } from "./comum";
import { ChaoNuvem, JESUS2, Placa, Trono32 } from "./kit32";
export const Capa32: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => <CapaBase vertical={v} chao="#fffdf6">
  <ChaoNuvem y={v ? 1560 : 930} />
  <g filter="url(#t2)"><g transform={v ? "translate(540 1530) scale(1.02)" : "translate(980 1010) scale(0.98)"}><Trono32 parte="fundo" /><Trono32 parte="frente" /></g>
    <Ps id="qj" a={0} k={1} x={v ? 770 : 1450} y={v ? 1800 : 1300} s={v ? 2.5 : 2.75} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-112, -196]} maoD={[70, -138]} />
    <Ov id="qo" a={0} k={1} x={v ? 270 : 430} y={v ? 1820 : 1250} s={v ? 1.95 : 2.55} expr="surpresa" vira={0.5} olho={[20, -12]} maoE={[-74, -180]} maoD={[112, -190]} /></g>
  {v ? <Placa x={540} y={520} w={1000} rot={-1.6} linhas={[["O QUE JESUS TÁ", 128], ["FAZENDO *AGORA?*", 128]]} /> : <Placa x={960} y={126} w={1700} rot={-1.2} linhas={[["O QUE JESUS TÁ FAZENDO *AGORA?*", 112]]} />}</CapaBase>;
