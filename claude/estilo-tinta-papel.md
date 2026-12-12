# Estilo "Tinta e Papel" — guia oficial da série horizontal (16:9)

Aprovado em 04/12/2026. Quadro de referência: `claude/teste-estilo-v3-ceu.png`.

Onde está cada parte:
- Gerador do quadro de referência (SVG): `claude/gera-teste-estilo-v3.py`.
- Componentes Remotion prontos: `video/src/estilo/tintaPapel.tsx`.
- Fontes: `video/public/fonts/` (Londrina Solid Black, Caveat Brush, Patrick Hand; todas OFL e gratuitas).

## 1. Ideia
Ilustração de livro/gravura feita à mão: tinta marrom-escura, aquarela chapada e papel envelhecido.
Referências estudadas: BibleProject (série Apocalipse, tinta sobre kraft e letreiros à mão) e o
que designers apontam como "cara de feito à mão" (linha de peso variado, imperfeição, textura real,
letra à mão).
Objetivo: **não parecer IA** e ser fácil de manter igual em 4 minutos de vídeo.

## 2. Regras (obrigatórias)

| Faça | Nunca faça |
|---|---|
| Fundo = papel: `PapelPorCima` sempre como última camada da arte | Degradê liso de céu ou de chão |
| Cor = aguada chapada (`Aguada`), com borda irregular, granulada, em multiply | Brilho/glow difuso, bloom, lens flare |
| Sombra = hachura à mão (`Hachura`) | Sombra em degradê ou blur |
| Contorno em tinta `#2b1d17`: grosso por fora (5–5,5), fino por dentro (2–2,5) | Contorno uniforme e perfeito, ou sem contorno |
| Tudo com `filter="url(#tinta)"` (linha tremida) | Formas geométricas perfeitas sem filtro |
| Luz = raios de gravura (traços finos, longos e curtos alternados) + papel "levantado" | Raios em polígono com degradê |
| Nuvem de gravura: lóbulos de raios variados, base reta, hachura só embaixo | Nuvem de círculos iguais, rosa algodão-doce |
| Paleta curta (seção 3), com no máximo 1 cor forte por cena além do ouro | Arco-íris, neon, saturação alta |
| Texto desenhado à mão (seção 4) | Caixinha branca arredondada com fonte sans genérica |

## 3. Paleta (`COR` em `tintaPapel.tsx`)

| Uso | Hex |
|---|---|
| Papel / papel claro | `#eadfc6` / `#f6edd8` |
| Tinta (todo contorno e texto) | `#2b1d17` |
| Ouro (luz, auréola, cidade) | `#dcaa48`, `#c18a33` |
| Vermelho (manto, destaque, carimbo, X) | `#b4452f`, `#8f3427` |
| Céu | `#8fadc0`, `#6f8ea6` |
| Grama/morro | `#9fae80`, `#7f9064` |
| Lã / túnica | `#f8f2e6` |
| Pele / cabelo | `#e9b58d` / `#5a3923` |
| Couro / cascos | `#8b5a35` / `#6b4630` |
| Pedras preciosas (só em detalhes) | `#b4452f #4f7397 #5f8a62 #8a5b8c #d6a13e #3f7f86 #c46a3a #6d6aa0` |

Cenas tristes ou de juízo: mesma paleta, com o céu trocado por aguada cinza-azulada escura
(`#4d5a66`) e o ouro reduzido a 1 ponto de luz. Não se muda para um degradê escuro.

## 4. Tipografia e elementos de tela

| Elemento | Componente | Fonte / forma |
|---|---|---|
| Item atual ("2 · UMA CIDADE…") | `Letreiro` | Selo preto com número em Londrina + faixa de papel com rabo dobrado, Londrina 58 |
| HUD de progresso ("5 coisas sobre o céu ●●○○○") | `Rastreador` | Caveat Brush 40; bolinhas vermelhas que "pingam" ao acender |
| Referência bíblica | `Carimbo` | Carimbo vermelho duplo, rotação −4°, Londrina 58 |
| Número/medida | `Nota` | Caveat Brush 84 vermelho + linha menor em tinta, revelada com wipe |
| Ideia errada ("Esquece.") | `XErrado` | 2 traços vermelhos grossos desenhados em sequência |
| Régua/seta de medida | (SVG à mão) | Linha levemente torta, pontas de seta abertas |

Posições fixas: letreiro e rastreador no canto superior esquerdo; carimbo no canto inferior
direito; notas ao lado do objeto medido. Nada fica no centro de baixo, onde o TikTok põe a legenda.

## 5. Personagens
- **Ovelha = "você"** (avatar do espectador): lã `#f8f2e6` com cachinhos em traço fino, pano de
  pastor creme com faixa de couro, orelhas com rosa por dentro, cascos marrons, cajado.
  Hachura só na barriga.
- **Jesus = guia**: túnica creme com hachura no lado da sombra, manto vermelho, cabelo e barba
  `#5a3923` com fios claros, auréola de aguada ouro com anel tracejado.
- Os personagens usam `filter="url(#tinta)"` com `ferver` ligado (a semente troca a cada 4
  quadros): é a "linha fervendo" da animação feita à mão, que dá vida até ao plano parado.
- Expressão vem de sobrancelha, boca e traços de reação (3 risquinhos), nunca de brilho.

## 6. Movimento (Remotion)
- Câmera: push-in lento (escala 1 → 1,06 em 4 s) ou pan lateral; sem rotação.
- Entradas: mola curta (`spring` com damping 14 e stiffness 160) para letreiro, carimbo e notas.
  Riscos (X, setas, régua) se desenham com `strokeDashoffset`.
- Corte a cada 3–5 s; entre itens, transição "virada de página" (wipe de papel) em vez de dissolve.

## 7. Checklist antes de render
- [ ] `PapelPorCima` é a última camada
- [ ] Nenhum degradê liso, nenhum blur de brilho
- [ ] Contorno externo mais grosso que o interno
- [ ] No máximo 1 cor forte além do ouro
- [ ] Letreiro, rastreador e carimbo nas posições fixas
- [ ] Ovelha e Jesus com o design da seção 5

---

## Visual v2 (dez/2026)

Personagens, objetos e cenários passaram a seguir a ovelha do perfil (traço marrom uniforme, cor chapada). Regras e peças: `video/.claude/skills/estilo-mascote/SKILL.md`; folhas de referência em `video/entrega/v2/`. Papel, letreiros, faixa de apoio e carimbo continuam os deste documento.
