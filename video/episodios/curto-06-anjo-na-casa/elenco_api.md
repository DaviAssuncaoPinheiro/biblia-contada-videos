# Curto 06 — API do elenco novo (elenco_casa*.tsx)

Importe tudo de `src/curtos/06-anjo-na-casa/elenco.tsx` (reexporta o curto 05 inteiro + elenco_casa). Folha de modelo: `dev/folhaCasa.tsx` (composição `FolhaCasa`, 10 páginas; JPGs em /tmp/claude-0/s/749217150687/scratchpad/folhaCasa/F0000..F0009.jpg — abra para ver).
Origem = pés (0,0) salvo indicação; `a` = segundos (só pisca/chama/estrelas/bandeira/respiração).

## Filho (`elenco_casa_filho.tsx`)
- `Cordeirinho({ id, expr?: ExprFilho, pose?: "pe"|"sentado"|"ajoelhado", maoE?, maoD?, vira?, incl?, olhar?, boca?, objE?, objD?, orelha?, piscar?, reacao?, camada?: "tudo"|"corpo"|"bracos", sombra? })` — ExprFilho = feliz|ri|dorme|sonho|reza|surpresa|medo|sono|boceja|fala. Pijama azul-claro com estrelas; escala 0,72 interna.
- `CordeirinhoDeitado({ id, expr="dorme", lado=1, incl, vira, olhar, boca, piscar, leao=true, travesseiro=true, cobertor=true, comprimento=330, queda=62, a, camada?: "tudo"|"cabeca"|"cobertor"|"braco" })` — origem = centro da cabeça. `refDeitado(lado=1, incl?)` → { testa, boca, topo, cobertorY, leao, rx, ry }.
- `Leaozinho({ s?, corpo?, expr?: "feliz"|"dorme", rot? })`. Ajudantes: `estrela5`, `COR_FILHO`, `ESCALA_FILHO`.
- `FILHO_REF`: altura ≈167, cabeca [0,−108], testa [0,−134], ombroY −62, ombroX 29, cinturaY −19, ajoelhadoDesce 22, alcance 69, `maos.{parado, reza, acena, bracosAbertos, abraco, olhos}`.

## Anjo e objetos (`elenco_casa_anjo.tsx`)
- `Anjo({ id, expr?: ExprAnjo, pose?: "pe"|"sentado", maoE?, maoD?, objE?, objD?, asasAbertas?: 0..1, bate?, vira?, incl?, olhar?, boca?, piscar?, banquinho=true, a?, brilho?, sombra?, reacao? })` — ExprAnjo = atento|arregalado|sorri|feliz|pisca|boceja|sono|fala|doce|firme.
- `ANJO_REF`: altura 296, cabeca [0,−214], olhosY −206, bocaY −178, aureola [0,−300], ombroY −146, ombroX 44, alcance 120, sentadoDesce 20, asaMeia 250; maos: parado [±66,−96], acena [[−66,−96],[118,−222]], lanterna […,[92,−128]], lanternaAlto […,[92,−236]], caneca [−30,−112], gole [−22,−168], boceja [−44,−168], guarda [±74,−100], bracosAbertos [±118,−200], joinha […,[96,−150]].
- `Lanterna({ luz=1, a, s, brilho=170, parte?: "tudo"|"objeto"|"luz", id, rot })` — origem no topo da alça (pendurada). `LANTERNA` = {chama [0,66], altura 112, larg 58}.
- `Caneca({ a, vapor, s, espelha, rot })` (origem na alça) · `Banquinho({ s })` (`BANQUINHO.assento` −64).
- `BarracaAnjo({ monta=1, luz=1, lanterna?, a, s, id, poste=true })` — monta 0–.22 estacas · .2–.45 varetas · .45–.82 lona sobe · .8–1 bandeira. `BARRACA` = {larg 380, topo [0,−300], porta [0,−84], gancho [−222,−198], bandeira [6,−380], estacas [...], anjo [250,34]}.
- `Glow({ id, cx, cy, rx, ry?, cor, op?, miolo? })` — luz radial segura dentro de `url(#t2)`.

## Cenários (`elenco_casa_cenarios.tsx`)
- `CasinhaNoite({ a, janelas: [n,n,n], porta, luaK=.72, luaRosto: "dorme"|"acordada"|"nenhum", luaTouca, chuva, raio, fumaca, naJanela?: [node?,node?,node?] (recortado no vidro), noCeu, noQuintal, naFrente, id })`. `luaNoCeu(k)` → posição da lua no arco; `LuaRosto({ r, rosto, touca, a })`.
- `CASA`: chao 1240, porta [460,1240], vaoPorta {x0 398,x1 522,y0 1012,y1 1240}, anjoPorta [585,1262] com escalaAnjo .6, quintal [838,1432] (barraca) com escalaBarraca .78, janelas [0] sala {x196,y958,w140,h136} · [1] sótão redonda {cx460,cy842,r52} · [2] quarto do filho {x584,y958,w140,h136}, centroJanela [[266,1026],[460,842],[654,1026]], chamine [664,700], centro [520,1080] raio 520, cumeeira [460,660], lua [813,510], cerca 1640, portao {x0 370,x1 500}, frente [300,1470].
- `QuartoFilho({ a, luz="escuro"|"abajur"|LuzCena, para, k, aceso, porta=.12, filho?: Partial<CordeirinhoDeitadoProps>|false, cobertor, atrasDaCama, sobreFilho, naCadeira (coords da cadeira), balanca, naFrente, id })`.
- `MaeNaCama({ camada: "corpo"|"bracos"|"tudo", mao=1 (0 = mão na beira da cama → 1 = casco na testa; animável), luz, para, k, forca=.8, id, …OvelhinhaProps })` — use em 2 partes: `atrasDaCama={<MaeNaCama camada="corpo" …/>}` e `sobreFilho={<MaeNaCama camada="bracos" …/>}`.
- `CamaFilho({ naCama, sobreCobertor, cobertor, corpo, semCobertor, id })` · `AbajurLua({ aceso, parte, id, a })` · `CadeiraBalanco({ balanca: -1..1, sentado, manta, s })` (`CADEIRA` = {assento −150, sentado [0,−112], encostoTopo −430, larg 240}).
- `QFILHO`: parede 1200, porta {x0 46,x1 262,y0 520,y1 1200}, criado [346,1238], abajur [346,1038], cama [436,1480], cabecaFilho [586,1218] escalaFilho 1.55, testa ≈ [571.4,1193.0], cobertor 1252, maeAoLado {pes [770,1320], s 1.5, incl −12, vira −.45}, cadeira [196,1640], janela {x640,y320,w290,h320}, tapete [560,1680], brinquedos {blocos [770,1640], barquinho [930,1700]}, relogio [470,700].

## Armadilhas aprendidas
- Não use blur `bri2`/`nev2` nem `mixBlendMode` em formas pequenas dentro de grupo com `filter="url(#t2)"`: viram caixas duras. Use `Glow`.
- Ovelhinha em `camada="bracos"` dentro de filtro corta o topo das mangas — `MaeNaCama` já resolve com um rect invisível que aumenta a caixa do filtro.
- Anjo na porta: `scale(CASA.escalaAnjo)` em `CASA.anjoPorta`, lanterna com `maoD = ANJO_REF.maos.lanterna[1]`.
