// Curto 25 — "POV: você orou antes de dormir". Tempos, helpers e contrato dos planos (visual mascote v2, 2D chapado, um quarto só).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { ir } from "../04-como-vai-ser-o-ceu/kit";
import { M } from "../../estilo/v2/ovelha2";
import voz from "../../../episodios/curto-25-orou/audio/voz.json";
export { React, COR, FONTE, ir, M };
export const FPS = 30, L = M.linha, VERM = COR.verm;
export type Pt = [number, number];
export type Cam = [number, number, number];
export type Plano = { de: number; cam: (a: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
/** marcos da cena, em segundos. Tudo (imagem, trilha e efeitos) lê daqui e de audio/voz.json */
export const T = voz.marcos;
export const FALA = voz.falas;
export const DURACAO = voz.total, QUADROS = Math.round(DURACAO * FPS);
export const s_ = Math.sin, c01 = (v: number) => Math.min(1, Math.max(0, v));
export const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3), ei = (t: number) => Math.pow(c01(t), 2.4), eio = (t: number) => { const x = c01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const mix = (x: number, y: number, t: number) => x + (y - x) * t;
export const mixP = (p: Pt, q: Pt, t: number): Pt => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
export const k_ = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
/** 0→1 com sobra e assentamento */
export const mola = (a: number, t: number, d = 0.3) => { const x = c01((a - t) / d); return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
export const boca = (a: number, f: { de: number; ate: number }) => (a > f.de - 0.03 && a < f.ate ? 0.4 + 0.6 * Math.abs(s_((a - f.de) * 12.5)) : 0);
export const f = (n: number) => n.toFixed(1);
export const J = { stroke: L, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const G: React.FC<{ x?: number; y?: number; s?: number; sx?: number; sy?: number; r?: number; o?: number; children: React.ReactNode }> = ({ x = 0, y = 0, s = 1, sx = 1, sy = 1, r = 0, o = 1, children }) => (o <= 0 ? null : <g transform={`translate(${f(x)} ${f(y)}) rotate(${r.toFixed(2)}) scale(${(s * sx).toFixed(4)} ${(s * sy).toFixed(4)})`} opacity={o}>{children}</g>);
/** respiração do sono: 0 (vazio) → 1 (cheio). Um ciclo = PASSO_RONCO segundos; a trilha usa o mesmo ciclo */
export const RONCO = DURACAO / 10;
export const sono = (a: number) => { const u = ((a % RONCO) + RONCO) % RONCO / RONCO; return u < 0.45 ? eio(u / 0.45) : 1 - eio((u - 0.45) / 0.55); };
