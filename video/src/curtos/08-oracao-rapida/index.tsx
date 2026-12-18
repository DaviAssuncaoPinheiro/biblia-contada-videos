// Curto 08 — "A oração mais rápida da Bíblia tem três palavras" (vertical 1080x1920, 30 fps, ~70 s). ESTILO MASCOTE (v2), mesmo motor do curto 05.
// Junta os planos de cada módulo. Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { COR } from "./comum";
import type { Cam } from "./comum";
import type { Plano } from "./comum";
import { Montagem } from "./montagem";
import { PLANOS_GANCHO, PLANOS_GANCHO_B, FIM_GANCHO_B } from "./cenasGancho";
import { PLANOS_ITEM1 } from "./cenasItem1";
import { PLANOS_TEMPLO } from "./cenasTemplo";
import { PLANOS_CRUZ } from "./cenasCruz";
import { PLANOS_FINAL } from "./cenasFinal";
import { PLANOS_CTA } from "./cta";
export { QUADROS_CURTO8 } from "./comum";

export const PLANOS: Plano[] = [...PLANOS_GANCHO, ...PLANOS_ITEM1, ...PLANOS_TEMPLO, ...PLANOS_CRUZ, ...PLANOS_FINAL, ...PLANOS_CTA].sort((x, y) => x.de - y.de);
export const Curto8: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS} semAudio={semAudio} />;
export const INICIOS_CURTO8 = PLANOS.map((p) => p.de);

/** variante B do gancho (teste A/B): troca só a abertura (0 → FIM_GANCHO_B), mesmo áudio */
export const PLANOS_B: Plano[] = [...PLANOS_GANCHO_B, ...PLANOS.filter((p) => p.de >= FIM_GANCHO_B)].sort((x, y) => x.de - y.de);
export const Curto8B: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS_B} semAudio={semAudio} />;

/** capa vertical = o QUADRO 0 (mesma imagem, mesma câmera, mesma placa "A ORAÇÃO MAIS RÁPIDA DA BÍBLIA [?][?][?]") */
const A_CAPA = 0.12;
const camCss = ([z, x, y]: Cam): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};
const Capa: React.FC<{ planos: Plano[] }> = ({ planos }) => {
  const ps = [...planos].sort((x, y) => x.de - y.de);
  const i = Math.max(0, ps.findIndex((q, k) => q.de <= A_CAPA && (ps[k + 1]?.de ?? 1e9) > A_CAPA));
  const p = ps[i];
  const cam = p?.cam ? p.cam(A_CAPA, p.de, ps[i + 1]?.de ?? p.de + 3) : ([1, 540, 960] as Cam);
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...camCss(cam) }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{p?.cena(A_CAPA)}</svg>
      </div>
      {p?.html?.(A_CAPA)}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{p?.hud?.(A_CAPA)}</svg>
      <Papel />
    </AbsoluteFill>
  );
};
export const CapaCurto8: React.FC = () => <Capa planos={PLANOS} />;
export const CapaCurto8B: React.FC = () => <Capa planos={PLANOS_B} />;
