# Curto 05 — "Tem um terceiro na cama de vocês" · decupagem visual

Vertical 1080×1920, 30 fps, ≈ 87 s (voz 86,2 s + 0,4 s de abertura + 0,6 s de cauda). Estilo Mascote v2 (skill `estilo-mascote`) + papel/letreiros do Tinta e Papel.
Tempos = `audio/words.json` (função `w("BLOCO", "palavra", n)` e `T.BLOCO` em `src/curtos/05-celular-na-cama/comum.tsx`). O vídeo começa em a = −0,4.
Molde de código e de qualidade: `src/curtos/04-salmo-91/` (mesmo contrato de `Plano`, mesma `Montagem`). Leia a decupagem dele (`episodios/curto-04-salmo-91/decupagem.md`) para o nível de detalhe esperado.

## A ideia que costura tudo (objeto plantado → pago)
**O TERCEIRO NA CAMA.** O celular é um personagem (o "Terceiro"): deita no travesseiro do meio, de touquinha, e a cada noite a cama estica e o casal fica mais longe.
- **Quadro 0:** cama vista DE CIMA, casal de costas um pro outro, cada um no seu brilho azul; no travesseiro do MEIO, o Terceiro de touca, fingindo dormir.
- **H3 (9,5 s):** a Bíblia fala de "um terceiro que tem que estar ali" → aparece um **"?" dourado** que fica pairando (loop aberto).
- **P3 (67,5 s):** o "?" dourado volta e vira a **LUZ DOURADA de Deus** na cabeceira (loop fechado). Deus = luz, nunca figura humana.
- **P3b (74,3 s):** o **cordão de três dobras** (fio creme = ele, fio coral = ela, fio dourado = Deus) se trança; o Terceiro tenta romper e não consegue.
- **F2 (último quadro):** a MESMA vista de cima do quadro 0, mas agora o casal dorme junto, de mãos dadas, no meio; luz dourada suave; o Terceiro não está (dorme na sala). Emenda o loop.

## Regras de retenção (valem pra todo plano)
1. **Quadro 0 já em movimento e com a promessa escrita** (letreiro do gancho legível sem som).
2. **Um acontecimento visual novo a cada 2–4 s**, ligado à fala. Nunca mais de ~2 s parado. Respiro = personagem reagindo.
3. **Palavra-chave grande** (Quadro/letreiro) só na palavra da revelação, uma por vez, entrando 0,05–0,1 s antes da palavra.
4. **Rosto reage a cada revelação** (casal e Terceiro com expressão viva, olhar dirigido, piscada).
5. **Câmera com motivo:** aproxima na revelação, abre na virada, treme no impacto. Sempre um movimento leve contínuo.
6. **Impacto = hit-stop** (2–3 quadros quase parados) + amassa/tremor + quadro de impacto nos golpes ("NÃO É ELE", "NÃO TRÊS", carimbos dos passos, "EU QUERO").
7. **Referência bíblica** em etiqueta em toda citação: MT 19:5 · CT 2:15 · JÓ 31:1 · EC 4:11 · EC 4:12.
8. **Zona segura:** nada importante acima de y 260 nem abaixo de y 1660. A legenda corrida ocupa y ≈ 1480–1560 (a montagem desenha): não pôr texto ali; personagem pode passar por trás.
9. **Continuidade:** objeto que sai num plano entra no próximo do mesmo lado/tamanho. `flash: false` em cortes dentro da mesma cena.
10. **Sem tela vazia e sem texto pequeno** (fonte mínima ~44 px). Emoji não sai no Chromium headless: ícones são desenhados.
11. **Humor leve e carinho.** O Terceiro é travesso, nunca demoníaco. O casal é fofo. Nada de sensualidade: é cama de casal de desenho infantil (pijamas, cobertor até o pescoço).

## Elenco (feito em `elenco.tsx`)
- **ELE — `Carneiro`**: base Ovelha2 (mesmo traço/proporção), com 2 chifrinhos enrolados cor `casco`, sem o turbante de pastor (está de pijama), pijama azul-petróleo listrado. Um pouco maior que ela.
- **ELA — `Ovelhinha`**: base Ovelha2, lã com leve tom creme-rosado, cílios, presilha de florzinha coral na lã do topo, pijama coral de bolinhas.
- Poses de ambos: em pé (fala, ri, mãos livres, segurar celular), sentado na cama recostado, ajoelhado orando, e **deitado** (cabeça no travesseiro com o corpo debaixo do cobertor — de frente/lado E vista de cima), virado de costas, virado de frente pro outro. `luzTela` 0..1 tinge o rosto de azul (luz da tela). `olhos` abertos/pesados/fechados. `segura` celular na mão.
- **O TERCEIRO — `Terceiro`**: o celular-personagem. Corpo = smartphone escuro (grafite) de cantos redondos; o ROSTO é a tela acesa (azul-ciano brilhante, com olhos de desenho e boca); bracinhos e perninhas finos; o fio do carregador é o rabo. Expressões: `maroto` (sorriso torto, um olho maior), `sonso` (inocente, olhos grandes), `bravo`, `abandonado` (beicinho, olhos d'água), `dormindo` (tela apagada, zzz), `susto`. Acessórios: `touca` de dormir (listrada, com pompom), brilho/cone de luz azul (`brilho` 0..1).
- **RAPOSINHAS — `Raposinha`**: 3 raposas pequenas laranja v2, fofas e travessas; cada uma com um selo vermelho de notificação na orelha ("1", "3", "9+"). Poses: correndo, mordendo cacho de uva, fugindo, presa (com a cauda segura).
- **JESUS** (`JESUS2` de `pessoa2.tsx`) e **JÓ** (Pessoa2 velho barbudo, túnica terrosa) aparecem pequenos.

## Objetos (em `elenco.tsx`)
`CamaCasal` (frente) e `CamaDeCima` (vista de cima) com `larg` variável (a cama ESTICA), travesseiros, dois cobertores ou um só; `CriadoMudo`; `Abajur` (aceso/apagado); `RelogioDigital` (texto livre: "23:47"); `CelularMao` (objeto simples, tela azul com quadradinhos de vídeo rolando); `Caminha` (cestinha de cachorro com cobertorzinho) + `Tomada` com carregador; `Uvas`/`Videira`; `Cordao3` (dois fios de lã + um dourado trançando, `tranca` 0..1, `puxa` para o tranco); `QuadroCasamento` (moldura com o casal); `BibliaAberta` dourada; `Aliança` (anel dourado); `Coracao`, ondinhas de `Calor`, `Gelo` (cristais de frio); `InterrogacaoDourada` ("?" de luz); `LuzDeus` (luz dourada suave com raios lentos, sem figura); `PlacaEnquete` (cartão com ícone + texto).

## Cenários (em `cenarios.tsx`, SVG ao vivo 1080×1920, `luz` variável)
1. `QuartoFrente` — parede azul-noite com papel de parede de estrelinhas, janela com lua e estrelas, `QuadroCasamento` na parede, cabeceira de madeira, criados-mudos com abajur, tapete, piso de tábua. `luz`: "tela" (escuro azulado), "abajur" (quente), "escuro" (luar), "amanhecer".
2. `QuartoDeCima` — piso de tábua + tapete vistos de cima; a cama vem de `CamaDeCima` por cima (para poder esticar).
3. `Vinha` — noite de lua, fileiras de videira com cachos, cerquinha, morros v2 (Cantares).
4. `Sala` — noite, sofá, aparador com a tomada e a `Caminha`, porta do quarto ao fundo (entreaberta com luz quente ou fechada).
5. `CeuDourado` / `Casamento` — fundo claro e quente para a cena com Jesus (um arco de flores simples, luz suave).

## Decupagem

### MÓDULO GANCHO (`cenasGancho.tsx`) — a = −0,4 até 29,9 (H1, H2, H3, B1, B2, B3)
| Tempo | Fala | Imagem |
|---|---|---|
| −0,4–2,0 | "Vocês não dormem mais só os dois." | `QuartoDeCima` + `CamaDeCima`: casal deitado de costas um pro outro, cada um com o rosto azul do celular; no travesseiro do MEIO, o Terceiro de touca, olhos fechados (fingindo). Letreiro no topo: "VOCÊS NÃO DORMEM MAIS **SÓ OS DOIS**". Push-in lento já no quadro 0. |
| 2,0–3,5 | "Tem um terceiro na cama." | 2,27 "terceiro": o Terceiro abre um olho, depois os dois, sorriso maroto PRA CÂMERA, e puxa os dois cobertores pro meio (deslizam). Letreiro troca: "TEM UM **TERCEIRO** NA CAMA". |
| 3,5–4,5 | "Toda noite." | `RelogioDigital` no criado-mudo pisca "23:47"; a lua passa rápido na janela (ou 3 cortes de 0,3 s: noite 1, 2, 3 iguais). |
| 4,53–7,5 | "Ele é o último que você olha antes de dormir…" | `QuartoFrente` luz "tela": close da Ovelhinha deitada, rosto azul, olhos pesando; quem está na mão dela é o Terceiro (sorri pra ela). 6,5 "dormir": ela apaga (olhos fecham), o Terceiro cai no peito dela (plop). Etiqueta "ÚLTIMO" + relógio 23:59. |
| 7,58–9,3 | "…e o primeiro quando acorda." | Janela: lua → sol num piscar (0,4 s, luz "amanhecer"). 7,9 "primeiro": de olhos ainda fechados, a mão dela já tateia e pega o Terceiro (cômico); ele acena "bom dia". Etiqueta "PRIMEIRO" + 06:30. |
| 9,52–12,4 | "E a Bíblia fala de um terceiro que tem que estar ali." | Uma Bíblia aberta flutua com luz dourada sobre a cama; da página sobe o **"?" dourado**, que paira sobre o travesseiro do meio. O casal olha pra cima curioso. |
| 12,45–13,5 | "Não é ele." | O Terceiro, que já se exibia debaixo do "?", leva um **carimbo vermelho "NÃO É ELE"** (hit-stop + tremor) e murcha (`abandonado`). O "?" fica no canto superior (loop aberto). |
| 13,8–17,4 | "Jesus disse: os dois se tornarão uma só carne." | `Casamento`: Carneiro e Ovelhinha de mãos dadas diante de Jesus (pequeno, `JESUS2`), arco de flores. 15,13 "dois": "1" sobre cada um; 16,13 "uma só carne": os dois "1" voam e se fundem num coração. Etiqueta "MT 19:5". |
| 17,46–18,9 | "Dois. Não três." | 17,46: Jesus levanta 2 dedos; letreiro "DOIS." 18,2: o Terceiro tenta entrar pulando no meio da foto e bate numa barreira (amassa) — letreiro "**NÃO TRÊS.**" com um "3" riscado em vermelho. |
| 19,12–21,3 | "Só que agora ele deita no meio." | `QuartoFrente` luz "tela": casal sentado na cama recostado na cabeceira; 19,92 "deita": o Terceiro pula em arco e cai no meio (amassa no colchão), ajeita a touca e puxa o cobertor. |
| 21,39–23,8 | "Um rola um vídeo, o outro rola outro." | 21,59 "rola": Carneiro rola o dedo no celular, quadradinhos de vídeo sobem da tela, ele ri; 22,99 "rola outro": Ovelhinha idem (outra cor). Cada um virado pro seu lado. |
| 23,92–25,6 | "Cada um no seu brilho." | Câmera abre: cada um dentro de um cone/bolha de luz azul próprio, de costas um pro outro; os cones viram duas "paredes" de luz com o Terceiro no meio. Letreiro "CADA UM NO **SEU BRILHO**". |
| 25,72–28,1 | "E a cada noite, o espaço entre vocês…" | `QuartoDeCima`: contador "NOITE 1 · 2 · 3 · 4…" (26,26 "noite"); a cada noite um "toc" e a `CamaDeCima` ESTICA para os lados; o casal se afasta; o Terceiro no meio cada vez mais esparramado e confortável. |
| 28,19–29,9 | "…cresce mais um pouco." | Fita métrica entre os dois: "1 m… 3 m… 10 m"; final exagerado: a cama vira um campo enorme de cobertor, os dois pontinhos nas bordas, o Terceiro gigante no meio de braços abertos. Letreiro "O ESPAÇO **CRESCE**". |

### MÓDULO RAPOSAS (`cenasRaposas.tsx`) — 30,0 até 44,9 (R1, Q1)
| Tempo | Fala | Imagem |
|---|---|---|
| 30,21–32,0 | "O celular não é o pecado." | Alívio: o Terceiro sozinho num banquinho, suando, esperando a sentença; 31,28 "pecado": selo VERDE "NÃO É PECADO" carimbado ao lado — ele suspira aliviado e se abana. Letreiro "O CELULAR **NÃO É O PECADO**". |
| 32,18–33,5 | "Cantares avisa:" | Bíblia abre em "CÂNTICOS"; etiqueta "CT 2:15". Página vira e vira a vinha. |
| 33,54–35,2 | "são as raposinhas que estragam a vinha." | `Vinha` noite de lua: 3 raposinhas entram correndo (com selos de notificação na orelha) e mordiscam os cachos (cada mordida um pop, o cacho some). 35,14 "vinha": a videira murcha. |
| 36,01–36,7 | "Não é a briga grande." | Uma nuvem enorme de tempestade com raio e escrito "BRIGA" desce… e é riscada com X vermelho / some (não é isso). |
| 37,38–38,9 | "É o pouquinho, toda noite." | Close numa raposinha mordendo UMA uva de cada vez (mordidinha, mordidinha); contador de noites; ela pisca e o selo "9+" pulsa. Letreiro "É O **POUQUINHO**". |
| 39,98–41,9 | "Responde aqui embaixo, sem mentir:" | `QuartoFrente`: Carneiro deitado olhando pra câmera desconfiado. Balão de comentário com seta pra baixo "RESPONDE AQUI" (40,35 "aqui embaixo"). 41,35 "sem mentir": o Terceiro tenta tapar a câmera / assobia sonso. |
| 42,12–44,9 | "quem ganha a última olhada do teu dia?" | Duas `PlacaEnquete`: "QUEM DORME DO SEU LADO" (coração) e "A TELA" (celular). 42,85 "última olhada": olho do Carneiro em close com o reflexo; um marcador pisca entre as duas placas e para no meio (pergunta aberta). |

### MÓDULO PASSOS (`cenasPassos.tsx`) — 45,0 até 62,3 (L1, P1, P2) e 67,4 até 78,1 (P3, P3b)
Rastreador "1 · 2 · 3" em cartão de papel no canto superior esquerdo (abaixo de y 260!) de L1 até o fim de P3b; o item atual acende.
| Tempo | Fala | Imagem |
|---|---|---|
| 45,07–47,4 | "Três passos pra tirar ele da cama." | O Terceiro agarrado ao travesseiro do meio; três cartas "1 2 3" caem; um casco puxa ele pela perna e ele estica como chiclete (cômico, `amassa`). Letreiro "**3 PASSOS**". |
| 47,58–50,1 | "Um: faz uma aliança com os olhos," | Carimbo "1". 48,88 "aliança": uma aliança dourada desenha-se em volta dos olhos do Carneiro e vira um par de "óculos de aliança" (dois anéis); ele pisca firme. |
| 50,15–51,2 | "como Jó fez." | Jó (Pessoa2 idoso, barba branca longa) aparece pequeno ao lado com a mão no peito fazendo joinha. Etiqueta "JÓ 31:1". |
| 51,32–53,9 | "O celular dorme fora do quarto." | `Sala`: o Terceiro na `Caminha` carregando na tomada, com cobertorzinho, cara de abandonado (beicinho); 52,48 "fora": a porta do quarto se fecha (a fresta de luz quente some). Letreiro "CELULAR **DORME NA SALA**". |
| 54,15–57,2 | "Dois: os últimos minutos são de vocês." | Carimbo "2". `QuartoFrente` luz "abajur": casal deitado DE FRENTE um pro outro conversando e rindo, sem celular. 55,22 "últimos minutos": ampulheta/relógio "10 MIN". |
| 57,35–59,7 | "Se dois dormem juntos, se aquecem." | Um cobertor só cobre os dois; ondinhas de calor e coraçõezinhos sobem; termômetro sobe. Etiqueta "EC 4:11". |
| 59,82–62,2 | "Mas um sozinho, como vai se aquecer?" | Tela dividida: esquerda o casal quentinho; direita um Carneiro sozinho com o celular, tremendo, com cristais de gelo e o rosto azul. |
| 67,55–70,6 | "E o três: o terceiro que tem que estar na cama é Deus." | Carimbo "3". PAGA O LOOP: o "?" dourado volta voando e se abre em LUZ DOURADA (`LuzDeus`) que se acomoda na cabeceira, acima do casal; os dois olham pra cima maravilhados. 70,69 "Deus": letreiro dourado "**DEUS**". |
| 71,62–74,1 | "Orem juntos antes de apagar a luz." | Casal ajoelhado ao lado da cama, de mãos dadas, orando (`reza`), luz dourada. 72,82 "apagar": o abajur apaga (click), a luz dourada continua suave. |
| 74,29–76,0 | "Porque o cordão de três dobras…" | `Cordao3`: fio creme (ele) + fio coral (ela) + fio dourado (Deus) se trançam (74,69 "cordão" → 75,43 "dobras"). Etiqueta "EC 4:12". |
| 75,96–78,1 | "…não se rompe com facilidade." | O Terceiro puxa o cordão com toda a força (ou tenta cortar com tesoura): a tesoura entorta / ele cai sentado (amassa). Letreiro "3 DOBRAS **NÃO ROMPEM**". |

### MÓDULO CTA + FINAL (`cta.tsx`) — 62,3 até 67,45 (V1) e 78,1 até o fim (F1, F2)
| Tempo | Fala | Imagem |
|---|---|---|
| 62,45–63,8 | "Eu fiz a Bíblia inteira" | Fundo claro com raios girando devagar. O `Celular` (de `stories/01-site/comum`) sobe com a **gravação real do site**: clip K1 (início "A Bíblia inteira, contada no seu ritmo"). Letreiro "A BÍBLIA INTEIRA **EXPLICADA**". A ovelha mascote (`Ov`) apresenta. |
| 63,89–64,7 | "explicada." | Clip K2 (Gênesis: ilustrações passando com "Próximo"). |
| 64,79–67,3 | "Comenta: eu quero, que eu te mando." | Clip K3 ("Como você está se sentindo?"). 65,52 "eu quero": balão de comentário "EU QUERO" estoura grande (hit-stop + quadro de impacto), a ovelha pula. Sai tudo em 67,35. |
| 78,3–80,7 | "Hoje à noite, deixa o celular na sala." | `Sala` escura: o Terceiro já dormindo na caminha (tela apagada, zzz, ronquinho), carregando. |
| 80,8–81,9 | "Vira pro lado…" | `QuartoFrente` luz "escuro" (luar): casal deitado de costas um pro outro… e os dois se viram um pro outro devagar. |
| 81,92–83,1 | "…e segura a mão." | Close: os dois cascos se encontram no meio do lençol e se seguram; um coraçãozinho e brilho dourado suave acima. Câmera desce lenta. |
| 83,38–fim | "E manda esse vídeo pra quem dorme do teu lado." | `QuartoDeCima` (espelho do quadro 0): casal dormindo junto, de mãos dadas, no meio; travesseiro do meio vazio/sem Terceiro; luz dourada suave. Letreiro "MANDA PRA QUEM **DORME DO TEU LADO**" + ícone de avião de papel. O último quadro é a composição do quadro 0, para emendar o loop. |

## Capa (depois): vista de cima com o Terceiro de touca entre o casal de costas, "TEM UM TERCEIRO NA CAMA DE VOCÊS" (centralizado, contido).
