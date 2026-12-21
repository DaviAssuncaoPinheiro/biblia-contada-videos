// Capas do ep. 23 (provisório: o agente da parte 4 refaz a partir do quadro 0 da parte 1).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { F } from "./comum";
import { SalaTia, Tia } from "./quiz";

export const Capa23: React.FC<{ vertical?: boolean }> = ({ vertical }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    <svg viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"} width={vertical ? 1080 : 1920} height={vertical ? 1920 : 1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <SalaTia a={0} />
      <g filter="url(#t2)"><Tia id="tiaC" x={vertical ? 540 : 1400} y={vertical ? 1500 : 1000} s={1.6} a={0} expr="firme" /></g>
    </svg>
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>
);
