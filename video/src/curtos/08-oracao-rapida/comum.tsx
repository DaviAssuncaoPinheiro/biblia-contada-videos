// Curto 08 — "Tua dor é castigo de Deus? Não." (Jó, o cego de nascença, a conta paga na cruz). Peças comuns: tempos da fala, tipos dos planos.
// REGRA: cada módulo (cenas*.tsx, cta.tsx) só mexe no próprio arquivo e importa daqui, de elenco.tsx e de cenarios.tsx.
// Marcas de tempo: cada módulo define as suas com w("BLOCO", "palavra", n) (ver episodios/curto-08-oracao-rapida/audio/words.json).
import React from "react";
import { Easing, Img, staticFile, OffthreadVideo, Sequence, Freeze } from "remotion";
import words from "../../../episodios/curto-08-oracao-rapida/audio/words.json";
import { COR, FONTE, Etiqueta } from "../../estilo/tintaPapel";
import { amassa, balanco, tremor } from "../../estilo/dinamica";
import { Ov, Ps } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { Halo } from "../../episodios/14-trombetas-nao-sao-o-fim/elenco";
import { Brilhos, Em, Impacto, ir, q } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { PopIn, pk } from "../../episodios/07-juizo-final/fx";
import { Fundo, Quadro, Seta, Celular } from "../../stories/01-site/comum";
import { JESUS2, ANJO2, PELE } from "../../estilo/v2/pessoa2";
export { React, Easing, Img, staticFile, OffthreadVideo, Sequence, Freeze, COR, FONTE, Etiqueta, amassa, balanco, tremor, Ov, Ps, Halo, Brilhos, Em, Impacto, ir, q, PopIn, pk, Fundo, Quadro, Seta, Celular, JESUS2, ANJO2, PELE };

export const FPS = 30;
export type Pt = [number, number];
type Palavra = { text: string; start: number; end: number; block: string };
type Bloco = { id: string; start: number; end: number };
export const W = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export type { Palavra };
/** abertura antes da 1ª palavra (s): o vídeo começa em a = −INICIO; a voz e todos os tempos (M/T/TF) continuam em a = 0+ */
export const INICIO = 0;
/** fim do vídeo em segundos de fala (a) */
export const DURACAO = W.total + 0.35;
export const QUADROS_CURTO8 = Math.round((DURACAO + INICIO) * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** início (s, absoluto) da n-ésima ocorrência da palavra no bloco */
export const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
/** início de cada bloco (s) */
export const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
/** fim da fala de cada bloco (s) */
export const TF = Object.fromEntries(W.blocks.map((b) => [b.id, b.end])) as Record<string, number>;
export const quica = (a: number, amp = 10, f = 1.6) => Math.sin(a * Math.PI * f) * amp;
export const VERM = COR.verm, TINTA = COR.tinta, AMARELO = "#f6d98a", VERDE = "#3f7a52", L = "#3b2416", OURO = "#edbd4f", ROXO = "#4a3466";
export const st = { stroke: L, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

export const PASTA = "curtos/08-oracao-rapida";
/** azul da noite e dourado da presença de Deus / do anjo */
export const AZUL_TELA = "#7fd3ff", AZUL_NOITE = "#26304f", DOURADO = "#f2c14e";

// ------------------------------------------------------------------ planos (mesmo contrato do curto 05)
export type Cam = [number, number, number];
/** de = início (s, absoluto). flash=false tira o clarão branco de troca de plano. cena = SVG 1080x1920 debaixo da câmera. html = divs por cima. hud = SVG por cima de tudo (fora da câmera). */
export type Plano = { de: number; flash?: boolean; html?: (a: number) => React.ReactNode; fundo?: string; cx?: number; escuro?: (a: number) => number; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
export const leve = (z0 = 1, z1 = 1.06, x = 540, y = 1100): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];

/** QUADRO 0 / LOOP (curto 08): o vídeo começa em a = 0 com a VOZ e a AÇÃO já acontecendo (sem silêncio).
 *  Quadro 0 = Pedro afundando no mar em tempestade, em close, + placa "A ORAÇÃO MAIS RÁPIDA / DA BÍBLIA" com 3 caixinhas vazias.
 *  O último plano do final volta a esse mesmo enquadramento para o loop. Ver episodios/curto-08-oracao-rapida/decupagem.md. */
