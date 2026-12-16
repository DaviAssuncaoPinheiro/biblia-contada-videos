// EP. 02 — "METABOLISMO DELE x DELA" (Corpo em Guerra). 82 s, 1920x1080, 30 fps. Áudio: episodios/corpo-02-metabolismo-dele-x-dela.
// Narrador = GLÓBI. Tempos estimados (~2,9 palavras/s). Quando a voz existir, os tempos vêm de audio/falas.json.
// Estrutura de retenção: pergunta-indignação em 0–4 s → negação da resposta óbvia → MAPA "3 diferenças, a 3ª ninguém conta"
// (contador 1·2·3 fixo no canto) → uma revelação a cada 6–12 s → objeção ("ela tá condenada?") → tela-resumo (save) → envio nomeado.

export type Fala = { de: number; ate: number; texto: string; destaque?: string[] };

export const FALAS: Fala[] = [
  // CENA 1 · GANCHO (0–6): a injustiça na mesa, a pergunta já no começo
  { de: 0.25, ate: 2.15, texto: "Por que ele come o dobro…", destaque: ["dobro…"] },
  { de: 2.35, ate: 4.25, texto: "…e quem engorda é VOCÊ?", destaque: ["VOCÊ?"] },
  // CENA 2 · A VIRADA + O MAPA (6–15.8)
  { de: 6.00, ate: 8.40, texto: "Não é teu metabolismo que é preguiçoso.", destaque: ["preguiçoso."] },
  { de: 8.70, ate: 11.90, texto: "É que vocês não tão jogando com o mesmo corpo.", destaque: ["mesmo", "corpo."] },
  { de: 12.30, ate: 15.60, texto: "São três diferenças. E a terceira quase ninguém te conta.", destaque: ["três", "terceira"] },
  // CENA 3 · 1: MÚSCULO (16–29)
  { de: 16.00, ate: 17.30, texto: "Um: músculo.", destaque: ["músculo."] },
  { de: 17.60, ate: 20.60, texto: "Em média, o corpo dele carrega bem mais músculo.", destaque: ["mais", "músculo."] },
  { de: 21.00, ate: 23.90, texto: "E músculo é motor: gasta energia até parado.", destaque: ["motor:", "parado."] },
  { de: 24.30, ate: 28.60, texto: "Ele deita no sofá… e lá dentro, o motor queima o almoço sozinho.", destaque: ["queima"] },
  // CENA 4 · 2: TAMANHO (29–40.5)
  { de: 29.20, ate: 30.60, texto: "Dois: tamanho.", destaque: ["tamanho."] },
  { de: 31.00, ate: 33.50, texto: "Corpo maior gasta mais só pra existir.", destaque: ["maior", "existir."] },
  { de: 33.90, ate: 37.40, texto: "Então o mesmo prato enche bem mais o tanque dela.", destaque: ["tanque"] },
  { de: 37.80, ate: 40.00, texto: "Prato igual não é porção igual.", destaque: ["porção"] },
  // CENA 5 · 3: HORMÔNIOS (40.5–60)
  { de: 40.80, ate: 44.00, texto: "Três: o corpo dela muda as regras todo mês.", destaque: ["todo", "mês."] },
  { de: 44.40, ate: 47.80, texto: "Antes da menstruação, os hormônios aumentam a fome…", destaque: ["fome…"] },
  { de: 48.00, ate: 49.40, texto: "…e seguram água.", destaque: ["água."] },
  { de: 49.80, ate: 53.60, texto: "A balança sobe. Mas boa parte disso é água, não gordura.", destaque: ["água,"] },
  { de: 54.00, ate: 57.60, texto: "E o corpo dela guarda mais gordura de fábrica. De propósito.", destaque: ["fábrica.", "propósito."] },
  { de: 58.00, ate: 59.80, texto: "Não é defeito. É projeto.", destaque: ["projeto."] },
  // CENA 6 · A OBJEÇÃO (60–70.3)
  { de: 60.30, ate: 62.60, texto: "Então ela tá condenada? Não.", destaque: ["Não."] },
  { de: 63.00, ate: 66.60, texto: "Desses três, o músculo é o único que dá pra mudar.", destaque: ["músculo", "mudar."] },
  { de: 67.00, ate: 70.00, texto: "Treino de força liga mais motor nela também.", destaque: ["força", "motor"] },
  // CENA 7 · RESUMO (save) + ENVIO (70.3–82)
  { de: 70.50, ate: 74.40, texto: "Músculo, tamanho, hormônio. Não é preguiça: é outro corpo.", destaque: ["outro", "corpo."] },
  { de: 74.80, ate: 78.60, texto: "Manda pro marido que vive falando: “é só comer igual a mim”.", destaque: ["marido"] },
];

/** limites das cenas (s) */
export const CENAS = {
  c1: [0, 6], c2: [6, 15.8], c3: [15.8, 29], c4: [29, 40.5], c5: [40.5, 60.1], c6: [60.1, 70.3], c7: [70.3, 82],
} as const;
export const DURACAO = 82;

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
/** fala i (atalho) */
export const fala = (i: number) => FALAS[i];
