// Anúncio V2 — peças comuns: tempos da fala (words.json), tipos de plano, cores do site, fontes e utilidades de tempo.
// Decupagem: episodios/anuncio-v2-sentimentos/decupagem.md. Todo tempo forte vem de w("BLOCO", "palavra", n).
import React from "react";
import { Easing, continueRender, delayRender, staticFile } from "remotion";
import words from "../../../episodios/anuncio-v2-sentimentos/audio/words.json";
import { ir, q, pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { pk } from "../../episodios/07-juizo-final/fx";
export { ir, q, pisca, pk, Easing };

export const FPS = 30;
export type Pt = [number, number];
export type Palavra = { text: string; start: number; end: number; block: string };
type Bloco = { id: string; start: number; end: number; speechEnd?: number };
export const W = words as { total: number; blocks: Bloco[]; words: Palavra[] };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** início (s) da n-ésima ocorrência da palavra no bloco */
export const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
export const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
const FIM_FALA = Math.max(...W.words.map((x) => x.end), ...W.blocks.map((b) => b.speechEnd ?? b.end));
/** duração: fim do áudio da voz (words.json "total", fala + 0,4 s de respiro) + 0,5 s — igual à mix (som.json mix.dur) */
export const DURACAO = Math.max(FIM_FALA, W.total) + 0.5;
export const QUADROS = Math.round(DURACAO * FPS);

/** início do produto (troca de estilo: mascote → site) */
export const T_PRODUTO = T.P1 - 0.09;
/** início da oferta */
export const T_OFERTA = T.O1 - 0.12;

// ------------------------------------------------------------------ cores
/** site atual (web/app/globals.css + design/criativos/capturas) */
export const SITE = {
  fundo: "#f7f5fd", lav1: "#f1eefb", lav2: "#ddd6f5", tinta: "#121214", suave: "#4b4a57", roxo: "#4a3f9c", botao: "#5038b3", botaoBorda: "#3b2a8c",
  estrela: "#6951ba", laranja: "#e89022", branco: "#ffffff",
} as const;
/** traço do mascote */
export const L = "#3b2416";
export const OURO = "#f2c14e";

// ------------------------------------------------------------------ fontes do site (arquivos locais em public/anuncios/v2-sentimentos/fontes)
export const FIG = "Figtree V2";
export const SERIF = "Source Serif V2";
const fontes = (() => {
  if (typeof document === "undefined") return null;
  const h = delayRender("fontes do anúncio V2");
  const f = (fam: string, arq: string, peso: string, estilo = "normal") => new FontFace(fam, `url(${staticFile(`anuncios/v2-sentimentos/fontes/${arq}`)}) format("woff2")`, { weight: peso, style: estilo });
  const faces = [f(FIG, "figtree-latin-var.woff2", "300 900"), f(SERIF, "sourceserif4-latin-italic-var.woff2", "200 900", "italic")];
  Promise.all(faces.map((x) => x.load())).then((l) => { l.forEach((x) => document.fonts.add(x)); continueRender(h); }).catch((e) => { console.error(e); continueRender(h); });
  return true;
})();
export const FONTES_OK = fontes;

// ------------------------------------------------------------------ planos (mesmo contrato dos curtos)
export type Cam = [number, number, number];
/** de = início (s). cena = SVG 1080x1920 debaixo da câmera. html = divs por cima. hud = SVG por cima (fora da câmera). site = estilo do site (sem papel). */
export type Plano = { de: number; flash?: boolean; site?: boolean; fundo?: string; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; html?: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };

// ------------------------------------------------------------------ utilidades
export const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const mix = (x: number, y: number, t: number) => x + (y - x) * t;
export const mixP = (p: Pt, r: Pt, k: number): Pt => [mix(p[0], r[0], k), mix(p[1], r[1], k)];
export const suave = Easing.inOut(Easing.cubic);
export const saiDe = Easing.out(Easing.cubic);
export const volta = Easing.out(Easing.back(1.5));
/** hash 0..1 */
export const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
/** gesto 0→1 com sobra que começa em t */
export const gesto = (a: number, t: number, d = 0.3) => Easing.bezier(0.34, 1.3, 0.64, 1)(c01((a - t) / d));
/** pulinho 0→1→0 que começa em t */
export const pulinho = (a: number, t: number, d = 0.4) => Math.max(0, Math.sin(c01((a - t) / d) * Math.PI));
/** entra em t (0→1 com volta) e sai em `ate` (1→0) */
export const entraSai = (a: number, t: number, ate = 1e9, d = 0.32, ds = 0.2) => volta(c01((a - t) / d)) * (1 - Easing.in(Easing.cubic)(c01((a - ate) / ds)));
export const st = { stroke: L, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
export const QUADRO = q;
