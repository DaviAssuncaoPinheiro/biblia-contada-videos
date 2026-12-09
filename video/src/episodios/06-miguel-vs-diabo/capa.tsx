// Capas do ep. 6: "MIGUEL VS DIABO" — 16:9 (1920x1080) e 9:16 (1080x1920).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Miguel } from "./elenco";
import { Sombra } from "../05-teste-dinamica/elenco";
import { F } from "./comum";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-2) scale(${s}) translate(-450 -50)`} filter="url(#tintaFixa)">
    <path d="M-20 -150 L900 -170 L920 250 L-30 270 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={7} strokeLinejoin="round" />
    <text x={440} y={-20} fontFamily="Lon" fontSize={150} fill={T_} textAnchor="middle" letterSpacing={2}>MIGUEL</text>
    <text x={440} y={210} fontFamily="Lon" fontSize={190} fill={COR.verm} textAnchor="middle" letterSpacing={3}>VS DIABO</text>
    <path d="M60 236 Q440 256 830 228" stroke={COR.verm} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

/** estrela de impacto (espinhos de tinta) */
const Estouro: React.FC<{ r: number }> = ({ r }) => {
  const n = 16;
  const d = Array.from({ length: n * 2 }, (_, i) => { const g = (i / (n * 2)) * Math.PI * 2, R = i % 2 ? r * 0.55 : r * (0.9 + (i % 4 === 0 ? 0.2 : 0)); return `${Math.cos(g) * R} ${Math.sin(g) * R}`; }).join(" L");
  return <g><path d={`M${d} Z`} fill="#fff3c4" stroke={T_} strokeWidth={6} strokeLinejoin="round" /><circle r={r * 0.4} fill="#fffaf0" /></g>;
};

/** Miguel golpeando; o diabo (a mesma figura preta do vídeo) recuando com o golpe */
const Grupo: React.FC = () => (
  <g filter="url(#tintaFixa)">
    <g transform="translate(600 20) rotate(12) scale(2.1)"><Sombra expr="medo" olho={[-16, -6]} fase={1.3} maoE={[-170, -250]} maoD={[160, -290]} chifre={-8} suor /></g>
    <g transform="translate(-60 0) scale(1.55) rotate(-6)"><Miguel expr="grita" espRot={70} espBrilho={1} maoD={[130, -250]} asas={1} bat={-6} manto={-14} /></g>
    <g transform="translate(400 -470)" opacity={0.92}><Estouro r={120} /></g>
  </g>
);

export const Capa6: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="guerra" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="guerra" /></div>
      )}
      {/* texto centralizado e menor: sobrevive aos recortes do feed (4:5 / 1:1) e da miniatura */}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(440 1470) scale(0.55)"><Grupo /></g>
          <Titulo x={540} y={470} s={0.8} />
          <Etiqueta texto="e quem mais venceu ele" x={540} y={760} tam={54} rot={2} de={-30} />
        </svg>
      ) : (
        <svg viewBox="0 0 1080 1080" width={1920} height={1080} preserveAspectRatio="xMidYMid meet" style={{ position: "absolute", left: 0, top: 0 }} overflow="visible">
          <g transform="translate(404 1040) scale(0.6)"><Grupo /></g>
          <Titulo x={540} y={190} s={0.72} />
          <Etiqueta texto="e quem mais venceu ele" x={540} y={420} tam={50} rot={2} de={-30} />
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
