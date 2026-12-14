// Curto 04 — "O pedaço que o diabo cortou" (Salmo 91 / Mt 4:5-7). Peças comuns: tempos da fala, elenco, tipos dos planos.
// REGRA: cada módulo (cenas*.tsx, cta.tsx) só mexe no próprio arquivo e importa daqui.
import React from "react";
import { Easing, Img, staticFile, OffthreadVideo, Sequence, Freeze } from "remotion";
import words from "../../../episodios/curto-04-salmo-91/audio/words.json";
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
export const INICIO = 0.4;
/** fim do vídeo em segundos de fala (a) */
export const DURACAO = W.total + 0.6;
export const QUADROS_CURTO4 = Math.round((DURACAO + INICIO) * FPS);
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

// ------------------------------------------------------------------ marcas de tempo (palavras-chave)
export const M = {
  // H1 0.00–6.9  "Tem um pedaço do Salmo 91 que o diabo pulou quando citou pra Jesus. E é exatamente o pedaço que fala de você."
  pedacoH: w("H1", "pedaço"), salmoH: w("H1", "Salmo"), diaboH: w("H1", "diabo"), pulouH: w("H1", "pulou"), citouH: w("H1", "citou"), jesusH: w("H1", "Jesus."),
  exatH: w("H1", "exatamente"), pedacoH2: w("H1", "pedaço", 2), falaH: w("H1", "fala"), voceH: w("H1", "você."),
  // N1 7.29–12.44
  deserto: w("N1", "deserto,"), leva: w("N1", "leva"), jerusalem: w("N1", "Jerusalém,"), ponto: w("N1", "ponto"), alto: w("N1", "alto"), templo: w("N1", "templo."),
  // N2 12.64–22.66
  diz: w("N2", "diz:"), seVoce: w("N2", "se"), filho: w("N2", "Filho"), pula: w("N2", "pula."), escrito: w("N2", "escrito:"), deusN2: w("N2", "Deus"),
  anjosN2: w("N2", "anjos"), segurarem: w("N2", "segurarem,"), bater: w("N2", "bater"), pe: w("N2", "pé"), pedra: w("N2", "pedra."),
  // N2b 22.88–27.96
  voceN2b: w("N2b", "você"), agarrou: w("N2b", "agarrou"), salmoN2b: w("N2b", "Salmo"), momento: w("N2b", "momento"), dificil: w("N2b", "difícil,"), conhece: w("N2b", "conhece"), frase: w("N2b", "frase."),
  // N3 28.20–34.74
  abre: w("N3", "abre"), versiculo: w("N3", "versículo"), onze: w("N3", "onze."), eleDiz: w("N3", "Ele"), anjosN3: w("N3", "anjos"), guardar: w("N3", "guardar"),
  emTodos: w("N3", "em"), todos: w("N3", "todos"), caminhos: w("N3", "caminhos."),
  // N4 35.00–37.78
  foi: w("N4", "Foi"), essaParte: w("N4", "essa"), parte: w("N4", "parte"), tirou: w("N4", "tirou."),
  // C1 38.13–48.15 (CTA)
  comenta: w("C1", "Comenta"), eu: w("C1", "EU"), quero: w("C1", "QUERO"), mando: w("C1", "mando"), site: w("C1", "site:"), biblia: w("C1", "Bíblia"), inteira: w("C1", "inteira"),
  historias: w("C1", "histórias,"), quiz: w("C1", "quiz,"), devocional: w("C1", "devocional"), trilhas: w("C1", "trilhas"), semana: w("C1", "semana."),
  primeira: w("C1", "primeira"), graca: w("C1", "graça."),
  // N5 48.43–58.38
  porque1: w("N5", "Por"), tirar: w("N5", "tirar"), isso: w("N5", "isso?"), promessa: w("N5", "promessa"), dono: w("N5", "dono."), comeca: w("N5", "começa"),
  quem: w("N5", "quem"), aquele: w("N5", "aquele"), habita: w("N5", "habita"), esconderijo: w("N5", "esconderijo"), altissimo: w("N5", "Altíssimo."),
  // N6 58.56–65.73
  habitar: w("N6", "Habitar"), visitar: w("N6", "visitar"), aperta: w("N6", "aperta."), eMorar: w("N6", "É", 2), morar: w("N6", "morar."), entao: w("N6", "Então"), pensa: w("N6", "pensa:"),
  voceN6: w("N6", "você"), mora: w("N6", "mora,"), ou: w("N6", "ou"), visita: w("N6", "visita?"),
  // N7 66.06–73.16
  jesusN7: w("N7", "Jesus"), discutiu: w("N7", "discutiu."), respondeu: w("N7", "Respondeu"), outro: w("N7", "outro"), naoPonha: w("N7", "não"), senhor: w("N7", "Senhor,"), prova: w("N7", "prova."),
  // N8 73.34–81.76
  sabe: w("N8", "Sabe"), escolhe: w("N8", "escolhe"), errado: w("N8", "errado"), cobra: w("N8", "cobra"), segurar: w("N8", "segurar?"), foiN8: w("N8", "Foi"), diaboN8: w("N8", "diabo"),
  propos: w("N8", "propôs."), issoN8: w("N8", "Isso", 2), naoFe: w("N8", "não"), fe: w("N8", "fé."), eTeste: w("N8", "É", 3), teste: w("N8", "teste."),
  // F1 82.14–89.30
  masF: w("F1", "Mas"), caminhoF: w("F1", "caminho"), deuF: w("F1", "deu,"), promessaF: w("F1", "promessa"), sua: w("F1", "sua"), inteiraF: w("F1", "inteira:"),
  emF: w("F1", "em"), todosF: w("F1", "todos"), caminhosF: w("F1", "caminhos,"), eleF: w("F1", "Ele"), guarda: w("F1", "guarda."),
  // F2 89.76–96.09
  diaboF: w("F2", "diabo"), tambem: w("F2", "também"), versiculoF: w("F2", "versículo."), eleSo: w("F2", "Ele"), naoLe: w("F2", "lê"), inteiroF: w("F2", "inteiro."),
  agora: w("F2", "Agora"), voceF: w("F2", "você"), sabeF: w("F2", "sabe", 2), pedacoF: w("F2", "pedaço"), cortou: w("F2", "cortou."),
};

// ------------------------------------------------------------------ planos (mesmo contrato do curto 03)
export type Cam = [number, number, number];
/** de = início (s, absoluto). flash=false tira o clarão branco de troca de plano. cena = SVG 1080x1920 debaixo da câmera. html = divs por cima. hud = SVG por cima de tudo (fora da câmera). */
export type Plano = { de: number; flash?: boolean; html?: (a: number) => React.ReactNode; fundo?: string; cx?: number; escuro?: (a: number) => number; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
export const leve = (z0 = 1, z1 = 1.06, x = 540, y = 1100): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];
