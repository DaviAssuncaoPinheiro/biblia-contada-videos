// CENA 6 · O ESCUDO (50–63 s). Close na PAREDE de tijolinhos do estômago, com o lago de ácido na frente.
//   49,7  entra pela íris em (960,600): a Gota congelada a centímetros da parede, Tijolinho em pânico
//   50,3  "Aí": uma bolha azul brota da argamassa bem na mordida → BOING, a Gota é arremessada pra câmera
//   50,4  bolhas brotam pela parede, estouram e soltam os GOSMOS, que caem no ressalto bocejando
//   51,05 "escudo.": a MuralhaMuco cresce de baixo pra cima (mola) engolindo os Gosmos; "O ESCUDO" bate com tremor
//   52,2  push-in: RotuloMao "MUCO" (53,0) e "BICARBONATO" (54,2) com setas; bicarbonato pisca dentro da gelatina
//   55,65 corte baixo: 3 Gotas (de costas, da esquerda, da direita) se jogam e GRUDAM na muralha ("bate…" 56,45)
//         — ondulação, Estrela, hit-stop de 4 quadros, tremor
//   57,7  "…e apaga.": PSSH em cascata, cada uma cai como gota neutra tonta no lago; o Gosmo de plantão boceja: "próximo…"
//   58,9  abre: muralha inteira com brilho passando, Gotas batendo ao fundo e virando espuma; Glóbi dá joinha
import React from "react";
import { C, Cam, Em, FONTE, Pt, arco, c01, camEntre, lerp, mola, piscar, respira, saida, suave, tagarela, tremor, amassa, balanco, rng } from "../../base";
import { Gota } from "../../personagens/gota";
import { Gosmo, MuralhaMuco, Impacto } from "../../personagens/gosmo";
import { Espuma, Estrela, Brilhinho, Tontura, TituloImpacto, RotuloMao, Ondulacao } from "../../fx";
import { TextoGrosso } from "../../fx";
import { camCamada } from "../../cenarios/comum";
import { Splash, ondaEm } from "../../cenarios/estomago";
import { FALAS, palavra } from "../roteiro";
import {
  BORDA_Y, LAGO_Y, EstadoTij, FrenteParede, GlobiBoia, GotaCostas, LagoParede, ParedeC6, Polegar, PregasTopo, Ressalto,
  boia, congelaLocal, globiNoCanto, paraTela, vista,
} from "./c6_mundo";

const T_ESC = palavra("escudo.");
const T_MUCO = palavra("muco");
const T_BIC = palavra("bicarbonato.");
const T_BATE = palavra("bate…");
const T_APAGA = palavra("apaga.");
const F_GOSMA = FALAS.find((f) => f.texto.startsWith("Uma gosma"))!;
const T_CORTE = 55.65; // corte para o plano baixo dos impactos
const T_ABRE = 58.9; // abre para o plano geral

/* ------------------------------------------------------------------ elenco: Gosmos */
const MW = 2400, MH = 380, MCX = 960; // muralha
const GX = Array.from({ length: 7 }, (_, i) => MCX - MW / 2 + (MW * (i + 0.5)) / 7); // = rostos da muralha
const BOLHA_Y = 640;
const tBolha = (i: number) => (i === 3 ? 50.22 : 50.36 + Math.abs(i - 3) * 0.08 + (i % 2) * 0.03);
const tPop = (i: number) => (i === 3 ? 50.62 : tBolha(i) + 0.3);
const tPouso = (i: number) => tPop(i) + 0.16;
const tFunde = (i: number) => T_ESC + 0.06 + Math.abs(i - 3) * 0.045;
const GUARDA = { x: 1330, y: 806, sai: 51.72, pousa: 51.98 };

/* ------------------------------------------------------------------ elenco: Gotas dos impactos (plano baixo) */
type Voo = { costas: boolean; vira: number; x0: number; y0: number; xIn?: number; tIn?: number; tSalto: number; tHit: number; tPssh: number; hit: Pt; s0: number; s1: number; h: number; pouso: number; seed: number };
const HITS = [T_BATE, T_BATE + 0.35, T_BATE + 0.7];
const PSSH = [T_APAGA - 0.12, T_APAGA + 0.02, T_APAGA + 0.16];
const VOOS: Voo[] = [
  { costas: true, vira: 0, x0: 540, y0: 1005, tSalto: HITS[0] - 0.3, tHit: HITS[0], tPssh: PSSH[0], hit: [880, 600], s0: 2.1, s1: 1.0, h: 120, pouso: 760, seed: 1 },
  { costas: false, vira: 0.6, x0: 230, y0: 878, xIn: -160, tIn: T_CORTE - 0.05, tSalto: HITS[1] - 0.32, tHit: HITS[1], tPssh: PSSH[1], hit: [625, 565], s0: 1.25, s1: 1.0, h: 190, pouso: 430, seed: 2 },
  { costas: false, vira: -0.6, x0: 1560, y0: 885, xIn: 1950, tIn: T_CORTE + 0.15, tSalto: HITS[2] - 0.34, tHit: HITS[2], tPssh: PSSH[2], hit: [1135, 640], s0: 1.3, s1: 1.0, h: 260, pouso: 1210, seed: 3 },
];

/* ------------------------------------------------------------------ Gotas do plano geral (fundo) */
type VooF = { t: number; x: number; y: number; x0: number; lado: number; seed: number; texto: string; pouso: number };
const VOOS_F: VooF[] = (() => {
  const R = rng(66);
  const xs = [520, 1180, 140, 860, 1660, 360, 1440, 1000, 1880, 260, 700, 1560, 1250];
  return xs.map((x, k) => {
    const t = 59.55 + k * 0.27 + R() * 0.08;
    const y = 540 + R() * 130;
    return { t, x, y, x0: x + (R() - 0.5) * 260, lado: R() > 0.5 ? 1 : -1, seed: 10 + k, texto: k % 3 === 0 ? "PSSH!" : k % 3 === 1 ? "" : "TSSS", pouso: x + (R() - 0.5) * 240 };
  });
})();

/* ------------------------------------------------------------------ câmera */
const camCena = (a: number): Cam => {
  if (a < 50.45) return { z: 1.35 + 0.035 * c01((a - 49.7) / 0.75), x: 960, y: 560 };
  if (a < 51.0) return camEntre(a, 50.45, 51.0, { z: 1.385, x: 960, y: 560 }, { z: 1.0, x: 960, y: 530 }, saida);
  if (a < 52.2) return camEntre(a, 51.0, 52.2, { z: 1.0, x: 960, y: 530 }, { z: 1.04, x: 958, y: 532 }, (x) => x);
  if (a < T_CORTE) return camEntre(a, 52.2, T_CORTE, { z: 1.04, x: 958, y: 532 }, { z: 1.17, x: 945, y: 548 }, suave);
  if (a < 57.7) return camEntre(a, T_CORTE, 57.7, { z: 1.3, x: 900, y: 600 }, { z: 1.36, x: 900, y: 606 }, suave);
  if (a < T_ABRE) return camEntre(a, 57.7, T_ABRE, { z: 1.36, x: 900, y: 606 }, { z: 1.26, x: 905, y: 612 }, suave);
  if (a < 60.5) return camEntre(a, T_ABRE, 60.5, { z: 1.26, x: 905, y: 612 }, { z: 0.86, x: 960, y: 505 }, suave);
  return camEntre(a, 60.5, 63.3, { z: 0.86, x: 960, y: 505 }, { z: 0.905, x: 975, y: 500 }, (x) => x);
};

/* ------------------------------------------------------------------ peças */
/** bolha de muco brotando da argamassa (translúcida, com reflexo) */
const BolhaMuco: React.FC<{ x: number; y: number; r: number; sx?: number; sy?: number; a: number }> = ({ x, y, r, sx = 1, sy = 1, a }) => {
  if (r < 1) return null;
  const w = 1 + 0.05 * Math.sin(a * 23), h = 1 - 0.05 * Math.sin(a * 23);
  return (
    <g transform={`translate(${x} ${y}) scale(${sx * w} ${sy * h})`}>
      <circle r={r} fill={C.muco} opacity={0.62} stroke={C.linha} strokeWidth={4.5} />
      <circle r={r * 0.78} cx={r * 0.08} cy={r * 0.1} fill={C.mucoS} opacity={0.2} />
      <path d={`M${-r * 0.62} ${-r * 0.12} Q${-r * 0.55} ${-r * 0.6} ${-r * 0.1} ${-r * 0.7}`} stroke="#fff" strokeWidth={Math.max(3, r * 0.14)} fill="none" strokeLinecap="round" />
      <circle cx={r * 0.25} cy={-r * 0.62} r={r * 0.08} fill="#fff" />
      {[0, 1, 2].map((i) => <circle key={i} cx={Math.sin(i * 2.3) * r * 0.4} cy={r * 0.3 - ((a * 0.8 + i * 0.33) % 1) * r * 0.8} r={r * 0.07} fill="none" stroke="#fff" strokeWidth={2} opacity={0.8} />)}
    </g>
  );
};
/** estouro de bolha: anel + gotinhas */
const Estouro: React.FC<{ a: number; t: number; x: number; y: number; r?: number }> = ({ a, t, x, y, r = 60 }) => {
  const s = a - t;
  if (s < 0 || s > 0.3) return null;
  const p = s / 0.3;
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - p}>
      <circle r={r * (1 + p * 0.8)} fill="none" stroke="#fff" strokeWidth={10 * (1 - p)} />
      {Array.from({ length: 8 }, (_, i) => { const g = (i / 8) * Math.PI * 2 + 0.3; const d = r * (1 + p * 1.4); return <circle key={i} cx={Math.cos(g) * d} cy={Math.sin(g) * d + 60 * p * p} r={7 * (1 - p) + 2} fill={C.mucoB} stroke={C.linha} strokeWidth={2.5} />; })}
    </g>
  );
};

export const Cena6: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(Math.max(aG, 49.5), 63.6);
  const at = congelaLocal(a, HITS, 4); // tempo dos atores (hit-stop nos impactos)
  const cam = camCena(a);
  const tr = tremor(a, [50.37, T_ESC + 0.08, ...HITS, ...VOOS_F.map((v) => v.t)], 12, 0.4);
  const trF = tremor(a, VOOS_F.map((v) => v.t), 3, 0.25);
  const tremCam: Pt = a > 59.4 ? [tr[0] * 0.25 + trF[0], tr[1] * 0.25 + trF[1]] : tr;
  const vis = vista(cam, 200);
  const plano = a < T_CORTE ? "AB" : a < T_ABRE ? "D" : "F";

  // ---------------- muralha
  const ky = a < T_ESC - 0.05 ? 0 : Math.max(0, mola(a, T_ESC - 0.05, 9, 5.2));
  const impactos: Impacto[] = [
    ...VOOS.map((v) => ({ x: v.hit[0] - MCX, y: v.hit[1] - BORDA_Y, t: v.tHit })),
    ...VOOS_F.map((v) => ({ x: v.x - MCX, y: v.y - BORDA_Y, t: v.t })),
    { x: 0, y: -MH * 0.5, t: T_ESC + 0.25 },
  ];

  // ---------------- parede: Tijolinho em pânico perto da Gota no começo
  const estado = (c: number, r: number): EstadoTij | null => {
    if (c === 9 && r === 6) {
      if (a < 50.42) return { expr: "panico", olhar: [1, 0.1], suor: true, dx: Math.sin(a * 60) * 1.5 };
      if (a < 51.3) return { expr: "surpresa", olhar: [0.6, 0.6] };
      return null;
    }
    if (a < 50.6 && r >= 5 && r <= 7 && c >= 8 && c <= 11) return { expr: "medo", olhar: [0.8, 0.2] };
    if (a > T_ESC && a < 52.6 && r <= 4) return { expr: "feliz", olhar: [0, 1] };
    return null;
  };

  // ---------------- Gota do começo (congelada → BOING)
  let gotaIni: React.ReactNode = null;
  if (a < 51.0) {
    const tB = 50.37;
    if (a < tB) {
      const ant = c01((a - 50.12) / 0.15), dis = c01((a - 50.27) / 0.1);
      const x = 1080 + 12 * suave(ant) - 90 * dis * dis, y = 690 - 8 * suave(ant) - 25 * dis;
      const rot = -12 + 10 * suave(ant) - 22 * dis;
      const sq: [number, number] = [1.15 * (1 - 0.06 * ant + 0.18 * dis), 1.15 * (1 + 0.06 * ant - 0.12 * dis)];
      const treme = a < 50.12 ? Math.sin(a * 90) * 1.4 : 0;
      gotaIni = (
        <Em x={x + treme} y={y} rot={rot}>
          <Gota a={a < 50.12 ? 50.0 : a} seed={5} expr="bravo" boca={0.85} vira={-0.6} olhar={[-1, -0.2]} maoE={[-84, -122]} maoD={[62, -132]} s={sq} sombra={false} />
        </Em>
      );
    } else {
      const p = c01((a - tB) / 0.5);
      const [x, y] = arco(a, tB, tB + 0.5, [990, 660], [1480, 1380], 160, (q) => q);
      const s = lerp(1.15, 2.7, p * p);
      gotaIni = (
        <g>
          <Em x={x} y={y} rot={-30 + p * 560}>
            <Gota a={a} seed={5} expr={p < 0.25 ? "surpresa" : "tonto"} vira={0.2} maoE={[-74, -126]} maoD={[74, -126]} s={[s, s]} sombra={false} />
          </Em>
        </g>
      );
    }
  }
  const boingS = a - 50.37;

  // ---------------- Gosmos brotando e se fundindo
  const gosmos: React.ReactNode[] = [];
  const bolhas: React.ReactNode[] = [];
  GX.forEach((gx, i) => {
    if (gx < vis[0] - 150 || gx > vis[2] + 150) return;
    const tb = tBolha(i), tp = tPop(i), tl = tPouso(i), tf = tFunde(i);
    if (a < tb) return;
    if (a < tp) {
      let r = 58 * Math.max(0, mola(a, tb, 13, 6));
      let sx = 1, sy = 1;
      if (i === 3 && a > 50.37) { const k = Math.exp(-9 * (a - 50.37)) * Math.cos((a - 50.37) * 30); sx = 1 + 0.28 * k; sy = 1 - 0.24 * k; r = 62; }
      bolhas.push(<BolhaMuco key={"b" + i} x={i === 3 ? 950 : gx} y={BOLHA_Y} r={r} sx={sx} sy={sy} a={a} />);
      return;
    }
    bolhas.push(<Estouro key={"e" + i} a={a} t={tp} x={i === 3 ? 950 : gx} y={BOLHA_Y} />);
    if (a > tf + 0.34) return;
    const q = c01((a - tp) / (tl - tp));
    const fy = a < tl ? 720 + (BORDA_Y - 720) * q * q : BORDA_Y;
    const fx = i === 3 ? lerp(950, gx, q) : gx;
    const sqP = amassa(a, [tl], 0.25, 0.4);
    const est = a < tl ? [0.88, 1.15] : sqP;
    const boc = Math.pow(Math.sin(c01((a - tl - 0.04) / 0.85) * Math.PI), 0.7);
    const fk = c01((a - tf) / 0.32);
    const sF: [number, number] = [est[0] * (1 + 0.3 * fk) * (a < tp + 0.08 ? 0.7 + 0.3 * c01((a - tp) / 0.08) : 1), est[1] * (1 + 0.55 * fk) * respira(a, i, 0.02, 2.4)];
    gosmos.push(
      <Em key={"g" + i} x={fx} y={fy}>
        <Gosmo a={a} seed={i + 1} s={sF} boceja={boc} op={0.82 * (1 - fk)} pisca={piscar(a, 20 + i)} zzz={a > tl + 0.2 && fk === 0} olhar={[0, 0.3]} ondula={[tl]} sombra={fk < 0.5} />
      </Em>,
    );
  });

  // ---------------- Gosmo de plantão (sai da muralha, fica na frente com o escudo)
  let guarda: React.ReactNode = null;
  if (a > GUARDA.sai) {
    const p = c01((a - GUARDA.sai) / (GUARDA.pousa - GUARDA.sai));
    const [gx0, gy0] = arco(a, GUARDA.sai, GUARDA.pousa, [GUARDA.x - 40, 700], [GUARDA.x, GUARDA.y], 70, (x) => x);
    const sc = a < GUARDA.pousa ? lerp(0.55, 1, p) : 1;
    const sq = amassa(a, [GUARDA.pousa], 0.25, 0.45);
    const bocejos = [[52.3, 0.8, 0.55], [58.32, 0.95, 1], [62.05, 0.9, 0.85]];
    let boc = 0;
    for (const [t0, d, amp] of bocejos) boc = Math.max(boc, amp * Math.pow(Math.sin(c01((a - t0) / d) * Math.PI), 0.7));
    const pega = mola(a, 55.25, 10, 6);
    const ondula = [GUARDA.pousa, ...HITS.map((h) => h + 0.05)];
    const olhaGotas = a > T_CORTE && a < 58.2;
    guarda = (
      <Em x={a < GUARDA.pousa ? gx0 : GUARDA.x} y={a < GUARDA.pousa ? gy0 : GUARDA.y} s={sc * 1.02}>
        <Gosmo a={a} seed={9} s={[sq[0], sq[1] * respira(a, 2, 0.02, 2)]} boceja={boc} pisca={piscar(a, 41)} zzz={a > 52.2 && a < 55 || a > 59.3}
          escudo={a > 55.25} escudoPos={[118, -92 + (1 - Math.min(1, pega)) * 50]} ondula={ondula}
          expr="sono" olhar={olhaGotas ? [-0.9, -0.3] : [0.2, 0.3]} vira={olhaGotas ? -0.3 : 0} />
      </Em>
    );
  }

  // ---------------- Gotas dos impactos
  const gotasVoo: React.ReactNode[] = [];
  const gotasGrudadas: React.ReactNode[] = [];
  const espumas: React.ReactNode[] = [];
  const splash: Splash[] = [{ x: 1600, t: 51.3, forca: 0.7 }];
  VOOS.forEach((v, i) => {
    if (a < T_CORTE - 0.05) return;
    const centroY = (s: number) => 72 * s; // centro da gota acima dos pés
    if (at < v.tSalto) {
      // esperando / chegando aos pulinhos + antecipação
      let x = v.x0, y = v.y0;
      if (v.xIn !== undefined && v.tIn !== undefined) {
        const p = c01((at - v.tIn) / 0.55);
        x = lerp(v.xIn, v.x0, saida(p));
        y = v.y0 - Math.abs(Math.sin(p * Math.PI * 2)) * 50 * (1 - p * 0.5);
      }
      const k = c01((at - (v.tSalto - 0.24)) / 0.24);
      const sq: [number, number] = [v.s0 * (1 + 0.18 * k), v.s0 * (1 - 0.22 * k) * respira(at, i, 0.03, 5)];
      gotasVoo.push(
        <Em key={"v" + i} x={x} y={y}>
          {v.costas ? <GotaCostas a={at} seed={v.seed} s={sq} maoE={[-74, -60 - 40 * k]} maoD={[74, -60 - 40 * k]} />
            : <Gota a={at} seed={v.seed} s={[sq[0] * (v.vira > 0 ? 1 : 1), sq[1]]} vira={v.vira} expr={k > 0.3 ? "determinado" : "maroto"} olhar={[v.vira > 0 ? 1 : -1, -0.5]} pisca={piscar(at, 50 + i)} maoE={[-64, -36 + 20 * k]} maoD={[64, -36 + 20 * k]} />}
        </Em>,
      );
      return;
    }
    if (at < v.tHit) {
      const p = c01((at - v.tSalto) / (v.tHit - v.tSalto));
      const s = lerp(v.s0, v.s1, saida(p));
      const [x, y, ang] = arco(at, v.tSalto, v.tHit, [v.x0, v.y0], [v.hit[0], v.hit[1] + centroY(v.s1)], v.h, (q) => q);
      const est: [number, number] = [s * 0.86, s * 1.2];
      gotasVoo.push(
        <Em key={"v" + i} x={x} y={y} rot={v.costas ? 0 : (ang + 90) * 0.35}>
          {v.costas ? <GotaCostas a={at} seed={v.seed} s={est} maoE={[-92, -118]} maoD={[92, -118]} ponta={-10} />
            : <Gota a={at} seed={v.seed} s={est} vira={v.vira} expr="bravo" boca={0.8} olhar={[v.vira > 0 ? 1 : -1, -0.3]} maoE={[-70, -120]} maoD={[70, -120]} sombra={false} ponta={v.vira * -20} />}
        </Em>,
      );
      return;
    }
    if (at < v.tPssh) {
      // GRUDADA na gelatina: amassa no contato, chia, se debate
      const s = at - v.tHit;
      const sp = Math.exp(-10 * s) * Math.cos(s * 26);
      const est: [number, number] = [v.s1 * (1.05 + 0.35 * sp), v.s1 * (0.92 - 0.3 * sp)];
      const bate = Math.sin(at * 17 + i) * 5 * c01(s / 0.3);
      const fx = v.hit[0], fy = v.hit[1] + centroY(v.s1) * 0.92;
      gotasGrudadas.push(
        <g key={"gr" + i}>
          <Em x={fx} y={fy} rot={bate * 0.8}>
            {v.costas ? <GotaCostas a={at} seed={v.seed} s={est} maoE={[-86 + bate, -70]} maoD={[86 - bate, -90]} />
              : <Gota a={at} seed={v.seed} s={est} vira={v.vira * 0.5} expr={s < 0.25 ? "surpresa" : "medo"} olhar={[0, 0.4]} pisca={0} maoE={[-80 + bate, -96]} maoD={[80 - bate, -100]} sombra={false} />}
          </Em>
          {/* gelatina por cima (ela está DENTRO do escudo) */}
          <ellipse cx={fx} cy={v.hit[1] + 6} rx={78 * v.s1} ry={88 * v.s1} fill={C.muco} opacity={0.38} />
          <path d={`M${fx - 54} ${v.hit[1] - 40} Q${fx - 40} ${v.hit[1] - 74} ${fx - 6} ${v.hit[1] - 80}`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" />
          {/* chiado: bolhinhas brancas subindo */}
          {[0, 1, 2, 3].map((k) => { const ph = (at * 1.6 + k * 0.25) % 1; return <circle key={k} cx={fx - 30 + k * 20 + Math.sin(ph * 8 + k) * 6} cy={v.hit[1] - 50 - ph * 70} r={4 + k % 2 * 2} fill="#fff" stroke={C.linha} strokeWidth={2} opacity={Math.sin(ph * Math.PI)} />; })}
        </g>,
      );
      return;
    }
    // PSSH → vira gota neutra tonta e cai no lago
    espumas.push(<Espuma key={"es" + i} a={a} t={v.tPssh} x={v.hit[0]} y={v.hit[1] + 10} tam={i === 0 ? 0.95 : 0.72} seed={7 + i * 5} texto={"PSSH!"} rotTexto={[-8, -16, 10][i]} />);
    const tq = v.tPssh + 0.08, tc = tq + 0.62;
    const lx = v.pouso;
    if (at < tq) return;
    if (at < tc) {
      const [x, y] = arco(at, tq, tc, [v.hit[0], v.hit[1] + 70], [lx, LAGO_Y + 14], 90, (q) => q);
      gotasVoo.push(<Em key={"n" + i} x={x} y={y} rot={(at - tq) * 700 * (i === 2 ? -1 : 1)}><Gota a={at} seed={v.seed} cor="neutra" expr="tonto" s={[0.95, 0.95]} sombra={false} /></Em>);
      return;
    }
    const dx = (at - tc) * 22 * (i === 1 ? -1 : 1);
    const yy = ondaEm(lx + dx, a, LAGO_Y, 0.32) + 16 + boia(a, i);
    const sq = amassa(at, [tc], 0.3, 0.45);
    gotasVoo.push(
      <g key={"n" + i}>
        <Em x={lx + dx} y={yy} rot={6 * Math.sin(a * 2 + i)}><Gota a={at} seed={v.seed} cor="neutra" expr="tonto" s={[0.95 * sq[0], 0.95 * sq[1]]} sombra={false} maoE={[-66, -20]} maoD={[66, -20]} /></Em>
        <Tontura a={a + i} x={lx + dx} y={yy - 168} r={46} n={3} tam={0.62} />
      </g>,
    );
  });
  VOOS.forEach((v) => splash.push({ x: v.pouso, t: v.tPssh + 0.7, forca: 0.45 }));

  // ---------------- plano geral: Gotas batendo ao fundo
  const fundoGotas: React.ReactNode[] = [];
  if (a > T_ABRE + 0.3) {
    VOOS_F.forEach((v, k) => {
      const t0 = v.t - 0.48;
      if (a < t0) return;
      if (a < v.t) {
        const p = c01((a - t0) / 0.48);
        const [x, y] = arco(a, t0, v.t, [v.x0, 960], [v.x, v.y + 50], 150, (q) => q);
        const s = lerp(1.05, 0.72, saida(p));
        fundoGotas.push(<Em key={"f" + k} x={x} y={y}><GotaCostas a={a} seed={v.seed} s={[s * 0.92, s * 1.1]} maoE={[-90, -112]} maoD={[90, -112]} /></Em>);
        return;
      }
      fundoGotas.push(<Estrela key={"fe" + k} a={a} t={v.t} x={v.x} y={v.y} r={70} quadros={2} seed={k} />);
      fundoGotas.push(<Espuma key={"fs" + k} a={a} t={v.t + 0.03} x={v.x} y={v.y + 10} tam={0.55} seed={k * 3 + 1} texto={v.texto} rotTexto={v.lado * 10} />);
      const tq = v.t + 0.25, tc = tq + 0.55;
      if (a < tq) return;
      if (a < tc) {
        const [x, y] = arco(a, tq, tc, [v.x, v.y + 50], [v.pouso, LAGO_Y + 12], 60, (q) => q);
        fundoGotas.push(<Em key={"fn" + k} x={x} y={y} rot={(a - tq) * 600 * v.lado}><Gota a={a} seed={v.seed} cor="neutra" expr="tonto" s={[0.62, 0.62]} sombra={false} /></Em>);
        return;
      }
      const op = 1 - c01((a - tc - 1.2) / 0.6);
      if (op <= 0) return;
      const yy = ondaEm(v.pouso, a, LAGO_Y, 0.32) + 12 + boia(a, k);
      fundoGotas.push(<Em key={"fn" + k} x={v.pouso + (a - tc) * 15 * v.lado} y={yy} op={op}><Gota a={a} seed={v.seed} cor="neutra" expr="tonto" s={[0.62, 0.62]} sombra={false} /></Em>);
    });
    VOOS_F.forEach((v) => splash.push({ x: v.pouso, t: v.t + 0.8, forca: 0.3 }));
  }

  // ---------------- bicarbonato brilhando dentro da muralha
  const bic: React.ReactNode[] = [];
  if (ky > 0.5) {
    const pts: Pt[] = [[1150, 640], [1100, 600], [1210, 690], [610, 620], [820, 680], [400, 560], [1500, 600], [180, 650], [1800, 640], [1350, 560]];
    pts.forEach(([x, y], k) => {
      if (x < vis[0] || x > vis[2]) return;
      const ph = (a * 0.9 + k * 0.37) % 1, foco = k < 3 && a > T_BIC - 0.1 && a < T_BIC + 1.6 ? 1 : 0;
      const r = (5 + 4 * Math.sin(ph * Math.PI)) * (1 + foco * 0.7);
      bic.push(<g key={"bc" + k}><circle cx={x} cy={y} r={r * 2.2} fill="#fff" opacity={0.35 * Math.sin(ph * Math.PI)} filter="url(#glowP)" /><circle cx={x} cy={y} r={r} fill="#fff" stroke={C.mucoS} strokeWidth={2} /></g>);
    });
    [0, 0.25, 0.5, 0.95].forEach((d, k) => bic.push(<Brilhinho key={"bb" + k} a={a} t={T_BIC + d} x={[1150, 1105, 1205, 1160][k]} y={[640, 598, 688, 640][k]} tam={0.55} n={4} raio={60} seed={k + 3} />));
    // brilhos aleatórios no plano geral
    if (a > T_ABRE) [60.0, 60.7, 61.3, 61.9, 62.5, 63.0].forEach((t, k) => bic.push(<Brilhinho key={"bf" + k} a={a} t={t} x={[300, 1500, 850, 1850, 560, 1220][k]} y={[560, 520, 600, 580, 640, 540][k]} tam={0.8} seed={k + 30} />));
  }

  // ---------------- Glóbi de boia
  const [gbx, gby] = globiNoCanto(cam, a);
  const sobe = a < 51.3 ? 400 : 330 * (1 - Math.min(1.05, mola(a, 51.3, 10, 6)));
  let gExpr: React.ComponentProps<typeof GlobiBoia>["g"]["expr"] = "surpresa";
  let gOlhar: Pt = [-0.8, -0.5], maoE: Pt = [-118, -100], maoD: Pt = [118, -100], dedoE = false, dedoD = false, fechaD = 0.5, objD: React.ReactNode = undefined;
  let gBoca = 0, afunda = sobe, incl = 0;
  if (a > F_GOSMA.de - 0.1 && a < T_CORTE) {
    gExpr = "fala"; gBoca = tagarela(a, F_GOSMA.de, F_GOSMA.ate);
    if (a > T_MUCO - 0.25) { maoE = [-200 + 10 * Math.sin(a * 3), -250]; dedoE = true; gOlhar = [-0.9, -0.7]; }
    if (a > T_BIC - 0.25) { maoD = [60, -300 + 8 * Math.sin(a * 4)]; dedoD = true; gOlhar = [-0.5, -1]; maoE = [-118, -100]; dedoE = false; }
    if (a > F_GOSMA.ate) { gExpr = "feliz"; gOlhar = [-0.6, -0.4]; }
  } else if (a >= T_CORTE && a < 57.7) {
    gExpr = "medo"; gOlhar = [-0.9, -0.2];
    const pas = VOOS[2];
    if (a > pas.tSalto - 0.15 && a < pas.tHit + 0.25) { gExpr = "panico"; afunda += 70 * Math.sin(c01((a - pas.tSalto + 0.15) / 0.75) * Math.PI); maoE = [-70, -280]; maoD = [70, -280]; gOlhar = [-0.4, -1]; }
  } else if (a >= 57.7 && a < T_ABRE) {
    gExpr = "ri"; gOlhar = [-0.7, 0.3];
  } else if (a >= T_ABRE) {
    gExpr = a > 61.3 && a < 61.8 ? "piscadinha" : "feliz"; gOlhar = a > 60.4 ? [0, 0] : [-0.8, -0.3];
    const jo = mola(a, 60.45, 10, 6);
    if (a > 60.3) { maoD = [lerp(118, 150, Math.min(1, jo)), lerp(-100, -250, Math.min(1.1, jo))]; fechaD = 1; objD = <Polegar cor={C.branco} sombra="#d8d0c8" />; incl = 4 * Math.min(1, jo); }
  }
  const lenco = 14 * Math.sin(a * 3.1) + balanco(a, [51.3, ...HITS], 14, 2, 3);
  const globi = a > 51.2 ? (
    <GlobiBoia a={a} x={gbx} y={gby + boia(a, 7)} s={a > T_ABRE ? lerp(0.95, 1.12, c01((a - T_ABRE) / 1.6)) : 0.95} rot={3 * Math.sin(a * 1.7)} afunda={afunda}
      g={{ expr: gExpr, olhar: gOlhar, boca: gBoca, pisca: gExpr === "fala" || gExpr === "feliz" ? piscar(a, 77) : 0, maoE, maoD, dedoE, dedoD, fechaD, objD, lenco, incl, vira: -0.15, fechaE: 0.6 }} />
  ) : null;

  // ---------------- textos (tela)
  const sM: Pt = paraTela(cam, [600, 610], tremCam), sB: Pt = paraTela(cam, [1150, 640], tremCam);

  return (
    <g>
      <rect width={1920} height={1080} fill="#5a1426" />
      <Camera6 cam={cam} tr={tremCam}>
        <ParedeC6 a={at} vis={vis} estado={estado} />
        <PregasTopo a={a} />
        {bolhas}
        <Ressalto a={a} />
        {gosmos}
        {ky > 0.01 && (
          <g transform={`translate(${MCX} ${BORDA_Y}) scale(1 ${ky.toFixed(4)})`}>
            <MuralhaMuco w={MW} h={MH} a={at} impactos={impactos} rostos={7} seed={2} op={0.74} />
          </g>
        )}
        {/* lâmina de brilho atravessando a muralha (plano geral) */}
        {a > 59.4 && a < 61.4 && (() => {
          const p = (a - 59.4) / 2, x = -700 + p * 3400;
          return <g opacity={Math.sin(p * Math.PI) * 0.55}><path d={`M${x} ${BORDA_Y - MH + 10} l140 0 l-200 ${MH - 14} l-140 0 Z`} fill="#fff" /><path d={`M${x + 200} ${BORDA_Y - MH + 10} l40 0 l-200 ${MH - 14} l-40 0 Z`} fill="#fff" /></g>;
        })()}
        {bic}
        {VOOS.map((v, i) => <Ondulacao key={"o" + i} a={at} t={v.tHit} x={v.hit[0]} y={v.hit[1]} tam={0.55} achata={0.85} cor="#ffffff" />)}
        {gotasGrudadas}
        {guarda}
        <LagoParede a={a} splash={splash} />
        {fundoGotas}
        {gotaIni}
        {a > 50.37 && a < 50.37 + 0.1 && <Estrela a={a} t={50.37} x={985} y={625} r={95} seed={4} />}
        {boingS > 0 && boingS < 0.75 && (
          <g transform={`translate(1110 520) rotate(${-10 + 4 * Math.sin(boingS * 30)}) scale(${(mola(a, 50.38, 16, 7) * (1 - c01((boingS - 0.55) / 0.2))).toFixed(3)})`}>
            <TextoGrosso tam={70} cor={C.mucoB} contorno={0.2} sombra={0.08}>BOING!</TextoGrosso>
          </g>
        )}
        {VOOS.map((v, i) => <Estrela key={"st" + i} a={a} t={v.tHit} x={v.hit[0]} y={v.hit[1]} r={120} seed={i + 2} />)}
        {espumas}
        {gotasVoo}
        {globi}
      </Camera6>
      <Camera6 cam={camCamada(cam, 1.35)} tr={tremCam}><FrenteParede a={a} /></Camera6>
      {/* títulos e anotações (tela, terço de cima) */}
      <TituloImpacto a={a} t={T_ESC} texto="O ESCUDO" destaque="ESCUDO" cor={C.muco} x={960} y={175} tam={140} sai={52.95} />
      <RotuloMao a={a} t={T_MUCO} texto="MUCO" x={400} y={250} alvo={[sM[0] - 20, sM[1] - 40]} cor={C.mucoB} tam={84} sai={55.5} curva={-0.3} />
      <RotuloMao a={a} t={T_BIC} texto="BICARBONATO" x={1400} y={215} alvo={[sB[0] + 10, sB[1] - 30]} cor={C.branco} tam={72} sai={55.5} curva={0.3} rot={3} />
      {a > 58.4 && a < 60.1 && <RotuloMao a={a} t={58.4} texto="próximo…" x={paraTela(cam, [GUARDA.x, 0], tremCam)[0] - 40} y={paraTela(cam, [0, GUARDA.y - 300], tremCam)[1]} cor={C.mucoB} tam={58} sai={59.85} rot={-6} />}
      {plano === "D" && null}
    </g>
  );
};

/** câmera com tremor (atalho) */
const Camera6: React.FC<{ cam: Cam; tr: Pt; children: React.ReactNode }> = ({ cam, tr, children }) => {
  const { z = 1, x = 960, y = 540, rot = 0 } = cam;
  return <g transform={`translate(${960 + tr[0]} ${540 + tr[1]}) rotate(${rot}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};

void FONTE;
