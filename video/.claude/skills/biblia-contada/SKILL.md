---
name: biblia-contada
description: Produz um episódio (ou teste) do canal Bíblia Contada no estilo Tinta e Papel, do roteiro ao MP4 final — roteiro com decupagem ancorada na fala, narração ElevenLabs, trilha e efeitos, planos animados com as regras de movimento, texto de apoio, mixagem, render, capa e legenda. Use quando pedirem um novo episódio, corte ou teste do canal.
---

# Bíblia Contada — como fazer um episódio

Formato padrão: **horizontal 1920x1080, 30 fps**, 3–5 min (teste: 30–60 s). Estilo "Tinta e Papel" (tinta + aquarela em papel), tudo desenhado em código. A ovelha = "você"; Jesus = guia.
**Visual dos personagens e cenários: skill `estilo-mascote` (v2, a partir do ep. 14).** Referências: `claude/estilo-tinta-papel.md` (papel, letreiros), `claude/dinamica.md` (movimento), `claude/playbook-viral-biblia.md` (gancho/retenção), episódio modelo `video/src/episodios/04-como-vai-ser-o-ceu/` e teste modelo `video/src/episodios/05-teste-dinamica/`.

Chave da ElevenLabs: vem pelo proxy (variável `ELEVENLABS_API_KEY`). **Nunca imprimir a chave.**

## Etapas (em ordem — não pular a revisão)

### 1. Roteiro (`claude/roteiro-NN-slug.md` + `video/episodios/NN-slug/roteiro.json`)
- Gancho nos 3 primeiros segundos com uma contradição ("O céu não é nuvem", "O diabo tem poder. Mas…") e um **loop aberto** que só fecha no fim ("a 5ª Moisés pediu e ouviu NÃO").
- Lista numerada ("5 coisas", "4 coisas") → rastreador no canto.
- Toda referência bíblica conferida (livro, capítulo, versículo) e mostrada com `Carimbo` (ex.: "JO 10:28").
- Pergunta para comentário no meio (≈ 50% do vídeo), não só no fim. CTA de envio ("manda pra quem…") e de seguir.
- `roteiro.json`: blocos `{id, texto, voz?, silencio_antes?}`; vozes `narr` (Victor Power, tempo 1.06), `jesus` (Antônio), outras se precisar. Números por extenso no texto falado.

### 2. Narração
```
python3 tools/voz.py episodios/NN-slug          # gera por bloco, junta, grava audio/words.json (tempo de cada palavra)
python3 tools/confere_voz.py episodios/NN-slug  # STT palavra a palavra; regenerar os blocos que falharem: voz.py ... H2,I3
```

### 3. Trilha e efeitos (`som.json`)
- `musica.secoes`: uma seção por momento do roteiro, com `ms` somando a duração. `python3 tools/som_gerar.py episodios/NN-slug tudo`.
- Sem crédito de música na ElevenLabs (erro `quota_exceeded`): gerar só os efeitos (`som_gerar.py episodios/NN-slug sfx`) e montar a trilha por colagem das trilhas anteriores com `python3 tools/musica_colar.py episodios/NN-slug` (receita em `som.json` → `musica.colagem`: lista de `{t, de, ini, g?}` + `xfade`). Avisar o dono do canal na entrega.
- Reaproveitar efeitos de episódios anteriores (`audio/sfx/*.mp3`) antes de gerar novos.

### 4. Planos (código)
- Pasta `video/src/episodios/NN-slug/`: `tempos.ts` (cópia, trocando o caminho do words.json), `elenco.tsx` (personagens/objetos novos), `index.tsx` (lista `PLANOS` + HUD + composição) e registro em `src/Root.tsx` (composição normal + "Mudo").
- **Cada plano começa numa palavra** (`de: T.BLOCO - 0.12` ou `w("BLOCO", "palavra") - 0.1`). Cuidado com palavras repetidas e com "é"/"e" (o normalizador tira acento): conferir o índice `n`.
- Camadas: fundo PNG (`F`) → desenho ao vivo (`S`, filtro `#tinta`) → HUD fixo → `papelTopo` (multiply) + `fibra`.
- Câmera sempre se mexendo devagar (`push`), troca de plano a cada 2–5 s, virada de página na entrada de cada item.
- **Movimento: seguir `claude/dinamica.md`** — `acao` em todo gesto importante, `amassa` em todo contato, `arco` em todo pulo/voo, `balanco` nos acessórios, hit-stop + quadro de impacto + tremor nos golpes fortes. Imports de `src/estilo/dinamica.tsx`.
- Kit reutilizável (câmera, objetos, carimbo grande, virada): `src/episodios/04-como-vai-ser-o-ceu/kit.tsx`. Personagens: `src/estilo/personagens.tsx` (Ovelha, Pessoa + JESUS/MOISES…). Componentes de tela: `src/estilo/tintaPapel.tsx` (Letreiro, Rastreador, Carimbo, Etiqueta, Nota).

### 5. Texto na tela (obrigatório — o público pediu)
- **Texto de apoio o vídeo todo, desde o 1º segundo:** `montaApoio([...])` + `<FaixaApoio>` (`src/estilo/apoio.tsx`). Uma frase-chave curta por ideia (≤ 38 caracteres), palavra principal entre `*asteriscos*` (fica vermelha), trocando junto com a fala.
- Onde o plano já tem etiqueta embaixo, encerrar a frase antes (`ate`).
- Letreiro do item (canto sup. esquerdo) + **Rastreador em cartão de papel** (legível em fundo escuro) a partir do 1º item.
- Etiquetas (`Etiqueta`/`ET`) para nomes e conceitos; `Nota` para números; `Carimbo` para versículos.

### 6. Mixagem
- `som.json["mix"]`: música −18 dB sob a fala, −10 dB nos silêncios; `batidas` com `{sfx, t, pico, duck}` no instante de cada ação (whoosh no disparo, tum/baque/pop no contato, carimbo no carimbo).
- `python3 tools/mix.py episodios/NN-slug` → −14 LUFS, pico ≤ −1 dBTP. Copiar `audio/mix.wav` para `public/episodios/NN-slug/mix.wav`.

### 7. Revisão (antes de qualquer render final)
1. `npx tsc --noEmit -p .`
2. Folha de contato: `node tools/stills.mjs <Comp>Mudo <prefixo> <quadros> 0.4` — 1 quadro por plano + quadros de cada batida (antes / golpe / depois). Montar em grade e **olhar**.
3. Checklist: texto legível em todo fundo? algo importante coberto pela faixa (y 950–1030) ou letreiro? mãos/objetos visíveis (não atrás da cabeça)? antecipação, squash e arcos aparecem? quadro de impacto aparece em `t..t+2` quadros? sem brilho chapado/círculo duro?
4. Corrigir e repetir até a folha passar.

### 8. Render e entrega
```
# 4 partes em paralelo (máquina de 4 núcleos), depois junta e põe o áudio
node tools/render.mjs <Comp>Mudo /tmp/.../pK.mp4 <de> <ate>
ffmpeg -f concat -safe 0 -i lista.txt -i episodios/NN-slug/audio/mix.wav -map 0:v -map 1:a -c:v copy -af apad -c:a aac -b:a 320k -shortest -movflags +faststart video/entrega/NN-slug.mp4
```
- Conferir: número de quadros = duração×30, áudio até o fim (usar `apad` + `-shortest`), 8–10 quadros espalhados.
- Capa 16:9 e 9:16 (título curto em Londrina + subtítulo à mão + ovelha + elemento do tema), em `video/entrega/capa_NN-slug.jpg`.
- `video/entrega/titulo_NN-slug.txt`: título + descrição com capítulos + comentário fixado + **legenda curta e direta** (preferência do dono do canal), sempre neste formato, sem mais nada:
  ```
  Comenta EU QUERO e eu te mando o link da Bíblia inteira explicada 👇

  Manda esse vídeo pra quem <frase ligada ao tema do episódio>.

  #biblia #<tema> #fé #jesus #cristao
  ```
- Só fazer corte vertical se pedirem.
- Commit + push no branch de trabalho **e também na `main` do remoto** (`git push origin HEAD:main`, avanço rápido) a cada vídeo entregue, por pedido do dono do canal.
- Enviar ao usuário: `_envio.mp4` (crf 19), as 2 capas e o `titulo_*.txt`.

## Stories (venda do site)

Primeiro conjunto: `src/stories/01-site` (composições `StorySite1..5`, 1080x1920, um arquivo por story).
- Narração: `episodios/stories-01-site/roteiro.json` → `tools/voz.py` (um bloco por story) → `tools/confere_voz.py episodios/stories-01-site`.
- Gravação do site: site local com `BC_ACESSO_LIVRE=1` (nunca na Vercel), `node tools/grava_site.cjs <pasta> <passos-json>` (Playwright quadro a quadro em 390x844 @2x, site em localhost:3111), MP4 em `public/stories/<conjunto>/`. O componente `Celular` (`comum.tsx`) toca os clipes dentro do celular desenhado.
- Áudio: `episodios/<conjunto>/som.json` + `python3 tools/story_mix.py <conjunto>` → `audio/story_N.wav` (voz + cama de música + efeitos, cues por palavra).
- Render: `node tools/render.mjs StorySiteN <saida> 0 <ultimo>` e juntar com o wav no ffmpeg → `entrega/stories/story_N.mp4`.
- Zona segura do Instagram: nada importante acima de y=260 nem abaixo de y=1660; deixar área vazia apontada por seta para a figurinha de link.
