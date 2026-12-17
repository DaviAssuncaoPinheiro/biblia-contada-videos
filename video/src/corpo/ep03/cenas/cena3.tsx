// CENA 3 · O MASSACRE (16,9–25,1 s) — "Mas o antibiótico não escuta. Ele mata a bactéria da infecção… e junto, o exército
// que defendia tua barriga."
// Planos (tudo no mundo da VILA FLORA; câmera própria):
//  A 16,9–19,5  CLOSE: Florinhas imploram (placa "OUVE A GENTE!", pulinhos, balões), Glóbi estende o microfone; em "Mas" o
//               Capitão APERTA o abafador (olhos fechados, cabeça no ritmo, notinhas); em "não" solta e puxa os óculos; em
//               "escuta" os óculos DESCEM (crash zoom + brilho) → título "NÃO ESCUTA!", Florinhas pulam pra trás suando.
//  B 19,5–21,66 GERAL: Capitão mira; o laser trava NA INFECTA; as Florinhas vizinhas se jogam no chão; "mata" BLAM → tiro
//               certeiro, hit-stop, Infecta voa girando e cai KO; "infecção" CARIMBO ✓; todos comemoram… uma Florinha
//               percebe que o tiro continuou.
//  C 21,66–23,5 BULLET TIME: tarjas de cinema, câmera viaja colada no projétil (anéis no ar), o Glóbi pula em câmera lenta e
//               o tiro passa por baixo; em "o" a velocidade volta; "exército" o tiro bate no 1º escudo → DOMINÓ da parede de
//               escudos, cada uma vira anjinho (puf); a última balança, suspira aliviada… e cai em "barriga".
//  D 23,5–25,1  a câmera abre: a vila esvazia (vida→vazio), onda de anjinhos subindo de toda a rua e das casinhas,
//               bandeirinhas brancas; o Glóbi tira o capacete no peito (respeito) com lágrima. Título "E O EXÉRCITO JUNTO".
import React from "react";
import {
  C, Cam, Camera, Em, Pt, Suor, acao, amassa, arco, balanco, c01, camEntre, congela, entrada, ir, lerp, mola, piscar, respira, saida,
  tagarela, tremor,
} from "../../base";
import { Estrela, Faiscas, Flash, TituloImpacto, Tontura } from "../../fx";
import { BalaoFala } from "../../props";
import {
  CapitaoCapsula, Florinha, GlobiReporter, Infecta, MiraLaser, MunicaoCapsula, ProjetilCapsula, capitaoBazuca,
} from "../elenco";
import type { EstadoFlorinha, TipoFlorinha } from "../elenco";
import { VilaFlora } from "../cenarios";
import { CP3, CarimboTexto } from "../objetos";
import { CENAS, fala, palavra } from "../roteiro";
import { AnelBala, CapacetePressSolto, Lagrima, PoeiraTombo, PufAnjo, TarjaCinema, kCarimbo } from "./c3_pecas";

/* ------------------------------------------------------------------ tempos (todas as ações fortes ancoradas na fala) */
const T = {
  ini: CENAS.c3[0],
  fim: CENAS.c3[1],
  mas: palavra("mas"), // 17,17
  anti: palavra("antibiótico", 2), // 17,52
  nao: palavra("não", 2), // 18,21
  escuta: palavra("escuta"), // 18,45
  ele: palavra("ele", 4), // 19,62
  mata: palavra("mata", 2), // 19,90
  infeccao: palavra("infecção"), // 20,82
  e: palavra("e", 3), // 21,74
  junto: palavra("junto"), // 21,86
  o: palavra("o", 4), // 22,38 ("o exército")
  exercito: palavra("exército"), // 22,54
  defendia: palavra("defendia"), // 23,22
  barriga: palavra("barriga", 2), // 23,94
};
const F5 = fala(5);
const CUT_AB = 19.5;
const CUT_BC = T.e - 0.08;
const T_IMP = T.mata + 4 / 30; // o tiro chega na Infecta (4 quadros de voo)
const T_ESC = T.exercito; // o tiro bate no 1º escudo
const FIM_SLOW = T.o; // fim da câmera lenta

/* ------------------------------------------------------------------ mundo (VILA FLORA) */
const S = 0.85; // escala da faixa do meio (y 920)
const CHAO = 920;
const CAP_X = 960; // o Capitão pousou em VILA.pouso (cena 2)
const INF_X = 1570, INF_POUSO = 1905; // Infecta escondida no meio das Florinhas → cai KO aqui
const INF_C: Pt = [INF_X, CHAO - 99 * S];
const GLOBI_C = 2300; // o Glóbi repórter no meio da rua (plano C/D)
const BALA_Y = 845; // altura do tiro depois de atravessar a Infecta
const N_DOM = 10;
const DOM_X = (i: number) => 2640 + i * 72;
const DOM_T = (i: number) => (i < N_DOM - 1 ? T_ESC + i * 0.085 : T.barriga - 0.52); // a última balança e cai em "barriga"
const DOM_TIPO = (i: number): TipoFlorinha => (i % 3 === 2 ? "coco" : i === N_DOM - 1 ? "coco" : "bacilo");
const DOM_QUEDA = 0.28;

/** Florinhas do close (A) — e depois escondidas atrás do Capitão (B) */
const FA = [
  { x: 680, tipo: "coco" as TipoFlorinha, seed: 3 },
  { x: 762, tipo: "bacilo" as TipoFlorinha, seed: 4 },
  { x: 1122, tipo: "bacilo" as TipoFlorinha, seed: 5 },
  { x: 1205, tipo: "coco" as TipoFlorinha, seed: 6 },
];
/** o grupo onde a Infecta se esconde (B) */
const GB = [
  { x: 1385, tipo: "coco" as TipoFlorinha, seed: 7 },
  { x: 1470, tipo: "bacilo" as TipoFlorinha, seed: 8 },
  { x: 1672, tipo: "bacilo" as TipoFlorinha, seed: 9 },
  { x: 1765, tipo: "coco" as TipoFlorinha, seed: 10 },
];
/** moradoras na calçada (fundo) — viram anjinho na onda final */
const BG = [
  { x: 1180, tipo: "bacilo" as TipoFlorinha, seed: 31 },
  { x: 1930, tipo: "coco" as TipoFlorinha, seed: 32 },
  { x: 2075, tipo: "bacilo" as TipoFlorinha, seed: 33 },
  { x: 2330, tipo: "coco" as TipoFlorinha, seed: 34 },
  { x: 2700, tipo: "bacilo" as TipoFlorinha, seed: 35 },
  { x: 3010, tipo: "coco" as TipoFlorinha, seed: 36 },
  { x: 3290, tipo: "bacilo" as TipoFlorinha, seed: 37 },
];
/** anjinhos que saem das casinhas na onda final (x da porta) */
const CASAS_ANJO = [1620, 2050, 2440, 2880, 3330];
/** instante em que cada ponto x "cai" na onda final (espalha a partir do dominó) */
const ondaT = (x: number) => T.barriga + 0.08 + (Math.abs(x - 3000) / 1500) * 0.55;

/* ------------------------------------------------------------------ helpers */
const W = (p: Pt, x0 = CAP_X, s = S): Pt => [x0 + p[0] * s, CHAO + p[1] * s];

/** ângulo de mira para a boca da bazuca apontar o centro da Infecta (ponto fixo) */
const MIRA = (() => {
  let ang = 5;
  for (let i = 0; i < 6; i++) {
    const b = W(capitaoBazuca(ang, 0).boca);
    ang = (Math.atan2(INF_C[1] - b[1], INF_C[0] - b[0]) * 180) / Math.PI;
  }
  return ang;
})();
const BOCA0 = W(capitaoBazuca(MIRA, 0).boca);
const VEL_BALA = Math.hypot(INF_C[0] - BOCA0[0], INF_C[1] - BOCA0[1]) / (T_IMP - T.mata);

/** projétil do plano B (tempo local com hit-stop) */
const balaB = (aL: number): { p: Pt; ang: number } | null => {
  const s = aL - T.mata;
  if (s <= 0) return null;
  if (aL <= T_IMP) {
    const k = s / (T_IMP - T.mata);
    return { p: [lerp(BOCA0[0], INF_C[0], k), lerp(BOCA0[1], INF_C[1], k)], ang: MIRA };
  }
  const d = aL - T_IMP;
  return { p: [INF_C[0] + VEL_BALA * d, lerp(INF_C[1], BALA_Y, c01(d / 0.06))], ang: d < 0.06 ? MIRA * (1 - d / 0.06) : 0 };
};

/** projétil do plano C: câmera lenta até "o", depois volta a toda e bate no 1º escudo */
const BX_SLOW0 = 1990, VEL_SLOW = 700;
const BX_ESCUDO = DOM_X(0) - 29 * S - 22 - 32; // nariz da cápsula encosta no escudinho
const balaCx = (a: number) => {
  if (a < FIM_SLOW) return BX_SLOW0 + (a - CUT_BC) * VEL_SLOW;
  const x1 = BX_SLOW0 + (FIM_SLOW - CUT_BC) * VEL_SLOW;
  return lerp(x1, BX_ESCUDO, entrada(c01((a - FIM_SLOW) / (T_ESC - FIM_SLOW))));
};

/** quanto a Florinha i do dominó já tombou (graus) */
const domAng = (i: number, aL: number) => {
  const t = DOM_T(i);
  if (i === N_DOM - 1) {
    // a última: leva o esbarrão, balança, suspira… e tomba sozinha em "barriga"
    const tEsb = T_ESC + i * 0.085;
    const bal = aL > tEsb ? 16 * Math.exp(-4.2 * (aL - tEsb)) * Math.sin((aL - tEsb) * 13) : 0;
    if (aL < t) return bal;
    return 88 * Math.pow(c01((aL - t) / 0.42), 2.2);
  }
  if (aL < t) return 0;
  const q = c01((aL - t) / DOM_QUEDA);
  const quica = aL > t + DOM_QUEDA ? -6 * Math.exp(-9 * (aL - t - DOM_QUEDA)) * Math.abs(Math.sin((aL - t - DOM_QUEDA) * 18)) : 0;
  return 88 * q * q + quica;
};
const domPouso = (i: number) => DOM_T(i) + (i === N_DOM - 1 ? 0.42 : DOM_QUEDA);

/* ------------------------------------------------------------------ CÂMERA */
const camera = (a: number): { cam: Cam; tr: Pt } => {
  let cam: Cam;
  if (a < CUT_AB) {
    // A: close no Capitão (push-in) → crash zoom no rosto em "escuta"
    const base = camEntre(a, T.ini - 0.1, T.escuta - 0.08, { z: 1.55, x: 950, y: 706 }, { z: 1.76, x: 972, y: 692 });
    const zc = acao(a, T.escuta + 0.02, 0, 1, { prep: 0.1, dur: 0.09, recuo: 0.12, sobra: 0.08, assenta: 0.32 });
    const dz = Math.max(0, a - T.escuta) * 0.05;
    cam = { z: lerp(base.z!, 2.38, zc) + dz, x: lerp(base.x!, 962, zc), y: lerp(base.y!, 640, zc), rot: lerp(0, -1.5, zc) };
  } else if (a < CUT_BC) {
    // B: geral da mira; push pro alvo; acompanha a Infecta voando
    const c0 = camEntre(a, CUT_AB, T.mata - 0.02, { z: 1.12, x: 1228, y: 702 }, { z: 1.2, x: 1290, y: 706 });
    const c1 = camEntre(a, T_IMP + 0.15, T_IMP + 0.65, c0, { z: 1.17, x: 1420, y: 690 });
    cam = a < T_IMP + 0.15 ? c0 : c1;
    cam = { ...cam, x: cam.x! + Math.max(0, a - T_IMP - 0.65) * 18, z: cam.z! + Math.max(0, a - T_IMP - 0.65) * 0.015 };
  } else if (a < FIM_SLOW) {
    // C: bullet time colado no projétil (tilt holandês)
    const bx = balaCx(a);
    cam = { z: 1.72 - (a - CUT_BC) * 0.08, x: bx + 175, y: 742, rot: -2.6 };
  } else if (a < T_ESC + 0.05) {
    // a câmera dispara junto com o tiro até o 1º escudo
    const slow: Cam = { z: 1.72 - (FIM_SLOW - CUT_BC) * 0.08, x: balaCx(FIM_SLOW) + 175, y: 742, rot: -2.6 };
    cam = camEntre(a, FIM_SLOW, T_ESC + 0.02, slow, { z: 1.46, x: 2620, y: 770, rot: 0 }, (x) => saida(x));
  } else {
    // dominó: acompanha a onda → abre no plano geral da vila vazia
    const d0 = camEntre(a, T_ESC + 0.08, T_ESC + 0.85, { z: 1.46, x: 2620, y: 770 }, { z: 1.32, x: 3000, y: 760 });
    const d1 = camEntre(a, T.defendia + 0.25, T.barriga + 0.85, d0, { z: 0.98, x: 2560, y: 600 });
    cam = a < T.defendia + 0.25 ? d0 : d1;
    cam = { ...cam, z: cam.z! + Math.max(0, a - (T.barriga + 0.85)) * 0.04 };
  }
  const tr = tremor(a, [T.mata], 10, 0.3);
  const t2 = tremor(a, [T_IMP], 22, 0.45), t3 = tremor(a, [T_ESC], 26, 0.5), t4 = tremor(a, [T.infeccao], 9, 0.3);
  return { cam, tr: [tr[0] + t2[0] + t3[0] + t4[0], tr[1] + t2[1] + t3[1] + t4[1]] };
};

/* ------------------------------------------------------------------ PLANO A · "não escuta" */
const PlanoA: React.FC<{ a: number }> = ({ a }) => {
  // Capitão: braços cruzados → aperta o abafador ("Mas") → solta ("não") → puxa os óculos ("escuta")
  const ab = a < T.nao ? acao(a, T.mas + 0.12, 0, 1, { prep: 0.12, dur: 0.1, recuo: 0.1, sobra: 0.06, assenta: 0.25 }) : ir(a, T.nao, T.nao + 0.12, 1, 0);
  const abC = c01(ab);
  const cruzE: Pt = [44, -128], cruzD: Pt = [-40, -118];
  const kE: Pt = [-104, -244], kD: Pt = [104, -244];
  let maoE: Pt = [lerp(cruzE[0], kE[0], abC), lerp(cruzE[1], kE[1], abC)];
  let maoD: Pt = [lerp(cruzD[0], kD[0], abC), lerp(cruzD[1], kD[1], abC)];
  // "não": a mão D sobe até os óculos na testa e puxa pra baixo em "escuta"
  const sobeMao = ir(a, T.nao + 0.02, T.escuta - 0.04, 0, 1) * (1 - ir(a, T.escuta + 0.18, T.escuta + 0.5, 0, 1));
  const puxa = ir(a, T.escuta - 0.04, T.escuta + 0.08, 0, 1, saida);
  if (a > T.nao) {
    const alvo: Pt = [lerp(52, 60, puxa), lerp(-322, -236, puxa)];
    maoD = [lerp(maoD[0], alvo[0], sobeMao), lerp(maoD[1], alvo[1], sobeMao)];
  }
  const oc = acao(a, T.escuta + 0.02, 0, 1, { prep: 0.06, dur: 0.07, recuo: 0.12, sobra: 0.12, assenta: 0.25 });
  const curtindo = abC > 0.5;
  const exprCap = a < T.mas + 0.1 ? "bravo" : curtindo ? "sono" : "determinado";
  const bob = curtindo ? Math.sin((a - T.mas) * Math.PI * 2 * 2.1) * 4 : 0;
  const sCap: [number, number] = [1, respira(a, 0, 0.015)];
  // squash de "pose" quando os óculos batem
  const sq = amassa(a, [T.escuta + 0.09], 0.06, 0.3);

  // Florinhas: imploram (tagarelam, pulam, placa) → em "escuta" pulam pra trás assustadas
  const susto = mola(a, T.escuta + 0.06, 14, 7);
  const flor = FA.map((f, i) => {
    const lado = f.x < CAP_X ? -1 : 1;
    const assust = a > T.escuta + 0.06;
    const pulo = i === 3 && !assust ? -Math.abs(Math.sin(a * 8.5)) * 34 : 0;
    const est: EstadoFlorinha = i === 1 ? "placa" : i === 2 && !assust ? "mao" : "vivo";
    const fala0 = 16.6 + i * 0.13;
    const boca = assust ? 0 : tagarela(a, fala0, T.nao + 0.05, 13 + i * 2);
    const expr = assust ? (i % 2 ? "panico" : "surpresa") : i === 0 ? "triste" : i === 3 ? "bravo" : "fala";
    const olhar: Pt = assust ? [-lado * 0.3, -0.7] : [-lado * 0.55, -0.85];
    const x = f.x + lado * 26 * susto;
    const sqF = amassa(a, [T.escuta + 0.06], 0.18, 0.3);
    return (
      <Em key={i} x={x} y={CHAO + pulo} s={S}>
        <Florinha a={a} tipo={f.tipo} seed={f.seed} estado={est} placa="OUVE A GENTE!" expr={expr} olhar={olhar} boca={boca}
          vira={-lado * 0.45} incl={assust ? lado * 8 * susto : Math.sin(a * 6 + i) * 3} escudo={0} s={[sqF[0], sqF[1] * respira(a, i)]} />
        {assust && i % 2 === 0 && <Suor x={lado * 40} y={-170} s={1.2} rot={lado * 20} />}
      </Em>
    );
  });

  // Glóbi (canto, espiando): estende o microfone pro Capitão → vira pra câmera e narra, apontando pra ele
  const viraCam = ir(a, T.anti - 0.1, T.anti + 0.15, 0, 1);
  const gMaoD: Pt = [lerp(170, 62, viraCam), lerp(-170, -82, viraCam)];
  const gAng = lerp(60, -22, viraCam);
  const glo = (
    <Em x={520} y={1085 + Math.sin(a * 3) * 3} s={1}>
      <GlobiReporter a={a} vira={lerp(0.45, 0.1, viraCam)} expr={viraCam > 0.5 ? (a > T.escuta ? "maroto" : "neutro") : "feliz"}
        olhar={viraCam > 0.5 ? [0, 0] : [0.8, -0.7]} pisca={piscar(a, 41)} boca={viraCam > 0.5 ? tagarela(a, F5.de, F5.ate) : 0}
        maoD={gMaoD} angMic={gAng} maoE={viraCam > 0.5 ? [190, -150] : [-110, -100]} dedoE={viraCam > 0.5} lenco={Math.sin(a * 2) * 6} s={[1, respira(a, 3)]} />
    </Em>
  );
  // moradoras do fundo assistindo
  const fundo = [{ x: 610, seed: 21, tipo: "bacilo" as TipoFlorinha }, { x: 1320, seed: 22, tipo: "coco" as TipoFlorinha }].map((f, i) => (
    <Em key={i} x={f.x} y={860} s={0.62}>
      <Florinha a={a} tipo={f.tipo} seed={f.seed} expr={a > T.escuta ? "medo" : "triste"} olhar={[i ? -0.6 : 0.6, -0.4]} escudo={0} />
    </Em>
  ));
  const naRua = (
    <g>
      {fundo}
      {flor.slice(0, 2)}
      <Em x={CAP_X} y={CHAO} s={S}>
        <g transform={`scale(${sq[0]} ${sq[1]})`}>
          <CapitaoCapsula a={a} pose="base" abafador={ab} oculos={oc} expr={exprCap} olhar={curtindo ? [0, 0] : a < T.mas ? [0, 0.7] : [0, 0.2]}
            incl={bob} maoE={maoE} maoD={maoD} fechaE={0.8} fechaD={a > T.nao ? 0.3 : 0.8} s={sCap} />
        </g>
      </Em>
      {flor.slice(2)}
    </g>
  );
  return (
    <g>
      <VilaFlora a={a} estado="vida" px={camera(a).cam.x! - 960} naRua={naRua} naFrente={glo} />
      {/* balões das Florinhas (antes do Capitão apertar mais forte) */}
      <g transform={`translate(${FA[0].x - 150} 640)`} opacity={1 - ir(a, T.nao - 0.1, T.nao + 0.1, 0, 1)}>
        <BalaoFala texto="EI, MOÇO!" a={a} t={16.98} rabo={[50, 70]} tam={26} />
      </g>
      <g transform={`translate(${FA[3].x + 60} 640)`} opacity={1 - ir(a, T.nao - 0.1, T.nao + 0.1, 0, 1)}>
        <BalaoFala texto={"A GENTE\nTE PROTEGE!"} a={a} t={T.mas + 0.1} rabo={[-50, 90]} tam={24} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ PLANO B · tiro certeiro na Infecta */
const PlanoB: React.FC<{ a: number; aL: number }> = ({ a, aL }) => {
  const fogo = T.mata;
  const recuo = aL > fogo - 0.03 ? acao(aL, fogo, 0, 1, { prep: 0.03, dur: 0.05, recuo: 0, sobra: 0, assenta: 0.2 }) * (1 - c01((aL - fogo - 0.18) / 0.5)) : 0;
  const disparo = aL > fogo ? c01((aL - fogo) / 1.4) : 0;
  const mira = MIRA + Math.sin(aL * 3) * 0.6 * c01(fogo - aL) + (aL > fogo ? -6 * Math.exp(-5 * (aL - fogo)) : 0);
  const bz = capitaoBazuca(mira, recuo);
  const laserDe = W(bz.laser);
  const liga = ir(aL, CUT_AB + 0.05, T.ele + 0.06, 0, 1);
  const trava = ir(aL, T.ele + 0.04, T.ele + 0.2, 0, 1, saida);
  const laserOn = aL < fogo;
  // satisfação depois do ✓: assopra o cano (vira pro público)
  const satisfeito = a > T.infeccao + 0.1;
  const cap = (
    <Em x={CAP_X} y={CHAO} s={S}>
      <CapitaoCapsula a={aL} pose={aL > fogo ? "disparo" : "mira"} angMira={mira} recuo={recuo} disparo={disparo} municao={aL > fogo ? 4 : 5}
        oculos={1} vira={0.32} expr={satisfeito ? "maroto" : recuo > 0.3 ? "bravo" : "determinado"} s={[1, respira(aL, 0, 0.012)]} />
    </Em>
  );

  // Infecta: trama → vê o ponto vermelho no peito → toma o tiro (hit-stop) → voa girando → KO
  const voo = aL > T_IMP ? arco(aL, T_IMP, T_IMP + 0.5, [INF_X, CHAO], [INF_POUSO, CHAO], 250, (x) => x) : null;
  const pousou = aL >= T_IMP + 0.5;
  const ix = voo ? voo[0] : INF_X, iy = voo ? voo[1] : CHAO;
  const giro = voo && !pousou ? 720 * c01((aL - T_IMP) / 0.5) : 0;
  const sqI = aL >= T_IMP && aL < T_IMP + 0.05 ? [1.25, 0.72] as [number, number] : amassa(aL, [T_IMP + 0.5], 0.25, 0.35);
  const viuDot = aL > T.ele + 0.06;
  const infecta = (
    <Em x={ix} y={iy} s={S}>
      <g transform={`rotate(${giro} 0 -99)`}>
        <Infecta a={aL} seed={4} pose={aL >= T_IMP ? (pousou ? "ko" : "voa") : viuDot ? "base" : "trama"}
          expr={aL >= T_IMP ? undefined : viuDot ? "medo" : "maroto"} olhar={viuDot ? [0, 0.9] : [-0.8, 0]}
          maoE={viuDot && aL < T_IMP ? [-60, -150] : undefined} maoD={viuDot && aL < T_IMP ? [60, -150] : undefined} s={sqI} />
      </g>
      {viuDot && aL < T_IMP && <Suor x={70} y={-190} s={1.3} rot={20} />}
      {pousou && <Tontura a={a} x={0} y={-230} r={70} n={4} tam={1.1} />}
    </Em>
  );

  // Florinhas do grupo: suspeitam da vizinha → se jogam no chão antes do tiro → comemoram no ✓ → uma percebe o tiro seguindo
  const abaixa = acao(aL, T.mata - 0.1, 0, 1, { prep: 0.1, dur: 0.06, recuo: 0.12, sobra: 0.1, assenta: 0.25 });
  const levanta = ir(a, T.infeccao + 0.02, T.infeccao + 0.2, 0, 1, saida);
  const dk = abaixa * (1 - levanta);
  const grupo = GB.map((f, i) => {
    const lado = f.x < INF_X ? -1 : 1;
    const festa = a > T.infeccao + 0.05;
    const percebe = i === 3 && a > T.e - 0.42;
    const hop = festa && !percebe ? -Math.abs(Math.sin((a - T.infeccao) * 9 + i)) * 30 : 0;
    const sqG = amassa(a, [T.infeccao + 0.2], 0.15, 0.3);
    const sy = lerp(1, 0.37, dk) * sqG[1], sx = lerp(1, 1.3, dk) * sqG[0];
    const expr = percebe ? "surpresa" : festa ? "ri" : dk > 0.3 ? "panico" : viuDot ? "medo" : "neutro";
    const olhar: Pt = percebe ? [1, -0.1] : festa ? [0, -0.3] : viuDot ? [-lado * 0.9, 0.2] : [-0.8, 0];
    return (
      <Em key={i} x={f.x} y={CHAO + hop} s={S}>
        <Florinha a={aL + i * 0.3} tipo={f.tipo} seed={f.seed} estado={festa && !percebe ? "mao" : "vivo"} expr={expr} olhar={olhar}
          vira={percebe ? 0.5 : lado * 0.3} incl={dk > 0.2 ? 0 : festa ? 0 : lado * 6 * c01((aL - 19.55) / 0.3)} escudo={0}
          maoE={dk > 0.3 ? [-24, -178] : undefined} maoD={dk > 0.3 ? [26, -176] : undefined} s={[sx, sy]} />
        {percebe && <text x={40} y={-235} fontFamily="Lon" fontSize={70} fill={C.amarelo} stroke={C.linha} strokeWidth={8} paintOrder="stroke"
          transform={`scale(${mola(a, T.e - 0.4, 14, 7)})`}>?</text>}
      </Em>
    );
  });
  // Florinhas do close agora escondidas atrás do Capitão: tapam os ouvidos no BLAM, comemoram no ✓
  const atras = FA.slice(0, 3).map((f, i) => {
    const x = [690, 772, 852][i];
    const tapa = aL > fogo - 0.05 && a < T.infeccao + 0.05;
    const festa = a > T.infeccao + 0.05;
    const rostoY = f.tipo === "coco" ? -100 : -112;
    return (
      <Em key={i} x={x} y={866 - (festa ? Math.abs(Math.sin((a - T.infeccao) * 8 + i * 1.3)) * 22 : 0)} s={0.7}>
        <Florinha a={aL + i} tipo={f.tipo} seed={f.seed} estado={festa ? "mao" : "vivo"} expr={festa ? "ri" : tapa ? "medo" : "surpresa"}
          pisca={tapa ? 1 : undefined} olhar={[0.8, 0]} vira={0.4} escudo={0}
          maoE={tapa ? [-56, rostoY] : undefined} maoD={tapa && !festa ? [56, rostoY] : undefined} />
      </Em>
    );
  });
  const fundo = [{ x: 1180, seed: 31, tipo: "bacilo" as TipoFlorinha }, { x: 1930, seed: 32, tipo: "coco" as TipoFlorinha }, { x: 2075, seed: 33, tipo: "bacilo" as TipoFlorinha }].map((f, i) => (
    <Em key={i} x={f.x} y={805} s={0.55}>
      <Florinha a={aL + i * 0.7} tipo={f.tipo} seed={f.seed} expr={aL > fogo && a < T.infeccao ? "medo" : a > T.infeccao ? "feliz" : "neutro"} olhar={[-0.7, 0]} escudo={0}
        estado={a > T.infeccao + 0.1 && i !== 1 ? "mao" : "vivo"} />
    </Em>
  ));
  // projétil + FX
  const bala = balaB(aL);
  const fx = (
    <g>
      {laserOn && <MiraLaser de={laserDe} ate={[INF_C[0], INF_C[1] + 4]} a={a} liga={liga} trava={trava} tam={S} />}
      {bala && bala.p[0] < 2250 && (
        <g transform={`translate(${bala.p[0]} ${bala.p[1]})`}>
          <ProjetilCapsula a={a} rot={bala.ang} vel={1} tam={0.9 * S} />
        </g>
      )}
      <Estrela a={a} t={T_IMP} x={INF_C[0] - 20} y={INF_C[1]} r={150} seed={5} quadros={4} />
    </g>
  );
  // Glóbi espiando no canto: se encolhe no BLAM, comemora no ✓, percebe o tiro seguindo
  const gFesta = a > T.infeccao + 0.05 && a < T.e - 0.42;
  const gPercebe = a >= T.e - 0.42;
  const gSq = amassa(aL, [fogo], 0.14, 0.35);
  const glo = (
    <Em x={560} y={1062} s={1}>
      <GlobiReporter a={a} vira={0.35} expr={gPercebe ? "surpresa" : gFesta ? "ri" : aL > fogo ? "medo" : "neutro"}
        olhar={gPercebe ? [1, -0.2] : [0.9, -0.2]} pisca={aL > fogo && aL < fogo + 0.3 ? 1 : piscar(a, 43)}
        maoD={[150, -150]} angMic={48} maoE={gFesta ? [-70, -300 + Math.sin(a * 18) * 12] : [-110, -100]} fechaE={gFesta ? 1 : 0.5}
        lenco={Math.sin(a * 2.4) * 6} s={[gSq[0], gSq[1] * respira(a, 5)]} />
    </Em>
  );
  const kc = kCarimbo(a, T.infeccao);
  return (
    <g>
      <VilaFlora a={a} estado="vida" px={camera(a).cam.x! - 960} naRua={<g>{fundo}{atras}{cap}{grupo}{infecta}{fx}</g>} naFrente={glo} />
      {kc !== null && (
        <g transform={`translate(${INF_POUSO - 90} 560)`}>
          <CarimboTexto k={kc} texto="INFECÇÃO" icone="check" cor={CP3.verdeCheck} rot={-9} tam={1.05} seed={8} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ PLANOS C+D · bullet time → dominó → vila vazia */
const PlanoCD: React.FC<{ a: number; aL: number }> = ({ a, aL }) => {
  const slow = a < FIM_SLOW;
  // --- projétil
  const bx = balaCx(a);
  const voando = a < T_ESC;
  const wob = slow ? Math.sin(a * 5) * 3 : 0;
  const balaVoo = voando ? (
    <g>
      {slow && [0, 1, 2, 3, 4, 5].map((k) => {
        const per = 0.14, nasc = Math.floor((a - CUT_BC) / per) * per + CUT_BC - k * per;
        const x0 = BX_SLOW0 + (nasc - CUT_BC) * VEL_SLOW - 30;
        return nasc >= CUT_BC - 0.3 ? <g key={k} transform={`translate(${x0} ${BALA_Y})`}><AnelBala idade={a - nasc} tam={0.9} /></g> : null;
      })}
      <g transform={`translate(${bx} ${BALA_Y + wob})`}>
        <ProjetilCapsula a={slow ? a * 0.25 : a} rot={wob * 0.4} vel={slow ? 0.6 : 1} tam={0.9 * S} />
      </g>
    </g>
  ) : null;
  // depois do impacto: a cápsula vazia ricocheteia girando e cai na rua
  const rico = aL > T_ESC ? arco(aL, T_ESC, T_ESC + 0.6, [BX_ESCUDO, BALA_Y], [BX_ESCUDO - 170, 935], 210) : null;
  const balaCaida = rico ? (
    <g transform={`translate(${rico[0]} ${rico[1]}) rotate(${aL < T_ESC + 0.6 ? -(aL - T_ESC) * 1500 : 180 + balanco(aL, [T_ESC + 0.6], 14, 2.5, 4)})`}>
      <MunicaoCapsula comp={76 * 0.9 * S} larg={30 * 0.9 * S} />
    </g>
  ) : null;
  const choque = (
    <g>
      <Estrela a={a} t={T_ESC} x={BX_ESCUDO + 30} y={BALA_Y} r={130} seed={7} quadros={4} />
      <Faiscas a={a} t={T_ESC + 4 / 30} x={BX_ESCUDO + 30} y={BALA_Y} n={14} tam={0.7} ang={-120} abre={120} seed={9} />
    </g>
  );

  // --- parede de escudos → dominó → anjinhos
  const dom = Array.from({ length: N_DOM }, (_, i) => {
    const x = DOM_X(i), tipo = DOM_TIPO(i), seed = 20 + i;
    const ang = domAng(i, aL), tp = domPouso(i);
    const vePerto = a > CUT_BC + 0.35 + i * 0.03;
    const ultima = i === N_DOM - 1;
    const aliviada = ultima && aL > T_ESC + 0.6 && aL < DOM_T(i);
    const tPuf = tp + 0.04;
    const corpoVisivel = aL < tPuf + 0.06;
    let expr: "determinado" | "medo" | "panico" | "tonto" | "feliz" | "surpresa" = vePerto ? (i < 3 ? "panico" : "medo") : "determinado";
    if (ang > 20) expr = "tonto";
    if (aliviada) expr = aL > T.defendia + 0.15 ? "feliz" : "surpresa";
    const treme = vePerto && ang < 5 ? Math.sin(a * 47 + i) * 1.6 : 0;
    const corpo = corpoVisivel ? (
      <Em key={"c" + i} x={x + treme} y={CHAO} s={S}>
        <g transform={`rotate(${ang} 20 0)`}>
          <Florinha a={aL + i * 0.37} tipo={tipo} seed={seed} cor={i % 2 ? "amarela" : "menta"} escudo={ang > 40 ? 0.6 : 1} vira={-0.45}
            expr={expr} olhar={aliviada ? [0.5, -0.6] : [-1, 0]} pisca={ang > 20 ? 1 : undefined} />
        </g>
        {vePerto && ang < 10 && !aliviada && i % 3 === 0 && <Suor x={-46} y={-196} s={1.1} rot={-18} />}
      </Em>
    ) : null;
    // anjinho: nasce do corpo caído e sobe; depois de "barriga" sobe pro céu de vez
    const tA = tPuf;
    const sobe = c01((aL - tA) / 2.1);
    const extra = Math.max(0, aL - (tA + 1.4)) * 140;
    const anjo = aL > tA ? (
      <Em key={"a" + i} x={x + 72 + Math.sin(aL * 1.7 + i) * 10} y={CHAO - extra} s={S}>
        <Florinha a={aL + i} tipo={tipo} seed={seed} cor={i % 2 ? "amarela" : "menta"} estado="anjo" sobe={sobe} vira={0.2} />
      </Em>
    ) : null;
    return (
      <g key={i}>
        {corpo}
        <g transform={`translate(${x + 80} ${CHAO})`}><PoeiraTombo a={aL} t={tp} tam={0.8} seed={i} /></g>
        <g transform={`translate(${x + 72} ${CHAO - 60})`}><PufAnjo a={aL} t={tPuf} tam={0.8} seed={i + 2} /></g>
        {anjo}
      </g>
    );
  });

  // --- a onda final: todo mundo da rua e das casinhas vira anjinho
  const anjoOnda = (key: string, x: number, y: number, s: number, tipo: TipoFlorinha, seed: number, tP: number, vivo: React.ReactNode) => {
    if (aL < tP) return <g key={key}>{vivo}</g>;
    const sobe = c01((aL - tP) / 1.8), extra = Math.max(0, aL - tP - 1.2) * 150;
    return (
      <g key={key}>
        <g transform={`translate(${x} ${y - 50 * s})`}><PufAnjo a={aL} t={tP} tam={s} seed={seed} /></g>
        <Em x={x + Math.sin(aL * 1.9 + seed) * 8} y={y - extra} s={s}>
          <Florinha a={aL + seed} tipo={tipo} seed={seed} estado="anjo" sobe={sobe} />
        </Em>
      </g>
    );
  };
  const susto = a > T.e + 0.2;
  const moradoras = BG.map((f, i) => anjoOnda("bg" + i, f.x, 805, 0.55, f.tipo, f.seed, ondaT(f.x),
    <Em x={f.x} y={805} s={0.55}>
      <Florinha a={aL + i * 0.5} tipo={f.tipo} seed={f.seed} escudo={0} expr={aL > T_ESC ? "panico" : susto ? "medo" : "neutro"}
        olhar={[f.x < 2400 ? 0.7 : -0.7, 0]} estado={aL > T.defendia && i % 3 === 1 ? "bandeira" : "vivo"} />
    </Em>,
  ));
  const casas = CASAS_ANJO.flatMap((x, i) => [0, 1].map((k) => {
    const tP = ondaT(x) + 0.12 + k * 0.18;
    if (aL < tP) return null;
    const sobe = c01((aL - tP) / 1.6), extra = Math.max(0, aL - tP - 1.0) * 160;
    const sd = 50 + i * 2 + k;
    return (
      <Em key={"h" + i + k} x={x + (k ? 46 : -40)} y={790 - extra} s={0.5}>
        <Florinha a={aL + sd} tipo={k ? "coco" : "bacilo"} seed={sd} estado="anjo" sobe={sobe} />
      </Em>
    );
  }));
  // grupo do plano B (continua lá, à esquerda) + a Infecta KO
  const grupo = GB.map((f, i) => anjoOnda("gb" + i, f.x, CHAO, S, f.tipo, f.seed, ondaT(f.x),
    <Em x={f.x} y={CHAO} s={S}>
      <Florinha a={aL + i * 0.3} tipo={f.tipo} seed={f.seed} escudo={0} expr={aL > T_ESC ? "panico" : "surpresa"} olhar={[1, -0.1]} vira={0.5} />
    </Em>,
  ));
  const infKO = (
    <Em x={INF_POUSO} y={CHAO} s={S}>
      <Infecta a={aL} seed={4} pose="ko" />
      <Tontura a={a} x={0} y={-230} r={70} n={4} tam={1.1} />
    </Em>
  );

  // --- Glóbi: pula em câmera lenta (o tiro passa por baixo) → assiste ao dominó → tira o capacete no peito
  const agacha = ir(a, CUT_BC + 0.15, T.junto + 0.1, 0, 0.7) * (1 - ir(a, T.junto + 0.1, T.junto + 0.18, 0, 1));
  const tSalto = T.junto + 0.12;
  let yJ = 0;
  if (a > tSalto && a < FIM_SLOW) yJ = -128 * saida(c01((a - tSalto) / (balaCxInv(GLOBI_C) - tSalto)));
  if (a >= FIM_SLOW) yJ = -128 * (1 - Math.pow(c01((a - FIM_SLOW) / 0.13), 2));
  const pousoG = FIM_SLOW + 0.13;
  const sqG = a < tSalto ? [1 + agacha * 0.1, 1 - agacha * 0.12] as [number, number] : amassa(a, [pousoG], 0.25, 0.35);
  const noAr = a > tSalto && a < pousoG;
  const respeito = ir(a, T.barriga + 0.12, T.barriga + 0.5, 0, 1);
  const tiraCap = a > T.barriga + 0.12;
  const gMaoD: Pt = noAr ? [150, -250 + Math.sin(a * 6) * 10] : tiraCap ? [lerp(20, 12, respeito), lerp(-330, -150, respeito)] : a > pousoG ? [74, -232] : [120, -110];
  const gMaoE: Pt = noAr ? [-150, -260 + Math.cos(a * 6) * 10] : tiraCap ? [-104, -70] : a > pousoG ? [-74, -230] : [-110, -110];
  const capSolto = tiraCap ? (
    <g transform={`translate(-6 ${lerp(70, 44, respeito)})`}><CapacetePressSolto rot={lerp(0, -14, respeito)} s={lerp(1, 0.7, respeito)} /></g>
  ) : null;
  const gExpr = tiraCap ? "triste" : a > pousoG ? "medo" : noAr ? "medo" : a > CUT_BC + 0.15 ? "surpresa" : "neutro";
  const glo = (
    <Em x={GLOBI_C} y={CHAO + yJ} s={S}>
      <GlobiReporter a={slow ? a * 0.3 : a} vira={a > pousoG ? 0.45 : -0.35} expr={gExpr} olhar={a > pousoG ? [1, -0.3] : [-1, 0.1]}
        pisca={tiraCap && respeito > 0.6 ? 1 : slow ? 0 : piscar(a, 47)} boca={noAr ? 0.7 + Math.sin(a * 3) * 0.1 : 0}
        agacha={a < tSalto ? agacha : noAr ? 0.15 : 0} microfone="E" capacete={!tiraCap} maoD={gMaoD} maoE={gMaoE} fechaD={0.8}
        lenco={noAr ? 30 + Math.sin(a * 2) * 6 : Math.sin(a * 2.4) * 8} s={sqG} objD={capSolto} />
      {tiraCap && <g transform="translate(-26 -178)"><Lagrima p={c01((a - T.barriga - 0.45) / 0.8)} /></g>}
      {a > pousoG && a < pousoG + 0.45 && <Suor x={-80} y={-300} s={1.2} rot={-25} />}
    </Em>
  );

  const k = ir(a, T.barriga, T.barriga + 0.75, 0, 1);
  const cam = camera(a).cam;
  const naRua = (
    <g>
      {casas}
      {moradoras}
      {grupo}
      {infKO}
      {balaCaida}
      {glo}
      {dom}
      {balaVoo}
      {choque}
    </g>
  );
  return (
    <VilaFlora a={a} de="vida" para="vazio" k={k} px={cam.x! - 960} bandeiras={ir(a, T.barriga + 0.3, T.barriga + 1.05, 0, 1)} naRua={naRua} />
  );
};
/** quando o tiro em câmera lenta passa no x dado */
function balaCxInv(x: number) { return CUT_BC + (x - BX_SLOW0) / VEL_SLOW; }

/* ------------------------------------------------------------------ CENA */
export const Cena3: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(T.fim + 0.6, Math.max(T.ini - 0.12, aG));
  const aL = congela(a, a < CUT_BC ? [T_IMP] : [T_ESC], 4); // hit-stop do plano (a fala segue)
  const { cam, tr } = camera(a);
  const plano = a < CUT_AB ? "A" : a < CUT_BC ? "B" : "CD";
  const tarja = ir(a, CUT_BC, CUT_BC + 0.25, 0, 1) * (1 - ir(a, FIM_SLOW, FIM_SLOW + 0.12, 0, 1));
  return (
    <g>
      <rect width={1920} height={1080} fill="#f3d6d0" />
      <Camera cam={cam} tremor={tr}>
        {plano === "A" && <PlanoA a={a} />}
        {plano === "B" && <PlanoB a={a} aL={aL} />}
        {plano === "CD" && <PlanoCD a={a} aL={aL} />}
      </Camera>
      {/* clarões: boca da bazuca e impactos */}
      <Flash a={a} t={T.mata} quadros={2} op={0.45} cor="#fff4c8" />
      <Flash a={a} t={T_IMP} quadros={3} op={0.42} />
      <Flash a={a} t={T_ESC} quadros={3} op={0.45} />
      <TarjaCinema k={tarja} />
      {/* títulos (terço de cima) */}
      {plano === "A" && <TituloImpacto a={a} t={T.escuta + 0.06} texto="NÃO ESCUTA!" destaque="ESCUTA!" cor="#ff8a1f" y={170} tam={118} sai={CUT_AB - 0.02} />}
      {plano === "CD" && <TituloImpacto a={a} t={T_ESC + 0.1} texto="E O EXÉRCITO JUNTO" destaque="EXÉRCITO" cor="#8fe6b9" y={168} tam={104} rot={-2} />}
      {plano === "CD" && slow(a) && (
        <g opacity={tarja}>
          <text x={1830} y={60} textAnchor="end" fontFamily="Lon" fontSize={42} fill="#fffaf3" letterSpacing={4}>
            CÂMERA LENTA ●
          </text>
        </g>
      )}
    </g>
  );
};
const slow = (a: number) => a < FIM_SLOW;
