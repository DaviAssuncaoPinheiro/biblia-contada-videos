// Peças comuns do ep. 23 (Estilo Mascote v2): tipo Plano, atalhos (Ov, Ps, H, S_, push), âncoras por palavra (w, wf),
// trechos com HUD (noItem), etiqueta que desvia do HUD (ET), fronteiras das partes, instante do veredito de cada pergunta.
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { fala, fimPalavra, palavra, T, WORDS } from "./tempos";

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
/** fim da fala de um bloco */
export const fimFala = (id: string) => WORDS.blocks.find((x) => x.id === id)!.speechEnd;

/** CTA (ovelha mostra o app no celular): entre a pergunta 1 e a 2 — de P1 até o "Dois:" */
export const T_CTA = T.P1 - 0.12;
export const T_FIM_CTA = T.Q2 - 0.12;
/** re-gancho "Agora, a que mais divide a igreja" — a parte 5 começa nele */
export const T_VOLTA = T.P2 - 0.1;
/** deslocamento dos tempos fixos (em segundos) que as cenas tinham antes de o CTA ir para depois da pergunta 1:
 *  de Q2 até R5b (DT1) e de P2 em diante (DT2) */
export const DT1 = T.Q2 - 39.833;
export const DT2 = T.P2 - 110.016;

/** início de cada parte (1..7) — fronteiras fixas entre os agentes. Índice 0 não usado. */
export const INICIO_PARTE = [0, 0, T.Q1 - 0.12, T.Q3 - 0.12, T.Q5 - 0.12, T_VOLTA, T.Q8 - 0.12, T.O1 - 0.12];

/** instante do VEREDITO (carimbo grande) de cada pergunta 1..10 (índice 0 não usado) */
export const T_VER = [
  0,
  w("R1", "Depende"), w("R2", "É.", 2), w("R3", "Não."), w("R4", "É."), w("R5", "Não."),
  w("R6", "É."), w("R7", "Não."), w("R8", "Depende."), w("R9", "Depende."), w("R10", "É", 2),
];
/** janela do PALPITE (HUD "E AÍ?"): do fim da pergunta até o começo da resposta */
export const PALPITE = [0, ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => [fimFala(`Q${n}`) - 0.25, T[`R${n}`] + 0.1] as [number, number])];
export const noPalpite = (t: number) => PALPITE.slice(1).some((p) => Array.isArray(p) && t >= p[0] && t < p[1]);

/** trechos com letreiro + placar (x < 820, y < 300): das perguntas até o fim da 10ª, menos o CTA */
export const noItem = (t: number) => t >= T.Q1 - 0.2 && t < T.F1 - 0.1 && !(t >= T_CTA && t < T_FIM_CTA) && !(t >= T_VOLTA && t < T.Q6 - 0.2) && !(t >= T.O1 - 0.12 && t < T.Q10 - 0.2);

/** etiqueta; no topo durante os itens, desvia do letreiro/placar */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 330 && noItem(t)) {
    const wd = texto.length * tam * 0.5 + tam * 0.9;
    if (x - wd / 2 < 860) x = Math.min(880 + wd / 2, 1880 - wd / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};

/** pulso que decai depois de cada evento (0..~1) */
export const pulso = (a: number, ts: number[], dec = 7) => ts.reduce((s, b) => (a >= b ? s + Math.exp(-dec * (a - b)) : s), 0);

/** boca sincronizada com um ou mais blocos da narração (0..1) */
export const boca = (a: number, ...bs: string[]) => Math.max(...bs.map((b) => fala(b, a)));
