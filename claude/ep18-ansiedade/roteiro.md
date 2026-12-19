# Ep. 18 — Para de esconder tua ansiedade (Getsêmani)

Feito com as skills do pacote `instagram-agent-skill` (`/ig-reel`, `/ig-human`, `/ig-caption`).
As ferramentas leem só inglês, então cada linha foi medida pela tradução fiel em `script_en.txt`.

## Notas

| Ferramenta | Resultado |
|---|---|
| `hookscore.py` (gancho) | **100/100 STRONG**: tamanho 100, especificidade 100, tensão 100, palavra-chave na frente 100, fala com você 100 |
| `beats.py` (tempo, alvo 45 s) | **44,4 s**, nenhum alerta: gancho em 2,9 s, nenhum trecho acima de 4 s, final repete "Jesus" do gancho (loop) |
| `detect.py` (texto humano) | **76,5 PASS** (ritmo 0,51, especificidade 100, clichês 0, voz 77) |
| `caption.py` (legenda) | 8 de 9 PASS. O aviso "sem pedido" aparece porque a ferramenta não reconhece "Comenta"/"Manda" em português |

Ganchos testados (em inglês):
- 100: Stop hiding your anxiety. Jesus didn't, in Gethsemane. ← escolhido (8 palavras, cabe em 3 s)
- 100: Nobody told you Jesus had anxiety. And He never hid it. (11 palavras, 4 s: estoura os 3 s)
- 79: Jesus had anxiety in Gethsemane. Nobody told you what He did.
- 79: You're not weak for having anxiety. Jesus had it in Gethsemane.
- 62: Jesus sweated like blood from anxiety. Then He did 4 things you won't.
- 62: Anxiety isn't a sin. Jesus had it, and did 4 things you don't.
- 44: Your anxiety isn't a sin. Jesus had it and did 4 things.

## Roteiro (fala) — vertical 9:16, ~45 s

| Tempo | Fala | Texto na tela (≤ 6 palavras) |
|---|---|---|
| 0:00 | Para de esconder tua ansiedade. Jesus não escondeu, no Getsêmani. | PARA DE ESCONDER TUA ANSIEDADE |
| 0:03 | Lucas 22: o suor dele caía como gotas de sangue naquela noite. | SUOR COMO SANGUE · LC 22:44 |
| 0:07 | Ele fez 4 coisas. Você também pode. | 4 COISAS QUE JESUS FEZ |
| 0:09 | Um. Ele chamou Pedro, Tiago e João, e contou o que sentia. | 1 · CHAMOU OS AMIGOS |
| 0:14 | "A minha alma está triste até a morte." | MT 26:38 |
| 0:15 | Dois. Ele pediu exatamente o que queria: Pai, se possível, afasta de mim este cálice. | 2 · PEDIU SEM ENFEITE |
| 0:20 | Sem frase bonita. | — |
| 0:21 | Três. Ele fez a mesma oração três vezes, na mesma noite. | 3 · OROU 3 VEZES |
| 0:25 | Quatro. Veio um anjo. | 4 · RECEBEU FORÇA |
| 0:26 | O anjo deu força a ele, mas não tirou o cálice. | O ANJO NÃO TIROU O CÁLICE |
| 0:30 | Talvez tua noite não acabe agora. | — |
| 0:31 | Mas Deus te deixa forte pra atravessar. Isaías 41. | FORTE PRA ATRAVESSAR · IS 41:10 |
| 0:35 | Ansiedade é pecado? Não. | ANSIEDADE É PECADO? NÃO. |
| 0:37 | Ele sentiu o que você sente, sem pecado. Hebreus 4. | HB 4:15 |
| 0:40 | Manda isso pra um amigo hoje à noite. | MANDA PRA 1 AMIGO |
| 0:42 | Jesus não escondeu. Não esconde a tua. | (volta ao quadro 0) |

Referências: Lucas 22:43-44 · Mateus 26:36-46 · Isaías 41:10 · Hebreus 4:15.

## Visual (regras da skill + suas regras de gancho)

- **Quadro 0:** close de Jesus ajoelhado no Getsêmani, à noite, com uma gota vermelha escorrendo da testa. A voz começa no quadro 0, com movimento já no quadro 0. Capa = quadro 0 = 1ª fala.
- Troca de imagem a cada trecho (19 trechos, ~2,3 s em média, dentro do ritmo de 2,3–2,6 s que você pediu).
- Pedro, Tiago e João dormindo; o cálice; o anjo de luz chegando no item 4. O anjo não tira o cálice: só ilumina Jesus, que se levanta.
- O último quadro emenda no quadro 0 (loop).
- Texto na tela dentro da área segura: nada acima de y=230 nem abaixo de y=1440, e os 230 px da direita livres.
- Estilo Tinta e Papel + Mascote, em Remotion + SVG, no nível de detalhe do "Ácido pra Metal".

## Legenda (`legenda.txt`)

Para de esconder tua ansiedade. Jesus não escondeu: no Getsêmani, o suor dele caía como gotas de sangue.
Manda pra um amigo que tá passando por isso hoje.
Comenta EU QUERO e eu te mando o link da Bíblia inteira explicada 👇

📖 Lucas 22:43-44 · Mateus 26:36-46 · Hebreus 4:15

#biblia #ansiedade #jesus #fé #getsemani

## Onde a skill bate de frente com o seu padrão atual

1. **Duração:** a skill manda 15–45 s. Seus curtos têm ~68 s, e o ep. 17 (3 min) foi o que mais deu views.
2. **CTA do EU QUERO:** a skill aceita um único pedido, no fim. O seu padrão é um CTA de ~6 s depois do item 1. Neste roteiro, o EU QUERO fica só na legenda e no comentário fixado. Colocar o CTA no vídeo leva para ~51 s e quebra a regra de "um pedido só".
3. **Gancho:** é um comando ("Para de esconder"), não pergunta + "Não." + "Esquece". O fato surpreendente (suor como sangue) vem logo em seguida, aos 3 s.
