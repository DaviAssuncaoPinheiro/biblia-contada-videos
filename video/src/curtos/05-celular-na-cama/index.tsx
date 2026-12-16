// Curto 05 — "Tem um terceiro na cama" (vertical 1080x1920, 30 fps, ~87 s). ESTILO MASCOTE (v2).
// Junta os planos de cada módulo. Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { COR, Quadro, VERM } from "./comum";
import type { Plano } from "./comum";
import { Montagem } from "./montagem";
import { PLANOS_GANCHO } from "./cenasGancho";
import { PLANOS_RAPOSAS } from "./cenasRaposas";
import { PLANOS_PASSOS } from "./cenasPassos";
import { PLANOS_CTA } from "./cta";
export { QUADROS_CURTO5 } from "./comum";

export const PLANOS: Plano[] = [...PLANOS_GANCHO, ...PLANOS_RAPOSAS, ...PLANOS_PASSOS, ...PLANOS_CTA].sort((x, y) => x.de - y.de);
export const Curto5: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS} semAudio={semAudio} />;

/** início de cada plano (para folhas de contato) */
export const INICIOS_CURTO5 = PLANOS.map((p) => p.de);

/** capa vertical: o quadro de abertura (casal de costas, cada um no celular, o Terceiro de touca no meio) + título centralizado */
const A_CAPA = 3.0;
export const CapaCurto5: React.FC = () => {
  const p = [...PLANOS_GANCHO].sort((x, y) => x.de - y.de).filter((q) => q.de <= A_CAPA).pop()!;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={1080} height={1920} fill="#34478e" />
        <g transform="translate(540 1146) scale(0.95) translate(-540 -1100)">{p.cena(A_CAPA)}</g>
        <Quadro x={540} y={470} rot={-2} larg={820} linhas={[
          { t: "TEM UM", tam: 74 },
          { t: "TERCEIRO", tam: 120, cor: VERM },
          { t: "NA CAMA DE VOCÊS", tam: 70 },
        ]} />
      </svg>
      <Papel />
    </AbsoluteFill>
  );
};
