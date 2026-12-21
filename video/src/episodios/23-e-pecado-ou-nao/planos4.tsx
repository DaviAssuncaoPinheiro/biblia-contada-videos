// Planos do ep. 23 — PARTE 4 (Q5 − 0,12 → T_CTA): Q5 remédio (NÃO É), Jesus fala (J1), Lucas médico, "Remédio não compete com Deus".
//  p1  Q5      "Cinco: tomar remédio pra ansiedade…"  sala da tia: a caixinha de remédio entra na mesinha; a tia, de carimbo erguido, BATE a marca em "remédio";
//                                                     a ovelha (você) se encolhe de ansiedade (suor, tremida); a tia puxa a Bíblia da mão (vai jogar em cima)
//  p2  Q5/R5   "…é falta de fé?" + palpite + "Não."   a tia ARREMESSA a Bíblia em cima da caixinha ("ora que passa"), fecha os olhos; push lento;
//                                                     a ovelha hesita entre as plaquinhas e crava PECADO; VEREDITO "NÃO É PECADO" (hit-stop, tremor): a marca da tia CAI,
//                                                     a Bíblia escorrega pro lado, a tia fica boquiaberta, a ovelha larga as placas e cobre o rosto
//  p3  R5      "Jesus disse:" → J1 "Não são os sãos…"  (virada de página) pátio dos doentes: Jesus entra pela direita e se aproxima do doente na esteira (muleta, faixa)
//  p4  J1      "…mas os doentes."                      close emotional: Jesus põe a mão no ombro do doente; luz suave; o doente sorri (sem golpe)
//  p5  R5b     "E Lucas, o do evangelho, era médico."  Lucas escrevendo; o pergaminho enche; no "médico" a maleta abre e vem a etiqueta CL 4:14
//  p6  R5b     "Remédio não compete com Deus."         a mesinha: caixinha e Bíblia lado a lado, brilho entre as duas; a tia pensa e guarda o carimbo no bolso. Calmo (o CTA entra).
// Todos os instantes vêm das palavras da narração (w/wf).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { acao, amassa, arco, balanco, congela, tremor } from "../../estilo/dinamica";
import { JESUS2, PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, Impacto, ir, mola, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, DT1, ET, INICIO_PARTE, Ov, Plano, Ps, T_VER, w } from "./comum";
import { CarimboMao, CarimboVeredito, CartaoPergunta, MarcaPecado, Plaquinha, SalaTia, Tia } from "./quiz";
import {
  BibliaFechada4, CaixaRemedio4, Cobertor4, FaixaCabeca4, Maleta4, Muleta4, PatioDoentes4, Pena4, PergaminhoEscrito4, Prateleira4,
} from "./elenco4_pecas";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpP = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const L = "#3b2416";
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const camPush = (c0: Cam3, c1: Cam3, ease = Easing.inOut(Easing.quad)) => (a: number, de: number, ate: number): Cam3 => camEntre(a, de, ate, c0, c1, ease);

// ================================================================== âncoras (palavras da narração)
const TV = T_VER[5]; // "Não." — o veredito
const M = {
  cinco: w("Q5", "Cinco:"), tomar: w("Q5", "tomar"), remedio: w("Q5", "remédio"), ansiedade: w("Q5", "ansiedade"), e: w("Q5", "é"),
  falta: w("Q5", "falta"), fe: w("Q5", "fé"),
  jesus: w("R5", "Jesus"), disse: w("R5", "disse:"),
  nao: w("J1", "Não"), sao: w("J1", "são"), saos: w("J1", "sãos"), precisam: w("J1", "precisam"), medico: w("J1", "médico,"), mas: w("J1", "mas"), doentes: w("J1", "doentes."),
  e2: w("R5b", "E"), lucas: w("R5b", "Lucas,"), evangelho: w("R5b", "evangelho,"), era: w("R5b", "era"), medico2: w("R5b", "médico."),
  remedio2: w("R5b", "Remédio"), nao2: w("R5b", "não"), compete: w("R5b", "compete"), com: w("R5b", "com"), deus: w("R5b", "Deus."),
};
const P1 = INICIO_PARTE[4];
const T_P = (90.43 + DT1); // o HUD do palpite abre em fimFala(Q5)-0.25
const T_P2 = (89.3 + DT1), T_P3 = M.jesus - 0.0, T_P4 = (95.3 + DT1), T_P5 = M.e2 - 0.0, T_P6 = M.remedio2 - 0.08;

// ================================================================== a sala da tia (p1/p2/p6)
const FEET = 930;
const TX = 940, TS = 1.55; // tia (espelhada: olha pra esquerda, a mão do carimbo é a que fica do lado da mesinha)
const OX = 350, OS = 1.75; // ovelha ("você")
const BX = 690, BY = 664, BS = 0.85; // caixinha na mesinha (x, base, escala)
const BIB_TOPO: Pt = [BX, BY - 104 * BS - 2]; // Bíblia em cima da caixinha
const BIB_LADO: Pt = [800, 660]; // Bíblia na mesa, ao lado da caixinha
const HIT = M.remedio; // golpe pequeno da tia
const T_WIND = (89.04 + DT1), T_THROW = (89.3 + DT1), T_LAND = (89.66 + DT1); // arremesso da Bíblia

/** posição global de um ponto local da tia (espelhada) */
const tiaG = (p: Pt): Pt => [TX - TS * p[0], FEET + TS * p[1]];
/** posição global de um ponto local da ovelha */
const ovG = (p: Pt): Pt => [OX + OS * p[0], FEET + OS * p[1]];

/** mãos da tia (locais) */
const tiaMaoD = (a: number, aL: number): Pt => {
  const rais: Pt = [125, -320], bate: Pt = [149, -262];
  if (a < HIT + 0.3) {
    const y = acao(a, HIT, rais[1], bate[1], { prep: 0.26, dur: 0.1, recuo: 0.14, sobra: 0.05, assenta: 0.2 });
    const kx = c01((y - rais[1]) / (bate[1] - rais[1]));
    return [lerp(rais[0], bate[0], kx) + 2 * Math.sin(a * 2.3), y + 3 * Math.sin(a * 3.1)];
  }
  if (a < HIT + 0.5) return bate;
  if (a < (89.62 + DT1)) return lerpP(bate, [112, -262], Easing.out(Easing.cubic)(k01(a, HIT + 0.5, HIT + 0.95)));
  if (aL < TV) return lerpP([112, -262], [26, -172], Easing.inOut(Easing.cubic)(k01(a, (89.62 + DT1), (90.05 + DT1))));
  // veredito: o braço despenca, o carimbo fica mole
  return lerpP([26, -172], [96, -150], Easing.out(Easing.back(1.6))(k01(aL, TV, TV + 0.3)));
};
const tiaMaoE = (a: number, aL: number): Pt => {
  const rep: Pt = [-70, -130], arma: Pt = [-112, -215];
  if (a < T_WIND) return [rep[0] + 2 * Math.sin(a * 2.1), rep[1] + 2 * Math.cos(a * 2.6)];
  if (a < T_THROW) return lerpP(rep, arma, Easing.out(Easing.quad)(k01(a, T_WIND, T_THROW)));
  if (a < T_THROW + 0.12) return lerpP(arma, [-16, -178], Easing.in(Easing.quad)(k01(a, T_THROW, T_THROW + 0.12)));
  if (aL < TV) return lerpP([-16, -178], [-26, -168], k01(a, T_THROW + 0.12, T_LAND + 0.2));
  return lerpP([-26, -168], [-60, -122], Easing.out(Easing.cubic)(k01(aL, TV, TV + 0.35)));
};

/** a cena da sala, do Q5 até o fim do veredito (p1 e p2) */
const cenaSala = (a: number) => {
  const aL = congela(a, [TV], 4);
  const depois = aL >= TV;
  // ---------------- caixinha
  const bk = mola(a, P1 + 0.14, { damping: 11, stiffness: 240 });
  const cartela = ir(a, P1 + 0.3, P1 + 0.7, 0, 1, Easing.out(Easing.back(2))) + 0.1 * Math.sin(a * 3) * 0 - 0.18 * Math.exp(-9 * Math.max(0, a - HIT)) * (a > HIT ? 1 : 0);
  const aterra = a >= T_LAND ? Math.exp(-11 * (a - T_LAND)) : 0;
  const bsx = 1 + 0.07 * aterra * Math.cos((a - T_LAND) * 38), bsy = 1 - 0.1 * aterra * Math.cos((a - T_LAND) * 38);
  const treme = depois && aL < TV + 0.5 ? 2.6 * Math.sin((aL - TV) * 70) * Math.exp(-7 * (aL - TV)) : 0;
  // ---------------- Bíblia
  const naMao = a < T_THROW;
  const voa = a >= T_THROW && a < T_LAND;
  const topo = a >= T_LAND && aL < TV + 0.2;
  const escorrega = aL >= TV + 0.2;
  const bibMao = tiaG(tiaMaoE(a, aL));
  let bib: Pt = BIB_TOPO, bibRot = -2;
  if (voa) { const [x, y, ang] = arco(a, T_THROW, T_LAND, [bibMao[0], bibMao[1]], BIB_TOPO, 150, Easing.out(Easing.quad)); bib = [x, y]; bibRot = -18 + 16 * k01(a, T_THROW, T_LAND) + 0 * ang; }
  if (topo) { bib = [BIB_TOPO[0], BIB_TOPO[1] - 7 * aterra * Math.abs(Math.cos((a - T_LAND) * 30))]; bibRot = -2 + 2 * balanco(a, [T_LAND], 3, 3, 6) / 3; }
  if (escorrega) {
    const t0 = TV + 0.2, t1 = TV + 0.62;
    const [x, y] = arco(aL, t0, t1, BIB_TOPO, BIB_LADO, 40, Easing.in(Easing.quad));
    bib = [x, y]; bibRot = lerp(-2, 4, k01(aL, t0, t1)) + 3 * balanco(aL, [t1], 3, 3, 7);
  }
  // ---------------- marca da tia
  const cai = ir(aL, TV + 0.1, TV + 0.78, 0, 1, Easing.in(Easing.quad));
  // ---------------- tia
  const hitD = tiaMaoD(a, aL);
  const [tsx, tsy] = amassa(aL, [HIT, TV], 0.05, 0.3);
  const exprT = aL >= TV ? "espanto" : a >= (89.7 + DT1) ? "olhos-fechados" : a >= HIT - 0.05 ? "sorri" : "firme";
  const viraT = a < (89.7 + DT1) ? 0.5 : aL < TV ? 0.35 : 0.1;
  const inclT = aL < TV ? 3 * Math.sin(a * 1.5) : -5 * Math.exp(-3 * (aL - TV));
  // ---------------- ovelha
  const zFim = aL >= TV;
  const medo = a >= M.tomar + 0.0 && a < HIT - 0.02;
  const susto = a >= HIT - 0.02 && a < HIT + 0.45;
  const ansia = a >= M.ansiedade - 0.12 && a < T_THROW;
  const plac = a >= (89.96 + DT1) && !zFim;
  const exprO = zFim ? (aL < TV + 0.9 ? "medo" : "surpresa") : plac ? (a < (91.2 + DT1) ? "firme" : "feliz") : ansia ? "triste" : susto ? "surpresa" : medo ? "medo" : a >= T_THROW ? "surpresa" : "feliz";
  const trem = ansia ? 2.2 * Math.sin(a * 62) : 0;
  const hesita = (t: number) => {
    // esquerda sobe em 90,55–90,78 (NÃO É), direita em 90,8–91,0 (PECADO), esquerda de novo 91,02–91,18, e crava a direita
    const e = [(90.52 + DT1), (90.78 + DT1)], d = [(90.78 + DT1), (91.0 + DT1)], e2 = [(91.0 + DT1), (91.2 + DT1)];
    if (t < e[0]) return 0;
    if (t < e[1]) return -1;
    if (t < d[1]) return 1;
    if (t < e2[1]) return -1;
    return 1;
  };
  const alvo = plac ? hesita(a) : 0;
  const levanta = plac ? acao(a, T_P, 0, 1, { prep: 0.2, dur: 0.14, recuo: 0.1, sobra: 0.08, assenta: 0.3 }) : 0;
  const yPl = lerp(-62, -150, c01(levanta));
  const subE = alvo === -1 ? -22 : 0, subD = alvo === 1 ? -24 : 0;
  const maoEo: Pt = zFim
    ? lerpP([-92, yPl], [-30, -188], Easing.out(Easing.cubic)(k01(aL, TV, TV + 0.18)))
    : medo ? [-46, -150] : ansia ? [-14 + trem, -104] : plac ? [-92, yPl + subE] : [-70, -62];
  const maoDo: Pt = zFim
    ? aL < TV + 1.0 ? lerpP([92, yPl], [30, -188], Easing.out(Easing.cubic)(k01(aL, TV, TV + 0.18))) : lerpP([30, -188], [66, -150], Easing.out(Easing.cubic)(k01(aL, TV + 1.0, TV + 1.25)))
    : medo ? [46, -150] : ansia ? [14 + trem, -104] : plac ? [92, yPl + subD] : [70, -62];
  const objE = plac ? <g transform="translate(0 0)"><Plaquinha tipo="NAO" s={0.75} on={alvo === -1} rot={-4} /></g> : undefined;
  const objD = plac ? <g><Plaquinha tipo="PECADO" s={0.75} on={alvo === 1} rot={4} /></g> : undefined;
  const [osx, osy] = amassa(aL, [HIT + 0.02, TV], 0.06, 0.3);
  const inclO = zFim ? 6 * Math.exp(-2 * (aL - TV)) : ansia ? 5 + 2 * Math.sin(a * 40) : plac ? -6 * Math.sin(Math.PI * c01((a - (90.4 + DT1)) / 0.7)) : 0;
  const olhoO: Pt = a < M.tomar ? [24, -10] : plac ? [26, -4] : [28, -6];
  // placas caindo (veredito)
  const caindo = (lado: -1 | 1) => {
    const t0 = TV, t1 = TV + 0.75;
    const hand = ovG(lado < 0 ? [-92, yPl] : [92, yPl]);
    const [x, y] = arco(aL, t0, t1, hand, [hand[0] + lado * 90, 1180], -50, Easing.in(Easing.quad));
    return <g transform={`translate(${x} ${y}) rotate(${lado * 100 * k01(aL, t0, t1)}) scale(1.31)`}><Plaquinha tipo={lado < 0 ? "NAO" : "PECADO"} s={0.75} /></g>;
  };
  const suor = a > M.ansiedade - 0.05 && a < T_THROW + 0.15;
  return (
    <V>
      <SalaTia a={a} />
      {/* caixinha de remédio (na mesinha) */}
      {bk > 0 && (
        <g transform={`translate(${BX + treme} ${BY}) scale(${bk * bsx} ${bk * bsy})`} filter="url(#t2)"><CaixaRemedio4 s={BS} cartela={c01(cartela)} /></g>
      )}
      <MarcaPecado a={a} de={HIT} x={BX} y={BY - 46} s={0.42} rot={-9} cai={cai} />
      {a >= T_LAND - 0.01 && <Poeira a={a} de={T_LAND} x={BIB_TOPO[0]} y={BIB_TOPO[1] + 14} s={0.5} />}
      {(voa || topo || escorrega) && <g transform={`translate(${bib[0]} ${bib[1] + 8}) rotate(${bibRot})`} filter="url(#t2)"><BibliaFechada4 s={0.95} /></g>}
      {escorrega && aL >= TV + 0.62 && <Impacto a={aL} de={TV + 0.62} x={BIB_LADO[0]} y={BIB_LADO[1] - 20} r={36} n={7} />}
      {/* tia (espelhada) */}
      <g filter="url(#t2)">
        <Tia id="tia4" x={TX} y={FEET} s={TS} a={aL} esp ss={[tsx, tsy * (1 + 0.012 * Math.sin(a * 3))]} expr={exprT} vira={viraT} incl={inclT}
          maoD={hitD} maoE={tiaMaoE(a, aL)} carimbo={a < 101} carimboRot={a < HIT - 0.05 ? -4 : 0}
          objE={naMao ? <g transform="translate(-4 -2)"><BibliaFechada4 s={0.62} rot={-8} /></g> : undefined} />
      </g>
      {/* ovelha ("você") */}
      <g filter="url(#t2)">
        <Ov id="ov4" a={aL} k={5} x={OX} y={FEET} s={OS} ss={[osx, osy * (1 + 0.013 * Math.sin(a * 2.8))]} expr={exprO as "feliz"} olho={olhoO} incl={inclO} reacao={susto}
          orelha={ansia ? 0.8 : zFim ? 0.6 : 0.1} maoE={maoEo} maoD={maoDo} objE={objE} objD={objD} />
      </g>
      {zFim && aL < TV + 0.8 && caindo(-1)}
      {zFim && aL < TV + 0.8 && caindo(1)}
      {suor && [0, 1, 2].map((i) => {
        const t = (a - M.ansiedade + 0.05 - i * 0.16) % 0.55;
        const p = c01(t / 0.55), ok = a - M.ansiedade + 0.05 > i * 0.16;
        return ok ? <path key={i} transform={`translate(${OX + 98 + i * 30 + 6 * Math.sin(i)} ${FEET - 312 + p * 70 - i * 14}) scale(${1.3 - 0.4 * p})`} opacity={1 - p * 0.7}
          d="M0 -12 q10 15 0 22 q-10 -7 0 -22 z" fill="#bfdcea" stroke={L} strokeWidth={3} strokeLinejoin="round" /> : null;
      })}
      {a >= P1 + 0.3 && <CartaoPergunta n={5} a={a} de={P1 + 0.3} sai={T_P} x={1330} y={205} s={0.6} />}
      <CarimboVeredito tipo="NAO" a={a} de={TV} x={790} y={325} s={0.78} rot={-6} />
    </V>
  );
};

// ================================================================== o pátio dos doentes (p3/p4)
const GY = 985, JSC = 1.7;
const JX0 = 2180, JX1 = 1195, JX2 = 1090;
const T_ENTRA0 = M.jesus - 0.05, T_ENTRA1 = M.disse + 0.35;
const jx = (a: number) => {
  if (a < T_ENTRA0) return JX0;
  if (a < T_ENTRA1) return lerp(JX0, JX1, Easing.out(Easing.cubic)(k01(a, T_ENTRA0, T_ENTRA1)));
  return lerp(JX1, JX2, Easing.inOut(Easing.quad)(k01(a, T_ENTRA1 + 0.1, M.mas)));
};
const DX = 760, DY = 1140, DS = 1.7; // doente sentado na esteira (pés fora da tela)
const MAO_OMBRO: Pt = [-150, -133]; // mão esquerda de Jesus no ombro do doente (local de Jesus em JX2)
const cenaDoentes = (a: number) => {
  const x = jx(a);
  const andando = a > T_ENTRA0 && a < T_ENTRA1 + 0.1;
  const bob = andando ? 12 * Math.abs(Math.sin((a - T_ENTRA0) * Math.PI * 3.4)) * (1 - k01(a, T_ENTRA1 - 0.3, T_ENTRA1 + 0.1)) : 0;
  const falando = a >= M.nao - 0.05 && a < M.doentes + 0.95;
  const bJ = falando ? boca(a, "J1") : 0;
  // gesto: mão esquerda aberta pro doente ("não são os sãos…"), depois pousa no ombro em "mas os doentes"
  const toca = Easing.inOut(Easing.cubic)(k01(a, M.medico + 0.1, M.mas + 0.28));
  const abre = Easing.out(Easing.back(1.4))(k01(a, M.nao - 0.1, M.nao + 0.3));
  const mE0: Pt = andando ? [-66, -128 + 10 * Math.sin((a - T_ENTRA0) * 10)] : lerpP([-66, -128], [-104, -176], abre);
  const mE: Pt = lerpP(mE0, MAO_OMBRO, toca);
  const mD: Pt = andando ? [66, -128 - 10 * Math.sin((a - T_ENTRA0) * 10)] : lerpP([66, -128], [60, -168 + 6 * Math.sin(a * 2)], abre);
  const exprJ = a < M.nao - 0.05 ? "calmo" : a < M.doentes + 0.95 ? (bJ > 0 ? "fala" : "calmo") : "sorri";
  const inclJ = -9 * toca + (a > M.doentes + 0.4 ? -2 * Math.sin((a - M.doentes) * 2) : 0);
  const viraJ = -0.5;
  // doente: cabeça baixa → levanta quando Jesus diz "sãos" → chora/sorri com a mão no ombro
  const ergue = Easing.out(Easing.cubic)(k01(a, M.saos - 0.1, M.precisam + 0.2));
  const sorri = k01(a, M.mas + 0.35, M.doentes + 0.5);
  const exprD = sorri > 0.3 ? "sorri" : a > M.saos ? "triste" : "triste";
  const inclD = lerp(11, 0, ergue) + 1.5 * Math.sin(a * 1.4);
  const lagr = a > M.precisam ? (1 - sorri) * 0.7 * k01(a, M.precisam, M.medico) : 0;
  const respD = 0.012 * Math.sin(a * 2.2);
  const mDd: Pt = lerpP([50, -100], [56, -188], Easing.out(Easing.cubic)(k01(a, M.mas + 0.3, M.doentes - 0.05)));
  // muleta: balança de leve, olha
  const balM = 2.5 * Math.sin(a * 1.7);
  const mulher = 0.012 * Math.sin(a * 2 + 1);
  return (
    <V>
      <PatioDoentes4 a={a} />
      {/* figuras do fundo (menores, mais ao longe) */}
      <g filter="url(#t2)">
        <Ps id="d4w" a={a} k={7} x={540} y={868} s={1.05} ss={[1, 1 + mulher]} tunica="#c98a8f" faixa="#8a5631" mulher cabeloTipo="longo" cabelo="#4a2f1e" pele={PELE.morena}
          expr="triste" vira={0.4} incl={-4 + 3 * Math.sin(a * 1.3)} maoE={[-30, -120]} maoD={[34, -118]} frente={<FaixaCabeca4 incl={-4} vira={0.4} />} />
        <Ps id="d4c" a={a} k={9} x={1560} y={852} s={0.95} ss={[1, 1 - mulher]} tunica="#8fb0a6" faixa="#8a5631" cabeloTipo="curto" cabelo="#5a3923" pele={PELE.clara}
          expr="calmo" vira={-0.5} maoE={[-44, -168]} maoD={[26, -92]} />
      </g>
      {/* luz suave no toque */}
      {a > M.mas + 0.25 && (
        <g opacity={0.8 * k01(a, M.mas + 0.25, M.mas + 0.8)}>
          <ellipse cx={850} cy={690} rx={300} ry={230} fill="#fff1b8" filter="url(#bri2)" opacity={0.7} />
        </g>
      )}
      {/* homem de muleta (à esquerda) */}
      <g filter="url(#t2)">
        <Ps id="d4m" a={a} k={4} x={268} y={GY} s={1.6} ss={[1, 1 + mulher]} tunica="#b9a58a" faixa="#8a5631" cabeloTipo="curto" cabelo="#5a3923" barba="curta" pele={PELE.morena}
          expr={a > M.jesus ? "espanto" : "triste"} vira={0.45} incl={balM} maoD={[56, -112]} maoE={[-60, -120]} rot={balM * 0.4}
          objD={<g transform="translate(0 4)"><Muleta4 /></g>} />
      </g>
      {/* doente na esteira: cobertor por cima do corpo */}
      <g filter="url(#t2)">
        <Ps id="d4d" a={a} k={11} x={DX} y={DY} s={DS} ss={[1, 1 + respD]} tunica="#b9a58a" faixa="#8a5631" cabeloTipo="curto" cabelo="#4a2f1e" pele="#ecd0b4"
          expr={exprD as "triste"} vira={0.55} incl={inclD} lagrima={lagr} maoE={[-52, -100]} maoD={mDd} frente={<FaixaCabeca4 incl={inclD} vira={0.55} />} />
      </g>
      <Cobertor4 x={DX + 20} y0={930} resp={7 * Math.sin(a * 2.2)} />
      {/* Jesus à direita */}
      <g filter="url(#t2)">
        <Ps id="d4j" a={a} k={3} x={x} y={GY - bob} s={JSC} ss={[1, 1 + 0.008 * Math.sin(a * 2.4)]} {...JESUS2} expr={exprJ as "fala"} boca={bJ} vira={viraJ} incl={inclJ}
          maoE={mE} maoD={mD} rot={andando ? 1.8 * Math.sin((a - T_ENTRA0) * 10) : 0} />
      </g>
      {a > M.mas + 0.25 && <g opacity={k01(a, M.mas + 0.25, M.mas + 0.8)}><Brilhos a={a} pts={[[700, 520, 14], [960, 600, 10], [830, 470, 9], [1010, 780, 12]]} /></g>}
      {a > T_ENTRA1 - 0.25 && a < T_ENTRA1 + 0.45 && <Poeira a={a} de={T_ENTRA1 - 0.25} x={x} y={GY + 4} s={1.1} />}
    </V>
  );
};

// ================================================================== Lucas (p5)
const LCX = 700, LCY = 1065, LCS = 1.75;
const DESK_Y = 800;
const cenaLucas = (a: number) => {
  const escreve = a < M.evangelho + 0.1 ? 1 : 0;
  const kTxt = ir(a, P1 * 0 + T_P5, M.evangelho + 0.1, 0.05, 1, (x) => x);
  const levanta = k01(a, M.evangelho + 0.05, M.evangelho + 0.4);
  const abre = Easing.out(Easing.back(1.7))(k01(a, M.medico2 - 0.12, M.medico2 + 0.3));
  const vira = lerp(0.25, 0.7, Easing.inOut(Easing.cubic)(k01(a, M.era - 0.12, M.era + 0.2)));
  // pena: vai e vem enquanto escreve; levanta; depois aponta a maleta
  const penaX = 52 + 24 * Math.sin(a * 9) * escreve + 10 * Math.sin(a * 2.3);
  const mD: Pt = a < M.evangelho + 0.1 ? [penaX, -156 + 3 * Math.sin(a * 18)]
    : a < M.era - 0.05 ? lerpP([52, -156], [70, -218], Easing.out(Easing.cubic)(levanta))
      : lerpP([70, -218], [150, -190], Easing.out(Easing.back(1.5))(k01(a, M.era, M.medico2 + 0.05)));
  const exprL = a < M.evangelho - 0.1 ? "calmo" : "sorri";
  const inclL = a < M.evangelho ? 9 : lerp(9, -3, levanta);
  const chama = 1 + 0.12 * Math.sin(a * 17) + 0.06 * Math.sin(a * 29);
  const brilhoPerg = a > M.evangelho - 0.05 ? Math.sin(Math.PI * k01(a, M.evangelho - 0.05, M.evangelho + 0.9)) : 0;
  return (
    <V>
      {/* parede, chão, janela */}
      <rect x={-200} y={-200} width={2320} height={1020} fill="#ecd7ae" />
      {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-200 + i * 92} y={-200} width={30} height={1020} fill="#e0c597" opacity={0.35} />)}
      <rect x={-200} y={760} width={2320} height={22} fill="#d9b98c" stroke={L} strokeWidth={4} />
      <rect x={-200} y={782} width={2320} height={520} fill="#bf8f61" />
      <path d="M-200 900 L2120 900 M-200 1040 L2120 1040" stroke={L} strokeWidth={2.6} opacity={0.2} />
      <g filter="url(#t2)">
        <path d="M200 560 L200 300 Q200 190 330 190 Q460 190 460 300 L460 560 Z" fill="#cfe4ef" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M330 190 L330 560 M200 400 L460 400" stroke={L} strokeWidth={4.4} />
        <ellipse cx={300} cy={300} rx={50} ry={20} fill="#fffaf0" opacity={0.85} />
        <rect x={176} y={556} width={308} height={22} rx={6} fill="#8b5a35" stroke={L} strokeWidth={4} />
        {/* prateleiras com potes e ervas */}
        <g transform="translate(1000 420)"><Prateleira4 w={760} a={a} /></g>
        <g transform="translate(1040 640)"><Prateleira4 w={700} a={a + 3} /></g>
        <path d="M640 150 L640 250 M610 250 Q640 230 670 250 L660 330 L620 330 Z" stroke={L} strokeWidth={3.6} fill="#9dbb7c" />
      </g>
      {/* Lucas atrás da mesa */}
      <g filter="url(#t2)">
        <Ps id="lucas4" a={a} k={6} x={LCX} y={LCY} s={LCS} ss={[1, 1 + 0.008 * Math.sin(a * 2.1)]} tunica="#7a9a8e" faixa="#8a5631" cabeloTipo="curto" cabelo="#4a2f1e" barba="curta" pele={PELE.media}
          expr={exprL as "calmo"} vira={vira} incl={inclL} maoE={[-70, -160]} maoD={mD}
          objD={<g transform="translate(0 4) scale(0.9)"><Pena4 /></g>} />
      </g>
      {/* mesa */}
      <g filter="url(#t2)">
        <path d={`M380 ${DESK_Y - 30} L1090 ${DESK_Y - 38} L1120 ${DESK_Y + 10} L350 ${DESK_Y + 16} Z`} fill="#b9814f" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
        <path d={`M370 ${DESK_Y + 16} L1100 ${DESK_Y + 10} L1100 1100 L370 1100 Z`} fill="#8b5a35" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
        <path d={`M420 ${DESK_Y + 60} L1050 ${DESK_Y + 56} M420 ${DESK_Y + 160} L1050 ${DESK_Y + 156}`} stroke={L} strokeWidth={2.6} opacity={0.3} />
        <g transform={`translate(520 ${DESK_Y - 22})`}><PergaminhoEscrito4 k={kTxt} brilho={brilhoPerg} /></g>
        {/* tinteiro e vela */}
        <g transform={`translate(430 ${DESK_Y - 28})`}>
          <path d="M-22 0 L-26 -34 Q0 -42 26 -34 L22 0 Z" fill="#2e1c12" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
          <rect x={-10} y={-48} width={20} height={14} rx={3} fill="#c08350" stroke={L} strokeWidth={3} />
        </g>
        <g transform={`translate(1040 ${DESK_Y - 40})`}>
          <rect x={-16} y={-70} width={32} height={70} rx={6} fill="#fffaf0" stroke={L} strokeWidth={4} />
          <path d="M0 -70 L0 -78" stroke={L} strokeWidth={3} />
          <g transform={`translate(0 -86) scale(${chama} ${chama * 1.1})`}><path d="M0 -26 C14 -8 12 10 0 12 C-12 10 -14 -8 0 -26 Z" fill="#f4b84a" stroke={L} strokeWidth={3} /></g>
        </g>
        {/* maleta de médico */}
        <g transform={`translate(905 ${DESK_Y - 28})`}><Maleta4 s={0.85} abre={abre} a={a} /></g>
      </g>
      {a > M.medico2 - 0.1 && <Brilhos a={a} pts={[[905, 560, 18], [840, 600, 12], [980, 590, 13]]} />}
      {a > M.medico2 - 0.1 && <Impacto a={a} de={M.medico2 - 0.05} x={905} y={650} r={70} n={9} />}
      {ET("CL 4:14", M.medico2 - 0.05, 1330, 420, 64, -3)}
    </V>
  );
};

// ================================================================== o gesto final: caixinha + Bíblia lado a lado (p6)
const TXF = 1040; // no plano final a tia fica mais à direita (a Bíblia e a caixinha ficam à vista)
const cenaFinal = (a: number) => {
  const t0 = T_P6;
  const glow = Easing.inOut(Easing.quad)(k01(a, M.compete - 0.1, M.deus + 0.15));
  const pico = a > M.deus ? Math.exp(-3 * (a - M.deus)) : 0;
  const ping = glow * (0.85 + 0.15 * Math.sin(a * 4)) + 0.6 * pico;
  // tia pensa (mão livre no queixo), depois guarda o carimbo no bolso
  const pensa = Easing.out(Easing.back(1.3))(k01(a, t0 + 0.12, t0 + 0.5));
  const guarda = Easing.inOut(Easing.cubic)(k01(a, M.deus + 0.1, M.deus + 0.42));
  const solta = a >= M.deus + 0.4;
  const mD0: Pt = [70, -132];
  const mD: Pt = lerpP(mD0, [22, -104], guarda);
  const mE: Pt = lerpP([-60, -122], [-12, -246], pensa);
  const exprT = a < t0 + 0.12 ? "triste" : a < M.deus - 0.05 ? "calmo" : "sorri";
  const viraT = 0.45;
  const exprO = a < M.compete ? "feliz" : "ri";
  const inclT = a < M.deus ? -3 * pensa : -3 + 6 * k01(a, M.deus, M.deus + 0.6);
  const [osx, osy] = amassa(a, [M.deus], 0.04, 0.4);
  return (
    <V>
      <SalaTia a={a} />
      {/* brilho suave entre os dois */}
      <g opacity={c01(ping)}>
        <ellipse cx={745} cy={600} rx={230 + 50 * pico} ry={140 + 24 * pico} fill="#ffe9a0" filter="url(#bri2)" opacity={0.95} />
      </g>
      <g transform={`translate(${BX} ${BY})`} filter="url(#t2)"><CaixaRemedio4 s={BS} cartela={0.95} /></g>
      <g transform={`translate(${BIB_LADO[0]} ${BIB_LADO[1] + 8}) rotate(4)`} filter="url(#t2)"><BibliaFechada4 s={0.95} /></g>
      {ping > 0.25 && <Brilhos a={a} pts={[[700, 520, 15], [790, 560, 11], [745, 480, 9], [850, 610, 10]]} />}
      <g filter="url(#t2)">
        <Tia id="tia4" x={TXF} y={FEET} s={TS} a={a} esp ss={[1, 1 + 0.012 * Math.sin(a * 3)]} expr={exprT} vira={viraT} incl={inclT}
          maoD={mD} maoE={mE} carimbo={!solta} carimboRot={0} />
      </g>
      {/* bolso da tia (ela guarda o carimbo) */}
      <g transform={`translate(${TXF} ${FEET}) scale(${-TS} ${TS})`} filter="url(#t2)">
        {solta && <g transform="translate(22 -92)"><CarimboMao s={0.34} /></g>}
        <path d="M2 -118 L44 -118 L44 -90 Q44 -80 34 -80 L12 -80 Q2 -80 2 -90 Z" fill="#5f7fb0" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M7 -112 L39 -112" stroke={L} strokeWidth={2} strokeDasharray="3 5" opacity={0.6} />
      </g>
      <g filter="url(#t2)">
        <Ov id="ov4" a={a} k={5} x={OX} y={FEET} s={OS} ss={[osx, osy * (1 + 0.013 * Math.sin(a * 2.8))]} expr={exprO as "feliz"} olho={[28, -6]} incl={-4 + 3 * Math.sin(a * 1.6)}
          maoE={[-70, -62]} maoD={[lerp(70, 92, pensa), lerp(-62, -150, ir(a, M.deus, M.deus + 0.28, 0, 1, Easing.out(Easing.back(1.8))))]} orelha={0} />
      </g>
    </V>
  );
};

// ================================================================== planos
export const PLANOS_4: Plano[] = [
  // p1 — Q5: a caixinha entra, a tia bate a marca, a ovelha treme de ansiedade
  { de: P1, cena: cenaSala, cam: camPush([1, 960, 540], [1.06, 930, 560]) },
  // p2 — arremesso da Bíblia, palpite (push lento), VEREDITO com hit-stop e tremor
  {
    de: T_P2,
    cena: cenaSala,
    cam: (a, de, ate) => {
      const base = camEntre(a, de, TV - 0.04, [1.1, 880, 590], [1.17, 850, 580]);
      if (a < TV - 0.04) return base;
      const soco = camEntre(a, TV - 0.04, TV + 0.16, base, [1.22, 840, 570], Easing.out(Easing.cubic));
      return a < TV + 0.16 ? soco : camEntre(a, TV + 0.16, ate, [1.22, 840, 570], [1.19, 850, 580]);
    },
    tremor: (a) => tremor(a, [TV], 15, 0.42),
  },
  // p3 — "Jesus disse:" + início de J1: pátio dos doentes, Jesus entra pela direita
  { de: T_P3, virada: true, cena: cenaDoentes, cam: camPush([1, 1000, 560], [1.12, 1000, 590]) },
  // p4 — J1 (mas os doentes): close, a mão no ombro
  { de: T_P4, cena: cenaDoentes, cam: camPush([1.55, 940, 615], [1.68, 930, 630], Easing.inOut(Easing.sin)) },
  // p5 — Lucas, o médico
  { de: T_P5, cena: cenaLucas, cam: camPush([1.3, 760, 640], [1.42, 840, 640]) },
  // p6 — remédio não compete com Deus (calmo; o CTA entra em T_CTA)
  { de: T_P6, cena: cenaFinal, cam: camPush([1.12, 800, 600], [1.38, 760, 640], Easing.inOut(Easing.sin)) },
];

export const APOIO_4: Ap[] = [
  { t: P1 + 0.06, txt: "*REMÉDIO* PRA ANSIEDADE" },
  { t: TV - 0.1, txt: "*NÃO* É PECADO" },
  { t: M.jesus - 0.1, txt: "*JESUS* DISSE:" },
  { t: M.precisam - 0.1, txt: "QUEM PRECISA DE *MÉDICO*?" },
  { t: M.mas - 0.1, txt: "OS *DOENTES*" },
  { t: M.lucas - 0.1, txt: "LUCAS ERA *MÉDICO*" },
  { t: M.remedio2 - 0.1, txt: "REMÉDIO NÃO COMPETE COM *DEUS*" },
];

export const SFX_4: { t: number; sfx: string; forca?: number }[] = [
  { t: P1 + 0.14, sfx: "pop", forca: 0.5 },
  { t: P1 + 0.3, sfx: "whoosh", forca: 0.3 },
  { t: HIT, sfx: "carimbo", forca: 0.5 },
  { t: T_THROW, sfx: "whoosh", forca: 0.3 },
  { t: T_LAND, sfx: "tum", forca: 0.5 },
  { t: T_P, sfx: "pop", forca: 0.3 },
  { t: TV, sfx: "carimbo_forte", forca: 1 },
  { t: TV + 0.62, sfx: "tum", forca: 0.4 },
  { t: T_P3, sfx: "pagina", forca: 0.5 },
  { t: M.mas + 0.28, sfx: "luz", forca: 0.4 },
  { t: T_P5 + 0.1, sfx: "caneta", forca: 0.4 },
  { t: M.medico2 - 0.05, sfx: "pop", forca: 0.5 },
  { t: M.medico2 + 0.05, sfx: "tilintar", forca: 0.45 },
  { t: M.deus, sfx: "coral_brilho", forca: 0.45 },
  { t: M.deus + 0.4, sfx: "pano", forca: 0.4 },
];
