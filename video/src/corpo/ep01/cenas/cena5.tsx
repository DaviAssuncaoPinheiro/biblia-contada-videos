// CENA 5 — O PERIGO (38–50 s).
//   P1  38,0 → 40,25  estômago geral: bando de Gotas comemorando no lago, Bucho e Glóbi pulando na plataforma. Em "Só" TUDO
//                      CONGELA (hit-stop, a cor some) e a câmera vira devagar (dutch) até uma GOTA sozinha à esquerda — a única
//                      colorida e viva — que se afastou do bando e olha a PAREDE lambendo os beiços; em "problema" ela ganha
//                      um círculo vermelho de marcador.
//   P2  40,25 → 43,05 close da parede: ela é feita de TIJOLINHOS com carinha. Um deles percebe a Gota (primeiro plano à
//                      direita), arregala e ENGOLE SECO em "também" ("glup!", suor); em "carne" os vizinhos entram em pânico,
//                      a parede treme e bate o título A PAREDE É CARNE.
//   P3  43,05 → 44,95 ponto de vista da parede (tijolinhos apavorados nos cantos): o bando se VIRA pra câmera em "ácido" com
//                      sorriso de presas e, em "encosta", avança em câmera lenta com pulinhos sincronizados (amassa no pouso).
//   P4  44,95 → 46,95 corte pra sala de controle (mesmo set da cena 3): luz VERMELHA girando, telão "PAREDE EM PERIGO", Miolo
//                      vermelho de alerta grita no megafone (título ALERTA VERMELHO!), Tum-Tum em pânico se abraçando, suando
//                      em jatos, pulando, com o bpm subindo de 150 a 240 (fase acumulada, ECG no monitor).
//   P5  46,95 → 48,45 Bucho na plataforma de garfo e faca na mão, feliz… em "digerir" o babador "EU" pula no peito dele; em
//                      "ele" os talheres viram pra ele mesmo; em "mesmo" pânico (zoom brusco, suor). Glóbi ao lado, chocado.
//   P6  48,45 → 50,3  a parede de perfil: a primeira Gota pula em câmera lenta e dá o bote até ficar a 2 cm dos tijolinhos →
//                      HIT-STOP (tudo para), medida "2 cm!", vinheta escura apertando em pulsos de coração (gancho da cena 6).
import React from "react";
import { C, Cam, Camera, Em, Expr, Pt, acao, amassa, arco, balanco, c01, camEntre, congela, entrada, ir, lerp, mola, piscar, respira, ruido, saida, suave, tremor, Risquinhos, Suor } from "../../base";
import { camCamada } from "../../cenarios/comum";
import { EST, EstomagoFrente, EstomagoFundo, EstomagoMeio, LagoAcido, Plataforma, Estomago, ondaEm } from "../../cenarios/estomago";
import { Bolhas, Estrela, Flash, LinhasVelocidade, OndasSom, TituloImpacto, Vinheta, Ondulacao } from "../../fx";
import { Babador, Faca, Garfo } from "../../props";
import { Bucho } from "../../personagens/bucho";
import { Globi } from "../../personagens/globi";
import { Gota } from "../../personagens/gota";
import { Miolo } from "../../personagens/miolo";
import { TumTum } from "../../personagens/tumtum";
import { palavra } from "../roteiro";
import { CAM_GERAL, MonitorECG, POS_SALA, SalaMontada, camMao } from "./c3_sala";
import { CelulaViva, CirculoMarca, ColunaParede, Glup, MedidaCm, ParedeClose, TelaAlerta, celula, useDesat } from "./c5_parede";
import { FaceTijolo } from "../../personagens/tijolinho";

const tSo = palavra("Só"), tProblema = palavra("problema.");
const tParede = palavra("parede"), tTambem = palavra("também"), tCarne = palavra("carne.");
const tAcido = palavra("ácido", 3), tEncosta = palavra("encosta");
const tDigerir = palavra("digerir"), tEle = palavra("ele", 2), tMesmo = palavra("mesmo.");
const C2 = tParede - 0.2, C3 = tAcido - 0.63, C4 = 44.95, C5 = tDigerir - 0.15, C6 = 48.45;
void tParede;

/* ================================================================== P1 · congelamento */
const BANDO = [600, 705, 815, 925, 1035, 1140];
const GOTA_SO: Pt = [330, 0]; // x da gota sozinha (y = superfície)

const P1: React.FC<{ a: number }> = ({ a }) => {
  const aF = Math.min(a, tSo); // mundo congela em "Só"
  const desat = ir(a, tSo, tSo + 0.16, 0, 1);
  const { id, def } = useDesat(1 - 0.9 * desat);
  const kick = a >= tSo ? 0.05 * Math.exp(-8 * (a - tSo)) : 0;
  const base: Cam = { z: 1.0 + 0.03 * c01((a - 37.9) / 0.4) + kick, x: 960, y: 540 };
  const cam: Cam = a < tSo + 0.3 ? base : camEntre(a, tSo + 0.3, C2 - 0.02, { ...base, z: 1.03 }, { z: 1.9, x: 430, y: 740, rot: -7 }, (x) => suave(x));
  const tr = tremor(a, [tSo], 9, 0.25);
  // bando comemorando (congela no meio do pulo)
  const bando = BANDO.map((x, i) => {
    const sup = ondaEm(x, aF, EST.lago, 0.5);
    const h = Math.abs(Math.sin(aF * 5.2 + i * 1.1)) * (50 + (i % 3) * 18);
    const ar = h > 10;
    return (
      <Em key={i} x={x} y={sup - h} s={0.82}>
        <Gota a={aF} seed={i + 2} expr={i % 2 ? "ri" : "feliz"} maoE={[-70, -112 + (i % 2) * 20]} maoD={[70, -118]} s={ar ? [0.94, 1.08] : [1.06, 0.94]} vira={((i * 37) % 9) / 10 - 0.4} ponta={(i % 2 ? 1 : -1) * 10} sombra={!ar} />
      </Em>
    );
  });
  const pB = EST.plataforma.y, yB = -Math.abs(Math.sin(aF * 6)) * 22, yG = -Math.abs(Math.sin(aF * 6 + 1.2)) * 60;
  const plat = (
    <g>
      <Em x={EST.plataforma.bucho} y={pB + yB}><Bucho a={aF} expr="ri" maoE={[-150, -300]} maoD={[150, -300]} fechaE={1} fechaD={1} s={[1, 1]} /></Em>
      <Em x={1288} y={pB + yG} s={0.78}><Globi expr="ri" maoE={[-118, -268]} maoD={[118, -268]} passo={0.7} lenco={18} sombra={yG > -8} /></Em>
    </g>
  );
  // gota sozinha (viva e colorida)
  const supS = ondaEm(GOTA_SO[0], aF, EST.lago, 0.5);
  const vira = ir(a, 38.75, 39.15, 0.45, -0.65);
  const lambe = a > 39.45 && a < 39.95 ? Math.sin(((a - 39.45) / 0.5) * Math.PI) * 0.45 : 0;
  const bob = 4 * Math.sin(a * 2.4);
  const sola = (
    <g>
      <Em x={GOTA_SO[0]} y={supS + bob} s={0.9}>
        <Gota a={a} seed={9} expr="maroto" olhar={a < 38.9 ? [0.6, 0] : [-1, -0.35]} vira={vira} boca={lambe} pisca={piscar(a, 9)} ponta={-8 * c01((a - 39) / 0.4)}
          maoE={[-60, -48 + 6 * Math.sin(a * 3)]} maoD={[58, -40]} s={[1 / respira(a, 3, 0.03), respira(a, 3, 0.03)]} />
      </Em>
      <CirculoMarca a={a} t={tProblema} x={GOTA_SO[0] - 4} y={supS - 66} rx={96} ry={102} />
    </g>
  );
  return (
    <g>
      <defs>{def}</defs>
      <g filter={desat > 0 ? `url(#${id})` : undefined}>
        <Camera cam={camCamada(cam, 0.55)} tremor={tr}><EstomagoFundo a={aF} /></Camera>
        <Camera cam={cam} tremor={tr}>
          <EstomagoMeio a={aF} />
          <LagoAcido a={aF} agitacao={0.5} />
          {bando}
          <Plataforma a={aF} alavanca={1} ph={1.5} />
          {plat}
        </Camera>
        <Camera cam={camCamada(cam, 1.35)} tremor={tr}><EstomagoFrente a={aF} /></Camera>
      </g>
      {desat > 0 && <rect width={1920} height={1080} fill="#2a3550" opacity={0.18 * desat} />}
      <Camera cam={cam} tremor={tr}>{sola}</Camera>
      {desat > 0 && <Vinheta int={0.55 * desat} />}
      <Flash a={a} t={tSo} quadros={2} op={0.35} />
    </g>
  );
};

/* ================================================================== P2 · a parede é carne */
const GULP = { c: 4, r: 3 };
const VIZINHOS: [number, number, number][] = [[3, 3, 0], [5, 3, 0.05], [4, 2, 0.08], [3, 2, 0.12], [5, 4, 0.1], [4, 4, 0.03]];

const P2: React.FC<{ a: number }> = ({ a }) => {
  // largo → punch-in no tijolinho que engole seco ("também") → abre de novo no "carne" (todos em pânico)
  const kick = a >= tCarne ? 0.05 * Math.exp(-7 * (a - tCarne)) : 0;
  const W0: Cam = { z: 1.0, x: 960, y: 540 }, W1: Cam = { z: 1.08, x: 910, y: 530 }, PUNCH: Cam = { z: 1.45, x: 760, y: 500 };
  const cam0: Cam = a < tTambem - 0.06 ? camEntre(a, C2, tTambem - 0.06, W0, W1)
    : a < tCarne - 0.04 ? camEntre(a, tTambem - 0.06, tTambem + 0.08, W1, PUNCH, saida)
    : camEntre(a, tCarne - 0.04, tCarne + 0.1, PUNCH, { z: 1.12, x: 900, y: 560 }, saida);
  const deriva = a > tCarne + 0.1 ? (a - tCarne - 0.1) * 0.03 : 0;
  const cam: Cam = { ...cam0, z: (cam0.z ?? 1) + kick + deriva };
  const tr = tremor(a, [tCarne], 12, 0.5);
  const nota = tTambem - 0.45;
  const [gx, gy] = celula(GULP.c, GULP.r);
  // tijolinho que engole seco
  const percebeu = a >= nota;
  const pop = percebeu ? 1 + 0.07 * Math.exp(-8 * (a - nota)) * Math.sin((a - nota) * 30) : 1;
  const engole: Pt = a >= tTambem && a < tTambem + 0.45 ? (() => { const s = (a - tTambem) / 0.45; const k = Math.exp(-4 * s) * Math.sin(s * Math.PI * 2.5); return [1 + 0.07 * k, 1 - 0.12 * k] as Pt; })() : [pop, pop];
  const exprG: Expr = !percebeu ? "feliz" : a < tTambem ? "surpresa" : a < tCarne ? "medo" : "panico";
  const olharG: Pt = !percebeu ? [Math.sin(a * 0.8) * 0.6, -0.2] : [0.85, 0.6];
  const treme = a >= tCarne ? 1 : 0;
  // gota em primeiro plano
  const gPos: Pt = [1640, 962];
  const pulinho = a > tCarne + 0.05 && a < tCarne + 0.4 ? Math.sin(((a - tCarne - 0.05) / 0.35) * Math.PI) * 40 : 0;
  return (
    <g>
      <rect width={1920} height={1080} fill="#c4566a" />
      <Camera cam={cam} tremor={tr}>
        <ParedeClose a={a} />
        {VIZINHOS.map(([c, r, d]) => {
          const on = a >= tCarne + d;
          if (!on) return null;
          const sp = mola(a, tCarne + d, 18, 7);
          return <CelulaViva key={`${c}${r}`} a={a} c={c} r={r} expr={(c + r) % 2 ? "panico" : "medo"} olhar={[0.8, 0.5]} boca={(c + r) % 2 ? 0.35 : 0} sq={[0.92 + 0.08 * sp, 0.92 + 0.08 * sp]} dx={Math.sin(a * 55 + c * 3 + r) * 3} />;
        })}
        <CelulaViva a={a} c={GULP.c} r={GULP.r} expr={exprG} olhar={olharG} sq={engole} dx={treme * Math.sin(a * 60) * 3} boca={a >= tCarne ? 0.4 : 0} />
        {a > tTambem && <g transform={`translate(${gx + 70} ${gy - 70 + c01((a - tTambem) / 0.8) * 60})`}><Suor x={0} y={0} s={1.6} rot={-10} /></g>}
        {a > tTambem + 0.2 && <g transform={`translate(${gx - 80} ${gy - 60 + c01((a - tTambem - 0.2) / 0.8) * 50})`}><Suor x={0} y={0} s={1.3} rot={12} /></g>}
        <Glup a={a} t={tTambem + 0.04} x={gx + 30} y={gy - 120} />
        {a >= nota && a < nota + 0.35 && <Risquinhos x={gx} y={gy - 40} r={110} n={5} ang={-90} />}
        <LagoAcido a={a} nivel={930} x0={-400} x1={2300} fundo={1400} reflexos={[]} agitacao={0.45} />
        <Ondulacao a={a} t={tCarne + 0.4} x={gPos[0]} y={gPos[1] - 6} tam={0.7} achata={0.25} cor={C.acidoB} brilha />
        <Em x={gPos[0]} y={gPos[1] - pulinho} s={2.2}>
          <Gota a={a} seed={9} expr="maroto" olhar={[-1, -0.55]} vira={-0.6} boca={a > tCarne + 0.15 && a < tCarne + 0.75 ? 0.4 : 0.08} pisca={piscar(a, 9)} ponta={-6}
            maoE={[-66, -60 + Math.sin(a * 4) * 6]} maoD={[60, -44]} s={pulinho > 2 ? [0.94, 1.07] : [1 / respira(a, 1, 0.03), respira(a, 1, 0.03)]} />
        </Em>
      </Camera>
      <TituloImpacto a={a} t={tCarne} texto="A PAREDE É CARNE" destaque="CARNE" cor="#ff5a6e" y={150} tam={118} />
      <Vinheta int={0.45} />
    </g>
  );
};

/* ================================================================== P3 · o bando vira e avança (ponto de vista da parede) */
const LANES = [-360, -180, 0, 180, 360];
const VIRA0 = [0.65, -0.55, 0.5, -0.7, 0.45];
const HOP = 0.5; // período do pulinho em câmera lenta

const P3: React.FC<{ a: number }> = ({ a }) => {
  const cam: Cam = camEntre(a, C3, C4, { z: 1.36, x: 860, y: 718 }, { z: 1.44, x: 850, y: 722 });
  const fase = Math.max(0, (a - tEncosta) / HOP), n = Math.floor(fase), fr = fase - n;
  // avanço contínuo (câmera lenta) + degrauzinho a cada pulo
  const adv = a < tEncosta ? 0 : 0.75 * c01((a - tEncosta) / 0.95) + 0.25 * c01((Math.min(2, n) + suave(Math.min(1, fr / 0.8))) / 2);
  const pousos = Array.from({ length: 6 }, (_, i) => tEncosta + (i + 0.8) * HOP);
  const gotas = LANES.map((dx, i) => {
    const tv = tAcido + i * 0.05;
    const vira = a < tv ? VIRA0[i] + 0.1 * Math.sin(a * 1.3 + i) : VIRA0[i] * (1 - mola(a, tv, 16, 7));
    const virou = a >= tv;
    const s = lerp(1.15, 2.5, adv) * (1 + 0.04 * (i % 2));
    const x = 960 + dx * lerp(1, 2.0, adv);
    const pe = 690 + adv * 120 + Math.sin(a * 2 + i) * 3;
    const hop = a >= tEncosta && fr < 0.8 ? Math.sin((fr / 0.8) * Math.PI) * 70 * s : a >= tv && a < tv + 0.25 ? Math.sin(((a - tv) / 0.25) * Math.PI) * 22 : 0;
    const sq = a >= tEncosta ? (fr < 0.8 && hop > 6 ? [0.93, 1.08] : amassa(a, pousos, 0.16, 0.3)) : [1, 1];
    return { i, s, x, pe, hop, el: (
      <Em key={i} x={x} y={pe - hop} s={s}>
        <Gota a={a * 0.45} seed={i + 4} expr={virou ? "maroto" : i % 2 ? "neutro" : "feliz"} vira={vira} olhar={virou ? [0, 0.15] : [VIRA0[i] > 0 ? 0.9 : -0.9, 0]} boca={virou ? 0.32 + 0.05 * Math.sin(a * 3 + i) : 0}
          pisca={virou ? 0 : piscar(a, i + 20)} maoE={virou ? [-74, -84] : [-60, -40]} maoD={virou ? [74, -84] : [60, -40]} s={sq as Pt} sombra={hop < 4} />
      </Em>
    ) };
  });
  gotas.sort((p, q) => p.s - q.s);
  const sustoT = tAcido + 0.15;
  return (
    <g>
      <Estomago a={a * 0.45 + 24} cam={cam} agitacao={0.35} alavanca={1} ph={1.5} frente={false} />
      <Bolhas a={a * 0.35} x={960} y={900} larg={1500} alt={600} n={16} tam={1.6} seed={21} vel={0.6} />
      {gotas.map((g) => g.el)}
      {/* cantos: tijolinhos da parede (somos a parede) */}
      <g>
        <path d="M-40 1120 L-40 560 Q160 600 300 760 Q380 900 420 1120 Z" fill="#c4566a" stroke={C.linha} strokeWidth={6} />
        <Em x={120 + Math.sin(a * 50) * 2} y={930} rot={8}><FaceTijolo w={330} h={290} expr={a >= sustoT ? "panico" : "medo"} olhar={[0.9, -0.3]} boca={a >= sustoT ? 0.3 : 0} vira={0.45} seed={51} tint={0.1} nucleo={[-0.6, 0.55]} /></Em>
        <Em x={-60} y={620} rot={4}><FaceTijolo w={300} h={260} expr="medo" olhar={[1, 0.1]} vira={0.5} seed={53} tint={0.2} nucleo={[-0.6, 0.55]} pisca={piscar(a, 53)} /></Em>
        <path d="M1960 1120 L1960 640 Q1780 690 1690 840 Q1640 960 1630 1120 Z" fill="#c4566a" stroke={C.linha} strokeWidth={6} />
        <Em x={1820 + Math.sin(a * 47) * 2} y={960} rot={-7}><FaceTijolo w={320} h={280} expr="medo" olhar={[-0.9, -0.3]} vira={-0.45} seed={57} tint={0.05} nucleo={[0.6, 0.55]} pisca={piscar(a, 57)} /></Em>
        {a >= sustoT && <Suor x={210} y={800} s={1.8} rot={-15} />}
      </g>
      <Vinheta int={0.55} />
    </g>
  );
};

/* ================================================================== P4 · ALERTA VERMELHO na sala */
const B0 = 150, B1 = 240;
const bpm4 = (a: number) => lerp(B0, B1, c01((a - C4) / (C5 - C4)));
const fase4 = (a: number) => { const t = Math.max(0, Math.min(a, C5) - C4), k = (B1 - B0) / (C5 - C4); return (B0 * t + 0.5 * k * t * t) / 60 + Math.max(0, a - C5) * B1 / 60; };
const tGrito = C4 + 0.2;

const P4: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = congela(aG, [tGrito], 3);
  const cam = camEntre(aG, C4, C5, { ...CAM_GERAL, z: 1.16 }, { z: 1.34, x: 1000, y: 650 });
  const t1 = tremor(aG, [tGrito], 20, 0.6), mm = camMao(aG, 5, 6);
  const tr: Pt = [t1[0] + mm[0], t1[1] + mm[1]];
  const alerta = ir(aG, C4, C4 + 0.1, 0.3, 1);
  const grita = a >= tGrito;
  const inspira = !grita ? ir(a, C4, tGrito - 0.02, 0, 1) : 0;
  const incl = !grita ? -8 * inspira : acao(a, tGrito, -8, 6, { prep: 0.01, dur: 0.07, sobra: 0.5, assenta: 0.5 });
  const [sx, sy] = !grita ? [1 - 0.05 * inspira, 1 + 0.06 * inspira] : amassa(a, [tGrito], 0.12, 0.4);
  const miolo = (
    <Miolo a={aG} expr={grita ? "panico" : "surpresa"} vira={0.35} olhar={grita ? [0.3, 0] : [0.6, -0.7]} pisca={0}
      boca={grita ? 0.75 + 0.25 * Math.abs(Math.sin(aG * 10)) : 0.2 * inspira} grito={grita ? 1 : 0} alerta={alerta}
      megafone megaAng={lerp(20, -12, saida(c01((aG - C4) / 0.15)))} maoD={[68, lerp(-120, -150, saida(c01((aG - C4) / 0.15)))]} maoE={grita ? [-112, -250 + Math.sin(aG * 18) * 10] : [-84, -62]} fechaE={grita ? 0.3 : 0.5}
      incl={incl} s={[sx, sy]} />
  );
  const bpm = bpm4(aG), f = fase4(aG), bate = ((f % 1) * 60) / bpm + 1e-4;
  const pulo = Math.abs(Math.sin((aG - C4) * 8.5)) * 26;
  const tum = (
    <g transform={`translate(0 ${-pulo})`}>
      <TumTum bate={bate} bpm={bpm} a={aG} abraca treme={1} suor={1} expr="panico" olhar={[-0.4 + 0.3 * Math.sin(aG * 7), -0.3]} vira={-0.15} sombra={pulo < 6} s={pulo < 4 ? [1.06, 0.94] : [0.97, 1.04]} />
    </g>
  );
  const pes: Pt = POS_SALA.tum;
  const boca: Pt = [POS_SALA.miolo[0] + 146, POS_SALA.miolo[1] - 182];
  return (
    <g>
      <SalaMontada a={aG} cam={cam} tr={tr} tela={<TelaAlerta a={aG} t0={C4} />} alerta={alerta} cor="vermelho"
        monitores={[<MonitorECG key="e" a={aG} fase={f} bpm={bpm} alerta={1} />]}
        miolo={miolo} tum={tum}
        atras={<LinhasVelocidade a={aG} x={POS_SALA.miolo[0] + 60} y={POS_SALA.miolo[1] - 200} r={300} n={40} op={0.3} de={tGrito} ate={C5} cor="#5a0a14" />}
        meio={
          <g>
            <Estrela a={aG} t={tGrito} x={boca[0] + 75} y={boca[1] - 6} r={88} quadros={3} seed={5} cor={C.verm} />
            <OndasSom a={aG} t={tGrito} ate={C5} x={boca[0] + 30} y={boca[1]} ang={-12} tam={0.8} periodo={0.13} alcance={190} cor="#ff4a4a" />
            <Risquinhos x={pes[0]} y={pes[1] - 300 - pulo} r={60} n={5} />
          </g>
        } />
      <TituloImpacto a={aG} t={tGrito + 0.02} texto="ALERTA VERMELHO!" destaque="VERMELHO!" cor="#ff3b3b" y={150} tam={112} rot={-2} />
      <Flash a={aG} t={tGrito} quadros={2} cor="#ffd0d0" op={0.5} />
    </g>
  );
};

/* ================================================================== P5 · Bucho com babador "EU" */
const P5: React.FC<{ a: number }> = ({ a }) => {
  const snap = a >= tMesmo ? 0.24 * saida(c01((a - tMesmo) / 0.12)) : 0;
  const cam0 = camEntre(a, C5, C6, { z: 1.72, x: 1360, y: 425 }, { z: 1.86, x: 1380, y: 420 });
  const cam: Cam = { ...cam0, z: (cam0.z ?? 1) + snap, y: (cam0.y ?? 540) - snap * 60, x: (cam0.x ?? 960) + snap * 30 };
  const tr = tremor(a, [tDigerir, tMesmo], 10, 0.4);
  const vira = c01((a - tEle + 0.2) / 0.3); // talheres viram
  const giro = acao(a, tEle, 0, 1, { prep: 0.18, dur: 0.12, recuo: 0.15, sobra: 0.12 });
  const exprB: Expr = a < tDigerir ? "maroto" : a < tEle ? "surpresa" : a < tMesmo ? "medo" : "panico";
  const olharB: Pt = a < tDigerir ? [0.2, -0.2] : a < tEle ? [0.05, 0.9] : a < tMesmo ? [-0.7, 0.3] : [0, 0.1];
  const maoE: Pt = [lerp(-158, -170, vira), lerp(-170, -116, vira) + Math.sin(a * 3) * 3];
  const maoD: Pt = [lerp(150, 196, vira), lerp(-186, -118, vira) + Math.sin(a * 3.3) * 3];
  const panico = a >= tMesmo;
  const pulo = panico && a < tMesmo + 0.35 ? Math.sin(((a - tMesmo) / 0.35) * Math.PI) * 30 : 0;
  const [sx, sy] = amassa(a, [tDigerir, tMesmo + 0.35], 0.12, 0.35);
  const bib = mola(a, tDigerir, 15, 6.5);
  const treme = panico ? Math.sin(a * 55) * 2.5 : 0;
  const bucho = (
    <g transform={`translate(${EST.plataforma.bucho + treme} ${EST.plataforma.y - pulo})`}>
      <Bucho a={a} expr={exprB} olhar={olharB} pisca={a < tDigerir ? piscar(a, 6) : 0} boca={a < tDigerir ? (a > C5 + 0.1 ? 0.25 * Math.abs(Math.sin(a * 6)) : 0) : panico ? 0.55 : 0}
        maoE={maoE} maoD={maoD} fechaE={0.9} fechaD={0.9} s={[sx, sy]}
        objE={<g transform={`rotate(${lerp(-10, 80, giro)})`}><g transform="translate(0 -40) scale(0.8)"><Garfo /></g></g>}
        objD={<g transform={`rotate(${lerp(10, -80, giro)})`}><g transform="translate(0 -40) scale(0.8)"><Faca /></g></g>} />
      {bib > 0.01 && (
        <g transform={`translate(-18 ${-112 * sy}) scale(${(0.48 * bib).toFixed(3)} ${(0.48 * bib * sy).toFixed(3)})`}>
          <Babador texto="EU" a={a} />
        </g>
      )}
      {panico && <Suor x={70} y={-250} s={1.2} rot={-12} />}
      {panico && <Suor x={-120} y={-236} s={1} rot={14} />}
      {panico && <Risquinhos x={-14} y={-300} r={60} n={5} />}
    </g>
  );
  const globi = (
    <Em x={1660} y={EST.plataforma.y} s={0.84}>
      <Globi expr={a < tEle ? "surpresa" : "panico"} vira={-0.5} olhar={[-0.9, a < tEle ? 0.3 : 0]} pisca={a < tEle ? piscar(a, 12) : 0}
        maoE={a < tMesmo ? [-120, -150] : [-80, -182]} maoD={a < tMesmo ? [120, -150] : [84, -186]} lenco={8 * Math.sin(a * 3) + balanco(a, [tMesmo], 20)} s={[1 / respira(a, 4), respira(a, 4)]} />
    </Em>
  );
  return (
    <g>
      <Estomago a={a} cam={cam} agitacao={0.6} alavanca={1} ph={1.5} naPlataforma={<g transform={`translate(${tr[0] / (cam.z ?? 1)} ${tr[1] / (cam.z ?? 1)})`}>{globi}{bucho}</g>} />
      <Camera cam={cam}>
        <Estrela a={a} t={tDigerir} x={EST.plataforma.bucho - 18} y={EST.plataforma.y - 70} r={80} quadros={3} seed={3} />
      </Camera>
      <Flash a={a} t={tMesmo} quadros={2} op={0.35} />
    </g>
  );
};

/* ================================================================== P6 · a 2 cm da parede · hit-stop */
const BORDA = 455, NIVEL6 = 870;
const tPulo1 = C6 + 0.06, tPouso1 = C6 + 0.5, tBote = C6 + 0.56, tPara = C6 + 0.8;
const xGota6 = (a: number) => {
  if (a < tPulo1) return 1010;
  if (a < tPouso1) return lerp(1010, 790, (a - tPulo1) / (tPouso1 - tPulo1));
  if (a < tBote) return 790;
  return lerp(790, 590, saida(c01((a - tBote) / (tPara - tBote))));
};

const P6: React.FC<{ a: number }> = ({ a }) => {
  const aF = Math.min(a, tPara); // hit-stop: o mundo para no bote
  const parado = a >= tPara;
  const k = suave(c01((a - tPara) / 0.65));
  const cam: Cam = parado ? camEntre(a, tPara, 50.0, { z: 1.06, x: 830, y: 560 }, { z: 1.32, x: 640, y: 640 }, saida) : camEntre(a, C6, tPara, { z: 1.0, x: 900, y: 540 }, { z: 1.06, x: 830, y: 560 });
  const tr = tremor(a, [tPara], 10, 0.25);
  const x = xGota6(aF);
  const sup = ondaEm(x, aF, NIVEL6, 0.35);
  const h1 = aF >= tPulo1 && aF < tPouso1 ? arco(aF, tPulo1, tPouso1, [0, 0], [0, 0], 120)[1] : 0;
  const h2 = aF >= tBote ? -Math.sin(c01((aF - tBote) / (tPara - tBote)) * Math.PI * 0.6) * 60 : 0;
  const y = sup + h1 + h2;
  const sq: Pt = aF < tPulo1 ? [1 / respira(aF, 2, 0.03), respira(aF, 2, 0.03)] : aF < tPouso1 ? [0.92, 1.1] : aF < tBote ? (amassa(aF, [tPouso1], 0.2, 0.3) as Pt) : [1.12, 0.92];
  const bote = aF >= tBote;
  const encolhe = c01((aF - tPouso1) / 0.35);
  // pulsos de coração na vinheta
  const pulso = parado ? [0.25, 0.6, 0.95].reduce((s, d) => s + Math.exp(-Math.pow((a - tPara - d) / 0.06, 2)) * 0.12, 0) : 0;
  const tip: Pt = [x - 150, y - 270];
  return (
    <g>
      <rect width={1920} height={1080} fill="#3a0d1f" />
      <Camera cam={camCamada(cam, 0.55)} tremor={tr}><EstomagoFundo a={aF} /></Camera>
      <Camera cam={cam} tremor={tr}>
        <ColunaParede a={aF} borda={BORDA} alvoY={y - 150} encolhe={encolhe} treme={encolhe} />
        <LagoAcido a={aF} nivel={NIVEL6} x0={-400} x1={2400} fundo={1500} reflexos={[{ x0: -400, x1: BORDA, cor: "#c24f6a" }]} agitacao={0.35} />
        {y < sup - 8 && <ellipse cx={x - 10} cy={sup + 4} rx={110 * (1 - Math.min(0.4, (sup - y) / 400))} ry={16} fill="#1e4a10" opacity={0.28} />}
        <Em x={x} y={y} s={2.05}>
          <Gota a={aF} seed={5} expr={bote ? "bravo" : "maroto"} vira={-0.75} olhar={[-1, -0.1]} boca={bote ? 0.85 : 0.3} pisca={0} ponta={bote ? -22 : -10}
            maoE={bote ? [-92, -96] : [-70, -70]} maoD={bote ? [40, -110] : [64, -60]} s={sq} sombra={h1 > -4} />
        </Em>
        {parado && <MedidaCm a={a} t={tPara + 0.22} x0={BORDA + 4} x1={tip[0] + 30} y={tip[1] - 70} />}
        {parado && <Risquinhos x={BORDA - 120} y={y - 240} r={90} n={4} ang={-150} />}
      </Camera>
      <Vinheta int={0.35 + 0.6 * k + pulso} raio={0.72 - 0.26 * k} />
      <Flash a={a} t={tPara} quadros={1} op={0.4} />
    </g>
  );
};

export const Cena5: React.FC<{ a: number }> = ({ a }) => {
  const t = Math.min(50.35, Math.max(37.7, a));
  if (t < C2) return <P1 a={t} />;
  if (t < C3) return <P2 a={t} />;
  if (t < C4) return <P3 a={t} />;
  if (t < C5) return <P4 a={t} />;
  if (t < C6) return <P5 a={t} />;
  return <P6 a={t} />;
};
void entrada; void ruido; void Ondulacao;
