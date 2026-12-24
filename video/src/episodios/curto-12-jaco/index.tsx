// Curto 12 — "Você sabia que um homem já agarrou um anjo?" (Gn 32). Montagem: planos, letreiros, legenda.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { PLANOS, SEM_LEGENDA, kAb, kBe, kC, kCo, kEU, kEs, kH, kLe, kN, kNao, kP, kQ, kQm, kSa, kSe, kSl, kSo, tE1, tE2, tF3 } from "./cenas";
import { B, FPS, w } from "./comum";
import { Legenda } from "./palco";
export { PLANOS };
export const Quadro12: React.FC<{ a: number }> = ({ a }) => { let i = 0; while (i < PLANOS.length - 1 && a >= PLANOS[i + 1].de - 0.001) i++; const p = PLANOS[i]; return <AbsoluteFill style={{ background: "#ff8f54" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}><g key={i}>{p.cena(a)}</g>{p.hud?.(a)}<Legenda a={a} fora={SEM_LEGENDA} /></svg></AbsoluteFill>; };
export const Jaco12: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <AbsoluteFill><Quadro12 a={useCurrentFrame() / FPS} />{!semAudio && <Audio src={staticFile("episodios/curto-12-jaco/mix.wav")} />}</AbsoluteFill>;

// ---------- som: picos nos instantes das ações ----------
type Sfx = { t: number; sfx: string; forca?: number };
const M = 0.7;
export const SFX: Sfx[] = [
  { t: 0.02, sfx: "tambor_hit", forca: 0.6 }, { t: 0.3, sfx: "whoosh" , forca: 0.5 }, { t: 0.68, sfx: "impacto_terra", forca: 0.62 }, { t: 1.12, sfx: "whoosh", forca: 0.5 }, { t: 1.4, sfx: "slam_grande", forca: M }, { t: 1.62, sfx: "freada", forca: 0.4 },
  { t: kSo, sfx: "tum", forca: 0.5 }, { t: kAb, sfx: "tambor_hit", forca: 0.6 },
  { t: w("M1", "irmão"), sfx: "tum", forca: 0.55 }, { t: w("M1", "jurou"), sfx: "pisada", forca: 0.45 }, { t: w("M1", "chegando"), sfx: "pisada", forca: 0.45 }, { t: w("M1", "com", 2) - 0.1, sfx: "corrida", forca: 0.4 }, { t: w("M1", "quatrocentos"), sfx: "tremor_chao", forca: 0.62 },
  { t: kH - 0.5, sfx: "asas", forca: 0.5 }, { t: kH, sfx: "pouso_heroi", forca: M }, { t: kP, sfx: "whoosh", forca: 0.55 }, { t: kC, sfx: "slam", forca: M },
  { t: tE1 + 0.05, sfx: "whoosh", forca: 0.5 }, { t: tE2 + 0.35, sfx: "whoosh_hit", forca: 0.55 }, { t: kN, sfx: "luz", forca: 0.5 },
  { t: kCo, sfx: "impacto_luz", forca: 0.6 }, { t: kSa, sfx: "chicote", forca: 0.62 }, { t: kSa + 0.13, sfx: "tum", forca: 0.6 }, { t: tF3 + 0.14, sfx: "baque", forca: 0.55 },
  { t: kNao, sfx: "slam", forca: M }, { t: kQ, sfx: "pop", forca: 0.35 },
  { t: B.CT + 0.12, sfx: "pop", forca: 0.4 }, { t: kEU + 0.44, sfx: "ding", forca: 0.4 }, { t: w("CT", "mando") - 0.28, sfx: "whoosh", forca: 0.35 }, { t: kLe + 0.1, sfx: "marca_texto", forca: 0.35 }, { t: w("CT", "muda"), sfx: "tum", forca: 0.45 },
  { t: B.P1 - 0.1, sfx: "whoosh_rev", forca: 0.4 }, { t: kQm, sfx: "pop", forca: 0.35 }, { t: kEs, sfx: "pop", forca: 0.35 }, { t: w("P2", "Mentiu", 2), sfx: "tum", forca: 0.55 },
  { t: B.V1 - 0.1, sfx: "whoosh", forca: 0.35 }, { t: w("V1", "Jacó"), sfx: "tum", forca: 0.4 }, { t: kBe - 0.1, sfx: "coral_brilho", forca: 0.55 }, { t: kBe, sfx: "asas", forca: 0.45 },
  { t: w("F1", "Israel"), sfx: "tambor_hit", forca: 0.62 }, { t: kSe, sfx: "tum", forca: 0.45 }, { t: kSl, sfx: "tum", forca: 0.5 },
];
