// Curto 14 — "Quatrocentos profetas erraram no mesmo dia" (1Rs 22). Montagem: planos, letreiros, legenda.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { PLANOS, SEM_LEGENDA } from "./cenas";
import { FPS, Legenda14 } from "./comum";
export const Quadro14: React.FC<{ a: number }> = ({ a }) => { let i = 0; while (i < PLANOS.length - 1 && a >= PLANOS[i + 1].de - 0.001) i++; const p = PLANOS[i]; return <AbsoluteFill style={{ background: "#ffa257" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}><g key={i}>{p.cena(a)}</g>{p.hud?.(a)}<Legenda14 a={a} fora={SEM_LEGENDA} /></svg></AbsoluteFill>; };
export const Micaias14: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <AbsoluteFill><Quadro14 a={useCurrentFrame() / FPS} />{!semAudio && <Audio src={staticFile("episodios/curto-14-micaias/mix.wav")} />}</AbsoluteFill>;
