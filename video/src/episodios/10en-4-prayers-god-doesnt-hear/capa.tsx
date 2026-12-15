// Capas do ep. 10: "DEUS NÃO OUVE" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Ovelha ajoelhada rezando; o bilhete da oração bate num teto de pedra (com cadeado); selo 1PE 3:7.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";
import { F } from "./comum";
import { Bilhete, Teto } from "./elenco";

const T_ = COR.tinta;
const Titulo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s}) translate(-380 -40)`} filter="url(#tintaFixa)">
    <path d="M-40 -170 L800 -186 L820 330 L-50 346 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
    <text x={380} y={-20} fontFamily="Lon" fontSize={128} fill={T_} textAnchor="middle" letterSpacing={3}>4 PRAYERS GOD</text>
    <text x={380} y={260} fontFamily="Lon" fontSize={150} fill={COR.verm} textAnchor="middle" letterSpacing={3}>DOESN'T HEAR</text>
    <path d="M60 296 Q380 318 700 288" stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** o bilhete batendo no teto: estrelinhas de impacto + cadeado */
const BilheteBate: React.FC = () => (
  <g>
    <g transform="translate(0 -40)"><Teto w={1400} h={170} /></g>
    {[[-130, 150, -30], [130, 150, 30], [-60, 120, -10], [70, 115, 12]].map(([x, y, r], i) => (
      <path key={i} d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#fff1c4" stroke={T_} strokeWidth={4} />
    ))}
    <g transform="translate(0 230)"><Bilhete s={1.5} rot={-8} cadeado={1} /></g>
  </g>
);

export const Capa10En: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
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
          <g transform="translate(540 790) scale(0.9)" filter="url(#tintaFixa)"><BilheteBate /></g>
          <Titulo x={540} y={330} s={0.92} />
          <Etiqueta texto="according to the Bible" x={540} y={690} tam={56} rot={2} de={-30} />
          <g transform="translate(540 1830) scale(2.4)" filter="url(#tintaFixa)"><Ovelha expr="doce" piscar maoE={[-16, -96]} maoD={[16, -96]} /></g>
          <g transform="translate(880 1520) rotate(10)" filter="url(#tintaFixa)"><Selo n="59:2" r={120} /><text x={0} y={-140} textAnchor="middle" fontFamily="Lon" fontSize={44} fill={T_}>ISAIAH</text></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1400 40) scale(0.85)" filter="url(#tintaFixa)"><BilheteBate /></g>
          <Titulo x={560} y={330} s={0.95} />
          <Etiqueta texto="according to the Bible" x={560} y={690} tam={58} rot={2} de={-30} />
          <g transform="translate(1400 1090) scale(1.9)" filter="url(#tintaFixa)"><Ovelha expr="doce" piscar maoE={[-16, -96]} maoD={[16, -96]} /></g>
          <g transform="translate(1730 850) rotate(10)" filter="url(#tintaFixa)"><Selo n="59:2" r={120} /><text x={0} y={-140} textAnchor="middle" fontFamily="Lon" fontSize={44} fill={T_}>ISAIAH</text></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
