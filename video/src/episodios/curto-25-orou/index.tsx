// Curto 25 — montagem: uma câmera por plano, título fixo do 1º ao último quadro, papel por cima. O fim emenda no começo.
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { React, COR, FPS } from "./comum";
import type { Cam } from "./comum";
import { PLANOS, Titulo } from "./cenas";
const css = ([z, x, y]: Cam): React.CSSProperties => { const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z); return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" }; };
export const Orou25: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS; let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a + 1e-6) i++; const p = PLANOS[i];
  return <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
    <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...css(p.cam(a)) }}><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g filter="url(#t2)">{p.cena(a)}</g></svg></div></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><g filter="url(#t2)">{p.hud?.(a)}<Titulo /></g></svg>
    <Papel />{!semAudio && <Audio src={staticFile("episodios/curto-25-orou/mix.wav")} />}</AbsoluteFill>;
};
