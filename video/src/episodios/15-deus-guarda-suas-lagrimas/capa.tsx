// Capas do ep. 15: "DEUS GUARDA SUAS LÁGRIMAS" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Fórmula das capas que passaram de 1 mi: céu claro com sol, título curto com a chave em vermelho, ovelha grande de frente.
// Visual v2 (mascote): a ovelha chora e ergue o odre que brilha; lágrimas voando pra dentro dele; selo SL 56:8.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { SeloRef } from "../13-quando-deus-nao-responde/elenco";
import { Halo } from "../14-trombetas-nao-sao-o-fim/elenco";
import { F, Ov } from "./comum";
import { Lagrima, Odre } from "./elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-80 -170 L840 -186 L860 330 L-90 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={380} y={-22} fontFamily="Lon" fontSize={124} fill={T_} textAnchor="middle" letterSpacing={3} textLength={740} lengthAdjust="spacingAndGlyphs">DEUS GUARDA</text>
    <text x={380} y={228} fontFamily="Lon" fontSize={200} fill={COR.verm} textAnchor="middle" letterSpacing={2} textLength={840} lengthAdjust="spacingAndGlyphs">SUAS LÁGRIMAS</text>
    <path d="M10 286 Q380 310 750 280" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** ovelha v2 de frente, chorando e erguendo o odre que brilha (pés na origem) */
const Cena: React.FC<{ s?: number }> = ({ s = 2.6 }) => {
  const ox = 158 * s, oy = -268 * s;
  return (
    <g>
      <Halo x={ox} y={oy} r={95 * s} op={0.85} />
      <Ov a={0.5} x={0} y={0} s={s} expr="doce" lagrima={1} olho={[10, -10]} vira={0} maoE={[-70, -80]} maoD={[132, -204]} />
      <g transform={`translate(${ox} ${oy}) rotate(8)`} filter="url(#t2)"><Odre s={0.5 * s} luz={0.7} /></g>
      {[[-0.75, 0.05, 0.3], [-0.55, -0.4, 0.26], [-0.15, -0.62, 0.22]].map(([dx, dy, k], i) => (
        <g key={i} transform={`translate(${ox + dx * 150 * s} ${oy + dy * 150 * s}) rotate(${-30 + i * 20}) scale(${k * s})`} filter="url(#t2)"><Lagrima luz={1} /></g>
      ))}
    </g>
  );
};

export const Capa15: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 1180 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ep14/ceuClaro" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ep14/ceuClaro" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(430 1660)"><Cena s={2.45} /></g>
          <Titulo x={540} y={440} s={0.66} />
          <Etiqueta texto="chorar não é falta de fé" x={540} y={720} tam={44} rot={2} de={-30} />
          <g transform="translate(170 960) rotate(-8)" filter="url(#tintaFixa)"><SeloRef txt="SL 56:8" r={80} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1230 1150)"><Cena s={2.7} /></g>
          <Titulo x={560} y={330} s={0.95} />
          <Etiqueta texto="chorar não é falta de fé" x={560} y={690} tam={58} rot={2} de={-30} />
          <g transform="translate(400 880) rotate(-8)" filter="url(#tintaFixa)"><SeloRef txt="SL 56:8" r={110} /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
