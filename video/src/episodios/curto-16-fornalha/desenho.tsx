// Curto 16 — monta o quadro: plano da vez → acabamento → legenda.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { H, W } from "./motor";
import { POS0, acaba } from "./gl";
import { FONTE, FPS, legenda } from "./comum";
import { FORA, PLANOS } from "./montagem";
import { capa } from "./capa";
if (typeof document !== "undefined") { const hf = delayRender("fontes"); Promise.all([["fonts/anton-latin.woff2", "U+0000-00FF,U+2013-2026"], ["fonts/anton-latin-ext.woff2", "U+0100-02FF"]].map(([f, u]) => new FontFace(FONTE, `url(${staticFile(f)})`, { unicodeRange: u }).load().then((x) => document.fonts.add(x)))).then(() => continueRender(hf)); }
let base: HTMLCanvasElement | null = null;
export const pinta = (o: CanvasRenderingContext2D, a: number, semLeg = false) => { if (!base) { base = document.createElement("canvas"); base.width = W; base.height = H; } const c = base.getContext("2d")!; c.reset(); let i = 0; while (i < PLANOS.length - 1 && a >= PLANOS[i + 1].de - 0.001) i++; const pos = PLANOS[i].cena(c, a) ?? {}; o.drawImage(acaba(base, a, { ...POS0, ...pos }), 0, 0); PLANOS[i].hud?.(o, a); if (!semLeg) legenda(o, a, FORA); };
export const Fornalha16: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => { const r = useRef<HTMLCanvasElement>(null), f = useCurrentFrame(); useLayoutEffect(() => { pinta(r.current!.getContext("2d")!, f / FPS); }, [f]); return <AbsoluteFill style={{ background: "#120620" }}><canvas ref={r} width={W} height={H} />{!semAudio && <Audio src={staticFile("episodios/curto-16-fornalha/mix.wav")} />}</AbsoluteFill>; };
export const Capa16: React.FC = () => { const r = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const b = document.createElement("canvas"); b.width = W; b.height = H; const p = capa(b.getContext("2d")!, 1.3); r.current!.getContext("2d")!.drawImage(acaba(b, 1.3, { ...POS0, ...p }), 0, 0); }, []); return <AbsoluteFill><canvas ref={r} width={W} height={H} /></AbsoluteFill>; };
