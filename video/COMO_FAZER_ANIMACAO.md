# Como fazer um vídeo animado de alta qualidade com IA (multiagentes)

Processo usado no "Ácido pra Metal" (90 s, 1920x1080, 8 cenas, 9 personagens). Ele serve para qualquer estilo, personagem ou nicho. Tudo é feito em código: Remotion + React + SVG, sem imagem gerada por IA. O áudio vem do ElevenLabs.

**Por que em código:** o personagem fica idêntico em todos os quadros, toda ação pode ser ajustada por número, e uma frase do roteiro pode mudar sem redesenhar nada.

---

## 0. Visão geral: o fluxo inteiro

```
1. Roteiro com gancho          → texto + tempos estimados + decupagem (storyboard)
2. Base de estilo               → paleta, traço, kit de desenho e kit de animação
3. Personagem principal         → feito por você (o orquestrador), vira o "padrão-ouro"
4. Elenco, cenários, props, FX  → AGENTES EM PARALELO, cada um com seu lote
5. Cenas                        → AGENTES EM PARALELO, cada um dono de 1–3 cenas
6. Montagem                     → transições, legenda, vinheta (você)
7. Revisão                      → folhas de contato + revisores independentes
8. Render mudo                  → aprovação do visual ANTES de gastar com áudio
9. Áudio                        → voz por fala, trilha por cena, SFX nos eventos, mix
10. Render final                → trechos em paralelo + concatenação + áudio
```

Regra de custo: **valide o visual sem áudio primeiro.** Narração, música e efeitos gastam créditos. Só gere quando o visual estiver aprovado.

---

## 1. Roteiro: o que segura a retenção

### Gancho (0–5 s)
- **A pergunta ou a promessa já na primeira frase.** O espectador precisa saber em 3 s por que deve ficar.
  - Fraco: "Isso é um pneu caindo no teu estômago."
  - Forte: "Se teu estômago derrete até um pneu… por que ele não derrete VOCÊ?"
- **Impacto visual no quadro 0.** Nada de abertura, logo ou personagem se apresentando. O primeiro quadro já tem ação (o pneu caindo).
- **Imagem absurda e concreta.** Um pneu derretendo vale mais que "o ácido é forte".
- **Título grande na tela** com a palavra-chave, para quem assiste sem som.

### Corpo
- **Uma revelação visual a cada 8–15 s:** novo cenário, personagem novo ou virada.
- **Troca de plano a cada 2–4 s.** Pode ser só a câmera mudando.
- **Plantar e pagar:** o que aparece no começo volta no fim (pneu → "ferro ele derrete").
- **Conflito personificado:** órgãos com rosto que brigam, se assustam e comemoram. Isso dá a sensação de "guerra", não de aula.
- **Texto grande só na palavra-chave.** A legenda fica no terço inferior.

### Fechamento
- Frase compartilhável com CTA embutido: "Manda pra quem diz que tem estômago de ferro."
- Piada final de uma linha (o "button").

### Formato do roteiro (arquivo único, fonte da verdade)
```ts
export const FALAS = [
  { de: 0.30, ate: 2.78, texto: "Se teu estômago derrete até um pneu…", destaque: ["pneu…"] },
  { de: 3.00, ate: 4.84, texto: "…por que ele não derrete VOCÊ?", destaque: ["VOCÊ?"] },
  // ...
];
export const CENAS = { c1: [0, 6], c2: [6, 13], /* ... */ };
export const palavra = (texto, n = 1) => /* instante em que a palavra é falada */;
```
**A peça-chave é `palavra()`.** Toda ação forte é ancorada numa palavra: `const SPLASH = palavra("caindo")`. Nunca use um segundo solto. Quando a voz real chegar, basta trocar os tempos das falas e a animação inteira se reancora sozinha.

### Storyboard (STORYBOARD.md)
Para cada cena: tempo, falas, planos (câmera, quem está em quadro, ação de cada um) e o momento de impacto. Escreva com detalhe, porque é o que os agentes animadores vão seguir.

---

## 2. Base de estilo (você faz, antes de qualquer agente)

Um arquivo `base.tsx` com:

| Peça | O que é |
|---|---|
| Paleta `C` | 15–25 cores com nome (`C.acido`, `C.pele`...). Ninguém inventa cor fora dela. |
| Traço | Espessura de contorno fixa (`SW = 5`) e uma cor de linha só. |
| `Massa` | Volume padrão: base + sombra em crescente + brilho + contorno. É o que dá o "acabamento de vinil". |
| `Rosto` | 12–15 expressões prontas (feliz, medo, bravo, pânico, maroto…), piscar e boca de fala. |
| `Mao`, `Membro` | Braços e mãos com direção correta. |
| `Camera` | Zoom/pan/rotação + `camEntre` para interpolar planos. |
| Kit de tempo | `ir`, `mola`, `suave`, `saida`, `entrada`, `piscar(a, seed)`, `respira`, `tagarela` (boca falando). |

### Kit de animação (os 12 princípios da Disney em funções)
```ts
acao(a, t, v0, v1)        // antecipação → disparo → passa do ponto → assenta
amassa(a, [contatos])     // squash & stretch no impacto
arco(a, t0, t1, p0, p1, h) // trajetória em arco, nunca em linha reta
balanco(a, [eventos])     // overlap: chapéu, lenço e cabelo continuam mexendo depois
congela(a, [hits], 4)     // hit-stop: congela 3–5 quadros no impacto
tremor(a, [hits], amp)    // tremor de câmera
```
Tudo é **função do tempo `a`**, sem estado guardado. Assim qualquer quadro pode ser renderizado sozinho, o que permite o render em paralelo.

Documente as regras em `ESTILO.md` (paleta, proporções, o que é proibido). Os agentes leem esse arquivo.

---

## 3. Personagem principal: o padrão-ouro (você faz)

O mascote (Glóbi) foi feito por mim, não por um agente, porque **ele define o nível de qualidade que todo o resto copia.**

Entregáveis de um model sheet completo:
1. **Giro:** frente, 3/4, perfil e costas, com a mesma altura.
2. **Construção:** formas básicas, proporções e guia de altura.
3. **Paleta** com nomes.
4. **Expressões:** 12 rostos e as bocas de fala.
5. **Folha de movimento (animação curta):** parado (respirando), andando, falando/apontando, pulando (com amassa).
6. **Regras:** "o óculos fica na testa", "o lenço sempre balança", "a luva tem polegar".

Contrato técnico de todo personagem: **pés na origem (0,0)**, mais props `expr`, `olhar`, `pisca`, `boca`, `vira` (giro), `maoE`/`maoD` (posição das mãos) e `s` (escala). Com isso, qualquer agente posiciona qualquer personagem do mesmo jeito.

---

## 4. Arquitetura multiagente

### Princípio: o orquestrador define o contrato, os agentes executam em lotes que não se sobrepõem

```
                    ORQUESTRADOR (você)
     roteiro · base de estilo · mascote · briefing · montagem
                           │
     ┌─────────────────────┼─────────────────────┐
FASE 2 (paralelo, ~4 agentes)              FASE 3 (paralelo, ~4 agentes)
  A: elenco 1 (4 personagens)                1: cenas 1, 2, 8 (gancho + fecho)
  B: elenco 2 (4 personagens)                2: cenas 3, 5
  C: cenários (3 ambientes)                  3: cena 4 (a maior)
  D: props + efeitos + tipografia            4: cenas 6, 7
                           │
                FASE 4: revisores independentes
                (sem o contexto de quem fez → olhar fresco)
```

### Regras que fazem funcionar
1. **Cada agente é dono de arquivos próprios.** "Mexa só nos SEUS arquivos" (ex.: `cenas/cena4.tsx`, `cenas/c4_pecas.tsx`). Arquivos compartilhados (base, roteiro, personagens) são **somente leitura** para os animadores. Isso evita conflito com 4 agentes editando ao mesmo tempo.
2. **Contrato de interface fixo:** `export const Cena4: React.FC<{ a: number }>`, onde `a` é o tempo **global** em segundos. A montagem chama todas as cenas do mesmo jeito.
3. **Briefing comum + parte específica.** Um `BRIEF_ANIMACAO.md` igual para todos (o que existe, o contrato, o padrão de qualidade, a verificação). A mensagem de cada agente só acrescenta as cenas dele.
4. **Divida pelo trabalho, não pela contagem de cenas.** A cena 4 (16 s, a mais densa) foi sozinha para um agente. As cenas curtas foram agrupadas.
5. **Agrupe o que precisa de coerência.** Gancho e fechamento (cenas 1 e 8) ficaram com o mesmo agente, porque o pneu plantado precisa ser pago.
6. **Não delegue o que define o padrão.** Mascote, base de estilo e roteiro ficam com o orquestrador.
7. **Os agentes rodam em segundo plano.** Enquanto isso, você prepara o próximo passo (montagem, transições).

### Modelo de briefing para um agente animador
```
Você é um animador sênior de desenho animado (timing, atuação, câmera, efeitos)
trabalhando num vídeo de 90 s feito 100% em código (Remotion + SVG/React).

O QUE JÁ EXISTE (leia tudo antes de animar):
- ESTILO.md, STORYBOARD.md (siga as SUAS cenas), roteiro.ts (FALAS, palavra())
- base.tsx (kit de desenho e animação), personagens/*.tsx (pés na origem),
  cenarios/*.tsx, props.tsx, fx.tsx, folhas/*.tsx (exemplos de uso)

CONTRATO: src/.../cenas/cenaN.tsx exporta CenaN: React.FC<{a}> (tempo global),
desenha o quadro INTEIRO com câmera própria. Trate `a` fora da janela (clamp).
NÃO edite arquivos compartilhados; peças novas vão em cenas/cN_*.tsx.
Legenda no centro em y≈900: nada importante atrás da faixa y 830–970.

PADRÃO DE QUALIDADE:
- Nenhum quadro parado: câmera viva, todos piscando, respirando e olhando o que importa.
- Ação forte = antecipação → disparo → passa → assenta; impacto = amassa + estrela
  + tremor + partículas + hit-stop de 3–5 quadros. Trajetórias em arco. Overlap.
- Troca de plano a cada 2–4 s; uma revelação visual por fala; texto grande só na palavra-chave.
- Coerência: escala, posição dos objetos e direção de tela consistentes entre planos.
- Performance: < 2 s por quadro.

VERIFICAÇÃO (obrigatória, mínimo 3 rodadas):
renderize quadros → monte uma folha de contato → OLHE a imagem → corrija.
Confira os quadros exatos de cada impacto (t, t+1q, t+2q). Typecheck limpo.
Sem commit. Sem APIs pagas.

RELATÓRIO: arquivos, tempo → ação de cada plano, tempo por quadro, limitações.
```

---

## 5. O ciclo de verificação (o que mais aumenta a qualidade)

Uma IA não "vê" a animação enquanto escreve o código. O ciclo **render → olhar → corrigir** é o que transforma código em animação boa.

1. **Stills em pontos-chave:** `stills.mjs <Comp> out/x_ 0,15,30,... 0.35`, um quadro a cada 0,5 s, em escala reduzida para ser rápido (180 quadros em ~2 min).
2. **Folha de contato:** 12–30 quadros numa grade (Python/PIL) e **ler a imagem.**
3. **Checklist de cada folha:**
   - Alguém cortado errado na borda? Cabeça ou mão fora do quadro?
   - Algo importante atrás da legenda?
   - Textos se sobrepondo?
   - A pose é legível (silhueta clara)?
   - Escala e posição coerentes de um plano para o outro?
   - O impacto tem antecipação? O quadro do impacto tem estrela e tremor?
   - Há trechos parados ou repetitivos?
4. **Revisor independente:** um agente novo, sem o histórico de quem animou, recebe as folhas e o storyboard e aponta problemas. Quem fez tende a ver o que quis fazer, não o que está na tela.

---

## 6. Montagem (orquestrador)

- **Transições variadas e motivadas:** corte seco (gancho), chicote com blur horizontal (mudança de lugar), zoom (entrar em detalhe), flash (alerta), íris (mudança de tom).
- **Legenda viral:** blocos de 2–4 palavras, fonte grossa com contorno, e a palavra falada cresce e muda de cor. Os destaques têm cor própria.
- **Vinheta global** para segurar o olho no centro.

---

## 7. Render

- Cada quadro depende só de `a`, então dá para dividir em **trechos em paralelo** (4 núcleos → 4 trechos):
  ```
  ENTRY=src/corpo/index.ts node tools/render.mjs Comp out/p_0.mp4 0 674 &
  ... (675–1349, 1350–2024, 2025–2699)
  ffmpeg -f concat -safe 0 -i lista.txt -c copy video_mudo.mp4
  ```
- 90 s levaram cerca de 7 min (~0,6 s por quadro por trecho).
- Mais de 100 MB não entra no GitHub: guarde o MP4 fora do git.

---

## 8. Áudio (só depois do visual aprovado)

### Voz
- **Uma geração por fala** (não o roteiro inteiro de uma vez), com `previous_text`/`next_text` para manter a entonação contínua.
- **Encaixe na linha do tempo:** cada fala começa no `de` da sua fala. Se não couber até a próxima, acelere até ~1,2× e, se ainda não couber, adiante o início.
- Depois do encaixe, **reescreva os tempos de `FALAS` com a posição real** de cada fala. Legenda e animação passam a seguir a voz de verdade.
- **Vozes por personagem:** narrador animado e outro personagem com outra voz + filtro (megafone = passa-banda 420–3600 Hz + leve distorção + eco).
- Escreva números e siglas por extenso para o TTS ("pH 1,5" → "pê agá um vírgula cinco").

### Trilha
- Música gerada com um **plano de composição por seção = uma seção por cena**, com a duração exata em ms e o estilo de cada momento (suspense, ação, herói, final com "button").

### Efeitos (SFX)
- Liste os **eventos visuais com tempo** (impacto, splash, mordida, transição, alarme) e gere um efeito curto para cada tipo.
- **"Camas"** (loops) para ambientes: chiado de ácido, batimento, obra.
- Efeitos sincronizados com a palavra podem soar sob a fala, abaixados ~6–8 dB.

### Mix
- Hierarquia: **voz > efeitos > música.**
- Música ~17 dB abaixo da voz durante a fala e ~9 dB abaixo nos silêncios, com rampas suaves (ducking).
- Master em **-14 LUFS**, pico ≤ -1 dBTP (padrão do YouTube).

---

## 9. Erros que aconteceram e como evitar

| Problema | Causa | Prevenção |
|---|---|---|
| Ações fora de sincronia depois de mudar o texto | `palavra("derrete", 3)` conta ocorrências; ao trocar o texto, a contagem mudou | Depois de mudar o roteiro, rode um script que lista o tempo de **todas** as âncoras antes e depois e compare |
| Polegar e braço com listras estranhas | Rotação da mão sem considerar a direção do braço | Conferir o model sheet ampliado antes de liberar para os agentes |
| Personagem cortado no topo no zoom | Câmera calculada sem margem | Checklist de borda em toda folha de contato |
| Título cobrindo um elemento do cenário | Duas camadas de texto na mesma região | Reservar zonas: título no terço superior, legenda no inferior |
| Mix com volume "NaN" | Duração múltipla exata do bloco de análise (bloco vazio) | Tratar bordas nas ferramentas |
| Gancho fraco na v1 | Mostrava o objeto, mas a pergunta só vinha aos 10 s | **Pergunta nos primeiros 3 s**, com a imagem de impacto de fundo |

---

## 10. Checklist rápido para o próximo vídeo

- [ ] Roteiro com a pergunta ou promessa nos primeiros 3 s e impacto visual no quadro 0
- [ ] `FALAS` + `CENAS` + `palavra()` + STORYBOARD detalhado
- [ ] Base de estilo (paleta, traço, `Massa`, `Rosto`, kit de animação) + ESTILO.md
- [ ] Mascote com model sheet completo (giro, expressões, movimentos) **feito pelo orquestrador**
- [ ] Briefing comum escrito
- [ ] Fase 2: agentes de elenco, cenários e props/FX, cada um com folhas de modelo
- [ ] Aprovar as folhas olhando as imagens
- [ ] Fase 3: agentes animadores donos de cenas disjuntas, com ≥ 3 rodadas de verificação cada
- [ ] Montagem: transições + legenda + vinheta
- [ ] Folhas de contato do vídeo inteiro + revisor independente
- [ ] Render mudo → aprovação
- [ ] Voz por fala → encaixe → tempos reais no roteiro
- [ ] Trilha por cena + SFX nos eventos + mix a -14 LUFS
- [ ] Render final em trechos paralelos + áudio
- [ ] Título, legenda do post e comentário fixado com pergunta (gera comentários)
