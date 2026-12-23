# Brief dos agentes de cena — Ep. 34 "4 coisas que você LEVA pro céu"

Código: `/home/user/biblia-contada-videos/video/src/episodios/34-o-que-voce-leva-pro-ceu/`. Composição `Levar34Mudo` (1920x1080, 30 fps, 3:57). **Vídeo produzido SEM voz por enquanto**: os tempos das palavras são estimados e a voz real entra depois, por isso TODO corte e golpe precisa ser preso às palavras (`w("BLOCO","palavra",n)`), nunca a segundos fixos. Tempos: `episodios/34-o-que-voce-leva-pro-ceu/PALAVRAS.txt`. NÃO gere áudio, não mude o roteiro.

## Tom (o dono cobra)
- **TUDO DE DIA, claro, colorido. NADA assustador, NADA mórbido.** O tema é "morrer", mas na tela é uma VIAGEM: mala, esteira, balcão de embarque, porta do céu. Sem caixão, sem túmulo, sem fantasma, sem doente em estado feio.
- Humor visual nos itens 1 a 3; o item 4 é ternura (o copo d'água).
- Fio condutor: a mala/raio-X (`Mala34`, `RaioX34`, `Carimbo34`). Volta 1 vez por item: a coisa que "passa" entra na mala daquele número (azul=1, amarela=2, verde=3, vermelha=4) e o raio-X acende "PASSA".
- **A ovelhinha aparece em TODO plano**, fazendo algo com sentido (é a funcionária do embarque / companheira de viagem). É a marca do canal.
- A pata da ovelha nunca tampa o olho ou a boca dela. O rosto de Jesus nunca fica tampado.
- Muito caprichado: cenário completo em camadas, objetos com detalhe, ação clara, reação dos personagens.

## Leia antes (nesta ordem, sem ler o resto do projeto)
1. `planos1.tsx` deste episódio (gancho pronto) e `src/episodios/33-o-que-o-diabo-nao-sabe/planos6.tsx`: molde de qualidade, código e ritmo.
2. `comum.tsx` (`w`, `wf`, `suave`, `salta`, `lerp`, `k01`, `pulso`, `boca`, `V`, `Ov`, `Ps`, `push`, `ET`, `INI`, `D`) e `kit34.tsx` (elenco para `<Ps {...X}>`: `FAZENDEIRO34`, `DORCAS34`, `VIUVAS34[0..3]`, `ANDRE34`, `PEDRO34`, `GREGOS34[0..1]`, `PAULO34`, `RICO34`, `LAZARO34`, `DISC32[...]`, `IDOSA32`, `MAE30`, `FILHO30`, `JESUS2`; componentes `Rafa`, `Bia`, `Tio`, `Ze`, `Nair`; cenários `Ceu32`+`PortaCeu`+`ChaoNuvem`, `Casarao34` (portão no meio), `Campo27`, `Praia27`, `Mar32`, `Sala33`, `CasaEstrada30`, `Trigal30`; peças `Mala34`, `Esteira34`, `RaioX34` (fundo → coisa → frente), `Balcao34`, `Carimbo34`, `Painel34`, `Casa34`, `Carro34`, `Tv34`, `Dinheiro34`, `Celeiro34`, `Saco34`, `Feixe33`, `Tunica34`, `Nome34` (crachá), `CopoAgua34`, `Rebanho33`, `Coracao32`, `BarcoG32`, `Mesa`, `MaoDeus30`+`LuzMao30`; texto `Placa`, `Balao`, `Folha26`, `Ref26`; `FundoRaios`, `Raios27`). Leia o comentário acima de cada peça antes de usar. Kit desenhado: `/tmp/claude-0/s/806760049319/scratchpad/ep27/kit34.jpg`; gancho: `n34p1.jpg` na mesma pasta.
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
- NÃO rode `tsc` (trava a máquina). Confira a sintaxe com `npx esbuild src/episodios/34-o-que-voce-leva-pro-ceu/planosN.tsx --log-level=error > /dev/null`; tipos eu confiro no fim. Rode UMA folha por vez.
- Folha de quadros (rode da pasta `video/`): `ENTRY=src/entradas/ep34.tsx COMP=Levar34Mudo bash /tmp/claude-0/s/806760049319/scratchpad/ep27/folha.sh n34pN <q1,q2,...> 0.35` (≤ 14 quadros por vez; quadro = 30 × segundos; 1 no meio de cada plano + 1 no golpe) → abra `/tmp/claude-0/s/806760049319/scratchpad/ep27/n34pN.jpg` com Read e **olhe de verdade**: texto cortado, sobreposição, vazio, mão solta, personagem flutuando, rosto coberto, ovelha faltando. Corrija. No máximo 4 rodadas. Não renderize mp4.
- Relatório final em ≤ 8 linhas: planos (início + o que mostra), o que ficou fraco e o caminho da folha.

## Direção por parte
Primeiro leia o texto e os tempos dos seus blocos em `episodios/34-o-que-voce-leva-pro-ceu/roteiro.json` e `audio/words.json`.
### PARTE 2 — item 1, O QUE VOCÊ DEU (INI.i1 → INI.cta; blocos I1 a I1g, ~44 s) · `planos2.tsx`
- **I1**: a mala azul "1" aberta; o `Rafa` tenta guardar uma TV; a ovelha troca por uma `Tunica34` embrulhada de presente; carimbo LIBERADO.
- **I1b**: `FAZENDEIRO34` todo feliz no meio do trigo; `Celeiro34` transbordando; "derrubar tudo": o celeiro velho desmonta como recorte de papel; "um celeiro maior": sobe um celeiro GIGANTE que não cabe na tela. `Ref26` "LUCAS 12:18".
- **I1c**: ele de rede/poltrona com frutas, montanha de sacos (`Saco34`) atrás; `Balao` "DESCANSA, COME, *BEBE*".
- **I1d**: uma malinha de viagem aparece do lado dele e o painel de embarque chama (`Painel34` "AGORA"): ele olha surpreso; "vai ficar pra quem?": plaquinha "PRA *QUEM?*" espetada no celeiro gigante, a ovelha sozinha sem entender. Nada mórbido.
- **I1e**: `DORCAS34` costurando perto da janela com linha e agulha, pilha de roupas; entrega a túnica a uma viúva (abraço); depois a casa cheia: `VIUVAS34` mostrando cada uma a sua roupa (seguram a `Tunica34` na frente), olhos molhados. `Ref26` "ATOS 9:39".
- **I1f**: contraste em 2 planos: um baú fechado vazio, ninguém olha × as roupas no alto; "Pedro orou": `PEDRO34` de joelhos à beira da cama arrumada, luz da janela; "abriu os olhos": GOLPE alegre: Dorcas senta na cama sorrindo, viúvas pulam.
- **I1g**: "não compra o céu": alguém tenta pagar no `Balcao34` com `Dinheiro34`; a ovelha empurra o dinheiro de volta; "foi Jesus": Jesus à direita mostra o bilhete "PAGO" (cruz pequena no bilhete); "vai na frente e te espera lá": o presente sobe pela esteira de nuvem e já está na porta do céu te esperando. Segurar.
### PARTE 4 — item 2, QUEM VOCÊ TROUXE (INI.i2 → INI.i3; blocos I2 a I2h, ~52 s) · `planos4.tsx`
- **I2**: a mala amarela "2" abre e de dentro sai uma pessoa sorrindo (humor: `Bia` sai da mala acenando); a ovelha leva um susto.
- **I2b**: foto dos doze (`DISC32` + Jesus) na praia; seta/círculo em cima do `ANDRE34` lá no canto, espremido; `Placa` "QUEM É *ESSE?*"; "não conta nenhuma pregação": púlpito vazio com teia; ovelha com lupa.
- **I2c**: André vê Jesus (à direita) e sai CORRENDO; puxa `PEDRO34` pela mão, que vem tropeçando com a rede de pesca; `Balao` "VEM VER *QUEM EU ACHEI!*"; Jesus de braços abertos. `Ref26` "JOÃO 1:41".
- **I2d**: 1) André trazendo o menino (`FILHO30` com túnica antiga: use `Ps` pequeno) com a cesta de 5 pães e 2 peixes; 2) André conduzindo os `GREGOS34` até Jesus. Mesma pose (puxando pela mão) nos dois: a repetição é a graça.
- **I2e**: 3 quadrinhos lado a lado com André sempre puxando alguém; batida curta em cada um; carimbo "DE NOVO!".
- **I2f**: `Placa` "O IRMÃO ERA *PEDRO*"; Pedro falando pra multidão: contador subindo até *3.000*, cabecinhas enchendo a praça; depois a câmera mostra o André lá no fundo, sorrindo, com a ovelha. "Começou num convite": um bilhetinho "VEM VER" caindo na água e as ondas se abrindo (ou dominó).
- **I2g**: `PAULO34` com uma coroa dourada; dentro da coroa, no lugar das pedras, rostinhos sorrindo. `Ref26` "1 TS 2:19".
- **I2h**: hoje: `Bia` manda mensagem "VEM COMIGO?" / leva o `Rafa` pela mão até a igreja clara; ele estava triste e agora está de pé, sorrindo; na porta do céu, os dois chegam juntos com a mala amarela; PASSA. Terno. Segurar.
### PARTE 5 — item 3, SEU NOME (INI.i3 → INI.i4; blocos I3 a I3g, ~45 s) · `planos5.tsx`
- **I3**: mala verde "3": dentro um crachá `Nome34` brilhando.
- **I3b**: `Casarao34` com festa nas janelas; `RICO34` com mesa cheia, colar; a câmera desce/corta pro portão: `LAZARO34` sentado no chão do lado de fora, pratinho vazio, cachorro bonzinho encostado nele (Lc 16:21); a ovelha divide o pão com ele. SEM ferida à mostra. `Ref26` "LUCAS 16".
- **I3c**: a ovelha com `Lupa26` procura o nome do rico: crachá dele com "?" ; vira a página, procura embaixo do tapete; "Não tem"; "Jesus não falou".
- **I3d**: PLANO-CHAVE: o crachá do mendigo vira e aparece "LÁZARO" (GOLPE, luz). Close no rosto dele emocionado. "Em nenhuma outra parábola": estante/varal de quadrinhos das parábolas (semeador, filho pródigo, samaritano) com crachás em branco, só um com nome.
- **I3e**: tela dividida: AQUI (todo mundo aponta e acena pro rico, ninguém vê Lázaro) × NO CÉU (todo mundo chama Lázaro com faixa "LÁZARO!", e do outro lado o crachá "?"). Não mostre inferno.
- **I3f**: raio-X vermelho três vezes, rápido: crachá "DIRETOR", celular com "1 MI SEGUIDORES", placa "FAMÍLIA IMPORTANTE": cada um volta com carimbo FICA.
- **I3g**: "onde você trabalha, ninguém sabe o seu nome": `Tio` de uniforme limpando o corredor, pessoas passam sem olhar; Jesus à direita, com o `Rebanho33`, chama: `Balao` com "SEU *NOME*"; o `Tio` levanta o rosto, sorri; crachá dourado (`Nome34` ouro). `Ref26` "JOÃO 10:3". Segurar.
### PARTE 6 — item 4, O QUE NINGUÉM VIU (INI.i4 → INI.final; blocos I4 a I4h com J1, ~45 s) · `planos6.tsx`
Golpe emocional: planos de até 3,5 s, rostos grandes, luz quente, poucas palavras na tela.
- **I4/I4b**: mala vermelha "4" com cadeado; `Ze` coça a cabeça; ela abre só uma frestinha e sai luz.
- **I4c**: 1) corredor claro de hospital: `Bia` dormindo sentada de mãos dadas com a `IDOSA32` na cama (cobertor colorido, janela de sol); 2) mesa simples: `Nair` divide o último prato no meio com um vizinho; 3) mensagem "TÔ CONTIGO" chegando na hora certa no celular do `Rafa` triste.
- **I4d**: 1) `MAE30` cansada com criança no colo dormindo, varal e louça atrás, de manhã; 2) `Tio` de olhos fechados orando com a foto de alguém que o machucou (foto rasgada e colada com fita).
- **I4e**: "Ninguém bateu palma": plateia de cadeiras vazias, só a ovelha batendo palma baixinho; "ninguém postou": celular sem curtida; "você já esqueceu": a mãe de novo, levantando e indo trabalhar.
- **I4f + J1**: Jesus à direita, sentado, com um `CopoAgua34` na mão, criança pequena na frente dele; close dele falando (`boca(a,"J1")`), só o copo e o rosto. `Ref26` "MATEUS 10:42".
- **I4g**: PLANO MAIS BONITO: uma estante enorme e clara no céu, cheia de COPINHOS brilhando, cada um com uma etiqueta (HOSPITAL, PRATO, MENSAGEM, COLO, PERDÃO); a câmera anda pela estante; Jesus coloca mais um. Segurar. É o plano que faz o vídeo: gaste as rodadas de folha aqui.
- **I4h**: `Folha26` "HEBREUS 6:10"/"DEUS NÃO *ESQUECE*"; depois a `MAE30` chega na porta do céu, Jesus entrega a ela a mala vermelha cheia de copinhos, ela põe a mão na boca, a ovelha abraça a perna dela.
### PARTE 7 — final (INI.final → fim; blocos F1, F2, ~15 s) · `planos7.tsx`
- **F1**: as 4 malas passando na esteira, uma por frase, com imagem NOVA em cada uma (roupa; gente; crachá; copinho) e o raio-X dando PASSA; em "Deus viu", luz na quarta.
- **F2**: "alguém que fez muito por você": `Rafa` olha a foto da mãe no celular (`MAE30`), digita "EU REPAREI. *OBRIGADO*", envia; corta rápido pra ela lendo e sorrindo emocionada; nos últimos ~0,6 s a tela emenda com o quadro 0 (`import { cena1 } from "./planos1"`; por exemplo a mala da esteira vira a mala da ovelha; anime até ficar idêntico a `cena1(0)`), porque o vídeo reinicia em loop. O último quadro tem que ser quase igual ao primeiro.
