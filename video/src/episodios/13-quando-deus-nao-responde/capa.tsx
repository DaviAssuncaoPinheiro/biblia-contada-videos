// Capas do ep. 13: "DEUS NÃO RESPONDE" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Mesma fórmula das capas que passaram de 1 mi (ep. 4/5/8/10): céu claro com sol, 3 palavras com a chave em vermelho,
// ovelha grande de frente. Ela segura o bilhete da oração; o balão de Deus vem vazio ("…"); selo JO 11:6.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { Bilhete } from "../10-oracao-que-deus-nao-ouve/elenco";
import { F } from "./comum";
import { BalaoMudo, SeloRef } from "./elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-50 -170 L810 -186 L830 330 L-60 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={380} y={-20} fontFamily="Lon" fontSize={150} fill={T_} textAnchor="middle" letterSpacing={3}>DEUS NÃO</text>
    <text x={380} y={250} fontFamily="Lon" fontSize={178} fill={COR.verm} textAnchor="middle" letterSpacing={3}>RESPONDE</text>
    <path d="M50 296 Q380 318 710 288" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** ovelha de frente erguendo o bilhete */
const Cena: React.FC = () => (
  <g>
    <g transform="translate(150 -560) rotate(8)"><Bilhete s={1.3} /></g>
    <g transform="scale(1.9)"><Ovelha expr="triste" olho={[0, -6]} maoE={[-70, -140]} maoD={[80, -250]} /></g>
  </g>
);

export const Capa13: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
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
          <g transform="translate(800 920) scale(1.5)" filter="url(#tintaFixa)"><BalaoMudo a={0.4} /></g>
          <g transform="translate(480 1880) scale(1.15)" filter="url(#tintaFixa)"><Cena /></g>
          <Titulo x={540} y={330} s={0.92} />
          <Etiqueta texto="4 silêncios, segundo a Bíblia" x={540} y={690} tam={56} rot={2} de={-30} />
          <g transform="translate(900 1560) rotate(8)" filter="url(#tintaFixa)"><SeloRef txt="JO 11:6" r={105} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1700 200) scale(1.25)" filter="url(#tintaFixa)"><BalaoMudo a={0.4} /></g>
          <g transform="translate(1340 1100)" filter="url(#tintaFixa)"><Cena /></g>
          <Titulo x={560} y={330} s={0.95} />
          <Etiqueta texto="4 silêncios, segundo a Bíblia" x={560} y={690} tam={58} rot={2} de={-30} />
          <g transform="translate(330 880) rotate(-8)" filter="url(#tintaFixa)"><SeloRef txt="JO 11:6" r={110} /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
