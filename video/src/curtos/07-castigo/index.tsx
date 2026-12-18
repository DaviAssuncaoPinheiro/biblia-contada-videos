// Curto 07 — "Tua dor é castigo de Deus? Não." (vertical 1080x1920, 30 fps, ~70 s). ESTILO MASCOTE (v2), mesmo motor do curto 05.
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
import { PLANOS_ITEM1 } from "./cenasItem1";
import { PLANOS_JO } from "./cenasJo";
import { PLANOS_CEGO } from "./cenasCego";
import { PLANOS_FINAL } from "./cenasFinal";
import { PLANOS_CTA } from "./cta";
export { QUADROS_CURTO7 } from "./comum";

export const PLANOS: Plano[] = [...PLANOS_GANCHO, ...PLANOS_ITEM1, ...PLANOS_JO, ...PLANOS_CEGO, ...PLANOS_FINAL, ...PLANOS_CTA].sort((x, y) => x.de - y.de);
export const Curto7: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS} semAudio={semAudio} />;
export const INICIOS_CURTO7 = PLANOS.map((p) => p.de);

/** capa vertical: o Carneiro na cozinha de madrugada + título centralizado e contido (A_CAPA ajustar depois das cenas) */
const A_CAPA = 24.2;
export const CapaCurto7: React.FC = () => {
  const p = PLANOS.filter((q) => q.de <= A_CAPA).pop();
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={1080} height={1920} fill="#26304f" />
        {p && <g transform="translate(540 1146) scale(0.92) translate(-540 -1100)">{p.cena(A_CAPA)}</g>}
        <Quadro x={540} y={470} rot={-2} larg={820} linhas={[
          { t: "TUA DOR É", tam: 70 },
          { t: "CASTIGO", tam: 120, cor: OURO },
          { t: "DE DEUS?", tam: 70 },
        ]} />
      </svg>
      <Papel />
    </AbsoluteFill>
  );
};
