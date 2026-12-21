// Peças comuns do ep. 22 (Estilo Mascote v2): tipo Plano, atalhos (Ov, Ps, H, S_, push), âncoras por palavra (w, wf),
// trecho com HUD de item (noItem) e etiqueta que desvia do HUD (ET). Fundos são desenhados ao vivo (sem PNG próprio).
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { fala, fimPalavra, palavra, T } from "./tempos";

export { H, S_, push, OndaVoz } from "../08-o-que-deus-nao-pode/comum";
export type { Plano } from "../08-o-que-deus-nao-pode/comum";
export { Ov, Ps, F, Escuro } from "../14-trombetas-nao-sao-o-fim/comum";
export { T, palavra, fimPalavra, fala, fimBloco, DURACAO } from "./tempos";

/** âncora no início de uma palavra (n-ésima no bloco); se não achar, cai no início do bloco */
export const w = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
/** âncora no fim de uma palavra */
export const wf = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};

/** trechos com letreiro do item + rastreador (x < 800, y < 300): do item 1 até o fim da objeção, menos o CTA */
/** volta pra história depois do CTA: "Agora volta, porque a segunda | aconteceu na primeira família da Terra" — a parte 3 começa no "aconteceu" */
export const T_VOLTA = w("I2a", "aconteceu") - 0.1;
/** início de cada parte (1..6) — fronteiras fixas entre os agentes */
export const INICIO_PARTE = [0, 0, T.I1a - 0.12, T_VOLTA, T.I3a - 0.12, T.I4a - 0.12, T.O1 - 0.12];
export const noItem = (t: number) => t >= T.I1a - 0.2 && t < T.O1 - 0.2 && !(t >= T.Q1 - 0.2 && t < T_VOLTA);

/** etiqueta; no topo durante os itens, desvia do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 330 && noItem(t)) {
    const wd = texto.length * tam * 0.5 + tam * 0.9;
    if (x - wd / 2 < 1060) x = Math.min(1080 + wd / 2, 1880 - wd / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};

/** pulso que decai depois de cada evento (0..~1) */
export const pulso = (a: number, ts: number[], dec = 7) => ts.reduce((s, b) => (a >= b ? s + Math.exp(-dec * (a - b)) : s), 0);

/** boca sincronizada com um ou mais blocos da narração DO EP. 18 (0..1) */
export const boca = (a: number, ...bs: string[]) => Math.max(...bs.map((b) => fala(b, a)));
