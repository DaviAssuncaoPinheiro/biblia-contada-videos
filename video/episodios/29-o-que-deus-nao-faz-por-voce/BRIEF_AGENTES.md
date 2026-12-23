# Brief dos agentes de cena — Ep. 29 "4 coisas que Deus NÃO vai fazer por você"

Código: `/home/user/biblia-contada-videos/video/src/episodios/29-o-que-deus-nao-faz-por-voce/`. Composição `Nao29Mudo` (1920x1080, 30 fps, 4:04). **O vídeo é produzido SEM voz por enquanto**: os tempos das palavras são estimados e a voz real entra depois, por isso TODO corte e golpe precisa ser preso às palavras (`w("BLOCO","palavra",n)`), nunca a segundos fixos. Tempo de cada palavra: `episodios/29-o-que-deus-nao-faz-por-voce/PALAVRAS.txt`. NÃO gere áudio, não mude o roteiro.

## Tom (o dono cobra)
- **TUDO DE DIA, claro, colorido.** Nada de noite, susto, caveira. Na luta de Jacó: o SOL NASCENDO, dourado. Lázaro: túmulo claro, luz quente, nada assustador.
- Direto e bem-humorado, com ternura nas cenas de Jesus (nunca bravo). O objetivo é a pessoa FICAR e MANDAR pra alguém.
- **A ovelhinha aparece em TODO plano**, fazendo algo com sentido. É a marca do canal.
- Muito caprichado: cenário completo em camadas, objetos com detalhe, ação clara, reação dos personagens.

## Leia antes (nesta ordem, sem ler o resto do projeto)
1. `src/episodios/27-nao-vai-existir-no-ceu/planos6.tsx` e `planos2.tsx` — molde de qualidade, código e ritmo. Imite o jeito, não as cenas.
2. `comum.tsx` (âncoras `w`, `wf`, `suave`, `salta`, `lerp`, `k01`, `pulso`, `boca`, `V`, `Ov`, `Ps`, `push`, `ET`, `INI`, `D`) e `kit29.tsx` (elenco `JACO`, `ESAU`, `NAAMA`, `NAAMA_RIO`, `Manchas`, `ELISEU29`, `LAZARO29`, `RAFA`, `BIA`, `TIO`, `JESUS2`, `MARTA2`, `MARIA2`: são estilos para `<Ps {...X}>`; para a gente de hoje use os componentes prontos `<Rafa>`, `<Bia>`, `<Tio>`, com as mesmas props do Ps; sofá: veja como `planos1.tsx` deste episódio senta o Rafa; objetos `PortaVelha`, `Moldura29`, `Lanterna29`, `Tumulo29`, `Celular29`; cenários `Terra29`, `Jordao29`+`Agua29`; `Placa`, `Balao`, `Folha26`, `Ref26`, `Lupa26`, `BibliaGrande`, `Quadrinho`, `Mesa`, `Campo27`, `FundoRaios`, `Raios27`). Kit desenhado: `/tmp/claude-0/s/806760049319/scratchpad/ep27/kit29.jpg`.
3. `.claude/skills/estilo-mascote/SKILL.md`, `src/estilo/dinamica.tsx` e `../04-como-vai-ser-o-ceu/kit` (`Brilhos`, `Impacto`, `Poeira`, `camEntre`).
4. Peça pronta de outro episódio: `grep -rn "export const Nome" src/episodios src/estilo` antes de desenhar do zero (ep. 27 `elenco2` a `elenco7`: mesa de festa, sofá, praça, celular; ep. 13 `elenco`: Lázaro, faixas).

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
- NÃO rode `tsc` (trava a máquina). Confira a sintaxe com `npx esbuild src/episodios/29-o-que-deus-nao-faz-por-voce/planosN.tsx --log-level=error > /dev/null`; tipos eu confiro no fim. Rode UMA folha por vez.
- Folha de quadros (rode da pasta `video/`): `ENTRY=src/entradas/ep29.tsx COMP=Nao29Mudo bash /tmp/claude-0/s/806760049319/scratchpad/ep27/folha.sh n29pN <q1,q2,...> 0.35` (≤ 14 quadros por vez; quadro = 30 × segundos; 1 no meio de cada plano + 1 no golpe) → abra `/tmp/claude-0/s/806760049319/scratchpad/ep27/n29pN.jpg` com Read e **olhe de verdade**: texto cortado, sobreposição, vazio, mão solta, personagem flutuando, rosto coberto, ovelha faltando. Corrija. No máximo 4 rodadas. Não renderize mp4.
- Relatório final em ≤ 8 linhas: planos (início + o que mostra), o que ficou fraco e o caminho da folha.

## Direção por parte

### PARTE 2 — item 1, DESCULPA (INI.i1 → INI.cta; blocos I1 a I1h, ~38 s) · `planos2.tsx`
- **I1**: `BIA` de joelhos orando com o celular escondido atrás das costas; a ovelha puxa o celular pra frente: `Celular29 estado="bloqueado"`.
- **I1b**: teatrinho rápido: Jacó novo com pele de cabrito nas mãos fugindo, Esaú atrás bufando; "vinte anos": folhinhas/árvore mudando de estação entre os dois, cada um de um lado, de costas.
- **I1c**: "Deus mandou voltar": Jacó vira na estrada (`Terra29 estrada`) com cajado e a ovelha; "lutou até o sol nascer": silhueta clara e brilhante sem rosto segurando os braços dele, com o sol nascendo atrás (dourado, bonito); "abençoado": luz nele.
- **I1d**: ele tenta voltar pra casa feliz e a ovelha vira ele pelos ombros na direção certa; manca (sobe e desce no passo), Esaú pequeno no horizonte.
- **I1e**: GOLPE: Esaú enorme, sério, correndo na direção dele, poeira; Jacó fecha os olhos com medo; e vem o abraço. Close dos dois chorando, a ovelha com lencinho. Segurar. `Ref26` "GN 33:4".
- **I1f**: Jesus à direita, na frente do altar com uma oferta; mão aberta mostrando o caminho; alguém larga a oferta e sai; `Ref26` "MT 5:24".
- **I1g**: `BIA` agora: `Celular29 estado="digitando"` com `k` seguindo "a mensagem pra essa pessoa"; em "é você" ela aperta enviar.
- **I1h**: o `TIO` do outro lado lê e não responde ainda; ela respira, em paz, e guarda o celular; a ovelha faz carinho. `Ref26` "RM 12:18".

### PARTE 4 — item 2, SUA PARTE (INI.i2 → INI.i3; blocos I2, I2b, J1, I2c, I2d, I2e, I2f, ~44 s) · `planos4.tsx`
- **I2**: `RAFA` deitado no sofá com as mãos postas e uma pedra enorme na frente da porta de casa; a ovelha olha pra pedra, olha pra ele.
- **I2b**: `Tumulo29 rola={0}` em `Terra29`, povo, Marta e Maria tristes, Jesus à direita; "quatro dias": plaquinhas 1-2-3-4; Jesus olha a pedra.
- **J1**: close de Jesus, calmo e firme, mão apontando; `Placa` "*TIREM A PEDRA*".
- **I2c**: a ovelha freia e olha pra câmera ("Espera"); com um dedo Jesus podia (pensamento em `Balao` com a pedra voando); mas o povo cospe na mão e empurra junto, cara de esforço, a ovelha empurrando o último da fila.
- **I2d**: tela dividida: "A PEDRA: *ELES*" / "O MILAGRE: *ELE*"; a pedra rola (`rola` 0→1) e a luz sai.
- **I2e**: GOLPE: Lázaro sai pulando enfaixado como múmia fofa (engraçado, nada assustador), todo mundo de boca aberta; "desamarrem": as irmãs puxam as faixas, ele roda como pião e abraça as duas.
- **I2f**: `RAFA` levanta do sofá: três pedras com desenho (currículo, estetoscópio, tênis), ele empurra uma por palavra, a ovelha ajuda; do outro lado Jesus de braços abertos na luz com "O IMPOSSÍVEL".

### PARTE 5 — item 3, SEU JEITO (INI.i3 → INI.i4; blocos I3 a I3g, ~47 s) · `planos5.tsx`
- **I3**: `RAFA` entrega a Jesus uma lista comprida "DO MEU JEITO", que desenrola até o chão; a ovelha tropeça nela.
- **I3b**: comitiva de `NAAMA`: general pomposo, carroça com prata, ouro e dez roupas de festa num varal; em "tinha lepra" ele levanta a manga: `Manchas`; ovelha com pena dele.
- **I3c**: porta simples de `ELISEU29`; sai só um mocinho com um recadinho; "sete vezes no rio Jordão": o recado em close com 7 risquinhos.
- **I3d**: Naamã vermelho de raiva, soltando fumacinha; em balão de pensamento o milagre como ele ensaiou: profeta com capa, holofote de sol, mão erguida, coral de ovelhas; o balão estoura.
- **I3e**: ele vira a carroça pra ir embora; "por orgulho": o turbante cresce até quase cair; os empregados, com jeitinho, perguntam; ele para.
- **I3f**: `Jordao29` + `NAAMA_RIO` + `Agua29`: mergulha e sobe, contador 1, 2, 3, 6 na placa da ovelha (ela com touca de banho); no 7 a câmera segura… GOLPE: sai com a pele limpa e luz, olha as mãos e chora rindo, joga água na ovelha. `Ref26` "2RS 5:14".
- **I3g**: `RAFA` sentado com a lista na mão; atrás dele, sem ele ver, um presente simples já chegou na porta; a ovelha aponta; ele larga a lista.

### PARTE 6 — item 4, SUA PORTA (INI.i4 → INI.final; blocos I4 a I4h, com J2, ~48 s) · `planos6.tsx`
É o golpe emocional. Tempo, silêncio visual, luz quente. Jesus com `Lanterna29` na mão, DE DIA (fim de tarde dourado claro).
- **I4**: o quadro na parede de um museu (`Moldura29` com `PortaVelha` e Jesus batendo); a ovelha com boina e audioguia.
- **I4b**: a ovelha chega perto com `Lupa26`, percorre a porta; em "falta uma coisa" o `alvo` pulsa; "a maçaneta": a ovelha tira uma maçaneta do bolso e olha a mão, confusa. (Sem citar o nome do pintor na tela.)
- **I4c**: a câmera ATRAVESSA o quadro e vira o lado de dentro: `PortaVelha dentro macaneta`, a maçaneta brilhando, casa simples de dia.
- **I4d**: "arrombar": Jesus à direita, do lado de fora, com a mão fechada parada no ar, gentil; ele podia, e não empurra; `Placa` "ELE *NÃO ARROMBA*".
- **I4e + J2**: Jesus batendo três vezes, devagar; `Folha26` "APOCALIPSE 3:20" ou close dele falando (`boca(a,"J2")`); em "abrir a porta" uma fresta de luz; "janto com ele": a mesa posta com dois pratos e um pãozinho.
- **I4f**: a câmera sobe e mostra: a porta é de uma igrejinha (`Igrejinha` de `../27-nao-vai-existir-no-ceu/kit27`) cheia de gente cantando lá dentro, e Jesus do lado de fora. Ninguém percebe; só a ovelha, na janela, para de cantar.
- **I4g**: `BIA` sentada no chão, de costas pra porta por dentro, abraçando os joelhos; teia de aranha/mato na porta; olhos molhados. Close.
- **I4h**: "eu bati" riscado, "eu *BATO*" escrito; do lado de fora ele ainda tá lá, com a lanterna, folhas no ombro de tanto esperar, sorri e bate de novo; ela levanta a cabeça e a mão dela vai até a maçaneta. PARA aí (a porta abre só na parte 7). Segurar.

### PARTE 7 — final (INI.final → fim; blocos F1, F2, ~16 s) · `planos7.tsx` (sem letreiro no canto)
- **F1**: quatro cenas rápidas, uma por frase: BIA envia a mensagem e o `Celular29 estado="resposta"`; RAFA empurra a pedra e o sol entra; Naamã joga o turbante enorme fora e ri; e "a porta, você abre": a mão gira a maçaneta, a porta abre e Jesus está ali de braços abertos, luz inundando; "o impossível é com ele": abraço dos dois, a ovelha pula. A imagem mais bonita do vídeo, segurar 1 s.
- **F2**: volta o humor: a ovelha empurra um celular gigante pra câmera com o rascunho; dois amigos (RAFA e TIO) em sofás separados, os dois digitando e apagando ao mesmo tempo, olhando de lado; os dois celulares apitam juntos. Nos últimos 0,5 s a ovelha se joga num sofá de braços cruzados e olha pra cima (o recomeço do vídeo é o quadro 0: alguém no sofá esperando tudo cair do céu). `Placa` "MANDA *AGORA*" pequena no canto de cima.
