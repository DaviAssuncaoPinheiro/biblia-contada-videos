// EP. 02 · CENA 7 — RESUMO (save) + ENVIO (70,3–82 s). O fim PAGA o que o gancho plantou.
//
// PLANOS (tempo → ação; âncoras por palavra()):
//  R   70,0–74,62  TELA-RESUMO no palco (c7_resumo): selos em "Músculo," 70,50 / "tamanho," 71,13 / "hormônio." 71,76; "não é
//                  preguiça" riscado; "É OUTRO CORPO." em "outro" 73,58 e SEGURA até 74,6 (só respiração/brilho).
//  S1  74,62–75,08 o resumo ENCOLHE pra dentro da tela do celular nas mãos DELA (zoom-out em escala log) → sala de jantar do
//                  gancho, mesma mesa/pratos/posições. Título "MANDA PRA ELE" em "Manda" (74,80).
//  S2  75,08–76,00 ela deita o celular na mesa e, em "marido" (75,36), EMPURRA: ele desliza girando, a câmera acompanha, e para
//                  batendo no prato dele (o prato trepida). Miniatura "POR QUE ELE NÃO ENGORDA?" na tela.
//  S3  76,00–78,30 close nele: pega o celular e lê. Em "falando:" (76,28) o balão do gancho "é só comer igual a mim 😋" volta;
//                  estufa e treme enquanto a frase é dita e ESTOURA em "mim" (78,11) — POF, ele leva um susto.
//  S4  78,30–79,52 sem graça (suor, vergonha), empurra devagarinho o 2º prato pra longe (duas cutucadas), olhando pra ela.
//  S5  79,52–80,50 close no prato vazio dele: o BOTÃO do gancho cai do alto e quica no prato (PLINK!), rodopia como moeda;
//                  ele acompanha com os olhos, assustado.
//  S6  80,50–82,00 plano aberto: ELA cruza os braços, satisfeita. GLÓBI (agulha e linha na mão) dá PISCADINHA; logo "CORPO EM GUERRA".
//                  Câmera para em 81,5: últimos 0,5 s estáveis.
import React from "react";
import { C, Cam, Camera, Em, Pt, amassa, balanco, c01, camEntre, entrada, ir, lerp, mola, piscar, respira, saida, suave, tremor } from "../../base";
import { Brilhinho, Estrela, Fumacinha, TituloImpacto, TextoGrosso } from "../../fx";
import { BotaoCalca } from "../../props2";
import { CEL_TELA, Celular } from "../../props2b";
import { Garfo } from "../../personagens/humanos";
import {
  Agulha, BalaoMarido, CEL_S, ELA_SENT_XY, ELE_XY, EstadoEla, EstadoEle, GlobiEspia, LogoSerie, P1_FIM, P2_FIM, P_ELA, S, Sala, local, mundo, paraTela,
} from "./c1_sala";
import { Miniatura, Resumo, T7 } from "./c7_resumo";

const T_Z0 = 74.62, T_Z1 = 75.08; // zoom-out do celular
const T_DEITA = 75.3, T_MAR = T7.marido, T_PARA = 75.95; // celular deitado, empurrão, para no prato
const T_PEGA = 76.02, T_LENDO = 76.45; // ele pega
const T_POF = T7.mim;
const T_S4 = 78.3, T_S5 = 79.52, T_LARGO = 80.5; // S5 = close no prato 1 (o botão volta)
const T_BTN = 79.85; // botão bate no prato
const T_CRUZA = 80.66, T_GLOBI = 80.82, T_PISCA = 81.12, T_FIM_MOV = 81.5;

/* ------------------------------------------------------------------ celular */
const HELD: Pt = [1262, 806]; // nas mãos dela (deitado na horizontal, tela pra câmera)
const MESA_ELA: Pt = [1120, 895]; // onde ela deita o celular
const PARA: Pt = [826, 895]; // encosta na aba do 2º prato (P2_FIM + 102 + meia largura)
const MEIO = (290 * CEL_S) / 2; // meia largura do celular deitado (horizontal)
const SEG_ELE: Pt = [80, -142]; // mão dir. DELE segurando o celular (local)

const pos = (x: number, d: number) => x - d;
const celular = (a: number): { xy: Pt; deitado: number; gira: number } => {
  if (a < T_Z1) return { xy: HELD, deitado: 0, gira: 90 };
  if (a < T_DEITA) { const k = suave(c01((a - T_Z1) / (T_DEITA - T_Z1))); return { xy: [lerp(HELD[0], MESA_ELA[0], k), lerp(HELD[1], MESA_ELA[1], k) - 20 * Math.sin(Math.PI * k)], deitado: k, gira: 90 }; }
  if (a < T_MAR) { const k = c01((a - (T_MAR - 0.1)) / 0.1); return { xy: [MESA_ELA[0] + 7 * saida(k), MESA_ELA[1]], deitado: 1, gira: 90 }; }
  if (a < T_PEGA + 0.13) {
    const u = c01((a - T_MAR) / (T_PARA - T_MAR)), k = 1 - Math.pow(1 - u, 2.2);
    const reb = a > T_PARA ? 6 * Math.exp(-9 * (a - T_PARA)) * Math.sin((a - T_PARA) * 30) : 0;
    return { xy: [pos(lerp(MESA_ELA[0] + 7, PARA[0], k), -reb), PARA[1]], deitado: 1, gira: 90 + 360 * k };
  }
  // na mão dele (a mão é a referência)
  const mao = mundo(ELE_XY, maoDEle(a));
  const k = suave(c01((a - (T_PEGA + 0.13)) / 0.28));
  return { xy: [mao[0] - lerp(MEIO * 0.6, MEIO * 0.72, k), mao[1] + lerp(0, -6, k)], deitado: 1 - k, gira: 90 };
};

/* ------------------------------------------------------------------ ELE */
const REPOUSO_E: Pt = [-96, -112], REPOUSO_D: Pt = [96, -118];
const pegaPt = (): Pt => local(ELE_XY, [PARA[0] + MEIO * 0.6, PARA[1]]);
function maoDEle(a: number): Pt {
  if (a < T_PEGA) return REPOUSO_D;
  const pp = pegaPt();
  if (a < T_PEGA + 0.13) { const k = saida(c01((a - T_PEGA) / 0.13)); return [lerp(REPOUSO_D[0], pp[0], k), lerp(REPOUSO_D[1], pp[1], k)]; }
  if (a < T_LENDO) { const k = suave(c01((a - (T_PEGA + 0.13)) / (T_LENDO - T_PEGA - 0.13))); return [lerp(pp[0], SEG_ELE[0], k), lerp(pp[1], SEG_ELE[1], k) - 30 * Math.sin(Math.PI * k)]; }
  const baixa = ir(a, T_POF + 0.25, T_POF + 0.5, 0, 1);
  return [SEG_ELE[0] + 16 * baixa, SEG_ELE[1] + 20 * baixa + 2 * Math.sin(a * 2.3)];
}
/** 2º prato: duas cutucadas sem graça pra longe */
const P2X = (a: number) => P2_FIM[0] + 95 * suave(c01((a - 78.8) / 0.32)) + 100 * suave(c01((a - 79.18) / 0.4));
const maoEEle = (a: number): Pt => {
  const borda = local(ELE_XY, [P2X(a) - 90, 870]);
  if (a < 78.58) return REPOUSO_E;
  if (a < 78.76) { const k = suave(c01((a - 78.58) / 0.18)); return [lerp(REPOUSO_E[0], borda[0], k), lerp(REPOUSO_E[1], borda[1], k) - 14 * Math.sin(Math.PI * k)]; }
  if (a < 79.62) return borda;
  const k = suave(c01((a - 79.62) / 0.25));
  return [lerp(borda[0], REPOUSO_E[0], k), lerp(borda[1], REPOUSO_E[1], k)];
};

const eleEstado = (a: number): EstadoEle => {
  const resp = respira(a, 1, 0.012), pis = piscar(a, 21);
  const maoE = maoEEle(a), maoD = maoDEle(a);
  const cel = celular(a);
  const sq = amassa(a, [T_PARA, T_POF, T_BTN], 0.08, 0.32);
  const overlay: "E" | "D" | "ED" | null = a >= T_PEGA ? (a > 78.56 && a < 79.9 ? "ED" : "D") : null;
  let expr: EstadoEle["expr"] = "feliz", olhar: Pt = [-0.2, 0.6], mastiga = 0, suor = 0, vergonha = 0, pisca = pis, boca = 0, incl = 0;
  if (a < T_PARA) {
    mastiga = 1; pisca = a < 75.2 ? 1 : pis;
    if (a > T_MAR) olhar = [c01((cel.xy[0] - 640) / 500) * 1.2, 0.7];
  } else if (a < T_LENDO) {
    expr = "surpresa"; olhar = [0.9, 0.8]; pisca = 0;
  } else if (a < T_POF) {
    expr = a < 76.75 ? "neutro" : a < 77.35 ? "surpresa" : "semgraca"; olhar = [0.35, 0.75];
    suor = ir(a, 77.3, 77.9, 0, 1); vergonha = ir(a, 77.4, 78.0, 0, 0.8); incl = -2 * ir(a, 76.6, 77.6, 0, 1);
  } else if (a < T_BTN) {
    expr = a < T_POF + 0.28 ? "medo" : "semgraca"; suor = 1; vergonha = 0.8;
    olhar = a < T_POF + 0.28 ? [-0.3, -0.8] : a < 78.75 ? [-0.3, 0.7] : a < 79.6 ? [1, 0.1] : [-0.5, lerp(-0.9, 0.6, c01((a - 79.68) / 0.17))];
    if (a > 79.6) { expr = "surpresa"; pisca = 0; }
    pisca = a < T_POF + 0.28 ? 0 : pis;
  } else {
    expr = a < T_BTN + 0.35 ? "surpresa" : "semgraca"; suor = 1; vergonha = 1; pisca = a < T_BTN + 0.35 ? 0 : pis;
    olhar = a < T_BTN + 0.7 ? [-0.9, 0.7] : [1, 0.15];
  }
  return { expr, olhar, mastiga, suor, vergonha, pisca, boca, incl, maoE, maoD, fechaE: 0.6, fechaD: 0.9, sq: [sq[0], sq[1] * resp], overlay };
};

/* ------------------------------------------------------------------ ELA */
const ELA_REP_E: Pt = [-70, -104], ELA_REP_D: Pt = [70, -104];
const elaEstado = (a: number): EstadoEla => {
  const resp = respira(a, 2, 0.014), pis = piscar(a, 22);
  const cel = celular(a);
  const pontaE = local(ELA_SENT_XY, [cel.xy[0] - MEIO + 8, cel.xy[1]]);
  const pontaD = local(ELA_SENT_XY, [cel.xy[0] + MEIO - 8, cel.xy[1]]);
  let maoE: Pt = ELA_REP_E, maoD: Pt = ELA_REP_D, overlay: EstadoEla["overlay"] = null;
  if (a < T_MAR) { maoE = pontaE; maoD = pontaD; overlay = "ED"; }
  else if (a < 76.15) {
    // empurrão: acompanha o celular 0,1 s e estica (follow-through); volta pro repouso
    const ext = local(ELA_SENT_XY, [1070, 896]);
    const contato = local(ELA_SENT_XY, [lerp(MESA_ELA[0] + 7, 1040, 0) - MEIO + 8, MESA_ELA[1]]);
    const k = saida(c01((a - T_MAR) / 0.16)), volta = suave(c01((a - 75.8) / 0.32));
    const ida: Pt = [lerp(contato[0], ext[0], k), lerp(contato[1], ext[1], k)];
    maoE = [lerp(ida[0], ELA_REP_E[0], volta), lerp(ida[1], ELA_REP_E[1], volta)];
    const kd = suave(c01((a - T_MAR) / 0.3));
    maoD = [lerp(pontaD[0], ELA_REP_D[0], kd), lerp(local(ELA_SENT_XY, [MESA_ELA[0] + MEIO, MESA_ELA[1]])[1], ELA_REP_D[1], kd)];
    overlay = volta < 0.7 ? "ED" : null;
  }
  const cruzados = a >= T_CRUZA;
  const sq = amassa(a, [T_CRUZA], 0.09, 0.35);
  const nod = a > T_CRUZA + 0.2 ? 5 * Math.exp(-5 * (a - T_CRUZA - 0.2)) * Math.sin((a - T_CRUZA - 0.2) * 12) : 0;
  const expr: EstadoEla["expr"] = cruzados && a > T_CRUZA + 0.3 ? "feliz" : "maroto";
  const olhar: Pt = a < T_Z1 ? [-0.8, 0.2] : a < T_PARA ? [-0.6, 0.5] : [-1, 0.05];
  return {
    sentada: true, maoE, maoD, overlay, bracosCruzados: cruzados, expr, olhar, pisca: cruzados && a > T_CRUZA + 0.3 && a < T_CRUZA + 0.75 ? 1 : pis, a,
    pulo: a > T_CRUZA ? 14 * mola(a, T_CRUZA, 12, 6) : 0, // senta "estufada", satisfeita
    incl: nod, sq: [sq[0], sq[1] * resp], fechaE: 0.6, fechaD: 0.6,
    rabo: balanco(a, [T_MAR, T_CRUZA], 10, 2.2, 3), raboPonta: balanco(a, [T_MAR + 0.08, T_CRUZA + 0.08], 14, 2.2, 3),
  };
};

/* ------------------------------------------------------------------ câmera */
const camS2a: Cam = { z: 1.3, x: 1060, y: 702 }, camS2b: Cam = { z: 1.32, x: 880, y: 700 };
const camS3a: Cam = { z: 1.72, x: 690, y: 660 }, camS3b: Cam = { z: 1.86, x: 680, y: 652 };
const camS4a: Cam = { z: 1.45, x: 760, y: 690 }, camS4b: Cam = { z: 1.5, x: 820, y: 692 };
const camBtnA: Cam = { z: 1.9, x: 548, y: 690 }, camBtnB: Cam = { z: 2.04, x: 536, y: 698 };
const camS5a: Cam = { z: 1.28, x: 880, y: 700 }, camS5b: Cam = { z: 1.35, x: 862, y: 704 };
const Z0 = 1080 / (CEL_TELA.w * CEL_S); // tela do celular (deitado) ocupa a altura inteira

const camera = (a: number): Cam => {
  if (a < T_Z1) {
    const k = saida(c01((a - T_Z0) / (T_Z1 - T_Z0)));
    const z = Math.exp(lerp(Math.log(Z0), Math.log(camS2a.z!), k));
    const fim = paraTela(camS2a, HELD);
    const sx = lerp(960, fim[0], k), sy = lerp(540, fim[1], k);
    return { z, x: HELD[0] - (sx - 960) / z, y: HELD[1] - (sy - 540) / z };
  }
  if (a < 76.0) return camEntre(a, T_MAR - 0.05, T_PARA + 0.05, camS2a, camS2b, suave);
  if (a < T_S4) { const c = camEntre(a, 76.0, T_S4, camS3a, camS3b, (x) => x); const p = 0.1 * Math.exp(-6 * Math.max(0, a - T_POF)) * (a > T_POF ? 1 : 0); return { ...c, z: c.z! + p }; }
  if (a < T_S5) return camEntre(a, T_S4, T_S5, camS4a, camS4b, (x) => x);
  if (a < T_LARGO) return camEntre(a, T_S5, T_LARGO, camBtnA, camBtnB, (x) => x);
  return camEntre(a, T_LARGO, T_FIM_MOV, camS5a, camS5b, saida);
};

/* ------------------------------------------------------------------ botão que volta */
const P1_BTN: Pt = [P1_FIM[0] + 8, P1_FIM[1] - 4];
const BotaoVolta: React.FC<{ a: number }> = ({ a }) => {
  if (a < 79.55) return null;
  const R = 19;
  let x = P1_BTN[0], y = P1_BTN[1], deitado = 0, gira = 0, vira = 0, rot = 0, mot = 0;
  if (a < T_BTN) {
    const u = c01((a - 79.55) / (T_BTN - 79.55));
    x = lerp(P1_BTN[0] + 30, P1_BTN[0], u); y = lerp(260, P1_BTN[1] - R, u * u); gira = u * 720; vira = u * 540; mot = 0.9 * u;
  } else if (a < 80.22) {
    const b1 = 80.1;
    const h = a < b1 ? 70 * 4 * ((a - T_BTN) / (b1 - T_BTN)) * (1 - (a - T_BTN) / (b1 - T_BTN)) : 18 * 4 * ((a - b1) / 0.12) * (1 - (a - b1) / 0.12);
    y = P1_BTN[1] - R - h; x = P1_BTN[0] + (a - T_BTN) * 40; gira = 720 + (a - T_BTN) * 900; vira = 540 + (a - T_BTN) * 700; deitado = 0.3;
  } else {
    // rodopia como moeda (disco de Euler) e deita
    const u = c01((a - 80.22) / 0.75), amp = (1 - u) * (1 - u);
    x = P1_BTN[0] + 15; deitado = 1 - 0.55 * amp; rot = 22 * amp * Math.sin(a * (20 + 40 * u));
  }
  const sy = 1 - 0.62 * deitado;
  return (
    <g transform={`translate(${x} ${y})`}>
      {deitado > 0.5 && <ellipse cx={0} cy={R * sy * 0.4} rx={R * 1.1} ry={R * 0.3} fill="#3a0d1f" opacity={0.2} />}
      <g transform={`rotate(${rot}) scale(1 ${sy})`}><BotaoCalca r={R} gira={gira} vira={deitado > 0.9 ? 0 : vira} motion={mot} dir={90} fiapo={false} a={a} /></g>
    </g>
  );
};

/* ------------------------------------------------------------------ CENA */
export const Cena7: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.max(70, Math.min(82, aG));
  if (a < T_Z0) return <Resumo a={a} />;

  const cam = camera(a);
  const tr = tremor(a, [T_POF], 10, 0.35);
  const tr2 = tremor(a, [T_BTN], 6, 0.25);
  const ele = eleEstado(a), ela = elaEstado(a);
  const cel = celular(a);
  const jig2 = a > T_PARA && a < T_PARA + 0.6 ? Math.exp(-6 * (a - T_PARA)) : 0;
  const jig1 = a > T_BTN && a < T_BTN + 0.5 ? 0.5 * Math.exp(-7 * (a - T_BTN)) : 0;
  const p2: Pt = [P2X(a), P2_FIM[1]];
  const pratos = [
    { xy: P1_FIM, come: 1, jig: jig1, seed: 1, vapor: 0 },
    { xy: p2, come: 0.28, jig: jig2, seed: 2, vapor: 0.8 },
    { xy: P_ELA, come: 0.15, pequeno: true, seed: 3, vapor: 0.4 },
  ];
  // tela do celular: o próprio resumo (encolhendo) → miniatura do vídeo
  const telaRes = (
    <g transform={`rotate(-90) scale(${CEL_TELA.w / 1080}) translate(-960 -540)`}><Resumo a={T_Z0} /></g>
  );
  const telaMini = <g transform="rotate(-90)"><Miniatura a={a} prog={0.3 + 0.1 * c01((a - 76.4) / 1.6)} /></g>;
  const tela = a < 75.12 ? telaRes : telaMini;
  const celNode = (
    <g transform={`translate(${cel.xy[0]} ${cel.xy[1]}) scale(${CEL_S})`}>
      <Celular tela={tela} gira={cel.gira} deitado={cel.deitado} brilho={a < 75.12 ? 0 : 0.5} />
    </g>
  );
  const naMesa = a >= T_DEITA && a < T_PEGA + 0.13;
  const garfoNoPrato = (
    <Em x={p2[0] + 20} y={p2[1] - 52} s={S * 0.9} rot={16}><Garfo comida={0} /></Em>
  );
  const sobreMesa = (
    <g>
      {garfoNoPrato}
      <BotaoVolta a={a} />
      {naMesa && celNode}
      <Estrela a={a} t={T_PARA} x={PARA[0] - MEIO} y={PARA[1] - 4} r={46} quadros={2} seed={3} />
      <Estrela a={a} t={T_BTN} x={P1_BTN[0]} y={P1_BTN[1]} r={52} quadros={3} seed={8} />
    </g>
  );

  // balão (tela) ancorado na cabeça dele
  const cabeca = paraTela(cam, [ELE_XY[0] + 30, ELE_XY[1] - 430 * S]);
  const inch = c01((a - T7.so + 0.3) / (T_POF - T7.so + 0.3));
  const balaoXY: Pt = [cabeca[0] - 150, Math.max(118, cabeca[1] - 150)];
  const globiSobe = ir(a, T_GLOBI, T_GLOBI + 0.28, 0, 1, saida);
  const plinkS = a - T_BTN;

  return (
    <g>
      <Camera cam={cam} tremor={[tr[0] + tr2[0], tr[1] + tr2[1]]}>
        <Sala a={a} elaSobreTampo={a > T_CRUZA - 0.1 ? 850 : undefined} ele={ele} ela={ela} pratos={pratos} sobreMesa={sobreMesa}
          maoEla={a < T_DEITA ? celNode : null} maoEle={a >= T_PEGA + 0.13 ? celNode : null}
          fx={
            plinkS > 0 && plinkS < 0.9 ? (
              <g transform={`translate(${P1_BTN[0] + 70} ${P1_BTN[1] - 92}) rotate(-10) scale(${mola(a, T_BTN, 15, 7) * (1 - entrada(c01((plinkS - 0.6) / 0.3)))})`}>
                <TextoGrosso tam={44} cor={C.amarelo} contorno={0.2} sombra={0.08}>PLINK!</TextoGrosso>
              </g>
            ) : null
          } />
      </Camera>
      <TituloImpacto a={a} t={T7.manda} texto="MANDA PRA ELE" cor={C.amarelo} corBase={C.amarelo} y={140} tam={118} sai={76.12} />
      {/* o balão do gancho volta… e estoura */}
      {a >= 76.0 && a < T_S4 && (
        <BalaoMarido a={a} t={T7.falando} x={balaoXY[0]} y={balaoXY[1]} cauda={[cabeca[0] - 10, cabeca[1] + 10]} incha={inch} treme={inch * 0.9} estoura={T_POF} tam={1.45} />
      )}
      {a >= T_POF && a < T_S4 + 0.1 && <Fumacinha a={a} t={T_POF} x={balaoXY[0]} y={balaoXY[1] + 10} tam={1.25} cor={C.branco} pedacos={C.branco} texto="POF!" />}
      {/* final */}
      <GlobiEspia x={1724} sobe={globiSobe} esc={0.9} yBase={1080} expr={a >= T_PISCA && a < T_PISCA + 0.38 ? "piscadinha" : "feliz"} olhar={[-0.15, 0]} pisca={a < T_FIM_MOV ? piscar(a, 9) : 0}
        maoE={[-112, -250]} maoD={[108, -258]} fechaD={0.9} objD={<g transform="scale(0.8)"><Agulha a={a} /></g>} lenco={Math.sin(a * 3) * 6}
        sq={[1, a < T_FIM_MOV ? respira(a, 4, 0.02) : 1]} />
      <Brilhinho a={a} t={T_PISCA} x={1772} y={920} tam={0.55} n={4} seed={2} />
      <LogoSerie a={a} t={80.9} x={250} y={74} tam={0.95} />
    </g>
  );
};
