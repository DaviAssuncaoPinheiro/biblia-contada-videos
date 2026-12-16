// EP. 03 — "ANTIBIÓTICO NÃO SABE QUEM É O VILÃO" (Corpo em Guerra). ~54 s, 1920x1080, 30 fps. Áudio: episodios/corpo-03-antibiotico.
// Narrador = GLÓBI. Retenção: tese chocante em 0–4 s ("mata todo mundo") → loop aberto ("o pior chega depois") → as boas se apresentam
// → massacre → PAGA O LOOP (quem faz festa: fungo, diarreia, superbactéria) → a mãe tinha razão (tese repetível "não é bala")
// → ressalva honesta (com receita salva vidas) → envio nomeado.

export type Fala = { de: number; ate: number; texto: string; destaque?: string[] };

export const FALAS: Fala[] = [
  // CENA 1 · GANCHO
  { de: 0.25, ate: 2.77, texto: "Teu antibiótico não sabe quem é o vilão.", destaque: ["vilão."] },
  { de: 2.92, ate: 4.96, texto: "Então ele mata todo mundo.", destaque: ["todo", "mundo."] },
  { de: 5.16, ate: 7.84, texto: "E o pior chega depois que ele vai embora.", destaque: ["pior"] },
  // CENA 2 · AS BOAS SE APRESENTAM
  { de: 8.29, ate: 11.53, texto: "Na tua barriga moram trilhões de bactérias boas.", destaque: ["trilhões", "boas."] },
  { de: 11.83, ate: 16.67, texto: "Quando ele chega, elas levantam a mão: “a gente mora aqui, a gente te protege!”", destaque: ["protege!”"] },
  // CENA 3 · O MASSACRE
  { de: 17.17, ate: 19.37, texto: "Mas o antibiótico não escuta.", destaque: ["escuta."] },
  { de: 19.62, ate: 24.86, texto: "Ele mata a bactéria da infecção… e junto, o exército que defendia tua barriga.", destaque: ["infecção…", "exército"] },
  // CENA 4 · QUEM FAZ FESTA
  { de: 25.36, ate: 28.04, texto: "E no intestino vazio, quem faz festa?", destaque: ["festa?"] },
  { de: 28.29, ate: 30.41, texto: "O fungo. A diarreia.", destaque: ["fungo.", "diarreia."] },
  { de: 30.66, ate: 35.18, texto: "E a bactéria mais forte, que sobreviveu e aprendeu a resistir ao remédio.", destaque: ["forte,", "resistir"] },
  // CENA 5 · A MÃE TINHA RAZÃO
  { de: 35.68, ate: 39.16, texto: "Por isso tua mãe falava: antibiótico não é bala.", destaque: ["bala."] },
  { de: 39.46, ate: 43.90, texto: "Tomou sem precisar? Tu destrói tua defesa e treina o inimigo.", destaque: ["defesa", "inimigo."] },
  { de: 44.25, ate: 48.61, texto: "Com receita, ele salva vidas: toma do jeito que o médico mandou.", destaque: ["receita,", "médico"] },
  // CENA 6 · ENVIO
  { de: 49.11, ate: 53.95, texto: "Manda esse vídeo pra quem toma antibiótico por conta própria, como se fosse vitamina.", destaque: ["vitamina."] },
];

/** limites das cenas (s) */
export const CENAS = {
  c1: [0, 8.05], c2: [8.05, 16.9], c3: [16.9, 25.1], c4: [25.1, 35.45], c5: [35.45, 48.85], c6: [48.85, 55.4],
} as const;
export const DURACAO = 55.4;

/** início de uma palavra (estimado: distribui a fala pelas palavras proporcional ao nº de letras) */
/** início real de cada palavra (alinhamento da narração ElevenLabs) */
export const TEMPOS: number[][] = [[0.25, 0.49, 1.29, 1.53, 1.85, 2.01, 2.09, 2.17], [2.92, 3.44, 3.667, 3.96, 4.24], [5.16, 5.28, 5.4, 5.8, 6.12, 6.56, 6.68, 6.8, 7.04], [8.29, 8.53, 8.77, 9.17, 9.53, 10.05, 10.13, 10.77], [11.83, 12.15, 12.31, 12.83, 13.11, 13.39, 13.51, 14.03, 14.15, 14.39, 14.63, 15.07, 15.19, 15.43, 15.59], [17.17, 17.41, 17.517, 18.21, 18.45], [19.62, 19.9, 20.207, 20.26, 20.7, 20.82, 21.74, 21.86, 22.38, 22.54, 23.1, 23.22, 23.78, 23.94], [25.36, 25.48, 25.6, 26.08, 26.76, 27.04, 27.28], [28.29, 28.53, 29.29, 29.41], [30.66, 30.78, 30.86, 31.42, 31.86, 32.287, 32.38, 33.06, 33.14, 33.62, 33.7, 34.22, 34.38], [35.68, 35.92, 36.08, 36.267, 36.48, 37.24, 38.08, 38.32, 38.507], [39.46, 39.86, 40.1, 40.98, 41.18, 41.62, 41.86, 42.34, 42.5, 42.78, 42.9], [44.25, 44.41, 45.05, 45.29, 45.69, 46.383, 46.69, 46.89, 47.17, 47.25, 47.41, 47.81], [49.11, 49.47, 49.67, 49.95, 50.07, 50.27, 50.47, 51.19, 51.39, 51.67, 52.31, 52.47, 52.63, 52.99]];
export const palavra = (texto: string, n = 1): number => {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  let achou = 0;
  for (const f of FALAS) {
    const ws = f.texto.split(/\s+/);
    const pesos = ws.map((w) => Math.max(2, w.length) + (/[.,:!?…]$/.test(w) ? 2 : 0));
    const tot = pesos.reduce((s, x) => s + x, 0);
    let acc = 0;
    for (let i = 0; i < ws.length; i++) {
      if (norm(ws[i]) === norm(texto) && ++achou === n) { const T = TEMPOS[FALAS.indexOf(f)]; return T && T.length === ws.length ? T[i] : f.de + ((f.ate - f.de) * acc) / tot; }
      acc += pesos[i];
    }
  }
  throw new Error("palavra não achada: " + texto);
};
/** fala i (atalho) */
export const fala = (i: number) => FALAS[i];
