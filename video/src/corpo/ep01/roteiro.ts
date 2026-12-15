// EP. 01 — "ÁCIDO PRA METAL" (teste do nicho corpo humano). 90 s, 1920x1080, 30 fps, SEM ÁUDIO por enquanto.
// Narrador = GLÓBI. Os tempos abaixo são a estimativa de fala (~2,6 palavras/s). Quando a voz for gerada,
// só estes números mudam (lidos do words.json) e TODAS as cenas se reancoram, porque cada cena usa estas marcas.

export type Fala = { de: number; ate: number; texto: string; destaque?: string[] };

/** falas (legenda-guia). `destaque` = palavras que ganham cor/escala */
export const FALAS: Fala[] = [
  // CENA 1 · GANCHO (0–6)
  { de: 0.3, ate: 2.6, texto: "Isso é um pneu caindo dentro do teu estômago.", destaque: ["pneu", "estômago."] },
  { de: 3.1, ate: 5.4, texto: "E isso… é o que sobrou dele.", destaque: ["sobrou"] },
  // CENA 2 · A PERGUNTA (6–13)
  { de: 6.2, ate: 9.6, texto: "Teu estômago fabrica um ácido tão bravo que corrói até metal.", destaque: ["ácido", "metal."] },
  { de: 10.0, ate: 12.7, texto: "Então por que ele não derrete VOCÊ?", destaque: ["VOCÊ?"] },
  // CENA 3 · A GUERRA (13–22)
  { de: 13.3, ate: 16.0, texto: "Porque dentro de você tá rolando uma guerra.", destaque: ["guerra."] },
  { de: 16.4, ate: 18.6, texto: "Todo dia. Três vezes por dia.", destaque: ["Três"] },
  { de: 19.2, ate: 21.6, texto: "ALMOÇO À VISTA!", destaque: ["ALMOÇO"] },
  // CENA 4 · O ATAQUE (22–38)
  { de: 22.3, ate: 26.4, texto: "Comida chegando. E com ela, um monte de micróbio pegando carona.", destaque: ["micróbio"] },
  { de: 27.0, ate: 30.0, texto: "O estômago abre as torneiras: ácido clorídrico!", destaque: ["ácido", "clorídrico!"] },
  { de: 30.5, ate: 34.5, texto: "Desmonta o hambúrguer e frita todo micróbio que entrou de penetra.", destaque: ["frita"] },
  { de: 35.0, ate: 37.8, texto: "pH 1,5. Nível: derrete metal.", destaque: ["1,5."] },
  // CENA 5 · O PERIGO (38–50)
  { de: 38.3, ate: 40.0, texto: "Só que tem um problema.", destaque: ["problema."] },
  { de: 40.3, ate: 42.8, texto: "A parede do estômago também é carne.", destaque: ["carne."] },
  { de: 43.2, ate: 45.2, texto: "Se esse ácido encosta nela…", destaque: ["encosta"] },
  { de: 45.6, ate: 48.6, texto: "o estômago começa a digerir ele mesmo.", destaque: ["ele", "mesmo."] },
  // CENA 6 · O ESCUDO (50–63)
  { de: 50.3, ate: 51.8, texto: "Aí entra o escudo.", destaque: ["escudo."] },
  { de: 52.2, ate: 55.4, texto: "Uma gosma de muco recheada de bicarbonato.", destaque: ["muco", "bicarbonato."] },
  { de: 55.9, ate: 57.0, texto: "O ácido bate…", destaque: ["bate…"] },
  { de: 57.6, ate: 58.8, texto: "…e apaga.", destaque: ["apaga."] },
  // CENA 7 · A RECONSTRUÇÃO (63–76)
  { de: 63.3, ate: 66.0, texto: "Mesmo assim, umas células morrem no caminho.", destaque: ["morrem"] },
  { de: 66.5, ate: 71.0, texto: "Sem drama: o estômago troca o revestimento inteiro a cada poucos dias.", destaque: ["troca", "dias."] },
  { de: 71.5, ate: 74.0, texto: "É uma obra que nunca termina.", destaque: ["nunca"] },
  // CENA 8 · FECHAMENTO (76–90)
  { de: 76.3, ate: 79.0, texto: "Você não tá seguro porque o ácido é fraco.", destaque: ["fraco."] },
  { de: 79.4, ate: 84.2, texto: "Tá seguro porque teu corpo reconstrói a parede mais rápido do que o ácido destrói.", destaque: ["reconstrói", "rápido"] },
  { de: 84.6, ate: 87.2, texto: "Manda pra quem diz que tem estômago de ferro.", destaque: ["ferro."] },
  { de: 87.6, ate: 89.3, texto: "Ferro ele derrete.", destaque: ["derrete."] },
];

/** limites das cenas (s) */
export const CENAS = {
  c1: [0, 6], c2: [6, 13], c3: [13, 22], c4: [22, 38], c5: [38, 50], c6: [50, 63], c7: [63, 76], c8: [76, 90],
} as const;
export const DURACAO = 90;

/** início de uma palavra (estimado: distribui a fala pelas palavras proporcional ao nº de letras) */
export const palavra = (texto: string, n = 1): number => {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  let achou = 0;
  for (const f of FALAS) {
    const ws = f.texto.split(/\s+/);
    const pesos = ws.map((w) => Math.max(2, w.length) + (/[.,:!?…]$/.test(w) ? 2 : 0));
    const tot = pesos.reduce((s, x) => s + x, 0);
    let acc = 0;
    for (let i = 0; i < ws.length; i++) {
      if (norm(ws[i]) === norm(texto) && ++achou === n) return f.de + ((f.ate - f.de) * acc) / tot;
      acc += pesos[i];
    }
  }
  throw new Error("palavra não achada: " + texto);
};
