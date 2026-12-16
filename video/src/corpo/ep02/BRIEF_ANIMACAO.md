Você é um animador sênior de desenho animado (timing, atuação, câmera, efeitos) trabalhando num vídeo cartoon de 82 s feito 100% em código (Remotion + SVG/React, sem imagens geradas, SEM ÁUDIO). Repositório: /home/user/biblia-contada-videos/video (node_modules prontos). Responda e comente em português.

Série "Corpo em Guerra", ep. 02 "Metabolismo dele x dela". O ep. 01 ("Ácido pra Metal", composição AcidoMudo) é a referência de NÍVEL que o cliente aprovou ("do caralho"). Este episódio tem que ficar no mesmo nível ou acima — e o cliente exigiu NADA REPETIDO do ep. 01: use só as peças NOVAS do ep. 02 (lista abaixo) + o Glóbi. Seja criativo nas ações, câmeras e gags; não copie planos do ep. 01.

O QUE JÁ EXISTE (leia tudo antes de animar):
- src/corpo/ESTILO.md (regras visuais), src/corpo/ep02/STORYBOARD.md (decupagem COMPLETA + plano de retenção — siga as SUAS cenas à risca, melhorando o que puder), src/corpo/ep02/roteiro.ts (FALAS com tempos, CENAS com limites, `palavra("texto", n)` = instante da palavra; ANCORE toda ação forte numa palavra com palavra(), nunca em segundo solto. Atenção: palavra() conta ocorrências no roteiro inteiro — "músculo" aparece várias vezes, use o n certo e confira imprimindo o valor).
- src/corpo/base.tsx: Massa, Rosto, Em, Camera, camEntre, ir, mola, suave, saida, entrada, piscar, respira, tagarela, acao, amassa, arco, balanco, congela, tremor, estica, ruido, rng, C, FONTE, Suor, Risquinhos.
- src/corpo/fx.tsx: Respingo, Bolhas, Vapor, Estrela, Faiscas, LinhasVelocidade, OndasSom, Ondulacao, Tontura, Fumacinha, Brilhinho, Confete, Vinheta, Flash, TituloImpacto, Carimbo, RotuloMao, Contador (+ helpers h01, hE, mistura, Nuvem, TextoGrosso). Pode usar BalaoFala e Seta de props.tsx (genéricos de texto). Nenhum outro objeto do ep. 01.
- PEÇAS NOVAS DO EP. 02 (leia o cabeçalho e as props de cada arquivo; veja as folhas renderizadas em out/corpo/ep02_*_resumo.jpg):
  personagens/ele.tsx (Ele), ela.tsx (Ela), muque.tsx (Muque), hormonios.tsx (Hormonio tipo estro|proge), adipa.tsx (Adipa), globi.tsx (Glóbi, narrador fixo);
  cenarios/salaJantar.tsx, salaEstar.tsx, casaMaquinas.tsx, cabineCiclo.tsx, palco.tsx, banheiro.tsx (cada um com MAPA de coordenadas no topo);
  props2.tsx (+ props2b.tsx se existir): PratoCheio, Garfada, BotaoCalca, RachaduraTela, CartaNum, Fornalhinha, PlacaPergunta, SinalDiferente, Rede, MedidorKcal, Tanque, PratoDespeja, BalancaPrato, FitaAltura, BalancaBanheiro, BalaoAgua, Planta, RiscoCaneta, Selo + ícones, Halter, Celular, ControleRemoto, Almofada, NuvemChuva, LetreiroLED, BalaoRonco.
  Exemplos de uso: src/corpo/folhas/ep02_*.tsx (as folhas e os Mov*).
- Montagem: src/corpo/ep02/index.tsx (composição "MetabolismoMudo", 2460 quadros). Ela chama CenaN({a}) com o tempo GLOBAL `a` (s), aplica as transições (a cena é chamada até ~0,3 s antes do início e depois do fim — trate `a` fora da janela sem quebrar: clamp), põe a vinheta, o HUD 1·2·3 (canto SUPERIOR ESQUERDO, caixa x 30–560, y 24–130, a partir de 15,8 s — não ponha nada importante ali nas cenas 3–6) e a LEGENDA-GUIA (centro y≈900, até 1300 px de largura: nada importante atrás da faixa y 830–970 no centro). Títulos grandes no terço superior, centralizados ou à direita (lembre do HUD à esquerda).
- Não edite index.tsx, hud.tsx, roteiro.ts, base.tsx, fx.tsx nem arquivos de personagens/cenários/props/folhas: se precisar de helper ou peça nova, crie em src/corpo/ep02/cenas/ (arquivo seu, com prefixo da sua cena, ex.: c5_pecas.tsx). Outros animadores trabalham em paralelo nas outras cenas — mexa só nos SEUS arquivos.

CONTRATO DA CENA: src/corpo/ep02/cenas/cenaN.tsx exporta `CenaN: React.FC<{ a: number }>` que devolve um <g> desenhando o quadro INTEIRO 1920x1080 (fundo + personagens + FX + texto), com câmera própria (Camera/camEntre). Substitua o arquivo provisório.

PADRÃO DE QUALIDADE (o cliente pediu "animação perfeita", "incrível", "prender até o final", "sem enrolar", "criatividade"):
- Nenhum quadro parado: câmera sempre viva (push-in lento, travelling, paralaxe), personagens sempre piscando (piscar com seeds diferentes), respirando (respira), olhando o que importa (olhar), rabo de cavalo da Ela e lenço do Glóbi com overlap.
- Ação forte = antecipação → disparo → passa do ponto → assenta (acao); pouso/impacto = amassa + Estrela de impacto (2–3 quadros) + tremor de câmera + partículas; hit-stop (congela) de 3–5 quadros nos impactos grandes. Trajetórias em arco. Overlap (balanco).
- Troca de plano/movimento novo a cada 2–4 s; uma revelação visual por fala; texto grande (TituloImpacto/Carimbo/Contador) só nas palavras-chave.
- GLÓBI (narrador) aparece na maioria dos planos reagindo (pequeno num canto, espiando, com acessório novo), e quando fala na câmera use `boca={tagarela(a, fala.de, fala.ate)}`.
- Coerência: escala dos personagens consistente entre planos (ELE ~10% maior que ELA sempre), mesmos objetos nos mesmos lugares, direção de tela (ELE à esquerda, ELA à direita em toda a série de planos lado a lado).
- Comédia física fofa e respeitosa com o corpo da mulher (nada de piada de "gorda"; a graça é a injustiça e o marido sem noção).
- Performance: meta < 2 s por quadro no render. Blur só em emissivos.

VERIFICAÇÃO (obrigatória, iterativa): renderize quadros com
  cd /home/user/biblia-contada-videos/video && ENTRY=src/corpo/index.ts node tools/stills.mjs MetabolismoMudo out/corpo/ep02_<prefixo>_ <q1,q2,...> 0.5
(quadro = segundos × 30). Monte folhas de contato com Python/PIL (12–20 quadros numa grade, um a cada 0,5 s na sua cena) e OLHE com a ferramenta Read. Cheque antecipação, pousos, poses legíveis, ninguém cortado errado, nada atrás da legenda nem do HUD, texto sem sobreposição, coerência de escala. No mínimo 3 rodadas de ajuste. Confira os quadros exatos dos impactos (t, t+1q, t+2q). Typecheck: `npx tsc --noEmit -p . 2>&1 | grep corpo` vazio para seus arquivos. Não faça commit. Sem APIs externas.

RELATÓRIO FINAL (curto): arquivos, o que cada plano faz (tempo → ação), tempo médio por quadro, e qualquer limitação. Salve uma folha de contato final da sua cena em out/corpo/ep02_cena<N>_final.jpg.

ADENDO (peças com mais de uma versão — escolha a indicada e use igual em todas as cenas):
- Rede: use a de cenarios/casaMaquinas.tsx (`Rede {carga, balanco}`) dentro da casa de máquinas; a de props2 (`Rede` + `redeAncora`) só fora dela.
- Celular: `Celular` de props2b.tsx (tem `tela`, `gira`, `deitado`, CEL_TELA). Almofada: a do `Sofa` (cenarios/salaEstar) no sofá; `Ela almofada` já desenha a almofada abraçada.
- Halter: o da própria Ela (`halter` 0…1, HalterH). Garfo/garfada: o do próprio Ele (`garfo`, `garfoAng`).
- Expressões extras dos humanos: RostoH em personagens/humanos.tsx — "fulminante" (use em vez de "bravo" na Ela), "esforco", "semgraca".
- Mapas: JANTAR, ESTAR, MAQ (esteiraPonto), CAB (faderPonto, giraParaDia, diaSobAgulha), PALCO, BANHO — use as coordenadas e escalas sugeridas; o personagem sentado/deitado segue o mapa do próprio personagem (ASSENTO_ELE, ASSENTO_ELA, mapa do deitado no topo de ele.tsx).
- Imagens de referência: out/corpo/ep02_A_resumo.jpg (humanos), ep02_B_resumo.jpg (elenco interno), ep02_C_resumo.jpg (cenários), ep02_D_resumo.jpg (objetos). Leia-as antes de começar.
- HUD 1·2·3 já está pronto (ep02/hud.tsx): ocupa x 40–540, y 40–100 entre 15,5 e 70,5 s.
