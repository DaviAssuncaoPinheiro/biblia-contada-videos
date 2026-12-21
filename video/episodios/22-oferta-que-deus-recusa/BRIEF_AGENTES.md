# Brief comum dos agentes de cena — Ep. 22 "Deus aceita qualquer oferta? Não." (Ml 1:10)

Repositório: `/home/user/biblia-contada-videos`. Código: `video/src/episodios/22-oferta-que-deus-recusa/`. Composição: `Oferta22Mudo` (1920x1080, 30 fps, **179,65 s = 5.390 quadros**). A narração está pronta: não gere áudio e não gaste ElevenLabs.

## Leia antes de escrever qualquer linha
1. `claude/roteiro-22-oferta-que-deus-recusa.md`, nesta ordem:
   - **seção 8 primeiro** (pesquisa visual com as medições dos hits contra os flops: ela manda sobre o resto);
   - seção 4 (direção visual e roteiro de cor);
   - seção 5 (decupagem). Os tempos da seção 5 são antigos, de antes do corte para 2:59. **Use sempre as palavras de `words.json`**, nunca o número escrito.
2. `video/.claude/skills/estilo-mascote/SKILL.md`: traço, `Ovelha2`, `Pessoa2` (Jesus = preset `JESUS2` de `src/estilo/v2/pessoa2.tsx`) e cenário v2 (`src/estilo/v2/*`).
3. `claude/dinamica.md` e `src/estilo/dinamica.tsx`: `acao`, `amassa`, `arco`, `balanco`, `congela`, `tremor`, `QuadroImpacto`.
4. Moldes de código prontos:
   - `src/episodios/18-nunca-te-conheci/planos1.tsx` (Plano, `M = {âncoras}`, APOIO, ACENDE, SFX; é o episódio mais recente no horizontal);
   - `src/episodios/17-como-vencer-a-tentacao/planos2.tsx` linhas 219–340: **o CTA-cena do ep. 17**, que é o modelo do CTA deste episódio.
5. Peças prontas (NÃO EDITAR; importe):
   - `../18-nunca-te-conheci/terno.tsx`: `OvelhaTerno` (props da Ovelha2 + `terno` 0..1, `cracha`, `biblia`). É "você indo pra igreja".
   - `../17-como-vencer-a-tentacao/extra2.tsx`: `CelularGrande`, `TelaComentarios`, `BalaoDigita`, `BarraPlayer`.
   - `../08-o-que-deus-nao-pode/elenco.tsx`: `Pausa` (⏸/▶), `Aviao`. `../08-o-que-deus-nao-pode/comum.tsx`: `Gloria` (luz divina).
   - `../04-como-vai-ser-o-ceu/kit.tsx`: `CarimboGrande`.
   - `comum.tsx` deste episódio: `Plano`, `H`, `S_`, `push`, `Ov`, `Ps`, `F`, `Escuro`, `boca`, `w(bloco, palavra, n)`, `wf`, `T`, `noItem`, `ET`, `pulso`, **`INICIO_PARTE`**, **`T_VOLTA`**.
   - `index.tsx`: HUD com letreiro do item, rastreador "4 ofertas que Deus RECUSA" e faixa de apoio. Você não mexe nele.
   - Prints REAIS do app, sem preço, em `public/episodios/22-oferta-que-deus-recusa/app/`:
     - `home`, `criacao`, `conversa_jose`, `sentir`, `biblioteca`;
     - `mapa` (lista de mapas) e `mapa_gn` (mapa de Gênesis com rota);
     - `linha` (linha do tempo) e `origens_caim` (linha do tempo com "Caim e Abel").
     - Todos são PNG de iPhone 1170x2532. Use com `staticFile("episodios/22-oferta-que-deus-recusa/app/<n>.png")`.
   - **Para outras peças**, antes de desenhar procure com `grep -rn "export const <Nome>" src`: há `Moedas`, `Palco`, `Templo`, `Cadeado`, `Coracao*`, `LivroGrande`, `Pergaminho*` etc.

## Pedido do dono sobre o estilo
- **Personagens NÃO mudam:** a ovelha (Ovelha2), a ovelha de terno (OvelhaTerno), Jesus (Pessoa2 + JESUS2) e as pessoas (Pessoa2), com o mesmo traço e as mesmas cores.
- **O estilo de animação PODE e DEVE ficar mais vivo:**
  - câmera mais dinâmica (push, pan, chicote entre planos, mergulho em objetos);
  - transições criativas: o envelope fecha a tela, um objeto vira o próximo cenário, wipe por gesto;
  - squash & stretch, arcos, antecipação e follow-through;
  - partículas leves e mais interação entre personagens.
- A pesquisa mostrou: os hits recentes têm movimento médio de 8,5–11 e menos de 9% do tempo parado; os flops ficam parados de 17% a 23% do tempo.

## Seus arquivos (só estes)
- `planosN.tsx` da sua parte (substitua o provisório) e quantos `elencoN*.tsx` novos precisar, com o seu N no nome.
- Exporte exatamente:
  - `PLANOS_N: Plano[]`;
  - `APOIO_N: Ap[]`;
  - `ACENDE_N: number[]` (instante em que o rastreador acende o item da parte);
  - `SFX_N: { t: number; sfx: string; forca?: number }[]`.
- O primeiro plano começa em `INICIO_PARTE[N]`. O último dura até o início da parte seguinte, onde o plano dela assume.
- Não faça commit nem push. Não edite arquivos de outra parte nem os compartilhados.

## Tempos (s) — ancore tudo em palavra com `w("BLOCO", "palavra", n)`
H1 0,0 · H2 7,78 · H3 13,67 · H4 19,20 · I1a 27,23 · I1b 29,93 · **J1 36,94 (voz de Jesus)** · I1c 41,70 · **Q1 47,84 (CTA)** · **I2a 55,81 ("Agora volta, porque a segunda aconteceu na primeira família da Terra")** · T_VOLTA ≈ 57,6 ("aconteceu") · I2b 60,46 · I2c 70,06 · I2d 73,26 · I3a 82,24 · I3b 84,93 · I3c 92,71 · I3d 101,51 · I4a 106,64 · I4b 109,84 · I4c 116,82 · I4d 124,31 · I4e 132,02 · O1 136,42 · O2 139,62 · **J2 148,52 (voz de Jesus)** · O3 151,92 · F1 157,41 · F2 165,99 · F3 176,17 · fim 179,65.

O texto exato e o tempo de cada palavra estão em `video/episodios/22-oferta-que-deus-recusa/audio/words.json` (`words[]` com `text`, `start`, `end`, `block`). O normalizador do `w()` tira acento e pontuação. Confira o índice `n` das palavras repetidas.
O bloco "I2e" (escreve coração) **não existe mais**.

| Parte | Trecho | Conteúdo |
|---|---|---|
| 1 | 0 → I1a | Gancho H1–H4 + `quadro0.tsx` + `capa.tsx` |
| 2 | I1a → T_VOLTA | Item 1 + CTA-cena + "Agora volta" |
| 3 | T_VOLTA → I3a | Item 2, Caim |
| 4 | I3a → I4a | Item 3, a que sobra |
| 5 | I4a → O1 | Item 4, a mais bonita |
| 6 | O1 → fim | Objeção + final + loop |

## Regras de imagem (medidas nos hits; o dono cobra)
1. **Nunca parado:** em todo plano há algo acontecendo dentro (gesto, reação, objeto entrando); piscar e respirar sempre. Nenhum trecho de 1,5 s sem movimento visível. Meta: menos de 8% de quadros parados.
2. **Ritmo:** plano médio de 2,3–2,8 s (troca de plano ou movimento novo de câmera). Na parte 1, ~2,1 s. Frase com mais de 4 s pede 2 acontecimentos na tela. Varie: mais curto na tensão, mais longo na emoção (J1, J2, final).
3. **Tremor e hit-stop só nos golpes principais**, no máximo 1–2 por bloco; 1–2 coisas animando por vez.
4. **Interação:** em cada item, pelo menos 1 momento de dois personagens reagindo um ao outro (olhar, entregar, devolver, abraçar, apontar, rir). Jesus nunca bravo: calmo, firme, carinhoso.
5. **Atuação:** a expressão muda 2–4 quadros ANTES da palavra; olhos → cabeça → corpo; reação segurada ≥ 0,6 s; silhueta clara. Boca sincronizada com `boca(a, "BLOCO")` quando o personagem fala: Jesus em J1 e J2.
6. **Eixo:** Jesus SEMPRE à DIREITA da tela; a ovelha e as pessoas à esquerda.
7. **Envelope de oferta** = símbolo do episódio. Envelope branco-creme com um coração vermelho e a palavra "OFERTA" escrita à mão. A parte 1 define o componente em `elenco1_envelope.tsx` (`EnvelopeOferta` com props `a`, `amassa`, `brilho`, `aberto`, `s`, `id`). As outras partes, se precisarem do envelope antes de a parte 1 terminar, desenham uma cópia local idêntica (branco #fbf3e2, contorno #3b2416, coração #c2513a).
8. **Texto:** só a palavra-chave na tela (`ET`, `Carimbo` com a referência, ex.: "ML 1:10"), nunca a frase inteira. Fonte dos letreiros: `FONTE.titulo`. Texto legível em qualquer fundo.
9. **Áreas reservadas:**
   - durante os itens (`noItem(t)`), o canto superior esquerdo (x < 800, y < 300) é do letreiro e do rastreador;
   - sempre, a faixa de apoio em y 950–1030 (nada importante atrás);
   - carimbo no canto inferior direito ou onde não colidir.
10. **Cor:** siga o roteiro de cor (seção 4). O dourado vivo fica guardado para Deus/luz e para a oferta ACEITA no final.
11. **Estilo v2:**
    - traço #3b2416, cor chapada, `filter="url(#t2)"` em todo grupo desenhado ao vivo;
    - brilho com `filter="url(#bri2)"`, sem círculos duros;
    - sem gradiente gritante;
    - sem sangue e sem animal sacrificado (o mascote é uma ovelha).
12. **Desempenho:** cada quadro renderiza em menos de 3 s.

## Faixa de apoio (`APOIO_N`)
- Uma frase-chave curta por ideia (≤ 38 caracteres), em MAIÚSCULAS, com a palavra principal entre `*asteriscos*` (fica vermelha).
- Troca junto com a fala (`t` = palavra − 0,1).
- Cubra todo o trecho, sem buracos maiores que 3 s.

## Som (`SFX_N`)
- Cada evento no instante exato da ação.
- `sfx` em {`whoosh`, `pop`, `baque`, `porta_bate`, `porta_abre`, `carimbo`, `brilho`, `coral`, `moedas`, `papel`, `tum`, `sino`, `multidao`, `aplauso`, `vento`, `plim`}.
- `forca` de 0 a 1 (padrão 0,6); golpes principais com 1. No geral, baixo e discreto.

## Verificação (obrigatória antes de relatar)
1. `cd video && npx tsc --noEmit -p .` sem erro nos seus arquivos.
2. Folha de contato:
   - `node tools/stills.mjs Oferta22Mudo /tmp/claude-0/s/806760049319/scratchpad/ep22/pN/q <quadros separados por vírgula> 0.5`
   - quadros = 30 × segundos: 1 por plano, mais antes/golpe/depois de cada batida;
   - depois `python3 tools/folha.py /tmp/claude-0/s/806760049319/scratchpad/ep22/pN q <mesmos quadros> /tmp/claude-0/s/806760049319/scratchpad/ep22/pN/folha.jpg` (se a assinatura for outra, leia o arquivo).
   - **Olhe as imagens** (Read) e corrija até passar:
     - o texto está legível?
     - há algo atrás do HUD ou da faixa?
     - mãos e objetos aparecem?
     - personagem de costas sem querer?
     - quadro vazio?
     - Jesus fora da direita?
3. **Teste de movimento:** renderize sua parte em baixa resolução e meça.
   - Render: `node tools/render.mjs Oferta22Mudo /tmp/claude-0/s/806760049319/scratchpad/ep22/pN/mov.mp4 <quadro_ini> <quadro_fim>`, com o trecho inteiro ou ~20 s representativos.
   - Medição: `python3 /tmp/claude-0/s/806760049319/scratchpad/viz/bin/medir.py <mp4> pN 0 1`.
   - Meta: `total.parado` ≤ 8 e `total.mov` ≥ 8. Se ficar fora, ponha mais ação dentro dos planos parados.
4. Outros agentes renderizam ao mesmo tempo: faça as folhas em lotes de no máximo ~12 quadros.

## Relatório final (curto, em português)
- Lista de planos (início em s + o que mostra).
- Golpes principais (instante).
- `SFX_N` resumido.
- Resultado do teste de movimento.
- Pedidos de mudança em arquivo compartilhado.
- Caminho da folha de contato final.
