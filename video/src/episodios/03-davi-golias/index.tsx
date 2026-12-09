// Episódio 3 — Davi e Golias (1 Samuel 17; 2 Sm 21). Vertical 1080x1920, 98,5 s.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Episodio, EpDef } from "../../engine/Episodio";
import { LUZ_ELA } from "./mundo";
import { criaMundo, PLANOS, T_IMPACTO, T_CHAO, T_DROP, T_SOLTA, T_REPLAY_CHAO, T_CORRE } from "./direcao";
import { LETREIROS, SEM_LEGENDA, DESTAQUES } from "./letreiros";
import { WORDS, DURACAO, palavra as w, T } from "./tempos";

const passos: [number, number][] = [];
for (let t = w("N6", "avançou") - 0.3; t < T_SOLTA; t += 0.62) passos.push([t, 0.45]);

export const EP3: EpDef = {
  criaMundo, planos: PLANOS, luzEm: () => LUZ_ELA,
  letreiros: LETREIROS, semLegenda: SEM_LEGENDA, destaques: DESTAQUES,
  audio: "episodios/03-davi-golias/mix.wav",
  palavras: WORDS.words,
  titulo: { texto: ["DAVI", "vs", "GOLIAS"], de: 0 },
  kicks: [
    [0.0, 1.0], [1.79, 0.6], [4.49, 0.6], [T.G1, 1.5], [w("G1", "COMIGO!"), 0.8], [32.71, 0.9], [35.86, 1.1], [51.76, 1.7],
    [55.73, 1.2], [T_DROP, 1.4], [w("D3", "Exércitos!"), 0.9], ...passos, [T_IMPACTO, 2.2], [T_CHAO, 2.6], [T_REPLAY_CHAO, 1.8],
  ],
  flashes: [
    [0, 0.35, 0.12], [T.G1, 0.25, 0.1], [w("D2", "leão") - 0.05, 0.6, 0.14], [w("D2", "urso") - 0.05, 0.6, 0.14], [w("D2", "E") - 0.03, 0.5, 0.12],
    [T_DROP, 0.55, 0.4], [T_IMPACTO, 0.8, 0.16], [T_CHAO, 0.35, 0.2],
  ],
  impactos: [[T.G1, 0.067], [51.76, 0.067], [T_IMPACTO, 0.1], [T_CHAO, 0.067]],
  velocidade: [[T_CORRE, T_SOLTA, 0.75], [T_DROP, T_DROP + 0.5, 0.5]],
  barras: [[T_SOLTA - 0.1, T_CHAO + 0.6]],
};
export const FPS3 = 30;
export const DURACAO_QUADROS3 = Math.ceil(DURACAO * FPS3);
export const Ep3: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Episodio ep={semAudio ? { ...EP3, audio: undefined } : EP3} />;

// ---------------- capa vertical 720x1280: Davi pequeno diante do gigante ----------------
const CAPA3: EpDef = { ...EP3, audio: undefined, palavras: undefined, letreiros: [], flashes: [], kicks: [], titulo: undefined, impactos: [], velocidade: [], barras: [] };
export const Capa3: React.FC<{ quadro?: number }> = () => (
  <AbsoluteFill>
    <Episodio ep={CAPA3} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 95% 26% at 50% 58%, rgba(20,10,8,.6) 0%, rgba(0,0,0,0) 100%)" }} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 610 }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 800, textAlign: "center", lineHeight: 0.98, transform: "rotate(-3deg)" }}>
        {([["TE ACHARAM", "#FFFFFF", 54], ["PEQUENO", "#E9B949", 92], ["DEMAIS?", "#E9B949", 92]] as const).map(([t, c, s]) => (
          <div key={t} style={{ fontSize: s, color: c, WebkitTextStroke: "10px #241726", paintOrder: "stroke fill", textShadow: "0 7px 0 #241726" }}>{t}</div>))}
      </div>
      <div style={{ marginTop: 34, fontFamily: "Montserrat", fontWeight: 900, fontSize: 50, letterSpacing: 2, color: "#FFFFFF", background: "#241726", padding: "8px 26px 10px", borderRadius: 14, border: "4px solid #E9B949", transform: "rotate(-3deg)", boxShadow: "0 7px 0 rgba(0,0,0,.45)" }}>
        DAVI <span style={{ color: "#E0402E" }}>X</span> GOLIAS
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
