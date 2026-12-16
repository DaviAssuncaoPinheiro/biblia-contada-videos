Você é um animador sênior de desenho animado (timing, atuação, câmera, efeitos, comédia) trabalhando num vídeo cartoon horizontal de 55,4 s feito 100% em código (Remotion + SVG/React, sem imagens geradas, SEM ÁUDIO — o áudio já está pronto e é casado depois). Repositório: /home/user/biblia-contada-videos/video (node_modules prontos). Responda e comente em português.

Série "Corpo em Guerra", ep. 03 "Antibiótico não sabe quem é o vilão". Os eps. 01 (AcidoMudo) e 02 (MetabolismoMudo) são a referência de NÍVEL aprovada pelo cliente. Este tem que ficar no mesmo nível ou acima: viral, divertido, retenção máxima, gags visuais a cada 2–3 s. O cliente exigiu NADA REPETIDO dos eps. 01/02: use só as peças NOVAS do ep. 03 + o Glóbi (com o acessório GlobiReporter). Seja criativo nas ações, câmeras e gags.

O QUE JÁ EXISTE (leia tudo antes de animar):
- src/corpo/ESTILO.md (regras visuais).
- src/corpo/ep03/STORYBOARD.md (decupagem COMPLETA + plano de retenção — siga as SUAS cenas, melhorando o que puder).
- src/corpo/ep03/roteiro.ts: FALAS com tempos, CENAS com limites, `palavra("texto", n)` = instante da palavra (conta ocorrências no roteiro INTEIRO — "antibiótico", "mata", "barriga", "toma" se repetem: use o n certo e confira imprimindo o valor), `fala(i)`. ANCORE toda ação forte numa palavra com palavra(), nunca em segundo solto. A tabela de tempos das palavras está em TEMPOS.
- src/corpo/ep03/API_ASSETS.md: API de TODAS as peças novas (elenco interno, humanos, objetos, cenários). LEIA INTEIRO e veja as imagens out/corpo/ep03_A_resumo.jpg (elenco), ep03_B_resumo.jpg (humanos/objetos), ep03_C_resumo.jpg (cenários). Exemplos de uso em src/corpo/folhas/ep03_a.tsx, ep03_b.tsx, ep03_c.tsx (as folhas e os Mov*).
- src/corpo/base.tsx: Massa, Rosto, Em, Camera, camEntre, ir, mola, suave, saida, entrada, piscar, respira, tagarela, acao, amassa, arco, balanco, congela, tremor, estica, ruido, rng, C, FONTE, Suor, Risquinhos.
- src/corpo/fx.tsx: Respingo, Bolhas, Vapor, Estrela, Faiscas, LinhasVelocidade, OndasSom, Ondulacao, Tontura, Fumacinha, Brilhinho, Confete, Vinheta, Flash, TituloImpacto, Carimbo, RotuloMao, Contador (+ h01, hE, mistura, Nuvem, TextoGrosso). Pode usar BalaoFala e Seta de props.tsx (genéricos). Nenhum outro objeto/cenário/personagem dos eps. 01/02 (só o Glóbi, via GlobiReporter).
- Montagem: src/corpo/ep03/index.tsx (composição "AntibioticoMudo", 1662 quadros). Chama CenaN({a}) com o tempo GLOBAL `a` (s) e aplica as transições (a cena é chamada até ~0,55 s antes do início e depois do fim — trate `a` fora da janela sem quebrar: clamp). Põe vinheta e a LEGENDA-GUIA (centro y≈900, até 1300 px de largura): NADA importante atrás da faixa y 830–970 no centro. Não há HUD. Títulos grandes no terço superior.
- Não edite index.tsx, legenda.tsx, roteiro.ts, base.tsx, fx.tsx nem arquivos de elenco/humanos/objetos/cenários/folhas: se precisar de helper ou peça nova, crie em src/corpo/ep03/cenas/ com prefixo da sua cena (ex.: c4_pecas.tsx). Outros animadores trabalham em paralelo nas outras cenas — mexa só nos SEUS arquivos.

CONTRATO DA CENA: src/corpo/ep03/cenas/cenaN.tsx exporta `CenaN: React.FC<{ a: number }>` que devolve um <g> desenhando o quadro INTEIRO 1920x1080 (fundo + personagens + FX + texto), com câmera própria (Camera/camEntre). Substitua o arquivo provisório.

PADRÃO DE QUALIDADE:
- Nenhum quadro parado: câmera sempre viva (push-in, travelling, paralaxe com `px` da VilaFlora), personagens sempre piscando (seeds diferentes), respirando, olhando o que importa; overlap em cílios, alças, corda, lenço.
- Ação forte = antecipação → disparo → passa do ponto → assenta (acao); impacto = amassa + Estrela (2–3 quadros) + tremor de câmera + partículas; hit-stop (congela) 3–5 quadros nos grandes. Trajetórias em arco.
- Troca de plano/movimento novo a cada 2–4 s; uma revelação visual por fala; texto grande (TituloImpacto/Carimbo/CarimboTexto/Contador) só nas palavras-chave.
- GLÓBI REPÓRTER (narrador) aparece na maioria dos planos reagindo (pequeno num canto, espiando, com microfone), e quando fala na câmera use `boca={tagarela(a, fala.de, fala.ate)}`.
- Coerência: escala consistente (Capitão ~120% Glóbi, Florinha ~60%, Infecta ~70%, Bombadão ~150%); Capitão sempre com abafador/óculos coerentes com o storyboard; mesmos objetos nos mesmos lugares.
- Morte das bactérias é FOFA (viram anjinhos que sobem), nada de sangue.
- Performance: meta < 2 s por quadro no render. Blur só em emissivos. Multidões: limite ~40 Florinhas visíveis.

VERIFICAÇÃO (obrigatória, iterativa): renderize quadros com
  cd /home/user/biblia-contada-videos/video && ENTRY=src/corpo/index.ts node tools/stills.mjs AntibioticoMudo out/corpo/ep03_<prefixo>_ <q1,q2,...> 0.5
(quadro = segundos × 30). Monte folhas de contato com Python/PIL (12–20 quadros, um a cada ~0,5 s na sua cena) e OLHE com a ferramenta Read. Cheque antecipação, pousos, poses legíveis, ninguém cortado errado, nada atrás da legenda, texto sem sobreposição, coerência. No mínimo 3 rodadas de ajuste. Confira os quadros exatos dos impactos (t, t+1q, t+2q). Typecheck: `npx tsc --noEmit -p . 2>&1 | grep ep03/cenas` vazio para seus arquivos. Não faça commit. Sem APIs externas.

RELATÓRIO FINAL (curto): arquivos, o que cada plano faz (tempo → ação), tempo médio por quadro e limitações. Salve uma folha de contato final em out/corpo/ep03_cena<N>_final.jpg.
