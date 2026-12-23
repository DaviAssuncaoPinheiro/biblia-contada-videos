// Tempos do ep. 30, lidos da narração (audio/words.json gerado por tools/voz.py). Tudo em segundos.
import words from "../../../episodios/30-por-que-deus-nao-acaba-com-o-diabo/audio/words.json";

type Bloco = { id: string; start: number; end: number; speechStart: number; speechEnd: number };
type Palavra = { text: string; start: number; end: number; block: string };
export const WORDS = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export const DURACAO = WORDS.total;
const b = (id: string) => WORDS.blocks.find((x) => x.id === id)!;
export const T = Object.fromEntries(WORDS.blocks.map((x) => [x.id, x.start])) as Record<string, number>;
export const fimBloco = (id: string) => b(id).end;
/** início da n-ésima ocorrência (1 = primeira) de uma palavra (sem pontuação, sem caixa) dentro de um bloco */
export const palavra = (bloco: string, txt: string, n = 1) => {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
  const l = WORDS.words.filter((w) => w.block === bloco && norm(w.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${bloco} ${txt} ${n}`);
  return l[n - 1].start;
};
/** fim da n-ésima ocorrência de uma palavra num bloco */
export const fimPalavra = (bloco: string, txt: string, n = 1) => {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
  const l = WORDS.words.filter((w) => w.block === bloco && norm(w.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${bloco} ${txt} ${n}`);
  return l[n - 1].end;
};
/** abertura de boca (0..1) quando o bloco está sendo falado — para sincronizar a boca do personagem */
export const fala = (bloco: string, a: number) => {
  const w = WORDS.words.find((x) => x.block === bloco && a >= x.start && a <= x.end);
  if (!w) return 0;
  return 0.25 + 0.6 * Math.abs(Math.sin((a - w.start) * 15));
};
