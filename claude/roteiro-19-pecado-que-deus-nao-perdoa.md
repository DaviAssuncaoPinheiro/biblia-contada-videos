# Ep. 19 — "Tem um pecado que Deus NÃO perdoa" (horizontal 1920x1080, 30 fps, 91,0 s)

Tema escolhido pela análise (`analise-queda-views-2026-12-13.md`, seção 5): mesmo DNA do ep10 (3,78 mi). Molde: `raiox-vencedores.md` (8 regras).
Visual: **Estilo Mascote v2 caprichado (o do ep. 18)** + papel, letreiros e carimbos do Tinta e Papel. Estrutura dos 4 hits: quadro 0 CLARO, ovelha GRANDE de frente, título com a palavra-chave em vermelho.

## Versículos (conferidos)
| Ref | Texto | Onde |
|---|---|---|
| MT 12:32 | "não lhe será perdoado, nem neste mundo nem no porvir" | H2 "nem hoje, nem nunca" |
| MT 12:31 | "todo pecado e blasfêmia será perdoado aos homens; mas a blasfêmia contra o Espírito não será perdoada" | J1 (voz de Jesus) |
| LC 22:61 · JO 21:15-17 | Pedro negou 3x; Jesus o restaura | I1b Pedro |
| 1 TM 1:13 · AT 22:4 | "eu era blasfemo, perseguidor… mas obtive misericórdia" / "persegui até a morte" | I1b Paulo |
| 2 SM 12:13 | "O Senhor perdoou o teu pecado" (Davi, Bate-Seba e Urias) | I1b Davi |
| MT 12:22-24 | cura do endemoninhado cego e mudo; povo atônito; fariseus: "pelo Belzebu" | item 2 |
| MC 3:30 | "porque diziam: Tem espírito imundo" | item 2 (carimbo opcional) |

## Regras de retenção (valem para todas as partes)
1. Algo novo na tela a cada 2–3 s (gesto, objeto, texto, carimbo, troca de plano). Nenhum plano parado > 2,5 s.
2. Cada palavra-chave da fala tem uma AÇÃO no instante dela (âncora `palavra()` do tempos.ts).
3. Personagem grande, de frente, rosto inteiro nos closes. Fundo claro (céu, campo, vila de dia). Escuro só em contraste pontual.
4. Carimbo vermelho em toda referência bíblica. Texto grande para a palavra que carrega a revelação.
5. Golpes fortes: antecipação → hit-stop 3–4 quadros → QuadroImpacto → tremor (src/estilo/dinamica.tsx).
6. Objeto plantado: **o papel lacrado "EU JÁ COMETI?"** (lacre de cera vermelho com "?"). Aparece no H3, volta no item 3 e paga no F2.
7. Motivo do carimbo: o **carimbo PERDOADO** (dourado/verde-escuro) bate em tudo; no "pecado imperdoável" ele **quica e não marca**, e aparece o NÃO vermelho. No F2 um carimbo dourado **NÃO** responde "EU JÁ COMETI?".

## Tempos (s) — words.json
H1 0,00 · H2 2,15 · H3 7,04 · H4 10,32 · I1a 14,55 · J1 18,24 · I1b 24,84 · I1c 34,16 · **P1 35,37** · P2 36,30 · P3 40,56 · I2a 44,15 · I2b 49,50 · I2c 54,66 · I2d 61,16 · I3a 66,28 · I3b 68,56 · I3c 75,64 · F1 80,25 · F2 86,56 · F4 88,36 · fim 91,0

## PARTE 1 — Gancho (0 → 14,45)
- **0,00 quadro 0:** céu claro com sol (ep4/ceu ou ep14/ceuClaro). Título gigante em cima "TEM UM PECADO QUE DEUS **NÃO PERDOA**". Embaixo/centro: ovelha GRANDE de frente, olhos arregalados.
  Atrás/acima dela, uma "esteira" de papéis de pecado (MENTIRA, INVEJA, ÓDIO, ROUBO…) passando e o **carimbo PERDOADO** batendo em ritmo de metralhadora (a cada palavra: Tem 0,00 · pecado 0,32 · que 0,77 · Deus 0,90).
- **1,28 "não" / 1,47 "perdoa":** chega um papel escuro; o carimbo desce, **quica** (clank, faísca), não marca. Carimbo vermelho NÃO bate na tela. Hit-stop + tremor. A ovelha pula de susto.
- **2,15 "Nem hoje" / 2,98 "nem nunca":** o carimbo tenta de novo 2x (clank em "hoje" 2,53, clank em "nunca" 3,21), o cabo racha. Etiquetas "HOJE ✗" e "NUNCA ✗".
- **3,94 "Tá escrito" / 4,77 "Mateus 12:32":** rolo/livro aberto com a frase "nem neste mundo nem no porvir" se escrevendo; carimbo MT 12:32.
- **7,04 H3 "E quase todo mundo pensa: e se eu já cometi?":** close na ovelha suando, coração batendo no peito (TUM). Em "pensa" 8,00 balão de pensamento "E SE EU JÁ COMETI?". Ela tira de dentro da lã o **papel lacrado** (cera vermelha "?"), tremendo.
- **10,32 H4 "São três coisas" / 11,92 "terceira" / 12,50 "tira esse peso":** 3 cartões 1·2·3 caem; o 3 brilha. Uma pedra enorme "MEDO" nas costas da ovelha; em "tira" ela levanta um pouco (provoca) e cai de volta (o loop só fecha no F2).

## PARTE 2 — Item 1 "DEUS PERDOA QUASE TUDO" (14,45 → 35,27)
- **14,55 "Um:"** (virada de página). 15,58 "perdoa" / 16,09 "quase" / 16,47 "tudo": montanha de papéis de pecado; uma chuva de PERDOADO.
- **17,37 "Jesus disse:"** Jesus (preset JESUS) ensinando ao ar livre, multidão.
- **18,24–24,02 J1 (voz de Jesus):** OndaVoz na boca. "Todo pecado" → papéis voando sendo carimbados PERDOADO em cascata. "blasfêmia" 19,17 → até um papel "BLASFÊMIA" é carimbado. **21,52 "Mas"** → tudo congela; um único papel escuro "CONTRA O ESPÍRITO SANTO". 23,52 "não será perdoada" → o carimbo quica (o motivo do gancho). Carimbo MT 12:31.
- **24,84 I1b — galeria de perdoados, cada um com um cartão-retrato e carimbo PERDOADO maior que o anterior:**
  - Pedro 24,84 (galo cantando, "NÃO CONHEÇO" 3x) → **PERDOADO 26,54**, carimbo LC 22:61.
  - Paulo 27,66 (Saulo com cartas de prisão/correntes, "PERSEGUIDOR") → **PERDOADO 29,42**, carimbo 1 TM 1:13 (ele mesmo se chamou de blasfemo!).
  - Davi 30,47 (coroa; "ADULTÉRIO" 31,24 e "ASSASSINATO" 31,82 em etiquetas) → **PERDOADO 32,84** (o maior), carimbo 2 SM 12:13.
- **34,16 "Menos um."** Corte seco: tudo fica cinza menos o papel escuro; o carimbo paira em cima, tremendo. Silêncio tenso. ACENDE do rastreador em 34,54.

## PARTE 3 — Pausa EU QUERO (35,27 → 44,05) — SÓ PRINTS REAIS DO APP, SEM SIMULAR COMENTÁRIO
- 35,37 "Pausa rápida": a cena do "menos um" congela em cinza com barra de player e ⏸ (como o ep17).
- 36,30 P2 (virada): celular/tablet grande com os prints de `public/ep17/app/*.png`, trocando na fala: home em "fiz" 36,46 · biblioteca em "Bíblia" 36,72 · criação/conversa_jose em "contada como história" 37,71 · exodo_mar com "Ir para o Aprofunde" circulado em "explicação" 38,92 · "quiz" 40,04: tela sentir com "Com culpa" e "Com medo" circulados (liga com o tema).
- 40,56 P3 "Comenta EU QUERO": letreiro grande de papel "COMENTA *EU QUERO*" ao lado do celular (texto, não simulação de comentário). 42,86 "Agora volta" → ⏸ vira ▶ e a página vira.

## PARTE 4 — Item 2 "O QUE É" (44,05 → 66,18)
- **44,15 "Dois: o que é."** (virada). Vila de dia (ep7/vila, ep4/rua ou ep5/templo). Jesus diante de um homem com venda escura nos olhos e "X" na boca (cego e mudo).
- **47,45 "curar":** clarão; a venda cai, o homem abre os olhos e grita de alegria (48,63 "mudo" → balão "!!!"). Carimbo MT 12:22.
- **49,50 "O povo ficou espantado":** multidão boquiaberta, "!!" em cima, etiqueta "ESPANTADOS". 
- **51,33 "E os fariseus disseram":** chicote de câmera para 2 fariseus (preset FARISEU do ep10) de braços cruzados, carrancudos. **52,77 "é pelo poder do Belzebu"**: um aponta para Jesus; balão com a Sombra/diabo dentro; carimbo MT 12:24.
- **54,66 I2c "Viram Deus agindo na frente deles":** tela dividida: Jesus brilhando × fariseus. **56,83 "chamaram de obra do diabo"**: o fariseu cola uma placa "DIABO" em cima da luz. **59,07 "De propósito"**: etiqueta carimbada; **60,48 "Sabendo"**: close no olho do fariseu bem aberto, olhando direto para a luz, sorriso torto.
- **61,16 I2d "É olhar pra luz e jurar que é trevas":** absurdo visual: fariseu diante de um sol enorme, de olho aberto, segurando uma placa "TREVAS". **63,52 "até o coração não sentir mais nada"**: o coração dele vira pedra (cinza, racha), o TUM para, linha reta. ACENDE em 65,12 "nada".

## PARTE 5 — Item 3 "O QUE NÃO É" + fecho (66,18 → 91,0)
- **66,28 "Três: o que não é."** (virada). De volta à ovelha no céu claro, com o papel lacrado.
- **68,56 / 70,67 / 72,66** três "NÃO É" em ritmo, cada um com um X vermelho/carimbo:
  - "pensamento que escapou" → um rabisco de pensamento foge da cabeça dela; X.
  - "palavra na raiva" → balão "#@!" saindo da boca dela brava; X.
  - "pecado que você repete e chora" → ela ajoelhada chorando, risquinhos de repetição (||||); X.
- **75,64 I3c "Quem comete esse pecado não perde o sono por ele":** tela dividida noite: fariseu dormindo de boca aberta, roncando (Zzz, sorriso satisfeito) × ovelha acordada na cama, olhos arregalados. **78,64 "Os fariseus não perderam"**: o ronco faz um Zzz enorme.
- **80,25 F1 "Se você tem medo de ter cometido, esse medo é a prova":** ovelha com o papel lacrado tremendo; o coração dela VIVO, vermelho, batendo (contraste com o coração de pedra). **83,97 "o Espírito Santo ainda fala com você"**: pomba de luz desce, ondas suaves no ouvido dela, céu clareando.
- **86,56 F2 "Você não cometeu."** O PAGAMENTO: o carimbo desce DOURADO no papel lacrado "EU JÁ COMETI?" → **NÃO** (87,01 "não"). Impacto, confete dourado. A pedra MEDO cai das costas (paga o H4 "tira esse peso"). A ovelha sorri aliviada, grande, de frente. ACENDE em 87,20.
- **88,36 F4 "Manda pra quem vive com esse medo calado":** ela dobra o papel em avião e lança; o avião voa até uma janela à noite onde alguém sozinho está sentado; a janela acende. Fim em 91,0 com o avião chegando.
