# Briefing comum — Ep. 18 "Ansiedade é falta de fé? Não." (todos os agentes leem)

Vídeo **horizontal 1920x1080, 30 fps, 2:09**, feito 100% em código (Remotion + React + SVG). Canal Bíblia Contada. O dono quer o nível "caprichado e detalhado" do vídeo "Ácido pra Metal": personagens BONITOS e consistentes, animação viva, retenção alta, nada parado nem lento, mas sem correria.

## Leia antes de começar
- Decupagem (fonte da verdade, com tempos e versículos): `claude/roteiro-18-ansiedade-falta-de-fe.md` (na raiz do repo, fora de `video/`).
- Estilo visual: `video/.claude/skills/estilo-mascote/SKILL.md` (OBRIGATÓRIO) e as folhas de referência `video/entrega/v2/*.jpg` (olhe as imagens).
- Processo e padrão de qualidade: `video/COMO_FAZER_ANIMACAO.md` e `claude/dinamica.md` (movimento: `acao`, `amassa`, `arco`, `balanco`, `congela`, `QuadroImpacto`, `tremor` de `src/estilo/dinamica.tsx`).
- Peças v2: `src/estilo/v2/base.tsx`, `ovelha2.tsx`, `pessoa2.tsx`, `cenario2.tsx`; tela/HUD: `src/estilo/tintaPapel.tsx` (Etiqueta, Carimbo, Letreiro, XErrado, Nota), `src/estilo/apoio.tsx`.
- Kit de câmera/tempo: `src/episodios/04-como-vai-ser-o-ceu/kit.tsx` (`ir`, `mola`, `camEntre`, `Em`, `pisca`, `q`, `CarimboGrande`, `Impacto`, `Brilhos`, `Poeira`, `Xis`…).
- Molde de episódio horizontal mais recente: `src/episodios/17-como-vencer-a-tentacao/` (planos1–4, elenco, extra, folhas) e o primeiro v2 horizontal: `src/episodios/14-trombetas-nao-sao-o-fim/`. Molde v2 com objetos de quarto/cama/luz: `src/curtos/05-celular-na-cama/` (vertical, mas as peças são reaproveitáveis: `cenarios.tsx` tem `Janela`, `CriadoMudo`, `Abajur`, `NaLuz`; `elenco_casal.tsx` tem `CabecaDeitada`, poses deitada/sentada/ajoelhada).

## Arquivos do episódio: `video/src/episodios/18-ansiedade-falta-de-fe/`
| Arquivo | Dono |
|---|---|
| `tempos.ts` (T, palavra, fimPalavra, fala), `comum.tsx` (Ov, Ps, F, H, S_, ET, push, Escuro, boca, comHud), `index.tsx` (montagem, HUD, virada de página), `folhas.tsx` | orquestrador — SOMENTE LEITURA |
| `elenco.tsx` (+ `elenco_*.tsx` se quiser dividir) e `folhas_elenco.tsx` | agente de ELENCO |
| `cenarios.tsx` (+ PNG em `public/ep18/fundos/`) e `folhas_cenarios.tsx` | agente de CENÁRIOS |
| `planosN.tsx` (+ `extraN_*.tsx` para peças só suas) | animador da parte N |

**Mexa só nos SEUS arquivos.** Não edite `Root.tsx`, `index.tsx`, `comum.tsx`, `tempos.ts`, nem arquivos de outros episódios. Se precisar de algo comum que não existe, crie no seu arquivo.

## Contrato
- Personagem/objeto: componente com **pés (ou base) na origem (0,0)**, mesma escala da família v2 (Ovelha2 ≈ 300 px de altura; Pessoa2 ≈ 372), props de pose/expressão/tempo. `id` único por instância quando usar clipPath. Desenho ao vivo leva `filter="url(#t2)"`.
- Cenário: componente que desenha 1920x1080 inteiro; se for estático, pré-renderizar em PNG (`node tools/fundos.mjs Fundos18 ep18` → `<F n="nome" />`); partes animadas (chama, lua, água) ficam ao vivo por cima.
- Plano (`Plano` de comum): `{ de, virada?, cam?, tremor?, cena(a), hud?(a), filtro? }`, onde `a` é o tempo GLOBAL em segundos. `cena` devolve HTML/SVG de 1920x1080 (use `<F/>` para PNG e `<S_>`/`<H>` para SVG). Cada plano começa numa palavra: `de: palavra("I1b", "coração") - 0.1`.
- Composições de teste já registradas: `Ansiedade18Parte1..5` (só os planos daquela parte, com HUD), `Ansiedade18Mudo` (tudo), `Fundos18`, e cada folha em `FOLHAS_ELENCO`/`FOLHAS_CENARIOS` vira composição `Folha18-<nome>` (registre a folha no SEU arquivo de folhas; o Root já mapeia FOLHAS18).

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
2. Stills: `node tools/stills.mjs <Comp> <pasta>/x_ <quadros> 0.5` (quadros separados por vírgula; arquivo sai como `x_0123.jpg`). Use uma pasta sua em `/tmp/claude-0/s/404032050301/scratchpad/<seu-nome>/`.
3. Folha de contato: `python3 tools/folha.py <pasta> x_ <quadros> <saida.jpg> 4` e **OLHE a imagem** (Read). Corrija e repita.
4. Checklist: corte errado na borda? algo atrás da faixa/letreiro? textos sobrepostos? pose legível? escala coerente entre planos? impacto com antecipação e quadro de impacto? trecho parado > 2 s? personagem bonito e on-model?

Sem commit. Sem APIs pagas (nada de ElevenLabs). Não rode `npm install`. Rode no máximo 2 renders ao mesmo tempo (máquina de 4 núcleos compartilhada com outros agentes).

## Relatório final (curto)
Arquivos criados, exports com props (assinatura), o que cada plano faz (tempo → ação), tempo por quadro, limitações. Inclua o caminho das folhas de contato finais.

## O que já existe (fase 1 pronta — use, não redesenhe)
- **Elenco:** `elenco.tsx` (o cabeçalho lista TODOS os exports e props). Folhas: composições `Folha18-Ovelha`, `-Mae`, `-Davi`, `-Jesus`, `-Cansados`, `-Paulo`, `-Luz`, `-Objetos` (veja as imagens em `/tmp/claude-0/s/404032050301/scratchpad/elenco/final/*.jpg`). Obs.: PessoaSentada/PessoaAjoelhada só de frente, mãos acima de y≈−150; gotas de suor só leem em plano fechado.
- **Cenários:** `cenarios.tsx` + PNG `public/ep18/fundos/` → `<F n="nome"/>`: quartoMadrugada, quartoMadrugadaPaz, palacioNoite, cavernaDeserto, ceuDeserto, banheiro, estradaTarde, getsemani, celaRomana, mesaPapel, diaRua, noiteQuarto, ceuGloria. Folha: `/tmp/claude-0/s/404032050301/scratchpad/cen/final_cenarios_0000.jpg` e guias `final_guias_0000.jpg`.
  Peças vivas (mesmas coordenadas do PNG, no svg 1920x1080 sem transform próprio): `CamaFrente {cena, k (madrugada→paz), puxa, corpo}` (cobertor POR CIMA da ovelha deitada), `ChamaLamparina`, `LuaNuvem {k}`, `EstrelasPisca`, `PoeiraFeixe`, `FrestaLuz {k, dourada}`, `RelogioCriado`, `LuaCheia`; constantes Q18, QN18, CAMA18, P18, C18, D18, B18, E18, G18, R18, M18, DR18, GL18.
  | Cenário | Pontos |
  |---|---|
  | quartoMadrugada/Paz | parede/chão y=740; travesseiro (800,590); borda do cobertor y=670 → origem da cabeça deitada (800,670); pés da cama y≈1004; relógio 03:12 em (1235,490) já no PNG; sentinela de luz com pés em (1700,800) na porta (x 1570–1832); ovelha ajoelhada no tapete ≈(1300,930) |
  | noiteQuarto | travesseiro (960,610), cobertor y=690, relógio (1305,510) |
  | palacioNoite | Davi sentado na almofada (800,918), livre x 560–980; mesinha x 990–1330 tampo y 752; pavio (1262,723); chão ≈918 |
  | cavernaDeserto | pedra de sentar tampo (740,842); fogueira em (1020,905) (Fogueira2 ao vivo, s=1.1); chão ≈900 |
  | ceuDeserto | ninho (1512,548); céu livre x 260–1080 y 120–680; deserto ≈930 (só 1920x1080: use zoom ≥1,3 para "subir") |
  | banheiro | mãe sentada encostada na porta ≈(780,880); porta x 640–920 y 300–800; base da torneira (1310,600); basculante x 1000–1190 y 110–220 |
  | estradaTarde | estrada y≈940, livre x 440–1300; árvore base (1650,900), sombra p/ sentar (1560,920) |
  | getsemani | pedra tampo (1080,772); Jesus ajoelha ≈(880,930); discípulos ≈(470,800); chão 930; lua (1450,230) r104 |
  | celaRomana | banco assento (700,768); mesa x 880–1200 tampo 706; guarda ≈(1430,880); porta x 1520–1790; feixe de luz ≈(720,960); chão ≈880 |
  | mesaPapel | papel livre x 300–1620, y 140–960 |
  | diaRua | calçada y=850; conteúdo em x 480–1440 |
  | ceuGloria | luz (960,300); livre x 520–1400, y 160–880 |
- **IDs de composição usam hífen** (`Folha18-x`, `Ansiedade18Parte3`): o Remotion recusa "_" — nunca registre id com "_".
- **Teste da sua parte:** `node tools/stills.mjs Ansiedade18ParteN <pasta>/x_ <quadros> 0.4` (quadros GLOBAIS = segundos×30). Rode UM render por vez (5 animadores dividem 4 núcleos).
- **Faixa de apoio:** exporte `APOIO_N: Ap[]` com frases curtas (≤ 38 caracteres, palavra-chave entre *asteriscos*), uma por ideia, entrando na palavra-âncora (`t: palavra(...) - 0.05`); onde houver carimbo/etiqueta embaixo no centro, use `ate`. **Rastreador:** `ACENDE_N` = instante em que o item da sua parte é dado como feito (partes 2, 3 e 4: um número cada).
