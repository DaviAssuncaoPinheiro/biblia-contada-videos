// EP. 02 · CENA 5 — 3: HORMÔNIOS (40,5–60,1 s). Paga o laço aberto aos 12 s ("a terceira quase ninguém te conta").
//   P1  40,3 → 42,35  CARTA 3 acorrentada no centro (fundo de raios). Treme cada vez mais; em "Três:" o cadeado EXPLODE
//                     (hit-stop 5 q + Estrela + faíscas + tremor + linhas radiais), a corrente cai, a carta pula e vira
//                     "HORMÔNIOS" com brilho; Carimbo "3 · HORMÔNIOS" no alto à direita em "corpo". Em "muda" a câmera
//                     MERGULHA no ícone do disco da carta…
//   P2  42,35 → 49,8  …que vira o DISCO-CALENDÁRIO de verdade (match cut): a câmera sai do close de cima (disco de frente,
//                     girando os dias) e abre na CABINE DE DJ DO CICLO; em "todo" o letreiro TODO MÊS acende piscando e as
//                     luzes da pista estrobam. "Antes": insert do disco freando até a agulha cair na faixa vermelha SEMANA
//                     ANTES em "menstruação" (luz vermelha). ESTRO e PROGE sobem a escadinha atrás da mesa na ponta dos pés e
//                     estalam os dedos em "hormônios". "aumentam": push-in, Estro puxa o fader FOME (antecipação → empurrão →
//                     bate no topo, treme, VU estoura); em "fome…" crash zoom out: GRRRONC! sai da caixa e treme tudo.
//                     "seguram": Proge gira o knob ÁGUA; balões d'água com carinha nascem do cano em 3 levas (3, 5, 8),
//                     a câmera segue os balões até um deles dar de cara no globo (boing). Um balão voa na câmera = transição.
//   P3  49,8 → 53,95  BANHEIRO: o balão estoura (POF) revelando ELA; ela sobe na balança (antecipação, pulo, amassa), o visor
//                     conta até +1,5 kg em "sobe." e pisca vermelho (insert no visor); close: mãos na boca, olho tremendo.
//                     "disso": o visor abre como portinhola e saem balões d'água rindo; Carimbo azul "ÁGUA" em "água,",
//                     "GORDURA" aparece em "não" e é riscada em "gordura."; ela ri aliviada. Chicote pra cima.
//   P4  53,95 → 60,3  de volta à cabine (tilt de cima pra baixo pelos balões): ADIPAS seguranças entram dos dois lados em
//                     marcha; a chefe desce de rapel do teto em "gordura" (pouso com Estrela), fala no ponto de rádio, e em
//                     "fábrica" todas fecham a corrente de abraço em volta da mesa ("gordura essencial"). "De propósito":
//                     close da chefe batendo continência, selo DE FÁBRICA brilha. "Não é defeito": a cabine escurece, a
//                     PLANTA azul desenrola, "DEFEITO" é riscado e em "projeto" o carimbo PROJETO ✓ bate e derruba o DEFEITO.
//   GLÓBI no canto inferior direito o tempo todo, com acessório novo: fones de DJ neon (cabine/carta) e touca de banho
//   com patinho (banheiro).
import React from "react";
import { C, Cam, Camera, Em, Expr, Pt, acao, amassa, arco, balanco, c01, congela, entrada, ir, lerp, mola, piscar, saida, tagarela, tremor } from "../../base";
import { Brilhinho, Carimbo, Estrela, Faiscas, Flash, LinhasVelocidade, RotuloMao, TextoGrosso, largTexto } from "../../fx";
import { CartaNum } from "../../props2";
import { BalancaBanheiro, BalaoAgua, BalaoRonco, Planta, RiscoCaneta } from "../../props2b";
import { AGULHA_ANG, CAB, CabineFundo, MesaSom, TocaDiscos, faderPonto, giraParaDia } from "../../cenarios/cabineCiclo";
import { BANHO, BanheiroFundo } from "../../cenarios/banheiro";
import { Halo } from "../../cenarios/ep02kit";
import { Hormonio } from "../../personagens/hormonios";
import { Adipa, ESPACO_ABRACO, SeloFabrica } from "../../personagens/adipa";
import { Ela } from "../../personagens/ela";
import { ExprH } from "../../personagens/humanos";
import { CENAS, FALAS, palavra } from "../roteiro";
import { BracoSobre, LCDGrande, CeuExtra, ChaoExtra, FundoRaios, GlobiC5, IconeGota, IconeOk, Patinho, Trilha } from "./c5_pecas";

/* ================================================================== TEMPOS (todos ancorados na fala) */
const T = {
  tres: palavra("Três:", 2), // 40,80 cadeado explode
  corpo: palavra("corpo", 4), // 41,52 carimbo
  muda: palavra("muda", 1), // 42,24 mergulho no disco
  todo: palavra("todo", 1), // 43,20 letreiro
  antes: palavra("Antes", 1), // 44,40
  mens: palavra("menstruação,", 1), // 44,89 agulha na faixa vermelha
  horm: palavra("hormônios", 1), // 46,00 estalo
  aum: palavra("aumentam", 1), // 46,62 fader FOME
  fome: palavra("fome…", 1), // 47,31 GRRRONC
  seg: palavra("seguram", 1), // 48,17 knob ÁGUA
  agua1: palavra("água.", 1), // 48,79 2ª leva de balões
  balanca: FALAS[16].de, // 49,80 corte banheiro
  sobe: palavra("sobe.", 1), // 50,43 +1,5 kg
  disso: palavra("disso", 1), // 51,70 visor abre
  agua2: palavra("água,", 2), // 52,19 carimbo ÁGUA
  nao: palavra("não", 4), // 52,69 "GORDURA" aparece
  gord: palavra("gordura.", 1), // 52,90 risco
  gordura2: palavra("gordura", 2), // 55,48 chefe pousa
  fabrica: palavra("fábrica.", 1), // 56,06 corrente de abraço
  prop: palavra("propósito.", 1), // 56,83 continência
  naoDef: palavra("Não", 5), // 58,00 planta + DEFEITO
  defeito: palavra("defeito.", 1), // 58,33 risco
  projeto: palavra("projeto.", 1), // 59,13 carimbo PROJETO
};
const C_CAB = T.muda + 0.11; // 42,35 match cut no disco
const C_BAN = T.balanca; // 49,80
const C_VOLTA = 53.95;

const proj = (cam: Cam, p: Pt): Pt => [960 + (p[0] - (cam.x ?? 960)) * (cam.z ?? 1), 540 + (p[1] - (cam.y ?? 540)) * (cam.z ?? 1)];
const f1 = (n: number) => Math.round(n * 10) / 10;

/* ================================================================== P1 · CARTA 3 */
const SC = 1.25; // escala da carta
const CARTA: Pt = [960, 520];
const ICONE: Pt = [960, 520 - 44 * SC];

const PlanoCarta: React.FC<{ a: number }> = ({ a }) => {
  const tE = T.tres;
  const ac = congela(a, [tE], 5);
  const ex = a < tE ? 0 : Math.max(0.03, c01((ac - tE) / 0.95));
  const vira = ir(ac, 41.05, 41.48, 0, 1);
  const brilha = ir(a, 41.42, 41.56, 0, 1) * (1 - 0.55 * ir(a, 41.75, 42.15, 0, 1));
  const kPre = ir(a, 40.3, tE, 0, 1, entrada);
  const shake = a < tE ? Math.sin(a * 75) * 8 * kPre : 0;
  const rotPre = a < tE ? Math.sin(a * 53) * 3 * kPre : 0;
  const prep = a < tE ? ir(a, tE - 0.2, tE, 0, 1) : 0;
  const pop = a >= tE ? 0.16 * Math.exp(-5 * (ac - tE)) * Math.cos((ac - tE) * 14) : 0;
  const pulo = -70 * Math.sin(Math.PI * c01((ac - 41.0) / 0.55));
  const sxC = 1 + 0.07 * prep + pop, syC = 1 - 0.06 * prep + pop;
  const cy = CARTA[1] + pulo + Math.sin(a * 1.8) * 6 * (1 - ir(a, 42.0, 42.2, 0, 1));
  const cam = Trilha(a, [
    [40.2, { z: 1.0, x: 960, y: 520 }],
    [tE, { z: 1.1, x: 960, y: 520 }],
    [41.0, { z: 1.03, x: 960, y: 520 }, saida],
    [42.02, { z: 1.07, x: 960, y: 520 }],
    [C_CAB, { z: 7.5, x: ICONE[0], y: ICONE[1], rot: -10 }, entrada],
  ]);
  const tr = tremor(a, [tE], 30, 0.6);
  const flash = ir(a, C_CAB - 0.06, C_CAB, 0, 1);
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <FundoRaios a={a} rosa={ir(a, tE, tE + 0.35, 0, 1)} gira={a * 8 + Math.max(0, a - tE) * 26} />
        <LinhasVelocidade a={a} x={960} y={540} r={300} de={tE} ate={tE + 0.5} cor="#ffd6ec" op={0.7} />
        <g transform={`translate(${f1(CARTA[0] + shake)} ${f1(cy)}) rotate(${f1(rotPre)}) scale(${f1(SC * sxC * 1000) / 1000} ${f1(SC * syC * 1000) / 1000})`}>
          <CartaNum num={3} cadeado={1} explode={ex} vira={vira} brilha={brilha} a={a} />
        </g>
        <Faiscas a={a} t={tE} x={CARTA[0]} y={CARTA[1] + 30 * SC} n={26} tam={1.4} abre={360} vel={1.1} />
        <Estrela a={a} t={tE} x={CARTA[0]} y={CARTA[1] + 30 * SC} r={330} cor="#ff7fbe" />
        <Brilhinho a={a} t={41.46} x={CARTA[0] + 120} y={CARTA[1] - 200} tam={1.3} />
      </Camera>
      <Flash a={a} t={tE} quadros={2} op={0.5} />
      <Carimbo a={a} t={T.corpo} texto="3 · HORMÔNIOS" x={1470} y={190} cor="#ff4fa3" rot={-7} tam={1.05} sai={42.0} />
      {flash > 0 && <rect width={1920} height={1080} fill="#1a0c22" opacity={flash * 0.9} />}
    </g>
  );
};

/* ================================================================== CABINE — peças comuns */
const S_DJ = 1.3;
const ESTRO_X = 700, PROGE_X = CAB.proge.x, DJ_Y = 800;

/** giro do disco: dias passando rápido desde o corte, freando até o dia 24 (semana antes) em "menstruação" */
const giraDisco = (a: number) => {
  const G = giraParaDia(24);
  if (a < T.mens) { const u = c01((a - C_CAB) / (T.mens - C_CAB)); return G + 900 * (1 - u) * (1 - u); }
  const s = a - T.mens;
  return G - 7 * s + 8 * Math.exp(-5 * s) * Math.sin(s * 22);
};

/** balões d'água da cabine: nascem no cano em 3 levas (3 → 5 → 8) e flutuam pela pista */
type Bal = { t: number; alvo: Pt; s: number; expr: Expr; seed: number; globo?: boolean };
const B1 = T.seg + 0.25, B2 = T.agua1, B3 = T.agua1 + 0.32;
const BALOES: Bal[] = [
  { t: B1, alvo: [560, 236], s: 0.9, expr: "ri", seed: 3, globo: true },
  { t: B1 + 0.1, alvo: [1230, 300], s: 0.95, expr: "ri", seed: 1 },
  { t: B1 + 0.2, alvo: [980, 420], s: 0.85, expr: "feliz", seed: 2 },
  { t: B2, alvo: [1390, 200], s: 0.8, expr: "maroto", seed: 4 },
  { t: B2 + 0.1, alvo: [760, 470], s: 0.9, expr: "ri", seed: 5 },
  { t: B3, alvo: [1120, 170], s: 0.75, expr: "feliz", seed: 6 },
  { t: B3 + 0.09, alvo: [330, 420], s: 0.85, expr: "ri", seed: 7 },
  { t: B3 + 0.18, alvo: [880, 250], s: 0.8, expr: "maroto", seed: 8 },
];
const BAL_VOO = 1.15;
const posBalao = (b: Bal, a: number): { p: Pt; en: number; fl: number; sq: number } | null => {
  const s = a - b.t;
  if (s < 0) return null;
  const [sx, sy] = CAB.cano.saida;
  const R = 70 * b.s;
  const en = c01(s / 0.3);
  const preso: Pt = [sx - 28 - R * (0.1 + 0.9 * en), sy + 6];
  if (s < 0.3) return { p: preso, en: 0.12 + 0.88 * saida(en), fl: 0, sq: 1 };
  const q = s - 0.3;
  if (b.globo) {
    const tB = 0.72; // bate no globo
    if (q < tB) { const [x, y] = arco(a, b.t + 0.3, b.t + 0.3 + tB, preso, b.alvo, 120, (x) => saida(x) * 0.6 + x * 0.4); return { p: [x, y], en: 1, fl: 0.4, sq: 1 }; }
    const r = q - tB;
    const sq = 1 - 0.28 * Math.exp(-6 * r) * Math.cos(r * 20);
    if (r < 0.7) { const [x, y] = arco(a, b.t + 0.3 + tB, b.t + 0.3 + tB + 0.7, b.alvo, [720, 330], 60, saida); return { p: [x, y], en: 1, fl: 0.6, sq }; }
    return { p: [720 + Math.sin(a * 0.7 + 1) * 30, 330 + Math.sin(a * 0.9) * 14], en: 1, fl: 1, sq };
  }
  if (q < BAL_VOO) { const [x, y] = arco(a, b.t + 0.3, b.t + 0.3 + BAL_VOO, preso, b.alvo, 110, (x) => saida(x) * 0.7 + x * 0.3); return { p: [x, y], en: 1, fl: c01(q / BAL_VOO), sq: 1 }; }
  return { p: [b.alvo[0] + Math.sin(a * 0.6 + b.seed) * 30, b.alvo[1] + Math.sin(a * 0.8 + b.seed * 2) * 12], en: 1, fl: 1, sq: 1 };
};
const tBatidaGlobo = (BALOES.find((b) => b.globo)!.t) + 0.3 + 0.72;

const BaloesCabine: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {BALOES.map((b, i) => {
      const st = posBalao(b, a);
      if (!st) return null;
      const pop = mola(a, b.t, 16, 7);
      return (
        <Em key={i} x={st.p[0]} y={st.p[1]} s={b.s * (0.6 + 0.4 * pop)}>
          <g transform={`scale(${f1((2 - st.sq) * 100) / 100} ${f1(st.sq * 100) / 100})`}>
            <BalaoAgua enche={st.en} flutua={st.fl} a={a} expr={b.globo && a > tBatidaGlobo && a < tBatidaGlobo + 0.6 ? "tonto" : b.expr} pisca={piscar(a, 40 + i)} seed={b.seed}
              boca={b.expr === "ri" ? 0 : 0.3 * Math.abs(Math.sin(a * 9 + i))} olhar={[-0.6, -0.2]} />
          </g>
        </Em>
      );
    })}
  </g>
);

/** degraus da escadinha atrás da mesa: 300 (escondida) → 0 em 3 pulinhos */
const subida = (a: number, t0: number) => {
  if (a < t0) return 300;
  for (let k = 0; k < 3; k++) {
    const t = t0 + k * 0.17;
    if (a < t + 0.17) { const p = (a - t) / 0.17; return 300 - 100 * k - 100 * p - 45 * Math.sin(Math.PI * p); }
  }
  return 0;
};
const degraus = (t0: number) => [t0 + 0.17, t0 + 0.34, t0 + 0.51];

/* ================================================================== P2 · CABINE (42,35 → 49,8) */
const PlanoCabineA: React.FC<{ a: number }> = ({ a }) => {
  const cam = Trilha(a, [
    [C_CAB, { z: 3.4, x: CAB.toca.x, y: CAB.toca.y, rot: -10 }],
    [43.15, { z: 1.0, x: 960, y: 560, rot: 0 }, saida],
    [44.3, { z: 1.06, x: 960, y: 520 }],
    [44.6, { z: 2.2, x: 590, y: 850, rot: 4 }, (x) => saida(x)],
    [45.25, { z: 2.35, x: 575, y: 850, rot: 2 }],
    [45.42, { z: 1.3, x: 960, y: 610, rot: 0 }, saida],
    [46.32, { z: 1.38, x: 940, y: 620 }],
    [46.58, { z: 1.78, x: 800, y: 645 }, saida],
    [47.17, { z: 1.9, x: 810, y: 650 }],
    [47.36, { z: 1.0, x: 960, y: 540 }, saida],
    [47.86, { z: 1.03, x: 980, y: 540 }],
    [48.15, { z: 1.3, x: 1250, y: 565 }, saida],
    [48.72, { z: 1.24, x: 1230, y: 540 }],
    [49.5, { z: 1.08, x: 840, y: 440 }],
    [49.8, { z: 1.1, x: 820, y: 430 }],
  ]);
  const tr = tremor(a, [T.fome + 0.1], 22, 0.9);
  const tr2 = tremor(a, [T.aum + 0.13, tBatidaGlobo], 9, 0.3);
  // disco
  const incl = a < 44.4 ? ir(a, C_CAB, 43.35, 1, 0.55, saida) : a < 45.3 ? ir(a, 44.4, 44.62, 0.55, 0.85) : ir(a, 45.3, 45.45, 0.85, 0.55);
  const gira = giraDisco(a);
  // fader FOME e knob ÁGUA
  const vF = acao(a, T.aum, 0.35, 1, { prep: 0.28, dur: 0.13, recuo: 0.3, sobra: 0.15, assenta: 0.5 });
  const bateu = a > T.aum + 0.13;
  const jit = bateu ? Math.exp(-3 * (a - T.aum - 0.13)) * Math.sin(a * 90) * 4 : 0;
  const vK = acao(a, T.seg, 0.2, 1, { prep: 0.22, dur: 0.18, recuo: 0.2, sobra: 0.06, assenta: 0.4 });
  // DJs
  const eY = DJ_Y + subida(a, 45.32), pY = DJ_Y + subida(a, 45.41);
  const eAm = amassa(a, degraus(45.32), 0.16), pAm = amassa(a, degraus(45.41), 0.16);
  const subindo = (y: number) => y > DJ_Y + 1;
  const estala = a >= 45.62 && a < 46.3 ? (a - 45.62) / 0.6 : undefined;
  // ESTRO: mão no fader 46,25 → 47,9
  const naoFader = ir(a, 46.2, 46.36, 0, 1) * (1 - ir(a, 47.85, 48.0, 0, 1));
  const fp = faderPonto("fome", c01(vF));
  const maoF: Pt = [fp[0] + jit, fp[1] - 6];
  const ombroE: Pt = [ESTRO_X + 28 * S_DJ, eY - 80 * S_DJ];
  const maoEstro: Pt = [lerp(ombroE[0] + 40, maoF[0], naoFader), lerp(ombroE[1] + 50, maoF[1], naoFader)];
  const exprE: Expr = a < T.aum - 0.3 ? "maroto" : a < T.aum + 0.5 ? "determinado" : "ri";
  // PROGE: mão no knob 47,85 → 48,95
  const noKnob = ir(a, 47.8, 47.98, 0, 1) * (1 - ir(a, 48.9, 49.05, 0, 1));
  const gK = ((-135 + 270 * c01(vK) - 90) * Math.PI) / 180;
  const maoK: Pt = [CAB.knob.x + Math.cos(gK) * 24, CAB.knob.y + Math.sin(gK) * 24 * 0.55 - 8];
  const ombroP: Pt = [PROGE_X + 28 * S_DJ, pY - 80 * S_DJ];
  const maoProge: Pt = [lerp(ombroP[0] + 40, maoK[0], noKnob), lerp(ombroP[1] + 50, maoK[1], noKnob)];
  const exprP: Expr = a > T.fome && a < T.fome + 0.7 ? "ri" : a > T.seg - 0.25 && a < T.seg + 0.5 ? "determinado" : "maroto";
  const dancaE = a > 48.0, dancaP = a > 49.05;
  // luzes
  const strobe = a >= T.todo && a < T.todo + 0.75;
  const piscaLetreiro = a >= T.todo + 0.15 && a < T.todo + 0.75 && Math.floor((a - T.todo) * 6) % 2 === 1;
  const corStrobe = ["#ff5ab8", "#5ae0ff", "#ffe25a", "#a06aff"][Math.floor(a * 4) % 4];
  const verm = a >= T.mens ? Math.exp(-0.9 * (a - T.mens)) * (0.6 + 0.4 * Math.abs(Math.sin(a * 6))) : 0;
  const R = CAB.toca.r * 0.9;
  const agulha: Pt = [CAB.toca.x + Math.cos((AGULHA_ANG * Math.PI) / 180) * R * 0.86, CAB.toca.y + Math.sin((AGULHA_ANG * Math.PI) / 180) * R * 0.86 * incl];
  const batida = 1 + (strobe ? 0.8 : 0) + 1.5 * Math.exp(-3 * Math.max(0, a - T.fome)) * (a > T.fome ? 1 : 0);
  // balão que voa na câmera (transição)
  const wipe = ir(a, 49.56, C_BAN, 0, 1, entrada);
  const [ax, ay] = proj(cam, agulha);
  return (
    <g>
      <Camera cam={cam} tremor={[tr[0] + tr2[0], tr[1] + tr2[1]]}>
        <CeuExtra />
        <CabineFundo a={a} letreiro={a < T.todo ? 0.1 : piscaLetreiro ? 0.25 : 1} batida={batida} />
        <BaloesCabine a={a} />
        <Estrela a={a} t={tBatidaGlobo} x={CAB.globo.x + 60} y={CAB.globo.y + 50} r={110} cor="#7fd8f5" />
        {/* DJs atrás da mesa */}
        <Em x={ESTRO_X + (naoFader > 0 ? 10 * naoFader : 0)} y={eY}>
          <g transform={`scale(${eAm[0]} ${eAm[1]})`}>
            <Hormonio tipo="estro" fones="pescoco" a={a} s={[S_DJ, S_DJ]} ponta={subindo(eY)} danca={dancaE} estala={dancaE || naoFader > 0.05 ? undefined : estala}
              expr={dancaE ? undefined : exprE} vira={0.3} olhar={naoFader > 0.3 ? [0.7, 0.6] : [0.6, -0.1]}
              maoD={naoFader > 0.01 && !dancaE ? [(maoEstro[0] - ESTRO_X) / S_DJ, (maoEstro[1] - eY) / S_DJ] : undefined} />
          </g>
        </Em>
        <Em x={PROGE_X} y={pY}>
          <g transform={`scale(${pAm[0]} ${pAm[1]})`}>
            <Hormonio tipo="proge" fones="pescoco" a={a + 0.4} s={[S_DJ, S_DJ]} ponta={subindo(pY)} danca={dancaP} estala={dancaP || noKnob > 0.05 ? undefined : estala}
              expr={dancaP ? undefined : exprP} vira={noKnob > 0.3 ? 0.2 : -0.35} olhar={noKnob > 0.3 ? [0.4, 0.8] : a > 46.3 && a < 47.8 ? [-0.9, 0.2] : [-0.5, -0.1]}
              maoD={noKnob > 0.01 && !dancaP ? [(maoProge[0] - PROGE_X) / S_DJ, (maoProge[1] - pY) / S_DJ] : undefined} />
          </g>
        </Em>
        <g transform={`translate(${f1(jit * 0.4)} 0)`}>
          <MesaSom a={a} fome={c01(vF)} agua={0.35 + 0.5 * c01(vK - 0.2)} energia={0.55 + 0.1 * Math.sin(a * 2)} knob={vK} toca={false} />
        </g>
        <g transform={`translate(${CAB.toca.x} ${CAB.toca.y})`}><TocaDiscos a={a} gira={gira} inclina={incl} s={0.9} /></g>
        {verm > 0.01 && <Halo x={agulha[0]} y={agulha[1]} r={90} cor="#ff3b5c" op={verm} />}
        {/* braços por cima da mesa */}
        {naoFader > 0.01 && !dancaE && <BracoSobre tipo="estro" de={ombroE} ate={maoEstro} fecha={0.9} ang={-70} />}
        {noKnob > 0.01 && !dancaP && <BracoSobre tipo="proge" de={ombroP} ate={maoProge} fecha={0.75} ang={90 + ((gK * 180) / Math.PI + 90) * 0.35} lado={1} />}
        {/* batida do fader no topo */}
        <Estrela a={a} t={T.aum + 0.13} x={faderPonto("fome", 1)[0]} y={faderPonto("fome", 1)[1] - 24} r={70} cor="#ff7a5c" />
        <Faiscas a={a} t={T.aum + 0.13} x={faderPonto("fome", 1)[0]} y={faderPonto("fome", 1)[1] - 20} n={10} tam={0.5} />
        {/* GRRRONC da caixa da esquerda */}
        <g transform="translate(10 666)"><BalaoRonco a={a} t={T.fome} tam={1.25} /></g>
      </Camera>
      {strobe && <rect width={1920} height={1080} fill={corStrobe} opacity={0.12} />}
      {verm > 0.01 && <rect width={1920} height={1080} fill="#ff2a4a" opacity={0.13 * verm} />}
      <LinhasVelocidade a={a} de={47.18} ate={47.5} r={360} cor="#ffd6ec" op={0.55} />
      <RotuloMao a={a} t={T.mens - 0.2} texto="semana antes!" x={1330} y={200} alvo={[ax + 30, ay - 40]} cor="#ffb3c4" tam={70} sai={45.3} />
      {wipe > 0 && (
        <g transform={`translate(${f1(lerp(1250, 960, wipe))} ${f1(lerp(380, 560, wipe))}) scale(${f1((0.9 + 15 * wipe * wipe) * 100) / 100})`}>
          <BalaoAgua enche={1} flutua={0} a={a} expr="ri" seed={9} />
        </g>
      )}
    </g>
  );
};

/* ================================================================== P3 · BANHEIRO (49,8 → 53,95) */
const T_PULO = 49.99, T_POUSO = 50.21;
const S_BAL = 1.3;
const VISOR: Pt = [BANHO.balanca.x, BANHO.balanca.y - 73 * S_BAL];
const ELA_PE: Pt = [BANHO.balanca.x, BANHO.balanca.y - 40 * S_BAL];
type Bal2 = { t: number; alvo: Pt; s: number; seed: number };
const BALOES_B: Bal2[] = [
  { t: T.disso + 0.18, alvo: [1250, 610], s: 0.9, seed: 11 },
  { t: T.disso + 0.30, alvo: [1330, 450], s: 0.8, seed: 12 },
  { t: T.disso + 0.42, alvo: [1190, 380], s: 0.85, seed: 13 },
  { t: T.disso + 0.54, alvo: [760, 345], s: 0.75, seed: 14 },
  { t: T.disso + 0.66, alvo: [990, 250], s: 0.9, seed: 15 },
];

const PlanoBanheiro: React.FC<{ a: number }> = ({ a }) => {
  const cam = Trilha(a, [
    [C_BAN, { z: 1.12, x: 900, y: 760 }],
    [T.sobe - 0.02, { z: 1.18, x: 930, y: 760 }],
    [T.sobe + 0.1, { z: 3.0, x: VISOR[0], y: VISOR[1] - 10, rot: -3 }, saida],
    [50.92, { z: 3.15, x: VISOR[0], y: VISOR[1] - 10, rot: -1 }],
    [51.04, { z: 1.55, x: 960, y: 565 }, saida],
    [T.disso - 0.05, { z: 1.62, x: 960, y: 560 }],
    [T.disso + 0.2, { z: 1.1, x: 960, y: 705 }, saida],
    [53.68, { z: 1.16, x: 960, y: 690 }],
    [C_VOLTA, { z: 1.16, x: 960, y: 180 }, entrada],
  ]);
  const tr = tremor(a, [T_POUSO, T.sobe + 0.1], 10, 0.3);
  // ELA
  let pos: Pt = [720, 992];
  if (a >= T_PULO && a < T_POUSO) { const [x, y] = arco(a, T_PULO, T_POUSO, [720, 992], ELA_PE, 90); pos = [x, y]; }
  else if (a >= T_POUSO) pos = ELA_PE;
  const agacha = a < T_PULO ? ir(a, 49.84, T_PULO, 0, 0.45) : a < T_POUSO ? 0 : 0.4 * Math.exp(-9 * (a - T_POUSO));
  const sq = amassa(a, [T_POUSO], 0.12);
  const noAr = a >= T_PULO && a < T_POUSO;
  const boca = ir(a, 50.72, 50.92, 0, 1) * (1 - ir(a, 51.78, 51.98, 0, 1));
  const exprEla: ExprH = a < T.sobe ? (a < T_POUSO ? "semgraca" : "neutro") : a < T.sobe + 0.12 ? "surpresa" : a < T.disso + 0.05 ? "medo" : a < T.agua2 ? "surpresa" : a < T.nao ? "feliz" : "ri";
  const maoD: Pt = boca > 0 ? [lerp(72, 10, boca), lerp(-98, -220, boca)] : a > 53.0 ? [lerp(72, 118, ir(a, 53.0, 53.2, 0, 1)), lerp(-98, -300, ir(a, 53.0, 53.2, 0, 1))] : [72, -98];
  const maoE: Pt = boca > 0 ? [lerp(-72, -22, boca), lerp(-98, -208, boca)] : [-72, -98];
  // balança
  const kg = ir(a, T_POUSO, T.sobe, 0, 1.5, (x) => x);
  const texto = a < T_POUSO ? "0,0 kg" : "+" + kg.toFixed(1).replace(".", ",") + " kg";
  const abre = ir(a, T.disso, T.disso + 0.25, 0, 1, saida);
  // pof de entrada (o balão da transição estoura)
  const pof = ir(a, C_BAN, C_BAN + 0.42, 0, 1, (x) => x);
  const gordOn = mola(a, T.nao, 14, 7);
  const sai = 1 - ir(a, 53.6, 53.8, 0, 1);
  const wG = largTexto("GORDURA", "lon") * 100;
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <rect x={-600} y={1200} width={3200} height={600} fill="#eef2f8" />
        <BanheiroFundo a={a} />
        <g transform={`translate(${BANHO.balanca.x} ${BANHO.balanca.y}) scale(${S_BAL})`}>
          <BalancaBanheiro texto={texto} pisca={a >= T.sobe && a < T.disso ? 1 : 0} abre={abre} a={a} />
        </g>
        {abre > 0.1 && a < 52.8 && <Halo x={VISOR[0]} y={VISOR[1] - 30} r={110} cor="#7fd0ff" op={0.7 * abre * (1 - ir(a, 52.4, 52.8, 0, 1))} />}
        <Em x={pos[0]} y={pos[1]} s={BANHO.ela.s}>
          <g transform={`scale(${sq[0]} ${sq[1]})`}>
            <Ela a={a} expr={exprEla} vira={a < T_POUSO ? 0.45 : a > T.nao ? -0.15 : 0} olhar={a < T_POUSO ? [0.7, 0.8] : a < T.sobe + 0.3 ? [0, 1] : a < T.disso ? [0, 0] : a < T.agua2 ? [0, 1] : [0.3, -0.6]}
              pisca={piscar(a, 21)} agacha={agacha} passo={noAr ? 0.6 : 0} maoD={maoD} maoE={maoE} fechaD={boca > 0.5 ? 0.2 : 0.5} fechaE={boca > 0.5 ? 0.2 : 0.5}
              olhoTreme={a > 50.95 && a < T.disso ? 0.8 : 0} suor={a > T.sobe && a < T.agua2 ? 0.8 : 0} rabo={balanco(a, [T_PULO, T_POUSO, T.sobe, T.disso], 12)} />
          </g>
        </Em>
        {/* balões que saem do visor */}
        {BALOES_B.map((b, i) => {
          const s = a - b.t;
          if (s < 0) return null;
          const voo = 0.75;
          let p: Pt;
          if (s < voo) { const [x, y] = arco(a, b.t, b.t + voo, VISOR, b.alvo, 140, saida); p = [x, y]; }
          else p = [b.alvo[0] + Math.sin(a * 0.8 + i) * 22, b.alvo[1] + Math.sin(a * 1.1 + i * 2) * 14];
          return (
            <Em key={i} x={p[0]} y={p[1]} s={b.s * (0.3 + 0.7 * saida(c01(s / 0.5)))}>
              <BalaoAgua enche={0.3 + 0.7 * c01(s / 0.45)} flutua={c01((s - voo) / 0.3)} a={a} expr="ri" seed={b.seed} pisca={piscar(a, 60 + i)} olhar={[0, -0.3]} />
            </Em>
          );
        })}
      </Camera>
      {/* POF de entrada */}
      {pof < 1 && <g transform="translate(960 520) scale(3.6)"><BalaoAgua enche={1} estoura={0.08 + 0.92 * pof} a={a} seed={9} /></g>}
      {a >= T.sobe && a < T.disso + 0.25 && (() => {
        const m = mola(a, T.sobe, 13, 6.5), mv = ir(a, 50.95, 51.12, 0, 1), fora = 1 - ir(a, T.disso, T.disso + 0.22, 0, 1, entrada);
        return <g transform={`translate(${f1(lerp(960, 1520, mv))} ${f1(lerp(300, 215, mv))}) scale(${f1(m * lerp(1, 0.6, mv) * fora * 100) / 100}) rotate(${f1(lerp(-3, 4, mv))})`}><LCDGrande texto="+1,5 kg" a={a} /></g>;
      })()}
      <Carimbo a={a} t={T.agua2} texto="ÁGUA" x={430} y={300} cor="#2a8ae0" rot={-9} tam={1.55} icone={<IconeGota />} sai={53.62} />
      {a >= T.nao && (
        <g transform={`translate(430 545) scale(${f1(gordOn * sai * 100) / 100}) rotate(-4)`} opacity={sai}>
          <TextoGrosso tam={100} cor="#ffd75e">GORDURA</TextoGrosso>
          <g transform="translate(0 -34)"><RiscoCaneta prog={ir(a, T.gord, T.gord + 0.45, 0, 1, (x) => x)} w={wG + 20} sw={16} /></g>
        </g>
      )}
      <LinhasVelocidade a={a} tipo="paralelas" ang={90} de={53.72} ate={54.4} cor="#ffffff" op={0.6} vel={3600} />
    </g>
  );
};

/* ================================================================== P4 · CABINE + ADIPAS + PLANTA (53,95 → 60,3) */
const AD_Y = 1050;
const ADIPAS = [0, 1, 2, 3, 4].map((i) => {
  const x = 960 + (i - 2) * ESPACO_ABRACO;
  const dir = i < 2 ? 1 : -1;
  const chega = [55.24, 55.06, T.gordura2, 55.06, 55.24][i];
  const x0 = dir > 0 ? -280 : 2200;
  const ini = chega - Math.abs(x - x0) / 1050;
  return { i, x, dir, chega, x0, ini };
});
const T_RAPEL = 55.1;

const PlanoCabineB: React.FC<{ a: number }> = ({ a }) => {
  const cam = Trilha(a, [
    [C_VOLTA, { z: 1.0, x: 960, y: 220 }],
    [54.55, { z: 0.92, x: 960, y: 760 }, saida],
    [55.9, { z: 0.95, x: 960, y: 765 }],
    [T.prop - 0.3, { z: 0.97, x: 960, y: 770 }],
    [T.prop - 0.02, { z: 2.25, x: 975, y: 905 }, saida],
    [57.92, { z: 2.38, x: 975, y: 905 }],
    [58.45, { z: 1.55, x: 960, y: 760 }, saida],
    [60.4, { z: 1.62, x: 960, y: 760 }],
  ]);
  const tr = tremor(a, [T.gordura2], 20, 0.45);
  const tr2 = tremor(a, [T.fabrica, T.projeto], 8, 0.3);
  const gira = giraParaDia(25.5) - (a - C_VOLTA) * 5;
  // chefe de rapel
  const yChefe = a < T_RAPEL ? -600 : a < T.gordura2 ? lerp(-420, AD_Y, entrada(c01((a - T_RAPEL) / (T.gordura2 - T_RAPEL)))) : AD_Y;
  const naCorda = a < T.gordura2;
  const cordaY = naCorda ? yChefe - 270 : ir(a, T.gordura2 + 0.15, T.gordura2 + 0.5, AD_Y - 270, -700, entrada);
  const djDanca = a > T.fabrica + 0.1;
  const plano = ir(a, T.naoDef - 0.08, T.naoDef + 0.3, 0, 1);
  const kRot = proj(cam, [ADIPAS[4].x, AD_Y - 165]);
  return (
    <g>
      <Camera cam={cam} tremor={[tr[0] + tr2[0], tr[1] + tr2[1]]}>
        <CeuExtra />
        <CabineFundo a={a} letreiro={1} batida={1} />
        <ChaoExtra a={a} />
        <BaloesCabine a={a} />
        {/* DJs reagindo */}
        <Em x={ESTRO_X} y={DJ_Y}>
          <Hormonio tipo="estro" fones="cabeca" a={a} s={[S_DJ, S_DJ]} danca={djDanca} expr={djDanca ? undefined : a < T.gordura2 ? "surpresa" : "feliz"} vira={0.2} olhar={[0.3, 0.9]} />
        </Em>
        <Em x={PROGE_X} y={DJ_Y}>
          <Hormonio tipo="proge" fones="cabeca" a={a + 0.5} s={[S_DJ, S_DJ]} danca={djDanca} expr={djDanca ? undefined : a < T.gordura2 ? "surpresa" : "feliz"} vira={-0.2} olhar={[-0.3, 0.9]} />
        </Em>
        <MesaSom a={a} fome={0.55} agua={0.6} energia={0.6 + 0.1 * Math.sin(a * 2)} knob={0.7} toca={false} />
        <g transform={`translate(${CAB.toca.x} ${CAB.toca.y})`}><TocaDiscos a={a} gira={gira} inclina={0.55} s={0.9} /></g>
        {/* corda do rapel */}
        {a >= T_RAPEL && cordaY > -690 && (
          <g>
            <path d={`M960 -900 L${960 + Math.sin(a * 9) * 4} ${f1(cordaY)}`} stroke={C.linha} strokeWidth={12} strokeLinecap="round" />
            <path d={`M960 -900 L${960 + Math.sin(a * 9) * 4} ${f1(cordaY)}`} stroke="#ffc93c" strokeWidth={5} strokeLinecap="round" strokeDasharray="14 10" />
          </g>
        )}
        {/* ADIPAS (da esquerda pra direita: o braço direito de cada uma some atrás da vizinha) */}
        {ADIPAS.map((d) => {
          const chefe = d.i === 2;
          let x = d.x, y = AD_Y, passo = 0, vira = 0, bob = 0;
          if (chefe) y = yChefe;
          else if (a < d.chega) {
            const p = c01((a - d.ini) / (d.chega - d.ini));
            x = lerp(d.x0, d.x, 1 - Math.pow(1 - p, 1.4));
            const ph = (a - d.ini) * Math.PI * 2 * 2.6;
            passo = Math.sin(ph) * 0.9;
            bob = -Math.abs(Math.sin(ph)) * 14;
            vira = d.dir * 0.55;
          } else vira = d.dir * 0.55 * (1 - ir(a, d.chega, d.chega + 0.25, 0, 1));
          if (!chefe && a < d.ini) return null;
          const abr = ir(a, 55.78 + Math.abs(d.i - 2) * 0.06, T.fabrica, 0, 1);
          const aperta = a >= T.fabrica ? 0.7 * Math.exp(-5 * (a - T.fabrica)) * Math.abs(Math.cos((a - T.fabrica) * 12)) : 0;
          const sq = amassa(a, [chefe ? T.gordura2 : d.chega], chefe ? 0.3 : 0.12);
          const cont = chefe ? c01(acao(a, T.prop, 0, 1, { prep: 0.18, dur: 0.12, recuo: 0.1, sobra: 0.12, assenta: 0.4 })) : 0;
          const radio = chefe && a > 55.62 && a < 55.98;
          const expr: Expr = chefe && naCorda ? "determinado" : radio ? "fala" : a < T.fabrica - 0.1 ? "determinado" : cont > 0.5 ? "determinado" : "ri";
          return (
            <Em key={d.i} x={x} y={y + bob}>
              <g transform={`scale(${sq[0]} ${sq[1]})`}>
                <Adipa a={a + d.i * 0.37} seed={chefe ? 0 : d.i + 1} oculos passo={passo} vira={vira} expr={expr} pisca={piscar(a, 70 + d.i)}
                  abraco={naCorda || radio ? 0 : abr} aperta={aperta} continencia={cont}
                  boca={radio ? tagarela(a, 55.66, 55.96) : 0}
                  maoE={chefe && naCorda ? [-22, -262] : undefined} maoD={chefe && naCorda ? [24, -282] : radio ? [88, -158] : undefined}
                  fechaE={chefe && naCorda ? 1 : undefined} fechaD={chefe && naCorda ? 1 : undefined} olhar={chefe && cont > 0.3 ? [0, 0] : [0, 0.2]} />
                {chefe && a > T.prop && (
                  <g transform="translate(30 -90)">
                    <SeloFabrica brilho={ir(a, T.prop + 0.08, T.prop + 0.22, 0, 1) * (1 - 0.6 * ir(a, 57.4, 57.9, 0, 1))} />
                  </g>
                )}
              </g>
            </Em>
          );
        })}
        <Estrela a={a} t={T.gordura2} x={960} y={AD_Y - 10} r={180} />
        <Brilhinho a={a} t={T.prop + 0.1} x={990} y={AD_Y - 90} tam={0.9} />
      </Camera>
      <RotuloMao a={a} t={T.fabrica + 0.08} texto="gordura essencial" x={1520} y={250} alvo={[kRot[0] + 10, kRot[1] - 60]} cor="#ffe07f" tam={64} sai={T.prop - 0.5} />
      {plano > 0 && <PlanoProjeto a={a} k={plano} />}
    </g>
  );
};

/** "Não é defeito. É projeto.": cabine escurece, a planta desenrola, DEFEITO riscado, carimbo PROJETO ✓ derruba o DEFEITO */
const PlanoProjeto: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  const desce = mola(a, T.naoDef - 0.08, 13, 7);
  const abre = ir(a, T.naoDef + 0.05, T.naoDef + 0.6, 0, 1);
  const defOn = mola(a, T.naoDef + 0.02, 14, 7);
  const cai = Math.max(0, a - T.projeto - 0.04);
  const wD = largTexto("DEFEITO", "lon") * 118;
  return (
    <g>
      <rect width={1920} height={1080} fill="#0b1630" opacity={0.6 * k} />
      <g transform={`translate(700 ${f1(lerp(-140, 40, desce))})`}>
        <Planta abre={abre} pontos={ir(a, T.defeito + 0.15, T.projeto + 0.1, 0, 1, (x) => x)} a={a} />
      </g>
      {a >= T.naoDef && cai < 1.2 && (
        <g transform={`translate(${f1(1390 + cai * 1100)} ${f1(300 - 700 * cai + 1900 * cai * cai)}) rotate(${f1(-5 + cai * 420)}) scale(${f1(defOn * (1 - 0.3 * c01(cai * 2)) * 100) / 100})`}>
          <TextoGrosso tam={118} cor="#ff6b6b">DEFEITO</TextoGrosso>
          <g transform="translate(0 -40)"><RiscoCaneta prog={ir(a, T.defeito, T.defeito + 0.42, 0, 1, (x) => x)} w={wD + 20} sw={18} /></g>
        </g>
      )}
      <Carimbo a={a} t={T.projeto} texto="PROJETO" x={1390} y={500} cor="#3ddc84" rot={-9} tam={1.55} icone={<IconeOk />} />
      <Brilhinho a={a} t={T.projeto + 0.15} x={1600} y={400} tam={1.1} />
    </g>
  );
};

/* ================================================================== GLÓBI no canto (acessório novo) */
const GlobiCanto: React.FC<{ a: number }> = ({ a }) => {
  const banho = a >= C_BAN && a < C_VOLTA;
  let expr: Expr = "feliz", maoE: Pt = [-128, -120], maoD: Pt = [128, -120], olhar: Pt = [-0.7, -0.3], agacha = 0, incl = 0, dy = 0, dx = 0, boca = 0;
  let dedoE = false, fechaD = 0.5;
  const pula = (t: number, h = 60, d = 0.42) => (a >= t && a < t + d ? -h * Math.sin((Math.PI * (a - t)) / d) : 0);
  if (a < T.tres) { expr = "medo"; maoE = [-112, -205]; maoD = [112, -205]; agacha = 0.35; dx = Math.sin(a * 60) * 2.5; olhar = [-0.8, -0.3]; }
  else if (a < 41.45) { expr = "surpresa"; maoE = [-150, -285]; maoD = [150, -285]; dy = pula(T.tres, 70); }
  else if (a < C_CAB) { expr = "ri"; maoE = [-175, -250]; dedoE = true; maoD = [140, -280]; }
  else if (a < T.mens) {
    const ph = a * Math.PI * 2;
    expr = Math.sin(ph * 0.5) > 0 ? "ri" : "feliz"; dy = -Math.abs(Math.sin(ph)) * 12; incl = Math.sin(ph) * 6;
    maoE = Math.sin(ph) > 0 ? [-140, -300] : [-125, -110]; maoD = Math.sin(ph) < 0 ? [140, -300] : [125, -110]; olhar = [-0.3, -0.4];
  } else if (a < T.aum - 0.25) { expr = a < T.horm ? "surpresa" : "maroto"; olhar = [-0.9, -0.1]; }
  else if (a < T.fome) { expr = "maroto"; maoE = [-40, -112]; maoD = [40, -112]; olhar = [-0.9, -0.2]; }
  else if (a < T.fome + 0.5) { expr = "panico"; maoE = [-150, -300]; maoD = [150, -300]; dy = pula(T.fome, 80, 0.45); }
  else if (a < B1) { expr = "ri"; agacha = 0.15; dx = Math.sin(a * 40) * 2; }
  else if (a < C_BAN) { expr = "feliz"; maoE = [-160, -300]; dedoE = true; olhar = [-0.7, -0.9]; }
  else if (a < T.sobe) { expr = "neutro"; maoD = [120, -150]; olhar = [-0.9, 0.2]; }
  else if (a < T.disso) { expr = "medo"; maoE = [-26, -150]; maoD = [120, -150]; olhar = [-0.9, 0]; agacha = 0.2; }
  else if (a < T.agua2) { expr = "surpresa"; maoD = [120, -160]; }
  else if (a < C_VOLTA) { expr = "ri"; maoE = [-150, -290]; maoD = [140, -170]; dy = pula(T.agua2 + 0.05, 40, 0.35); }
  else if (a < T.gordura2) { expr = "surpresa"; olhar = [-0.9, -0.2]; }
  else if (a < T.prop - 0.1) { expr = "ri"; olhar = [-0.9, -0.1]; dy = pula(T.fabrica, 35, 0.35); }
  else if (a < T.naoDef) { expr = "determinado"; maoD = [62, -268]; fechaD = 0; olhar = [-0.5, 0]; }
  else if (a < 59.55) { expr = "feliz"; maoE = [-175, -235]; dedoE = true; olhar = [-1, -0.3]; boca = tagarela(a, T.naoDef, FALAS[18].ate) * 0.8; }
  else { expr = "piscadinha"; maoD = [150, -200]; fechaD = 1; olhar = [0, 0]; }
  const ent = mola(a, 40.42, 12, 7);
  const sq = amassa(a, [T.tres + 0.42, T.fome + 0.45, T.agua2 + 0.4, T.fabrica + 0.35], 0.16);
  return (
    <g transform={`translate(${f1(1785 + dx)} ${f1(1088 + dy + (1 - ent) * 320)}) scale(0.72)`}>
      <GlobiC5 a={a} acc={banho ? "touca" : "fones"} expr={expr} maoE={maoE} maoD={maoD} olhar={olhar} agacha={agacha} incl={incl}
        pisca={piscar(a, 17)} boca={boca} dedoE={dedoE} fechaD={fechaD} s={sq} lenco={Math.sin(a * 4) * 8}
        objD={banho ? <g transform="translate(18 -18)"><Patinho s={0.9} a={a} /></g> : undefined} />
    </g>
  );
};

/* ================================================================== CENA */
export const Cena5: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(Math.max(aG, CENAS.c5[0] - 0.35), CENAS.c5[1] + 0.45);
  const plano = a < C_CAB ? <PlanoCarta a={a} /> : a < C_BAN ? <PlanoCabineA a={a} /> : a < C_VOLTA ? <PlanoBanheiro a={a} /> : <PlanoCabineB a={a} />;
  return (
    <g>
      <rect width={1920} height={1080} fill="#2a1238" />
      {plano}
      <GlobiCanto a={a} />
    </g>
  );
};
