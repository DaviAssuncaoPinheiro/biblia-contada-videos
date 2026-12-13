// Texto de apoio (genérico, para qualquer episódio): faixa de papel embaixo, centro, com *destaque* em vermelho.
// Cada frase entra na palavra-âncora e fica até a próxima (máx. 4,5 s), até `ate` ou até a próxima virada de página.
import React from "react";
import { Easing, interpolate, spring } from "remotion";
import { COR, FONTE } from "./tintaPapel";

export type Ap = { t: number; txt: string; ate?: number };
const FPS = 30;

export const montaApoio = (L: Ap[], viradas: number[] = []) =>
  L.map((x, i) => {
    const prox = L[i + 1]?.t ?? Infinity;
    const vir = viradas.find((v) => v > x.t + 0.01) ?? Infinity;
    const ate = Math.min(x.ate ?? Infinity, prox - 0.05, vir - 0.15, x.t + 4.5);
    return { ...x, ate, emenda: ate >= prox - 0.05 };
  });

const partes = (s: string) => s.split("*").map((p, i) => ({ p, d: i % 2 === 1 })).filter((x) => x.p);

export const FaixaApoio: React.FC<{ a: number; lista: ReturnType<typeof montaApoio>; y?: number; tam?: number }> = ({ a, lista, y = 992, tam = 62 }) => {
  const i = lista.findIndex((x) => a >= x.t - 0.05 && a < x.ate);
  if (i < 0) return null;
  const x = lista[i];
  const k = spring({ frame: Math.round((a - x.t + 0.05) * FPS), fps: FPS, config: { damping: 13, stiffness: 240 } });
  const sai = x.emenda ? 1 : interpolate(a, [x.ate - 0.12, x.ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  const n = x.txt.replace(/\*/g, "").length;
  const wd = n * tam * 0.5 + tam * 1.1, h = tam * 1.32, rot = i % 2 ? 1.2 : -1.4;
  return (
    <g filter="url(#tinta)" transform={`translate(960 ${y}) rotate(${rot}) scale(${0.65 + 0.35 * k})`} opacity={Math.min(1, k * 2) * sai}>
      <path d={`M${-wd / 2 - 4} ${-h / 2 + 3} L${wd / 2 + 2} ${-h / 2 - 2} L${wd / 2 + 5} ${h / 2 + 1} L${-wd / 2 - 2} ${h / 2 + 4} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} textAnchor="middle" letterSpacing={1}>
        {partes(x.txt).map((p, j) => <tspan key={j} fill={p.d ? COR.verm : COR.tinta}>{p.p}</tspan>)}
      </text>
    </g>
  );
};
