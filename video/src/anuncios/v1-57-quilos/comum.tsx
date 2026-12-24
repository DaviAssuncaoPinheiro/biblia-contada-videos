// Anúncio V1 "57 quilos" — peças comuns: tempos da fala (words.json), tipo dos planos, cores do site e utilidades.
// Decupagem: episodios/anuncio-v1-57-quilos/decupagem.md. Tempos SEMPRE por palavra: w("BLOCO", "palavra", n).
import React from "react";
import { Easing, continueRender, delayRender, staticFile } from "remotion";
import words from "../../../episodios/anuncio-v1-57-quilos/audio/words.json";
import { ir } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { pk } from "../../episodios/07-juizo-final/fx";
import { COR, FONTE } from "../../estilo/tintaPapel";
export { ir, pk, COR, FONTE };

export const FPS = 30;
export type Pt = [number, number];
type Palavra = { text: string; start: number; end: number; block: string };
type Bloco = { id: string; start: number; end: number; speechEnd: number };
export const W = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export type { Palavra };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
export { norm };
/** início (s) da n-ésima ocorrência da palavra no bloco */
export const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
/** fim (s) da n-ésima ocorrência da palavra no bloco */
export const wf = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].end;
};
export const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const TF = Object.fromEntries(W.blocks.map((b) => [b.id, b.speechEnd])) as Record<string, number>;
/** fim da fala + 0,5 s */
export const FIM_FALA = Math.max(...W.blocks.map((b) => b.speechEnd));
export const DURACAO = FIM_FALA + 0.5;
export const QUADROS_ANUNCIO_V1 = Math.round(DURACAO * FPS);
export const PASTA = "anuncios/v1-57-quilos";

// ------------------------------------------------------------------ fontes do site (arquivos locais em public/anuncios/v1-57-quilos/fonts,
// baixados do Google Fonts: o Chromium do render não alcança a internet). Figtree e Source Serif 4 itálico são variáveis (300–900).
export const FIG = "FigtreeV1";
export const SERIF = "SourceSerifV1";
const LATIN = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const LATIN_EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF";
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("fontes do anúncio V1");
  const ff = (nome: string, arq: string, style: string, faixa: string) =>
    new FontFace(nome, `url(${staticFile(`anuncios/v1-57-quilos/fonts/${arq}.woff2`)}) format("woff2")`, { weight: "300 900", style, unicodeRange: faixa }).load().then((f) => { document.fonts.add(f); });
  Promise.all([
    ff(FIG, "figtree-latin", "normal", LATIN), ff(FIG, "figtree-latin-ext", "normal", LATIN_EXT),
    ff(SERIF, "serif-italic-latin", "italic", LATIN), ff(SERIF, "serif-italic-latin-ext", "italic", LATIN_EXT),
  ]).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}

/** cores do site atual (/conheca) */
export const SITE = {
  tinta: "#121214", tinta2: "#3b3a46", roxo: "#4a3f9c", roxoBotao: "#5039b0", roxoBorda: "#33248a", lav: "#f1eefb", lav2: "#ddd6f5", lav3: "#f7f5fd",
  estrela: "#6951ba", laranja: "#e89022", branco: "#ffffff", verde: "#2f7d4f",
} as const;

// ------------------------------------------------------------------ utilidades
export const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const mix = (x: number, y: number, t: number) => x + (y - x) * t;
export const mixP = (p: Pt, r: Pt, k: number): Pt => [mix(p[0], r[0], k), mix(p[1], r[1], k)];
export const f1 = (n: number) => n.toFixed(1);
export const suave = Easing.inOut(Easing.cubic);
export const eo = Easing.out(Easing.cubic);
export const ei = Easing.in(Easing.cubic);
export const back = Easing.out(Easing.back(1.6));
/** ruído determinístico 0..1 */
export const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
/** 0→1 com sobra, começando em t */
export const gesto = (a: number, t: number, d = 0.3) => Easing.bezier(0.34, 1.3, 0.64, 1)(c01((a - t) / d));
/** pulinho 0→1→0 a partir de t */
export const pulinho = (a: number, t: number, d = 0.4) => Math.max(0, Math.sin(c01((a - t) / d) * Math.PI));
/** estrela de 4 pontas */
export const estrela4 = (r: number) => `M0 ${-r} Q${r * 0.18} ${-r * 0.18} ${r} 0 Q${r * 0.18} ${r * 0.18} 0 ${r} Q${-r * 0.18} ${r * 0.18} ${-r} 0 Q${-r * 0.18} ${-r * 0.18} 0 ${-r} Z`;

// ------------------------------------------------------------------ planos
export type Cam = [number, number, number];
/**
 * de = início (s). cena = SVG 1080x1920 debaixo da câmera; cenaHtml = divs debaixo da câmera (celular, cartão);
 * hud = SVG fixo por cima; hudHtml = divs fixas por cima. mundo "tinta" = papel creme (gancho); "site" = branco/lavanda.
 * congela = instantes de hit-stop (a cena para 2 quadros); tremor = deslocamento da câmera.
 */
export type Plano = {
  de: number; mundo: "tinta" | "site"; flash?: boolean;
  cam?: (a: number, de: number, ate: number) => Cam;
  cena?: (a: number) => React.ReactNode; cenaHtml?: (a: number) => React.ReactNode;
  hud?: (a: number) => React.ReactNode; hudHtml?: (a: number) => React.ReactNode;
  congela?: number[]; tremor?: (a: number) => Pt; faixaPreco?: boolean;
};
export const empurra = (z0: number, z1: number, x: number, y: number, x1 = x, y1 = y): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1, (v) => v), ir(a, de, ate, x, x1, (v) => v), ir(a, de, ate, y, y1, (v) => v)];
