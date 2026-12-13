// Episódio 1 — Elias no Monte Carmelo (1 Reis 18). Junta mundo, planos, luz, tempos e áudio num EpDef.
import React from "react";
import { Episodio, EpDef } from "../../engine/Episodio";
import { Mundo, ALT_E } from "./mundo";
import { PLANOS, luzEm, fogoLuz, nuvensEm, FLASHES, KICKS, RELAMPAGO, BANNER } from "./planos";
import { WORDS, DURACAO } from "./tempos";

export const EP1: EpDef = {
  criaMundo: () => new Mundo(),
  planos: PLANOS, luzEm, fogoLuz, fogoPos: [ALT_E.x, ALT_E.y, ALT_E.z], nuvensEm,
  flashes: FLASHES, kicks: KICKS, relampago: RELAMPAGO, banner: BANNER,
  audio: "episodios/01-elias-carmelo/mix.wav",
  palavras: WORDS.words,
  destaques: [{ bloco: "C1", texto: "Quatrocentos e cinquenta" }, { bloco: "C10", texto: "fogo" }, { bloco: "C12", texto: "O Senhor é Deus" }],
};
export const FPS = 30;
export const DURACAO_QUADROS = Math.ceil(DURACAO * FPS);
export const Ep1: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Episodio ep={semAudio ? { ...EP1, audio: undefined } : EP1} />;

// ---------------- capa 1280x720: Elias em close à esquerda, coluna de fogo atrás, "450 CONTRA 1" à direita ----------------
import { AbsoluteFill } from "remotion";
export const CAPA_QUADRO = Math.round(77.45 * FPS);
const CAPA: EpDef = {
  ...EP1, audio: undefined, palavras: undefined, banner: undefined, flashes: [], kicks: [],
  planos: [{ nome: "capa", t: 0, cinf: 16, foco: [8.6, 1.6, 1.4], s: () => ({ pos: [10.5, 1.5, 2.85], look: [6.3, 2.35, -1.9], fov: 42, roll: -3 }) }],
};
export const Capa: React.FC = () => (
  <AbsoluteFill>
    <Episodio ep={CAPA} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0) 45%, rgba(20,12,24,.55) 100%)" }} />
    <AbsoluteFill style={{ alignItems: "flex-end", justifyContent: "center", paddingRight: 56 }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 800, textAlign: "right", lineHeight: 0.92, transform: "rotate(-3deg)" }}>
        {[["450", "#E9B949", 210], ["CONTRA", "#FFFFFF", 92], ["1", "#E9B949", 250]].map(([t, c, s]) => (
          <div key={t as string} style={{ fontSize: s as number, color: c as string, WebkitTextStroke: "16px #241726", paintOrder: "stroke fill", textShadow: "0 10px 0 #241726" }}>{t}</div>
        ))}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

// ---------------- capa vertical 720x1280 (Reels/Shorts/TikTok): texto no topo, fogo atrás, Elias embaixo ----------------
const CAPA_V: EpDef = {
  ...CAPA,
  planos: [{ nome: "capa vertical", t: 0, cinf: 14, foco: [8.6, 1.6, 1.4], s: () => ({ pos: [10.2, 1.2, 3.6], look: [7.4, 2.9, 0.4], fov: 64, roll: -2 }) }],
};
export const CapaVertical: React.FC = () => (
  <AbsoluteFill>
    <Episodio ep={CAPA_V} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,12,24,.6) 0%, rgba(0,0,0,0) 42%)" }} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 70 }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 800, textAlign: "center", lineHeight: 0.95, transform: "rotate(-3deg)" }}>
        <div style={{ fontSize: 150, color: "#E9B949", WebkitTextStroke: "13px #241726", paintOrder: "stroke fill", textShadow: "0 8px 0 #241726" }}>450</div>
        <div style={{ fontSize: 64, color: "#FFFFFF", WebkitTextStroke: "10px #241726", paintOrder: "stroke fill", textShadow: "0 6px 0 #241726" }}>CONTRA</div>
        <div style={{ fontSize: 170, color: "#E9B949", WebkitTextStroke: "13px #241726", paintOrder: "stroke fill", textShadow: "0 8px 0 #241726" }}>1</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
