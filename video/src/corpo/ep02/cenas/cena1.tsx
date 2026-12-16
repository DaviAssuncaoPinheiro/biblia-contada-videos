// EP. 02 · CENA 1 — GANCHO (0–6 s) · SALA DE JANTAR. Decide se a pessoa fica: quadro 0 já em ação, pergunta nos 4 s,
// troca de plano a cada ~1,5 s. PLANTA o botão (volta no fim, cai no prato dele) e o balão "é só comer igual a mim".
//
// PLANOS (tempo → ação; âncoras por palavra()):
//  A  0,00–1,40  plano médio da mesa, push-in rápido. ELE já com a garfada no ar (q0), 3 garfadas em sequência (NHAC, bochecha
//               alterna), raspa o 1º prato. ELA de pé ao lado da mesa dá pulinhos puxando o cós (esforço). Título "ELE COME O DOBRO".
//  A2 1,40–2,18  corte p/ ELE em "dobro": antecipa (mãos pra trás), agarra o 2º prato e ARRASTA (passa do ponto) — o 2º prato
//               bate no 1º e empurra ele pra esquerda (P1_FIM / P2_FIM = estado da cena 7). Brilhinho no prato novo.
//  B  2,18–3,95  chicote curto pra ELA ("…e quem engorda"): cintura, botão tremendo, linhas de tensão, suor; push-in lento.
//               "VOCÊ?": o botão ESTOURA e voa GIRANDO em arco até a câmera, cresce → bate na lente (+0,30 s): hit-stop 4 q,
//               Estrela, flash, tremor, RachaduraTela; o botão escorrega pelo vidro e cai. Título "POR QUE ELE NÃO ENGORDA?".
//  C  3,95–4,50  recuo da câmera: ELA, cós aberto, surpresa → vergonha.
//  D  4,50–6,18  corte p/ os dois: ELE, alheio, boca cheia, faz joinha e solta o balão "é só comer igual a mim 😋".
//               ELA congela, olho tremendo, vira devagar pra ele (fulminante). GLÓBI espia no canto (de garfo na mão) e afunda.
import React from "react";
import { C, Cam, Camera, Pt, Risquinhos, amassa, balanco, c01, camEntre, entrada, ir, lerp, mola, piscar, respira, saida, suave, tremor } from "../../base";
import { Brilhinho, Estrela, Flash, LinhasVelocidade, TituloImpacto } from "../../fx";
import { BotaoCalca, RachaduraTela } from "../../props2";
import { Garfo } from "../../personagens/humanos";
import { palavra } from "../roteiro";
import {
  BalaoMarido, ELA_PE_XY, ELE_XY, EstadoEla, EstadoEle, GlobiEspia, P1_0, P1_FIM, P2_0, P2_FIM, P_ELA, S, Sala, camLog, local, paraTela,
} from "./c1_sala";

/* ------------------------------------------------------------------ âncoras */
export const T1 = {
  dobro: palavra("dobro…"),
  e: palavra("…e"),
  engorda: palavra("engorda"),
  voce: palavra("VOCÊ?"),
};
const T_DOBRO = T1.dobro, T_E = T1.e, T_ENG = T1.engorda, T_VOCE = T1.voce;
const T_HIT = T_VOCE + 0.3; // o botão bate na lente
const HS = 4 / 30; // hit-stop
const T_A2 = T_DOBRO - 0.09; // corte p/ plano do ELE
const WHIP = 0.17, T_WHIP = T_E - WHIP; // chicote termina quando entra "…e"
const T_D = 4.5;
const BITES = [0.12, 0.6, 1.06]; // garfadas (a 1ª já está no ar no quadro 0)

/* ------------------------------------------------------------------ câmera */
const camA0: Cam = { z: 1.13, x: 1012, y: 702, rot: -0.9 }, camA1: Cam = { z: 1.25, x: 990, y: 694, rot: 0 };
const camA2a: Cam = { z: 1.56, x: 694, y: 706, rot: 0.4 }, camA2b: Cam = { z: 1.68, x: 676, y: 702, rot: 0 };
const camB0: Cam = { z: 2.5, x: 1600, y: 850 }, camB1: Cam = { z: 4.1, x: 1610, y: 902 };
const camC: Cam = { z: 1.72, x: 1568, y: 800 };
const camD0: Cam = { z: 1.17, x: 1085, y: 690 }, camD1: Cam = { z: 1.24, x: 1068, y: 684 };
const ioc = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const camera = (a: number): Cam => {
  if (a < T_A2) return camEntre(a, 0, T_A2, camA0, camA1, saida);
  if (a < T_WHIP) return camEntre(a, T_A2, T_WHIP, camA2a, camA2b, (x) => x);
  if (a < T_WHIP + WHIP) return camLog(ioc(c01((a - T_WHIP) / WHIP)), camA2b, camB0);
  if (a < T_HIT) return camEntre(a, T_WHIP + WHIP, T_HIT, camB0, camB1, (x) => Math.pow(x, 1.6));
  if (a < T_D) { const k = mola(a, T_HIT, 11, 6.5); return { z: lerp(camB1.z!, camC.z!, k), x: lerp(camB1.x!, camC.x!, k), y: lerp(camB1.y!, camC.y!, k), rot: -1.5 * Math.exp(-5 * (a - T_HIT)) * Math.sin((a - T_HIT) * 18) }; }
  return camEntre(a, T_D, 6.2, camD0, camD1, (x) => x);
};

/* ------------------------------------------------------------------ ELE */
const SCOOP: Pt = [-18, -116], MOUTH: Pt = [72, -204];
const garfadaK = (a: number) =>
  Math.max(...BITES.map((g) => {
    if (a < g - 0.24 || a > g + 0.3) return 0;
    if (a < g) return suave((a - (g - 0.24)) / 0.24);
    if (a < g + 0.05) return 1;
    return 1 - suave((a - g - 0.05) / 0.25);
  }));

/** mãos do ELE no 2º prato (borda esq./dir. da aba) */
const maosNoPrato = (px: number): [Pt, Pt] => [local(ELE_XY, [px - 86, 868]), local(ELE_XY, [px + 86, 868])];
const p2x = (a: number) => (a < T_DOBRO ? P2_0[0] : Math.round(10 * lerpAcao(a)) / 10);
function lerpAcao(a: number) {
  // arrasto: antecipa (empurra 1 px pra frente) → puxa rápido → passa do ponto → assenta
  const t = T_DOBRO + 0.2, d = P2_FIM[0] - P2_0[0];
  if (a < t - 0.1) return P2_0[0];
  if (a < t) return P2_0[0] - d * 0.05 * saida((a - (t - 0.1)) / 0.1);
  if (a < t + 0.2) return P2_0[0] - d * 0.05 + d * 1.12 * Math.pow((a - t) / 0.2, 1.4);
  const s = (a - t - 0.2) / 0.35;
  return P2_FIM[0] + d * 0.07 * Math.exp(-4 * s) * Math.cos(s * Math.PI * 1.6);
}
const p1x = (a: number) => {
  const empurrado = Math.min(P1_0[0], p2x(a) - 206);
  const tc = T_DOBRO + 0.3; // fim do arrasto: o 1º prato ainda desliza um pouco
  return a < tc ? empurrado : lerp(Math.min(P1_0[0], P2_FIM[0] - 206), P1_FIM[0], saida(c01((a - tc) / 0.4)));
};

const eleEstado = (a: number): EstadoEle => {
  const resp = respira(a, 1, 0.012);
  const pis = piscar(a, 4);
  if (a < T_DOBRO - 0.12) {
    // come o 1º prato: 3 garfadas
    const k = garfadaK(a);
    const mao: Pt = [lerp(SCOOP[0], MOUTH[0], k), lerp(SCOOP[1], MOUTH[1], k) - 26 * Math.sin(Math.PI * k)];
    const comeu = BITES.some((g) => a >= g && a < g + 0.3);
    const subindo = BITES.some((g) => a >= g - 0.24 && a < g) && k > 0.45;
    const mast = Math.max(...BITES.map((g) => (a > g + 0.02 && a < g + 0.55 ? Math.min(1, (a - g) / 0.06, (g + 0.55 - a) / 0.1) : 0)));
    const sq = amassa(a, BITES, 0.05, 0.25);
    return {
      expr: "feliz", boca: subindo ? 0.95 : 0, mastiga: mast, pisca: mast > 0.5 ? 1 : pis, olhar: k < 0.5 ? [-0.5, 0.7] : [0.3, 0.2],
      maoD: mao, garfo: comeu ? 0 : 1, garfoAng: lerp(-82, -60, k), maoE: [-96, -112], fechaE: 0.8, incl: -3 * (1 - k),
      sq: [sq[0], sq[1] * resp],
    };
  }
  if (a < T_D) {
    // "dobro": antecipa → agarra o 2º prato → arrasta (mãos sobre o tampo = overlay)
    const t0 = T_DOBRO - 0.12, tg = T_DOBRO + 0.08;
    const [pE, pD] = maosNoPrato(p2x(a));
    const atrasE: Pt = [-118, -176], atrasD: Pt = [132, -186];
    const antes: [Pt, Pt] = [[-96, -112], [lerp(SCOOP[0], MOUTH[0], 0.1), SCOOP[1]]];
    let mE: Pt, mD: Pt;
    if (a < tg - 0.1) { const k = saida(c01((a - t0) / 0.12)); mE = [lerp(antes[0][0], atrasE[0], k), lerp(antes[0][1], atrasE[1], k)]; mD = [lerp(antes[1][0], atrasD[0], k), lerp(antes[1][1], atrasD[1], k)]; }
    else { const k = entrada(c01((a - (tg - 0.1)) / 0.1)); mE = [lerp(atrasE[0], pE[0], k), lerp(atrasE[1], pE[1], k)]; mD = [lerp(atrasD[0], pD[0], k), lerp(atrasD[1], pD[1], k)]; }
    const puxando = a > tg && a < T_DOBRO + 0.55;
    const sq = amassa(a, [T_DOBRO + 0.4], 0.07, 0.35);
    return {
      expr: a < tg ? "surpresa" : a < T_DOBRO + 0.62 ? "esforco" : "ri", boca: a < tg ? 0.5 : 0, olhar: [0.6, 0.55], pisca: a < tg ? 0 : pis,
      maoE: mE, maoD: mD, garfo: 0, garfoAng: -30, fechaE: 1, fechaD: 1, incl: puxando ? -7 * Math.sin(c01((a - tg) / 0.47) * Math.PI) : 0,
      sq: [sq[0], sq[1] * resp], overlay: a >= tg - 0.04 ? "ED" : null,
    };
  }
  // D: alheio, boca cheia, joinha
  const tj = T_D + 0.1;
  const kj = c01((a - (tj - 0.1)) / 0.24);
  const ka = kj < 0.35 ? -0.12 * saida(kj / 0.35) : -0.12 + 1.12 * saida((kj - 0.35) / 0.65);
  const mE: Pt = [lerp(-96, -100, ka), lerp(-112, -264, ka)];
  const sq = amassa(a, [tj + 0.14], 0.05, 0.3);
  return {
    expr: "feliz", mastiga: 1, pisca: a > tj + 0.1 && a < tj + 0.9 ? 1 : pis, olhar: [0.2, -0.1],
    maoE: mE, dedoE: ka > 0.5, fechaE: 1, maoD: [86, -150], garfo: 0.55, garfoAng: -24, vira: 0.1, incl: 2 * Math.sin(a * 5),
    sq: [sq[0], sq[1] * resp],
  };
};

/* ------------------------------------------------------------------ ELA */
const HOPS = [0.3, 0.9, 1.5]; // decolagem dos pulinhos puxando a calça
const HOP = 0.22;
const elaEstado = (a: number): EstadoEla => {
  const resp = respira(a, 2, 0.014);
  const base: EstadoEla = { sentada: false, maoE: [-72, -98], maoD: [72, -98], a } as EstadoEla;
  if (a < T_WHIP + WHIP) {
    const pousos = HOPS.map((h) => h + HOP);
    let pulo = 0;
    for (const h of HOPS) if (a >= h && a < h + HOP) pulo = 18 * S * Math.sin((Math.PI * (a - h)) / HOP);
    const sq = amassa(a, pousos, 0.1, 0.3);
    return {
      ...base, expr: "esforco", aperta: 1, suor: 0.6, pulo, sq: [sq[0], sq[1] * resp], incl: 2 * Math.sin(a * 9),
      rabo: balanco(a, pousos, 16, 2.4, 3.2) - 4, raboPonta: balanco(a, pousos.map((p) => p + 0.08), 22, 2.4, 3.2),
    };
  }
  if (a < T_VOCE) {
    const nervo = c01((a - T_ENG) / (T_VOCE - T_ENG));
    return {
      ...base, expr: "esforco", aperta: 1, suor: 1, sq: [0.975, 1.02 * resp], incl: (1.2 + 2 * nervo) * Math.sin(a * 47),
      rabo: -3 + 2 * Math.sin(a * 30), raboPonta: 3 * Math.sin(a * 30 - 1),
    };
  }
  if (a < T_HIT + HS) {
    // POC! — o cós abre, ela "solta o ar" (estica pros lados), mãos voam pra cima
    const s = a - T_VOCE, e = Math.exp(-7 * s);
    return {
      ...base, expr: s < 0.05 ? "esforco" : "surpresa", botao: 1, aperta: 0, maoE: [-96, -150], maoD: [96, -150], suor: 1,
      sq: [1 + 0.08 * e * Math.cos(s * 22), (1 - 0.06 * e * Math.cos(s * 22)) * resp], olhar: [0, -0.3],
      rabo: balanco(a, [T_VOCE], 24, 2.4, 3), raboPonta: balanco(a, [T_VOCE + 0.08], 30, 2.4, 3),
    };
  }
  if (a < T_D) {
    const olhaBaixo = a > 4.18;
    return {
      ...base, expr: a < 4.12 ? "surpresa" : "medo", botao: 1, aperta: ir(a, T_HIT, T_HIT + 0.25, 0, 0.75), suor: 1, vergonha: ir(a, 4.05, 4.3, 0, 1),
      olhar: olhaBaixo ? [0.15, 0.9] : [0, 0], pisca: piscar(a, 3), sq: [1, resp], boca: a < 4.12 ? 0.3 : 0,
      rabo: balanco(a, [T_VOCE], 24, 2.4, 3) + balanco(a, [T_HIT], 8, 2.6, 3), raboPonta: balanco(a, [T_VOCE + 0.08], 30, 2.4, 3),
    };
  }
  // D: congela (sem respirar), olho tremendo, vira devagar pra ele, fulminante
  const aF = a < 4.85 ? T_D : a;
  const vira = ir(a, 4.85, 5.55, 0, -0.55);
  return {
    ...base, expr: a < 4.62 ? "medo" : "fulminante", botao: 1, aperta: 0.6, olhoTreme: a > 4.62 ? 1 : 0, vira, olhar: a < 4.85 ? [0, 0] : [-1, 0.05],
    pisca: a > 5.6 ? piscar(a, 5) : 0, sq: [1, respira(aF, 2, 0.014)], suor: 0.4, vergonha: 1 - ir(a, 4.6, 5.0, 0, 1),
    rabo: balanco(a, [4.85], 8, 2.2, 3) + balanco(a, [5.55], -14, 2.2, 3), raboPonta: balanco(a, [4.93], 10, 2.2, 3) + balanco(a, [5.63], -18, 2.2, 3),
  };
};

/* ------------------------------------------------------------------ CENA */
export const Cena1: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.max(0, Math.min(6.3, aG));
  // hit-stop: o mundo para 4 quadros quando o botão bate na lente (depois retoma no tempo certo da fala)
  const aL = a >= T_HIT && a < T_HIT + HS ? T_HIT : a;
  const cam = camera(aL);
  const tr = tremor(a, [T_HIT], 34, 0.5);
  const tr2 = tremor(a, [T_VOCE], 9, 0.25);
  const trT: Pt = [tr[0] + tr2[0], tr[1] + tr2[1]];

  const ele = eleEstado(aL);
  const ela = elaEstado(aL);

  // pratos
  const jigP2 = a > T_DOBRO + 0.15 && a < T_DOBRO + 0.7 ? Math.exp(-6 * (a - T_DOBRO - 0.15)) : 0;
  const jigP1 = a > T_DOBRO + 0.27 && a < T_DOBRO + 0.9 ? Math.exp(-6 * (a - T_DOBRO - 0.27)) : 0;
  const come1 = aL < T_DOBRO ? 0.5 + 0.167 * BITES.filter((g) => aL >= g + 0.05).length : 1;
  const come2 = aL < T_D ? 0 : 0.28;
  const pratos = [
    { xy: [p1x(aL), P1_0[1]] as Pt, come: come1, jig: jigP1, seed: 1, vapor: 0.3 },
    { xy: [p2x(aL), P2_0[1] + (P2_FIM[1] - P2_0[1]) * c01((aL - T_DOBRO) / 0.4)] as Pt, come: come2, jig: jigP2, seed: 2, vapor: 1 },
    { xy: P_ELA, come: 0, pequeno: true, seed: 3, vapor: 0.6 },
  ];

  // botão da calça (mundo) no instante do estouro
  const botaoMundo: Pt = [ELA_PE_XY[0], ELA_PE_XY[1] - 108 * S * 1.02];
  const fx = (
    <g>
      {/* "dobro": o 2º prato brilha */}
      <Brilhinho a={a} t={T_DOBRO - 0.02} x={P2_0[0] + 10} y={P2_0[1] - 92} tam={0.9} n={5} />
      {/* tensão no botão (… quem engorda) */}
      {aL > T_E && aL < T_VOCE && (
        <g opacity={c01((aL - T_E) / 0.2)}>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${botaoMundo[0]} ${botaoMundo[1]}) scale(${0.6 + 0.08 * Math.sin(a * 30 + i)})`}>
              <Risquinhos x={0} y={0} r={26 + i * 4} ang={i ? -30 : 210} n={3} sw={4} />
            </g>
          ))}
        </g>
      )}
      <Estrela a={a} t={T_VOCE} x={botaoMundo[0]} y={botaoMundo[1]} r={44} quadros={3} seed={5} />
    </g>
  );

  /* ---- voo do botão (tela) */
  const p0 = paraTela(camera(T_VOCE), botaoMundo);
  const pHit: Pt = [1040, 470];
  let botao: React.ReactNode = null;
  if (a >= T_VOCE && a < T_HIT + 0.55) {
    if (a < T_HIT) {
      const p = c01((a - T_VOCE) / (T_HIT - T_VOCE));
      const pe = Math.pow(p, 0.9);
      const x = lerp(p0[0], pHit[0], pe), y = lerp(p0[1], pHit[1], pe) - 4 * 230 * pe * (1 - pe);
      const r = 26 * Math.pow(420 / 26, Math.pow(p, 2.3));
      const dir = (Math.atan2(pHit[1] - p0[1] - 230 * 4 * (1 - 2 * pe), pHit[0] - p0[0]) * 180) / Math.PI;
      botao = (
        <g transform={`translate(${x} ${y})`}>
          <BotaoCalca r={r} gira={p * 900} vira={540 * (1 - p)} motion={1 - Math.pow(p, 3)} dir={dir} a={a} />
        </g>
      );
    } else {
      // grudado no vidro (amassa), depois escorrega e cai
      const s = a - T_HIT, sl = Math.max(0, s - 0.13);
      const sqx = 1 + 0.08 * Math.exp(-10 * s), sqy = 1 - 0.07 * Math.exp(-10 * s);
      botao = (
        <g transform={`translate(${pHit[0] + sl * 90} ${pHit[1] + 600 * sl + 9500 * sl * sl}) rotate(${sl * 90}) scale(${sqx} ${sqy})`}>
          <BotaoCalca r={420} gira={900} vira={0} a={a} />
        </g>
      );
    }
  }

  // título 2: centralizado no close dela; à direita no plano dos dois
  const titulo2X = a < T_D ? 960 : 1250;
  // balão do marido (tela), ancorado na cabeça dele
  const camD = camera(aL);
  const cabeca = paraTela(camD, [ELE_XY[0] + 20, ELE_XY[1] - 430 * S * 0.98]);
  const globiSobe = ir(a, 5.12, 5.36, 0, 1, saida) * (1 - ir(a, 5.84, 6.02, 0, 1, entrada));

  return (
    <g>
      <Camera cam={cam} tremor={trT}>
        <Sala a={aL} ele={ele} ela={ela} pratos={pratos} fx={fx} />
      </Camera>
      {/* chicote: riscos de velocidade */}
      <LinhasVelocidade a={a} tipo="paralelas" ang={180} n={34} de={T_WHIP - 0.02} ate={T_WHIP + WHIP + 0.03} vel={5200} cor="#fffaf3" op={0.7} esp={1.6} />
      {/* VOCÊ?: rachadura na lente + botão + impacto */}
      <RachaduraTela x={pHit[0]} y={pHit[1]} abre={c01((a - T_HIT) / 0.09)} some={c01((a - T_HIT - 0.42) / 0.26)} tam={1.15} seed={4} />
      {botao}
      <Estrela a={a} t={T_HIT} x={pHit[0]} y={pHit[1]} r={380} quadros={3} seed={7} />
      <Flash a={a} t={T_HIT} quadros={2} op={0.55} />
      {/* títulos */}
      <TituloImpacto a={a} t={0.4} texto="ELE COME O DOBRO" destaque="DOBRO" cor={C.amarelo} y={132} tam={104} sai={T_WHIP + 0.05} />
      <TituloImpacto a={a} t={T_HIT} texto={"POR QUE ELE\nNÃO ENGORDA?"} destaque="ELE" cor={C.verm} x={titulo2X} y={a < T_D ? 150 : 142} tam={a < T_D ? 100 : 90} sai={5.95} rot={-3} />
      {/* balão do marido */}
      <BalaoMarido a={a} t={T_D + 0.13} x={528} y={196} cauda={[cabeca[0] + 40, cabeca[1] + 10]} tam={1.45} treme={0} />
      {/* Glóbi espia (de garfo na mão, também veio jantar) */}
      <GlobiEspia x={1748 + Math.sin(a * 60) * 2 * globiSobe} sobe={globiSobe} esc={0.78} yBase={1130} expr="medo" olhar={[-0.9, -0.2]} pisca={0}
        maoE={[-96, -258]} maoD={[104, -262]} fechaD={0.9} objD={<g transform="rotate(14) scale(0.9)"><Garfo comida={0} /></g>} lenco={Math.sin(a * 7) * 8} />
    </g>
  );
};

export { P1_FIM, P2_FIM };
