// Curto 06 — "Deus não deixa tua casa sozinha à noite" (vertical 1080x1920, 30 fps, ~68 s). ESTILO MASCOTE (v2), mesmo motor do curto 05.
// Junta os planos de cada módulo. Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { COR, Quadro, OURO } from "./comum";
import type { Plano } from "./comum";
import { Montagem } from "./montagem";
import { PLANOS_GANCHO } from "./cenasGancho";
import { PLANOS_QUARTO } from "./cenasQuarto";
import { PLANOS_ELISEU } from "./cenasEliseu";
import { PLANOS_FINAL } from "./cenasFinal";
import { PLANOS_CTA } from "./cta";
export { QUADROS_CURTO6 } from "./comum";

export const PLANOS: Plano[] = [...PLANOS_GANCHO, ...PLANOS_QUARTO, ...PLANOS_ELISEU, ...PLANOS_FINAL, ...PLANOS_CTA].sort((x, y) => x.de - y.de);
export const Curto6: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS} semAudio={semAudio} />;
export const INICIOS_CURTO6 = PLANOS.map((p) => p.de);

/** capa vertical: a casinha à noite com o anjo acampado no quintal + título centralizado e contido */
const A_CAPA = 16.4;
export const CapaCurto6: React.FC = () => {
  const p = PLANOS.filter((q) => q.de <= A_CAPA).pop();
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={1080} height={1920} fill="#26304f" />
        {p && <g transform="translate(540 1146) scale(0.92) translate(-540 -1100)">{p.cena(A_CAPA)}</g>}
        <Quadro x={540} y={470} rot={-2} larg={820} linhas={[
          { t: "TUA CASA FICA", tam: 70 },
          { t: "SOZINHA", tam: 120, cor: OURO },
          { t: "QUANDO VOCÊ DORME?", tam: 64 },
        ]} />
      </svg>
      <Papel />
    </AbsoluteFill>
  );
};
