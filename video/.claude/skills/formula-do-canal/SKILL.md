---
name: formula-do-canal
description: Fórmula de vídeo do canal Bíblia Contada tirada dos números do próprio perfil. Ler ANTES de escolher tema, escrever gancho ou roteiro de qualquer curto novo, e depois de publicar para atualizar a tabela. Vale mais que as skills genéricas quando houver conflito.
---

# Fórmula do canal

Medida em 30/12/2026, em 30 Reels publicados de 17 a 29/12. São correlações, não teste controlado. Os posts mais novos ainda somam alcance.

## Promessa do canal
"Essa dúvida é minha, e a Bíblia responde de um jeito que eu não esperava."

## Os maiores do perfil (5 a 11/12, lidos em 30/12/2026)
| Vídeo | Alcance | Pulo | Envio |
|---|---|---|---|
| Tem oração que Deus não ouve | 4.238.181 | 53,6% | 3,8% |
| 4 coisas que o diabo não pode fazer com você | 1.198.342 | 34,3% | 2,4% |
| O céu não é nuvem | 1.197.844 | 38,4% | 7,2% |
| 4 coisas que Deus não pode fazer com você | 919.971 | 44,4% | 1,6% |
| Juízo final ("tudo que você falou em segredo") | 388.311 | 35,1% | 6,7% |
| 7 coisas que Deus odeia | 278.320 | 50,3% | 3,6% |

Ponto comum: Deus (ou o céu, ou o diabo) + "não" + você, no presente. "É pecado?" é um caminho que funciona, mas não é o maior. São os vídeos longos; a tabela abaixo é das semanas seguintes.

## O que os números mostram (17 a 29/12)
| Vídeo | Alcance | Pulo | Envio | Por quê |
|---|---|---|---|---|
| Ouvir música do mundo é pecado? | 137.551 | 36,2% | 3,2% | Todo mundo faz; cena de flagra; a 3ª resposta contradiz o esperado |
| Deus fala por sonho? | 49.044 | 43,1% | 2,5% | Todo mundo sonha |
| 3 jeitos de estragar um filho | 37.006 | 33,7% | 3,2% | Fala da vida de quem assiste; 3º item guardado |
| Cerveja, palavrão, morar junto | 26.516 | 47,7% | 3,4% | "É pecado?" com humor de família |
| Jacó e o anjo | 23.544 | 28,6% | 0,1% | Prende, mas ninguém envia: é história do personagem |
| Fazer tatuagem é pecado? (curto) | 2.273 | 62,8% | 1,8% | Ver abaixo |
| Tatuagem é pecado? (longo) | 365 | 43,3% | 4,4% | Alcance pequeno demais para concluir |

## Por que o curto da tatuagem caiu (hipóteses, da mais forte para a mais fraca)
1. **A cena acaba em 1,5 s.** Vira cartaz com três quadros e depois um punho parado. No da música, o rádio liga, sua e morre na tela.
2. **É a mesma abertura do dia anterior.** Ovelha de óculos, pastor aparecendo, "3 X da Bíblia respondem".
3. **A 3ª resposta não contradiz nada.** "Tá na mão de Deus" é bonito; "Deus mandou desligar o louvor" dá curiosidade.
4. **Menos gente se vê na cena.** Todo mundo ouve música; nem todo mundo pensa em tatuagem.
5. **Dois vídeos de tatuagem em 16 horas.**

O tema tem procura (vídeos de 3,8 e 3,3 milhões de views no YouTube). O problema foi mais a abertura que o assunto.

## Regras para o próximo curto
1. **Tema:** algo que a pessoa faz ou viu alguém fazer nesta semana. Pergunta sim/não com resposta que divide a família.
2. **Quadro 0:** a pessoa sendo flagrada fazendo aquilo, já em movimento, entendível sem som.
3. **Até 1,5 s:** a cena vira (alguém chega, algo quebra, todo mundo disfarça).
4. **1,5 a 5 s:** a promessa também é cena, nunca cartaz parado. O 3º item aparece vivo e muda de estado.
5. **3º item:** contradiz o esperado (Deus recusou o que parecia santo, ou usou o que parecia errado).
6. **Resposta só no fim**, em duas frases: quando é, quando não é.
7. **Última frase:** "manda pra quem…" com um hábito engraçado, emendando na primeira cena.
8. **Duração:** 55 a 65 s.
9. **Não repetir** a abertura, o objeto ou o personagem que flagra do vídeo anterior.
10. **Intervalo:** um tema por vez, 12 h ou mais entre posts.

## Jeito de contar (30/12/2026)
O dono avisou: os temas agradam, o jeito de contar é que está sendo pulado. O curto 23 (2027, lista de 3 com placas) foi mal na avaliação dele. Pesquisa e números: `claude/pesquisa-jeito-de-contar.md`.
1. **Não repetir a lista de 3** narrada por cima de placas; foi usada em três curtos seguidos.
2. **Preferir esquete:** personagem falando em 1ª pessoa, vozes diferentes, uma briga ou injustiça de casa.
3. **Deixar um julgamento aberto** ("eu tô errado?") que divide quem assiste.
4. **A Bíblia entra na virada**, por volta da metade, na mesma cena (hoje vira a época de Jesus). É teste: começar sem citar Deus não mudou o pulo sozinho.
5. **Conferir em 48 h:** pulo abaixo de 45% e envio acima de 3% = repetir. Molde: `src/episodios/curto-24-irmao/`.

## CTA fixo (aprovado pelo dono, não mexer)
- Peça: `video/src/estilo/ctaBiblia.tsx` (`<CtaBiblia>`), ~7 s; versão horizontal de 12 s em `src/episodios/44-tatuagem/cta44.tsx`. As duas estão no branch `claude/stoic-wright-50jy1i`.
- Entra "antes da terceira". Telas reais do app, COMENTA EU QUERO em cima, lista sendo marcada (Conversa, Você sabia?, Aprofunde, Quiz), círculo vermelho e recorte grande.
- Fala: "Antes da terceira, comenta EU QUERO: eu te mando a Bíblia explicada. Tem conversa dos personagens, Você Sabia, Aprofunde e quiz."
- Sem preço, sem Devocional, sem celular digitando comentário.

## Ordem de uso das skills
1. `formula-do-canal` (tema e regras) → 2. `storytelling-hooks` (5 ganchos) → 3. `virality` (primeiros 3 s, quadro a quadro) → 4. `biblia-contada` + `estilo-mascote` (produção) → 5. `motion-art-direction` e `animation-principles` (movimento) → 6. depois de publicar, `retention-audit` e `channel-formula` (atualizar esta tabela).

Temas recusados pelo dono: cremação, arrebatamento/volta de Jesus. O tema é sempre validado com ele antes de produzir.
