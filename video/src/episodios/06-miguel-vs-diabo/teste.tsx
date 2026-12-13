import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Pessoa, Ovelha } from "../../estilo/personagens";
import { Sombra } from "../05-teste-dinamica/elenco";
import { Miguel, Dragao, Principe, DANIEL, LINHO, CintoOuro, Placar, ListaNomes, CalendarioDias, Ampulheta, Tumulo, Pa, Carne, Taca, Lupa, CartaoBatalha } from "./elenco";
export const Elenco6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs />
        {f === 0 && <g filter="url(#tinta)">
          <g transform="translate(300 900)"><Miguel expr="firme" /></g>
          <g transform="translate(800 900) scale(0.8)"><Miguel expr="grita" espRot={-60} espBrilho={1} maoD={[130, -260]} maoE={[-140, -280]} luzMao={1} bat={20} /></g>
          <g transform="translate(1450 1000) scale(0.75)"><Dragao boca={0.6} /></g>
        </g>}
        {f === 1 && <g filter="url(#tinta)">
          <g transform="translate(250 900)"><Principe expr="esforco" maoE={[-150, -150]} maoD={[150, -150]} /></g>
          <g transform="translate(650 900)"><Pessoa id="d" {...DANIEL} maoE={[-30, -170]} maoD={[30, -170]} expr="olhos-fechados" /></g>
          <g transform="translate(1000 900)"><Pessoa id="l" {...LINHO} /><CintoOuro /></g>
          <g transform="translate(1300 900)"><Ovelha /></g>
          <g transform="translate(1650 900)"><Sombra expr="bravo" /><g transform="translate(140 -40)"><Pa rot={20} /></g></g>
        </g>}
        {f === 2 && <g filter="url(#tinta)">
          <g transform="translate(450 280) scale(0.6)"><Placar /></g>
          <g transform="translate(1200 420) scale(0.7)"><ListaNomes nomes={["ABEL", null, null, "VOCÊ?"]} destaque={3} brilho={1} /></g>
          <g transform="translate(450 760) scale(0.6)"><CalendarioDias riscados={9.5} destaque={0} /></g>
          <g transform="translate(1650 700) scale(0.6)"><Ampulheta /></g>
          <g transform="translate(900 1000) scale(0.8)"><Tumulo altar={1} /></g>
          <g transform="translate(1550 250)"><Carne /></g><g transform="translate(1800 300)"><Taca /></g>
          <g transform="translate(1800 900) scale(0.6)"><Lupa /></g>
          <g transform="translate(150 500) scale(0.5)"><CartaoBatalha n={1} ref_="DN 10" titulo="A ORAÇÃO" check={1} /></g>
        </g>}
      </svg>
    </AbsoluteFill>
  );
};
