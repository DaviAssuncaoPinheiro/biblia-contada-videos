# Régua viral: o que o "algoritmo" consegue e não consegue dizer (23/12/2026)

Pedido do dono: criar um jeito de saber, antes de postar, se a pessoa vai gostar ou pular o vídeo, comparando com os que viralizaram.

## Resumo
- **Não existe previsão confiável de visualização com os dados que temos** (18 vídeos com views reais). Duas tentativas foram testadas e nenhuma acerta fora da amostra.
- O que serve: uma **conferência de molde** (o roteiro repete a estrutura dos vídeos de 1 milhão?) e um **painel para achar trecho confuso**. Nenhum dos dois é nota de sucesso.
- O padrão mais forte: **4 dos 5 vídeos com 4:00 a 4:20 passaram de 1 milhão. Nenhum mais curto passou de 147 mil.** Pode ser a duração, mas também a época e o formato, porque eles mudaram juntos.

## Teste 1: painel de espectadores simulados
9 personas leram, sem saber os números, os 18 vídeos publicados e 7 ideias. Comparação da nota com as views reais (1 = acerta sempre, 0 = sorte, negativo = erra ao contrário):

| Medida | Correlação |
|---|---|
| Nota total | −0,21 |
| "Eu mandaria pra alguém" | −0,44 |
| "Eu assistiria até o fim" | +0,07 |
| "Me surpreendeu" | −0,04 |

O painel colocou "O que o diabo não pode fazer" (1,3 milhão) em penúltimo. **Não use a nota dele para escolher tema.**

## Teste 2: sinais de molde (`python3 tools/regua/regua.py`)
8 sinais objetivos: negação nos 6 s, assunto Deus/Jesus/diabo/céu, "você imagina… esquece", último item anunciado, versículo até 12 s, 4:00 a 4:20, "você" por minuto, envio com destinatário.

| Onde | Correlação |
|---|---|
| Todos os vídeos | +0,57 |
| Vídeos de onde as regras saíram | +0,83 |
| **9 vídeos posteriores (teste justo)** | **−0,08** |

As regras descrevem os vencedores, mas ainda não separam os vídeos novos.

## Como usar
1. Escrever o roteiro e rodar a régua. Falta de sinal é pergunta ("foi de propósito?"), não reprovação.
2. Depois de postar, anotar as views em `video/tools/regua/views_mil.json` e rodar `calibra.py` de novo. Com uns 30 vídeos no mesmo formato, dá para refazer o teste.
3. Para saber o que o público faz de verdade, valem os números do próprio Instagram: **retenção aos 3 s, tempo médio assistido e envios por mil contas alcançadas**. Print desses três em cada vídeo vale mais do que qualquer simulação.

## Notas da noite
| Vídeo | Sinais | Observação |
|---|---|---|
| 27 Não vai existir no céu | 7/8 | 2:38, roteiro aprovado |
| 28 Presépio | 3/8 | Tema de data, foge do molde de propósito; 2:38 |
| 29 Deus não vai fazer por você | 8/8 | 4:04 estimado |
| 30 Por que não acaba com o diabo | 6/8 | 3:46 estimado |
| 31 Os livros que Deus tem | 7/8 | 3:57 estimado |
| 32 O que Jesus tá fazendo agora | 7/8 | 3:50 estimado |
| 33 O que o diabo não sabe | 7/8 | 3:59 estimado |
| 34 O que você leva pro céu | 7/8 | 3:57 estimado |
| 35 O que Jesus nunca fez | 7/8 | 4:03 estimado |
| 36 O que Deus nunca prometeu | 8/8 | 4:01 estimado |
| 37 Perguntas que Deus te faz | 6/8 | 3:56 estimado; o versículo (Gênesis 3) é citado aos 9 s, mas a régua não reconhece "Gênesis" |
| 38 Mulheres que todo mundo julgou | 7/8 | 4:05 estimado; "você" por minuto baixo (vídeo de histórias); aposta em envio entre mulheres |
| 39 Quatro que ninguém escolheria | 6/8 | 3:59 estimado; falta 1 s de duração e "você" por minuto; molde dos virais e 4º item guardado no gancho |
| 40 Quatro coisas que Deus fez hoje | 7/8 | 3:58 estimado; falta só a duração (2 s); molde dos virais, 3º e 4º itens guardados no gancho |
| 41 Quatro vezes que Jesus parou por uma pessoa | 6/8 | 3:48 estimado; faltam duração e um item do molde; 3ª e 4ª pessoas guardadas no gancho |
