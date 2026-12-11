# Ep. 13: 4 vezes que Deus NÃO respondeu (a 4ª foi com o próprio Jesus)

Formato: horizontal 1920×1080, cerca de 4:57, estilo Tinta e Papel. Vozes: narrador Victor Power (`narr`); Deus em Hc 2:3 com a mesma voz em tom grave e eco (`deus`); Jesus com Antônio (`jesus`, Jo 11:43 e Mt 27:46); Marta e Ana com Livia (`mulher`); Habacuque com Bruno (`habacuque`).
Texto exato da narração: `video/episodios/13-quando-deus-nao-responde/roteiro.json`. Código: `video/src/episodios/13-quando-deus-nao-responde/`. Pesquisa e escolha do tema: `claude/pesquisa-temas-ep13.md`.

## 1. Gancho (fórmula do ep. 8/12)

- H1: fato chocante + "Tá escrito": "Avisaram Jesus: o seu amigo tá morrendo. E ele ficou parado. Mais dois dias. De propósito. Tá escrito: João onze, seis." Na tela: "DEUS NÃO RESPONDEU?" no quadro 0, o mensageiro chega correndo, dia e noite passando com Jesus parado, carimbo "DE PROPÓSITO", selo JO 11:6 no livro.
- H2: a crença errada + "Esquece": bilhetes de oração sobem, um volta caindo, carimbo "NÃO"; o X vermelho e o carimbo despencam.
- H3: lista de 4 + o que une os 4 ("em nenhum deles Deus tava ausente"). Pergaminho com 4 selos que acendem.
- H4: loop aberto "E o quarto… quem gritou pedindo resposta foi o próprio Jesus." Fecha em 3:50 (Mt 27:46).

## 2. Regras deste episódio

- **Emocional, como os vídeos que passaram de 1 mi:** "NÃO" no título, relação pessoal com Deus (sentir-se abandonado e não ouvido), ameaça no gancho e consolo no fim, envio com mensagem indireta ("você sabe quem é").
- **Fiel ao texto.** Jo 11:1-44 (Jo 11:6, 11:21, 11:35, 11:43); 1Sm 1:1-20 (Penina, Eli, "derramando a minha alma", 1:18 o rosto não ficou mais triste, 1:20 Samuel) e 1Sm 16:13 (Samuel unge Davi); Hc 1:2, 2:1-3, 3:17-18; Mt 27:45-46; Sl 22:1 e 22:24; Mt 28:6.
- Cada item termina com aplicação pessoal (a demora era espaço pra um milagre maior / Deus preparando algo maior que o pedido / pra Deus tá no horário / Jesus sentiu primeiro).
- **Pedido de comentário no meio** (2:46, "escreve aqui: eu ainda espero") e **a pausa "EU QUERO" igual à do ep. 8**.

## 3. Título, capa e HUD

- **Capa 16:9 e 9:16:** "4 VEZES QUE DEUS / NÃO RESPONDEU", etiqueta "a 4ª foi com o próprio Jesus", ovelha orando no campo à noite com uma lágrima, bilhetes subindo sem resposta, cruz no horizonte, selo JO 11:6, 4 selos (o 4º com "?").
- **HUD:** "4 silêncios de Deus", 4 bolinhas (acendem quando Lázaro sai, quando Samuel nasce, quando Habacuque muda, na ressurreição); letreiros PARECE ATRASO / ANOS DE ESPERA / ATÉ QUANDO? / O PRÓPRIO JESUS.

## 4. Cenários novos (`cenas.tsx`, render em `public/ep13/fundos/`)

tumulo (Betânia à tarde), tumuloNoite (o sábado), jardim (domingo ao amanhecer), torre (torre de vigia de Hc 2:1). A pedra redonda é desenhada ao vivo para poder rolar. No Gólgota (`ep7/golgota`) a cruz de Jesus é desenhada exatamente sobre a cruz do fundo (pé em 960,747, escala 0,9).

## 5. Decupagem (resumo)

| Trecho | Tela |
|---|---|
| Gancho 0:00–0:28 | Jesus de frente no Jordão, "DEUS NÃO RESPONDEU?"; o mensageiro corre com o bilhete; dia/noite e folhinha "2 DIAS"; "DE PROPÓSITO"; livro de João + selo 11:6; bilhetes sobem e um cai, "NÃO"; X e "Esquece"; pergaminho com 4 selos e luz; selo 4 em foco; cruz no céu escuro, o grito sobe. |
| 1. Lázaro 0:28–1:26 | Selo 1 + ampulheta; Marta, Maria e Lázaro doente, o recado sai; 3 retratos com coração; Jesus lê e fica, folhinha 2 DIAS; túmulo fechado, folhinha 4 DIAS, Marta corre; close de Marta chorando; ovelha à noite com o bilhete e a bolha do hospital; mão no ombro; close "Jesus chorou" (JO 11:35); bolha com Lázaro vivo e ele chora com as irmãs; operários rolam a pedra; "Lázaro, vem pra fora!" com ondas na boca do túmulo; Lázaro sai enfaixado; cartões NA HORA x ATRASADO; ampulheta vira luz (quadro congelado da pausa). |
| Pausa 1:26–1:52 | igual ao ep. 8 (volta na casa da Ana) |
| 2. Ana 1:52–2:46 | Selo 2 + folhinha correndo os anos; Ana e o berço vazio; Penina com os filhos aponta, Ana chora, prato intocado; santuário, balão mudo e voz cortada; Eli acusa, jarra com "?"; close de Ana, a alma sobe em luz; ela come e sorri com o berço ainda vazio; o bebê no colo, "SAMUEL", selo 1SM 1:20; cartão "ELA PEDIU" x "DEUS PREPARAVA": Samuel unge Davi; bilhete pequeno x bilhete de luz gigante; comentário "EU AINDA ESPERO" e o selo 4 com "?". |
| 3. Habacuque 2:55–3:42 | Selo 3, ovelha grita; livro de Habacuque escreve "ATÉ QUANDO?"; Habacuque grita pro céu calado; a borracha chega e recua, a ovelha levanta a mão; sobe a torre, a luz vem; "VAI CHEGAR" na tábua, selo HC 2:3; relógio impaciente x relógio de Deus "no horário"; figueira e videira secas, ele canta, selo HC 3:17; o campo continua seco e o coração dele acende. |
| 4. A cruz 3:42–4:29 | Selo 4 pesado no Gólgota escuro; meio-dia, o céu apaga, relógio 12→3, "SEXTA"; close, o grito "Deus meu, Deus meu…"; plano aberto, o céu calado e a ovelha ao pé da cruz; ovelha chorando à noite e Jesus de mãos marcadas chega do lado; Salmos 22, selo SL 22:1; a luz rompe sobre a cruz, selo SL 22:24; SEXTA → SÁBADO (túmulo à noite) → DOMINGO; a pedra rola, linho dobrado, Jesus ressuscitado, "RESSUSCITOU". |
| Final 4:29–4:57 | Retratos de Lázaro, Ana e Habacuque, ícone de mudo e depois luz (calado, nunca ausente); ovelha no sábado, a folhinha vira DOMINGO e o sol entra; aviãozinho pra quem ora no escuro; EU QUERO / direct / segue (igual ao ep. 8). |

## 6. Som

Trilha ElevenLabs Music em 20 seções alinhadas aos blocos (tensão no gancho, piano e violoncelo em Betânia, lamento em "Jesus chorou", explosão de coro em "vem pra fora", oboé dos anos de espera, cordas inquietas em "até quando", escuridão grave na cruz, quase silêncio no sábado e explosão na ressurreição, nascer do sol no final). Efeitos reaproveitados da biblioteca + 2 novos (choro, voz com eco no túmulo). Mix −14 LUFS, pico −1,5 dBTP; pausa colada com `tools/cola_pausa.py`.
