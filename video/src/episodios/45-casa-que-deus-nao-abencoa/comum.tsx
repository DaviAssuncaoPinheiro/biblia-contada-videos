// Peças comuns do ep. 45 ("Tem casa que Deus NÃO abençoa"): âncoras por palavra (w, wf), fronteiras das partes, etiqueta que desvia do HUD.
import React from "react";
import { Easing } from "remotion";
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { fala, fimPalavra, palavra, T, WORDS } from "./tempos";

export { H, S_, push, OndaVoz } from "../08-o-que-deus-nao-pode/comum";
export type { Plano } from "../08-o-que-deus-nao-pode/comum";
export { Ov, Ps, F, Escuro } from "../14-trombetas-nao-sao-o-fim/comum";
export { T, palavra, fimPalavra, fala, fimBloco, DURACAO } from "./tempos";

export type Pt = [number, number];
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const lerpP = (p: Pt, r: Pt, k: number): Pt => [lerp(p[0], r[0], k), lerp(p[1], r[1], k)];
/** suave de t0 a t1 (0..1) */
export const suave = (a: number, t0: number, t1: number) => Easing.inOut(Easing.cubic)(k01(a, t0, t1));
/** entra com sobra (0..1, passa um pouco de 1) */
export const salta = (a: number, t0: number, dur = 0.3, sobra = 1.7) => (a < t0 ? 0 : Easing.out(Easing.back(sobra))(k01(a, t0, t0 + dur)));
/** svg de tela cheia (não recorta) */
export const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/** âncora no início de uma palavra (n-ésima no bloco); palavra errada DERRUBA o render (de propósito) */
export const w = (bloco: string, txt: string, n = 1) => palavra(bloco, txt, n);
export const wf = (bloco: string, txt: string, n = 1) => fimPalavra(bloco, txt, n);
export const fimFala = (id: string) => WORDS.blocks.find((x) => x.id === id)!.speechEnd;

/** cortes alinhados ao quadro */
export const D = (t: number) => Math.round(t * 30) / 30;
/** início de cada parte: gancho · i1 a mãe · cta (no meio da casa 1) · volta (Corbã de hoje) · i2 dinheiro dos outros · i3 menos paz · i4 a Bíblia aberta · obj não tem jeito · final Zaqueu */
export const INI = { gancho: 0, i1: D(T.I1a - 0.08), cta: D(T.C1 - 0.12), volta: D(T.I1f - 0.08), i2: D(T.I2a - 0.1), i3: D(T.I3a - 0.1), i4: D(T.I4a - 0.1), obj: D(T.O1 - 0.12), final: D(T.F1 - 0.1) };
/** trechos com letreiro + placar no canto superior esquerdo (x < 900, y < 250) */
export const noItem = (t: number) => (t >= INI.i1 && t < INI.cta) || (t >= INI.volta && t < INI.obj);

/** etiqueta (texto numa faixa de papel); no topo durante os itens, desvia do letreiro */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 300 && noItem(t)) { const wd = texto.length * tam * 0.5 + tam * 0.9; if (x - wd / 2 < 940) x = Math.min(960 + wd / 2, 1880 - wd / 2); }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};
/** pulso que decai depois de cada evento (0..~1) */
export const pulso = (a: number, ts: number[], dec = 7) => ts.reduce((s, b) => (a >= b ? s + Math.exp(-dec * (a - b)) : s), 0);
/** boca sincronizada com um ou mais blocos da narração (0..1) */
export const boca = (a: number, ...bs: string[]) => Math.max(...bs.map((b) => fala(b, a)));
export type Sfx = { t: number; sfx: string; forca?: number };
