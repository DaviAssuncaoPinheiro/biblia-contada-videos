// Curto 15 — "A ceia perfeita esqueceu o aniversariante" (inspirado em Ap 3:20). Montagem: planos, letreiros, legenda.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { PLANOS, SEM_LEGENDA } from "./cenas";
import { FPS, Legenda15 } from "./comum";
export const Quadro15: React.FC<{ a: number }> = ({ a }) => { let i = 0; while (i < PLANOS.length - 1 && a >= PLANOS[i + 1].de - 0.001) i++; const p = PLANOS[i]; return <AbsoluteFill style={{ background: "#5b4fa8" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}><g key={i}>{p.cena(a)}</g>{p.hud?.(a)}<Legenda15 a={a} fora={SEM_LEGENDA} /></svg></AbsoluteFill>; };
export const Ceia15: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <AbsoluteFill><Quadro15 a={useCurrentFrame() / FPS} />{!semAudio && <Audio src={staticFile("episodios/curto-15-ceia-perfeita/mix.wav")} />}</AbsoluteFill>;
