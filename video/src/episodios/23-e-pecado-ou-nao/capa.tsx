// Capas do ep. 23. A vertical (1080x1920) é a capa principal: "É PECADO OU NÃO?" com a tia de carimbo erguido e a cerveja.
// O miolo (y 285–1635) cabe no recorte 4:5 do grid.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { F, Ov } from "./comum";
import { Caneca, MesaToalha } from "./elenco1";
import { MarcaPecado, Plaquinha, SalaTia, TextoDestaque, Tia } from "./quiz";
import { Caixa } from "./elenco1";
import { CelularBet } from "./elenco1_bet";
import { Jornal3 } from "./elenco3_horo";
import { CaixaRemedio4 } from "./elenco4_pecas";
import { BalaoXingo } from "./elenco2_objetos";

const L = COR.tinta;

const Obj: React.FC<{ x: number; y: number; rot?: number; s?: number; children: React.ReactNode }> = ({ x, y, rot = 0, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{children}</g>
);

const Vertical: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    {/* sala da tia, ampliada */}
    <g transform="translate(-1330 190) scale(1.62)">
      <SalaTia a={0} />
    </g>
    {/* os assuntos das perguntas, flutuando entre o título e os personagens */}
    <Obj x={185} y={845} rot={-8} s={0.95}><BalaoXingo a={0} x={0} y={0} s={1} rot={0} /></Obj>
    <Obj x={540} y={860} rot={4} s={0.82}><g filter="url(#t2)"><Jornal3 a={0} /></g></Obj>
    <Obj x={905} y={880} rot={9} s={0.52}><g filter="url(#t2)"><CelularBet a={0} /></g></Obj>
    <Obj x={250} y={1075} rot={-6} s={1.15}><g filter="url(#t2)"><CaixaRemedio4 /></g></Obj>
    <Obj x={590} y={1080} rot={5} s={0.66}><g filter="url(#t2)"><Caixa /></g></Obj>
    <MarcaPecado a={1} de={0} x={540} y={890} s={0.55} rot={-10} />
    <MarcaPecado a={1} de={0} x={590} y={1060} s={0.45} rot={8} />
    {/* mesa + cerveja no meio */}
    <g transform="translate(115 670)"><MesaToalha x0={300} x1={560} y0={900} yf={1080} /></g>
    <g transform="translate(545 1575) scale(-1.25 1.25)" filter="url(#t2)"><Caneca a={0} esp={1.2} /></g>
    {/* ovelha (você) com as duas plaquinhas */}
    <g filter="url(#t2)">
      <Ov id="ovCapa" a={0} k={1} x={250} y={1790} s={1.6} expr="surpresa" maoE={[-62, -140]} maoD={[62, -140]}
        objE={<Plaquinha tipo="PECADO" rot={-10} s={0.72} />} objD={<Plaquinha tipo="NAO" rot={10} s={0.72} />} olho={[26, -10]} />
    </g>
    {/* tia à direita, carimbo erguido */}
    <g filter="url(#t2)">
      <Tia id="tiaCapa" a={0} x={870} y={1790} s={1.85} esp expr="firme" maoD={[118, -318]} carimboRot={-22} incl={-3} olho={[-20, -6]} />
    </g>
    {/* título */}
    <g transform="translate(540 500) rotate(-2)" filter="url(#tinta)">
      <path d="M-470 -210 L462 -222 L478 206 L-462 220 Z" fill={COR.papelClaro} stroke={L} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-440 -184 L436 -194 L448 182 L-434 192 Z" fill="none" stroke={L} strokeWidth={3} opacity={0.5} />
      <TextoDestaque txt="*É PECADO*" x={0} y={-20} tam={176} />
      <TextoDestaque txt="OU NÃO?" x={0} y={150} tam={150} />
    </g>
  </svg>
);

const Horizontal: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <SalaTia a={0} />
    <g filter="url(#t2)"><Tia id="tiaC" x={1400} y={1000} s={1.6} a={0} expr="firme" /></g>
  </svg>
);

export const Capa23: React.FC<{ vertical?: boolean }> = ({ vertical }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    {vertical ? <Vertical /> : <Horizontal />}
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>
);
