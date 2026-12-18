# Curto 08 — "A oração mais rápida da Bíblia tem três palavras" — decupagem

Formato: vertical 1080×1920, 30 fps, 69,64 s.
- **Sem silêncio inicial: `INICIO = 0`.** A voz começa no quadro 0 (a = 0). A trilha também (trovão + tempestade + ondas em t = 0).
- `DURACAO = W.total + 0,35 ≈ 69,64`.
- Tempos em segundos de fala (`a`), ancorados em `episodios/curto-08-oracao-rapida/audio/words.json` via `w("BLOCO","palavra",n)`, `T.X`, `TF.X`. Nunca use número fixo: o número entre parênteses é só referência.

## POR QUE ESTE VÍDEO EXISTE (o gancho é a prioridade nº 1)
Nos curtos 06 e 07, cerca de 50% das pessoas saem nos primeiros 2–3 s. Depois a curva fica reta. O problema está nos primeiros 3 segundos, e as regras abaixo são obrigatórias:
1. **Quadro 0 já é a imagem mais dramática, em CLOSE.** Pedro afundando no mar em tempestade, com água até o peito, um braço pra fora da água com a mão aberta pedindo socorro e cara de pavor. Tem chuva, ondas e um RAIO no quadro 0: o céu fica branco/azul por um instante, sem branquear a tela inteira (a imagem tem que estar legível no quadro 0). Nada de plano aberto calmo e nada de tela vazia.
2. **Movimento desde o quadro 0.** Ondas, chuva, Pedro balançando e afundando devagar, câmera empurrando. Nunca 0,5 s parado.
3. **Laço aberto visível:** no topo fica a PLACA "A ORAÇÃO MAIS RÁPIDA / DA BÍBLIA" com **3 caixinhas vazias [ ? ] [ ? ] [ ? ]**. Elas só se enchem no item 1 ("SENHOR · SALVA · ME"). Isso segura a pessoa.
4. **O texto da capa é o texto do quadro 0, que é a primeira frase falada.** A capa = o quadro 0.
5. Ninguém responde "não" óbvio no gancho. A pergunta fica nas caixinhas.

## A ideia que costura tudo
- **A PLACA DAS 3 PALAVRAS** (`PlacaTresPalavras`, do elenco do mar):
  - É um cartão creme torto (rot −2), igual ao Letreiro dos curtos 06/07, com título em 2 linhas e 3 caixinhas.
  - Cada caixinha tem um "?" pulsando ou uma palavra que entra com pop.
  - Aparece em três momentos: quadro 0 (vazia), item 1 (enche SENHOR · SALVA · ME) e final (enche DEUS · ME · AJUDA). No último quadro ela fica vazia de novo (loop).
- **Rastreador 1·2·3** no canto superior esquerdo. Tem o mesmo visual dos curtos 06/07 (copiar de `src/curtos/07-castigo/cenasJo.tsx`: `SLOT_X` [118,195,272], `SLOT_Y` 330, `Carimbo2`).
  - Ícones dos slots: 1 = mãozinha saindo da água, 2 = cabeça baixa, 3 = cruz.
  - **Enquanto a PLACA estiver na tela, o rastreador some** (opacidade 0), porque os dois ocupam o topo.
- **Cronômetro.** Um cronômetrozinho dourado aparece ao lado da oração curta ("1 s") e gira rápido ao lado da longa ("10 min…"). É o que mostra visualmente "rápida × comprida".
- **Loop.** O último quadro (fim de F2) volta exatamente ao enquadramento do quadro 0: mar em tempestade, Pedro em close, placa com 3 "?". Quem assiste de novo entra liso.

## Protagonista e elenco
- **Bíblicos** em `Pessoa2` (`src/estilo/v2/pessoa2.tsx`):
  - Jesus = `JESUS2`; Pedro = `PEDRO2`.
  - Fariseu, publicano e ladrão são criados nos próprios módulos.
- **Hoje**: `Carneiro` (ovelho adulto do curto 05, `src/curtos/05-celular-na-cama/elenco_casal.tsx`) e `Ovelhinha` como amiga.
- **Elenco do mar** em `src/curtos/08-oracao-rapida/elenco_mar.tsx` (API em `episodios/curto-08-oracao-rapida/elenco_api.md`):
  - `MarTempestade`, `PedroNaAgua`, `JesusNaAgua`, `MaosClose`, `BarcoDiscipulos` e `RaioCeu`;
  - `PlacaTresPalavras` e `Cronometro`.
- Tudo importado de `./elenco` (reexporta 05/06/07 + `elenco_mar`).

## RITMO (30–35% mais calmo que o ep. 19)
- **Plano:** médio de 2,3–2,6 s. **Exceção:** o gancho (0–5 s) tem cortes de 1,0–1,6 s.
- **Tremor/hit-stop** só nos golpes principais: "respondeu" (H1), ESQUECE, LOGO, JUSTIFICADO, PARAÍSO, NÃO (O1) e AJUDA.
- **Animação:** 1–2 coisas animando por vez, e nada parado mais de ~1,2 s.
- **Letreiro:** um por vez, ≥1,2 s na tela, centrado em y 380–470, nada acima de y 260.
- **Faixa da legenda corrida** (y 1480–1560): sem texto nosso ali.

## Módulos
| Módulo | Arquivo | De → até |
|---|---|---|
| GANCHO | `cenasGancho.tsx` (`PLANOS_GANCHO` + `PLANOS_GANCHO_B`, ids "g8") | 0 → T.A1 − 0,17 (14,61) |
| ITEM 1 | `cenasItem1.tsx` (`PLANOS_ITEM1`, ids "i8") | T.A1 − 0,17 → T.C1 − 0,17 (23,36) |
| CTA | `cta.tsx` (pronto, igual aos curtos 06/07) | 23,36 → T.D1 − 0,17 (29,29) |
| TEMPLO | `cenasTemplo.tsx` (`PLANOS_TEMPLO`, ids "t8") | T.D1 − 0,17 → T.E1 − 0,17 (41,20) |
| CRUZ | `cenasCruz.tsx` (`PLANOS_CRUZ`, ids "x8") | T.E1 − 0,17 → T.O1 − 0,17 (51,92) |
| FINAL | `cenasFinal.tsx` (`PLANOS_FINAL`, ids "f8") | T.O1 − 0,17 → DURACAO (69,64) |

### GANCHO (0 → 14,61)
| a | Fala | Plano |
|---|---|---|
| 0 | "A oração mais rápida da Bíblia" | **Quadro 0:** close do Pedro no mar em tempestade, de noite. Água no peito, braço direito pra cima com a mão aberta, olhos arregalados, boca aberta. Raio no céu (luz azul-branca 0→0,25 s), chuva diagonal e ondas na frente cobrindo e descobrindo. PLACA no topo com as 3 caixinhas "?" já legível. A câmera empurra devagar de 1,08 a 1,16 e Pedro afunda devagar (água sobe). |
| "três" 1,79 / "palavras" 2,03 | | As 3 caixinhas dão um pulo, uma de cada vez (1,79 / 1,91 / 2,03), com "?" dourado. Uma onda grande passa na frente. |
| "E Jesus" 2,92–3,04 | | Corte: Pedro com a água no queixo, só a mão e a cabeça pra fora. Do alto à esquerda entra uma luz dourada e a MÃO de Jesus (manga creme) desce no quadro. |
| "respondeu" 3,34 | **HIT** | A mão de Jesus AGARRA o pulso do Pedro (close das duas mãos, `MaosClose`). Respingo, hit-stop de 2 quadros e o único tremor do bloco. A placa continua no topo. |
| "antes dele afundar" 3,94–4,9 | | A câmera abre: Jesus em pé SOBRE a água, puxando Pedro pra cima (Pedro sai até a cintura, encharcado, aliviado). Barco com discípulos ao fundo, o vento ainda forte. Letreiro só se não brigar com a placa. A placa desce um pouco, fica menor e some aos 4,9. |
| H2 5,15 | "Se você acha que Deus só ouve oração comprida e bonita," | Hoje: Carneiro ajoelhado ao lado da cama, de noite, segurando um ROLO "ORAÇÃO PERFEITA" que desenrola até o chão, cheio de palavras difíceis ("Ó Altíssimo, Sublime, Excelso…"). Ele sua, olha o relógio, o Cronômetro gira. Letreiro "SÓ ORAÇÃO / **COMPRIDA E BONITA**?". |
| "esquece" 8,20 | **HIT** | Um peteleco de luz dourada amassa o rolo, que vira uma bola e sai voando. Letreiro "ESQUECE." com amassa + tremor. |
| H3 9,22 | "A Bíblia tem três orações de uma frase." | Bíblia abre e saem 3 cartas (1 = mão na água, 2 = cabeça baixa, 3 = cruz), que caem em leque. Letreiro "3 ORAÇÕES / DE **UMA FRASE**". O rastreador aparece. |
| "terceira" 11,73 → 14,61 | "E a terceira foi feita por um homem pregado numa cruz." | Close na carta 3: colina ao entardecer com 3 cruzes em silhueta, sem sangue. Em "cruz" 13,79 a carta brilha e voa pro slot 3 do rastreador (apagado). Letreiro "A TERCEIRA: / NUMA **CRUZ**". |

**Variante B (teste A/B, mesmo áudio):** `PLANOS_GANCHO_B`
- Só troca o que vai de 0 até 2,92.
- Quadro 0 = **close extremo das duas mãos quase se tocando**: a do Pedro, molhada, saindo da água; a de Jesus, dourada, descendo. Chuva e raio no quadro 0. Placa com "?" no topo.
- Em 1,79 a câmera recua e revela o Pedro afundando.
- De 2,92 em diante é igual ao A.
- A composição `OracaoRapidaB` usa `[...PLANOS_GANCHO_B, ...resto]`.

### ITEM 1 (14,61 → 23,36)
| a | Fala | Plano |
|---|---|---|
| "Um:" 14,78 | | Carimbo "1" cai e voa pro slot 1. Volta o close do Pedro afundando, **no mesmo enquadramento do quadro 0**, e a PLACA volta ao topo (o rastreador some). |
| "Senhor," 15,56 / "salva-me." 16,34 | | A placa enche: "SENHOR" em 15,56, "SALVA" em 16,34 e "ME" em ~16,7 (pop + brilho em cada). O Cronômetro ao lado marca "1 s". O grito sai como onda de som dourada da boca do Pedro. |
| "Pedro" 17,38 → 18,6 | "Pedro tava afundando." | A placa sobe e some. Plano mais aberto: Pedro de pé sobre a água, perto do barco, olha uma ONDA gigante e o vento e começa a afundar (pés, joelhos, cintura). Etiqueta "MT 14:30". Letreiro "PEDRO TAVA / **AFUNDANDO**". |
| "Não dava tempo" 18,72 → 20,5 | "Não dava tempo de frase bonita." | Close: água no queixo. Um balão de pensamento com um rolo comprido e floreado aparece e uma onda o leva embora, encharcado. Letreiro "SEM TEMPO PRA / **FRASE BONITA**". |
| A2 20,59 | "E logo Jesus estendeu a mão." | Jesus caminha sobre a água e estende a mão ("estendeu" 21,43); close das mãos (outro ângulo) e ele agarra. Etiqueta "MT 14:31". |
| "Logo." 22,62 → 23,36 | **HIT** | Letreiro "**LOGO.**" grande. Pedro puxado pra fora e abraçado; o mar começa a acalmar. A câmera abre (saída pro CTA). |

### CTA (23,36 → 29,29): pronto (`cta.tsx`).

### TEMPLO (29,29 → 41,20) — Lc 18:9-14
| a | Fala | Plano |
|---|---|---|
| "Dois:" 29,46 | | Carimbo "2" vai pro slot 2. Pátio do Templo de Jerusalém, de dia: colunas, pedra clara, gente rezando. |
| "Ó Deus" 30,29 → 33,2 | "Ó Deus, tem misericórdia de mim, pecador." | O PUBLICANO, lá no fundo e num canto, sozinho e de cabeça baixa, bate no peito com a mão. Roupa de cobrador: túnica escura com faixa e bolsinha de moedas na cintura. A frase dele aparece curtinha num balão simples. Cronômetro "3 s". Etiqueta "LC 18:13". |
| "O cobrador" 33,28 → 35,9 | "O cobrador de impostos nem levantou os olhos." | Close dele: olhos pro chão, uma lágrima, mão no peito. Letreiro "NEM LEVANTOU / OS **OLHOS**". |
| D2 35,93 → 38,3 | "O fariseu orou bonito e comprido." | O FARISEU na frente, de braços erguidos. Usa manto chique com franjas azuis e filactério na testa, peito estufado. Um rolo de fala sai da boca e não para de crescer ("EU JEJUO DUAS VEZES… EU DOU O DÍZIMO… NÃO SOU COMO ESSE AÍ…"), dá voltas e enrola no chão. O Cronômetro gira loucamente; as pessoas em volta bocejam. Letreiro "BONITO / E **COMPRIDO**". |
| "Quem voltou" 38,31 → 41,2 | "Quem voltou justificado foi o da frase curta." | Em "justificado" 38,79 (**HIT**): um facho de luz dourada cai SÓ no publicano, um carimbo dourado "JUSTIFICADO" bate do lado dele, e ele levanta o olhar surpreso. O rolo do fariseu despenca em cima dele mesmo. Etiqueta "LC 18:14". Letreiro "O DA **FRASE / CURTA**" em "frase curta" 39,87. |

### CRUZ (41,20 → 51,92) — Lc 23:39-43 (com bom gosto: nada de sangue, nada de pregos em close)
| a | Fala | Plano |
|---|---|---|
| "Três:" 41,37 | | Carimbo "3" vai pro slot 3. Colina ao entardecer, céu alaranjado escurecendo, 3 cruzes. |
| "Jesus, lembra-te de mim" 42,21 → 44,4 | | Plano médio: Jesus na cruz do centro com aura dourada suave. O LADRÃO da direita, de barba curta e cabelo desgrenhado, vira a cabeça pra Jesus. Balão curtinho "JESUS, LEMBRA-TE DE MIM". Cronômetro "2 s". Etiqueta "LC 23:42". |
| "Um ladrão" 44,48 → 47,6 | "Um ladrão, na cruz, nos últimos minutos de vida." | Close do ladrão, cansado. O sol desce no horizonte e uma ampulheta ao lado escorre os últimos grãos. Letreiro "ÚLTIMOS MINUTOS / DE **VIDA**". |
| E2 47,78 | "E Jesus respondeu:" | Close suave de Jesus virando o rosto pro ladrão, olhar doce. |
| "hoje mesmo" 49,09 → 51,92 | "hoje mesmo você vai estar comigo no paraíso." | Em "paraíso" 50,89 (**HIT suave**): uma luz dourada abre atrás do ladrão com um vislumbre de jardim (árvores verdes, luz). O rosto dele passa de medo pra paz, a ampulheta para e brilha. Etiqueta "LC 23:43". Letreiro "HOJE MESMO / NO **PARAÍSO**". |

### FINAL (51,92 → 69,64)
| a | Fala | Plano |
|---|---|---|
| O1 52,09 | "Oração longa é errada?" | Carneiro na sala, coçando a cabeça; de um lado o rolo comprido e do outro um bilhetinho curto, numa balança. Letreiro "ORAÇÃO LONGA / É **ERRADA**?". |
| "Não." 54,15 | **HIT** | Letreiro "NÃO." vermelho, tremor leve. |
| "Jesus passou noites" 54,63 → 56,2 | "Jesus passou noites orando." | Jesus sozinho no alto de um monte, de noite, ajoelhado. Estrelas giram e a lua atravessa o céu (time-lapse). Etiqueta "LC 6:12". |
| "Mas tamanho" 56,33 → 58,4 | "Mas tamanho nunca foi a senha." | Uma porta com cadeado e um campo de SENHA. O rolo comprido tenta entrar e trava (X vermelho). Um coraçãozinho pequeno encaixa e a porta abre com luz. Letreiro "TAMANHO NUNCA / FOI A **SENHA**". |
| F1 58,49 → 62,2 | "Às vezes a oração mais forte que você vai fazer cabe numa frase:" | Hoje, à noite: Carneiro sozinho no carro parado, chuva no para-brisa (eco da tempestade), mãos no volante e cara de cansaço. O limpador vai e volta. Ao fundo, a luz vermelha de um semáforo / hospital. |
| "Deus, me ajuda." 62,31 / 62,95 / 63,03 | **HIT** em "ajuda" | A PLACA desce no topo com o título trocado para "A ORAÇÃO MAIS FORTE / DE HOJE" e enche "DEUS" · "ME" · "AJUDA". No "ajuda", uma luz dourada quente entra no carro e a chuva fica dourada. Carneiro fecha os olhos, aliviado. |
| F2 64,24 → 67,7 | "Se alguém perto de você diz que não sabe orar, mostra isso." | A amiga (Ovelhinha) com balão "EU NÃO SEI ORAR…". O Carneiro mostra a tela do celular com a placa de 3 palavras e ela sorri. Natural, sem forçar. |
| "Três palavras bastam." 67,82 → 69,64 | | As 3 caixinhas piscam. Em 68,6 corte seco (ou zoom para dentro da tela do celular) de volta ao **enquadramento do quadro 0**: mar em tempestade, Pedro em close com a mão pra fora, placa "A ORAÇÃO MAIS RÁPIDA / DA BÍBLIA" com 3 "?". Loop. |
