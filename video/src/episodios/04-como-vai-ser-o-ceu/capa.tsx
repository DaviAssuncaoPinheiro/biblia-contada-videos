// Capas do ep. 4: "O CÉU NÃO É NUVEM" — 16:9 (1920x1080) e 9:16 (1080x1920).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { F, T_ } from "./kit";

const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s})`} filter="url(#tintaFixa)">
    <path d="M-20 -150 L860 -170 L880 250 L-30 270 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={7} strokeLinejoin="round" />
    <text x={420} y={-30} fontFamily="Lon" fontSize={124} fill={T_} textAnchor="middle" letterSpacing={2}>O CÉU NÃO É</text>
    <text x={420} y={200} fontFamily="Lon" fontSize={236} fill={COR.verm} textAnchor="middle" letterSpacing={4}>NUVEM</text>
    <path d="M60 230 Q420 250 790 222" stroke={COR.verm} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

export const CapaCeu: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 1240 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ceu" /></div>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 1240 * k}px, 230px) scale(${k})`, transformOrigin: "0 0" }}><F n="nuvensBase" /></div>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "translate(-1047px, 560px) scale(1.25)", transformOrigin: "0 0" }}><F n="cidade" /></div>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 1240 * k}px, 260px) scale(${k})`, transformOrigin: "0 0" }}><F n="morro" /></div>
        </>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}>
          <F n="ceu" />
          <F n="cidade" style={{ transform: "translateY(-40px)" }} />
          <F n="nuvensBase" />
          <F n="morro" />
        </div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g filter="url(#tintaFixa)"><g transform="translate(300 1960) scale(2.5)"><Ovelha id="cv" expr="boquiaberta" olho={[8, -8]} maoE={[-100, -150]} maoD={[100, -160]} /></g></g>
          <Titulo x={120} y={250} s={0.98} />
          <Etiqueta texto="5 coisas que a Bíblia diz" x={560} y={600} tam={62} rot={2} de={-30} />
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g filter="url(#tintaFixa)"><g transform="translate(470 1230) scale(2.35)"><Ovelha id="ch" expr="boquiaberta" olho={[9, -8]} maoE={[-100, -150]} maoD={[104, -164]} /></g></g>
          <Titulo x={90} y={230} s={0.92} />
          <Etiqueta texto="5 coisas que a Bíblia diz" x={480} y={560} tam={58} rot={2} de={-30} />
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
