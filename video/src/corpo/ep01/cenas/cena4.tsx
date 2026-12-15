// CENA 4 — O ATAQUE (22–38 s). A cena mais longa e com mais efeito: tobogã do esôfago → splash no estômago →
// Bucho puxa a alavanca → torneiras + chuva de Gotas em bomba → hambúrguer desmonta → 3 micróbios fritos (1-2-3) →
// close no medidor de pH (7 → 1,5) → carimbo "NÍVEL: DERRETE METAL".
// Todo tempo é GLOBAL (s) e toda ação forte é ancorada numa palavra do roteiro (palavra()).
// Posições fixas no lago (coerência entre planos): hambúrguer x=680 · micróbios 480 / 880 / 1120 · Glóbi de boia 1250.
import React from "react";
import { C, Cam, Camera, Em, Expr, Pt, c01, camEntre, entrada, ir, lerp, mola, piscar, respira, ruido, saida, suave, tagarela, tremor, amassa, arco, balanco, acao } from "../../base";
import { palavra } from "../roteiro";
import { Globi } from "../../personagens/globi";
import { Bucho } from "../../personagens/bucho";
import { Gota } from "../../personagens/gota";
import { Microbio, OculosEscuros, BatataFrita, Fumacinha as FantasmaMicrobio } from "../../personagens/microbio";
import { EST, EsofagoToboga, EsofagoTobogaFrente, TOBOGA_GRAUS, alavancaPonta, tobogaPonto, Splash } from "../../cenarios/estomago";
import { Alface, Batata, Hamburguer, Parafuso } from "../../props";
import { Bolhas, Carimbo, Chuva, Contador, Estrela, Faiscas, Flash, LinhasVelocidade, Respingo, RotuloMao, TituloImpacto, Vapor, Brilhinho } from "../../fx";
import { AcimaDagua, AlarmeVermelho, AneisAgua, Faisquinhas, GlobiBoia, LuzAcido, Mundo4, PapelCarimbo, Rastro4, TituloHCl, incSup, queda, segura, sup } from "./c4_pecas";

/* ================================================================== TEMPOS (todos ancorados na fala) */
const W = (t: string, n = 1) => palavra(t, n);
const T = {
  comida: W("Comida"), chegando: W("chegando."), micro: W("micróbio"), pegando: W("pegando"), carona: W("carona."),
  abre: W("abre"), torneiras: W("torneiras:"), acido: W("ácido", 2), clor: W("clorídrico!"),
  desmonta: W("Desmonta"), hamb: W("hambúrguer"), frita: W("frita"), micro2: W("micróbio", 2), penetra: W("penetra."),
  ph: W("pH"), um5: W("1,5."), nivel: W("Nível:"), derrete: W("derrete", 2), metal: W("metal.", 2),
};
/** cortes (início de cada plano) */
const P = {
  p1a: 21.6, p1b: T.micro - 0.45, p2: T.carona - 0.05, p3a: T.abre - 0.25, p3b: T.torneiras + 0.4,
  p3c: T.clor + 0.25, p4: T.desmonta - 0.1, p5: T.frita, p6a: T.ph - 0.1, p6b: T.nivel + 0.45, fim: 38.4,
};

/* ================================================================== LAGO: quem está onde */
const XH = 680; // hambúrguer
const XM: [number, number, number] = [480, 880, 1120]; // micróbios tipos 1, 2, 3
const XG = 1250; // Glóbi de boia
const SG = 0.6, SM = 0.75, SH = 0.9, SGo = 0.66; // escalas: Glóbi, micróbio, hambúrguer, Gota
const BOCA_ESOF: Pt = [440, 312];

// queda pelo esôfago (plano 2): saída te → pouso tl
const Q = (() => {
  const b = P.p2;
  return {
    hamb: { te: b - 0.13, tl: b + 0.37, x: XH },
    m: [{ te: b + 0.03, tl: b + 0.53, x: XM[0] }, { te: b + 0.13, tl: b + 0.65, x: XM[1] }, { te: b + 0.23, tl: b + 0.75, x: XM[2] }],
    bat: [{ te: b + 0.09, tl: b + 0.58, x: 590 }, { te: b + 0.27, tl: b + 0.8, x: 1010 }],
    alface: { te: b + 0.17, tl: b + 1.2, x: 790 },
    globi: { te: b + 0.38, tl: b + 0.97, x: XG },
  };
})();

// Gotas pulando em bomba das torneiras (plano 3b). tor = índice em EST.torneiras.
const GOTAS = (() => {
  const b = P.p3b;
  return [
    { tor: 0, ts: b + 0.05, dur: 0.38, x: 590, h: 90, seed: 1 },
    { tor: 1, ts: b + 0.12, dur: 0.42, x: 1010, h: 40, seed: 2 },
    { tor: 2, ts: b + 0.18, dur: 0.4, x: 1185, h: 40, seed: 3 },
    { tor: 1, ts: b + 0.36, dur: 0.4, x: XH, h: 30, seed: 4, noHamb: true },
    { tor: 0, ts: b + 0.5, dur: 0.36, x: 380, h: 90, seed: 5 },
    { tor: 2, ts: b + 0.62, dur: 0.42, x: 800, h: 40, seed: 6 },
    { tor: 1, ts: b + 0.8, dur: 0.42, x: 960, h: 40, seed: 7 },
  ];
})();
const pontaTorneira = (i: number): Pt => { const t = EST.torneiras[i], g = (t.ang * Math.PI) / 180; return [t.x + Math.cos(g) * 132, t.y + Math.sin(g) * 132]; };

/** todos os splashes do lago (ondas correm pela superfície; ondaEm usa a lista inteira) */
const SPLASH: Splash[] = [
  { x: XH, t: Q.hamb.tl, forca: 1.5 },
  ...Q.m.map((m) => ({ x: m.x, t: m.tl, forca: 0.6 })),
  ...Q.bat.map((m) => ({ x: m.x, t: m.tl, forca: 0.35 })),
  { x: XG, t: Q.globi.tl, forca: 0.7 },
  ...GOTAS.filter((g) => !g.noHamb).map((g) => ({ x: g.x, t: g.ts + g.dur, forca: 0.55 })),
  { x: XH, t: T.desmonta + 0.5, forca: 0.6 },
];

/** câmera por chaves (interpolação suave entre chaves consecutivas) */
const trilha = (a: number, ks: [number, Cam][]): Cam => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 0; i < ks.length - 1; i++) if (a < ks[i + 1][0]) return camEntre(a, ks[i][0], ks[i + 1][0], ks[i][1], ks[i + 1][1]);
  return ks[ks.length - 1][1];
};
/** "câmera na mão": deriva lenta para nada ficar parado */
const mao = (a: number, amp = 6): Pt => [amp * ruido(a * 0.7, 3), amp * 0.7 * ruido(a * 0.6, 7)];
const soma = (...ps: Pt[]): Pt => ps.reduce((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0] as Pt);
/** ponto do mundo → tela (para textos/setas em espaço de tela) */
const tela = (cam: Cam, p: Pt): Pt => {
  const z = cam.z ?? 1, g = ((cam.rot ?? 0) * Math.PI) / 180, dx = (p[0] - (cam.x ?? 960)) * z, dy = (p[1] - (cam.y ?? 540)) * z;
  return [960 + dx * Math.cos(g) - dy * Math.sin(g), 540 + dx * Math.sin(g) + dy * Math.cos(g)];
};

/* ================================================================== PEÇAS NO LAGO */
const GotaLago: React.FC<{ x: number; a: number; ag: number; s?: number; sub?: number; seed: number; expr?: Expr; olhar?: Pt; boca?: number; maoE?: Pt; maoD?: Pt; sq?: [number, number]; rot?: number; dy?: number; aneis?: boolean }> = ({
  x, a, ag, s = SGo, sub = 0, seed, expr = "maroto", olhar = [0, 0], boca = 0, maoE, maoD, sq = [1, 1], rot = 0, dy = 0, aneis = true,
}) => {
  const y = sup(x, a, ag, SPLASH);
  return (
    <Em x={x} y={y} s={s} rot={incSup(x, a, ag, SPLASH) * 0.6}>
      <AcimaDagua y={0} larg={300}>
        <g transform={`translate(0 ${30 + sub + dy}) rotate(${rot} 0 -70)`}>
          <Gota a={a} seed={seed} expr={expr} olhar={olhar} pisca={piscar(a, seed * 5 + 2)} boca={boca} maoE={maoE} maoD={maoD} s={[sq[0], sq[1] * respira(a, seed, 0.03, 3)]} sombra={false} />
        </g>
      </AcimaDagua>
      {aneis && <AneisAgua a={a} rx={80} seed={seed} />}
    </Em>
  );
};

const MicroLago: React.FC<{ i: number; a: number; ag: number; expr?: Expr; olhar?: Pt; maoE?: Pt; maoD?: Pt; dedoD?: boolean; dedoE?: boolean; oculos?: boolean | "mao" | "baixo"; derrete?: number; boca?: number; incl?: number; vira?: number; dy?: number; sq?: [number, number] }> = ({
  i, a, ag, expr = "maroto", olhar, maoE, maoD, dedoD, dedoE, oculos = true, derrete = 0, boca = 0, incl = 0, vira = 0, dy = 0, sq = [1, 1],
}) => {
  const x = XM[i], y = sup(x, a, ag, SPLASH);
  return (
    <Em x={x} y={y} rot={incSup(x, a, ag, SPLASH) * 0.8}>
      <AcimaDagua y={0} larg={400}>
        <g transform={`translate(0 ${12 + dy}) scale(${SM * sq[0]} ${SM * sq[1]})`}>
          <Microbio a={a} tipo={(i + 1) as 1 | 2 | 3} seed={i + 1} surfando batataRot={0} expr={expr} olhar={olhar} pisca={piscar(a, 11 + i * 3)} maoE={maoE} maoD={maoD} dedoD={dedoD} dedoE={dedoE}
            oculos={oculos} derrete={derrete} boca={boca} incl={incl} vira={vira} />
        </g>
      </AcimaDagua>
      <AneisAgua a={a} rx={110} seed={i + 4} />
    </Em>
  );
};

const HambLago: React.FC<{ a: number; ag: number; desmonta?: number; dissolve?: number; dy?: number }> = ({ a, ag, desmonta = 0, dissolve = 0, dy = 0 }) => {
  const y = sup(XH, a, ag, SPLASH);
  return (
    <Em x={XH} y={y} rot={incSup(XH, a, ag, SPLASH) * 0.5 + 3 * Math.sin(a * 1.3)}>
      <AcimaDagua y={0} larg={700}>
        <g transform={`translate(0 ${34 + dy}) scale(${SH})`}><Hamburguer a={a} desmonta={desmonta} dissolve={dissolve} /></g>
      </AcimaDagua>
      {dissolve < 0.9 && <AneisAgua a={a} rx={150} seed={9} />}
    </Em>
  );
};

/** Glóbi boiando em XG (lenço balança com as ondas) */
const GlobiLago: React.FC<{ a: number; ag: number; expr?: Expr; olhar?: Pt; boca?: number; maoE?: Pt; maoD?: Pt; dedoD?: boolean; dedoE?: boolean; fechaE?: number; fechaD?: number; vira?: number; dy?: number; s?: number; x?: number; oculos?: "testa" | "olhos" }> = ({
  a, ag, expr = "feliz", olhar = [0, 0], boca = 0, maoE, maoD, dedoD, dedoE, fechaE, fechaD, vira = 0, dy = 0, s = SG, x = XG, oculos = "testa",
}) => {
  const y = sup(x, a, ag, SPLASH);
  return (
    <Em x={x} y={y - 48 * s + dy} s={s} rot={incSup(x, a, ag, SPLASH) * 0.8}>
      <GlobiBoia a={a} expr={expr} olhar={olhar} boca={boca} pisca={piscar(a, 21)} vira={vira} maoE={maoE} maoD={maoD} dedoD={dedoD} dedoE={dedoE} fechaE={fechaE} fechaD={fechaD}
        lenco={12 * Math.sin(a * 2.3) + 6} oculos={oculos} s={[1, respira(a, 2, 0.02)]} />
    </Em>
  );
};

/** batata vazia boiando com os óculos do micróbio (depois do "pof") */
const BatataComOculos: React.FC<{ i: number; a: number; ag: number }> = ({ i, a, ag }) => {
  const x = XM[i], y = sup(x, a, ag, SPLASH);
  return (
    <Em x={x} y={y} rot={incSup(x, a, ag, SPLASH) * 0.8}>
      <AcimaDagua y={0} larg={400}>
        <g transform={`translate(0 12) scale(${SM})`}>
          <BatataFrita />
          <g transform="translate(20 -36) rotate(6)"><OculosEscuros s={0.8} hastes={false} /></g>
        </g>
      </AcimaDagua>
      <AneisAgua a={a} rx={100} seed={i} />
    </Em>
  );
};

/* ================================================================== PLANO 1 · TOBOGÃ (comida + micróbios de carona) */
type ItemTb = { lado: number; no: React.ReactNode; ponto: Pt };
const Toboga: React.FC<{ a: number; close: boolean }> = ({ a, close }) => {
  const rotT = TOBOGA_GRAUS;
  // posição do bando no tobogã (u) e câmera
  const uG = close ? lerp(0.42, 0.66, c01((a - P.p1b) / (P.p2 - P.p1b))) : lerp(0.27, 0.68, c01((a - P.p1a) / (P.p1b - P.p1a)));
  const uCam = close ? uG - 0.075 : uG + 0.025;
  const pc = tobogaPonto(uCam, 0);
  const cam: Cam = close
    ? { z: lerp(1.5, 1.62, c01((a - P.p1b) / 1.4)), x: pc[0] + 20, y: pc[1] - 60, rot: -4 + 1.5 * Math.sin(a * 1.7) }
    : { z: lerp(1.42, 1.5, c01((a - P.p1a) / 2.7)), x: pc[0] - 10, y: pc[1] - 60, rot: -2 + 1.2 * Math.sin(a * 1.3) };
  const tr = soma(mao(a, 4), [5 * ruido(a * 9, 1), 4 * ruido(a * 8, 2)]); // vibração de descida
  const pulo = (fase: number, h: number, w = 7) => -Math.abs(Math.sin(a * w + fase)) * h;
  const itens: ItemTb[] = [];
  const add = (du: number, lado: number, no: (p: Pt) => React.ReactNode) => { const p = tobogaPonto(uG + du, lado); itens.push({ lado, ponto: p, no: no(p) }); };

  // HAMBÚRGUER na frente do bando (quica nas cristas)
  add(close ? 0.2 : 0.115, 0.2, ([x, y]) => {
    const h = pulo(0.3, 30, 6.3), sq = 1 + 0.07 * Math.cos(a * 12.6);
    return <g key="h"><Rastro4 x={x} y={y - 80} ang={rotT} a={a} larg={150} comp={300} seed={1} /><Em x={x} y={y + h} s={SH} rot={rotT * 0.4 + 6 * Math.sin(a * 3.1)}><g transform={`scale(${2 - sq} ${sq})`}><Hamburguer a={a} /></g></Em></g>;
  });
  // ALFACE voando por cima, batendo como asa
  add(0.17, -0.65, ([x, y]) => <Em key="al" x={x} y={y - 150 + 25 * Math.sin(a * 5)} s={0.62} rot={-20 + 35 * Math.sin(a * 6)}><g transform={`scale(${Math.cos(a * 9)} 1)`}><Alface a={a} /></g></Em>);
  add(-0.03, 0.75, ([x, y]) => <Em key="al2" x={x} y={y - 60 + 15 * Math.sin(a * 4)} s={0.5} rot={30 + 25 * Math.sin(a * 5 + 1)}><Alface a={a} seed={3} /></Em>);
  // batatas soltas rodopiando
  add(0.05, -0.5, ([x, y]) => <g key="b1"><Rastro4 x={x} y={y - 40} ang={rotT} a={a} larg={50} comp={160} n={3} seed={3} /><Em x={x} y={y - 40 + pulo(1, 40, 5)} s={0.8} rot={a * 420}><Batata seed={2} /></Em></g>);
  add(-0.13, 0.62, ([x, y]) => <Em key="b2" x={x} y={y - 30 + pulo(2, 30, 6)} s={0.8} rot={-a * 380 + 40}><Batata seed={5} curva={-8} /></Em>);
  // GLÓBI de boia, óculos nos olhos, gritando de alegria (é a voz da fala)
  add(close ? 0.085 : 0.0, close ? 0.2 : 0.08, ([x, y]) => {
    const h = pulo(0.9, 22, 6.8), fala = tagarela(a, T.comida, T.chegando + 0.6);
    const grito = a > T.chegando + 0.6 ? 0.85 + 0.15 * Math.sin(a * 30) : fala;
    return (
      <g key="g">
        <Rastro4 x={x} y={y - 90} ang={rotT} a={a} larg={170} comp={320} seed={5} />
        <Em x={x} y={y - 30 + h} s={SG} rot={rotT * 0.4 + 5 * Math.sin(a * 4)}>
          <GlobiBoia a={a} agua={false} expr={grito > 0.6 && a > T.chegando + 0.6 ? "ri" : "feliz"} boca={grito} oculos="olhos" olhar={[0.6, -0.2]} pisca={piscar(a, 21)}
            maoE={[-120, -300 + 14 * Math.sin(a * 11)]} maoD={[125, -300 + 14 * Math.sin(a * 11 + 1)]} fechaE={0.1} fechaD={0.1} lenco={-50 + 22 * Math.sin(a * 24)} />
        </Em>
      </g>
    );
  });
  // MICRÓBIOS surfando nas batatas (carona)
  const micro = (i: number, du: number, lado: number) => add(du, lado, ([x, y]) => {
    const t = (i + 1) as 1 | 2 | 3;
    // 1b: cada um faz sua pose de metido
    let rotExtra = 0, hy = pulo(i * 1.7, 14, 8), expr: Expr = "maroto", oc: boolean | "baixo" = true, maoE: Pt | undefined, maoD: Pt | undefined, dedoD = false, incl = -8, olhar: Pt = [0.5, 0];
    if (close) {
      olhar = [-0.3, 0.2];
      if (i === 0 && a > T.micro - 0.05) { expr = "piscadinha"; oc = "baixo"; maoD = [92, -128]; dedoD = true; maoE = [-96, -110]; }
      if (i === 2) {
        // ollie com giro de 360° no "pegando"
        const t0 = T.pegando - 0.1, t1 = T.pegando + 0.4;
        if (a > t0 && a < t1) { const p = (a - t0) / (t1 - t0); hy = -120 * 4 * p * (1 - p); rotExtra = -360 * saida(p); expr = "ri"; }
        else if (a > t0 - 0.15 && a <= t0) hy = 10; // agacha antes do pulo (antecipação)
      }
      if (i === 1) { maoE = [-110, -150 + 10 * Math.sin(a * 6)]; maoD = [110, -90 + 10 * Math.sin(a * 6 + 2)]; expr = a > T.micro + 0.2 ? "ri" : "maroto"; }
    }
    return (
      <g key={"m" + i}>
        <Rastro4 x={x} y={y - 15} ang={rotT} a={a} larg={60} comp={240} n={3} seed={7 + i} />
        <Em x={x} y={y + hy} s={SM} rot={rotT * 0.75 + rotExtra + 3 * Math.sin(a * 5 + i)}>
          <Microbio a={a} tipo={t} seed={t} surfando batataRot={0} expr={expr} oculos={oc} maoE={maoE} maoD={maoD} dedoD={dedoD} incl={incl} olhar={olhar} pisca={piscar(a, 11 + i * 3)} />
        </Em>
      </g>
    );
  });
  if (close) { micro(0, 0.0, -0.4); micro(1, -0.055, 0.4); micro(2, -0.115, -0.05); }
  else { micro(0, -0.1, -0.35); micro(1, -0.16, 0.3); micro(2, -0.22, -0.1); }
  itens.sort((p, q) => p.lado - q.lado);
  // seta "os penetras" (1b) em espaço de tela, apontando o micróbio 1
  const alvo = close ? tela(cam, [tobogaPonto(uG, -0.4)[0], tobogaPonto(uG, -0.4)[1] - 150]) : [0, 0] as Pt;
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <EsofagoToboga a={a} vel={3.2} />
        {itens.map((it) => it.no)}
        <EsofagoTobogaFrente a={a} vel={3.2} />
      </Camera>
      <LinhasVelocidade a={a} tipo="paralelas" ang={rotT + 180 + (cam.rot ?? 0)} x={960} y={540} larg={2400} alt={1400} n={30} vel={3200} cor="#ffe3ea" op={0.45} seed={4} />
      <LuzAcido int={0.9} cx={1950} cy={1150} r={1300} />
      <Faisquinhas a={a} n={14} seed={2} vx={-260} vy={160} op={0.6} />
      {close && <RotuloMao a={a} t={T.micro + 0.05} texto="os penetras" x={1380} y={150} alvo={[alvo[0] + 30, alvo[1]]} tam={70} cor={C.amarelo} rot={-5} />}
    </g>
  );
};

/* ================================================================== PLANO 2 · TUDO CAI NO ESTÔMAGO */
const Plano2: React.FC<{ a: number }> = ({ a: A }) => {
  const a = segura(A, [Q.hamb.tl], 4);
  const ag = 0.45;
  const cam = trilha(A, [[P.p2, { z: 1.32, x: 640, y: 430 }], [P.p2 + 0.6, { z: 1.0, x: 900, y: 520 }], [Q.globi.tl - 0.05, { z: 1.04, x: 890, y: 530 }], [Q.globi.tl + 0.35, { z: 1.62, x: 820, y: 652 }], [P.p3a, { z: 1.72, x: 815, y: 657 }]]);
  const tr = soma(mao(A), tremor(A, [Q.hamb.tl], 26, 0.5), tremor(A, Q.m.map((m) => m.tl), 6, 0.25), tremor(A, [Q.globi.tl], 8, 0.3));
  const abre = A < Q.globi.te + 0.15 ? 1 : ir(A, Q.globi.te + 0.15, Q.globi.te + 0.5, 1, 0, saida);
  const sai = (te: number, tl: number) => 0.55 + 0.45 * saida(c01((a - te) / Math.min(0.14, (tl - te) * 0.4))); // cresce ao sair da boca
  const lago: React.ReactNode[] = [];
  const voando: React.ReactNode[] = [];
  const fx: React.ReactNode[] = [];
  // hambúrguer
  if (a < Q.hamb.tl) {
    const [x, y] = queda(a, Q.hamb.te, Q.hamb.tl, BOCA_ESOF, [XH, EST.lago + 30]);
    voando.push(<Em key="h" x={x} y={y} s={SH * sai(Q.hamb.te, Q.hamb.tl)} rot={(a - Q.hamb.te) * 260}><Hamburguer a={a} /></Em>);
  } else {
    const p = c01((a - Q.hamb.tl) / 0.45);
    const s = a - Q.hamb.tl; void p;
    lago.push(<HambLago key="h" a={a} ag={ag} dy={55 * Math.exp(-4 * s) * Math.sin(s * 9 + 0.6)} />);
  }
  fx.push(<Respingo key="rh" a={a} t={Q.hamb.tl} x={XH} y={EST.lago} tam={1.2} seed={4} n={22} />);
  // batatas soltas
  Q.bat.forEach((b, i) => {
    if (a < b.tl) {
      const [x, y] = queda(a, b.te, b.tl, BOCA_ESOF, [b.x, EST.lago]);
      voando.push(<Em key={"b" + i} x={x} y={y - 20} s={0.8 * sai(b.te, b.tl)} rot={(a - b.te) * 700}><Batata seed={i + 2} /></Em>);
    } else lago.push(<Em key={"b" + i} x={b.x} y={sup(b.x, a, ag, SPLASH) + 4} rot={90 + incSup(b.x, a, ag, SPLASH)} s={0.8}><AcimaDagua y={10}><Batata seed={i + 2} /></AcimaDagua></Em>);
      });
  // alface planando em zigue-zague
  {
    const p = c01((a - Q.alface.te) / (Q.alface.tl - Q.alface.te));
    if (a > Q.alface.te) {
      const x = lerp(BOCA_ESOF[0], Q.alface.x, saida(p)) + 60 * Math.sin(p * 9), y = lerp(BOCA_ESOF[1], EST.lago - 10, p * p * 0.6 + p * 0.4);
      const n = p < 1 ? <Em key="al" x={x} y={y} s={0.55} rot={30 * Math.sin(p * 9 + 1)}><Alface a={a} /></Em> : <Em key="al" x={Q.alface.x} y={sup(Q.alface.x, a, ag, SPLASH) + 6} s={0.55} rot={incSup(Q.alface.x, a, ag, SPLASH)}><g transform="scale(1 0.5)"><Alface a={a} /></g></Em>;
      (p < 1 ? voando : lago).push(n);
    }
  }
  // micróbios surfando para fora do esôfago → pousam → pose "chegamos"
  Q.m.forEach((m, i) => {
    const t = (i + 1) as 1 | 2 | 3;
    if (a < m.tl) {
      if (a < m.te) return;
      const [x, y] = queda(a, m.te, m.tl, BOCA_ESOF, [m.x, EST.lago + 10], 40);
      voando.push(<Em key={"m" + i} x={x} y={y} s={SM * sai(m.te, m.tl)} rot={18 - (a - m.te) * 40}><Microbio a={a} tipo={t} seed={t} surfando batataRot={0} expr="ri" maoE={[-100, -150]} maoD={[96, -140]} pisca={0} /></Em>);
    } else {
      const sq = amassa(a, [m.tl], 0.3, 0.45);
      const pose = a > m.tl + 0.3 + i * 0.12; // "chegamos!" em cascata
      const k = mola(a, m.tl + 0.3 + i * 0.12, 12, 6);
      const maoE: Pt = pose ? [lerp(-92, -78, k), lerp(-126, -168, k)] : [-92, -126];
      const maoD: Pt = pose ? (i === 2 ? [70, -96] : [lerp(86, 80, k), lerp(-66, -170, k)]) : [86, -66];
      lago.push(<MicroLago key={"m" + i} i={i} a={a} ag={ag} expr={pose ? "ri" : "surpresa"} maoE={maoE} maoD={maoD} dedoD={pose && i === 1} sq={sq} dy={30 * Math.exp(-8 * (a - m.tl))} olhar={[-0.2, -0.4]} />);
    }
    fx.push(<Respingo key={"rm" + i} a={a} t={m.tl} x={m.x} y={EST.lago} tam={0.55} seed={20 + i} n={10} jato={false} />);
  });
  // Gotas espiando (só os olhos fora d'água) — plantam o ataque
  [[300, 5], [1010, 8]].forEach(([x, sd], i) => {
    const sub = 92 - 30 * c01((a - (Q.hamb.tl + 0.4 + i * 0.2)) / 0.3);
    lago.push(<GotaLago key={"gs" + i} x={x} a={a} ag={ag} seed={sd} sub={sub} expr="maroto" olhar={i === 0 ? [1, -0.3] : [-1, -0.3]} />);
  });
  // Glóbi: sai de boia, faz arco gritando e cai no lago à direita
  let glo: React.ReactNode = null;
  if (a > Q.globi.te) {
    if (a < Q.globi.tl) {
      const [x, y] = arco(a, Q.globi.te, Q.globi.tl, BOCA_ESOF, [XG, EST.lago - 48 * SG], 180);
      glo = <Em x={x} y={y} s={SG * sai(Q.globi.te, Q.globi.tl)} rot={-25 + (a - Q.globi.te) * 120}><GlobiBoia a={a} agua={false} expr="ri" boca={0.9} oculos="olhos" maoE={[-130, -300]} maoD={[130, -300]} fechaE={0.1} fechaD={0.1} lenco={-40 + 20 * Math.sin(a * 25)} /></Em>;
    } else {
      const sq = amassa(a, [Q.globi.tl], 0.25, 0.5);
      const fala = tagarela(a, 27.0, 30.0);
      glo = <GlobiLago a={a} ag={ag} expr={a < Q.globi.tl + 0.35 ? "ri" : "feliz"} oculos={a < Q.globi.tl + 0.3 ? "olhos" : "testa"} boca={fala} olhar={[-0.4, -0.1]} dy={40 * Math.exp(-7 * (a - Q.globi.tl)) * Math.sin((a - Q.globi.tl) * 14) * -1}
        maoE={[-120, -200]} maoD={a > 27.0 ? [150, -230] : [120, -200]} dedoD={a > 27.0} vira={-0.15} s={SG * (sq[1] + 1) / 2} />;
    }
    fx.push(<Respingo key="rg" a={a} t={Q.globi.tl} x={XG} y={EST.lago} tam={0.7} seed={31} n={12} jato={false} />);
  }
  fx.push(<Estrela key="est" a={A} t={Q.hamb.tl} x={XH} y={EST.lago - 60} r={240} quadros={3} />);
  fx.push(<RotuloMao key="tch" a={a} t={Q.hamb.tl + 0.1} texto="tchibum!" x={XH - 40} y={EST.lago - 300} tam={64} cor={C.acidoB} sai={Q.hamb.tl + 0.9} rot={-8} />);
  return (
    <g>
      <Mundo4 a={a} cam={cam} tr={tr} agitacao={ag} splash={SPLASH} abre={abre}
        lago={<g>{lago}</g>}
        plat={<Em x={EST.plataforma.bucho} y={EST.plataforma.y}><Bucho a={a} expr={a > Q.hamb.tl ? "maroto" : "surpresa"} olhar={[-1, 0.4]} pisca={piscar(a, 1)} s={[1, respira(a)]} vira={-0.3} maoE={[-150, -100]} maoD={[120, -100]} /></Em>}
        frente={<g>{glo}{voando}</g>} fx={<g>{fx}</g>} />
      <LuzAcido />
      <Faisquinhas a={A} seed={5} />
    </g>
  );
};

/* ================================================================== PLANO 3 · ALAVANCA, TORNEIRAS, CHUVA DE GOTAS */
// alavanca: Bucho agacha (antecipação) → pula → agarra → o peso puxa → bate no MAX
const LV = { tA: T.abre - 0.06, tJ: T.abre + 0.2, tG: T.torneiras - 0.07, tP: T.torneiras, tL: T.torneiras + 0.12 };
const alavancaEm = (a: number) => {
  if (a < LV.tG) return 0;
  if (a < LV.tP) return ir(a, LV.tG, LV.tP, 0, -0.12, saida);
  if (a < LV.tL) return ir(a, LV.tP, LV.tL, -0.12, 1.12, entrada);
  const s = a - LV.tL;
  return 1 + 0.12 * Math.exp(-6 * s) * Math.cos(s * 20);
};
const jorroEm = (a: number) => [ir(a, LV.tL + 0.3, LV.tL + 0.6, 0, 1), ir(a, LV.tL + 0.18, LV.tL + 0.45, 0, 1), ir(a, LV.tL + 0.04, LV.tL + 0.3, 0, 1)];
const BX = 1450; // Bucho na plataforma (perto da alavanca)

const BuchoAlavanca: React.FC<{ a: number }> = ({ a }) => {
  const al = alavancaEm(a), ball = alavancaPonta(Math.max(-0.2, al));
  let yOff = 0, s: [number, number] = [1, respira(a)], expr: Expr = "determinado", boca = 0, incl = 0;
  let maoD: Pt = [110, -250], maoE: Pt = [-150, -120], fD = 0.5, fE = 0.5, olhar: Pt = [0.6, -0.8];
  if (a >= LV.tA && a < LV.tJ) { // agacha, braços pra trás
    const p = suave(c01((a - LV.tA) / 0.13));
    s = [1 + 0.15 * p, 1 - 0.22 * p]; maoD = [lerp(110, 150, p), lerp(-250, -90, p)]; maoE = [lerp(-150, -175, p), lerp(-120, -70, p)]; incl = -6 * p;
  } else if (a >= LV.tJ && a < LV.tG) { // pula
    const p = saida(c01((a - LV.tJ) / (LV.tG - LV.tJ)));
    yOff = -90 * p; s = [0.92, 1.12]; expr = "bravo"; boca = 0.5;
  } else if (a >= LV.tG && a < LV.tL) { // pendurado / desce com a alavanca
    const p = a < LV.tP ? 0 : entrada(c01((a - LV.tP) / (LV.tL - LV.tP)));
    yOff = lerp(-90, 0, p); s = [0.94, 1.1]; expr = "bravo"; boca = 0.7; incl = 8 * p;
  } else if (a >= LV.tL) {
    s = amassa(a, [LV.tL], 0.28, 0.45); expr = a < LV.tL + 0.35 ? "bravo" : "ri"; boca = a < LV.tL + 0.35 ? 0.4 : 0; incl = 8 * Math.exp(-5 * (a - LV.tL));
  }
  if (a >= LV.tJ) { // mãos na alavanca (coordenadas locais do Bucho, considerando o squash)
    const loc = (p: Pt): Pt => [(p[0] - BX) / s[0], (p[1] - EST.plataforma.y - yOff) / s[1]];
    const piv = EST.painel.pivo;
    const ag = a > LV.tL + 0.55 ? c01((a - LV.tL - 0.55) / 0.25) : 0; // solta depois do golpe
    const pr = Math.min(1, (a - LV.tJ) / (LV.tG - LV.tJ));
    const alvoD = loc(ball), alvoE = loc([lerp(piv[0], ball[0], 0.72), lerp(piv[1], ball[1], 0.72)]);
    maoD = [lerp(lerp(150, alvoD[0], pr), 130, ag), lerp(lerp(-90, alvoD[1], pr), -150, ag)];
    void alvoE; // a mão esquerda não cruza o rosto: soca o ar de esforço
    maoE = [lerp(lerp(-175, -165, pr), -150, ag), lerp(lerp(-70, -255 + 12 * Math.sin(a * 40), pr), -110, ag)];
    fD = ag > 0.5 ? 0.5 : 1; fE = ag > 0.5 ? 0.5 : 0.9; olhar = [0.6, -0.6];
    if (ag > 0.5) { maoE = [-150, -110]; maoD = [140, -150]; olhar = [-0.6, 0.4]; expr = "maroto"; }
  }
  return (
    <Em x={BX} y={EST.plataforma.y + yOff}>
      <Bucho a={a} expr={expr} boca={boca} olhar={olhar} pisca={piscar(a, 1)} s={s} incl={incl} vira={0.35} maoD={maoD} maoE={maoE} fechaD={fD} fechaE={fE} sombra={yOff > -5} />
    </Em>
  );
};

/** Gota em bomba saindo da torneira, caindo e voltando à tona */
const GotaBomba: React.FC<{ g: (typeof GOTAS)[number]; a: number; ag: number; hambTopo?: number }> = ({ g, a, ag }) => {
  const tl = g.ts + g.dur;
  if (a < g.ts) return null;
  if (a < tl) {
    const p0 = pontaTorneira(g.tor);
    const yAlvo = g.noHamb ? sup(XH, a, ag, SPLASH) + 34 - 200 * SH : EST.lago + 20;
    const [x, y] = arco(a, g.ts, tl, p0, [g.x, yAlvo], g.h);
    const sai = saida(c01((a - g.ts) / 0.1));
    return <Em x={x} y={y} s={SGo * (0.5 + 0.5 * sai)} rot={(a - g.ts) * 640 * (g.tor === 2 ? -1 : 1)}><g transform="translate(0 70)"><Gota a={a} seed={g.seed} expr="ri" s={[1.06, 0.86]} maoE={[-18, -46]} maoD={[18, -42]} ponta={-20} sombra={false} /></g></Em>;
  }
  if (g.noHamb) { // pousou em cima do hambúrguer
    const y = sup(XH, a, ag, SPLASH) + 34 - 200 * SH;
    return <Em x={XH + 10} y={y} s={SGo}><Gota a={a} seed={g.seed} expr="ri" s={amassa(a, [tl], 0.32, 0.5)} pisca={piscar(a, 33)} olhar={[0, 0.6]} /></Em>;
  }
  const k = c01((a - tl) / 0.35);
  return <GotaLago x={g.x} a={a} ag={ag} seed={g.seed} sub={a < tl + 0.12 ? 200 : 120 * (1 - saida(k))} expr={k < 1 ? "ri" : "maroto"} olhar={[g.x < 800 ? 1 : -1, 0]} sq={amassa(a, [tl + 0.3], 0.18, 0.4)} />;
};

const Plano3a: React.FC<{ a: number }> = ({ a: A }) => {
  const a = segura(A, [LV.tL], 4);
  const cam = trilha(A, [[P.p3a, { z: 1.48, x: 1470, y: 440 }], [P.p3b, { z: 1.72, x: 1490, y: 418 }]]);
  const tr = soma(mao(A, 4), tremor(A, [LV.tL], 30, 0.55));
  const al = alavancaEm(a), ball = alavancaPonta(1);
  return (
    <g>
      <Mundo4 a={a} cam={cam} tr={tr} agitacao={0.45} splash={SPLASH} alavanca={al} jorro={jorroEm(a)}
        plat={<BuchoAlavanca a={a} />}
        fx={<g>
          <Estrela a={A} t={LV.tL} x={ball[0]} y={ball[1]} r={170} quadros={3} />
          <Faiscas a={a} t={LV.tL} x={EST.painel.pivo[0]} y={EST.painel.pivo[1]} n={18} ang={-120} abre={150} />
          <RotuloMao a={a} t={LV.tL + 0.06} texto="CLANC!" x={1290} y={250} tam={70} cor={C.amarelo} rot={-8} />
        </g>} />
      <LuzAcido int={0.8} />
      <Faisquinhas a={A} seed={7} n={14} />
    </g>
  );
};

const Plano3b: React.FC<{ a: number }> = ({ a }) => {
  const ag = ir(a, P.p3b, T.clor, 0.45, 0.85);
  const cam = a < P.p3c ? trilha(a, [[P.p3b, { z: 1.0, x: 960, y: 515 }], [P.p3c, { z: 1.1, x: 935, y: 505 }]])
    : trilha(a, [[P.p3c, { z: 1.85, x: 800, y: 668 }], [P.p4, { z: 1.97, x: 770, y: 672 }]]);
  const tr = soma(mao(a, 5), tremor(a, GOTAS.map((g) => g.ts + g.dur), 7, 0.3), tremor(a, [T.acido], 12, 0.4));
  const ve = (i: number) => (a > GOTAS[0].ts + 0.2 + i * 0.1);
  const fala = tagarela(a, 27.0, 30.0);
  return (
    <g>
      <Mundo4 a={a} cam={cam} tr={tr} agitacao={ag} splash={SPLASH} alavanca={1} jorro={jorroEm(a)}
        lago={<g>
          <HambLago a={a} ag={ag} />
          {XM.map((_, i) => <MicroLago key={i} i={i} a={a} ag={ag} expr={ve(i) ? (a > T.acido ? "medo" : "surpresa") : "ri"} olhar={[0.1 * (i - 1), -1]} maoE={ve(i) ? [-70, -60] : [-78, -168]} maoD={ve(i) ? [70, -60] : [80, -170]} />)}
          {GOTAS.map((g, i) => <GotaBomba key={i} g={g} a={a} ag={ag} />)}
        </g>}
        plat={<Em x={BX} y={EST.plataforma.y}><Bucho a={a} expr="maroto" olhar={[-1, 0.5]} pisca={piscar(a, 1)} s={[1, respira(a)]} vira={-0.2} maoE={[-120, -90]} maoD={[130, -100]} /></Em>}
        frente={<GlobiLago a={a} ag={ag} expr={a > T.acido ? "surpresa" : "feliz"} boca={fala} olhar={[-0.8, -0.6]} maoE={[-150, -230]} maoD={[150, -230]} fechaE={0.2} fechaD={0.2} />}
        fx={<g>
          {GOTAS.filter((g) => !g.noHamb).map((g, i) => <Respingo key={i} a={a} t={g.ts + g.dur} x={g.x} y={EST.lago} tam={0.5} seed={40 + i} n={10} jato={false} />)}
          <Chuva a={a} t={P.p3b + 0.3} x0={300} x1={1500} y0={-60} chao={EST.lago} n={28} tam={0.85} vento={0.05} seed={17} />
        </g>} />
      <LuzAcido int={1.1} />
      <Faisquinhas a={a} seed={9} n={26} />
      <TituloHCl a={a} t={T.acido} x={960} y={215} tam={210} rot={-4} sai={P.p4 + 0.02} />
      <RotuloMao a={a} t={T.clor} texto="ácido clorídrico" x={1010} y={330} tam={62} cor={C.acidoB} rot={-3} />
    </g>
  );
};

/* ================================================================== PLANO 4 · DESMONTA O HAMBÚRGUER */
const Plano4: React.FC<{ a: number }> = ({ a }) => {
  const ag = 0.8;
  const tD = T.desmonta + 0.05;
  const des = ir(a, tD, tD + 0.75, 0, 1, (x) => x);
  const dis = ir(a, T.hamb - 0.15, P.p5 - 0.05, 0, 1, (x) => x);
  const cam = trilha(a, [[P.p4, { z: 2.05, x: 700, y: 690 }], [tD, { z: 2.1, x: 695, y: 690 }], [tD + 0.4, { z: 1.62, x: 720, y: 630 }], [P.p5, { z: 1.8, x: 705, y: 660 }]]);
  const tr = soma(mao(a, 5), tremor(a, [tD + 0.05], 18, 0.45));
  const morde = a < tD + 0.05; // fase de mordidas
  const chomp = (k: number) => 0.15 + 0.85 * Math.abs(Math.sin(a * 13 + k));
  // gotas da frente: mordem e depois pulam para trás de susto/alegria
  const gotaF = (x0: number, lado: number, sd: number) => {
    const t0 = tD + 0.02 + sd * 0.03;
    const x = a < t0 ? x0 + lado * 10 * Math.max(0, Math.sin(a * 13 + sd)) : arco(a, t0, t0 + 0.5, [x0, 0], [x0 + lado * -120, 0], 0)[0];
    const hop = a > t0 && a < t0 + 0.5 ? -arco(a, t0, t0 + 0.5, [0, 0], [0, 0], 110)[1] : 0;
    return <GotaLago key={sd} x={x} a={a} ag={ag} s={0.78} seed={sd} dy={-hop / 0.78} expr={morde ? "ri" : "ri"} boca={morde ? chomp(sd) : 0} olhar={[lado, 0]} maoE={lado > 0 ? [-30, -80] : [-70, -40]} maoD={lado > 0 ? [70, -40] : [30, -80]} rot={morde ? lado * 12 : 0} />;
  };
  // gota em cima do pão: sobe junto com o pão de cima e cai no lago
  const gTopo = (() => {
    const yTopo = sup(XH, a, ag, SPLASH) + 34 - 200 * SH;
    if (a < tD + 0.1) return <Em x={XH + 10} y={yTopo + 4 * Math.abs(Math.sin(a * 13))} s={SGo}><Gota a={a} seed={4} expr="ri" boca={chomp(4)} olhar={[0, 1]} pisca={piscar(a, 33)} s={[1.05, 0.95]} /></Em>;
    const t1 = tD + 0.95;
    if (a < t1) { const [x, y, ] = arco(a, tD + 0.1, t1, [XH + 10, yTopo], [XH + 230, EST.lago + 20], 190); return <Em x={x} y={y} s={SGo} rot={(a - tD) * 500}><g transform="translate(0 70)"><Gota a={a} seed={4} expr="ri" s={[1.05, 0.9]} maoE={[-70, -110]} maoD={[70, -110]} sombra={false} /></g></Em>; }
    return <GotaLago x={XH + 230} a={a} ag={ag} seed={4} sub={110 * (1 - saida(c01((a - t1) / 0.3)))} expr="ri" />;
  })();
  // migalhas das mordidas
  const migalhas = morde ? Array.from({ length: 10 }, (_, i) => {
    const per = 0.24, q = ((a + i * 0.07) % per) / per, lado = i % 2 ? 1 : -1;
    const x0 = XH + lado * 95, y0 = sup(XH, a, ag, SPLASH) - 60 - (i % 3) * 40;
    return <circle key={i} cx={x0 + lado * q * 70} cy={y0 - 60 * q + 140 * q * q} r={5 - q * 2} fill={i % 3 ? "#eba14a" : "#7a3f25"} stroke={C.linha} strokeWidth={2} opacity={1 - q} />;
  }) : null;
  const yb = sup(XH, a, ag, SPLASH) - 100;
  return (
    <g>
      <Mundo4 a={a} cam={cam} tr={tr} agitacao={ag} splash={SPLASH} alavanca={1} jorro={[1, 1, 1]}
        lago={<g>
          <MicroLago i={0} a={a} ag={ag} expr={des > 0.1 ? "surpresa" : "maroto"} olhar={[1, -0.4]} maoE={[-70, -100]} maoD={des > 0.1 ? [60, -150] : [80, -70]} />
          <MicroLago i={1} a={a} ag={ag} expr={des > 0.1 ? "medo" : "maroto"} olhar={[-1, -0.4]} maoE={[-80, -60]} maoD={[80, -60]} />
          <HambLago a={a} ag={ag} desmonta={des} dissolve={dis} />
          {gTopo}
        </g>}
        frente={<g>
          {gotaF(XH - 170, -1, 2)}
          {gotaF(XH + 175, 1, 6)}
          <GlobiLago a={a} ag={ag} expr="surpresa" boca={tagarela(a, 30.5, 34.5)} olhar={[-1, -0.3]} maoE={[-60, -170]} maoD={[60, -170]} fechaE={0.8} fechaD={0.8} />
        </g>}
        fx={<g>
          {migalhas}
          <Bolhas a={a} x={XH} y={yb + 40} larg={300} alt={360} n={16} tam={1.2} t={T.hamb - 0.2} seed={6} vel={1.4} cor="#e9b46a" />
          <Vapor a={a} x={XH} y={yb} larg={220} alt={420} t={T.hamb} brilha n={10} tam={1.3} />
          <RotuloMao a={a} t={T.hamb + 0.15} texto="tsssss..." x={XH + 250} y={yb - 290} tam={60} cor={C.acidoB} rot={-6} />
        </g>} />
      <LuzAcido int={1} />
      <Faisquinhas a={a} seed={11} n={18} />
    </g>
  );
};

/* ================================================================== PLANO 5 · FRITA TODO MICRÓBIO (1-2-3) */
const POF: [number, number, number] = [T.micro2, (T.micro2 + T.penetra) / 2, T.penetra];
const derreteEm = (a: number, tp: number) => (a < tp - 0.3 ? 0 : a < tp ? (0.6 * (a - (tp - 0.3))) / 0.3 : Math.min(1, 0.6 + (0.4 * (a - tp)) / 0.7));

const Plano5: React.FC<{ a: number }> = ({ a }) => {
  const ag = 0.7;
  const cam = trilha(a, [
    [P.p5, { z: 1.55, x: 800, y: 650 }], [P.p5 + 0.32, { z: 2.15, x: 510, y: 690 }],
    [POF[0] + 0.2, { z: 2.2, x: 505, y: 690 }], [POF[1] - 0.38, { z: 2.15, x: 880, y: 690 }],
    [POF[1] + 0.18, { z: 2.22, x: 885, y: 690 }], [POF[2] - 0.38, { z: 2.15, x: 1150, y: 688 }],
    [POF[2] + 0.22, { z: 2.22, x: 1155, y: 688 }], [P.p6a - 0.25, { z: 1.5, x: 860, y: 640 }], [P.p6a, { z: 1.5, x: 860, y: 640 }],
  ]);
  const tr = soma(mao(a, 4), tremor(a, POF, 12, 0.3));
  const lago: React.ReactNode[] = [], frente: React.ReactNode[] = [], fx: React.ReactNode[] = [];
  XM.forEach((x, i) => {
    const tp = POF[i], k = derreteEm(a, tp);
    if (k >= 1) { lago.push(<BatataComOculos key={"bo" + i} i={i} a={a} ag={ag} />); }
    else {
      let expr: Expr = "maroto", oc: boolean | "mao" = true, maoE: Pt | undefined = [-80, -70], maoD: Pt | undefined = [80, -70], olhar: Pt = [0, 0], vira = 0;
      if (a > P.p5 + 0.3 + i * 0.1) { expr = "medo"; olhar = [i === 0 ? 1 : -1, 0.3]; maoE = [-60, -110]; maoD = [60, -110]; }
      if (a > tp - 0.62 && a < tp - 0.3) { expr = "surpresa"; oc = "mao"; maoD = [80, -118]; maoE = [-70, -130]; olhar = [0, 0]; vira = 0; }
      if (k > 0) oc = true;
      lago.push(<MicroLago key={"m" + i} i={i} a={a} ag={ag} expr={expr} oculos={oc} maoE={maoE} maoD={maoD} olhar={olhar} vira={vira} derrete={k} />);
    }
    // 2 Gotas cercam cada micróbio: chegam pulando, dão o bote no "pof", comemoram
    [-1, 1].forEach((lado, j) => {
      const sd = 10 + i * 2 + j, xf = x + lado * 112, t0 = P.p5 + 0.05 + i * 0.12 + j * 0.06, t1 = t0 + 0.4;
      let gx = xf, dy = 0, rot = 0, expr: Expr = "maroto", boca = 0, sq: [number, number] = [1, 1];
      if (a < t1) { const [xx, yy] = arco(a, t0, t1, [x + lado * 330, 0], [xf, 0], 120); gx = xx; dy = yy / SGo; expr = "ri"; }
      else sq = amassa(a, [t1], 0.25, 0.4);
      const bote = tp - 0.35;
      if (a > bote && a < tp + 0.1) { const p = c01((a - bote) / 0.2); gx = xf - lado * 38 * saida(p); rot = -lado * 18 * saida(p); boca = 0.9; expr = "bravo"; }
      if (a >= tp + 0.1) { const s = a - tp - 0.1; gx = xf - lado * 38 * Math.exp(-4 * s); expr = "ri"; dy = -Math.abs(Math.sin(s * 9)) * 40 * Math.exp(-2 * s) / SGo; }
      (j === 0 ? lago : frente).push(<GotaLago key={"g" + sd} x={gx} a={a} ag={ag} seed={sd} dy={dy} rot={rot} expr={expr} boca={boca} sq={sq} olhar={[-lado, -0.2]} maoE={[-70, -90]} maoD={[70, -90]} />);
    });
    fx.push(<TituloImpacto key={"n" + i} a={a} t={tp + 0.05} texto={`${i + 1}!`} x={x + 95} y={EST.lago - 240} tam={86} rot={8 - i * 5} cor={C.amarelo} destaque={`${i + 1}!`} sai={tp + 0.75} />);
    fx.push(<Bolhas key={"bo" + i} a={a} x={x} y={EST.lago - 20} larg={120} alt={200} n={8} t={tp - 0.3} ate={tp + 0.8} seed={30 + i} />);
  });
  const fala = tagarela(a, 30.5, 34.5);
  const medo = a > POF[1] - 0.1;
  return (
    <g>
      <Mundo4 a={a} cam={cam} tr={tr} agitacao={ag} splash={SPLASH} alavanca={1} jorro={[1, 1, 1]}
        lago={<g>{lago}</g>}
        plat={<Em x={BX} y={EST.plataforma.y}><Bucho a={a} expr="ri" olhar={[-1, 0.6]} pisca={piscar(a, 1)} s={[1, respira(a)]} vira={-0.3} maoE={[-130, -70]} maoD={[140, -90]} /></Em>}
        frente={<g>{frente}<GlobiLago a={a} ag={ag} expr={medo ? "medo" : "surpresa"} boca={fala} olhar={[-1, 0]} maoE={medo ? [-50, -160] : [-130, -170]} maoD={medo ? [50, -165] : [130, -170]} fechaE={0.9} fechaD={0.9} /></g>}
        fx={<g>{fx}</g>} />
      <LuzAcido int={1.05} />
      <Faisquinhas a={a} seed={13} n={22} />
    </g>
  );
};

/* ================================================================== PLANO 6 · pH 1,5 · DERRETE METAL */
const PH0 = T.ph + 0.02, PH1 = T.ph + 0.26;
/** ponteiro: tremidinha pra cima (antecipação) → despenca junto com o contador → passa de 1,5 e assenta */
const phEm = (a: number) => {
  if (a < PH0 - 0.18) return 7;
  if (a < PH0) return 7 + 0.35 * saida((a - (PH0 - 0.18)) / 0.18);
  if (a < PH1) { const p = (a - PH0) / (PH1 - PH0); return lerp(7.35, 1.5, 1 - Math.pow(1 - p, 2.2)); }
  const s = a - PH1;
  return 1.5 - 0.4 * Math.exp(-4.5 * s) * Math.cos(s * 16);
};

const Plano6a: React.FC<{ a: number }> = ({ a }) => {
  const tBate = PH1;
  const cam = trilha(a, [[P.p6a, { z: 2.3, x: 1600, y: 300 }], [tBate, { z: 2.62, x: 1622, y: 288 }], [P.p6b, { z: 2.78, x: 1628, y: 282 }]]);
  const tr = soma(mao(a, 4), tremor(a, [tBate], 26, 0.5), a > tBate ? [3 * Math.sin(a * 60), 3 * Math.cos(a * 53)] : [0, 0]);
  const ph = phEm(a);
  const alarme = c01((a - tBate) / 0.1);
  return (
    <g>
      <Mundo4 a={a} cam={cam} tr={tr} agitacao={0.8} splash={SPLASH} alavanca={1} jorro={[1, 1, 1]} ph={ph} semFrente
        plat={<Em x={BX} y={EST.plataforma.y}><Bucho a={a} expr={a > tBate ? "surpresa" : "maroto"} olhar={[1, -1]} pisca={piscar(a, 1)} s={[1, respira(a)]} vira={0.4} /></Em>}
        fx={<g>
          {alarme > 0 && [0, 1, 2].map((i) => { const g = a * 9 + (i * Math.PI * 2) / 3; return <path key={i} d={`M${EST.ph.x} ${EST.ph.y - 140} L${EST.ph.x + Math.cos(g) * 420} ${EST.ph.y - 140 + Math.sin(g) * 120 - 60} L${EST.ph.x + Math.cos(g + 0.3) * 420} ${EST.ph.y - 140 + Math.sin(g + 0.3) * 120 - 60} Z`} fill="#ff5a4a" opacity={0.16 * alarme} />; })}
          <Faiscas a={a} t={tBate} x={EST.ph.x} y={EST.ph.y - 140} n={14} tam={0.5} cor="#ffb0a0" />
        </g>} />
      <AlarmeVermelho a={a} int={alarme * 0.9} />
      <Flash a={a} t={tBate} quadros={4} cor="#ff3b3b" op={0.55} />
      <Contador a={a} x={470} y={330} tam={230} de={7} ate={1.5} t0={PH0} t1={PH1} casas={1} prefixo="pH" cor={C.branco} corFim="#ff4a3a" t={P.p6a + 0.02} />
      {a > tBate && <RotuloMao a={a} t={tBate + 0.25} texto="mais ácido que limão!" x={500} y={445} tam={54} cor={C.amarelo} rot={-4} />}
    </g>
  );
};

const Plano6b: React.FC<{ a: number }> = ({ a }) => {
  const ag = 1;
  const cam = trilha(a, [[P.p6b, { z: 1.7, x: 1350, y: 470 }], [P.p6b + 0.6, { z: 1.32, x: 1010, y: 598 }], [P.fim, { z: 1.4, x: 1000, y: 605 }]]);
  const tr = soma(mao(a, 5), tremor(a, [T.derrete], 14, 0.4), tremor(a, [T.metal], 10, 0.35));
  const pula = (sd: number) => { const s = a - T.metal - sd * 0.03; return s > 0 && s < 0.5 ? -Math.sin((s / 0.5) * Math.PI) * 90 : 0; };
  const xs = [380, 590, 760, 1010, 1185, 300, 960];
  const fala = tagarela(a, 35.0, 37.8);
  return (
    <g>
      <Mundo4 a={a} cam={cam} tr={tr} agitacao={ag} splash={SPLASH} alavanca={1} jorro={[1, 1, 1]} ph={1.5 + 0.03 * Math.sin(a * 20)}
        lago={<g>
          {XM.map((_, i) => <BatataComOculos key={i} i={i} a={a} ag={ag} />)}
          {xs.map((x, i) => <GotaLago key={i} x={x} a={a} ag={ag} seed={50 + i} dy={pula(i) / SGo} expr={a > T.metal ? "ri" : "maroto"} olhar={[0, -0.5]} maoE={a > T.metal ? [-70, -130] : [-60, -60]} maoD={a > T.metal ? [70, -130] : [60, -60]} sq={amassa(a, [T.metal + 0.5 + i * 0.03], 0.25, 0.4)} />)}
          {[0, 1, 2].map((i) => <Em key={"f" + i} x={XM[i] + 30 * Math.sin(a + i)} y={EST.lago - 360 - (a - P.p6b) * 60 - i * 40} op={0.85}><FantasmaMicrobio a={a} s={0.8} /></Em>)}
        </g>}
        plat={<Em x={BX} y={EST.plataforma.y}><Bucho a={a} expr={a > T.metal ? "ri" : "maroto"} olhar={[-0.4, 0.2]} pisca={piscar(a, 1)} s={[1, respira(a)]} vira={-0.25} maoE={[-150, -90]} maoD={[150, -230]} dedoD fechaD={0.9} /></Em>}
        frente={<GlobiLago a={a} ag={ag} expr="surpresa" boca={fala} olhar={[-0.3, 0.1]} maoE={[-130, -150]} maoD={[130, -150]} fechaE={0.6} fechaD={0.6} vira={-0.2} />}
        fx={<g><Bolhas a={a} x={800} y={EST.lago + 30} larg={1200} alt={260} n={22} tam={1.1} seed={77} modo="superficie" /></g>} />
      <LuzAcido int={1.2} />
      <AlarmeVermelho a={a} int={0.7} />
      <Faisquinhas a={a} seed={15} n={30} vy={140} />
      <PapelCarimbo a={a} t={T.derrete} x={760} y={250} w={820} h={290} rot={-7} />
      <Carimbo a={a} t={T.derrete} texto={"NÍVEL:\nDERRETE METAL"} x={760} y={250} rot={-7} tam={1.25} cor="#e8262b" seed={8}
        icone={<g transform="scale(0.78)"><Parafuso a={a} derrete={ir(a, T.derrete, T.metal + 0.5, 0.15, 0.95)} /></g>} />
      {a > T.metal && <Brilhinho a={a} t={T.metal} x={520} y={340} tam={0.7} />}
    </g>
  );
};

/* ================================================================== MONTAGEM */
export const Cena4: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(Math.max(aG, P.p1a), P.fim);
  if (a < P.p1b) return <Toboga a={a} close={false} />;
  if (a < P.p2) return <Toboga a={a} close />;
  if (a < P.p3a) return <Plano2 a={a} />;
  if (a < P.p3b) return <Plano3a a={a} />;
  if (a < P.p4) return <Plano3b a={a} />;
  if (a < P.p5) return <Plano4 a={a} />;
  if (a < P.p6a) return <Plano5 a={a} />;
  if (a < P.p6b) return <Plano6a a={a} />;
  return <Plano6b a={a} />;
};
// referências usadas só em alguns ramos (evita import morto em ajustes)
void balanco; void Globi; void acao; void TituloImpacto;
