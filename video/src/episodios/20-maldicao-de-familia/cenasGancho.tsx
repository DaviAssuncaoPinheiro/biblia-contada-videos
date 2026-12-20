// Ep. 20 — MÓDULO GANCHO (0 → T.I1a − 0,12). ids SVG com prefixo "g20".
// Fala: H1 "Acha que tua família é amaldiçoada? Não." · H2 "Deus proibiu esse ditado. Tá escrito: Ezequiel dezoito."
//       H3 "E Jesus confirmou. Perguntaram se um cego nasceu assim por culpa dos pais. Ele disse: nem ele, nem os pais."
//       H4 "Só que tem três coisas que você precisa saber. E uma delas passa, sim, de pai pra filho."
//       H5 "No final, eu te mostro onde essa corrente para."
//   g1  QUADRO 0 (capa/loop): correntes descem dos retratos e fecham no tornozelo; a ovelha pula. Em "amaldiçoada?" a corrente dá um 2º puxão.
//   g2  "Não." GOLPE 1: hit-stop (4 quadros, correntes em brasa branca) → as correntes estouram em elos voando, tremor, flash; o grilhão cai;
//       os retratos voltam a sorrir, a luz quente entra (noite → fim de tarde); carimbo vermelho "NÃO" sobre a placa.
//   g3  "Deus proibiu esse ditado": exílio na Babilônia ao entardecer; o povo cochicha o balão "MALDIÇÃO DE FAMÍLIA!"; Ezequiel ergue o rolo;
//       em "ditado" o carimbo PROIBIDO bate no balão (golpe do H2).
//   g4  "Tá escrito: Ezequiel dezoito": câmera arranca pro Ezequiel; o rolo abre; carimbo EZ 18.
//   g5  "E Jesus confirmou": Jerusalém de dia; Jesus aparece à DIREITA na luz e acena que sim.
//   g6  "Perguntaram se um cego nasceu assim": Pedro com o balão "QUEM PECOU?"; seta 1 desce no cego.
//   g6b "por culpa dos pais": a câmera vai pros pais idosos no fundo; seta 2 voa até eles; eles se assustam.
//   g7  "Ele disse:": chicote de câmera pro Jesus, que ergue a mão.
//   g7b "nem ele, nem os pais": abre; a seta 1 quebra ("nem ele"), a seta 2 quebra ("nem os pais", tremor); carimbo JO 9:3.
//   g8  "Só que tem três coisas": a sala no fim de tarde; a Bíblia abre na mão da ovelha e 3 elos dourados voam pro rastreador (Hud20 em "três").
//   g8b "que você precisa saber": push na ovelha, que olha pra gente e acena com a cabeça.
//   g9  "E uma delas passa, sim": o pai entrega ao filhote a caixinha "?" (CaixaHeranca).
//   g9b "de pai pra filho": push no filhote; o "?" pulsa.
//   g10 "No final, eu te mostro": panorâmica pela parede de retratos bisavô → avô → pai → você, ligados pela corrente.
//   g11 "onde essa corrente para": o cadeado "?" na ponta treme e voa pro HUD (vira o selo "ONDE PARA"); a ovelha olha pra gente.
import React from "react";
import { Easing } from "remotion";
import type { Plano, Cam } from "./comum";
import { T, w, ir, tremor, balanco, amassa } from "./comum";
import { congela, QuadroImpacto } from "../../estilo/dinamica";
import { CenaQuadro0, PlacaQuadro0, CAM_QUADRO0, prendeQuadro0, puloQuadro0, Q0, HORA_Q0 } from "./quadro0";
import { Hud20, RASTRO, HUD_POS, Cadeado20 } from "./elenco20";
import type { OvelhaFamProps } from "./elenco20";
import { CarimboRef } from "../../curtos/09-portas/elenco_portas";
import type { Ovelha2Props } from "../../estilo/v2/ovelha2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import {
  SalaQ0G, GrilhaoCai, CaixaHeranca, BibliaMao, EloOuro, CenaExilio, BalaoDitado, EZ, CenaJerusalem, JR, BalaoQuem, SetaCulpa,
  SalaPaiFilho, PF, ParedeRetratos, PR,
} from "./elenco_gancho";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const sai = Easing.out(Easing.cubic);
const eio = Easing.inOut(Easing.cubic);
/** arranque de câmera: 0 → 1 com ease-out */
const arr = (a: number, t: number, dur = 0.4) => sai(c01((a - t) / dur));
const mixCam = (c0: Cam, c1: Cam, k: number): Cam => [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
const comTremor = ([z, x, y]: Cam, a: number, hits: number[], amp: number, dur = 0.4): Cam => {
  const [dx, dy] = tremor(a, hits, amp, dur);
  return [z, x - dx / z, y - dy / z];
};
/** pulso 0→1→0 */
const bump = (a: number, t: number, d: number) => (a >= t && a < t + d ? Math.sin(((a - t) / d) * Math.PI) : 0);
/** piscadas: olho fechado ~0,1 s depois de cada t */
const pisca = (a: number, ts: number[]) => ts.some((t) => a >= t && a < t + 0.1);
/** boca que fala (0..1) */
const boca = (a: number, f = 9) => 0.5 + 0.5 * Math.sin(a * f);
/** mesma conta de clamp da montagem: ponto da cena → ponto da tela */
const naTela = ([z, x, y]: Cam, px: number, py: number): [number, number] => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [(px - cx) * z + 540, (py - cy) * z + 960];
};
type Pt = [number, number];
const lerpPt = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];

// ------------------------------------------------------------------ marcas na fala
const M = {
  // v2B: H1 "Tua família repete os mesmos erros? Não é maldição. Deus proibiu esse ditado." · H2 "Tá escrito: Ezequiel dezoito."
  familia: w("H1", "família"), erros: w("H1", "erros?"), nao: w("H1", "Não"), maldicao: w("H1", "maldição."),
  deus: w("H1", "Deus"), proibiu: w("H1", "proibiu"), ditado: w("H1", "ditado."), ta: w("H2", "Tá"), escrito: w("H2", "escrito:"), ezequiel: w("H2", "Ezequiel"), dezoito: w("H2", "dezoito."),
  jesus: w("H3", "Jesus"), confirmou: w("H3", "confirmou."), perguntaram: w("H3", "Perguntaram"), cego: w("H3", "cego"), culpa: w("H3", "culpa"), pais1: w("H3", "pais.", 1),
  ele1: w("H3", "Ele", 1), disse: w("H3", "disse:"), nem1: w("H3", "nem", 1), ele2: w("H3", "ele,", 2), nem2: w("H3", "nem", 2), pais2: w("H3", "pais.", 2),
  so: w("H4", "Só"), tres: w("H4", "três"), voce: w("H4", "você"), saber: w("H4", "saber."), e4: w("H4", "E"), uma: w("H4", "uma"), passa: w("H4", "passa,"), sim: w("H4", "sim,"),
  de: w("H4", "de"), pai: w("H4", "pai"), filho: w("H4", "filho."),
  no: w("H5", "No"), final: w("H5", "final,"), mostro: w("H5", "mostro"), onde: w("H5", "onde"), essa: w("H5", "essa"), corrente: w("H5", "corrente"), para: w("H5", "para."),
};
/** GOLPE 1 = "Não é maldição": as correntes estouram; carimbo "NÃO É MALDIÇÃO" na placa */
const NAO = M.nao;
/** hit-stop do "Não." (4 quadros) */
const HS = 4 / 30;
const HS_FIM = NAO + HS;
export const FIM_GANCHO = T.I1a - 0.12;
/** inícios dos planos */
const P = {
  q0: 0, nao: NAO, exilio: M.deus - 0.05, rolo: M.ta - 0.08,
  jesus: T.H3 - 0.05, perg: M.perguntaram - 0.1, pais: M.culpa - 0.25, disse: M.ele1 - 0.1, nem: M.nem1 - 0.12,
  biblia: T.H4 - 0.1, voce: M.voce - 0.15, pai: M.e4 - 0.12, filho: M.de - 0.15,
  parede: T.H5 - 0.08, cadeado: M.mostro - 0.1,
};

// ================================================================== g1 · QUADRO 0
/** até aqui é o CenaQuadro0 de verdade (capa = 0,3 s); depois a cópia parametrizável (idêntica com os padrões) */
const SOLTA_Q0 = 1.0;
const PUXAO = M.erros - 0.03;
const atuaQ0 = (a: number): Partial<OvelhaFamProps> => {
  const p2 = 0.32 * bump(a, PUXAO, 0.42);
  // antecipação do "Não.": espreme os olhos 4 quadros antes
  const espreme = a > NAO - 0.14;
  return {
    maoE: [-124, -160 - 24 * p2 + (espreme ? 14 : 0)], maoD: [120, -150 - 24 * p2 + (espreme ? 14 : 0)],
    olhar: [lerp(-3, -6, c01((a - M.familia) / 0.3)), -5],
    piscar: espreme || pisca(a, [1.9]),
    incl: espreme ? -9 : -5,
  };
};
const cenaQ0 = (a: number) => {
  if (a < SOLTA_Q0) return <CenaQuadro0 a={a} prende={prendeQuadro0(a)} pulo={puloQuadro0(a)} />;
  const p2 = 0.32 * bump(a, PUXAO, 0.42);
  return <SalaQ0G a={a} pulo={p2} ov={atuaQ0(a)} assombra={0} hora={HORA_Q0} />;
};

// ================================================================== g2 · "Não." (GOLPE 1)
const estouraK = (a: number) => Easing.out(Easing.quad)(c01((a - HS_FIM) / 0.62));
const atuaNao = (a: number): Partial<OvelhaFamProps> => {
  if (a < HS_FIM) return { maoE: [-124, -146], maoD: [120, -136], olhar: [-6, -5], piscar: true, incl: -9 };
  const k = sai(c01((a - HS_FIM - 0.12) / 0.45));
  const alivio = a > M.nao + 0.42;
  return {
    expr: alivio ? "ri" : "surpresa",
    reacao: a < HS_FIM + 0.35,
    maoE: [lerp(-130, -78, k), lerp(-178, -70, k)],
    maoD: [lerp(126, 78, k), lerp(-170, -70, k)],
    olhar: alivio ? [0, 0] : [2, 9],
    incl: lerp(-9, 6, k),
    passo: lerp(0.35, 0.1, k),
    orelha: lerp(0.4, 0, k),
    piscar: pisca(a, [M.nao + 0.62]),
  };
};
const cenaNao = (a: number) => {
  const al = congela(a, [NAO], 4);
  const est = estouraK(a);
  const fogo = a < HS_FIM;
  const ass = 0;
  const [tx, ty] = Q0.tornozelo;
  return (
    <SalaQ0G a={al} estoura={est} assombra={ass} hora={HORA_Q0} luz={sai(c01((a - HS_FIM) / 0.5))}
      pulo={0.42 * bump(a, HS_FIM, 0.5)} ov={atuaNao(a)} correnteCor={fogo ? "#fff4d6" : undefined} grilhao={fogo ? 1 : 0}
      retExpr={ass < 0.5 ? "ri" : "feliz"}
      extra={<g>
        <GrilhaoCai k={c01((a - HS_FIM) / 0.7)} x={tx} y={ty} />
        <QuadroImpacto a={a} t={NAO} x={tx} y={ty - 40} r={300} />
      </g>} />
  );
};
const camNao = (a: number): Cam => {
  const z = lerp(1.05, 1.13, sai(c01((a - NAO) / 0.5)));
  return comTremor([z, lerp(540, 560, sai(c01((a - NAO) / 0.5))), lerp(960, 1020, sai(c01((a - NAO) / 0.5)))], a, [HS_FIM], 26, 0.5);
};
const hudNao = (a: number) => (
  <g>
    <PlacaQuadro0 a={a} />
    <CarimboRef a={a} de={HS_FIM + 0.12} txt="NÃO É MALDIÇÃO" x={560} y={482} rot={-7} s={1.25} id="g20nao" />
  </g>
);

// ================================================================== g3/g4 · exílio na Babilônia (Ezequiel 18)
const ergueK = (a: number) => {
  const t = M.proibiu - 0.05;
  if (a < t - 0.18) return 0;
  if (a < t) return -0.12 * sai(c01((a - (t - 0.18)) / 0.18));
  const s = (a - t) / 0.3;
  if (s < 1) return -0.12 + 1.22 * sai(c01(s));
  return 1 + 0.1 * Math.exp(-4 * (s - 1)) * Math.cos((s - 1) * 5);
};
const roloK = (a: number) => eio(c01((a - (M.escrito - 0.06)) / 0.45));
const bateu = (a: number) => a > M.ditado + 0.02;
const atuaPovo = (a: number): Partial<Ovelha2Props>[] => {
  const susto = bateu(a);
  const olha = sai(c01((a - M.ta) / 0.35));
  const bk = boca(a);
  return [
    { expr: susto ? "surpresa" : "fala", boca: bk, reacao: susto && a < M.ditado + 0.6, incl: susto ? lerp(-6, 4, olha) : 8, vira: lerp(0.5, 0.6, olha), maoD: [64, -84], olhar: susto ? [lerp(4, 8, olha), -4] : [6, 0], orelha: susto ? 0.3 : 0, piscar: pisca(a, [3.9]) },
    { expr: susto ? "surpresa" : "fala", boca: 1 - bk, reacao: susto && a < M.ditado + 0.6, incl: susto ? -6 : 0, vira: susto ? lerp(0, 0.5, olha) : -0.2, maoE: susto ? [-80, -140] : [-44, -152], maoD: susto ? [80, -140] : [70, -62], olhar: susto ? [lerp(0, 8, olha), -6] : [-6, 0], orelha: susto ? 0.4 : 0 },
    { expr: susto ? "medo" : "fala", boca: bk, incl: susto ? 6 : -8, vira: susto ? lerp(-0.5, 0.5, olha) : -0.5, maoE: [-62, -96], olhar: susto ? [lerp(-4, 8, olha), -4] : [-6, 0], orelha: susto ? 0.5 : 0, piscar: pisca(a, [4.6]) },
  ];
};
const atuaEz = (a: number): Partial<Pessoa2Props> => ({
  expr: a > M.proibiu - 0.1 && a < M.ditado + 0.5 ? "firme" : a > M.dezoito - 0.05 ? "sorri" : "calmo",
  piscar: pisca(a, [3.5, 5.9]),
  incl: 4 * bump(a, M.dezoito - 0.05, 0.5),
});
const balaoK = (a: number) => Easing.out(Easing.back(2))(c01((a - (M.deus + 0.02)) / 0.32));
const extraExilio = (a: number) => (
  <g>
    <g transform={`translate(${EZ.balao[0]} ${EZ.balao[1]})`}>
      <BalaoDitado k={balaoK(a)} cauda={[15, 1352 - 1.32 * 280 - EZ.balao[1]]} a={a} treme={bateu(a) ? Math.exp(-4 * (a - M.ditado)) : 0.3} />
    </g>
    <CarimboRef a={a} de={M.ditado} txt="PROIBIDO" x={EZ.balao[0] + 140} y={EZ.balao[1] - 30} rot={-14} s={1.2} id="g20pr" />
    <CarimboRef a={a} de={M.dezoito - 0.04} txt="EZ 18" x={EZ.rolo[0]} y={EZ.rolo[1] + 6} rot={-7} s={1.0} id="g20ez" />
  </g>
);
const cenaExilio = (a: number) => (
  <CenaExilio a={a} povo={atuaPovo(a)} ez={atuaEz(a)} ergue={a < M.escrito - 0.1 ? ergueK(a) : 0} rolo={roloK(a)} luz={sai(c01((a - M.proibiu) / 0.5))} extra={extraExilio(a)} />
);
const camExilio = (a: number): Cam => comTremor([ir(a, P.exilio, P.rolo, 1.14, 1.19), 500, 1010], a, [M.ditado + 0.04], 12, 0.35);
const ALVO_ROLO: Cam = [1.55, 740, 1090];
const camRolo = (a: number): Cam => {
  const c = mixCam(camExilio(P.rolo), ALVO_ROLO, arr(a, P.rolo, 0.45));
  return comTremor([c[0] + 0.05 * c01((a - P.rolo - 0.45) / 2.2), c[1], c[2]], a, [M.dezoito + 0.06], 7, 0.3);
};

// ================================================================== g5–g7b · Jerusalém (João 9)
const JES_IN = M.jesus - 0.16;
const jesusK = (a: number) => c01((a - JES_IN) / 0.5);
/** setas: desenha · quebra */
const SETA1 = { p0: [JR.balao[0] - 90, 740] as Pt, c: [110, 740] as Pt, p1: [JR.cego[0] + 4, JR.cego[1] - JR.sCego * 372 - 40] as Pt, de: M.cego - 0.05, quebra: M.ele2 - 0.02 };
const SETA2 = { p0: [JR.balao[0] + 168, 580] as Pt, c: [JR.velho[0] - 20, 400] as Pt, p1: [JR.velho[0] + 2, JR.velho[1] - JR.sPais * 372 - 40] as Pt, de: M.culpa + 0.04, quebra: M.pais2 - 0.02 };
const setaK = (a: number, s: typeof SETA1) => c01((a - s.de) / 0.36);
const quebraK = (a: number, s: typeof SETA1) => c01((a - s.quebra) / 0.75);
const BALAO_IN = M.perguntaram + 0.04;
const atuaJesus = (a: number): Partial<Pessoa2Props> => {
  const fala = a > M.disse - 0.1 && a < M.pais2 + 0.6;
  const ergue = sai(c01((a - (M.ele1 - 0.08)) / 0.35)) * (1 - sai(c01((a - (M.pais2 + 0.5)) / 0.4)));
  return {
    expr: a > M.confirmou - 0.08 && a < M.confirmou + 0.9 ? "sorri" : fala ? "fala" : a > M.pais2 + 0.4 ? "sorri" : "calmo",
    boca: fala && a < M.pais2 + 0.4 ? boca(a, 11) : undefined,
    incl: 7 * bump(a, M.confirmou - 0.05, 0.38) + 6 * bump(a, M.confirmou + 0.33, 0.38),
    maoE: [lerp(-66, -108, ergue), lerp(-128, -226, ergue)],
    maoD: [66, -128],
    piscar: pisca(a, [8.9, 12.2, 15.3]),
  };
};
const atuaPedro = (a: number): Partial<Pessoa2Props> => {
  const p1 = sai(c01((a - (M.cego - 0.25)) / 0.3));
  const p2 = sai(c01((a - (M.culpa - 0.15)) / 0.3));
  const baixa = sai(c01((a - (M.ele1 - 0.1)) / 0.4));
  return {
    expr: a > M.perguntaram - 0.1 && a < M.pais1 + 0.5 ? "fala" : a > M.pais2 ? "espanto" : "calmo",
    boca: a > M.perguntaram - 0.1 && a < M.pais1 + 0.5 ? boca(a, 10) : undefined,
    vira: lerp(lerp(-0.45, 0.45, p2), -0.1, baixa) + (a > M.nem1 ? 0.5 * sai(c01((a - M.nem1) / 0.3)) : 0),
    maoE: [lerp(lerp(-66, -112, p1), -66, baixa), lerp(lerp(-128, -168, p1), -128, baixa)],
    maoD: [lerp(lerp(66, 108, p2), 66, baixa), lerp(lerp(-128, -290, p2), -128, baixa)],
    dedoD: p2 > 0.3 && baixa < 0.5,
    piscar: pisca(a, [10.9, 13.2]),
  };
};
const atuaCego = (a: number): Partial<Pessoa2Props> => {
  const baixa = sai(c01((a - (M.cego + 0.2)) / 0.4));
  const ergue = sai(c01((a - (M.ele2 + 0.05)) / 0.4));
  return { expr: ergue > 0.5 ? "sorri" : "olhos-fechados", incl: lerp(lerp(0, -10, baixa), 6, ergue), vira: lerp(0.2, 0.5, ergue) };
};
const atuaPais = (a: number, i: number): Partial<Pessoa2Props> => {
  const susto = a > M.pais1 - 0.1 && a < M.pais2 + 0.1;
  const alivio = a > M.pais2 + 0.05;
  return {
    expr: alivio ? "sorri" : susto ? "espanto" : "calmo",
    incl: susto ? (i ? 6 : -6) : alivio ? (i ? -5 : 5) : 0,
    maoE: susto && i === 1 ? [-30, -250] : [-66, -128],
    maoD: susto && i === 0 ? [96, -180] : alivio && i === 0 ? [40, -170] : [66, -128],
    vira: -0.3,
  };
};
const extraJerusalem = (a: number) => (
  <g>
    <g transform={`translate(${JR.balao[0]} ${JR.balao[1]})`}>
      <BalaoQuem k={Easing.out(Easing.back(2))(c01((a - BALAO_IN) / 0.3))} cauda={[60, JR.pedro[1] - JR.sPedro * 380 - JR.balao[1]]} sai={c01((a - (M.pais2 + 0.12)) / 0.3)} />
    </g>
    <SetaCulpa p0={SETA1.p0} c={SETA1.c} p1={SETA1.p1} k={setaK(a, SETA1)} quebra={quebraK(a, SETA1)} />
    <SetaCulpa p0={SETA2.p0} c={SETA2.c} p1={SETA2.p1} k={setaK(a, SETA2)} quebra={quebraK(a, SETA2)} />
    <CarimboRef a={a} de={M.pais2 + 0.42} txt="JO 9:3" x={JR.balao[0] + 30} y={JR.balao[1] - 20} rot={-8} s={1.25} id="g20jo" />
  </g>
);
const cenaJerusalem = (a: number) => (
  <CenaJerusalem a={a} jesus={jesusK(a)} luz={sai(c01((a - (P.jesus - 0.1)) / 0.7))} jp={atuaJesus(a)} pp={atuaPedro(a)} cp={atuaCego(a)} vp={atuaPais(a, 0)} mp={atuaPais(a, 1)}
    extra={extraJerusalem(a)} />
);
const CAM_JESUS: Cam = [1.55, 700, 1060];
const camJesus = (a: number): Cam => [ir(a, P.jesus, P.perg, CAM_JESUS[0], CAM_JESUS[0] + 0.07), CAM_JESUS[1], CAM_JESUS[2]];
const ALVO_PERG: Cam = [1.26, 400, 960];
const camPerg = (a: number): Cam => {
  const c = mixCam(camJesus(P.perg), ALVO_PERG, eio(c01((a - P.perg) / 0.55)));
  return [c[0] + 0.04 * c01((a - P.perg - 0.55) / 1.5), c[1], c[2]];
};
const ALVO_PAIS: Cam = [1.4, 540, 760];
const camPais = (a: number): Cam => {
  const c = mixCam(camPerg(P.pais), ALVO_PAIS, eio(c01((a - P.pais) / 0.5)));
  return [c[0] + 0.04 * c01((a - P.pais - 0.5) / 1.0), c[1], c[2]];
};
const ALVO_DISSE: Cam = [1.62, 690, 1020];
const camDisse = (a: number): Cam => {
  const c = mixCam(camPais(P.disse), ALVO_DISSE, arr(a, P.disse, 0.32));
  return [c[0] + 0.03 * c01((a - P.disse - 0.32) / 0.7), c[1], c[2]];
};
const ALVO_NEM: Cam = [1.16, 460, 1000];
const camNem = (a: number): Cam => {
  const c = mixCam(camDisse(P.nem), ALVO_NEM, eio(c01((a - P.nem) / 0.5)));
  return comTremor([c[0] + 0.04 * c01((a - P.nem - 0.5) / 1.6), c[1], c[2]], a, [M.pais2 + 0.02], 16, 0.45);
};

// ================================================================== g8/g8b · a sala no fim de tarde: a Bíblia e os 3 elos
const BIB_ABRE = M.so - 0.06;
const bibliaAbre = (a: number) => sai(c01((a - BIB_ABRE) / 0.3));
/** os 3 elos: saem da Bíblia e chegam no rastreador quando cada elo do HUD pipoca */
const ELO_FIM = [0, 1, 2].map((i) => RASTRO.aparece + i * 0.12 + 0.02);
const ELO_INI = ELO_FIM.map((t) => t - 0.55);
const BIB_CENA: Pt = [Q0.ovelha.x, Q0.ovelha.y - Q0.ovelha.s * 72];
const atuaBiblia = (a: number): Partial<OvelhaFamProps> => {
  const sobe = sai(c01((a - ELO_INI[0]) / 0.4));
  const volta = sai(c01((a - (M.voce - 0.15)) / 0.3));
  const nod = bump(a, M.saber - 0.08, 0.4);
  return {
    expr: volta > 0.5 ? "feliz" : sobe > 0.3 ? "surpresa" : "feliz",
    reacao: false,
    maoE: [-60, -80], maoD: [60, -80],
    olhar: volta > 0.01 ? [lerp(-7, 0, volta), lerp(-12, 0, volta)] : [lerp(0, -7, sobe), lerp(7, -12, sobe)],
    incl: lerp(lerp(4, -8, sobe), 0, volta) + 7 * nod,
    passo: 0, orelha: 0,
    piscar: pisca(a, [17.6, 18.4]),
  };
};
const objBiblia = (a: number) => (
  <g transform="translate(0 -66)">
    <g transform="scale(0.95)"><BibliaMao abre={bibliaAbre(a)} brilho={sai(c01((a - BIB_ABRE) / 0.4)) * (0.6 + 0.4 * bump(a, M.saber - 0.05, 0.5))} a={a} /></g>
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 74} cy={8} rx={17} ry={20} fill="#8a5631" stroke="#3b2416" strokeWidth={4} />)}
  </g>
);
const cenaBiblia = (a: number) => (
  <SalaQ0G a={a} prende={0} assombra={0} hora={0.5} luz={0.6} retExpr="feliz" ov={atuaBiblia(a)} objFrente={objBiblia(a)} id="g20b" />
);
const camBiblia = (a: number): Cam => [ir(a, P.biblia, P.voce, 1.12, 1.18), 560, 1020];
const ALVO_VOCE: Cam = [1.38, 560, 1040];
const camVoce = (a: number): Cam => {
  const c = mixCam(camBiblia(P.voce), ALVO_VOCE, arr(a, P.voce, 0.45));
  return [c[0] + 0.05 * c01((a - P.voce - 0.45) / 1.3), c[1], c[2]];
};
const ElosVoando: React.FC<{ a: number; cam: (a: number) => Cam }> = ({ a, cam }) => {
  if (a < ELO_INI[0] - 0.01 || a > ELO_FIM[2] + 0.05) return null;
  const c = cam(a);
  const p0 = naTela(c, BIB_CENA[0], BIB_CENA[1]);
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const k = c01((a - ELO_INI[i]) / (ELO_FIM[i] - ELO_INI[i]));
        if (k <= 0 || k >= 1) return null;
        const kk = eio(k);
        const p1 = HUD_POS.elos[i] as Pt;
        const [x, y] = lerpPt([p0[0] + (i - 1) * 40, p0[1] - 60], p1, kk);
        const arco = -220 * 4 * kk * (1 - kk);
        const s = lerp(0.35, 0.62, kk) * (k < 0.15 ? k / 0.15 : 1);
        return (
          <g key={i}>
            {[0.08, 0.16].map((d, j) => {
              const kb = eio(c01(k - d));
              const [bx, by] = lerpPt([p0[0] + (i - 1) * 40, p0[1] - 60], p1, kb);
              return <circle key={j} cx={f1(bx)} cy={f1(by - 220 * 4 * kb * (1 - kb))} r={f1(16 - j * 5)} fill="#fff1b8" opacity={0.55 - j * 0.2} />;
            })}
            <g transform={`translate(${f1(x)} ${f1(y + arco)})`}><EloOuro s={s} rot={lerp(-40 + i * 30, 0, kk) + 360 * kk} /></g>
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== g9/g9b · o pai entrega a caixinha "?" pro filhote
const LEVANTA = M.uma - 0.1;
const PASSA0 = M.passa - 0.05, PASSA1 = M.passa + 0.55;
const caixaPos = (a: number): { x: number; y: number; rot: number } => {
  const pai: Pt = [PF.pai[0] + 92 * PF.sPai, PF.pai[1] - 96 * PF.sPai + 44];
  const sobe = sai(c01((a - LEVANTA) / 0.35));
  const p0: Pt = [pai[0], pai[1] - 40 * sobe];
  const fil: Pt = [PF.filhote[0], PF.filhote[1] - 16];
  const k = eio(c01((a - PASSA0) / (PASSA1 - PASSA0)));
  const [x, y] = lerpPt(p0, fil, k);
  return { x, y: y - 110 * 4 * k * (1 - k), rot: lerp(-6, 0, k) + 8 * Math.sin(k * Math.PI) };
};
const atuaPai = (a: number): Partial<OvelhaFamProps> => {
  const sobe = sai(c01((a - LEVANTA) / 0.35));
  const solta = sai(c01((a - (PASSA0 + 0.25)) / 0.4));
  const cx = caixaPos(a);
  const segura = a < PASSA0 + 0.3;
  const mao: Pt = segura ? [(cx.x - 40 - PF.pai[0]) / PF.sPai, (cx.y - 50 - PF.pai[1]) / PF.sPai] : [lerp(96, 70, solta), lerp(-120, -62, solta)];
  return {
    expr: a > M.sim - 0.1 ? "ri" : "feliz",
    vira: 0.35, olhar: [7, 3], incl: lerp(0, 8, sobe) + 8 * bump(a, M.sim - 0.05, 0.4) - 6 * bump(a, M.sim + 0.3, 0.4),
    maoD: mao, maoE: [-70, -62],
  };
};
const atuaFilhote = (a: number): Partial<OvelhaFamProps> => {
  const estica = sai(c01((a - (PASSA0 - 0.1)) / 0.35));
  const pega = a > PASSA1 - 0.05;
  const curioso = a > M.filho - 0.12;
  const cx = caixaPos(a);
  const rel = (dx: number): Pt => [(cx.x + dx - PF.filhote[0]) / PF.sFil, (cx.y - 46 - PF.filhote[1]) / PF.sFil];
  return {
    expr: curioso ? "surpresa" : a > M.uma ? "feliz" : "feliz",
    vira: curioso ? 0 : -0.35, olhar: curioso ? [0, 10] : [-7, -4],
    incl: curioso ? 8 * Math.sin(Math.min(1, (a - M.filho) / 0.4) * Math.PI / 2) : -4,
    maoE: pega ? rel(-62) : [lerp(-70, -100, estica), lerp(-62, -120, estica)],
    maoD: pega ? rel(62) : [lerp(70, 96, estica), lerp(-62, -126, estica)],
    reacao: curioso && a < M.filho + 0.4,
    piscar: pisca(a, [19.4, 21.9]),
  };
};
const cenaPaiFilho = (a: number) => {
  const cx = caixaPos(a);
  const pulsa = bump(a, M.filho - 0.05, 0.5);
  const [sx, sy] = amassa(a, [PASSA1], 0.2, 0.32);
  return (
    <SalaPaiFilho a={a} pai={atuaPai(a)} fil={atuaFilhote(a)} filDy={-10 * bump(a, PASSA1, 0.3)}
      caixa={<g transform={`translate(${f1(cx.x)} ${f1(cx.y)}) rotate(${f1(cx.rot)}) scale(${f1(sx * (1 + 0.12 * pulsa))} ${f1(sy * (1 + 0.12 * pulsa))})`}>
        <CaixaHeranca a={a} brilho={0.25 + 0.75 * pulsa + 0.3 * c01((a - M.filho) / 0.4)} s={1.05} />
      </g>} />
  );
};
const camPai = (a: number): Cam => [ir(a, P.pai, P.filho, 1.14, 1.19), 540, 1080];
const ALVO_FILHO: Cam = [1.45, 620, 1130];
const camFilho = (a: number): Cam => {
  const c = mixCam(camPai(P.filho), ALVO_FILHO, arr(a, P.filho, 0.5));
  return [c[0] + 0.06 * c01((a - P.filho - 0.5) / 1.1), c[1], c[2]];
};

// ================================================================== g10/g11 · a parede de retratos e o cadeado "?"
const PAN_FIM = 1400;
const PAN_T1 = M.onde - 0.1;
const panK = (a: number) => PAN_FIM * eio(c01((a - P.parede) / (PAN_T1 - P.parede)));
const CAD_TREME = M.onde - 0.12;
const CAD_VOA0 = M.essa - 0.22, CAD_VOA1 = RASTRO.selo + 0.02;
const camParede = (a: number): Cam => [ir(a, P.parede, P.cadeado, 1.06, 1.08), 540, 1000];
const camCadeado = (a: number): Cam => [ir(a, P.cadeado, FIM_GANCHO, 1.08, 1.16), 540, 1010];
const atuaParede = (a: number): Partial<OvelhaFamProps> => {
  const susto = a > CAD_TREME - 0.08 && a < M.para - 0.12;
  const segue = sai(c01((a - CAD_VOA0) / 0.4));
  const volta = sai(c01((a - (M.para - 0.12)) / 0.35));
  return {
    expr: volta > 0.5 ? "firme" : susto ? "surpresa" : "feliz",
    reacao: susto && a < CAD_TREME + 0.4,
    olhar: volta > 0.01 ? [lerp(-6, 0, volta), lerp(-13, 0, volta)] : susto ? [lerp(9, -6, segue), lerp(-6, -13, segue)] : [4, -10],
    incl: lerp(susto ? lerp(8, -6, segue) : 6, 0, volta) + 7 * bump(a, M.para + 0.3, 0.45),
    vira: lerp(0.35, 0, volta),
    maoE: [-70, -62], maoD: susto && volta < 0.5 ? [80, -110] : [70, -62],
    piscar: pisca(a, [23.0, 25.6]),
  };
};
const cenaParede = (a: number) => (
  <ParedeRetratos a={a} pan={panK(a)} cad={a < CAD_VOA0 ? 1 : 0} cadTreme={a > CAD_TREME && a < CAD_VOA0 ? 1 : 0}
    ponta={a > CAD_VOA0 ? balanco(a, [CAD_VOA0], 1, 1.5, 2.2) : 0} ov={atuaParede(a)}
    voceExpr={a > CAD_TREME && a < M.para ? "surpresa" : "feliz"} />
);
const CadeadoVoa: React.FC<{ a: number }> = ({ a }) => {
  if (a < CAD_VOA0 || a > CAD_VOA1 + 0.06) return null;
  const k = c01((a - CAD_VOA0) / (CAD_VOA1 - CAD_VOA0));
  const kk = eio(k);
  const cam = camCadeado(a);
  const p0 = naTela(cam, PR.cadeado[0] - panK(a), PR.cadeado[1]);
  const p1 = HUD_POS.cadeado as Pt;
  const [x, y] = lerpPt(p0, p1, kk);
  const arco = -120 * 4 * kk * (1 - kk);
  const s = lerp(cam[0] * 1.05, 0.45, kk) * (1 + 0.15 * Math.sin(k * Math.PI));
  return (
    <g opacity={1 - c01((a - CAD_VOA1) / 0.06)}>
      {[0.1, 0.2, 0.3].map((d, j) => {
        const kb = eio(c01(k - d));
        const [bx, by] = lerpPt(p0, p1, kb);
        return <circle key={j} cx={f1(bx)} cy={f1(by - 120 * 4 * kb * (1 - kb))} r={f1((30 - j * 7) * lerp(1, 0.5, kb))} fill="#fff1b8" opacity={0.55 - j * 0.15} />;
      })}
      <g transform={`translate(${f1(x)} ${f1(y + arco)}) rotate(${f1(lerp(0, -6, kk) + 20 * Math.sin(k * Math.PI))}) scale(${f1(s)})`}>
        <Cadeado20 a={a} />
      </g>
    </g>
  );
};

// ================================================================== HUD
const hudRastro = (a: number) => <Hud20 a={a} />;

// ================================================================== planos
export const PLANOS_GANCHO: Plano[] = [
  // g1 · QUADRO 0 (capa e loop): a imagem do quadro 0 não muda
  { de: P.q0, cam: CAM_QUADRO0, cena: cenaQ0, hud: (a) => <PlacaQuadro0 a={a} /> },
  // g2 · "Não." — GOLPE 1: hit-stop, correntes estouram, tremor, flash; carimbo NÃO na placa; luz quente
  { de: P.nao, cam: (a) => camNao(a), cena: cenaNao, hud: hudNao },
  // g4 · "Tá escrito: Ezequiel dezoito" — arranque pro rolo; EZ 18
  // g3 · "Deus proibiu esse ditado" — exílio; balão do ditado; PROIBIDO
  { de: P.exilio, xfade: 0.25, cam: (a) => camExilio(a), cena: cenaExilio },
  { de: P.rolo, flash: false, cam: (a) => camRolo(a), cena: cenaExilio },
  // g5 · "E Jesus confirmou" — Jerusalém; Jesus à direita, na luz
  { de: P.jesus, xfade: 0.25, cam: (a) => camJesus(a), cena: cenaJerusalem },
  // g6 · "Perguntaram se um cego nasceu assim" — QUEM PECOU?; seta 1 no cego
  { de: P.perg, flash: false, cam: (a) => camPerg(a), cena: cenaJerusalem },
  // g6b · "por culpa dos pais" — seta 2 nos pais
  { de: P.pais, flash: false, cam: (a) => camPais(a), cena: cenaJerusalem },
  // g7 · "Ele disse:" — chicote pro Jesus
  { de: P.disse, flash: false, cam: (a) => camDisse(a), cena: cenaJerusalem },
  // g7b · "nem ele, nem os pais" — as setas quebram; JO 9:3
  { de: P.nem, flash: false, cam: (a) => camNem(a), cena: cenaJerusalem },
  // g8 · "Só que tem três coisas" — Bíblia abre; 3 elos voam pro rastreador
  { de: P.biblia, xfade: 0.22, cam: (a) => camBiblia(a), cena: cenaBiblia, hud: (a) => <><Hud20 a={a} /><ElosVoando a={a} cam={camBiblia} /></> },
  // g8b · "que você precisa saber" — push na ovelha
  { de: P.voce, flash: false, cam: (a) => camVoce(a), cena: cenaBiblia, hud: hudRastro },
  // g9 · "E uma delas passa, sim" — o pai entrega a caixinha "?"
  { de: P.pai, xfade: 0.22, cam: (a) => camPai(a), cena: cenaPaiFilho, hud: hudRastro },
  // g9b · "de pai pra filho" — push no filhote; o "?" pulsa
  { de: P.filho, flash: false, cam: (a) => camFilho(a), cena: cenaPaiFilho, hud: hudRastro },
  // g10 · "No final, eu te mostro" — panorâmica pela parede de retratos
  { de: P.parede, xfade: 0.25, cam: (a) => camParede(a), cena: cenaParede, hud: hudRastro },
  // g11 · "onde essa corrente para" — o cadeado voa pro HUD
  { de: P.cadeado, flash: false, cam: (a) => camCadeado(a), cena: cenaParede, hud: (a) => <><Hud20 a={a} /><CadeadoVoa a={a} /></> },
];

// ================================================================== som
export const SFX_GANCHO: { t: number; sfx: string; forca?: number }[] = [
  { t: 0.04, sfx: "corrente", forca: 0.5 },           // correntes chacoalhando
  { t: PUXAO, sfx: "tum", forca: 0.4 },               // puxão da corrente em "família"
  { t: NAO, sfx: "baque", forca: 1 },                 // GOLPE 1: "não é amaldiçoada"
  { t: HS_FIM + 0.08, sfx: "corrente", forca: 0.9 },  // elos voando
  { t: HS_FIM + 0.1, sfx: "impacto_luz", forca: 0.6 },// luz quente entra
  { t: HS_FIM + 0.16, sfx: "carimbo", forca: 0.75 },  // NÃO É MALDIÇÃO na placa
  { t: M.deus + 0.04, sfx: "pop", forca: 0.4 },       // balão do ditado
  { t: M.ditado, sfx: "carimbo", forca: 1 },          // PROIBIDO
  { t: M.escrito, sfx: "papel", forca: 0.6 },         // o rolo abre
  { t: M.dezoito - 0.04, sfx: "carimbo", forca: 0.7 },// EZ 18
  { t: JES_IN, sfx: "coral", forca: 0.5 },            // Jesus aparece
  { t: BALAO_IN, sfx: "pop", forca: 0.35 },           // QUEM PECOU?
  { t: SETA1.de, sfx: "whoosh", forca: 0.4 },         // seta 1
  { t: SETA2.de, sfx: "whoosh", forca: 0.4 },         // seta 2
  { t: SETA1.quebra, sfx: "tum", forca: 0.6 },        // "nem ele"
  { t: SETA2.quebra, sfx: "baque", forca: 0.9 },      // "nem os pais" (golpe do H3)
  { t: M.pais2 + 0.42, sfx: "carimbo", forca: 0.55 }, // JO 9:3
  { t: BIB_ABRE, sfx: "brilho", forca: 0.55 },        // a Bíblia abre
  { t: RASTRO.aparece, sfx: "sino", forca: 0.5 },     // rastreador
  { t: PASSA0, sfx: "whoosh", forca: 0.35 },          // a caixinha passa
  { t: M.filho - 0.05, sfx: "tum", forca: 0.4 },      // o "?" pulsa
  { t: P.parede + 0.05, sfx: "whoosh", forca: 0.45 }, // panorâmica
  { t: CAD_VOA0, sfx: "whoosh", forca: 0.55 },        // o cadeado voa
  { t: RASTRO.selo, sfx: "carimbo", forca: 0.6 },     // vira o selo do HUD
];
