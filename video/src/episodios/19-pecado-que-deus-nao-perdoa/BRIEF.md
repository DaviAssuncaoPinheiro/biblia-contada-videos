# Briefing comum — Ep. 19 "Tem um pecado que Deus NÃO perdoa" (todos os agentes leem)

Vídeo **horizontal 1920x1080, 30 fps, 91 s**, 100% em código (Remotion + React + SVG). Canal Bíblia Contada. O dono quer o nível "caprichado e detalhado" (personagens BONITOS e consistentes, animação viva, retenção altíssima: nada parado, nada lento, sem correria).

**VISUAL = Estilo Mascote v2 caprichado, igual ao ep. 18** (o mais recente). **ESTRUTURA = a dos 4 hits do canal** (`claude/raiox-vencedores.md`): quadro 0 CLARO com a ovelha GRANDE de frente e a tese no topo, ação na palavra, carimbo em todo versículo, objeto plantado que paga no fim, item como regra pra você, alívio no clímax.

## Leia antes de começar
- Decupagem (fonte da verdade, tempos e versículos): `claude/roteiro-19-pecado-que-deus-nao-perdoa.md` (raiz do repo).
- Por que esse molde: `claude/raiox-vencedores.md` (8 regras) e `claude/playbook-viral-biblia.md`. Olhe `video/entrega/raiox_ganchos.jpg` (primeiros 5 s dos hits).
- Estilo visual: `video/.claude/skills/estilo-mascote/SKILL.md` (OBRIGATÓRIO) e `video/entrega/v2/*.jpg`.
- Movimento: `video/COMO_FAZER_ANIMACAO.md` e `claude/dinamica.md` (`acao`, `amassa`, `arco`, `balanco`, `congela`, `QuadroImpacto`, `tremor` de `src/estilo/dinamica.tsx`).
- Peças v2: `src/estilo/v2/base.tsx`, `ovelha2.tsx`, `pessoa2.tsx` (JESUS2, PEDRO2, DAVI2…), `cenario2.tsx` (Ceu2, Sol2, Nuvem2, Morro2, Vila2, Casa2, Arvore2…); tela/HUD: `src/estilo/tintaPapel.tsx` (Etiqueta, Carimbo, XErrado, Nota), `src/estilo/apoio.tsx`.
- Kit: `src/episodios/04-como-vai-ser-o-ceu/kit.tsx` (`ir`, `mola`, `camEntre`, `Em`, `pisca`, `q`, `CarimboGrande`, `Impacto`, `Brilhos`, `Poeira`, `Xis`, `AbaPagina`).
- **Molde de qualidade e peças prontas para reaproveitar: o ep. 18** `src/episodios/18-ansiedade-falta-de-fe/` — `elenco.tsx` (cabeçalho lista tudo: Coracao, PulsoCoracao, Pomba, Paulo, Jesus18, JesusOra, OvelhaDeitada, OvelhaAjoelhada, PedraPeso, Fardo, BolaRabiscos, Zzz, AviaoPapel, Soldado, MaosLuz, RaioLuz, PlacaPapel, Mascara…), `cenarios.tsx` (CamaFrente, LuaNuvem, EstrelasPisca, FrestaLuz…) e os `planosN.tsx` (veja como fazem tela dividida, carimbos, hit-stop, mãos de luz). Importe de lá à vontade (sem editar).

## Arquivos do episódio: `video/src/episodios/19-pecado-que-deus-nao-perdoa/`
| Arquivo | Dono |
|---|---|
| `tempos.ts` (T, palavra, fimPalavra, fala), `comum.tsx` (Ov, Ps v2, F, H, S_, ET, push, Escuro, Gloria, OndaVoz, Balao, boca, comHud), `index.tsx` (montagem, HUD, virada de página) | orquestrador — SOMENTE LEITURA |
| `elenco.tsx` — PEÇAS DO MOTIVO, compartilhadas: `CarimboMao {texto, cor, racha, brilho, dourado}` (origem = face da borracha), `MarcaCarimbo {texto, cor, k, tam, rot}`, `PapelPecado {texto, marca, corMarca, k, escuro, w, h}`, `PapelLacrado {a, treme, resposta, k, corResposta, texto}` (O OBJETO PLANTADO "EU JÁ COMETI?"), `PedraMedo {texto, s}`, cores `VERDE` (PERDOADO) e `OURO_NAO` | orquestrador — leia, use; pode melhorar o visual SÓ via cópia no seu extra |
| `planosN.tsx` (+ `extraN_*.tsx` para peças só suas) | animador da parte N |

**Mexa só nos SEUS arquivos.** Não edite `Root.tsx`, `index.tsx`, `comum.tsx`, `tempos.ts`, `elenco.tsx`, nem outros episódios.

## Contrato
- Exporte `PLANOSN: Plano[]`, `APOIO_N: Ap[]` e `ACENDEN: number[]` (N = número da parte; o index importa esses nomes exatos).
- Plano: `{ de, virada?, cam?, tremor?, cena(a), hud?(a), filtro? }`, `a` = tempo GLOBAL (s). `cena` devolve 1920x1080 (`<F n="epN/nome"/>` para PNG; `<S_>`/`<H>` ou `<svg viewBox="0 0 1920 1080">` para SVG). Cada plano começa numa palavra: `de: palavra("I1b", "Pedro") - 0.1`. O 1º plano da sua parte (exceto parte 1) tem `virada: true` quando a decupagem pede virada de página.
- Personagem/objeto: base na origem, escala da família v2 (Ovelha2 ≈ 300 px; Pessoa2 ≈ 372), `filter="url(#t2)"`, `id` único por instância quando houver clipPath.
- Fundos PNG v2 prontos (`<F n="ep14/ceuClaro"/>` etc.): ep14 → abismo altar biblioteca campo ceuClaro ceuTarde gloria jardim mar muro rio · ep15 → acampamento betania caverna deserto patio portao quarto · ep18 → banheiro cavernaDeserto celaRomana ceuDeserto ceuGloria diaRua estradaTarde getsemani mesaPapel noiteQuarto palacioNoite quartoMadrugada quartoMadrugadaPaz (pontos de cada cenário do ep18: ver `src/episodios/18-ansiedade-falta-de-fe/BRIEF.md`, seção "O que já existe"). Se precisar de um cenário novo, monte ao vivo com `cenario2.tsx` no seu extra (cuidado com o tempo por quadro).
- Composições de teste já registradas: `Pecado19Parte1..5` (só os planos da parte, com HUD) e `Pecado19Mudo` (tudo). IDs nunca com "_".
- `palavra()` normaliza acento: "é" casa com "e" — confira o índice `n`. Palavras com dois-pontos/pontuação: passe sem ela ou igual ao words.json (`audio/words.json` em `video/episodios/19-pecado-que-deus-nao-perdoa/`).

## Zonas reservadas da tela
- Faixa de apoio (frase-chave) em y 950–1030, no centro: nada importante atrás. Carimbo de versículo padrão no canto inferior direito (x≈1742, y≈990).
- Durante os itens (comHud), letreiro + rastreador ocupam x < 790, y < 300: nada de personagem/texto ali (use `ET`, que desvia sozinho).

## Padrão de qualidade (inegociável)
- Nenhum quadro parado: câmera viva, todos piscando, respirando e olhando o que importa; acessórios com overlap.
- Um acontecimento visual novo a cada 2–3 s, ancorado na palavra falada; troca de plano a cada 2–4 s.
- Ação forte = antecipação → disparo → passa → assenta; impacto = amassa + estrela + tremor + hit-stop de 3–5 quadros. Trajetórias em arco.
- Texto grande só na palavra-chave. Fonte mínima ~40 px. Emoji NÃO renderiza no Chromium headless: desenhe ícones.
- Deus = luz dourada (sem rosto). Jesus = JESUS2. Nada de sangue realista (gotas estilizadas pequenas, vermelho-escuro).
- Performance: < 2 s por quadro no render.

## Verificação (obrigatória, mínimo 3 rodadas)
1. `cd video && npx tsc --noEmit -p .` limpo.
2. Stills: `node tools/stills.mjs <Comp> <pasta>/x_ <quadros> 0.5` (quadros separados por vírgula; arquivo sai como `x_0123.jpg`). Use uma pasta sua em `/tmp/claude-0/s/404032050301/scratchpad/e19/<parte>/`.
3. Folha de contato: `python3 tools/folha.py <pasta> x_ <quadros> <saida.jpg> 4` e **OLHE a imagem** (Read). Corrija e repita.
4. Checklist: corte errado na borda? algo atrás da faixa/letreiro? textos sobrepostos? pose legível? escala coerente entre planos? impacto com antecipação e quadro de impacto? trecho parado > 2 s? personagem bonito e on-model?

Sem commit. Sem APIs pagas (nada de ElevenLabs). Não rode `npm install`. Rode no máximo 2 renders ao mesmo tempo (máquina de 4 núcleos compartilhada com outros agentes).

## Relatório final (curto)
Arquivos criados, exports com props (assinatura), o que cada plano faz (tempo → ação), tempo por quadro, limitações. Inclua o caminho das folhas de contato finais.


## Faixa de apoio e rastreador
- `APOIO_N`: frases curtas (≤ 38 caracteres, palavra-chave entre *asteriscos*), uma por ideia, entrando na palavra-âncora (`t: palavra(...) - 0.05`); onde houver carimbo/etiqueta embaixo no centro, use `ate`. A parte 1 começa no t=0 (texto desde o 1º quadro).
- `ACENDEN`: instante em que o item da parte é dado como feito (decupagem diz: parte 2 → 34,54; parte 4 → 65,12; parte 5 → 87,20; partes 1 e 3 → []).
- Teste: `node tools/stills.mjs Pecado19ParteN <pasta>/x_ <quadros GLOBAIS> 0.5`. Rode UM render por vez (5 animadores dividem 4 núcleos).
- Liste no relatório os eventos para efeitos sonoros `{t, tipo}` (carimbo, whoosh, pop, impacto, coração, clank…).
