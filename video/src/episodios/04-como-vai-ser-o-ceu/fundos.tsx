// Composição "Fundos4": cada quadro desenha um fundo de cenas.tsx (sem a camada de papel por cima).
// Gera PNGs em public/ep4/fundos/<nome>.png com: node tools/fundos.mjs Fundos4 ep4
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { FUNDOS } from "./cenas";

export const Fundos4: React.FC = () => {
  const f = useCurrentFrame();
  const [, el] = FUNDOS[Math.min(f, FUNDOS.length - 1)];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} />
        {el}
      </svg>
    </AbsoluteFill>
  );
};
export const NOMES_FUNDOS = FUNDOS.map(([n]) => n);
