// Capas do ep. 14: "O APOCALIPSE NÃO É O FIM" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Fórmula das capas que passaram de 1 mi: céu claro com sol, título curto com a chave em vermelho, ovelha grande de frente.
// Visual v2 (mascote): a ovelha ergue a trombeta; a pizza "1/3" é o objeto plantado no gancho; selo AP 11:15.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { SeloRef } from "../13-quando-deus-nao-responde/elenco";
import { F, Ov } from "./comum";
import { Terco, Toque, Trombeta } from "./elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-80 -170 L840 -186 L860 330 L-90 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={380} y={-22} fontFamily="Lon" fontSize={124} fill={T_} textAnchor="middle" letterSpacing={3} textLength={740} lengthAdjust="spacingAndGlyphs">O APOCALIPSE</text>
    <text x={380} y={228} fontFamily="Lon" fontSize={236} fill={COR.verm} textAnchor="middle" letterSpacing={2} textLength={840} lengthAdjust="spacingAndGlyphs">NÃO É O FIM</text>
    <path d="M10 286 Q380 310 750 280" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** ovelha v2 de frente, erguendo a trombeta (pés na origem) */
const Cena: React.FC<{ s?: number }> = ({ s = 2.6 }) => (
  <g>
    <Ov a={0.5} x={0} y={0} s={s} expr="feliz" olho={[0, 0]} vira={0} maoE={[-96, -150]} maoD={[126, -176]}
      objD={<g transform="rotate(-62)"><Trombeta c={150} /></g>} />
    <g transform={`translate(${205 * s} ${-312 * s}) rotate(-62)`}><Toque a={0.5} de={0} ate={9} s={s * 0.5} /></g>
  </g>
);

export const Capa14: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 1180 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ceuClaro" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ceuClaro" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(470 1640)"><Cena s={2.5} /></g>
          <Titulo x={540} y={470} s={0.66} />
          <Etiqueta texto="as 7 trombetas explicadas" x={540} y={750} tam={44} rot={2} de={-30} />
          <g transform="translate(150 930) rotate(-8)"><Terco r={92} /></g>
          <g transform="translate(880 1500) rotate(8)" filter="url(#tintaFixa)"><SeloRef txt="AP 11:15" r={80} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1270 1150)"><Cena s={2.7} /></g>
          <Titulo x={560} y={330} s={0.95} />
          <Etiqueta texto="as 7 trombetas explicadas" x={560} y={690} tam={58} rot={2} de={-30} />
          <g transform="translate(330 880) rotate(-8)" filter="url(#tintaFixa)"><SeloRef txt="AP 11:15" r={110} /></g>
          <g transform="translate(700 890) rotate(6)"><Terco r={120} /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
