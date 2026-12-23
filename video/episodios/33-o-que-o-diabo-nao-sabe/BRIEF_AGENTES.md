# Brief dos agentes de cena — Ep. 33 "4 coisas que o diabo NÃO sabe sobre você"

Código: `/home/user/biblia-contada-videos/video/src/episodios/33-o-que-o-diabo-nao-sabe/`. Composição `Diabo33Mudo` (1920x1080, 30 fps, 3:59). **Vídeo produzido SEM voz por enquanto**: os tempos das palavras são estimados e a voz real entra depois, por isso TODO corte e golpe precisa ser preso às palavras (`w("BLOCO","palavra",n)`), nunca a segundos fixos. Tempos: `episodios/33-o-que-o-diabo-nao-sabe/PALAVRAS.txt`. NÃO gere áudio, não mude o roteiro.

## Tom (o dono cobra)
- **TUDO DE DIA, claro, colorido. NADA assustador.** O diabo é o `Diabo26` (Diabinho fofo, atrapalhado, de braço de macarrão): quer saber tudo e nunca consegue. Ele é a PIADA, nunca a ameaça. Sem sangue, sem fogo caindo, sem gente machucada.
- Humor visual nos itens 1 a 3; o item 4 é ternura (a ovelha perdida é a MASCOTE do canal: capricha, é o momento de emoção do vídeo).
- Fio condutor: a `Ficha33` do Diabinho sobre você, sempre cheia de "?". Ela pode voltar 1 vez por item, sempre de um jeito novo.
- **A ovelhinha aparece em TODO plano**, fazendo algo com sentido. É a marca do canal.
- Muito caprichado: cenário completo em camadas, objetos com detalhe, ação clara, reação dos personagens.

## Leia antes (nesta ordem, sem ler o resto do projeto)
1. `planos1.tsx` deste episódio (gancho pronto) e `src/episodios/32-o-que-jesus-ta-fazendo-agora/planos6.tsx`: molde de qualidade, código e ritmo.
2. `comum.tsx` (`w`, `wf`, `suave`, `salta`, `lerp`, `k01`, `pulso`, `boca`, `V`, `Ov`, `Ps`, `push`, `ET`, `INI`, `D`) e `kit33.tsx` (elenco para `<Ps {...X}>`: `SALOMAO33`, `REI33`, `MAGOS33[0..2]`, `DANIEL33`, `JO33` (rico), `JOPOBRE33` (sem nada), `GIDEAO33`, `ANJO33`, `VIZ33[0..3]`, `IDOSA32`, `MAE30`, `FILHO30`, `JESUS2`; componentes `Rafa`, `Bia`, `Tio`; `Diabo26` (expr: ri, bravo, grita, susto, tonto, esforco, sonso, medo); cenários `Babilonia33`, `Lagar33`, `Sala33`, `Campo27`, `Ceu32`, `CasaEstrada30`, `Terra29`; peças `Ficha33`, `Pensa33` (nuvem com cortina e cadeado), `Cadeado33`, `Rebanho33`/`Ovelhinha33`, `Jarro33`, `Trombeta33`, `Feixe33`, `Placar30`, `PortaRetrato30`, `Coracao32`, `MaoDeus30`+`LuzMao30`, `Trono32`, `PortaCeu`, `ChaoNuvem`, `Mesa`, `Sofa29`; texto `Placa`, `Balao`, `Folha26`, `Ref26`; `Lupa26`, `FundoRaios`, `Raios27`). Kit desenhado: `/tmp/claude-0/s/806760049319/scratchpad/ep27/kit33.jpg`; gancho: `n33p1.jpg` na mesma pasta.
3. `.claude/skills/estilo-mascote/SKILL.md`, `src/estilo/dinamica.tsx` e `../04-como-vai-ser-o-ceu/kit` (`Brilhos`, `Impacto`, `Poeira`, `camEntre`).
4. Peça pronta de outro episódio: `grep -rn "export const Nome" src/episodios src/estilo` antes de desenhar do zero.

`Balao` é `<Balao x y w h tam ponta={[px,py]} txt={["LINHA 1","LINHA 2"]} />` (txt é lista; não existe px/py).
`expr` da ovelha SÓ pode ser: feliz, ri, triste, chora, surpresa, reza, firme, fala, doce, medo. Da pessoa: calmo, sorri, triste, chora, fala, clama, olhos-fechados, espanto, firme. 

## Seus arquivos (só estes)
`planosN.tsx` (substitui o provisório) e, se quiser, `elencoN.tsx`. Exporte `PLANOS_N: Plano[]`, `APOIO_N: Ap[]`, `SFX_N: Sfx[]`. O 1º plano começa em `INI.xx` da sua parte com `virada: true`. NÃO edite arquivos compartilhados nem de outra parte; NÃO faça commit; não apague nada.

## Regras de imagem
1. Plano médio 2,3–2,8 s; cortes nas palavras (`D(w(...) - 0.06)`). Frase longa = 2 planos ou 2 acontecimentos. Nenhum trecho de 1,5 s sem movimento visível. Câmera com push leve (1.0→1.06); tremor só no golpe principal (no máx. 1 por parte).
2. Personagens GRANDES (o vídeo é visto pequeno no celular): close ou plano médio, escala ≥ 2 para quem importa. Um foco por plano. Texto só palavra-chave, com `Placa`, `Balao`, `Folha26`, `Ref26` ou `ET`: tamanho mínimo 60. UM texto por vez. Largura na fonte título ≈ nº de letras × tam × 0,5; a `Placa`/`Balao` precisa caber isso + 100 (erro mais comum: letra passando da borda).
3. **Áreas reservadas:** nos itens, o canto superior esquerdo (x < 900, y < 250) é do letreiro + bolinhas. A faixa y 940–1040, x 480–1440 é da faixa de apoio (`APOIO_N`). Nada importante atrás delas. Nada cobrindo rosto (nem balão, nem ponta de balão).
4. Jesus SEMPRE à direita da tela (`<Ps {...JESUS2}>` de `../../estilo/v2/pessoa2`); ovelha e pessoas à esquerda. Mão da ovelha alcança 132 do ombro; objeto segurado ENCOSTA na mão (confira na folha).
5. Traço `#3b2416` ~4,5; cor chapada; `filter="url(#t2)"` no grupo dos desenhos; brilho com `filter="url(#bri2)"`. `clipPath id` único com prefixo da sua parte, `id` único por personagem.
6. `APOIO_N`: frase-chave ≤ 34 letras, MAIÚSCULAS, destaque entre `*`; `t` = palavra − 0,05; cobrir a parte sem repetir o texto que já está grande na cena.
7. `SFX_N`: baixos (`forca` 0,3–0,6), no golpe certo. Nomes: whoosh, pop, tum, ding, pagina, livro_abre, marca_texto, carimbo, coral_brilho, luz, luz_passa, tilintar, passaros, vento_seco, gota, pano, porta, risadinha, boing, abraco, coracao, sino, sinos_alegria, papel_arranca, baque, cadeado, caneta, impacto_luz, multidao, poeira, mastigar.
8. Cada quadro renderiza em < 3 s: sem `filter` em centenas de elementos.
9. Matemática de pose: `Pessoa2` e `Ovelha2` têm pés em (0,0); altura 372 e 300. Com `s=3`, o rosto da pessoa fica ~900 px acima dos pés. Personagem cortado na cintura pela borda de baixo é bom (plano médio), cabeça cortada em cima NÃO.

## Verificação (rápida e obrigatória)
- NÃO rode `tsc` (trava a máquina). Confira a sintaxe com `npx esbuild src/episodios/33-o-que-o-diabo-nao-sabe/planosN.tsx --log-level=error > /dev/null`; tipos eu confiro no fim. Rode UMA folha por vez.
- Folha de quadros (rode da pasta `video/`): `ENTRY=src/entradas/ep33.tsx COMP=Diabo33Mudo bash /tmp/claude-0/s/806760049319/scratchpad/ep27/folha.sh n33pN <q1,q2,...> 0.35` (≤ 14 quadros por vez; quadro = 30 × segundos; 1 no meio de cada plano + 1 no golpe) → abra `/tmp/claude-0/s/806760049319/scratchpad/ep27/n33pN.jpg` com Read e **olhe de verdade**: texto cortado, sobreposição, vazio, mão solta, personagem flutuando, rosto coberto, ovelha faltando. Corrija. No máximo 4 rodadas. Não renderize mp4.
- Relatório final em ≤ 8 linhas: planos (início + o que mostra), o que ficou fraco e o caminho da folha.

## Direção por parte
### PARTE 2 — item 1, SEU PENSAMENTO (INI.i1 → INI.cta; blocos I1 a I1f, ~44 s) · `planos2.tsx`
- **I1**: close: o Diabinho encosta um copo na testa do `Rafa` tentando ouvir o pensamento; a nuvem `Pensa33` trancada em cima. A ovelha ri.
- **I1b**: `SALOMAO33` de joelhos/mãos abertas no templo claro (use fundo claro com colunas); `Ref26` "1 REIS 8:39"; "Só ele": luz vindo de cima ilumina um `Coracao32` no peito de cada pessoa (Bia, Rafa, idosa); "O diabo, não": o Diabinho com a lupa vê só um `Cadeado33`.
- **I1c**: `Babilonia33`: `REI33` acorda/pula da cadeira com nuvem "???"; `MAGOS33` entram em fila com chapéu/rolinho, cheios de pose.
- **I1c2**: close do rei falando (`boca(a,"I1c2")`), `Balao` "O QUE EU *SONHEI?*" (a boca é da narração, tudo bem); dedo apontado.
- **I1d**: GOLPE de silêncio: os 3 magos congelados, suando, um olha pro outro; cada palavra (Mago / adivinho / encantador) um close ou um passo pra trás de cada um; a ovelha com placar "0 x 3" ou grilo; `Ref26` "DANIEL 2"; "ninguém consegue": os três levantam os ombros juntos.
- **I1e**: `DANIEL33` de joelhos perto da janela com sol, mãos juntas; luz; a nuvem dele se abre e mostra a estátua do sonho (cabeça de ouro, peito de prata, barriga de bronze, pernas de ferro: desenhe bonita). `Placa` "O SONHO *INTEIRO*".
- **I1f**: "ver o que você faz, e chutar o resto": o Diabinho com binóculo e `Ficha33` anotando errado (humor: ele escreve "TRISTE?" e risca); "oração calado, só na mente": `Bia` no ônibus/na fila/pia da cozinha, olhos fechados, sem falar, a nuvem trancada pra ele; "Só Deus ouviu": a nuvem vira luz subindo, segurar. Terno.
### PARTE 4 — item 2, SUA RESPOSTA (INI.i2 → INI.i3; blocos I2 a I2g, ~43 s) · `planos4.tsx`
- **I2**: o Diabinho numa mesa de "adivinho" com bola de cristal/cartas de aposta, tentando prever; a ovelha embaralha tudo.
- **I2b**: `JO33` rico no meio das coisas dele (camelos `Camelo28` de `src/episodios/28-presepio-que-nao-esta-na-biblia`, ovelhas `Rebanho33`, casa boa); o Diabinho cochichando pro alto (luz do céu à direita, sem desenhar Deus): `Balao` "TIRA *TUDO* DELE"; `Ref26` "JÓ 1:11".
- **I2c**: o Diabinho todo confiante, põe fichas de aposta na mesa: plaquinha "VAI *XINGAR*"; relaxa com os pés pra cima.
- **I2d**: as coisas do Jó somem uma a uma (somem como recorte de papel que cai: camelo, rebanho, casa; nada violento); ele cai de joelhos (`JOPOBRE33`), chora; a ovelha encosta nele. SEM morte, sem ferida.
- **I2e**: close do rosto dele, lágrima, olhar pra cima, luz; `Balao` grande "BENDITO SEJA O *NOME DO SENHOR*". Segurar. `Ref26` "JÓ 1:21".
- **I2f**: GOLPE "Errou": o Diabinho de queixo caído, fichas voando, a ovelha vira a plaquinha: "*ERROU*"; "tentou de novo": segunda ficha; Jó enrolado num cobertor, com um termômetro/compressa (doente, sem ferida), sereno; `Placar30` e="JÓ" d="DIABO" ne="2" nd="0": "ERROU *2 VEZES*".
- **I2g**: hoje: "já viu você cair": o Diabinho folheia um álbum/`Ficha33` com "VAI DESISTIR" já escrito a caneta; "acorda sem força": `Rafa` ou `Tio` sentado na beira da cama de manhã clara, ombros caídos; "mesmo assim fala com Deus": junta as mãos, luz enche o quarto; "perde a aposta": a ficha rasga na mão do Diabinho / as fichas dele escorregam pra fora.
### PARTE 5 — item 3, QUEM VOCÊ VAI SER (INI.i3 → INI.i4; blocos I3 a I3g, ~50 s) · `planos5.tsx`
- **I3**: o Diabinho olha pra um casulo/semente num vaso com "?"; dentro (raio-x) tem uma árvore/borboleta linda. Ou `PortaRetrato30` coberto. Escolha o mais claro pra quem vê pequeno.
- **I3b**: `GIDEAO33` dentro do `Lagar33` (só a cabeça e os ombros de fora), batendo trigo (`Feixe33`) e espiando; palha voando; a ovelha de vigia com binóculo de galho; `ANJO33` aparece à direita sentado na borda, sorrindo: `Balao` "HOMEM *VALENTE!*".
- **I3c**: Gideão olha pra trás procurando com quem o anjo fala; aponta pra si; "a mais fraca": a família dele pequenininha; "o menor da casa": a régua de altura na parede, ele o menor (humor). `Ref26` "JUÍZES 6:12".
- **I3d**: PLANO-CHAVE: a sombra/reflexo dele no muro (ou a luz do anjo projeta) mostra o Gideão de amanhã: em pé, capa, trombeta. `Placa` "DE *HOJE*" × "DE *AMANHÃ*" (uma de cada vez).
- **I3e**: contador despencando 32.000 → 300 (`Placa`), soldadinhos saindo de cena em fila com a ovelha dando tchau; depois a linha dos 300 no alto do morro, DE DIA (a história é de madrugada: faça amanhecer claro, céu dourado), `Trombeta33` + `Jarro33` `quebra` 0→1 (GOLPE), chamas, inimigos correndo pequenininhos e longe largando as coisas.
- **I3f**: `Folha26` "ISAÍAS 46:10"/"O *FINAL* ANTES DO COMEÇO": uma régua de tempo/livro aberto na última página por uma `MaoDeus30`; "foto antiga": o Diabinho mostra uma foto velha amassada sua (`Rafa` triste, preto e branco) e o `Rafa` de hoje está do lado, bem diferente.
- **I3g**: "te chamar pelo seu erro": o Diabinho cola crachás na `Bia` ("ERRO"); os crachás caem; "nome novo": Jesus à direita entrega um crachá/pedrinha branca dourada, luz nela. Terno. Segurar.
### PARTE 6 — item 4, SER PERDOADO (INI.i4 → INI.final; blocos I4 a I4h com J1, ~51 s) · `planos6.tsx`
Golpe emocional: ritmo mais calmo (planos de até 3,5 s), rostos grandes, luz quente. A OVELHA PERDIDA É A MASCOTE.
- **I4/I4b**: um presente brilhante escrito "PERDÃO"; o Diabinho chacoalha, cheira, não entende; `Bia` abre e a luz sai.
- **I4c**: "não teve cruz pra eles": cruz vazia clara no morro com sol (`Cruz31` de `../31-os-livros-que-deus-tem/kit31`), o Diabinho longe, do outro lado de uma cerca, olhando; "Foi gente": corta: gente de todo tipo (`VIZ33`, `Rafa`, `Tio`, `IDOSA32`) chegando perto da cruz, Jesus à direita abraçando. `Ref26` "HB 2:16".
- **I4d**: 3 `ANJO33` debruçados na beira da nuvem, um por cima do outro, curiosos, olhando pra baixo; a ovelha acena de baixo. Fofo. `Ref26` "1 PE 1:12".
- **I4e**: Jesus como pastor (com cajado) no `Campo27` com o `Rebanho33`, contando nos dedos; "uma se perdeu": o contador "100" vira "*99*"; corta pra mascote sozinha, pequena, longe, no meio do mato alto, triste, com um galho preso no pano (é DIA).
- **I4f**: ele larga tudo e sai andando rápido (as 99 ficam olhando); procura: afasta moita, sobe pedra, chama com a mão na boca; "achar": GOLPE suave: ele se abaixa, a mascote levanta o rosto; "não deu bronca": ela se encolhe esperando bronca, e ele só sorri e tira o galho; "Botou no ombro": PLANO MAIS BONITO DO VÍDEO: a mascote nos ombros dele, bracinhos em volta do pescoço/cabeça, olhos fechados, sol atrás. Segurar. Sem isso não tem vídeo: use as rodadas de folha aqui.
- **I4g**: chegam na vila: `VIZ33` com bandeirinhas, mesa com pão e bolo, a mascote de coroa de flor no colo/ombro dele.
- **J1**: close de Jesus falando (`boca(a,"J1")`), mascote no ombro dele; anjos em festa no céu claro atrás; `Ref26` "LUCAS 15:7".
- **I4h**: o Diabinho com uma lista comprida (rolo de papel no chão) contando "1, 2, 3…"; "depois do me perdoa": uma borracha/água de luz passa e a lista fica em branco; ele vira o papel, procura, nada. A ovelha dá tchau.
### PARTE 7 — final (INI.final → fim; blocos F1, F2, ~17 s) · `planos7.tsx`
- **F1**: 4 imagens rápidas, uma por frase (cada uma com imagem NOVA, não repita plano): nuvem trancada com luz subindo; a mão da pessoa virando a placa "AINDA CREIO"; o porta-retrato novo de você sorrindo; mascote no ombro de Jesus/festa. Coloque a `Ficha33` do Diabinho com 4 "?" fechando a sequência (ele joga a ficha pra cima).
- **F2**: "quem acha que não tem mais jeito": `Rafa` olha o celular com o contato de um amigo; digita "ELE NÃO SABE O SEU *FINAL*", envia, risquinhos azuis; e nos últimos ~0,6 s o Diabinho levanta a lupa e a tela emenda com o quadro 0 (`import { cena1 } from "./planos1"`; anime até ficar idêntico a `cena1(0)`), porque o vídeo reinicia em loop. O último quadro tem que ser quase igual ao primeiro.
