# Brief comum — ASSETS do ep. 03 "Antibiótico não sabe quem é o vilão" (Corpo em Guerra)
Você é um designer de personagens / ilustrador sênior de cartoon trabalhando 100% em código (Remotion + SVG/React, sem imagens geradas, sem APIs externas).
Repositório: /home/user/biblia-contada-videos/video (node_modules prontos). Responda em português.

LEIA ANTES:
- src/corpo/ESTILO.md (regras visuais e contrato de código — siga à risca: linha #2a1420 via C.linha, SW/SWD, Massa para volume, Rosto para rosto,
  pés na origem, props padrão expr/olhar/pisca/boca/vira/maoE/maoD/s/sombra, tudo função do tempo `a`).
- src/corpo/ep03/STORYBOARD.md (o episódio inteiro: o que cada peça precisa fazer em cena).
- src/corpo/base.tsx, src/corpo/fx.tsx, src/corpo/folha.tsx (kit de folha de modelo).
- Referências de NÍVEL (olhe as imagens com Read): out/corpo/ep02_A_resumo.jpg (humanos), ep02_B_resumo.jpg (elenco interno),
  ep02_C_resumo.jpg (cenários), ep02_D_resumo.jpg (objetos). Modelos de código: src/corpo/personagens/muque.tsx, adipa.tsx, ele.tsx, ela.tsx;
  src/corpo/cenarios/casaMaquinas.tsx; src/corpo/folhas/ep02_*.tsx (folhas e Mov*); src/corpo/personagens/globi.tsx.
- NADA pode repetir visual dos eps. 01/02 (o cliente exigiu). Só o Glóbi volta.

ONDE ESCREVER (só nos SEUS arquivos; outros agentes trabalham em paralelo):
- Peças: o(s) arquivo(s) indicados no seu lote, dentro de src/corpo/ep03/.
- Folhas de modelo e testes de movimento: src/corpo/folhas/ep03_<lote>.tsx, registradas SÓ no seu src/corpo/folhas/registroEp03<LOTE>.tsx
  (ids de composição começando com "Ep03"). Não edite Raiz.tsx (já importa os registros), nem base/fx/folha/personagens/cenários existentes.
- Nomes exportados ÚNICOS (prefixe se for genérico) — os 3 lotes vão ser importados juntos.

QUALIDADE: o cliente achou o ep. 01 "do caralho" e quer igual ou melhor: personagens fofos de vinil com muita personalidade, expressões fortes
(8–12 por personagem), poses de ação do vídeo, detalhes (texturas simples, acessórios), tudo com volume Massa e luz de cima/esquerda.
Cada personagem: folha com giro (3–5 vistas `vira`), expressões, paleta, regras, poses do vídeo, e um teste de movimento Mov* (6–8 s em loop)
com os ciclos que o vídeo usa. Cenários: estados animáveis por props + MAPA de coordenadas no topo do arquivo (onde os personagens pisam, escala sugerida).

VERIFICAÇÃO (obrigatória, iterativa, mínimo 3 rodadas):
  cd /home/user/biblia-contada-videos/video && ENTRY=src/corpo/index.ts node tools/stills.mjs <CompId> out/corpo/ep03_<lote>_<prefixo> <quadros> 0.5
Olhe as imagens (Read), corrija proporção, legibilidade, linha, cor, expressões, e renderize de novo. Ao final gere uma imagem-resumo
out/corpo/ep03_<LOTE>_resumo.jpg (folhas lado a lado, como as do ep. 02) com escala 1 ou 0.75.
Typecheck: `npx tsc --noEmit -p . 2>&1 | grep corpo` sem erros nos seus arquivos. Não faça commit.

RELATÓRIO FINAL (curto, é o que os animadores vão ler): arquivos, cada export com suas props e convenções (origem, altura, onde ficam mãos/olhos,
estados e como animar), mapas dos cenários, e o caminho da imagem-resumo.
