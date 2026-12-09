# STYLE.md — Bíblia Contada (guia de estilo da série)

Base visual: a referência `referencia/` (skill *cartoon-3d-short*): personagens 2D "cabeça de feijão" com contorno de
tinta, dentro de um mundo 3D pintado (three.js dentro do Remotion), câmera sempre em movimento, fundo desfocado.
Os números abaixo vêm dos relatórios medidos da referência (`referencia/references/reports/*.md`) e foram adaptados
para 16:9. Vale para todos os episódios; o que muda por episódio fica em `src/episodios/<slug>/`.

## 1. Formato
| item | valor |
|---|---|
| Quadro | 1920x1080, 30 fps, horizontal |
| Duração | 90–120 s, segue o áudio (`episodios/<slug>/audio/words.json`) |
| Ritmo | troca de plano ou movimento novo a cada 2–4 s; nenhum quadro parado (todo "hold" tem push-in de 0,15–0,35 %/quadro) |
| Composição 16:9 | personagens num terço da tela (regra dos terços), cenário largo ocupando o resto; câmera lateral (travelling) e push-in; altura de lente 1,2–1,8 m (nível dos olhos), contra-plongée só em momentos de poder |
| Legenda | terço inferior (centro da legenda em 84 % da altura), nunca sobre rostos |

## 2. Personagens (2D, desenhados em Canvas2D — `src/engine/toon.ts`)
Construção (medida na referência, `characters.md`):
- **Cabeça de feijão**: superelipse, altura/largura 0,94, coroa levemente pontuda (n 1,75), mandíbula cheia (n 2,3),
  queixo afinando (egg −0,12), assimetria 6–10 % para o lado que olha, inclinação ±4°.
- **Corpo**: adulto = 3,5 alturas de cabeça (cabeça 1 : tronco 1,1 : pernas 1,4). Tronco em feijão.
  Braços e pernas de **palito** (0,052–0,058 da largura da cabeça), mãos = **ponto de tinta**.
- **Contorno**: tinta ameixa escura `#241726`, grosso-fino (w0 = 5 % da cabeça, 1 + 0,45·cos), lado grosso oposto à luz.
- **Rosto simples**: olhos 0,26 W de distância, pálpebra "deadpan" como padrão, sobrancelha afilada, boca pequena.
  **Sem blush, sem brilho nos olhos.** Pele clara a média, sempre com luma ≥ 0,85 na tela.
- **Sombreamento**: crescente suave na cabeça (×0,89), gradiente largo no tronco (→ ×0,65), nunca degrau duro.
- **Piscar** a cada 0,5–2,3 s (4 quadros); troca de expressão 2 quadros antes da palavra.
- Cartões sempre voltados à câmera (billboard só em yaw), iluminados pela luz da cena (`cardshade.ts`), sombra de
  contato macia sob os pés. Ficam na camada `NOINK` (a tinta do mundo não os contorna; eles têm a própria tinta).

### Elenco fixo
| personagem | visual |
|---|---|
| **ELIAS** | barba grisalha longa (`#cfcac2`, sombra `#a9a39b`), cabelo grisalho longo atrás dos ombros, manto marrom de pelo de camelo (`#8a5a32` com textura de tufos `#6e4526`), cinto de couro (`#4a2c17`), cajado de madeira (`#7a5230`) mais alto que ele |
| **PROFETAS DE BAAL** | túnica vermelha (`#b3332b` / variações `#a32a24`, `#c2402f`), chapéu cônico alto (vermelho escuro `#7E2A22` com faixa ouro `#E9B949`), barba preta (`#1f1a1c`); multidão de 450 por instâncias (6 variações de rosto × poses) |
| **POVO DE ISRAEL** | túnicas bege (`#d9c4a0`), azul (`#4f6fa8`) e marrom (`#7a5434`); véus/lenços na cabeça (bege `#e6d6b5`, azul `#5b7bb5`, branco `#efe8dc`); homens com barba castanha |
| **ACABE** | coroa dourada (`#E9B949`, sombra `#b88a2a`), manto roxo (`#6b3b8f`, forro `#4b2766`), barba curta castanha |

## 3. Mundo 3D (Oriente Médio, época bíblica — `src/episodios/01-elias-carmelo/mundo.ts`)
- Monte Carmelo: platô de terra seca rachada, rochas calcárias claras (ocre/bege), arbustos secos, oliveiras retorcidas
  ao longe, cordilheira atrás, mar Mediterrâneo azul num lado do horizonte.
- Geometria low-poly com **contorno de tinta preto** (`ink.ts`: 5,1 px perto → 3,3 px longe no lado curto de 1080 px),
  texturas pintadas em Canvas2D (manchas largas, juntas claras, nada de ruído fino).
- **Céu saturado** em gradiente por elevação; névoa = cor do horizonte (perspectiva aérea).
- Sombra em dois tons: lado iluminado quente, lado na sombra azul-violeta (nunca marrom sujo).

## 4. Paleta
| nome | hex | uso |
|---|---|---|
| pergaminho | `#F1E6CF` | luz da pedra calcária, fumaça clara, cartela do CTA |
| ouro | `#E9B949` | sol, coroa, palavra falada na legenda, brasas |
| marrom terra | `#5E3A24` | chão, madeira, sombras quentes |
| azul noite | `#24304A` | céu escurecendo, chuva, sombras frias |
| vermelho escuro | `#7E2A22` | profetas de Baal, chapéus, perigo |

### Luz por cena (`LUZES` em `src/engine/luz.ts`)
| preset | quando | sol (az/el) | céu topo → horizonte | clima |
|---|---|---|---|---|
| `seca` | C1–C3, C4 meio-dia | 70° / 60° | `#2f7fd6` → `#cfe0ee` | sol forte branco-amarelado, sombras curtas azuladas, ar com calor |
| `manha` | início do C4 | 60° / 25° | `#5a95db` → `#f3dcb8` | dourado suave |
| `tarde` | C6–C8 | 20° / 9° (contraluz) | `#6a4f8c` → `#ffb36b` | laranja de fim de tarde, sombras violeta |
| `escuro` | C9 e silêncio antes do fogo | 15° / 6° | `#24304A` → `#7d5a6a` | céu escurecendo, contraste alto |
| `fogo` | C10–C12 | luz vinda do altar | `#3a2a4a` → `#ff9a3c` | clarão laranja-ouro, bloom forte só nas chamas |
| `chuva` | C13–C14 | 40° / 30° difuso | `#3b4f72` → `#8fa3bf` | azul frio, chuva em riscos, céu nublado |

## 5. Câmera e lente
- Glides em smootherstep de 18–40 quadros; cortes secos nos saltos grandes; push-in contínuo nos holds;
  roll de 4–5° em batidas de ênfase; tremor de impacto de 7 quadros (alterna sinal a cada quadro) no fogo e no trovão.
- Desfoque de lente (`lensblur.ts`): close 12–16 px de disco no infinito, plano médio 10–12, geral 0; foco nos olhos.
- Objetos de primeiro plano (rocha, arbusto, ombro de alguém do povo) em ~1/3 dos planos médios.
- Bloom só em emissivos HDR (fogo, sol, brasas): limiar 1,0.

## 6. Efeitos
| efeito | como |
|---|---|
| **Fogo (o mais caprichado)** | coluna de fogo descendo do céu (shader de ruído emissivo HDR ×3–8), 2.000+ partículas de chama e brasa aditivas, onda de choque no chão, clarão branco de 4 quadros, luz pontual laranja que banha todos os personagens, tremor de câmera, fumaça escura subindo depois |
| água | jato curvo de partículas azul-claras saindo do jarro, respingos, nível da vala subindo |
| vapor | cartões macios brancos subindo e se expandindo (NOINK) |
| chuva | riscos finos instanciados caindo inclinados, respingos no chão, céu azul-noite |
| poeira/vento | partículas bege rasteiras na seca |

## 7. Legenda (Etapa 6)
- Montserrat ExtraBold (800), branca, contorno escuro `#1a1214` (stroke 10 px + sombra), palavra falada em ouro `#E9B949`.
- 2 a 4 palavras por vez, quebra em pontuação, troca seca a cada grupo.
- Terço inferior, centralizada. Destaque maior (×1,45) só em: "Quatrocentos e cinquenta", "fogo" (C10), "O Senhor é Deus".

## 8. Som (Etapa 5)
voz > efeitos > música. Música −18 a −24 dB sob a voz, sobe para −12/−14 dB só nos silêncios (envelope suave).
Efeitos com pico −15 a −10 dBFS, nunca sobre palavra. Master −14 LUFS integrado, true peak ≤ −1 dBTP.
