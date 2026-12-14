// Curto 04 — "O pedaço que o diabo cortou" (vertical 1080x1920, 30 fps, ~97 s). ESTILO MASCOTE (v2).
// Junta os planos de cada módulo. Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { COR } from "./comum";
import type { Plano } from "./comum";
import { Montagem } from "./montagem";
import { PLANOS_TEMPLO } from "./cenasTemplo";
import { PLANOS_VOCE } from "./cenasVoce";
import { PLANOS_PAGINA } from "./cenasPagina";
import { PLANOS_RESPOSTA } from "./cenasResposta";
import { PLANOS_CTA } from "./cta";
export { QUADROS_CURTO4 } from "./comum";

export const PLANOS: Plano[] = [...PLANOS_TEMPLO, ...PLANOS_VOCE, ...PLANOS_PAGINA, ...PLANOS_RESPOSTA, ...PLANOS_CTA].sort((x, y) => x.de - y.de);
export const Curto4: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS} semAudio={semAudio} />;

/** início de cada plano (para folhas de contato) */
export const INICIOS_CURTO4 = PLANOS.map((p) => p.de);
/** capa vertical: preenchida no fim */
export const CapaCurto4: React.FC = () => (
  <AbsoluteFill style={{ background: COR.papel }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    <Papel />
  </AbsoluteFill>
);
