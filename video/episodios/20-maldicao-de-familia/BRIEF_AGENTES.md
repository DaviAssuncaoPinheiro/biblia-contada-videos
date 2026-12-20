# Brief comum dos agentes de cena — Ep. 20 "Acha que tua família é amaldiçoada? Não." (VERTICAL)

Repositório: `/home/user/biblia-contada-videos`. Código: `video/src/episodios/20-maldicao-de-familia/`. Composição: `Maldicao20Mudo` (1080×1920, 30 fps, 132,1 s). Narração pronta (não gerar áudio, não gastar ElevenLabs).

## Leia antes de escrever qualquer linha
1. `claude/roteiro-20-maldicao-de-familia.md`: lições aplicadas, decupagem bloco a bloco, roteiro de cor, cuidados e regras de **Direção**. Siga a decupagem da sua parte; pode melhorar o que estiver fraco, mas mantenha a ideia de cada bloco.
2. `video/.claude/skills/estilo-mascote/SKILL.md`: traço, `Ovelha2`, `Pessoa2` (presets `JESUS2`, `PROFETA2`, `PEDRO2`, `REI2`, `CRIANCA2`, `ANJO2`…), cenário v2 (`src/estilo/v2/*`).
3. `src/estilo/dinamica.tsx`: `acao`, `amassa`, `arco`, `balanco`, `congela`, `tremor`.
4. Molde de código vertical pronto (mesmo motor, episódio anterior): `src/episodios/19-deus-fala-por-sonho/` (`cenasGancho.tsx`, `cenasItem1.tsx`… estrutura de `Plano`, âncoras `w()`, câmera, hud). Veja como lá cada módulo faz cenas, câmera e SFX.
5. Peças do ep. 20 (prontas, **NÃO EDITAR**; se precisar de mudança, peça no relatório):
   - `comum.tsx`: `Plano` (`{ de, cam?, cena, hud?, html?, xfade?, flash?, escuro? }`), `w(bloco, palavra, n)`, `T`, `TF`, `ir`, `pk`, `PopIn`, `Etiqueta`, `amassa`, `balanco`, `tremor`, `JESUS2`, `ANJO2`, `PELE`, cores (`L`, `OURO`, `DOURADO`, `OURO_ANTIGO`, `AURORA`, `NOITE_SALA`, `ROXO_MALDICAO`, `BRILHO_MALDICAO`, `CORRENTE`, `CORRENTE_S`, `CORRENTE_LUZ`, `UVA`, `UVA_S`, `JUDA`, `JUDA_S`, `PAREDE_DIA`, `PAREDE_TARDE`, `CAMISETA`), `SEGURA`, `leve()`.
   - `elenco20.tsx`: `OvelhaFam` (props da Ovelha2 + `papel`: "voce" | "pai" | "avo" | "bisavo" | "tia" | "filhote"; `balanco`), `Corrente20` (`pts`, `k`, `elo`, `quebra`, `abre`, `estoura`, `brilho`, `cor`), `curva(pts)`, `Grilhao20` (`fecha`), `Retrato20` (`papel`, `w`, `h`, `assombra`, `expr`, `oval`, `garrafa`, `torto`, `extra`, `id`), `Sala20` (`hora` 0 noite/0,5 tarde/1 dia, `sombrio`, `chao`, `janela`, `abajur`), `Sofa20` (`parte` fundo/frente), `Cadeado20` (`abre`, `texto`), `Hud20`, `RASTRO`, `HUD_POS`, `mix(cor1, cor2, k)`.
   - `quadro0.tsx`: `CenaQuadro0` (`prende`, `assombra`, `pulo`, `estoura`, `susto`, `hora`), `PlacaQuadro0`, `CAM_QUADRO0`, `prendeQuadro0(a)`, `puloQuadro0(a)`, `caminhoCorrente(i)`, `Q0` (posições).
   - `cenasCTA.tsx` (CTA pronto, de T.Q1 − 0,17 até T.I2a − 0,12), `montagem.tsx`, `index.tsx`.
   - Letreiro de topo: `Letreiro9` de `src/curtos/09-portas/elenco_portas.tsx` (`a, de, ate, linhas, destaque, x, y, tam`). Carimbo de referência: **`CarimboRef`** do mesmo arquivo (`a, de, ate?, txt, x, y, rot?, s?, id`) — o `Carimbo` do tintaPapel quase some em fundo escuro; use o `CarimboRef`.
   - Reaproveitáveis de outros episódios (grep antes de desenhar): `LivroGrande` (07-juizo-final/elenco), `Balanca` (17-como-vencer-a-tentacao/extra3), `Uvas` (04-como-vai-ser-o-ceu/kit e curtos/05-celular-na-cama/elenco_terceiro), `Trono` e `Burro` (19/elenco_item3), `Cruz` (13/elenco), `CruzMonte` (05-o-que-o-diabo-nao-pode/cenas), `CruzMadeira` (18/elenco2), `Templo` (09/cenas, 05/cenas), `Moedas` (08/elenco), `Sombra` (curtos/09-portas/elenco_portas), `Fariseu` (curtos/08-oracao-rapida/elenco_templo), `Pergaminho2`, `Lamparina2` (estilo/v2/ovelha2), cenários em `src/estilo/v2/cenario2.tsx`.

## Seus arquivos (só estes)
- `cenas<Parte>.tsx` da sua parte (substitua o provisório) e quantos `elenco_<parte>.tsx` novos precisar.
- Exporte exatamente `PLANOS_<PARTE>: Plano[]` e **`SFX_<PARTE>: { t: number; sfx: string; forca?: number }[]`**.
- Não faça commit nem push. Não edite arquivos de outra parte nem os compartilhados. Não mexa em `Root.tsx`.

## Tempos (s) — tudo ancorado em palavra com `w("BLOCO", "palavra", n)`; nada de segundo solto
H1 0,0 ("Não." 2,55) · H2 3,1 · H3 7,6 · H4 15,8 · H5 22,2 · I1a 26,2 · I1b 29,1 · I1c 38,9 · I1d 47,5 · **Q1 49,5 (CTA pronto)** · I2a 57,3 · I2b 60,3 · I2c 67,2 · I2d 71,5 · I2e 78,0 · I3a 85,1 · I3b 87,5 · I3c 91,7 · I3d 97,3 · I3e 100,7 · M1 105,0 · M2 107,5 · M3 110,5 · M4 117,6 · O1 121,1 · F1 126,4 · fim da fala 130,7 (vídeo acaba em 132,1).
Texto e tempo de cada palavra: `video/episodios/20-maldicao-de-familia/audio/words.json` (`words[]` com `text`, `start`, `end`, `block`). O normalizador de `w()` tira acento e pontuação; confira o `n` de palavras repetidas (ex.: "pais", "rei", "Não", "corrente", "família", "influencia" × "influência" viram a mesma palavra normalizada).

## Limites de cada parte (o 1º plano começa exatamente aí; o próximo módulo começa no fim)
| Parte | Arquivo | Começa | Termina |
|---|---|---|---|
| Gancho | `cenasGancho.tsx` | 0 (o 1º plano é o QUADRO 0) | T.I1a − 0,12 |
| Item 1 | `cenasItem1.tsx` | T.I1a − 0,12 | T.Q1 − 0,17 |
| Item 2 | `cenasItem2.tsx` | T.I2a − 0,12 | T.I3a − 0,12 |
| Item 3 | `cenasItem3.tsx` | T.I3a − 0,12 | T.M1 − 0,12 |
| Final | `cenasFinal.tsx` | T.M1 − 0,12 | fim (últimos ~0,5 s = QUADRO 0, loop) |

## Regras de imagem (o dono do canal cobra isso)
- **Área segura (Reels):** nada importante acima de y = 230 nem abaixo de y = 1440; x > 850 livre (botões do Instagram). A legenda corrida branca fica em y ≈ 1385 (a montagem desenha; não ponha nada importante atrás dela, y 1330–1430). Os planos são SVG 1080×1920 debaixo de uma câmera `cam: (a, de, ate) => [zoom, x, y]`.
- **HUD (`Hud20`):** rastreador dos 3 elos no alto à esquerda (x 60–490, y 250–400) + cadeado "ONDE PARA ?" (x 600–750, y 230–400). Ele aparece em H4 "três" (cadeado em H5 "corrente") e some sozinho em M1. **Do H4 até o M1, todo plano das partes Gancho/Item 1/2/3 põe `<Hud20 a={a} />` no `hud`**; letreiro/placa de topo nesse período vai em y ≥ 450 (ou passe `visivel={0}` enquanto a placa estiver lá).
- **Ritmo:** plano médio de 2,3–2,6 s (troca de plano ou movimento novo de câmera); nada parado (push lento sempre); **1–2 coisas animando por vez**; tremor/hit-stop **só nos golpes principais** (1 ou 2 por bloco no máximo). Nenhum trecho > 4 s sem acontecimento novo. Troca de lugar com `xfade` 0,2–0,27 s; corte seco com flash só em golpe.
- **Atuação:** expressão muda 2–4 quadros ANTES da palavra; olhos → cabeça → corpo; reação segurada ≥ 0,6 s; poses com silhueta clara; piscar/respirar sempre.
- **Personagem-fio:** a Ovelha de camiseta verde-água com coraçãozinho (`OvelhaFam papel="voce"`) é "você", sempre reconhecível. A família: pai (camisa xadrez), avô (colete, óculos, boina), bisavô (paletó, chapéu), tia (vestido florido, lenço roxo), filhote (camiseta amarela, escala ~0,7).
- **Eixo:** Jesus, a luz de Deus e o que liberta do lado DIREITO; a corrente/o que prende à ESQUERDA (salvo quando a decupagem diz outra coisa).
- **Texto:** só a palavra-chave (Letreiro9, Etiqueta, Carimbo com a referência, ex. "EC 5:3"); nunca a frase inteira. Fonte `FONTE.titulo` (Londrina). Grande e legível no celular (≥ 60 px).
- **Cor:** siga o roteiro de cor da decupagem.
- **Estilo v2:** traço #3b2416, cor chapada, `filter="url(#t2)"` nos grupos desenhados ao vivo; brilho com `filter="url(#bri2)"`, nada de círculo duro de brilho nem gradiente gritante.
- **Reaproveite antes de desenhar:** `grep -rn "export const <Nome>" src` (ex.: `Sombra` em `src/curtos/09-portas/elenco_portas.tsx`; `Fariseu` em `src/curtos/08-oracao-rapida/elenco_templo.tsx`; `Moedas`, `LivroGrande`, `Pergaminho*`, `Templo`, `Burro`, `Trono`, `Lamparina2`, `Pergaminho2`; cenários em `src/estilo/v2/cenario2.tsx`).
- **Sem violência gráfica e sem glamour de bebida.** A cruz aparece vazia, com luz. Nada que ataque igreja ou quem faz "quebra de maldição".
- **Desempenho:** cada quadro renderiza em < 3 s; nada de milhares de elementos nem filtros empilhados.

## Som (`SFX_<PARTE>`)
Cada evento sonoro no instante exato da ação: `sfx` em {`whoosh`, `pop`, `baque`, `porta_bate`, `porta_abre`, `carimbo`, `brilho`, `coral`, `moedas`, `papel`, `tum`, `sino`, `multidao`, `aplauso`, `vento`}; `forca` 0..1 (padrão 0,6). Golpes principais com `forca` 1. Som discreto no geral (no máximo ~1 evento a cada 1,5 s).

## Verificação (obrigatória, antes de relatar)
1. `cd video && npx tsc --noEmit -p .` sem erro nos seus arquivos.
2. Folha de contato: `node tools/stills.mjs Maldicao20Mudo /tmp/claude-0/s/806760049319/scratchpad/ep20/<parte>/q <quadros> 0.5` (quadros = 30 × segundos; 1 por plano + antes/golpe/depois de cada batida), depois `python3 tools/folha.py /tmp/claude-0/s/806760049319/scratchpad/ep20/<parte> q <mesmos quadros> /tmp/claude-0/s/806760049319/scratchpad/ep20/<parte>/folha.jpg 6`. **Olhe as imagens** (Read) e corrija: texto legível? nada fora da área segura, atrás do HUD ou da legenda? mãos e objetos visíveis? quadro vazio? personagem de costas sem querer? Repita até passar.
3. Outros 4 agentes renderizam ao mesmo tempo: folhas em lotes de no máximo ~12 quadros.

## Relatório final (curto, em português)
Lista de planos (início em s + o que mostra), golpes principais (instante), `SFX` resumido, pedidos de mudança em arquivos compartilhados (se houver) e o caminho da folha de contato final.
