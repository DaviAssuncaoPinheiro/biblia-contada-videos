# Bíblia Contada — Produção dos vídeos

Repositório só dos vídeos (Remotion + ElevenLabs). O produto web ("Bíblia Contada — De Gênesis a Apocalipse") fica no repositório `dark-gospel`.

| Pasta | O quê | Regras |
|---|---|---|
| `video/` | Código Remotion, ferramentas de áudio/render, episódios | `video/README.md`, `video/STYLE.md` |
| `claude/` | Pesquisas, roteiros, testes de estilo | `claude/estilo-tinta-papel.md` (base da identidade visual) |

Skills dos vídeos ficam em `video/.claude/skills/` e `video/.agents/skills/` (versões em `video/skills-lock.json`).

Na separação (dez/2026) só os arquivos de vídeo (`.mp4`) de `video/public/stories/` e `video/public/curtos/` saíram do git; o dono guarda os vídeos fora do repositório. Para renderizar de novo esses stories/curtos, recoloque os `.mp4` nas mesmas pastas.
