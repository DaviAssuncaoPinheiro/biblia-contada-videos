// Ep. 21 — MÓDULO GANCHO (0 → T.I1a − 0,12). ids SVG com prefixo "g21". TUDO DE DIA.
// Fala: H1 "Quase acidente? Não foi sorte. Teu anjo da guarda já tava lá."
//       H2 "Tá escrito, Salmo noventa e um: Deus manda os anjos dele te guardarem. Te levam nas mãos, pra você não tropeçar."
//       H3 "A Bíblia mostra quatro vezes em que um anjo agiu e a pessoa só percebeu depois."
//       H4 "E na quarta, os anjos ficaram parados. E foi por você."
//   g1  QUADRO 0 (capa/loop): a Kombi amarela freando (fumaça, marcas de pneu), as mãos de luz no para-choque, a ovelha congelada; câmera empurra.
//   g2  "Não" GOLPE 1: hit-stop de 4 quadros, o carro para de vez e amassa contra as mãos, clarão dourado, tremor; o celular voa e ela pega.
//       CarimboRef "NÃO FOI SORTE" sobre a placa.
//   g3  "Teu anjo da guarda já tava lá": a câmera abre; o brilho vira o ANJINHO (curto 06) segurando a Kombi com as mãozinhas; a ovelha
//       não vê, enxuga o suor e segue andando no celular; o anjinho solta, pisca pra gente e acena. Etiqueta "TEU ANJO DA GUARDA" + seta.
//   g4  "Tá escrito, Salmo noventa e um": céu dourado, JESUS à direita numa nuvem (antes de 5 s). CarimboRef "SL 91:11".
//   g5  "Deus manda os anjos dele te guardarem": Jesus estende a mão e 4 anjinhos voam em arco até a cidadezinha; a câmera desce junto.
//   g6  "Te levam nas mãos, pra você não tropeçar": a ovelha anda no celular pela calçada; uma pedra; duas mãos de luz a levantam por cima. SL 91:12.
//   g7  "A Bíblia mostra quatro vezes": a ovelha com a Bíblia aberta; 4 cartinhas saltam e voam pro rastreador (Hud21 entra em "quatro").
//   g8  "em que um anjo agiu e a pessoa": 3 quadrinhos (Jacó, Balaão, Pedro), cada um com o anjo atrás.
//   g8b "só percebeu depois": os três viram pra trás com um "!".
//   g9  "E na quarta, os anjos ficaram parados": a cartinha "?" cresce e vira o céu cheio de anjos imóveis em formação.
//   g10 "E foi por você": a câmera desce até a ovelha, pequena, olhando pra cima. Etiqueta vermelha "POR VOCÊ".
import React from "react";
import { Easing } from "remotion";
import type { Plano, Cam } from "./comum";
import { T, w, ir, FONTE, VERM, Etiqueta, Seta } from "./comum";
import { congela, tremor, amassa } from "../../estilo/dinamica";
import { CenaQuadro0, PlacaQuadro0, CAM_QUADRO0, estadoQ0, Q0 } from "./quadro0";
import type { EstadoQ0 } from "./quadro0";
import { Hud21, RASTRO, HUD_POS } from "./elenco21";
import { CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { OvelhaFam } from "../20-maldicao-de-familia/elenco20";
import type { OvelhaFamProps } from "../20-maldicao-de-familia/elenco20";
import { BibliaMao } from "../20-maldicao-de-familia/elenco_gancho";
import { Anjo } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { RuaDia, MaoLuz, RaizLuz, Celular21, Brilhinho } from "./elenco_gancho";
import type { Pt } from "./elenco_gancho";
import { CeuJesus, CJ, CartaHud, Vinheta, Formacao, CeuManha, Pedra2 } from "./elenco_gancho2";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const sai = Easing.out(Easing.cubic);
const eio = Easing.inOut(Easing.cubic);
const arr = (a: number, t: number, dur = 0.4) => sai(c01((a - t) / dur));
const mixCam = (c0: Cam, c1: Cam, k: number): Cam => [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
const comTremor = ([z, x, y]: Cam, a: number, hits: number[], amp: number, dur = 0.4): Cam => {
  const [dx, dy] = tremor(a, hits, amp, dur);
  return [z, x - dx / z, y - dy / z];
};
/** pulso 0→1→0 */
const bump = (a: number, t: number, d: number) => (a >= t && a < t + d ? Math.sin(((a - t) / d) * Math.PI) : 0);
const pisca = (a: number, ts: number[]) => ts.some((t) => a >= t && a < t + 0.1);
/** mesma conta de clamp da montagem: ponto da cena → ponto da tela */
const naTela = ([z, x, y]: Cam, px: number, py: number): Pt => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [(px - cx) * z + 540, (py - cy) * z + 960];
};
const fr = (s: number) => Math.round(s * 30);

// ------------------------------------------------------------------ marcas na fala
const M = {
  nao: w("H1", "Não"), foi: w("H1", "foi"), sorte: w("H1", "sorte."), teu: w("H1", "Teu"), anjo: w("H1", "anjo"), guarda: w("H1", "guarda"), ja: w("H1", "já"), la: w("H1", "lá."),
  escrito: w("H2", "escrito,"), salmo: w("H2", "Salmo"), um: w("H2", "um:"), deus: w("H2", "Deus"), manda: w("H2", "manda"), anjos: w("H2", "anjos"), guardarem: w("H2", "guardarem."),
  te2: w("H2", "Te", 2), levam: w("H2", "levam"), maos: w("H2", "mãos,"), voce: w("H2", "você"), nao2: w("H2", "não"), tropecar: w("H2", "tropeçar."),
  biblia: w("H3", "Bíblia"), mostra: w("H3", "mostra"), quatro: w("H3", "quatro"), anjo3: w("H3", "anjo"), agiu: w("H3", "agiu"), so: w("H3", "só"), depois: w("H3", "depois."),
  quarta: w("H4", "quarta,"), parados: w("H4", "parados."), e2: w("H4", "E", 2), por: w("H4", "por"), voce4: w("H4", "você."),
};
export const FIM_GANCHO = T.I1a - 0.12;
const NAO = M.nao;
const HS = 4 / 30;
const HS_FIM = NAO + HS;
/** inícios dos planos */
const P = {
  q0: 0, nao: NAO, revela: M.teu, jesus: T.H2 - 0.06, manda: M.deus, calcada: M.te2 - 0.1, biblia: T.H3 - 0.08,
  vinhetas: M.anjo3 - 0.14, percebeu: M.so - 0.14, quarta: T.H4 - 0.1, porvoce: M.e2 - 0.1,
};

// ================================================================== g1 · QUADRO 0
const cenaQ0 = (a: number) => <CenaQuadro0 a={a} {...estadoQ0(a)} />;

// ================================================================== g2 · "Não" (GOLPE 1)
const PEGA = M.sorte + 0.36;
const celVoa = (a: number): EstadoQ0["cel"] => {
  const p0 = estadoQ0(Q0.para - 0.001).cel!;
  if (a < HS_FIM) return p0;
  if (a < PEGA) {
    const k = c01((a - HS_FIM) / (PEGA - HS_FIM));
    return { x: lerp(p0.x, 0, k), y: lerp(p0.y, -104, k) - 4 * 330 * k * (1 - k), rot: lerp(p0.rot, 720, Easing.out(Easing.quad)(k)) };
  }
  return { x: 0, y: -104 + 8 * bump(a, PEGA, 0.25), rot: 0 };
};
const atuaNao = (a: number): Partial<OvelhaFamProps> => {
  if (a < HS_FIM) return { ...estadoQ0(Q0.para - 0.05).ov, piscar: true, incl: -9 };
  const s = a - HS_FIM;
  if (a < PEGA - 0.12) {
    const alcanca = sai(c01((s - 0.35) / 0.35));
    return {
      expr: "surpresa", reacao: s < 0.5, orelha: 0.2, vira: 0, incl: 3 * Math.sin(s * 9) * (1 - c01(s / 0.6)),
      olhar: [0, lerp(-10, -4, c01((s - 0.4) / 0.5))],
      maoE: [lerp(-108, -40, alcanca), lerp(-160, -130, alcanca)], maoD: [lerp(108, 40, alcanca), lerp(-160, -130, alcanca)],
      passo: 0.3, piscar: false,
    };
  }
  const alivio = a > PEGA + 0.06;
  return {
    expr: alivio ? "ri" : "surpresa", reacao: false, orelha: 0, vira: 0, incl: 6 * bump(a, PEGA + 0.05, 0.5),
    olhar: [0, 6], maoE: [-30, -100], maoD: [30, -100], passo: 0.25, piscar: false,
  };
};
const estadoNao = (a: number): EstadoQ0 => {
  const al = congela(a, [NAO], 4);
  const base = estadoQ0(Math.min(al, Q0.para - 0.001));
  if (a < HS_FIM) {
    return { ...base, t: al, inclina: 7.6, amassa: [0.93, 1.05], sacode: 0, carroDx: 0, brilhoMaos: 1.6, ov: atuaNao(a), arregala: 0, tf: al, cel: celVoa(a) };
  }
  const s = a - HS_FIM;
  const [qx, qy] = amassa(a, [HS_FIM], 0.1, 0.45);
  const pegou = a > PEGA;
  return {
    ...base,
    t: al,
    carroDx: -14 * sai(c01(s / 0.16)) + 10 * sai(c01((s - 0.16) / 0.45)),
    inclina: 7.6 * Math.exp(-4.2 * s) * Math.cos(7.5 * s),
    amassa: [qy, qx],
    sacode: 0,
    brilhoMaos: 1 + 0.6 * Math.exp(-3 * s),
    clarao: c01(s / 0.55),
    tf: al,
    cel: celVoa(a),
    ov: atuaNao(a),
    ovDx: 0,
    ovDy: -38 * bump(a, HS_FIM, 0.38),
    arregala: pegou ? 0 : 1,
    gotas: pegou ? 1 - c01((a - PEGA) / 0.5) : 1,
    motorista: { expr: "surpresa", reacao: s < 0.6, olhar: [8, 3] },
  };
};
const cenaNao = (a: number) => <CenaQuadro0 a={a} {...estadoNao(a)} />;
const camNao = (a: number): Cam => {
  const z = Q0.cam.z1 + 0.09 * sai(c01((a - NAO) / 0.14)) - 0.07 * sai(c01((a - NAO - 0.3) / 0.9));
  return comTremor([z, Q0.cam.x, Q0.cam.y], a, [HS_FIM], 24, 0.45);
};
const hudNao = (a: number) => (
  <g>
    {a >= HS_FIM && a < HS_FIM + 0.3 && <rect x={0} y={0} width={1080} height={1920} fill="#fff1c4" opacity={f1(0.62 * (1 - c01((a - HS_FIM) / 0.3)))} />}
    <PlacaQuadro0 a={a} ate={M.teu + 0.16} />
    <CarimboRef a={a} de={M.nao + 0.11} ate={M.teu + 0.22} txt="NÃO FOI SORTE" x={540} y={550} rot={-6} s={1.0} id="g21nfs" />
  </g>
);

// ================================================================== g3 · o anjinho aparece
const SOLTA = M.ja - 0.06;
const ANDA0 = M.anjo + 0.3;
const estadoRevela = (a: number): EstadoQ0 => {
  const fim = estadoNao(P.revela - 0.001);
  const al = congela(a, [NAO], 4);
  const anda = a > ANDA0;
  const ph = (a - ANDA0) * Math.PI * 2 * 1.6;
  const dxAnda = anda ? 150 * Math.max(0, a - ANDA0) * c01((a - ANDA0) / 0.4) : 0;
  const ov: Partial<OvelhaFamProps> = anda
    ? { expr: "feliz", reacao: false, orelha: 0, vira: 0.35, incl: 3, olhar: [5, 9], maoE: [-62, -50], maoD: [38, -100], passo: 0.55 * Math.sin(ph), piscar: pisca(a, [3.7]) }
    : { expr: "doce", reacao: false, orelha: 0, vira: 0.1, incl: -5, olhar: [0, 0], maoE: [-34, -216], maoD: [30, -100], passo: 0.25, piscar: false };
  const segura = a < SOLTA;
  const solta = sai(c01((a - SOLTA) / 0.3));
  return {
    ...fim,
    t: a,
    carroDx: fim.carroDx,
    inclina: 0,
    amassa: [1, 1],
    clarao: 0,
    tf: al,
    maos: 1,
    anjo: c01((a - (M.teu + 0.02)) / 0.42),
    brilhoMaos: 1,
    cel: anda ? { x: 46, y: -112, rot: -8 } : { x: 34, y: -104, rot: 0 },
    ov,
    ovDx: dxAnda,
    ovDy: anda ? -6 * Math.abs(Math.sin(ph)) : 0,
    arregala: 0,
    gotas: 0,
    motorista: { expr: "surpresa", reacao: a < M.anjo + 0.5, olhar: [8, 6], vira: 0.6 },
    anjoP: {
      expr: a > M.la - 0.08 && a < M.la + 0.35 ? "pisca" : a > M.anjo + 0.25 ? "sorri" : "feliz",
      maoE: segura ? [-110, -152] : [lerp(-110, -66, solta), lerp(-152, -96, solta)],
      maoD: segura ? [-74, -204] : [lerp(-74, 118, solta), lerp(-204, -222, solta)],
      asasAbertas: segura ? 0.4 : lerp(0.4, 1, solta), bate: 0.35 * Math.sin(a * 9), olhar: [0, 0], vira: segura ? -0.15 : 0.1,
      incl: 6 * bump(a, M.la - 0.08, 0.45),
    },
  };
};
/** brilho nas mãozinhas do anjo (cena) */
const MaozinhasLuz: React.FC<{ a: number }> = ({ a }) => {
  const k = c01((a - (M.teu + 0.1)) / 0.3) * (1 - c01((a - SOLTA) / 0.3));
  if (k <= 0.01) return null;
  const A = Q0.anjo;
  return (
    <g opacity={f1(k)}>
      {[[-110, -152], [-74, -204]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={A.x + x * A.s} cy={A.y + y * A.s} rx={46} ry={42} fill="#ffe08a" opacity={0.8} filter="url(#bri2)" />
          <Brilhinho x={A.x + x * A.s - 26 + 6 * Math.sin(a * 5 + i)} y={A.y + y * A.s - 30 - 8 * i} s={0.5 + 0.15 * Math.sin(a * 7 + i * 2)} rot={a * 60} />
        </g>
      ))}
    </g>
  );
};
const cenaRevela = (a: number) => <CenaQuadro0 a={a} {...estadoRevela(a)} frente={<MaozinhasLuz a={a} />} />;
const CAM_REVELA: Cam = [1.08, 548, 990];
const camRevela = (a: number): Cam => {
  const c = mixCam(camNao(P.revela), CAM_REVELA, eio(c01((a - P.revela) / 0.7)));
  return [c[0] + 0.04 * c01((a - P.revela - 0.7) / 1.1), c[1], c[2]];
};
const hudRevela = (a: number) => {
  const k = c01((a - (M.anjo + 0.08)) / 0.32);
  const cab = naTela(camRevela(a), Q0.anjo.x - 6, Q0.anjo.y - 300);
  return (
    <g>
      <PlacaQuadro0 a={a} ate={M.teu + 0.16} />
      <CarimboRef a={a} de={M.nao + 0.11} ate={M.teu + 0.22} txt="NÃO FOI SORTE" x={540} y={550} rot={-6} s={1.0} id="g21nfs" />
      <Etiqueta x={300} y={598} texto="TEU ANJO DA GUARDA" de={fr(M.anjo - 0.04)} tam={52} rot={-3} />
      <Seta x0={330} y0={650} x1={cab[0] - 20} y1={cab[1] - 10} curva={-0.22} k={k} sw={12} />
    </g>
  );
};

// ================================================================== g4/g5 · céu dourado: Jesus manda os anjos
const ERGUE = M.deus - 0.2;
const atuaJesus = (a: number): Partial<Pessoa2Props> => {
  const ergue = sai(c01((a - ERGUE) / 0.3));
  const aponta = sai(c01((a - (M.anjos - 0.12)) / 0.3));
  return {
    expr: "sorri",
    incl: 5 * bump(a, M.escrito, 0.45) - 4 * bump(a, M.salmo + 0.1, 0.5),
    maoE: [lerp(lerp(-66, -116, ergue), -126, aponta), lerp(lerp(-128, -262, ergue), -176, aponta)],
    maoD: [66, -128],
    piscar: pisca(a, [5.1, 6.6, 8.6]),
  };
};
/** os 4 anjinhos voando da luz até a cidadezinha */
const VOO = [0, 1, 2, 3].map((i) => ({
  t0: M.anjos - 0.08 + 0.13 * i,
  dur: 1.5,
  p0: [CJ.jesus[0] - 250 - 10 * i, CJ.jesus[1] - 330 + 14 * i] as Pt,
  p1: [150 + 128 * i, 1384 + (i % 2) * 26] as Pt,
  h: 40 + 26 * i,
}));
const AnjosVoando: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {VOO.map((v, i) => {
      const k = c01((a - v.t0) / v.dur);
      if (a < v.t0 || k >= 1) return null;
      const pos = (kk: number): Pt => {
        const e = eio(kk);
        return [lerp(v.p0[0], v.p1[0], e), lerp(v.p0[1], v.p1[1], e) - 4 * v.h * e * (1 - e)];
      };
      const [x, y] = pos(k);
      const pop = Easing.out(Easing.back(2))(c01((a - v.t0) / 0.22));
      const s = lerp(0.46, 0.3, k) * pop * (k > 0.9 ? 1 - (k - 0.9) / 0.1 : 1);
      return (
        <g key={i}>
          {[0.05, 0.1, 0.15].map((d, j) => {
            if (k - d <= 0) return null;
            const [bx, by] = pos(k - d);
            return <Brilhinho key={j} x={bx} y={by - 60} s={0.55 - j * 0.12} op={0.9 - j * 0.2} rot={a * 90 + j * 30} />;
          })}
          <g transform={`translate(${f1(x)} ${f1(y)}) rotate(-16) scale(${f1(s)})`} filter="url(#t2)">
            <Anjo id={`g21av${i}`} a={a} expr="feliz" asasAbertas={1} bate={0.9 * Math.sin(a * 17 + i)} maoE={[-96, -170]} maoD={[90, -130]} sombra={false} brilho={0.6} />
          </g>
        </g>
      );
    })}
  </g>
);
const cenaJesus = (a: number) => <CeuJesus a={a} jp={atuaJesus(a)} luz={sai(c01((a - P.jesus + 0.1) / 0.5))} extra={<AnjosVoando a={a} />} />;
const CAM_JESUS = (a: number): Cam => [ir(a, P.jesus, P.manda, 1.36, 1.44), 640, 900];
const ALVO_MANDA: Cam = [1.2, 520, 1080];
const camManda = (a: number): Cam => {
  const c = mixCam(CAM_JESUS(P.manda), ALVO_MANDA, eio(c01((a - (M.anjos - 0.05)) / 1.2)));
  return [c[0] + 0.03 * c01((a - M.anjos - 1.15) / 1.2), c[1], c[2]];
};
const hudJesus = (a: number) => <CarimboRef a={a} de={M.salmo} ate={M.deus + 0.4} txt="SL 91:11" x={250} y={590} rot={-8} s={1.0} id="g21sl11" />;

// ================================================================== g6 · calçada: as mãos de luz levantam a ovelha por cima da pedra
const VEL = 300;
const OVC = { x: 430, y: 1380, s: 1.8 };
const SOBE0 = M.nao2 - 0.5, SOBE1 = M.nao2 - 0.12, DESCE0 = M.nao2 + 0.62, DESCE1 = M.nao2 + 0.98;
const ergueOv = (a: number) => {
  const sobe = sai(c01((a - SOBE0) / (SOBE1 - SOBE0)));
  const desce = eio(c01((a - DESCE0) / (DESCE1 - DESCE0)));
  return 124 * sobe * (1 - desce);
};
const cenaCalcada = (a: number) => {
  const x0 = -VEL * (a - P.calcada);
  const lift = ergueOv(a);
  const noAr = lift > 4;
  const ph = (a - P.calcada) * Math.PI * 2 * 2.0;
  const [qx, qy] = amassa(a, [DESCE1], 0.12, 0.3);
  const maosK = c01((a - (M.maos - 0.08)) / 0.35) * (1 - c01((a - (DESCE1 + 0.05)) / 0.35));
  const ov: Partial<OvelhaFamProps> = {
    expr: "feliz", olhar: [5, 9], vira: 0.35, incl: 3, maoE: [-62, -50], maoD: [38, -100], passo: noAr ? 0.35 : 0.55 * Math.sin(ph),
    piscar: pisca(a, [10.3, 12.4]),
  };
  const pes: [Pt, Pt] = [[OVC.x - 58, OVC.y - lift + 20], [OVC.x + 58, OVC.y - lift + 20]];
  const pedraX = 600 + VEL * (M.nao2 - 0.15 - a);
  const raiz: Pt = [OVC.x, OVC.y + 96];
  return (
    <g>
      <RuaDia horiz={760} rua1={1250} faixaX={null} x0={x0} sol={[860, 330]} id="g21rc" />
      {/* sombra que fica no chão quando ela sobe */}
      {noAr && <ellipse cx={OVC.x + 4} cy={OVC.y + 4} rx={150 - lift * 0.4} ry={18} fill="#3b2416" opacity={0.16} />}
      {/* brilho e mangas das mãos de luz (atrás dela) */}
      {maosK > 0.01 && (
        <g>
          <RaizLuz x={raiz[0]} y={raiz[1]} k={maosK} s={0.7} a={a} />
          <g filter="url(#t2)">
            <MaoLuz x={pes[0][0] - 6} y={pes[0][1] + 16} raiz={[raiz[0] - 20, raiz[1]]} rot={-64} s={0.86} k={maosK} a={a} parte="manga" />
            <MaoLuz x={pes[1][0] + 6} y={pes[1][1] + 16} raiz={[raiz[0] + 20, raiz[1]]} rot={64} espelha s={0.86} k={maosK} a={a} parte="manga" />
          </g>
        </g>
      )}
      {/* a ovelha andando no celular */}
      <g transform={`translate(${OVC.x} ${f1(OVC.y - lift - (noAr ? 0 : 6 * Math.abs(Math.sin(ph))))}) scale(${f1(OVC.s * qx)} ${f1(OVC.s * qy)})`} filter="url(#t2)">
        <OvelhaFam id="g21ovc" papel="voce" {...ov} objFrente={<g transform="translate(46 -112)"><Celular21 rot={-8} s={0.95} /></g>} />
      </g>
      {/* as mãos (na frente, embaixo dos cascos) */}
      {maosK > 0.01 && (
        <g>
          <MaoLuz x={pes[0][0] - 6} y={pes[0][1] + 16} raiz={[raiz[0] - 20, raiz[1]]} rot={-64} s={0.86} k={maosK} a={a} parte="brilho" />
          <MaoLuz x={pes[1][0] + 6} y={pes[1][1] + 16} raiz={[raiz[0] + 20, raiz[1]]} rot={64} espelha s={0.86} k={maosK} a={a} parte="brilho" />
        </g>
      )}
      {/* a pedra no caminho (na frente do brilho) */}
      <ellipse cx={pedraX} cy={OVC.y + 10} rx={80} ry={12} fill="#3b2416" opacity={0.14} />
      <g filter="url(#t2)"><Pedra2 x={pedraX} y={OVC.y + 10} s={2.5} cor="#a99f90" /></g>
      {maosK > 0.01 && (
        <g>
          <g filter="url(#t2)">
            <MaoLuz x={pes[0][0] - 6} y={pes[0][1] + 16} raiz={[raiz[0] - 20, raiz[1]]} rot={-64} s={0.86} k={maosK} a={a} parte="mao" />
            <MaoLuz x={pes[1][0] + 6} y={pes[1][1] + 16} raiz={[raiz[0] + 20, raiz[1]]} rot={64} espelha s={0.86} k={maosK} a={a} parte="mao" />
          </g>
          {[0, 1, 2].map((i) => {
            const ph2 = (a * 0.9 + i * 0.33) % 1;
            return <Brilhinho key={i} x={OVC.x - 90 + 90 * i} y={OVC.y - lift - 40 - 120 * ph2} s={0.6 * Math.sin(Math.PI * ph2) * maosK} rot={ph2 * 90} />;
          })}
        </g>
      )}
    </g>
  );
};
const camCalcada = (a: number): Cam => [ir(a, P.calcada, P.biblia, 1.3, 1.36), 500, 1154];
const hudCalcada = (a: number) => <CarimboRef a={a} de={M.levam + 0.08} ate={SOBE0 + 0.2} txt="SL 91:12" x={700} y={500} rot={6} s={0.95} id="g21sl12" />;

// ================================================================== g7 · a Bíblia e as 4 cartinhas
const OVB = { x: 540, y: 1480, s: 3.0 };
const ROT_HUD = [-4, 3, -2, 4];
const ROTULOS = ["JACÓ", "BALAÃO", "PEDRO", "?"];
const CARTA = [0, 1, 2, 3].map((i) => ({ t1: RASTRO.aparece + 0.1 * i, t0: RASTRO.aparece + 0.1 * i - 0.52 }));
const atuaBiblia = (a: number): Partial<OvelhaFamProps> => {
  const sobe = sai(c01((a - (CARTA[0].t0 - 0.1)) / 0.35));
  const volta = sai(c01((a - (CARTA[3].t1 + 0.25)) / 0.35));
  return {
    expr: volta > 0.5 ? "ri" : sobe > 0.3 ? "surpresa" : "feliz",
    reacao: sobe > 0.3 && volta < 0.5 && a < CARTA[0].t0 + 0.5,
    olhar: volta > 0.01 ? [lerp(-5, 0, volta), lerp(-11, 0, volta)] : [lerp(0, -5, sobe), lerp(8, -11, sobe)],
    incl: lerp(lerp(4, -6, sobe), 4, volta),
    maoE: [-84, -98], maoD: [84, -98],
    piscar: pisca(a, [13.0]),
  };
};
const cenaBiblia = (a: number) => {
  const brilho = 0.22 + 0.4 * bump(a, CARTA[0].t0 - 0.1, 0.8) + 0.06 * Math.sin(a * 5);
  return (
    <g>
      <RuaDia horiz={1060} rua1={1800} faixaX={null} sol={[880, 620]} id="g21rb" />
      <g transform={`translate(${OVB.x} ${OVB.y}) scale(${OVB.s})`} filter="url(#t2)">
        <OvelhaFam id="g21ovb" papel="voce" {...atuaBiblia(a)}
          objFrente={<g transform="translate(0 -100) scale(0.84)"><BibliaMao abre={1} brilho={brilho} a={a} /></g>} />
      </g>
    </g>
  );
};
const camBiblia = (a: number): Cam => [ir(a, P.biblia, P.vinhetas, 1.06, 1.12), 540, 990];
const CartasVoando: React.FC<{ a: number }> = ({ a }) => {
  const p0 = naTela(camBiblia(a), OVB.x, OVB.y - 104 * OVB.s - 30);
  return (
    <g>
      {CARTA.map((c, i) => {
        if (a < c.t0 || a >= c.t1 + 0.32) return null;
        const k = c01((a - c.t0) / (c.t1 - c.t0));
        const e = eio(k);
        const p1 = HUD_POS.cartas[i];
        const x = lerp(p0[0] + (i - 1.5) * 50, p1[0], e), y = lerp(p0[1], p1[1], e) - 4 * 240 * e * (1 - e);
        const s = lerp(0.35, 1, sai(c01(k / 0.6)));
        const rot = lerp(-200 + 60 * i, ROT_HUD[i], sai(k));
        return (
          <g key={i}>
            {[0.08, 0.16].map((d, j) => {
              const kb = eio(c01(k - d));
              const bx = lerp(p0[0] + (i - 1.5) * 50, p1[0], kb), by = lerp(p0[1], p1[1], kb) - 4 * 240 * kb * (1 - kb);
              return <Brilhinho key={j} x={bx} y={by} s={0.6 - j * 0.2} op={0.85 - j * 0.3} rot={a * 120} />;
            })}
            <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`}><CartaHud n={i + 1} rotulo={ROTULOS[i]} brilho={0.8} /></g>
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== g8/g8b · as três histórias (anjo atrás, pessoa sem ver)
const VPOS: [number, number, number][] = [[512, 610, -1.6], [548, 878, 1.2], [512, 1146, -0.9]];
const cenaVinhetas = (a: number) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#f4e5c4" />
    <ellipse cx={540} cy={880} rx={620} ry={760} fill="#fff6dc" opacity={0.85} filter="url(#nev2)" />
    {[0, 1, 2].map((i) => (
      <g key={i} opacity={0.5}>
        <Brilhinho x={[150, 960, 120][i]} y={[470, 760, 1300][i]} s={0.7} cor="#f2c14e" rot={a * 20 + i * 30} />
      </g>
    ))}
    {VPOS.map(([x, y, r], i) => {
      const e0 = P.vinhetas + 0.04 + 0.16 * i;
      const k = Easing.out(Easing.back(1.8))(c01((a - e0) / 0.36));
      if (k <= 0.001) return null;
      const olha = sai(c01((a - (M.so - 0.08 + 0.1 * i)) / 0.25));
      const alerta = c01((a - (M.so + 0.04 + 0.1 * i)) / 0.32);
      return (
        <g key={i} transform={`translate(${f1(x - 90 * (1 - c01((a - e0) / 0.3)))} ${y}) rotate(${r}) scale(${f1(k)})`} opacity={f1(c01((a - e0) / 0.12))}>
          <Vinheta i={i} a={a} olha={olha} alerta={alerta} id={`g21v${i}`} />
        </g>
      );
    })}
  </g>
);
const camVinhetas = (a: number): Cam => [ir(a, P.vinhetas, P.percebeu, 1.03, 1.06), 540, 940];
const camPercebeu = (a: number): Cam => {
  const c = mixCam(camVinhetas(P.percebeu), [1.12, 540, 930], arr(a, P.percebeu, 0.45));
  return [c[0] + 0.03 * c01((a - P.percebeu - 0.45) / 1.4), c[1], c[2]];
};

// ================================================================== g9/g10 · os anjos parados — e foi por você
const OVQ = { x: 540, y: 1350, s: 1.15 };
const atuaQuarta = (a: number): Partial<OvelhaFamProps> => {
  const toca = a > M.voce4 - 0.12;
  return {
    expr: toca ? "doce" : "surpresa",
    olhar: toca ? [0, -4] : [0, -11],
    incl: toca ? 7 : -5,
    vira: 0,
    maoE: [-70, -62],
    maoD: toca ? [16, -116] : [70, -62],
    orelha: 0,
    piscar: pisca(a, [19.6, 21.0]),
  };
};
const cenaQuarta = (a: number) => (
  <g>
    <CeuManha horiz={1300} />
    <Formacao />
    <RuaDia horiz={1300} rua1={1940} faixaX={540} ceu={false} id="g21rq" />
    <g transform={`translate(${OVQ.x} ${OVQ.y}) scale(${OVQ.s})`} filter="url(#t2)">
      <OvelhaFam id="g21ovq" papel="voce" {...atuaQuarta(a)} />
    </g>
  </g>
);
const camQuarta = (a: number): Cam => [ir(a, P.quarta, P.porvoce, 1.0, 1.06), 540, 930];
const camPorVoce = (a: number): Cam => {
  const c = mixCam(camQuarta(P.porvoce), [1.62, 540, 1200], eio(c01((a - P.porvoce) / 0.8)));
  return [c[0] + 0.05 * c01((a - P.porvoce - 0.8) / 1.2), c[1], c[2]];
};
/** a cartinha "?" sai do rastreador, cresce e vira a cena */
const CartaCresce: React.FC<{ a: number }> = ({ a }) => {
  const k = c01((a - P.quarta) / 0.5);
  if (k <= 0 || k >= 1) return null;
  const e = Easing.in(Easing.quad)(k);
  const [x0, y0] = HUD_POS.cartas[3];
  const x = lerp(x0, 540, sai(k)), y = lerp(y0, 900, sai(k));
  const op = 1 - c01((k - 0.5) / 0.5);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(lerp(4, 0, k))}) scale(${f1(1 + 13 * e)})`} opacity={f1(op)}>
      <rect x={-56} y={-56} width={112} height={112} rx={18} fill="#fbf6ea" stroke="#3b2416" strokeWidth={6} />
      <text x={0} y={24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={VERM}>?</text>
    </g>
  );
};

// ================================================================== planos
const hudRastro = (a: number) => <Hud21 a={a} />;
export const PLANOS_GANCHO: Plano[] = [
  // g1 · QUADRO 0 (capa e loop)
  { de: P.q0, cam: CAM_QUADRO0, cena: cenaQ0, hud: (a) => <PlacaQuadro0 a={a} /> },
  // g2 · "Não" — GOLPE 1: hit-stop, o carro para e amassa, clarão dourado, tremor; NÃO FOI SORTE
  { de: P.nao, flash: false, cam: (a) => camNao(a), cena: cenaNao, hud: hudNao },
  // g3 · "Teu anjo da guarda já tava lá" — a câmera abre; o anjinho segura a Kombi; ela segue sem ver
  { de: P.revela, flash: false, cam: (a) => camRevela(a), cena: cenaRevela, hud: hudRevela },
  // g4 · "Tá escrito, Salmo noventa e um" — céu dourado, Jesus à direita; SL 91:11
  { de: P.jesus, xfade: 0.25, cam: (a) => CAM_JESUS(a), cena: cenaJesus, hud: hudJesus },
  // g5 · "Deus manda os anjos dele te guardarem" — os anjinhos voam até a cidade
  { de: P.manda, flash: false, cam: (a) => camManda(a), cena: cenaJesus, hud: hudJesus },
  // g6 · "Te levam nas mãos, pra você não tropeçar" — as mãos de luz a levantam por cima da pedra; SL 91:12
  { de: P.calcada, xfade: 0.25, cam: (a) => camCalcada(a), cena: cenaCalcada, hud: hudCalcada },
  // g7 · "A Bíblia mostra quatro vezes" — 4 cartinhas voam pro rastreador
  { de: P.biblia, xfade: 0.22, cam: (a) => camBiblia(a), cena: cenaBiblia, hud: (a) => <><Hud21 a={a} /><CartasVoando a={a} /></> },
  // g8 · "em que um anjo agiu e a pessoa" — os 3 quadrinhos
  { de: P.vinhetas, xfade: 0.22, cam: (a) => camVinhetas(a), cena: cenaVinhetas, hud: hudRastro },
  // g8b · "só percebeu depois" — viram pra trás: "!"
  { de: P.percebeu, flash: false, cam: (a) => camPercebeu(a), cena: cenaVinhetas, hud: hudRastro },
  // g9 · "E na quarta, os anjos ficaram parados" — a cartinha "?" vira o céu de anjos imóveis
  { de: P.quarta, xfade: 0.22, cam: (a) => camQuarta(a), cena: cenaQuarta, hud: (a) => <><Hud21 a={a} /><CartaCresce a={a} /></> },
  // g10 · "E foi por você" — desce até a ovelha; POR VOCÊ
  {
    de: P.porvoce, flash: false, cam: (a) => camPorVoce(a), cena: cenaQuarta,
    hud: (a) => <><Hud21 a={a} /><Etiqueta x={540} y={560} texto="POR VOCÊ" de={fr(M.voce4 - 0.05)} tam={80} cor="#fffaf0" fundo={VERM} rot={-3} /></>,
  },
];

// ================================================================== som
export const SFX_GANCHO: { t: number; sfx: string; forca?: number }[] = [
  { t: 0.0, sfx: "freada", forca: 0.85 },              // pneu cantando no quadro 0
  { t: NAO, sfx: "impacto_luz", forca: 1 },            // GOLPE 1: o carro para nas mãos de luz
  { t: M.nao + 0.11, sfx: "carimbo", forca: 0.75 },    // NÃO FOI SORTE
  { t: M.teu + 0.08, sfx: "brilho", forca: 0.6 },      // o anjinho aparece
  { t: P.jesus + 0.06, sfx: "coral", forca: 0.45 },    // céu dourado, Jesus
  { t: M.salmo, sfx: "carimbo", forca: 0.6 },          // SL 91:11
  { t: M.anjos - 0.08, sfx: "whoosh", forca: 0.55 },   // os anjinhos saem voando
  { t: M.levam + 0.08, sfx: "carimbo", forca: 0.5 },   // SL 91:12
  { t: SOBE0 + 0.1, sfx: "brilho", forca: 0.4 },       // as mãos levantam a ovelha
  { t: RASTRO.aparece, sfx: "sino", forca: 0.5 },      // rastreador
  { t: M.so + 0.04, sfx: "pop", forca: 0.55 },         // os três "!"
  { t: P.quarta + 0.02, sfx: "whoosh", forca: 0.45 },  // a cartinha "?" cresce
  { t: M.voce4 - 0.05, sfx: "carimbo", forca: 0.6 },   // POR VOCÊ
];
