# Curto 06 — "Deus não deixa tua casa sozinha à noite" · decupagem visual

Vertical 1080×1920, 30 fps, ≈ 68,4 s (voz 67,39 s + 0,4 s de abertura + 0,6 s de cauda = 2052 quadros). **Roteiro v2** na fórmula dos virais do canal ("Deus ouve toda oração? Não." / "Esquece."): pergunta + NÃO + Esquece + 3 itens numerados + segredo escondido no 3º. Estilo Mascote v2 + papel/letreiros do Tinta e Papel.
**Mesmo motor, mesmo contrato e mesmo nível de detalhe do curto 05** (`src/curtos/05-celular-na-cama/` + `episodios/curto-05-celular-na-cama/decupagem.md`): leia os dois antes de começar.
Tempos = `audio/words.json` (função `w("BLOCO", "palavra", n)` e `T.BLOCO`/`TF.BLOCO` em `src/curtos/06-anjo-na-casa/comum.tsx`). O vídeo começa em a = −0,4.
Elenco e cenários: `src/curtos/06-anjo-na-casa/elenco.tsx` = TUDO do curto 05 (casal de pijama, quarto, sala, janela, abajur, LuzDeus, Zzz, Cintila, CarimboSelo, BalaoComentario, AviaoPapel, Coracao, BibliaDourada…) + peças novas de `elenco_casa.tsx`.

**Modelagem (não copiar o original):** tema provado (anjo protegendo a casa, Sl 34:7), cena doméstica à noite com filho dormindo, envio pra família orar pela casa. Nossa identidade: ovelhinhas mascote de cabeça grande, casa simples, humor leve e carinho. **Nada de demônio, vulto, sombra assustadora ou dramatização realista.** O anjo é amigo, fofo, de vigia — nunca guerreiro assustador. Deus = luz dourada, nunca figura humana.

## A ideia que costura tudo (objeto plantado → pago)
**A BARRACA DO ANJO NO QUINTAL + O "3" ESCONDIDO.**
- **Quadro 0 → 4,3 s (impacto):** a CASINHA à noite; as janelas apagam e uma NÉVOA PRETA cobre a casa; no "Não." JESUS desce com dois ANJOS numa luz dourada e a luz varre a névoa; no "Tá escrito na Bíblia" a Bíblia dourada brilha. Fica junto à porta uma **luzinha dourada** que NÃO apaga (loop aberto: quem é?).
- **H3 "a terceira quase ninguém percebe":** três cartas 1·2·3 caem sobre a casa; a carta "3" fica VIRADA, com um **olho fechado** desenhado no verso (loop aberto). Daí até o fim de E2 um rastreador "1 · 2 · 3" em cartão no canto superior esquerdo (abaixo de y 260!), item atual aceso.
- **A1 "anjo" (17,1 s):** a luzinha da porta era a lanterna do ANJO de vigia. **A2:** a BARRACA dourada se arma no quintal.
- **D2 "Deus não" (38,7 s):** a mãe cochilou na cadeira; corta pra fora: o anjo de olhos bem abertos, barraca acesa.
- **E1 "Três: ele abre teus olhos" (42,5 s):** a carta "3" vira: o olho do verso ABRE com brilho dourado (paga o loop). **E2:** os morros cheios de cavalos e carros de fogo → letreiro "JÁ ESTAVA LÁ" (o segredo: a proteção já estava lá, faltava ver).
- **F2 (último plano do vídeo):** a MESMA vista de fora do quadro 0, a família na janela; as luzes apagam; só a barraca do anjo fica acesa; o anjo acena. Fecha o loop.

## RITMO (pedido do dono em 2026-12-18): ~30–35% MAIS CALMO que o ep. 19 ("Tem um pecado que Deus NÃO perdoa")
O ep. 19 ficou frenético demais: ~1 plano a cada 1,6 s, ~1 tremor por segundo (88 tremores, 42 amassa, 41 impactos em 91 s). Nada pode ficar parado muito tempo, mas aqui alivia:
- **Plano médio ≈ 2,3–2,6 s** (≈ 28–30 planos no vídeo inteiro de 68 s); cada módulo conta: gancho+item 1 ≈ 10–11 planos, item 2 ≈ 5, item 3 ≈ 5–6, final ≈ 5–6, CTA ≈ 3.
- **Tremor/hit-stop/amassa SÓ nos golpes principais** (≈ 10–12 no vídeo todo): "Não." (+Jesus), "Esquece.", "ACAMPA", "DEUS NÃO.", carros de fogo, "NÃO É ISSO.". O resto: câmera leve e contínua (push/pan lento), sem chacoalhar.
- **Um acontecimento novo a cada ~3 s** (nunca mais de ~2,5 s sem nada mudar), mas **no máximo 1–2 coisas animando ao mesmo tempo** além do personagem que fala/reage. Deixa o olho respirar.
- **Letreiros um por vez**, legíveis por ≥ 1,2 s; sem letreiro em toda frase (só nas palavras-chave da tabela).
- Flash branco só na troca de cena (lugar novo); dentro da mesma cena, `flash:false`.

## Regras de retenção (valem pra todo plano) — iguais às do curto 05, com o RITMO acima
1. **Quadro 0 já em movimento e com a promessa escrita** (letreiro do gancho legível sem som).
2. **Um acontecimento visual novo a cada 2–4 s**, ligado à fala. Nunca mais de ~2 s parado. Respiro = personagem reagindo.
3. **Palavra-chave grande** (`Quadro`/letreiro) só na palavra da revelação, uma por vez, entrando 0,05–0,1 s antes da palavra.
4. **Rosto reage a cada revelação** (olhar dirigido, piscada, boca).
5. **Câmera com motivo:** aproxima na revelação, abre na virada, treme no impacto. Sempre um movimento leve contínuo.
6. **Impacto = hit-stop** (2–3 quadros quase parados) + amassa/tremor nos golpes ("ACAMPA", "DEUS NÃO", "carros de fogo", "NÃO.").
7. **Referência bíblica** em etiqueta em toda citação: SL 34:7 · SL 121:4 · 2RS 6:17.
8. **Zona segura:** nada importante acima de y 260 nem abaixo de y 1660. A legenda corrida ocupa y ≈ 1480–1560 (a montagem desenha): não pôr texto ali; personagem pode passar por trás.
9. **Continuidade:** objeto que sai num plano entra no próximo do mesmo lado/tamanho. `flash: false` em cortes dentro da mesma cena.
10. **Sem tela vazia e sem texto pequeno** (fonte mínima ~44 px). Emoji não sai no Chromium headless: ícones são desenhados.
11. **Humor leve e carinho.** Noite azul aconchegante (não sombria). A mãe é a Ovelhinha do curto 05; o pai é o Carneiro.

## Elenco novo (feito em `elenco_casa.tsx`; o resto vem do curto 05)
- **MÃE = `Ovelhinha`** (curto 05, pijama coral) · **PAI = `Carneiro`** (curto 05, pijama azul-petróleo).
- **FILHO — `Cordeirinho`**: mesma família da Ovelha2/casal (linha #3b2416, cabeça grande, lã em lóbulos), ~62% da altura da mãe, cabeça proporcionalmente MAIOR, topetinho de lã, pijama azul-claro com estrelinhas amarelas. Poses: em pé, sentado, ajoelhado orando (mãos juntas), e **deitado dormindo** (`CordeirinhoDeitado`: cabeça no travesseiro, de lado/frente, olhos fechados, boquinha aberta, cobertor até o queixo, abraçado num **bichinho de pelúcia** — um leãozinho). Expressões: dorme, sorri dormindo, feliz, reza, surpresa.
- **ANJO — `Anjo`**: fofo, cabeça grande, mesmo traço; base `Pessoa2` com `ANJO2` (asas, auréola, cabelo cacheado dourado) — pode ser um componente próprio se ficar melhor. Poses: sentado de vigia numa banquetinha com a **lanterna** na mão (olhos BEM abertos, atento), em pé de guarda, acenando, abrindo as asas por cima da casa (`asasAbertas` 0..1). Expressões: atento, sorri, pisca, acena. NUNCA dorme (no máximo boceja e se sacode, cômico).
- **`Lanterna`** (lampião de acampamento com chama dourada, `luz` 0..1, brilho circular suave).
- **`BarracaAnjo`**: barraca de acampamento em A, lona creme com faixa dourada, porta aberta mostrando luz quente dentro; `monta` 0..1 (estacas → varetas → lona sobe → bandeirinha), `luz` 0..1. Bandeirinha no topo com uma estrela.
- **`CasinhaNoite`** (cenário, 1080×1920, `luz`/`a`): casa simples térrea de cartão (parede creme, telhado terracota, chaminé), porta de madeira, **3 janelas** (`janelas: [0..1,0..1,0..1]` acesas/apagadas, com cortinas), varandinha com degrau, quintal com grama azulada, cerquinha branca, árvore, lua grande e estrelas piscando, morrinhos v2 ao fundo. Ponto da porta e do quintal exportados (`CASA.porta`, `CASA.quintal`) para pôr o anjo e a barraca. Prop `naFrente` / `noQuintal` como no curto 05.
- **`QuartoFilho`** (cenário): parede azul-noite com estrelinhas pintadas, `Janela` (curto 05) com lua, **caminha de solteiro** (cabeceira com estrela), criado-mudo com abajur de lua (`aceso`), tapetinho redondo, brinquedos (bloquinhos, barquinho), **cadeira de balanço** ao lado da cama (onde a mãe cochila). Porta entreaberta com fresta de luz do corredor. `luz`: "escuro"/"abajur".
- **`ZzzMae`**: usar `Zzz` do curto 05.

## Elenco do Eliseu (feito DENTRO do módulo `cenasEliseu.tsx` ou `elenco_eliseu.tsx`, só usado lá)
- **ELISEU**: `Pessoa2` idoso, **careca** (2Rs 2:23) com barba branca, manto marrom de profeta; olhar calmo. **SERVO (Geazi)**: jovem, túnica clara, cabelo curto; expressão de medo cômico (olhos arregalados, dentes batendo, gotas de suor), depois boquiaberto de espanto.
- **SOLDADOS ARAMEUS**: pequenos, fofos, capacete pontudo, lança e escudo redondo, cores frias; muitos em anel ao redor da cidade (instâncias/cartões). Não assustadores: rostinhos sérios.
- **DOTÃ**: cidadezinha murada no alto de um morro, de madrugada.
- **CAVALOS E CARROS DE FOGO**: cavalinhos estilizados feitos de chama laranja/dourada (crina de fogo animada), carros (bigas) com rodas de fogo; brilho quente. Enchem os morros em volta.

## Decupagem (tempos = início da palavra, em segundos de fala `a`)

### MÓDULO GANCHO + ITEM 1 (`cenasGancho.tsx`) — a = −0,4 até 24,56 (H1, H2, H3, A1, A2)
| Tempo | Fala | Imagem |
|---|---|---|
| −0,4–2,6 | "Tua casa fica sozinha quando todo mundo dorme?" | **IMPACTO EM 4–5 s (pedido do dono: todo gancho tem JESUS e mostra que é da Bíblia).** `CasinhaNoite` à noite, push-in já no quadro 0, letreiro "TUA CASA FICA **SOZINHA**?" desde o quadro 0. As 3 janelas apagam uma a uma (0,75 "sozinha" · 1,56 "todo" · 2,00 "dorme") e uma **NÉVOA PRETA** (fumaça densa, roxo-quase-preto, em lóbulos de tinta, com fiapos que se enroscam) sobe do chão e vai COBRINDO a casa: cerca → paredes → telhado; as estrelas somem por trás dela. Sem rosto, sem garra, sem demônio: só névoa pesada e fria (cristais de gelo nas bordas). |
| 2,69–3,2 | "Não." | HIT: um RASGO de luz dourada vertical se abre no céu (hit-stop + tremor) e **JESUS** (`JESUS2`, túnica branca, manto vermelho, auréola) desce no meio da luz, braços abrindo, com **dois ANJOS** (`ANJO2`) de cada lado com luz. Letreiro "**NÃO.**". |
| 3,25–4,3 | "Tá escrito na Bíblia." | Jesus abre a mão: uma onda de luz dourada em anel varre a névoa preta, que se desfaz em fiapos e foge pelas bordas da tela (rodopiando, cômico-dramático); a casa reaparece limpa e quentinha, estrelas voltam. 3,78 "Bíblia": a `BibliaDourada` aberta brilha na mão de Jesus / sobre a casa; etiqueta "SL 34:7". Jesus sobe/some na luz deixando, junto à porta, a **luzinha dourada** pulsando (o anjo de vigia — loop aberto). |
| 4,44–7,4 | "Você acha que quem guarda tua casa à noite é a fechadura." | Close na porta: a FECHADURA/cadeado vira personagenzinho metido (peito estufado, chave no cinto) — 6,63 "fechadura": letreiro "A **FECHADURA**?". |
| 7,53–8,5 | "Esquece." | O cadeado leva um peteleco/abre com "boing" e cai sentado; X vermelho; letreiro "**ESQUECE.**" (hit-stop). |
| 8,62–11,7 | "Deus faz três coisas pela tua casa enquanto você dorme." | Câmera abre: casa inteira; 9,25 "três": três cartas de papel "1", "2", "3" caem em leque sobre o céu da casa (toc toc toc); 11,12 "dorme": a casa ronca (janelas como olhos fechados, zzz). |
| 11,81–14,4 | "E a terceira quase ninguém percebe." | Close na carta "3": ela vira de costas e mostra um **OLHO FECHADO** desenhado (cílios); um "?" dourado gira em volta. Letreiro "A **TERCEIRA**…". A carta vai pro canto (vira o rastreador 1·2·3). |
| 14,55–16,8 | "Um: ele manda acampar." | Carimbo "1" (rastreador acende 1). 15,74 "acampar": letreiro "**ACAMPA**" (hit). |
| 16,92–17,9 | "O anjo do Senhor" | REVELAÇÃO: a luzinha da porta era a lanterna do ANJO sentado na banquetinha; ele acena pra câmera (17,1 "anjo"). Etiqueta "SL 34:7". |
| 17,92–20,0 | "acampa ao redor dos que o temem." | O anjo abre as asas e um ANEL de luz dourada envolve a casa inteira (câmera abre); 19,20 "temem": brilho na casa. |
| 20,12–21,2 | "Não é visita." | Gag: o anjo de mochila passa correndo na frente da casa (rabisco de velocidade) — X vermelho "VISITA". |
| 21,28–23,0 | "É barraca armada no teu quintal," | `BarracaAnjo` `monta` 0→1 no quintal (21,37 "barraca": estacas batem; 21,81 "armada": lona sobe; bandeirinha). O anjo se instala: banquetinha, lanterna no gancho, caneca. |
| 23,06–24,5 | "a noite inteira." | Time-lapse: a lua atravessa o céu rápido (23,19 "noite"), estrelas giram; relógio pequeno "23:00 → 3:00 → 5:30"; o anjo atento, barraca acesa. |

### MÓDULO CTA (`cta.tsx`) — 24,57 até 30,80 (C1) — **depois do item 1 (~36% do vídeo), ~6 s, RÁPIDO e mostrando o site de verdade** (pedido do dono)
| Tempo | Fala | Imagem |
|---|---|---|
| 24,74–25,9 | "Antes do dois:" | Saída do item 1: a carta "2" do rastreador balança no canto como quem espera; a ovelha mascote (`Ov`) entra pela lateral segurando o celular e o puxa pra frente da câmera. |
| 25,99–27,3 | "a Bíblia inteira explicada" | O `Celular` GRANDE (≈ 70–75% da altura útil, centralizado) com K1 (home "A Bíblia inteira, no seu ritmo" → "Escolha uma história" → toque em "A criação"). Letreiro curto "A BÍBLIA INTEIRA **EXPLICADA**". Sem preço. |
| 27,36–28,4 | "tá no meu site." | K2 (Gênesis: ilustrações passando no "Próximo"), troca deslizando como dedo. |
| 28,49–30,7 | "Comenta eu quero, que eu te mando." | K3 (busca "anjo" → "O anjo… toca nele, dá pão e água"). 29,17 "quero": balão "EU QUERO" sobe do pé (pop). Sai rápido (30,6) para o item 2. |

### MÓDULO ITEM 2 (`cenasQuarto.tsx`) — 30,80 até 42,36 (D1, D2)
| Tempo | Fala | Imagem |
|---|---|---|
| 30,97–33,2 | "Dois: ele não cochila." | Carimbo "2" (rastreador acende 2); letreiro "ELE NÃO **COCHILA**". Fundo: `QuartoFilho` escuro, a porta abre e a fresta de luz do corredor cresce; a mãe (Ovelhinha) entra na ponta dos pés. |
| 33,40–35,0 | "Você põe a mão na testa do teu filho" | CENA-ÂNCORA: close da mãe inclinada, a mão (casco) pousa na testa do Cordeirinho dormindo abraçado no leãozinho (33,97 "mão" → 34,40 "testa"); ela sorri doce; ele sorri dormindo; coraçãozinho sobe. Abajur de lua. Câmera desce lenta. |
| 35,12–36,0 | "de madrugada," | Relógio "3:12" no criado-mudo; janela com lua. |
| 36,09–37,2 | "fica um minuto," | Mãe senta na cadeira de balanço olhando o filho; relógio "1 MIN" (`Relogio10` do curto 05). |
| 37,22–38,5 | "e o sono vence." | A cabeça dela pende, sobe, pende (cômico) e ela apaga na cadeira (37,65 "vence"): Zzz. |
| 38,66–39,7 | "Deus não." | CORTE pra fora (`CasinhaNoite`): o anjo na barraca, olhos ARREGALADOS de atento, lanterna acesa. HIT: letreiro "**DEUS NÃO.**" |
| 39,82–42,3 | "Aquele que te guarda não cochila." | Gag: a lua cochila (de touca, zzz) e o anjo quase boceja… se sacode, toma um gole da caneca e fica firme. Etiqueta "SL 121:4". |

### MÓDULO ITEM 3 — ELISEU (`cenasEliseu.tsx`) — 42,36 até 54,79 (E1, E2)
| Tempo | Fala | Imagem |
|---|---|---|
| 42,53–44,7 | "Três: ele abre teus olhos." | Carimbo "3" (rastreador acende 3): a carta "3" vira e o OLHO desenhado ABRE com brilho dourado (paga o loop). Letreiro "ELE ABRE TEUS **OLHOS**". |
| 44,90–46,4 | "Eliseu acordou cercado," | Dotã de madrugada: o servo abre a porta bocejando… 45,71 "cercado": câmera abre e mostra o ANEL de soldados arameus em volta do morro. Etiqueta "2RS 6". |
| 46,50–47,9 | "e o servo gelou." | O servo congela (cristais de gelo, dentes batendo, gota de suor); sacode Eliseu: balão "E AGORA?!". |
| 48,04–49,9 | "Eliseu orou: Senhor," | Eliseu calmo, olhos fechados, mãos levantadas; luz dourada desce. |
| 49,98–51,2 | "abre os olhos dele." | Close nos olhos do servo: abrem com brilho dourado; pupilas viram estrelinhas. |
| 51,35–52,6 | "E o monte estava cheio" | REVELAÇÃO: câmera sobe/abre: os morros acendem de laranja-dourado (52,29 "cheio"). |
| 52,70–54,2 | "de cavalos e carros de fogo." | CAVALOS de fogo (52,70) e CARROS de fogo (53,38) em fileiras, crinas de chama, rodas girando; clarão + tremor; letreiro "**CAVALOS E CARROS DE FOGO**"; etiqueta "2RS 6:17". |
| 54,2–54,8 | — | O anel de fogo envolve o anel de soldados (que engolem seco); letreiro "JÁ ESTAVA **LÁ**" (o segredo do item 3). |

### MÓDULO FINAL (`cenasFinal.tsx`) — 54,79 até o FIM (O1, F1, F2) — o último quadro emenda o loop com o quadro 0
| Tempo | Fala | Imagem |
|---|---|---|
| 54,96–56,3 | "Nada de ruim acontece?" | `CasinhaNoite` com chuva leve e raio ao longe; a mãe na janela olhando preocupada. Letreiro "NADA DE RUIM **ACONTECE?**". |
| 56,46–57,3 | "Não é isso." | HIT: letreiro "**NÃO É ISSO.**" |
| 57,46–59,8 | "Você só nunca passa a noite sozinho." | Dentro: família (mãe, pai, filho) debaixo de um cobertor no sofá durante a chuva; o filho se assusta com o trovão… pela janela, o anjo segura a lona da barraca contra o vento e faz joinha; luz dourada envolve a casa. Letreiro "NUNCA **SOZINHO**". |
| 60,01–61,7 | "Hoje, antes de apagar a luz," | Mão no interruptor (61,33 "luz") — para antes de apagar. |
| 61,83–62,9 | "ora pela tua casa," | Família ajoelhada junto à cama do filho, de mãos dadas, orando (`reza`), `LuzDeus` suave. |
| 63,01–64,2 | "nome por nome." | Três etiquetas de nome tipo pulseirinha aparecem sobre a família e brilham uma a uma: "MÃE" (63,01), "PAI" (63,33), "FILHO" (63,51). |
| 64,40–66,9 | "E manda esse vídeo pra tua família orar junto." | `CasinhaNoite` (espelho do quadro 0): família na janela acenando; as luzes apagam uma a uma; só a barraca do anjo fica acesa; o anjo acena. Letreiro "MANDA PRA **TUA FAMÍLIA**" + `AviaoPapel` voando pra fora. |

## Capa (depois): a casinha à noite com o anjo na porta e a barraca dourada, "DEUS NÃO DEIXA TUA CASA SOZINHA À NOITE" (centralizado, contido).
