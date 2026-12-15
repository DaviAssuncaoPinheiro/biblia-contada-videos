import React from "react";
import { AbsoluteFill } from "remotion";
import { DefsCorpo, Em } from "./base";
import { Globi } from "./personagens/globi";
export const Prova: React.FC = () => (
  <AbsoluteFill style={{ background: "#ffe9ec" }}>
    <svg width={1920} height={1080}><DefsCorpo />
      <Em x={500} y={900} s={2.2}><Globi vira={-0.8} /></Em>
      <Em x={1400} y={900} s={2.2}><Globi vira={0.8} /></Em>
    </svg>
  </AbsoluteFill>
);
