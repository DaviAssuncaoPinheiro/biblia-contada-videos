# Curto 08 — API do elenco do mar (elenco_mar.tsx)

Importe de `src/curtos/08-oracao-rapida/elenco.tsx`, que reexporta os curtos 05, 06 e 07 e este arquivo.
A folha de verificação é `src/curtos/08-oracao-rapida/dev/folhaMar.tsx` (composição `FolhaMar`, 8 páginas). A folha montada está em `/tmp/claude-0/s/749217150687/scratchpad/mar/folha_mar.jpg` e as páginas soltas em `.../mar/q0000..q0007.jpg`.
`a` é sempre o tempo em segundos e todo movimento automático (ondas, chuva, balanço, pingos, cintilas) anda com ele. Os ids de SVG começam com `mr`; passe um `id` diferente quando houver duas peças iguais na tela.
As peças **já trazem `filter="url(#t2)"`**, então não embrulhe de novo. Tudo precisa de `<TintaDefs/>` + `<Defs2/>` no svg raiz.

## Quadro 0 / loop (`MAR_QUADRO0`)
Este é o enquadramento do quadro 0 e também o do último quadro, para o loop. Coordenadas de tela:
```tsx
<g transform={câmera 1.08→1.16 em volta de (540, 1100)}>
  <MarTempestade a={a} raio={…} parte="fundo" horizonte={960} raioX={230} raioY={380} />
  <g transform="translate(540 2040) scale(3.2)"><PedroNaAgua a={a} agua={.3} braco={1} expr="pavor" olhar={[-1,-2]} /></g>
  <MarTempestade a={a} parte="frente" frente={1660} />
</g>
<g transform="translate(540 420)"><PlacaTresPalavras a={a} titulo={["A ORAÇÃO MAIS RÁPIDA","DA BÍBLIA"]} slots={[null,null,null]} pulsos={[1.79,1.91,2.03]} /></g>   ← HUD, fora da câmera
```
- `MAR_QUADRO0` = `{ horizonte 960, raioX 230, raioY 380, pedro {x 540, y 2040, s 3.2, agua .3, braco 1}, frente 1660, placa [540, 420], cam {z0 1.08, z1 1.16, x 540, y 1100} }`.
- Com câmera 1,16, a ponta dos dedos erguidos fica em y ≈ 600, abaixo da placa (que vai de 275 a 565), e a mão fica dentro da tela (x < 1000).
- A linha d'água do close (agua .3) cai em y ≈ 1467, logo acima da faixa da legenda. Ali só há água.
- O raio do quadro 0 deve ir de 0,85 a 0 entre a 0 e 0,25.

## Cenário
### `MarTempestade({ a, calma=0, raio=0, parte="tudo", id="mrMar", horizonte=860, frente=1640, onda=0, chuva=1, raioX=230, raioY=horizonte−560 })`
- Coordenadas de tela, com sangria de x −380..1460 e y −420..2320. Aguenta zoom de câmera ≥ 0,85 e rotação.
- `parte`:
  - `"fundo"`: céu em degradê, 4 camadas de nuvens pesadas, raio, 5 bandas de mar com cristas de espuma creme e a chuva fina de trás.
  - `"frente"`: duas ondas grandes da frente, borrifo e chuva grossa. Vai **por cima** dos personagens e cobre o corpo do Pedro.
  - `"chuva"`: só a chuva grossa.
  - `"tudo"`: fundo + frente.
- Use em camadas: `parte="fundo"` → personagens → `parte="frente"`, repetindo o **mesmo `id`**.
- `calma` (0 → 1): tempestade de noite → mar calmo amanhecendo. Ondas baixam, a espuma vira risquinhos, a chuva some (some de vez em .7), as nuvens abrem e ficam rosadas e o sol brilha no horizonte. Interpole para "o mar começa a acalmar".
- `raio` (0..1): zigue-zague amarelo-branco + clarão azul só no céu (screen .42) + reflexo no mar. A imagem continua legível em 1.
- `onda` (0..1): a onda da frente cresce e sobe ~280 px. É "a onda grande que passa na frente". As cristas da frente ficam em ≈ `frente − 150` (com onda 0).
- `horizonte`: 960 no close, 800–860 em plano médio.

### `RaioCeu({ k=1, x, y0, y1, desvio=−60, larg=20, seed=3, galhos=true, id })`
Raio solto em coordenadas de quem chama, com glow azul. Use se quiser um raio em outro lugar além do raio do `MarTempestade`.

## Personagens
### `PedroNaAgua({ a, agua=.3, braco=1, expr="pavor", molhado=1, olhar=[0,1], id="mrPd", lw=3, alvo?, balanca=1, susto? })`
- Close do peito pra cima, em coordenadas **locais da Pessoa2**: pés (invisíveis) na origem, rosto em y −298. Escala do close: 3,2.
- `agua`: 0 = linha d'água na cintura (y −150), 1 = no queixo (y −246). A linha é ondulada e corta o corpo por clipPath. Embaixo d'água o corpo aparece apagado (op .16). Em volta vêm anel de espuma, anéis de onda e salpicos.
- `braco`: 0 = braço direito embaixo d'água, 1 = erguido com a mão aberta. A mão esquerda bate na água sozinha.
- `expr`:
  - `"pavor"`: olhos arregalados com pupila, sobrancelha de medo, boca aberta com dentes e língua, gotas e risquinhos de susto.
  - `"grita"`: olhos apertados >< e boca enorme. Use no "Senhor, salva-me!".
  - `"alivio"`: olhos fechados e boca aberta pequena.
  - `"sorri"`.
- `olhar`: desloca as pupilas, só no pavor (±4).
- `alvo`: põe a mão direita num ponto local, por exemplo segurando a mão de Jesus.
- `molhado`: cabelo grudado já vem sempre; este valor controla os pingos do cabelo, da barba e da mão e a roupa escurecida.
- `lw`: 3 no close (≈10 px na escala 3,2). Use **4** em plano médio (escala ~1,9) para casar com a Pessoa2.
- **Para virar para o outro lado**, embrulhe em `scale(-1 1)`. O `alvo` continua local, então espelhe o x. Veja a página 3 da folha.

**`PEDRO_AGUA` (pontos locais):**

| Chave | Valor |
|---|---|
| `rosto` | [0, −298] |
| `olhos` | y −300 |
| `boca` | [0, −262] (de onde sai a `OndaSom` do grito) |
| `topo` | −366 |
| `queixo` | −230 |
| `ombroD` / `ombroE` | [±52, −224] |
| `linhaAgua(agua)` | y da linha d'água |
| `mao(braco)` | posição da mão direita |
| `maoErguida` / `dedosErguida` | [98, −385] / [112, −440] |
| `meiaLargura` | 62 |

Para passar para a tela: `[x + px·s, y + py·s]`.

### `PedroAndandoAgua({ a, afunda=0, olhaOnda=0, expr?, id="mrPa", balanca=1 })`
- Pedro de corpo inteiro (Pessoa2 PEDRO2, pés na origem = superfície da água, altura ≈ 372). Escala sugerida: 1,2–1,6.
- `afunda` 0..1: pés → joelhos (.5) → cintura (1). Use `afundaPedro(afunda)` para saber a profundidade local (0..150).
- Os braços abrem para equilibrar conforme afunda.
- `olhaOnda` 0..1: a cabeça vira e inclina para a ESQUERDA. Ponha a onda gigante à esquerda dele.
- `expr` automático: calmo → espanto → clama. Passe `expr` para forçar.
- Inclui anéis e espuma na água.

### `JesusNaAgua({ a, estende=0, puxa=0, brilho=1, expr="calmo", id="mrJs", maoE?, vento=1 })`
- Jesus (JESUS2) em pé sobre a água, com os pés na origem = superfície.
- Inclui aura dourada, ondulações douradas sob os pés, cintilas, a ponta da faixa vermelha voando e a barra da túnica balançando (`vento`).
- `estende`: braço direito para frente/baixo. `puxa`: o braço sobe (puxando).
- `maoJesusAgua(estende, puxa)` dá a mão direita em coordenadas locais (ex.: (1, .6) → [≈141, −207]).

### `BarcoDiscipulos({ a, balanco=1, s=1, id="mrBc", vela=true })`
- Origem no centro do casco, na linha d'água. Largura ≈ 380·s. Altura até o mastro ≈ 300·s.
- Vela rasgada com furo e ponta solta batendo. Quatro discípulos assustados, com as mãos agarradas na borda.
- O casco é recortado na linha d'água e leva espuma em volta.
- Use `balanco` 0..1 (≈ .15 no mar calmo). Ao fundo, s .55–.7.

## Mãos
### `MaosClose({ a, toque=0, id="mrMc", variante="A", raio=0, estouro?, calma=0 })`
- Tela cheia (1080×1920, sem buracos), com o próprio mar no fundo, luz dourada e chuva por cima.
- Variante A: Jesus desce do alto à esquerda e o braço do Pedro sai da água embaixo.
- `toque`:
  - 0: separadas.
  - .6: quase tocando (~110 px).
  - .8: dedos encostando.
  - **≥ .8**: troca para o AGARRÃO. A mão de Jesus fecha no pulso e o braço do Pedro sobe 70 px até 1.
- `estouro` 0..1: respingo radial + faíscas douradas saindo do agarrão. Por padrão vale .3 quando toque = 1, para a folha. **Na cena, anime `estouro` de 0 a 1 em ~0,5 s a partir do HIT.**
- `variante="B"`: o outro ângulo. A cena é espelhada e girada 18°: Jesus vem da direita, Pedro de baixo à esquerda, e a mão de Jesus fica inteira abaixo da placa. Serve para o quadro 0 do `PLANOS_GANCHO_B` (toque ≈ .55, raio .85 + placa) e para o close de "estendeu" no item 1.
- `MAOS_CLOSE` (tela, variante A):

| Chave | Valor |
|---|---|
| `pulsoPedro` | [600, 1180] (puxado: [600, 1110]) |
| `pega` | [616, 1199] |
| `pulsoJesus0` / `pulsoJesus8` | [60, 250] / [332, 590] |
| `agua` | 1600 |
| `escala` | 6 |

### Mãos soltas
- `BracoJesus({ a, abre=1, brilho=1, comp=260, lw=2, pele, id, lado=-1 })`: manga creme larga + mão aberta + glow e cintilas.
  - Origem no punho, dedos para +x, a manga vai até −comp.
  - Para "a mão de Jesus entra do alto à esquerda" no close do Pedro: `translate(230 560) scale(3.4)` com rotação ~0–50°, como na página 1.
- `MaoAberta({ pele, lw=3, abre=1, lado=1, molhada=0, curva=0 })`: mão do estilo, com origem no punho e dedos para +x.

## Placa e cronômetro
### `PlacaTresPalavras({ a, titulo:[l1,l2], slots, entra=[], pulsos=[], larg=860, id="mrPl", cor2=vermelho })`
- Desenhada **centrada em (0,0)**. Altura `PLACA_ALTURA` = 286 (±143); largura `larg`; rot −2.
- É o cartão creme do Letreiro (tintaFixa, sombra, traço 7).
- Título em Londrina: linha 1 escura, linha 2 vermelha, 70 px. Se o título for longo, a fonte encolhe sozinha.
- Caixinhas: 3 de ≈ 249×92.
  - `slots[i] = null`: "?" dourado pulsando.
  - `slots[i]` com palavra: ela entra com pop (overshoot) + glow + 4 cintilas em `a ≥ entra[i]`, e a caixa fica dourada clara.
  - A fonte da palavra se ajusta à caixa ("SENHOR" e "AJUDA" cabem a 60+ px).
- `entra` vazio = palavra já presente.
- `pulsos[i]`: pulo do "?" (sobe 14 px e cresce 35%) no tempo dado. Ex.: `[1.79, 1.91, 2.03]`.
- Para entrar ou sair, o módulo faz scale/translate por fora (ex.: "desce um pouco, fica menor e some aos 4,9").

### `Cronometro({ a, gira=0, texto?, s=1, id, corTexto })`
- Cronômetro de bolso dourado, com origem no centro do mostrador (r 70). Com a coroa, vai até y −130. A etiqueta pendurada fica embaixo à direita (até ≈ x +200, y +130).
- `gira`: 0 = parado (ponteiro fixo). Em 1 dá 4 voltas/s, com rastro vermelho, riscos de velocidade e tremidinha.
- `texto` exemplos: "1 s", "3 s", "2 s", "10 min…".

## Peças extras
- `Respingo({ k, r=160, n=14, seed, cor, lw, anel=true })`: gotas saindo em círculo e um anel de espuma. k 0→1 = estoura e some. Origem no centro.
- `OndaSom({ a, k=1, dir=−90, abre=40, alcance=260, n=3, cor=ouro, lw=4 })`: arcos dourados saindo da origem, para o grito ou a oração. Em escala 1, ponha em `PEDRO_AGUA.boca` convertido para a tela (veja `Grito` na folha) com `dir` ≈ −70.
- `GotaMar({ s, lw, op })`: gota solta.
- `MAR_COR`: cores (espuma, chuva, gota, ouro, raio, clarão…).

## Armadilhas
- **Ids repetidos:** dois `MarTempestade` diferentes no mesmo quadro (picture-in-picture, por exemplo) precisam de `id` diferentes. O par fundo/frente usa o MESMO `id`. Dois `PedroNaAgua`, `JesusNaAgua`, `MaosClose` ou `PlacaTresPalavras` na tela também precisam de ids próprios: o clipPath da linha d'água usa o id.
- **Nomes:** nenhum nome daqui repete os dos curtos 05/06/07 (`tsc` limpo). Não existe `Relogio`/`Caneca` aqui. O cronômetro é `Cronometro`.
- **Espessura do traço:** o `PedroNaAgua` usa `lw` local. Fora do close (escala < 2,5) passe `lw={4}`, senão o traço fica fino perto da Pessoa2.
- **Corpo embaixo d'água:** fica apagado e transparente. Se a câmera mostrar muito abaixo da linha d'água, cubra com `parte="frente"` (`frente` ≈ linha d'água + 150 a 250).
- **Placa × rastreador:** a placa ocupa y 275–565 em (540, 420). Enquanto ela estiver na tela, o rastreador some (regra da decupagem).
- **Legenda:** no close a linha d'água fica em y ≈ 1467, rente à faixa 1480–1560. Ali só tem água e espuma, sem texto nosso.
- **Luz de Deus:** a aura e os glows usam gradiente radial, sem filtro, e podem ficar dentro de grupos com t2.
