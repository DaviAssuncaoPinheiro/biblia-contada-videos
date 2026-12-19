# Curto 09 — "O diabo não pode entrar na tua casa (as 4 portas)" — decupagem

Formato: vertical 1080×1920, 30 fps, **48,85 s** (`DURACAO = W.total + 0,35`). `INICIO = 0`: voz, música e movimento começam no quadro 0.
Tempos em segundos de fala (`a`), sempre via `w("BLOCO","palavra",n)`, `T.X`, `TF.X` (words.json em `episodios/curto-09-portas/audio/`). O número entre parênteses é só referência.
Estilo: **Tinta e Papel + Mascote v2** (o mesmo dos curtos 05–08: linha marrom #3b2416, cores chapadas, cabeças grandes, `url(#t2)`). Bonito: luz quente vs. sombra fria, brilhos, poeira de luz, sombras suaves com `Glow`, papel por cima.

## Regras das skills (obrigatórias)
**/ig-reel**
- Gancho ≤ 3 s com **voz + movimento no quadro 0**. Capa = quadro 0 = 1ª frase ("O DIABO NÃO PODE ENTRAR").
- Nenhum trecho > 4 s sem imagem nova: **troca de imagem a cada trecho** (2,3–2,6 s de média; gancho 1,0–1,6 s).
- Texto na tela **≤ 6 palavras**, entra já no 1º quadro do trecho.
- **ÁREA SEGURA** (1080×1920): nada importante acima de **y = 230** nem abaixo de **y = 1440**; faixa da direita **x > 850** livre (botões). Use `SEGURA` de `comum.tsx`. Personagens/rostos e letreiros entre y 260 e 1300.
- Legenda corrida (já na montagem) em **y = 1385**, centrada em x 500. **Nada nosso entre y 1320 e 1440.**
- **Um pedido só, no fim** ("Comenta EU QUERO"). Última frase ecoa o gancho ("Casa cheia? O diabo não entra.") e o último quadro = quadro 0 (loop).

**cartoon-3d-short (STYLE_BIBLE)**
- Câmera **parada ~80%** dos quadros; quando mexe, é um arranque que desacelera (ease-out, 8–10 quadros) ou empurrão lento contínuo.
- **Quase sem corte seco**: troca de lugar = dissolução de 6–8 quadros (`xfade: 0.23` no Plano) ou transição por objeto (a PORTA: a câmera entra pela porta / a porta fecha e abre em outro lugar). Flash branco só nos golpes (HIT).
- A **luz muda com a história**: noite fria/roxa quando o diabo ganha espaço, dourado quente quando Deus enche a casa.
- 1–2 coisas animando por vez; nada parado > 1,2 s (respiração, piscar, poeira, fumaça).

## A ideia que costura tudo
- **A CASA** (`CasinhaNoite` do curto 06, reaproveitada) é a vida da pessoa. Em volta dela, uma **CÚPULA de luz dourada** (barreira) — o diabo bate nela e não entra.
- **A SOMBRA** (o diabo): uma silhueta de fumaça roxo-preta, sem rosto humano, com **olhos de brasa** e sorriso de lua torto, mãos em garra de fumaça. Nunca gore, nunca assusta criança de verdade: é ameaçadora mas no estilo mascote. Ela tenta entrar o vídeo inteiro; **cada porta aberta = ela põe um pedaço pra dentro** (um pé, a mão, a cabeça, o corpo todo).
- **A PORTA** é o objeto-transição: close na maçaneta girando = "abrir uma porta". Cada item começa com uma portinha se abrindo e a câmera passando por ela pra dentro da cena.
- **Rastreador de 4 PORTINHAS** no canto superior esquerdo (x 100–330, y ≈ 300): 4 portinhas fechadas numeradas 1·2·3·4; quando o item é dito, a portinha correspondente **abre rangendo** e sai fumaça roxa dela. No final (F1) todas **fecham e acendem douradas**. Some quando houver letreiro grande no topo.
- **Carimbos de referência** (`Etiqueta`/`Carimbo2`): EF 4:26-27 · EF 4:26 · 2 CO 2:10-11 · AT 5:3 · MT 12:43-45.
- **Loop**: o último quadro (fim de F2) é exatamente o enquadramento do quadro 0 (casa à noite + cúpula + sombra batendo + placa "O DIABO NÃO PODE ENTRAR").

## Elenco
- **Hoje**: `Carneiro` (ovelho adulto) e `Ovelhinha` (curto 05, `elenco_casal.tsx`), `Cordeirinho` (filho, curto 06). Casa: `CasinhaNoite`, `QuartoFilho`, `CamaFilho` (curto 06).
- **Bíblicos** em `Pessoa2` (`src/estilo/v2/pessoa2.tsx`): Paulo, Ananias, Pedro (`PEDRO2`), Jesus (`JESUS2`).
- **Novo (elenco compartilhado, `elenco_portas.tsx`)**: `Sombra`, `CupulaLuz`, `PortaClose` (porta com maçaneta, abre de 0 a 1, luz vazando), `RastreadorPortas`, `Letreiro9` (cartão creme torto, 2 linhas, ≤ 6 palavras), `OlhosNoEscuro` (pares de olhos de brasa), `FumacaRoxa`, cenário `CASA9` (constantes) e `quadro0.tsx` (`CenaQuadro0`, `PlacaQuadro0`, `CAM_QUADRO0`).
- Peças só de um módulo vivem no próprio módulo (`elenco_<modulo>.tsx`).

## Módulos
| Módulo | Arquivo (ids SVG) | De → até |
|---|---|---|
| GANCHO | `cenasGancho.tsx` (`PLANOS_GANCHO`, "g9") | 0 → T.A1 − 0,15 (8,77) |
| ITENS 1–2 | `cenasItens12.tsx` (`PLANOS_ITENS12`, "i9") | T.A1 − 0,15 → T.D1 − 0,15 (20,30) |
| ITEM 3 | `cenasItem3.tsx` (`PLANOS_ITEM3`, "m9") | T.D1 − 0,15 → T.E1 − 0,15 (26,94) |
| ITEM 4 | `cenasItem4.tsx` (`PLANOS_ITEM4`, "v9") | T.E1 − 0,15 → T.F1 − 0,15 (38,79) |
| FINAL + CTA + LOOP | `cenasFinal.tsx` (`PLANOS_FINAL`, "f9") | T.F1 − 0,15 → DURACAO (48,85) |

### GANCHO (0 → 8,77)
| a | Fala | Plano |
|---|---|---|
| 0 | H1 "O diabo não pode entrar na tua casa." | **QUADRO 0**: noite azul-roxa, casinha iluminada (janelas quentes) no centro, **cúpula dourada** em volta. A SOMBRA, grande, à esquerda, **já em movimento batendo a garra na cúpula** — faíscas douradas e onda de choque no ponto de impacto no quadro 0. Placa no topo: "O DIABO NÃO / PODE ENTRAR" (y 300–470). Câmera empurra devagar 1,04 → 1,10. Em "não" (0,63) 2º golpe, faíscas maiores; em "casa" (1,63) a sombra recua com a mão "queimada" (fumaça) e rosna. |
| 2,18 | H2 "A não ser que você abra uma porta." | Dissolve pro **CLOSE da PORTA por dentro** (madeira quente, maçaneta dourada, luz da sala). Em "abra" (3,04) uma mão (casco do Carneiro, manga de pijama) gira a maçaneta; em "porta" (3,47) a porta abre (0→0,6) e entra frio azul + fumaça roxa pela fresta; olhos de brasa aparecem no escuro lá fora e o sorriso. Letreiro "A NÃO SER QUE / VOCÊ **ABRA**". |
| 4,39 | H3 "Efésios quatro: não deem lugar ao diabo." | Exterior: a cúpula ganha um **buraco em forma de porta** exatamente na porta da casa; a sombra estica um PÉ de fumaça e **põe no vão** em "lugar" (6,13). Carimbo "EF 4:27" cai em "Efésios" (4,39). Letreiro "NÃO DEEM LUGAR / AO **DIABO**". |
| 7,40 | H4 "E você abre quatro." | Plano aberto da casa: **4 portas/aberturas** marcadas brilhando (porta da frente, janela do quarto, porta dos fundos, porão), uma por vez em 7,46 / 7,74 / 8,03 / 8,2 com estalo de cadeado abrindo. O **rastreador** de 4 portinhas aparece no canto (pop). Letreiro grande "VOCÊ ABRE **4**". |

### ITENS 1–2 (8,77 → 20,30)
| a | Fala | Plano |
|---|---|---|
| 8,92 | A1 "Um: dormir brigado." | Carimbo "1" cai e a portinha 1 do rastreador range e abre. Transição por porta: a porta do quarto abre e a câmera entra. **Quarto do casal à noite**: Carneiro e Ovelhinha deitados **de costas um pro outro**, bravos (sobrancelha, bico), cada um puxando o cobertor; nuvenzinha de raiva rabiscada em cima. Letreiro "DORMIR **BRIGADO**". |
| 10,96 | A2 "Não deixe o sol se pôr enquanto você ainda tá com raiva." | Janela do quarto: o **sol se põe** (desce, céu laranja → roxo) em "pôr" (11,82). Etiqueta "EF 4:26". Em "raiva" (12,96) a luz do quarto esfria e a SOMBRA entra **por baixo da porta do quarto** (fumaça rastejando), olhos acendem atrás da cama. |
| 14,08 | B1 "Dois: guardar mágoa." | Carimbo "2", portinha 2 abre. **Ovelhinha** sozinha guarda uma CAIXA escrita "MÁGOA" num armário/baú, trancando com cadeado; a caixa treme e solta fumaça roxa. Letreiro "GUARDAR **MÁGOA**". |
| 16,24 | B2 "Paulo perdoou pra Satanás não levar vantagem. Segunda Coríntios dois." | Dissolve: **Paulo** (Pessoa2, careca com barba, manto) escrevendo uma carta à luz de lamparina, carimba "PERDOEI" (em "perdoou" 16,61) e a carta brilha; à direita a SOMBRA, que estava estendendo a mão pra pegar uma moeda/ficha "VANTAGEM", **leva um tapa de luz e recolhe a mão** em "vantagem" (18,07). Carimbo "2 CO 2:11" em "Segunda" (18,84). |

### ITEM 3 (20,30 → 26,94)
| a | Fala | Plano |
|---|---|---|
| 20,45 | D1 "Três: a mentira pequena." | Carimbo "3", portinha 3 abre. Close: uma **mentirinha** como bichinho/rolo de papel pequenininho escrito "SÓ UMA MENTIRINHA" que, ao ser escondida atrás das costas pelo Carneiro, **projeta uma sombra enorme na parede** (a silhueta da SOMBRA). Letreiro "A MENTIRA **PEQUENA**". |
| 22,65 | D2 "Ananias mentiu, e Pedro perguntou por que Satanás encheu o coração dele." | **Ananias** (Pessoa2) entrega um saquinho de moedas aos pés do apóstolo, escondendo outro saquinho atrás das costas (o público vê). **Pedro** (`PEDRO2`) aponta, firme, em "perguntou" (24,20). Em "encheu" (25,54) um **coração** no peito do Ananias (visto como raio-X estilizado) **se enche de fumaça roxa** até a borda. Etiqueta "AT 5:3". Sem morte, sem queda. |

### ITEM 4 (26,94 → 38,79) — o mais forte
| a | Fala | Plano |
|---|---|---|
| 27,09 | E1 "Quatro: a mais perigosa, uma casa limpa." | Carimbo "4" com tremor, portinha 4 abre devagar (rangido mais grave). Letreiro "A MAIS **PERIGOSA**" (vermelho). Em "casa" (29,09) dissolve: **sala da casa vazia e brilhando de limpa** (chão espelhado, vassoura encostada, brilhos ✨), mas **sem ninguém, sem Bíblia, sem luz de Deus**, luz neutra. |
| 30,48 | E2 "Espera. Limpa?" | Câmera **para seco** (hit-stop) em "Espera", depois **zoom rápido** (ease-out) num brilho do chão em "Limpa?". Letreiro "LIMPA?" com "?" pulando. |
| 32,23 | E3 "O espírito volta e encontra a casa varrida e arrumada." | Exterior: a SOMBRA volta pela estrada, chega na porta, **espia pela janela** a sala limpa e sorri. Em "varrida" (33,98) e "arrumada" (34,46) cortes de inserto: vassoura / almofada alinhada. Etiqueta "MT 12:44". |
| 35,36 | E4 "Mas vazia. E traz outros sete. Mateus doze." | Em "vazia" (35,58) a câmera recua: a sala está **VAZIA** (ecoa, móveis cobertos, nada de Deus) — letreiro "**VAZIA**". Em "sete" (37,01) a sombra estala os dedos e **7 pares de olhos de brasa** se acendem um a um no escuro da porta, entram 7 sombras. Carimbo "MT 12:45" em "Mateus". HIT em "sete". |

### FINAL + CTA + LOOP (38,79 → 48,85)
| a | Fala | Plano |
|---|---|---|
| 38,94 | F1 "Fechar a porta não basta. A casa tem que estar cheia de Deus." | Em "Fechar" a porta bate (fecha) — mas a sombra fica rindo do lado de fora porque a casa está vazia. Em "cheia" (41,51) **luz dourada enche a casa** cômodo por cômodo: família (Carneiro, Ovelhinha, Cordeirinho) na sala, **Bíblia aberta brilhando** na mesa, orando juntos; Jesus (`JESUS2`) presente com eles (de pé atrás, mão no ombro). Em "Deus" (41,91) a luz explode pelas janelas e **empurra as 8 sombras pra fora** (elas viram fumaça e somem). As 4 portinhas do rastreador fecham e ficam douradas. Letreiro "CHEIA DE **DEUS**". |
| 42,69 | Q1 "Comenta eu quero, que eu te mando a Bíblia inteira explicada." | **CTA desenhado** (sem legenda corrida): celular grande (y 380–1280) com o post; um comentário entra digitando "**EU QUERO**" e dá pop com coração; logo após (em "mando" 43,95) uma bolha de DM sobe com um **livro dourado brilhando** "A BÍBLIA INTEIRA EXPLICADA". Letreiro "COMENTA / **EU QUERO**" acima do celular. Sem preço, sem site. |
| 45,99 | F2 "Casa cheia? O diabo não entra." | Dissolve pra exterior da casa à noite, agora **toda acesa e dourada**, cúpula forte. A sombra corre e **bate na cúpula** — faíscas — exatamente como no quadro 0. Em "não" (47,44) volta a placa "O DIABO NÃO / PODE ENTRAR". **Últimos ~0,6 s = QUADRO 0 idêntico** (mesmo `CenaQuadro0`, mesma câmera, mesma placa) para o loop. |

## Ritmo e acabamento
- HIT (tremor/hit-stop/flash) só em: "não" (H1), "porta" (H2), "lugar" (H3), "quatro" (H4), "raiva" (A2), "vantagem" (B2), "encheu" (D2), "perigosa" (E1), "Espera" (E2), "sete" (E4), "Deus" (F1).
- Letreiro: um por vez, ≥ 1,0 s na tela, centrado em y 340–500, ≤ 6 palavras, entra com pop no 1º quadro do trecho.
- Paleta: noite `AZUL_NOITE`, sombra `SOMBRA` + olhos `BRASA`, luz de Deus `DOURADO`. Interiores em madeira quente.
