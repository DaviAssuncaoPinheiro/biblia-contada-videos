# Anúncio V2 — "Jesus e os passarinhos" — decupagem (v2, 19/12)

Anúncio pago (Meta) do Bíblia Contada. Vertical 1080×1920, 30 fps, **25,33 s / 760 quadros** (fim da fala 24,825 + 0,5). Corte 4:5 (1080×1350) e capa.
Especificação aprovada: `dark-gospel/web/docs/CRIATIVOS.md` (V2, célula "preço no fim").

**v2 (pedido do dono):** voz mais calma (tempo 1,12) e produto bem mais cedo. H2 ficou curto ("Tá em Mateus seis.") e o H3 saiu. Por isso saíram os planos do galho, dos lírios com o "AMANHÃ", do Pai/raios, da Bíblia e da ovelhinha com as nuvens TRISTEZA/MEDO/LUTO/SOLIDÃO. O site entra em ≈ 4,8 s (antes entrava em 14,0) e os cortes são secos, sem flash branco. Voz anterior em `audio/voz_v1/`.

- Sem silêncio inicial: voz e movimento no quadro 0. Capa = quadro 0.
- Tempos ancorados em `audio/words.json` via `w("BLOCO","palavra",n)` (`src/anuncios/v2-sentimentos/comum.tsx`). O número entre parênteses é só referência.
- Regras: nada de "grátis"/"sem cadastro"; nunca afirmar o sentimento de quem assiste; preço só no O1.
- Zona segura 9:16: nada importante acima de y 260 nem abaixo de y 1500. Legenda corrida com linha de base em y 1462 (Figtree 800, branca com contorno, palavra falada em amarelo, tamanho `min(68, 1240/len)`). A frase da abertura some no corte pro site.
- Corte 4:5: a composição Feed mostra a faixa y 262–1612 do 9:16; o MP4 4:5 é esse mesmo recorte do render 9:16.
- Ritmo: gancho com cortes de 1,5–1,7 s; sem tremor; um letreiro por vez.

## Abertura — estilo mascote (0 → 4,79)
| a | Fala | Plano |
|---|---|---|
| 0 → "olhando" −0,05 (1,45) | H1 "Jesus falou de ansiedade" | **Quadro 0:** JESUS2 em close, apontando o céu; três passarinhos atravessam o céu, lírios no pé do quadro. Câmera empurra 1,04 → 1,10. Letreiro "JESUS E A / **ANSIEDADE**" já inteiro (laço aberto), pulinho em "ansiedade". |
| 1,45 → "Tá" −0,05 (3,08) | "olhando pros passarinhos." | Corte seco: os passarinhos de perto; em "passarinhos" (2,18) o da frente dá uma pirueta e pia (notinha). O letreiro sai no fim do plano. |
| 3,08 → 4,79 | H2 "Tá em Mateus seis." | Jesus ensinando no alto do monte, dois ouvintes no pé do quadro. Em "seis" (3,84) bate o carimbo "MT 6:26-28". Câmera 1,0 → 1,08. |

## Produto e oferta — estilo do site (4,79 → fim)
Fundo lavanda `#f7f5fd`, tinta `#121214`, roxo `#4a3f9c`, Figtree. Celular grande com a gravação real (comprador, sem cadeado, sem aviso de cookies): `grava/grava.cjs` → `public/anuncios/v2-sentimentos/R1..R4.mp4`.

| a | Fala | Plano |
|---|---|---|
| 4,79 → 12,11 | P1 "No Bíblia Contada, você toca no que tá sentindo e lê as passagens certas, explicadas em português simples." | Corte seco: o celular já aparece quase no lugar e assenta em 0,3 s. Clipe R1: grade "Como você está se sentindo?" → toque em "Com ansiedade" em "toca" (6,45) → rola até "Leitura 3 · As aves e os lírios" → Mt 6:25-28. Aproxima 1,45× (foco alto, cabe no 4:5) de "passagens" (8,74) até o fim do P1. Etiquetas uma por vez: "Bíblia Contada" → "Como estou" → "As aves e os lírios · Mt 6" → "Explicado em português simples". |
| 12,11 → 17,29 | P2 "São doze sentimentos, junto com os sessenta e seis livros contados em cenas." | R2 (grade dos 12) → R3 (biblioteca) em "sessenta" (14,19) → R4 (Sermão do Monte, cena 1 → 2) em "contados" (15,63). Etiquetas: "12 sentimentos", "+ 66 livros", "+ contados em cenas". |
| 17,29 → 23,25 | O1 "Vinte e sete reais, uma vez só. Sem mensalidade, e com sete dias de garantia." | O celular encolhe pro canto do cartão branco. Selo "66 livros · R$ 27" e **R$ 27** em "Vinte" (17,41); "uma vez só." (18,77) + "Dá R$ 0,41 por livro"; ✓ "Sem mensalidade" (19,84); ✓ "Garantia de 7 dias" (21,34); botão roxo "Quero acesso vitalício por R$ 27 →" em ≈ 21,5. |
| 23,25 → 25,33 | CTA "Toca em saiba mais." | O botão pulsa, toque na pílula em "saiba" (23,90), setas pra baixo dos lados. |

## Som
Música e efeitos reaproveitados (nenhuma geração nova): trilha "New earth – pastoral" de `04-como-vai-ser-o-ceu`, abaixada sob a voz; efeitos de `15-deus-guarda-suas-lagrimas/audio/sfx`. `som.json` + `tools/curto_mix.py` (mix da v2 refeita por outro agente).
