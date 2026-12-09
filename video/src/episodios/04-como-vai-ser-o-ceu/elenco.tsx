// Folha de elenco do ep. 4 (teste visual de poses/expressões).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, PapelPorCima, TintaDefs } from "../../estilo/tintaPapel";
import { DISCIPULO, ELIAS, JESUS, JOAO, Lobo, MOISES, Ovelha, Pessoa } from "../../estilo/personagens";

export const Elenco4: React.FC = () => (
  <AbsoluteFill style={{ background: COR.papel }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <TintaDefs ferver={false} />
      <g filter="url(#tinta)">
        <g transform="translate(150 470) scale(0.9)"><Ovelha id="o1" expr="feliz" cajado /></g>
        <g transform="translate(400 470) scale(0.9)"><Ovelha id="o2" expr="surpresa" maoE={[-112, -200]} maoD={[112, -200]} reacao /></g>
        <g transform="translate(650 470) scale(0.9)"><Ovelha id="o3" expr="tedio" roupa="tunica" /></g>
        <g transform="translate(900 470) scale(0.9)"><Ovelha id="o4" expr="nervosa" suor maoE={[-60, -150]} maoD={[60, -150]} /></g>
        <g transform="translate(1150 470) scale(0.9)"><Ovelha id="o5" expr="chora" lagrima={0.5} /></g>
        <g transform="translate(1400 470) scale(0.9)"><Ovelha id="o6" expr="ri" maoE={[-130, -150]} maoD={[130, -150]} /></g>
        <g transform="translate(1650 470) scale(0.9)"><Ovelha id="o7" expr="sem-graca" maoD={[20, -140]} velha /></g>
        <g transform="translate(150 1040) scale(1)"><Pessoa id="p1" {...JESUS} maoD={[200, -330]} dedoD expr="fala" /></g>
        <g transform="translate(480 1040) scale(1)"><Pessoa id="p2" {...JESUS} maoE={[-110, -200]} maoD={[110, -200]} marcas expr="sorriso" /></g>
        <g transform="translate(760 1040) scale(1)"><Pessoa id="p3" {...MOISES} expr="triste" /></g>
        <g transform="translate(1000 1040) scale(1)"><Pessoa id="p4" {...JOAO} expr="calmo" /></g>
        <g transform="translate(1230 1040) scale(1)"><Pessoa id="p5" {...ELIAS} expr="surpresa" /></g>
        <g transform="translate(1450 1040) scale(1)"><Pessoa id="p6" {...DISCIPULO(0)} expr="medo" /></g>
        <g transform="translate(1700 1040) scale(1)"><Lobo expr="amigo" /></g>
      </g>
      <PapelPorCima />
    </svg>
  </AbsoluteFill>
);
