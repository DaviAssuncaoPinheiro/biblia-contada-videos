// Planos do ep. 18 — PARTE 1 (0 → I1a): gancho H1, J1, H1b, H2, H3, H4.
// Quadro 0: Ovelha de terno GRANDE batendo na porta dourada, céu claro, "IGREJA TE SALVA?" em cima; "Não." carimba.
// Jesus aparece na fresta, diz "Eu nunca conheci vocês" (close frio) e a porta fecha na cara dela (golpe do gancho).
// Depois: currículo com 3 vistos → ESQUECE; 4 cartões virados; banco da igreja; o 4º cartão mostra a CHAVE, que voa para o HUD.
// Todos os instantes vêm das palavras da narração (w/wf); nada de segundo solto.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, Etiqueta } from "../../estilo/tintaPapel";
import { amassa, arco, balanco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { Brilhos, Cam3, camEntre, Em, Impacto, ir, mola, Notas, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, H, Plano, Ps, pulso, push, T, w, wf } from "./comum";
import { Chave, OURO, PortaDourada } from "./porta";
import { KEY_HUD, KEY_HUD_T } from "./hud";
import {
  BancoAssento18, BancoEncosto18, CalendarioDom18, CarimboBate, Cartao18, CeuPorta18, Curriculo18, IgrejaFundo18, MesaFundo18, OT, PoeiraCai, pula, TituloGancho,
} from "./elenco1";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
/** camada SVG da cena (o filtro de tinta v2 vai em cada grupo desenhado) */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** câmera: empurra devagar até o golpe t, soco curto, depois continua empurrando devagar até `fim` */
const camGolpe = (t: number, fim: number, c0: Cam3, c1: Cam3, c2: Cam3, c3: Cam3, de = 0) => (a: number): Cam3 =>
  a < t - 0.04 ? camEntre(a, de, t, c0, c1) : a < t + 0.16 ? camEntre(a, t - 0.04, t + 0.16, camEntre(t - 0.04, de, t, c0, c1), c2, Easing.out(Easing.cubic)) : camEntre(a, t + 0.16, fim, c2, c3);

// ================================================================== âncoras
const M = {
  salva: w("H1", "salva?"), nao: w("H1", "Não."), jesus: w("H1", "Jesus"), disse: w("H1", "disse"), muita: w("H1", "muita"),
  chama: w("H1", "chama"), senhor: w("H1", "Senhor"), vai: w("H1", "vai"), ouvir: w("H1", "ouvir"), fimIsso: wf("H1", "isso:"),
  eu: w("J1", "Eu"), nunca: w("J1", "nunca"), conheci: w("J1", "conheci"), voces: w("J1", "vocês."), fimJ1: wf("J1", "vocês."),
  ta: w("H1b", "Tá"), escrito: w("H1b", "escrito:"), mateus: w("H1b", "Mateus"), sete: w("H1b", "sete,"), tres: w("H1b", "três."),
  voce: w("H2", "Você"), imagina: w("H2", "imagina"), tudo: w("H2", "tudo"), igreja: w("H2", "igreja,"), ta2: w("H2", "tá"), garantido: w("H2", "garantido."), esquece: w("H2", "Esquece."),
  quatro: w("H3", "quatro"), garantia: w("H3", "garantia"), naoSao: w("H3", "não"), primeira: w("H3", "primeira"), domingo: w("H3", "domingo"), passado: w("H3", "passado."),
  quarta: w("H4", "quarta"), palavra: w("H4", "palavra"), e4: w("H4", "E", 2), chave: w("H4", "chave"), daquela: w("H4", "daquela"), porta: w("H4", "porta."),
};
/** as 3 batidas na porta (a 1ª nos quadros 2–4) */
const K = [0.1, 0.42, 0.74];
/** a porta fecha (golpe mais forte do gancho): no fim do "vocês." */
const SLAM = M.fimJ1;
const DESCE = SLAM + 0.75, SENTA = DESCE + 0.62; // reação segurada 0,75 s, depois escorrega até o chão
/** H2: ficha entra, carimbo, amassa e voa */
const F0 = M.voce, F1 = M.voce + 0.5, E = M.esquece, AM0 = E + 0.2, AM1 = E + 0.45, V0 = E + 0.47, V1 = E + 0.97;
/** H3: os 4 cartões pousam em cascata */
const CX = [450, 790, 1130, 1470], CY = 790 - 195;
const POUSO = CX.map((_, i) => M.quatro + 0.12 + i * 0.15);
/** H3: calendário cai no banco */
const CAL0 = M.domingo + 0.02, CAL1 = M.domingo + 0.34;
/** H4: o 4º cartão vira; a chave voa para o HUD */
const VIRA0 = M.quarta, VIRA1 = M.quarta + 0.36, VOO0 = M.porta, VOO1 = KEY_HUD_T;

// ================================================================== cenas
// porta dourada do gancho, ESPELHADA (dobradiça à direita): a fresta abre do lado da ovelha e Jesus fica entre a folha e ela
const PX = 1240, PY = 1010, PS = 1.05;
/** x na tela de um x local da porta (espelhada) */
const pxL = (xl: number) => PX - PS * xl;

/** porta + céu + (Jesus no vão) + ovelha. Base de P1–P3 e P5–P6. */
const cenaPorta = (a: number, o: { abre: number; luz: number; treme: number; jes?: { expr: "triste" | "firme" | "calmo"; olho: Pt; mao?: Pt }; ov: React.ReactNode; frio?: number; frente?: React.ReactNode; sobrePorta?: React.ReactNode }) => (
  <V>
    <CeuPorta18 id="cp1" a={a} frio={o.frio ?? 0} />
    <g transform={`translate(${PX} ${PY}) scale(${-PS} ${PS})`} filter="url(#t2)">
      <PortaDourada id="pd1" abre={o.abre} luz={o.luz} treme={o.treme}
        dentro={o.abre > 0.005 && o.jes ? <Ps id="jp1" a={a} k={2} x={170} y={0} s={1.45} {...JESUS2} expr={o.jes.expr} olho={o.jes.olho} maoD={o.jes.mao} /> : null} />
    </g>
    {o.sobrePorta}
    <g filter="url(#t2)">{o.ov}</g>
    {o.frente}
  </V>
);

// ---- H1 (P1–P3): a ovelha de terno do lado esquerdo da porta
const OVX = 700, OVY = 1002, OVS = 2.3;
const ovelhaGancho = (a: number) => {
  const aL = congela(a, [M.nao], 5);
  const kn = K.reduce((m, h) => Math.max(m, aL < h - 0.09 ? 0 : aL < h ? Easing.in(Easing.quad)((aL - (h - 0.09)) / 0.09) : aL < h + 0.16 ? 1 - Easing.out(Easing.quad)((aL - h) / 0.16) : 0), 0);
  // depois de bater, baixa o punho (mão na cintura, confiante); em "Jesus disse" a mão desce de vez; em "chama ele de Senhor" aponta pra si (crachá)
  const baixa = ir(aL, 1.05, 1.45, 0, 1);
  let mD: Pt = [lerp(104 + 46 * kn, 84, baixa), lerp(-168 + 6 * kn, -84, baixa)];
  const aponta = a < M.chama - 0.2 ? 0 : a < M.ouvir - 0.1 ? ir(a, M.chama - 0.2, M.chama + 0.05, 0, 1, Easing.out(Easing.back(2))) : ir(a, M.ouvir - 0.1, M.ouvir + 0.25, 1, 0);
  const tap = 7 * (pulso(a, [M.chama + 0.05, M.senhor - 0.02], 9) > 0.05 ? Math.abs(Math.sin((a - M.chama) * 16)) * Math.min(1, pulso(a, [M.chama + 0.05, M.senhor - 0.02], 6)) : 0);
  mD = [lerp(mD[0], 50, aponta), lerp(mD[1], -84 - tap, aponta)];
  // olhos → cabeça: olha a porta; no "Não" os olhos sobem pro título; quando a porta abre, olham a fresta
  const olho: Pt = a < M.nao - 0.02 ? [16, -6] : a < M.jesus - 0.05 ? [-8, -18] : a < M.chama - 0.08 ? [22, -10] : a < M.ouvir - 0.06 ? [6, -4] : [24, -12];
  const expr = a < M.nao - 0.1 ? "feliz" : a < M.jesus - 0.08 ? "surpresa" : a < M.muita - 0.1 ? "surpresa" : a < M.chama - 0.08 ? "feliz" : a < M.ouvir - 0.08 ? "ri" : "doce";
  const orelha = a < M.jesus ? ir(aL, M.nao + 0.12, M.nao + 0.42, 0, 0.9, Easing.out(Easing.back(2.2))) : ir(a, M.jesus + 0.1, M.jesus + 0.55, 0.9, 0.1);
  const [sx, sy] = amassa(aL, [M.nao], 0.1, 0.35);
  const orgulho = a > M.senhor - 0.08 && a < M.ouvir - 0.1 ? ir(a, M.senhor - 0.08, M.senhor + 0.15, 0, 1) : 0;
  const resp = 1 + 0.012 * Math.sin(a * 3.4);
  return (
    <>
      <OT id="ot1" a={a} x={OVX} y={OVY} s={OVS} ss={[sx, sy * resp]} rot={a > M.muita ? ir(a, M.muita, M.muita + 0.4, 0, 2.5) : 0}
        expr={expr} biblia olho={olho} maoD={mD} orelha={orelha} reacao={a > M.nao && a < M.nao + 0.55}
        fecha={aL > M.nao + 0.2 && aL < M.nao + 0.33 ? true : undefined} incl={-7 * orgulho} />
      {a > M.senhor - 0.05 && a < M.senhor + 0.9 && <Brilhos a={a} pts={[[OVX + 34 * OVS, OVY - 128 * OVS, 14], [OVX + 52 * OVS, OVY - 96 * OVS, 10], [OVX + 8 * OVS, OVY - 92 * OVS, 8]]} />}
    </>
  );
};
const portaH1 = (a: number) => {
  const abre = ir(a, M.jesus - 0.02, M.jesus + 0.42, 0, 0.45, Easing.out(Easing.back(1.6)));
  const treme = 8 * Math.min(1.2, pulso(a, K, 14)) * Math.sin(a * 95) + (a > M.jesus - 0.2 && a < M.jesus ? 3 * Math.sin(a * 120) : 0);
  return cenaPorta(a, {
    abre, luz: ir(a, M.jesus, M.jesus + 0.5, 0, 0.85), treme,
    jes: { expr: "triste", olho: [22, 6] },
    ov: ovelhaGancho(a),
    frente: <>{K.map((h) => <Impacto key={h} a={a} de={h} x={OVX + 152 * OVS} y={OVY - 160 * OVS} r={38} n={7} />)}</>,
  });
};

// ---- J1 (P4): close no rosto de Jesus pela fresta, frio, quase monocromático
const cenaJesus = (a: number) => {
  const fala = a >= M.eu - 0.06;
  const b = boca(a, "J1");
  const pensa = a > M.eu - 0.34 && a < M.eu - 0.2; // piscada lenta antes de falar (pensamento antes da ação)
  return (
    <V>
      <defs>
        <radialGradient id="vin18" cx="60%" cy="44%" r="68%">
          <stop offset="0.5" stopColor="#34405e" stopOpacity={0} />
          <stop offset="1" stopColor="#34405e" stopOpacity={0.5} />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#e3e6ea" />
      <ellipse cx={1180} cy={460} rx={560} ry={520} fill="#fbfaf6" opacity={0.95} filter="url(#nev2)" />
      {/* batente de pedra à direita */}
      <g filter="url(#t2)">
        <path d="M1690 -100 L2100 -100 L2100 1200 L1690 1200 Z" fill="#d9d5cc" stroke="#3b2416" strokeWidth={6} />
        <path d="M1690 250 L1790 250 M1690 700 L1790 700" stroke="#3b2416" strokeWidth={3} opacity={0.35} />
      </g>
      {/* folha da porta (esquerda), na sombra */}
      <g filter="url(#t2)">
        <path d="M-200 -100 L780 -100 L780 1200 L-200 1200 Z" fill="#c4b38a" stroke="#3b2416" strokeWidth={6} />
        <path d="M-120 60 L660 60 L660 1200 L-120 1200 Z" fill="#b3a27a" stroke="#3b2416" strokeWidth={5} />
        <path d="M740 -100 L780 -100 L780 1200 L740 1200 Z" fill="#9a8b67" />
        <g transform="translate(700 560)"><circle r={30} fill="#9a8b67" stroke="#3b2416" strokeWidth={5} /><circle r={10} fill="#e8e1cf" /></g>
      </g>
      <g filter="url(#t2)">
        <Ps id="jc1" a={a} k={5} x={1190} y={1530} s={3.8} esp {...JESUS2} expr="triste"
          olho={[20, 4]} maoE={[-70, -120]} maoD={[70, -120]} {...(pensa ? { piscar: true } : {})}
          frente={fala && b > 0.3 ? <path transform={`translate(${0.54 * 14} -261)`} d={`M-8 1 C-8 ${-3 - 4 * b} 8 ${-3 - 4 * b} 8 1 C8 ${4 + 6 * b} -8 ${4 + 6 * b} -8 1 Z`} fill="#7a3327" stroke="#f6dcbc" strokeWidth={2.6} strokeLinejoin="round" /> : null} />
      </g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="url(#vin18)" />
    </V>
  );
};

// ---- J1 fim + H1b (P5–P6): ela se inclina na fresta; a porta fecha na cara dela; amassada, escorrega no batente até o chão
const OVX2 = 775, OVS2 = 2.1;
const cenaFecha = (a: number) => {
  const aL = congela(a, [SLAM], 5);
  const pre = a < SLAM;
  const abre = a < SLAM - 0.4 ? 0.45 : a < SLAM - 0.14 ? ir(a, SLAM - 0.4, SLAM - 0.14, 0.45, 0.55, Easing.out(Easing.quad)) : a < SLAM ? ir(a, SLAM - 0.14, SLAM, 0.55, 0, Easing.in(Easing.cubic)) : 0;
  const treme = pre ? 0 : 10 * Math.exp(-5 * (aL - SLAM)) * Math.sin(aL * 80);
  // e = quanto está amassada (1 no golpe, segura, alivia); desce = escorregando; depois sentada
  const e = pre ? 0 : aL < DESCE ? 1 - 0.25 * Math.min(1, Math.max(0, aL - SLAM - 0.15) / 0.6) : ir(aL, DESCE, SENTA, 0.75, 0);
  const vib = !pre && aL < SLAM + 0.4 ? Math.sin(aL * 70) * 0.035 * (1 - (aL - SLAM) / 0.4) : 0;
  const sentada = aL >= SENTA;
  const desce = ir(aL, DESCE, SENTA, 0, 1, Easing.in(Easing.quad));
  const [lx, ly] = amassa(aL, [SENTA], 0.16, 0.4);
  const suspiro = a > M.tres ? 0.05 * Math.exp(-2.5 * (a - M.tres)) * Math.sin(Math.min(Math.PI, (a - M.tres) * 3.5)) : 0;
  const sx = sentada ? lx : (1 - 0.24 * e + vib) * (1 + 0.1 * desce);
  const sy = sentada ? ly * (1 + 0.012 * Math.sin(a * 2.6)) - suspiro : (1 + 0.08 * e) * (1 - 0.2 * desce);
  const rot = pre ? 11 : sentada ? 3 : -13 * e + 8 * desce;
  const x = pre ? OVX2 : OVX2 - 60 * Math.min(1, e + desce);
  const expr = pre ? "doce" : sentada ? "triste" : aL < DESCE ? "surpresa" : "chora";
  const ov = (
    <OT id="ot5" a={a} k={4} x={x} y={1012 + (sentada ? 0 : 20 * desce)} s={OVS2} ss={[sx, sy]} rot={rot} sentada={sentada} biblia
      expr={expr} olho={pre ? [24, -6] : sentada ? [-4, 12] : [-6, 0]} vira={pre ? 0.8 : sentada ? -0.1 : 0.3}
      maoD={pre ? [118, -172] : sentada ? undefined : aL < DESCE ? [70, -176] : [96, -110]} orelha={pre ? 0.1 : aL < DESCE ? 0.4 : ir(aL, DESCE, SENTA, 0.6, 1)}
      reacao={!pre && aL < DESCE} lagrima={sentada ? ir(a, SENTA + 0.3, SENTA + 1.2, 0, 0.45) : 0}
      fecha={!pre && aL < SLAM + 0.14 ? true : undefined} />
  );
  const bate: Pt = [pxL(-230 + 460 * 1) + 8, 590]; // onde a borda da folha encontra o focinho
  return cenaPorta(a, {
    abre, luz: pre ? 0.85 : ir(a, SLAM, SLAM + 0.12, 0.35, 0), treme,
    jes: { expr: "triste", olho: [20, 8], mao: pre ? [70, -200] : undefined },
    frio: ir(a, SLAM, SLAM + 0.9, 0, 0.75),
    ov,
    sobrePorta: <g transform={`translate(${-treme} 0)`}><Carimbo texto="MT 7:23" de={Math.round(M.mateus * 30)} x={1262} y={448} /></g>,
    frente: (
      <>
        <PoeiraCai a={a} ts={[SLAM]} x0={940} x1={1520} y={160} n={14} dur={1.1} />
        <Poeira a={a} de={SLAM} x={PX} y={PY + 10} s={1.9} />
        <Poeira a={a} de={SENTA} x={x} y={1016} s={1.2} />
        <Impacto a={a} de={SLAM} x={bate[0]} y={bate[1]} r={120} n={10} />
        <QuadroImpacto a={a} t={SLAM} x={bate[0] + 30} y={bate[1]} r={230} />
      </>
    ),
  });
};

// ---- H2 (P7–P9): ficha/currículo com os 3 vistos → ESQUECE → amassa e voa
const FX = 1150, FY = 480;
const posFicha = (a: number): [number, number, number, number] => {
  const aL = congela(a, [E], 5);
  if (aL < F1) {
    const [x, y] = arco(a, F0, F1, [2300, -260], [FX, FY], 90, Easing.out(Easing.quad));
    return [x, y, ir(a, F0, F1, 280, 3, Easing.out(Easing.cubic)), ir(a, F0, F1, 0.45, 0.95, Easing.out(Easing.quad))];
  }
  if (aL < V0) return [FX, FY + 6 * Math.sin((aL - F1) * 2.2), 3 + 1.5 * Math.sin((aL - F1) * 1.7), 0.95];
  const [x, y] = arco(aL, V0, V1, [FX, FY + 6 * Math.sin((V0 - F1) * 2.2)], [2350, -300], 300, Easing.in(Easing.quad));
  return [x, y, 3 + (aL - V0) * 900, 0.95];
};
const cenaFicha = (a: number) => {
  const aL = congela(a, [E], 5);
  const [fx, fy, fr, fs] = posFicha(a);
  const [qx, qy] = amassa(a, [F1], 0.14, 0.4);
  const vis = [M.tudo, M.igreja, M.garantido].map((t) => c01((a - t) / 0.35));
  const kAm = ir(aL, AM0, AM1, 0, 1, Easing.out(Easing.quad));
  // ovelha: apresenta a ficha (mão aberta), ajeita a gravata no "tá garantido", leva o susto no "Esquece."
  const gravata = a > M.ta2 - 0.12 && a < E - 0.35;
  const susto = a > E - 0.1;
  const apresenta = ir(a, M.imagina - 0.15, M.imagina + 0.15, 0, 1, Easing.out(Easing.back(1.8)));
  const mD: Pt = susto ? [96, -168] : gravata ? [12 + 5 * Math.sin(a * 26), -124] : [lerp(84, 128, apresenta), lerp(-84, -158, apresenta)];
  const voando = aL > V0;
  const olho: Pt = susto ? (voando ? [22, -22] : [14, -10]) : gravata ? [0, 0] : [18, -10];
  const expr = susto ? "surpresa" : gravata ? "ri" : "feliz";
  const [sx, sy] = amassa(aL, [E], 0.14, 0.35);
  return (
    <V>
      <IgrejaFundo18 />
      <g filter="url(#t2)">
        <OT id="ot7" a={a} k={6} x={540} y={1008} s={2.15} ss={[sx, sy * (1 + 0.012 * Math.sin(a * 3.1))]} biblia expr={expr} olho={olho} maoD={mD}
          orelha={susto ? ir(aL, E + 0.08, E + 0.4, 0, 0.9, Easing.out(Easing.back(2))) : 0} reacao={susto && aL < E + 0.7} incl={gravata ? -6 : 0} />
      </g>
      {voando && <Rastro a={a} pos={(t) => { const p = posFicha(t); return [p[0], p[1]]; }} larg={70} cor="#e9dcbf" />}
      {a < V1 + 0.05 && (
        <g transform={`translate(${fx} ${fy}) rotate(${fr}) scale(${fs * qx} ${fs * qy})`} filter="url(#t2)">
          <Curriculo18 vistos={vis} amassa={kAm} carimbo={<CarimboBate texto="ESQUECE" a={a} t={E} x={0} y={60} rot={-12} s={0.62} />} />
        </g>
      )}
      <QuadroImpacto a={a} t={E} x={FX} y={FY + 60} r={300} />
      {a > F1 && a < F1 + 0.5 && <Poeira a={a} de={F1} x={FX} y={FY + 380} s={1} />}
    </V>
  );
};

// ---- H3/H4 (P10, P11, P13): 4 cartões virados na mesa
const cenaCartas = (a: number, o: { foco?: number; apaga?: number; vira4?: number; aro1?: number }) => {
  const vira4 = o.vira4 ?? 0;
  const chaveAng = balanco(a, [VIRA1, M.palavra], 16, 1.6, 2.4) + 3 * Math.sin(a * 1.6);
  const pul = pulso(a, [M.palavra], 5);
  const frente4 = (
    <g>
      <circle cx={64} cy={-150} r={9} fill="#8a8a8a" stroke="#3b2416" strokeWidth={3} />
      <g transform={`translate(66 -140) scale(${0.64 * (1 + 0.1 * pul)})`}><Chave ang={chaveAng} brilho={0.28 + 0.2 * pul} /></g>
    </g>
  );
  return (
    <V>
      <MesaFundo18 />
      <g filter="url(#t2)">
        {CX.map((x, i) => {
          const t = POUSO[i];
          if (a < t - 0.3) return null;
          const y = a < t ? ir(a, t - 0.3, t, -420, CY, Easing.in(Easing.quad)) : CY;
          const [sx, sy] = amassa(a, [t], 0.2, 0.34);
          const rot = [-4, 2, -2, 4][i] + balanco(a, [t, M.naoSao], 4, 2.4, 3);
          const pu = pulso(a, [M.naoSao], 5) + (i === 0 ? pulso(a, [M.primeira], 5) : 0);
          const hop = (i === 0 ? pula(a, M.primeira - 0.04, 46) : 0) + (i === 3 ? 44 * Math.sin(Math.PI * c01(vira4)) : 0);
          const apaga = o.foco !== undefined && o.foco !== i ? o.apaga ?? 0 : 0;
          return (
            <g key={i} transform={`translate(${x} ${y - hop}) rotate(${rot})`}>
              <g transform={`translate(0 195) scale(${sx} ${sy}) translate(0 -195)`}>
                <Cartao18 n={i + 1} pulso={pu} apaga={apaga} aro={i === 0 ? o.aro1 ?? 0 : 0}
                  vira={i === 3 ? vira4 : 0} frente={i === 3 ? frente4 : undefined} />
              </g>
            </g>
          );
        })}
      </g>
      {vira4 > 0.5 && a < VIRA1 + 0.8 && <Brilhos a={a} pts={[[1350, 420, 20], [1600, 480, 16], [1470, 330, 14]]} />}
    </V>
  );
};

// ---- H3 (P12): banco da igreja, domingo passado
const cenaBanco = (a: number) => {
  const pousou = a >= CAL1;
  const [cx, cy, ] = arco(a, CAL0, CAL1, [1290, -260], [1290, 800], 0, Easing.in(Easing.quad));
  const [csx, csy] = amassa(a, [CAL1], 0.22, 0.35);
  const crot = pousou ? 6 + balanco(a, [CAL1], 10, 2, 3) : ir(a, CAL0, CAL1, -30, 6);
  const olha = a > CAL1 + 0.05;
  return (
    <V>
      <IgrejaFundo18 />
      <g filter="url(#t2)">
        {/* fileira de trás (mais longe): o rebanho do culto */}
        <g transform="translate(960 690) scale(0.72)"><BancoEncosto18 w={2600} /></g>
        <Em x={330} y={690} s={1.4}><Ovelha2 id="bv1" sentada expr="ri" vira={0.3} piscar={false} /></Em>
        <Em x={640} y={690} s={1.4}><Ovelha2 id="bv2" sentada expr="doce" vira={0.2} /></Em>
        <Em x={1330} y={690} s={1.4}><Ovelha2 id="bv3" sentada expr="ri" vira={-0.2} /></Em>
        <Em x={1640} y={690} s={1.4}><Ovelha2 id="bv4" sentada expr="doce" vira={-0.3} /></Em>
        <g transform="translate(960 880)"><BancoEncosto18 w={1900} /></g>
        <OT id="ot12" a={a} k={7} x={900} y={880} s={2.15} sentada biblia ss={[1, 1 + 0.015 * Math.sin(a * 3)]}
          expr={olha ? "surpresa" : "ri"} olho={olha ? [22, 12] : [0, -4]} incl={olha ? 0 : 5 * Math.sin(a * 3.2)} orelha={0.1} />
        <g transform="translate(960 880)"><BancoAssento18 w={1900} /></g>
      </g>
      {!olha && <Notas a={a} x={1010} y={300} />}
      {a > CAL0 && (
        <g transform={`translate(${cx} ${cy}) rotate(${crot})`} filter="url(#t2)">
          <g transform={`translate(0 130) scale(${csx} ${csy}) translate(0 -130)`}><CalendarioDom18 /></g>
        </g>
      )}
      <Poeira a={a} de={CAL1} x={1290} y={930} s={1} />
    </V>
  );
};

// ---- H4 (P14): a porta ao fundo, fechadura acesa; a chave (no hud) voa até o canto
const cenaPortaFundo = (a: number) => {
  const fech = ir(a, M.daquela - 0.05, M.daquela + 0.3, 0, 1) * (0.85 + 0.15 * Math.sin(a * 8));
  return (
    <V>
      <CeuPorta18 id="cp14" a={a} />
      <g transform="translate(1330 985) scale(-0.66 0.66)" filter="url(#t2)"><PortaDourada id="pd14" luz={0.15} fechadura={fech} /></g>
      {a > M.daquela && <Brilhos a={a} pts={[[1196, 760, 16], [1262, 812, 12], [1214, 860, 10]]} />}
    </V>
  );
};
/** posição da chave na tela (P14): parada grande à esquerda → voa em arco até o HUD em KEY_HUD_T */
const K0: Pt = [600, 330];
const S0 = 0.9;
const angParada = (a: number) => balanco(a, [M.e4 - 0.08, M.chave], 10, 1.4, 2.2) + 4 * Math.sin(a * 1.7) + ir(a, M.daquela, M.daquela + 0.35, 0, -26, Easing.out(Easing.back(1.5)));
const angHud = (a: number) => 3 * Math.sin(a * 1.6); // igual ao index.tsx no instante da chegada (balanco = 0 em KEY_HUD_T)
const chaveTela = (a: number): { x: number; y: number; s: number; ang: number; br: number; gira: number } => {
  if (a < VOO0) {
    const ent = Math.min(1, mola(a, M.e4 - 0.08, { damping: 12, stiffness: 200 }));
    return { x: K0[0], y: K0[1] + 8 * Math.sin(a * 2.4), s: S0 * ent * (1 + 0.08 * pulso(a, [M.chave], 6)), ang: angParada(a), br: 0.3 + 0.25 * pulso(a, [M.chave], 5), gira: 0 };
  }
  const p = Easing.inOut(Easing.cubic)(c01((a - VOO0) / (VOO1 - VOO0)));
  const [x, y] = arco(a, VOO0, VOO1, [K0[0], K0[1] + 8 * Math.sin(VOO0 * 2.4)], [KEY_HUD.x, KEY_HUD.y], 70, Easing.inOut(Easing.cubic));
  return { x, y, s: lerp(S0, KEY_HUD.s, p), ang: lerp(angParada(VOO0), angHud(VOO1), p), br: lerp(0.3, 0.25 + 0.15 * Math.sin(VOO1 * 3), p), gira: -360 * p };
};
const hudChave = (a: number) => {
  if (a >= VOO1 || a < M.e4 - 0.08) return null;
  const c = chaveTela(a);
  return (
    <H>
      {a > VOO0 && <Rastro a={a} pos={(t) => { const k = chaveTela(Math.min(t, VOO1 - 0.001)); return [k.x, k.y + 100 * k.s]; }} larg={34} cor={OURO.c} min={40} />}
      <g transform={`translate(${c.x - 60 * c.s} ${c.y + 110 * c.s}) rotate(${c.gira}) translate(${60 * c.s} ${-110 * c.s}) scale(${c.s})`} filter="url(#t2)"><Chave ang={c.ang} brilho={c.br} /></g>
    </H>
  );
};

// ================================================================== PLANOS
export const PLANOS_1: Plano[] = [
  // 1 · quadro 0: ovelha GRANDE de terno batendo na porta dourada; "IGREJA TE SALVA?" em cima. "Não." = carimbo + hit-stop + tremor
  {
    de: 0,
    cam: camGolpe(M.nao, M.jesus, [1.0, 960, 540], [1.05, 930, 552], [1.1, 905, 560], [1.12, 900, 560]),
    cena: (a) => portaH1(a),
    tremor: (a) => somaT(tremor(a, K, 3, 0.18), tremor(a, [M.nao], 18, 0.45)),
    hud: (a) => {
      const p = Math.min(1, pulso(a, K, 12));
      const [tx, ty] = tremor(a, [M.nao], 10, 0.4);
      return (
        <H>
          <g transform={`translate(${585 + tx} ${126 + ty})`}><TituloGancho p={p} /></g>
          <QuadroImpacto a={a} t={M.nao} x={880} y={222} r={230} />
          <CarimboBate texto="NÃO" a={a} t={M.nao} x={880 + tx} y={225 + ty} rot={-10} s={0.88} />
        </H>
      );
    },
  },
  // 2 · "Jesus disse": a porta abre uma fresta com luz; Jesus no vão, sério, olhando a ovelha
  { de: M.jesus - 0.12, cam: push(1.1, 1.17, 1030, 560, 1090, 556), cena: (a) => portaH1(a) },
  // 3 · "que muita gente que chama ele de Senhor": ela sorri e aponta pro crachá (autoconfiança); Jesus triste na fresta
  { de: M.chama - 0.1, cam: push(1.32, 1.39, 820, 610, 846, 600), cena: (a) => portaH1(a) },
  // 4 · silêncio + J1 "Eu nunca conheci vocês." — close no rosto de Jesus, frio, quase monocromático
  {
    de: M.fimIsso - 0.06,
    cam: camGolpe(M.nunca, M.voces + 0.4, [1.0, 1060, 540], [1.04, 1090, 525], [1.1, 1130, 505], [1.14, 1140, 495], M.fimIsso - 0.06),
    cena: (a) => cenaJesus(a),
    filtro: () => "saturate(0.5) contrast(1.03)",
  },
  // 5 · a porta FECHA na cara da ovelha (antecipação, batida, poeira, quadro de impacto, tremor); ela fica amassada e escorrega
  {
    de: M.voces + 0.33,
    cam: camGolpe(SLAM, M.sete, [1.22, 1000, 600], [1.24, 990, 602], [1.32, 975, 612], [1.36, 955, 640], M.voces + 0.33),
    cena: (a) => cenaFecha(a),
    tremor: (a) => somaT(tremor(a, [SLAM], 24, 0.55), tremor(a, [SENTA], 6, 0.25)),
    filtro: (a) => `saturate(${ir(a, SLAM, SLAM + 0.9, 1, 0.6)})`,
  },
  // 6 · "sete, vinte e três": ela sentada no chão, encostada na porta, orelhas caídas; carimbo MT 7:23 na porta
  { de: M.sete - 0.1, cam: push(1.42, 1.52, 920, 720, 900, 735), cena: (a) => cenaFecha(a), filtro: () => "saturate(0.6)" },

  // 7 · H2 "Você imagina que, se faz tudo certo…": a ficha gigante entra girando; ela apresenta, confiante
  { de: T.H2 - 0.08, cam: push(1.0, 1.05, 960, 540, 985, 540), cena: (a) => cenaFicha(a), tremor: (a) => tremor(a, [F1], 5, 0.2) },
  // 8 · "…na igreja, tá garantido": close na ficha, vistos 2 e 3; ela ajeita a gravata
  { de: M.igreja - 0.2, cam: push(1.3, 1.37, 1000, 520, 1028, 512), cena: (a) => cenaFicha(a) },
  // 9 · "Esquece.": carimbo ESQUECE (hit-stop + tremor), a ficha amassa e voa em arco
  {
    de: E - 0.12,
    cam: camGolpe(E, T.H3, [1.04, 1000, 540], [1.05, 1010, 540], [1.1, 1060, 520], [1.06, 1100, 500], E - 0.12),
    cena: (a) => cenaFicha(a),
    tremor: (a) => tremor(a, [E], 18, 0.45),
  },

  // 10 · H3 "São quatro coisas que parecem garantia e não são": 4 cartões virados caem em cascata com "?" vermelho
  {
    de: T.H3 - 0.07, cam: push(1.1, 1.16, 960, 600, 960, 610),
    cena: (a) => cenaCartas(a, {}),
    tremor: (a) => tremor(a, POUSO, 3, 0.15),
    hud: () => <H>{_etiqueta("GARANTIA?", M.garantia - 0.05, 960, 150, 92, -3)}</H>,
  },
  // 11 · "E a primeira…": a câmera vai até o cartão 1, ele pula; os outros apagam
  {
    de: M.naoSao - 0.1,
    cam: (a) => camEntre(a, M.naoSao + 0.1, M.primeira + 0.2, [1.16, 960, 610], [1.6, 560, 590], Easing.inOut(Easing.cubic)),
    cena: (a) => cenaCartas(a, { foco: 0, apaga: ir(a, M.primeira - 0.2, M.primeira + 0.2, 0, 0.75), aro1: ir(a, M.primeira, M.primeira + 0.25, 0, 1) }),
  },
  // 12 · "…você fez domingo passado.": banco da igreja, a ovelha de terno cantando; calendário DOMINGO cai na frente
  { de: M.domingo - 0.12, cam: push(1.08, 1.14, 940, 560, 985, 560), cena: (a) => cenaBanco(a), tremor: (a) => tremor(a, [CAL1], 5, 0.2) },

  // 13 · H4 "A quarta é uma palavra só.": o 4º cartão vira e mostra a CHAVE com a etiqueta "1 PALAVRA", balançando
  {
    de: T.H4 - 0.08, cam: push(1.6, 1.8, 1400, 590, 1460, 570),
    cena: (a) => cenaCartas(a, { foco: 3, apaga: 0.6, vira4: ir(a, VIRA0, VIRA1, 0, 1, Easing.inOut(Easing.cubic)) }),
  },
  // 14 · "E é a chave daquela porta.": a porta ao fundo, fechadura brilhando; a chave voa em arco e pendura no HUD (KEY_HUD_T)
  { de: M.e4 - 0.08, cam: (a) => camEntre(a, M.e4 - 0.08, T.I1a, [1.0, 960, 540], [1.22, 1230, 690], Easing.inOut(Easing.quad)), cena: (a) => cenaPortaFundo(a), hud: (a) => hudChave(a) },
];

function _etiqueta(texto: string, t: number, x: number, y: number, tam: number, rot: number) {
  return <Etiqueta texto={texto} de={Math.round(t * 30)} x={x} y={y} tam={tam} rot={rot} cor="#b4452f" />;
}

export const APOIO_1: Ap[] = [
  { t: M.nao - 0.05, txt: "*NÃO.*" },
  { t: M.jesus - 0.1, txt: "O QUE *JESUS* DISSE" },
  { t: M.chama - 0.1, txt: "QUEM CHAMA DE *SENHOR*…" },
  { t: M.eu - 0.1, txt: "“*NUNCA* CONHECI VOCÊS”" },
  { t: M.ta - 0.1, txt: "TÁ ESCRITO: *MT 7:23*" },
  { t: T.H2 - 0.05, txt: "FAZ TUDO *CERTO*?" },
  { t: M.ta2 - 0.1, txt: "TÁ *GARANTIDO*?" },
  { t: E - 0.05, txt: "*ESQUECE.*" },
  { t: T.H3 - 0.05, txt: "4 COISAS QUE *PARECEM* GARANTIA" },
  { t: M.primeira - 0.1, txt: "A 1ª: *DOMINGO PASSADO*" },
  { t: T.H4 - 0.05, txt: "A 4ª: *UMA PALAVRA SÓ*" },
  { t: M.chave - 0.1, txt: "A *CHAVE* DAQUELA PORTA" },
];
export const ACENDE_1: number[] = [];

export const SFX_1: { t: number; sfx: string; forca?: number }[] = [
  { t: K[0], sfx: "porta_bate", forca: 0.45 },
  { t: K[1], sfx: "tum", forca: 0.35 },
  { t: K[2], sfx: "tum", forca: 0.35 },
  { t: M.nao, sfx: "carimbo", forca: 1 },
  { t: M.jesus, sfx: "porta_abre", forca: 0.55 },
  { t: M.jesus + 0.15, sfx: "brilho", forca: 0.3 },
  { t: M.senhor, sfx: "pop", forca: 0.25 },
  { t: SLAM, sfx: "porta_bate", forca: 1 },
  { t: DESCE, sfx: "whoosh", forca: 0.2 },
  { t: SENTA, sfx: "tum", forca: 0.3 },
  { t: M.mateus, sfx: "carimbo", forca: 0.5 },
  { t: F0, sfx: "whoosh", forca: 0.45 },
  { t: F1, sfx: "papel", forca: 0.4 },
  { t: M.tudo, sfx: "pop", forca: 0.35 },
  { t: M.igreja, sfx: "pop", forca: 0.35 },
  { t: M.garantido, sfx: "pop", forca: 0.35 },
  { t: E, sfx: "carimbo", forca: 1 },
  { t: AM0, sfx: "papel", forca: 0.6 },
  { t: V0, sfx: "whoosh", forca: 0.5 },
  ...POUSO.map((t) => ({ t, sfx: "tum", forca: 0.3 })),
  { t: M.naoSao, sfx: "tum", forca: 0.25 },
  { t: M.primeira, sfx: "pop", forca: 0.35 },
  { t: M.domingo - 0.1, sfx: "sino", forca: 0.3 },
  { t: CAL1, sfx: "tum", forca: 0.35 },
  { t: VIRA0, sfx: "whoosh", forca: 0.4 },
  { t: VIRA1 - 0.1, sfx: "brilho", forca: 0.45 },
  { t: M.daquela, sfx: "brilho", forca: 0.35 },
  { t: VOO0, sfx: "whoosh", forca: 0.55 },
  { t: VOO1, sfx: "pop", forca: 0.4 },
];
