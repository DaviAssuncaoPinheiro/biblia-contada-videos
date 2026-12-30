# Curto 25 — POV: você orou antes de dormir (23,4 s, em loop)
Molde: meme bíblico curto (`claude/caminho-meme-2026-12-30.md`). Título fixo do 1º ao último quadro, uma situação, uma piada, sem narrador e sem chamada no vídeo.

| Tempo | O que acontece | Fala |
|---|---|---|
| 0,0–2,6 | A ovelha ronca abraçada na Bíblia. A porta já está abrindo, dois olhos vermelhos. (No canto escuro há um vulto na poltrona: só se percebe na segunda vez.) | — |
| 2,6–5,7 | O Bocão entra na ponta do pé, tropeça no tapete, chama o Pingo, que traz o saco PESADELO | — |
| 5,7–7,9 | Os dois crescem de garras abertas em cima dela | — |
| 7,95 | CLIQUE. A luz acende: Jesus está na poltrona, de xícara na mão. Silêncio, a bolha do nariz estoura | — |
| 8,95 | Close de Jesus acenando | "Boa noite." |
| 10,8 | Os dois baixam os braços e abrem um sorriso amarelo | "Casa errada." |
| 12,9–16,3 | Saem de ré, arrumam o tapete, fecham a porta. Um braço volta para buscar o saco | — |
| 16,3–20,6 | Lá fora havia uma fila inteira esperando a vez | "E aí?" / "Tem gente acordada." |
| 20,6–22,5 | Jesus puxa a coberta, a ovelha sorri. QUEM TE GUARDA NÃO DORME, Salmo 121:4 | — |
| 22,5–23,4 | Ele apaga a luz e a porta range de novo: emenda no quadro 0 | — |

Regras: a graça é sempre dos monstros, nunca de Jesus. "Quem te guarda não dorme" é paráfrase do Salmo 121:3-4.

Medir em 48 h: envios ≥ 3% e pulo < 40%.

Refazer: `python3 tools/som_orou25.py`; `ENTRY=src/episodios/curto-25-orou/entrada.tsx node tools/render_trechos.mjs Orou25 out/c25 0-175 176-351 352-527 528-701`; juntar com `audio/mix.wav`.
