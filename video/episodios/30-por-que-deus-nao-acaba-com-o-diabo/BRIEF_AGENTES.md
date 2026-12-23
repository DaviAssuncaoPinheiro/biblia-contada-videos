# Brief dos agentes de cena — Ep. 30 "Por que Deus NÃO acaba com o diabo agora?"

Código: `/home/user/biblia-contada-videos/video/src/episodios/30-por-que-deus-nao-acaba-com-o-diabo/`. Composição `Diabo30Mudo` (1920x1080, 30 fps, 3:46). **Vídeo produzido SEM voz por enquanto**: os tempos das palavras são estimados e a voz real entra depois, por isso TODO corte e golpe precisa ser preso às palavras (`w("BLOCO","palavra",n)`), nunca a segundos fixos. Tempos: `episodios/30-por-que-deus-nao-acaba-com-o-diabo/PALAVRAS.txt`. NÃO gere áudio, não mude o roteiro.

## Tom (o dono cobra)
- **TUDO DE DIA, claro, colorido. NADA assustador.** O diabo é sempre o `Diabo26`: diabinho ameixa, fofo, metido e atrapalhado, que sempre se dá mal. Demônios de Mateus 8 = dois ou três diabinhos pequenos do mesmo tipo. Sem sangue; a cruz só vazia ou de longe, com luz.
- Deus nunca tem rosto: é a `MaoDeus30` (mão com manga branca) ou luz.
- Direto e bem-humorado até o item 3; o item 4 é ternura pura. O objetivo é a pessoa FICAR e MANDAR pra alguém.
- **A ovelhinha aparece em TODO plano**, fazendo algo com sentido. É a marca do canal.
- Muito caprichado: cenário completo em camadas, objetos com detalhe, ação clara, reação dos personagens.

## Leia antes (nesta ordem, sem ler o resto do projeto)
1. `planos1.tsx` deste episódio (gancho pronto) e `src/episodios/27-nao-vai-existir-no-ceu/planos6.tsx`: molde de qualidade, código e ritmo.
2. `comum.tsx` (`w`, `wf`, `suave`, `salta`, `lerp`, `k01`, `pulso`, `boca`, `V`, `Ov`, `Ps`, `push`, `ET`, `INI`, `D`) e `kit30.tsx` (elenco para `<Ps {...X}>`: `GERA1`, `GERA2`, `DONO30`, `EMP1`, `EMP2`, `JUDAS30`, `PAULO30`, `GENERAL30`, `MAE30`, `FILHO30`, `JESUS2`; prontos: `Diabo26`, `CoroaPapel`, `MaoDeus30`, `Calendario30`, `Placar30`, `Cracha30`, `PortaRetrato30`, `Prata30`, `PeTrigo30`, `PeJoio30`; cenários `Trigal30`+`TrigalFrente30`, `CasaEstrada30`, `RuaRoma30`, `Terra29`, `Campo27`; `Placa`, `Balao`, `Folha26`, `Ref26`, `Lupa26`, `BibliaGrande`, `FundoRaios`, `Raios27`, `Rafa`, `Bia`, `Tio`). Kit desenhado: `/tmp/claude-0/s/806760049319/scratchpad/ep27/kit30.jpg`.
3. `.claude/skills/estilo-mascote/SKILL.md`, `src/estilo/dinamica.tsx` e `../04-como-vai-ser-o-ceu/kit` (`Brilhos`, `Impacto`, `Poeira`, `camEntre`).
4. Peça pronta de outro episódio: `grep -rn "export const Nome" src/episodios src/estilo` antes de desenhar do zero (ep. 24 `kit`: `Porco`; ep. 20 `elenco_final`: `Cruz20`; `elenco20`: `Corrente20`; ep. 21 `elenco_item3`: `Cela`; `src/estilo/v2/cenario2`: `Barco2`).

`expr` da ovelha SÓ pode ser: feliz, ri, triste, chora, surpresa, reza, firme, fala, doce, medo. Da pessoa: calmo, sorri, triste, chora, fala, clama, olhos-fechados, espanto, firme. Do `Diabo26`: ri, bravo, grita, susto, tonto, esforco, sonso, medo.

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
- NÃO rode `tsc` (trava a máquina). Confira a sintaxe com `npx esbuild src/episodios/30-por-que-deus-nao-acaba-com-o-diabo/planosN.tsx --log-level=error > /dev/null`; tipos eu confiro no fim. Rode UMA folha por vez.
- Folha de quadros (rode da pasta `video/`): `ENTRY=src/entradas/ep30.tsx COMP=Diabo30Mudo bash /tmp/claude-0/s/806760049319/scratchpad/ep27/folha.sh n30pN <q1,q2,...> 0.35` (≤ 14 quadros por vez; quadro = 30 × segundos; 1 no meio de cada plano + 1 no golpe) → abra `/tmp/claude-0/s/806760049319/scratchpad/ep27/n30pN.jpg` com Read e **olhe de verdade**: texto cortado, sobreposição, vazio, mão solta, personagem flutuando, rosto coberto, ovelha faltando. Corrija. No máximo 4 rodadas. Não renderize mp4.
- Relatório final em ≤ 8 linhas: planos (início + o que mostra), o que ficou fraco e o caminho da folha.

## Direção por parte

### PARTE 2 — item 1, DATA MARCADA (INI.i1 → INI.cta; blocos I1 a I1g, ~43 s) · `planos2.tsx`
- **I1**: `Calendario30` gigante na parede; a ovelha risca um dia; o diabinho espia e engole seco.
- **I1b**: praia clara, `Barco2` encostado, Jesus à direita desce com a ovelha; os dois homens (`GERA1`, `GERA2`) vêm na direção dele, sofridos; diabinhos pequenos agarrados nas costas deles.
- **I1c**: um diabinho em close, apavorado, apontando pro pulso (relógio de sol): `Balao` "ANTES DO TEMPO?!"; `Ref26` "MT 8:29".
- **I1d**: "não perguntaram se iam perder": pergunta 1 "A GENTE VAI PERDER?" riscada; pergunta 2 "JÁ É *HOJE*?" circulada; a ovelha professora com vareta.
- **I1e**: GOLPE: os diabinhos em fila com senha na mão diante de Jesus, um formulário "LICENÇA"; porcos ao fundo comendo; "vão": Jesus só aponta com a mão e eles somem num puf; a ovelha confere se foram.
- **I1f**: a chave do lado da `MaoDeus30`, bem guardada; o diabinho risca dias no calendário com a mão tremendo; `Ref26` "AP 12:12".
- **I1g**: hoje, em casa: `Bia` na sala com o diabinho batendo panela; ela olha pra ele, olha pro relógio de areia dele quase acabando, e toma café em paz com a ovelha.

### PARTE 4 — item 2, JÁ PERDEU (INI.i2 → INI.i3; blocos I2 a I2e, ~35 s) · `planos4.tsx`
- **I2**: martelo de juiz (GOLPE) e papel com carimbo "SENTENÇA"; o diabinho com chapeuzinho de festa murcha.
- **I2b**: `RuaRoma30`: `GENERAL30` em carro de guerra com cavalo, povo jogando pétalas; atrás, o inimigo derrotado sem arma, mãos amarradas com fita; ovelha com bandeirinha.
- **I2c**: `PAULO30` escrevendo; a cena se transforma: agora quem desfila atrás, de mãos abanando, é o diabinho; tridente, chifre postiço e capa indo numa caixa "ARMAS"; Jesus à direita à frente, com luz e a cruz vazia ao longe; `Ref26` "CL 2:15".
- **I2d**: placar de guerra empatada: a ovelha desvira e atrás tem "FIM DE JOGO"; o diabinho de uniforme listrado (`preso`) num corredor claro batendo caneca na grade.
- **I2e**: barulho assusta (a ovelha pula no colo do `Rafa`); a sentença continua carimbada na parede; "segunda temporada": cartaz de série "O DIABO" com "TEMPORADA 2" e carimbo "CANCELADA".

### PARTE 5 — item 3, O GOLPE DELE (INI.i3 → INI.i4; blocos I3 a I3f, ~51 s) · `planos5.tsx`
- **I3**: o diabinho monta uma armadilha de corda; a mão de Deus vira a placa e a armadilha aponta pra ele.
- **I3b**: o diabinho cochicha no ouvido de `JUDAS30`; trinta `Prata30` caem numa bolsa contando 30; ao longe a cruz no monte, de dia; ovelha triste. `Ref26` "LC 22:3".
- **I3c**: festa do diabinho: confete, bolo "GANHEI", coroa de papel; a ovelha de braços cruzados.
- **I3d**: um rolo grande "O PLANO" desenrola atrás dele: a cruz já tava desenhada lá desde o começo; ele lê com lupa e o confete para no ar; `Ref26` "1CO 2:8".
- **I3e**: GOLPE: recibo comprido "30 MOEDAS — PAGO POR: DIABO — ITEM: A PRÓPRIA *DERROTA*"; ele de olho arregalado; túmulo aberto com luz atrás.
- **I3e2/I3e3**: `PAULO30` com um espinho no braço (só um espinho desenhado, sem sangue), pede 1, 2, 3 vezes; a luz responde: `Folha26` "MINHA GRAÇA *BASTA*"; ele escreve carta atrás de carta, a pilha cresce passando dele (13 cartas), a ovelha carteira; `Ref26` "2CO 12:9".
- **I3f**: hoje: `Rafa` com um coração remendado na mão; a mão de Deus pega um pedaço quebrado e encaixa num vitral bonito; ovelha segura a lanterna/cola. Terno.

### PARTE 6 — item 4, UM NOME (INI.i4 → INI.final; blocos I4 a I4h com J1, ~48 s) · `planos6.tsx`
É o golpe emocional. A partir de I4d, ritmo mais calmo, rosto grande, luz quente.
- **I4**: o `Cracha30` com a linha vazia; a ovelha segura e olha pra câmera.
- **I4b**: `Trigal30`: `DONO30` plantando com a ovelha; todo mundo cochila à sombra (soneca DE DIA, chapéu no rosto); o diabinho na ponta do pé jogando semente roxa.
- **I4c**: brota o joio (`joio` 0→1); `EMP1` e `EMP2` com enxada: "arranca tudo!"; a ovelha já puxando um pé.
- **J1**: close do dono, mão aberta, calmo: `Placa` "*NÃO.*"; um trigo pequeno com raiz enrolada na do joio (corte do chão mostrando as raízes juntas).
- **I4d**: os pés de trigo viram gente: no meio do trigal, pequenos rostos/silhuetas de hoje; um deles ainda de costas, longe.
- **I4e**: `Folha26` "2 PEDRO 3:9" com "PACIÊNCIA"; ampulheta que a mão de Deus vira de novo com cuidado.
- **I4f**: `MAE30` na mesa com um `PortaRetrato30` do `FILHO30`; "seu filho, seu marido, sua irmã": três retratos, um por palavra (o último vazio com "?"); ela ora de olhos fechados, a ovelha encosta a cabeça.
- **I4g**: `CasaEstrada30`: ela na varanda, sol nascendo no horizonte; o calendário ganha mais um dia; na estrada, bem longe, um pontinho.
- **I4h**: GOLPE: o porta-retrato vazio vira espelho: quem aparece é `Rafa` olhando pra câmera (o "você"); a lembrança dele voltando pela mesma estrada e a luz esperando na porta. Segurar.

### PARTE 7 — final (INI.final → fim; blocos F1, F2, ~16 s) · `planos7.tsx` (sem letreiro no canto)
- **F1**: três quadros rápidos do diabinho: calendário (data), carimbo (sentença), armadilha pegando ele (golpe); depois `CasaEstrada30`: luz na varanda no lugar de uma pessoa (Deus sem rosto: brilho quente em forma de presença, com a `MaoDeus30` não: só luz) olhando a estrada; o `FILHO30` cresce correndo, a mãe corre também; abraço. A imagem mais bonita do vídeo, segurar 1 s.
- **F2**: celular grande com a conversa "FILHO", só um vídeo enviado, sem texto; a ovelha aperta enviar com o casco; dois risquinhos azuis; "digitando…". Nos últimos 0,5 s o diabinho passa correndo e a sombra redonda do dedo da `MaoDeus30` começa a crescer em cima dele (o recomeço do vídeo é o quadro 0: a mão de Deus descendo em cima do diabinho). `Placa` "SÓ *MANDA*" pequena no canto de cima.
