// Curto 13 — "Você sabia que dois homens já botaram um exército inteiro pra correr?" (1Sm 14). Montagem: planos, letreiros, legenda.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import * as K from "./cenas";
import { PLANOS, SEM_LEGENDA } from "./cenas";
import { B, FPS, Legenda13, w } from "./comum";
export { PLANOS };
export const Quadro13: React.FC<{ a: number }> = ({ a }) => { let i = 0; while (i < PLANOS.length - 1 && a >= PLANOS[i + 1].de - 0.001) i++; const p = PLANOS[i]; return <AbsoluteFill style={{ background: "#74cbee" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}><g key={i}>{p.cena(a)}</g>{p.hud?.(a)}<Legenda13 a={a} fora={SEM_LEGENDA} /></svg></AbsoluteFill>; };
export const Jonatas13: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <AbsoluteFill><Quadro13 a={useCurrentFrame() / FPS} />{!semAudio && <Audio src={staticFile("episodios/curto-13-jonatas/mix.wav")} />}</AbsoluteFill>;
type Sfx = { t: number; sfx: string; forca?: number };
const M = 0.68;
export const SFX: Sfx[] = [
  { t: 0.02, sfx: "choque_espadas", forca: 0.6 }, { t: 0.62, sfx: "choque_espadas", forca: 0.4 }, { t: K.kBot - 0.18, sfx: "whoosh", forca: 0.5 }, { t: K.kBot, sfx: "slam_grande", forca: M }, { t: 2.12, sfx: "slam", forca: 0.6 }, { t: K.tA2 + 0.25, sfx: "corrida", forca: 0.5 }, { t: K.kNem, sfx: "pop", forca: 0.4 },
  { t: K.kJon - 0.06, sfx: "espada_saca", forca: 0.45 }, { t: w("C1", "rei"), sfx: "ding", forca: 0.4 }, { t: K.kInv, sfx: "tambor_hit", forca: 0.6 }, { t: B.C2 + 0.2, sfx: "pisada", forca: 0.4 }, { t: K.tD2 + 0.2, sfx: "exercito_murmurio", forca: 0.35 }, { t: K.kAre, sfx: "tambor_hit", forca: 0.55 },
  { t: K.kCav - 0.3, sfx: "pop", forca: 0.35 }, { t: K.kSoD + 0.12, sfx: "espada", forca: 0.5 }, { t: w("C3", "duas") + 0.12, sfx: "espada", forca: 0.5 }, { t: K.kRei, sfx: "pop", forca: 0.32 }, { t: K.kDele, sfx: "pop", forca: 0.32 },
  { t: B.L1, sfx: "passaros", forca: 0.3 }, { t: K.tF2 + 0.35, sfx: "passos_corrida", forca: 0.4 }, { t: K.tF3 + 0.12, sfx: "whoosh", forca: 0.45 }, { t: w("L1", "Deus"), sfx: "luz", forca: 0.45 }, { t: B.L2, sfx: "tum", forca: 0.5 }, { t: K.kEuC, sfx: "tambor_hit", forca: 0.58 },
  { t: K.kZom - 0.1, sfx: "risada_multidao", forca: 0.38 }, { t: K.kSob, sfx: "tum", forca: 0.5 }, { t: K.tI + 0.08, sfx: "pop", forca: 0.4 }, { t: K.kEU + 0.44, sfx: "ding", forca: 0.4 }, { t: K.kMan - 0.62, sfx: "whoosh", forca: 0.35 }, { t: K.kLe + 0.1, sfx: "marca_texto", forca: 0.35 },
  { t: K.kSin, sfx: "impacto_luz", forca: 0.5 }, { t: K.tK + 0.2, sfx: "pedras", forca: 0.35 }, { t: K.kMao, sfx: "baque", forca: 0.55 }, { t: K.kPe, sfx: "impacto_terra", forca: 0.5 },
  { t: K.tL, sfx: "whoosh", forca: 0.55 }, { t: K.kPous, sfx: "pouso_heroi", forca: M }, ...K.golpes.map((t, i) => ({ t, sfx: i % 2 ? "whoosh_hit" : i === 4 ? "slam_grande" : "espada_golpe", forca: 0.55 })),
  { t: K.kTre, sfx: "tremor_chao", forca: 0.68 }, { t: K.kLut - 0.05, sfx: "slam", forca: 0.55 }, { t: K.kLut + 0.45, sfx: "baque", forca: 0.45 }, { t: K.kLut + 0.95, sfx: "whoosh_hit", forca: 0.42 }, { t: K.kLut + 1.4, sfx: "baque", forca: 0.42 },
  { t: w("F1", "Deus") - 0.05, sfx: "coral_brilho", forca: 0.5 }, { t: K.kIsr, sfx: "sinos_alegria", forca: 0.35 }, { t: K.kDois, sfx: "tambor_hit", forca: 0.58 }, { t: K.tO + 0.1, sfx: "ding", forca: 0.32 }, { t: w("F2", "Mas"), sfx: "whoosh", forca: 0.35 }, { t: K.kCont, sfx: "tum", forca: 0.6 },
];
