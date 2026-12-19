# Brief comum dos agentes de cena — Ep. 19 "Deus fala por sonho?" (VERTICAL)

Repositório: `/home/user/biblia-contada-videos`. Código: `video/src/episodios/19-deus-fala-por-sonho/`. Composição: `Sonhos19Mudo` (1080×1920, 30 fps, 146,2 s). Narração pronta (não gerar áudio, não gastar ElevenLabs).

## Leia antes de escrever qualquer linha
1. `claude/roteiro-19-deus-fala-por-sonho.md`: decupagem bloco a bloco, roteiro de cor e as regras de **Direção**. Siga a decupagem da sua parte; pode melhorar o que estiver fraco, mas mantenha a ideia de cada bloco.
2. `video/.claude/skills/estilo-mascote/SKILL.md`: traço, `Ovelha2`, `Pessoa2` (presets `JESUS2`, `MARIA2`, `REI2`, `ANJO2`, `PROFETA2`…), cenário v2 (`src/estilo/v2/*`).
3. `src/estilo/dinamica.tsx`: `acao`, `amassa`, `arco`, `balanco`, `congela`, `tremor`.
4. Molde de código vertical pronto (mesmo motor): `src/curtos/09-portas/` (`cenasGancho.tsx`, `cenasItens12.tsx`, `cenasItem3.tsx`: estrutura de `Plano`, âncoras `w()`, câmera, hud).
5. Peças do ep. 19 (prontas, **NÃO EDITAR**; se precisar de mudança, peça no relatório):
   - `comum.tsx`: `Plano` (`{ de, cam?, cena, hud?, html?, xfade?, flash?, escuro? }`), `w(bloco, palavra, n)`, `T`, `TF`, `ir`, `pk`, `PopIn`, `Etiqueta`, `amassa`, `balanco`, `tremor`, `JESUS2`, `ANJO2`, `PELE`, cores (`L`, `OURO`, `DOURADO`, `AZUL_NOITE`, `NOITE_FUNDA`, `ROXO_MENTIRA`, `LILAS`, `OURO_ANTIGO`, `AURORA`, `VERDE_COBRA`), `SEGURA`, `leve()`.
   - `elenco19.tsx`: `OvelhaPijama` (props da Ovelha2 + `suor`, `gorro`, `comGorro`), `Quarto19` (`luz`, `aurora`, `chao`, `janela`, `abajur`), `Cama19` (`x, y, w, cobertor`, filhos = quem está na cama), `CriadoMudo19` (`luz`, `tela`, `app`, `pega`), `NuvemSonho19` (`x, y, rx, ry, k, cauda, cor, tom, id`, filhos recortados), `Cobra19` (`bote`, `olhos`, `s`), `Hud19`, `RASTRO`, `mix(cor1, cor2, k)`, `PIJAMA`.
   - `quadro0.tsx`: `CenaQuadro0` (`susto`, `nuvem`, `bote`, `pulo`, `aurora`), `PlacaQuadro0`, `CAM_QUADRO0`, `boteQuadro0(a)`, `puloQuadro0(a)`, `Q0` (posições).
   - `cenasCTA.tsx` (CTA pronto, de T.Q1 − 0,17 até T.I2a − 0,12), `montagem.tsx`, `index.tsx`.
   - Letreiro de topo: `Letreiro9` de `src/curtos/09-portas/elenco_portas.tsx` (`a, de, ate, linhas, destaque, x, y, tam`). Carimbo de referência: `Carimbo` de `src/estilo/tintaPapel` (`texto`, `de` EM QUADROS = `Math.round(t*30)`, `x`, `y`) — na vertical passe sempre `x`/`y` (ex.: x 700, y 1180).

## Seus arquivos (só estes)
- `cenas<Parte>.tsx` da sua parte (substitua o provisório) e quantos `elenco_<parte>.tsx` novos precisar.
- Exporte exatamente `PLANOS_<PARTE>: Plano[]` e **`SFX_<PARTE>: { t: number; sfx: string; forca?: number }[]`**.
- Não faça commit nem push. Não edite arquivos de outra parte nem os compartilhados. Não mexa em `Root.tsx`.

## Tempos (s) — tudo ancorado em palavra com `w("BLOCO", "palavra", n)`; nada de segundo solto
H1 0,0 · H2 3,8 · H3 8,8 · H4 14,1 · I1a 18,2 · I1b 20,2 · I1c 24,8 · I1d 30,3 · **Q1 36,6 (CTA pronto)** · I2a 48,8 · I2b 52,5 · I2c 60,6 · I2d 66,3 · I3a 70,2 · I3b 74,6 · I3c 80,8 · I3d 87,1 · I3e 96,9 · M1 99,3 · M2 101,3 · M3 106,6 · M4 113,5 · M5 116,8 · O1 120,1 · O2 128,3 · F1 134,6 · F2 140,7 · fim da fala 145,9 (vídeo acaba em 146,2).
Texto e tempo de cada palavra: `video/episodios/19-deus-fala-por-sonho/audio/words.json` (`words[]` com `text`, `start`, `end`, `block`). O normalizador de `w()` tira acento e pontuação; confira o `n` de palavras repetidas. (Em I1c o narrador fala "pizza à meia-noite".)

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
- **HUD (`Hud19`):** rastreador das 3 nuvens no alto à esquerda (x 60–480, y 230–390) + selo "1 MARCA ?" (x 610–730, y 230–360). Ele aparece em H3 "três" e some sozinho em M1. **Do H3 até o M1, todo plano das partes Gancho/Item 1/2/3 põe `<Hud19 a={a} />` no `hud`**; letreiro/placa de topo nesse período vai em y ≥ 450 (ou passe `visivel={0}` enquanto a placa estiver lá).
- **Ritmo:** plano médio de 2,3–2,6 s (troca de plano ou movimento novo de câmera); nada parado (push lento sempre); **1–2 coisas animando por vez**; tremor/hit-stop **só nos golpes principais** (1 ou 2 por bloco no máximo). Nenhum trecho > 4 s sem acontecimento novo. Troca de lugar com `xfade` 0,2–0,27 s; corte seco com flash só em golpe.
- **Atuação:** expressão muda 2–4 quadros ANTES da palavra; olhos → cabeça → corpo; reação segurada ≥ 0,6 s; poses com silhueta clara; piscar/respirar sempre.
- **Personagem-fio:** a Ovelha de pijama (`OvelhaPijama`) é "você": pijama azul listrado + gorro com pompom, sempre reconhecível.
- **Eixo:** Jesus e a luz de Deus do lado DIREITO; a ovelha/os enganadores à ESQUERDA (salvo quando a decupagem diz outra coisa).
- **Texto:** só a palavra-chave (Letreiro9, Etiqueta, Carimbo com a referência, ex. "EC 5:3"); nunca a frase inteira. Fonte `FONTE.titulo` (Londrina). Grande e legível no celular (≥ 60 px).
- **Cor:** siga o roteiro de cor da decupagem.
- **Estilo v2:** traço #3b2416, cor chapada, `filter="url(#t2)"` nos grupos desenhados ao vivo; brilho com `filter="url(#bri2)"`, nada de círculo duro de brilho nem gradiente gritante.
- **Reaproveite antes de desenhar:** `grep -rn "export const <Nome>" src` (ex.: `Sombra` em `src/curtos/09-portas/elenco_portas.tsx`; `Fariseu` em `src/curtos/08-oracao-rapida/elenco_templo.tsx`; `Moedas`, `LivroGrande`, `Pergaminho*`, `Templo`, `Burro`, `Trono`, `Lamparina2`, `Pergaminho2`; cenários em `src/estilo/v2/cenario2.tsx`).
- **Sem violência gráfica** (Herodes: sombras de soldados, luzes de Belém apagando).
- **Desempenho:** cada quadro renderiza em < 3 s; nada de milhares de elementos nem filtros empilhados.

## Som (`SFX_<PARTE>`)
Cada evento sonoro no instante exato da ação: `sfx` em {`whoosh`, `pop`, `baque`, `porta_bate`, `porta_abre`, `carimbo`, `brilho`, `coral`, `moedas`, `papel`, `tum`, `sino`, `multidao`, `aplauso`, `vento`}; `forca` 0..1 (padrão 0,6). Golpes principais com `forca` 1. Som discreto no geral (no máximo ~1 evento a cada 1,5 s).

## Verificação (obrigatória, antes de relatar)
1. `cd video && npx tsc --noEmit -p .` sem erro nos seus arquivos.
2. Folha de contato: `node tools/stills.mjs Sonhos19Mudo /tmp/claude-0/s/806760049319/scratchpad/ep19/<parte>/q <quadros> 0.5` (quadros = 30 × segundos; 1 por plano + antes/golpe/depois de cada batida), depois `python3 tools/folha.py /tmp/claude-0/s/806760049319/scratchpad/ep19/<parte> q <mesmos quadros> /tmp/claude-0/s/806760049319/scratchpad/ep19/<parte>/folha.jpg 6`. **Olhe as imagens** (Read) e corrija: texto legível? nada fora da área segura, atrás do HUD ou da legenda? mãos e objetos visíveis? quadro vazio? personagem de costas sem querer? Repita até passar.
3. Outros 4 agentes renderizam ao mesmo tempo: folhas em lotes de no máximo ~12 quadros.

## Relatório final (curto, em português)
Lista de planos (início em s + o que mostra), golpes principais (instante), `SFX` resumido, pedidos de mudança em arquivos compartilhados (se houver) e o caminho da folha de contato final.
