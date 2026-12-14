// Curto 04 — "O pedaço que o diabo cortou" (vertical 1080x1920, 30 fps, ~97 s). ESTILO MASCOTE (v2).
// Junta os planos de cada módulo. Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { COR, Quadro, VERM } from "./comum";
import { PaginaSalmo, Tira } from "./pagina";
import { Tentador2 } from "./elenco";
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
/** capa vertical: o Tentador (pequeno, centralizado) segurando a tira cortada ao lado da página do Salmo 91 com o buraco */
export const CapaCurto4: React.FC = () => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <radialGradient id="capaLuz" cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#fff4d6" stopOpacity={0.9} />
          <stop offset="1" stopColor="#eadfc6" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#capaLuz)" />
      <g transform="translate(400 1140) rotate(-5) scale(0.6)"><PaginaSalmo corte={1} /></g>
      <g transform="translate(700 1480) scale(1.18)" filter="url(#t2)">
        <Tentador2 id="capaT" expr="sorri" maoE={[-58, -132]} maoD={[150, -330]} vira={-0.35}
          objD={<g transform="translate(-4 -30) rotate(-62) scale(0.32)"><Tira verso /></g>} />
      </g>
      <Quadro x={540} y={540} rot={-2} larg={760} linhas={[
        { t: "O PEDAÇO QUE", tam: 84 },
        { t: "O DIABO CORTOU", tam: 96, cor: VERM },
        { t: "DO SALMO 91", tam: 70 },
      ]} />
    </svg>
    <Papel />
  </AbsoluteFill>
);
