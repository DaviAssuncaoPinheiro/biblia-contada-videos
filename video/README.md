# Bíblia Contada — fábrica de episódios (Remotion + three.js + ElevenLabs)

Vídeo 16:9, 1920x1080, 30 fps. Personagens 2D (cabeça de feijão, tinta escura) num mundo 3D pintado, câmera sempre em movimento.
Tudo é código: nenhuma imagem gerada por IA. Estilo fixo em `STYLE.md`; decupagem do ep. 1 em `STORYBOARD.md`; revisão em `REVISAO.md`.

## Estrutura
```
video/
  STYLE.md                      estilo fixo da série (paleta, personagens, luz, câmera, legendas, som)
  episodios/<slug>/             DADOS do episódio
    roteiro.json                voz (voice_id, modelo, ajustes), blocos C1..Cn com o texto exato, silêncios
    som.json                    trilha (seções), prompts de SFX e a mixagem (camas, batidas, níveis)
    audio/                      gerado: voz.wav, words.json, stt.json, musica.mp3, sfx/, mix.wav, mix_relatorio.json
  src/engine/                   MOTOR (não muda entre episódios)
    Episodio.tsx                composição genérica: 3D + pós (tinta, lente, bloom, grade) + flashes + banner + legendas + áudio
    Legenda.tsx                 legendas 2–4 palavras, palavra falada em ouro, destaques maiores
    toon.ts / toon_base.ts      desenho dos personagens (Roupa, Pose, Expr), boi, ídolo, balões
    elenco3d.ts                 cartões instanciados (multidões de centenas)
    efeitos.ts                  fogo, línguas de fogo, brasas, explosão, fumaça, água, vapor, chuva, poeira
    luz.ts / ceu.ts / shade.ts  presets de luz (seca, manha, tarde, escuro, fogo, chuva), céu, sombreamento em 2 tons
    camera.ts / pinta.ts        gramática de câmera (push, truck, orbit, grua, tremor) e texturas pintadas
  src/episodios/<slug>/         CENA do episódio
    personagens.ts              figurino de cada personagem (Roupa)
    tempos.ts                   lê audio/words.json: T.C1..Cn e palavra(bloco, texto, n)
    mundo.ts                    cenário + linha do tempo de cada elemento (poses, efeitos) a partir de t
    planos.ts                   planos de câmera (um a cada 2–4 s), luz por tempo, flashes, tremores, banner
    index.tsx                   junta tudo num EpDef + composição da capa
  tools/                        voz.py, confere_voz.py, som_gerar.py, mix.py, stills.mjs, folha.py, render.mjs
```

## Próximo episódio (só trocar roteiro e personagens)
1. **Roteiro**: copie `episodios/01-elias-carmelo` para `episodios/02-<slug>`; edite `roteiro.json` (blocos e texto) e `som.json` (seções da música e prompts de SFX).
2. **Voz**: `python3 tools/voz.py episodios/02-<slug>` → `audio/voz.wav` + `words.json`. Confira a pronúncia: `python3 tools/confere_voz.py episodios/02-<slug>`; regenere só blocos ruins: `python3 tools/voz.py episodios/02-<slug> C3,C8`.
3. **Música e SFX**: `python3 tools/som_gerar.py episodios/02-<slug>`.
4. **Cena**: copie `src/episodios/01-elias-carmelo` para `src/episodios/02-<slug>`; troque `personagens.ts` (figurinos), `mundo.ts` (cenário e linha do tempo) e `planos.ts` (planos ancorados em `palavra("C3", "fogo")`). Registre a composição em `src/Root.tsx`.
5. **Mix**: ajuste `som.json → mix` (camas/batidas nos vãos de `mix_relatorio.json → vaos_sem_fala_s`) e rode `python3 tools/mix.py episodios/02-<slug>`; copie `audio/mix.wav` para `public/episodios/02-<slug>/mix.wav`.
6. **Revisão**: `node tools/stills.mjs <Comp>Mudo out/r1/q <quadros> 1` e `python3 tools/folha.py out/r1 q <quadros> out/r1/folha.jpg`.
7. **Render**: em trechos paralelos `node tools/render.mjs <Comp>Mudo out/final/p1.mp4 0 1153` (…), depois concatene e junte o áudio:
   ```
   ffmpeg -f concat -safe 0 -i lista.txt -i public/episodios/<slug>/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -shortest entrega/<slug>.mp4
   ```
8. **Capa**: `node tools/stills.mjs Capa out/capa/c <quadro> 1` (1280x720).

## Requisitos
- `.env` com `ELEVENLABS_API_KEY` (nunca versionado).
- Render sem GPU: Chromium headless do sistema + `swangle` (`remotion.config.ts`).
