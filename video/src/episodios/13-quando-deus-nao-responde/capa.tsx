// Capas do ep. 13: "4 VEZES QUE DEUS NÃO RESPONDEU" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Mesmo desenho das capas do ep. 8/12: título em papel, etiqueta à mão, 4 selos (o 4º com "?");
// a ovelha orando no campo à noite, o bilhete subindo sem resposta; a cruz recortada no horizonte.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";
import { Bilhete } from "../10-oracao-que-deus-nao-ouve/elenco";
import { F } from "./comum";
import { Cruz, SeloRef } from "./elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-60 -170 L820 -186 L840 330 L-70 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={390} y={-40} fontFamily="Lon" fontSize={96} fill={T_} textAnchor="middle" letterSpacing={2}>4 VEZES QUE DEUS</text>
    <text x={390} y={230} fontFamily="Lon" fontSize={138} fill={COR.verm} textAnchor="middle" letterSpacing={3}>NÃO RESPONDEU</text>
    <path d="M40 290 Q380 312 720 282" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** ovelha orando, olhando pra cima; os bilhetes subindo; a cruz pequena no fundo */
const Cena: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <g transform="translate(330 -70) scale(0.42)" opacity={0.9}><Cruz cor="#3a3040" /></g>
    <g transform="translate(-40 -560) rotate(-12)"><Bilhete s={0.9} /></g>
    <g transform="translate(140 -760) rotate(10)"><Bilhete s={0.7} /></g>
    <g transform="translate(-10 -930) rotate(-6)" opacity={0.75}><Bilhete s={0.5} /></g>
    <g transform="scale(1.45)"><Ovelha expr="triste" olho={[10, -24]} maoE={[-16, -96]} maoD={[16, -96]} lagrima={1} /></g>
  </g>
);

/** os 4 selos em grade 2x2; o 4º com "?" */
const Selos4: React.FC = () => (
  <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2) * 150} ${Math.floor(i / 2) * 150}) rotate(${[-8, 6, -4, 9][i]})`}><Selo n={i + 1} r={66} interroga={i === 3} /></g>)}</g>
);

export const Capa13: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ep9/campoNoite" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ep9/campoNoite" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(560 1820)" filter="url(#tintaFixa)"><Cena s={1.15} /></g>
          <Titulo x={540} y={360} s={0.7} />
          <Etiqueta texto="a 4ª foi com o próprio Jesus" x={540} y={640} tam={46} rot={2} de={-30} />
          <g transform="translate(90 1640)" filter="url(#tintaFixa)"><Selos4 /></g>
          <g transform="translate(880 900) rotate(8)" filter="url(#tintaFixa)"><SeloRef txt="JO 11:6" r={92} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1380 1050)" filter="url(#tintaFixa)"><Cena s={0.95} /></g>
          <Titulo x={540} y={360} s={0.72} />
          <Etiqueta texto="a 4ª foi com o próprio Jesus" x={540} y={640} tam={46} rot={2} de={-30} />
          <g transform="translate(140 820)" filter="url(#tintaFixa)"><Selos4 /></g>
          <g transform="translate(720 880) rotate(8)" filter="url(#tintaFixa)"><SeloRef txt="JO 11:6" r={92} /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
