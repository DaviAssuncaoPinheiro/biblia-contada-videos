// Capas do ep. 8: "4 COISAS QUE DEUS NÃO PODE" — 16:9 (1920x1080) e 9:16 (1080x1920).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { F } from "./comum";
import { Selo } from "./elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-2) scale(${s}) translate(-450 -50)`} filter="url(#tintaFixa)">
    <path d="M-30 -150 L910 -170 L930 250 L-40 270 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={7} strokeLinejoin="round" />
    <text x={440} y={-30} fontFamily="Lon" fontSize={104} fill={T_} textAnchor="middle" letterSpacing={2}>4 COISAS QUE</text>
    <text x={440} y={200} fontFamily="Lon" fontSize={168} fill={COR.verm} textAnchor="middle" letterSpacing={3}>DEUS NÃO PODE</text>
    <path d="M30 228 Q440 248 860 220" stroke={COR.verm} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

/** luz de cima (raios de tinta dourados) */
const Luz: React.FC<{ r: number }> = ({ r }) => {
  const n = 18;
  const d = Array.from({ length: n * 2 }, (_, i) => { const g = (i / (n * 2)) * Math.PI * 2, R = i % 2 ? r * 0.5 : r; return `${Math.cos(g) * R} ${Math.sin(g) * R}`; }).join(" L");
  return <g><path d={`M${d} Z`} fill="#fff3c4" opacity={0.9} /><circle r={r * 0.45} fill="#fffaf0" stroke={COR.ouro} strokeWidth={6} /></g>;
};

/** a ovelha olhando a luz, com os 4 selos (o 4º com "?") */
const Grupo: React.FC = () => (
  <g filter="url(#tintaFixa)">
    <g transform="translate(360 -600)"><Luz r={320} /></g>
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${520 + (i % 2) * 190} ${-300 + Math.floor(i / 2) * 190}) rotate(${[-8, 6, -4, 9][i]})`}><Selo n={i + 1} r={80} interroga={i === 3} /></g>)}
    <g transform="translate(0 0) scale(1.9)"><Ovelha expr="boquiaberta" olho={[14, -16]} maoE={[-110, -220]} maoD={[110, -230]} /></g>
  </g>
);

export const Capa8: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ceuAberto" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ceuAberto" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(300 1720) scale(0.85)"><Grupo /></g>
          <Titulo x={540} y={470} s={0.8} />
          <Etiqueta texto="fazer com você" x={540} y={760} tam={58} rot={2} de={-30} />
        </svg>
      ) : (
        <svg viewBox="0 0 1080 1080" width={1920} height={1080} preserveAspectRatio="xMidYMid meet" style={{ position: "absolute", left: 0, top: 0 }} overflow="visible">
          <g transform="translate(300 1075) scale(0.8)"><Grupo /></g>
          <Titulo x={540} y={190} s={0.72} />
          <Etiqueta texto="fazer com você" x={540} y={420} tam={52} rot={2} de={-30} />
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
