// Peças comuns aos planos do ep. 9: fundos (ep9 ou "epN/nome"), etiqueta que desvia do HUD, atalhos.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { COR, Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { NOMES9 } from "./cenas";
import { T } from "./tempos";

export { H, Ov, Ps, S_, push, Gloria, OndaVoz } from "../08-o-que-deus-nao-pode/comum";
export type { Plano } from "../08-o-que-deus-nao-pode/comum";

/** etiqueta; no topo durante os itens, empurra para a direita do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  const noItem = t >= T.I1a - 0.2 && t < T.F1 && !(t >= T.P1 - 0.2 && t < T.I2a - 0.2) && !(t >= T.M1 - 0.2 && t < T.I3a - 0.2);
  if (y < 330 && noItem) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};

/** fundo pré-renderizado: "nome" (ep9, ou papelTopo/fibra do ep4) ou "epN/nome" de outro episódio */
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => {
  const src = n.includes("/") ? n.replace("/", "/fundos/") : `${NOMES9.includes(n) ? "ep9" : "ep4"}/fundos/${n}`;
  return <Img src={staticFile(`${src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />;
};

/** clarão branco (aparição): 1 no instante t, some em dur */
export const Clarao: React.FC<{ a: number; t: number; dur?: number; cor?: string }> = ({ a, t, dur = 0.45, cor = "#fffaf0" }) => {
  if (a < t - 0.04 || a > t + dur) return null;
  const k = a < t ? (a - (t - 0.04)) / 0.04 : 1 - (a - t) / dur;
  return <div style={{ position: "absolute", inset: -200, background: cor, opacity: Math.max(0, Math.min(1, k)) * 0.95 }} />;
};

/** anel de som (voz forte) a partir de vários instantes */
export const Ondas: React.FC<{ a: number; x: number; y: number; ts: number[]; r?: number; cor?: string; dur?: number }> = ({ a, x, y, ts, r = 260, cor = COR.ouro, dur = 1 }) => (
  <g>
    {ts.filter((t) => a >= t && a < t + dur).map((t) => {
      const k = (a - t) / dur;
      return <g key={t}>
        <circle cx={x} cy={y} r={r * (0.3 + k * 1.4)} fill="none" stroke={COR.tinta} strokeWidth={22 * (1 - k)} opacity={1 - k} />
        <circle cx={x} cy={y} r={r * (0.3 + k * 1.4)} fill="none" stroke={cor} strokeWidth={14 * (1 - k)} opacity={1 - k} />
      </g>;
    })}
  </g>
);

/** mostra os filhos só até o instante t (s) */
export const Ate: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  const f = useCurrentFrame();
  return f < q(t) ? <>{children}</> : null;
};
