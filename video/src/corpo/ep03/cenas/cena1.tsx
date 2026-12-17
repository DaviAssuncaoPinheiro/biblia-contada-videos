// CENA 1 · GANCHO (0–8,05 s) — "Teu antibiótico não sabe quem é o vilão. / Então ele mata todo mundo. / E o pior chega depois que ele vai embora."
//  A  0 → "vilão": quadro 0 já é o CAPITÃO despencando de rapel da escotilha (contra-plongée, linhas de velocidade) no meio da Vila Flora
//     LOTADA, todo mundo olhando pra cima com "!". POUSO (amassa, poeira, multidão pula, tremor). Saca a bazuca, baixa os óculos.
//     A MIRA LASER pula: Florinha ("não") → capacete PRESS do Glóbi ("sabe", ele levanta as mãos) → a INFECTA DISFARÇADA de Florinha
//     (boné falso com etiqueta) ("quem") → ela dá piscadinha e aponta a vizinha → laser pula pra vizinha ("é"). Título "NÃO SABE QUEM É O VILÃO".
//  B1 "vilão" → close: larga a bazuca fincada no chão e COÇA o capacete ("?"). "Então": dá de ombros, maroto.
//  B2 "ele": contra-plongée, puxa a bazuca de cima (antecipação), laser trava; "mata" = BLAM (hit-stop 4q, estrela, flash, tremor,
//     "BLAM!", boné da Infecta voando); fumaça cobre a tela e se abre: "todo" (lado direito) / "mundo" (lado esquerdo) todos viram
//     ANJINHOS subindo (a Infecta também — de auréola torta, marota). Ele bate CONTINÊNCIA pros anjinhos. Vila desbota, bandeirinhas
//     brancas. Letreiro "MATA TODO MUNDO". Glóbi se agacha no BLAM e levanta de queixo caído.
//  C1 "E o pior…": explosão atrás e ele vindo pra câmera sem olhar pra trás (estilo filme), óculos brilham em "pior", cartucho vazio
//     quica em "chega", Glóbi cochicha no microfone do canto. Em "ele vai embora" ele sai de quadro.
//  C2 "embora": as luzes piscam e apagam; no escuro dois OLHOS se acendem e um BROTINHO DE FUNGO (chapéu de festa) nasce sorrindo,
//     sopra a língua de sogra; "?" e "O PIOR VEM DEPOIS".
import React from "react";
import {
  C, Cam, Camera, Em, Pt, Suor, acao, amassa, arco, c01, camEntre, congela, ir, lerp, mola, piscar, respira, saida, suave, tagarela, tremor,
} from "../../base";
import { Brilhinho, Estrela, Flash, LinhasVelocidade, RotuloMao, TextoGrosso, TituloImpacto, h01 } from "../../fx";
import {
  BazucaBlister, CapitaoCapsula, ExplosaoCapitao, Florinha, GlobiReporter, Infecta, Levedo, MiraLaser, MunicaoCapsula, PoseCapitao, ProjetilCapsula,
  TipoFlorinha, capitaoBazuca,
} from "../elenco";
import { Expr } from "../../base";
import { FeixeLuz, VilaFlora } from "../cenarios";
import { CENAS, palavra } from "../roteiro";
import { AnjoInfecta, BoneDisfarce, FumacaBlam, OlhosEscuro, Poeira, PufAnjo } from "./c1_pecas";

/* ------------------------------------------------------------------ âncoras na fala */
const T = {
  antib: palavra("antibiótico", 1), nao: palavra("não", 1), sabe: palavra("sabe"), quem: palavra("quem"), e: palavra("é", 1),
  vilao: palavra("vilão"), entao: palavra("então"), ele: palavra("ele", 1), mata: palavra("mata", 1), todo: palavra("todo"),
  mundo: palavra("mundo"), pior: palavra("pior"), chega: palavra("chega"), depois: palavra("depois"), ele2: palavra("ele", 2),
  vai: palavra("vai"), embora: palavra("embora"),
};
const POUSO = 0.62; // bota no chão (forte, antes de "antibiótico" acabar)
const CORTE_B1 = T.vilao - 0.04;
const CORTE_B2 = T.ele - 0.14;
const DISPARO = T.mata - 0.09; // coice: o projétil leva 3 quadros até o alvo
const CORTE_C1 = 4.98;
const APAGA = T.vai - 0.02; // luzes piscam e apagam
const T_OLHOS = T.embora + 0.02;
const T_BROTA = T.embora + 0.26;
const FIM = CENAS.c1[1] + 0.3;

/* ------------------------------------------------------------------ mundo */
const CAP: Pt = [960, 935];
const S_CAP = 0.95;
const P_IMP: Pt = [1480, 852]; // onde o projétil explode
type Fl = { x: number; y: number; s: number; tipo: TipoFlorinha; seed: number; ola?: boolean };
const FL: Fl[] = [];
// fileira bem do fundo, fundo, meio, frente (lotada, ≤ 24 visíveis)
[310, 450, 590, 1330, 1470, 1610, 1750].forEach((x, i) => FL.push({ x, y: 846, s: 0.5, tipo: i % 2 ? "coco" : "bacilo", seed: 30 + i }));
[250, 380, 520, 660, 1250, 1390, 1530, 1670, 1810].forEach((x, i) => FL.push({ x, y: 864, s: 0.62, tipo: i % 3 === 1 ? "coco" : "bacilo", seed: 10 + i, ola: i === 2 || i === 6 }));
[330, 500, 690, 1230, 1570, 1750].forEach((x, i) => FL.push({ x, y: 932, s: 0.86, tipo: i % 2 ? "bacilo" : "coco", seed: 2 + i, ola: i === 3 }));
FL.push({ x: 1790, y: 1040, s: 1.12, tipo: "coco", seed: 41 });
const I_ALVO0 = FL.findIndex((f) => f.x === 500 && f.y === 932); // "não"
const I_VIZ = FL.findIndex((f) => f.x === 1570 && f.y === 932); // vizinha que a Infecta dedura
const INF: Pt = [1405, 942];
const S_INF = 0.86;
const GLOBI: Pt = [222, 1046];
const S_GLOBI = 0.95;
const rostoFl = (f: Fl): Pt => [f.x, f.y - (f.tipo === "bacilo" ? 112 : 100) * f.s];
const tAnjo = (f: Fl, i: number) => (f.x > CAP[0] ? T.todo : T.mundo) + h01(i, 7) * 0.16;
const T_ANJO_INF = T.todo + 0.08;

// MIRA LASER: alvos em sequência (mundo)
const ALVOS: { t: number; p: Pt }[] = [
  { t: T.nao, p: rostoFl(FL[I_ALVO0]) },
  { t: T.sabe, p: [GLOBI[0] + 4, GLOBI[1] - 292 * S_GLOBI] },
  { t: T.quem, p: [INF[0], INF[1] - 106 * S_INF] },
  { t: T.e + 0.05, p: rostoFl(FL[I_VIZ]) },
];
const laserPt = (a: number): Pt => {
  let p = ALVOS[0].p;
  for (let i = 1; i < ALVOS.length; i++) {
    const t0 = ALVOS[i].t - 0.075;
    if (a >= t0) {
      const k = saida(c01((a - t0) / 0.075));
      p = [lerp(ALVOS[i - 1].p[0], ALVOS[i].p[0], k), lerp(ALVOS[i - 1].p[1], ALVOS[i].p[1], k) - Math.sin(k * Math.PI) * 60];
    }
  }
  return p;
};
const alvoAtual = (a: number) => { let j = -1; for (let i = 0; i < ALVOS.length; i++) if (a >= ALVOS[i].t - 0.02) j = i; return j; };

/** ângulo da bazuca (graus, local sem espelho) para apontar do Capitão até p */
const angPara = (p: Pt, flip: number) => {
  const g: Pt = [CAP[0] + flip * 70 * S_CAP, CAP[1] - 128 * S_CAP];
  return Math.max(-55, Math.min(45, (Math.atan2(p[1] - g[1], Math.abs(p[0] - g[0]) + 1) * 180) / Math.PI));
};
const ptCap = (q: Pt, flip: number, s = S_CAP): Pt => [CAP[0] + flip * q[0] * s, CAP[1] + q[1] * s];

/* ------------------------------------------------------------------ câmera do mundo (A, B1, B2, C) */
const camMundo = (a: number): Cam => {
  if (a < POUSO) {
    // acompanha a queda (contra-plongée): começa colado nele lá em cima
    return camEntre(a, 0, POUSO, { z: 1.46, x: 990, y: 520, rot: -6 }, { z: 1.16, x: 965, y: 655, rot: -1.5 }, (k) => k * k * 0.55 + k * 0.45);
  }
  if (a < CORTE_B1) {
    const c0 = camEntre(a, POUSO, POUSO + 0.65, { z: 1.16, x: 965, y: 655, rot: -1.5 }, { z: 0.99, x: 990, y: 640, rot: 0 }, saida);
    // segue a mira (com atraso) e empurra devagar
    const lp = laserPt(a - 0.12);
    const k = c01((a - 1.2) / 0.5);
    return { z: lerp(c0.z ?? 1, 1.06, c01((a - 1.25) / 0.9)), x: lerp(c0.x ?? 960, 960 + (lp[0] - 960) * 0.22, k), y: c0.y, rot: c0.rot };
  }
  if (a < CORTE_B2) {
    // close no capacete (coça) → "Então" recua um tico pros ombros
    const c = camEntre(a, CORTE_B1, T.entao, { z: 1.98, x: 960, y: 695 }, { z: 2.12, x: 960, y: 690 }, (k) => k);
    const k = acao(a, T.entao, 0, 1, { prep: 0.08, dur: 0.14, recuo: 0.1, sobra: 0.08 });
    return { z: lerp(c.z ?? 1, 1.48, k), x: 960, y: lerp(c.y ?? 700, 730, k), rot: lerp(0, 2, k) };
  }
  // B2: contra-plongée do tiro → hit-stop → recua pro geral → sobe com os anjinhos
  if (a < T.mata) return camEntre(a, CORTE_B2, T.mata, { z: 1.24, x: 1170, y: 720, rot: -5 }, { z: 1.34, x: 1215, y: 715, rot: -3 }, (k) => k);
  if (a < T.mata + 4 / 30) return { z: 1.34, x: 1215, y: 715, rot: -3 };
  if (a < CORTE_C1) {
    const k = saida(c01((a - T.mata - 4 / 30) / 0.42));
    const b = { z: lerp(1.34, 0.9, k), x: lerp(1215, 1000, k), y: lerp(715, 585, k), rot: lerp(-3, 0, k) };
    const d = c01((a - 4.1) / 0.9);
    return { z: b.z + d * 0.03, x: b.x, y: b.y - suave(d) * 40, rot: b.rot };
  }
  // C: câmera baixa na rua, empurrando devagar e depois mergulhando no escuro
  const c1 = camEntre(a, CORTE_C1, APAGA, { z: 1.0, x: 1150, y: 600 }, { z: 1.07, x: 1150, y: 615 }, (k) => k);
  return camEntre(a, APAGA, FIM, c1, { z: 1.22, x: 1170, y: 640 }, (k) => k);
};

/* ------------------------------------------------------------------ elenco no mundo */
const florinhaNo = (f: Fl, i: number, a: number, aL: number, flipLaser: number) => {
  const tA = tAnjo(f, i);
  const d = Math.abs(f.x - CAP[0]) / 2400;
  const hopU = (aL - POUSO - d) / 0.32;
  const hop = hopU > 0 && hopU < 1 ? Math.sin(hopU * Math.PI) * 34 : 0;
  const sq = amassa(aL, [POUSO + d + 0.32], 0.16, 0.3);
  if (a >= tA) {
    return (
      <g key={i}>
        <Em x={f.x} y={f.y} s={f.s}>
          <Florinha a={a} tipo={f.tipo} seed={f.seed} estado="anjo" sobe={c01((a - tA) / 2.6)} />
          <PufAnjo a={a} t={tA} seed={i} />
        </Em>
      </g>
    );
  }
  const capX = CAP[0];
  const olharCap: Pt = [Math.max(-1, Math.min(1, (capX - f.x) / 300)), aL < POUSO + 0.2 ? -1 : -0.35];
  let expr: Expr = "surpresa", boca = 0.5, estado: "vivo" | "mao" = "vivo", escudo = 0, suor = false, olhar = olharCap;
  const jAlvo = alvoAtual(a);
  const alvoAqui = a > T.nao - 0.05 && a < CORTE_B1 && ((jAlvo === 0 && i === I_ALVO0) || (jAlvo === 3 && i === I_VIZ));
  if (aL > POUSO + 0.5 && aL < CORTE_B2) {
    const tipos: Expr[] = ["medo", "surpresa", "neutro", "medo", "feliz"];
    expr = tipos[f.seed % 5]; boca = expr === "feliz" ? 0.3 : 0.2;
    if (f.ola && aL > 1.0) { estado = "mao"; expr = "feliz"; boca = 0.45; }
    // todo mundo acompanha o laser com os olhos
    if (a > T.nao) { const lp = laserPt(a - 0.08); olhar = [Math.max(-1, Math.min(1, (lp[0] - f.x) / 260)), Math.max(-1, Math.min(1, (lp[1] - (f.y - 110 * f.s)) / 200))]; }
  }
  if (alvoAqui) { expr = "panico"; boca = 0.8; suor = true; estado = "vivo"; olhar = [0, -0.4]; }
  if (aL >= CORTE_B2 && aL < T.mata) { expr = "panico"; boca = 0.7; escudo = ir(aL, CORTE_B2 + 0.05 + h01(i, 3) * 0.12, CORTE_B2 + 0.2 + h01(i, 3) * 0.12, 0, 1); olhar = olharCap; }
  if (aL >= T.mata) { expr = f.x > capX ? "tonto" : "panico"; boca = 0.6; escudo = f.x > capX ? 0 : 1; }
  const tremeX = alvoAqui || (aL > CORTE_B2 && aL < T.mata) ? Math.sin(a * 70 + i) * 3 : 0;
  void flipLaser;
  return (
    <g key={i}>
      <Em x={f.x + tremeX} y={f.y - hop * f.s} s={f.s}>
        <g transform={`scale(${sq[0]} ${sq[1] * respira(a, i, 0.02, 2.6)})`}>
          <Florinha a={a} tipo={f.tipo} seed={f.seed} estado={estado} expr={expr} boca={boca} olhar={olhar} escudo={escudo} />
        </g>
        {suor && <Suor x={56} y={-170} s={1.3} rot={20} />}
        {aL < POUSO + 0.45 && i % 3 === 0 && (
          <g transform={`translate(0 ${-(f.tipo === "bacilo" ? 250 : 236) - Math.sin(a * 9 + i) * 6}) scale(${0.9 + 0.2 * mola(a, 0, 14, 6)})`}>
            <TextoGrosso tam={78} cor={C.amarelo}>!</TextoGrosso>
          </g>
        )}
      </Em>
    </g>
  );
};

const infectaNo = (a: number, aL: number) => {
  if (a >= T_ANJO_INF) return <Em key="inf" x={INF[0]} y={INF[1]} s={S_INF}><AnjoInfecta a={a} sobe={(a - T_ANJO_INF) / 2.5} /><PufAnjo a={a} t={T_ANJO_INF} tam={1.1} /></Em>;
  const d = Math.abs(INF[0] - CAP[0]) / 2400;
  const hopU = (aL - POUSO - d) / 0.32;
  const hop = hopU > 0 && hopU < 1 ? Math.sin(hopU * Math.PI) * 30 : 0;
  let expr: Expr = "maroto", olhar: Pt = [-0.7, -0.4], maoD: Pt | undefined, pisca: number | undefined, suor = false, incl = 0;
  const naMira = a >= T.quem - 0.02 && a < T.e + 0.02;
  if (naMira) {
    const k = (a - T.quem) / (T.e - T.quem);
    expr = k < 0.45 ? "surpresa" : "piscadinha"; suor = true; olhar = [0.2, -0.2];
    if (k > 0.4) { maoD = [150, -150]; incl = 8; expr = "piscadinha"; }
  } else if (a >= T.e && aL < CORTE_B2) { expr = "maroto"; suor = a < T.e + 0.6; olhar = [-0.5, -0.3]; }
  if (aL >= CORTE_B2 && aL < T.mata) { expr = "medo"; olhar = [-1, -0.2]; }
  if (aL >= T.mata) { expr = "tonto"; }
  // boné falso: na cabeça até o BLAM, depois voa em arco e some
  const bone = aL < T.mata ? (
    <g transform={`translate(${-6 + incl} -170) rotate(${-8 + incl})`}><BoneDisfarce /></g>
  ) : null;
  const boneVoa = aL >= T.mata ? (() => {
    const [x, y, ang] = arco(aL, T.mata, T.mata + 0.7, [INF[0], INF[1] - 170 * S_INF], [INF[0] + 420, INF[1] - 80], 260);
    return aL < T.mata + 0.7 ? <g transform={`translate(${x} ${y}) rotate(${ang * 3}) scale(${S_INF})`}><BoneDisfarce /></g> : null;
  })() : null;
  return (
    <g key="inf">
      <Em x={INF[0] + (naMira ? Math.sin(a * 60) * 2 : 0)} y={INF[1] - hop * S_INF} s={S_INF}>
        <Infecta a={a} pose="base" expr={expr} olhar={olhar} maoD={maoD} pisca={pisca} incl={incl} s={[1, respira(a, 5, 0.025, 2.4)]} />
        {bone}
        {suor && <Suor x={-70} y={-170} s={1.3} rot={-20} />}
      </Em>
      {boneVoa}
    </g>
  );
};

const globiNo = (a: number, aL: number) => {
  let expr: Expr = "surpresa", olhar: Pt = [0.8, -0.9], maoE: Pt | undefined, maoD: Pt = [170, -175], angMic = 55, agacha = 0, boca = 0.5, suor = false;
  const d = Math.abs(GLOBI[0] - CAP[0]) / 2400;
  const hopU = (aL - POUSO - d) / 0.32;
  const hop = hopU > 0 && hopU < 1 ? Math.sin(hopU * Math.PI) * 30 : 0;
  if (a > POUSO + 0.4) { olhar = [1, -0.2]; maoD = [62, -82]; angMic = -22; expr = "surpresa"; boca = tagarela(a, 0.9, 1.4); }
  const naMira = a >= T.sabe - 0.03 && a < T.quem - 0.04;
  if (naMira) { expr = "panico"; boca = 0.9; maoE = [-150, -262]; maoD = [150, -262]; angMic = 10; suor = true; olhar = [0, -1]; }
  if (a >= T.quem - 0.04 && aL < CORTE_B2) { expr = "medo"; boca = tagarela(a, T.entao, T.mata) * 0.8; olhar = [1, -0.3]; suor = a < T.quem + 0.5; }
  if (aL >= CORTE_B2 + 0.15) {
    // BLAM: se agacha e tampa o capacete
    const k = ir(aL, CORTE_B2 + 0.15, CORTE_B2 + 0.3, 0, 1);
    const sobe = ir(a, 4.3, 4.55, 0, 1, saida);
    agacha = k * (1 - sobe); expr = sobe > 0.3 ? "surpresa" : "panico"; boca = sobe > 0.3 ? 0.9 : 0.4;
    maoE = sobe < 0.5 ? [-80, -280 + 40 * k] : undefined; maoD = sobe < 0.5 ? [80, -280 + 40 * k] : [62, -100]; angMic = sobe < 0.5 ? 70 : -10;
    olhar = sobe > 0.3 ? [0.6, -1] : [0, 0];
  }
  return (
    <Em key="globi" x={GLOBI[0]} y={GLOBI[1] - hop * S_GLOBI} s={S_GLOBI}>
      <GlobiReporter a={a} expr={expr} olhar={olhar} maoE={maoE} maoD={maoD} angMic={angMic} agacha={agacha} boca={boca} pisca={piscar(a, 3)}
        s={[1, respira(a, 2, 0.02, 2.3)]} vira={0.25} />
      {suor && <Suor x={92} y={-300} s={1.5} rot={25} />}
    </Em>
  );
};

/** feixe grosso por baixo da MiraLaser (lê melhor no plano geral) */
const feixe = (de: Pt, ate: Pt, k: number) => {
  if (k <= 0) return null;
  const fim: Pt = [lerp(de[0], ate[0], k), lerp(de[1], ate[1], k)];
  return <path d={`M${de[0].toFixed(1)} ${de[1].toFixed(1)} L${fim[0].toFixed(1)} ${fim[1].toFixed(1)}`} stroke="#ff2a2a" strokeWidth={11} strokeLinecap="round" opacity={0.45} />;
};

/** Capitão no mundo nos planos A, B1, B2 */
const capitaoNo = (a: number, aL: number) => {
  let pose: PoseCapitao = "rapel", y = CAP[1], flip = 1, angMira = 0, recuo = 0, disparo = 0, oculos = 0, sq: [number, number] = [1, 1];
  let expr: Expr | undefined, olhar: Pt = [0, 0.4], bazuca: boolean | undefined, municao = 5, objE: React.ReactNode, maoE: Pt | undefined, incl = 0, interroga = 0;
  let laser: React.ReactNode = null, extra: React.ReactNode = null;
  if (a < POUSO) {
    const u = c01(a / POUSO);
    y = lerp(600, CAP[1], u * 0.35 + u * u * 0.65);
    pose = "rapel"; expr = "determinado"; olhar = [0, 1]; sq = [0.93, 1.09]; incl = -4 + Math.sin(a * 9) * 3;
  } else if (a < 1.05) {
    pose = "pouso"; sq = amassa(a, [POUSO], 0.24, 0.4); expr = "bravo"; olhar = [-0.3, 0.2];
  } else if (a < CORTE_B1) {
    pose = "mira"; expr = "determinado";
    const lp = laserPt(a);
    flip = lp[0] < CAP[0] ? -1 : 1;
    const alvo = angPara(lp, flip);
    angMira = acao(a, 1.14, -75, alvo, { prep: 0.08, dur: 0.1, sobra: 0.15 }) + Math.sin(a * 13) * 1.2;
    if (a > 1.3) angMira = alvo + Math.sin(a * 13) * 1.2;
    oculos = mola(a, 1.16, 16, 7);
    sq = amassa(a, [1.14], 0.08, 0.25);
    const b = capitaoBazuca(angMira, 0);
    const de = ptCap(b.laser, flip);
    const tr = ALVOS[2] && a > T.quem + 0.05 && a < T.e - 0.03 ? c01((a - T.quem - 0.05) / 0.08) : 0;
    laser = <g>{feixe(de, lp, c01((a - 1.18) / 0.1))}<MiraLaser de={de} ate={lp} a={a} liga={c01((a - 1.18) / 0.1)} trava={tr} tam={1.1} /></g>;
    olhar = [0.6, 0.15];
  } else if (a < T.entao) {
    pose = "duvida"; expr = "neutro"; bazuca = false; interroga = mola(a, T.vilao + 0.2, 14, 6); oculos = 1 - mola(a, T.vilao + 0.06, 13, 6);
    olhar = [Math.sin(a * 5) > 0 ? -0.7 : 0.7, -0.3];
    // bazuca fincada em pé ao lado (a traseira no chão)
    extra = <Em x={CAP[0] - 190 * S_CAP + 64.6 * S_CAP} y={CAP[1] - 121 * S_CAP} s={S_CAP} rot={-78}><BazucaBlister a={a} laser={false} /></Em>;
  } else if (a < CORTE_B2) {
    pose = "ombros"; expr = "maroto"; bazuca = false; oculos = 0;
    sq = [1, 1 + 0.06 * acao(a, T.entao, 0, 1, { prep: 0.06, dur: 0.1, sobra: 0.3 })];
    olhar = [0.2, 0.1];
    extra = <Em x={CAP[0] - 190 * S_CAP + 64.6 * S_CAP} y={CAP[1] - 121 * S_CAP} s={S_CAP} rot={-78}><BazucaBlister a={a} laser={false} /></Em>;
  } else if (aL < 4.28) {
    pose = aL < DISPARO ? "mira" : "disparo"; expr = aL < DISPARO ? "determinado" : undefined;
    const alvo = angPara(P_IMP, 1);
    angMira = acao(aL, T.ele, -82, alvo, { prep: 0.12, dur: 0.1, recuo: 0.12, sobra: 0.12 });
    oculos = 1;
    recuo = aL >= DISPARO ? acao(aL, DISPARO, 0, 1, { prep: 0.01, dur: 0.05, sobra: 0, recuo: 0 }) * (1 - c01((aL - DISPARO - 0.08) / 0.5)) : 0;
    disparo = aL >= DISPARO ? c01((aL - DISPARO) / 1.3) : 0;
    municao = aL >= DISPARO ? 4 : 5;
    const b = capitaoBazuca(angMira, 0);
    if (aL > T.ele + 0.06 && aL < DISPARO) laser = <g>{feixe(ptCap(b.laser, 1), P_IMP, c01((aL - T.ele - 0.06) / 0.06))}<MiraLaser de={ptCap(b.laser, 1)} ate={P_IMP} a={a} liga={c01((aL - T.ele - 0.06) / 0.06)} trava={c01((aL - T.ele - 0.08) / 0.07)} tam={1.2} /></g>;
    if (aL >= DISPARO && aL < T.mata) {
      const bb = capitaoBazuca(angMira, recuo);
      const p0 = ptCap(bb.boca, 1), k = (aL - DISPARO) / (T.mata - DISPARO);
      extra = <g transform={`translate(${lerp(p0[0], P_IMP[0], k)} ${lerp(p0[1], P_IMP[1], k)}) rotate(${angMira}) scale(1.3)`}><ProjetilCapsula a={a} /></g>;
    }
    olhar = [0.7, 0.1];
  } else {
    // continência pros anjinhos (bazuca apoiada no ombro esquerdo)
    pose = "continencia"; expr = "determinado"; oculos = ir(a, 4.28, 4.5, 1, 0); olhar = [0.3, -0.8]; incl = -2;
    sq = amassa(a, [4.28], 0.07, 0.3);
    objE = <g transform="rotate(-108)"><BazucaBlister a={a} disparo={c01((aL - DISPARO) / 1.3)} municao={4} laser={false} /></g>;
    maoE = [-104, -112];
  }
  const capt = (
    <g key="cap">
      {extra && pose !== "disparo" && pose !== "mira" ? extra : null}
      <Em x={CAP[0]} y={y} s={S_CAP} sx={flip}>
        <g transform={`scale(${sq[0]} ${sq[1]})`}>
          <CapitaoCapsula a={a} pose={pose} expr={expr} olhar={olhar} angMira={angMira} recuo={recuo} disparo={disparo} municao={municao} oculos={oculos}
            bazuca={bazuca} objE={objE} maoE={maoE} incl={incl} interroga={interroga} corda={pose === "rapel"} />
        </g>
      </Em>
      {pose === "disparo" || pose === "mira" ? extra : null}
      {laser}
    </g>
  );
  return { capt, y };
};

/* ------------------------------------------------------------------ CENA */
export const Cena1: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.max(0, Math.min(FIM, aG));
  const aL = congela(a, [T.mata], 4); // hit-stop do BLAM
  const cam = camMundo(a);
  const z = cam.z ?? 1;
  const tela = (p: Pt): Pt => [(p[0] - (cam.x ?? 960)) * z + 960, (p[1] - (cam.y ?? 540)) * z + 540];
  const trem = tremor(a, [POUSO], 22, 0.45);
  const trem2 = tremor(a, [T.mata + 4 / 30], 38, 0.6);
  const trem3 = tremor(a, [CORTE_C1 + 0.04], 14, 0.4);
  const tr: Pt = [trem[0] + trem2[0] + trem3[0], trem[1] + trem2[1] + trem3[1]];
  const planoC = a >= CORTE_C1;

  // estado da vila: vida → (desbota) vazio depois do massacre
  const kVazio = planoC ? ir(a, CORTE_C1, APAGA, 0.55, 0.8) : ir(a, 4.25, 4.95, 0, 0.55);
  const bandeiras = planoC ? 1 : ir(a, 4.35, 4.95, 0, 1);

  // elenco no mundo (ordenado pela profundidade)
  const itens: { y: number; n: React.ReactNode }[] = [];
  FL.forEach((f, i) => itens.push({ y: f.y, n: florinhaNo(f, i, a, aL, 1) }));
  itens.push({ y: INF[1], n: infectaNo(a, aL) });
  if (!planoC) itens.push({ y: GLOBI[1], n: globiNo(a, aL) });
  if (!planoC) { const c = capitaoNo(a, aL); itens.push({ y: CAP[1] + 1, n: c.capt }); }
  itens.sort((p, q) => p.y - q.y);

  // poeira do pouso + explosão do BLAM + explosão "de filme" do plano C
  const fxMundo = (
    <g>
      {!planoC && <Em x={CAP[0]} y={CAP[1]} s={1.1}><Poeira a={a} t={POUSO} /></Em>}
      {!planoC && aL >= T.mata && aL < T.todo + 0.4 && <g opacity={1 - c01((a - T.todo + 0.05) / 0.4)} transform={`translate(${P_IMP[0]} ${P_IMP[1] + 40})`}><ExplosaoCapitao a={a} t={T.mata - 0.22} tam={2.3} seed={7} /></g>}
      {!planoC && <Estrela a={a} t={T.mata} x={P_IMP[0]} y={P_IMP[1] - 80} r={380} quadros={4} />}
      {planoC && (
        <g opacity={1 - c01((a - 5.75) / 0.7)}>
          <g transform={`translate(1210 925) scale(${1 + 0.15 * c01((a - 5.2) / 1.2)})`}><ExplosaoCapitao a={a} t={CORTE_C1 + 0.04} tam={1.75} seed={11} /></g>
        </g>
      )}
    </g>
  );

  const mundo = (
    <Camera cam={cam} tremor={tr}>
      <VilaFlora a={a} px={(cam.x ?? 960) - 960} estado="vida" de="vida" para="vazio" k={kVazio} bandeiras={bandeiras}
        escotilha={ir(a, 1.3, 1.8, 1, 0)} corda={a >= POUSO && a < POUSO + 0.7 ? lerp(700, 105, saida(c01((a - POUSO - 0.08) / 0.55))) : 0} populacao={a < T.mata ? "38 TRILHÕES" : "0"}
        naRua={<g>{planoC && fxMundo}{itens.map((it, i) => <React.Fragment key={i}>{it.n}</React.Fragment>)}{!planoC && fxMundo}</g>} />
    </Camera>
  );

  /* ---------- camadas de tela ---------- */
  const imp = tela(P_IMP);
  const capTela = tela([CAP[0], CAP[1] - 200]);

  // plano C1: Capitão vindo pra câmera (tela), sai de quadro em "vai embora"
  let capC: React.ReactNode = null, globiC: React.ReactNode = null;
  if (planoC && a < APAGA + 0.25) {
    const u = c01((a - CORTE_C1) / (T.vai + 0.12 - CORTE_C1));
    const ue = u * 0.6 + u * u * 0.4;
    const x = lerp(1010, -300, ue), y = lerp(915, 1095, u), s = lerp(0.95, 1.9, u);
    const brilho = a > T.pior - 0.02;
    capC = (
      <Em x={x} y={y} s={s}>
        <CapitaoCapsula a={a - CORTE_C1} pose="anda" bazuca oculos={1} expr="determinado" olhar={[0.2, 0.1]} />
        {brilho && <g transform="translate(-30 -255)"><Brilhinho a={a} t={T.pior} x={0} y={0} tam={1.2} n={4} raio={60} /></g>}
      </Em>
    );
    // Glóbi espiando no canto direito, cochichando no microfone
    const entra = ir(a, CORTE_C1 + 0.25, CORTE_C1 + 0.6, 1, 0, saida), sai = ir(a, APAGA - 0.2, APAGA + 0.1, 0, 1, (k) => k * k);
    globiC = (
      <Em x={1760 + 260 * (entra + sai)} y={1012} s={0.92}>
        <GlobiReporter a={a} expr="medo" vira={-0.45} incl={-9 + Math.sin(a * 40) * 0.8} olhar={[-0.9, -0.1]} maoD={[62, -82]} angMic={-22}
          boca={tagarela(a, T.pior - 0.24, T.vai)} s={[1, respira(a, 4, 0.02, 3)]} />
        <Suor x={-96} y={-290} s={1.4} rot={-25} />
      </Em>
    );
  }
  // cartucho vazio que a bazuca cospe em "chega" (quica na rua)
  let cartucho: React.ReactNode = null;
  if (planoC && a > T.chega && a < T.chega + 1.0) {
    const u = c01((a - CORTE_C1) / (T.vai + 0.12 - CORTE_C1));
    const x0 = lerp(1010, -300, u * 0.6 + u * u * 0.4);
    const s = a - T.chega;
    const [x, y, ang] = s < 0.42 ? arco(a, T.chega, T.chega + 0.42, [x0 + 120, 640], [x0 + 330, 1010], 140) : arco(a, T.chega + 0.42, T.chega + 0.8, [x0 + 330, 1010], [x0 + 430, 1010], 50);
    cartucho = <g transform={`translate(${x} ${y}) rotate(${ang * 2 + s * 900})`}><MunicaoCapsula comp={54} larg={24} /></g>;
  }

  // escuridão (C2): luzes piscam e apagam
  const flick = [0.55, 0.15, 0.75, 0.35, 0.92];
  const kEsc = a < APAGA ? 0 : a < APAGA + 0.25 ? flick[Math.min(4, Math.floor((a - APAGA) / 0.05))] : 0.92;
  const escuro = kEsc > 0 ? (
    <g>
      <rect width={1920} height={1080} fill="#0b0207" opacity={kEsc} />
      <rect width={1920} height={1080} fill="url(#vinheta)" opacity={kEsc} />
    </g>
  ) : null;
  // o que mora no escuro
  let noEscuro: React.ReactNode = null;
  if (a >= T_OLHOS - 0.05) {
    const pz = 1 + (a - T_OLHOS) * 0.05;
    const abre = mola(a, T_OLHOS, 12, 6);
    const pis = a > 7.62 && a < 7.72 ? Math.sin(((a - 7.62) / 0.1) * Math.PI) : 0;
    const olhar: Pt = a < 7.45 ? [0.6, 0.3] : a < 7.85 ? [-0.8, 0.6] : [0, 0.2];
    const br = c01((a - T_BROTA) / 0.42);
    noEscuro = (
      <g transform={`translate(960 600) scale(${pz}) translate(-960 -600)`}>
        <g transform="translate(1240 470)"><OlhosEscuro abre={abre} olhar={olhar} pisca={pis} r={30} dist={104} /></g>
        {br > 0 && <FeixeLuz x={835} y={-40} ang={88} L={880} larg={330} base={60} cor="#ffe9a8" op={0.22 * c01(br * 2)} />}
        {br > 0 && <ellipse cx={850} cy={808} rx={200 * c01(br * 1.5)} ry={34} fill="#ffe9a8" opacity={0.22} />}
        <Em x={850} y={806} s={1.55}>
          <Levedo a={a} seed={2} r={58} brota={br} chapeu expr={a < T_BROTA + 0.5 ? "maroto" : "ri"} olhar={[0.5, -0.3]} boca={a > T_BROTA + 0.5 ? 0.6 : 0.2}
            sopra={ir(a, 7.72, 7.85, 0, 1) * (1 - ir(a, 8.0, 8.15, 0, 1))} />
        </Em>
        {a > 7.5 && (
          <g transform={`translate(1010 ${575 + Math.sin(a * 4) * 6}) rotate(${10 + Math.sin(a * 3) * 6}) scale(${mola(a, 7.5, 14, 6)})`}>
            <TextoGrosso tam={170} cor={C.amarelo}>?</TextoGrosso>
          </g>
        )}
      </g>
    );
  }

  return (
    <g>
      {mundo}
      {/* linhas de velocidade da queda */}
      <LinhasVelocidade a={a} tipo="paralelas" ang={90} n={30} op={0.75} cor="#ffffff" vel={4200} de={-1} ate={POUSO - 0.02} seed={4} esp={1.8} />
      {/* rótulo do quadro 0: quem é esse */}
      <RotuloMao a={a} t={0} texto="teu antibiótico" x={1430} y={300} alvo={[1120, 420]} sai={1.15} tam={62} />
      {/* títulos */}
      <TituloImpacto a={a} t={T.nao} texto="NÃO SABE QUEM É O VILÃO" destaque={["VILÃO"]} cor="#ff4d5e" y={150} tam={104} sai={CORTE_B2 - 0.02} />
      <FumacaBlam a={a} t={T.mata + 5 / 30} dur={0.38} />
      {/* BLAM */}
      {aL >= T.mata && a < T.todo && (
        <g transform={`translate(${imp[0]} ${imp[1] - 260}) rotate(-8) scale(${mola(a, T.mata - 0.04, 16, 7) * (1 + 0.04 * Math.sin(a * 50))})`}>
          <TextoGrosso tam={250} cor={C.amarelo}>BLAM!</TextoGrosso>
        </g>
      )}
      <Flash a={a} t={T.mata} quadros={3} op={0.95} cor="#fff6d8" />
      <TituloImpacto a={a} t={T.todo - 0.02} texto="MATA TODO MUNDO" destaque={["TODO", "MUNDO"]} cor="#ff4d5e" y={160} tam={124} sai={CORTE_C1 - 0.22} />
      {/* plano C */}
      {capC}
      {cartucho}
      {globiC}
      <Flash a={a} t={CORTE_C1 + 0.04} quadros={2} op={0.4} cor="#ffd36b" />
      {escuro}
      {noEscuro}
      <TituloImpacto a={a} t={T_OLHOS + 0.1} texto="O PIOR VEM DEPOIS" destaque={["PIOR"]} cor="#ff4d5e" y={170} tam={116} />
      {void capTela}
    </g>
  );
};
