// Capas do ep. 25: ovelhinha com a foto da vó, de manhã, na cozinha. Vertical (1080x1920) = capa do Reel, miolo dentro do recorte central; horizontal = quadro 16:9.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { F, Ov } from "./comum";
import { Cozinha, FotoVo, Placa } from "./kit25";

const L = MASC.linha;
const Casco: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-34 -18 Q-34 -40 0 -40 Q34 -40 34 -18 L30 22 Q0 34 -30 22 Z" fill={MASC.casco} stroke={L} strokeWidth={5} /><path d="M0 -8 L0 26" stroke={L} strokeWidth={4.5} strokeLinecap="round" /></g>;

const Vertical: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(-60 -40) scale(1.84)"><Cozinha a={0} retrato={false} gel={false} /></g>
    <rect width={1080} height={1920} fill="#fff4d8" opacity={0.3} />
    <ellipse cx={540} cy={1240} rx={560} ry={560} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ov id="cv" a={0} k={1} x={540} y={1870} s={3.4} expr="surpresa" vira={0} olho={[0, 0]} maoE={[-58, -76]} maoD={[58, -76]} orelha={0.1} />
      <g transform="translate(540 1590) rotate(-2)"><FotoVo id="cv" w={352} h={416} brilho={0.3} /></g>
      <Casco x={352} y={1640} s={1.6} rot={8} /><Casco x={730} y={1634} s={1.6} rot={-8} />
    </g>
    <Placa x={540} y={510} w={1010} rot={-1.6} linhas={[["QUEM JÁ MORREU", 142], ["*TÁ TE VENDO?*", 172]]} />
  </svg>
);
const Horizontal: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(-230 -150) scale(1.28)"><Cozinha a={0} retrato={false} gel={false} /></g>
    <rect width={1920} height={1080} fill="#fff4d8" opacity={0.28} />
    <g filter="url(#t2)">
      <Ov id="ch" a={0} k={1} x={740} y={1270} s={2.72} expr="surpresa" vira={0.12} olho={[4, -8]} maoE={[-58, -92]} maoD={[118, -116]} orelha={0.1} />
      <g transform="translate(1236 830) rotate(4)"><FotoVo id="ch" w={296} h={360} brilho={0.3} /></g><Casco x={1066} y={940} s={1.35} rot={-14} />
    </g>
    <Placa x={960} y={222} w={1130} rot={-1.2} linhas={[["QUEM JÁ MORREU", 160], ["*TÁ TE VENDO?*", 188]]} />
  </svg>
);
export const Capa25: React.FC<{ vertical?: boolean }> = ({ vertical }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    {vertical ? <Vertical /> : <Horizontal />}
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>
);
