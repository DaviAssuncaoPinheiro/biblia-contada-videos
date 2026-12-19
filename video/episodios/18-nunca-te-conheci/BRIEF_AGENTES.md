# Brief comum dos agentes de cena — Ep. 18 "Ir pra igreja te salva? Não." (Mt 7:21-23)

Repositório: `/home/user/biblia-contada-videos`. Código: `video/src/episodios/18-nunca-te-conheci/`. Composição: `Nunca18Mudo` (1920x1080, 30 fps, 167,6 s). Narração pronta (não gerar áudio, não gastar ElevenLabs).

## Leia antes de escrever qualquer linha
1. `claude/roteiro-18-nunca-te-conheci.md`: decupagem bloco a bloco, roteiro de cor e as 13 regras de **Direção** (atuação, olhar, silêncio, cor). Siga a decupagem da sua parte; você pode melhorar o que estiver fraco, mas mantenha a ideia de cada bloco.
2. `video/.claude/skills/estilo-mascote/SKILL.md`: traço, `Ovelha2`, `Pessoa2`, cenário v2 (`src/estilo/v2/*`).
3. `claude/dinamica.md` + `src/estilo/dinamica.tsx`: `acao`, `amassa`, `arco`, `balanco`, `congela`, `tremor`, `QuadroImpacto`.
4. Molde de código de um episódio pronto: `src/episodios/17-como-vencer-a-tentacao/planos1.tsx` (estrutura de `Plano`, `M = {âncoras}`, `APOIO`, `ACENDE`) e `src/episodios/14-trombetas-nao-sao-o-fim/` (v2).
5. Peças do ep. 18 (já prontas, NÃO EDITAR; se precisar mudar, diga no relatório):
   - `terno.tsx`: `OvelhaTerno` (props da Ovelha2 + `terno` 0..1, `cracha`, `biblia`), `BibliaTerno`, `PeitoTerno`, `TERNO`.
   - `porta.tsx`: `PortaDourada` (`abre`, `luz`, `treme`, `dentro`, `fechadura`, `id`), `Chave` (`vira` 0→1 troca "1 PALAVRA"→"CONHECER", `brilho`, `ang`), `OURO`.
   - `comum.tsx`: `Plano`, `H`, `S_`, `push`, `Ov`, `Ps`, `Escuro`, `boca`, `w(bloco, palavra, n)`, `wf`, `T`, `noItem`, `ET`, `pulso`.
   - `hud.tsx`: `KEY_HUD` (x 870, y 64, s 0,34), `KEY_HUD_T`, `KEY_HUD_ATE`: a chave pendurada no HUD.
   - `index.tsx`: junta tudo; HUD (letreiro do item, rastreador "4 coisas que NÃO te salvam", chave, faixa de apoio). Você não mexe nele.
   - Folha de referência dos personagens: `node tools/stills.mjs FolhaTerno18 <prefixo> 0,1 0.6` (quadro 0: Ovelha de terno; quadro 1: porta e chave).

## Seus arquivos (só estes)
- `planosN.tsx` da sua parte (substitua o provisório) e quantos `elencoN*.tsx` novos precisar (prefixo com o seu N).
- Exporte exatamente: `PLANOS_N: Plano[]`, `APOIO_N: Ap[]` (faixa de apoio), `ACENDE_N: number[]` (instantes em que o rastreador acende um item; só as partes com item), e **`SFX_N: { t: number; sfx: string; forca?: number }[]`** com os eventos de som da sua parte (ver "Som").
- Não faça commit nem push. Não edite arquivos de outra parte nem os compartilhados.

## Tempos (s) — tudo ancorado em palavra com `w("BLOCO", "palavra", n)`; nada de segundo solto
H1 0,0 · J1 6,8 (voz de Jesus) · H1b 8,8 · H2 12,4 · H3 18,2 · H4 24,6 · I1a 29,2 · I1b 31,8 · I1c 40,2 · I1d 45,3 · I1e 50,5 · **Q1 55,6 (CTA)** · I2a 60,9 · I2b 66,4 · I2c 72,8 · I2d 76,3 · I2e 82,0 · I2f 87,1 · I3a 92,0 · I3b 95,0 · I3c 103,5 · I3d 108,1 · I3e 112,1 · I4a 116,2 · I4b 119,2 · I4c 126,7 · J2 129,5 (voz de Jesus) · I4d 133,4 · I4e 137,9 · O1 142,7 · O2 145,0 · F1 152,0 · F2 157,8 · F3 161,2 · fim 167,6.
Texto exato de cada bloco e tempo de cada palavra: `video/episodios/18-nunca-te-conheci/audio/words.json` (`words[]` com `text`, `start`, `end`, `block`). Confira o índice `n` de palavras repetidas e lembre que o normalizador tira acento e pontuação.

## Regras de imagem (o dono do canal cobra isso)
- **Ritmo:** plano médio de 2,3–2,6 s (troca de plano ou movimento novo de câmera); nada parado (push lento sempre); **1–2 coisas animando por vez**; tremor/hit-stop **só nos golpes principais** (1 ou 2 por bloco no máximo). Nenhum trecho > 4 s sem um acontecimento novo na tela.
- **Atuação:** expressão muda 2–4 quadros ANTES da palavra; olhos → cabeça → corpo; reação segurada ≥ 0,6 s; poses com silhueta clara; piscar/respirar sempre; boca falando sincronizada com `boca(a, "BLOCO")` quando o personagem fala (Jesus nos blocos J1 e J2).
- **Eixo:** Jesus do lado DIREITO da tela, a Ovelha de terno/multidão à ESQUERDA (menos quando a decupagem diz o contrário).
- **Personagem-fio:** a Ovelha de terno (`OvelhaTerno`) é "você"; ela precisa ser reconhecível em todo item (terno azul, gravata vermelha, crachá VOCÊ). No item 4 e no final ela está SEM terno (`terno={0} cracha={false}`).
- **Texto:** só a palavra-chave na tela (`ET`, `Carimbo` com a referência, ex. "MT 7:21"); nunca a frase inteira. Fonte dos letreiros: `FONTE.titulo` (Londrina). Texto legível em qualquer fundo.
- **Áreas reservadas:** durante os itens (`noItem(t)`): canto sup. esquerdo x < 800, y < 300 (letreiro + rastreador) e a chave em x 760–1010, y 0–300. Sempre: faixa de apoio y 950–1030 (nada importante atrás). Carimbo de referência: canto inferior direito (padrão do `Carimbo`) ou onde não colida.
- **Cor:** siga o roteiro de cor da decupagem. O **dourado vivo** (brilho forte) fica guardado para a chave CONHECER e a porta abrindo; nos itens 1–3 use luz quente mais contida, cada item um pouco mais dessaturado.
- **Estilo v2:** traço #3b2416, cor chapada, `filter="url(#t2)"` em todo grupo desenhado ao vivo; nada de gradiente chapado gritante, nada de círculo duro de brilho (use `filter="url(#bri2)"` como as peças prontas).
- **Reaproveite antes de desenhar:** procure com `grep -rn "export const <Nome>" src` (há `Sombra` — o diabo do canal — em `src/curtos/09-portas/elenco_portas.tsx`; `Fariseu` em `src/curtos/08-oracao-rapida/elenco_templo.tsx`; `Cadeado`, `Coracao*`, `ControleRemoto`, `Moedas`, `Palco`, `LivroGrande`, `Pergaminho*`, `Templo` etc.). Cenários v2 em `src/estilo/v2/cenario2.tsx`.
- **Desempenho:** cada quadro deve renderizar em < 3 s; nada de milhares de elementos nem filtros empilhados.

## Faixa de apoio (`APOIO_N`)
Uma frase-chave curta por ideia (≤ 38 caracteres), em MAIÚSCULAS, palavra principal entre `*asteriscos*` (fica vermelha), trocando junto com a fala (`t` = palavra − 0,1). Ex.: `{ t: M.nao - 0.05, txt: "*NÃO.*" }`. Cubra todo o seu trecho, sem buracos > 3 s.

## Som (`SFX_N`)
Liste cada evento sonoro no instante exato da ação: `sfx` em {`whoosh`, `pop`, `baque`, `porta_bate`, `porta_abre`, `carimbo`, `brilho`, `coral`, `moedas`, `papel`, `tum`, `sino`, `multidao`, `aplauso`, `vento`}; `forca` 0..1 (padrão 0,6). Golpes principais com `forca` 1. Efeitos baixos no geral (o dono pede som discreto).

## Verificação (obrigatória, antes de relatar)
1. `cd video && npx tsc --noEmit -p .` sem erro nos seus arquivos.
2. Folha de contato: `node tools/stills.mjs Nunca18Mudo /tmp/claude-0/s/806760049319/scratchpad/ep18/pN/q <quadros separados por vírgula> 0.5` (quadros = 30 × segundos; 1 por plano + antes/golpe/depois de cada batida), depois `python3 tools/folha.py /tmp/claude-0/s/806760049319/scratchpad/ep18/pN q <mesmos quadros> /tmp/claude-0/s/806760049319/scratchpad/ep18/pN/folha.jpg` (se folha.py tiver outra assinatura, leia o arquivo). **Olhe as imagens** (Read) e corrija: texto legível? nada atrás do HUD/faixa? mãos e objetos visíveis? personagem de costas sem querer? quadro vazio? Repita até passar.
3. Outros agentes estão renderizando ao mesmo tempo: rode as folhas em lotes de no máximo ~12 quadros.

## Relatório final (curto, em português)
Lista de planos (início em s + o que mostra), golpes principais (instante), `SFX_N` resumido, pedidos de mudança em arquivos compartilhados (se houver) e o caminho da folha de contato final.
