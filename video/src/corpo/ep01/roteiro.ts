// EP. 01 — "ÁCIDO PRA METAL" (teste do nicho corpo humano). 90 s, 1920x1080, 30 fps, Áudio: episodios/corpo-01-acido-pra-metal.
// Narrador = GLÓBI. Tempos = posição real de cada fala no voz.wav (tools/corpo_voz.py → audio/falas.json).

export type Fala = { de: number; ate: number; texto: string; destaque?: string[] };

/** falas (legenda-guia). `destaque` = palavras que ganham cor/escala */
export const FALAS: Fala[] = [
  // CENA 1 · GANCHO (0–6): a pergunta já no começo, com o pneu sendo corroído de fundo
  { de: 0.30, ate: 2.78, texto: "Se teu estômago derrete até um pneu…", destaque: ["pneu…"] },
  { de: 3.00, ate: 4.84, texto: "…por que ele não derrete VOCÊ?", destaque: ["VOCÊ?"] },
  // CENA 2 · A PROVA (6–13)
  { de: 6.70, ate: 9.58, texto: "É um ácido tão bravo que corrói até metal.", destaque: ["ácido", "metal."] },
  { de: 10.00, ate: 12.16, texto: "Então como é que ele não derrete VOCÊ?", destaque: ["VOCÊ?"] },
  // CENA 3 · A GUERRA (13–22)
  { de: 13.30, ate: 16.02, texto: "Porque dentro de você tá rolando uma guerra.", destaque: ["guerra."] },
  { de: 16.40, ate: 18.96, texto: "Todo dia. Três vezes por dia.", destaque: ["Três"] },
  { de: 19.20, ate: 20.84, texto: "ALMOÇO À VISTA!", destaque: ["ALMOÇO"] },
  // CENA 4 · O ATAQUE (22–38)
  { de: 22.30, ate: 26.54, texto: "Comida chegando. E com ela, um monte de micróbio pegando carona.", destaque: ["micróbio"] },
  { de: 27.00, ate: 30.20, texto: "O estômago abre as torneiras: ácido clorídrico!", destaque: ["ácido", "clorídrico!"] },
  { de: 30.50, ate: 34.26, texto: "Desmonta o hambúrguer e frita todo micróbio que entrou de penetra.", destaque: ["frita"] },
  { de: 34.84, ate: 38.12, texto: "pH 1,5. Nível: derrete metal.", destaque: ["1,5."] },
  // CENA 5 · O PERIGO (38–50)
  { de: 38.30, ate: 39.82, texto: "Só que tem um problema.", destaque: ["problema."] },
  { de: 40.30, ate: 42.78, texto: "A parede do estômago também é carne.", destaque: ["carne."] },
  { de: 43.20, ate: 45.20, texto: "Se esse ácido encosta nela…", destaque: ["encosta"] },
  { de: 45.60, ate: 48.32, texto: "o estômago começa a digerir ele mesmo.", destaque: ["ele", "mesmo."] },
  // CENA 6 · O ESCUDO (50–63)
  { de: 50.30, ate: 51.74, texto: "Aí entra o escudo.", destaque: ["escudo."] },
  { de: 52.20, ate: 55.24, texto: "Uma gosma de muco recheada de bicarbonato.", destaque: ["muco", "bicarbonato."] },
  { de: 55.90, ate: 57.34, texto: "O ácido bate…", destaque: ["bate…"] },
  { de: 57.60, ate: 58.48, texto: "…e apaga.", destaque: ["apaga."] },
  // CENA 7 · A RECONSTRUÇÃO (63–76)
  { de: 63.30, ate: 66.10, texto: "Mesmo assim, umas células morrem no caminho.", destaque: ["morrem"] },
  { de: 66.50, ate: 70.82, texto: "Sem drama: o estômago troca o revestimento inteiro a cada poucos dias.", destaque: ["troca", "dias."] },
  { de: 71.50, ate: 73.34, texto: "É uma obra que nunca termina.", destaque: ["nunca"] },
  // CENA 8 · FECHAMENTO (76–90)
  { de: 76.30, ate: 78.86, texto: "Você não tá seguro porque o ácido é fraco.", destaque: ["fraco."] },
  { de: 79.40, ate: 84.20, texto: "Tá seguro porque teu corpo reconstrói a parede mais rápido do que o ácido destrói.", destaque: ["reconstrói", "rápido"] },
  { de: 84.60, ate: 87.00, texto: "Manda pra quem diz que tem estômago de ferro.", destaque: ["ferro."] },
  { de: 87.60, ate: 88.96, texto: "Ferro ele derrete.", destaque: ["derrete."] },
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
