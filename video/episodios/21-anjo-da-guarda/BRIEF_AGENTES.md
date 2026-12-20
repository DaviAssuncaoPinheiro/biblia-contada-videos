# Brief comum dos agentes de cena — Ep. 21 "Quase acidente? Não foi sorte." (VERTICAL)

Repositório: `/home/user/biblia-contada-videos`. Código: `video/src/episodios/21-anjo-da-guarda/`. Composição: **`Anjo21Mudo`** (1080×1920, 30 fps, 146,0 s = 4380 quadros, 0..4379). Narração pronta e conferida (não gerar áudio, não gastar ElevenLabs).

O dono do canal pediu **capricho máximo** e vetou **qualquer cena de noite**. O ep. 20 floppou com quadro 0 parado e "cara de desenho infantil": aqui cada plano precisa de AÇÃO clara, contraste alto e leitura instantânea no celular.

## Leia antes de escrever qualquer linha
1. `claude/roteiro-21-anjo-da-guarda.md`, a seção **PRODUÇÃO** no fim: lições, roteiro de cor e **decupagem com o tempo real de cada fala**. Siga a decupagem da sua parte; pode melhorar o que estiver fraco, mas mantenha a ideia de cada linha.
2. `video/.claude/skills/estilo-mascote/SKILL.md`: traço, `Ovelha2`, `Pessoa2` (presets `JESUS2`, `PROFETA2`, `PEDRO2`, `REI2`, `CRIANCA2`, `ANJO2`…), cenário v2 (`src/estilo/v2/*`).
3. `src/estilo/dinamica.tsx`: `acao`, `amassa`, `arco`, `balanco`, `congela`, `tremor`.
4. Molde de código (mesmo motor, episódio anterior): `src/episodios/20-maldicao-de-familia/` (`cenasGancho.tsx`, `cenasItem1.tsx`…: estrutura de `Plano`, âncoras `w()`, câmera, hud, SFX). Copie o padrão de lá.
5. Peças do ep. 21 (prontas, **NÃO EDITAR**; se precisar de mudança, peça no relatório):
   - `comum.tsx`: `Plano` (`{ de, cam?, cena, hud?, html?, xfade?, flash?, escuro? }`), `w(bloco, palavra, n)`, `T`, `TF`, `ir`, `pk`, `PopIn`, `Etiqueta`, `amassa`, `balanco`, `tremor`, `JESUS2`, `ANJO2`, `PELE`, `SEGURA`, `leve()`, e a paleta do ep. 21: `CEU_DIA`, `CEU_DIA2`, `SOL`, `NUVEM`, `ASFALTO`, `ASFALTO_S`, `FAIXA`, `CALCADA`, `CALCADA_S`, `TUNICA_ANJO`, `LUZ_ANJO`, `OURO_ANJO`, `DESERTO`, `DESERTO_S`, `VINHA`, `VINHA_S`, `MURO`, `MURO_S`, `PEDRA_CELA`, `PEDRA_CELA_S`, `LUZ_CELA`, `CALVARIO`, `CEU_MANHA` (+ as antigas `DOURADO`, `OURO_ANTIGO`, `AURORA`, `L`, `VERM`).
   - `elenco21.tsx`: **`Hud21`** (rastreador das 4 histórias: 1 JACÓ / 2 BALAÃO / 3 PEDRO / 4 "?"→"VOCÊ"), `RASTRO`, `HUD_POS`.
   - `quadro0.tsx`: `CenaQuadro0`, `PlacaQuadro0`, `CAM_QUADRO0`, `estadoQ0(t)`, `Q0`, `TITULO_PLACA` (o agente do GANCHO é o dono; os outros só importam).
   - `cenasCTA.tsx` (CTA pronto, de T.Q1 − 0,17 até T.I2a − 0,12), `montagem.tsx`, `index.tsx`.
   - Letreiro de topo: `Letreiro9` de `src/curtos/09-portas/elenco_portas.tsx` (`a, de, ate, linhas, destaque, x, y, tam, id`). Referência bíblica: **`CarimboRef`** do mesmo arquivo (`a, de, ate?, txt, x, y, rot?, s?, id`).

## Elenco fixo (todas as partes usam OS MESMOS desenhos)
- **"Você" = a Ovelha de camiseta verde-água com coraçãozinho:** `OvelhaFam papel="voce"` de `src/episodios/20-maldicao-de-familia/elenco20.tsx` (props da Ovelha2: `expr`, `maoE`, `maoD`, `olhar`, `incl`, `passo`, `vira`, `reacao`…). Sempre reconhecível.
- **O anjo da guarda de HOJE (rua, sinal, final) = o anjinho do curto 06:** `Anjo` de `src/curtos/06-anjo-na-casa/elenco_casa_anjo.tsx` (cachinhos loiros, auréola, túnica creme com faixa dourada, asas; poses "pe"/"sentado"; expressões atento/sorri/feliz/firme/doce…; `asasAbertas`, `bate`, `brilho`). É fofo de propósito: o anjinho segurando um carro é a imagem que faz compartilhar.
- **Anjos das histórias bíblicas (Jacó, Balaão, Pedro, as legiões, o trono)** = anjo adulto `Pessoa2` com o preset `ANJO2` (ou o `Anjo` do ep. 14: `src/episodios/14-trombetas-nao-sao-o-fim/elenco.tsx`). Espada de fogo: `EspadaFogo` (`src/episodios/09-nao-tenha-medo/elenco.tsx`). Asas extras: `AsasM` (ep. 06), `Asas` (ep. 05).
- **Jesus** = `Pessoa2` + `JESUS2`, sempre do lado DIREITO, calmo.
- Reaproveite antes de desenhar (`grep -rn "export const <Nome>" src`): `Burro` (19/elenco_item3, base pra jumenta), `Soldado` (curtos/06-anjo-na-casa/elenco_eliseu), `Portao` (12/elenco), `Trono` (19/elenco_item3), `LivroGrande` (07-juizo-final/elenco), `Corrente20`/`Grilhao20` (20/elenco20), `Cruz20` (20/elenco_final), `Cruz` (13/elenco), `CruzMonte` (05/cenas), `Moedas` (08/elenco), `CarroChuva` (curtos/08-oracao-rapida/elenco_final, carro de frente), `Pergaminho2`, cenários em `src/estilo/v2/cenario2.tsx`.

## Seus arquivos (só estes)
- `cenas<Parte>.tsx` da sua parte (substitua o provisório) e quantos `elenco_<parte>.tsx` novos precisar (o do gancho também é dono de `quadro0.tsx`).
- Exporte exatamente `PLANOS_<PARTE>: Plano[]` e **`SFX_<PARTE>: { t: number; sfx: string; forca?: number }[]`**.
- Não faça commit nem push. Não edite arquivos de outra parte nem os compartilhados. Não mexa em `Root.tsx`.

## Tempos (s) — tudo ancorado em palavra com `w("BLOCO", "palavra", n)`; nada de segundo solto
H1 0,00 ("Não" 1,31) · H2 4,34 · H3 12,75 · H4 18,48 · I1a 23,43 · I1b 26,46 · I1c 32,47 · I1d 39,65 · **Q1 42,50 (CTA pronto)** · I2a 50,58 · I2b 54,05 · I2c 61,15 · I2d 64,55 · I2e 69,68 · I3a 75,37 · I3b 78,62 · I3c 84,99 · I3d 91,22 · I3e 98,18 · O1 102,70 · O2 109,59 · I4a 113,89 · I4b 118,01 · I4c 126,56 · I4d 130,90 · M1 135,21 · F1 140,78 · fim da fala 144,64 (vídeo acaba em 145,99).
Palavras com tempo: `video/episodios/21-anjo-da-guarda/audio/words.json` (`words[]` com `text`, `start`, `end`, `block`). O normalizador de `w()` tira acento e pontuação; confira o `n` de palavras repetidas (ex.: "anjo", "o", "e", "de", "não", "você", "obstáculo", "Tiago", "Pedro", "dele").

## Limites de cada parte (o 1º plano começa exatamente aí; o próximo módulo começa no fim)
| Parte | Arquivo | Começa | Termina |
|---|---|---|---|
| Gancho | `quadro0.tsx` + `cenasGancho.tsx` | 0 (o 1º plano é o QUADRO 0) | T.I1a − 0,12 |
| Item 1 (Jacó) | `cenasItem1.tsx` | T.I1a − 0,12 | T.Q1 − 0,17 |
| Item 2 (Balaão) | `cenasItem2.tsx` | T.I2a − 0,12 | T.I3a − 0,12 |
| Item 3 (Pedro + objeção) | `cenasItem3.tsx` | T.I3a − 0,12 | T.I4a − 0,12 |
| Final (cruz, Mt 18, envio, loop) | `cenasFinal.tsx` | T.I4a − 0,12 | fim (últimos ~0,6 s = QUADRO 0, loop) |

## Regras de imagem (o dono do canal cobra isso)
- **Nada de noite:** céu de dia, cores claras e quentes; onde o texto bíblico é de noite (prisão de Pedro, prisão de Jesus), a luz vem do anjo / a cena é vinheta em papel. Nada de azul-escuro, roxo ou breu.
- **Área segura (Reels):** nada importante acima de y = 230 nem abaixo de y = 1440; x > 850 livre (botões do Instagram). A legenda corrida branca fica em y ≈ 1385 (a montagem desenha; não ponha nada importante em y 1330–1430). Os planos são SVG 1080×1920 debaixo de uma câmera `cam: (a, de, ate) => [zoom, x, y]`.
- **HUD (`Hud21`):** rastreador das 4 cartinhas no alto à esquerda (x 60–640, y 250–420). Aparece em H3 "quatro" e some em M1 (e no CTA). **De H3 até M1, todo plano das partes Gancho/Item 1/2/3/Final põe `<Hud21 a={a} />` no `hud`**; letreiro/placa de topo nesse período vai em y ≥ 450 (ou passe `visivel={0}` enquanto a placa estiver no topo).
- **Ritmo:** plano médio de 2,3–2,6 s (troca de plano ou movimento novo de câmera); nada parado (push lento sempre); **1–2 coisas animando por vez**; tremor/hit-stop **só nos golpes principais** listados na decupagem. Nenhum trecho > 4 s sem acontecimento novo. Troca de lugar com `xfade` 0,2–0,27 s; corte seco com flash só em golpe.
- **Atuação:** expressão muda 2–4 quadros ANTES da palavra; olhos → cabeça → corpo; reação segurada ≥ 0,6 s; poses com silhueta clara; piscar/respirar sempre. Personagem de frente ou 3/4 (no máximo ±25°), grande no quadro (50–80% da altura nos closes).
- **Comédia leve onde a decupagem pede** (Labão e o véu, a jumenta falando, a ficha caindo, Rode esquecendo de abrir): timing com antecipação + pausa + reação.
- **Eixo:** Jesus, Deus e a luz do lado DIREITO; perigo/ameaça vindo da ESQUERDA.
- **Texto:** só a palavra-chave (Letreiro9, Etiqueta, CarimboRef com a referência, ex. "GN 48:16"); nunca a frase inteira. Fonte `FONTE.titulo`. Grande e legível no celular (≥ 60 px; etiquetas ≥ 44 px).
- **Estilo v2:** traço #3b2416, cor chapada, `filter="url(#t2)"` nos grupos desenhados ao vivo; brilho com `filter="url(#bri2)"`; nada de círculo duro de brilho nem gradiente gritante.
- **Sem violência gráfica:** nada de sangue; a cruz só de longe, silhueta pequena, sem close; o anjo com espada é firme, não assustador; Balaão bate na jumenta só com linhas de movimento.
- **Desempenho:** cada quadro renderiza em < 3 s; nada de milhares de elementos nem filtros empilhados (legiões de anjos: use `<symbol>`/`<use>` ou silhuetas simples).

## Som (`SFX_<PARTE>`)
Cada evento no instante exato da ação: `sfx` em {`whoosh`, `pop`, `baque`, `porta_bate`, `porta_abre`, `carimbo`, `brilho`, `coral`, `moedas`, `papel`, `tum`, `sino`, `multidao`, `aplauso`, `vento`, `corrente`, `cadeado`, `impacto_luz`, `pedra`, `freada`, `buzina`, `zurro`, `plim`}; `forca` 0..1 (padrão 0,6). Golpes principais com `forca` 1. Som discreto no geral (no máximo ~1 evento a cada 1,5 s).

## Verificação (obrigatória, antes de relatar)
1. `cd video && npx tsc --noEmit -p .` sem erro nos seus arquivos.
2. Folha de contato: `node tools/stills.mjs Anjo21Mudo /tmp/claude-0/s/806760049319/scratchpad/ep21/<parte>/q <quadros> 0.5` (quadros = 30 × segundos, separados por vírgula; 1 por plano + antes/golpe/depois de cada batida), depois `python3 tools/folha.py /tmp/claude-0/s/806760049319/scratchpad/ep21/<parte> q <mesmos quadros> /tmp/claude-0/s/806760049319/scratchpad/ep21/<parte>/folha.jpg 6`. **Olhe as imagens** (Read) e corrija: texto legível? nada fora da área segura, atrás do HUD ou da legenda? mãos e objetos visíveis? quadro vazio? personagem de costas sem querer? algo escuro demais? Repita até passar. Faça pelo menos 2 rodadas de revisão.
3. Outros 4 agentes renderizam ao mesmo tempo: folhas em lotes de no máximo ~12 quadros.

## Relatório final (curto, em português)
Lista de planos (início em s + o que mostra), golpes principais (instante), `SFX` resumido, pedidos de mudança em arquivos compartilhados (se houver) e o caminho da folha de contato final.
