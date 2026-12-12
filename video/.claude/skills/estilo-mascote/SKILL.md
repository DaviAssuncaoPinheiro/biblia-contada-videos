---
name: estilo-mascote
description: Visual v2 do canal Bíblia Contada, baseado na ovelha do perfil (mascote) — traço marrom uniforme, cor chapada, personagens fofos de cabeça grande, cenário em camadas. Use sempre que for desenhar ovelha, gente, objeto ou cenário de um episódio, capa ou teste novo. Substitui personagens.tsx (v1) nos episódios a partir do 14.
---

# Estilo Mascote (visual v2)

Tudo nasce da ovelha do perfil do canal. Papel, letreiros, faixa de apoio, rastreador e carimbo continuam os do "Tinta e Papel" (`src/estilo/tintaPapel.tsx`, `apoio.tsx`). O que muda é o desenho de personagem, objeto e cenário.

Folhas de referência (olhar antes de desenhar): `video/entrega/v2/*.jpg`. Para regerar:
```
cd video && node tools/stills.mjs TesteV2 entrega/v2/f_ 0,1,2,3,4,5,6,7 1
```
Código das folhas: `src/teste/v2/index.tsx` (serve de exemplo de uso de cada peça).

## Regras do traço (não quebrar)
1. **Uma linha só:** marrom-escuro `M.linha` (#3b2416), espessura 4 (3 no detalhe, 2,6 no que está longe). Nada de contorno preto nem grosso-fino.
2. **Cor chapada**, creme e terrosa. Sombra quase nenhuma: no máximo uma `Somb` com `op` 0,13–0,16 por forma.
3. **Cabeça grande, corpo curto**, cantos redondos. Olho = bolinha cheia com um brilho. Bochecha rosa.
4. **Lã = lóbulos** (`laPath`, `Massa`). Pano = forma lisa com 2 ou 3 riscos de dobra em `op` 0,4.
5. **Barba é uma forma só** que passa por baixo do nariz. Nunca desenhar bigode separado nem "janela" de pele na boca. A boca vai por cima da barba (clara em barba escura, escura em barba clara — já automático).
6. **Longe = lavado:** linha `longe` (#8a6c58, 2,6) e cor mais clara. Perto = linha cheia.
7. Todo grupo desenhado ao vivo leva `filter="url(#t2)"` (tremor de tinta). Precisa de `<TintaDefs/>` + `<Defs2/>` no `<svg>`.

## Peças

| Arquivo | O que tem |
|---|---|
| `src/estilo/v2/base.tsx` | `Defs2` (filtros `t2`, `nev2`, `bri2`), `Forma`, `Somb`, `Fio`, `laPath`, `manga`, `curvaMembro` |
| `src/estilo/v2/ovelha2.tsx` | `Ovelha2`, paleta `M`, `Cajado2`, `Pergaminho2`, `Lamparina2` |
| `src/estilo/v2/pessoa2.tsx` | `Pessoa2`, `PELE`, elenco pronto, objetos de mão (`Tabuas2`, `Harpa2`, `Peixe2`, `Pao2`) |
| `src/estilo/v2/cenario2.tsx` | `Ceu2`, `Sol2`, `Lua2`, `Estrelas2`, `Nuvem2`, `Morro2`, `Caminho2`, `Arvore2`, `Cipreste2`, `Palmeira2`, `Casa2`, `Vila2`, `Muralha2`, `Tenda2`, `Barco2`, `Ondas2`, `Fogueira2`, `Tufos`, `Flores2`, `Pedra2`, `Passaros2`, `Massa` |

### Ovelha2 (pés na origem, altura ≈ 300)
```tsx
<g transform="translate(960 1040) scale(2.2)" filter="url(#t2)">
  <Ovelha2 id="ab" expr="feliz" cajado maoD={[78, -96]} maoE={[-98, -150]} />
</g>
```
- `expr`: feliz · ri · doce · fala · triste · chora · surpresa · medo · firme · reza.
- `maoE` / `maoD`: posição do casco. Parado ≈ `[±70, -62]`; segurando o cajado `[78, -96]`; acenando `[96, -156]`; orando `[±10, -100]`; no rosto `[±44, -150]`. Mão acima de y −112 passa na frente da cabeça.
- `vira` (−1…1) vira o rosto; `incl` inclina a cabeça; `olhar` desloca a pupila; `passo` (−1…1) abre as pernas; `orelha` 0…1 derruba as orelhas (tristeza, medo); `lagrima` 0…1; `reacao` põe os risquinhos de susto.
- `sentada` + `objPeito={<Pergaminho2/>}` + `objFrente={<Lamparina2/>}` = pose do perfil.
- `objD` / `objE` = objeto preso na mão.

### Pessoa2 (pés na origem, altura ≈ 372)
```tsx
<Pessoa2 id="j" {...JESUS2} expr="fala" maoD={[96, -250]} dedoD />
```
- Elenco pronto: `JESUS2, MARIA2, MARTA2, ANA2, ESTER2, PEDRO2, MOISES2, ABRAAO2, DAVI2, PROFETA2, REI2, ANJO2, CRIANCA2` (criança: escala 0,7).
- Personagem novo = combinar: `tunica`, `faixa` (cor ou `null`), `pele` (`PELE.clara|media|morena|escura`), `manto` (`faixa` diagonal, `capa`, `xale`), `cabeloTipo` (longo, curto, cacheado, nenhum), `cabeca` (touca, turbante, veu, coroa), `barba` (cheia, curta, longa, nenhuma) + `barbaCor`, `mulher`, `aureola`, `asas`, `larg`.
- `expr`: calmo · sorri · fala · firme · triste · chora · clama · espanto · olhos-fechados.
- Mãos: parado `[±66, -128]`; braços abertos `[±104, -196]`; orando `[±12, -196]`; pro alto `[±112, -300]`. Mão acima de y −214 passa na frente da cabeça. `dedoD` aponta. `cajado` desenha o cajado na mão direita.
- `id` é obrigatório e único por personagem na tela (usa clipPath).

### Cenário (ordem das camadas)
1. `Ceu2 tipo` (dia, aurora, tarde, noite, tempestade, gloria) → `Sol2`/`Lua2`/`Estrelas2` → `Nuvem2`.
2. `Morro2 longe` (cor lavada) → vila, muralha, árvores com `longe`.
3. `Morro2` do meio → árvores, casas, tendas.
4. `Morro2` do chão (com `Caminho2` dentro) → pedras, tufos, flores.
5. Personagens (cada um já traz a própria sombra de chão).
6. Noite: um `rect` em `mixBlendMode: multiply` (#7f8cc4, op 0,5) sobre o chão, e `Fogueira2`/brilho por cima.

## Em episódio (primeiro uso: ep. 14)
- Molde: `video/src/episodios/14-trombetas-nao-sao-o-fim/`. `comum.tsx` traz `Ov` e `Ps` (Ovelha2/Pessoa2 já posicionadas, com piscada e olhar em px), `F` (fundos) e `boca(a, ...blocos)` pra boca que fala.
- `<Defs2 />` no svg raiz, ao lado do `<TintaDefs />` (ele já traz o próprio `<defs>`).
- Fundos v2 em `cenas.tsx`, pré-renderizados: `node tools/fundos.mjs Fundos14 ep14`.
- Peças do ep. 14 em `elenco.tsx`, reaproveitáveis: `Anjo`, `Trombeta`, `Toque` (ondas do som), `Shofar`, `Incensario`, `Fumaca`, `Terco` (pizza 1/3), `Chama`, `MontanhaFogo`, `EstrelaCadente`, `Gafanhoto`, `Selo`, `Cupula`, `Coroa`, `Globo`, `Relogio`, `Lobo`, `Dorminhoco`, `Lapide`, `Halo`, `Estouro`, `Pensa`.
- Pausa "EU QUERO" com o visual v2: `pausaEuQuero(t, { ..., visual: { Ov, fundo } })`.
- O letreiro + rastreador ocupam x < 790, y < 260 durante os itens: nada de personagem ali atrás.
- Ovelha: a mão alcança no máximo 132 do ombro; brilho ou selo no rosto não pode cobrir os olhos (y local ≈ −183).

## Regras que continuam valendo (raio X dos vencedores)
- Quadro 0: ovelha GRANDE (escala ≥ 2), de frente, céu claro, pergunta do título em cima.
- Faixa de apoio em y 950–1030: nada importante ali atrás.
- Uma ideia por plano; o personagem que fala fica maior que o resto.
