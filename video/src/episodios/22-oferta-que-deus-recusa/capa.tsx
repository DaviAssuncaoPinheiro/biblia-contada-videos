// PROVISÓRIO — o agente do GANCHO substitui (capa 16:9 = quadro 0; capa 9:16 centralizada e contida).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { CenaQuadro0, TituloQuadro0 } from "./quadro0";

export const Capa22: React.FC<{ vertical?: boolean }> = () => (
  <AbsoluteFill style={{ background: COR.papel }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    <CenaQuadro0 t={0} />
    <TituloQuadro0 />
  </AbsoluteFill>
);
