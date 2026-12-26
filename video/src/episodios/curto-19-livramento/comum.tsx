// Curto 19 — "Mais 1 passo e ele morre" (Balaão e a jumenta). Tempos da fala, helpers e contrato dos planos (visual dos virais: Tinta e Papel + mascote v2, 2D chapado).
import React from "react";
import { Easing } from "remotion";
import words from "../../../episodios/curto-19-livramento/audio/words.json";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { ir } from "../04-como-vai-ser-o-ceu/kit";
import { pk } from "../07-juizo-final/fx";
import { M } from "../../estilo/v2/ovelha2";
export { React, Easing, COR, FONTE, ir, pk, M };
export const FPS = 30, L = M.linha, VERM = COR.verm, OURO = "#f0c040";
export type Pt = [number, number];
export type Palavra = { text: string; start: number; end: number; block: string };
export const W = words as unknown as { total: number; blocks: { id: string; start: number; end: number }[]; words: Palavra[] };
/** sobra no fim: dá tempo de ler as respostas do grupo e volta ao quadro 0 (loop) */
export const DURACAO = W.total;
export const QUADROS = Math.round(DURACAO * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
export const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
export const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const s_ = Math.sin, c01 = (v: number) => Math.min(1, Math.max(0, v));
export const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3), ei = (t: number) => Math.pow(c01(t), 2.4);
export const mix = (x: number, y: number, t: number) => x + (y - x) * t;
/** 0→1 entre t0 e t1 */
export const k_ = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
/** boca que fala entre dois tempos */
export const fala = (a: number, t0: number, t1: number) => (a > t0 && a < t1 ? 0.35 + 0.65 * Math.abs(s_(a * 13)) : 0);
/** respiração leve pra ninguém ficar congelado */
export const resp = (a: number, k = 0): Pt => [1 + 0.012 * s_(a * 3.4 + k), 1 - 0.016 * s_(a * 3.4 + k)];
export type Cam = [number, number, number];
export const J = { stroke: L, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export type Plano = { de: number; xfade?: number; flash?: boolean; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode; semLegenda?: boolean; legY?: number; /** só mostra legenda que começa neste plano */ legNova?: boolean };
export const leve = (z0 = 1, z1 = 1.05, x = 540, y = 1000): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];
