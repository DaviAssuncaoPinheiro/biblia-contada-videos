// Curto 09 — "O diabo não pode entrar na tua casa (as 4 portas)" (vertical 1080x1920, 30 fps, 48,85 s). ESTILO MASCOTE (v2), mesmo motor do curto 08.
// Junta os planos de cada módulo. Área segura da skill /ig-reel: nada importante acima de y=230 nem abaixo de y=1440; x > 850 livre.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { COR } from "./comum";
import type { Cam } from "./comum";
import type { Plano } from "./comum";
import { Montagem } from "./montagem";
import { PLANOS_GANCHO } from "./cenasGancho";
import { PLANOS_ITENS12 } from "./cenasItens12";
import { PLANOS_ITEM3 } from "./cenasItem3";
import { PLANOS_ITEM4 } from "./cenasItem4";
import { PLANOS_FINAL } from "./cenasFinal";
export { QUADROS_CURTO9 } from "./comum";

export const PLANOS: Plano[] = [...PLANOS_GANCHO, ...PLANOS_ITENS12, ...PLANOS_ITEM3, ...PLANOS_ITEM4, ...PLANOS_FINAL].sort((x, y) => x.de - y.de);
export const Curto9: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem planos={PLANOS} semAudio={semAudio} />;
export const INICIOS_CURTO9 = PLANOS.map((p) => p.de);

/** capa vertical = o QUADRO 0 (mesma imagem, mesma câmera, mesma placa "O DIABO NÃO / PODE ENTRAR") */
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
export const CapaCurto9: React.FC = () => <Capa planos={PLANOS} />;
