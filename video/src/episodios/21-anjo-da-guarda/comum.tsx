// Ep. 21 — "Quase acidente? Não foi sorte." (anjo da guarda) (vertical 1080x1920). Peças comuns: tempos da fala, tipos dos planos. Motor = curto 09.
// Feito seguindo as skills /ig-reel (área segura, 1 ideia por trecho, imagem nova a cada trecho, texto ≤ 6 palavras) e as medidas da cartoon-3d-short (câmera parada ~80%, movimentos que arrancam e desaceleram, quase sem corte seco).
// REGRA: cada módulo (cenas*.tsx, cta.tsx) só mexe no próprio arquivo e importa daqui, de elenco.tsx e de cenarios.tsx.
// Marcas de tempo: cada módulo define as suas com w("BLOCO", "palavra", n) (ver episodios/21-anjo-da-guarda/audio/words.json).
import React from "react";
import { Easing, Img, staticFile, OffthreadVideo, Sequence, Freeze } from "remotion";
import words from "../../../episodios/21-anjo-da-guarda/audio/words.json";
import { COR, FONTE, Etiqueta } from "../../estilo/tintaPapel";
import { amassa, balanco, tremor } from "../../estilo/dinamica";
import { Ov, Ps } from "../14-trombetas-nao-sao-o-fim/comum";
import { Halo } from "../14-trombetas-nao-sao-o-fim/elenco";
import { Brilhos, Em, Impacto, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { PopIn, pk } from "../07-juizo-final/fx";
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
export const QUADROS_EP21 = Math.round((DURACAO + INICIO) * FPS);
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

export const PASTA = "episodios/21-anjo-da-guarda";
/** paleta do ep. 21 (roteiro de cor em claude/roteiro-21-anjo-da-guarda.md) */
export const AZUL_TELA = "#7fd3ff", AZUL_NOITE = "#26304f", NOITE_FUNDA = "#1b2140", DOURADO = "#f2c14e", SOMBRA = "#1d1726", BRASA = "#ff5a3c",
  ROXO_MENTIRA = "#3d2a52", LILAS = "#8e78b8", OURO_ANTIGO = "#d9a441", AURORA = "#f6c9a0",
  /** sala à noite (quadro 0) */ NOITE_SALA = "#2a2340", /** tom da maldição */ ROXO_MALDICAO = "#3a2550", BRILHO_MALDICAO = "#9b6bd1",
  /** corrente */ CORRENTE = "#2b2433", CORRENTE_S = "#4a3d5c", CORRENTE_LUZ = "#7d6b94",
  /** uva verde (Ez 18:2) */ UVA = "#a5cc5e", UVA_S = "#73a23f", /** Judá antigo de Manassés */ JUDA = "#7a3b2e", JUDA_S = "#4f2620",
  /** sala de dia */ PAREDE_DIA = "#f1dfc0", PAREDE_TARDE = "#e9b98c", CAMISETA = "#3f9a8c", CAMISETA_S = "#2f7d71";
/** ÁREA SEGURA (skill /ig-reel): nada importante acima de y=230 nem abaixo de y=1440, e x > 850 livre (botões). Legenda corrida em y≈1385. */
export const SEGURA = { topo: 260, base: 1300, direita: 850, legendaY: 1385 } as const;

// ------------------------------------------------------------------ planos (mesmo contrato do curto 05)
export type Cam = [number, number, number];
/** de = início (s, absoluto). flash=false tira o clarão branco de troca de plano. cena = SVG 1080x1920 debaixo da câmera. html = divs por cima. hud = SVG por cima de tudo (fora da câmera). */
export type Plano = { de: number; flash?: boolean; /** dissolução (s) a partir do plano anterior, 0,2–0,27 s = 6–8 quadros (troca de lugar, regra da cartoon-3d-short) */ xfade?: number; html?: (a: number) => React.ReactNode; fundo?: string; cx?: number; escuro?: (a: number) => number; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
export const leve = (z0 = 1, z1 = 1.06, x = 540, y = 1100): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];


/** paleta do ep. 21 (TUDO DE DIA — o dono do canal vetou cena de noite). Roteiro de cor em claude/roteiro-21-anjo-da-guarda.md */
export const CEU_DIA = "#bfe3f2", CEU_DIA2 = "#e8f5f7", SOL = "#ffe08a", NUVEM = "#fffdf6",
  ASFALTO = "#8f8b86", ASFALTO_S = "#6e6a66", FAIXA = "#fbf7ee", CALCADA = "#eadcc0", CALCADA_S = "#cdb995",
  /** anjo: túnica creme, brilho dourado (nunca branco chapado) */ TUNICA_ANJO = "#fffaf0", LUZ_ANJO = "#ffe9a8", OURO_ANJO = "#f2c14e",
  /** Jacó / Balaão: deserto e estrada de dia */ DESERTO = "#e8c48c", DESERTO_S = "#c99a5e", VINHA = "#7fae4e", VINHA_S = "#5a8a35", MURO = "#c9b393", MURO_S = "#a48d6c",
  /** cela de Pedro: pedra clara inundada da luz do anjo (sem breu) */ PEDRA_CELA = "#cbb89a", PEDRA_CELA_S = "#a8957a", LUZ_CELA = "#f7d98b",
  /** Calvário de manhã */ CALVARIO = "#c9b28a", CEU_MANHA = "#cfe7f0";
