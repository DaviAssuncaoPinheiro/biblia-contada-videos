# Brief dos agentes de cena — Ep. 32 "O que Jesus tá fazendo AGORA"

Código: `/home/user/biblia-contada-videos/video/src/episodios/32-o-que-jesus-ta-fazendo-agora/`. Composição `Jesus32Mudo` (1920x1080, 30 fps, 3:50). **Vídeo produzido SEM voz por enquanto**: os tempos das palavras são estimados e a voz real entra depois, por isso TODO corte e golpe precisa ser preso às palavras (`w("BLOCO","palavra",n)`), nunca a segundos fixos. Tempos: `episodios/32-o-que-jesus-ta-fazendo-agora/PALAVRAS.txt`. NÃO gere áudio, não mude o roteiro.

## Tom (o dono cobra)
- **TUDO DE DIA, claro, colorido. NADA assustador.** Sem sangue. Estêvão: SEM pedras, sem ninguém caído, sem agressão; só gente brava gritando e tapando o ouvido.
- Jesus aqui é o protagonista: sempre sereno, perto, FAZENDO algo com as mãos (orando, medindo tábua, segurando, abrindo os braços). Nunca bravo, nunca parado de enfeite.
- Leve e bem-humorado até o item 3; o item 4 é ternura. O objetivo é a pessoa se sentir cuidada e MANDAR pra alguém.
- **A ovelhinha aparece em TODO plano**, fazendo algo com sentido. É a marca do canal.
- Muito caprichado: cenário completo em camadas, objetos com detalhe, ação clara, reação dos personagens.

## Leia antes (nesta ordem, sem ler o resto do projeto)
1. `planos1.tsx` deste episódio (gancho pronto) e `src/episodios/31-os-livros-que-deus-tem/planos6.tsx`: molde de qualidade, código e ritmo.
2. `comum.tsx` (`w`, `wf`, `suave`, `salta`, `lerp`, `k01`, `pulso`, `boca`, `V`, `Ov`, `Ps`, `push`, `ET`, `INI`, `D`) e `kit32.tsx` (elenco para `<Ps {...X}>`: `PEDRO32`, `DISC32[0..3]`, `ESTEVAO32`, `SAULO32`, `RAIVA32[0..3]`, `IDOSA32`, `MAE30`, `FILHO30`, `PAULO30`, `JESUS2`; componentes `Rafa`, `Bia`, `Tio`; cenários `Ceu32`, `Quarto32`, `Mar32`+`MarFrente32`, `Campo27`, `Terra29`, `RuaRoma30`, `CasaEstrada30`, `CidadeLuz`; peças `Trono32`, `Bancada32`, `Serrote32`, `Martelo32`, `PlacaNome32`, `BarcoG32`, `Travesseiro32`, `CeuAberto32`, `Coracao32`, `Mundo32`, `Capas32`, `PortaRetrato30`, `Sofa29`, `PortaCeu`, `ChaoNuvem`, `Mesa`; texto `Placa`, `Balao`, `Folha26`, `Ref26`; `Lupa26`, `FundoRaios`, `Raios27`). `planos1.tsx` exporta `JesusTrono32` (Jesus sentado no trono; `sobe` 0→1 = levanta) e `cena1`. Kit desenhado: `/tmp/claude-0/s/806760049319/scratchpad/ep27/kit32.jpg`.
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
- NÃO rode `tsc` (trava a máquina). Confira a sintaxe com `npx esbuild src/episodios/32-o-que-jesus-ta-fazendo-agora/planosN.tsx --log-level=error > /dev/null`; tipos eu confiro no fim. Rode UMA folha por vez.
- Folha de quadros (rode da pasta `video/`): `ENTRY=src/entradas/ep32.tsx COMP=Jesus32Mudo bash /tmp/claude-0/s/806760049319/scratchpad/ep27/folha.sh n32pN <q1,q2,...> 0.35` (≤ 14 quadros por vez; quadro = 30 × segundos; 1 no meio de cada plano + 1 no golpe) → abra `/tmp/claude-0/s/806760049319/scratchpad/ep27/n32pN.jpg` com Read e **olhe de verdade**: texto cortado, sobreposição, vazio, mão solta, personagem flutuando, rosto coberto, ovelha faltando. Corrija. No máximo 4 rodadas. Não renderize mp4.
- Relatório final em ≤ 8 linhas: planos (início + o que mostra), o que ficou fraco e o caminho da folha.

## Direção por parte

### PARTE 2 — item 1, ORANDO POR VOCÊ (INI.i1 → INI.cta; blocos I1 a I1e com J1, ~44 s) · `planos2.tsx`
- **I1**: Jesus à direita, close, mãos juntas, olhos fechados, no `Ceu32`; a ovelha imita do lado e abre um olho pra espiar.
- **I1b**: `Folha26` "HEBREUS 7:25"/"VIVE *SEMPRE* PRA PEDIR" (outra composição que a do gancho: a folha menor, Jesus ao lado); na frase "quem chega em Deus através dele": gente chegando por um caminho claro até ele (`IDOSA32`, `Bia`, menino); golpe em "Sempre" (`Placa`).
- **I1c**: flashback da ceia: mesa com lamparina apagada e janela de dia; `PEDRO32` de peito estufado, mão no peito, `Balao` "NUNCA VOU TE *DEIXAR*"; a ovelha revira o olho; close de Jesus olhando com carinho, sabendo.
- **J1**: close de Jesus falando (`boca(a,"J1")`), mão no ombro do Pedro. `Ref26` "LC 22:32".
- **I1d**: linha do tempo no chão (3 marcos): a placa "ORAÇÃO" fincada ANTES de "ERRO", "CHORO", "AJUDA"; a ovelha anda por ela; uma palavra acende um marco. Uma palavra por vez na tela.
- **I1d2**: o galo num muro com sol nascendo claro (1, 2, 3 dedos/estalos), Pedro chora num canto; corta: semanas depois, Pedro DE PÉ num degrau em Jerusalém, multidão grande, braço aberto; `Placa` "3 MIL *PESSOAS*"; em "a fé dele não acabou" chama acesa no peito dele, luz.
- **I1e**: hoje: `Rafa` (ou `Bia`) sentado na beira da cama de dia, sem conseguir juntar as mãos; a câmera abre e do lado direito Jesus, em luz, já tá de mãos juntas por ele. Segurar. Terno.

### PARTE 4 — item 2, SEU LUGAR (INI.i2 → INI.i3; blocos I2 a I2e com J2, ~40 s) · `planos4.tsx`
- **I2**: Jesus de mangas trabalhando na `Bancada32` no céu, serragem voando; a ovelha de capacetinho/lápis na orelha segura a trena.
- **J2**: close falando (`boca(a,"J2")`); atrás uma rua clara de casinhas de luz com portas coloridas sem fim. `Ref26` "JO 14:2".
- **I2b**: `DISC32` e Pedro encolhidos numa sala clara, um agarrado no outro; o `Balao` de Jesus vira uma casinha quentinha desenhada e eles relaxam.
- **I2c**: "trabalhava com madeira": oficina de Nazaré de dia: Jesus moço serrando (`Serrote32`), a porta aberta com sol, gente passando e apontando: `Balao` "O *CARPINTEIRO*"; `Ref26` "MC 6:3".
- **I2c2**: "quartinho dos fundos": porta torta de depósito com vassoura e balde, X; "o que sobrou": colchão furado e caixa, X; GOLPE "preparado": `Quarto32` `pronto` 0→1, tudo pula no lugar.
- **I2d**: humor terno: a ovelha arruma o lençol, afofa o `Travesseiro32`, corre pra janela ver se a visita vem.
- **I2e**: "de favor": `Rafa` com mala e colchonete no canto da sala dos outros; "nunca sentiu que era o seu lugar": a `Bia` numa mesa cheia sem cadeira pra ela; "lá tem um": porta com a `PlacaNome32` primeiro vazia (pontilhado), depois Jesus à direita prega "O SEU NOME" com o `Martelo32` (GOLPE); "eu volto pra buscar vocês": ele estende a mão pra câmera, porta aberta com luz.

### PARTE 5 — item 3, SEGURANDO TUDO (INI.i3 → INI.i4; blocos I3 a I3g com J3, ~44 s) · `planos5.tsx`
- **I3**: duas mãos grandes de Jesus (mangas brancas) com o `Mundo32` no meio; a ovelha em cima de uma nuvem acena.
- **I3b**: `Folha26` "HEBREUS 1:3"/"SUSTENTA *TUDO*"; em "todas": planetas, montanha, passarinho, flor, criança: tudo pousado nas palmas dele, um a um.
- **I3b2**: o sol sobe atrás do morro bocejando com carinha, a ovelha chega com um despertador e percebe que não precisa.
- **I3c**: `Coracao32` batendo dentro do peito do `Tio` dormindo na poltrona de dia; contador correndo até "100 MIL"; a ovelha tenta mandar com apito e o coração nem liga. Humor.
- **I3d**: `Mar32` calmo=0 com `BarcoG32` balançando; discípulos gritam, um tira água com balde, a ovelha de boia; em "E Jesus?": corte seco: `Travesseiro32` na popa, Jesus dormindo tranquilo, embalado (desenhe-o deitado: `<g transform="rotate(-90)">` com a pessoa e um cobertor por cima; confira na folha). É DIA, céu claro com vento; nada escuro.
- **I3e**: Pedro sacode ele; `Balao` "O SENHOR NÃO SE *IMPORTA?*"; Jesus à direita se levanta com calma, mão erguida pro vento.
- **J3**: close, boca (`boca(a,"J3")`); `Placa` "*SILÊNCIO.*" GOLPE. `Ref26` "MC 4:39".
- **I3f**: `calmo` 0→1, mar espelho, sol, um peixinho pula; os discípulos paralisados de boca aberta; a ovelha espreme a lã.
- **I3g**: hoje: `Bia` equilibrando em cima da cabeça/braços uma casinha, um maço de contas e dois filhos, tremendo; "pontinha": a câmera abre e mostra que ela só segura a pontinha de um pano; quem segura tudo por baixo são as mãos de Jesus, e ela também está na palma. Ela solta o ar e senta. Segurar.

### PARTE 6 — item 4, DE PÉ (INI.i4 → INI.final; blocos I4 a I4g, ~55 s) · `planos6.tsx`
Golpe emocional: a partir de I4e, ritmo mais calmo (planos de até 3,5 s), rosto grande, luz quente.
- **I4/I4b**: o trono visto de lado; os pés de Jesus tocam a nuvem; ele abre os braços na porta (`PortaCeu` aberta); a ovelha segura uma plaquinha "BEM-VINDO".
- **I4c**: `JesusTrono32` sentado; `Ref26` "HB 10:12"; "o que ele fez na cruz tá pronto": cruz vazia clara com sol no fundo (`Cruz31` de `../31-os-livros-que-deus-tem/kit31`) e carimbo "*PRONTO*".
- **I4d**: `ESTEVAO32` no meio, rodeado por `RAIVA32` (4 a 8, grandes, bocas gritando, mãos nos ouvidos), pátio claro de Jerusalém; ele sereno; a ovelha encosta na perna dele.
- **I4e**: ele olha pra cima, luz no rosto; `CeuAberto32` abre (GOLPE) com Jesus de pé dentro; a palavra "DE *PÉ*" em `Placa`; `Ref26` "ATOS 7:56".
- **I4f**: `JesusTrono32` com `sobe` 0→1 (vazio que se levanta), a ovelha dá um passo pro lado; "a Bíblia não explica": folha com "?" desenhado; "pra receber Estêvão": Jesus de pé, braços abertos, Estêvão chegando na luz correndo pra ele, abraço. Este é o plano mais bonito do vídeo.
- **I4f2**: Estêvão de olhos fechados, mãos abertas, `Balao` "*PERDOA* ELES"; a multidão; a câmera acha `SAULO32` atrás com as `Capas32` nos pés, olhando; "virou… Paulo": giro/flash de luz e vira `PAULO30` sorrindo com a carta na mão; a ovelha de queixo caído.
- **I4g**: `Bia` segurando um `PortaRetrato30` da avó (`IDOSA32`), janela com sol; corta: a avó chegando pela `PortaCeu`, sorrindo, Jesus de pé de braços abertos recebendo ela, a ovelha leva a malinha. Quente, sem tristeza pesada. Segurar 1,5 s no fim.

### PARTE 7 — final (INI.final → fim; blocos F1, F2, ~16 s) · `planos7.tsx` (sem letreiro no canto)
- **F1**: quatro planos rápidos, um por frase, com composição NOVA (não copie as outras partes): mãos juntas com luz; a plaquinha com o nome já na porta; a mão dele embaixo da mão da `Bia`; e em "ele tá ocupado com você": Jesus à direita agachado/na altura da ovelha, olhando pra câmera, sorriso, mão estendida.
- **F2**: `Rafa` manda mensagem pra "MÃE": tela grande de celular, bolha "ELE TÁ ORANDO POR VOCÊ", enviada, dois risquinhos azuis, ela responde com um coração DESENHADO (nada de emoji). A ovelha aperta enviar com o casco. Veja `Fone7` em `../31-os-livros-que-deus-tem/elenco7.tsx` como molde (copie e adapte no seu `elenco7.tsx`). Nos últimos 0,5 s a cena vira o quadro 0 de `planos1` (`cena1` é exportada: use `cena1(a - DURACAO)`, com `DURACAO` de `./comum`) pra emendar o loop.
