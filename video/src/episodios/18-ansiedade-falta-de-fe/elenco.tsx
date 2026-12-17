// ELENCO e OBJETOS do ep. 18 "Ansiedade é falta de fé? Não." — ESTILO MASCOTE v2 (linha #3b2416, 4; cor chapada).
// Folhas de modelo: folhas_elenco.tsx (composições Folha18-Ovelha, -Mae, -Davi, -Jesus, -Cansados, -Paulo, -Luz, -Objetos).
//
// REGRAS DE USO (valem pra tudo):
//  - Pés/base na origem, escala 1 = família v2 (Ovelha2 ≈ 300 de altura, Pessoa2 ≈ 372). Posicione com
//    <g transform="translate(x y) scale(s)" filter="url(#t2)">…</g> (o svg precisa de <TintaDefs/> + <Defs2/>).
//  - `id` ÚNICO por instância na tela (clipPath). `a` = tempo em segundos (animação interna: batida, água, suor, zzz…).
//  - `piscar` = olhos fechados neste quadro (use pisca(a, k) do kit do ep. 4). `boca` 0..1 = sincronia (boca(a, "J1")).
//  - mãos (maoE/maoD) da Ovelha2/Pessoa2 ficam nas coordenadas do personagem EM PÉ (sentado/ajoelhado descem por dentro).
//
// ── OVELHA "VOCÊ" (elenco_ovelha.tsx) — Ovelha2 padrão; aceitam todas as props da Ovelha2 (expr, vira, incl, olhar, orelha…)
//  OvelhaDeitada {id, rosto:"teto"|"camera", dorme, expr, olhar, piscar, a, arfa, bpm (null = sem coração), tum, travesseiro,
//                 cobertor (cor|false), maos, w=520, h=300, camada:"tudo"|"fundo"|"frente"}  origem = meio da borda do
//                 cobertor; cabeça ≈ (0,−62); DEITADA = {cabeca, olhos, peito, travesseiro}. CamaSimples {w, parte} (só p/ teste)
//  OvelhaAjoelhada {...Ovelha2Props, frente}  (de joelhos; mãos padrão orando)
//  OvelhaMascara {...Ovelha2Props, mascara 0..1 (1 = no rosto, 0 = abaixada), rachada}   Mascara {s, rot, sorriso, rachada, cabo, amassa}
//  OvelhaMochila {...Ovelha2Props, a, peso 0..1, suor 0..1, andar, mochila (false = aliviada), lado}   MochilaPedras {w, h, pedras}
//  OvelhaPedra {...Ovelha2Props, a, treme 0..1, peso 0..1, suor, pedra?: ReactNode}   PedraPeso {w, h, cor, rachas, rotulo, seed} (rochedo irregular, base na origem)
//  OvelhaLanca {...Ovelha2Props, k 0..1 (0 junta / .5 arma / 1 lança), a, bola, luz}  maoBola(k) → [x,y] da bola na mão
//  BolaRabiscos {r=46, junta 0..1 (0 soltos em volta, 1 bola), a, luz 0..1 (vira dourada), n, seed}
//  Coracao {s, a, bpm, k (força a batida 0..1), cor, brilho}   batida(a, bpm) → 0..1 (envelope TUM-tum)
//  PulsoCoracao {a, bpm (≥110 disparado, ≤70 calmo), s, texto, ondas, cor}  centro na origem, ondas + "TUM"/"tum"
//
// ── MÃE OVELHA (elenco_mae.tsx)
//  OvelhaMae {id, pose:"pe"|"abraca"|"sentada", expr, maoE, maoD, vira, incl, olhar, piscar, lagrima 0..1, orelha, boca,
//             soluco 0..1, reacao, objD, objE}  lenço coral de bolinhas amarrado + avental azul; escala 1,06; COR_MAE
//
// ── GENTE (elenco_gente.tsx) — Pessoa2 (todas aceitam as props da Pessoa2)
//  PessoaSentada {...Pessoa2Props, assento:"banco"|"rocha"|"nenhum", corAssento, colo, tras, frente}  (tronco desce 64)
//  PessoaAjoelhada {...Pessoa2Props, lado −1|0|1, tras, meio, frente}  (tronco desce 74)
//  DESCE {pe 0, sentado 64, ajoelhado 74} · PEITO[pose] (onde pôr o Coracao) · TESTA (coordenadas da Pessoa2)
//  Davi {id, pose:"escreve"|"peito"|"clama"|"alivio"|"pe", a, escreve 0..1, coroa, sacos: string[] (até 3), assento, +Pessoa2Props}
//        DAVI18 (DAVI2 sem barba + coroa + capa azul) · SACOS_DAVI (posições dos sacos, finais) · SacoPreocupacao {texto, s, rot, cor, amassa, luz}
//  Pomba {fase 0..1 (batida de asa), pousada, s, olho, brilho}  olha pra direita; pousada: pés na origem; voando: centro (asa "dobra" por cima com a fase)
//  Jesus18 {id, pose:"calmo"|"acolhe"|"fala"|"ombro"|"triste"|"aponta", boca, piscar, vira…}  MAOS_JESUS
//  JesusOra {id, a, gotas 0..1, pedra, olharCima, expr, vira…}  de joelhos na pedra (3/4 pra direita) · PedraOracao {w, h}
//  GotasSuor {a, k, w, alt, n, cor, s}  gotas vermelho-escuras pequenas escorrendo (origem = testa)
//  DiscipuloDorme {id, pre (PEDRO2|JOAO18|TIAGO18), a, lado, fase, zzz, assento}  DISCIPULOS18 = [PEDRO2, JOAO18, TIAGO18]
//  Cansado {id, quem:"velho"|"mae"|"trabalhador", a, peso 0..1, andar, lado, fardo, expr, piscar}  VELHO18 · MAE18 · TRABALHADOR18
//  Fardo {tipo:"saco"|"lenha"|"trouxa", s, amassa}
//  Paulo {id, pose:"escreve"|"ora"|"sereno"|"clama"|"ajoelha"|"pe", a, escreve, espinho, algema, assento, rolo, +Pessoa2Props}
//        PAULO18 · pulsoPaulo(pose) → pulso esquerdo (corrente) · espinhoPaulo(pose) · Espinho {s, rot, dor, a} (origem = ponta; galho sai pra cima-direita)
//  Soldado {id, pose:"guarda"|"boceja"|"espia", a, lado, piscar, escudo:"chao"|"braco"|false, lanca, algema, expr}
//        SOLDADO18 · pulsoSoldado(pose) → pulso da esquerda da tela (corrente) · Escudo {w, h} · Lanca {h, brilho}
//  Corrente {de, ate, folga, balanco −1..1, elo, algemas, cor}  elos desenhados ao longo da curva · Algema {at, r}
//
// ── LUZ DE DEUS (elenco_luz.tsx) — sempre luz dourada, sem rosto
//  MaosLuz {id, k 0..1 (surge de baixo), a, s, abre}  origem = ponto de apoio (o sustentado fica em cima)
//  SentinelaLuz {id, a, k 0..1, h=430, firme 0..1}  base na origem; escudo com pomba + lança de luz
//  RaioLuz {id, a, k, w, h, topo}  origem = onde a luz pousa; topo em −h
//  CasteloMente {id, a, k (abre o corte), porta 0..1, sentinela, luz}  cabeça do Paulo de perfil; CASTELO = {porta, janela, raio}
//
// ── OBJETOS (elenco_objetos.tsx)
//  CartaNumerada {n, w=220, abre 0..1, cadeado 0..1, brilho, treme, a, virada, id}  · Cadeado {s, brilho}
//  NuvemAnsiedade {s, a, cara:"preocupada"|"tonta"|"brava", rabisco, cor, seed, amassa}
//  PilhaProblemas {w=280, a, corrente}  base na origem
//  AviaoPapel {rastro, a, cor}  (do curto 05)
//  Torneira {a, aberta 0..1, queda=170, respingo, id}  base na bancada; bico em (74,−86)
//  Relogio {txt="03:12", pisca, cor, w}  (RelogioDigital do curto 05)
//  PenaRolo {w, h, escreve 0..1, a, pena, linhas, texto: string[], tam, cor}  · Pena {s, rot} (origem = bico)
//  PlacaPapel {texto ("\n" quebra), tam, rot, cor, fundo, fita, w, risco 0..1 (X vermelho)}
//  Zzz {a, cor} (do ep. 14)
//  util (elenco_util.tsx, não reexportado): rochaPath(cx, cy, rx, ry, seed, n, varia, chao) → contorno de pedra irregular
export * from "./elenco_ovelha";
export * from "./elenco_mae";
export * from "./elenco_gente";
export * from "./elenco_luz";
export * from "./elenco_objetos";
export { Zzz } from "../14-trombetas-nao-sao-o-fim/elenco";
