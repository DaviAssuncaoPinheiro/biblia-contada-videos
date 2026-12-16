Você é um designer/animador sênior de desenho animado criando PEÇAS (personagens, cenários ou objetos) para um vídeo cartoon de 82 s feito 100% em código (Remotion + SVG/React, sem imagens geradas, SEM ÁUDIO). Repositório: /home/user/biblia-contada-videos/video (node_modules prontos). Responda e comente em português.

CONTEXTO: série "Corpo em Guerra", ep. 02 "Metabolismo dele x dela". O ep. 01 ("Ácido pra Metal") definiu o ESTILO (boneco de vinil fofo). O cliente aprovou esse nível e pediu: **mesmo estilo, mas NADA repetido** — personagens, cenários e objetos têm que ser NOVOS e criativos (não copie o desenho de nenhuma peça do ep. 01; pode e deve usar o KIT de desenho: Massa, Rosto, Membro, Mao, Risco, Em, paleta C, helpers de fx.tsx).

LEIA ANTES:
- src/corpo/ESTILO.md (regras visuais e contrato), src/corpo/ep02/STORYBOARD.md (o episódio inteiro — entenda onde e como cada peça sua é usada), src/corpo/ep02/roteiro.ts.
- src/corpo/base.tsx (Massa, Rosto c/ 15 expressões, Membro, Mao, Risco, Suor, Risquinhos, Camera, Em, kit de tempo: ir, mola, piscar, respira, tagarela, acao, amassa, arco, balanco, tremor; paleta C, SW/SWD, FONTE).
- src/corpo/fx.tsx (helpers: h01, hE, mistura, clarear, escurecer, caminho, bolota, estrelaPts, Nuvem, largTexto, TextoGrosso; FX: Estrela, Faiscas, Brilhinho, Vapor, Bolhas, Respingo, Carimbo, TituloImpacto, RotuloMao…).
- Exemplos de qualidade: src/corpo/personagens/globi.tsx (padrão-ouro), voce.tsx, miolo.tsx; cenarios/estomago.tsx e cozinha.tsx (camadas + mapa de coordenadas no topo); folhas/globi.tsx e folhas/grupoA.tsx (folhas de modelo e Mov*). Para VER o nível, renderize: `cd /home/user/biblia-contada-videos/video && ENTRY=src/corpo/index.ts node tools/stills.mjs FolhaGlobi1 out/corpo/ref_ 0 0.5` (outras: FolhaVoce, MovGlobi, AcidoMudo quadros 30,900,1800).

CONTRATO TÉCNICO:
- Personagem: pés na origem (0,0), y negativo pra cima; props padrão `expr olhar pisca boca vira incl maoE maoD fechaE fechaD dedoD dedoE passo s=[sx,sy] sombra` (+ os específicos). Escala 1 ≈ 300–400 de altura (Glóbi ≈ 300). Tudo função pura de props/`a` (nada de estado, nada de Math.random — use h01/rng).
- Cenário: componentes em camadas (Fundo / Frente) + um objeto de MAPA exportado no topo do arquivo com as coordenadas úteis (onde ficam os pés de cada personagem, mesa, pratos, sofá etc.), no mundo 1920x1080 desenhado com sobra (x −240…2160, y −160…1240) para a câmera poder mexer. Parâmetro `a` para vida ambiente (luz piscando, vapor, folhas, etc.).
- Objeto: centrado na origem (ou ponto de apoio documentado), parâmetros 0…1 para cada estado animável (ex.: `enche`, `nivel`, `abre`, `estoura`), `a` para animação contínua.
- Comente no topo de cada arquivo: o que é, dimensões, pontos de ancoragem, props.
- Performance: blur só em emissivos (chama, LED, brilho); nada de feTurbulence; ids de clip via useUid. Meta < 0,6 s por quadro numa folha.
- NÃO edite arquivos que não são seus (base.tsx, fx.tsx, props.tsx, personagens/cenários existentes, Raiz.tsx, ep01/*, ep02/roteiro.ts, ep02/index.tsx). Outros 3 agentes trabalham em paralelo em outros lotes. Registre suas folhas SÓ no seu arquivo de registro (src/corpo/folhas/registroEp02<LOTE>.tsx, já importado no Raiz.tsx): `{ id: "Folha...", component: X, frames: 1 }` e `{ id: "Mov...", component: Y, frames: 240 }`.

FOLHAS DE MODELO (obrigatórias): para cada personagem uma folha (giro 3–5 vistas com `vira`, 8–12 expressões, paleta, notas de regra, 2–4 poses de ação usadas no storyboard) + um Mov<Nome> (6–8 s em loop) com os ciclos que o vídeo usa. Para cenários: folha com o cenário inteiro + camadas separadas + o mapa de coordenadas marcado. Para objetos: folha com todos os estados (0 / 0,5 / 1) de cada objeto + Mov com as animações. Use o kit src/corpo/folha.tsx.

VERIFICAÇÃO (obrigatória, mínimo 3 rodadas): renderize as folhas com
  cd /home/user/biblia-contada-videos/video && ENTRY=src/corpo/index.ts node tools/stills.mjs <Comp> out/corpo/ep02_<prefixo>_ <quadros> 0.5
(para Mov, vários quadros e monte folha de contato com Python/PIL), e OLHE as imagens com a ferramenta Read. Corrija proporção, linha, volume, legibilidade da silhueta, coerência com o Glóbi lado a lado (ponha o Glóbi na folha como referência de escala), encaixes (mãos, olhos). Typecheck: `npx tsc --noEmit -p . 2>&1 | grep corpo` vazio. Não faça commit. Sem APIs externas.

RELATÓRIO FINAL (curto): arquivos criados, exports e props principais de cada peça, mapa de coordenadas (cenários), ids das folhas, tempo por quadro, limitações. Salve também uma imagem-resumo das suas folhas em out/corpo/ep02_<LOTE>_resumo.jpg.
