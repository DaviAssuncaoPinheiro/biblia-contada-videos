# Curto 04 — "O pedaço que o diabo cortou" · decupagem visual

Vertical 1080×1920, 30 fps, 97,2 s (voz 96,6 s + 0,6 s). Estilo Mascote v2 (skill `estilo-mascote`). Tempos = `words.json` (já em `comum.tsx`: `T`, `TF`, `M`).

## Ideia visual que costura tudo (objeto plantado → pago)
**A TIRA DE PAPEL** cortada do Salmo 91 ("em todos os teus caminhos"). É o "pedaço".
- **0 s:** a garra do diabo corta a tira da página. A tira voa **de costas** (`Tira verso`): ninguém lê o que está escrito. Isso abre a lacuna.
- **N2 (16,9 s):** quando o diabo "cita", ele segura a página **com o buraco**. É uma pista visual pra quem presta atenção.
- **N3 (32,8 s):** a página inteira é aberta e o grifo amarelo passa em "em todos os teus caminhos". A lacuna fecha.
- **N4 (35 s):** a garra corta a mesma linha. É o callback do gancho.
- **F1 (86,8 s):** a tira volta pra página com brilho. A página fica inteira.
- **F2 (93,7 s):** a ovelha (você) segura a tira virada pra câmera. O último quadro é a página do Salmo 91 centralizada, igual ao quadro 0, pra emendar o loop de quem assiste de novo.

## Regras de retenção (valem pra todo plano)
1. **Quadro 0 já em movimento e com a promessa escrita.** Nada de entrada lenta. Título do gancho legível sem som.
2. **Um acontecimento visual novo a cada 2–4 s**, sempre ligado à fala: entra um personagem, a câmera se move com motivo, uma palavra-chave estoura, um objeto muda de estado. Nunca deixar mais de ~2 s de imagem parada. Respiro é o personagem reagindo, não tela congelada.
3. **Palavra-chave grande** (Quadro/Letreiro) só na palavra que carrega a revelação. Uma por vez. Entrada com `pk` no instante da palavra (adiantar 0,05–0,1 s).
4. **Rosto reage a cada revelação:** surpresa, desconfiança, alívio. Ovelha e Jesus com expressão viva, olhar dirigido (`olho`), piscada.
5. **Câmera com motivo:** aproxima na revelação, abre na virada, treme no impacto. Sempre um leve movimento contínuo (`leve`, zoom 1→1,06) pra nada ficar morto.
6. **Impacto = hit-stop:** 2–3 quadros quase parados + amassa/tremor + flash curto no corte da tira, no "PULA", no "TESTE".
7. **Referência bíblica** em etiqueta pequena em toda afirmação: Mt 4:5-6, Sl 91:11, Sl 91:1, Mt 4:7 · Dt 6:16.
8. **Zona segura:** nada importante acima de y 260 nem abaixo de y 1660. A legenda corrida ocupa y ≈ 1480–1560 (o index desenha): não pôr texto ali; personagem pode passar por trás.
9. **Continuidade entre planos:** o objeto que sai num plano entra no próximo do mesmo lado/tamanho. O flash branco na troca de plano é opcional (`flash: false` pra cortes dentro da mesma cena).
10. **Sem tela vazia** e sem texto pequeno. Fonte mínima ~44 px em 1080.

## Elenco
- **Jesus:** `JESUS2` (Pessoa2). Calmo, firme, nunca assustado.
- **O Tentador (diabo):** NOVO, `elenco.tsx`: `Tentador2` + `Garra` com tesoura.
  - Corpo: alto e magro, capuz e manto roxo-escuro (#4a3466 / #2f2140), rosto cinza-lilás.
  - Rosto: olhos amarelos estreitos, sorriso torto, dois chifrinhos saindo do capuz, dedos longos.
  - Tom: assustador no nível desenho infantil. Nada de sangue nem grotesco. Mesma linha e cor chapada do v2.
  - Expressões: `sorri` (malicioso), `fala`, `bravo`, `recua` (perdeu).
- **Ovelha (você):** `Ov`. É quem assiste. Aparece nos trechos com "você".
- **Anjos:** `ANJO2`.

## Decupagem

### MÓDULO TEMPLO (`cenasTemplo.tsx` + `elenco.tsx`) — 0 a 22,9 s

| Tempo | Fala | Imagem |
|---|---|---|
| 0,00–1,9 | "Tem um pedaço do Salmo 91" | Página do Salmo 91 grande e centralizada, levemente inclinada. A **garra com tesoura já cortando** a linha da tira (corte avançando). Letreiro no topo: "O PEDAÇO QUE O DIABO **CORTOU**" (cortou em vermelho). Etiqueta "SALMO 91". |
| 1,9–2,4 | "que o diabo" | O rosto do Tentador surge por trás da página, sorriso torto, olho amarelo brilha. |
| 2,37 | "pulou" | **Snip**: a tira se solta (hit-stop + tremor), voa girando **de costas** (`verso`). |
| 2,7–3,6 | "quando citou pra Jesus" | Corte rápido: Tentador de perfil falando, Jesus calmo diante dele. Pode ser no alto do templo, já antecipando a cena. |
| 4,28–6,9 | "E é exatamente o pedaço que fala de você" | A tira (de costas) voa em direção à câmera e cresce. Letreiro "**FALA DE VOCÊ**" com seta apontando pra fora da tela (pra quem assiste). |
| 7,29–9,5 | "Depois do deserto, ele leva Jesus" | Deserto (`ep15/deserto` ou cenário v2): Jesus magro, o Tentador ao lado. Rajada de vento/poeira leva os dois (transição). |
| 9,59–11,7 | "pra Jerusalém, no ponto mais alto do templo" | Jerusalém vista de cima: muralha, casinhas e o templo branco e dourado. Câmera sobe pela parede do templo até o pináculo (11,3 "alto"). Etiqueta "MATEUS 4:5". |
| 12,64–15,5 | "E diz: se você é o Filho de Deus, pula" | Os dois na borda do pináculo, a cidade lá embaixo, pequena. O Tentador debocha e aponta pro abismo. Em 15,49 "**PULA**": letreiro vermelho enorme, câmera olha pra baixo (vertigem: zoom e rotação), pedrinha caindo. |
| 16,4–17,8 | "Porque está escrito:" | O Tentador abre a **página do Salmo 91 com o buraco** na linha da tira (`PaginaSalmo corte=1 semTira`), segurando como quem cita. |
| 17,86–21,6 | "Deus vai mandar os anjos te segurarem, pra você não bater o pé numa pedra" | Balão de pensamento ou sonho: anjos (`ANJO2`) segurando alguém no ar. Pé a um palmo de uma pedra (20,7 "bater"). Etiqueta "MATEUS 4:6". |

### MÓDULO VOCÊ (`cenasVoce.tsx`) — N2b, N6, N8a, F1a

| Tempo | Fala | Imagem |
|---|---|---|
| 22,88–28,0 | "Se você já se agarrou no Salmo 91 num momento difícil, conhece essa frase." | Noite, quarto (`ep15/quarto` ou v2), chuva na janela. A ovelha sentada na cama, com os olhos cheios d'água, abraçada a uma Bíblia aberta. 25,3 "momento difícil": celular ao lado com notícia ruim (ícone, sem texto pequeno). 26,36 "conhece": ela ergue os olhos e acena que sim. Letreiro "VOCÊ CONHECE **ESSA FRASE**". Tom: acolhedor e reconhecível, não deprimente. |
| 58,56–61,7 | "Habitar não é visitar Deus quando aperta. É morar." | Tela dividida. Esquerda **VISITAR**: a ovelha de guarda-chuva bate na porta na tempestade (60,55 "aperta"), o sol volta e ela vai embora. Direita **MORAR** (61,4): a ovelha dentro da casa, lareira, luz quente, porta fechada por dentro, tranquila. Letreiro "HABITAR ≠ VISITAR". |
| 62,49–65,7 | "Então pensa: você mora, ou só visita?" | Câmera aproxima da ovelha, que olha pra câmera. Duas "fichas" de enquete aparecem: "MORO" e "SÓ VISITO", com o marcador piscando entre elas. É pergunta direta, sem pedir comentário. |
| 73,34–77,4 | "Sabe quando a gente escolhe errado e depois cobra Deus pra segurar?" | Bifurcação: placa "CAMINHO" e placa "ATALHO". A ovelha pega o atalho (74,46 "errado": X vermelho). Ela escorrega até a beira de um barranco, pendurada, e aponta pro céu cobrando (75,57): balão "SEGURA AÍ!". Leve humor. |
| 82,14–86,7 | "Mas se você está no caminho que Deus te deu, a promessa é sua inteira" | Manhã dourada, caminho (`Caminho2`) entre morros. A ovelha anda tranquila com um anjo ao lado (meio transparente, guardando). 84,7 "promessa é **sua inteira**": letreiro, luz cresce. |

### MÓDULO PÁGINA (`cenasPagina.tsx`, dono de `pagina.tsx`) — N3, N4, N5, F1b

| Tempo | Fala | Imagem |
|---|---|---|
| 28,2–30,4 | "Mas abre o salmo no versículo onze." | Uma Bíblia fechada se abre (capa virando) e mostra o Salmo 91. 29,35 "versículo onze": a câmera vai até o v11 (`foco="11"`), aparece o selo "11". |
| 30,49–34,74 | "Ele diz: os anjos vão te guardar em todos os teus caminhos." | 31,4 "anjos": anjinhos desenhados à margem. 32,79 → 33,8: o **grifo amarelo passa** palavra por palavra em "em todos os teus caminhos" (`marca` 0→1). Etiqueta "SALMO 91:11". Close final na linha grifada. |
| 35,0–37,8 | "Foi exatamente essa parte que ele tirou." | A **garra com tesoura** (a mesma do gancho, de `elenco.tsx`, ou uma versão própria idêntica no visual) entra e corta a linha grifada (`corte` 0→1 entre 35,3 e 36,9). 36,92 "tirou": a tira é arrancada (hit-stop, flash), fica o buraco. Carimbo vermelho "CORTADO". |
| 48,43–51,4 | "Por que tirar logo isso? Porque essa promessa tem dono." | A tira flutua sozinha, agora com o texto. Um "?" grande pulsa. 50,7 "promessa": a tira brilha. 51,39 "dono": etiqueta de bagagem amarrada na tira, escrito "TEM DONO". |
| 52,4–55,0 | "O salmo começa dizendo pra quem ela é:" | A página desce e a câmera sobe até o v1 (`foco="1"`). Etiqueta "SALMO 91:1". |
| 55,11–58,4 | "aquele que habita no esconderijo do Altíssimo." | Ilustração (Sl 91:1,4): duas asas enormes e douradas cobrindo uma casinha numa fenda de rocha, luz saindo da janela. A ovelha espia de dentro, segura. Letreiro "**HABITA**" (56,2 "esconderijo"). |
| 86,8–89,7 | "em todos os teus caminhos, Ele te guarda." | A tira volta voando e encaixa na página (`volta` 0→1). A página fica inteira e brilha. 88,47 "Ele te guarda": as asas douradas abraçam a página. |

### MÓDULO CTA (`cta.tsx`) — 38,13 a 48,2

| Tempo | Fala | Imagem |
|---|---|---|
| 38,13 | "Comenta EU QUERO" | Fundo: a página com o buraco, escurecida e desfocada (continuidade do N4). Botão vermelho "COMENTA **EU QUERO**" entra, pulsando. A ovelha entra e aponta pro botão. |
| 39,6–40,8 | "que eu te mando o site:" | Celular (`Celular` de `stories/01-site/comum`) sobe com a **gravação real do site** (`public/curtos/04-salmo-91/K1..K4.mp4`). |
| 40,95–42,8 | "a Bíblia inteira contada em histórias" | Clip K1 (Gênesis, "A criação", passando os quadros). Cartão pequeno ao lado: "📖 HISTÓRIAS DE GÊNESIS A APOCALIPSE". |
| 43,07–43,9 | "com quiz" | Clip K2 (quiz respondido certo). Item "✅ QUIZ". |
| 43,9–45,0 | "devocional e trilhas" | Clip K3 (trilhas de 7 dias). Itens "🙏 DEVOCIONAL" e "🗓️ TRILHAS". |
| 45,3–46,3 | "toda semana" | Clip K4 (Clube: "toda semana chega uma aula nova"). Item "TODA SEMANA". |
| 46,36–48,2 | "A primeira parte é de graça." | Selo "1ª PARTE **GRÁTIS**" carimbado. A ovelha pula de alegria. Sai tudo em 48,2. |

O cartão fica pequeno ao lado do celular. Sem legenda corrida nesse trecho (o index já tira).

### MÓDULO RESPOSTA (`cenasResposta.tsx`, depois do Templo) — N7, N8b, F2

| Tempo | Fala | Imagem |
|---|---|---|
| 66,06–68,0 | "E Jesus nem discutiu." | De volta ao pináculo (mesmo cenário do Templo). Jesus sereno, ergue a mão aberta. O Tentador para no meio da frase. |
| 67,94–72,3 | "Respondeu com outro versículo: não ponha o Senhor, seu Deus, à prova." | Um rolo de pergaminho de Deuteronômio desenrola na frente de Jesus. 69,96: a citação aparece em letreiro grande, linha por linha. O Tentador recua (`recua`), o capuz murcha. Etiqueta "MATEUS 4:7 · DEUTERONÔMIO 6:16". |
| 77,45–79,3 | "Foi isso que o diabo propôs." | O Tentador na beira do pináculo, apontando o abismo outra vez (callback do "PULA"), sorriso torto. |
| 79,4–81,9 | "Isso não é fé. É teste." | 79,95 "fé": a palavra "FÉ" aparece e é riscada. 80,58–81,24 "TESTE": carimbo vermelho enorme cai com impacto (hit-stop, tremor). |
| 89,76–91,0 | "O diabo também sabe versículo." | O Tentador, convencido, segura uma Bíblia aberta e lê de nariz em pé. |
| 91,91–92,8 | "Ele só não lê inteiro." | Revelação cômica: a Bíblia dele é **cheia de buracos recortados** (queijo suíço). O rosto murcha. |
| 93,65–96,1 | "Agora você sabe o pedaço que ele cortou." | A ovelha entra na frente e segura a tira **virada pra câmera**, com o texto legível e o grifo. O Tentador some resmungando. |
| 96,1–97,2 | (respiro) | A página inteira do Salmo 91 centralizada, igual ao quadro 0, para emendar o loop. |
