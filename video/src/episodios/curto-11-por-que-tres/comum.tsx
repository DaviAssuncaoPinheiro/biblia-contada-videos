// Curto 11 — "Maria perdeu Jesus por três dias. Duas vezes. Por que três?". Vertical 1080x1920, teatro de papel em profundidade, tudo claro, ovelhinha em TODAS as cenas.
import React from "react";
import { Easing } from "remotion";
import words from "../../../episodios/curto-11-por-que-tres/audio/words.json";
import { M } from "../../estilo/v2/ovelha2";

export type Pt = [number, number];
export type Palavra = { text: string; start: number; end: number; block: string };
export const W = words as { total: number; blocks: { id: string; start: number; end: number }[]; words: Palavra[] };
export const FPS = 30, DURACAO = Math.round(W.total * 30) / 30, QUADROS = Math.round(DURACAO * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "");
const acha = (b: string, txt: string, n = 1) => { const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt)); if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`); return l[n - 1]; };
/** início / fim da n-ésima ocorrência de uma palavra no bloco (s) */
export const w = (b: string, t: string, n = 1) => acha(b, t, n).start;
export const wf = (b: string, t: string, n = 1) => acha(b, t, n).end;
export const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const D = (t: number) => Math.round(t * FPS) / FPS;

export const L = M.linha, s_ = Math.sin;
export const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const suave = (a: number, t0: number, t1: number) => Easing.inOut(Easing.cubic)(k01(a, t0, t1));
export const salta = (a: number, t0: number, dur = 0.3, sobra = 1.7) => (a < t0 ? 0 : Easing.out(Easing.back(sobra))(k01(a, t0, t0 + dur)));
/** pulo: sobe e desce uma vez a partir de t0 */
export const pulo = (a: number, t0: number, alt = 40, dur = 0.42) => { const k = k01(a, t0, t0 + dur); return alt * 4 * k * (1 - k); };
export const cor2 = (x: string, y: string, k: number) => { const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `#${[0, 1, 2].map((i) => Math.round(lerp(h(x, i), h(y, i), k)).toString(16).padStart(2, "0")).join("")}`; };

export type Cam = [number, number, number];
export type Plano = { de: number; xf?: number; cam?: (a: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
export type Sfx = { t: number; sfx: string; forca?: number };
