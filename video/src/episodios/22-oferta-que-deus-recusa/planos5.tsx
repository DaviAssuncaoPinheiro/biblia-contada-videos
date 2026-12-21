// Planos do ep. 22 — PARTE 5 (I4a → O1): item 4 "A MAIS BONITA" (Is 1:15–17).
// Palco de igreja moderna lotado (luzes roxas/azuis, banda, mãos em onda) → as luminárias viram TOCHAS e a câmera abre no
// templo de Isaías em festa (tamborim, altar fumegando, mãos erguidas) → luz do céu; "eu escondo os meus olhos": Jesus, à
// direita, cobre os olhos e o facho de luz fecha como cortina (golpe, IS 1:15) → calendário SEG…SÁB vira e a câmera abre na
// rua cinza: a ovelha de terno (a mesma do culto) passa reto, punho fechado no bolso; o órfão olha pra ela; Jesus chega e
// estende a mão pra criança (FAÇAM O BEM, IS 1:17) → tela dividida DOMINGO (mão aberta) × SEMANA (punho): a borracha não apaga.
// Todos os instantes vêm das palavras da narração (w/wf).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, tremor } from "../../estilo/dinamica";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { Nuvem2 } from "../../estilo/v2/cenario2";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, ir, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Incensario } from "../14-trombetas-nao-sao-o-fim/elenco";
import { OT } from "../18-nunca-te-conheci/elenco1";
import { ET, H, INICIO_PARTE, Plano, Ps, pulso, T, w, wf } from "./comum";
import {
  AltarFogo, Bengala5, BolsoTerno, Borracha5, CalendarioSemana, CeuTemplo, Confete, DefsPalco, FachoCeu, Farelos, Feixes, FileiraCostas, FileiraGente, FolhaCal,
  BotaoVolume, CaixaSom, Nota, Pedrinha, Luminaria, Luzinha, LuzAlto, MaoAbertaG, MOCA5, Musico, Nevoa, ORFAO5, PalcoFundo5, POVO5, PunhoG, Ramo, Remendo, RuaCinza, SACERDOTE5, Tamborim, Tigela, Tocha,
  TOCHAS5, TemploFachada, VIUVA5,
} from "./elenco5";

type Pt = [number, number];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
const L = "#3b2416";
/** camada SVG da cena */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><DefsPalco />{children}</svg>
);
/** câmera em etapas: [instante, câmera] — interpola entre as etapas */
const camK = (...ks: [number, Cam3, ((x: number) => number)?][]) => (a: number): Cam3 => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (a < ks[i][0]) return camEntre(a, ks[i - 1][0], ks[i][0], ks[i - 1][1], ks[i][1], ks[i][2]);
  return ks[ks.length - 1][1];
};

// ================================================================== âncoras
const INICIO = INICIO_PARTE[5];
const M = {
  e: w("I4a", "E"), quarta: w("I4a", "quarta."), mais: w("I4a", "mais"), bonita: w("I4a", "bonita"), igreja: w("I4a", "igreja."),
  em: w("I4b", "Em"), isaias: w("I4b", "Isaías,"), templo: w("I4b", "templo"), cheio: w("I4b", "cheio."), muita: w("I4b", "Muita"), festa: w("I4b", "festa,"),
  muito: w("I4b", "muito"), sacrificio: w("I4b", "sacrifício,"), muita2: w("I4b", "muita", 2), oracao: w("I4b", "oração."),
  e3: w("I4c", "E"), deus: w("I4c", "Deus"), disse: w("I4c", "disse:"), quando: w("I4c", "quando"), levantam: w("I4c", "levantam"), maos: w("I4c", "mãos,"),
  eu: w("I4c", "eu"), escondo: w("I4c", "escondo"), olhos: w("I4c", "olhos."), isaias2: w("I4c", "Isaías"), quinze: w("I4c", "quinze."),
  amos: w("I4c2", "Amós,"), tira: w("I4c2", "tira"), mim: w("I4c2", "mim"), musicas: w("I4c2", "músicas."), eu3: w("I4c2", "Eu"), nao3: w("I4c2", "não"),
  vou: w("I4c2", "vou"), ouvir: w("I4c2", "ouvir."),
  porque: w("I4d", "Porque"), segunda: w("I4d", "segunda"), sabado: w("I4d", "sábado"), abandonavam: w("I4d", "abandonavam"), orfao: w("I4d", "órfão"),
  viuva: w("I4d", "viúva."), aprendam: w("I4d", "Aprendam"), fazer: w("I4d", "fazer"), bem: w("I4d", "bem,"), deus2: w("I4d", "Deus"), disse2: w("I4d", "disse."),
  mao: w("I4e", "Mão"), levantada: w("I4e", "levantada"), domingo: w("I4e", "domingo"), nao: w("I4e", "não"), apaga: w("I4e", "apaga"), mao2: w("I4e", "mão", 2),
  fechada: w("I4e", "fechada"), semana: w("I4e", "semana."), fimSemana: wf("I4e", "semana."),
};
const FIM = T.O1 - 0.12;

// ---- golpe: Jesus cobre os olhos (contato da mão no rosto)
const COBRE0 = M.escondo - 0.2, COBRE = M.escondo + 0.02;
const FECHA0 = COBRE, FECHA1 = COBRE + 0.55; // a luz fecha como cortina
// ---- transição palco → templo
const MORF0 = M.isaias - 0.02, MORF1 = M.isaias + 0.5;
const ABRE0 = M.isaias + 0.38, ABRE1 = M.templo + 0.4;
// ---- calendário
const FOLHAS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
const VIRA = [M.segunda, M.segunda + 0.13, M.segunda + 0.25, M.segunda + 0.36, M.segunda + 0.46, M.sabado];
const RECUA0 = M.sabado + 0.3, RECUA1 = M.sabado + 0.85;
// ---- a ovelha de terno passando reto (x dos pés no mundo da rua)
const PASSA0 = M.sabado + 0.5, VEL = 760;
const xPassa = (a: number) => 2120 - (a - PASSA0) * VEL;
// ---- rua: Jesus chega e estende a mão
const JX0 = 2180, JX1 = 1430, JCHEGA0 = M.aprendam - 0.05, JCHEGA1 = M.aprendam + 0.62;
const ESTENDE = M.fazer - 0.05, CRIANCA_VAI0 = M.bem + 0.15, CRIANCA_VAI1 = M.bem + 0.6, TOCA = M.deus2 - 0.02;
// ---- tela dividida
const SOBE_MAO = M.levantada, SOBE_PUNHO = M.domingo + 0.4;
const BOR0 = M.nao - 0.04, BOR1 = M.apaga - 0.02, ESFREGA = [M.apaga, M.apaga + 0.18, M.apaga + 0.36], QUICA = M.mao2 + 0.04, BOR_FIM = QUICA + 0.75;

// ================================================================== PALCO (P1)
const LUM = [250, 560, 860, 1060, 1360, 1670];
const cenaPalco = (a: number) => {
  const flash = pulso(a, [M.quarta + 0.05, M.bonita], 6) * 0.22;
  return (
    <V>
      <PalcoFundo5 a={a} LUM={LUM} />
      <Feixes a={a} xs={LUM} y0={150} comp={1200} larg={310} amp={24} vel={1.6} />
      <Nevoa a={a} y={560} op={0.18} />
      {/* banda em contraluz */}
      <g filter="url(#t2)">
        <g transform="translate(1210 662) scale(0.78)"><Musico a={a} tipo="bateria" i={2} /></g>
        <g transform="translate(520 700) scale(0.95)"><Musico a={a} tipo="guitarra" i={1} /></g>
        <g transform="translate(1460 700) scale(0.95)"><Musico a={a} tipo="baixo" i={3} /></g>
        <g transform="translate(900 712) scale(1.05)"><Musico a={a} tipo="voz" i={0} /></g>
      </g>
      <Nevoa a={a + 7} y={760} op={0.14} cor="#6f8fe0" />
      {/* plateia de costas, mãos erguidas em onda */}
      <g filter="url(#contra5)">
        <g filter="url(#t2)">
          <FileiraCostas a={a} y={850} n={11} s={0.92} seed={1} />
          <FileiraCostas a={a + 0.3} y={985} n={8} s={1.22} seed={4} x0={-80} x1={2000} />
        </g>
      </g>
      <Confete a={a} de={M.bonita - 0.2} n={36} />
      {flash > 0.01 && <rect x={-400} y={-400} width={2720} height={1900} fill="#e9dcff" opacity={flash} style={{ mixBlendMode: "screen" }} />}
    </V>
  );
};
/** linhas de chicote (whip pan) na entrada */
const Chicote: React.FC<{ a: number; t0: number; t1: number }> = ({ a, t0, t1 }) => {
  if (a < t0 || a > t1) return null;
  const k = 1 - (a - t0) / (t1 - t0);
  return (
    <H>
      <g opacity={k * 0.8} stroke="#efe6ff" strokeLinecap="round">
        {Array.from({ length: 14 }, (_, i) => { const y = 60 + i * 74 + ((i * 37) % 30); const x = ((i * 211) % 1500) - 100 + (1 - k) * 600; return <path key={i} d={`M${x} ${y} L${x + 300 + (i % 3) * 140} ${y}`} strokeWidth={6 + (i % 3) * 4} />; })}
      </g>
    </H>
  );
};

// ================================================================== PLATEIA DE FRENTE (P2)
const EXPRS = ["feliz", "reza", "ri", "doce", "reza", "feliz", "ri"] as const;
const maosOnda = (a: number, x: number, k = 1): { maoE: Pt; maoD: Pt } => {
  const w0 = 0.5 + 0.5 * Math.sin(a * 3.1 - x * 0.0045);
  const y = lerp(-150, -232, w0 * k), xx = lerp(96, 72, w0 * k);
  return { maoE: [-xx, y], maoD: [xx, y + 6 * Math.sin(a * 5 + x)] };
};
const cenaPlateia = (a: number) => {
  const bri = pulso(a, [M.bonita - 0.02], 4);
  const luzOv = pulso(a, [M.igreja + 0.05], 3);
  const sway = Math.sin(a * 2.4) * 3;
  return (
    <V>
      <rect x={-400} y={-400} width={2720} height={1900} fill="#1f1838" />
      {/* fundo: arquibancada escura com cabecinhas */}
      <g opacity={0.9}>
        {[300, 380, 460].map((y, r) => Array.from({ length: 22 }, (_, i) => {
          const x = -40 + i * 92 + (r % 2) * 46, b = 6 * Math.abs(Math.sin(a * 3 + i * 0.7 + r));
          return <g key={`${r}${i}`}><circle cx={x} cy={y - b} r={26} fill="#2e2550" stroke="#3b2f62" strokeWidth={3} /><path d={`M${x - 22} ${y - 30 - b * 2} l-8 -26 M${x + 22} ${y - 30 - b * 2} l8 -26`} stroke="#2e2550" strokeWidth={10} strokeLinecap="round" /></g>;
        }))}
      </g>
      <Feixes a={a} xs={[160, 620, 1180, 1720]} y0={-120} comp={1350} larg={360} amp={30} vel={1.4} base={0} />
      <Nevoa a={a} y={520} op={0.16} />
      {/* fileira de trás */}
      <g filter="url(#contra5)" opacity={0.95}>
        <g filter="url(#t2)">
          {[150, 420, 690, 1240, 1510, 1780].map((x, i) => (
            <Em key={x} x={x} y={700 + (i % 2) * 14} s={0.66} rot={Math.sin(a * 2 + i) * 3}>
              <Ovelha2 id={`p5b${i}`} expr={EXPRS[i % 7]} piscar={pisca(a, i + 3)} {...maosOnda(a, x)} />
            </Em>
          ))}
        </g>
      </g>
      {/* fileira do meio */}
      <g filter="url(#t2)">
        {[430, 1380].map((x, i) => (
          <Em key={x} x={x} y={905} s={1.0} rot={Math.sin(a * 2.2 + i * 2) * 3}>
            <Ovelha2 id={`p5m${i}`} expr={i ? "ri" : "reza"} piscar={pisca(a, i + 7)} {...maosOnda(a, x)} />
          </Em>
        ))}
      </g>
      {/* frente: a ovelha de terno (o "você"), de olhos fechados, mãos pro alto; vizinhos cortados nas bordas */}
      <g filter="url(#t2)">
        <Em x={150} y={1180} s={1.8} rot={-4 + sway}><Ovelha2 id="p5f0" expr="feliz" piscar={pisca(a, 2)} {...maosOnda(a, 150)} vira={0.4} /></Em>
        <Em x={1780} y={1180} s={1.8} rot={4 - sway}><Ovelha2 id="p5f1" expr="reza" {...maosOnda(a, 1780)} vira={-0.4} /></Em>
        <OT id="p5ot" a={a} x={930} y={1150} s={2.05} rot={sway * 1.3} expr={a < M.bonita - 0.08 ? "reza" : "ri"} maoE={[-74, -230 + 8 * Math.sin(a * 5)]} maoD={[74, -230 + 8 * Math.sin(a * 5 + 1)]} incl={4 * Math.sin(a * 2.4)} />
      </g>
      {bri > 0.02 && <Brilhos a={a} pts={[[700, 520, 26 * bri], [1170, 470, 22 * bri], [960, 340, 18 * bri], [1240, 640, 14 * bri]]} />}
      <Luzinha x={930} y={700} r={330} k={0.5 * luzOv + 0.15} cor="#cdbaff" />
      <Confete a={a} de={M.bonita - 1.3} n={46} />
    </V>
  );
};

// ================================================================== TEMPLO DE ISAÍAS (P3–P7)
type OpTemplo = { tilt?: number; lum?: number; maos?: number; facho?: number; luzK?: number; frio?: number; fogo?: number; fumaca?: number; pulo?: number; chacoalha?: number; olharCima?: number };
const maosP = (a: number, x: number, k: number, forca = 0): { maoE: Pt; maoD: Pt } => {
  const w0 = 0.5 + 0.5 * Math.sin(a * 2.8 - x * 0.005);
  const u = lerp(w0 * k, 1, forca);
  return { maoE: [lerp(-104, -112, u), lerp(-196, -300, u)], maoD: [lerp(104, 112, u), lerp(-196, -300, u) + 6 * Math.sin(a * 4 + x)] };
};
const cenaTemplo = (a: number, o: OpTemplo = {}) => {
  const { tilt = 0, lum = 1, maos = 0, facho = 0, luzK = 0, frio = 0, fogo = 1, fumaca = 1, pulo = 0, chacoalha = 0.4, olharCima = 0 } = o;
  const inc = 26 * Math.sin(a * 3.2);
  const olhoC: Pt = [0, -14 * olharCima];
  return (
    <V>
      <g transform={`translate(0 ${tilt})`}>
        <CeuTemplo a={a} frio={frio} />
        <LuzAlto a={a} x={1330} y={-560} r={240} k={luzK} />
        <TemploFachada />
        {/* tochas: as do meio podem ser as luminárias do palco virando tocha */}
        {TOCHAS5.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} filter="url(#t2)">
            {(i === 1 || i === 2) && lum < 1 ? null : <Tocha a={a} i={i} s={1.5} />}
          </g>
        ))}
        {/* povo ao fundo */}
        <g filter="url(#t2)">
          <FileiraGente a={a} y={790} n={6} x0={20} x1={640} s={0.52} seed={1} maos={maos} />
          <FileiraGente a={a} y={790} n={6} x0={1280} x1={1900} s={0.52} seed={2} maos={maos} />
        </g>
        <g transform={`translate(960 860)`}><AltarFogo a={a} fogo={fogo} fumaca={fumaca} frio={frio} /></g>
        <g filter="url(#t2)">
          <FileiraGente a={a + 0.4} y={905} n={4} x0={-20} x1={470} s={0.7} seed={3} maos={maos} />
          <FileiraGente a={a + 0.4} y={905} n={4} x0={1420} x1={1940} s={0.7} seed={4} maos={maos} />
          {/* sacerdote balançando o incensário */}
          <Ps id="t5sac" a={a} k={5} x={1210} y={960} s={0.92} {...SACERDOTE5} expr={maos > 0.5 ? "olhos-fechados" : "sorri"} olho={olhoC}
            maoE={maos > 0.2 ? maosP(a, 1210, 1, maos).maoE : [-70, -150]} maoD={[96, -200]} objD={<g transform={`rotate(${inc})`}><Incensario /></g>} />
          {/* moça do tamborim, pulando */}
          <Ps id="t5moc" a={a} k={6} x={600} y={1000 - pulo} s={0.98} ss={amassa(a, [M.festa + 0.32, M.festa + 0.78], 0.18)} {...MOCA5}
            expr="sorri" olho={olhoC} maoE={[-96, -230 + 20 * Math.sin(a * 6)]} maoD={[108, -296]} objD={<Tamborim a={a} chacoalha={chacoalha} />} />
          {/* moldura da frente: povo grande de mãos erguidas */}
          <Ps id="t5f0" a={a} k={7} x={150} y={1150} s={1.3} {...POVO5[0]} expr={maos > 0.5 ? "olhos-fechados" : "sorri"} olho={olhoC} {...maosP(a, 150, 0.8, maos)} rot={2 * Math.sin(a * 2)} />
          <Ps id="t5f1" a={a} k={8} x={1780} y={1150} s={1.3} {...POVO5[1]} expr={maos > 0.5 ? "olhos-fechados" : "sorri"} olho={olhoC} {...maosP(a, 1780, 0.8, maos)} objD={<Ramo rot={-10 + 8 * Math.sin(a * 3)} />} rot={-2 * Math.sin(a * 2)} />
        </g>
        <FachoCeu a={a} x0={1330} y0={-560} x1={960} y1={800} w0={180} w1={980} abre={facho} />
        {frio > 0 && <rect x={-400} y={-1000} width={2720} height={2600} fill="#5d6478" opacity={0.42 * frio} style={{ mixBlendMode: "multiply" }} />}
      </g>
    </V>
  );
};
/** sobreposição do palco em cima do templo: roxo + feixes; some por "íris" que abre a partir das chamas */
const palcoSobre = (a: number) => {
  const R = ir(a, MORF0 + 0.1, MORF1 + 0.35, 0, 1700, Easing.in(Easing.quad));
  if (R >= 1690) return null;
  const encolhe = ir(a, MORF0, MORF1, 0, 1);
  return (
    <V>
      <defs>
        <mask id="mk5" maskUnits="userSpaceOnUse" x={-400} y={-1000} width={2720} height={2600}>
          <rect x={-400} y={-1000} width={2720} height={2600} fill="#fff" />
          {TOCHAS5.slice(1, 3).map(([x, y]) => <circle key={x} cx={x} cy={y - 60} r={R} fill="#000" filter="url(#bri2)" />)}
        </mask>
      </defs>
      <g mask="url(#mk5)">
        <rect x={-400} y={-1000} width={2720} height={2600} fill="#1d1733" />
        <path d="M-200 186 L2120 186 L2120 214 L-200 214 Z" fill="#3a3150" stroke={L} strokeWidth={4} filter="url(#t2)" />
        <Feixes a={a} xs={[760, 1160]} y0={300} comp={900} larg={260} amp={20} vel={1.6} encolhe={encolhe} />
        <Nevoa a={a} y={520} op={0.2} />
      </g>
      {TOCHAS5.slice(1, 3).map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(1.5)`} filter="url(#t2)"><Luminaria a={a} cor={i ? "#5aa7ff" : "#a77bff"} i={i + 1} tocha={encolhe} /></g>
      ))}
    </V>
  );
};

// ================================================================== JESUS NO CÉU (P8–P9)
/** mão espalmada cobrindo os olhos (coordenadas locais da Pessoa2) */
const PalmaOlhos: React.FC<{ k: number }> = ({ k }) => (k <= 0.02 ? null : (
  <g transform={`translate(10 -291) rotate(-6) scale(${0.55 + 0.45 * k})`} opacity={c01(k * 3)} strokeLinejoin="round" strokeLinecap="round">
    {/* dorso da mão (vem da direita), dedos atravessando os dois olhos */}
    <path d="M-44 -4 C-46 -16 -38 -22 -28 -21 L24 -24 C40 -25 52 -14 52 2 C52 18 40 24 24 23 L-28 20 C-40 20 -46 10 -44 -4 Z" fill="#ecbd96" stroke={L} strokeWidth={4} />
    <path d="M-40 -9 L6 -11 M-40 6 L6 6" stroke={L} strokeWidth={2.6} opacity={0.5} />
    <path d="M30 18 C34 30 30 40 20 42 C12 42 10 34 14 24" fill="#ecbd96" stroke={L} strokeWidth={4} />
  </g>
));
const JX = 1440, JY = 1070, JS = 2.25;
const cenaJesus = (a: number) => {
  const aL = congela(a, [COBRE], 5);
  const sobe = c01(acao(aL, COBRE, 0, 1, { prep: 0.16, dur: 0.14, recuo: 0.12, sobra: 0.06, assenta: 0.3 }));
  const cobre = aL >= COBRE ? 1 : sobe;
  const maoD: Pt = [lerp(70, 16, cobre), lerp(-150, -290, cobre)];
  const maoE: Pt = a < COBRE0 ? [-104, -196 + 6 * Math.sin(a * 2)] : [lerp(-104, -70, ir(a, COBRE0, COBRE + 0.5, 0, 1)), lerp(-196, -140, ir(a, COBRE0, COBRE + 0.5, 0, 1))];
  const abre = 1 - ir(a, FECHA0, FECHA1, 0, 1, Easing.inOut(Easing.cubic));
  const frio = ir(a, FECHA0 + 0.1, FECHA1 + 0.5, 0, 1);
  const lag = ir(a, M.isaias2 + 0.3, M.quinze + 0.6, 0, 1);
  const resp = 1 + 0.01 * Math.sin(a * 2.6);
  const nega = a > M.isaias2 ? 3 * Math.sin((a - M.isaias2) * 3.2) : 0;
  return (
    <V>
      <CeuTemplo a={a} frio={frio * 0.9} />
      <Luzinha x={JX} y={JY - 520} r={420} k={0.75 * (1 - frio * 0.7)} cor="#fff1c8" />
      {/* templo pequeno lá embaixo, à esquerda */}
      <g transform="translate(170 520) scale(0.42)">
        <TemploFachada />
        {TOCHAS5.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} filter="url(#t2)"><Tocha a={a} i={i} s={1.5} k={1 - frio * 0.6} /></g>)}
        <g filter="url(#t2)">
          <FileiraGente a={a} y={790} n={6} x0={20} x1={640} s={0.52} seed={1} maos={1 - frio} />
          <FileiraGente a={a} y={790} n={6} x0={1280} x1={1900} s={0.52} seed={2} maos={1 - frio} />
          <FileiraGente a={a + 0.4} y={905} n={5} x0={-20} x1={560} s={0.7} seed={3} maos={1 - frio} />
          <FileiraGente a={a + 0.4} y={905} n={5} x0={1360} x1={1940} s={0.7} seed={4} maos={1 - frio} />
        </g>
        <g transform="translate(960 860)"><AltarFogo a={a} frio={frio} /></g>
      </g>
      {frio > 0 && <ellipse cx={560} cy={820} rx={640} ry={360} fill="#4d5468" opacity={0.5 * frio} style={{ mixBlendMode: "multiply" }} filter="url(#nev2)" />}
      <FachoCeu a={a} x0={1160} y0={-120} x1={570} y1={820} w0={150} w1={620} abre={abre} />
      {/* nuvem sob os pés + Jesus grande à direita */}
      <g filter="url(#t2)">
        <Nuvem2 x={JX - 40} y={JY - 10} s={2.6} />
        <Ps id="j5" a={aL} k={4} x={JX} y={JY} s={JS} ss={[1, resp]} {...JESUS2}
          expr={a < COBRE0 - 0.08 ? "calmo" : "triste"} olho={a < COBRE0 ? [-22, 8] : [0, 0]} incl={-4 + nega - 3 * cobre}
          maoD={maoD} maoE={maoE} lagrima={lag} frente={<PalmaOlhos k={cobre} />} />
      </g>
      <Nuvem2 x={JX + 260} y={JY + 30} s={1.6} />
    </V>
  );
};

// ================================================================== AMÓS (I4c2): a música sobe, bate na barreira e cai como pedrinha
const SILENCIO = M.nao3 + 0.02; // o som apaga (a banda congela)
const BARREIRA = -260, VSOBE = 560;
const FONTES: Pt[] = [[150, 400], [1770, 400], [1000, 430], [560, 520], [1460, 520]];
const NOTAS = Array.from({ length: 34 }, (_, i) => {
  const t0 = T.I4c2 + 0.15 + i * 0.17;
  const f = FONTES[i % FONTES.length];
  const alvo = 760 + ((i * 263) % 900);
  const tBate = t0 + (f[1] - BARREIRA) / VSOBE;
  return { t0, f, alvo, tBate, cor: ["#efe6ff", "#c9b5ff", "#9fd0ff", "#ffd0e6"][i % 4], dupla: i % 3 === 0 };
}).filter((n) => n.t0 < SILENCIO - 0.15);
const posNota = (n: (typeof NOTAS)[number], a: number): Pt => {
  const u = c01((a - n.t0) / (n.tBate - n.t0));
  return [lerp(n.f[0], n.alvo, u) + 26 * Math.sin((a - n.t0) * 7 + n.t0), lerp(n.f[1], BARREIRA, u)];
};
const Notas: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {NOTAS.map((n, i) => {
      if (a < n.t0) return null;
      const quebra = Math.min(n.tBate, SILENCIO); // bate na barreira, ou murcha quando o som apaga
      if (a < quebra) {
        const [x, y] = posNota(n, a);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${10 * Math.sin(a * 6 + i)}) scale(${ir(a, n.t0, n.t0 + 0.2, 0.3, 1)})`} filter="url(#t2)"><Nota cor={n.cor} dupla={n.dupla} /></g>;
      }
      const [x0, y0] = posNota(n, quebra);
      const dt = a - quebra, bateu = n.tBate <= SILENCIO;
      const y = y0 + (bateu ? -170 : -20) * dt + 0.5 * 1900 * dt * dt;
      if (y > 1500) return null;
      const x = x0 + (bateu ? (i % 2 ? 60 : -60) : 0) * dt;
      return (
        <g key={i}>
          {bateu && dt < 0.5 && (
            <g opacity={1 - dt / 0.5} fill="none" stroke="#eef4ff" strokeWidth={5}>
              <ellipse cx={x0} cy={BARREIRA} rx={30 + 260 * dt} ry={(30 + 260 * dt) * 0.16} />
              <ellipse cx={x0} cy={BARREIRA} rx={10 + 150 * dt} ry={(10 + 150 * dt) * 0.16} />
            </g>
          )}
          <g transform={`translate(${x} ${y}) rotate(${dt * 500 + i * 30}) scale(${dt < 0.08 ? 1.3 - dt * 3 : 1})`} filter="url(#t2)"><Pedrinha i={i} /></g>
        </g>
      );
    })}
  </g>
);
/** palco tocando forte + céu em cima (Jesus de olhos cobertos sobre a barreira invisível). `tilt` sobe a câmera ao céu. */
const cenaAmos = (a: number, o: { tilt?: number; vol?: number; olha?: number; mesa?: boolean } = {}) => {
  const { tilt = 0, vol = 1, olha = 0, mesa = true } = o;
  const aB = Math.min(a, SILENCIO + 0.05); // banda, luzes e plateia congelam no meio do gesto
  const luz = lerp(0.45, 1, vol);
  const recentes = NOTAS.filter((n) => n.tBate <= SILENCIO && a >= n.tBate && a < n.tBate + 0.35).length;
  return (
    <V>
      <g transform={`translate(0 ${tilt})`}>
        <PalcoFundo5 a={aB} LUM={LUM} luz={luz} />
        {/* céu acima do teto da igreja */}
        <rect x={-400} y={-1600} width={2720} height={1560} fill="#2b2350" />
        <rect x={-400} y={-120} width={2720} height={160} fill="#2b2350" filter="url(#nev2)" />
        <ellipse cx={1450} cy={-700} rx={950} ry={560} fill="#ffe9b8" opacity={0.42} filter="url(#nev2)" />
        <g opacity={0.8}>{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={-1200 + ((i * 211) % 1050)} r={2 + (i % 3)} fill="#fff6d2" opacity={0.4 + 0.4 * Math.sin(a * 3 + i)} />)}</g>
        <LuzAlto a={a} x={1500} y={-800} r={190} k={0.85} />
        <g filter="url(#t2)">
          <Nuvem2 x={1490} y={-290} s={1.9} />
          <Ps id="am5j" a={a} k={4} x={1500} y={-300} s={1.15} ss={[1, 1 + 0.01 * Math.sin(a * 2.6)]} {...JESUS2} expr="triste" lagrima={0.6} incl={-6}
            maoD={[16, -290]} maoE={[-70, -140]} frente={<PalmaOlhos k={1} />} />
        </g>
        {/* a barreira invisível: só aparece onde a nota bate */}
        <path d={`M-200 ${BARREIRA} L2120 ${BARREIRA}`} stroke="#eef4ff" strokeWidth={3} strokeDasharray="40 30" opacity={0.08 + Math.min(0.35, recentes * 0.12)} />
        <Feixes a={aB} xs={LUM} y0={150} comp={1200} larg={310} amp={24} vel={1.6} k={luz} />
        <Nevoa a={aB} y={560} op={0.18} />
        <g filter="url(#t2)">
          <g transform="translate(1210 662) scale(0.78)"><Musico a={aB} tipo="bateria" i={2} /></g>
          <g transform="translate(520 700) scale(0.95)"><Musico a={aB} tipo="guitarra" i={1} /></g>
          <g transform="translate(1460 700) scale(0.95)"><Musico a={aB} tipo="baixo" i={3} /></g>
          <g transform="translate(900 712) scale(1.05)"><Musico a={aB} tipo="voz" i={0} olha={olha} /></g>
        </g>
        {olha > 0.5 && <text x={0} y={0} textAnchor="middle" fontFamily="Lon" fontSize={90} fill="#efe6ff" stroke={L} strokeWidth={4} transform={`translate(830 370) rotate(-12) scale(${olha})`}>?</text>}
        <g transform="translate(150 700)"><CaixaSom a={aB} som={vol} lado={1} /></g>
        <g transform="translate(1770 700)"><CaixaSom a={aB} som={vol} lado={-1} /></g>
        <Notas a={a} />
        <g filter="url(#contra5)">
          <g filter="url(#t2)">
            <FileiraCostas a={aB} y={850} n={11} s={0.92} seed={1} />
            <FileiraCostas a={aB + 0.3} y={985} n={8} s={1.22} seed={4} x0={-80} x1={2000} />
          </g>
        </g>
        {mesa && <g transform="translate(1590 770) scale(0.62)"><BotaoVolume a={aB} vol={vol} /></g>}
        {vol < 0.5 && <rect x={-400} y={-200} width={2720} height={1700} fill="#1d1733" opacity={0.25 * (1 - vol * 2)} />}
      </g>
    </V>
  );
};

// ================================================================== RUA CINZA (P10–P13)
const CALX = 1250, CALY = 330;
const calendario = (a: number) => {
  const n = VIRA.filter((t) => a >= t).length; // folhas já arrancadas
  return (
    <g>
      <g transform={`translate(${CALX} ${CALY}) rotate(${balanco(a, VIRA, 3, 3, 5)})`} filter="url(#t2)">
        <path d={`M0 -206 L0 -186`} stroke={L} strokeWidth={4} />
        <circle cx={0} cy={-210} r={8} fill={L} />
        <CalendarioSemana dia={FOLHAS[n]} vermelho={n === 0} />
      </g>
      {VIRA.map((t, i) => {
        if (a < t || a > t + 0.7) return null;
        const lado = i % 2 ? 1 : -1;
        const [x, y, ang] = arco(a, t, t + 0.7, [CALX, CALY + 10], [CALX + lado * (420 + i * 30), CALY + 520], 260, Easing.out(Easing.quad));
        return <g key={i} transform={`translate(${x} ${y}) rotate(${lado * (a - t) * 420 + ang * 0.1}) scale(${1 - (a - t) * 0.3})`} filter="url(#t2)"><FolhaCal dia={FOLHAS[i]} vermelho={i === 0} /></g>;
      })}
    </g>
  );
};
/** a ovelha de terno andando pra esquerda, nariz em pé, punho fechado no bolso, Bíblia debaixo do braço */
const ovelhaPassa = (a: number, s = 1.15, y = 885, x = xPassa(a)) => {
  if (x < -320 || x > 2300) return null;
  const ph = (a - PASSA0) * 9.5;
  const aperta = pulso(a, [M.viuva + 0.02], 5);
  return (
    <OT id="r5ot" a={a} x={x} y={y - Math.abs(Math.sin(ph)) * 10} s={s} rot={Math.sin(ph) * 2.5} expr="firme" biblia vira={-0.75} incl={-9} olho={[-26, -8]}
      passo={Math.sin(ph)} maoD={[74, -66]} objD={<BolsoTerno aperta={aperta} />} />
  );
};
const VX = 840, VY = 850, VS = 1.15; // viúva
const CX0 = 1010, CX1 = 1170, CY = 945, CS = 0.82; // órfão (Pessoa2 × 0,7 já embutido no CS)
const cenaRua = (a: number, o: { calor?: number; jesus?: boolean } = {}) => {
  const ox = xPassa(a);
  // órfão: olha a ovelha chegando, ergue a tigela em "órfão", vira a cabeça seguindo ela; depois vira pra Jesus e vai até ele
  const cx = lerp(CX0, CX1, ir(a, CRIANCA_VAI0, CRIANCA_VAI1, 0, 1, Easing.inOut(Easing.quad)));
  const praJesus = ir(a, ESTENDE + 0.15, ESTENDE + 0.45, 0, 1);
  const segue = ox > -200 ? Math.max(-1, Math.min(1, (ox - cx) / 260)) : -1;
  const olhoC: Pt = [lerp(segue * 24, 24, praJesus), lerp(-8, -10, praJesus)];
  const ergue = ir(a, M.orfao - 0.1, M.orfao + 0.2, 0, 1, Easing.out(Easing.back(1.6))) * (1 - ir(a, M.viuva + 0.6, M.viuva + 1.2, 0, 1));
  const pegaMao = ir(a, TOCA - 0.35, TOCA, 0, 1, Easing.out(Easing.back(1.4)));
  const cExpr = a < M.orfao - 0.1 ? "calmo" : a < ESTENDE + 0.2 ? "triste" : a < TOCA - 0.2 ? "espanto" : "sorri";
  const cMaoD: Pt = pegaMao > 0 ? [lerp(40, 108, pegaMao), lerp(-150, -214, pegaMao)] : [lerp(40, 70, ergue), lerp(-150, -236, ergue)];
  // viúva: ergue a mão em "viúva"; depois põe a mão no ombro do menino até ele ir
  const vMao = ir(a, M.viuva - 0.08, M.viuva + 0.25, 0, 1, Easing.out(Easing.back(1.5))) * (1 - ir(a, M.viuva + 0.9, M.viuva + 1.3, 0, 1));
  const ombro = ir(a, M.viuva + 1.0, M.viuva + 1.4, 0, 1) * (1 - ir(a, CRIANCA_VAI0 - 0.1, CRIANCA_VAI0 + 0.2, 0, 1));
  const vMaoD: Pt = ombro > 0 ? [lerp(60, 108, ombro), lerp(-150, -84, ombro)] : [lerp(60, 100, vMao), lerp(-150, -236, vMao)];
  const vOlho: Pt = ox > -200 && a < M.viuva + 1.0 ? [Math.max(-1, Math.min(1, (ox - VX) / 260)) * 24, -6] : [20, 0];
  // Jesus
  const jx = lerp(JX0, JX1, ir(a, JCHEGA0, JCHEGA1, 0, 1, Easing.out(Easing.cubic)));
  const anda = a < JCHEGA1 ? Math.sin((a - JCHEGA0) * 9) : 0;
  const est = c01(acao(a, ESTENDE, 0, 1, { prep: 0.18, dur: 0.16, recuo: 0.1, sobra: 0.08 }));
  const jMaoE: Pt = [lerp(-70, -122, est), lerp(-130, -132, est)];
  return (
    <V>
      <RuaCinza a={a} calor={o.calor ?? 0} cx={jx - 80} cy={600} />
      {calendario(a)}
      <g filter="url(#t2)">
        <Ps id="r5v" a={a} k={3} x={VX} y={VY} s={VS} rot={-3} {...VIUVA5} expr="triste" olho={vOlho} incl={-5}
          maoE={[-76, -110]} objE={<Bengala5 />} maoD={vMaoD} />
        {ovelhaPassa(a)}
        <Ps id="r5c" a={a} k={5} x={cx} y={CY} s={CS} {...ORFAO5} expr={cExpr} olho={olhoC} incl={lerp(segue * 4, -4, praJesus)}
          maoE={[-40, -150]} maoD={cMaoD} objE={pegaMao > 0 || ergue > 0.5 ? undefined : <Tigela />} objD={ergue > 0.5 && pegaMao === 0 ? <Tigela /> : undefined}
          frente={<Remendo />} />
        {o.jesus && a > JCHEGA0 && (
          <Ps id="r5j" a={a} k={4} x={jx} y={CY + 10 - Math.abs(anda) * 6} s={1.42} {...JESUS2} expr={a < ESTENDE ? "calmo" : "sorri"} olho={[-24, 10]} incl={-7 * est}
            maoE={jMaoE} maoD={[70, -126]} />
        )}
      </g>
      {a > TOCA - 0.05 && a < TOCA + 1.2 && <Brilhos a={a} pts={[[jx - 175, 735, 16], [jx - 140, 690, 10], [jx - 205, 700, 9]]} />}
    </V>
  );
};
/** insert: close no bolso com o punho fechado passando; a tigela do órfão sobe e fica no vazio */
const cenaBolso = (a: number) => {
  const t0 = M.viuva - 0.05;
  const x = 1250 - (a - t0) * 700;
  const tig = ir(a, t0, t0 + 0.35, 0, 1, Easing.out(Easing.back(1.4)));
  return (
    <V>
      <rect x={-400} y={-400} width={2720} height={1900} fill="#c8c1b4" />
      {/* parede passando (parallax) */}
      <g opacity={0.55}>{Array.from({ length: 9 }, (_, i) => { const xx = ((i * 300 + (a - t0) * 900) % 2700) - 400; return <rect key={i} x={xx} y={-100} width={46} height={1300} fill="#b3aca0" />; })}</g>
      <path d="M-400 760 L2320 760 L2320 1500 L-400 1500 Z" fill="#b5b0a8" />
      <path d="M-400 760 L2320 760" stroke={L} strokeWidth={6} />
      <g filter="url(#t2)">{ovelhaPassa(a, 4.6, 1130, x)}</g>
      {/* braço do órfão com a tigela vazia */}
      <g filter="url(#t2)" transform={`translate(${lerp(500, 860, tig)} ${lerp(1350, 790, tig)}) rotate(${-14 + 5 * Math.sin(a * 7)})`}>
        <path d="M-70 520 C-60 300 -30 140 -6 60 L46 72 C30 160 20 320 40 520 Z" fill="#b9a98c" stroke={L} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-14 80 L50 92 L44 120 L-20 108 Z" fill="#a8977a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={16} cy={46} r={36} fill="#d8a077" stroke={L} strokeWidth={6} />
        <g transform="translate(18 2) rotate(38) scale(3)"><Tigela /></g>
      </g>
    </V>
  );
};

// ================================================================== TELA DIVIDIDA (P14–P15)
const DIV0 = M.domingo + 0.05, DIV1 = DIV0 + 0.32;
const cenaDividida = (a: number) => {
  const xd = ir(a, DIV0, DIV1, 1990, 960, Easing.out(Easing.back(1.2)));
  const xm = lerp(960, 480, ir(a, DIV0, DIV1 + 0.2, 0, 1));
  const yMao = acao(a, SOBE_MAO, 1400, 640, { prep: 0.2, dur: 0.2, recuo: 0.04, sobra: 0.08, assenta: 0.5 });
  const yPun = acao(a, SOBE_PUNHO, 1400, 660, { prep: 0.15, dur: 0.16, recuo: 0.04, sobra: 0.1, assenta: 0.4 });
  const ssP = amassa(a, [SOBE_PUNHO + 0.16, QUICA, M.fechada + 0.05, M.semana + 0.05], 0.12);
  const aperta = Math.max(pulso(a, [M.fechada + 0.05, M.semana + 0.05], 4), a > M.fechada ? 0.35 : 0);
  // borracha: entra em arco, esfrega 3×, quica e sai girando
  let bx = 0, by = 0, br = 0, bVis = false;
  if (a >= BOR0 && a < BOR1) { const [x, y, g] = arco(a, BOR0, BOR1, [2050, -120], [1440, 450], 180, Easing.out(Easing.quad)); bx = x; by = y; br = g * 0.2 - 20; bVis = true; }
  else if (a >= BOR1 && a < QUICA) { const u = a - BOR1; bx = 1440 + 90 * Math.sin(u * Math.PI * 2 * 2.8); by = 455 + 8 * Math.abs(Math.cos(u * Math.PI * 2 * 2.8)); br = -12 * Math.sin(u * Math.PI * 2 * 2.8); bVis = true; }
  else if (a >= QUICA && a < BOR_FIM) { const [x, y] = arco(a, QUICA, BOR_FIM, [1440, 440], [1960, 1250], 330); bx = x; by = y; br = (a - QUICA) * 900; bVis = true; }
  const ssB = amassa(a, [QUICA], 0.4, 0.25);
  return (
    <V>
      {/* DOMINGO: roxo, luz, mão aberta */}
      <g>
        <rect x={-400} y={-400} width={2720} height={1900} fill="#2a2148" />
        <Feixes a={a} xs={[120, 480, 840, 1250, 1650]} y0={-60} comp={1250} larg={330} amp={18} vel={1.3} />
        <Nevoa a={a} y={760} op={0.18} />
        <Luzinha x={xm} y={yMao - 120} r={300} k={0.8} cor="#e2d2ff" />
        <g transform={`translate(${xm} ${yMao}) rotate(${4 * Math.sin(a * 2)}) scale(1.15)`} filter="url(#t2)"><MaoAbertaG /></g>
        {a > SOBE_MAO + 0.2 && <Brilhos a={a} pts={[[xm - 150, 420, 18], [xm + 160, 380, 14], [xm + 80, 320, 10], [xm - 180, 600, 10]]} />}
      </g>
      {/* SEMANA: cinza, punho fechado */}
      <g>
        <rect x={xd} y={-400} width={1360} height={1900} fill="#bdbab4" />
        <g opacity={0.35}>{Array.from({ length: 14 }, (_, i) => { const x = xd + 20 + ((i * 137 + a * 260) % 960), y = ((i * 211 + a * 700) % 1200) - 60; return <path key={i} d={`M${x} ${y} l-10 40`} stroke="#8d8a86" strokeWidth={3} strokeLinecap="round" />; })}</g>
        <g transform={`translate(${1440 + (xd - 960) * 0.5} ${yPun})`}>
          <g transform={`scale(${ssP[0]} ${ssP[1]}) scale(1.15)`} filter="url(#t2)"><PunhoG aperta={aperta} /></g>
        </g>
        <Farelos a={a} ts={ESFREGA} x={1440} y={470} />
      </g>
      {/* rasgo de papel no meio */}
      {[[COR.papelClaro, 22], [L, 5]].map(([c, sw]) => <path key={c} d={`M${xd} -40 ${Array.from({ length: 24 }, (_, i) => `L${xd + (i % 2 ? 16 : -16)} ${i * 50}`).join(" ")} L${xd} 1200`} stroke={c as string} strokeWidth={sw as number} fill="none" strokeLinejoin="round" />)}
      {a > M.domingo - 0.03 && ET("DOMINGO", M.domingo - 0.03, xm, 865, 64, -2)}
      {a > M.semana - 0.04 && ET("SEMANA", M.semana - 0.04, 1440 + (xd - 960) * 0.5, 865, 64, 2, COR.verm)}
      {bVis && <g transform={`translate(${bx} ${by}) rotate(${br}) scale(${ssB[1]} ${ssB[0]}) scale(1.1)`} filter="url(#t2)"><Borracha5 gasto={ir(a, BOR1, QUICA, 0, 1)} /></g>}
    </V>
  );
};

// ================================================================== planos
export const PLANOS_5: Plano[] = [
  // 1 · "E a quarta.": chicote para o palco de igreja lotado — luzes roxas e azuis, banda, mãos em onda
  {
    de: INICIO,
    cam: camK([INICIO, [1.2, 1500, 430]], [INICIO + 0.3, [1.06, 960, 470], Easing.out(Easing.cubic)], [M.mais - 0.12, [1.12, 960, 500]]),
    cena: (a) => cenaPalco(a),
    hud: (a) => <Chicote a={a} t0={INICIO} t1={INICIO + 0.3} />,
  },
  // 2 · "A mais bonita da igreja.": contraplano — a plateia de frente, a ovelha de terno de olhos fechados e mãos pro alto, confete
  { de: M.mais - 0.12, cam: camK([M.mais - 0.12, [1.0, 960, 560]], [M.em - 0.14, [1.1, 930, 590]]), cena: (a) => cenaPlateia(a) },
  // 3 · "Em Isaías, o templo vivia cheio.": close nas luminárias → viram tochas (íris quente) → a câmera abre no templo em festa
  {
    de: M.em - 0.14,
    cam: camK([ABRE0, [2.2, 960, 300]], [ABRE1, [1.0, 960, 540], Easing.inOut(Easing.cubic)], [M.muita - 0.1, [1.04, 960, 560]]),
    cena: (a) => <>{cenaTemplo(a, { lum: ir(a, MORF0, MORF1, 0, 1), maos: 0 })}{palcoSobre(a)}</>,
  },
  // 4 · "Muita festa,": a moça do tamborim pula; câmera corre pela festa
  {
    de: M.muita - 0.1,
    cam: camK([M.muita - 0.1, [1.5, 560, 700]], [M.muito - 0.08, [1.5, 760, 680]]),
    cena: (a) => {
      const p = Math.max(arco(a, M.festa - 0.02, M.festa + 0.32, [0, 0], [0, 0], 70)[1], arco(a, M.festa + 0.4, M.festa + 0.78, [0, 0], [0, 0], 60)[1]);
      return cenaTemplo(a, { pulo: -p, chacoalha: 0.4 + 0.6 * pulso(a, [M.festa - 0.05, M.festa + 0.4], 3) });
    },
    tremor: (a) => tremor(a, [M.festa + 0.32], 3, 0.15),
  },
  // 5 · "muito sacrifício,": o altar — o fogo sobe e a fumaça toma o céu (sem animal)
  {
    de: M.muito - 0.08,
    cam: camK([M.muito - 0.08, [1.7, 980, 660]], [M.muita2 - 0.1, [1.85, 975, 600]]),
    cena: (a) => cenaTemplo(a, { fogo: acao(a, M.sacrificio, 1, 1.45, { prep: 0.15, dur: 0.18, recuo: 0.1 }), fumaca: ir(a, M.sacrificio, M.sacrificio + 0.8, 1, 1.6) }),
  },
  // 6 · "muita oração.": abre — o povo inteiro de mãos erguidas, olhos fechados
  { de: M.muita2 - 0.1, cam: camK([M.muita2 - 0.1, [1.28, 960, 640]], [T.I4c - 0.08, [1.14, 960, 600]]), cena: (a) => cenaTemplo(a, { maos: ir(a, M.muita2, M.oracao + 0.3, 0.3, 0.75), fumaca: 1.3 }) },
  // 7 · "E Deus disse: quando vocês levantam as mãos,": a câmera sobe ao céu — a luz rompe e desce sobre o templo; volta e as mãos sobem
  {
    de: T.I4c - 0.08,
    cam: camK([M.disse + 0.4, [1.12, 960, 520]], [M.quando + 0.35, [1.0, 960, 540], Easing.inOut(Easing.cubic)], [M.eu - 0.12, [1.08, 960, 560]]),
    cena: (a) => {
      const tilt = ir(a, T.I4c - 0.08, M.disse + 0.3, 820, 760) - ir(a, M.disse + 0.4, M.quando + 0.35, 0, 760, Easing.inOut(Easing.cubic));
      const luz = ir(a, T.I4c - 0.05, M.disse + 0.2, 0.15, 1, Easing.out(Easing.cubic));
      const sobe = c01(acao(a, M.levantam, 0, 1, { prep: 0.2, dur: 0.3, recuo: 0.12, sobra: 0.05, assenta: 0.4 }));
      return cenaTemplo(a, { tilt, luzK: luz, facho: ir(a, M.disse - 0.1, M.disse + 0.55, 0, 1, Easing.out(Easing.cubic)), maos: lerp(0.45, 1, sobe), olharCima: luz, fumaca: 1.2 });
    },
  },
  // 8 · "eu escondo os meus olhos.": GOLPE — Jesus (direita, grande, triste) cobre os olhos; a luz fecha como cortina
  {
    de: M.eu - 0.12,
    cam: (a) => (a < COBRE ? camEntre(a, M.eu - 0.12, COBRE, [1.0, 960, 540], [1.04, 1000, 530]) : camEntre(a, COBRE, M.isaias2 - 0.1, [1.08, 1020, 520], [1.1, 1040, 520])),
    cena: (a) => cenaJesus(a),
    tremor: (a) => tremor(a, [COBRE], 12, 0.4),
  },
  // 9 · "Isaías um, quinze.": empurra no rosto coberto; a lágrima desce; carimbo IS 1:15
  {
    de: M.isaias2 - 0.1,
    cam: camK([M.isaias2 - 0.1, [1.2, 1250, 470]], [M.porque - 0.1, [1.5, 1390, 420]]),
    cena: (a) => cenaJesus(a),
    filtro: () => "saturate(0.8)",
    hud: (a) => <H><CarimboGrande texto="IS 1:15" a={a} de={M.isaias2} x={520} y={560} s={0.5} rot={-7} /></H>,
  },
  // 9b · "E em Amós, Deus foi mais longe:": chicote de volta ao palco — banda tocando forte, notas subindo; carimbo AM 5:23
  {
    de: T.I4c2 - 0.1,
    cam: camK([T.I4c2 - 0.1, [1.22, 1000, 500]], [T.I4c2 + 0.2, [1.1, 960, 520], Easing.out(Easing.cubic)], [M.tira - 0.12, [1.02, 960, 540]]),
    cena: (a) => cenaAmos(a),
    hud: (a) => <H><Chicote a={a} t0={T.I4c2 - 0.1} t1={T.I4c2 + 0.2} /><CarimboGrande texto="AM 5:23" a={a} de={M.amos} x={1500} y={300} s={0.42} rot={-6} /></H>,
  },
  // 9c · "tira de perto de mim o barulho das tuas músicas.": a câmera sobe com as notas — batem na barreira invisível e caem como pedrinhas
  {
    de: M.tira - 0.12,
    cam: camK([M.mim, [1.0, 960, 540]], [M.eu3 - 0.1, [1.1, 1120, 500]]),
    cena: (a) => cenaAmos(a, { tilt: ir(a, M.tira - 0.05, M.mim + 0.35, 0, 820, Easing.inOut(Easing.cubic)) }),
  },
  // 9d · "Eu não vou ouvir.": de volta ao palco — o volume gira a zero, as ondas murcham, a banda congela; o cantor olha pra cima… e a câmera sobe até Jesus, de olhos cobertos
  {
    de: M.eu3 - 0.1,
    cam: camK([M.eu3 - 0.1, [1.12, 1250, 600]], [M.vou, [1.1, 1180, 580]], [M.ouvir + 0.5, [1.0, 1000, 540], Easing.inOut(Easing.cubic)], [M.porque - 0.1, [1.12, 1350, 500]]),
    cena: (a) => cenaAmos(a, {
      vol: c01(acao(a, M.nao3, 1, 0, { prep: 0.12, dur: 0.22, recuo: 0.06, sobra: 0.04, assenta: 0.2 })),
      olha: ir(a, M.vou - 0.05, M.vou + 0.3, 0, 1, Easing.out(Easing.back(1.6))),
      tilt: ir(a, M.ouvir + 0.1, M.ouvir + 0.75, 0, 820, Easing.inOut(Easing.cubic)),
    }),
    tremor: (a) => tremor(a, [SILENCIO], 6, 0.2),
  },
  // 10 · "Porque de segunda a sábado": o calendário vira as folhas DOM→SEG…SÁB e a câmera recua: é a parede da rua cinza
  {
    de: M.porque - 0.1,
    cam: camK([M.porque - 0.1, [2.35, CALX + 30, CALY + 30]], [RECUA0, [2.6, CALX, CALY + 20]], [RECUA1, [1.0, 960, 540], Easing.inOut(Easing.cubic)], [M.orfao - 0.1, [1.06, 1000, 560]]),
    cena: (a) => cenaRua(a),
    tremor: (a) => tremor(a, VIRA, 3, 0.12),
  },
  // 11 · "o órfão e a viúva": aproxima — a ovelha de terno passa reto; o menino ergue a tigela, a viúva ergue a mão
  { de: M.orfao - 0.1, cam: (a) => camEntre(a, M.orfao - 0.1, M.viuva - 0.05, [1.3, 1060, 640], [1.34, 960, 640]), cena: (a) => cenaRua(a) },
  // 12 · insert: o bolso com o punho FECHADO passa pela tigela vazia
  { de: M.viuva - 0.05, cam: (a) => camEntre(a, M.viuva - 0.05, M.viuva + 0.7, [1.0, 960, 540], [1.06, 930, 560]), cena: (a) => cenaBolso(a) },
  // 13 · o menino olha ela ir embora; "Aprendam a fazer o bem": Jesus chega pela direita e estende a mão pra criança, que vai até ele
  {
    de: M.viuva + 0.7,
    cam: camK([M.viuva + 0.7, [1.3, 860, 650]], [JCHEGA0, [1.28, 880, 650]], [JCHEGA1, [1.05, 1100, 560], Easing.inOut(Easing.cubic)], [T.I4e - 0.07, [1.3, 1220, 640]]),
    cena: (a) => cenaRua(a, { jesus: true, calor: ir(a, JCHEGA0, JCHEGA1 + 0.6, 0, 0.9) }),
    hud: (a) => (
      <H>
        {a > M.aprendam - 0.05 && ET("FAÇAM O BEM", M.aprendam - 0.05, 1450, 200, 66, -3, COR.verm)}
        <CarimboGrande texto="IS 1:17" a={a} de={M.deus2} x={1700} y={660} s={0.42} rot={-6} />
      </H>
    ),
  },
  // 14 · "Mão levantada no domingo": tela dividida — DOMINGO (roxo, mão aberta sobe) | SEMANA (cinza, o punho sobe)
  {
    de: M.mao - 0.07,
    cam: camK([M.mao - 0.07, [1.06, 960, 560]], [M.nao - 0.1, [1.0, 960, 540]]),
    cena: (a) => cenaDividida(a),
    tremor: (a) => tremor(a, [SOBE_PUNHO + 0.16], 6, 0.2),
  },
  // 15 · "não apaga mão fechada na semana.": a borracha esfrega o punho e QUICA; o punho aperta; SEMANA; o rastreador acende
  {
    de: M.nao - 0.1,
    cam: camK([M.nao - 0.1, [1.08, 1180, 560]], [QUICA, [1.14, 1260, 560]], [FIM, [1.18, 1280, 560]]),
    cena: (a) => cenaDividida(a),
    tremor: (a) => somaT(tremor(a, [QUICA], 10, 0.3), tremor(a, [M.semana + 0.05], 5, 0.2)),
  },
];

export const APOIO_5: Ap[] = [
  { t: M.e - 0.1, txt: "A 4ª: A *MAIS BONITA*" },
  { t: M.em - 0.1, txt: "EM ISAÍAS, O TEMPLO *CHEIO*" },
  { t: M.muita - 0.1, txt: "FESTA, SACRIFÍCIO, *ORAÇÃO*" },
  { t: T.I4c - 0.1, txt: "E *DEUS* DISSE:" },
  { t: M.quando - 0.1, txt: "“QUANDO LEVANTAM AS *MÃOS*…”" },
  { t: M.eu - 0.1, txt: "“…EU *ESCONDO* OS OLHOS”" },
  { t: M.isaias2 - 0.1, txt: "TÁ ESCRITO: *IS 1:15*" },
  { t: T.I4c2 - 0.1, txt: "E EM *AMÓS*, MAIS LONGE:" },
  { t: M.tira - 0.1, txt: "“TIRA O *BARULHO* DAS MÚSICAS”" },
  { t: M.eu3 - 0.1, txt: "“EU *NÃO VOU OUVIR*.”" },
  { t: M.porque - 0.1, txt: "DE *SEGUNDA* A SÁBADO…" },
  { t: M.abandonavam - 0.1, txt: "*ABANDONAVAM* O ÓRFÃO E A VIÚVA" },
  { t: M.aprendam - 0.1, txt: "“APRENDAM A FAZER O *BEM*”" },
  { t: M.mao - 0.1, txt: "MÃO LEVANTADA NO *DOMINGO*…" },
  { t: M.nao - 0.1, txt: "…*NÃO APAGA* MÃO FECHADA" },
];
/** o item 4 acende no fim de "na semana" (antes do HUD sair em O1 − 0,2) */
export const ACENDE_5: number[] = [Math.min(M.semana + 0.45, T.O1 - 0.45)];

export const SFX_5: { t: number; sfx: string; forca?: number }[] = [
  { t: INICIO, sfx: "whoosh", forca: 0.55 },
  { t: M.e, sfx: "multidao", forca: 0.35 },
  { t: M.quarta + 0.05, sfx: "tum", forca: 0.4 },
  { t: M.bonita, sfx: "brilho", forca: 0.35 },
  { t: M.isaias, sfx: "whoosh", forca: 0.4 },
  { t: MORF1 - 0.1, sfx: "vento", forca: 0.25 },
  { t: M.templo, sfx: "multidao", forca: 0.3 },
  { t: M.festa - 0.05, sfx: "plim", forca: 0.25 },
  { t: M.festa + 0.4, sfx: "plim", forca: 0.22 },
  { t: M.sacrificio, sfx: "whoosh", forca: 0.35 },
  { t: M.oracao, sfx: "coral", forca: 0.3 },
  { t: M.deus, sfx: "brilho", forca: 0.5 },
  { t: M.disse, sfx: "coral", forca: 0.4 },
  { t: M.levantam, sfx: "whoosh", forca: 0.3 },
  { t: COBRE, sfx: "tum", forca: 1 },
  { t: FECHA0 + 0.05, sfx: "whoosh", forca: 0.45 },
  { t: M.isaias2, sfx: "carimbo", forca: 0.6 },
  { t: T.I4c2 - 0.1, sfx: "whoosh", forca: 0.45 },
  { t: M.amos, sfx: "carimbo", forca: 0.6 },
  { t: M.amos + 0.6, sfx: "aplauso", forca: 0.25 },
  { t: M.tira, sfx: "whoosh", forca: 0.3 },
  ...NOTAS.filter((n) => n.tBate > M.mim + 0.3 && n.tBate < SILENCIO).filter((_, i) => i % 3 === 0).map((n) => ({ t: n.tBate, sfx: "plim", forca: 0.2 })),
  { t: SILENCIO, sfx: "tum", forca: 0.7 },
  { t: M.ouvir + 0.1, sfx: "vento", forca: 0.25 },
  ...VIRA.map((t) => ({ t, sfx: "papel", forca: 0.3 })),
  { t: RECUA0, sfx: "whoosh", forca: 0.35 },
  { t: RECUA1, sfx: "vento", forca: 0.25 },
  { t: M.viuva + 0.02, sfx: "moedas", forca: 0.35 },
  { t: JCHEGA0, sfx: "brilho", forca: 0.35 },
  { t: TOCA, sfx: "plim", forca: 0.3 },
  { t: M.deus2, sfx: "carimbo", forca: 0.6 },
  { t: M.mao - 0.07, sfx: "whoosh", forca: 0.45 },
  { t: SOBE_MAO, sfx: "brilho", forca: 0.35 },
  { t: SOBE_PUNHO + 0.16, sfx: "tum", forca: 0.5 },
  { t: BOR0, sfx: "whoosh", forca: 0.35 },
  ...ESFREGA.map((t) => ({ t, sfx: "papel", forca: 0.3 })),
  { t: QUICA, sfx: "pop", forca: 0.7 },
  { t: M.fechada + 0.05, sfx: "tum", forca: 0.55 },
  { t: M.semana, sfx: "carimbo", forca: 0.6 },
];
