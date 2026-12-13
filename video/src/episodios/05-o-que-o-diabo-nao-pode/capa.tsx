// Capas do ep. 5: "O DIABO NÃO PODE" — 16:9 (1920x1080) e 9:16 (1080x1920).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { MaoGrande, Sombra } from "../05-teste-dinamica/elenco";
import { Coleira, Corrente } from "./elenco";
import { F } from "./comum";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s})`} filter="url(#tintaFixa)">
    <path d="M-20 -150 L900 -170 L920 250 L-30 270 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={7} strokeLinejoin="round" />
    <text x={440} y={-30} fontFamily="Lon" fontSize={130} fill={T_} textAnchor="middle" letterSpacing={2}>O DIABO</text>
    <text x={440} y={200} fontFamily="Lon" fontSize={200} fill={COR.verm} textAnchor="middle" letterSpacing={4}>NÃO PODE</text>
    <path d="M60 230 Q440 250 830 222" stroke={COR.verm} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

/** Sombra presa pela coleira a uma mão de luz, ovelha tranquila ao lado */
const Grupo: React.FC<{ id: string }> = ({ id }) => (
  <g filter="url(#tintaFixa)">
    <Corrente de={[0, -330]} ate={[-40, -760]} />
    <g transform="translate(-80 -820) scale(0.75) rotate(70)"><MaoGrande luz fecha={0.95} /><MaoGrande luz fecha={0.95} parte="frente" /></g>
    <g transform="scale(1.5)"><Sombra expr="esforco" olho={[16, 0]} maoE={[-130, -60]} maoD={[190, -150]} garraD suor /><Coleira /></g>
    <g transform="translate(560 0) scale(1.5)"><Ovelha id={id} expr="ri" olho={[-14, -4]} maoE={[-90, -150]} maoD={[90, -60]} /></g>
  </g>
);

export const Capa5: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ceu" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ceu" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(320 1800) scale(1.05)"><Grupo id="c5v" /></g>
          <Titulo x={110} y={250} s={0.93} />
          <Etiqueta texto="4 coisas que ele não pode fazer" x={560} y={590} tam={56} rot={2} de={-30} />
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1120 1010) scale(0.95)"><Grupo id="c5h" /></g>
          <Titulo x={80} y={250} s={0.88} />
          <Etiqueta texto="4 coisas que ele não pode fazer" x={480} y={590} tam={56} rot={2} de={-30} />
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
