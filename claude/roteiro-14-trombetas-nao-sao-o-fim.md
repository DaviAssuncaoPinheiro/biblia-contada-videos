# Ep. 14: O Apocalipse NÃO é o fim do mundo (a 7ª trombeta não destrói nada)

Formato: horizontal 1920×1080, 4:14, **visual v2 "mascote"** (`video/src/estilo/v2/`, skill `estilo-mascote`) sobre a mesma base Tinta e Papel. Vozes: narrador Victor Power (`narr`), a mesma dos episódios anteriores; Deus e as vozes do céu com a mesma voz em tom grave e eco (`deus`).
Texto exato da narração: `video/episodios/14-trombetas-nao-sao-o-fim/roteiro.json`. Código: `video/src/episodios/14-trombetas-nao-sao-o-fim/`. Regras de conteúdo: `claude/raiox-vencedores.md`.

## 1. Gancho (0:00–0:36)

- H1: "O Apocalipse é o fim do mundo? Não. As sete trombetas destroem só um terço. De propósito. Tá escrito: Apocalipse oito, sete." Quadro 0: ovelha grande de frente no céu claro, trombeta na mão, pergunta "O APOCALIPSE É O FIM DO MUNDO?" em cima; carimbo "NÃO" aos 2,5 s; a trombeta toca em "sete trombetas"; entra a pizza "1/3".
- H2: "Você imagina Deus perdendo a paciência e acabando com tudo de uma vez. Esquece." Balão de pensamento com a explosão; X.
- H2b (0:16): **pedido de envio com destinatário, antes do minuto 1:** "Manda pra quem acha que o Apocalipse é só filme de terror." A ovelha lança o aviãozinho pra quem assiste o telão "FILME DE TERROR"; o telão é riscado quando o avião chega. O segundo pedido de envio fica no final ("pra quem tem medo do Apocalipse. Você sabe quem é.").
- H3: "São sete trombetas. E antes da primeira tocar, o céu inteiro fica em silêncio… por causa de uma coisa que você fez." Sete anjos; as notas somem no silêncio.
- H4: objeto plantado + loop: "Guarda esse número: um terço. Ele volta no final. E a sétima trombeta… não destrói nada." A pizza "1/3" volta no fim.

## 2. Regras deste episódio

- **Fórmula dos vencedores:** "NÃO" no título; o sujeito é a palavra que todo mundo conhece e teme (Apocalipse), como "Deus", "céu" e "diabo" nos vencedores, e as 7 trombetas são a lista; promessa nos 2 primeiros segundos; item 1 aos 36 s (o pedido de envio no gancho custa 4 s); pausa "EU QUERO" a 1:08; total 4:14; pedido de envio como recado indireto ("você sabe quem é").
- **Medo no gancho, consolo no fim.** Cada item vira promessa pessoal: sua oração fez o céu parar / quem avisa quer te salvar / você já tá marcado / a última é coroação e ressurreição.
- **Fiel ao texto, sem especulação.** Ap 8:1-6 (silêncio, incensário, orações dos santos); Ap 8:7-12 (quatro trombetas, um terço); Ez 33:3-5 (o vigia e a trombeta); Ap 9:1-4 (gafanhotos, ordem de não tocar em quem tem o selo); Ef 1:13 (selados com o Espírito ao crer); Ap 9:20-21 (não se arrependeram); Ap 11:15 (o reino do mundo); 1Co 15:52 (a última trombeta de Paulo, citada sem afirmar que é a mesma). Nada de datas, "já começou", Chernobyl ou ordem fixa de selos, trombetas e taças. Texto bíblico parafraseado, com a referência na tela.
- **Pedido de comentário no meio** (2:19, "sim ou não") com promessa de virada na sétima; **pausa "EU QUERO" padrão** (`pausaEuQuero`), agora com a ovelha v2.

## 3. Título, capa e HUD

- **Capa 16:9 e 9:16:** "O APOCALIPSE / NÃO É O FIM", etiqueta "as 7 trombetas explicadas", ovelha v2 de frente erguendo a trombeta, pizza "1/3", selo AP 11:15.
- **HUD:** "7 trombetas", 7 bolinhas que acendem a cada toque; letreiros DEPOIS DA SUA ORAÇÃO / É AVISO, NÃO SENTENÇA / QUEM TEM O SELO / A SÉTIMA TROMBETA.

## 4. Som

- Efeitos novos: trombeta, trombeta curta, shofar, gafanhotos, granizo, ronco. 193 batidas ancoradas nas ações e 4 camas (mar, fogo, gafanhotos, pássaros).
- **Trilha montada por colagem** das trilhas dos ep. 4, 7, 9, 11, 12 e 13 (`video/tools/musica_colar.py`, receita em `som.json` → `musica.colagem`), porque a cota de geração de música da ElevenLabs acabou. Trocar por trilha própria quando houver crédito: `python3 tools/som_gerar.py episodios/14-trombetas-nao-sao-o-fim musica` e mixar de novo.

## 5. Decupagem (resumo)

| Trecho | Tela |
|---|---|
| Gancho 0:00–0:36 | ver seção 1. |
| 1. A oração 0:36–1:08 | Ovelha orando e a trombeta esperando; João vê o céu calar, relógio de meia hora; anjo no altar com o incensário de ouro; os bilhetes de oração dentro, o da ovelha também; a fumaça sobe e os sete anjos pegam as trombetas; o bilhete "que ninguém ouviu" sobe e o céu inteiro se abre (quadro congelado da pausa). |
| Pausa 1:08–1:35 | padrão EU QUERO, com a ovelha v2. |
| 2. Aviso 1:35–2:19 | Trombeta + placa de aviso, martelo de sentença riscado; 1ª: granizo e fogo, um terço das árvores; 2ª: montanha em chamas no mar, um terço vermelho; 3ª: estrela Absinto, um terço do rio amargo; 4ª: sol, lua e estrelas com um terço apagado; três pizzas "1/3"; o vigia no muro toca o shofar e a ovelha escapa a tempo; o lobo não avisa; "quer te salvar", coração. |
| Comentário 2:19–2:28 | Balões SIM / NÃO e a sétima trombeta com "?". |
| 3. O selo 2:28–2:55 | O selo carimba na testa da ovelha, cúpula de proteção; 5ª trombeta, abismo, gafanhotos com ferrão; a ordem (voz de Deus): árvores com visto, os gafanhotos desviam da ovelha selada; Paulo com o rolo, EFÉSIOS 1:13, Jesus; close "você já tá marcado". |
| 4. A sétima 2:55–3:43 | A sétima trombeta sozinha, a ovelha com medo; as seis trombetas tocadas, "6×", APOCALIPSE 9:20; o dorminhoco que não acorda com o alarme; o sétimo anjo toca: fogo, estrela e lápide riscados; vozes no céu; Jesus coroado sobre o mundo, "ELE VAI REINAR PRA SEMPRE"; "não é praga, é coroação"; Paulo, 1 CORÍNTIOS 15:52, os mortos levantam; a ovelha de mãos dadas com a avó. |
| Final 3:43–4:14 | A pizza "1/3" volta: Deus podia ter levado tudo, os dois terços viram "TEMPO"; SUSTO riscado → CHAMADO; "FIM" riscado, o abraço de Jesus, "é a chegada"; aviãozinho pra quem tem medo do Apocalipse; EU QUERO / direct / segue. |
