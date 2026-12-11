// Capas do ep. 12: "JESUS FICOU BRAVO" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Ovelha boquiaberta; mesa virada com moedas e chicote de cordas; selo JO 2:15.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { JESUS, Ovelha } from "../../estilo/personagens";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";
import { F, Ps } from "./comum";
import { Bravo, Chicote, MesaCambista, MoedasVoando } from "./elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-60 -170 L820 -186 L840 330 L-70 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={380} y={-20} fontFamily="Lon" fontSize={150} fill={T_} textAnchor="middle" letterSpacing={3}>JESUS FICOU</text>
    <text x={380} y={260} fontFamily="Lon" fontSize={250} fill={COR.verm} textAnchor="middle" letterSpacing={6}>BRAVO</text>
    <path d="M40 296 Q380 318 720 288" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** Jesus bravo com o chicote erguido; a mesa virando e as moedas voando */
const Cena: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <Ps id="capa" a={0} x={0} y={0} s={1.6} {...JESUS} expr="fala" boca={0.3} olho={[16, -4]} maoE={[-90, -140]} maoD={[150, -360]}
      frente={<Bravo />} objD={<g transform="translate(0 -10)"><Chicote ang={40} /></g>} />
    <g transform="translate(330 -60) scale(0.75)"><MesaCambista vira={0.75} /></g>
    <g transform="translate(330 -260)"><MoedasVoando k={0.35} n={14} seed={3} /></g>
  </g>
);

export const Capa12: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ep9/patio" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ep9/patio" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(400 1620)" filter="url(#tintaFixa)"><Cena s={1.25} /></g>
          <Titulo x={540} y={360} s={0.7} />
          <Etiqueta texto="4 vezes, segundo a Bíblia" x={540} y={640} tam={44} rot={2} de={-30} />
          <g transform="translate(860 1890) scale(1.0)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" maoE={[-130, -240]} maoD={[130, -240]} reacao /></g>
          <g transform="translate(180 900) rotate(10) scale(0.75)" filter="url(#tintaFixa)"><Selo n="2:15" r={110} /><text x={0} y={-130} textAnchor="middle" fontFamily="Lon" fontSize={40} fill={T_}>JOÃO</text></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1230 1080)" filter="url(#tintaFixa)"><Cena s={0.85} /></g>
          <Titulo x={540} y={360} s={0.72} />
          <Etiqueta texto="4 vezes, segundo a Bíblia" x={540} y={640} tam={44} rot={2} de={-30} />
          <g transform="translate(560 1110) scale(0.95)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" maoE={[-130, -240]} maoD={[130, -240]} reacao /></g>
          <g transform="translate(170 900) rotate(10) scale(0.75)" filter="url(#tintaFixa)"><Selo n="2:15" r={110} /><text x={0} y={-130} textAnchor="middle" fontFamily="Lon" fontSize={40} fill={T_}>JOÃO</text></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
