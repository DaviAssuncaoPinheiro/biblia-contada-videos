# Prompt estruturado: Ep. 7, "Como vai ser o Juízo Final"

O prompt segue o formato **conceito → batidas → regras → tokens → rig → VFX → renderer → checks**.
Quem executa é a skill `biblia-contada`. A narração já está gerada: 312 s (5:12), 43 blocos, conferida no Scribe.

## 1. Conceito
- **Promessa cumprida:** o ep. 6 terminou com "o próximo é: Juízo Final".
  - Este episódio termina **sem chamada de próximo**: o fim é compartilhar + comentar.
- **Tese:** a Bíblia mostra o Juízo em 5 cenas. Todo mundo comparece, e o Juiz é quem tem as cicatrizes. Quem está em Cristo "não entra em juízo" (Jo 5:24), porque a dívida foi pregada na cruz (Cl 2:14).
- **Retenção nos primeiros 40 s:**
  - **0 s:** texto na tela no quadro 0 ("SEU SEGREDO"). A frase de Lc 12:3 é a mais pessoal possível.
  - **3 s:** o arauto no telhado anuncia e os balões de segredo voam (QuadroImpacto e tremor).
  - **8–19 s:** dois contrastes de Mt 7:22-23 e Mt 25:34-35: quem fez milagre e ouviu "nunca te conheci", e quem "não fez nada" e ouviu "vem, bendito".
  - **19 s (loop aberto):** "tem um grupo que nem entra nesse julgamento. Fica até o final". O loop fecha em R1 (3:56).
  - **29 s:** o trono aparece com o carimbo "JUÍZO FINAL".
  - **36 s:** micro-loop "e a quarta é a que mais pega gente de surpresa".
- **Compartilhamento:**
  - **S1 (1:43), logo depois de Hb 4:15:** "Se você conhece alguém que acha que ninguém entende a dor dele, manda esse vídeo pra essa pessoa agora". É um motivo emocional concreto, e a ovelha manda o aviãozinho.
  - **F2 (fim):** "manda pra alguém que você quer ver do lado direito naquele dia".
- **Comentário:**
  - M1, depois da separação: "escreve: sou ovelha". É fácil e identitário.
  - Fim: "comenta amém, se o seu nome tá no livro da vida".
- **Sem reaproveitar o ep. 4:** os 12 fundos e os objetos são novos e tirados do texto bíblico. Não tem martelo, ampulheta, megafone, calendário nem Morte de foice.

## 2. Base bíblica de cada cena (fundos e objetos)

| Cena | Texto | Como aparece |
|---|---|---|
| Telhados à noite | Lc 12:3; Dt 22:8 (telhado plano com parapeito) | Jerusalém à noite, com um arauto no telhado |
| Monte com o mar da Galileia | Mt 5–7; Mt 24:3,36 | Jesus ensinando, "o dia e a hora ninguém sabe" |
| Fila diante do trono | Hb 9:27; Ap 20:11-13 | trono branco; terra e céu fogem; o mar entrega os mortos |
| Rei e mendigo | Ap 20:12 ("grandes e pequenos") | na mesma fila |
| Juiz com cicatriz | Jo 5:22; Hb 1:8 (cetro) | mão marcada; o cetro passa ao Filho |
| Pretório e Gólgota | Jo 19:13; Lc 23:33,44 | Jesus julgado injustamente, pregado |
| Consolo | Hb 4:15 | Jesus consola a ovelha que chora |
| Os livros | Ap 20:12; Ec 12:14; Mt 12:36 | caixa ESCONDIDO, palavras à toa, mensagem apagada |
| Ovelhas e bodes | Mt 25:31-46 | o pastor separa: ovelhas à direita dele (esquerda da tela) |
| "Não fizemos?" | Mt 7:21-23 | a porta de madeira se fecha (Mt 25:10) |
| Lago de fogo | Ap 20:10,14 | o diabo e a morte (um sepulcro) são jogados |
| Nova terra | Ap 21:1-4 | a mão de luz enxuga a lágrima; morte, choro e dor riscados |
| O grupo que nem entra | Jo 5:24 | tela dividida MORTE / VIDA; a ovelha pula para a vida |
| Dívida pregada | Cl 2:14; Jo 19:30 | escrito de dívida pregado na cruz; "PAGO" |
| Sem condenação | Rm 8:1 | o papel CONDENAÇÃO rasga |
| Livro da Vida | Ap 21:27 | o nome "VOCÊ" em ouro; MÉRITO riscado, GRAÇA |

## 3. Batidas (59 planos; âncora = palavra da narração)
Os blocos e planos estão em `video/src/episodios/07-juizo-final/planos1-4.tsx`. Cada plano está comentado com a fala e a ação.

| Trecho | Planos | Momento forte |
|---|---|---|
| Gancho (0–40 s) | 1–9 | 2,9 s anunciado (QuadroImpacto) · 12,6 s porta "nunca" · 28,9 s carimbo JUÍZO FINAL |
| Cena 1 (0:40) | 10–17 | terra e céu fogem; o mar entrega |
| Cena 2 (1:16) | 18–23b | pregos com hit-stop; S1 compartilhar |
| Cena 3 (1:50) | 24–31 | o livro abre com impacto; "apagou" |
| Cena 4 (2:28) | 32–42 | portas se fecham em "Afastem-se" (hit-stop); M1 "sou ovelha" |
| Cena 5 (3:33) | 43–47 | GOLPE_LAGO; "A MORTE VAI MORRER" |
| Revelação (3:56) | 48–56 | "NÃO ENTRA EM JUÍZO"; GOLPE_PAGO (o pico) |
| Final (4:53) | 57–58 | recapitulação com vistos; AMÉM até o último quadro |

## 4. Regras
- Seguir `claude/dinamica.md`.
- Câmera sempre em push. Virada de página em cada cena.
- Texto de apoio do 1º ao último segundo (≤ 38 caracteres, palavra-chave em vermelho).
- Letreiro e rastreador "5 cenas do Juízo Final" de I1a a R1, menos em S1 e M1.
- Nada importante na faixa y 950–1030.
- Os textos ET não repetem a faixa colados nela: ficam no topo ou na lateral.
- A ovelha é sempre a do canal (roupa de pastor, lenço na cabeça). Jesus Juiz aparece com as marcas nas mãos.
- Honestidade: a data do Juízo não é afirmada (Mt 24:36).

## 5. Tokens
- `COR` e `FONTE` de `tintaPapel.tsx`.
- Ouro do Juízo e do Livro da Vida: `COR.ouro`.
- Lago: laranja e preto.
- Trono branco: papel claro com raios.

## 6. Rig novo
- `Bode`: expressões sonso, confuso, susto, bravo e tédio.
- `TerraFoge` e `NuvemFoge`.
- `LivroGrande` e `LivroFechado`.
- `Divida`: lista riscável.
- `Lagrima` e `Labaredas`.
- `Cetro`.
- Presets de pessoa: `REI`, `MENDIGO`, `RICO`, `JOVEM`, `JESUS_JUIZ`.
- Ícones (`fx.tsx`): `PopIn`, `Visto`, `Placa`, `Coracao`, `Grade`, `PaoIc`, `Silhueta`.

## 7. Renderer
- Remotion 4, 1920x1080, 30 fps.
- Fundos em PNG (`Fundos7` → `public/ep7/fundos`).
- Composições `Juizo` e `JuizoMudo`, renderizadas em pedaços de 290 quadros, 4 em paralelo.
- Capas: `CapaJuizo` e `CapaJuizoVertical`.
- Mix: `som.json` com 201 batidas sincronizadas e 7 camas → `tools/mix.py` (−14 LUFS).

## 8. Checks
1. `tsc` limpo.
2. Âncoras em ordem crescente. Palavra repetida usa índice: "e" ≠ "é" depois da normalização.
3. Folha de contato: 1 quadro por plano + os primeiros 40 s a cada 1,5 s.
4. Textos fora da faixa, legíveis no escuro (telhados, mar, lago, Gólgota), e o rosto da ovelha sem nada cobrindo.
5. Áudio a −14 LUFS. Quadros = duração × 30. Versões leves: 1080p crf 28 e 720p.
