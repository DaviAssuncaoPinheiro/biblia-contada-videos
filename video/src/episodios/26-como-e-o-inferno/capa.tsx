// Capas do ep. 26: a ovelhinha com a Bíblia na frente do teatrinho de papelão e o diabinho PRESO espiando. Vertical (1080x1920) = capa do Reel, miolo dentro do recorte central; horizontal = quadro 16:9.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { F, Ov } from "./comum";
import { BibliaGrande, ChamaPapel, Diabo26, Placa, Teatro26 } from "./kit26";

const Vertical: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(-1130 -60) scale(1.74)"><Teatro26 a={0} id="cv" /></g>
    <rect y={1420} width={1080} height={500} fill="#e2b578" opacity={0.001} />
    <g filter="url(#t2)"><g transform="translate(120 1560)"><ChamaPapel a={0} s={1.9} palito={false} /></g><g transform="translate(960 1560)"><ChamaPapel a={0.5} s={1.9} palito={false} /></g>
      <Diabo26 x={800} y={1352} s={1.6} preso expr="medo" olho={[-8, 6]} suor maoE={[-104, -30]} maoD={[104, -30]} />
      <Ov id="cv" a={0} k={1} x={400} y={1900} s={3.15} expr="surpresa" vira={0.12} olho={[3, -4]} maoE={[-52, -92]} maoD={[92, -168]} orelha={0.1} />
      <g transform="translate(262 1650) rotate(-10) scale(0.58)"><BibliaGrande abre={0} a={0} /></g></g>
    <Placa x={540} y={580} w={980} rot={-1.6} linhas={[["COMO É", 190], ["*O INFERNO?*", 190]]} />
  </svg>
);
const Horizontal: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(-150 -110) scale(1.16)"><Teatro26 a={0} id="ch" /></g>
    <g filter="url(#t2)"><g transform="translate(980 1040)"><ChamaPapel a={0} s={1.5} palito={false} /></g><g transform="translate(1690 1040)"><ChamaPapel a={0.5} s={1.6} palito={false} /></g>
      <Diabo26 x={1340} y={1046} s={1.52} preso expr="medo" olho={[-9, 2]} suor maoE={[-112, -36]} maoD={[108, -36]} />
      <Ov id="ch" a={0} k={1} x={560} y={1270} s={3.0} expr="surpresa" vira={0.25} olho={[9, -4]} maoE={[-50, -94]} maoD={[98, -150]} orelha={0.1} />
      <g transform="translate(424 1010) rotate(-10) scale(0.56)"><BibliaGrande abre={0} a={0} /></g></g>
    <Placa x={1260} y={270} w={1120} rot={-1.4} linhas={[["COMO É", 180], ["*O INFERNO?*", 214]]} />
  </svg>
);
export const Capa26: React.FC<{ vertical?: boolean }> = ({ vertical }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    {vertical ? <Vertical /> : <Horizontal />}
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>
);
