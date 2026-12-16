// EP. 02 · CENA 6 — A OBJEÇÃO (60,1–70,3 s). Paga o MOTOR plantado na cena 3: as chamas-piloto dos Muques DELA acendem.
// Planos (tempo global, ancorado em palavra()):
//  A  "Então ela tá condenada?": sala de estar, ELA no sofá abraçando a almofada, nuvenzinha de chuva na cabeça, olhando o
//     pratinho no braço do sofá. "Não.": Glóbi PULA na frente (antecipação fora do quadro → arco → amassa + hit-stop),
//     mão espalmada, Carimbo "NÃO." gigante; ele se vira e SOPRA a nuvem pra fora; ela se anima.
//  B  "Desses três": as 3 cartas caem lado a lado no palco; TAMANHO e HORMÔNIOS ganham corrente + cadeado e ficam CINZA
//     ("fixos de fábrica"); "músculo": MÚSCULO brilha, sobe e cresce; "mudar": selo "MUDA" + seta pra cima pulando.
//  C  "Treino de força": ELA com faixa levanta o halter (agacha → sobe → amassa no topo), Glóbi-personal apita "PRIII!".
//  D  "liga mais motor": a janela de raio-X abre na barriga dela e a câmera MERGULHA na casa de máquinas DELA: Muques
//     dormindo acordam e as chamas acendem em CASCATA 1-2-3-4-5 (Brilhinho + "fuf"), um Muque novo chega correndo e acende
//     a dele, a fornalha RUGE (0,5 → 1,3), Glóbi comemora com confete.
import React from "react";
import { C, Cam, Camera, Pt, acao, amassa, arco, balanco, c01, camEntre, congela, entrada, ir, lerp, mola, piscar, respira, saida, tagarela, tremor } from "../../base";
import { Brilhinho, Carimbo, Confete, Estrela, Faiscas, RotuloMao } from "../../fx";
import { CENAS, palavra } from "../roteiro";
import { Palco, PalcoFrente } from "../../cenarios/palco";
import { MaquinasFrente, MaquinasFundo, Rede } from "../../cenarios/casaMaquinas";
import { ESTAR, EstarFrente, SalaEstarFundo, Sofa } from "../../cenarios/salaEstar";
import { Ela } from "../../personagens/ela";
import { Globi } from "../../personagens/globi";
import { CartaNum, PratoCheio } from "../../props2";
import { NuvemChuva } from "../../props2b";
import { Apito, MuqueAtivo, Atv, Onoma, Poeira, Sopro } from "./c3_pecas";
import { CartaFixa, MudaSelo, SetaSobe } from "./c6_pecas";

/* ------------------------------------------------------------------ TEMPOS */
const T0 = CENAS.c6[0];
const ENTAO = palavra("então", 2);
const CONDENADA = palavra("condenada?");
const NAO = palavra("não.", 6); // 62,11
const DESSES = palavra("desses");
const TRES = palavra("três,", 3);
const MUSC = palavra("músculo", 4); // 64,15
const UNICO = palavra("único");
const MUDAR = palavra("mudar.");
const TREINO = palavra("treino");
const FORCA = palavra("força");
const LIGA = palavra("liga");
const MOTOR = palavra("motor", 3); // 68,62
const NELA = palavra("nela");
const FIM = CENAS.c6[1];

const CORTE_B = DESSES - 0.06;
const CORTE_C = TREINO - 0.12;
const MERG0 = MOTOR - 0.36, MERG1 = MOTOR + 0.04;

/* ------------------------------------------------------------------ PLANO A · sala: condenada? NÃO. */
const ELA_S = ESTAR.elaSentada; // (1110, 985) s 1.2
const GLOBI_A: Pt = [830, 1012];

const PlanoA: React.FC<{ a: number }> = ({ a }) => {
  const at = congela(a, [NAO], 4);
  const cam = camEntre(a, T0 - 0.3, NAO, { z: 1.3, x: 1095, y: 668 }, { z: 1.42, x: 1070, y: 650 });
  const tr0 = tremor(a, [NAO], 18, 0.42), tr1 = tremor(a, [CONDENADA + 0.12], 5, 0.25);
  const tr: Pt = [tr0[0] + tr1[0], tr0[1] + tr1[1]];
  // ELA: suspira em "Então", afunda em "condenada?", leva susto no "Não.", se anima quando a nuvem vai embora
  const suspiro = Math.exp(-Math.pow((a - ENTAO - 0.35) / 0.25, 2));
  const afunda = ir(a, CONDENADA - 0.1, CONDENADA + 0.4, 0, 1) * (1 - ir(a, NAO, NAO + 0.3, 0, 1));
  const susto = amassa(at, [NAO + 0.02], 0.08, 0.4);
  const sopra = ir(at, NAO + 0.42, NAO + 0.95, 0, 1, (x) => x * x);
  const exprEla = at < NAO ? "triste" : at < NAO + 0.55 ? "surpresa" : "feliz";
  const olharEla: Pt = at < NAO ? [0.75, 0.55] : at < NAO + 0.5 ? [-0.8, 0.3] : [0.2, -0.9];
  // Glóbi: pulo em arco vindo de baixo/esquerda
  const SAI = NAO - 0.3;
  let globi: React.ReactNode = null;
  if (at >= SAI) {
    const voa = at < NAO;
    const [gx, gy] = voa ? arco(at, SAI, NAO, [520, 1420], GLOBI_A, 260, (x) => x) : [GLOBI_A[0], GLOBI_A[1]];
    const sq: Pt = voa ? [0.88, 1.16] : amassa(at, [NAO], 0.26, 0.45);
    const virando = ir(at, NAO + 0.3, NAO + 0.45, 0, 0.55);
    const bochecha = at > NAO + 0.38 && at < NAO + 1.0 ? 1 : 0;
    globi = (
      <g transform={`translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${voa ? -12 : 0})`}>
        <Globi s={[sq[0] * (1 + 0.06 * bochecha), sq[1]]} expr={voa ? "determinado" : bochecha ? "surpresa" : "determinado"} boca={bochecha ? 0.22 : tagarela(a, NAO, NAO + 0.38)}
          pisca={piscar(a, 21)} olhar={bochecha ? [0.7, -0.8] : [0, 0]} vira={virando}
          maoD={bochecha ? [130, -180] : [150, -330]} fechaD={0} maoE={voa ? [-140, -300] : [-130, -140]} fechaE={0.6}
          lenco={balanco(at, [NAO], 22)} sombra={!voa} />
      </g>
    );
  }
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <SalaEstarFundo a={a} luz={0.7} />
        <Sofa a={a} afunda={0.25} onde={ELA_S.x} />
        {/* pratinho no braço do sofá */}
        <g transform={`translate(1328 652) scale(0.42)`}><PratoCheio pequeno come={0.35} a={a} /></g>
        <g transform={`translate(${ELA_S.x} ${ELA_S.y}) scale(${ELA_S.s})`}>
          <Ela pose="sentado" cadeira={false} sombra={false} almofada a={a} expr={exprEla} olhar={olharEla} pisca={at < NAO ? piscar(a, 31) : 0}
            incl={-3 * afunda} s={[susto[0], susto[1] * (1 - 0.03 * afunda + 0.025 * suspiro) * respira(a, 3, 0.012)]}
            rabo={balanco(at, [NAO], 20, 2.4, 3)} raboPonta={balanco(at, [NAO + 0.08], 24, 2.4, 3)} />
        </g>
        <g transform={`translate(${ELA_S.x + 10} ${415 + 18 * afunda}) scale(1.15)`}>
          <NuvemChuva a={a} chove={1 + 0.5 * afunda} sopra={sopra} expr={at > NAO ? "surpresa" : "triste"} />
        </g>
        <Raio a={a} t={CONDENADA + 0.12} x={ELA_S.x + 10} y={455 + 18 * afunda} />
        {globi}
        <Sopro a={a} x={GLOBI_A[0] + 60} y={GLOBI_A[1] - 230} ang={-62} k={at > NAO + 0.38 && at < NAO + 1.0 ? 1 - c01((at - NAO - 0.85) / 0.15) : 0} tam={1.1} />
        <Estrela a={a} t={NAO} x={GLOBI_A[0]} y={GLOBI_A[1] - 10} r={150} quadros={3} />
        <Poeira a={at} t={NAO} x={GLOBI_A[0]} y={GLOBI_A[1]} tam={1.1} cor="#f6e3c8" />
        <EstarFrente a={a} />
      </Camera>
      <Carimbo a={a} t={NAO} texto="NÃO." x={640} y={300} rot={-9} tam={2.3} cor="#e8232f" />
    </g>
  );
};

/* ------------------------------------------------------------------ PLANO B · as 3 cartas */
const PB: Pt[] = [[560, 470], [960, 470], [1360, 470]];
const PB_FIM: { p: Pt; s: number }[] = [{ p: [720, 445], s: 1.34 }, { p: [1265, 505], s: 0.8 }, { p: [1555, 505], s: 0.8 }];

const PlanoB: React.FC<{ a: number }> = ({ a }) => {
  const cam = camEntre(a, CORTE_B, CORTE_C, { z: 1.0, x: 960, y: 540 }, { z: 1.06, x: 950, y: 525 });
  const pousos = [0, 1, 2].map((i) => DESSES + 0.12 + i * 0.12);
  const tr = tremor(a, pousos, 7, 0.25);
  const kM = acao(a, MUSC, 0, 1, { prep: 0.18, recuo: 0.12, sobra: 0.1 });
  const kO = ir(a, MUSC + 0.05, MUSC + 0.5, 0, 1, saida);
  const cartas = [0, 1, 2].map((i) => {
    const t1 = pousos[i], t0 = t1 - 0.3;
    if (a < t0) return null;
    const p = c01((a - t0) / 0.3);
    const base = PB[i];
    const k = i === 0 ? kM : kO;
    const pos: Pt = [lerp(base[0], PB_FIM[i].p[0], k), lerp(base[1], PB_FIM[i].p[1], k)];
    const y = a < t1 ? lerp(-260, pos[1], p * p) : pos[1];
    const sq = a < t1 ? ([0.9, 1.12] as Pt) : amassa(a, [t1], 0.16, 0.32);
    const esc = lerp(1, PB_FIM[i].s, k);
    const rot = a < t1 ? (1 - p) * (i - 1) * 25 : balanco(a, [t1], 5, 2.4, 4) + (i > 0 ? Math.sin(a * 46) * 4 * c01(1 - Math.abs(a - UNICO - 0.2) / 0.25) : 0);
    const cad = i === 0 ? 0 : ir(a, TRES + 0.2 + (i - 1) * 0.14, TRES + 0.85 + (i - 1) * 0.14, 0, 1, (x) => x);
    const cinza = i === 0 ? 0 : ir(a, MUSC - 0.1, MUSC + 0.35, 0, 1);
    return (
      <g key={i} transform={`translate(${pos[0].toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(esc * sq[0]).toFixed(3)} ${(esc * sq[1]).toFixed(3)})`}>
        {i === 0 ? <CartaNum num={1} vira={1} a={a} brilha={c01(mola(a, MUSC, 10, 5))} /> : <CartaFixa num={i + 1} cadeado={cad} cinza={cinza} a={a} />}
      </g>
    );
  });
  const gEnt = mola(a, CORTE_B + 0.1, 9, 6);
  const aponta = a > MUSC - 0.1 && a < MUDAR - 0.1;
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <Palco a={a} holofote={[lerp(960, 720, kM), 900]} />
        <SetaSobe a={a} t={MUDAR} x={470} y={560} />
        {/* ordem: as fixas atrás, a MÚSCULO por cima */}
        {cartas[2]}{cartas[1]}{cartas[0]}
        {pousos.map((t, i) => <Poeira key={i} a={a} t={t} x={PB[i][0]} y={PB[i][1] + 185} tam={0.8} cor="#ffe6d6" />)}
        <Brilhinho a={a} t={MUSC + 0.08} x={PB_FIM[0].p[0] + 110} y={PB_FIM[0].p[1] - 200} tam={1.1} />
        <MudaSelo a={a} t={MUDAR} x={1030} y={300} />
        <PalcoFrente a={a} />
        {/* Glóbi apresentador (canto inf. direito) */}
        <g transform={`translate(${1700} ${1030 + 220 * (1 - gEnt)}) scale(0.82)`}>
          <Globi expr={a > MUDAR ? "ri" : aponta ? "fala" : "feliz"} boca={aponta ? tagarela(a, MUSC, UNICO + 0.6) * 0.7 : 0} pisca={piscar(a, 22)} vira={-0.3}
            olhar={[-1, -0.3]} maoE={aponta ? [-175, -280] : [-130, -130]} dedoE={aponta} fechaE={aponta ? 0.9 : 0.5}
            maoD={a > MUDAR ? [140, -290] : [130, -130]} fechaD={a > MUDAR ? 1 : 0.5} lenco={balanco(a, [MUSC], 12)} />
        </g>
      </Camera>
      <RotuloMao a={a} t={UNICO} texto="fixos de fábrica" x={1410} y={760} tam={52} cor="#e8e4ee" rot={-3} />
    </g>
  );
};

/* ------------------------------------------------------------------ PLANO C · treino de força */
const ELA_C: Pt = [1000, 1035];
const S_C = 1.3;
const JAN_C: Pt = [ELA_C[0], ELA_C[1] - 142 * S_C];
const TOPO = FORCA + 0.24;

const camC = (a: number): Cam => {
  const c = camEntre(a, CORTE_C, MERG0, { z: 1.24, x: 990, y: 735 }, { z: 1.32, x: 1000, y: 728 });
  if (a <= MERG0) return c;
  const k = c01((a - MERG0) / (MERG1 - MERG0));
  return { z: (c.z ?? 1) * Math.pow(20 / (c.z ?? 1), entrada(k)), x: lerp(c.x ?? 960, JAN_C[0], saida(k)), y: lerp(c.y ?? 540, JAN_C[1], saida(k)) };
};

const PlanoC: React.FC<{ a: number }> = ({ a }) => {
  const cam = camC(a);
  const tr = tremor(a, [TOPO], 10, 0.35);
  const ag = a < FORCA ? ir(a, TREINO + 0.15, FORCA, 0, 1) : a < TOPO ? 1 - ir(a, FORCA, TOPO, 0, 1, (x) => x * x) : 0;
  const hl = a < FORCA ? lerp(0, -0.05, ag) : a < TOPO ? ir(a, FORCA, TOPO, 0, 1, (x) => 1 - Math.pow(1 - x, 2)) : 1;
  const sq: Pt = a < FORCA ? [1 + 0.05 * ag, 1 - 0.06 * ag] : a < TOPO ? [0.94, 1.08] : amassa(a, [TOPO], 0.12, 0.45);
  const expr = a < TREINO + 0.15 ? "determinado" : a < TOPO + 0.1 ? "esforco" : "determinado";
  const jAbre = ir(a, LIGA + 0.02, LIGA + 0.28, 0, 1, saida);
  // Glóbi personal apita no "força"
  const apita = a > FORCA - 0.12 && a < FORCA + 0.55;
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <SalaEstarFundo a={a} />
        <Sofa a={a} />
        <g transform={`translate(${ELA_C[0]} ${ELA_C[1]}) scale(${S_C})`}>
          <Ela a={a} expr={expr} halter={Math.max(0, hl)} agacha={ag} faixa suor={0.6} pisca={piscar(a, 8)} s={[sq[0], sq[1] * respira(a, 4, 0.012)]}
            rabo={balanco(a, [TOPO], -24, 2.2, 3)} raboPonta={balanco(a, [TOPO + 0.1], -30, 2.2, 3)} olhar={[0, -0.3]}
            janela={a > LIGA - 0.02 ? <JanelaBrasa a={a} /> : undefined} janelaAbre={jAbre} />
        </g>
        <g transform={`translate(${560} ${1045}) scale(0.85)`}>
          <Globi expr={apita ? "determinado" : a > TOPO + 0.2 ? "ri" : "feliz"} boca={apita ? 0.15 : 0} s={apita ? [1.05, 0.97] : [1, 1]} pisca={piscar(a, 23)} vira={0.4} olhar={[1, -0.5]}
            maoD={apita ? [40, -200] : a > TOPO + 0.2 ? [150, -290] : [130, -130]} fechaD={a > TOPO + 0.2 ? 1 : 0.7}
            objD={apita ? <g transform="translate(-8 -6) rotate(-20) scale(0.8)"><Apito /></g> : undefined} lenco={balanco(a, [FORCA], 12)} />
        </g>
        <Estrela a={a} t={TOPO} x={ELA_C[0]} y={ELA_C[1] - 455 * S_C} r={110} quadros={3} />
        <EstarFrente a={a} />
      </Camera>
      {a < MERG0 + 0.1 && <Onoma a={a} t={FORCA - 0.08} texto="PRIII!" x={500} y={600} tam={74} cor="#7fe0ff" rot={-12} dur={0.8} />}
      {a < MERG0 && <Onoma a={a} t={TOPO + 0.05} texto="UP!" x={1350} y={300} tam={90} cor={C.amarelo} rot={10} dur={0.7} />}
    </g>
  );
};

/** raiozinho cômico saindo da nuvem (2 quadros de clarão + zigue-zague amarelo que some) */
const Raio: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const s = a - t;
  if (s < 0 || s > 0.35) return null;
  const op = 1 - c01((s - 0.2) / 0.15);
  const d = `M${x - 10} ${y} L${x + 22} ${y + 60} L${x - 6} ${y + 66} L${x + 26} ${y + 140}`;
  return (
    <g opacity={op}>
      <path d={d} stroke="#fff3a0" strokeWidth={26} fill="none" strokeLinejoin="round" opacity={0.7} filter="url(#glowP)" />
      <path d={d} stroke={C.linha} strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke="#ffd84a" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

const JanelaBrasa: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-60} y={-60} width={120} height={120} fill="#3e1838" />
    <circle r={24} fill="#ff9ac0" opacity={0.8} filter="url(#glowP)" />
    <circle r={13 + 1.5 * Math.sin(a * 18)} fill="#ffe0f0" />
  </g>
);

/* ------------------------------------------------------------------ PLANO D · casa de máquinas DELA acende */
type MD = { x: number; y: number; s: number; acorda: number; depois: Atv; seed: number };
const CASC = MOTOR + 0.14;
const MD_LISTA: MD[] = [
  { x: 300, y: 950, s: 0.95, acorda: CASC, depois: "flexa", seed: 2 },
  { x: 575, y: 968, s: 1.0, acorda: CASC + 0.16, depois: "joinha", seed: 3 },
  { x: 1345, y: 968, s: 1.0, acorda: CASC + 0.32, depois: "polichinelo", seed: 4 },
  { x: 1615, y: 958, s: 0.95, acorda: CASC + 0.48, depois: "danca", seed: 5 },
  { x: 1560, y: 500, s: 0.78, acorda: CASC + 0.64, depois: "acena", seed: 6 },
];
const ROAR = CASC + 0.82; // a fornalha ruge
const NOVO = { de: NELA - 0.05, chega: ROAR - 0.05, acende: ROAR + 0.12, x: 1110, y: 1055, s: 1.05 };

const MuqueAcorda: React.FC<{ a: number; m: MD }> = ({ a, m }) => {
  const s = a - m.acorda;
  const chama = s < 0 ? 0 : Math.min(1.15, 1.15 * mola(a, m.acorda, 12, 6));
  const sq = amassa(a, [m.acorda + 0.02], 0.2, 0.4);
  const hop = s > 0 && s < 0.3 ? -Math.sin((s / 0.3) * Math.PI) * 26 : 0;
  const atv: Atv = s < 0 ? "dorme" : s < 0.45 ? "parado" : m.depois;
  const expr = s < 0 ? undefined : s < 0.25 ? "surpresa" : s < 0.45 ? "ri" : undefined;
  return (
    <g>
      <g transform={`translate(${m.x} ${(m.y + hop).toFixed(1)}) scale(${m.s})`}>
        <MuqueAtivo a={a} atv={atv} seed={m.seed} chama={chama} sq={sq} expr={expr} />
      </g>
      <Brilhinho a={a} t={m.acorda + 0.04} x={m.x} y={m.y - 360 * m.s} tam={0.75 * m.s} n={4} seed={m.seed} />
    </g>
  );
};

const SalaEla: React.FC<{ a: number }> = ({ a }) => {
  const fogo = a < ROAR ? 0.5 : 0.5 + 0.8 * mola(a, ROAR, 7, 4) + 0.06 * Math.sin(a * 6);
  const cont = 8215 + (a - T0) * 2 + (a > ROAR ? Math.pow(a - ROAR, 1.6) * 60 : 0);
  // Muque novo: corre da porta até o lugar vago, freia, acende
  const nx = a < NOVO.de ? 2300 : a < NOVO.chega ? lerp(2300, NOVO.x, saida(c01((a - NOVO.de) / (NOVO.chega - NOVO.de)))) : NOVO.x;
  const correndo = a >= NOVO.de && a < NOVO.chega;
  const nChama = a < NOVO.acende ? 0 : 1.2 * mola(a, NOVO.acende, 12, 6);
  const nsq = amassa(a, [NOVO.chega], 0.18, 0.35);
  const lista = [...MD_LISTA].sort((u, v) => u.y - v.y);
  return (
    <g>
      <MaquinasFundo a={a} dono="ela" fogo={fogo} contador={cont} esteira={a < ROAR ? 0.5 : 1.3} itens={3} />
      <Rede a={a} carga={0.2} />
      {lista.map((m, i) => <MuqueAcorda key={i} a={a} m={m} />)}
      {a >= NOVO.de && (
        <g transform={`translate(${nx.toFixed(1)} ${NOVO.y}) scale(${(-NOVO.s).toFixed(3)} ${NOVO.s})`}>
          <MuqueAtivo a={a} atv={correndo ? "corre" : a < NOVO.acende + 0.4 ? "parado" : "flexa"} seed={7} chama={nChama} sq={nsq}
            expr={correndo ? "determinado" : a < NOVO.acende ? "determinado" : a < NOVO.acende + 0.4 ? "ri" : undefined} />
        </g>
      )}
      <Brilhinho a={a} t={NOVO.acende + 0.03} x={NOVO.x} y={NOVO.y - 370 * NOVO.s} tam={0.8} n={4} seed={9} />
      {a >= NOVO.chega && a < NOVO.chega + 0.4 && <Poeira a={a} t={NOVO.chega} x={NOVO.x + 60} y={NOVO.y} tam={1} cor="#f0b6d0" />}
      <Faiscas a={a} t={ROAR} x={960} y={600} n={22} tam={1.4} ang={-90} abre={170} vel={1.2} />
      <MaquinasFrente a={a} dono="ela" fogo={fogo} />
    </g>
  );
};

const camD = (a: number): Cam => camEntre(a, MERG0 + 0.1, FIM + 0.3, { z: 1.18, x: 960, y: 560, rot: 3 }, { z: 1.03, x: 960, y: 548, rot: 0 }, saida);

const PlanoD: React.FC<{ a: number }> = ({ a }) => {
  const tr = tremor(a, [ROAR], 16, 0.5);
  const gHop = a > ROAR ? -Math.abs(Math.sin((a - ROAR) * 8)) * 40 : 0;
  return (
    <g>
      <Camera cam={camD(a)} tremor={tr}>
        <SalaEla a={a} />
        <g transform={`translate(${1715} ${(1085 + gHop).toFixed(1)}) scale(0.8)`}>
          <Globi expr={a > ROAR ? "ri" : "surpresa"} pisca={piscar(a, 24)} vira={-0.3} olhar={[-1, -0.4]} maoE={a > ROAR ? [-140, -330] : [-130, -150]} maoD={a > ROAR ? [140, -330] : [130, -150]}
            fechaE={0.2} fechaD={0.2} lenco={balanco(a, [ROAR], 18)} sombra={false} />
        </g>
      </Camera>
      {MD_LISTA.filter((_, i) => i % 2 === 0).map((m, i) => {
        const z = camD(a).z ?? 1;
        const sx = 960 + (m.x - 960) * z, sy = 548 + (m.y - 360 * m.s - 548) * z;
        return <Onoma key={i} a={a} t={m.acorda + 0.02} texto="fuf!" x={sx + 70} y={sy - 30} tam={44} cor="#ffd27a" rot={-10 + i * 8} dur={0.55} />;
      })}
      <Confete a={a} t={ROAR - 0.25} n={70} dur={1.0} y0={60} seed={6} />
    </g>
  );
};

/* ------------------------------------------------------------------ CENA */
export const Cena6: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(Math.max(aG, T0 - 0.35), FIM + 0.45);
  if (a < CORTE_B) return <PlanoA a={a} />;
  if (a < CORTE_C) return <PlanoB a={a} />;
  if (a < MERG0) return <PlanoC a={a} />;
  if (a < MERG1) {
    const cam = camC(a);
    const z = cam.z ?? 1;
    const sx = 960 + (JAN_C[0] - (cam.x ?? 960)) * z, sy = 540 + (JAN_C[1] - (cam.y ?? 540)) * z;
    const r = 40 * S_C * z;
    return (
      <g>
        <PlanoC a={a} />
        <clipPath id="c6merg"><circle cx={sx.toFixed(1)} cy={sy.toFixed(1)} r={r.toFixed(1)} /></clipPath>
        <g clipPath="url(#c6merg)">
          <g transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${(0.6 + 0.4 * c01((a - MERG0) / (MERG1 - MERG0))).toFixed(3)}) translate(-960 -540)`}>
            <PlanoD a={a} />
          </g>
        </g>
      </g>
    );
  }
  return <PlanoD a={a} />;
};
