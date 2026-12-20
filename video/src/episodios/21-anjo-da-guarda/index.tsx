// Ep. 21 — "Quase acidente? Não foi sorte." (anjo da guarda) (vertical 1080x1920, 30 fps, ~2:12). ESTILO MASCOTE (v2), motor do curto 09.
// Junta os planos de cada módulo. Área segura da skill /ig-reel: nada importante acima de y=230 nem abaixo de y=1440; x > 850 livre.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { COR } from "./comum";
import type { Cam, Plano } from "./comum";
import { Montagem } from "./montagem";
import { PLANOS_GANCHO } from "./cenasGancho";
import { PLANOS_ITEM1 } from "./cenasItem1";
import { PLANOS_CTA } from "./cenasCTA";
import { PLANOS_ITEM2 } from "./cenasItem2";
import { PLANOS_ITEM3 } from "./cenasItem3";
import { PLANOS_FINAL } from "./cenasFinal";
export { QUADROS_EP21 } from "./comum";

export const PLANOS: Plano[] = [...PLANOS_GANCHO, ...PLANOS_ITEM1, ...PLANOS_CTA, ...PLANOS_ITEM2, ...PLANOS_ITEM3, ...PLANOS_FINAL].sort((x, y) => x.de - y.de);
export const Anjo21: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS} semAudio={semAudio} />;

/** capa vertical = o QUADRO 0 (mesma imagem, mesma câmera, mesma placa) */
const A_CAPA = 0.3;
const camCss = ([z, x, y]: Cam): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};
export const CapaAnjo21: React.FC = () => {
  const ps = PLANOS;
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
