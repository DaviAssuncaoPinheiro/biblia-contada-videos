// CENA 3 — A GUERRA (13–22 s). Sala de controle dentro da cabeça (set compartilhado com a cena 5: c3_sala.tsx).
//   A  13,0 → "Todo"   plano geral com push-in lento. Telão: mapa do corpo → (na palavra "guerra") MAPA DE GUERRA com setas
//                      se desenhando. Miolo pensa (mão no queixo), levanta o punho e SOCA o púlpito em "guerra" (hit-stop,
//                      estrela, tremor), depois aponta pro mapa dando ordens. Tum-Tum treme batendo a 112 bpm, pula de leve no
//                      soco e passa a roer as unhas. Glóbi espia por cima do console da frente narrando.
//   B  "Todo" → 18,9   close do telão: AGENDA DE ATAQUE. A vareta do Miolo (entra pela esquerda/baixo) bate no calendário
//                      ("Todo dia" folheia SEG…DOM) e em cada ícone nas palavras "Três / vezes / dia": acende 1-2-3 com carimbo,
//                      estrela e tremidinha; no fim os 3 dão um pulinho em onda.
//   C  18,9 → 22       volta ao geral: telão mostra a VISÃO DOS OLHOS (hambúrguer chegando nas mãos). Miolo puxa o ar e GRITA
//                      no megafone em "ALMOÇO" (hit-stop 4q, flash, ondas, linhas de velocidade, luz LARANJA girando); Tum-Tum
//                      pula de susto, amassa no pouso e entra em pânico; Glóbi se esconde atrás do console e volta a espiar.
//                      Em "VISTA!" a câmera mergulha no telão tremendo enquanto o hambúrguer fica GIGANTE (gancho do tobogã).
import React from "react";
import { C, Cam, Pt, acao, amassa, arco, balanco, c01, camEntre, congela, ir, lerp, mola, piscar, respira, ruido, saida, suave, tagarela, tremor } from "../../base";
import { Estrela, Flash, LinhasVelocidade, OndasSom } from "../../fx";
import { Globi } from "../../personagens/globi";
import { Miolo } from "../../personagens/miolo";
import { TumTum } from "../../personagens/tumtum";
import { Mao, Membro, Risquinhos } from "../../base";
import { FALAS, palavra } from "../roteiro";
import { CAM_GERAL, CAM_TELAO, MonitorECG, POS_SALA, Poeira, SalaMontada, TELA0, camMao } from "./c3_sala";
import { AGENDA, TelaAgenda, TelaMapaGuerra, TelaOlhos } from "./c3_telas";

const tGuerra = palavra("guerra."), tVoce = palavra("você", 2), tRolando = palavra("rolando");
const tTodo = palavra("Todo"), tTres = palavra("Três"), tVezes = palavra("vezes"), tDia2 = palavra("dia", 2);
const tAlmoco = palavra("ALMOÇO"), tVista = palavra("VISTA!");
const CORTE_B = tTodo - 0.06, CORTE_C = tAlmoco - 0.3;
const FALA_GUERRA = FALAS.find((f) => f.texto.startsWith("Porque"))!;
const TEMPOS_AGENDA = [tTres, tVezes, tDia2];

/* ---------------------------------------------------------------- Tum-Tum: bpm e fase acumulada */
const BPM0 = 112, BPM1 = 185, RAMPA = 0.35;
const bpmTum = (a: number) => (a < tAlmoco ? BPM0 : a < tAlmoco + RAMPA ? lerp(BPM0, BPM1, (a - tAlmoco) / RAMPA) : BPM1);
const faseTum = (a: number) => {
  if (a < tAlmoco) return (a * BPM0) / 60;
  const r = Math.min(a - tAlmoco, RAMPA);
  const base = (tAlmoco * BPM0) / 60 + (r * (BPM0 + bpmTum(tAlmoco + r))) / 2 / 60;
  return base + (Math.max(0, a - tAlmoco - RAMPA) * BPM1) / 60;
};
const bateDe = (a: number) => { const b = bpmTum(a), f = faseTum(a); return ((f % 1) * 60) / b + 1e-4; };

/* ---------------------------------------------------------------- Glóbi espiando (coords internas, escala do set) */
const GlobiEspia: React.FC<{ a: number; abaixa: number; expr: React.ComponentProps<typeof Globi>["expr"]; olhar: Pt; boca?: number; eventos: number[]; vira?: number }> = ({ a, abaixa, expr, olhar, boca = 0, eventos, vira = -0.35 }) => {
  const treme = abaixa > 0.5 ? Math.sin(a * 60) * 2 : 0;
  return (
    <g transform={`translate(${treme} ${abaixa * 95})`}>
      <Globi expr={expr} olhar={olhar} boca={boca} vira={vira} pisca={piscar(a, 11)} maoE={[-96, -112 - abaixa * 70]} maoD={[86, -116 - abaixa * 70]} fechaE={0.7} fechaD={0.7}
        lenco={8 * Math.sin(a * 3.1) + balanco(a, eventos, 22, 2.4, 3)} incl={-4 + 2 * Math.sin(a * 1.7)} s={[1 / respira(a, 2), respira(a, 2)]} sombra={false} />
    </g>
  );
};

/* ---------------------------------------------------------------- PLANO A */
const PlanoA: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = congela(aG, [tGuerra], 3); // tempo dos personagens (hit-stop no soco)
  const cam: Cam = camEntre(aG, 13.0, CORTE_B, { z: 1.04, x: 960, y: 596 }, { z: 1.26, x: 918, y: 628 });
  const tr = tremor(aG, [tGuerra], 15, 0.45);
  // MIOLO: queixo → punho erguido → SOCO → aponta o mapa
  const sobe = ir(a, tRolando - 0.05, tGuerra - 0.12, 0, 1, saida);
  let maoE: Pt;
  if (a < tGuerra - 0.1) maoE = [lerp(-34, -96, sobe) + Math.sin(a * 2) * 3 * (1 - sobe), lerp(-148, -238, sobe) + Math.sin(a * 3.2) * 4 * (1 - sobe) + Math.sin(a * 40) * 2 * sobe];
  else if (a < tGuerra) { const k = c01((a - (tGuerra - 0.1)) / 0.1) ** 2; maoE = [lerp(-96, -66, k), lerp(-238, -90, k)]; }
  else if (a < tGuerra + 0.42) { const s = a - tGuerra; maoE = [-66, -90 - 16 * Math.exp(-9 * s) * Math.abs(Math.sin(s * 22))]; }
  else maoE = [-66, -90];
  // mão direita: apoiada no púlpito → aponta o MAPA (telão fica acima/à direita)
  const kp = ir(a, tGuerra + 0.4, tGuerra + 0.68, 0, 1, saida);
  const maoD: Pt = [lerp(70, 158, kp) + Math.sin(a * 5) * 4 * kp, lerp(-92, -286, kp) + Math.sin(a * 6.5) * 5 * kp];
  const aponta = a > tGuerra + 0.55;
  const incl = a < tGuerra ? -6 * sobe : acao(a, tGuerra, -6, 5, { prep: 0.01, dur: 0.06, sobra: 0.6, assenta: 0.5 }) * (1 - ir(a, tGuerra + 0.5, tGuerra + 0.9, 0, 1));
  const [sqx, sqy] = amassa(a, [tGuerra], 0.1, 0.35);
  const r = respira(a, 1, 0.016, 2.6);
  const mExpr = a < tVoce ? "determinado" : a < tGuerra ? "bravo" : aponta ? "determinado" : "bravo";
  const miolo = (
    <Miolo a={a} expr={mExpr} vira={aponta ? 0.35 : a < tVoce ? 0.3 : 0.12} olhar={aponta ? [0.6, -0.8] : a < tVoce ? [0.55, -0.7] : [0.05, 0.1]} pisca={piscar(a, 3)}
      boca={aponta ? tagarela(a, tGuerra + 0.6, CORTE_B, 13) * 0.8 : a >= tGuerra && a < tGuerra + 0.3 ? 0.55 : 0} incl={incl}
      maoE={aponta ? [-66 + ir(a, tGuerra + 0.42, tGuerra + 0.7, 0, 1) * -14, -90 + ir(a, tGuerra + 0.42, tGuerra + 0.7, 0, 1) * 28] : maoE} fechaE={1}
      maoD={maoD} dedoD={aponta} fechaD={aponta ? 0.4 : 0.6} s={[sqx / r, sqy * r]} />
  );
  // TUM-TUM: treme, olha o telão; no soco dá um pulinho e passa a roer as unhas
  const pulo = a > tGuerra + 0.02 && a < tGuerra + 0.32 ? Math.sin(((a - tGuerra - 0.02) / 0.3) * Math.PI) * 46 : 0;
  const susto = a > tGuerra && a < tGuerra + 0.5;
  const unha = a > tGuerra + 0.5;
  const jit = Math.sin(a * 37) * 3;
  const [tsx, tsy] = amassa(a, [tGuerra + 0.32], 0.18, 0.3);
  const tum = (
    <g transform={`translate(0 ${-pulo})`}>
      <TumTum bate={bateDe(aG)} bpm={bpmTum(aG)} a={a} treme={0.5} suor={unha ? 0.7 : 0.35} expr={susto ? "surpresa" : "medo"} pisca={susto ? 0 : piscar(a, 5)}
        olhar={susto ? [-0.6, -0.2] : [-0.5, -0.75]} vira={-0.2}
        maoE={susto ? [-118, -236] : unha ? [-26 + jit, -104] : [-46, -96]} maoD={susto ? [118, -236] : unha ? [24 - jit, -102] : [46, -96]} fechaE={0.85} fechaD={0.85}
        passo={pulo > 5 ? 0.6 : 0} s={[tsx, tsy]} />
    </g>
  );
  const globi = (
    <GlobiEspia a={aG} abaixa={aG > tGuerra && aG < tGuerra + 0.55 ? Math.sin(((aG - tGuerra) / 0.55) * Math.PI) * 0.6 : 0}
      expr={aG > tGuerra && aG < tGuerra + 0.6 ? "surpresa" : "fala"} olhar={aG > 14.6 && aG < tGuerra + 0.6 ? [-1, -0.3] : [0.15, 0.1]}
      boca={tagarela(aG, FALA_GUERRA.de, FALA_GUERRA.ate)} eventos={[tGuerra]} />
  );
  const tela = aG < tGuerra - 0.1 ? undefined : <TelaMapaGuerra a={aG} t0={tGuerra} />;
  const punho: Pt = [POS_SALA.miolo[0] - 66, POS_SALA.miolo[1] - 86];
  const meio = (
    <g>
      <Estrela a={aG} t={tGuerra} x={punho[0]} y={punho[1]} r={78} quadros={3} seed={4} />
      {aG > tGuerra && aG < tGuerra + 0.3 && <Risquinhos x={punho[0]} y={punho[1] - 10} r={40} ang={-90} n={5} />}
      {unha && <Risquinhos x={POS_SALA.tum[0] - 10} y={POS_SALA.tum[1] - 236 + Math.sin(aG * 30) * 3} r={70} ang={-90} n={3} sw={4} />}
    </g>
  );
  return (
    <SalaMontada a={aG} cam={cam} tr={tr} tela={tela} monitores={[<MonitorECG key="e" a={aG} fase={faseTum(aG)} bpm={bpmTum(aG)} />]}
      miolo={miolo} tum={tum} globi={globi} meio={meio} />
  );
};

/* ---------------------------------------------------------------- PLANO B (close do telão + vareta) */
const ALVO_DIR: Pt = [-0.7, 0.714];
const PlanoB: React.FC<{ a: number }> = ({ a }) => {
  const cam = camEntre(a, CORTE_B, CORTE_C, CAM_TELAO, { z: 1.98, x: 968, y: 396 });
  const tr = tremor(a, TEMPOS_AGENDA, 8, 0.3);
  const [mx, my] = camMao(a, 2.5, 4);
  // vareta: ponta passeia pelos alvos e bate nas palavras
  const w = (p: Pt): Pt => [TELA0[0] + p[0], TELA0[1] + p[1]];
  const cal = w(AGENDA.cal), ic = AGENDA.icones.map(w);
  const toque = (c: Pt, rr: number): Pt => [c[0] - rr * 0.68, c[1] + rr * 0.68];
  const chaves: { t: number; p: Pt }[] = [
    { t: CORTE_B - 0.1, p: [cal[0] - 120, cal[1] + 230] },
    { t: tTodo, p: toque(cal, 50) },
    ...TEMPOS_AGENDA.map((t, i) => ({ t, p: toque(ic[i], 66) })),
    { t: tDia2 + 0.55, p: [ic[2][0] + 70, ic[2][1] - 110] },
  ];
  let k = 0;
  while (k + 1 < chaves.length && a >= chaves[k + 1].t) k++;
  let tip: Pt;
  if (k + 1 >= chaves.length) tip = chaves[k].p;
  else {
    const A = chaves[k], B = chaves[k + 1];
    const u = suave(c01((a - (A.t + 0.05)) / Math.max(0.05, B.t - 0.16 - (A.t + 0.05))));
    tip = [lerp(A.p[0], B.p[0], u), lerp(A.p[1], B.p[1], u) - 70 * Math.sin(Math.PI * u)];
  }
  // antecipação (puxa a vareta) → bate → quica
  let off = 0;
  for (const t of [tTodo, ...TEMPOS_AGENDA]) {
    if (a >= t - 0.16 && a < t - 0.04) off = 30 * suave((a - (t - 0.16)) / 0.12);
    else if (a >= t - 0.04 && a < t) off = 30 * (1 - (a - (t - 0.04)) / 0.04);
    else if (a >= t && a < t + 0.25) off = 10 * Math.exp(-10 * (a - t)) * Math.abs(Math.sin((a - t) * 26));
  }
  tip = [tip[0] + ALVO_DIR[0] * off, tip[1] + ALVO_DIR[1] * off];
  const L = 300, hand: Pt = [tip[0] + ALVO_DIR[0] * L, tip[1] + ALVO_DIR[1] * L];
  const ombro: Pt = [hand[0] - 300, hand[1] + 330];
  const ang = (Math.atan2(tip[1] - hand[1], tip[0] - hand[0]) * 180) / Math.PI;
  const vareta = (
    <g>
      <path d={`M${hand[0]} ${hand[1]} L${tip[0]} ${tip[1]}`} stroke={C.linha} strokeWidth={17} strokeLinecap="round" />
      <path d={`M${hand[0]} ${hand[1]} L${tip[0]} ${tip[1]}`} stroke="#b07a45" strokeWidth={8} strokeLinecap="round" />
      <path d={`M${lerp(hand[0], tip[0], 0.1)} ${lerp(hand[1], tip[1], 0.1) - 3} L${lerp(hand[0], tip[0], 0.85)} ${lerp(hand[1], tip[1], 0.85) - 3}`} stroke="#e3b07a" strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={tip[0]} cy={tip[1]} r={11} fill={C.verm} stroke={C.linha} strokeWidth={4} />
      <circle cx={tip[0] - 3} cy={tip[1] - 4} r={3} fill="#fff" />
      <Membro de={ombro} ate={hand} larg={30} cor="#fbfcff" k={0.1} lado={-1} />
      <Mao x={hand[0]} y={hand[1]} ang={ang} r={27} cor={C.miolo} sombra={C.mioloS} lado={1} fecha={0.9} />
    </g>
  );
  const tela = <TelaAgenda a={a} t0={CORTE_B} tTodo={tTodo} tempos={TEMPOS_AGENDA} />;
  return (
    <SalaMontada a={a} cam={cam} tr={[tr[0] + mx, tr[1] + my]} tela={tela} monitores={[<MonitorECG key="e" a={a} fase={faseTum(a)} bpm={bpmTum(a)} />]}
      miolo={<Miolo a={a} expr="determinado" megafone maoD={[86, -66]} megaAng={72} pisca={piscar(a, 3)} />}
      tum={<TumTum bate={bateDe(a)} bpm={bpmTum(a)} a={a} treme={0.5} suor={0.6} expr="medo" maoE={[-26, -104]} maoD={[24, -102]} />}
      frente={vareta} />
  );
};

/* ---------------------------------------------------------------- PLANO C */
const PlanoC: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = congela(aG, [tAlmoco], 4);
  const geral: Cam = { z: 1.2, x: 950, y: 625 };
  let cam: Cam = aG < 20.3 ? camEntre(aG, CORTE_C, 20.3, { ...CAM_GERAL }, geral) : camEntre(aG, 20.3, 21.75, geral, { z: 2.1, x: 960, y: 392 }, (x) => suave(x) * 0.85 + saida(x) * 0.15);
  const grita = aG >= tAlmoco;
  const t1 = tremor(aG, [tAlmoco], 26, 0.7), t2 = tremor(aG, [tVista], 14, 0.5), mm = camMao(aG, grita ? 5 : 1.5, 2);
  const tr: Pt = [t1[0] + t2[0] + mm[0], t1[1] + t2[1] + mm[1]];
  cam = { ...cam, rot: grita ? 0.6 * ruido(aG * 5, 1) : 0 };
  const alerta = c01((aG - tAlmoco) / 0.08);
  // MIOLO: vê o telão, ergue o megafone, puxa o ar, GRITA
  const sobe = ir(a, CORTE_C + 0.02, tAlmoco - 0.08, 0, 1, saida);
  const inspira = a < tAlmoco ? ir(a, tAlmoco - 0.3, tAlmoco - 0.02, 0, 1) : 0;
  const incl = !grita ? -9 * inspira : acao(a, tAlmoco, -9, 7, { prep: 0.01, dur: 0.07, sobra: 0.5, assenta: 0.5 }) + acao(a, tVista, 0, 4, { prep: 0.12, dur: 0.06 });
  const [sqx, sqy] = !grita ? [1 - 0.06 * inspira, 1 + 0.07 * inspira] : amassa(a, [tAlmoco, tVista], 0.12, 0.4);
  const miolo = (
    <Miolo a={aG} expr={grita ? "bravo" : "surpresa"} vira={0.35} olhar={grita ? [0.35, 0] : [0.6, -0.8]} pisca={grita ? 0 : piscar(a, 3)}
      boca={grita ? 0.72 + 0.28 * Math.abs(Math.sin(aG * 9)) : 0.15 * inspira} grito={grita ? 1 : 0} alerta={grita ? 0.3 + 0.2 * Math.sin(aG * 12) : 0}
      megafone megaAng={lerp(72, -10, sobe)} maoD={[lerp(86, 68, sobe), lerp(-66, -150, sobe)]} maoE={grita ? [-70, -54] : [-84, -62]} fechaE={grita ? 1 : 0.5}
      incl={incl} s={[sqx, sqy]} />
  );
  // TUM-TUM: pulo de susto (agacha 1 quadro, sobe esticado, amassa no pouso) → pânico com as mãos no rosto
  const tJ0 = tAlmoco + 0.1, tJ1 = tJ0 + 0.52;
  const noAr = a >= tJ0 && a < tJ1;
  const [, py] = noAr ? arco(a, tJ0, tJ1, [0, 0], [-30, 0], 240, (x) => x) : [0, 0];
  const px = noAr ? -30 * (a - tJ0) / (tJ1 - tJ0) : a >= tJ1 ? -30 : 0;
  const s0: Pt = a >= tAlmoco && a < tJ0 ? [1.12, 0.86] : noAr ? [0.9, 1.12] : (amassa(a, [tJ1], 0.3, 0.45) as Pt);
  const panico = a >= tJ1;
  const tum = (
    <g transform={`translate(${px} ${py})`}>
      <TumTum bate={bateDe(aG)} bpm={bpmTum(aG)} a={aG} treme={panico ? 1 : 0.5} suor={grita ? 1 : 0.5} expr={noAr ? "surpresa" : panico ? "panico" : "medo"} pisca={grita ? 0 : piscar(a, 5)}
        olhar={panico ? [-0.5, -0.6] : noAr ? [0, -0.4] : [-0.5, -0.75]} vira={-0.2} passo={noAr ? 0.8 : 0} sombra={!noAr}
        maoE={noAr ? [-118, -236] : panico ? [-78, -128] : [-26, -104]} maoD={noAr ? [118, -236] : panico ? [78, -128] : [24, -102]} fechaE={0.6} fechaD={0.6} s={s0} />
    </g>
  );
  const pes: Pt = [POS_SALA.tum[0] - 30, POS_SALA.tum[1]];
  // GLÓBI: se esconde no grito e volta a espiar
  const abaixa = aG < tAlmoco + 0.04 ? 0 : aG < 20.75 ? c01((aG - tAlmoco - 0.04) / 0.1) : 1 - ir(aG, 20.75, 21.25, 0, 1, saida) * 0.8;
  const globi = <GlobiEspia a={aG} abaixa={abaixa} expr={abaixa > 0.3 ? "panico" : grita ? "medo" : "surpresa"} olhar={[-0.6, -0.7]} eventos={[tAlmoco, 20.75]} />;
  const boca: Pt = [POS_SALA.miolo[0] + 146, POS_SALA.miolo[1] - 180];
  const perto = c01((aG - CORTE_C) / (22.1 - CORTE_C));
  const abre = aG < tAlmoco ? 0.18 : 0.18 + 0.82 * Math.min(1.15, mola(aG, tAlmoco, 16, 6));
  const tela = <TelaOlhos a={aG} t0={CORTE_C} perto={perto} abre={c01(abre)} tBanner={tAlmoco} treme={grita ? 1.6 : 0.8} />;
  const atras = <LinhasVelocidade a={aG} x={POS_SALA.miolo[0] + 60} y={POS_SALA.miolo[1] - 200} r={300} n={40} op={0.3} de={tAlmoco} ate={tVista + 0.9} />;
  const meio = (
    <g>
      <Estrela a={aG} t={tAlmoco} x={boca[0] + 75} y={boca[1] - 6} r={88} quadros={3} seed={7} cor={C.laranja} />
      <OndasSom a={aG} t={tAlmoco} ate={22.3} x={boca[0] + 30} y={boca[1]} ang={-10} tam={0.8} periodo={0.15} alcance={190} />
      <Estrela a={aG} t={tJ1} x={pes[0]} y={pes[1] - 20} r={60} quadros={3} seed={9} />
      <Poeira a={aG} t={tJ1} x={pes[0]} y={pes[1]} />
      {grita && aG < tJ0 + 0.1 && <Risquinhos x={pes[0]} y={pes[1] - 250} r={60} n={5} />}
    </g>
  );
  return (
    <g>
      <SalaMontada a={aG} cam={cam} tr={tr} tela={tela} alerta={alerta} cor="laranja" monitores={[<MonitorECG key="e" a={aG} fase={faseTum(aG)} bpm={bpmTum(aG)} alerta={alerta} />]}
        miolo={miolo} tum={tum} globi={globi} atras={atras} meio={meio} />
      <Flash a={aG} t={tAlmoco} quadros={2} cor="#fff1d6" op={0.55} />
    </g>
  );
};

export const Cena3: React.FC<{ a: number }> = ({ a }) => {
  const t = Math.min(22.3, Math.max(12.7, a));
  if (t < CORTE_B) return <PlanoA a={t} />;
  if (t < CORTE_C) return <PlanoB a={t} />;
  return <PlanoC a={t} />;
};
