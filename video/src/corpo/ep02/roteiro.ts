// EP. 02 — "METABOLISMO DELE x DELA" (Corpo em Guerra). 82 s, 1920x1080, 30 fps. Áudio: episodios/corpo-02-metabolismo-dele-x-dela.
// Narrador = GLÓBI. Tempos estimados (~2,9 palavras/s). Quando a voz existir, os tempos vêm de audio/falas.json.
// Estrutura de retenção: pergunta-indignação em 0–4 s → negação da resposta óbvia → MAPA "3 diferenças, a 3ª ninguém conta"
// (contador 1·2·3 fixo no canto) → uma revelação a cada 6–12 s → objeção ("ela tá condenada?") → tela-resumo (save) → envio nomeado.

export type Fala = { de: number; ate: number; texto: string; destaque?: string[] };

export const FALAS: Fala[] = [
  // CENA 1 · GANCHO (0–6): a injustiça na mesa, a pergunta já no começo
  { de: 0.25, ate: 2.09, texto: "Por que ele come o dobro…", destaque: ["dobro…"] },
  { de: 2.35, ate: 4.11, texto: "…e quem engorda é VOCÊ?", destaque: ["VOCÊ?"] },
  // CENA 2 · A VIRADA + O MAPA (6–15.8)
  { de: 6.00, ate: 8.24, texto: "Não é teu metabolismo que é preguiçoso.", destaque: ["preguiçoso."] },
  { de: 8.70, ate: 11.34, texto: "É que vocês não tão jogando com o mesmo corpo.", destaque: ["mesmo", "corpo."] },
  { de: 12.30, ate: 15.82, texto: "São três diferenças. E a terceira quase ninguém te conta.", destaque: ["três", "terceira"] },
  // CENA 3 · 1: MÚSCULO (16–29)
  { de: 16.00, ate: 17.41, texto: "Um: músculo.", destaque: ["músculo."] },
  { de: 17.60, ate: 20.73, texto: "Em média, o corpo dele carrega bem mais músculo.", destaque: ["mais", "músculo."] },
  { de: 21.00, ate: 24.12, texto: "E músculo é motor: gasta energia até parado.", destaque: ["motor:", "parado."] },
  { de: 24.30, ate: 29.00, texto: "Ele deita no sofá… e lá dentro, o motor queima o almoço sozinho.", destaque: ["queima"] },
  // CENA 4 · 2: TAMANHO (29–40.5)
  { de: 29.20, ate: 30.80, texto: "Dois: tamanho.", destaque: ["tamanho."] },
  { de: 31.00, ate: 33.71, texto: "Corpo maior gasta mais só pra existir.", destaque: ["maior", "existir."] },
  { de: 33.90, ate: 37.10, texto: "Então o mesmo prato enche bem mais o tanque dela.", destaque: ["tanque"] },
  { de: 37.80, ate: 40.36, texto: "Prato igual não é porção igual.", destaque: ["porção"] },
  // CENA 5 · 3: HORMÔNIOS (40.5–60)
  { de: 40.80, ate: 44.15, texto: "Três: o corpo dela muda as regras todo mês.", destaque: ["todo", "mês."] },
  { de: 44.40, ate: 47.60, texto: "Antes da menstruação, os hormônios aumentam a fome…", destaque: ["fome…"] },
  { de: 48.00, ate: 49.28, texto: "…e seguram água.", destaque: ["água."] },
  { de: 49.80, ate: 53.81, texto: "A balança sobe. Mas boa parte disso é água, não gordura.", destaque: ["água,"] },
  { de: 54.00, ate: 57.73, texto: "E o corpo dela guarda mais gordura de fábrica. De propósito.", destaque: ["fábrica.", "propósito."] },
  { de: 58.00, ate: 60.03, texto: "Não é defeito. É projeto.", destaque: ["projeto."] },
  // CENA 6 · A OBJEÇÃO (60–70.3)
  { de: 60.30, ate: 62.78, texto: "Então ela tá condenada? Não.", destaque: ["Não."] },
  { de: 63.00, ate: 66.12, texto: "Desses três, o músculo é o único que dá pra mudar.", destaque: ["músculo", "mudar."] },
  { de: 67.00, ate: 69.80, texto: "Treino de força liga mais motor nela também.", destaque: ["força", "motor"] },
  // CENA 7 · RESUMO (save) + ENVIO (70.3–82)
  { de: 70.50, ate: 74.61, texto: "Músculo, tamanho, hormônio. Não é preguiça: é outro corpo.", destaque: ["outro", "corpo."] },
  { de: 74.80, ate: 78.16, texto: "Manda pro marido que vive falando: “é só comer igual a mim”.", destaque: ["marido"] },
];

/** limites das cenas (s) */
export const CENAS = {
  c1: [0, 6], c2: [6, 15.8], c3: [15.8, 29], c4: [29, 40.5], c5: [40.5, 60.1], c6: [60.1, 70.3], c7: [70.3, 82],
} as const;
export const DURACAO = 82;

/** início de uma palavra (estimado: distribui a fala pelas palavras proporcional ao nº de letras) */
/** início real de cada palavra (alinhamento da narração ElevenLabs) */
export const TEMPOS: number[][] = [[0.25, 0.57, 0.77, 1.05, 1.29, 1.53], [2.35, 2.51, 2.79, 3.19, 3.27], [6.0, 6.24, 6.32, 6.48, 7.2, 7.28, 7.36], [8.7, 8.78, 8.9, 9.3, 9.54, 9.7, 10.14, 10.247, 10.3, 10.74], [12.3, 12.645, 12.852, 13.645, 13.703, 13.748, 14.266, 14.576, 14.99, 15.162], [16.0, 16.667], [17.6, 17.952, 18.264, 18.381, 18.694, 19.006, 19.475, 19.709, 20.022], [21.0, 21.169, 21.644, 21.881, 22.39, 22.763, 23.237, 23.508], [24.3, 24.619, 24.937, 25.097, 25.814, 25.973, 26.173, 26.571, 26.81, 27.089, 27.368, 27.487, 28.005], [29.2, 29.96], [31.0, 31.366, 31.733, 32.172, 32.612, 32.795, 32.905], [33.9, 34.38, 34.58, 34.86, 35.26, 35.7, 35.98, 36.18, 36.3, 36.62], [37.8, 38.2, 38.68, 38.92, 39.12, 39.48], [40.8, 41.427, 41.567, 41.939, 42.194, 42.403, 42.612, 43.239, 43.518], [44.4, 44.76, 44.88, 45.68, 45.813, 46.28, 46.8, 46.96], [48.0, 48.28, 48.76], [49.8, 49.992, 50.416, 51.147, 51.34, 51.686, 51.994, 52.264, 52.456, 52.957, 53.111], [54.0, 54.112, 54.224, 54.623, 54.934, 55.195, 55.457, 55.867, 56.092, 56.864, 57.063], [58.0, 58.151, 58.376, 59.079, 59.279], [60.3, 60.7, 60.86, 61.02, 62.14], [63.0, 63.48, 63.92, 64.04, 64.56, 64.68, 64.76, 65.08, 65.2, 65.36, 65.44], [67.0, 67.32, 67.48, 67.88, 68.2, 68.44, 68.96, 69.16], [70.5, 71.146, 71.755, 72.553, 72.705, 72.857, 73.504, 73.656, 73.922], [74.8, 75.12, 75.28, 75.6, 75.84, 76.16, 76.8, 76.96, 77.12, 77.44, 77.68, 77.76]];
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
