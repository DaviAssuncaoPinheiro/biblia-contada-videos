// Capas do ep. 9: "NÃO TENHA MEDO" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Serafim de 6 asas de fogo e uma roda cheia de olhos; a ovelha pequena olhando pra cima; selo IS 6:2.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { F } from "./comum";
import { Roda, Serafim } from "./elenco";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-40 -170 L800 -186 L820 330 L-50 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={380} y={-20} fontFamily="Lon" fontSize={150} fill={T_} textAnchor="middle" letterSpacing={3}>NÃO TENHA</text>
    <text x={380} y={260} fontFamily="Lon" fontSize={250} fill={COR.verm} textAnchor="middle" letterSpacing={6}>MEDO</text>
    <path d="M60 296 Q380 318 700 288" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

const Seres: React.FC = () => (
  <g>
    <g transform="translate(160 80)"><Roda r={330} gira={12} olhos={1.2} vira={0.6} ol={[0, 0]} brilho={0.5} /></g>
    <g transform="translate(-60 0) scale(1.25)"><Serafim a={0.4} rosto={1} pes={1} bat={10} /></g>
  </g>
);

export const Capa9: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="nuvemFogo" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="nuvemFogo" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(560 1020) scale(0.95)"><Seres /></g>
          <Titulo x={540} y={330} s={0.92} />
          <Etiqueta texto="por que todo anjo diz isso?" x={540} y={700} tam={56} rot={2} de={-30} />
          <g transform="translate(230 1800) scale(1.45)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" olho={[14, -16]} maoE={[-110, -220]} maoD={[110, -230]} suor /></g>
          <g transform="translate(900 1640) rotate(10)" filter="url(#tintaFixa)"><Selo n="IS 6:2" r={100} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1380 560) scale(1.05)"><Seres /></g>
          <Titulo x={560} y={330} s={0.95} />
          <Etiqueta texto="por que todo anjo diz isso?" x={560} y={690} tam={58} rot={2} de={-30} />
          <g transform="translate(330 1080) scale(1.1)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" olho={[14, -16]} maoE={[-110, -220]} maoD={[110, -230]} suor /></g>
          <g transform="translate(1780 900) rotate(10)" filter="url(#tintaFixa)"><Selo n="IS 6:2" r={100} /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
