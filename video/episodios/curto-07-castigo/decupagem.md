# Curto 07 — "Tua dor é castigo de Deus? Não." — decupagem

Vertical 1080×1920, 30 fps, 69,5 s (fala 0 → 68,6; vídeo de a = −0,4 até DURACAO = W.total + 0,6 ≈ 69,74… usar `DURACAO`).
Tempos abaixo em segundos de fala (`a`), ancorados em `episodios/curto-07-castigo/audio/words.json` via `w("BLOCO","palavra",n)`, `T.X`, `TF.X`. Nunca número fixo.

## A ideia que costura tudo
- **A CONTA.** A pessoa acha que Deus está COBRANDO uma conta pela dor dela. Item 1: a conta na mesa às 3 da manhã + a lista do que errou. Final: "nem toda dor é RECIBO de pecado" (um recibo de caixa que sai e leva um X) → a CONTA pregada na cruz ganha o carimbo dourado **PAGO** (Is 53:5 + Cl 2:14) → "Deus não cobra duas vezes a mesma conta" → as contas da mesa da cozinha também ganham o brilho PAGO.
- **A nuvem de castigo.** No quadro 0 uma nuvenzinha de chuva escura com o carimbo vermelho CASTIGO chove SÓ em cima da pessoa. Jesus a tira no "Não." Ela volta pequenininha no item 1 (enquanto ele escreve a lista) e some de vez no final.
- **Rastreador 1·2·3** no canto superior esquerdo (mesmo visual do curto 06: cartão creme, y 280–382, `SLOT_X` [118,195,272], `SLOT_Y` 330, r 30, item ativo vermelho com aro dourado, feito com visto verde). Copiar o código de `src/curtos/06-anjo-na-casa/cenasGancho.tsx` (RASTRO) para o próprio módulo.
- **Carta 3 = Jesus responde.** No gancho a carta "3" vira um balão de fala com auréola (a terceira resposta saiu da boca de Jesus); paga no item 3.
- **Loop:** o último quadro espelha o quadro 0 (cozinha de madrugada, mesmo enquadramento), mas iluminada e sem a nuvem.

## Protagonista e elenco
- **A pessoa** = `Carneiro` (ovelho adulto do curto 05, `src/curtos/05-celular-na-cama/elenco_casal.tsx`), SOZINHO, de moletom/pijama, poses `sentado`, expr `triste`/`fala`/`surpresa`/`feliz`/`reza`. Sem família em cena.
- **Bíblicos** em `Pessoa2` (`src/estilo/v2/pessoa2.tsx`): Jesus = `JESUS2`. Jó, os 3 amigos, discípulos (`PEDRO2` + outros), o cego e os pais são criados nos próprios módulos.
- **Cenário compartilhado** (gancho, item 1, final) vem de `src/curtos/07-castigo/elenco_cozinha.tsx` (agente de elenco): `CozinhaMadrugada`, `MesaCozinha`, `CarneiroNaMesa` (sentado à mesa, cabeça nas mãos ↔ escrevendo ↔ alívio), `NuvemCastigo`, `ContaPapel` (conta com carimbo opcional VENCIDA/PAGO), `ExameEnvelope`, `ListaErros` (rolo que desenrola até o chão, com itens riscáveis), `RelogioParede`, `Caneca`, `Recibo` (tira de caixa que sai da maquininha).

## RITMO (30–35% mais calmo que o ep. 19)
Plano médio 2,3–2,6 s; ~28 planos no total. Tremor/hit-stop só nos golpes principais (NÃO / ESQUECE / NÃO-do-Sl-103 / BRAVO / NENHUM / PAGO). 1–2 coisas animando por vez, nada parado mais de ~1,2 s. Letreiro um por vez, ≥1,2 s na tela, centrado em y 380–470 (nada acima de 260). Faixa da legenda corrida y 1480–1560: sem texto nosso ali.

## Módulos
| Módulo | Arquivo | De → até |
|---|---|---|
| GANCHO | `cenasGancho.tsx` (`PLANOS_GANCHO`, ids "g7") | −0,4 → T.A1 − 0,17 |
| ITEM 1 | `cenasItem1.tsx` (`PLANOS_ITEM1`, ids "i7") | T.A1 − 0,17 → T.C1 − 0,17 |
| CTA | `cta.tsx` (pronto, igual ao curto 06) | T.C1 − 0,17 → T.D1 − 0,17 |
| JÓ | `cenasJo.tsx` (`PLANOS_JO`, ids "j7") | T.D1 − 0,17 → T.E1 − 0,17 |
| CEGO | `cenasCego.tsx` (`PLANOS_CEGO`, ids "e7") | T.E1 − 0,17 → T.O1 − 0,17 |
| FINAL | `cenasFinal.tsx` (`PLANOS_FINAL`, ids "f7") | T.O1 − 0,17 → DURACAO |

### GANCHO (−0,4 → 13,2)
| a | Fala | Plano |
|---|---|---|
| −0,4 | "Tua dor é castigo de Deus?" | Cozinha de madrugada, câmera parada levemente fechada. Carneiro sozinho à mesa, cabeça baixa nas mãos. Nuvem escura chove SÓ em cima dele (gotas, poça na mesa). Letreiro "TUA DOR É / **CASTIGO** DE DEUS?" legível desde o quadro 0. Em "castigo" o carimbo vermelho CASTIGO bate na nuvem; raiozinho. |
| "Não." 1,81 | HIT | Rasgo de luz dourada no teto; Jesus desce de braços abertos, pega a nuvem com as duas mãos e a espreme até virar um tufo cinza que some (o carimbo CASTIGO racha em dois). Único tremor do bloco. Letreiro troca para "NÃO." vermelho. |
| "Tá escrito na Bíblia" 2,44–3,4 | | Onda de luz quente varre a cozinha (azul → quente). Bíblia dourada abre sobre a mesa com etiqueta "JO 9:3". Carneiro levanta a cabeça surpreso; Jesus põe a mão no ombro dele e some subindo, deixa uma luzinha. |
| H2 3,63 | "Se você pensou: eu devo ter feito alguma coisa pra merecer isso." | Plano médio: Carneiro rabisca num papel "O QUE EU FIZ?"; balão de pensamento com 3 ícones de erro passando (prato quebrado, relógio atrasado, igreja com X). Letreiro "O QUE EU FIZ / PRA MERECER?". |
| "Esquece." 7,6 | HIT | Um peteleco dourado amassa o papel em bola, que voa e cai no lixo (cesta). Letreiro "ESQUECE." com amassa + tremor. |
| H3 8,63 | "A Bíblia mostra isso três vezes." | Bíblia aberta: saem as cartas 1·2·3 (mesmo visual do curto 06), caem em leque sobre a mesa. Letreiro "3 VEZES". |
| 10,73 | "E a terceira saiu da boca de Jesus." | Close na carta 3: vira e mostra um balão de fala com auréola dourada. Letreiro "A TERCEIRA… / **JESUS** RESPONDEU". A carta voa pro rastreador (slot 3, apagado). |

### ITEM 1 (13,2 → 24,45)
| a | Fala | Plano |
|---|---|---|
| 13,37 | "Um: Deus não tá te cobrando." | Carimbo vermelho "1" cai e voa pro slot 1 (rastreador acende o 1). Plano: um envelope enorme "COBRANÇA — DEUS" paira sobre o Carneiro (é o que ele imagina); em "não" o envelope leva um X vermelho e murcha. Letreiro "DEUS NÃO TÁ / **TE COBRANDO**". |
| 16,24 | "Três da manhã, a conta na mesa," | Close: relógio de parede 3:00 (ponteiro anda), a mesa com a CONTA (carimbo VENCIDA), o envelope do exame do hospital e a caneca fria. Câmera desliza da parede para a mesa. |
| 18,2 | "e você fazendo a lista do que errou." | Carneiro escreve; a LISTA desenrola da mesa até o chão, itens aparecendo um a um ("gritei", "não orei", "faltei"…), ele fica mais triste; a nuvenzinha de castigo volta pequenininha em cima da cabeça. Letreiro "A LISTA DO / **QUE ERROU**". |
| A2 20,44 | "A Bíblia diz:" | Bíblia abre em cima da lista, etiqueta "SL 103:10". |
| "não" 21,8 | HIT suave | Luz dourada: a lista se enrola de volta sozinha e os itens viram cintilas que sobem; a nuvenzinha desfaz. Letreiro "ELE **NÃO** NOS TRATA / SEGUNDO OS PECADOS". |
| 23,4 → 24,45 | "pecados." | Carneiro respira, ombros caem de alívio, olha pra cima. Câmera abre devagar (saída pro CTA). |

### CTA (24,45 → 30,69) — pronto (`cta.tsx`, igual ao curto 06).

### JÓ (30,69 → 40,19)
| a | Fala | Plano |
|---|---|---|
| 30,86 | "Dois: Jó perdeu tudo num dia." | Carimbo "2" → slot 2. Jó (barba, túnica) diante da fazenda: em 3 batidas (Jó@31,8 / perdeu / tudo) somem os bois e camelos, a casa racha e cai, o céu fecha. Jó termina sentado num monte de cinzas, roupa rasgada, curativos. Letreiro "JÓ PERDEU / **TUDO**" + etiqueta "JÓ 1". |
| 33,67 | "E os amigos disseram: alguma coisa você fez." | Os 3 amigos chegam, sentam do lado com cara de pena… e em "alguma" os três apontam o dedo pra ele ao mesmo tempo. Balão "ALGUMA COISA / VOCÊ FEZ!". Jó encolhe. |
| D2 36,81 | "No fim, Deus ficou bravo foi com os amigos." | "bravo" 38,0 = HIT: nuvens se abrem, trovão e raio de luz dourada caem atrás dos AMIGOS (Deus não aparece como pessoa). Os dedos murcham, eles suam e encolhem; Jó levanta o olhar. Etiqueta "JÓ 42:7" e letreiro "DEUS FICOU BRAVO / **COM OS AMIGOS**". |

### CEGO (40,19 → 52,45)
| a | Fala | Plano |
|---|---|---|
| 40,36 | "Três: um cego de nascença." | Carimbo "3" → slot 3 (a carta-balão de Jesus brilha). Rua de pedra de Jerusalém, dia. O cego sentado no muro com bengala e tigela, olhos fechados; mundo dele dessaturado (cinza-sépia). Letreiro "CEGO DE / **NASCENÇA**". |
| 42,9 | "Os discípulos perguntaram: quem pecou, ele ou os pais?" | Dois discípulos (Pedro + outro) cochicham e apontam; uma seta grande pula entre o cego (em "ele") e os pais velhinhos numa janela (em "pais"). Letreiro "QUEM **PECOU**?". |
| E2 46,81 | "Jesus respondeu: nenhum dos dois." | Jesus entra entre eles com a mão erguida; em "nenhum" 48,06 = HIT: a seta quebra em dois. Letreiro "**NENHUM** / DOS DOIS" + etiqueta "JO 9:3". |
| 49,31 | "Fez lama, passou nos olhos, e ele enxergou." | Jesus ajoelha, faz lama na mão (sem nojeira: um gesto e a lama), passa nos olhos do cego. Em "enxergou" 51,44: olhos abrem com cintilas e o mundo inteiro passa do cinza para cores vivas em onda; ele sorri enorme. Letreiro "ELE **ENXERGOU**". |

### FINAL (52,45 → DURACAO ≈ 69,7)
| a | Fala | Plano |
|---|---|---|
| 52,62 | "Então pecado não tem consequência?" | Volta à cozinha (agora meia-luz). Carneiro, culpado, come escondido o bolo inteiro de madrugada. Letreiro "PECADO NÃO TEM / CONSEQUÊNCIA?". |
| "Tem." 54,93 | toque leve | Ele faz cara de dor de barriga (bochecha verde, mão na barriga), humor leve. Letreiro "TEM." |
| 55,62 | "Mas nem toda dor é recibo de pecado." | Maquininha de caixa cospe um RECIBO comprido escrito "PECADO" por cima das contas e do envelope do exame; em "pecado" 57,3 um X vermelho rasga o recibo. Letreiro "NEM TODA DOR / É **RECIBO**". |
| F1 58,42 | "O castigo que traz a paz caiu sobre Jesus." | Colina ao entardecer, a cruz com Jesus em silhueta suave e dourada (nada de sangue). A CONTA do Carneiro voa da cozinha e é pregada na cruz. Etiqueta "IS 53:5". Letreiro "CAIU SOBRE / **JESUS**". |
| 61,29 | "Deus não cobra duas vezes a mesma conta." | "duas" 62,07 = HIT: carimbo dourado **PAGO** bate na conta pregada. Corte de volta à mesa da cozinha: as contas ali brilham PAGO também; o Carneiro solta o ar e sorri. Letreiro "NÃO COBRA / **DUAS VEZES**". |
| F2 64,16 | "Se alguém perto de você tá carregando essa culpa calado, deixa esse vídeo chegar nele." | Pela janela da cozinha, do outro lado da rua, outra janela acesa às 3 da manhã: uma vizinha (Ovelhinha do curto 05, sozinha) à mesa, com a própria nuvenzinha. O Carneiro pega o celular; em "chegar" um aviãozinho de papel sai voando da janela dele até a dela; a nuvem dela começa a clarear. Fecha no enquadramento do quadro 0 (cozinha, mesmo zoom), iluminada e sem nuvem. Letreiro "DEIXA ESSE VÍDEO / **CHEGAR NELE**". |
