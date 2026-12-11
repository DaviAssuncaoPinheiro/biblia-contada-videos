// Capas do ep. 11: "DEUS ODEIA" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Ovelha boquiaberta; seis selos pequenos e o 7º grande, vermelho; selo PV 6:16.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";
import { F } from "./comum";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-40 -170 L800 -186 L820 330 L-50 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={380} y={-20} fontFamily="Lon" fontSize={170} fill={T_} textAnchor="middle" letterSpacing={3}>DEUS</text>
    <text x={380} y={260} fontFamily="Lon" fontSize={250} fill={COR.verm} textAnchor="middle" letterSpacing={6}>ODEIA</text>
    <path d="M40 296 Q380 318 720 288" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** seis selos pequenos em arco + o 7º grande vermelho */
const Selos7: React.FC = () => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const ang = Math.PI * (1.08 + i * 0.17);
      return <g key={i} transform={`translate(${Math.cos(ang) * 330} ${Math.sin(ang) * 260 + 40})`} opacity={0.75}><Selo n={i + 1} r={62} rot={[-8, 6, -4, 9, -6, 5][i]} /></g>;
    })}
    <g transform="translate(250 120)"><Selo n={7} r={150} rot={-10} cor={COR.verm} /></g>
  </g>
);

export const Capa11: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ep8/ceuAberto" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ep8/ceuAberto" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(510 960) scale(0.7)" filter="url(#tintaFixa)"><Selos7 /></g>
          <Titulo x={540} y={360} s={0.7} />
          <Etiqueta texto="7 coisas, segundo a Bíblia" x={540} y={640} tam={44} rot={2} de={-30} />
          <g transform="translate(540 1830) scale(1.85)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" maoE={[-130, -240]} maoD={[130, -240]} reacao /></g>
          <g transform="translate(200 1300) rotate(-10) scale(0.75)" filter="url(#tintaFixa)"><Selo n="6:16" r={110} /><text x={0} y={-130} textAnchor="middle" fontFamily="Lon" fontSize={40} fill={T_}>PROVÉRBIOS</text></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1400 360) scale(0.72)" filter="url(#tintaFixa)"><Selos7 /></g>
          <Titulo x={540} y={360} s={0.72} />
          <Etiqueta texto="7 coisas, segundo a Bíblia" x={540} y={640} tam={44} rot={2} de={-30} />
          <g transform="translate(1280 1090) scale(1.35)" filter="url(#tintaFixa)"><Ovelha expr="boquiaberta" maoE={[-130, -240]} maoD={[130, -240]} reacao /></g>
          <g transform="translate(1720 860) rotate(10) scale(0.75)" filter="url(#tintaFixa)"><Selo n="6:16" r={110} /><text x={0} y={-130} textAnchor="middle" fontFamily="Lon" fontSize={40} fill={T_}>PROVÉRBIOS</text></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
