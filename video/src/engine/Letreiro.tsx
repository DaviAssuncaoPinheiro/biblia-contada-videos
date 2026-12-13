// Letreiros na tela (informação visual que prende a atenção): referência bíblica em placa de pergaminho, "voz" grande
// com brilho (ex.: SAMUEL!), carimbo que bate na tela (ex.: PARALISIA DO SONO). Tamanhos relativos à largura do quadro.
import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";

export type LetreiroT = {
  de: number; ate: number; texto: string;
  tipo: "ref" | "voz" | "carimbo" | "fato";
  /** fato: linha pequena abaixo do número (ex.: "6 côvados e um palmo") e referência na fita (ex.: "1 Sm 17:4") */
  sub?: string;
  ref?: string;
  /** fato: entra pela esquerda (-1) ou direita (1) */
  lado?: -1 | 1;
  /** altura do centro (fração da altura do quadro) */
  y?: number;
  cor?: string;
  /** voz: tremor fantasmagórico */
  treme?: boolean;
  tam?: number;
};

const INK = "#241726";

const Um: React.FC<{ l: LetreiroT; t: number }> = ({ l, t }) => {
  const { width, height } = useVideoConfig();
  const u = width / 1080;
  const k = interpolate(t, [l.de, l.de + 0.18, l.ate - 0.25, l.ate], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const age = t - l.de;
  const y = (l.y ?? 0.14) * height;
  let el: React.ReactNode = null;
  if (l.tipo === "ref") {
    const s = interpolate(age, [0, 0.12, 0.24], [0.6, 1.08, 1], { extrapolateRight: "clamp" });
    el = (
      <div style={{
        transform: `scale(${s}) rotate(-2deg)`, opacity: k, background: "#F1E6CF", border: `${7 * u}px solid ${INK}`, borderRadius: 18 * u,
        padding: `${12 * u}px ${44 * u}px`, fontFamily: "Montserrat", fontWeight: 800, fontSize: (l.tam ?? 64) * u, color: "#5E3A24", letterSpacing: 4 * u,
        boxShadow: `0 ${12 * u}px 0 ${INK}, 0 ${22 * u}px ${36 * u}px rgba(0,0,0,.35)`, whiteSpace: "nowrap",
      }}>{l.texto}</div>
    );
  } else if (l.tipo === "carimbo") {
    const s = interpolate(age, [0, 0.1, 0.18], [1.9, 0.94, 1], { extrapolateRight: "clamp" });
    const cor = l.cor ?? "#d8352a";
    el = (
      <div style={{
        transform: `scale(${s}) rotate(-7deg)`, opacity: k * interpolate(age, [0, 0.06], [0, 1], { extrapolateRight: "clamp" }),
        border: `${9 * u}px solid ${cor}`, borderRadius: 14 * u, padding: `${10 * u}px ${30 * u}px`,
        fontFamily: "Montserrat", fontWeight: 800, fontSize: (l.tam ?? 70) * u, color: cor, letterSpacing: 3 * u, whiteSpace: "nowrap",
        background: "rgba(241,230,207,.88)", boxShadow: `0 ${10 * u}px 0 ${INK}`, outline: `${5 * u}px solid ${INK}`,
      }}>{l.texto}</div>
    );
  } else if (l.tipo === "fato") {
    // número grande que entra deslizando com estalo, sub em branco e a referência numa fita de pergaminho
    const lado = l.lado ?? -1;
    const x = interpolate(age, [0, 0.16, 0.26], [lado * 700 * u, -lado * 30 * u, 0], { extrapolateRight: "clamp" });
    const s = interpolate(age, [0.16, 0.24, 0.34], [1.18, 0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) + 0.015 * Math.max(0, age - 0.34);
    const cor = l.cor ?? "#E9B949";
    el = (
      <div style={{ transform: `translateX(${x}px) scale(${s}) rotate(${-3 * lado}deg)`, opacity: k, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontFamily: "Montserrat", fontWeight: 800, fontSize: (l.tam ?? 170) * u, lineHeight: 0.95, color: cor, letterSpacing: 2 * u,
          WebkitTextStroke: `${16 * u}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 ${10 * u}px 0 ${INK}, 0 0 ${40 * u}px rgba(0,0,0,.45)`, whiteSpace: "pre", textAlign: "center" }}>{l.texto}</div>
        {l.sub && <div style={{ marginTop: 6 * u, fontFamily: "Montserrat", fontWeight: 800, fontSize: 50 * u, color: "#FFFFFF", WebkitTextStroke: `${11 * u}px ${INK}`,
          paintOrder: "stroke fill", textShadow: `0 ${6 * u}px 0 ${INK}`, whiteSpace: "nowrap" }}>{l.sub}</div>}
        {l.ref && <div style={{ marginTop: 14 * u, background: "#F1E6CF", border: `${6 * u}px solid ${INK}`, borderRadius: 12 * u, padding: `${6 * u}px ${26 * u}px`,
          fontFamily: "Montserrat", fontWeight: 800, fontSize: 44 * u, color: "#5E3A24", letterSpacing: 3 * u, boxShadow: `0 ${8 * u}px 0 ${INK}`, whiteSpace: "nowrap",
          transform: `rotate(${2 * lado}deg)` }}>📖 {l.ref}</div>}
      </div>
    );
  } else {
    const s = interpolate(age, [0, 0.35], [0.82, 1], { extrapolateRight: "clamp" }) + 0.02 * Math.max(0, age - 0.35);
    const cor = l.cor ?? "#E9B949";
    const jx = l.treme ? Math.sin(t * 53) * 4 * u : 0, jy = l.treme ? Math.cos(t * 47) * 3 * u : 0;
    el = (
      <div style={{
        transform: `translate(${jx}px, ${jy}px) scale(${s})`, opacity: k, textAlign: "center", lineHeight: 1.0,
        fontFamily: "Montserrat", fontWeight: 800, fontSize: (l.tam ?? 120) * u, color: cor, letterSpacing: 6 * u,
        WebkitTextStroke: `${14 * u}px ${INK}`, paintOrder: "stroke fill",
        textShadow: `0 0 ${30 * u}px ${cor}, 0 0 ${70 * u}px ${cor}, 0 ${8 * u}px 0 ${INK}`, whiteSpace: "pre",
      }}>{l.texto}</div>
    );
  }
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start" }}>
      <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center", transform: "translateY(-50%)" }}>{el}</div>
    </AbsoluteFill>
  );
};

export const Letreiros: React.FC<{ l: LetreiroT[]; t: number }> = ({ l, t }) => (
  <>{l.filter((x) => t >= x.de && t < x.ate).map((x, i) => <Um key={i} l={x} t={t} />)}</>
);
