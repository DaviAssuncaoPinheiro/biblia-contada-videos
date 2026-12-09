# Regras de movimento — Bíblia Contada

O que separa "slide animado" de "desenho animado". Código em `video/src/estilo/dinamica.tsx`.
Tudo é função do tempo `a` (segundos), e todo golpe é ancorado numa palavra da narração (`palavra(bloco, "texto")`).

## Onde aplicar (e onde não)

Não dá para animar 60 planos com tudo. Aplicar **com força total** em:

1. gancho (primeiros 3 s);
2. carimbos e revelações (NÃO / SIM, número do item);
3. qualquer ação física na fala ("puxar", "pular", "cair", "comer", "abraçar");
4. fim de cada item (a "batida" que fecha o assunto).

No resto basta o mínimo: câmera lenta (push) + piscar + respiração.

## As 7 regras

| # | Regra | Função | Quando usar | Valor padrão |
|---|---|---|---|---|
| 1 | **Antecipação → disparo → passa do ponto → assenta** | `acao(a, t, v0, v1, {prep, recuo, dur, sobra, assenta})` | Todo gesto importante: subir, avançar, entrar, mão que fecha, objeto que cai | prep 0,22 s · recuo 15% · disparo 0,12 s · sobra 12% · assenta 0,4 s |
| 2 | **Squash no contato** | `amassa(a, [contatos], amt)` + `<SS s=…>` | Pouso, batida, susto (encolher), carimbo | amt 0,2–0,3 (pouso), 0,45 (impacto forte) |
| 3 | **Stretch pela velocidade** | `estica(veloc(f, a))` | Subida/queda rápida, puxão, voo | k 0,0004 · máx 0,45 |
| 4 | **Arcos, nunca linha reta** | `arco(a, t0, t1, p0, p1, altura)` | Pulo, arremesso, alguém voando | altura = 25–35% da distância |
| 5 | **Overlap (movimento secundário)** | `balanco(a, [eventos], amp)` ou o mesmo movimento com `a − atraso` | Chifre, orelha, rabo, calendário pendurado, quem está em cima de algo que para | amp 8–18 · atraso 3–5 quadros |
| 6 | **Hit-stop no impacto** | `congela(a, [hits], 5)` (tempo local do elemento) + `tremor(a, [hits])` | Golpe forte: alguém bate, o NÃO cai | 5 quadros parados · tremor 16–22 px, 0,4 s |
| 7 | **Quadro de impacto no lugar de fade** | `<QuadroImpacto a t x y />` (2 quadros de estouro de tinta) + `<Rastro>` (smear) no que voa | Batida forte; objeto muito rápido | 2 quadros · rastro só acima de 60 px/quadro |

## O que evitar (e o que pôr no lugar)

| Errado | Certo |
|---|---|
| Interpolação linear (velocidade constante) | `acao` ou easing (`Easing.out` na chegada, `Easing.in` no disparo) |
| Trajetória reta | `arco` |
| Personagem parado como recorte | piscar (`pisca`), respirar, rabo/orelha com `balanco` |
| Fade no impacto | hit-stop + quadro de impacto + tremor |
| Tudo chegando ao mesmo tempo | overlap: o corpo para, o acessório chega 3–5 quadros depois |
| Movimento sem som | toda ação forte tem efeito no `som.json` no mesmo instante (whoosh no disparo, tum/baque no contato) |
| Ação "no meio" da palavra | o disparo (`t` de `acao`) cai no **início** da palavra-âncora |

## Receitas prontas

- **Entrar em cena pulando:** `arco` de fora da tela até o ponto + `amassa` no pouso + `pop`/`tum` no contato.
- **Surgir do chão:** `acao(a, t, 560, 0, {prep 0.3, recuo 0.1, dur 0.2, sobra 0.1})` no `y` + `estica(veloc)` na subida.
- **Bote/ameaça:** `acao` no `x` com `recuo` alto (0,35): recua bem antes de avançar.
- **Mão que segura:** `acao` no "fecha" dos dedos com recuo pequeno (os dedos abrem um pouco antes de fechar).
- **Objeto pendurado que chega:** `acao` na queda + `balanco` no ângulo depois que para.
- **Puxão que não funciona:** quem puxa recua com `acao` + `estica`; quem segura só treme 2 px (`firmeza`).
- **Ser arremessado e bater:** `arco` com `Easing.out` + giro + `Rastro` → `congela` 5 quadros + `QuadroImpacto` + `tremor` + `amassa` 0,45 + expressão "tonto".

## Revisão (antes do render)

1. Folha de contato com 1 quadro por batida (antes, no golpe, depois). Verificar: a antecipação aparece? o pouso amassa? a trajetória curva?
2. Quadros exatos do impacto (`t`, `t+1`, `t+2` quadros): o quadro de impacto aparece e o elemento está parado (hit-stop)?
3. Nada importante coberto pela faixa de apoio (y ≈ 950–1030) ou pelo letreiro (canto superior esquerdo).
