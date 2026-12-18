# Curto 07 — API do elenco da cozinha (elenco_cozinha.tsx)

Importe de `src/curtos/07-castigo/elenco.tsx` (reexporta o 05, o 06, o elenco_eliseu e este arquivo).
A folha de modelo fica em `src/curtos/07-castigo/dev/folhaCozinha.tsx` (composição `FolhaCozinha`, 10 páginas). A folha montada está em `/tmp/claude-0/s/749217150687/scratchpad/cozinha/folha_cozinha.jpg` e as páginas soltas em `.../cozinha/q0000..q0009.jpg`.
Tudo em **coordenadas de TELA 1080×1920**, salvo indicação. `a` = segundos. Ids de SVG: prefixo `cz` (ou o `id` que você passar; repita o mesmo `id` em `parte="fundo"` e `parte="luz"`).
As peças soltas **já trazem `filter="url(#t2)"`**: não embrulhe de novo.

## Luz (madrugada ↔ quente)
- O parâmetro `luz` vai de 0 a 1: 0 é a madrugada azul fria e 1 é a luz quente dourada. O cenário é desenhado em cores de dia e tingido por uma matriz de cor, como no curto 05. Para animar a transição, interpole `luz`.
- `NaCozinha({ id, luz, forca=.55, children })` põe qualquer personagem ou objeto na mesma luz do cenário.
- `matrizCozinha(luz, forca)` devolve os multiplicadores [R, G, B].

## Cenário
`CozinhaMadrugada({ a, luz=0, lampada=.3+.7·luz, vizinhaLuz=0, vizinha?, naRua?, amanhecer=0, janelaAberta=0, hora=3, min=0, parte="tudo"|"fundo"|"luz", id="cz" })`
- O que tem na cena:
  - à esquerda: geladeira retrô (com bilhete "pagar"), armário aéreo, utensílios e bancada com pia;
  - no centro: lâmpada pendente;
  - à direita: fogão com chaleira, janela grande e relógio em cima da janela.
- Use em camadas: `parte="fundo"` → mesa/personagens → `parte="luz"`. A parte "luz" tem o cone da lâmpada com poeira, o luar e o brilho quente, e fica por cima dos personagens.
- `vizinha`: o que aparece na janela da vizinha, recortado no vidro dela. A mesinha da vizinha cobre tudo abaixo de y 734. Exemplo: `<g transform="translate(900 768) scale(.42)"><Ovelhinha pose="sentado" …/></g>` e a nuvenzinha dela `NuvemCastigo s .16` em (900, 644).
- `naRua`: desenhado do lado de fora, depois da casa da vizinha e antes da moldura da nossa janela. Serve para o aviãozinho já fora de casa.
- `janelaAberta` 0..1: a folha grande abre pra fora, com dobradiça à direita.
- `amanhecer` 0..1: o céu da janela clareia.
- Micro-movimentos com `a`: cortinas, lâmpada balançando ±1,2°, poeira na luz e estrelas piscando.
- `hora`/`min`: o relógio de parede do cenário (3:00 por padrão).

## Mesa e Carneiro
- `MesaCozinha({ luz, toalha=true, naMesa?, sobreMesa?, id })`: mesa com toalha xadrez vermelha.
  - `naMesa` é tingido com a luz.
  - `sobreMesa` NÃO é tingido. Use para o carimbo PAGO, o recibo e o que precisa brilhar.
- `CarneiroNaMesa({ id, a, luz, forca=.5, expr="triste", olhar?, boca?, orelha?, vira, incl, piscar?, reacao, cabecaNasMaos, escreve, alivio, olhaCima, maoE?, maoD?, objE?, objD?, mesa=true, cadeira=true, toalha, naMesa?, sobreMesa?, camada="tudo"|"corpo"|"bracos" })`
  - É o Carneiro do curto 05, SOZINHO e de moletom cinza-azulado (capuz nos ombros e cordões). A cabeça é o `Carneiro` original; o pijama fica escondido por um recorte.
  - Ordem de desenho: cadeira → tronco → cabeça → MESA (+`naMesa`) → braços → `sobreMesa`.
  - Estados, todos 0..1 e misturáveis:
    - `cabecaNasMaos`: cotovelos na mesa, cascos nas bochechas, cabeça desce.
    - `escreve`: lápis na mão direita mexendo com `a`, a esquerda segura o papel e o olhar vai para a mesa.
    - `alivio`: os ombros caem e os braços abrem. Combine com expr "doce" ou "feliz".
    - `olhaCima`: a cabeça sobe e as pupilas olham pra cima.
  - A piscada é automática quando `piscar` não é passado.
  - `maoE`/`maoD` usam as coordenadas locais do Carneiro (CASAL_REF). Para levar um ponto local para a tela, use `carneiroTela([x, y])`.
  - Para usar sem a mesa embutida: `mesa={false}`, ou `camada="corpo"` → seu objeto → `camada="bracos"`.

## COZ (coordenadas)
| Chave | Valor |
|---|---|
| teto, chão | `teto` 158 · `chao` 1420 |
| `mesa` | tampo y 1140 (trás) → 1205 (frente), `topo` 1180, bainha 1300, x 85..995, `centro` [540, 1172], pés 1690 |
| `carneiro` | `pes` [540, 1325], `s` 2.3 (efetivo 2,415), `cabeca` [540, 861], `olhos` y 869, `boca` y 924, `topo` 692, `testa` [540, 822], `ombros` [[414, 1045], [666, 1045]], cabeça com orelhas x 290..790 |
| `nuvem` | [540, 608] com `quedaNuvem` 514: a base encosta no topete e as gotas vão até o tampo |
| `lampada` | `teto` [540, 150], `cupula` [540, 432], `lamp` [540, 478] |
| `relogio` | `c` [855, 236], `r` 70 |
| `janela` | x 690, y 400, w 330, h 480; bandeira até y 500; `centro` [855, 690] |
| `vizinha` | vidro x 820, y 630, w 160, h 120; `centro` [900, 690]; `mesa` 734; `pes` [900, 768]; `escala` .42 |
| `naMesa` | `conta` [215, 1168], `exame` [862, 1168], `caneca` [944, 1180], `papel` [520, 1176], `lista` [640, 1205] (borda da frente), `recibo` [700, 1190]. Os braços dele ocupam x 330..750. |
| outros | `lixo` [150, 1760] (no chão), `pia` [235, 1000], `fogao` [950, 1000], `geladeira` x −70..160 com topo 560 |

## Peças soltas (origem e props)
- **`NuvemCastigo({ a, s=1, chuva=1, queda=360, carimbo, racha, espreme, raio, rosto="bravo"|"triste"|"nenhum", texto="CASTIGO", id })`**
  - Origem no centro; largura ≈ 320·s. As gotas caem de y 58 até 58+`queda` (local) e respingam no fim.
  - `carimbo`: o carimbo vermelho cai grande e bate; o impacto em ≈ .55 amassa a nuvem.
  - `racha`: o carimbo racha em zigue-zague e as metades caem.
  - `espreme`: até .55 a nuvem é apertada dos lados (fica alta e cinza); de .55 a 1 vira um tufo que some com "poof". A chuva para sozinha.
  - `raio`: raiozinho com clarão.
  - Para a nuvenzinha pequena use s .45 (item 1) ou s .16 (vizinha).
- **`ContaPapel({ carimbo: "VENCIDA"|"PAGO"|null, k, amassa, a, s, rot, titulo="CONTA", valor="R$ ——", id })`**
  - Origem no centro; 240×320.
  - Para PAGO (dourado), passe `a` para a faixa de brilho passar. O halo e as cintilas aparecem com k > .55.
  - `amassa` faz o conteúdo sumir e o papel virar um bolo.
  - Mande um `id` único por conta.
- **`ExameEnvelope({ s, rot, texto="EXAME" })`**: origem no centro; 300×200; cruz vermelha pequena.
- **`CanecaCozinha({ a, quente, s, rot, cheia=true })`**: origem no centro da base; altura 104. `quente` liga a fumacinha. ⚠ `Caneca` já existe no curto 06, por isso o nome.
- **`RelogioParede({ hora, min, r=84, s, t2=true })`**: origem no centro. Aceita valores fracionados (ex.: `min` 22.5).
- **`CestaLixo({ dentro?, balanca, s })`**: origem na base; altura 170; a boca fica em y −170 com ±92 de largura. `dentro` é desenhado entre o fundo e a frente da cesta.
- **`BolaPapel({ r=40, rot, s, seed })`**: origem no centro.
- **`PocaChuva({ k, a, s })`**: poça com ondinhas.
- **`Lapis({ rot=38, s })`**: origem no ponto de pegada; a ponta fica pra baixo-esquerda.
- **`ListaErros({ rola, itens, apaga, risca, comprimento=500, larg=280, a, s, id })`**
  - Origem no meio da borda de cima da tira. Ponha em `COZ.naMesa.lista` (borda da frente da mesa).
  - Com `rola` 0 o rolo está deitado em cima da mesa; com 1 chega a `comprimento` (≈ chão com s .9–1).
  - Itens à mão, 42 px, a cada 58 px (o 1º em y 52): cabem 8 itens com 500.
  - `risca`: risco vermelho item a item.
  - `apaga`: os itens viram cintilas douradas que sobem.
  - Para "a lista se enrola de volta", baixe `rola` até 0.
- **`Recibo({ sai, rasga, comprimento=470, titulo="RECIBO", texto="PECADO", a, s, id, maquina=true })`**
  - Origem no centro da base da maquininha (190×240, fenda em y −242).
  - A tira sobe com `sai`. O texto anda com a ponta de cima: "RECIBO" a 44 px e "PECADO" (50 px) a 170 px da ponta.
  - `rasga`: de 0 a .5 o X vermelho é riscado; de .55 a 1 o pedaço de cima rasga e cai de lado. O X só aparece se `sai` já tiver mostrado o "PECADO", ou seja, se o comprimento visível for ≥ 230.
- **`EnvelopeCobranca({ x, murcha, de?, texto="COBRANÇA", a, s, id })`**
  - Origem no centro; 560×360; flutua com `a`.
  - `de="DEUS"` escreve "DE: DEUS" no canto.
  - `x`: dois riscos vermelhos.
  - `murcha`: o envelope achata, desbota, gira e cai ~160 px.
- **AviaoPapel:** já existe no curto 05 (`AviaoPapel({ rastro, a, cor })`, centro, ~170 de largura, bico para +x). Use esse.

## Armadilhas
- **Nomes:** não existe `Caneca` neste arquivo (é do 06); use `CanecaCozinha`. O `Glow` vem do 06. Nenhum nome daqui repete os do 05, do 06 ou do Eliseu: o `tsc` passou com 0 erros no projeto todo.
- **Ids repetidos:** duas `CozinhaMadrugada` ou dois `CarneiroNaMesa` no mesmo quadro (recortes, picture-in-picture) precisam de `id` diferentes. Os pares `parte="fundo"` e `parte="luz"` usam o MESMO `id`. Duas `ContaPapel` ou `ListaErros` também precisam de `id` diferentes.
- **Personagem sem tinta:** o `CarneiroNaMesa` já tinge a si mesmo (`luz`, `forca`). Outros personagens em cena (Jesus, por exemplo) NÃO são tingidos: envolva em `NaCozinha` com forca baixa, ou deixe sem tinta, se for a luz de Deus.
- **Luz e personagens:** `parte="luz"` usa `mixBlendMode: screen` e blur em formas grandes, e fica por cima dos personagens. Isso é intencional (cone e poeira passam na frente dele).
- **Carimbo PAGO:** dentro de `naMesa` ele fica tingido. Para brilhar dourado de verdade, ponha em `sobreMesa`.
- **Letreiro:** o letreiro do gancho (cartão em y ≈ 300–570) cobre a lâmpada e o topo da nuvem em `COZ.nuvem`. Se precisar da nuvem toda visível com o letreiro, desça a câmera ou o letreiro.
- **Legenda:** a faixa de legenda (y 1480–1560) cai no chão xadrez e nas pernas da mesa; a `ListaErros` com `rola` 1 chega a ≈ y 1700. Não há texto nosso ali, só o papel.
