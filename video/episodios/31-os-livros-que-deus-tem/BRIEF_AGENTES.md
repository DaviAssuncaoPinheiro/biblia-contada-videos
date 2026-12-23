# Brief dos agentes de cena — Ep. 31 "Deus tem 4 livros sobre você"

Código: `/home/user/biblia-contada-videos/video/src/episodios/31-os-livros-que-deus-tem/`. Composição `Livros31Mudo` (1920x1080, 30 fps, 3:57). **Vídeo produzido SEM voz por enquanto**: os tempos das palavras são estimados e a voz real entra depois, por isso TODO corte e golpe precisa ser preso às palavras (`w("BLOCO","palavra",n)`), nunca a segundos fixos. Tempos: `episodios/31-os-livros-que-deus-tem/PALAVRAS.txt`. NÃO gere áudio, não mude o roteiro.

## Tom (o dono cobra)
- **TUDO DE DIA, claro, colorido. NADA assustador nem de julgamento pesado.** Sem sangue; a cruz vazia (`Cruz31`), com luz. O livro 3 dá um friozinho com humor, nunca medo.
- Deus nunca tem rosto: é a `MaoDeus30` (ponta do dedo na origem, a mão sobe) ou luz.
- Direto e bem-humorado até o item 3; o item 4 é ternura. O objetivo é a pessoa FICAR e MANDAR pra alguém.
- **A ovelhinha aparece em TODO plano**, fazendo algo com sentido. É a marca do canal.
- Fio condutor: cada item tem o SEU livro grande com cor fixa (1 azul `dias`, 2 verde `bem`, 3 vermelho `fez`, 4 dourado `vida`). Ele abre a parte e volta no fim dela.
- Muito caprichado: cenário completo em camadas, objetos com detalhe, ação clara, reação dos personagens.

## Leia antes (nesta ordem, sem ler o resto do projeto)
1. `planos1.tsx` deste episódio (gancho pronto) e `src/episodios/30-por-que-deus-nao-acaba-com-o-diabo/planos6.tsx`: molde de qualidade, código e ritmo.
2. `comum.tsx` (`w`, `wf`, `suave`, `salta`, `lerp`, `k01`, `pulso`, `boca`, `V`, `Ov`, `Ps`, `push`, `ET`, `INI`, `D`) e `kit31.tsx` (elenco para `<Ps {...X}>`: `DAVI31`, `JESSE31`, `SAMUEL31`, `IRMAOS31[0..6]`, `MARDO31`, `MARDO31_REI`, `REI31`, `HAMA31`, `LADRAO31`, `JOAO31`, `EVODIA31`, `SINTIQUE31`, `PAULO30`, `JESUS2`; componentes `Rafa`, `Bia`, `Tio`, `Diabo26`; prontos: `Livro31`, `LivroFechado31`, `TxtPag`, `Pena31`, `Lista31`, `Cruz31`, `Estante31`, `Biblioteca31`, `MaoDeus30`, `LuzMao30`, `Cavalo4`, `RuaRoma30`, `CasaEstrada30`, `Terra29`, `Sofa29`, `Campo27`, `PortaCeu`, `ChaoNuvem`; `Placa`, `Balao`, `Folha26`, `Ref26`, `Lupa26`, `FundoRaios`, `Raios27`). Kit desenhado: `/tmp/claude-0/s/806760049319/scratchpad/ep27/kit31.jpg`.
3. `.claude/skills/estilo-mascote/SKILL.md`, `src/estilo/dinamica.tsx` e `../04-como-vai-ser-o-ceu/kit` (`Brilhos`, `Impacto`, `Poeira`, `camEntre`).
4. Peça pronta de outro episódio: `grep -rn "export const Nome" src/episodios src/estilo` antes de desenhar do zero.

`Balao` é `<Balao x y w h tam ponta={[px,py]} txt={["LINHA 1","LINHA 2"]} />` (txt é lista; não existe px/py).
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
- NÃO rode `tsc` (trava a máquina). Confira a sintaxe com `npx esbuild src/episodios/31-os-livros-que-deus-tem/planosN.tsx --log-level=error > /dev/null`; tipos eu confiro no fim. Rode UMA folha por vez.
- Folha de quadros (rode da pasta `video/`): `ENTRY=src/entradas/ep31.tsx COMP=Livros31Mudo bash /tmp/claude-0/s/806760049319/scratchpad/ep27/folha.sh n31pN <q1,q2,...> 0.35` (≤ 14 quadros por vez; quadro = 30 × segundos; 1 no meio de cada plano + 1 no golpe) → abra `/tmp/claude-0/s/806760049319/scratchpad/ep27/n31pN.jpg` com Read e **olhe de verdade**: texto cortado, sobreposição, vazio, mão solta, personagem flutuando, rosto coberto, ovelha faltando. Corrija. No máximo 4 rodadas. Não renderize mp4.
- Relatório final em ≤ 8 linhas: planos (início + o que mostra), o que ficou fraco e o caminho da folha.

## Direção por parte

### PARTE 2 — item 1, SEUS DIAS (INI.i1 → INI.cta; blocos I1 a I1f, ~41 s) · `planos2.tsx`
- **I1**: o livro azul gigante cai aberto; a ovelha quase é soprada; páginas são quadradinhos de dias.
- **I1b**: `Folha26` "SALMO 139:16" ("*TODOS* OS DIAS / ESCRITOS"); em "antes de qualquer um deles": a pena (`Pena31`) escreve sozinha com a luz da mão de Deus, e os dias se acendem em fila.
- **I1b2** (forte, íntimo): três páginas, uma por frase: o bebê (`Bebe31`, exportado de `planos1`) = "nasceu"; `Rafa` sentado no chão, cabeça baixa, janela de dia, a ovelha encosta nele = "quase desistiu"; ele de pé olhando pra câmera na página "HOJE", com luz.
- **I1c**: `DAVI31` cantando com harpa/lira no pasto com ovelhinhas; "o próprio pai esqueceu": retrato da família com 7 filhos e um lugar vazio em pontilhado.
- **I1d**: casa de `JESSE31`: `SAMUEL31` com o chifre de óleo; os 7 irmãos em fila (de altura diferente, posando); contagem 1..7; Jessé orgulhoso; a ovelha conta nos dedos e aponta pra janela: lá fora o Davi com as ovelhas; `Ref26` "1SM 16:11".
- **I1e**: Davi chega correndo suado, com folha no cabelo; o livro azul no fundo já mostra o desenho dele de coroa; GOLPE: o óleo dourado cai na cabeça dele (brilho), os irmãos de queixo caído.
- **I1f**: hoje: um balão feio "VOCÊ VEIO POR *ACIDENTE*" em cima da `Bia`; a ovelha amassa o balão com o livro azul; Bia abraça o livro, sorri. `Placa` "NÃO LEU O *LIVRO*".

### PARTE 4 — item 2, NINGUÉM AGRADECEU (INI.i2 → INI.i3; blocos I2 a I2f, ~47 s) · `planos4.tsx`
- **I2**: livro verde; a ovelha sopra o pó da capa.
- **I2b**: povo de braços cruzados (`Balao` "NÃO ADIANTA!"); um casal simples continua varrendo/servindo; a mão de Deus vira a página e a pena escreve o nome deles. `Ref26` "ML 3:16".
- **I2c**: `MARDO31` no portão do palácio ouve um cochicho e corre pro `REI31` ("cuidado!"); rei salvo; depois todos vão embora e Mardoqueu fica com a mão estendida esperando o obrigado; um grilo/poeirinha passa; a ovelha indignada. SEM violência.
- **I2d**: passa o tempo (folhas do calendário voando); o rei sem sono, de olho arregalado na cama, JÁ AMANHECENDO na janela (céu claro, nada de noite), o servo lendo um rolo comprido; o dedo para no nome "MARDOQUEU" que acende.
- **I2e**: desfile na `RuaRoma30` (pode recolorir com faixas persas): `MARDO31_REI` montado no `Cavalo4`, povo aplaudindo, pétalas; GOLPE em "cavalo do rei".
- **I2e2**: a câmera desce pela rédea: quem puxa é `HAMA31`, vermelho de vergonha, suando; a ovelha ri com a mão na boca, joga pétala nele. `Placa` "*HAMÃ*".
- **I2f**: hoje, duas cenas: `Bia` ajeitando o cobertor de uma senhora na poltrona (cuidou); `Tio` pagando uma conta escondido no caixa (pagou calado); depois ela sozinha na cozinha, prato na mão; o livro verde se abre atrás dela e a linha com as duas cenas em desenhinho já tá escrita. `Placa` "TÁ *ANOTADO*" com carimbo. Terno.

### PARTE 5 — item 3, O QUE VOCÊ FEZ (INI.i3 → INI.i4; blocos I3 a I3g com J1, ~43 s) · `planos5.tsx`
- **I3**: livro vermelho pesado, cai e treme o chão; a ovelha engole seco, uma gota.
- **I3b**: `Folha26` "APOCALIPSE 20:12" com "PELO QUE TÁ *ESCRITO*"; "tudo": a lista desenrola pelo chão, dá volta no `Rafa`; "apagou do celular": celular grande, a mensagem apagada volta com um "plim" e a ovelha derruba o celular; humor.
- **I3c**: `PAULO30` escreve; `Lista31` enorme ao lado da `Cruz31` com sol; "riscou" = X (`risca` 0→1) GOLPE; "pregou na cruz": a lista riscada fica presa na cruz, luz. `Ref26` "CL 2:14". Sem sangue, ninguém na cruz.
- **I3d**: no monte claro, `LADRAO31` (pés no chão, braços baixos, só o busto; ao fundo três cruzes vazias em silhueta clara ao sol; não desenhar ninguém pregado) com o livro vermelho aberto do lado, página cheia; a ovelha procura com lupa "uma linha boa" e não acha; `Balao` "LEMBRA DE *MIM*".
- **I3e/J1**: `JESUS2` à direita, close, FECHA o livro com a mão; olha pro ladrão com carinho e fala (`boca(a,"J1")`); `Folha26` "LUCAS 23:43" ou `Placa` "HOJE VOCÊ VAI ESTAR *COMIGO*" (depois da fala começar); fundo vira céu claro com portão aberto.
- **I3f**: a página vira: a nova é branca, com luz; o ladrão sorri, chora de alegria; a ovelha pula.
- **I3g**: `Rafa` com a própria lista na mão; olha; estende pra mão aberta de Jesus à direita. Segurar o gesto. `Placa` "NA MÃO DE *QUEM?*".

### PARTE 6 — item 4, O LIVRO DA VIDA (INI.i4 → INI.final; blocos I4 a I4g com J2 e J3, ~59 s) · `planos6.tsx`
Golpe emocional: a partir de I4e, ritmo mais calmo, rosto grande, luz quente.
- **I4/I4b**: `Biblioteca31`: o livro dourado desce na luz; capa "LIVRO DA *VIDA*"; a ovelha sobe numa pilha de livros pra ver.
- **I4c**: os discípulos voltando pela estrada pulando, chapéu pro alto; um `Diabo26` pequeno fugindo; Jesus à direita sorrindo; em "não é isso": ele levanta o dedo e todos param no meio do pulo.
- **J2**: close de Jesus falando (`boca(a,"J2")`), aponta pra cima; o céu se abre com o livro e nomes de luz. `Ref26` "LC 10:20".
- **I4d**: tapete vermelho com gente de óculos escuros e flash (humor) riscado; "nunca errou": pessoa de auréola de arame caindo; "o ladrão entrou": `LADRAO31` sorrindo dentro da `PortaCeu`, a ovelha entrega o crachá.
- **I4d2**: `EVODIA31` e `SINTIQUE31` de costas uma pra outra, bico, igreja-casa de Filipos com mais gente no meio sem graça; `PAULO30` escrevendo; as duas aparecem escritas lado a lado no livro (nomes "EVÓDIA" e "SÍNTIQUE"), elas se olham, riem. `Ref26` "FP 4:3". `Placa` "COM BRIGA E *TUDO*".
- **I4e**: `Bia` pergunta olhando pra câmera; `JOAO31` velhinho escrevendo: `Folha26` "1 JOÃO 5:13" com "PRA *SABER*".
- **I4f**: "torcer": ovelha com dedos cruzados/cachecol de torcida; "adivinhar": ovelha com margarida bem-me-quer; "saber": ela joga tudo fora e fica firme, mão no peito, `Placa` "É PRA *SABER*".
- **I4g/J3**: `Tio` parado do lado de fora de uma porta de luz, cabeça baixa, quase indo embora; Jesus à direita sai, segura o braço dele, puxa num abraço de lado; close falando (`boca(a,"J3")`); `Ref26` "JO 6:37". Segurar 1 s no abraço.

### PARTE 7 — final (INI.final → fim; blocos F1, F2, ~16 s) · `planos7.tsx` (sem letreiro no canto)
- **F1**: quatro quadros rápidos, um livro por frase, cada um com a cor dele: dias (Davi coroado), bem (Bia, "ANOTADO"), dívida (lista com X na cruz), e o dourado: a linha pontilhada esperando; a mão de Deus segura a pena em cima da linha, luz. Segurar no último.
- **F2**: `Rafa` olhando pro celular com sorriso; a tela grande: conversa com "MÃE", ele digita só o nome "MARIA ❤" (desenhe o coração), envia; dois risquinhos azuis; "digitando…". A ovelha aperta enviar com o casco. Nos últimos 0,6 s o celular vira o livro dourado gigante abrindo na mesma posição do quadro 0 de `planos1` (`cena1` é exportada: use `cena1(a - DURACAO)` com `DURACAO` de `./comum` pra emendar exatamente). `Placa` pequena "SÓ O *NOME*" no canto de cima à esquerda.
