# CORPO EM GUERRA — guia de estilo e contrato de código (nicho corpo humano)

Vídeo 16:9, 1920x1080, 30 fps. Tudo é SVG desenhado em código dentro do Remotion (nenhuma imagem gerada).
Entrada própria: `src/corpo/index.ts` (não mexe no Root dos episódios bíblicos).

## 1. Visual (regras que não se quebram)
1. **Boneco de vinil fofo**: cabeça/corpo grandes e redondos, membros de macarrão, mãos de luva redonda com polegar.
2. **Linha única** `C.linha` (#2a1420), espessura `SW`=5 no contorno, `SWD`=3,2 no detalhe. Nada de contorno colorido.
3. **Volume = `Massa`**: cor base + 1 sombra em crescente (embaixo/direita) + 1 brilho elíptico (em cima/esquerda).
   Sem degradê liso em personagem. Luz vem sempre de cima/esquerda.
4. **Rosto = `Rosto`** (src/corpo/base.tsx): olho de bolinha com 2 brilhos, bochecha rosa, 15 expressões
   (`neutro feliz ri fala surpresa medo bravo triste maroto tonto determinado piscadinha nojo sono panico`), `boca` 0…1 para falar,
   `pisca` 0…1, `olhar` [-1…1, -1…1], `vira` −1…1 (3/4). Passar `pele` = cor atrás dos olhos.
5. **Emissivos** (só ácido, luzes de alarme, lanterna, telas): podem ter brilho — cópia borrada por baixo com `filter="url(#glow)"`
   (ou `glowP` pequeno / `glowG` grande). Nada mais brilha.
6. **Paleta**: `C` em base.tsx. Mundo interno = carne rosada/vermelha + ácido verde-limão + muco azul-claro. Cada cena tem 1 cor dominante.
7. **Personagem**: pés na origem (0,0), y negativo para cima. Props padrão: `expr olhar pisca boca vira maoE maoD dedoD dedoE passo s=[sx,sy] sombra`.
8. Animação: tudo função do tempo `a` (s). Usar `acao` (antecipação→disparo→passa→assenta), `amassa` (squash no pouso),
   `arco` (trajetória curva), `balanco` (overlap), `tremor`, `mola`, `piscar(a, seed)`, `respira`, `tagarela` (boca falando).
   Nada parado: todo plano tem push-in lento da câmera OU movimento contínuo; todo personagem em cena pisca e respira.
9. Performance: filtros de blur só em emissivos; evitar `feTurbulence`; ids de clip via `useUid` (já dentro de `Massa`).

## 2. Elenco (fixo)
| quem | arquivo | visual | personalidade |
|---|---|---|---|
| **GLÓBI** (mascote fixo, narrador) | personagens/globi.tsx | hemácia vermelha, covinha, óculos de aviador, lenço amarelo, luva branca, tênis azul | curioso, animado, guia do espectador |
| **BUCHO** (estômago) | personagens/bucho.tsx | estômago rosa em "J", pregas, capacete amarelo com lanterna, bota de obra | mestre de obras orgulhoso, meio exibido |
| **GOTA** (ácido clorídrico) | personagens/gota.tsx | gota verde-limão brilhante, presinhas, bolhas dentro; `cor="neutra"` = virou água | encrenqueira, vem em bando |
| **DR. MIOLO** (cérebro) | personagens/miolo.tsx | cérebro rosa-lilás com giros, óculos redondos, megafone, gravatinha | comandante, dramático, grita no megafone |
| **TUM-TUM** (coração) | personagens/tumtum.tsx | coração vermelho com aorta/veia (vermelho+azul) no topo como topete, bate (pulsa) | medroso, sua, entra em pânico |
| **GOSMO** (muco com bicarbonato) | personagens/gosmo.tsx | gelatina azul-clara translúcida com bolhas, cara de sono, escudo redondo | calmo, preguiçoso, invencível |
| **TIJOLINHO** (célula da parede) | personagens/tijolinho.tsx | célula cúbica rosa-creme com núcleo roxo (como "pinta"), capacetinho, colher de pedreiro | operário trabalhador, vários iguais |
| **MICRÓBIO** | personagens/microbio.tsx | bolota roxa com espinhos macios e flagelo, óculos escuros | penetra metido, se dá mal |
| **VOCÊ** (humano) | personagens/voce.tsx | pessoa fofa de moletom, cabeça grande | come tranquilo sem saber da guerra |

## 3. Folhas de modelo (obrigatórias por personagem)
Kit em `src/corpo/folha.tsx` (`FundoFolha Cabecalho Secao Rotulo Paleta GuiaAltura Notas`). Modelo: `folhas/globi.tsx`.
Cada personagem: giro (3–5 vistas com `vira`), 8–12 expressões, paleta, notas de regra, 2–4 poses de ação.
Teste de movimento (`Mov<Nome>`, 6–8 s em loop) mostrando os ciclos que o vídeo usa.

## 4. Render
```
cd video
ENTRY=src/corpo/index.ts node tools/stills.mjs <Comp> out/corpo/<prefixo> <q1,q2,...> 1
ENTRY=src/corpo/index.ts node tools/render.mjs <Comp> out/corpo/<arquivo>.mp4 <de> <ate>
```
