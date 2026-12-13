# Ep. 4 — COMO VAI SER O CÉU (segundo a Bíblia) · roteiro e decupagem

- **Formato:** 1920x1080, 16:9, 30 fps, cerca de 3:55 (607 palavras a cerca de 160/min, mais 3 s de tela final).
- **Estilo:** "Tinta e Papel" (`claude/estilo-tinta-papel.md`, componentes em `video/src/estilo/tintaPapel.tsx`).
- **Texto para a voz:** `video/episodios/04-como-vai-ser-o-ceu/roteiro.json`.
- **Elenco:** Jesus = guia; Ovelha = você. Entram também João, Moisés, Elias, discípulos e o lobo.

## Por que este roteiro deve funcionar (o que foi aplicado)
| Regra (de onde veio) | Onde está |
|---|---|
| Fala começa em 0,0 s com frase contraintuitiva + referência (playbook / Tracos) | H1: "O céu não é pra onde você vai. É o que vem até aqui." |
| Quadro 0: personagem grande, central, de frente, com 3–5 palavras na tela (playbook) | Plano 1: ovelha de frente olhando para cima + "O CÉU VEM ATÉ AQUI" |
| Imagem errada + "Esquece." com X vermelho (Tracos) | H2: nuvem, harpa e túnica branca |
| Loop numerado com promessa ("a última parece impossível") (Tracos) | H3: a quinta Moisés pediu e ouviu "não" |
| Segundo loop com pista que volta (Tracos) | H4: "a lâmpada não é o sol", paga em I4e |
| Cada item = história bíblica + referência na tela + aplicação em "você" (Tracos) | 5 itens, 14 referências carimbadas |
| Momento grande a cada ≤ 10 s (playbook) | Mapa, escala, fantasma, lobo, gag do Cordeiro, Sinai, transfiguração |
| HUD de progresso sempre visível (Tracos) | `Rastreador`: "5 coisas sobre o céu ●○○○○" |
| CTA de comentário no meio (playbook) | M1: "quem é a primeira pessoa que você quer abraçar lá?" |
| Callback fechando a imagem do gancho (Tracos) | F1: nuvem e harpa → "Deus vindo morar aqui" |
| CTA de compartilhamento direcionado (Tracos: o que mais gera envio) | F2: "manda pra quem perdeu uma pessoa esse ano" |
| Gancho para o próximo vídeo (gera follow) | F3: "4 coisas que o diabo não pode fazer com você" |
| Diferencial nosso: vozes de personagem (análise, seção 5) | Jesus (J1), Moisés (MO1), voz de Deus com eco (D1) |
| Humor leve para quebrar a tensão antes do clímax | I4f: "Não essa ovelhinha aí." |

## Referências bíblicas (todas conferidas)
Ap 21:1-4, 21:16, 21:18, 21:21, 21:23, 21:25, 22:4 · Is 65:17, 21, 25 · Rm 8:21 · Lc 24:37-43 ·
Jo 20:27 · Fp 3:21 · 1Co 15:42 · Êx 33:11, 18, 20, 22-23 · Dt 34:10 · Mt 17:3.
- **12 mil estádios × ~185 m ≈ 2.220 km.** São Paulo–Recife em linha reta ≈ 2.130 km; a Estação Espacial orbita a ~400–420 km.
- Moisés viveu por volta de 1400–1250 a.C. e a transfiguração foi por volta de 30 d.C., então "mais de mil anos" está correto.

---

## Decupagem (tempos aproximados; no código, cada plano é ancorado na palavra via `palavra("I2b","estádios")`)

Legenda das colunas: **Tela** = componentes do estilo (L = `Letreiro`, R = `Rastreador`, C = `Carimbo`,
N = `Nota`, X = `XErrado`, T = etiqueta de conceito em Londrina).

### Abertura (0:00–0:27)
| # | Tempo | Fala | Imagem | Tela | Câmera / som |
|---|---|---|---|---|---|
| 1 | 0:00 | H1 "O céu não é pra onde você vai…" | Ovelha grande no centro, de frente, olhando para cima, boca aberta; atrás, céu de aquarela | T "O CÉU VEM ATÉ AQUI" | Push-in lento; coral suave entra |
| 2 | 0:03 | "…É o que vem até aqui. Apocalipse 21" | Contraplano: a cidade-cubo descendo entre nuvens de gravura, raios de glória | C "AP 21:2" | Cidade desce 120 px; sino grave |
| 3 | 0:07 | H2 "Você imagina o céu assim…" | Ovelha de túnica branca numa nuvem, com harpa, cara de tédio; outras figuras iguais ao fundo | — | Pan lateral lento; harpa desafinada (SFX) |
| 4 | 0:12 | "…pra sempre. Esquece." | Mesmo quadro: a ovelha boceja | X sobre a cena no "Esquece" | Corte seco; risco de caneta + "tum" |
| 5 | 0:15 | "A Bíblia termina de um jeito muito diferente." | Rolo de Apocalipse se abrindo sobre o papel | T "APOCALIPSE 21–22" | Desenrola da esquerda para a direita |
| 6 | 0:17 | H3 "São cinco coisas…" | Jesus (guia) aparece ao lado da ovelha, levanta 5 dedos | R entra: ○○○○○ | Mola no rastreador |
| 7 | 0:20 | "…a quinta, Moisés pediu… e ouviu um não." | Silhueta de Moisés no monte, mão erguida; carimbo "NÃO" vermelho bate | C "NÃO" (grande) | Tambor grave |
| 8 | 0:23 | H4 "presta atenção na lâmpada…" | Close numa lamparina antiga acesa; zoom até a chama virar um brilho | T "PISTA: A LÂMPADA" | Música baixa para suspense |

### 1 · Não é nuvem, é terra (0:27–0:55)
| # | Tempo | Fala | Imagem | Tela | Câmera / som |
|---|---|---|---|---|---|
| 9 | 0:27 | I1a "Um: não é nuvem. É terra." | Virada de página → campo verde com rio e montanhas de aquarela | L "1 · NÃO É NUVEM, É TERRA" · R ●○○○○ | Virada de página (SFX) |
| 10 | 0:30 | "João viu um novo céu e uma nova terra." | João idoso em Patmos escrevendo no rolo, olhando para cima | C "AP 21:1" | Push-in |
| 11 | 0:34 | "a própria criação vai ser libertada" | Paisagem cinza de linha seca se colorindo com aguada da esquerda para a direita | C "RM 8:21" | Wipe de cor |
| 12 | 0:38 | "Não é fugir deste mundo. É este mundo, refeito." | Globo terrestre desenhado à mão girando; a ovelha "abraça" o globo | T "ESTE MUNDO, REFEITO" | — |
| 13 | 0:41 | I1c "construir casa e morar nela" | Ovelha de martelo levantando uma casinha de pedra; Jesus segura a viga | C "IS 65:21" | Batidas de martelo |
| 14 | 0:45 | "Plantar uva e comer do fruto." | Ovelha na parreira comendo uva, bochecha cheia | — | Pop |
| 15 | 0:48 | "o lobo e o cordeiro vão comer juntos" | Lobo chega; a ovelha sua frio (gota) → os dois dividem a mesma uva | C "IS 65:25" | Música faz pausa e volta ao dividirem (gag) |
| 16 | 0:50 | I1d "Eternidade não é ficar parado…" | Montagem de 3 quadrinhos: ovelha correndo, pescando, cantando com amigos | T "VIVER, NÃO FLUTUAR" | Cortes rápidos |
| 17 | 0:53 | "…como Deus planejou lá no Éden." | Jardim do Éden com árvore grande e rio, luz dourada | — | Pan lento |

### 2 · Uma cidade que desce do céu (0:55–1:30)
| # | Tempo | Fala | Imagem | Tela | Câmera / som |
|---|---|---|---|---|---|
| 18 | 0:55 | I2a "Dois: uma cidade que desce do céu." | **Quadro de teste aprovado**: Jesus aponta, a ovelha se espanta, cidade ao fundo | L "2 · UMA CIDADE QUE DESCE DO CÉU" · R ●●○○○ | Virada de página |
| 19 | 0:59 | I2b "A Nova Jerusalém…" | Cidade de frente, enorme, portas e pedras visíveis | C "AP 21:16" | Grua de baixo para cima |
| 20 | 1:02 | "doze mil estádios… 2.200 km de cada lado" | A régua desenha a aresta; os números se escrevem à mão | N "12.000 estádios" → "≈ 2.200 km" | Risco de caneta |
| 21 | 1:07 | I2c "São Paulo até Recife" | Mapa do Brasil à mão no papel; linha tracejada SP → Recife; o quadrado da base cobre mais da metade do Brasil | N "SP → RECIFE" | Linha se desenha; "tum" |
| 22 | 1:12 | "a altura é a mesma… 5× a Estação Espacial" | Comparação vertical: Everest (pontinho) · Estação Espacial (400 km) · cidade (2.200 km) | N "5× MAIS ALTO" | Tilt para cima |
| 23 | 1:17 | I2d "Muro de jaspe. Doze portas…" | Close do portão: arco feito de uma pérola só, a ovelha pequenininha na frente | C "AP 21:21" · T "CADA PORTA = 1 PÉROLA" | Brilho tilintando |
| 24 | 1:22 | "rua de ouro puro… parece vidro" | Ovelha andando na rua de ouro, vendo o próprio reflexo e fazendo careta | — | Passos tilintando |
| 25 | 1:25 | I2e "O ouro que aqui as pessoas matam pra ter…" | Split: à esquerda, mãos brigando por barra de ouro (cinza); à direita, ovelha pisando no ouro | T "AQUI: TESOURO" / "LÁ: CHÃO" | Corte no "chão" |

### 3 · Você vai ter corpo (1:30–2:07)
| # | Tempo | Fala | Imagem | Tela | Câmera / som |
|---|---|---|---|---|---|
| 26 | 1:30 | I3a "Três: você vai ter corpo. De verdade." | Ovelha se apalpando, surpresa | L "3 · CORPO DE VERDADE" · R ●●●○○ | Virada de página |
| 27 | 1:33 | I3b "Jesus apareceu pros discípulos…" | Sala fechada à noite, lamparina, 4 discípulos assustados (silhuetas com olhos) | C "LC 24:37" | Vento; porta trancada |
| 28 | 1:36 | "Eles acharam que era um fantasma." | Jesus no centro da sala; os discípulos se encolhem; um deles desenhado com "contorno de fantasma" | T "FANTASMA?" | Música para |
| 29 | 1:39 | J1 "Olhem as minhas mãos e os meus pés…" | Close de Jesus estendendo as mãos com as marcas, sorriso calmo | C "LC 24:39" | Voz de Jesus; corda suave |
| 30 | 1:44 | I3c "pediu peixe assado… e comeu" | Jesus mordendo peixe; os discípulos boquiabertos (gag leve) | C "LC 24:43" · T "FANTASMA NÃO COME" | Mastigada (SFX) |
| 31 | 1:48 | I3d "igual ao dele… Sem doença…" | Antes/depois: ovelha velhinha de bengala → ovelha pulando | C "FP 3:21" · T "SEM DOENÇA / SEM CANSAÇO / SEM ENVELHECER" (uma por vez) | 3 batidas |
| 32 | 1:55 | I3e "ainda tinha as marcas…" | Tomé tocando a mão de Jesus | C "JO 20:27" | Push-in |
| 33 | 1:59 | "Você vai continuar sendo você." | Ovelha diante de um espelho de água vendo o próprio reflexo, agora brilhante | T "VOCÊ = VOCÊ" | Música sobe |
| 34 | 2:01 | M1 "quem é a primeira pessoa que você quer abraçar lá?" | Ovelha olhando para a câmera, braços abertos; ao fundo, silhuetas chegando ao portão | T "COMENTA: QUEM VOCÊ QUER ABRAÇAR?" (parada 3 s) | Plano parado; música quente |

### 4 · O que não vai ter (2:07–2:39)
| # | Tempo | Fala | Imagem | Tela | Câmera / som |
|---|---|---|---|---|---|
| 35 | 2:07 | I4a "Quatro: o que não vai ter lá." | Ovelha com uma lista de papel na mão | L "4 · O QUE NÃO VAI TER" · R ●●●●○ | Virada de página |
| 36 | 2:10 | I4b "Deus vai enxugar dos olhos toda lágrima" | Ovelha chorando; a mão de Jesus enxuga a lágrima com o polegar (close) | C "AP 21:4" | Piano sozinho |
| 37 | 2:15 | I4c "Não vai ter morte. Não vai ter luto…" | Lista à mão: MORTE / LUTO / CHORO / DOR riscados um a um, no ritmo da fala | X em cada palavra | 4 riscos sincronizados |
| 38 | 2:20 | "Nem hospital, nem enterro, nem despedida." | 3 desenhos pequenos (hospital, cruz de túmulo, mala de aeroporto) riscados em sequência | X ×3 | 3 riscos |
| 39 | 2:23 | I4d "E não vai ter noite. As portas nunca fecham." | A cidade à "noite": céu escuro em volta, mas a cidade continua acesa, portas abertas | C "AP 21:25" | Sino suave |
| 40 | 2:26 | I4e "Lembra da lâmpada?…" | Retorno do plano 8: a lamparina; o sol e a lua desenhados e riscados | T "SEM SOL · SEM LUA" | Callback musical da pista |
| 41 | 2:31 | "…e a lâmpada é o Cordeiro." | A luz da cidade vem de uma figura no centro; a ovelha olha para si mesma, aponta pro peito: "eu?" | C "AP 21:23" | Pausa cômica |
| 42 | 2:36 | I4f "Não essa ovelhinha aí. O Cordeiro de verdade: Jesus." | A ovelha leva um "peteleco" de luz e ri sem graça; Jesus brilha ao lado | T "O CORDEIRO = JESUS" | Risadinha + "tóin" |

### 5 · Ver o rosto de Deus (2:39–3:28) — clímax
| # | Tempo | Fala | Imagem | Tela | Câmera / som |
|---|---|---|---|---|---|
| 43 | 2:39 | I5a "E a quinta. A que parece impossível." | Papel escurece: aguada cinza-azulada, 1 ponto de luz no alto | L "5 · ?" · R ●●●●● (o último pisca) | Música corta para pad grave |
| 44 | 2:42 | I5b "Moisés falava com Deus como quem fala com um amigo" | Tenda no deserto; nuvem de glória na porta; Moisés de frente para ela | C "ÊX 33:11" | Vento do deserto |
| 45 | 2:48 | MO1 "Mostra-me a tua glória." | Close de Moisés idoso, olhos marejados, mão no peito | C "ÊX 33:18" | Voz de Moisés |
| 46 | 2:51 | I5c + D1 "Você não pode ver o meu rosto…" | Luz enorme descendo sobre o monte; Moisés cobre os olhos | C "ÊX 33:20" | Voz de Deus com eco; tremor leve |
| 47 | 2:56 | I5d "Moisés viu só as costas de Deus…" | Moisés na fenda da rocha; uma mão de luz cobre a fenda; depois só um rastro de luz passando | C "ÊX 33:22-23" | Whoosh de luz |
| 48 | 3:01 | I5e "Agora vai pro último capítulo…" | Virada de página rápida até o fim do livro; rolo de Apocalipse 22 | T "ÚLTIMO CAPÍTULO" | Páginas voando |
| 49 | 3:06 | I5f "Eles verão o rosto de Deus…" | Versículo escrito à mão se revelando; luz dourada invade o papel escuro | C "AP 22:4" · T "VERÃO A SUA FACE" | **A música explode** (coro) |
| 50 | 3:11 | I5g "O que foi negado pro maior profeta…" | Split: Moisés na fenda (cinza) × ovelha de frente para a luz (dourado) | T "NÃO → SIM" | Batida |
| 51 | 3:17 | I5h "Mais de mil anos depois, Moisés aparece de novo…" | Monte da transfiguração: Jesus brilhando, Moisés e Elias de frente para ele | C "MT 17:3" | Grua subindo |
| 52 | 3:23 | "Conversando com Jesus. Cara a cara." | Close de perfil: Moisés olhando o rosto de Jesus, sorrindo | — | Push-in |
| 53 | 3:26 | I5i "O não virou sim." | O carimbo "NÃO" do plano 7 vira "SIM" (carimbo novo por cima, em ouro) | C "SIM" (grande) | Carimbo + silêncio de 0,3 s |

### Fechamento (3:28–3:55)
| # | Tempo | Fala | Imagem | Tela | Câmera / som |
|---|---|---|---|---|---|
| 54 | 3:28 | F1 "Lembra da nuvem e da harpa?" | Volta o plano 3 (ovelha entediada na nuvem) | — | Harpa desafinada (eco) |
| 55 | 3:31 | "O céu não é Deus te levando pra longe…" | A ovelha larga a harpa; a nuvem se dissolve; ela cai de pé no campo verde do item 1 | — | Whoosh suave |
| 56 | 3:34 | "…É Deus vindo morar aqui. Com você." | A cidade desce ao fundo; Jesus chega e abraça a ovelha | C "AP 21:3" · T "DEUS MORANDO AQUI" | Música cheia |
| 57 | 3:37 | F2 "Se você conhece alguém que perdeu uma pessoa…" | Ovelha de frente, olhando para a câmera, segurando um rolo/carta | T "MANDA PRA QUEM PERDEU ALGUÉM" | Música baixa para a voz |
| 58 | 3:44 | F3 "Segue o Bíblia Contada. O próximo é…" | Tela final: a ovelha à esquerda; à direita, cartaz "O DIABO NÃO PODE…" com a sombra de um leão | T "SEGUE @bibliacontada" · R completo ●●●●● | Leão rosna baixinho (teaser) |
| 59 | 3:50–3:55 | (silêncio de fala) | Quadro parado ≥ 3 s | — | Música termina num acorde |

---

## Lista de produção (o que precisa ser desenhado)
**Cenários (15):**
1. Céu com a cidade descendo (já existe no teste)
2. Nuvem com harpa
3. Rolo de Apocalipse
4. Campo e terra nova
5. Patmos
6. Globo terrestre
7. Casa e parreira
8. Éden
9. Mapa do Brasil
10. Gráfico de escala de altura
11. Portão de pérola e rua de ouro
12. Sala dos discípulos à noite
13. Lista do que não vai ter, com ícones
14. Tenda e Monte Sinai, com a fenda
15. Monte da transfiguração

**Poses da ovelha (14):**
- surpresa
- tédio com harpa
- bocejo
- abraçando o globo
- martelando
- comendo uva
- suando ao lado do lobo
- se apalpando
- velhinha → pulando
- chorando
- "eu?"
- rindo sem graça
- olhando para a câmera de braços abertos
- abraço

**Poses de Jesus (7):**
- apontando
- 5 dedos
- segurando a viga
- mostrando as mãos
- comendo peixe
- enxugando a lágrima
- brilhando e abraçando

**Extras:**
- João idoso
- Moisés (silhueta e close)
- Elias
- Tomé
- 4 discípulos
- lobo
- silhuetas no portão

## Áudio
- **Narrador:** Victor Power (mesma voz dos eps. 1–3), tempo 1,06.
- **Jesus e Moisés:** escolher 2 vozes na biblioteca da ElevenLabs. Testo 3 opções de cada e mando para você ouvir.
- **Deus:** voz do narrador mais grave (pitch 0,84) com eco.
- **Trilha:** piano + cordas, calma e quente.
  - Corte para um pad grave no item 5.
  - Coro em "verão a sua face".
  - Volta quente no fechamento.
- **Efeitos:**
  - virada de página entre itens;
  - carimbo;
  - risco de caneta;
  - harpa desafinada;
  - martelo, uva e mastigada (gags);
  - vento do deserto;
  - rosnado de leão no teaser.

## Entrega
- **Capa (1920x1080 e 1080x1920):** "O CÉU NÃO É NUVEM" (Londrina) com a ovelha de frente e a cidade descendo, mais o subtítulo à mão "5 coisas que a Bíblia diz".
- **Legenda do post:** "Como vai ser o céu, segundo a Bíblia? A 5ª coisa Moisés pediu pra Deus… e ouviu NÃO. Assiste até o fim e me conta: quem é a primeira pessoa que você quer abraçar lá? #céu #biblia #apocalipse #jesus #fé #cristao"
- **Corte vertical de 60 s:** item 5 sozinho (planos 43–53). Ele começa com "Moisés pediu pra ver o rosto de Deus. E ouviu não." e termina em "O não virou sim" + "vídeo completo no perfil".
- **Exportação:** H.264, 1920x1080, 30 fps, cerca de 12 Mbps, áudio AAC 320k.
