// EP. 02 · CENA 3 — "1: MÚSCULO" (15,8–29 s). O MOTOR é plantado aqui (aceso nele) e pago na cena 6 (acende nela).
// Planos (tempo global, ancorado em palavra()):
//  A  15,8 → "Um: músculo": palco, ELE faz pose de fortão no "músculo", a carta 1 cai do HUD, vira (MÚSCULO) e o carimbo
//     "1 · MÚSCULO" bate no topo à direita; Glóbi (lupa) espia o muque dele. A janela de raio-X abre no peito e a câmera MERGULHA.
//  B  casa de máquinas DELE, viva: fornalha rugindo, esteira, contador rolando, 10 Muques cada um numa atividade.
//  C  "Em média": TELA DIVIDIDA (zigue-zague) ELE lotado x ELA vazia (3 acordados + 2 dormindo = planta a cena 6);
//     rótulos à mão; "mais músculo": 3 Muques caem do alto no lado dele (pop + amassa), fileira de chamas 5 → 8 vs 3.
//  D  "músculo é motor": close no Muque de óculos na REDE, chama forte, MedidorKcal girando sozinho, "MOTOR";
//     "até parado": boceja e cochila, chama segue; rótulo à mão + Glóbi com lupa impressionado.
//  E  "Ele deita no sofá": sala de estar, ELE se joga no sofá (antecipação → pulo em arco → amassa, hit-stop, almofada voa),
//     "lá dentro": raio-X na barriga (fornalha, almoço entrando e virando chama, contador subindo, Muque faz joinha);
//     cochila (Zzz), o contador continua; Glóbi passa balançando a cabeça.
import React from "react";
import { C, Cam, Camera, Pt, acao, amassa, arco, balanco, c01, camEntre, congela, entrada, ir, lerp, mola, piscar, respira, saida, suave, tremor } from "../../base";
import { Brilhinho, Carimbo, Estrela, Faiscas, LinhasVelocidade, RotuloMao, TituloImpacto } from "../../fx";
import { CENAS, palavra } from "../roteiro";
import { Palco, PalcoFrente } from "../../cenarios/palco";
import { BocaFornalha, MAQ, MaquinasFrente, MaquinasFundo, Rede, esteiraPonto } from "../../cenarios/casaMaquinas";
import { ESTAR, EstarFrente, SalaEstarFundo, Sofa } from "../../cenarios/salaEstar";
import { Ele } from "../../personagens/ele";
import { Globi } from "../../personagens/globi";
import { Muque } from "../../personagens/muque";
import { CartaNum, IconeChama, MedidorKcal, PratoCheio } from "../../props2";
import { ControleRemoto } from "../../props2b";
import { Divisoria, Lupa, MuqueAtivo, MuqueCfg, Muques, Odometro, Poeira, ziguePts, zigueLado } from "./c3_pecas";

/* ------------------------------------------------------------------ TEMPOS (palavras) */
const T0 = CENAS.c3[0];
const UM = palavra("um:");
const MUSC = palavra("músculo", 1); // 16,43 "Um: músculo."
const MEDIA = palavra("média,");
const DELE = palavra("dele");
const MAIS = palavra("mais", 1);
const MUSC2 = palavra("músculo", 2); // 19,93 "mais músculo."
const MUSC3 = palavra("músculo", 3); // 21,13 "E músculo é motor"
const MOTOR = palavra("motor", 1); // 21,74
const ENERGIA = palavra("energia");
const ATE = palavra("até");
const DEITA = palavra("deita");
const SOFA = palavra("sofá…");
const LA = palavra("lá");
const QUEIMA = palavra("queima");
const ALMOCO = palavra("almoço");
const SOZINHO = palavra("sozinho.");
const FIM = CENAS.c3[1];

// cortes
const MERG0 = MUSC + 0.4, MERG1 = MERG0 + 0.42; // mergulho pelo peito
const DIV0 = MEDIA - 0.05, DIV1 = DIV0 + 0.42; // divisória entra
const SAI0 = MUSC3 - 0.2, SAI1 = MUSC3 + 0.14; // divisória sai e a câmera cai na rede
const CORTE_SALA = 24.3;

/* ------------------------------------------------------------------ PLANO A · palco + carta + ELE fortão */
const ES = 1.2;
const ELE_A: Pt = [600, 905];
const JAN_A: Pt = [ELE_A[0], ELE_A[1] - 152 * ES];
const CARTA_A: Pt = [1330, 480];

const camA = (a: number): Cam => {
  const c0: Cam = { z: 1, x: 960, y: 540 }, c1: Cam = { z: 1.07, x: 900, y: 560 };
  const c = camEntre(a, T0 - 0.3, MERG0, c0, c1);
  if (a <= MERG0) return c;
  const k = c01((a - MERG0) / (MERG1 - MERG0));
  const zz = (c.z ?? 1) * Math.pow(18 / (c.z ?? 1), entrada(k));
  return { z: zz, x: lerp(c.x ?? 960, JAN_A[0], saida(k)), y: lerp(c.y ?? 540, JAN_A[1], saida(k)) };
};

const PlanoA: React.FC<{ a: number }> = ({ a }) => {
  const cam = camA(a);
  const forte = a < MUSC - 0.25 ? 0 : acao(a, MUSC, 0, 1, { prep: 0.2, recuo: 0.25 }) * (0.9 + 0.1 * Math.sin(a * 7));
  const sqE = amassa(a, [MUSC + 0.12], 0.1, 0.35);
  // carta 1: sai do HUD (canto sup. esq.), arco, pousa e vira
  const POUSO = UM - 0.08;
  const [cx, cy, cang] = arco(a, T0 - 0.25, POUSO, [260, 60], CARTA_A, 160, (x) => x * x * 0.4 + x * 0.6);
  const voando = a < POUSO;
  const cs = voando ? lerp(0.35, 1, c01((a - (T0 - 0.25)) / (POUSO - T0 + 0.25))) : 1;
  const crot = voando ? (cang - 30) * 0.4 + (1 - c01((a - T0 + 0.25) / 0.6)) * -300 : balanco(a, [POUSO], 6, 2.4, 3.5);
  const csq = amassa(a, [POUSO], 0.14, 0.3);
  const vira = ir(a, UM + 0.05, UM + 0.42, 0, 1, saida);
  const [tx, ty] = tremor(a, [MUSC], 9, 0.35);
  const jan = a > MERG0 - 0.18;
  const jAbre = ir(a, MERG0 - 0.18, MERG0 + 0.05, 0, 1);
  return (
    <g>
      <Camera cam={cam} tremor={[tx, ty]}>
        <Palco a={a} holofote={[ELE_A[0], 905]} />
        <g transform={`translate(${ELE_A[0]} ${ELE_A[1]}) scale(${ES})`}>
          <Ele a={a} expr={forte > 0.4 ? "maroto" : a < UM ? "feliz" : "surpresa"} pisca={piscar(a, 4)} olhar={forte > 0.4 ? [0.8, -0.2] : [0.6, -0.1]} forte={forte}
            s={[sqE[0], sqE[1] * respira(a, 1, 0.012)]} vira={0.15} janela={jan ? <JanelaFogo a={a} /> : undefined} janelaAbre={jAbre} />
        </g>
        {/* carta */}
        <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${crot.toFixed(1)}) scale(${(cs * csq[0]).toFixed(3)} ${(cs * csq[1]).toFixed(3)})`}>
          <CartaNum num={1} vira={vira} a={a} brilha={ir(a, MUSC, MUSC + 0.3, 0, 0.7) * (1 - ir(a, MUSC + 0.5, MUSC + 1, 0, 0.5))} />
        </g>
        <PalcoFrente a={a} />
        {/* Glóbi espiando o muque com a lupa (canto inf. direito) */}
        <g transform={`translate(${1705 - 40 * mola(a, T0 + 0.1, 9, 6)} ${1120 - 120 * mola(a, T0 + 0.1, 9, 6)}) scale(0.78)`}>
          <Globi expr={forte > 0.5 ? "surpresa" : "feliz"} pisca={piscar(a, 7)} olhar={[-1, -0.2]} vira={-0.35} maoD={[-140, -260]} fechaD={0.85}
            objD={<Lupa rot={-30} a={a} />} maoE={[-120, -110]} incl={-6} lenco={balanco(a, [T0 + 0.1], 14)} sombra={false} />
        </g>
        <Estrela a={a} t={POUSO} x={CARTA_A[0]} y={CARTA_A[1] + 150} r={110} quadros={2} />
        <Brilhinho a={a} t={UM + 0.4} x={CARTA_A[0] + 60} y={CARTA_A[1] - 120} tam={0.9} />
      </Camera>
      <Carimbo a={a} t={MUSC} texto="1 · MÚSCULO" x={1440} y={150} rot={-6} tam={1.25} cor="#e8232f" sai={MERG0 + 0.05} />
      {a > MUSC && a < MUSC + 0.6 && <LinhasVelocidade a={a} tipo="radial" x={ELE_A[0]} y={JAN_A[1] - 120} r={420} n={22} op={0.5 * (1 - c01((a - MUSC) / 0.6))} />}
    </g>
  );
};

/** conteúdo da janela de raio-X durante o mergulho: o brilho da fornalha lá dentro */
const JanelaFogo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-60} y={-60} width={120} height={120} fill="#4a160e" />
    <circle r={30} fill="#ffb347" opacity={0.85} filter="url(#glowP)" />
    <circle r={20 + 2 * Math.sin(a * 20)} fill="#fff3b0" />
  </g>
);

/* ------------------------------------------------------------------ CASA DE MÁQUINAS DELE */
// mundo inteiro (plano B) — 10 Muques, cada um numa atividade
const MUQ_B: MuqueCfg[] = [
  { x: 230, y: 930, s: 0.9, atv: "flexa", seed: 1 },
  { x: 470, y: 945, s: 1, atv: "corre", seed: 2 },
  { x: 715, y: 938, s: 0.9, atv: "carrega", seed: 3, vira: 0.4 },
  { x: 1235, y: 945, s: 0.95, atv: "danca", seed: 4 },
  { x: 1490, y: 500, s: 0.78, atv: "polichinelo", seed: 5 },
  { x: 1720, y: 500, s: 0.78, atv: "aponta", seed: 6 },
  { x: 1960, y: 500, s: 0.78, atv: "aquece", seed: 7 },
  { x: 110, y: 1095, s: 1.2, atv: "joinha", seed: 8 },
  { x: 1830, y: 1100, s: 1.2, atv: "flexa", seed: 9, chama: 1.25 },
];
// lado dele na tela dividida (mundo visível x ≈ 345…1575): mais gente perto
const MUQ_C: MuqueCfg[] = [
  { x: 470, y: 945, s: 1, atv: "corre", seed: 2 },
  { x: 715, y: 938, s: 0.9, atv: "carrega", seed: 3, vira: 0.4 },
  { x: 1235, y: 945, s: 0.95, atv: "danca", seed: 4 },
  { x: 1440, y: 500, s: 0.78, atv: "polichinelo", seed: 5 },
  { x: 1560, y: 1090, s: 1.1, atv: "flexa", seed: 9, chama: 1.25 },
  { x: 430, y: 1110, s: 1.1, atv: "joinha", seed: 8 },
  { x: 1050, y: 1080, s: 1.0, atv: "acena", seed: 10 },
];
// os 3 que caem em "mais músculo"
const CAI: (MuqueCfg & { t: number })[] = [
  { x: 860, y: 1020, s: 1.0, atv: "flexa", seed: 11, t: MAIS - 0.02 },
  { x: 1340, y: 1050, s: 1.0, atv: "joinha", seed: 12, t: MAIS + 0.14 },
  { x: 620, y: 1060, s: 1.05, atv: "danca", seed: 13, t: MUSC2 + 0.02 },
];
// lado dela (mesma sala, mais vazia): 3 acordados de chama baixa + 2 DORMINDO (chama 0) — plantam a cena 6
const MUQ_ELA: MuqueCfg[] = [
  { x: 470, y: 945, s: 1, atv: "boceja", seed: 2, chama: 0.55 },
  { x: 1235, y: 945, s: 0.95, atv: "parado", seed: 4, chama: 0.6, expr: "neutro" },
  { x: 1480, y: 500, s: 0.78, atv: "aquece", seed: 6, chama: 0.5 },
  { x: 820, y: 1075, s: 1.0, atv: "dorme", seed: 3, chama: 0 },
  { x: 1150, y: 1090, s: 1.0, atv: "dorme", seed: 5, chama: 0 },
];

const REDE_M: Pt = [1650, 880]; // origem do Muque deitado na rede
const MEDIDOR: Pt = [1450, 622];

/** valor do contador de kcal dele (sempre rolando) */
const kcalEle = (a: number) => 12480 + (a - T0) * 9.5;

const MuqueRede: React.FC<{ a: number; chama: number; boceja?: number; dorme?: boolean; expr?: React.ComponentProps<typeof Muque>["expr"] }> = ({ a, chama, boceja = 0, dorme = false, expr }) => {
  const sw = 10 * Math.sin(a * 1.4);
  return (
    <g transform={`translate(${(REDE_M[0] + sw * 1.15).toFixed(1)} ${REDE_M[1]}) rotate(${(sw * 0.25).toFixed(2)}) scale(${MAQ.escalaMuque})`}>
      <Muque rede oculos a={a} chama={chama} dorme={dorme} expr={expr ?? (boceja > 0.1 ? "sono" : dorme ? "sono" : "feliz")} boca={boceja} s={[1, respira(a, 0, 0.03, 2.2)]} />
    </g>
  );
};

/** a sala dele inteira (mundo). `lista` = Muques; `cai` = os 3 que caem; `close` = plano da rede (esconde a passarela). */
const SalaEle: React.FC<{ a: number; lista: MuqueCfg[]; cai?: boolean; close?: boolean; chamaRede?: number; boceja?: number; dorme?: boolean; medidor?: boolean; exprRede?: React.ComponentProps<typeof Muque>["expr"] }> = ({
  a, lista, cai = false, close = false, chamaRede = 1.1, boceja = 0, dorme = false, medidor = false, exprRede,
}) => {
  const fogo = 1.15 + 0.12 * Math.sin(a * 3.1);
  return (
    <g>
      <MaquinasFundo a={a} dono="ele" fogo={fogo} contador={kcalEle(a)} esteira={1.3} itens={5} />
      {medidor && (
        <g transform={`translate(${MEDIDOR[0]} ${MEDIDOR[1]}) scale(0.62)`}>
          <MedidorKcal gira={0.86 + 0.07 * Math.sin(a * 5.3) + 0.03 * Math.sin(a * 17)} valor={kcalEle(a) * 0.1 % 10000} a={a} />
        </g>
      )}
      <Rede a={a} carga={1} />
      <MuqueRede a={a} chama={chamaRede} boceja={boceja} dorme={dorme} expr={exprRede} />
      {/* beirada da rede por cima das costas do Muque (ele afunda no pano) */}
      <clipPath id="c3redeBeira"><rect x={1300} y={REDE_M[1] - 18} width={700} height={300} /></clipPath>
      <g clipPath="url(#c3redeBeira)"><Rede a={a} carga={1} /></g>
      <Muques a={a} lista={close ? [] : lista} />
      {cai && CAI.map((m, i) => <MuqueCai key={i} a={a} m={m} />)}
      <MaquinasFrente a={a} dono="ele" fogo={fogo} />
    </g>
  );
};

/** Muque que cai do teto: estica na queda, amassa no pouso, poeira e estrelinha */
const MuqueCai: React.FC<{ a: number; m: MuqueCfg & { t: number } }> = ({ a, m }) => {
  const DUR = 0.34;
  const t0 = m.t - DUR;
  if (a < t0) return null;
  const caindo = a < m.t;
  const p = c01((a - t0) / DUR);
  const y = caindo ? lerp(-420, m.y, p * p) : m.y;
  const sq = caindo ? ([0.85, 1.22] as Pt) : amassa(a, [m.t], 0.34, 0.45);
  const rot = caindo ? (1 - p) * (m.seed! % 2 ? 40 : -40) : 0;
  return (
    <g>
      <Poeira a={a} t={m.t} x={m.x} y={m.y} tam={m.s} cor="#f0a070" seed={m.seed} />
      <g transform={`translate(${m.x} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${m.s})`}>
        <MuqueAtivo a={a} atv={caindo || a < m.t + 0.35 ? "parado" : m.atv} seed={m.seed} chama={1.1} sq={sq} expr={caindo ? "surpresa" : a < m.t + 0.35 ? "ri" : undefined} />
      </g>
      <Estrela a={a} t={m.t} x={m.x} y={m.y - 30} r={90} quadros={2} seed={m.seed} />
      <Brilhinho a={a} t={m.t + 0.05} x={m.x} y={m.y - 330 * m.s} tam={0.6} n={3} seed={m.seed} />
    </g>
  );
};

/** sala dela (mundo) para a tela dividida */
const SalaElaC: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <MaquinasFundo a={a} dono="ela" fogo={0.5 + 0.05 * Math.sin(a * 2)} contador={8215 + (a - T0) * 2.2} esteira={0.45} itens={2} />
    <Rede a={a} carga={0.2} />
    <Muques a={a} lista={MUQ_ELA} />
    <MaquinasFrente a={a} dono="ela" fogo={0.5} />
  </g>
);

/* ------------------------------------------------------------------ PLANOS B · C · D (casa de máquinas) */
const ZS = 0.78; // zoom de cada metade
const CAM_ELE_SPLIT: Cam = { z: ZS, x: 960 + 480 / ZS, y: 560 };
const CAM_ELA_SPLIT: Cam = { z: ZS, x: 960 - 480 / ZS, y: 560 };
const CAM_CLOSE0: Cam = { z: 2.0, x: 1660, y: 800 };
const CAM_CLOSE1: Cam = { z: 2.16, x: 1672, y: 790 };

const camEle = (a: number): Cam => {
  if (a < DIV0) return camEntre(a, MERG0 + 0.1, DIV0, { z: 1.22, x: 960, y: 560, rot: -3 }, { z: 1.02, x: 960, y: 545, rot: 0 }, saida);
  if (a < SAI0) return camEntre(a, DIV0, DIV1, { z: 1.02, x: 960, y: 545 }, CAM_ELE_SPLIT, saida);
  if (a < SAI1 + 0.2) return camEntre(a, SAI0, SAI1 + 0.2, CAM_ELE_SPLIT, CAM_CLOSE0, (x) => suave(x));
  return camEntre(a, SAI1 + 0.2, CORTE_SALA, CAM_CLOSE0, CAM_CLOSE1);
};

const PlanoMaq: React.FC<{ a: number }> = ({ a }) => {
  // posição da divisória (x na tela)
  const divX = a < DIV0 ? 2300 : a < SAI0 ? lerp(2300, 960, saida(c01((a - DIV0) / (DIV1 - DIV0)))) : lerp(960, 2400, entrada(c01((a - SAI0) / (SAI1 - SAI0))));
  const split = divX < 2250;
  const close = a > SAI0;
  const pts = ziguePts(divX, 28, 120);
  const cE = camEle(a);
  const hitsCai = CAI.map((m) => m.t);
  const trC = tremor(a, hitsCai, 10, 0.3);
  const trM = tremor(a, [MOTOR], 12, 0.4);
  const tr: Pt = [trC[0] + trM[0], trC[1] + trM[1]];
  // rede: chama forte no "motor", boceja em "até", cochila em "parado"
  const chamaRede = !close ? 1.05 : a < MOTOR - 0.1 ? 1.1 : 1.1 + 0.45 * mola(a, MOTOR, 10, 6);
  const boc = a > ENERGIA && a < ATE + 0.1 ? Math.sin(c01((a - ENERGIA) / (ATE + 0.1 - ENERGIA)) * Math.PI) : 0;
  const dorme = a > ATE + 0.15;
  // ELA desliza junto com a divisória
  const elaDx = divX - 960;
  const nEle = 5 + CAI.filter((m) => a >= m.t).length;
  return (
    <g>
      <defs>
        <clipPath id="c3esq"><path d={zigueLado(pts, -1)} /></clipPath>
        <clipPath id="c3dir"><path d={zigueLado(pts, 1)} /></clipPath>
      </defs>
      <g clipPath={split ? "url(#c3esq)" : undefined}>
        <Camera cam={cE} tremor={tr}>
          <SalaEle a={a} lista={a < DIV0 ? MUQ_B : MUQ_C} cai={a > MAIS - 0.5 && !close} close={close} chamaRede={chamaRede} boceja={boc} dorme={dorme}
            medidor={close} exprRede={a > MOTOR && a < MOTOR + 0.7 ? "ri" : undefined} />
        </Camera>
      </g>
      {split && (
        <g clipPath="url(#c3dir)">
          <g transform={`translate(${elaDx.toFixed(1)} 0)`}>
            <Camera cam={CAM_ELA_SPLIT}><SalaElaC a={a} /></Camera>
          </g>
        </g>
      )}
      {split && <Divisoria pts={pts} />}
      {/* rótulos à mão + fileiras de chama */}
      {split && !close && (
        <g>
          <RotuloMao a={a} t={DELE - 0.15} texto="ELE" x={760} y={230} tam={92} cor="#ffd27a" rot={-5} />
          <RotuloMao a={a} t={DELE + 0.1} texto="ELA" x={1480 + elaDx} y={230} tam={92} cor="#ffc4d6" rot={4} />
          <FileiraChamas a={a} n={nEle} x={760} y={318} t0={DELE} />
          <FileiraChamas a={a} n={3} x={1480 + elaDx} y={318} t0={DELE + 0.25} fracas />
        </g>
      )}
      {/* Glóbi espia do lado dela, de olho na chuva de Muques */}
      {split && !close && (
        <g transform={`translate(${1790 + elaDx} ${1130 - 110 * mola(a, DIV1, 9, 6)}) scale(0.62)`}>
          <Globi expr={a > MAIS && a < MUSC2 + 0.9 ? "surpresa" : "feliz"} pisca={piscar(a, 9)} olhar={[-1, -0.4]} vira={-0.4} maoD={[-120, -250]} objD={<Lupa rot={-40} a={a} />} sombra={false} lenco={balanco(a, [DIV1], 12)} />
        </g>
      )}
      {close && <PlanoRedeOverlay a={a} cam={cE} />}
    </g>
  );
};

/** fileira de chaminhas (contagem visual de "motores") */
const FileiraChamas: React.FC<{ a: number; n: number; x: number; y: number; t0: number; fracas?: boolean }> = ({ a, n, x, y, t0, fracas }) => {
  const W = 64;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const ti = i < 5 ? t0 + i * 0.07 : CAI[i - 5].t;
        const m = mola(a, ti, 14, 7);
        if (m <= 0) return null;
        const xx = x + (i - (n - 1) / 2) * W;
        return <g key={i} transform={`translate(${xx.toFixed(1)} ${y}) scale(${(m * (fracas ? 0.34 : 0.44)).toFixed(3)})`}><IconeChama a={a + i * 0.3} brilha={!fracas} cor={fracas ? "#ffb08a" : undefined} /></g>;
      })}
    </g>
  );
};

/** textos e Glóbi do close da rede (em coordenadas de tela) */
const PlanoRedeOverlay: React.FC<{ a: number; cam: Cam }> = ({ a, cam }) => {
  const z = cam.z ?? 1;
  const tela = (p: Pt): Pt => [960 + (p[0] - (cam.x ?? 960)) * z, 540 + (p[1] - (cam.y ?? 540)) * z];
  const chamaPt = tela([REDE_M[0] - 112, REDE_M[1] - 185]);
  const gEnt = mola(a, ENERGIA - 0.1, 9, 6);
  return (
    <g>
      <g transform="translate(1268 200)">
        {a > MOTOR && <g transform={`scale(${(0.95 * mola(a, MOTOR + 0.05, 14, 7)).toFixed(3)})`}><IconeChama a={a} /></g>}
      </g>
      <TituloImpacto a={a} t={MOTOR} texto="MOTOR" x={1530} y={205} tam={150} cor={C.amarelo} destaque="MOTOR" rot={-4} />
      <RotuloMao a={a} t={ATE} texto="gasta até parado!" x={940} y={250} tam={66} alvo={[chamaPt[0] + 36, chamaPt[1] + 30]} cor="#fff3b0" curva={0.25} />
      {/* Glóbi com a lupa, impressionado (canto inf. esquerdo) */}
      <g transform={`translate(${250} ${1440 - 480 * gEnt}) scale(0.95)`}>
        <Globi expr={a > ATE ? "surpresa" : "feliz"} pisca={piscar(a, 12)} olhar={[1, -0.6]} vira={0.4} maoD={[150, -280]} fechaD={0.85} objD={<Lupa rot={25} a={a} />}
          maoE={[-130, -150]} incl={6} lenco={balanco(a, [ENERGIA - 0.1], 14)} sombra={false} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ PLANO E · sala de estar */
const PULO = DEITA + 0.1; // sai do chão
const POUSO_E = SOFA; // cai no sofá
const ELE_PE: Pt = [400, ESTAR.sofa.chao];
const DEIT: Pt = [1030, ESTAR.sofa.assento];
const JAN_D: Pt = [-60, -84]; // janela na pose deitada (escala 1, relativo à origem)
const ABRE = LA; // janela abre
const kcalSofa = (a: number) => (a < ABRE ? 0 : 1240 + (a - ABRE) * 95 + 260 * c01((a - QUEIMA) / 0.5));

const PlanoSala: React.FC<{ a: number }> = ({ a }) => {
  const at = congela(a, [POUSO_E], 3); // hit-stop no pouso
  const afunda = at < POUSO_E ? 0 : 0.72 + 0.4 * Math.exp(-5 * (at - POUSO_E)) * Math.cos((at - POUSO_E) * 16);
  const dip = afunda * 46 * Math.exp(-Math.pow((DEIT[0] - 1000) / 230, 2));
  const O: Pt = [DEIT[0], DEIT[1] + dip];
  const jan: Pt = [O[0] + JAN_D[0] * ES, O[1] + JAN_D[1] * ES];
  // câmera: abre na sala, acompanha o pulo, depois mergulha na barriga
  const c0: Cam = { z: 1.06, x: 820, y: 600 }, c1: Cam = { z: 1.12, x: 960, y: 640 }, c2: Cam = { z: 2.55, x: jan[0] + 40, y: jan[1] - 20 }, c3: Cam = { z: 2.7, x: jan[0] + 30, y: jan[1] - 26 };
  const cam = at < POUSO_E + 0.3 ? camEntre(at, CORTE_SALA, POUSO_E + 0.3, c0, c1) : at < ABRE + 0.4 ? camEntre(at, ABRE - 0.3, ABRE + 0.4, c1, c2, saida) : camEntre(at, ABRE + 0.4, FIM + 0.3, c2, c3);
  const tr = tremor(a, [POUSO_E], 16, 0.4);
  // almofada E voa com o impacto e volta
  const voo = at > POUSO_E && at < POUSO_E + 0.7 ? Math.sin(((at - POUSO_E) / 0.7) * Math.PI) * 240 : 0;
  const rotAlm = at > POUSO_E ? (at < POUSO_E + 0.7 ? -260 * ((at - POUSO_E) / 0.7) : 0) + balanco(at, [POUSO_E + 0.7], 18, 2.4, 3) : 0;
  const dorme = a > ALMOCO - 0.1;
  const jAbre = ir(a, ABRE, ABRE + 0.35, 0, 1, saida);
  let ele: React.ReactNode;
  if (at < PULO) {
    const ag = ir(at, CORTE_SALA, PULO, 0, 1); // antecipação: agacha
    ele = (
      <g transform={`translate(${ELE_PE[0]} ${ELE_PE[1]}) scale(${ES})`}>
        <Ele a={a} expr={ag > 0.3 ? "maroto" : "feliz"} pisca={piscar(a, 6)} olhar={[0.9, 0.3]} vira={0.35} s={[1 + 0.1 * ag, 1 - 0.15 * ag]}
          maoE={[-100, -130 + 30 * ag]} maoD={[110, -170 + 40 * ag]} fechaD={0.9} objD={<g transform="rotate(-20) scale(0.55)"><ControleRemoto a={a} /></g>} />
      </g>
    );
  } else if (at < POUSO_E) {
    const fim: Pt = [O[0] + 150 * ES, O[1] - 48];
    const [x, y] = arco(at, PULO, POUSO_E, ELE_PE, fim, 230, (u) => u);
    const rot = ir(at, PULO, POUSO_E, -8, -90, (u) => u * u * (1.2 - 0.2 * u));
    ele = (
      <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${ES})`}>
        <Ele a={a} expr="ri" s={[0.92, 1.12]} maoE={[-130, -300]} maoD={[130, -300]} passo={0.7} sombra={false} fechaD={0.9}
          objD={<g transform="rotate(-20) scale(0.55)"><ControleRemoto a={a} /></g>} />
      </g>
    );
  } else {
    const sq = amassa(at, [POUSO_E], 0.24, 0.5);
    const aperta = a > QUEIMA + 0.3 && a < QUEIMA + 0.5 ? 1 : 0;
    ele = (
      <g transform={`translate(${O[0]} ${O[1].toFixed(1)}) scale(${(ES * sq[0]).toFixed(3)} ${(ES * sq[1] * respira(a, 2, dorme ? 0.03 : 0.012, dorme ? 1.6 : 2.2)).toFixed(3)})`}>
        <Ele a={a} pose="deitado" expr={dorme ? "sono" : at < POUSO_E + 0.4 ? "ri" : "feliz"} zzz={dorme} pisca={dorme ? 1 : piscar(a, 2)} olhar={[0.4, 0.6]}
          janela={a > ABRE - 0.05 ? <Barriga a={a} /> : undefined} janelaAbre={jAbre}
          maoD={[112, -22 + (dorme ? 6 * Math.sin(a * 1.6) : 0)]} fechaD={0.9}
          objD={<g transform="rotate(168) scale(0.5)"><ControleRemoto a={a} aperta={aperta} /></g>} />
      </g>
    );
  }
  // posição do odômetro na tela, colado à janela
  const z = cam.z ?? 1;
  const jt: Pt = [960 + (jan[0] - (cam.x ?? 960)) * z, 540 + (jan[1] - (cam.y ?? 540)) * z];
  const rJ = 50 * ES * z;
  const odoIn = mola(a, ABRE + 0.35, 12, 6);
  // Glóbi passa e balança a cabeça
  const gIn = ir(a, SOZINHO - 0.2, SOZINHO + 0.35, 0, 1, saida);
  const gx = lerp(2150, 1610, gIn), anda = gIn < 1 && gIn > 0;
  const nao = a > SOZINHO + 0.35 ? Math.sin((a - SOZINHO - 0.35) * 13) : 0;
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <SalaEstarFundo a={a} />
        <Sofa a={a} afunda={afunda} onde={1000} almofadas={[{ dx: -30 + (voo > 0 ? -60 : 0), dy: -voo, rot: rotAlm }]} />
        {ele}
        <EstarFrente a={a} />
        <Estrela a={a} t={POUSO_E} x={O[0] - 60} y={O[1] - 40} r={160} quadros={3} />
        <Poeira a={at} t={POUSO_E} x={O[0]} y={O[1] + 10} tam={1.3} cor="#cfe8c4" />
      </Camera>
      {a > ABRE && (
        <g transform={`translate(${(jt[0] + rJ + 215).toFixed(1)} ${(jt[1] - rJ * 0.55).toFixed(1)}) scale(${(odoIn * 1.25).toFixed(3)}) rotate(4)`}>
          <Odometro valor={kcalSofa(a)} a={a} treme={c01((a - QUEIMA) * 2) * (1 - c01((a - QUEIMA - 0.8) * 2)) + 0.2} />
        </g>
      )}
      {a > ABRE + 0.35 && (
        <g opacity={c01((a - ABRE - 0.35) * 4)}>
          <path d={`M${(jt[0] + rJ * 0.82).toFixed(1)} ${(jt[1] - rJ * 0.4).toFixed(1)} Q${(jt[0] + rJ + 40).toFixed(1)} ${(jt[1] - rJ * 0.6).toFixed(1)} ${(jt[0] + rJ + 52).toFixed(1)} ${(jt[1] - rJ * 0.55).toFixed(1)}`} stroke={C.linha} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d={`M${(jt[0] + rJ * 0.82).toFixed(1)} ${(jt[1] - rJ * 0.4).toFixed(1)} Q${(jt[0] + rJ + 40).toFixed(1)} ${(jt[1] - rJ * 0.6).toFixed(1)} ${(jt[0] + rJ + 52).toFixed(1)} ${(jt[1] - rJ * 0.55).toFixed(1)}`} stroke="#bdfbff" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}
      <Faiscas a={a} t={QUEIMA + 0.02} x={jt[0]} y={jt[1] - rJ * 0.1} n={16} tam={1.1} ang={-90} abre={140} />
      {gIn > 0 && (
        <g transform={`translate(${gx.toFixed(1)} ${1125 + (anda ? -Math.abs(Math.sin(a * 11)) * 14 : 0)}) scale(0.95)`}>
          <Globi expr={nao !== 0 ? "nojo" : "surpresa"} pisca={piscar(a, 13)} vira={anda ? -0.5 : 0.45 * nao} incl={anda ? -6 : 5 * nao} olhar={[-0.9, -0.5]} passo={anda ? Math.sin(a * 11) : 0}
            maoE={[-150, -250]} maoD={[140, -130]} fechaE={0.1} lenco={balanco(a, [SOZINHO + 0.35], 16) + nao * 10} sombra={false} />
        </g>
      )}
    </g>
  );
};

/** interior da janela de raio-X na barriga (deitado: gira +90 pra ficar de pé na tela). Raio útil 50. */
const Barriga: React.FC<{ a: number }> = ({ a }) => {
  const K = 0.19, CX = 975, CY = 650;
  const fogo = a < QUEIMA ? 1.05 : 1.05 + 0.45 * Math.exp(-2.5 * (a - QUEIMA)) + 0.15;
  const u = ir(a, LA + 0.25, QUEIMA, 0.5, 1.02, (x) => x);
  const [px, py, pg] = esteiraPonto(u);
  const thumb = a > LA + 0.55;
  return (
    <g transform="rotate(90)">
      <g transform={`scale(${K}) translate(${-CX} ${-CY})`}>
        <MaquinasFundo a={a} dono="ele" fogo={fogo} contador={kcalEle(a)} itens={0} esteira={1.4} />
        {a < QUEIMA + 0.05 && <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${pg.toFixed(1)}) scale(0.62)`}><PratoCheio a={a} come={0.15} vapor={1} /></g>}
        <BocaFornalha a={a} dono="ele" fogo={fogo} />
        <g transform={`translate(1150 905) scale(1.0)`}>
          <MuqueAtivo a={a} atv={thumb ? "joinha" : "parado"} seed={8} chama={1.2} expr={thumb ? (a > QUEIMA ? "ri" : "piscadinha") : "feliz"} olhar={[-0.6, 0]} />
        </g>
        <g transform={`translate(790 905) scale(0.9)`}><MuqueAtivo a={a} atv="flexa" seed={3} chama={1.2} /></g>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ CENA */
export const Cena3: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(Math.max(aG, T0 - 0.35), FIM + 0.45);
  if (a >= CORTE_SALA) return <PlanoSala a={a} />;
  if (a < MERG0) return <PlanoA a={a} />;
  // mergulho: o plano A continua, e a casa de máquinas aparece dentro da janela que cresce até cobrir a tela
  if (a < MERG1) {
    const cam = camA(a);
    const z = cam.z ?? 1;
    const sx = 960 + (JAN_A[0] - (cam.x ?? 960)) * z, sy = 540 + (JAN_A[1] - (cam.y ?? 540)) * z;
    const r = 50 * ES * z;
    return (
      <g>
        <PlanoA a={a} />
        <clipPath id="c3merg"><circle cx={sx.toFixed(1)} cy={sy.toFixed(1)} r={r.toFixed(1)} /></clipPath>
        <g clipPath="url(#c3merg)">
          <g transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${(0.6 + 0.4 * c01((a - MERG0) / (MERG1 - MERG0))).toFixed(3)}) translate(-960 -540)`}>
            <PlanoMaq a={a} />
          </g>
        </g>
      </g>
    );
  }
  return <PlanoMaq a={a} />;
};
