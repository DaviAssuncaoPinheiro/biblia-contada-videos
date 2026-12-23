// Capas do ep. 27: na porta do céu, a ovelhinha segura a aliança e Seu Zé e Dona Nair levam o susto. Vertical (1080x1920) = capa do Reel, miolo dentro do recorte central; horizontal = quadro 16:9.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { F, Ov } from "./comum";
import { Alianca, ChaoNuvem, Nair, Placa, PortaCeu, Raios27, Ze } from "./kit27";

const Vertical: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    <rect width={1080} height={1920} fill="#bfe0ea" /><g transform="translate(540 1000)"><Raios27 a={0} r={1700} op={0.7} /></g>
    <g filter="url(#t2)"><g transform="translate(540 1300)"><PortaCeu s={1.5} a={0} abre={1} /></g></g>
    <g transform="translate(-420 0)"><ChaoNuvem y={1330} a={0} /></g><rect y={1420} width={1080} height={500} fill="#fffdf6" />
    <g filter="url(#t2)"><Ze id="cvz" a={0} x={235} y={1800} s={2.5} expr="espanto" olho={[7, -5]} /><Nair id="cvn" a={0} x={845} y={1800} s={2.45} expr="espanto" olho={[-7, -5]} />
      <Ov id="cv" a={0} k={1} x={540} y={1850} s={2.5} expr="surpresa" olho={[0, -8]} maoE={[-40, -262]} maoD={[40, -262]} /><g transform="translate(540 1100)"><Alianca s={1.9} brilho={0} /></g></g>
    <Placa x={540} y={560} w={1010} rot={-1.6} linhas={[["4 COISAS QUE", 128], ["*NÃO TEM NO CÉU*", 138]]} />
  </svg>
);
const Horizontal: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <rect width={1920} height={1080} fill="#bfe0ea" /><g transform="translate(960 560)"><Raios27 a={0} r={1700} op={0.7} /></g>
    <g filter="url(#t2)"><g transform="translate(960 900)"><PortaCeu s={1.35} a={0} abre={1} /></g></g><ChaoNuvem y={930} a={0} />
    <g filter="url(#t2)"><Ze id="chz" a={0} x={340} y={1330} s={2.6} expr="espanto" olho={[7, -4]} /><Nair id="chn" a={0} x={1590} y={1330} s={2.55} expr="espanto" olho={[-7, -4]} />
      <Ov id="ch" a={0} k={1} x={960} y={1330} s={2.5} expr="surpresa" olho={[0, -8]} maoE={[-40, -262]} maoD={[40, -262]} /><g transform="translate(960 585)"><Alianca s={1.8} brilho={0} /></g></g>
    <Placa x={960} y={190} s={0.92} w={1130} rot={-1.4} linhas={[["4 COISAS QUE", 140], ["*NÃO TEM NO CÉU*", 158]]} />
  </svg>
);
export const Capa27: React.FC<{ vertical?: boolean }> = ({ vertical }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    {vertical ? <Vertical /> : <Horizontal />}
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>
);
