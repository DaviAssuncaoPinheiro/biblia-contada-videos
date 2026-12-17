# Ep. 18 — Ansiedade é falta de fé? Não.

Horizontal 1920x1080, 30 fps, **2:09** (128,8 s). Visual **Estilo Mascote v2** (skill `estilo-mascote`: `src/estilo/v2/*`) + papel, letreiros, faixa de apoio e carimbos do Tinta e Papel.
Voz: Victor Power (narr, tempo 1.21) e Antônio (Jesus: J1, J2, J3). Tempos exatos: `video/episodios/18-ansiedade-falta-de-fe/audio/words.json` → `T.BLOCO`, `palavra(bloco, txt, n)`, `fimPalavra`, `fala(bloco, a)` em `src/episodios/18-ansiedade-falta-de-fe/tempos.ts`.
Molde de código: ep. 17 (`src/episodios/17-como-vencer-a-tentacao/`, mesmo contrato `Plano`, mesmo HUD) com personagens do ep. 14 (`src/episodios/14-trombetas-nao-sao-o-fim/`, primeiro no v2).

Formato viral do canal: pergunta + negação seca, paradoxo de 2 personagens, mapa com número + segredo ("a terceira quase ninguém conta"), item 1 doméstico (mãe no banheiro), **CTA EU QUERO logo depois do item 1 (44,8 s)**, pedido de comentário no meio, objeção respondida, fecho que consola + envio pra pessoa concreta.

## Versículos (conferidos)
- Sl 55:4-6 (salmo de Davi) — "o coração me estremece no peito… quem me dera asas como de pomba! Voaria e acharia descanso". → Carimbo **SL 55:4-6**
- Sl 55:22 — "Entrega tuas preocupações (lança o teu cuidado) ao Senhor, e ele te susterá". → **SL 55:22**
- Lc 22:44 — "o seu suor tornou-se como gotas de sangue". → **LC 22:44**
- Mt 11:28 — "Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso". → **MT 11:28**
- Mt 26:38 — "A minha alma está profundamente triste, até a morte" (Getsêmani). → **MT 26:38**
- Fp 4:6-7 — "Não andem ansiosos por coisa alguma… apresentem seus pedidos a Deus… a paz de Deus… guardará o coração e a mente de vocês". → **FP 4:6-7**
- Fp 1:13 / At 28:16 — Paulo preso, com o soldado que o guardava. → **FP 1:13** · **AT 28:16**
- "Guardar" em Fp 4:7 = *phroureō*, verbo militar (guarnição de sentinela).
- 2 Co 12:7-9 — pediu três vezes; "A minha graça te basta". → **2 CO 12:9**
- 1 Pe 5:7 — "lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós". → **1 PE 5:7**

## Tempos (s)
H1 0,00 · H2 2,73 · H3 8,44 · H4 13,28 · I1a 18,62 · I1b 21,50 · I1c 30,19 · I1d 37,30 · **P1 44,83** · P2 46,05 · P3 48,47 · P4 51,41 · I2a 52,99 · J1 56,79 · I2b 62,99 · J2 68,32 · M1 72,57 · I3a 77,32 · I3b 79,27 · I3c 87,84 · I3d 91,31 · I3e 100,01 · O1 104,90 · O2 106,92 · J3 110,92 · O3 112,86 · F1 117,08 · F2 124,36 · fim 128,8

## Ideia que costura tudo (plantar → pagar)
**O CORAÇÃO DISPARADO + O SOLDADO DE SENTINELA.**
- Quadro 0: a ovelha ("você") deitada de madrugada, olhos arregalados, relógio 03:12, um CORAÇÃOZINHO vermelho visível no peito batendo rápido (ondas de "tum-tum"). Título na tela.
- O coração disparado volta com Davi (I1b), com Jesus (gotas) e no fim.
- Item 3 planta o SOLDADO romano que guarda Paulo (fora) e a PAZ de Deus como sentinela dourada na porta da mente (dentro).
- Fecho (F1): a mesma ovelha do quadro 0, mesma cama, mas agora o coração bate devagar e uma sentinela de luz dourada (sem rosto humano — luz em forma de escudo/lança) fica de guarda na porta do quarto; ela fecha os olhos e dorme. Emenda o loop.

## Regras de retenção (valem pra todo plano)
1. **Quadro 0 já em movimento** e com a pergunta escrita ("ANSIEDADE É FALTA DE FÉ?").
2. **Um acontecimento visual novo a cada 2–3 s**, ligado à palavra falada. Nunca mais de ~2 s sem algo mudando (gesto, câmera, objeto, texto). Respiro = personagem reagindo.
3. **Troca de plano a cada 2–4 s.** Câmera sempre com movimento leve contínuo; aproxima na revelação, abre na virada, treme no impacto.
4. **Ação forte = antecipação → disparo → passa do ponto → assenta** (`acao`), contato = `amassa`, trajetória em `arco`, acessórios com `balanco`, impacto = hit-stop + `QuadroImpacto` + `tremor`.
5. **Palavra-chave grande** só na revelação (uma por vez), entrando 0,05–0,1 s antes da palavra.
6. **Rosto reage** a cada revelação (piscar, olhar dirigido, expressão).
7. **Carimbo do versículo** em toda citação (lista acima).
8. **Zonas reservadas:** faixa de apoio em y 950–1030 (centro) — nada importante atrás; durante os itens o letreiro + rastreador ocupam x < 790, y < 300 — nada de personagem/texto ali (use `ET`, que desvia sozinho).
9. Deus = luz dourada, nunca figura humana. Jesus pode aparecer (JESUS2). Nada de sangue realista: gotas vermelho-escuras estilizadas, pequenas.
10. Ritmo: não correr. Planos legíveis (silhueta clara), mas sem trecho morto.

## Decupagem

### PARTE 1 — planos1.tsx (0 → 18,62): gancho H1–H4
**H1 0,00–2,6** "Ansiedade é falta de fé? Não."
- 0,0: quarto escuro azulado (luar pela janela). Ovelha deitada na cama, coberta até o pescoço, olhos arregalados para o teto; relógio no criado-mudo "03:12"; coração vermelho no peito batendo rápido com ondas "TUM TUM". Câmera desce devagar sobre ela. Título grande em cima: "ANSIEDADE É FALTA DE FÉ?" (Quadro/letreiro de papel).
- "Não." (2,18): carimbo vermelho gigante "NÃO" cai com impacto (hit-stop + tremor); a ovelha pisca surpresa e vira o rosto para a câmera.
**H2 2,73–8,3** "Davi escreveu que o coração dele disparava. E Jesus suou como gotas de sangue."
- 2,73: virada para um palácio à noite: DAVI2 (rei, coroa) sentado escrevendo num pergaminho à luz de lamparina, harpa ao lado. Em "coração" (3,85) o coração dele aparece no peito e em "disparava" (4,71) dispara (ondas, tremidinha, Davi põe a mão no peito).
- 5,81 "E Jesus": corte para o Getsêmani à noite (oliveiras, lua, pedra). JESUS2 ajoelhado orando sobre a pedra, de perfil 3/4. "suou" (6,40): gotas escorrem da testa; "sangue" (7,49): close nas gotas vermelho-escuras estilizadas, brilho da lua. Carimbo **LC 22:44**.
**H3 8,44–13,2** "Se ansiedade fosse falta de fé, os dois seriam os mais fracos da Bíblia."
- Tela dividida em papel (duas molduras): Davi à esquerda, Jesus à direita. "falta de fé" (9,53): sobre eles uma régua/medidor "FÉ" que despenca para "FRACOS?"; em "os mais fracos" (11,48) aparece um selo "MAIS FRACOS DA BÍBLIA?" e um grande "?" — e em "Bíblia" (12,24) um X vermelho risca o selo (absurdo). Ovelha pequena no canto inferior coçando a cabeça.
**H4 13,28–18,4** "Três coisas que Deus faz com o ansioso. A terceira quase ninguém conta."
- Mesa de papel com 3 cartas/envelopes viradas numeradas 1, 2, 3 (entram em cascata em "Três" 13,28). "ansioso" (14,87): a ovelha ansiosa entra e olha para as cartas. "A terceira" (15,95): a carta 3 treme, ganha cadeado dourado e brilho; "ninguém conta" (17,05): a ovelha faz "shhh" (casco na boca) — loop aberto.

### PARTE 2 — planos2.tsx (18,62 → 44,83): item 1 "NÃO FINGE"
**I1a 18,62–21,4** "Um: não finge que tá tudo bem."
- Virada de página. Letreiro "1 · NÃO FINGE" + rastreador. Ovelha na frente de um espelho segurando uma MÁSCARA sorridente na frente do rosto ("tá tudo bem" escrito num balão falso); atrás da máscara o rosto real triste. Em "finge" (19,68) a máscara cai (arco + amassa no chão) e revela o rosto real. Carimbo grande "NÃO FINGE".
**I1b 21,50–30,1** "Davi escreveu: meu coração dispara no peito. Quem me dera asas de pomba, pra voar e descansar. Salmo cinquenta e cinco."
- Caverna/fortaleza no deserto à noite (Davi fugindo, fogueira). Davi sentado escrevendo. As palavras da fala surgem escritas à mão no pergaminho. "coração dispara" (23,09–23,55): coração dispara no peito dele (pulsos grandes, tremidinha de câmera). "pomba" (26,13): uma pomba branca entra voando em arco e pousa na mão dele; "voar" (26,85): ele imagina — a câmera sobe com a pomba sobre o deserto ao luar (asas batendo, overlap nas penas), sonho; "descansar" (27,32): a pomba pousa num ninho em penhasco. "Salmo" (28,61): carimbo **SL 55:4-6**.
**I1c 30,19–37,2** "Ele não escondeu. E no mesmo salmo: entrega tuas preocupações ao Senhor, que ele te sustenta."
- "não escondeu" (30,52): Davi de joelhos, braços abertos para o céu (nada escondido), sacos/pedras de "preocupação" nas costas dele (com rótulos de desenho: "TRAIÇÃO", "FUGA", "MEDO"). "entrega" (33,23): ele ergue os sacos e eles sobem para uma luz dourada no céu (arco, cada um um pouco depois do outro); "sustenta" (35,98): mãos de luz dourada (sem rosto) amparam Davi por baixo, ele sorri aliviado. Carimbo **SL 55:22**.
**I1d 37,30–44,6** "Tem mãe que chora no banheiro com a torneira aberta pra ninguém ouvir. Isso não é falta de fé. É ali que Deus te encontra."
- Banheiro doméstico à noite (azulejo, pia, espelho, toalha). MÃE (ovelha adulta de avental/lenço no cabelo, `Ovelha2` com acessórios) sentada no chão encostada na porta, chorando baixinho; "torneira aberta" (38,96): torneira jorrando (água animada) — o som "cobre" o choro (ondinhas de som do choro somem atrás das da água); do outro lado da porta, sombra de criança passando. "não é falta de fé" (41,34): etiqueta "FALTA DE FÉ" é riscada. "É ali que Deus te encontra" (42,72): uma luz dourada suave entra pela fresta da porta/janela basculante e pousa no ombro dela como um abraço; ela levanta o olhar; câmera aproxima devagar. Plano final quente (é o que fica congelado no CTA).

### PARTE 3 — planos3.tsx (44,83 → 77,32): CTA + item 2 "VEM CANSADO" + pedido de comentário
**P1–P4 44,83–52,7** CTA (o mesmo do ep. 17, "o do último vídeo"): "Pausa rápida. / Eu fiz a Bíblia inteira explicada. / Comenta: eu quero, que eu te mando. / Agora volta."
- Copiar a pausa do ep. 17 (`planos2.tsx` P1–P4: congela o último plano da parte 2 com barra de player, carimbo PAUSA ⏸, celular grande com os PRINTS REAIS do app de `public/ep17/app/*.png` trocando nas palavras, balão de comentário digitando "EU QUERO", ⏸ → ▶ em "volta"), trocando a ovelha v1 pela v2 (`Ov` do comum) e reancorando nas palavras deste episódio. HUD de item some (comHud já trata).
**I2a 52,99–56,7** "Dois: vem cansado mesmo. Jesus disse:"
- Virada de página. Letreiro "2 · VEM CANSADO". Ovelha arrastando uma mochila enorme de pedras por uma estrada ao entardecer, suada, quase caindo; Carimbo grande "VEM CANSADO" em "cansado" (54,14). "Jesus disse" (55,63): JESUS2 aparece na estrada à frente, de braços abertos.
**J1 56,79–62,9** (voz de Jesus) "Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso."
- Jesus falando (boca com `fala("J1", a)`), braços abertos; "todos" (58,08): outras figuras cansadas surgem (um velho, uma mãe, um trabalhador — Pessoa2) indo até ele; "sobrecarregados" (59,83): as cargas pesam (amassa); "descanso" (62,20): Jesus tira a mochila da ovelha (ela quase flutua de leveza, arco), todos sentam à sombra de uma árvore. Carimbo **MT 11:28**.
**I2b 62,99–68,2** "Não é: se resolve e depois vem. E ele sabe como é. No Getsêmani:"
- "se resolve e depois vem" (63,79): placa de papel "PRIMEIRO SE RESOLVE" com X vermelho (carimbo). "ele sabe como é" (65,97): Jesus olha para a ovelha com compaixão, mão no ombro. "Getsêmani" (67,39): transição (íris/virada escura) para o Getsêmani à noite (mesmo cenário do gancho).
**J2 68,32–72,4** (voz de Jesus) "A minha alma está profundamente triste, até a morte."
- Jesus de pé com os três discípulos sonolentos (Pedro e outros, Pessoa2) ao fundo, rosto triste; "profundamente" (69,39): ele se afasta e se ajoelha na pedra; "morte" (71,59): gotas na testa (plantado no gancho), lua some atrás de nuvem. Carimbo **MT 26:38**.
**M1 72,57–77,1** "Comenta: tua ansiedade aperta mais de dia ou de madrugada?"
- Tela dividida: SOL à esquerda (ovelha no trabalho/rua com coração acelerado) × LUA à direita (ovelha na cama 03:12). Dois balões de comentário "DE DIA ☀" / "DE MADRUGADA 🌙" (desenhados, sem emoji) com contadores de comentários subindo; ícone de comentário pulsando apontando para baixo. Etiqueta "COMENTA 👇" (seta desenhada).

### PARTE 4 — planos4.tsx (77,32 → 104,90): item 3 "ENTREGA" — Paulo preso e a paz de sentinela
**I3a 77,32–79,2** "Três: entrega."
- Virada de página. Letreiro "3 · ENTREGA". A carta 3 do gancho (com cadeado) se abre com estouro de luz. Carimbo grande "ENTREGA".
**I3b 79,27–87,8** "Paulo escreveu: não andem ansiosos por nada. Apresentem tudo a Deus em oração, e a paz de Deus guardará a mente de vocês."
- Cômodo/cela romana simples (paredes de pedra, janelinha alta com luz). PAULO (Pessoa2: careca com barba grisalha, túnica clara, manto) sentado no banco escrevendo uma carta (pena, rolo). As frases surgem no pergaminho. "ansiosos por nada" (81,06): um nó/rabisco de ansiedade sobe da cabeça de um ouvinte imaginado e se desfaz. "Apresentem tudo" (82,64): itens (conta, remédio, celular, coração) sobem em fila para a luz. "a paz de Deus guardará a mente" (85,19–86,61): luz dourada envolve a cabeça. Carimbo **FP 4:6-7**.
**I3c 87,84–91,2** "E ele escreveu isso preso, vigiado por um soldado."
- REVELAÇÃO: a câmera abre (zoom out) e mostra a CORRENTE no pulso de Paulo presa ao pulso de um SOLDADO ROMANO (capacete com crista vermelha, couraça, escudo retangular, lança) — "preso" (89,06) clanc da corrente (hit-stop); "soldado" (90,45): o soldado pisca/boceja, de guarda. Carimbos **FP 1:13** e **AT 28:16** (pequenos).
**I3d 91,31–99,9** "Guardar, ali, é palavra de soldado. Fora, um soldado guardava Paulo. Dentro, a paz de Deus guardava a mente dele."
- "Guardar" (91,31): a palavra GUARDARÁ do pergaminho cresce na tela; embaixo, em letra menor, "(phroureō = montar guarda)". "Fora" (94,35): plano do soldado de sentinela na PORTA da cela, lança firme. "Dentro" (96,83): corte em X-ray/corte transversal da cabeça de Paulo (estilo desenho: dentro da cabeça um pequeno "castelo da mente" com uma porta) — uma SENTINELA DE LUZ dourada (forma de escudo + lança, sem rosto) monta guarda na porta da mente; pequenas nuvenzinhas cinzas de ansiedade (com carinha) tentam entrar e são barradas (quicam). Composição espelhando o soldado de fora (paralelo visual).
**I3e 100,01–104,7** "Não é paz porque o problema sumiu. É paz com o problema ainda na mesa."
- "o problema sumiu" (101,00): a corrente some num *puf*… volta (X: não!). "ainda na mesa" (102,85): Paulo sorri escrevendo, corrente ainda no pulso, sobre a mesa um monte de problemas (pergaminhos, corrente) — e luz dourada calma. O soldado espia a carta, curioso.

### PARTE 5 — planos5.tsx (104,90 → 128,8): objeção + fecho
**O1 104,90–106,9** "Mas e se eu oro e não passa?"
- Ovelha de joelhos ao lado da cama orando; balão de pensamento com o coração ainda acelerado; ela abre um olho e olha o relógio (passou 1 h). Etiqueta "E SE NÃO PASSA?".
**O2 106,92–110,9** "Paulo pediu três vezes pra Deus tirar um espinho. E ouviu:"
- Paulo (o mesmo) com um ESPINHO estilizado grande espetado (representação simbólica na carne, ex.: no ombro/lado, com etiqueta "ESPINHO"), orando: contadores "1", "2", "3" aparecem em "três vezes" (107,58) a cada pedido (3 poses de oração diferentes, cortes rápidos). "ouviu" (109,96): luz dourada do alto.
**J3 110,92–112,8** (voz de Jesus/Senhor) "A minha graça te basta."
- Luz dourada desce sobre Paulo; as palavras "A MINHA GRAÇA TE BASTA" aparecem em letra dourada grande (uma por vez); Paulo fecha os olhos, sereno. Carimbo **2 CO 12:9**.
**O3 112,86–116,9** "Às vezes Deus não tira o peso. Ele te segura debaixo dele."
- A ovelha carregando um peso (pedra grande) nas costas; "não tira o peso" (113,79): o peso fica; "segura debaixo dele" (115,44): grandes mãos de luz dourada (sem rosto) aparecem POR BAIXO da ovelha e a sustentam — ela para de tremer, firme.
**F1 117,08–124,2** "Cabeça que não desliga não prova que Deus te largou. Lança sobre ele toda a tua ansiedade, porque ele cuida de você."
- Volta ao quarto do quadro 0 (MESMA composição: cama, relógio, janela). "não desliga" (117,84): pensamentos girando sobre a cabeça (rabiscos). "Deus te largou" (119,39): X sobre etiqueta "DEUS TE LARGOU". "Lança" (120,25): a ovelha junta os rabiscos numa bola e lança para cima em arco; a bola vira luz dourada na janela. "cuida de você" (123,00): sentinela de luz dourada aparece de guarda na porta do quarto (paga o item 3); o coração no peito desacelera (pulsos lentos); ela fecha os olhos e dorme. Carimbo **1 PE 5:7**.
**F2 124,36–fim** "Manda esse vídeo pra quem acorda ansioso e finge que tá tudo bem."
- Mesma vista do quadro 0, a ovelha dormindo em paz, relógio 03:12 → luz dourada suave; letreiro "MANDA PRA QUEM *ACORDA ANSIOSO*" + avião de papel desenhado saindo pela janela. A máscara sorridente do item 1 está no criado-mudo (pago: "finge que tá tudo bem"). Último quadro parado só no final (≤ 0,5 s).

## Capa (depois)
Ovelha acordada na cama de madrugada, coração no peito, relógio 03:12; título "ANSIEDADE É FALTA DE FÉ?" + carimbo "NÃO." Centralizado e contido.
