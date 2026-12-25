// Curto 17 — monta o quadro: plano da vez → acabamento → legenda.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { H, W, tintaCor } from "./anime";
import { POS0, acaba } from "../curto-16-fornalha/gl";
import { FONTE, FPS, legenda } from "./comum";
import { FORA, PLANOS } from "./montagem";
if (typeof document !== "undefined") { const hf = delayRender("fontes"); Promise.all([["fonts/anton-latin.woff2", "U+0000-00FF,U+2013-2026"], ["fonts/anton-latin-ext.woff2", "U+0100-02FF"]].map(([f, u]) => new FontFace(FONTE, `url(${staticFile(f)})`, { unicodeRange: u }).load().then((x) => document.fonts.add(x)))).then(() => continueRender(hf)); }
let base: HTMLCanvasElement | null = null;
export const pinta = (o: CanvasRenderingContext2D, a: number, semLeg = false) => { if (!base) { base = document.createElement("canvas"); base.width = W; base.height = H; } const c = base.getContext("2d")!; c.reset(); tintaCor("#1b0d2c"); let i = 0; while (i < PLANOS.length - 1 && a >= PLANOS[i + 1].de - 0.001) i++; const pos = PLANOS[i].cena(c, a) ?? {}; o.drawImage(acaba(base, a, { ...POS0, grao: 0.03, aber: 0.7, ...pos }), 0, 0); PLANOS[i].hud?.(o, a); if (!semLeg) legenda(o, a, FORA); };
export const Eutico17: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => { const r = useRef<HTMLCanvasElement>(null), f = useCurrentFrame(); useLayoutEffect(() => { pinta(r.current!.getContext("2d")!, f / FPS); }, [f]); return <AbsoluteFill style={{ background: "#120620" }}><canvas ref={r} width={W} height={H} />{!semAudio && <Audio src={staticFile("episodios/curto-17-eutico/mix.wav")} />}</AbsoluteFill>; };
