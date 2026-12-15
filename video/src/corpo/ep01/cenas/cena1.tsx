// CENA 1 — GANCHO (0–6 s). Retenção: o quadro 0 já tem ação.
//  A  0 → "isso"(2): PNEU caindo do esôfago girando (contra-plongée, rastro + linhas de velocidade), título "ÁCIDO QUE DERRETE METAL"
//     entrando cedo; SPLASH enorme (hit-stop 4q, estrela, flash, tremor, coroa, gotas em arco, gotas voando na lente);
//     pneu boiando e derretendo (vapor em espiral, borracha escorrendo, ferrugem, lascas) com 3 GOTAS pulando e mordendo felizes.
//  B  "E isso…": close no que sobrou — um PARAFUSO boiando; Glóbi entra de boia (óculos nos olhos), vê e segura a cabeça;
//     o parafuso afunda e some com "blop" em "dele".
//  C  Bucho na plataforma assopra o vapor do frasco como cano de revólver, gira o frasco, maroto.
import React from "react";
import { C, Cam, Em, Pt, Risco, Suor, acao, amassa, arco, balanco, c01, camEntre, congela, entrada, ir, lerp, mola, piscar, respira, saida, suave, tagarela, tremor } from "../../base";
import { EST, Estomago, Splash, ondaEm } from "../../cenarios/estomago";
import { CP, Frasco, Parafuso, Pneu } from "../../props";
import { Bolhas, Brilhinho, Estrela, Faiscas, Flash, LinhasVelocidade, Respingo, TituloImpacto } from "../../fx";
import { Gota } from "../../personagens/gota";
import { Bucho } from "../../personagens/bucho";
import { Rastro } from "../../../estilo/dinamica";
import { Blop, CLOSE_METAL, GlobiBoia, LinhaDagua, Submerso, VaporMetal } from "./c1_comum";

// âncoras na fala
const HIT = 0.99 - 0.09; // pneu bate no lago (≈0,90)
const CORTE = 3.259; // "E isso…" → close no parafuso
const T_SOBROU = 4.369;
const T_DELE = 4.845; // blop
const T_BUCHO = T_DELE + 0.3; // plano do Bucho
const XS = 860; // onde o pneu cai
const AG = 0.45;

/* ================================================================== A · PNEU */
const T0 = -0.42, P0: Pt = [455, 300], P1: Pt = [XS, EST.lago + 10];
const quedaEase = (q: number) => q * q * 0.6 + q * 0.4;
const posQueda = (a: number): Pt => { const [x, y] = arco(a, T0, HIT, P0, P1, 46, quedaEase); return [x, y]; };

type GotaMord = { x0: number; t0: number; tb: number; ang: number; seed: number; vira: number };
const GOTAS: GotaMord[] = [
  { x0: 590, t0: HIT + 0.42, tb: HIT + 0.74, ang: -150, seed: 1, vira: 0.3 },
  { x0: 1150, t0: HIT + 0.86, tb: HIT + 1.16, ang: -35, seed: 2, vira: -0.3 },
  { x0: 760, t0: HIT + 1.3, tb: HIT + 1.58, ang: -96, seed: 3, vira: 0 },
];

const PlanoPneu: React.FC<{ a: number }> = ({ a }) => {
  const aL = congela(a, [HIT], 4);
  const splash: Splash[] = [{ x: XS, t: HIT, forca: 1.5 }, ...GOTAS.map((g) => ({ x: g.x0, t: g.t0, forca: 0.3 }))];
  const surf = (x: number) => ondaEm(x, aL, EST.lago, AG, splash);
  // pneu
  let px: number, py: number, gira: number, sp: number, rot = 0;
  if (aL < HIT) {
    [px, py] = posQueda(aL);
    gira = aL * 620; sp = lerp(0.98, 1.2, c01((aL - T0) / (HIT - T0)));
    rot = -8;
  } else {
    const s = aL - HIT;
    px = XS + 22 * (1 - Math.exp(-1.4 * s));
    py = surf(px) - 38 + 74 * Math.exp(-3.4 * s) * Math.cos(7.5 * s) + 4 * Math.sin(aL * 2.1);
    gira = HIT * 620 + 170 * (1 - Math.exp(-2.4 * s)) + 6 * Math.sin(aL * 1.7);
    sp = 1.2;
    rot = -8 * Math.exp(-3 * s) + (surf(px + 60) - surf(px - 60)) * 0.25;
  }
  const mordidas = GOTAS.filter((g) => aL >= g.tb).length;
  const derrete = aL < HIT ? 0 : Math.min(0.93, ir(aL, HIT + 0.22, CORTE - 0.05, 0, 0.86, (x) => x) + mordidas * 0.025);
  const sq = amassa(aL, [HIT], 0.3, 0.5);
  const R = 132 * sp;
  // câmera
  const camA: Cam = { z: 1.32, x: 600, y: 420, rot: -6 }, camB: Cam = { z: 1.3, x: XS, y: 700, rot: -1.5 }, camC: Cam = { z: 1.58, x: 880, y: 712, rot: 0 };
  const cam = a < HIT ? camEntre(a, 0, HIT, camA, camB, (k) => suave(k) * 0.7 + k * 0.3) : camEntre(a, HIT, CORTE, camB, camC, (k) => k);
  const tr = tremor(a, [HIT], 30, 0.6), tr2 = tremor(a, GOTAS.map((g) => g.tb), 7, 0.25);
  const tela = (p: Pt): Pt => [(p[0] - (cam.x ?? 960)) * (cam.z ?? 1) + 960, (p[1] - (cam.y ?? 540)) * (cam.z ?? 1) + 540];

  const gotas = GOTAS.map((g, i) => {
    if (aL < g.t0 - 0.05) return null;
    const u: Pt = [Math.cos((g.ang * Math.PI) / 180), Math.sin((g.ang * Math.PI) / 180)];
    const alvo: Pt = [px + u[0] * (R - 14), py + u[1] * (R - 14)];
    const thFinal = (Math.atan2(u[0], -u[1]) * 180) / Math.PI;
    let gx: number, gy: number, grot: number, gs: [number, number] = [1, 1];
    if (aL < g.tb) {
      const [x, y] = arco(aL, g.t0, g.tb, [g.x0, surf(g.x0) + 50], alvo, 190, (q) => saida(q));
      gx = x; gy = y; grot = lerp(0, thFinal, suave(c01((aL - g.t0) / (g.tb - g.t0)))) + Math.sin(aL * 18) * 6;
      gs = [0.92, 1.1];
    } else {
      const s = aL - g.tb;
      gx = alvo[0]; gy = alvo[1];
      grot = thFinal + 9 * Math.sin(s * 22) * Math.exp(-4 * s) + 4 * Math.sin(aL * 7 + i);
      gs = amassa(aL, [g.tb], 0.28, 0.35);
    }
    const mordeu = aL >= g.tb;
    const masca = mordeu ? 0.15 + 0.3 * Math.abs(Math.sin((aL - g.tb) * 13 + i)) : aL > g.tb - 0.12 ? 0.95 : 0.55;
    return (
      <g key={i}>
        <Em x={gx} y={gy} rot={grot} s={0.72}>
          <g transform={`scale(${gs[0]} ${gs[1]})`}>
            <Gota a={aL} seed={g.seed} sombra={false} vira={g.vira} expr={mordeu ? "feliz" : "ri"} pisca={mordeu ? (Math.sin(aL * 3 + i) > 0.2 ? 1 : piscar(aL, 20 + i)) : 0} boca={masca}
              maoE={mordeu ? [-58, -14] : [-70, -80]} maoD={mordeu ? [58, -14] : [70, -80]} ponta={mordeu ? 0 : -25} />
          </g>
        </Em>
        <Estrela a={aL} t={g.tb} x={alvo[0]} y={alvo[1]} r={70} quadros={2} seed={g.seed} />
        <Faiscas a={aL} t={g.tb} x={alvo[0]} y={alvo[1]} n={12} tam={0.75} cor={CP.ferrugemB} ang={g.ang} abre={120} seed={g.seed + 4} />
      </g>
    );
  });

  const respingosLente = aL >= HIT && aL < HIT + 0.7 ? [0, 1, 2, 3, 4].map((i) => {
    const s = (aL - HIT) / 0.7;
    const [sx, sy] = tela([XS, EST.lago - 40]);
    const ang = (-150 + i * 30) * Math.PI / 180 + (i % 2 ? 0.15 : -0.1);
    const d = 120 + 1300 * entrada(s) * (0.8 + 0.1 * i);
    const r = (18 + i * 5) * (1 + 3.5 * entrada(s));
    return (
      <g key={i} transform={`translate(${sx + Math.cos(ang) * d} ${sy + Math.sin(ang) * d * 0.8}) rotate(${(ang * 180) / Math.PI})`}>
        <ellipse rx={r * 1.5} ry={r * 1.05} fill={C.acidoBrilho} opacity={0.55} filter="url(#glowP)" />
        <ellipse rx={r * 1.35} ry={r * 0.85} fill={C.acido} stroke={C.linha} strokeWidth={4 + r * 0.06} />
        <ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.4} ry={r * 0.2} fill="#fff" opacity={0.85} />
      </g>
    );
  }) : null;

  const noLago = (
    <g>
      {aL < HIT && <Rastro a={aL} pos={posQueda} n={6} larg={150} cor={C.borrachaS} min={30} />}
      <Bolhas a={aL} x={XS} y={EST.lago} larg={560} n={11} modo="superficie" t={HIT + 0.12} tam={1.25} vel={1.4} />
      <Submerso surf={surf} x0={px - 420} x1={px + 420} op={0.3}>
        <Em x={px} y={py} s={sp} rot={rot}>
          <g transform={`scale(${sq[0]} ${sq[1]})`}><Pneu derrete={derrete} gira={gira} a={aL} /></g>
        </Em>
      </Submerso>
      {aL > HIT && <LinhaDagua a={aL} x={px} y={surf(px)} rx={R * 1.02} seed={1} op={c01((aL - HIT - 0.3) / 0.3)} />}
      {aL > HIT + 0.12 && <VaporMetal a={aL} x={px} y={py - R * 0.6} int={ir(aL, HIT + 0.15, HIT + 0.8, 0, 1)} tam={1.15} t={HIT + 0.1} />}
      {gotas}
      {GOTAS.map((g, i) => <Respingo key={i} a={aL} t={g.t0} x={g.x0} y={EST.lago + 6} tam={0.38} seed={i + 7} n={8} jato={false} />)}
      <Respingo a={aL} t={HIT} x={XS} y={EST.lago + 8} tam={1.5} seed={3} n={22} />
      <Estrela a={a} t={HIT} x={XS} y={EST.lago - 50} r={340} quadros={4} />
    </g>
  );
  // Bucho na plataforma, assistindo de longe, maroto, já com o frasco
  const naPlataforma = (
    <Em x={1420} y={EST.plataforma.y} s={1}>
      <g transform={`scale(1 ${respira(a, 2)})`}>
        <Bucho a={a} expr="maroto" olhar={[-0.9, 0.5]} vira={-0.25} pisca={piscar(a, 7)} maoE={[-120, -96]} fechaE={1} maoD={[120, -150]} fechaD={0.9}
          objD={<g transform="rotate(-10) translate(0 46) scale(0.5)"><Frasco a={a} vapor={0.6} seed={9} /></g>} />
      </g>
    </Em>
  );
  return (
    <g>
      <g transform={`translate(${tr[0] + tr2[0]} ${tr[1] + tr2[1]})`}>
        <Estomago a={aL} cam={cam} agitacao={AG} splash={splash} abre={1 - ir(a, 0.1, 0.75, 0, 1)} noLago={noLago} naPlataforma={naPlataforma} />
        {aL < HIT && <LinhasVelocidade a={a} tipo="paralelas" x={900} y={520} ang={58} larg={1500} alt={1300} n={20} cor="#ffe3ea" op={0.5} de={-1} ate={HIT} vel={3200} esp={0.8} />}
        {respingosLente}
      </g>
      <Flash a={a} t={HIT} quadros={2} op={0.55} cor="#f4ffd2" />
    </g>
  );
};

/* ================================================================== B · PARAFUSO */
const LASCAS: [number, number, number][] = [[640, 0.8, 1], [1080, 1.1, 2], [780, 0.7, 3], [1150, 0.9, 4], [560, 1.0, 5]];

const PlanoParafuso: React.FC<{ a: number }> = ({ a }) => {
  const surf = (x: number) => ondaEm(x, a, EST.lago, 0.35, []);
  const z = lerp(CLOSE_METAL.z, CLOSE_METAL.z + 0.22, c01((a - CORTE) / (T_BUCHO - CORTE))) + 0.06 * c01(mola(a, T_DELE, 12, 6));
  const cam: Cam = { z, x: XS + 2 * (a - CORTE), y: EST.lago - (CLOSE_METAL.lagoTela - 540) / CLOSE_METAL.z, rot: 0 };
  const xP = XS + (CLOSE_METAL.objetoTela[0] - 960) / CLOSE_METAL.z + 5 * Math.sin(a * 0.9);
  // parafuso: boia inclinado, sobe (antecipação) e afunda em "sobrou…dele"
  const sobe = -14 * Math.sin(Math.PI * c01((a - (T_SOBROU - 0.15)) / 0.3));
  const afunda = 210 * entrada(c01((a - (T_SOBROU + 0.12)) / (T_DELE - T_SOBROU - 0.18)));
  const yP = surf(xP) - 20 + 5 * Math.sin(a * 2.4) + sobe + afunda;
  const rotP = lerp(24 + 6 * Math.sin(a * 1.4), -6, suave(c01((a - T_SOBROU) / 0.4)));
  const derrete = ir(a, CORTE, T_DELE, 0.55, 0.85);
  // Glóbi entra nadando pela esquerda, vê, segura a cabeça
  const xG = lerp(CLOSE_METAL.z > 0 ? XS - 560 : 0, XS + (CLOSE_METAL.globiTela - 960) / CLOSE_METAL.z, mola(a, CORTE + 0.02, 7.5, 5.2));
  const nada = a < CORTE + 0.5;
  const ve = CORTE + 0.55, choque = CORTE + 0.7;
  const kCab = acao(a, choque, 0, 1, { prep: 0.12, dur: 0.1, recuo: 0.2, sobra: 0.15, assenta: 0.35 });
  const remo = Math.sin(a * 16);
  const maoE: Pt = nada ? [-140 + remo * 18, -110 + remo * 22] : [lerp(-128, -92, kCab), lerp(-120, -262, kCab)];
  const maoD: Pt = nada ? [140 - remo * 18, -110 - remo * 22] : [lerp(128, 92, kCab), lerp(-120, -262, kCab)];
  const susto = a >= T_DELE && a < T_DELE + 0.35;
  const exprG = a < ve ? "feliz" : susto ? "panico" : a < choque ? "surpresa" : "medo";
  const sqG = amassa(a, [T_DELE, CORTE + 0.32], 0.16, 0.35);
  const olharG: Pt = a < ve ? [0, 0] : a < T_SOBROU ? [1, 0.25] : [0.9, 0.7];
  const g = {
    expr: exprG as "feliz", olhar: olharG, pisca: a < ve ? piscar(a, 3) : 0, boca: tagarela(a, CORTE, 4.845 + 0.5) * (susto ? 0.6 : 1),
    oculos: (a < choque ? "olhos" : "testa") as "olhos" | "testa", maoE, maoD, fechaE: nada ? 0.3 : 0.2, fechaD: nada ? 0.3 : 0.2, vira: a < ve ? 0.35 : 0.15,
    incl: (a < ve ? 6 : -7 * kCab) + balanco(a, [choque, T_DELE], 5, 2.2), lenco: 14 * Math.sin(a * 3.2) + balanco(a, [choque], 18, 2),
  };
  const yG = surf(xG) + 4 * Math.sin(a * 2.2 + 1);
  const rotG = (surf(xG + 60) - surf(xG - 60)) * 0.3 + (nada ? 4 * Math.sin(a * 8) : 0);
  const tr = tremor(a, [T_DELE], 8, 0.3);
  const noLago = (
    <g>
      {LASCAS.map(([x, s, i]) => {
        const lx = x + 10 * Math.sin(a * 0.7 + i), ly = surf(lx) + 2;
        return <g key={i} transform={`translate(${lx} ${ly}) rotate(${i * 47 + a * 20 * (i % 2 ? 1 : -1)}) scale(${s})`}><path d="M-13 -7 L11 -11 L15 5 L-5 11 Z" fill={CP.ferrugem} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" /><path d="M-8 -4 L6 -6" stroke={CP.ferrugemB} strokeWidth={3} strokeLinecap="round" /></g>;
      })}
      <VaporMetal a={a} x={xP} y={surf(xP) - 10} int={0.55 * (1 - c01((a - T_DELE) / 0.3))} tam={0.62} seed={13} ate={T_DELE - 0.2} />
      <Bolhas a={a} x={xP} y={EST.lago + 170} larg={60} alt={160} n={7} t={T_SOBROU + 0.1} ate={T_DELE} tam={0.7} vel={2.2} />
      <Submerso surf={surf} x0={xP - 160} x1={xP + 160} op={0.28}>
        <Em x={xP} y={yP} rot={rotP} s={1.05}><Parafuso derrete={derrete} a={a} /></Em>
      </Submerso>
      {afunda < 60 && <LinhaDagua a={a} x={xP} y={surf(xP)} rx={48} seed={2} op={1 - afunda / 60} />}
      <Blop a={a} t={T_DELE} x={xP} y={EST.lago} tam={1.15} />
      <Submerso surf={surf} x0={xG - 260} x1={xG + 260} op={0.3}>
        <GlobiBoia x={xG} yAgua={yG} s={0.75} rot={rotG} sq={sqG} g={g} />
      </Submerso>
      <LinhaDagua a={a} x={xG} y={yG} rx={118} seed={3} />
      {a > choque && a < choque + 0.5 && <Risco d={`M${xG + 70} ${yG - 250} L${xG + 92} ${yG - 278} M${xG + 92} ${yG - 230} L${xG + 124} ${yG - 246} M${xG + 40} ${yG - 268} L${xG + 46} ${yG - 300}`} sw={6} op={1 - (a - choque) / 0.5} />}
      {a > choque + 0.2 && <Suor x={xG - 66} y={yG - 120 + 24 * c01((a - choque - 0.2) / 0.8)} s={1.1} rot={-20} />}
    </g>
  );
  return (
    <g transform={`translate(${tr[0]} ${tr[1]})`}>
      <Estomago a={a} cam={cam} agitacao={0.35} noLago={noLago} />
    </g>
  );
};

/* ================================================================== C · BUCHO ASSOPRA O FRASCO */
const PlanoBucho: React.FC<{ a: number }> = ({ a }) => {
  const s = a - T_BUCHO;
  const cam = camEntre(a, T_BUCHO, T_BUCHO + 1.2, { z: 1.95, x: 1395, y: 462 }, { z: 2.12, x: 1405, y: 452 }, (k) => k);
  const BX = 1400, BY = EST.plataforma.y;
  const sopra0 = T_BUCHO + 0.14, sopra1 = T_BUCHO + 0.46, gira0 = T_BUCHO + 0.6;
  const sopra = a >= sopra0 && a < sopra1;
  const ergue = acao(a, T_BUCHO + 0.02, 0, 1, { prep: 0.001, dur: 0.12, sobra: 0.1, assenta: 0.3 });
  const giro = a > gira0 ? 360 * suave(c01((a - gira0) / 0.32)) : 0;
  const maoD: Pt = [lerp(110, 50, ergue), lerp(-100, -116, ergue)];
  const angF = -30 + giro;
  // boca do frasco em coordenadas do mundo (para o vapor)
  const rF = (angF * Math.PI) / 180, topoL: Pt = [maoD[0] - Math.sin(rF) * -64 * 0 + Math.sin(rF) * 64, maoD[1] - Math.cos(rF) * 64];
  const topo: Pt = [BX + topoL[0], BY + topoL[1]];
  const bochecha = sopra ? Math.sin(Math.PI * c01((a - sopra0) / (sopra1 - sopra0))) : 0;
  const pose = (
    <Bucho a={a} expr={a < sopra0 ? "feliz" : "maroto"} olhar={a < sopra0 ? [0.4, 0.5] : sopra ? [0.5, 0.6] : [0, 0]} vira={0.25} pisca={sopra ? 0.9 : piscar(a, 11)}
      boca={sopra ? 0.16 : 0} incl={-3 + 2 * Math.sin(a * 2)} maoE={[-140, -96]} fechaE={1} maoD={maoD} fechaD={0.85} lanterna={0}
      s={[1 + 0.02 * bochecha, respira(a, 4) - 0.02 * bochecha]}
      objD={<g transform={`rotate(${angF}) translate(0 46) scale(0.5)`}><Frasco a={a} vapor={0} seed={9} /></g>} />
  );
  const naPlataforma = (
    <g>
      <Em x={BX} y={BY}>{pose}</Em>
      <VaporMetal a={a} x={topo[0]} y={topo[1] - 4} int={1} tam={0.42} seed={21} vento={sopra ? 1.6 : 0.12} />
      {sopra && [0, 1, 2].map((i) => {
        const q = c01((a - sopra0 - i * 0.05) / 0.25), x0 = BX + 2, y0 = BY - 138 + i * 9;
        return <Risco key={i} d={`M${x0 + 18 + q * 40} ${y0} L${x0 + 50 + q * 70} ${y0 - 6 + i * 3}`} sw={4} op={1 - q} cor={C.acidoS} />;
      })}
      {a > gira0 + 0.3 && <Brilhinho a={a} t={gira0 + 0.3} x={BX - 30} y={BY - 300} tam={0.8} raio={60} n={4} />}
    </g>
  );
  void s;
  return <Estomago a={a} cam={cam} agitacao={0.35} naPlataforma={naPlataforma} />;
};

/* ================================================================== CENA */
export const Cena1: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.max(0, Math.min(aG, 6.3));
  return (
    <g>
      {a < CORTE ? <PlanoPneu a={a} /> : a < T_BUCHO ? <PlanoParafuso a={a} /> : <PlanoBucho a={a} />}
      <TituloImpacto a={a} t={-0.08} sai={CORTE - 0.12} texto={"DERRETE\nATÉ PNEU"} destaque="PNEU" y={168} tam={118} rot={-3} />
      <TituloImpacto a={a} t={3.12} sai={5.85} texto={"POR QUE NÃO\nTE DERRETE?"} destaque="TE" cor={C.verm} y={168} tam={112} rot={3} />
    </g>
  );
};
