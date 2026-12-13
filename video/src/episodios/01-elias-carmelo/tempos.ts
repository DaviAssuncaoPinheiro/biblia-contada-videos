// Tempos do episódio, lidos da narração (audio/words.json gerado por tools/voz.py). Tudo em segundos.
import words from "../../../episodios/01-elias-carmelo/audio/words.json";

type Bloco = { id: string; start: number; end: number; speechStart: number; speechEnd: number };
type Palavra = { text: string; start: number; end: number; block: string };
export const WORDS = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export const DURACAO = WORDS.total;
const b = (id: string) => WORDS.blocks.find((x) => x.id === id)!;

export const T = {
  C1: b("C1").start, C2: b("C2").start, C3: b("C3").start, C4: b("C4").start, C5: b("C5").start, C6: b("C6").start, C7: b("C7").start,
  C8: b("C8").start, C9: b("C9").start, C10: b("C10").start, C11: b("C11").start, C12: b("C12").start, C13: b("C13").start, C14: b("C14").start,
  /** o fogo toca o altar no silêncio antes do C10 (som e imagem juntos, sem cobrir palavra) */
  FOGO_IMPACTO: b("C10").start - 0.3,
};
export const fimBloco = (id: string) => b(id).end;
/** início da n-ésima ocorrência (1 = primeira) de uma palavra (sem pontuação, sem caixa) dentro de um bloco */
export const palavra = (bloco: string, txt: string, n = 1) => {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
  const l = WORDS.words.filter((w) => w.block === bloco && norm(w.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${bloco} ${txt} ${n}`);
  return l[n - 1].start;
};
