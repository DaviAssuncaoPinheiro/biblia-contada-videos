# Brief dos agentes de cena — Ep. 28 "O presépio da sua casa NÃO tá na Bíblia"

Código: `/home/user/biblia-contada-videos/video/src/episodios/28-presepio-que-nao-esta-na-biblia/`. Composição `Presepio28Mudo` (1920x1080, 30 fps, 2:38). **O vídeo é produzido SEM voz por enquanto**: os tempos de cada palavra são estimados e a voz real entra depois, por isso TODO corte e golpe precisa ser preso às palavras (`w("BLOCO","palavra",n)`), nunca a segundos fixos. Tempo de cada palavra: `episodios/28-presepio-que-nao-esta-na-biblia/PALAVRAS.txt`. NÃO gere áudio, não mude o roteiro.

## Tom (o dono cobra)
- **TUDO DE DIA ou amanhecer dourado.** Nada de noite, nem na cena dos pastores (use `CampoBelem28`, amanhecer claro). Nada de susto. Clima de Natal em família: quente, engraçado e terno. O objetivo é a pessoa FICAR e MANDAR no grupo da família.
- Respeito: não ridicularize a vó, a árvore, nem quem monta (ou não monta) presépio. Jesus bebê/menino sempre com ternura.
- **A ovelhinha aparece em TODO plano**, fazendo algo com sentido. É a marca do canal.
- Muito caprichado: cenário completo em camadas, objetos com detalhe, ação clara, reação dos personagens.

## Leia antes (nesta ordem, sem ler o resto do projeto)
1. `src/episodios/27-nao-vai-existir-no-ceu/planos6.tsx` e `planos2.tsx` — molde de qualidade, código e ritmo. Imite o jeito, não as cenas.
2. `comum.tsx` (âncoras `w`, `wf`, `suave`, `salta`, `lerp`, `k01`, `pulso`, `boca`, `V`, `Ov`, `Ps`, `push`, `ET`, `INI`, `D`) e `kit28.tsx` (elenco `Vo`, `JOSE28`, `MARIA2`, `MAGOS`, `PASTORES28`, `Menino28`, `Bebe28`; bichos `Burrinho28`, `Boi28`, `Camelo28`; `Manjedoura28`, `Estrela28`, `Presente28`, `ArvoreNatal`, `Presepio28` com `tira`/`vazio`/`tremem`; cenários `SalaVo28`, `CasaBelem28`, `CampoBelem28`; `Placa`, `Balao`, `Folha26`, `Ref26`, `Lupa26`, `BibliaGrande`, `Quadrinho`, `Mesa`, `Beto`, `Carla`, `Raios27`). Veja o kit desenhado: `/tmp/claude-0/s/806760049319/scratchpad/ep27/kit28.jpg`.
3. `.claude/skills/estilo-mascote/SKILL.md` (traço; poses de Ovelha2 e Pessoa2; cenário em `src/estilo/v2/cenario2.tsx`), `src/estilo/dinamica.tsx` e `../04-como-vai-ser-o-ceu/kit` (`Brilhos`, `Impacto`, `Poeira`, `camEntre`).
4. Peça pronta de outro episódio: ache com `grep -rn "export const Nome" src/episodios src/estilo` antes de desenhar do zero (o ep. 27 tem `elenco2` a `elenco7` com mesa de festa, sofá, celular, praça).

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
- `npx tsc --noEmit -p . 2>&1 | grep -E "28-.*(planosN|elencoN)"` sem erro.
- Folha de quadros (rode da pasta `video/`): `ENTRY=src/entradas/ep28.tsx COMP=Presepio28Mudo bash /tmp/claude-0/s/806760049319/scratchpad/ep27/folha.sh n28pN <q1,q2,...> 0.35` (≤ 14 quadros por vez; quadro = 30 × segundos; 1 no meio de cada plano + 1 no golpe) → abra `/tmp/claude-0/s/806760049319/scratchpad/ep27/n28pN.jpg` com Read e **olhe de verdade**: texto cortado, sobreposição, vazio, mão solta, personagem flutuando, rosto coberto, ovelha faltando. Corrija. No máximo 4 rodadas. Não renderize mp4.
- Relatório final em ≤ 8 linhas: planos (início + o que mostra), o que ficou fraco e o caminho da folha.

## Direção por parte

### PARTE 2 — item 1, OS TRÊS REIS (INI.i1 → INI.cta; blocos I1, I1b, I1c, I1d) · `planos2.tsx`
- **I1**: o `Presepio28` da vó em close nos três reizinhos de barro; em "três" eles tremem e a ovelha cutuca um.
- **I1b**: Mateus escrevendo (idoso de túnica, pena) e a ovelha espiando; "uns magos": as coroas das figurinhas voam e viram turbantes, e o número deles muda sozinho: 2, 4, 12 (fila crescendo, contador com "?"); "Três foram os presentes": ouro, incenso e mirra batem na mesa um por palavra (`Presente28` gigantes).
- **I1c**: calendário/folhinhas voando com os magos de `Camelo28` atravessando o deserto de dia, o bebê do lado crescendo; "entraram na casa": `Ref26` "MT 2:11", porta da `CasaBelem28` se abre; em "Casa!" a ovelha aponta as paredes; "dois anos": `Menino28` de pé, andando sozinho, e o queixo dos magos cai. `Ref26` "MT 2:16".
- **I1d**: ternura: os magos ricos, um a um, ajoelham diante do `Menino28` (no colo ou ao lado de `MARIA2`); o mais velho põe a cabeça no chão; o menino toca o turbante dele. A ovelha ajoelha junto. Imagem linda, segurar 1 s.

### PARTE 4 — item 2, O ESTÁBULO (INI.i2 → INI.i3; blocos I2, I2b, I2c, I2d, I2e) · `planos4.tsx`
- **I2**: a ovelha levanta o telhado do estábulo do presépio como tampa e olha pra câmera, sem graça; a `Vo` atrás com a colher de pau, sobrancelha franzida.
- **I2b**: `Folha26` "LUCAS 2:7" e a ovelha com `Lupa26` procurando; a cada "Não tem" uma peça do teatrinho some com um pop: estábulo desmonta, `Burrinho28` sai andando ofendido com malinha, a porta do hospedeiro cai e não tem ninguém atrás. Engraçado, uma peça por frase.
- **I2c**: `CasaBelem28` cheia de parentes dormindo sentados/apertados de dia, Maria e José procurando espaço; Maria deita o `Bebe28` na `Manjedoura28`. Silêncio visual, luz quente.
- **I2d**: "comida do bicho": o `Boi28` chega pra comer e para, cheira o bebê, recua com respeito; "O Rei do mundo chegou": a sombra/projeção de uma coroa e um trono dourado aparece na parede e some; sobra só o cocho com o bebê. GOLPE da parte.
- **I2e**: hoje, de dia: família simples, mesa pequena com pão, uma velinha e poucos pratos, alguém escondendo a mesa da câmera do celular com vergonha; a ovelha senta, serve e todos sorriem; atrás, a mesma luz da manjedoura.

### PARTE 5 — item 3, 25 DE DEZEMBRO (INI.i3 → INI.i4; blocos I3, I3b, I3c, I3d) · `planos5.tsx`
- **I3**: calendário gigante de parede com o 25 num coração vermelho; em "dezembro" a folhinha descola e cai na cabeça da ovelha.
- **I3b**: a ovelha vira páginas da `BibliaGrande` procurando a data, de óculos, e só sai mariposa/poeira; "não dá o dia, nem o mês": os números caem do calendário; "trezentos anos depois": linha do tempo de papel com um carimbo longe, `Ref26` "SÉC. 4".
- **I3c**: dois cristãos numa mesa, um com gorro e árvore, outro sem nada, se olhando torto; Paulo (idoso, careca, barba, pergaminho; `grep -rn "PAULO" src/episodios`) entre os dois; `Folha26` "ROMANOS 14:5" "CADA UM TENHA *CERTEZA*". Neutro, sem dizer quem está certo. A ovelha vira a cabeça de um pro outro.
- **I3d**: "Pode montar": `ArvoreNatal` se monta; "Pode não montar": a árvore desmonta igual; "não vale brigar": tio e cunhado puxando a mesma coxa de peru, a ovelha tira a coxa dos dois e os dois riem e se abraçam.

### PARTE 6 — item 4, FALTA NO PRESÉPIO (INI.i4 → INI.final; blocos I4 a I4e) · `planos6.tsx`
É o golpe emocional do vídeo. Tempo, silêncio visual, luz quente.
- **I4**: `SalaVo28` com `Presepio28 tira={["reis","estabulo"]} vazio={1}`: o lugar vazio tracejado pulsa; a ovelha e a `Vo` olham as duas de perto, curiosas.
- **I4b**: a câmera entra no presépio e ele vira real: Maria, José, o bebê; depois `CampoBelem28` ao amanhecer, `ANJO2` à direita na luz, os três `PASTORES28` de queixo caído com as ovelhas; `Ref26` "LC 2:11"; em "pra vocês" o anjo aponta pros pastores e a luz cai neles.
- **I4c**: pastores com roupa remendada, mãos calejadas; correm pelo campo, o menino pastor na frente; chegam primeiro à manjedoura e param na porta, com vergonha da roupa suja; Maria chama com a mão.
- **I4d**: "Então falta você": alguém de hoje (moça ou rapaz comum, roupa de trabalho, mochila, cara de cansaço, `elenco6` seu) parado do lado de fora, olhando o lugar vazio ao lado da manjedoura; a ovelha pega na mão e leva; ajoelha no contorno tracejado, que acende e some. A mochila aberta no chão com conta, remédio e foto (a vida do jeito que está).
- **I4e**: "a casa tava arrumada": flash da casa bagunçada dessa pessoa (louça, brinquedo, sofá torto) de dia; "a casa precisava dele": a luz da manjedoura entra nessa casa pela porta e ela fica quente, com a bagunça ainda lá. `Placa` "*PRECISAVA* DELE". Segurar.

### PARTE 7 — final (INI.final → fim; blocos F1, F2, F3) · `planos7.tsx` (sem letreiro no canto)
- **F1**: sobre o `Presepio28`, uma peça sai por frase: "rei" (os três saem marchando), "estábulo" (o telhado voa), "a data" (a folhinha 25 sai voando); em "Só não pode faltar ele" sobra só a manjedoura com o `Bebe28`, close, luz. Texto curto por frase.
- **F2**: "não pode faltar você": o plano abre e tem gente de todo tipo em volta da manjedoura (a `Vo`, `Beto`, `Carla`, criança, pastor, a pessoa da parte 6 se houver) e a ovelha olhando pra câmera, batendo a pata no lugar vazio ao lado dela: vem. A imagem mais bonita do vídeo.
- **F3**: volta o humor: a `Vo` na `SalaVo28` com o celular, digita com um dedo e manda no grupo "FAMÍLIA"; os balõezinhos do grupo explodem de resposta ("??", "KKKK", "NÃO CONCORDO"); em "quem vai discordar primeiro" a vó olha pra câmera com cara de esperta e a ovelha come pipoca/panetone. Nos últimos 0,5 s uma coroinha de barro de rei sai voando pra cima até x=960, y=430 (a próxima imagem, no recomeço, é o quadro 0 com as coroas no ar). `Placa` "MANDA *NO GRUPO*" pequena no canto de cima.
