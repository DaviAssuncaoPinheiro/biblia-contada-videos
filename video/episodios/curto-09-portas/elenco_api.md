# Curto 09 — API do elenco das portas (`elenco_portas.tsx` + `quadro0.tsx`)

Importe de `src/curtos/09-portas/elenco.tsx` (reexporta os curtos 05–08 + `elenco_portas`) e, para o quadro 0, de `src/curtos/09-portas/quadro0.tsx`.
Folha de verificação: `src/curtos/09-portas/dev/folhaPortas.tsx` (composição `FolhaPortas`, 6 páginas). Imagens: `/tmp/claude-0/s/806760049319/scratchpad/folha9/F0000..F0005.jpg` (meia escala) e `G0000/G0002/G0005.jpg` (escala 1).
```
ENTRY=src/curtos/09-portas/dev/folhaPortas.tsx node tools/stills.mjs FolhaPortas <prefixo> 0,1,2,3,4,5 0.5
```
`a` é o tempo em segundos: tudo o que ondula, pisca ou sobe anda com ele. As peças **já trazem `filter="url(#t2)"`**, então não embrulhe de novo. É preciso `<TintaDefs/>` + `<Defs2/>` no svg raiz (a montagem já põe).
Ids de SVG: prefixo `e9`. **Duas peças iguais no mesmo quadro precisam de `id` diferentes**, inclusive na dissolução entre planos.

## Quadro 0 / loop (`quadro0.tsx`)
```tsx
{ de, cam: CAM_QUADRO0, cena: (a) => <CenaQuadro0 a={a} golpe={...} />, hud: (a) => <PlacaQuadro0 a={a} /> }
```
- `CAM_QUADRO0`: empurra de 1,04 a 1,10 ao longo do plano, em volta de (520, 1000). O x é 520, e não 540, para a cabeça da Sombra não cortar na esquerda.
- `CenaQuadro0({ a, golpe = .22, recua = 0, sombra?, cupula = 1, dourada = 0, id = "q0" })` monta o `ExteriorCasa9` com a Sombra em pose "golpe" (garra 1, brilho .9).
  - `golpe` 0..1 é o progresso do impacto em `CASA9.impacto`: estalo, raios, faíscas, ondas e rachadinhas. Com 0 ou 1 não há faísca.
  - Para o 2º golpe em "não" (0,63), anime `golpe` de 0 a 1 em ~0,5 s.
  - `recua` 0..1 empurra a Sombra 60 px para trás. Para "casa" (1,63), combine com `sombra={{ pose: "recua", queimada: 1 }}`.
  - `sombra` sobrescreve qualquer prop da Sombra.
  - `dourada` é para o F2, com a casa toda dourada.
- `PlacaQuadro0({ a, de = -10, ate? })`: Letreiro9 "O DIABO NÃO / PODE ENTRAR" (a 2ª linha em vermelho, tam 88) em (540, 380), ocupando y ≈ 272–488 e x ≈ 185–895.
  - Com o `de` padrão já aparece no quadro 0, sem pop.
  - No F2, passe `de` para ela pipocar em "não" (47,44).
- `TITULO_PLACA` = ["O DIABO NÃO", "PODE ENTRAR"].
- Para o **loop**, o último quadro do F2 deve usar `CenaQuadro0` + `PlacaQuadro0` com a mesma câmera em z ≈ 1,04 e `golpe` ≈ .22.

## CASA9 (coordenadas de TELA do exterior)
A CasinhaNoite do curto 06 em `translate(367 372) scale(.68)`. Use `CASA9.tela([x,y])` para levar um ponto de `CASA` (06) para a tela.

| Chave | Valor |
|---|---|
| `chao` | 1215 (base da casa) |
| `frente` | 1270 (onde a Sombra pisa) |
| `cerca` | 1487 |
| `porta` | [680, 1215] |
| `vaoPorta` | x 638–722, y 1060–1215 |
| `janelas` (centros) | sala [548, 1070] · sótão [680, 945] · quarto [812, 1070] |
| `cumeeira` | [680, 821] |
| `chamine` | [818, 848] |
| `lua` | [835, 667] (luaK .62) |
| `cupula` | `{ cx 680, cy 1236, rx 345, ry 525 }`: topo em y 711; borda esquerda x 335 no chão e x ≈ 426 em y 881 |
| `buraco` | `{ x0 622, x1 738, y0 1026, y1 1236 }`: o vão em forma de porta, na frente da porta da casa |
| `sombra` | `{ x 72, y 1270, s 1.12 }` (pose golpe) |
| `impacto` | [432, 881] (onde a garra bate) |
| `placa` | [540, 380] |
| `cam` | `{ z0 1.04, z1 1.1, x 520, y 1000 }` |

Para saber onde a garra encosta, use `bordaCupula(c, x)` (y da borda na coluna x) e `ladoCupula(c, y, -1|1)` (x da borda esquerda ou direita na altura y).

## ExteriorCasa9
`ExteriorCasa9({ a, janelas=[1,1,1], porta=0, cupula=1, impacto?, buraco=0, dourada=0, frio=1, atras?, naFrente?, porCima?, id })`
- Tela cheia com sangria, desenhada nesta ordem:
  1. céu azul-roxo estrelado, colinas, árvores secas em silhueta e a casa (com fumacinha);
  2. frio roxo e névoa rasteira fora da cúpula, vinheta e poça de luz quente;
  3. `atras`, depois a cúpula e os vagalumes;
  4. `naFrente` (a Sombra vai aqui), depois as moitas do primeiro plano;
  5. o golpe (`impacto`, sempre por cima da Sombra), por último `porCima`.
- `cupula`: 0 tira a cúpula.
- `buraco` 0..1 abre o vão-porta, que cresce do pé para cima.
- `dourada` 0..1: luz quente transbordando (F1/F2).
- `frio` 0..1: tinta roxa e névoa do lado de fora.
- H3: `buraco` 0→1, e a Sombra com `SombraRasteja` como "pé": ponta em `CASA9.buraco`, pés em y ≈ 1240 (veja a página 3 da folha).

## Sombra (o diabo)
`Sombra({ a, pose="pe", s=1, olhos=1, sorriso=1, garra=0, queimada=0, vira=1, opacidade=1, brilho=0, aura=1, id })`
- Fumaça roxo-preta sem rosto humano:
  - cabeça grande com chifrinhos, olhos de brasa (com Glow) e sorriso de lua torto com um dentinho;
  - braços de fumaça com garras e corpo de cintura fina abrindo numa poça que ondula;
  - tufos e faíscas subindo, aura roxa.
- Origem = base no chão. A altura é ≈ 620·s (rasteja ≈ 360).
- Poses:
  - `"pe"`: em pé, parada.
  - `"golpe"`: braço da frente erguido e garra pra frente.
  - `"espia"`: inclinada pra frente, mão perto da cabeça, olhar de lado.
  - `"rasteja"`: baixa, garras no chão.
  - `"estende"`: braço reto pra frente, para pegar "VANTAGEM" ou o pé no vão.
  - `"ri"`: olhos ^^, boca aberta e tremendo. Use no F1, rindo do lado de fora.
  - `"recua"`: inclinada pra trás, boca em zigue-zague e olhos apertados. Combine com `queimada`.
- `garra` 0..1 abre e alonga as garras. `queimada` 0..1: a mão da frente escurece e solta fumaça e brasinhas. `olhos` 0..1: brilho (0 = apagados). `sorriso` 0..1: tamanho da boca.
- `brilho` 0..1: contraluz dourada do lado para onde ela olha. Use perto da cúpula ou da luz de Deus.
- `vira=-1` espelha para olhar para a esquerda.

**`SOMBRA_REF`** (coordenadas locais com s = 1 e vira = 1; na tela: `[x + px·s·vira, y + py·s]`):

| pose | cabeca | olhos | garra (ponta da mão da frente) | mao (punho) | garraTras |
|---|---|---|---|---|---|
| pe | [0, −462] | [12, −468] | [161, −99] | [172, −150] | [−172, −150] |
| golpe | [111, −448] | [124, −450] | [331, −347] | [279, −350] | [−80, −201] |
| espia | [200, −405] | [213, −404] | [370, −418] | [364, −366] | [−52, −202] |
| rasteja | [35, −209] | [48, −213] | [327, 63] | [300, 18] | [196, 11] |
| estende | [75, −456] | [88, −459] | [464, −254] | [413, −267] | [−139, −189] |
| ri | [−73, −459] | [−63, −468] | [−3, −209] | [44, −229] | [−92, −222] |
| recua | [−136, −438] | [−128, −448] | [52, −552] | [68, −503] | [−309, −335] |

Também: `SOMBRA_REF.altura` 620, `alturaRasteja` 360, `poca` 240 (meia largura da poça no chão), `boca[pose]`.
A cabeça tem raio ≈ 146×124 e os chifres sobem ≈ 170 acima do centro da cabeça. A respiração e o tremor do "ri" mexem ±3 px (não estão na REF).

## Peças soltas
- **`SombraRasteja({ a, k, comprimento=520, olhos=1, altura=1, id })`**
  - Fumaça rastejando no chão com olhinhos de brasa, sorrisinho e garrinhas na ponta.
  - Origem = rabo no chão; avança para +x até `comprimento·eo(k)`. Altura ≈ 64, com a "cabecinha" da ponta ≈ 118.
  - Espelhe com `scale(-1 1)`.
  - Use para "entra por baixo da porta" (A2) e "o pé no vão" (H3).
  - `pontaRasteja(k, comprimento)` dá a posição dos olhinhos.
- **`OlhosNoEscuro({ a, pares, acesos, espalha=1, cabecas=true, id })`**
  - Origem = centro da área (≈ 600×420 com espalha 1).
  - `acesos` vai de 0 a N, e o valor fracionário anima o pop + clarão do par seguinte. Para E4: `acesos = ir(a, sete, sete + 1.2, 0, 7)`.
  - Cada par pisca sozinho.
  - `cabecas` desenha as silhuetas de cabeça com chifrinhos atrás dos olhos.
- **`CupulaLuz({ a, cx, cy, rx, ry, forca=1, impacto?: {x,y,k}, buracoPorta?: {x0,x1,y0,y1,k}, parte="tudo"|"cupula"|"impacto", id })`**
  - Meia-elipse com a base em (cx, cy).
  - Tem borda brilhante (só strokes e Glow, sem blur), meridianos leves, faixa de luz subindo, reflexo de vidro, cintilas e anel no chão.
  - `parte="cupula"` desenha a barreira e o brilho, as ondas e as rachadinhas do golpe. `parte="impacto"` desenha só os raios e as faíscas, para ir por cima da Sombra.
  - O `ExteriorCasa9` já faz essa separação de camadas.
- **`PortaClose({ a, abre=0, macaneta=0, luzFora="noite"|"dia", luzDentro=1, fumacaFresta=0, olhosFora=0, mao=0, id })`**
  - Tela cheia 1080×1920: parede listrada, lambri, arandela acesa à esquerda (≈ [110, 600]), batente creme, tapete e assoalho.
  - **PORTA**: vão x 260–820, y 300–1300; chão em 1300; dobradiça à esquerda. A folha vem para a câmera em perspectiva (abre 1 = 95°).
  - `abre`: com .6 a fresta fica em x ≈ 576; com 1 a folha vira uma faixa encostada à esquerda. `frestaPorta(abre)` dá o x da fresta; `pontoPorta(abre, u, v)` dá qualquer ponto da folha.
  - A maçaneta é uma alavanca dourada em (u .875, v .56): com a porta fechada fica em [750, 860]. `macaneta` 0..1 baixa a alavanca 38°.
  - `mao` 0..1: o casco do Carneiro (`MaoCasco` "ele", manga de pijama azul-petróleo listrada) entra de baixo-direita e segura a alavanca. Ela acompanha o giro e a abertura.
  - `fumacaFresta`: fumaça subindo pela fresta e névoa roxa rasteira espalhando no chão (até y ≈ 1530).
  - `olhosFora`: a Sombra ("espia", vira −1, s 1.4) espiando no escuro lá fora, com os olhos e o sorriso acendendo. Só aparece no vão.
  - Luz fria no chão e um risco de luz na fresta quando `abre` < .4.
- **`RastreadorPortas({ a, abertas: [n,n,n,n], douradas=0, visivel=1, id })`**: HUD, fora da câmera.
  - Cartão em x 88–366, y 266–368, com 4 portinhas numeradas.
  - `abertas[i]`: a portinha range (tremidinha enquanto abre) e abre com a dobradiça à esquerda. Lá dentro aparecem olhinhos e sai fumaça roxa.
  - `douradas` 0..1: de 0 a ≈ .6 todas fecham; de .35 a 1 acendem douradas com brilho e estrelinhas.
  - `visivel` 0..1: pop de escala (com overshoot).
  - **`RASTREADOR`**: `slots` [[126,318],[193,318],[260,318],[327,318]], `card` {x0 88, x1 366, y0 266, y1 368}, `centro` [227, 317]. É o destino do carimbo que voa.
- **`Letreiro9({ a, de, ate?, linhas: [l1, l2?], destaque?, cor=vermelho, x=540, y=420, tam?, rot=-2, id })`**
  - Cartão creme torto que pipoca em `de` e encolhe até sumir em `ate`.
  - `destaque` é o trecho pintado em `cor`; procura sem diferenciar maiúscula/minúscula e pode ser a linha inteira.
  - A fonte se ajusta: no máximo 104 px, texto até 620 px, cartão até 720 px, então com x 540 o cartão vai de 180 a 900.
  - Altura = linhas·tam + 40 (2 linhas a 104 ≈ 250 px). Para dourado legível no creme, use `cor="#c98a1a"`.
- **`CarimboRef({ a, de, ate?, txt, x, y, rot=-8, s=1, cor=vermelho, id })`**
  - Selo retangular de tinta vermelha com borda dupla e falhas de tinta.
  - Cai grande em `de − .14`, amassa, solta respingos e assenta em ≈ `de + .36`.
  - Largura ≈ letras·29 + 64, altura 100.
- **`FumacaRoxa({ a, x, y, k=1, s=1, n=5, sobe=190, espalha=50, id })`**: tufos lobados roxos que sobem e somem em loop. `k` = quantidade/opacidade.

## Armadilhas
- **Fundo da casa:** o `ExteriorCasa9` estende o céu, as colinas, o chão e a cerca para a esquerda da CasinhaNoite com as MESMAS cores (sem costura), e recorta a sangria dela em x local −206 e y 2128. Não ponha uma CasinhaNoite solta neste enquadramento: use o `ExteriorCasa9`.
- **Câmera:** o fundo estendido vai até x ≈ −380 de tela. Até zoom ≈ 0,75 centrado em 540, não aparece borda.
- **Margens:** a cabeça da Sombra do quadro 0 vai até x ≈ 32. Com o zoom 1,10 em x 520 ela fica dentro (borda visível em 29). Não use câmera centrada em x > 540 no quadro 0.
- **Golpe e camadas:** o golpe precisa de `impacto.k` entre 0 e 1 (exclusivo). Se você desenhar a `CupulaLuz` à mão, use `parte="cupula"` antes da Sombra e `parte="impacto"` depois, senão as faíscas ficam atrás da garra.
- **Ids:** cada `Sombra` cria vários clipPaths (`${id}co`, `${id}ca`…). Duas Sombras sem `id` próprio quebram os recortes. O mesmo vale para `OlhosNoEscuro`, `CupulaLuz` (máscara do vão) e `PortaClose` (recorte do vão).
- **Vão da cúpula:** a máscara cobre a cúpula inteira com 300 px de folga. Ela não recorta a Sombra nem a casa: para o "pé no vão", desenhe a `SombraRasteja` em `naFrente`, que fica por cima da cúpula.
- **Mão na porta:** a manga da `MaoCasco` tem 1200 de comprimento para sair do quadro. Com câmera em zoom alto no close da maçaneta, confira se o fim da manga não aparece.
- **Letreiro × rastreador:** um Letreiro9 em y 420 ocupa ≈ y 300–540 e x 180–900, e ENCOSTA no rastreador (x 88–366, y 266–368). Pela decupagem, o rastreador some (`visivel` → 0) enquanto houver letreiro ou placa no topo. A alternativa é descer o letreiro para y ≥ 470.
- **Legenda:** no exterior, a faixa da legenda (y 1320–1440) cai no gramado, logo acima da cerca (1487). No `PortaClose`, cai no assoalho e na névoa. Não há texto nosso nessas faixas.
- **Blur:** nada aqui usa blur em forma pequena dentro de `url(#t2)`. Os brilhos são `Glow`, e as bordas da cúpula são strokes empilhados.
- **tsc:** `npx tsc --noEmit -p .` passou sem erros.
