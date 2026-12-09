# Playbook viral — Bíblia animada (TikTok / Reels)

Pesquisa feita em 04/12/2026: 14 vídeos virais do TikTok baixados e medidos quadro a quadro (cortes detectados por ffmpeg, folha de quadros 0–4 s a cada 0,5 s e depois a cada 3 s, transcrição dos 20 s iniciais).
Instagram não permite download sem login. Os mesmos formatos são postados nas duas redes, então as regras valem para Reels.

## 1. Amostra (números do TikTok)

| Perfil | Views | Duração | Curtidas | Compart. | Coment. | Formato | Plano médio |
|---|---|---|---|---|---|---|---|
| @holyvlogsz | 5,9 M | 60 s | — | — | — | IA realista, POV selfie, 6 milagres em sequência | 10 s (ação dentro do plano) |
| @bibliacarioca | 5,0 M | 40 s | — | — | — | IA selfie, gíria carioca, Mar Vermelho | 1 plano contínuo + cortes curtos |
| @jonahbayfantasy | 3,5 M | 64 s | 4,9% | 0,16% | 0,13% | IA épica, anjos vs demônios, sem fala | 7 s |
| @graveyard.tales | 3,4 M | 61 s | 18,5% | 0,69% | 0,05% | Pintura sombria + narração, 1 palavra por vez | **1,6 s** |
| @frases.motivacional002 | 3,3 M | 60 s | 14,0% | **6,38%** | **2,57%** | Imagens Pixar + texto, "amém e compartilhe" | 4 s |
| @historinhas_biblicas1 | 2,0 M | 199 s | 6,2% | 0,48% | 0,05% | Desenho de Jó (parte 1 de 3) | longo |
| @sk_historias | 1,3 M | 226 s | 6,3% | 0,43% | 0,12% | Pregação sobre paralisia do sono | — |
| @urot7 | 1,2 M | 135 s | 9,3% | 1,08% | 0,15% | Anime São Miguel vs Lúcifer | longo |
| @voidartes_ | 1,1 M | 163 s | 20,2% | 0,98% | 0,15% | Pinturas + narração (Jó) | 4,7 s |
| @jerzey_908 | 1,1 M | 56 s | 6,5% | 0,15% | 0,12% | Silhuetas, luta Miguel vs Lúcifer | **0,5 s** |
| @leandroyame | 0,9 M | 68 s | 8,0% | 0,32% | 0,57% | Rosto falando, paralisia do sono, ilustrações de terror | 3,9 s |
| @darrindinjamiller | 0,4 M | 90 s | 7,3% | 0,99% | 0,16% | Rosto falando, **mesmo tema do ep. 2 (Jó 4)** | 4,7 s |

Comparação com o reel do ep. 1: curtidas 11,9%, compartilhamentos 0,3%, comentários 0,07%.
As curtidas já estão no nível dos virais. Faltam retenção (o vídeo tem 115 s) e motivo para compartilhar.

## 2. O que TODOS os virais fazem nos primeiros 3 s

1. **Fala ou ação começa em 0,0 s.** Ninguém começa com silêncio, cenário vazio ou câmera andando.
   - "Did you know Archangel Michael once fought Satan over the body of Moses?" (graveyard)
   - "What most people don't know is the Bible actually talks about sleep paralysis" (Jó 4, mesmo tema)
   - "Mano, tu não tá entendendo o que tá rolando aqui" (carioca)
   - "A paralisia do sono é real e assustador." (texto na tela desde o quadro 0)
2. **Primeiro quadro = um rosto ou uma figura GRANDE, centralizada e de frente**, ocupando de 50% a 80% da altura. Contraste alto, cena clara ou com brilho forte.
3. **A frase do gancho é uma pergunta ou afirmação de curiosidade** ("você sabia…", "o que ninguém sabe…"), nunca uma introdução.

## 3. Câmera e enquadramento (o que faltou no ep. 2)

| Virais | Ep. 2 |
|---|---|
| Personagem **de frente**, no centro, inteiro ou do peito pra cima | Personagem de lado, deitado, cortado na borda |
| Câmera na altura dos olhos, ou levemente de baixo para heróis e vilões | Ângulos de cima, inclinados (roll) e "de dentro" do vulto |
| Plano parado ou zoom lento, com **ação DENTRO do plano** (alguém grita, luta, aponta) | Câmera andando devagar com pouca coisa acontecendo |
| Close só no rosto inteiro (testa ao queixo) | Close que corta olhos e boca (S16/S39/S41) |
| Cenas claras e coloridas, ou escuras com um ponto de luz forte | Cenas roxas e escuras, de pouco contraste |

**Regra técnica para o nosso motor.** Os personagens são cartões 2D. Vistos de lado ou de cima, eles achatam e ficam "esquisitos".
- A câmera fica sempre a no máximo ±25° da frente do cartão, na altura dos olhos.
- Nada de personagem deitado como plano principal: o "deitado" só aparece de cima, em 1 plano.

## 4. Ritmo

- **Duração alvo:** 45–65 s. Dos 14, os que passam de 2 min estouraram como "parte 1" de série ou pregação.
- **Narrados com imagens:** uma imagem por frase, troca a cada **1,5–2 s** (graveyard 1,6 s, jerzey 0,5 s nas lutas).
- **A cada 8–10 s, um momento novo e grande.** O holyvlogsz encaixa 6 milagres famosos em 60 s.
- **Fala contínua, sem pausas longas.** No ep. 2 há pausas de 0,5 a 1 s entre os blocos.

## 5. Legenda e texto na tela

- **Narrados:** 1 palavra por vez, no centro da tela (graveyard, voidartes).
- **Rosto falando:** 2–4 palavras com a palavra atual destacada.
- **Título fixo no topo** (ex.: "Michael vs Lúcifer 💀") prende quem chega no meio do vídeo.

## 6. Chamada para compartilhar e comentar (onde o motivacional ganha de todos)

- **Pedido final com 6,4% de compartilhamentos e 2,6% de comentários:** "Tem um minuto para deixar seu **Amém**? E **compartilhar com um amigo**?" O texto fica parado por 30 s em cima de Jesus de braços abertos, e a pessoa responde sem pensar.
- **Pergunta direta no fim:** "Você já teve paralisia do sono?" (leandro, 0,57% de comentários, 8x o nosso).
- **Virada com medo + fé:** "Agora não" → arrebatamento → "Eu não te conheço" leva a pessoa a compartilhar para "avisar" alguém.

## 7. Temas que funcionam para homem de 18–34 anos (público do perfil)

Anjo contra demônio (Miguel contra Lúcifer), guerra no céu, Jó atacado por Satanás, paralisia do sono como ataque espiritual, milagres "e se você estivesse lá" (POV), arrebatamento.

## 8. Checklist antes de renderizar

- [ ] Duração ≤ 65 s
- [ ] Fala começa em 0,0 s com pergunta ou afirmação de curiosidade
- [ ] Quadro 0: personagem grande, central, de frente, com contraste alto, mais 3–5 palavras na tela
- [ ] Nenhum plano com mais de 2,5 s sem ação dentro dele
- [ ] Momento grande a cada ≤ 10 s; ápice antes de 25 s
- [ ] Câmera a no máximo ±25° da frente dos cartões, na altura dos olhos, sem roll
- [ ] Close sempre com o rosto inteiro
- [ ] Título fixo no topo
- [ ] No meio do vídeo: "manda pra alguém que…"
- [ ] No fim: "Comenta AMÉM / Já aconteceu com você? SIM ou NÃO" + "compartilha com um amigo", com texto parado ≥ 3 s
