// Episódio 2 — O vulto da noite (Jó 4; Jó 42:7; 1 Samuel 3; Romanos 8:1; Salmo 4:8). Vertical 1080x1920.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Episodio, EpDef } from "../../engine/Episodio";
import { Mundo } from "./mundo";
import { PLANOS, luzEm, fogoLuz, fogoPos, solFixo, nuvensEm, FLASHES, KICKS, RELAMPAGO, LETREIROS, SEM_LEGENDA } from "./planos";
import { WORDS, DURACAO } from "./tempos";

export const EP2: EpDef = {
  criaMundo: () => new Mundo(),
  planos: PLANOS, luzEm, fogoLuz, fogoPos, solFixo, nuvensEm,
  flashes: FLASHES, kicks: KICKS, relampago: RELAMPAGO, letreiros: LETREIROS, semLegenda: SEM_LEGENDA,
  audio: "episodios/02-vulto-da-noite/mix.wav",
  palavras: WORDS.words,
  destaques: [
    { bloco: "C1", texto: "alguém no quarto" }, { bloco: "C5", texto: "vulto" }, { bloco: "C8", texto: "redemoinho" },
    { bloco: "C10", texto: "nenhuma condenação" }, { bloco: "C11", texto: "Jesus" },
  ],
};
export const FPS2 = 30;
export const DURACAO_QUADROS2 = Math.ceil(DURACAO * FPS2);
export const Ep2: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Episodio ep={semAudio ? { ...EP2, audio: undefined } : EP2} />;

// ---------------- capa vertical 720x1280: o vulto ao pé da cama, título no topo ----------------
const CAPA2: EpDef = {
  ...EP2, audio: undefined, palavras: undefined, letreiros: [], flashes: [], kicks: [],
  planos: [{ nome: "capa", t: 0, cinf: 12, foco: [0, 0.76, -1.92], s: () => ({ pos: [-1.2, 1.2, -1.95], look: [0.35, 1.25, -1.5], fov: 66, roll: 3 }) }],
};
export const Capa2: React.FC = () => (
  <AbsoluteFill>
    <Episodio ep={CAPA2} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,6,16,.7) 0%, rgba(0,0,0,0) 40%)" }} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 60 }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 800, textAlign: "center", lineHeight: 0.98, transform: "rotate(-3deg)" }}>
        {([["VOCÊ JÁ", "#FFFFFF", 64], ["ACORDOU", "#FFFFFF", 92], ["SEM SE", "#E9B949", 92], ["MEXER?", "#E9B949", 118]] as const).map(([t, c, s]) => (
          <div key={t} style={{ fontSize: s, color: c, WebkitTextStroke: "12px #241726", paintOrder: "stroke fill", textShadow: "0 8px 0 #241726" }}>{t}</div>))}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
