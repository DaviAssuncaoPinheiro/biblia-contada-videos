// CENA 7 · A RECONSTRUÇÃO (63–76 s). Mesma parede da cena 6, agora com uma FRESTA na muralha de muco.
//   62,8  entra no chicote: close na fresta; uma Gota bota a cabeça pra fora do lago, sobe no ressalto, olha pros lados
//   64,39 "células": pula pela fresta e dá uma cabeçada num Tijolinho (Estrela, hit-stop, tremor) → ele fica tonto
//   64,84 "morrem": o Tijolinho se solta da parede e cai devagar, rodopiando, até o lago (plof)
//   66,45 dois Tijolinhos operários chegam correndo pela crista da gelatina; um passa a massa no buraco
//   67,96 "troca": o outro arremessa o tijolo novo, que encaixa em 68,41 ("revestimento") — tchan + joinha
//   68,75 TIMELAPSE: abre o plano, Relógio girando, "DIA 1 → DIA 2 → DIA 3", luz de dia/noite passando,
//         a parede inteira se refaz em 3 ondas (velhos acinzentam, caem; novos encaixam) → brilho "tchan" de parede nova
//   71,5  "É uma obra que nunca termina": PlacaObra cai na crista ("obra" 71,96), Bucho entra no lago de capacete
//         e faz joinha no "nunca" (72,61); operários seguem trocando tijolos ao fundo; Glóbi também dá joinha
import React from "react";
import { C, Cam, Em, Expr, Pt, arco, c01, camEntre, lerp, mola, piscar, respira, saida, suave, entrada, tremor, amassa, balanco, rng } from "../../base";
import { Gota } from "../../personagens/gota";
import { MuralhaMuco, Impacto } from "../../personagens/gosmo";
import { Tijolinho, EstrelasTontas, FaceTijolo } from "../../personagens/tijolinho";
import { Bucho } from "../../personagens/bucho";
import { Estrela, Brilhinho, Contador, Ondulacao } from "../../fx";
import { Relogio, PlacaObra } from "../../props";
import { camCamada } from "../../cenarios/comum";
import { Splash } from "../../cenarios/estomago";
import { palavra } from "../roteiro";
import {
  BORDA_Y, LAGO_Y, PW, EstadoTij, BuracoTij, FaceDaParede, FrenteParede, GlobiBoia, LagoParede, ParedeC6, Polegar, PregasTopo, Ressalto,
  boia, congelaLocal, cristaLocal, globiNoCanto, tijolo, vista,
} from "./c6_mundo";

const T_CEL = palavra("células");
const T_MORREM = palavra("morrem");
const T_TROCA = palavra("troca");
const T_REVEST = palavra("revestimento");
const T_DIAS = palavra("dias.");
const T_OBRA = palavra("obra");
const T_NUNCA = palavra("nunca");

/* ------------------------------------------------------------------ muralha com fresta */
const MH = 380;
const MW = 2400, MCX = 960, MSEED = 2; // a MESMA muralha da cena 6 (mesmos rostos), agora com uma fresta em V
const FX = 590; // x da fresta (logo abaixo do tijolo-alvo)
/** y da crista (mundo) em x */
const crista = (x: number, a: number) => BORDA_Y + cristaLocal(x - MCX, a, MH, MSEED);
/** recorte em V da fresta (mundo) */
const frestaD = (a: number) => {
  const yt = crista(FX, a) - 40;
  return `M${FX - 58} ${yt} L${FX + 58} ${yt} L${FX + 13} ${BORDA_Y + 6} L${FX - 13} ${BORDA_Y + 6} Z`;
};

/* ------------------------------------------------------------------ tijolo atingido + troca */
const ALVO = { c: 7, r: 4 };
const [AX, AY] = tijolo(ALVO.c, ALVO.r); // (590, 316) — bem em cima da fresta
const T_HIT = T_CEL;
const T_SOLTA = T_MORREM;
const T_PLOF = T_SOLTA + 1.4;
const T_JOGA = T_TROCA + 0.03;
const T_ENCAIXA = T_REVEST;


/* ------------------------------------------------------------------ timelapse */
const TL0 = 69.0, DIA = 0.6; // começa o dia 1; cada "dia" dura 0,65 s
const TEMPOS_DIA = [TL0, TL0 + DIA, TL0 + 2 * DIA];
const T_TCHAN = 71.12; // última onda encaixou → "tchan" de parede nova
const tTroca = (c: number, r: number) => {
  const R = rng(r * 97 + c * 13 + 5);
  const d = Math.floor(R() * 3), [cx] = tijolo(c, r);
  return TL0 + 0.05 + d * DIA + 0.42 * ((cx - PW.ox) / (PW.cols * PW.bw)) + R() * 0.07;
};
/** trocas de fundo no plano final (obra que nunca termina) */
const TROCAS_FIM: { c: number; r: number; t: number }[] = [
  { c: 11, r: 2, t: 72.75 }, { c: 13, r: 3, t: 73.55 }, { c: 10, r: 1, t: 74.35 }, { c: 12, r: 2, t: 75.15 }, { c: 9, r: 3, t: 75.85 },
];

/* ------------------------------------------------------------------ câmera */
const camCena = (a: number): Cam => {
  if (a < 64.5) return camEntre(a, 62.8, 64.5, { z: 1.1, x: 650, y: 585 }, { z: 1.17, x: 655, y: 575 }, suave);
  if (a < 66.3) return camEntre(a, 64.5, 66.3, { z: 1.17, x: 655, y: 575 }, { z: 1.12, x: 640, y: 600 }, suave);
  if (a < 68.75) return camEntre(a, 66.3, 67.1, { z: 1.12, x: 640, y: 600 }, { z: 1.13, x: 760, y: 530 }, suave);
  if (a < 71.3) return camEntre(a, 68.75, 69.4, { z: 1.13, x: 760, y: 530 }, { z: 0.86, x: 960, y: 480 }, suave);
  if (a < 72.1) return camEntre(a, 71.3, 72.1, { z: 0.86, x: 960, y: 480 }, { z: 1.0, x: 1000, y: 500 }, suave);
  return camEntre(a, 72.1, 76.4, { z: 1.0, x: 1000, y: 500 }, { z: 1.07, x: 1010, y: 495 }, (x) => x);
};

const CamG: React.FC<{ cam: Cam; tr: Pt; children: React.ReactNode }> = ({ cam, tr, children }) => {
  const { z = 1, x = 960, y = 540 } = cam;
  return <g transform={`translate(${960 + tr[0]} ${540 + tr[1]}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};

/** ícone de sol / lua (luz de dia e noite passando no timelapse) */
const SolLua: React.FC<{ x: number; y: number; sol: boolean; a: number }> = ({ x, y, sol, a }) => (
  <g transform={`translate(${x} ${y})`}>
    {sol ? (
      <g>
        <circle r={60} fill="#ffe27a" opacity={0.5} filter="url(#glowP)" />
        {Array.from({ length: 8 }, (_, i) => { const g = (i / 8) * Math.PI * 2 + a * 2; return <line key={i} x1={Math.cos(g) * 44} y1={Math.sin(g) * 44} x2={Math.cos(g) * 62} y2={Math.sin(g) * 62} stroke={C.linha} strokeWidth={7} strokeLinecap="round" />; })}
        {Array.from({ length: 8 }, (_, i) => { const g = (i / 8) * Math.PI * 2 + a * 2; return <line key={"b" + i} x1={Math.cos(g) * 44} y1={Math.sin(g) * 44} x2={Math.cos(g) * 62} y2={Math.sin(g) * 62} stroke={C.amarelo} strokeWidth={3.5} strokeLinecap="round" />; })}
        <circle r={36} fill={C.amarelo} stroke={C.linha} strokeWidth={5} />
        <ellipse cx={-12} cy={-12} rx={10} ry={6} fill="#fff" opacity={0.7} transform="rotate(-30 -12 -12)" />
      </g>
    ) : (
      <g>
        <circle r={50} fill="#cfe2ff" opacity={0.35} filter="url(#glowP)" />
        <path d="M10 -34 A36 36 0 1 0 22 28 A28 28 0 1 1 10 -34 Z" fill="#eef3ff" stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={-12} cy={6} r={5} fill="#c4d0ea" />
      </g>
    )}
  </g>
);

export const Cena7: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(Math.max(aG, 62.6), 76.6);
  const at = congelaLocal(a, [T_HIT], 4);
  const cam = camCena(a);
  const tr = tremor(a, [T_HIT, T_ENCAIXA, T_OBRA, T_PLOF - 0.02], 12, 0.4);
  const vis = vista(cam, 200);
  const timelapse = a > TL0 - 0.3 && a < T_TCHAN + 0.6;

  /* ---------------- estados da parede */
  const caindo: React.ReactNode[] = [];
  const estado = (c: number, r: number): EstadoTij | null => {
    if (c === ALVO.c && r === ALVO.r) {
      if (a < T_HIT) return a > 63.75 ? { expr: "surpresa", olhar: [0, 1] } : null;
      if (a < T_ENCAIXA) return { oculto: true };
      const s = a - T_ENCAIXA;
      const sq = 1 + 0.14 * Math.exp(-6 * s) * Math.cos(s * 24);
      return { expr: s < 0.9 ? "ri" : "feliz", sx: 2 - sq, sy: sq };
    }
    // vizinhos reagem ao colega caído
    const viz = Math.abs(c - ALVO.c) <= 1 && Math.abs(r - ALVO.r) <= 1;
    if (viz && a > T_HIT && a < T_SOLTA) return { expr: "surpresa", olhar: [c < ALVO.c ? 1 : c > ALVO.c ? -1 : 0, r < ALVO.r ? 1 : 0] };
    if (viz && a >= T_SOLTA && a < 66.5) return { expr: "triste", olhar: [0, 1] };
    if (viz && a >= 66.5 && a < T_ENCAIXA + 0.8) return { expr: a > T_ENCAIXA ? "ri" : "feliz", olhar: [1, 0.3] };
    // timelapse: cada tijolo troca uma vez num dos 3 dias
    if (timelapse) {
      const t = tTroca(c, r);
      if (a < t - 0.5) return null;
      if (a < t) { const v = c01((a - t + 0.5) / 0.35); return { velho: v, expr: v > 0.5 ? "sono" : "neutro", dx: a > t - 0.15 ? Math.sin(a * 80 + c) * 3 : 0 }; }
      if (a < t + 0.3) {
        const p = (a - t) / 0.55, [cx, cy] = tijolo(c, r);
        caindo.push(<g key={`c${c}-${r}`} transform={`translate(${cx + p * 30} ${cy + 900 * p * p}) rotate(${p * 70 * (c % 2 ? 1 : -1)})`}><FaceDaParede c={c} r={r} a={a} e={{ velho: 1, expr: "tonto" }} /></g>);
        return { buraco: true };
      }
      if (a < t + 0.5) { const q = c01((a - t - 0.3) / 0.16), e = q * q; return { expr: "ri", sx: 1.35 - 0.35 * e, sy: 1.35 - 0.35 * e, dy: -26 * (1 - e), op: Math.min(1, q * 2.5) }; }
      if (a < t + 1.1) { const s = a - t - 0.46, sq = 1 - 0.12 * Math.exp(-6 * s) * Math.cos(s * 22); return { expr: "ri", sx: 2 - sq, sy: sq }; }
      return null;
    }
    // trocas do fundo no plano final
    for (const tf of TROCAS_FIM) if (tf.c === c && tf.r === r) {
      if (a < tf.t - 0.6) return null;
      if (a < tf.t) return { velho: c01((a - tf.t + 0.6) / 0.4), expr: "sono", dx: a > tf.t - 0.15 ? Math.sin(a * 80) * 3 : 0 };
      if (a < tf.t + 0.4) {
        const p = (a - tf.t) / 0.7, [cx, cy] = tijolo(c, r);
        caindo.push(<g key={`f${c}-${r}`} transform={`translate(${cx + p * 30} ${cy + 900 * p * p}) rotate(${p * 70})`}><FaceDaParede c={c} r={r} a={a} e={{ velho: 1, expr: "tonto" }} /></g>);
        return { buraco: true };
      }
      if (a < tf.t + 0.6) { const q = c01((a - tf.t - 0.4) / 0.18), e = q * q; return { expr: "ri", sx: 1.3 - 0.3 * e, sy: 1.3 - 0.3 * e, dy: -24 * (1 - e), op: Math.min(1, q * 2.5) }; }
      if (a < tf.t + 1.4) return { expr: "ri" };
    }
    return null;
  };

  /* ---------------- buraco + massa + tijolo atingido */
  const sobreParede: React.ReactNode[] = [];
  const naFrente: React.ReactNode[] = [];
  const massaK = c01((a - 67.25) / 0.6);
  if (a > T_HIT && a < T_ENCAIXA) {
    if (a > T_SOLTA - 0.05) sobreParede.push(<g key="bur" transform={`translate(${AX} ${AY})`}><BuracoTij massa={massaK} /></g>);
    if (a < T_SOLTA + 0.25) {
      // ainda na parede: amassa da cabeçada, tonto, balança e começa a desgrudar
      const s = at - T_HIT;
      const sq = 1 + 0.2 * Math.exp(-7 * s) * Math.cos(s * 28);
      const sai = c01((a - T_SOLTA) / 0.25);
      const bal = 4 * Math.sin(a * 9) * c01(s / 0.3);
      (sai > 0 ? naFrente : sobreParede).push(
        <g key="alvo" transform={`translate(${AX} ${AY + 10 * sai}) rotate(${bal + sai * 8}) scale(${(2 - sq) * (1 + 0.12 * sai)} ${sq * (1 + 0.12 * sai)})`}>
          <FaceDaParede c={ALVO.c} r={ALVO.r} a={a} e={{ expr: s < 0.12 ? "surpresa" : "tonto" }} />
          {s > 0.12 && <g transform="translate(0 -70)"><EstrelasTontas a={a} rx={54} ry={13} /></g>}
        </g>,
      );
    } else if (a < T_PLOF) {
      // cai devagar, rodopiando como folha
      const p = c01((a - T_SOLTA - 0.25) / (T_PLOF - T_SOLTA - 0.25));
      const y = AY + 10 + (LAGO_Y + 10 - AY - 10) * (0.35 * p + 0.65 * p * p);
      const x = AX + 40 * Math.sin(p * Math.PI * 2.2) * (1 - p * 0.3);
      const rot = 8 + 30 * Math.sin(p * Math.PI * 2.2) + p * 40;
      naFrente.push(
        <g key="alvo" transform={`translate(${x} ${y}) rotate(${rot}) scale(1.12)`}>
          <FaceDaParede c={ALVO.c} r={ALVO.r} a={a} e={{ expr: "tonto" }} />
          <g transform="translate(0 -70)"><EstrelasTontas a={a} rx={54} ry={13} /></g>
        </g>,
      );
    }
  }

  /* ---------------- a Gota sorrateira */
  let gota: React.ReactNode = null;
  {
    const sobe = 63.35, noRessalto = 63.85, salto = 64.16, cai = T_HIT + 0.12, plofG = T_HIT + 0.62;
    if (a > sobe - 0.05 && a < plofG + 1.2) {
      if (at < noRessalto) {
        const [x, y] = arco(at, sobe, noRessalto, [AX + 10, LAGO_Y + 60], [AX, BORDA_Y], 110, (q) => q);
        const p = c01((at - sobe) / (noRessalto - sobe));
        gota = <Em x={x} y={y} rot={(1 - p) * 10}><Gota a={at} seed={8} s={[0.95, 0.95 * (1 + 0.15 * Math.sin(p * Math.PI))]} expr="maroto" olhar={[0, -0.8]} sombra={false} /></Em>;
      } else if (at < salto) {
        // espia pros lados + antecipação
        const sq = amassa(at, [noRessalto], 0.25, 0.35);
        const k = c01((at - (salto - 0.14)) / 0.14);
        const ol: Pt = at < 64.0 ? [-1, -0.2] : [1, -0.6];
        gota = <Em x={AX} y={BORDA_Y}><Gota a={at} seed={8} s={[0.95 * sq[0] * (1 + 0.2 * k), 0.95 * sq[1] * (1 - 0.25 * k)]} expr="maroto" olhar={k > 0 ? [0, -1] : ol} vira={ol[0] * 0.4} pisca={piscar(at, 8)} maoE={[-60, -40 - 30 * k]} maoD={[60, -40 - 30 * k]} sombra /></Em>;
      } else if (at < T_HIT) {
        // espremida pela fresta, subindo
        const p = c01((at - salto) / (T_HIT - salto));
        const y = lerp(BORDA_Y, AY + 58 + 150 * 0.95 * 1.25, saida(p));
        gota = <Em x={AX} y={y}><Gota a={at} seed={8} s={[0.95 * 0.72, 0.95 * 1.25]} expr="determinado" olhar={[0, -1]} maoE={[-30, -160]} maoD={[30, -160]} sombra={false} /></Em>;
      } else if (at < plofG) {
        const yTopo = AY + 58 + 150 * 0.95 * 1.12;
        const [x, y] = arco(at, cai - 0.12, plofG, [AX, yTopo], [AX + 60, LAGO_Y + 40], -20, (q) => q * q);
        const s = at - T_HIT, sp = Math.exp(-9 * s) * Math.cos(s * 30);
        gota = <Em x={x} y={y} rot={(at - T_HIT) * 260}><Gota a={at} seed={8} s={[0.95 * (1 + 0.25 * sp), 0.95 * (1 - 0.25 * sp)]} expr="ri" olhar={[0, -1]} maoE={[-70, -110]} maoD={[70, -110]} sombra={false} /></Em>;
      }
    }
  }

  /* ---------------- operários */
  const operarios: React.ReactNode[] = [];
  const pe = (x: number) => crista(x, a) + 6;
  if (a > 66.3 && a < 69.6) {
    // TC: colher + massa
    const chegaC = 67.2, xC = a < chegaC ? lerp(1260, 700, saida(c01((a - 66.45) / (chegaC - 66.45)))) : 700;
    const andC = a > 66.45 && a < chegaC;
    const passa = a > 67.25 && a < 67.85, pM = c01((a - 67.25) / 0.6);
    const abaixa = a > T_JOGA - 0.1 && a < T_ENCAIXA + 0.15 ? Math.sin(c01((a - T_JOGA + 0.1) / 0.6) * Math.PI) : 0;
    const joinhaC = a > T_ENCAIXA + 0.2;
    const cicloC = Math.sin((a - 66.45) * Math.PI * 5);
    const exC: Expr = joinhaC ? "ri" : abaixa > 0.2 ? "surpresa" : passa ? "determinado" : "feliz";
    operarios.push(
      <Em key="tc" x={xC} y={pe(xC) - (andC ? Math.abs(cicloC) * 12 : 0)} s={1} sx={-1}>
        <g transform={`scale(1 ${1 - 0.18 * abaixa})`}>
          <Tijolinho a={a} capacete colher massa={a < 67.5} colherAng={passa ? -10 + 25 * Math.sin(pM * Math.PI * 4) : -30} passo={andC ? cicloC : 0} vira={0.3}
            expr={exC} olhar={abaixa > 0.2 ? [0.3, -1] : [0.6, -0.3]} pisca={piscar(a, 61)} incl={andC ? -6 : 0}
            maoD={passa ? [92 + 8 * Math.sin(pM * Math.PI * 4), -120 + 20 * Math.sin(pM * Math.PI * 2)] : joinhaC ? [70, -60] : [86, -70]}
            maoE={joinhaC ? [-70, -150] : andC ? [-84 + cicloC * 16, -46] : abaixa > 0.2 ? [-60, -140] : undefined} dedoE={joinhaC} fechaE={joinhaC ? 1 : 0.5} s={[1, respira(a, 1, 0.02, 3)]} />
        </g>
      </Em>,
    );
    // TP: carrega o tijolo novo e arremessa
    const chegaP = 67.5, xP = a < chegaP ? lerp(1420, 880, saida(c01((a - 66.6) / (chegaP - 66.6)))) : 880;
    const andP = a > 66.6 && a < chegaP;
    const cicloP = Math.sin((a - 66.6) * Math.PI * 5 + 1);
    const ant = c01((a - (T_JOGA - 0.22)) / 0.22), joga = a > T_JOGA;
    const joinhaP = a > T_ENCAIXA + 0.3;
    const bracoY = joga ? -150 : -200 + 30 * ant;
    const yP = pe(xP) - (andP ? Math.abs(cicloP) * 12 : 0);
    operarios.push(
      <Em key="tp" x={xP} y={yP} sx={-1}>
        <Tijolinho a={a} capacete passo={andP ? cicloP : 0} vira={0.3} incl={andP ? -6 : -8 * ant + (joga ? 10 * Math.exp(-5 * (a - T_JOGA)) : 0)}
          expr={joinhaP ? "ri" : ant > 0 ? "determinado" : "feliz"} olhar={[0.7, -0.5]} pisca={piscar(a, 62)}
          maoE={joinhaP ? [-70, -150] : [-44 - 20 * ant, bracoY]} maoD={joinhaP ? [70, -60] : [44 - 20 * ant, bracoY]} dedoE={joinhaP} fechaE={joinhaP ? 1 : 0.6} fechaD={0.6} s={[1, respira(a, 2, 0.02, 3)]} />
      </Em>,
    );
    if (!joga) {
      const by = yP - 250 + 30 * ant + (andP ? Math.sin((a - 66.6) * 20) * 4 : 0);
      operarios.push(<g key="novo" transform={`translate(${xP + 10 * ant} ${by}) rotate(${-6 * ant})`}><FaceTijolo w={PW.bw - PW.gap} h={PW.bh - PW.gap} expr="feliz" olhar={[-0.8, 0.2]} pisca={piscar(a, 63)} seed={777} tint={0.1} /></g>);
    } else if (a < T_ENCAIXA) {
      const [x, y] = arco(a, T_JOGA, T_ENCAIXA, [xP - 10, yP - 220], [AX, AY], 130, (q) => q);
      operarios.push(<g key="novo" transform={`translate(${x} ${y}) rotate(${-c01((a - T_JOGA) / (T_ENCAIXA - T_JOGA)) * 360})`}><FaceTijolo w={PW.bw - PW.gap} h={PW.bh - PW.gap} expr="ri" seed={777} tint={0.1} /></g>);
    }
  }

  /* ---------------- impactos na muralha (passos na gelatina, plof, timelapse acelerado) */
  const imps: Impacto[] = [];
  const addImp = (x: number, t: number, y = -MH * 0.55) => { imps.push({ x: x - MCX, t, y }); };
  addImp(AX + 60, T_PLOF - 0.3, -MH * 0.3);
  if (a > TL0 - 0.2) { const R = rng(9); for (let i = 0; i < 16; i++) addImp(-200 + R() * 2400, TL0 + i * 0.13, -MH * (0.3 + R() * 0.4)); }
  addImp(470, T_OBRA, -MH + 20);
  const splash: Splash[] = [{ x: AX + 10, t: 63.35, forca: 0.5 }, { x: AX + 60, t: T_HIT + 0.62, forca: 0.6 }, { x: AX + 40, t: T_PLOF, forca: 0.8 }, { x: 1500, t: 71.9, forca: 0.6 }];

  /* ---------------- timelapse: dia/noite, relógio, contador */
  const fase = (a - TL0) / DIA;
  const ciclo = Math.cos(fase * Math.PI * 2);
  const luzTL = a > TL0 - 0.1 && a < TL0 + 3 * DIA + 0.1 ? 1 : 0;
  const noite = luzTL * Math.max(0, -ciclo);
  const dia = luzTL * Math.max(0, ciclo);

  /* ---------------- Glóbi */
  const [gbx, gby] = globiNoCanto(cam, a);
  let gExpr: Expr = "feliz" as Expr, gOlhar: Pt = [-0.8, -0.4], maoE: Pt = [-118, -100], maoD: Pt = [118, -100], dedoE = false, fechaD = 0.5, objD: React.ReactNode = undefined, incl = 0;
  if (a < T_HIT) { gExpr = a > 63.4 ? "surpresa" : "feliz"; gOlhar = [-1, 0.2]; }
  else if (a < T_SOLTA) { gExpr = "surpresa"; gOlhar = [-1, -0.6]; maoE = [-60, -230]; maoD = [60, -230]; }
  else if (a < 66.3) { gExpr = "medo"; gOlhar = [-1, -0.1]; maoE = [-40, -170]; maoD = [40, -170]; }
  else if (a < T_ENCAIXA) { gExpr = "feliz"; gOlhar = [-0.9, -0.5]; }
  else if (a < TL0 - 0.2) { gExpr = "ri"; gOlhar = [-0.8, -0.6]; maoE = [-150, -220]; maoD = [150, -220]; }
  else if (a < T_TCHAN) { gExpr = noite > 0.35 ? "sono" : "surpresa"; gOlhar = [Math.sin(fase * Math.PI * 2) * -0.9, -0.6]; }
  else if (a < 72.2) { gExpr = "ri"; gOlhar = [-0.6, -0.6]; }
  else {
    gExpr = a > 73.9 && a < 74.4 ? "piscadinha" : "feliz"; gOlhar = a > 73.2 ? [0, 0] : [-1, -0.2];
    const jo = mola(a, 73.1, 10, 6);
    if (a > 73.0) { maoD = [lerp(118, 150, Math.min(1, jo)), lerp(-100, -250, Math.min(1.1, jo))]; fechaD = 1; objD = <Polegar cor={C.branco} sombra="#d8d0c8" />; incl = 4 * Math.min(1, jo); }
  }
  const lenco = 14 * Math.sin(a * 3.1) + balanco(a, [T_HIT, T_ENCAIXA], 14, 2, 3);
  const globi = (
    <GlobiBoia a={a} x={gbx} y={gby + boia(a, 3)} s={0.98} rot={3 * Math.sin(a * 1.7) + (timelapse ? 8 * Math.sin(fase * Math.PI * 2) : 0)}
      zzz={gExpr === "sono"} g={{ expr: gExpr, olhar: gOlhar, pisca: ["sono", "ri", "piscadinha"].includes(gExpr) ? 0 : piscar(a, 71), maoE, maoD, dedoE, fechaD, objD, lenco, incl, vira: -0.15, fechaE: 0.6 }} />
  );

  /* ---------------- Bucho e placa (plano final) */
  let bucho: React.ReactNode = null;
  if (a > 71.5) {
    const xB = lerp(1950, 1235, saida(c01((a - 71.55) / 0.85)));
    const anda = a < 72.4;
    const ant = c01((a - (T_NUNCA - 0.2)) / 0.2), jo = a > T_NUNCA;
    const sobe = jo ? mola(a, T_NUNCA, 10, 6) : 0;
    const yB = 864 + (anda ? -Math.abs(Math.sin((a - 71.55) * 7)) * 8 : 0);
    bucho = (
      <g>
        <clipPath id="c7buchoAgua"><rect x={xB - 400} y={-400} width={800} height={LAGO_Y + 8 + 400} /></clipPath>
        <g clipPath="url(#c7buchoAgua)">
          <Em x={xB} y={yB} s={1.05}>
            <Bucho a={a} expr={jo ? (a < T_NUNCA + 0.9 ? "piscadinha" : "feliz") : anda ? "feliz" : "maroto"} olhar={jo ? [0, 0] : [-0.8, -0.4]} pisca={piscar(a, 91)} vira={-0.25}
              passo={anda ? Math.sin((a - 71.55) * 7) : 0} lanterna={a > 72.3 ? 1 : 0} incl={-4 * ant + 3 * Math.min(1, sobe)} s={[1, respira(a, 3, 0.015, 2)]}
              maoD={jo ? [lerp(100, 150, Math.min(1, sobe)), lerp(-120, -190, Math.min(1.1, sobe))] : [130 - 30 * ant, -150 + 30 * ant]} fechaD={jo ? 1 : 0.5}
              objD={jo ? <Polegar cor={C.bucho} sombra={C.buchoS} /> : undefined} maoE={[-165, -120 + 6 * Math.sin(a * 3)]} />
          </Em>
        </g>
        {[0, 1].map((i) => { const p = ((a * 0.8 + i * 0.5) % 1); return <ellipse key={i} cx={xB} cy={LAGO_Y + 8} rx={150 + p * 100} ry={(150 + p * 100) * 0.16} fill="none" stroke={C.acidoB} strokeWidth={6 * (1 - p)} opacity={1 - p} />; })}
      </g>
    );
  }
  let placa: React.ReactNode = null;
  if (a > T_OBRA - 0.35) {
    const yP = crista(470, a) + 26;
    const cai = c01((a - (T_OBRA - 0.35)) / 0.35);
    const y = a < T_OBRA ? lerp(-500, yP, entrada(cai)) : yP;
    const sq = amassa(a, [T_OBRA], 0.12, 0.45);
    const rot = balanco(a, [T_OBRA], 5, 1.6, 2.2);
    placa = <Em x={470} y={y} s={0.86} rot={rot}><g transform={`scale(${sq[0]} ${sq[1]})`}><PlacaObra a={a} /></g></Em>;
  }
  // operários do fundo (a obra continua)
  const fundoObra: React.ReactNode[] = [];
  if (a > 71.6) {
    const xT = 930, ciclo2 = Math.sin(a * 9);
    fundoObra.push(
      <Em key="ob1" x={xT} y={pe(xT)} s={0.9}>
        <Tijolinho a={a} capacete colher massa colherAng={-40 + 25 * ciclo2} expr="determinado" olhar={[0.6, -0.8]} pisca={piscar(a, 81)} vira={0.3} maoD={[88, -110 + 14 * ciclo2]} s={[1, respira(a, 4, 0.02, 3)]} />
      </Em>,
    );
    const p = ((a - 71.6) / 2.4) % 1, ida = Math.floor((a - 71.6) / 2.4) % 2 === 0;
    const xW = ida ? lerp(1900, 1220, p) : lerp(1220, 1900, p);
    const cw = Math.sin(a * 14);
    fundoObra.push(
      <g key="ob2">
        <Em x={xW} y={pe(xW) - Math.abs(cw) * 8} s={0.9} sx={ida ? -1 : 1}>
          <Tijolinho a={a} capacete passo={cw} vira={0.3} expr={ida ? "feliz" : "ri"} pisca={piscar(a, 82)} maoE={ida ? [-44, -200] : undefined} maoD={ida ? [44, -200] : undefined} />
        </Em>
        {ida && <g transform={`translate(${xW} ${pe(xW) - Math.abs(cw) * 8 - 225}) scale(0.9)`}><FaceTijolo w={PW.bw - PW.gap} h={PW.bh - PW.gap} expr="feliz" seed={888} olhar={[-0.6, 0.3]} /></g>}
      </g>,
    );
  }

  return (
    <g>
      <rect width={1920} height={1080} fill="#5a1426" />
      <CamG cam={cam} tr={tr}>
        <ParedeC6 a={at} vis={vis} estado={estado} brilhoNovo={c01((a - T_TCHAN) / 0.9)} />
        {sobreParede}
        {caindo}
        <PregasTopo a={a} />
        <Ressalto a={a} />
        {gota}
        <clipPath id="c7frestaClip"><path clipRule="evenodd" d={`M-800 -800 L2800 -800 L2800 1400 L-800 1400 Z ${frestaD(a)}`} /></clipPath>
        <g clipPath="url(#c7frestaClip)">
          <g transform={`translate(${MCX} ${BORDA_Y})`}>
            <MuralhaMuco w={MW} h={MH} a={a} impactos={imps} rostos={7} seed={MSEED} op={0.74} />
          </g>
        </g>
        {/* bordas da fresta: corte na gelatina (linha + reflexo claro na quina) */}
        {(() => {
          const yt = crista(FX, a);
          const ladoE = `M${FX - 50} ${yt + 6} L${FX - 13} ${BORDA_Y + 2}`, ladoD = `M${FX + 50} ${yt + 6} L${FX + 13} ${BORDA_Y + 2}`;
          return (
            <g fill="none" strokeLinecap="round">
              <path d={ladoE} stroke={C.linha} strokeWidth={5} /><path d={ladoD} stroke={C.linha} strokeWidth={5} />
              <path d={ladoE} stroke="#fff" strokeWidth={4} opacity={0.75} transform="translate(-9 0)" />
              <path d={ladoD} stroke={C.mucoS} strokeWidth={6} opacity={0.6} transform="translate(9 0)" />
            </g>
          );
        })()}
        {fundoObra}
        {operarios}
        {placa}
        <LagoParede a={a} splash={splash} />
        {naFrente}
        {bucho}
        <Estrela a={a} t={T_HIT} x={AX} y={AY + 64} r={100} seed={5} />
        <Estrela a={a} t={T_ENCAIXA} x={AX} y={AY} r={90} seed={6} quadros={2} />
        <Brilhinho a={a} t={T_ENCAIXA + 0.05} x={AX} y={AY} tam={1.1} seed={7} />
        {TROCAS_FIM.map((tf, i) => { const [x, y] = tijolo(tf.c, tf.r); return <Brilhinho key={"tf" + i} a={a} t={tf.t + 0.6} x={x} y={y} tam={0.7} n={4} seed={20 + i} />; })}
        <Ondulacao a={a} t={T_PLOF} x={AX + 40} y={LAGO_Y + 10} tam={0.7} achata={0.25} cor={C.acidoB} />
        {/* tchan de parede nova */}
        {[[900, 120], [760, 40], [1300, 160], [1750, 60], [1960, 250], [1080, 300], [1550, 300]].map(([x, y], i) => <Brilhinho key={"tc" + i} a={a} t={T_TCHAN + 0.1 + i * 0.07} x={x} y={y} tam={1.1} seed={40 + i} />)}
        {globi}
      </CamG>
      <CamG cam={camCamada(cam, 1.35)} tr={tr}><FrenteParede a={a} /></CamG>
      {/* luz de dia / noite passando (timelapse) */}
      {noite > 0 && <rect width={1920} height={1080} fill="#1c1850" opacity={0.34 * noite} />}
      {dia > 0 && (
        <g opacity={dia}>
          <rect width={1920} height={1080} fill="#fff1c2" opacity={0.1} />
          {(() => { const x = -700 + ((fase % 1 + 1) % 1) * 3400; return <g><path d={`M${x} 0 l360 0 l-520 1080 l-360 0 Z`} fill="#fff6d6" opacity={0.22} /><path d={`M${x + 420} 0 l90 0 l-520 1080 l-90 0 Z`} fill="#fff6d6" opacity={0.2} /></g>; })()}
        </g>
      )}
      {luzTL > 0 && (() => {
        const p = ((fase % 1) + 1) % 1, sol = p < 0.25 || p > 0.75;
        const q = sol ? (p < 0.25 ? p + 0.25 : p - 0.75) * 2 : (p - 0.25) * 2; // 0..1 cruzando o céu
        return <SolLua x={1340 + q * 520} y={300 - Math.sin(q * Math.PI) * 210} sol={sol} a={a} />;
      })()}
      {a > 68.85 && a < 71.6 && (
        <g transform={`translate(240 225) scale(${(0.72 * Math.min(1.1, mola(a, 68.85, 12, 6)) * (1 - entrada(c01((a - 71.3) / 0.3)))).toFixed(3)})`}>
          <Relogio horas={9 + c01((a - 68.95) / 2.3) * 72} rapido={a > TL0 && a < T_TCHAN ? 1 : 0.3} a={a} />
        </g>
      )}
      {a > TL0 - 0.05 && a < 71.65 && (
        <g transform={`translate(960 0) scale(${(1 - entrada(c01((a - 71.35) / 0.3))).toFixed(3)}) translate(-960 0)`}>
          <Contador a={a} x={960} y={175} tam={124} valores={["DIA 1", "DIA 2", "DIA 3"]} tempos={TEMPOS_DIA} t={TL0 - 0.05} cor={C.branco} corFim={C.amarelo} />
        </g>
      )}
    </g>
  );
};

void T_DIAS; void TL0;
