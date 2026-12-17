// CENA 2 · AS BOAS (8,05–16,9 s) — "Na tua barriga moram trilhões de bactérias boas. Quando ele chega, elas levantam a mão:
// 'a gente mora aqui, a gente te protege!'"
// Planos (tempo GLOBAL `a`; toda ação forte ancorada em palavra()):
//  P1 (entra no chicote → 9,45) travelling rápido pela Vila Flora viva, freando; Glóbi repórter anda de costas falando no mic
//     (selo AO VIVO); em "moram" ele apresenta a vila com a mão; uma Florinha dá "photobomb" pulando e acenando.
//  P2 (9,45 → 11,75) "trilhões": contador rola 1 → 1.000 → 1 MILHÃO → 1 BILHÃO → 38 TRILHÕES; a câmera ABRE (zoom-out com
//     mola) e a multidão brota em cascata em todo canto (calçada, telhados, postes); Glóbi fica tonto contando;
//     "boas": TODAS acenam, coraçõezinhos, título "BACTÉRIAS BOAS".
//  P3 (11,75 → 13,0) "Quando ele chega": a sombra cobre a vila, todo mundo olha pra cima, quem está no meio foge em pânico;
//     a câmera desce junto com o Capitão que cai do teto e POUSA em "chega" (hit-stop, estrela, tremor, poeira, todo mundo pula).
//  P4 (13,0 → 14,0) "levantam a mão": ola de mãos correndo da frente do Capitão até o fundo; câmera acompanha a onda;
//     o Glóbi também levanta a mão (aluno).
//  P5 (14,0 → 15,05) "a gente mora aqui": entrevista — o Glóbi estende o mic pra Florinha que ergue a placa LAR DOCE LAR
//     na frente da casinha dela; corações saem da chaminé em "aqui"; o Capitão olha com cara de paisagem.
//  P6 (15,05 → fim) "a gente te protege!": a guarda de vigias forma a parede de escudos em cascata; a Infecta chega de
//     fininho, o muro dá o tranco em "protege" e ela sai voando até virar uma estrelinha no céu; Glóbi comemora.
import React from "react";
import { C, Cam, Risquinhos, Camera, Em, Expr, Pt, acao, amassa, arco, c01, camEntre, entrada, lerp, mola, piscar, respira, saida, suave, tagarela, tremor } from "../../base";
import { Brilhinho, Contador, Estrela, Tontura, TituloImpacto, h01, hE } from "../../fx";
import { CapitaoCapsula, Florinha, GlobiReporter, Infecta } from "../elenco";
import type { EstadoFlorinha, PoseCapitao, TipoFlorinha } from "../elenco";
import { VILA, VilaFlora } from "../cenarios";
import { CENAS, fala, palavra } from "../roteiro";
import { CoracaoPop, MiniFlora, Onoma, PoeiraPouso, SeloAoVivo } from "./c2_pecas";

/* ------------------------------------------------------------------ TEMPOS (âncoras) */
const T0 = CENAS.c2[0];
const F3 = fala(3), F4 = fala(4);
const T_MORAM = palavra("moram"), T_TRI = palavra("trilhões"), T_BOAS = palavra("boas");
const T_QUANDO = palavra("quando"), T_CHEGA = palavra("chega", 2), T_LEV = palavra("levantam");
const T_GENTE1 = palavra("gente", 1), T_AQUI = palavra("aqui"), T_GENTE2 = palavra("gente", 2), T_PROT = palavra("protege");
const S2 = T_TRI - 0.08; // a câmera abre
const S3 = T_QUANDO - 0.08; // corte: sombra
const S4 = T_LEV - 0.11; // corte: ola
const S5 = T_GENTE1 - 0.15; // corte: entrevista / placa
const S6 = T_GENTE2 - 0.14; // corte: parede de escudos
const HITS = [T_CHEGA, T_PROT];
const T_QUEDA = T_CHEGA - 0.36; // o Capitão entra caindo
const T_LEVANTA = T_CHEGA + 0.55; // sai do pouso
const T_VOA = T_PROT; // a Infecta é arremessada
const T_PING = T_PROT + 0.78; // vira estrelinha
/** hit-stop de 4 quadros nos impactos SEM atrasar o resto da cena (o tempo local congela e depois alcança o áudio) */
const hitStop = (a: number) => { for (const h of HITS) if (a >= h && a < h + 4 / 30) return h; return a; };

/* ------------------------------------------------------------------ MAPA DO MUNDO (Vila Flora) */
const ROWS = [{ y: 872, s: 0.62 }, { y: 925, s: 0.8 }, { y: 990, s: 0.95 }];
const XC = 1700; // pouso do Capitão
const XD = 2050; // Florinha da placa (casinha coco x 2050 atrás dela)
const XG5 = 2275; // Glóbi entrevistando (P5)
const XG6 = 1890; // Glóbi no P6
const MUROX = [2190, 2282, 2374, 2466, 2558];
const XI0 = 3200, XI1 = 2752; // Infecta entra de fininho

type Memb = { x0: number; row: 0 | 1 | 2; seed: number; tipo: TipoFlorinha; dir: number; anda: boolean; muro?: number; dona?: boolean; photo?: boolean };
const MEMBROS: Memb[] = (() => {
  const L: Memb[] = [];
  let sd = 1;
  for (let x = 640; x <= 3120; x += 158, sd++) L.push({ x0: x + hE(sd, 1, -30, 30), row: 0, seed: sd, tipo: h01(sd, 2) > 0.5 ? "coco" : "bacilo", dir: h01(sd, 3) > 0.5 ? 1 : -1, anda: h01(sd, 4) > 0.62 });
  for (let x = 735; x <= 3050; x += 240, sd++) {
    if (Math.abs(x - XD) < 140) continue;
    L.push({ x0: x + hE(sd, 1, -25, 25), row: 1, seed: sd, tipo: h01(sd, 2) > 0.5 ? "coco" : "bacilo", dir: h01(sd, 3) > 0.5 ? 1 : -1, anda: h01(sd, 4) > 0.55 });
  }
  L.push({ x0: XD, row: 1, seed: 40, tipo: "bacilo", dir: 1, anda: false, dona: true });
  [760, 1180, 1530, 1880, 2440, 2700].forEach((x, i) =>
    L.push({ x0: x, row: 2, seed: 50 + i, tipo: i % 2 ? "coco" : "bacilo", dir: i % 2 ? -1 : 1, anda: false, muro: i === 0 ? undefined : i - 1, photo: i === 1 }));
  return L;
})();

/** minis (multidão infinita): calçada (2 fileiras), telhados, postes */
type Mini = { x: number; y: number; s: number; seed: number; tp: number };
const MINIS: Mini[] = (() => {
  const L: Mini[] = [];
  const tp = (x: number, i: number) => T_TRI + 0.04 + Math.abs(x - 1950) * 0.00022 + h01(i, 9) * 0.14;
  let i = 100;
  for (let x = 700; x <= 3160; x += 44, i++) L.push({ x: x + hE(i, 1, -8, 8), y: 812, s: 0.28, seed: i, tp: tp(x, i) });
  for (let x = 722; x <= 3160; x += 46, i++) L.push({ x: x + hE(i, 1, -8, 8), y: 838, s: 0.34, seed: i, tp: tp(x, i) });
  for (const c of VILA.casas) {
    if (c.x < 600 || c.x > 3200) continue;
    const alt = c.tipo === "coco" ? 250 : c.tipo === "bacilo" ? 175 : 265;
    for (const d of c.tipo === "duplo" ? [-70, 10, 90] : [-38, 38]) { L.push({ x: c.x + d, y: VILA.calcada - alt + 18 + Math.abs(d) * 0.35, s: 0.36, seed: i, tp: tp(c.x, i) + 0.05 }); i++; }
  }
  for (const [lx, ly] of VILA.lampadas) { if (lx > 600 && lx < 3200) { L.push({ x: lx, y: ly - 18, s: 0.3, seed: i, tp: tp(lx, i) + 0.08 }); i++; } }
  return L;
})();

/* ------------------------------------------------------------------ CÂMERA */
const camera = (a: number): Cam => {
  if (a < S2) return camEntre(a, 7.72, S2, { x: 640, y: 655, z: 1.3 }, { x: 1640, y: 640, z: 1.22 }, saida);
  if (a < S3) {
    const A: Cam = { x: 1640, y: 640, z: 1.22 }, B: Cam = { x: 1950, y: 600, z: 0.8 };
    if (a < S2 + 0.7) {
      const k = mola(a, S2, 8, 6.5); // abre com passa-do-ponto
      return { x: lerp(A.x!, B.x!, k), y: lerp(A.y!, B.y!, k), z: lerp(A.z!, B.z!, k), rot: 0 };
    }
    return camEntre(a, S2 + 0.7, S3, B, { x: 2030, y: 592, z: 0.86 }, suave);
  }
  if (a < S4) {
    if (a < T_CHEGA) return camEntre(a, S3, T_CHEGA, { x: 1700, y: 560, z: 1.2, rot: -1.5 }, { x: 1706, y: 742, z: 1.35 }, entrada);
    return camEntre(a, T_CHEGA, S4, { x: 1706, y: 742, z: 1.35 }, { x: 1716, y: 738, z: 1.42 }, suave);
  }
  if (a < S5) return camEntre(a, S4, S5, { x: 1860, y: 725, z: 1.15 }, { x: 2400, y: 718, z: 1.18 }, suave);
  if (a < S6) return camEntre(a, S5, S6, { x: 1905, y: 765, z: 1.38 }, { x: 1950, y: 755, z: 1.48 }, suave);
  // P6: apertado no muro; no tranco a câmera abre e sobe acompanhando a Infecta voando
  const M0: Cam = { x: 2470, y: 800, z: 1.4 }, M1: Cam = { x: 2500, y: 800, z: 1.47 };
  if (a < T_PROT + 0.13) return camEntre(a, S6, T_PROT + 0.13, M0, M1, suave);
  if (a < T_PING) return camEntre(a, T_PROT + 0.13, T_PING, M1, { x: 2400, y: 640, z: 0.95 }, saida);
  return camEntre(a, T_PING, 17.0, { x: 2400, y: 640, z: 0.95 }, { x: 2410, y: 632, z: 0.98 }, suave);
};

/* ------------------------------------------------------------------ POSIÇÃO DE CADA FLORINHA */
const deriva = (m: Memb, a: number) => (m.anda ? m.dir * 36 * (Math.min(a, S3) - 10.4) : 0);
const zona = [130, 240, 270];
const posX = (m: Memb, aL: number) => {
  if (m.dona) return XD;
  const xb = m.x0 + deriva(m, aL);
  if (aL < S3) return xb;
  if (m.muro !== undefined && aL >= S6) return MUROX[m.muro];
  const dx = xb - XC;
  if (Math.abs(dx) >= zona[m.row]) return xb;
  const xs = XC + (dx >= 0 ? 1 : -1) * (zona[m.row] + 70 + h01(m.seed, 6) * 70);
  return lerp(xb, xs, saida(c01((aL - 11.93) / 0.34)));
};
const foge = (m: Memb) => !m.dona && Math.abs(m.x0 + deriva(m, S3) - XC) < zona[m.row];
/** instante em que a ola passa por x */
const tOla = (x: number) => T_LEV + Math.max(-0.08, (x - XC - 120) / 1250);

/* ------------------------------------------------------------------ FLORINHA DA MULTIDÃO */
const FlorinhaCena: React.FC<{ m: Memb; a: number; aL: number }> = ({ m, a, aL }) => {
  const R = ROWS[m.row];
  const x = posX(m, aL);
  let y = R.y;
  const fase = m.seed * 0.137;
  let estado: EstadoFlorinha = "vivo";
  let expr: Expr | undefined;
  let olhar: Pt = [0, 0], vira = 0, passo = 0, boca = 0, escudo = 0, incl = 0;
  let sq: [number, number] = [1, respira(a, m.seed, 0.022, 2.6)];
  let extra: React.ReactNode = null;
  const viraCap = x > XC ? -0.45 : 0.45;
  if (aL < S3) {
    // vida normal: uns passeiam, outros conversam; "trilhões" olham pra câmera; "boas" acenam
    vira = m.anda ? m.dir * 0.5 : hE(m.seed, 9, -0.45, 0.45);
    if (m.anda) { passo = Math.sin(aL * 9 + m.seed) * 0.7; y -= Math.abs(Math.sin(aL * 9 + m.seed)) * 7; }
    if (h01(m.seed, 11) > 0.6 && !m.anda) boca = tagarela(aL, 8.0 + h01(m.seed, 12) * 0.6, 9.2 + h01(m.seed, 13), 13) * 0.7;
    if (aL > T_TRI + 0.05) { olhar = [-vira * 0.6, 0.1]; expr = "feliz"; }
    const tb = T_BOAS - 0.06 + h01(m.seed, 14) * 0.16;
    if (aL > tb) { estado = "mao"; expr = h01(m.seed, 15) > 0.5 ? "ri" : "feliz"; const p = amassa(aL, [tb], 0.12); sq = [p[0], p[1] * 1.03]; vira *= 0.4; }
    if (m.photo && aL > T_MORAM - 0.15 && aL < S2 + 0.3) {
      // photobomb: pula e acena pra câmera bem atrás do Glóbi
      const [, hy] = arco(aL, T_MORAM - 0.05, T_MORAM + 0.45, [0, 0], [0, 0], 70, (k) => k);
      y += hy; estado = "mao"; expr = "ri"; vira = 0; olhar = [0, 0];
      if (aL < T_MORAM - 0.05) sq = amassa(aL + 0.2, [T_MORAM - 0.05], 0.2);
    }
  } else if (aL < S4) {
    // sombra → olham pra cima; os do meio fogem; pouso → todos pulam
    expr = aL < T_QUANDO ? undefined : "surpresa";
    olhar = [-viraCap * 0.3, -1];
    vira = viraCap * 0.5;
    if (foge(m) && aL > 11.9 && aL < 12.3) { expr = "panico"; passo = Math.sin(aL * 26 + m.seed) * 0.9; y -= Math.abs(Math.sin(aL * 26)) * 10; vira = x > XC ? 0.6 : -0.6; incl = (x > XC ? 1 : -1) * 10; olhar = [0, -0.6]; }
    const d = Math.abs(x - XC);
    if (aL >= T_CHEGA) {
      const h = 60 * c01(1 - d / 800) * (m.row === 0 ? 0.6 : 1);
      const ti = T_CHEGA + d / 4000;
      if (aL > ti && aL < ti + 0.42) { const [, hy] = arco(aL, ti, ti + 0.42, [0, 0], [0, 0], h, (k) => k); y += hy; }
      sq = amassa(aL, [ti + 0.42], 0.18);
      expr = aL < T_CHEGA + 0.6 ? "surpresa" : "feliz";
      olhar = [x > XC ? -0.8 : 0.8, -0.5];
    }
  } else if (aL < S5) {
    // ola: a mão sobe quando a onda passa
    vira = viraCap * 0.7; olhar = [x > XC ? -0.7 : 0.7, -0.3]; expr = "feliz";
    const t = tOla(x);
    if (aL > t) { estado = "mao"; expr = "ri"; const p = amassa(aL, [t], 0.16); sq = [p[0], p[1] * (1 + 0.08 * Math.exp(-6 * (aL - t)))]; }
    else if (aL > t - 0.15) sq = [1.04, 0.94];
  } else if (aL < S6) {
    vira = viraCap * 0.5; olhar = [x > XC ? -0.6 : 0.6, -0.2]; expr = "feliz";
    boca = m.row === 0 && h01(m.seed, 17) > 0.5 ? tagarela(aL, T_GENTE1 - 0.1, T_AQUI + 0.3, 12) * 0.5 : 0;
  } else {
    // parede de escudos (muro) / torcida (resto)
    if (m.muro !== undefined) {
      const i = m.muro;
      const te = T_GENTE2 - 0.02 + i * 0.065;
      escudo = c01(mola(aL, te, 13, 6.5));
      expr = aL > T_PROT - 0.1 ? "bravo" : "determinado";
      vira = 0.45; olhar = [0.8, 0];
      boca = tagarela(aL, T_GENTE2 - 0.1, F4.ate - 0.05, 14) * 0.8;
      const tranco = acao(aL, T_PROT - 0.1, 0, 1, { prep: 0.2, dur: 0.1, sobra: 0.1, assenta: 0.4 }) * (1 - c01((aL - T_PROT - 0.5) / 0.5) * 0.7);
      incl = tranco * 9 - (aL > T_PROT - 0.3 && aL < T_PROT - 0.1 ? 4 : 0);
      passo = aL > T_PROT - 0.1 && aL < T_PROT + 0.3 ? Math.sin(aL * 30) * 0.6 : 0;
      extra = null;
      return (
        <Em x={x + tranco * 62} y={y} s={R.s}>
          <g transform={`scale(${(sq[0]).toFixed(3)} ${(sq[1]).toFixed(3)})`}>
            <Florinha a={aL + fase} seed={m.seed} tipo={m.tipo} estado="vivo" expr={expr} olhar={olhar} vira={vira} boca={boca} escudo={escudo} incl={incl} passo={passo} />
          </g>
        </Em>
      );
    }
    vira = x > 2600 ? -0.5 : 0.4; olhar = [x > 2600 ? -0.5 : 0.8, -0.2]; expr = "feliz";
    const tc = T_PROT + 0.12 + h01(m.seed, 18) * 0.2;
    if (aL > tc) { estado = "mao"; expr = "ri"; olhar = [0.6, -0.8]; const [, hy] = arco(aL, tc, tc + 0.4, [0, 0], [0, 0], 34, (k) => k); if (aL < tc + 0.4) y += hy; }
    else if (aL > T_PROT - 0.6) { expr = "surpresa"; olhar = [0.8, 0]; }
  }
  return (
    <Em x={x} y={y} s={R.s}>
      <g transform={`scale(${sq[0].toFixed(3)} ${sq[1].toFixed(3)})`}>
        <Florinha a={aL + fase} seed={m.seed} tipo={m.tipo} estado={estado} expr={expr} olhar={olhar} vira={vira} boca={boca} escudo={escudo} incl={incl} passo={passo} />
      </g>
      {extra}
    </Em>
  );
};

/* ------------------------------------------------------------------ DONA DA PLACA (P4–P6) */
const DonaPlaca: React.FC<{ a: number; aL: number }> = ({ aL }) => {
  const R = ROWS[1];
  const tp = T_GENTE1 - 0.1;
  if (aL < S5) return null; // até a ola ela é membro comum (desenhada pela multidão)
  const m = mola(aL, tp, 13, 6);
  const sq: [number, number] = [lerp(0.9, 1, c01(m)) * (1 + 0.06 * Math.exp(-6 * (aL - tp)) * Math.sin((aL - tp) * 22)), 1 - 0.06 * Math.exp(-6 * (aL - tp)) * Math.sin((aL - tp) * 22)];
  const fala = tagarela(aL, T_GENTE1 - 0.12, T_AQUI + 0.32, 14);
  const pulinho = aL > T_AQUI - 0.05 && aL < T_AQUI + 0.3 ? arco(aL, T_AQUI - 0.05, T_AQUI + 0.3, [0, 0], [0, 0], 22, (k) => k)[1] : 0;
  const noP6 = aL >= S6;
  return (
    <Em x={XD} y={R.y + pulinho} s={R.s}>
      <g transform={`scale(${sq[0].toFixed(3)} ${sq[1].toFixed(3)})`}>
        <Florinha a={aL + 5.48} seed={40} tipo="bacilo" estado="placa" placa="LAR DOCE LAR" expr={noP6 ? (aL > T_PROT + 0.15 ? "ri" : "surpresa") : "ri"}
          boca={noP6 ? 0 : fala} olhar={noP6 ? [0.8, -0.2] : [0.5, -0.1]} vira={noP6 ? 0.3 : 0.25} />
      </g>
    </Em>
  );
};

/* ------------------------------------------------------------------ CAPITÃO */
const Capitao: React.FC<{ a: number; aL: number }> = ({ a, aL }) => {
  if (aL < T_QUEDA) return null;
  const R = ROWS[1];
  let y = R.y, pose: PoseCapitao = "base";
  let s: [number, number] = [1, respira(a, 2, 0.015)];
  let maoE: Pt | undefined = [34, -150], maoD: Pt | undefined = [-30, -138]; // braços cruzados
  let fechaE = 0.9, fechaD = 0.9;
  let expr: Expr = "determinado", olhar: Pt = [0, 0], pisca: number | undefined;
  let incl = 0;
  if (aL < T_CHEGA) {
    const k = c01((aL - T_QUEDA) / (T_CHEGA - T_QUEDA));
    y = lerp(-60, R.y, k * k);
    s = [0.86, 1.2];
    maoE = [-120, -330]; maoD = [120, -330]; fechaE = 0; fechaD = 0; expr = "bravo";
  } else if (aL < T_LEVANTA) {
    pose = "pouso"; maoE = undefined; maoD = undefined; expr = "bravo";
    s = amassa(aL, [T_CHEGA], 0.24, 0.4);
  } else {
    s = amassa(aL, [T_LEVANTA], 0.09, 0.3);
    s = [s[0], s[1] * respira(a, 2, 0.015)];
    if (aL < S4) { olhar = [0.9, 0]; expr = "determinado"; }
    else if (aL < S5) { olhar = [0.9, -0.1]; expr = "neutro"; pisca = 0.35; incl = -2; }
    else if (aL < S6) { olhar = [0.9, 0.35]; expr = "neutro"; pisca = 0.42; incl = 2; }
    else {
      const k = c01((aL - T_VOA) / 0.7);
      olhar = aL > T_VOA ? [1, -0.4 - 0.6 * k] : [0.9, 0.1]; expr = "neutro"; pisca = aL > T_VOA + 0.3 ? 0.2 : 0.4;
    }
  }
  return (
    <g>
      {aL < T_CHEGA + 0.05 && (
        <g opacity={0.6}>
          {[-50, -10, 30, 60].map((dx, i) => (
            <line key={i} x1={XC + dx} y1={y - 420 - i * 40} x2={XC + dx} y2={y - 820 - i * 60} stroke="#fffaf3" strokeWidth={10 - i} strokeLinecap="round" />
          ))}
        </g>
      )}
      <Em x={XC} y={y} s={R.s}>
        <g transform={`scale(${s[0].toFixed(3)} ${s[1].toFixed(3)})`}>
          <CapitaoCapsula a={aL} pose={pose} expr={expr} olhar={olhar} pisca={pisca} incl={incl} maoE={maoE} maoD={maoD} fechaE={pose === "pouso" ? undefined : fechaE} fechaD={pose === "pouso" ? undefined : fechaD} oculos={0} abafador={0} vira={aL > T_LEVANTA ? 0.3 : 0} />
        </g>
      </Em>
    </g>
  );
};

/* ------------------------------------------------------------------ INFECTA (P6) */
const InfectaCena: React.FC<{ a: number; aL: number }> = ({ aL }) => {
  if (aL < S6 - 0.1 || aL > T_PING + 0.1) return null;
  const R = ROWS[2];
  if (aL < T_VOA) {
    const k = saida(c01((aL - S6 + 0.1) / 0.42));
    const x = lerp(XI0, XI1, k);
    const anda = k < 1;
    const viu = aL > T_GENTE2 + 0.12;
    return (
      <Em x={x} y={R.y - (anda ? Math.abs(Math.sin(aL * 14)) * 8 : 0)} s={R.s}>
        <Infecta a={aL} pose={viu ? "base" : "trama"} expr={viu ? (aL > T_PROT - 0.22 ? "panico" : "surpresa") : "maroto"} olhar={[-1, 0]} vira={-0.35} passo={anda ? Math.sin(aL * 14) * 0.8 : 0} incl={viu ? 6 : -4} />
      </Em>
    );
  }
  const [x, y] = arco(aL, T_VOA, T_PING, [XI1 + 40, R.y - 40], [3250, 330], 200, saida);
  const k = c01((aL - T_VOA) / (T_PING - T_VOA));
  return (
    <g>
      <Em x={x} y={y} s={R.s * lerp(1, 0.32, k)} rot={k * 900}>
        <g transform="translate(0 99)"><Infecta a={aL} pose="voa" expr="panico" /></g>
      </Em>
    </g>
  );
};

/* ------------------------------------------------------------------ GLÓBI */
const GlobiTela: React.FC<{ a: number; aL: number }> = ({ a, aL }) => {
  const pis = piscar(a, 5);
  if (aL < S2) {
    // P1: anda de costas com a câmera, falando no mic; "moram" apresenta a vila
    const ph = a * 8.5;
    const passo = Math.sin(ph) * 0.55, bob = -Math.abs(Math.sin(ph)) * 8;
    const ap = c01(acao(aL, T_MORAM, 0, 1, { prep: 0.2, dur: 0.14, sobra: 0.12 }) + 0.0);
    const maoD: Pt = [lerp(112, 178, ap), lerp(-118, -238, ap)];
    return (
      <Em x={190} y={1040 + bob} s={1.0}>
        <GlobiReporter a={a} microfone="E" angMic={22} maoE={[-62, -82]} maoD={maoD} fechaD={ap > 0.5 ? 0 : 0.5} vira={0.32} passo={passo} expr="feliz" boca={tagarela(a, F3.de, F3.ate)} pisca={pis} olhar={[0.4, ap > 0.5 ? -0.3 : 0]} />
      </Em>
    );
  }
  if (aL < S3) {
    // P2: olha o contador, fica tonto; "boas": acena
    const tonto = aL > T_TRI + 0.05 && aL < T_BOAS - 0.15;
    const acena = aL > T_BOAS - 0.05;
    const w = Math.sin(a * 10) * 20;
    return (
      <g>
        <Em x={178} y={1046} s={0.9}>
          <GlobiReporter a={a} microfone="E" angMic={10} maoE={[-118, -112]} maoD={acena ? [150 + w, -300] : tonto ? [120, -150] : [110, -120]} fechaD={acena ? 0 : 0.5}
            vira={0.2} expr={acena ? "ri" : tonto ? "tonto" : "surpresa"} boca={tonto ? 0 : tagarela(a, F3.de, F3.ate) * 0.8} pisca={pis} olhar={[0.5, -1]} incl={tonto ? Math.sin(a * 5) * 6 : 0} s={[1, respira(a, 1, 0.02)]} />
        </Em>
        {tonto && <Tontura a={a} x={178} y={1046 - 330 * 0.9} r={70} n={4} />}
      </g>
    );
  }
  if (aL < S4) {
    // P3: medo da sombra, pula no pouso
    const ti = T_CHEGA + 0.04;
    const hy = aL > ti && aL < ti + 0.45 ? arco(aL, ti, ti + 0.45, [0, 0], [0, 0], 70, (k) => k)[1] : 0;
    const sq = amassa(aL, [ti + 0.45], 0.2);
    const medo = aL > T_QUANDO;
    return (
      <Em x={1760} y={1050 + hy} s={1.05}>
        <g transform={`scale(${sq[0].toFixed(3)} ${sq[1].toFixed(3)})`}>
          <GlobiReporter a={a} microfone="E" angMic={-8} maoE={[-70, -150]} maoD={aL > ti ? [130, -260] : [96, -150]} fechaD={aL > ti ? 0 : 0.7} vira={-0.25}
            expr={aL > ti && aL < ti + 0.5 ? "panico" : medo ? "medo" : "feliz"} pisca={pis} olhar={aL > T_CHEGA ? [-0.9, -0.3] : [-0.2, -1]} incl={medo ? -4 : 0} />
        </g>
      </Em>
    );
  }
  if (aL < S5) {
    // P4: levanta a mão junto (aluno)
    const t = tOla(2480) + 0.05;
    const lev = c01(mola(aL, t, 12, 6));
    return (
      <Em x={1770} y={1050} s={1.0}>
        <GlobiReporter a={a} microfone="E" angMic={-10} maoE={[-80, -120]} maoD={[lerp(110, 120, lev), lerp(-120, -330, lev)]} fechaD={lev > 0.5 ? 0 : 0.5} vira={-0.25}
          expr={lev > 0.3 ? "ri" : "feliz"} pisca={pis} olhar={[-0.6, -0.3]} s={[1, respira(a, 1, 0.02)]} />
      </Em>
    );
  }
  return null;
};

/* ------------------------------------------------------------------ CENA */
export const Cena2: React.FC<{ a: number }> = ({ a: aIn }) => {
  const a = Math.min(Math.max(aIn, T0 - 0.6), CENAS.c2[1] + 0.35);
  const aL = hitStop(a);
  const cam = camera(a);
  const px = Math.max(0, (cam.x ?? 960) - 960);
  const tr = tremor(a, [T_CHEGA], 26, 0.45), tr2 = tremor(a, [T_PROT], 15, 0.35);
  const trem: Pt = [tr[0] + tr2[0], tr[1] + tr2[1]];

  // quem aparece em cada plano
  const membros = MEMBROS.filter((m) => {
    if (m.dona && aL >= S5) return false; // vira DonaPlaca
    if (aL >= S5 && aL < S6 && m.row > 0 && !m.dona) return false; // entrevista: só o fundo
    return true;
  });
  const fila = (r: number) => membros.filter((m) => m.row === r).map((m) => <FlorinhaCena key={m.seed} m={m} a={a} aL={aL} />);

  // minis
  const minis = MINIS.map((n, i) => {
    const pop = c01(mola(aL, n.tp, 12, 6.5));
    if (pop <= 0.01) return null;
    let mao = 0, olhar: Pt = [0, 0.1];
    if (aL < S3) { const tb = T_BOAS - 0.05 + h01(i, 4) * 0.2; mao = c01((aL - tb) / 0.15); }
    else if (aL < S4) olhar = [0, -1];
    else if (aL < S5) { olhar = [n.x > XC ? -0.8 : 0.8, 0]; mao = c01((aL - tOla(n.x)) / 0.15); }
    else if (aL >= S6) { olhar = [0.6, -0.3]; mao = c01((aL - T_PROT - 0.2 - h01(i, 5) * 0.2) / 0.15); }
    return <Em key={i} x={n.x} y={n.y} s={n.s}><MiniFlora a={aL} seed={n.seed} pop={pop} mao={mao} olhar={olhar} pisca={piscar(a, n.seed)} /></Em>;
  });

  // sombra do Capitão chegando
  const kSombra = aL < S3 || aL > S4 ? 0 : c01((aL - T_QUANDO + 0.05) / (T_CHEGA - T_QUANDO)) * (1 - c01((aL - T_CHEGA - 0.05) / 0.25));
  const sombraChao = aL >= S3 && aL < S4 ? (
    <ellipse cx={XC} cy={ROWS[1].y + 4} rx={lerp(60, 230, c01((aL - T_QUANDO) / (T_CHEGA - T_QUANDO)))} ry={lerp(10, 36, c01((aL - T_QUANDO) / (T_CHEGA - T_QUANDO)))} fill="#3a0d1f" opacity={aL < T_CHEGA ? 0.25 + 0.4 * c01((aL - T_QUANDO) / 0.48) : 0.35} />
  ) : null;

  const naRua = (
    <g>
      {minis}
      {fila(0)}
      {sombraChao}
      {aL >= T_CHEGA && aL < S4 && <g transform={`translate(${XC} ${ROWS[1].y + 4})`}><PoeiraPouso a={a} t={T_CHEGA} tam={0.9} /></g>}
      {aL >= S6 && <Em x={XG6} y={ROWS[1].y} s={ROWS[1].s}><GlobiP6 a={a} aL={aL} /></Em>}
      {fila(1)}
      <DonaPlaca a={a} aL={aL} />
      {aL >= S5 && aL < S6 && <Em x={XG5} y={ROWS[1].y} s={ROWS[1].s}><GlobiP5 a={a} aL={aL} /></Em>}
      <Capitao a={a} aL={aL} />
      {aL >= S5 && aL < S6 && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${XD - 50 + i * 26} ${VILA.calcada - 250})`}><CoracaoPop a={a} t={T_AQUI + i * 0.07} tam={0.9 + (i % 2) * 0.3} seed={i} sobe={200 + i * 20} /></g>)}
      {aL >= S5 && aL < S6 && <Brilhinho a={a} t={T_AQUI} x={XD + 60} y={VILA.calcada - 270} tam={0.9} />}
      {fila(2)}
      <InfectaCena a={a} aL={aL} />
      {/* ...e vira estrelinha no céu */}
      <Brilhinho a={a} t={T_PING} x={3250} y={330} tam={1.25} n={6} seed={4} />
      {/* impacto do pouso */}
      <Estrela a={a} t={T_CHEGA} x={XC} y={ROWS[1].y - 30} r={150} seed={5} />
      {/* impacto do muro */}
      <Estrela a={a} t={T_PROT} x={XI1 - 40} y={ROWS[2].y - 100} r={130} seed={8} cor={C.rosaBochecha} />
      {aL >= T_PROT && aL < T_PROT + 0.5 && <Risquinhos x={XI1 - 40} y={ROWS[2].y - 100} r={110} ang={-30} n={4} />}
      {/* corações do "boas" */}
      {aL < S3 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const m = MEMBROS[(i * 5 + 2) % MEMBROS.length], R = ROWS[m.row];
        return <g key={"c" + i} transform={`translate(${posX(m, aL)} ${R.y - 230 * R.s})`}><CoracaoPop a={a} t={T_BOAS + 0.05 + i * 0.06} tam={1.1} seed={i} /></g>;
      })}
    </g>
  );

  // escurecida geral da sombra
  return (
    <g>
      <Camera cam={cam} tremor={trem}>
        <VilaFlora a={a} estado="vida" px={px} naRua={naRua} frente={!(aL >= S5 && aL < S6)} />
        {aL >= S3 && aL < T_CHEGA + 0.05 && (
          <g opacity={0.6}>{/* rastro do teto: a escotilha abre por cima? só linhas de queda */}</g>
        )}
      </Camera>
      {kSombra > 0 && <rect width={1920} height={1080} fill="#2a0c30" opacity={0.42 * kSombra} />}
      {/* Glóbi em tela (P1–P4) */}
      <GlobiTela a={a} aL={aL} />
      <SeloAoVivo a={a} t={T0 + 0.05} sai={S3 - 0.4} x={60} y={70} />
      {/* contador "trilhões" + "bactérias boas" */}
      {aL > T_TRI - 0.55 && aL < S3 + 0.1 && (
        <g transform={`translate(960 180) scale(${(1 - entrada(c01((a - S3 + 0.4) / 0.25))).toFixed(3)}) translate(-960 -180)`}>
          <Contador a={a} x={960} y={188} tam={148} t={T_TRI - 0.5} valores={["1", "1.000", "1 MILHÃO", "1 BILHÃO", "38 TRILHÕES"]} tempos={[T_TRI - 0.5, T_TRI - 0.38, T_TRI - 0.26, T_TRI - 0.13, T_TRI]} corFim="#8fe6b9" />
        </g>
      )}
      <TituloImpacto a={a} t={T_BOAS - 0.04} texto="DE BACTÉRIAS BOAS" destaque="BOAS" cor="#8fe6b9" y={330} tam={88} rot={-2} sai={S3 - 0.32} />
      <Onoma a={a} t={T_CHEGA} texto="TUM!" x={1330} y={430} tam={80} rot={8} />
      <TituloImpacto a={a} t={T_PROT} texto="A GENTE TE PROTEGE!" destaque="PROTEGE!" cor="#8fe6b9" y={170} tam={92} rot={-3} />
    </g>
  );
};

/* ------------------------------------------------------------------ GLÓBI NO MUNDO (P5 entrevista, P6 torcida) */
const GlobiP5: React.FC<{ a: number; aL: number }> = ({ a, aL }) => {
  const est = c01(acao(aL, S5 + 0.05, 0, 1, { prep: 0.1, dur: 0.14, sobra: 0.1 }));
  return (
    <GlobiReporter a={a} microfone="E" angMic={lerp(22, -80, est)} maoE={[lerp(-62, -172, est), lerp(-82, -92, est)]} maoD={[118, -120]} vira={-0.3}
      expr="feliz" pisca={piscar(a, 5)} olhar={[-0.7, -0.1]} incl={-6 * est} s={[1, respira(a, 1, 0.02)]} />
  );
};
const GlobiP6: React.FC<{ a: number; aL: number }> = ({ a, aL }) => {
  const viva = aL > T_PROT + 0.18;
  const pul = viva && aL < T_PROT + 0.6 ? arco(aL, T_PROT + 0.18, T_PROT + 0.6, [0, 0], [0, 0], 50, (k) => k)[1] : 0;
  const w = Math.sin(a * 12) * 12;
  return (
    <g transform={`translate(0 ${pul.toFixed(1)})`}>
      <GlobiReporter a={a} microfone="D" angMic={viva ? 20 : 10} maoE={viva ? [-140 - w, -300] : [-110, -120]} maoD={viva ? [140 + w, -300] : [110, -120]} fechaE={viva ? 0 : 0.5} vira={0.35}
        expr={viva ? "ri" : aL > T_PROT - 0.5 ? "surpresa" : "feliz"} pisca={piscar(a, 5)} olhar={viva ? [0.8, -0.8] : [1, 0]} s={[1, respira(a, 1, 0.02)]} />
    </g>
  );
};
