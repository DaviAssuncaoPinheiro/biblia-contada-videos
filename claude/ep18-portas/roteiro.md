# Ep. 18 — O diabo não pode entrar na tua casa (as 4 portas)

Feito seguindo as skills baixadas, sem as regras antigas do canal onde elas batem de frente.
As ferramentas leem inglês: cada fala foi medida pela tradução fiel em `script_en.txt`.

## Placar das ferramentas

| Skill / ferramenta | O que mede | Resultado |
|---|---|---|
| `/ig-reel` · `hookscore.py` | gancho (5 critérios) | **100/100 STRONG** |
| `/ig-reel` · `beats.py` (162 ppm, sua velocidade medida nos curtos 07 e 08) | tempo, gancho em ≤ 3 s, nenhum trecho > 4 s, trechos concretos, loop | **45,6 s, nenhum alerta**: gancho em 2,2 s, final repete "diabo / não entra" do gancho |
| `/ig-human` · `detect.py` | texto com cara de humano | **76,1 PASS** |
| `/ig-caption` · `caption.py` | legenda | **READY, 9 de 9** (na versão em inglês; em português só falha o "1 pedido", porque a ferramenta não lê "Comenta") |

## O que as skills mandam sobre CTA e duração

**Duração**
- `/ig-reel`: "15 a 45 s é a faixa que funciona. Reels vão até 3 min e quase ninguém deveria usar."
- `cartoon-3d-short` (curtas animados virais, 20 vídeos medidos): 31–78 s, mediana ~60 s.
- A faixa que atende as duas skills é **31–45 s**. Este roteiro tem ~45 s (em português, ~48 s a 162 ppm, dentro da tolerância de 10%).

**CTA**
- `/ig-reel`: "**Um pedido só, no fim.** Comentar palavra-chave, salvar ou seguir. Um."
- `/ig-caption`: "A palavra-chave tem que ser **uma palavra, sem espaço**, e tem que ser **falada no vídeo também**. 'Comment CONTRACT' funciona; 'Comment the contract guide' não."
  → "EU QUERO" tem duas palavras (a skill pede uma). **Decisão do dono: fica EU QUERO** por enquanto.
- `/ig-reel`: pedido de envio ("manda pra quem…") seria o **segundo** pedido. Saiu.
- `cartoon-3d-short`: os 20 vídeos medidos não têm CTA nenhum. Aqui vale o `/ig-reel`, que é a skill de Instagram.

**Formato:** vertical 1080x1920, 30 fps. A voz começa no quadro 1–4, sem abertura, sem logo e sem encerramento.

## Roteiro (fala)

| Tempo | Fala | Texto na tela (≤ 6 palavras) |
|---|---|---|
| 0:00 | O diabo não pode entrar na tua casa. | O DIABO NÃO PODE ENTRAR |
| 0:02 | A não ser que você abra uma porta. | A NÃO SER QUE… |
| 0:04 | Efésios 4: não deem lugar ao diabo. | EFÉSIOS 4:27 |
| 0:07 | E você abre quatro. | 4 PORTAS |
| 0:08 | Um. Dormir brigado. | 1 · DORMIR BRIGADO |
| 0:10 | Não deixe o sol se pôr enquanto você ainda tá com raiva. | EF 4:26 |
| 0:14 | Dois. Guardar mágoa. | 2 · GUARDAR MÁGOA |
| 0:15 | Paulo perdoou pra que Satanás não levasse vantagem sobre a igreja. Segunda Coríntios 2. | 2 CO 2:10-11 |
| 0:20 | Três. A mentira pequena. | 3 · A MENTIRA PEQUENA |
| 0:21 | Ananias mentiu, e Pedro perguntou por que Satanás encheu o coração dele. | ATOS 5:3 |
| 0:25 | Quatro. A mais perigosa. Uma casa limpa. | 4 · A CASA LIMPA |
| 0:28 | Espera. Limpa? | LIMPA? |
| 0:29 | O espírito volta e encontra a casa varrida e arrumada. | VARRIDA E ARRUMADA |
| 0:33 | Mas vazia. E traz outros sete. Mateus 12. | MAS VAZIA · MT 12:44 |
| 0:36 | Fechar a porta não basta. | — |
| 0:37 | A casa tem que estar cheia de Deus. | CHEIA DE DEUS |
| 0:38 | Comenta EU QUERO que eu te mando a Bíblia inteira explicada. | COMENTA EU QUERO |
| 0:42 | Casa cheia? O diabo não entra. | CASA CHEIA? NÃO ENTRA. |

Formato do gancho: o fato vira um paradoxo sem preparação (`cartoon-3d-short`) e já fala com "você" (`hookscore`).
Estrutura: gancho → o que está em jogo (Efésios) → 4 trechos com uma ideia cada → momento de mistério ("Espera. Limpa?") → virada ("fechar não basta") → um pedido → última frase repetindo o gancho (loop).

## Visual e edição

De `/ig-reel`:
- O primeiro quadro tem movimento. Nada de rosto parado.
- A imagem muda a cada trecho (são 19).
- Texto na tela com **até 6 palavras**, aparecendo no quadro 1.
- **Área segura:** nada acima de y=230 nem abaixo de y=1440, e os 230 px da direita livres (botões do app). Nunca colocar o gancho onde fica a legenda do post.
- **Legenda queimada** na narração, porque a maioria assiste sem som na primeira vez.

De `cartoon-3d-short` (20 curtas virais medidos):
- A câmera fica parada em ~80% dos quadros.
- Os movimentos de câmera arrancam rápido e desaceleram em 8–10 quadros.
- **Quase nenhum corte seco.** A transição acompanha um objeto (aqui, **a porta**: a câmera passa por ela de uma cena para a outra) ou usa uma dissolução de 6–8 quadros na troca de lugar.
- Cada frase é ilustrada ao pé da letra.
- A luz muda com a história: entardecer na porta 1 → noite nas portas 2–4 → luz quente na casa cheia.
- Áudio: −14 LUFS, música e efeitos 5–10 dB abaixo da voz.

Narração: voz do canal no ElevenLabs (Victor Power, a mesma dos curtos). Estilo de desenho: Tinta e Papel + Mascote, em Remotion. O 3D da `cartoon-3d-short` não entra, só as medidas de câmera e de áudio.

## Legenda do post (`/ig-caption`)

O diabo não pode entrar na tua casa. A não ser que você abra uma porta. E a mais perigosa é uma casa limpa.

Efésios 4:27 · 2 Coríntios 2:10-11 · Atos 5:3 · Mateus 12:43-45

Comenta EU QUERO que eu te mando a Bíblia inteira explicada.

#biblia #diabo #jesus #familia #oracao

**Comentário fixado:** Comenta EU QUERO que eu te mando o link no direct 📖

## Direct automático para quem comentar EU QUERO (`/ig-dm`, modelo de entrega da palavra-chave)

> {nome}, tá aqui: {link do site}
> Começa pela história que você mais gosta. Cada uma tem um quiz no final.
> Qual livro você vai abrir primeiro?

A skill manda **entregar o link na primeira mensagem, sem pedir nada antes**. A resposta automática por palavra-chave pelas ferramentas oficiais do Instagram (ou um parceiro aprovado) está liberada. Gatilho da automação: **EU QUERO** (decisão do dono; ele troca depois).

## Stories do dia do post (`/ig-story`, 5 telas)

1. **Abertura:** mão girando a maçaneta de uma porta de casa, à noite. Texto: "tem porta que você abre sem ver".
2. **Meio:** "Efésios 4:27: não deem lugar ao diabo".
3. **Meio:** "e a 4ª porta é a que ninguém percebe".
4. **Pedido (enquete):** "Você já dormiu brigado?" Sim / Não.
5. **Fechamento:** resultado da enquete + "a 4ª tá no reels de hoje" (dizer por que vale ir até o vídeo, não só repostar).

Texto entre y=250 e y=1600.

## Depois de postar

- `/ig-audit` em 48 h, com views, alcance, envios, retenção aos 3 s e porcentagem de não seguidores. A skill ordena pelo quanto o vídeo passou da sua mediana e pelos envios por alcance, não por views.
- `/yt-package`, `/yt-seo` e `/yt-retention` (pacote do YouTube, instalado) se for postar também no YouTube Shorts.
- `/ig-viral` precisa de um navegador logado no seu Instagram, que esta sessão não tem.

## O que as skills derrubaram do seu padrão antigo

1. Palavra-chave: **EU QUERO** (decisão do dono).
2. Saiu o "manda pra quem…" (pedido único).
3. Saiu o CTA de 6 s depois do item 1. O pedido vem só no fim.
4. Duração de ~45 s, contra ~68 s dos curtos.
