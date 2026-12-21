// Capas do ep. 22: "DEUS NÃO ACEITA" — 16:9 (1920x1080, igual ao quadro 0) e 9:16 (1080x1920, centralizada e contida).
// 16:9: título gigante à esquerda + a ovelha de terno grande e o envelope de OFERTA pulando de volta da salva (a cena do quadro 0 em t = 0).
// 9:16: título no centro-alto, o grupo (envelope no ar, ovelha, altar com a salva) menor e centralizado logo abaixo, tudo dentro da área 3:4 do grid.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { F } from "./comum";
import { Igreja22 } from "./elenco1";
import { ArranjoQ0, GanchoG, TituloG, TIT_Q0 } from "./quadro0";

/** arranjo da capa vertical: ovelha no meio, altar com a salva à direita (ambos menores) */
const ARR_V: ArranjoQ0 = { ov: [450, 1650, 1.8], sal: [850, 1420, 0.68], es: 0.84 };

export const Capa22: React.FC<{ vertical?: boolean }> = ({ vertical }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    {vertical ? (
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform="translate(-1150 330) scale(1.15)"><Igreja22 a={0} vit={[]} /></g>
        {/* luz dourada vinda do alto, à direita */}
        <path d="M760 -40 L1120 -40 L700 1900 L120 1900 Z" fill="#ffe6a0" opacity={0.32} filter="url(#bri2)" />
        <path d="M860 -40 L1010 -40 L560 1900 L330 1900 Z" fill="#fff3cf" opacity={0.3} filter="url(#bri2)" />
        <GanchoG a={0} arr={ARR_V} bg={false} />
        <g transform="translate(540 560) rotate(-3) scale(0.94)"><TituloG fixo /></g>
      </svg>
    ) : (
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <GanchoG a={0} />
        <g transform={`translate(${TIT_Q0.x} ${TIT_Q0.y}) rotate(-3) scale(${TIT_Q0.s})`}><TituloG fixo /></g>
      </svg>
    )}
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>
);
