# Brief dos agentes de cena — Ep. 23 "É pecado ou não?" (quiz de 10 perguntas)

Repositório: `/home/user/biblia-contada-videos`. Código: `video/src/episodios/23-e-pecado-ou-nao/`. Composição: `Pecado23Mudo` (1920x1080, 30 fps, ~3:30). A narração está pronta: NÃO gere áudio e NÃO gaste ElevenLabs. O roteiro (texto exato de cada bloco) está em `video/episodios/23-e-pecado-ou-nao/roteiro.json`; o tempo de cada palavra em `audio/words.json`. **Não mude o roteiro.**

## O conceito (vale para todas as partes)
Quiz "na casa da tia". A **tia crente** (`Tia`, de `quiz.tsx`) carimba PECADO! em tudo, por reflexo, com o carimbo de madeira na mão (`MarcaPecado` é a marca que ela deixa). O espectador **chuta** durante a janela de palpite (o HUD "E AÍ?" já aparece sozinho, você não desenha). Aí **a Bíblia dá o veredito**: o carimbo GRANDE (`CarimboVeredito`) bate em `T_VER[n]` com hit-stop e tremor. A tia reage:
- veredito **PECADO** → ela fica convencida, sorrisinho, ajeita os óculos ("eu disse");
- veredito **NÃO É** → a marca dela é riscada (`risca`) ou cai (`cai`), ela fica sem graça / boquiaberta;
- veredito **DEPENDE** → ela fica confusa, coça a cabeça, o carimbo dela fica parado no ar.
A **ovelha** (`Ov` / Ovelha2) é VOCÊ: segura `Plaquinha` ("PECADO" ou "NÃO É") na janela de palpite, chutando, e reage ao veredito (comemora se acertou, cobre o rosto se errou). Varie o chute dela: às vezes acerta, às vezes erra.

Ritmo de cada pergunta (molde, varie a encenação):
1. **Qn** (pergunta): o OBJETO da pergunta entra em cena (cerveja, boca/martelo, etc.) + `CartaoPergunta n` no canto superior direito + a tia JÁ levanta o carimbo e bate `MarcaPecado` no objeto (golpe pequeno, som `carimbo` forca 0.5).
2. **Palpite** (≈1 s de silêncio): câmera dá um push lento; a ovelha levanta a plaquinha; tudo respira. Nada de golpe aqui.
3. **Rn** (resposta): a palavra do veredito ("É." / "Não." / "Depende.") = `T_VER[n]` → `CarimboVeredito` grande (x≈760–960, y≈520) com hit-stop/tremor. Depois, a **cena bíblica** ilustra o versículo (é o recheio visual, 6–10 s), e a frase de efeito final fecha com uma piada visual.

## Leia antes de escrever
1. `video/.claude/skills/estilo-mascote/SKILL.md` (traço, Ovelha2, Pessoa2, JESUS2 em `src/estilo/v2/pessoa2.tsx`, cenário v2 em `src/estilo/v2/*`).
2. `claude/dinamica.md` e `src/estilo/dinamica.tsx` (`acao`, `amassa`, `arco`, `balanco`, `congela`, `tremor`, `QuadroImpacto`).
3. Moldes de código: `src/episodios/22-oferta-que-deus-recusa/planos*.tsx` (o mais recente, mesmo motor) e `src/episodios/18-nunca-te-conheci/planos1.tsx`.
4. Peças PRONTAS deste episódio (NÃO EDITAR, importe):
   - `comum.tsx`: `Plano`, `H`, `S_`, `push`, `Ov`, `Ps`, `F`, `Escuro`, `boca(a, "BLOCO")`, `w(bloco, palavra, n)`, `wf`, `fimFala(id)`, `T`, `T_VER`, `PALPITE`, `noPalpite`, `noItem`, `ET`, `pulso`, `INICIO_PARTE`, `T_CTA`, `T_VOLTA`.
   - `quiz.tsx`: `PERGUNTAS`, `VER`, `Vered`, `TextoDestaque`, `CarimboMao`, `MarcaPecado`, `CarimboVeredito`, `CartaoPergunta` (padrão x=1230,y=150), `Tia` + `TIA_PRE`, `SalaTia`, `Plaquinha`. **Leia o arquivo inteiro para ver as props.**
   - `index.tsx`: HUD (letreiro da pergunta + placar de 10 bolinhas no canto superior esquerdo, HUD "E AÍ?" no palpite, faixa de apoio embaixo). Você não mexe nele.
   - Peças de outros episódios: procure com `grep -rn "export const <Nome>" src` antes de desenhar (há `Moedas`, `Templo`, `LivroGrande`, `Pergaminho*`, `Coracao*`, `CelularGrande`, `Gloria`, `CarimboGrande` etc.).
5. Personagens NÃO mudam: Ovelha2, Jesus (Pessoa2 + JESUS2), pessoas (Pessoa2), tia (Tia). Mesmo traço e cores.

## Seus arquivos (só estes)
- `planosN.tsx` da sua parte (substitui o provisório) e quantos `elencoN_*.tsx` precisar, com o seu N no nome.
- Exporte exatamente: `PLANOS_N: Plano[]`, `APOIO_N: Ap[]` (de `../../estilo/apoio`), `SFX_N: { t: number; sfx: string; forca?: number }[]`.
- O primeiro plano começa em `INICIO_PARTE[N]` (parte 5 começa em `T_VOLTA`). O último plano vai até o início da parte seguinte.
- Não faça commit nem push. Não edite arquivos compartilhados nem de outra parte. Pedidos de mudança vão no relatório.

## Partes
| Parte | Trecho | Blocos |
|---|---|---|
| 1 | 0 → Q1 | H1–H4 (gancho) |
| 2 | Q1 → Q3 | Q1/R1 cerveja, Q2/R2 palavrão |
| 3 | Q3 → Q5 | Q3/R3 raiva, Q4/R4 horóscopo |
| 4 | Q5 → P1 (T_CTA) | Q5/R5/J1/R5b remédio |
| 5 | T_VOLTA → Q8 | P2, Q6/R6 morar junto, Q7/R7 dúvida |
| 6 | Q8 → O1 | Q8/R8 faltar no culto, Q9/R9 dívida |
| 7 | O1 → fim | O1, Q10/R10 bet, F1, J2, F2 + loop |

## Direção cena a cena (o que o Opus quer ver)

### PARTE 1 — Gancho (0 → Q1). Plano médio ~2 s, o mais dinâmico do vídeo.
- **Quadro 0 (frame 0, já com movimento e voz):** sala da tia (`SalaTia`). Em primeiro plano, uma lata/copo de cerveja na mesinha, espumando. A tia, à direita, JÁ com o carimbo erguido no alto, no meio do movimento. Texto grande no topo: "CERVEJA É PECADO?" (TextoDestaque com *CERVEJA* em vermelho). Este quadro é a capa: precisa ser legível e bonito parado.
- H1 "Tomar uma cerveja" → em "pecado?" a tia BATE: `MarcaPecado` na cerveja (tremor leve). "Falar palavrão?" → chicote de câmera para uma boca com balão "#@!%" → PAM, marca. "Morar junto antes de casar?" → um casal com caixa de mudança → PAM, marca. Três batidas, ritmo crescente.
- H2 "Na casa da tua tia, a resposta é uma só: é pecado, menino!" → close na tia, óculos brilhando, ela aponta o carimbo pra câmera (pra você). "menino!" com balão de fala. **"Esquece."** → uma BÍBLIA enorme se abre na frente (luz `bri2`, páginas viram com vento) e o vento arranca as três marcas PECADO da tela, que voam como papel. Golpe principal do gancho.
- H3 "Tem coisa que ela condena e a Bíblia libera" → divisão de tela: à esquerda a tia carimbando, à direita a Bíblia com um selo verde "LIBERA". "E tem o contrário também" → o selo vira vermelho, a tia fica surpresa.
- H4 "São dez perguntas" → 10 cartões de pergunta abrem em leque na mesa (numerados, só o número aparece). "Vai contando quantas você acerta" → a ovelha (você) aparece com um bloquinho e lápis, pronta. "E a décima tá no teu celular agora" → o cartão 10 vira e se transforma num celular com tela de aposta (fichas, "BET", sem logo real) que vibra. Corte seco para a parte 2.
- APOIO: "CERVEJA. PALAVRÃO. MORAR JUNTO." / "NA CASA DA TIA: *PECADO*" / "A BÍBLIA *LIBERA* ALGUMAS" / "*10* PERGUNTAS. CONTA AÍ".

### PARTE 2 — Q1 cerveja (DEPENDE) e Q2 palavrão (PECADO)
- **Q1:** copo de cerveja na mesinha da sala; tia carimba. Palpite: ovelha hesita entre as duas plaquinhas.
- **R1** "Beber, a Bíblia não proíbe" → a marca PECADO da tia escorrega do copo. "O primeiro milagre de Jesus foi vinho, numa festa de casamento" → CENA: Bodas de Caná. Jesus (direita) aponta para 6 talhas de pedra; a água nelas fica cor de vinho com brilho; noivos e convidados festejam (bandeirolas, mesa). "Ficar bêbado, é: Efésios cinco, dezoito" → um homem cambaleando com garrafa, rosto vermelho, estrelinhas na cabeça; etiqueta "EF 5:18". "**Depende** de quem manda" ... `T_VER[1]` está em "Depende" → carimbo DEPENDE (amarelo, balança). "você, ou o copo." → piada visual: um copo gigante com bracinhos levando um homem na coleira; depois inverte: o homem segura o copo normal. Tia confusa.
- **Q2:** um martelo, um dedo, balão de palavrão "#@!%" (símbolos, nunca palavra real); tia carimba.
- **R2** "Martelo no dedo, e escapa aquele..." → a ovelha (ou um homem) martela um prego, acerta o dedo, dedo incha vermelho, balão "#@!" começa a sair e a tela CONGELA no "aquele..." (hit-stop cômico). "**É.**" = `T_VER[2]` → carimbo É PECADO. Tia: sorrisinho "eu disse", ajeita os óculos. "Efésios quatro, vinte e nove: nenhuma palavra torpe saia da sua boca" → um zíper/fecho na boca do balão, as letras "#@!" voltam pra dentro; etiqueta "EF 4:29". "Nem a do martelo." → o martelo leva uma mini marca PECADO; ovelha esconde o martelo atrás das costas.

### PARTE 3 — Q3 raiva (NÃO É) e Q4 horóscopo (PECADO)
- **Q3:** personagem com fumaça saindo das orelhas (`vapor`), rosto vermelho; tia carimba.
- **R3** "**Não.**" = `T_VER[3]` → carimbo NÃO É PECADO; a marca da tia é RISCADA. Tia boquiaberta. "Jesus virou as mesas do templo" → CENA: templo, mesas de cambistas virando em arco com moedas voando (`moedas`), pombas saindo; Jesus firme (não odioso), à direita. "Efésios quatro: irai-vos, e não pequeis" → etiqueta "EF 4:26". "A raiva não é pecado." → a fumaça vira uma nuvenzinha inofensiva. "**Dormir com ela, é.**" → CENA noturna CURTA no quarto: pessoa na cama abraçada a um monstrinho de raiva vermelho (fofo); um relógio ao lado; o monstrinho cresce enquanto ela dorme. Mini marca PECADO no monstrinho. (Cena interna, não é gancho, pode ser à noite.)
- **Q4:** jornal/celular aberto em "HORÓSCOPO" com símbolos de signos; tia carimba.
- **R4** "**É.**" = `T_VER[4]` → carimbo É PECADO; tia "eu disse" orgulhosa. "Deuteronômio dezoito proíbe consultar adivinho e agoureiro" → tenda de adivinho com bola de cristal; uma placa "PROIBIDO" em pergaminho cai na frente; etiqueta "DT 18:10". "E Isaías zomba de quem olha as estrelas pra prever o futuro" → astrólogos com lunetas olhando estrelas; as estrelas se reorganizam formando uma risada "HA HA"; etiqueta "IS 47:13". "Teu futuro não tá no signo." → os signos caem do céu como papel, e no lugar aparece a Bíblia aberta com luz (a mão de Deus, só luz).

### PARTE 4 — Q5 remédio (NÃO É), Jesus fala. Termina exatamente em `T_CTA` (o CTA é do Opus).
- **Q5:** caixinha de remédio com cartela na mesinha; tia carimba E põe a Bíblia em cima, como quem diz "ora que passa".
- **R5** "**Não.**" = `T_VER[5]` → carimbo NÃO É PECADO; a marca da tia CAI da caixinha. "Jesus disse:" → corte para Jesus (direita) num lugar com pessoas doentes (muleta, faixa na cabeça).
- **J1** (voz de Jesus, `boca(a,"J1")`): "Não são os sãos que precisam de médico, mas os doentes." → Jesus fala com carinho para um doente sentado, mão no ombro. Plano mais longo, emocional, sem golpe.
- **R5b** "E Lucas, o do evangelho, era médico" → Lucas (Pessoa2) escrevendo um pergaminho, maleta de médico ao lado, etiqueta "CL 4:14". "Remédio não compete com Deus." → a caixinha de remédio e a Bíblia lado a lado na mesa, um brilho suave entre os dois; a tia olha, pensa, guarda o carimbo no bolso. Termine em plano calmo (o CTA entra).

### PARTE 5 — P2 re-gancho, Q6 morar junto (PECADO) e Q7 dúvida (NÃO É)
- **P2** "Agora, a que mais divide a igreja." → uma igreja (fachada) RACHA ao meio, com um lado gritando "PECADO!" e o outro "NÃO É!" (balões), tremor. Re-gancho forte.
- **Q6:** casal jovem (Pessoa2, sem aliança) carregando caixas de mudança pra um apê; tia aparece na janela e carimba a caixa.
- **R6** "**É.**" = `T_VER[6]` → carimbo É PECADO. "Hebreus treze, quatro: o casamento seja honrado, e o leito sem mácula" → etiqueta "HB 13:4"; a caixa da mudança se transforma numa caixinha de aliança. "Deus não é contra o amor de vocês" → o casal se olha, coração. Tom CARINHOSO, nada de vergonha ou humilhação. "Ele quer esse amor com aliança." → as alianças brilham nos dedos, Jesus (direita) abençoa de leve com a mão. A tia enxuga uma lágrima.
- **Q7:** a ovelha olhando pro céu com um "?" enorme na cabeça; tia carimba o "?".
- **R7** "**Não.**" = `T_VER[7]` → carimbo NÃO É PECADO; o "?" sacode e a marca cai. "Um pai disse a Jesus: eu creio, ajuda a minha falta de fé" → CENA: pai ajoelhado diante de Jesus (direita), mão no peito; etiqueta "MC 9:24". "E Jesus curou o filho dele." → o menino se levanta, corre e abraça o pai; luz `bri2`. O "?" da ovelha vira um coraçãozinho.

### PARTE 6 — Q8 faltar no culto (DEPENDE) e Q9 dívida (DEPENDE)
- **Q8:** uma cadeira vazia no culto com plaquinha "RESERVADO"; tia carimba a cadeira.
- **R8** "**Depende.**" = `T_VER[8]` → carimbo DEPENDE; tia confusa. "Hebreus dez: não deixemos de congregar, como é costume de alguns" → igreja cheia, uma cadeira vazia; etiqueta "HB 10:25". "Um domingo de gripe, não." → ovelha na cama com termômetro, cachecol, espirrando; selo verde "OK". "Virar costume, sim." → calendário virando folhas rápido, todo domingo marcado com X, a cadeira junta poeira e teia; mini marca PECADO.
- **Q9:** um boleto/conta comprida tipo rolo de papel; tia carimba.
- **R9** "**Depende.**" = `T_VER[9]` → carimbo DEPENDE. "Romanos treze: não fiquem devendo nada a ninguém, a não ser amor" → etiqueta "RM 13:8"; o boleto se transforma num coração. "E o Salmo trinta e sete chama de ímpio quem pega emprestado e não paga" → um personagem pega moedas e sai correndo de fininho pela porta; etiqueta "SL 37:21". "Parcela, não." → carnê com parcelas sendo marcadas ✓, selo verde. "Calote, sim." → o caloteiro escorrega na casca de banana na saída e ganha mini marca PECADO.

### PARTE 7 — Objeção, Q10 bet (PECADO), final e loop
- **O1** "Tá, mas e quando a Bíblia nem fala do assunto?" → a ovelha folheia a Bíblia freneticamente (páginas voando, `pagina`), procurando.
- **Q10** "Dez. A que tá no teu celular: apostar na bet é pecado?" → o celular de aposta do gancho volta (mesmo desenho da parte 1: copie localmente), vibrando, fichas saltando. Tia carimba o celular.
- **R10** "A palavra bet não tá na Bíblia" → lupa sobre a página: "BET" não encontrado (X vermelho). "Mas Paulo escreveu: tudo me é permitido, mas eu não vou me deixar dominar por nada" → Paulo (Pessoa2) escrevendo; etiqueta "1CO 6:12". "Se você não consegue parar, já te dominou." → fios de marionete saem do celular e prendem as mãos do apostador (ou da ovelha); ele tenta largar e não consegue. "**É pecado.**" = `T_VER[10]` → carimbo É PECADO, os fios são cortados (`snip`). Golpe principal da parte.
- **F1** "E Jesus resumiu a lista toda em duas frases:" → os 10 cartões voam juntos e se empilham; Jesus (direita) entra com luz.
- **J2** (voz de Jesus, `boca(a,"J2")`): "Ame a Deus de todo o coração. E ame o próximo como a si mesmo." → dois cartões grandes e dourados aparecem um após o outro: "AME A DEUS" e "AME O PRÓXIMO" (etiqueta "MT 22:37-39"). Na 2ª frase, Jesus abraça a tia e a ovelha juntas. Plano calmo e bonito.
- **F2** "Quantas você acertou? Comenta o número." → placar grande "?/10" pulsando no centro, ovelha com o bloquinho. "E manda esse vídeo pra tua tia" → a tia recebe no celular dela (notificação, `notificacao`), olha, e "que acha que tudo é pecado" → ela levanta o carimbo e BATE PECADO no próprio celular. O último quadro deve ENCAIXAR no quadro 0 (sala da tia, tia com carimbo erguido) para o loop.

## Regras de imagem (o dono cobra)
1. **Nunca parado:** em todo plano há algo acontecendo; piscar e respirar sempre. Nenhum trecho de 1,5 s sem movimento visível.
2. **Ritmo:** plano médio de 2,3–2,8 s (parte 1: ~2 s). Frase com mais de 4 s pede 2 acontecimentos. Mais longo só em J1/J2.
3. **Tremor e hit-stop só no veredito** (e no "Esquece" do gancho, no racha da igreja e nos fios cortados). Fora disso, nada de tremer.
4. **Interação:** em cada pergunta, a tia e a ovelha (ou dois personagens) reagem um ao outro pelo menos uma vez.
5. **Atuação:** a expressão muda 2–4 quadros ANTES da palavra; reação segurada ≥ 0,6 s.
6. **Eixo:** Jesus SEMPRE à DIREITA; ovelha e pessoas à esquerda. Jesus nunca bravo: calmo, firme, carinhoso (mesmo nas mesas do templo, firme sem ódio).
7. **Texto:** só palavra-chave e referência (ex.: "EF 5:18") na tela, nunca a frase inteira. Use `ET(...)` para etiquetas no topo (ele desvia do HUD). Fonte `FONTE.titulo`.
8. **Áreas reservadas:** durante as perguntas (`noItem(t)`) o canto superior esquerdo (x < 860, y < 300) é do letreiro + placar; a faixa y 950–1030 é da faixa de apoio e do HUD "E AÍ?" (no palpite os botões ficam em y≈990). `CartaoPergunta` no canto superior direito.
9. **Estilo v2:** traço #3b2416, cor chapada, `filter="url(#t2)"` em todo grupo desenhado ao vivo; brilho com `filter="url(#bri2)"`; sem gradiente gritante; nada de logo real de bet ou marca de cerveja; palavrão só com símbolos.
10. **Desempenho:** cada quadro renderiza em menos de 3 s. Evite `filter` em centenas de elementos.

## Faixa de apoio (`APOIO_N`)
Frase-chave curta (≤ 38 caracteres), MAIÚSCULAS, palavra principal entre `*asteriscos*`; `t` = palavra − 0,1; cubra o trecho sem buracos > 3 s. NÃO precisa cobrir a janela de palpite (o HUD esconde a faixa ali).

## Som (`SFX_N`)
Nomes que existem em `video/episodios/22-oferta-que-deus-recusa/audio/sfx/*.mp3` (sem `.mp3`), ex.: `carimbo`, `carimbo_forte` (veredito), `whoosh`, `pop`, `tum`, `ding`, `notificacao`, `martelo`, `moedas`, `pagina`, `livro_abre`, `slam`, `vapor_raiva`, `snip`, `risadinha`, `tilintar`, `escorrega`, `coral_brilho`, `luz`, `abraco`, `tic_tac`, `rasgo`, `boing`, `sino`. `forca` 0–1 (padrão 0,6; veredito 1). No geral, baixo e discreto. Veredito: `carimbo_forte` em `T_VER[n]`.

## Verificação (obrigatória antes de relatar)
1. `cd video && npx tsc --noEmit -p .` sem erro nos seus arquivos.
2. Folha de contato, em lotes de no máximo ~12 quadros (outros agentes renderizam junto):
   - `node tools/stills.mjs Pecado23Mudo /tmp/claude-0/s/806760049319/scratchpad/ep23/pN/q <quadros,separados,por,vírgula> 0.5`
   - `python3 tools/folha.py /tmp/claude-0/s/806760049319/scratchpad/ep23/pN q <mesmos quadros> /tmp/claude-0/s/806760049319/scratchpad/ep23/pN/folha.jpg` (se a assinatura for outra, leia o arquivo).
   - Quadros = 30 × segundos: 1 por plano + antes/golpe/depois de cada veredito.
   - **Olhe as imagens** (Read) e corrija até passar: texto legível? algo atrás do HUD/placar/faixa? mãos e objetos aparecem? quadro vazio? Jesus à direita?
3. Teste de movimento: `node tools/render.mjs Pecado23Mudo /tmp/claude-0/s/806760049319/scratchpad/ep23/pN/mov.mp4 <quadro_ini> <quadro_fim>` (~20 s representativos) e `python3 /tmp/claude-0/s/806760049319/scratchpad/viz/bin/medir.py <mp4> pN 0 1`. Meta: `total.parado` ≤ 8 e `total.mov` ≥ 8.

## Relatório final (curto, em português)
Lista de planos (início em s + o que mostra), instantes dos vereditos, `SFX_N` resumido, resultado do teste de movimento, pedidos de mudança em arquivo compartilhado, caminho da folha de contato final.

## Tempos atuais (s) — use sempre `w()`; estes números são só orientação
H1 0,00 · H2 5,25 · H3 10,58 · H4 15,26 · Q1 22,20 · R1 26,11 · Q2 39,83 · R2 43,38 · Q3 54,05 · R3 58,17 · Q4 69,72 · R4 75,08 · Q5 86,68 · R5 91,54 · J1 93,30 · R5b 97,31 · **P1 102,87 (CTA do Opus)** · P2 110,02 · Q6 113,00 · R6 117,93 · Q7 129,62 · R7 133,74 · Q8 142,16 · R8 146,13 · Q9 156,52 · R9 160,28 · O1 174,35 · Q10 178,28 · R10 184,07 · F1 196,60 · J2 199,82 · F2 205,22 · fim 211,67.
