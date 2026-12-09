// Capas do ep. 7: "JUÍZO FINAL" — 16:9 (1920x1080) e 9:16 (1080x1920).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { Bode } from "./elenco";
import { F } from "./comum";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-2) scale(${s}) translate(-450 -50)`} filter="url(#tintaFixa)">
    <path d="M-20 -150 L900 -170 L920 250 L-30 270 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={7} strokeLinejoin="round" />
    <text x={440} y={-30} fontFamily="Lon" fontSize={110} fill={T_} textAnchor="middle" letterSpacing={2}>COMO VAI SER O</text>
    <text x={440} y={205} fontFamily="Lon" fontSize={178} fill={COR.verm} textAnchor="middle" letterSpacing={3}>JUÍZO FINAL</text>
    <path d="M40 232 Q440 252 850 224" stroke={COR.verm} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

/** luz do trono (raios de tinta dourados) */
const Luz: React.FC<{ r: number }> = ({ r }) => {
  const n = 18;
  const d = Array.from({ length: n * 2 }, (_, i) => { const g = (i / (n * 2)) * Math.PI * 2, R = i % 2 ? r * 0.5 : r; return `${Math.cos(g) * R} ${Math.sin(g) * R}`; }).join(" L");
  return <g><path d={`M${d} Z`} fill="#fff3c4" opacity={0.9} /><circle r={r * 0.45} fill="#fffaf0" /></g>;
};

/** a ovelha (a mesma do canal) do lado direito dele, o bode assustado do outro */
const Grupo: React.FC = () => (
  <g filter="url(#tintaFixa)">
    <g transform="translate(330 -560)"><Luz r={330} /></g>
    <g transform="translate(720 10) scale(1.5)"><Bode expr="susto" olho={[-14, -8]} maoE={[-120, -230]} maoD={[120, -240]} suor /></g>
    <g transform="translate(-30 0) scale(1.9)"><Ovelha expr="boquiaberta" olho={[14, -12]} maoE={[-110, -220]} maoD={[110, -230]} /></g>
  </g>
);

export const Capa7: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="tronoBranco" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="tronoBranco" /></div>
      )}
      {/* texto centralizado e menor: sobrevive aos recortes do feed (4:5 / 1:1) e da miniatura */}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(260 1700) scale(0.82)"><Grupo /></g>
          <Titulo x={540} y={470} s={0.8} />
          <Etiqueta texto="e quem nem entra nele" x={540} y={760} tam={54} rot={2} de={-30} />
        </svg>
      ) : (
        <svg viewBox="0 0 1080 1080" width={1920} height={1080} preserveAspectRatio="xMidYMid meet" style={{ position: "absolute", left: 0, top: 0 }} overflow="visible">
          <g transform="translate(300 1075) scale(0.8)"><Grupo /></g>
          <Titulo x={540} y={190} s={0.72} />
          <Etiqueta texto="e quem nem entra nele" x={540} y={420} tam={50} rot={2} de={-30} />
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
