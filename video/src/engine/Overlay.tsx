// Camadas 2D de ação por cima do mundo: título fixo no topo (prende quem chega no meio), linhas de velocidade
// (corrida / pedra voando), quadros de impacto (inversão preto-e-branco por 2–3 quadros) e barras de cinema.
import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { h } from "./efeitos";

const INK = "#241726";

export type TituloT = { texto: [string, string, string]; de?: number; ate?: number };
/** título fixo no topo: "DAVI" (branco) "vs" (ouro) "GOLIAS" (vermelho) */
export const Titulo: React.FC<{ tt: TituloT; t: number }> = ({ tt, t }) => {
  const { width, height } = useVideoConfig();
  const u = width / 1080;
  if (t < (tt.de ?? 0) || t > (tt.ate ?? 1e9)) return null;
  const k = interpolate(t, [tt.de ?? 0, (tt.de ?? 0) + 0.25], [0, 1], { extrapolateRight: "clamp" });
  const [a, b, c] = tt.texto;
  const st = (cor: string, sz: number): React.CSSProperties => ({ color: cor, fontSize: sz * u, WebkitTextStroke: `${12 * u}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 ${7 * u}px 0 ${INK}` });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: height * 0.045 }}>
      <div style={{ opacity: k, fontFamily: "Montserrat", fontWeight: 800, letterSpacing: 3 * u, display: "flex", alignItems: "baseline", gap: 18 * u, transform: "rotate(-2deg)" }}>
        <span style={st("#FFFFFF", 84)}>{a}</span><span style={st("#E9B949", 60)}>{b}</span><span style={st("#e0453a", 84)}>{c}</span>
      </div>
    </AbsoluteFill>
  );
};

/** linhas de velocidade radiais (anime) entre [t0, t1] com intensidade k; determinístico por quadro */
export const Velocidade: React.FC<{ v: [number, number, number][]; t: number }> = ({ v, t }) => {
  const { width, height, fps } = useVideoConfig();
  const on = v.find(([a, b]) => t >= a && t < b);
  if (!on) return null;
  const [a, b, k] = on;
  const fade = interpolate(t, [a, a + 0.12, b - 0.15, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * k;
  const f = Math.round(t * fps);
  const cx = width / 2, cy = height * 0.45, R = Math.hypot(width, height) * 0.6;
  const lines = Array.from({ length: 70 }, (_, i) => {
    const ang = h(i, f % 4) * Math.PI * 2;
    const r0 = R * (0.42 + 0.25 * h(i, f + 3)), w = 2 + 9 * h(i, f + 7);
    return <line key={i} x1={cx + Math.cos(ang) * r0} y1={cy + Math.sin(ang) * r0} x2={cx + Math.cos(ang) * R} y2={cy + Math.sin(ang) * R}
      stroke="#FFFFFF" strokeOpacity={0.55 + 0.4 * h(i, f + 9)} strokeWidth={w} strokeLinecap="round" />;
  });
  return <AbsoluteFill style={{ opacity: fade }}><svg width={width} height={height}>{lines}</svg></AbsoluteFill>;
};

/** quadros de impacto: inverte a imagem por `d` segundos (efeito "impact frame") */
export const impactoFiltro = (imp: [number, number][], t: number) => imp.some(([t0, d]) => t >= t0 && t < t0 + d);

/** barras de cinema que entram (0..1) nos trechos dados */
export const Barras: React.FC<{ b: [number, number][]; t: number }> = ({ b, t }) => {
  const { height } = useVideoConfig();
  const k = b.reduce((m, [a, z]) => Math.max(m, interpolate(t, [a, a + 0.3, z - 0.3, z], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })), 0);
  if (k <= 0) return null;
  const hh = height * 0.085 * k;
  return (<>
    <AbsoluteFill style={{ top: 0, height: hh, background: "#000" }} />
    <AbsoluteFill style={{ top: height - hh, height: hh, background: "#000" }} />
  </>);
};
