// Capas do ep. 12: "4 COISAS QUE DEIXAM JESUS BRAVO" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Mesmo desenho da capa do ep. 8: título em papel, etiqueta à mão, ovelha boquiaberta, 4 selos (o 4º com "?"); Jesus com o chicote e a mesa virando.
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
    <text x={390} y={-40} fontFamily="Lon" fontSize={96} fill={T_} textAnchor="middle" letterSpacing={2}>4 COISAS QUE DEIXAM</text>
    <text x={390} y={240} fontFamily="Lon" fontSize={172} fill={COR.verm} textAnchor="middle" letterSpacing={3}>JESUS BRAVO</text>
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

/** os 4 selos em grade 2x2; o 4º com "?" */
const Selos4: React.FC = () => (
  <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2) * 150} ${Math.floor(i / 2) * 150}) rotate(${[-8, 6, -4, 9][i]})`}><Selo n={i + 1} r={66} interroga={i === 3} /></g>)}</g>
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
          <g transform="translate(430 1770)" filter="url(#tintaFixa)"><Cena s={1.1} /></g>
          <Titulo x={540} y={360} s={0.7} />
          <Etiqueta texto="a 4ª termina com ele chorando" x={540} y={640} tam={46} rot={2} de={-30} />
          <g transform="translate(860 1890) scale(1.0)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" maoE={[-130, -240]} maoD={[130, -240]} reacao /></g>
          <g transform="translate(80 1660)" filter="url(#tintaFixa)"><Selos4 /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1230 1080)" filter="url(#tintaFixa)"><Cena s={0.85} /></g>
          <Titulo x={540} y={360} s={0.72} />
          <Etiqueta texto="a 4ª termina com ele chorando" x={540} y={640} tam={46} rot={2} de={-30} />
          <g transform="translate(560 1110) scale(0.95)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" maoE={[-130, -240]} maoD={[130, -240]} reacao /></g>
          <g transform="translate(140 860)" filter="url(#tintaFixa)"><Selos4 /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
