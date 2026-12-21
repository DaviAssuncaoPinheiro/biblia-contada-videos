// Planos do ep. 22 — PARTE 2 (INICIO_PARTE[2] ≈ 27,1 s → T_VOLTA ≈ 57,6 s): item 1 "QUEM TÁ BRIGADO" + CTA-cena + "Agora volta".
//   I1a  casa de manhã: discussão com o irmão (fumacinha, raio, #@!), ela BATE A PORTA na cara dele (golpe) e sai pra igreja com o envelope.
//   I1b  igreja: anda até o altar orgulhosa; em "lembra que teu irmão" trava (balão de pensamento com a briga).
//   J1   Jesus (à direita) fala, mão no ombro dela → ela pousa o envelope no altar (ESPERANDO + ampulheta) → corre em arco e abraça
//        o irmão → volta correndo e pega o envelope, que agora brilha; Jesus sorri.
//   I1c  carimbo MT 5:24; o envelope sentado de pernas cruzadas olhando o relógio; "A briga, não." (nuvem de briga + NÃO ESPERA; acende o item 1).
//   Q1   CTA como CENA (molde ep. 10/17): congela cinza + ⏸ + PAUSA RÁPIDA → celular na igreja, EU QUERO digitado e enviado (Jesus olhando)
//        → aviãozinho abre o app → 1 tela REAL por palavra com círculo vermelho (contada, fácil, mapas, linha do tempo/"Caim e Abel").
//   I2a  ⏸ vira ▶, AGORA VOLTA, a câmera mergulha no "Caim e Abel" e vira amanhecer dourado (a parte 3 assume em T_VOLTA).
// Todos os instantes vêm das palavras da narração (w/wf); nada de segundo solto.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, COR, FONTE } from "../../estilo/tintaPapel";
import { acao, amassa, arco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, linear, mola, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { k01 } from "../07-juizo-final/fx";
import { Aviao, Pausa } from "../08-o-que-deus-nao-pode/elenco";
import { Pensa } from "../14-trombetas-nao-sao-o-fim/elenco";
import { BalaoDigita, BarraPlayer, CelularGrande, Coracoes, SH, SW, TelaComentarios } from "../17-como-vencer-a-tentacao/extra2";
import { OT } from "../18-nunca-te-conheci/elenco1";
import { IgrejaFundo18 } from "../18-nunca-te-conheci/elenco2";
import { boca, DURACAO, ET, H, INICIO_PARTE, Ov, Plano, Ps, pulso, T, T_VOLTA, w, wf } from "./comum";
import {
  ALTAR_TOPO, Altar2, Amanhecer, Ampulheta2, Camiseta, CasaFundo, CelularMini, TelaChat, EnvelopeOferta2, EnvelopeVivo, FolhaPorta, FumacaBrava, NuvemBriga, PORTA,
  PRINTS, ptPrint, RaioBriga, TagEsperando, TelaPrint22,
} from "./elenco2";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const sai = Easing.out(Easing.cubic);
/** camada SVG da cena (o filtro de tinta v2 vai em cada grupo desenhado ao vivo) */
const V: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>{children}</svg>
);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;
/** câmera: empurra devagar até o golpe t, soco curto, depois continua devagar até `fim` */
const camGolpe = (t: number, fim: number, c0: Cam3, c1: Cam3, c2: Cam3, c3: Cam3, de = 0) => (a: number): Cam3 =>
  a < t - 0.04 ? camEntre(a, de, t, c0, c1) : a < t + 0.16 ? camEntre(a, t - 0.04, t + 0.16, camEntre(t - 0.04, de, t, c0, c1), c2, sai) : camEntre(a, t + 0.16, fim, c2, c3);
/** caminhada: [passo −1..1, quique px] */
const anda = (a: number, ritmo = 1.8): [number, number] => [Math.sin(a * Math.PI * 2 * ritmo) * 0.9, Math.abs(Math.sin(a * Math.PI * 2 * ritmo)) * 9];
/** envelope preso na mão */
const envMao = (a: number, o: { brilho?: number; s?: number; rot?: number; amassa?: number } = {}) => (
  <g transform={`translate(8 -14) rotate(${o.rot ?? -8})`}><EnvelopeOferta2 a={a} s={o.s ?? 0.5} brilho={o.brilho ?? 0} amassa={o.amassa ?? 0} /></g>
);
/** "#@!" num balãozinho (palavrão de desenho, sem texto da fala) */
const Xingo: React.FC<{ a: number; t: number; x: number; y: number; esp?: boolean }> = ({ a, t, x, y, esp }) => {
  const k = mola(a, t, { damping: 10, stiffness: 260 });
  const sai2 = ir(a, t + 0.45, t + 0.6, 1, 0);
  if (k <= 0.01 || sai2 <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${(esp ? -1 : 1) * 1.7 * k * sai2} ${1.7 * k * sai2})`} strokeLinejoin="round">
      <path d="M-70 -40 L70 -44 L74 30 L-14 32 L-40 60 L-34 32 L-72 34 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
      <text x={0} y={14} transform={esp ? "scale(-1 1)" : undefined} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={COR.verm}>#@!</text>
    </g>
  );
};

// ================================================================================================ âncoras (palavras)
const M = {
  oferta1: w("I1a", "oferta"), brigado: w("I1a", "brigado."), fimBrigado: wf("I1a", "brigado."),
  jesus: T.I1b, disse: w("I1b", "disse:"), levando: w("I1b", "levando"), oferta2: w("I1b", "oferta"), altar: w("I1b", "altar"),
  lembra: w("I1b", "lembra"), irmao: w("I1b", "irmão"), alguma: w("I1b", "alguma"), contra: w("I1b", "contra"),
  deixa: T.J1, ali: w("J1", "ali"), oferta3: w("J1", "oferta."), fimOferta3: wf("J1", "oferta."), vai: w("J1", "Vai"), fazer: w("J1", "fazer"),
  pazes: w("J1", "pazes."), depois: w("J1", "Depois"), volta: w("J1", "volta."), fimJ1: wf("J1", "volta."),
  mateus: T.I1c, cinco: w("I1c", "cinco,"), quatro: w("I1c", "quatro."), deus: w("I1c", "Deus"), deixaC: w("I1c", "deixa"), ofertaC: w("I1c", "oferta"),
  esperando: w("I1c", "esperando."), aC: w("I1c", "A", 2), briga: w("I1c", "briga,"), nao: w("I1c", "não."),
  sabe: T.I1d, irmaoD: w("I1d", "irmão"), voceD: w("I1d", "você"), tempoD: w("I1d", "tempo?"), aquela: w("I1d", "Aquela"), msg1: w("I1d", "mensagem"),
  sem: w("I1d", "sem"), antes: w("I1d", "Antes"), envelopeD: w("I1d", "envelope,"), deusD: w("I1d", "Deus"), essa: w("I1d", "essa"), msg2: w("I1d", "mensagem", 2), fimMsg2: wf("I1d", "mensagem", 2),
  rapidinho: T.Q1, comenta: w("Q1", "comenta"), eu: w("Q1", "eu"), fimQuero: wf("Q1", "quero,"), que: w("Q1", "que"), mando: w("Q1", "mando"),
  biblia: w("Q1", "Bíblia"), inteira: w("Q1", "inteira"), contada: w("Q1", "contada"), jeito: w("Q1", "jeito"), facil: w("Q1", "fácil,"),
  mapas: w("Q1", "mapas"), linha: w("Q1", "linha"), tempo: w("Q1", "tempo."),
  agora: T.I2a, voltaB: w("I2a", "volta,"), porque: w("I2a", "porque"), segunda: w("I2a", "segunda"),
};
const INICIO = INICIO_PARTE[2];
const mmss = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

// ================================================================================================ I1a — a casa, a briga, a porta
const SL = M.brigado; // a porta bate
const OXC = 960, OYC = 1004, OSC = 1.55; // ela, do lado de fora
const BXC = 560, BSC = 1.45; // o irmão, no vão da porta
const SAI_ANDA = SL + 0.5; // depois do "hunf" ela sai andando pra direita (pra igreja)

/** casa de manhã: fundo + (irmão no vão) + folha da porta + (o que fica na frente) */
const cenaCasa = (a: number, o: { fecha: number; treme?: number; pula?: number; dentro?: React.ReactNode; fora?: React.ReactNode; frente?: React.ReactNode }) => (
  <V>
    <G><CasaFundo id="cs2" a={a} pula={o.pula ?? 0} treme={o.treme ?? 0} /></G>
    {o.dentro}
    <G><FolhaPorta fecha={o.fecha} treme={o.treme ?? 0} /></G>
    {o.fora}
    {o.frente}
  </V>
);
/** o irmão de camiseta (Ovelha2) */
const Irmao: React.FC<{ a: number; x: number; s?: number; expr?: React.ComponentProps<typeof Ov>["expr"]; olho?: Pt; maoE?: Pt; maoD?: Pt; rot?: number; ss?: Pt; orelha?: number; reacao?: boolean; fecha?: boolean; incl?: number; vira?: number }> = ({ a, x, s = BSC, expr = "firme", olho = [20, -4], fecha, ...p }) => (
  <G><Ov id="irm" a={a} k={4} x={x} y={OYC} s={s} expr={expr} olho={olho} objPeito={<Camiseta />} {...(fecha ? { piscar: true } : {})} {...p} /></G>
);

const B0 = INICIO + 0.12; // início da discussão
const cenaBriga = (a: number) => {
  const aL = congela(a, [SL], 4);
  const pos = aL >= SL;
  const fecha = aL < SL - 0.16 ? 0 : ir(aL, SL - 0.16, SL, 0, 1, Easing.in(Easing.cubic));
  const treme = pos ? 9 * Math.exp(-6 * (aL - SL)) * Math.sin(aL * 90) : 0;
  const pula = a > SL && a < SL + 0.4 ? Math.sin(((a - SL) / 0.4) * Math.PI) : 0;
  // discussão: os dois se revezam; ela balança o dedo, ele aponta; na antecipação ela agarra a porta
  const agarra = ir(aL, SL - 0.42, SL - 0.2, 0, 1, sai);
  const fala = (t0: number) => Math.abs(Math.sin((a - t0) * 13));
  const ela = a < B0 + 0.7 || (a > B0 + 1.2 && a < B0 + 1.55);
  const dedo: Pt = [-118 + (ela ? 10 * Math.sin(a * 16) : 0), -150 + (ela ? 6 * fala(B0) : 0)];
  const mE: Pt = [lerp(dedo[0], -150, agarra), lerp(dedo[1], -150, agarra)];
  const rot = aL < SL - 0.42 ? (ela ? -2 * fala(B0) : 0) : aL < SL ? ir(aL, SL - 0.42, SL - 0.1, 0, 7, sai) : 7 - 13 * Math.exp(-5 * (aL - SL)) * Math.cos((aL - SL) * 9);
  // depois: "hunf" pra câmera (nariz pra cima, olhos fechados), depois sai andando pra direita
  const hunf = ir(a, SL + 0.14, SL + 0.32, 0, 1, sai);
  const andaK = c01((a - SAI_ANDA) / 0.4);
  const x = OXC + (a > SAI_ANDA ? (a - SAI_ANDA) * 360 * Math.min(1, (a - SAI_ANDA) / 0.25) : 0);
  const [passo, quique] = a > SAI_ANDA ? anda(a, 2.1) : [0, 0];
  const [sx, sy] = amassa(aL, [SL], 0.12, 0.35);
  const bfala = !ela && a < SL - 0.4;
  return cenaCasa(a, {
    fecha, treme, pula,
    dentro: !pos || aL < SL + 0.02 ? (
      <>
        <Irmao a={a} x={BXC} expr={aL > SL - 0.24 ? "surpresa" : "firme"} olho={[22, -6]} reacao={aL > SL - 0.24}
          maoE={[-74, -70]} maoD={bfala ? [120, -150 + 8 * Math.sin(a * 14)] : [74, -70]} rot={bfala ? 3 * fala(B0 + 0.3) : aL > SL - 0.24 ? -6 : 0} />
        <FumacaBrava a={a} x={BXC + 10} y={OYC - BSC * 270} k={ir(a, INICIO, INICIO + 0.3, 0.4, 1) * (aL > SL - 0.24 ? 0 : 1)} s={0.9} seed={3} />
      </>
    ) : null,
    fora: (
      <>
        <G><OT id="ot2" a={a} k={2} x={x} y={OYC - quique} s={OSC} ss={[sx, sy]} rot={pos && a < SAI_ANDA ? rot : a > SAI_ANDA ? 3 : rot}
          expr={a < SL + 0.14 ? "firme" : a < SAI_ANDA ? "firme" : "firme"} olho={a < SL + 0.14 ? [-24, -4] : a < SAI_ANDA ? [0, -10] : [22, -2]}
          incl={-10 * hunf * (1 - andaK) - 4 * andaK} fecha={a > SL + 0.18 && a < SAI_ANDA - 0.05 ? true : undefined} passo={passo}
          maoE={a < SL + 0.2 ? mE : [-74, -66]} maoD={[60, -96]} objD={envMao(a, { rot: -14 })} reacao={pos && aL < SL + 0.3} /></G>
        <FumacaBrava a={a} x={x + 20} y={OYC - OSC * 275} k={a < SL + 0.1 ? 1 : ir(a, SL + 0.1, SAI_ANDA + 0.3, 1, 0)} s={0.9} />
        {!pos && <RaioBriga a={a} x={765} y={600} s={1.1} />}
        <Xingo a={a} t={B0} x={1180} y={430} />
        <Xingo a={a} t={B0 + 0.71} x={330} y={470} esp />
        <Xingo a={a} t={B0 + 1.21} x={1200} y={400} />
      </>
    ),
    frente: (
      <>
        <FumacaBrava a={a + 0.3} x={PORTA.x1 - 20} y={PORTA.topo + 40} k={pos ? Math.exp(-2.2 * (a - SL)) * 1.3 : 0} s={1.3} seed={5} />
        <FumacaBrava a={a + 0.7} x={PORTA.x0 + 60} y={PORTA.topo + 10} k={pos ? Math.exp(-2.2 * (a - SL)) * 1.1 : 0} s={1.1} seed={8} />
        <Poeira a={a} de={SL} x={(PORTA.x0 + PORTA.x1) / 2} y={PORTA.chao + 6} s={1.6} />
        <Impacto a={a} de={SL} x={PORTA.x1 - 30} y={560} r={110} n={10} />
        <QuadroImpacto a={a} t={SL} x={PORTA.x1 - 60} y={540} r={170} />
      </>
    ),
  });
};
const camBriga = (a: number): Cam3 => {
  if (a < SL + 0.3) return camGolpe(SL, SL + 0.3, [1.0, 960, 540], [1.1, 810, 590], [1.17, 770, 600], [1.15, 800, 595], INICIO)(a);
  const c = camEntre(a, SL + 0.3, T.I1b, [1.15, 800, 595], [1.12, 1180, 580]);
  // chicote no fim (sai pra direita rápido)
  const ch = ir(a, T.I1b - 0.16, T.I1b, 0, 1, Easing.in(Easing.quad));
  return [c[0], c[1] + ch * 700, c[2]];
};

// ================================================================================================ I1b/J1 — a igreja e o altar
const ALT = { x: 860, y: 930, s: 0.95 };
const ALT_TOPO = ALT.y + ALTAR_TOPO * ALT.s; // ≈ 711
const ENV_ALT: Pt = [800, ALT_TOPO - 27]; // envelope pousado na ponta esquerda do altar
const JX = 1290, JS = 1.55; // Jesus ao lado do altar, à direita
const OXA = 610, OSA = 1.65; // ela, chegando ao altar
/** onde ela está no caminho até o altar (I1b) */
const xCaminho = (a: number) => (a < T.I1b ? 60 : a < M.levando - 0.05 ? 60 + (a - T.I1b) * 200 : lerp(60 + (M.levando - 0.05 - T.I1b) * 200, OXA, ir(a, M.levando - 0.05, M.altar, 0, 1, Easing.out(Easing.quad))));

/** igreja por dentro + altar + Jesus (à direita). `env` = envelope no altar; `jes` = pose de Jesus; `ela` = a ovelha (por cima). */
const cenaIgreja = (a: number, o: { env?: React.ReactNode; jes?: Partial<React.ComponentProps<typeof Ps>>; ela?: React.ReactNode; frente?: React.ReactNode; semJesus?: boolean; luz?: number }) => (
  <V>
    <G><IgrejaFundo18 a={a} luz={o.luz ?? 0.7} /></G>
    <G><g transform={`translate(${ALT.x} ${ALT.y}) scale(${ALT.s})`}><Altar2 a={a} /></g></G>
    {o.env}
    {!o.semJesus && <G><Ps id="jes2" a={a} k={3} x={JX} y={1000} s={JS} {...JESUS2} expr="calmo" olho={[-20, 6]} {...o.jes} /></G>}
    {o.ela}
    {o.frente}
  </V>
);
/** Jesus fala (boca J1) quando a voz dele está no ar */
const jesFala = (a: number, fora: "calmo" | "sorri" = "calmo") => {
  const b = boca(a, "J1");
  return b > 0 ? { expr: "fala" as const, boca: b } : { expr: fora };
};

// ---- I1b P2/P3: ela anda orgulhosa até o altar com o envelope
const cenaCaminho = (a: number) => {
  const x = xCaminho(a);
  const chegou = a >= M.altar;
  const [passo, quique] = chegou ? [0, 0] : anda(a, a < M.levando ? 1.7 : 1.4);
  const ergue = ir(a, M.oferta2 - 0.15, M.oferta2 + 0.2, 0, 1, Easing.out(Easing.back(2))) * (1 - ir(a, M.altar - 0.3, M.altar, 0, 1));
  const estende = ir(a, M.altar - 0.25, M.altar + 0.1, 0, 1, sai);
  const mD: Pt = [lerp(lerp(62, 74, ergue), 104, estende), lerp(lerp(-108, -196, ergue), -150, estende)];
  const [sx, sy] = amassa(a, [M.altar], 0.08, 0.35);
  const nod = M.disse < a ? Math.sin(Math.min(1, (a - M.disse) / 0.5) * Math.PI) * 5 : 0;
  return cenaIgreja(a, {
    jes: { expr: a > T.I1b + 0.1 ? "sorri" : "calmo", olho: [-24, 4], incl: -nod, maoE: [-60, -130], maoD: [60, -130] },
    ela: (
      <>
        <G><OT id="ot3" a={a} k={2} x={x} y={1000 - quique} s={OSA} ss={[sx, sy]} expr={ergue > 0.3 ? "ri" : "feliz"} olho={[22, -8]} incl={-6 * ergue}
          passo={passo} maoE={[-68, -66]} maoD={mD} objD={envMao(a, { rot: -10 + 10 * ergue })} /></G>
        {ergue > 0.2 && <Brilhos a={a} pts={[[x + 120 * OSA, 1000 - 250 * OSA, 16], [x + 50 * OSA, 1000 - 230 * OSA, 11], [x + 140 * OSA, 1000 - 170 * OSA, 10]]} />}
      </>
    ),
  });
};

// ---- I1b P4: "lembra que teu irmão…" — ela trava com o envelope sobre o altar; balão de pensamento com a briga
const BAL = { x: 1010, y: 420, rx: 235, ry: 150 };
const cenaLembra = (a: number) => {
  const trava = a >= M.lembra - 0.08;
  const k = mola(a, M.lembra, { damping: 12, stiffness: 200 });
  const tremeM = a > M.contra - 0.05 ? 3.5 * Math.sin(a * 42) : 0;
  const engole = a > M.contra + 0.3 && a < M.contra + 0.55 ? Math.sin(((a - M.contra - 0.3) / 0.25) * Math.PI) : 0;
  const by = BAL.y + 120 - 120 * ir(a, M.irmao - 0.15, M.irmao + 0.15, 0, 1, Easing.out(Easing.back(2)));
  const aponta = ir(a, M.contra - 0.1, M.contra + 0.1, 0, 1, sai);
  return cenaIgreja(a, {
    jes: { expr: "calmo", olho: [-24, 2] },
    ela: (
      <>
        <G><OT id="ot4" a={a} k={2} x={OXA} y={1000} s={OSA} ss={[1 + 0.03 * engole, 1 - 0.04 * engole]}
          expr={trava ? (a > M.contra ? "medo" : "surpresa") : "feliz"} olho={trava ? [10, -20] : [22, -8]} reacao={trava && a < M.lembra + 0.5}
          orelha={ir(a, M.irmao, M.contra + 0.3, 0, 0.85)} incl={trava ? 4 : 0}
          maoE={[-68, -66]} maoD={[104 + tremeM * 0.4, -150 + tremeM]} objD={envMao(a, { rot: 0 })} /></G>
        {a > M.contra + 0.15 && <path transform={`translate(${OXA - 70} ${1000 - OSA * 250 + 10 + (a - M.contra) * 30})`} d="M0 -16 C8 -4 10 4 0 10 C-10 4 -8 -4 0 -16 Z" fill="#cfe6f2" stroke={COR.tinta} strokeWidth={3} />}
      </>
    ),
    frente: k > 0.01 && (
      <g transform={`translate(${BAL.x} ${BAL.y + BAL.ry}) scale(${k}) translate(${-BAL.x} ${-BAL.y - BAL.ry})`}>
        <G>
          <Pensa x={BAL.x} y={BAL.y} rx={BAL.rx} ry={BAL.ry} px={OXA + 90} py={1000 - OSA * 280}>
            <defs><clipPath id="pen2"><ellipse cx={BAL.x} cy={BAL.y} rx={BAL.rx - 6} ry={BAL.ry - 6} /></clipPath></defs>
            <g clipPath="url(#pen2)">
              <rect x={BAL.x - BAL.rx} y={BAL.y - BAL.ry} width={BAL.rx * 2} height={BAL.ry * 2} fill="#f6e3bd" />
              {/* porta da casa em miniatura */}
              <rect x={BAL.x - 150} y={BAL.y - 120} width={190} height={300} fill="#a86d40" stroke={COR.tinta} strokeWidth={4} />
              <rect x={BAL.x - 134} y={BAL.y - 104} width={158} height={290} fill="#5c3a22" />
              <g transform={`translate(${BAL.x - 55} ${by + 130})`}>
                <Ov id="irmb" a={a} k={6} x={0} y={0} s={0.62} expr="firme" olho={[24, -4]} objPeito={<Camiseta />}
                  maoE={[-70, -62]} maoD={aponta > 0 ? [lerp(70, 124, aponta), lerp(-62, -150, aponta)] : [70, -62]} />
              </g>
              <FumacaBrava a={a} x={BAL.x - 50} y={by - 50} k={ir(a, M.irmao, M.irmao + 0.3, 0, 1) * (1 + 0.5 * pulso(a, [M.contra], 3))} s={0.6} seed={2} />
              <Xingo a={a} t={M.contra} x={BAL.x + 125} y={BAL.y - 30} />
              <RaioBriga a={a} x={BAL.x + 90} y={BAL.y + 70} s={0.8} />
            </g>
          </Pensa>
        </G>
      </g>
    ),
  });
};

// ---- J1 P5a: close a dois — Jesus põe a mão no ombro dela e fala; ela olha pra ele
const OXF = 760, OSF = 2.1, JXF = 1100, JSF = 1.9;
const OMBRO_F: Pt = [OXF + 45 * OSF, 1000 - 135 * OSF];
const maoNoOmbro = (k: number, tap = 0): Pt => {
  const alvo: Pt = [(OMBRO_F[0] - JXF) / JSF, (OMBRO_F[1] - 1000) / JSF - tap];
  return [lerp(-66, alvo[0], k), lerp(-128, alvo[1], k)];
};
const fundoPerto = (a: number) => (
  <V style={{ filter: "blur(3px)" }}>
    <g transform="translate(960 600) scale(1.5) translate(-960 -560)"><G><IgrejaFundo18 a={a} luz={0.8} /></G></g>
    <rect x={-100} y={-100} width={2120} height={1300} fill="#f3d9a6" opacity={0.18} />
  </V>
);
const cenaOmbro = (a: number, o: { pega: number; tap?: number; ela: React.ReactNode; jes: Partial<React.ComponentProps<typeof Ps>> }) => (
  <>
    {fundoPerto(a)}
    <V>
      {o.ela}
      <G><Ps id="jes2f" a={a} k={3} x={JXF} y={1000} s={JSF} {...JESUS2} olho={[-22, 10]} incl={-5} maoE={maoNoOmbro(o.pega, o.tap ?? 0)} maoD={[66, -128]} {...o.jes} /></G>
    </V>
  </>
);
const cenaDeixa = (a: number) => {
  const pega = ir(a, M.deixa - 0.2, M.deixa + 0.12, 0, 1, sai);
  const olha = ir(a, M.deixa - 0.05, M.deixa + 0.2, 0, 1);
  return cenaOmbro(a, {
    pega, tap: 6 * Math.max(0, Math.sin((a - M.ali) * 10)) * (a > M.ali && a < M.ali + 0.32 ? 1 : 0),
    jes: { ...jesFala(a, "sorri") },
    ela: (
      <G><OT id="ot5" a={a} k={2} x={OXF} y={1000} s={OSF} expr={olha > 0.5 ? "doce" : "surpresa"} olho={[22 * olha, -20 * olha]} incl={6 * olha}
        orelha={0.55 - 0.3 * olha} reacao={a < M.deixa + 0.25 && a > M.deixa - 0.05} maoE={[-70, -100]} objE={envMao(a, { rot: 8 })} maoD={[66, -70]} /></G>
    ),
  });
};

// ---- J1 P5b: "…a tua oferta." — ela pousa o envelope no altar; ESPERANDO + ampulheta; Jesus aponta o altar com a mão aberta
const POUSA = M.oferta3 + 0.18; // o envelope encosta no altar
const TAG = POUSA + 0.14;
const AMP: Pt = [960, ALT_TOPO - 34];
/** envelope no altar com etiqueta e ampulheta (k da etiqueta; `vai` = tempo em que ela pegou de volta) */
const EnvAltar: React.FC<{ a: number; tag: number; brilho?: number; amp?: number }> = ({ a, tag, brilho = 0, amp = 1 }) => (
  <G>
    {amp > 0.01 && <g transform={`translate(${AMP[0]} ${AMP[1] + 34}) scale(${0.5 * amp}) translate(0 -70)`}><Ampulheta2 areia={0.15 + 0.5 * c01((a - TAG) / 4)} corre a={a} /></g>}
    <g transform={`translate(${ENV_ALT[0]} ${ENV_ALT[1]}) rotate(-6)`}><EnvelopeOferta2 a={a} s={0.52} brilho={brilho} /></g>
    {tag > 0 && <g transform={`translate(${ENV_ALT[0] + 26} ${ENV_ALT[1] - 70})`}><TagEsperando k={tag} rot={-8 + 6 * Math.sin((a - TAG) * 5) * Math.exp(-(a - TAG) * 1.5)} /></g>}
  </G>
);
const cenaPousa = (a: number) => {
  const tag = mola(a, TAG, { damping: 11, stiffness: 220 });
  const amp = mola(a, TAG + 0.1, { damping: 11, stiffness: 220 });
  const pousou = a >= POUSA;
  const leva = ir(a, M.oferta3 - 0.25, POUSA, 0, 1, Easing.inOut(Easing.cubic));
  const solta = ir(a, POUSA + 0.12, POUSA + 0.4, 0, 1);
  const mD: Pt = [lerp(lerp(64, 112, leva), 70, solta), lerp(lerp(-104, -196, leva), -110, solta)];
  // no fim, antecipação pra correr pra ESQUERDA (casa)
  const prep = ir(a, M.vai - 0.3, M.vai - 0.05, 0, 1, sai);
  const [sx, sy] = amassa(a, [POUSA], 0.06, 0.3);
  return cenaIgreja(a, {
    jes: { ...jesFala(a), olho: [-26, 10], maoE: [lerp(-66, -132, ir(a, M.oferta3 - 0.2, M.oferta3 + 0.1, 0, 1)), lerp(-128, -150, ir(a, M.oferta3 - 0.2, M.oferta3 + 0.1, 0, 1))] },
    env: pousou ? <EnvAltar a={a} tag={tag} amp={amp} /> : null,
    ela: (
      <>
        <G><OT id="ot6" a={a} k={2} x={OXA + 30 * prep} y={1000} s={OSA} ss={[sx * (1 + 0.05 * prep), sy * (1 - 0.07 * prep)]} rot={8 * prep}
          expr={prep > 0.3 ? "firme" : "doce"} olho={prep > 0.3 ? [-24, 0] : [24, 4]} maoE={[-68 + 30 * prep, -66 - 30 * prep]} maoD={mD}
          objD={pousou ? undefined : envMao(a, { rot: -2 })} /></G>
        <Impacto a={a} de={POUSA} x={ENV_ALT[0]} y={ALT_TOPO} r={46} n={7} />
      </>
    ),
  });
};
const camPousa = (a: number): Cam3 => camEntre(a, M.oferta3 - 0.12, M.oferta3 + 0.35, [1.22, 880, 640], [1.42, 860, 640], Easing.inOut(Easing.cubic));

// ---- J1 P6: "Vai primeiro fazer as pazes." — corre em arco até a casa; a porta abre; abraço no irmão
const POUSO6 = M.vai + 0.38; // ela pousa na frente da casa
const ABRE6 = M.fazer - 0.05; // o irmão abre a porta
const ABRACO = M.pazes; // contato do abraço
const xEla6 = (a: number) => (a < POUSO6 ? arco(a, M.vai - 0.06, POUSO6, [2150, OYC], [920, OYC], 190, Easing.out(Easing.quad))[0] : lerp(920, 800, ir(a, ABRACO - 0.3, ABRACO, 0, 1, Easing.in(Easing.quad))));
const cenaPazes = (a: number) => {
  const voo = a < POUSO6;
  const [, yv] = arco(a, M.vai - 0.06, POUSO6, [2150, OYC], [920, OYC], 190, Easing.out(Easing.quad));
  const x = xEla6(a);
  const fecha = 1 - ir(a, ABRE6, ABRE6 + 0.2, 0, 1, sai);
  const junto = a >= ABRACO;
  const [sx, sy] = amassa(a, [POUSO6, ABRACO], 0.12, 0.35);
  const balanca = junto ? Math.sin((a - ABRACO) * 4.5) * 3 : 0;
  const bx = lerp(BXC, 590, ir(a, ABRE6 + 0.1, ABRACO, 0, 1));
  return cenaCasa(a, {
    fecha,
    dentro: (
      <>
        <Irmao a={a} x={bx} expr={junto ? "ri" : a > ABRE6 + 0.15 ? "surpresa" : "triste"} olho={[24, -2]} rot={balanca + (junto ? 5 : 0)}
          ss={junto ? [sx, sy] : [1, 1]} maoE={[-70, -66]} maoD={junto ? [118, -128] : a > ABRE6 + 0.2 ? [96, -110] : [70, -66]} reacao={a > ABRE6 + 0.1 && a < ABRE6 + 0.5}
          fecha={junto && a > ABRACO + 0.12} orelha={junto ? 0 : 0.6} />
        <FumacaBrava a={a} x={bx} y={OYC - BSC * 270} k={a < ABRACO ? 0.5 : 0} s={0.7} seed={1} />
      </>
    ),
    fora: (
      <>
        <Rastro a={a} pos={(t) => (t < POUSO6 ? [arco(t, M.vai - 0.06, POUSO6, [2150, OYC], [920, OYC], 190, Easing.out(Easing.quad))[0], arco(t, M.vai - 0.06, POUSO6, [2150, OYC], [920, OYC], 190, Easing.out(Easing.quad))[1] - 200] : [xEla6(t), OYC - 200])} n={6} larg={70} cor="#e9dcc0" />
        <G><OT id="ot7" a={a} k={2} x={x} y={voo ? yv : OYC} s={OSC} ss={[sx, sy]} rot={voo ? -10 : junto ? -5 + balanca : -3}
          expr={junto ? "ri" : "doce"} olho={[-24, -2]} fecha={junto && a > ABRACO + 0.1} passo={voo ? 0.8 : a < ABRACO ? Math.sin(a * 22) * 0.8 : 0}
          maoE={junto ? [-120, -150] : voo ? [-110, -150] : [-96, -120]} maoD={junto ? [-30, -126] : [80, -120]} incl={junto ? -8 : 0} /></G>
        {junto && <Coracoes a={a} t0={ABRACO + 0.02} x={(bx + x) / 2} y={OYC - 470} n={8} alt={320} s={0.5} />}
        <Poeira a={a} de={POUSO6} x={920} y={OYC} s={1.2} />
      </>
    ),
  });
};
const camPazes = (a: number): Cam3 => (a < ABRACO - 0.1 ? camEntre(a, M.vai, ABRACO - 0.1, [1.0, 1000, 560], [1.06, 860, 600]) : camEntre(a, ABRACO - 0.1, M.depois, [1.06, 860, 600], [1.22, 700, 630], sai));

// ---- J1 P7: "Depois volta." — ela volta correndo, pega o envelope, que agora BRILHA; Jesus sorri
const CHEGA7 = M.volta - 0.12, PEGA7 = M.volta + 0.02;
const cenaVolta = (a: number) => {
  const [xv, yv] = arco(a, M.depois - 0.12, CHEGA7, [-160, 1000], [OXA, 1000], 150, Easing.out(Easing.quad));
  const voo = a < CHEGA7;
  const pegou = a >= PEGA7;
  const brilho = ir(a, PEGA7, PEGA7 + 0.3, 0, 1);
  const sobe = ir(a, PEGA7 + 0.05, PEGA7 + 0.35, 0, 1, Easing.out(Easing.back(2)));
  const [sx, sy] = amassa(a, [CHEGA7], 0.14, 0.35);
  const tagCai = ir(a, PEGA7, PEGA7 + 0.6, 0, 1, Easing.in(Easing.quad));
  return cenaIgreja(a, {
    jes: { ...jesFala(a, "sorri"), expr: a > M.fimJ1 - 0.05 || boca(a, "J1") === 0 ? "sorri" : "fala", olho: [-24, 6], maoE: [-96, -170], maoD: [96, -170] },
    env: (
      <>
        {!pegou && <EnvAltar a={a} tag={1} amp={1} />}
        {pegou && (
          <G>
            <g transform={`translate(${AMP[0]} ${AMP[1] + 34}) scale(0.5) translate(0 -70)`}><Ampulheta2 areia={0.65} a={a} /></g>
            <g transform={`translate(${ENV_ALT[0] + 26 + tagCai * 60} ${ENV_ALT[1] - 70 + tagCai * 330}) rotate(${-8 + tagCai * 70})`} opacity={1 - tagCai * 0.6}><TagEsperando k={1} /></g>
          </G>
        )}
      </>
    ),
    ela: (
      <>
        <G><OT id="ot8" a={a} k={2} x={voo ? xv : OXA} y={voo ? yv : 1000} s={OSA} ss={[sx, sy]} rot={voo ? 8 : 0}
          expr={pegou ? "ri" : "firme"} olho={[24, pegou ? -14 : 4]} passo={voo ? -0.8 : 0}
          maoE={pegou ? [-90, -150] : [-68, -66]} maoD={pegou ? [lerp(112, 80, sobe), lerp(-196, -214, sobe)] : [112, -190]}
          objD={pegou ? envMao(a, { brilho, rot: -4 }) : undefined} /></G>
        <Poeira a={a} de={CHEGA7} x={OXA} y={1000} s={1.1} />
        {pegou && <Brilhos a={a} pts={[[OXA + 150, 560, 22], [OXA + 280, 640, 15], [OXA + 90, 470, 13], [OXA + 300, 500, 11]]} />}
      </>
    ),
    luz: 0.7 + 0.3 * brilho,
  });
};

// ---- I1c P8: "Mateus cinco, vinte e quatro." — de volta ao close a dois, envelope brilhando no peito, mão no ombro; carimbo MT 5:24
const cenaMt = (a: number) => {
  const pulo = M.quatro < a && a < M.quatro + 0.4 ? Math.sin(((a - M.quatro) / 0.4) * Math.PI) * 26 : 0;
  const tap = [M.cinco + 0.05, M.quatro + 0.4].reduce((s, t) => s + (a > t && a < t + 0.3 ? 7 * Math.sin(((a - t) / 0.3) * Math.PI) : 0), 0);
  return cenaOmbro(a, {
    pega: ir(a, M.mateus - 0.1, M.mateus + 0.2, 0.3, 1, sai), tap,
    jes: { expr: "sorri", olho: [-22, 12], incl: -6 + 2 * Math.sin(a * 2) },
    ela: (
      <>
        <G><OT id="ot9" a={a} k={2} x={OXF} y={1000 - pulo} s={OSF} expr="ri" olho={[18, -16]} incl={8}
          maoE={[-104, -176]} objE={envMao(a, { brilho: 0.75, rot: 6, s: 0.5 })} maoD={[66, -70]} /></G>
        <Brilhos a={a} pts={[[OXF - 330, 520, 22], [OXF - 120, 430, 16], [OXF - 300, 700, 12]]} />
      </>
    ),
  });
};

// ---- I1c P9: "Deus deixa a oferta esperando." — close no altar: o envelope sentado, pernas cruzadas, olhando o relógio
const ALTP = { x: 960, y: 1250, s: 2.45 };
const ALTP_TOPO = ALTP.y + ALTAR_TOPO * ALTP.s;
const cenaEspera = (a: number) => {
  const olha = ir(a, M.ofertaC, M.esperando + 0.05, 0, 1, Easing.inOut(Easing.cubic)) * (1 - ir(a, M.esperando + 0.7, M.esperando + 0.95, 0, 0.6));
  const luz = ir(a, M.deus - 0.1, M.deus + 0.4, 0, 1);
  const suspiro = ir(a, M.esperando + 0.55, M.esperando + 1.1, 0, 1, linear);
  return (
    <>
      <V style={{ filter: "blur(4px)" }}>
        <g transform="translate(960 560) scale(1.75) translate(-960 -640)"><G><IgrejaFundo18 a={a} luz={0.6} semCruz /></G></g>
        <rect x={-100} y={-100} width={2120} height={1300} fill="#f0d6a2" opacity={0.2} />
      </V>
      <V>
        {/* luz de cima (Deus = luz, sem rosto) */}
        <g opacity={0.25 + 0.55 * luz}>
          <path d="M760 -60 L1160 -60 L1120 900 L800 900 Z" fill="#fff4cf" opacity={0.6} filter="url(#bri2)" />
          <ellipse cx={960} cy={560} rx={260} ry={200} fill="#fff6d6" opacity={0.6} filter="url(#bri2)" />
        </g>
        <G><g transform={`translate(${ALTP.x} ${ALTP.y}) scale(${ALTP.s})`}><Altar2 a={a} /></g></G>
        <G>
          <g transform={`translate(1205 ${ALTP_TOPO}) scale(1.25) translate(0 -74)`}><Ampulheta2 areia={0.35 + 0.25 * c01((a - T.I1c) / 4)} corre a={a} /></g>
          <g transform={`translate(960 ${ALTP_TOPO + 4}) scale(1.85)`}><EnvelopeVivo a={a} olha={olha} bate={1} suspiro={suspiro} /></g>
          <g transform={`translate(1090 ${ALTP_TOPO - 260})`}><TagEsperando k={1.15} rot={-12 + 3 * Math.sin(a * 2.2)} /></g>
        </G>
      </V>
    </>
  );
};

// ---- I1c P10: "A briga, não." — chicote do envelope (que espera) pra nuvem de briga com despertador; carimbo NÃO ESPERA
const NUV: Pt = [1290, 600];
const cenaBriga2 = (a: number) => {
  const k = mola(a, M.briga - 0.08, { damping: 10, stiffness: 200 });
  const aL = congela(a, [M.nao], 4);
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f3e3c2" />
      <ellipse cx={1290} cy={560} rx={760} ry={480} fill="#fbf2dc" filter="url(#nev2)" />
      <ellipse cx={1290} cy={560} rx={560} ry={420} fill="#d9a38a" opacity={0.18} filter="url(#nev2)" />
      {/* à esquerda, o envelope continua esperando tranquilo no altar */}
      <G>
        <g transform="translate(400 1060) scale(1.05)"><Altar2 a={a} /></g>
        <g transform={`translate(400 ${1060 + ALTAR_TOPO * 1.05 + 2}) scale(0.7)`}><EnvelopeVivo a={a} olha={a > M.nao ? 0 : 0.2} bate={0.6} /></g>
      </G>
      <G><g transform={`translate(${NUV[0] + Math.sin(aL * 31) * 6 * k} ${NUV[1] + Math.cos(aL * 27) * 5 * k})`}><NuvemBriga a={aL} k={k * 0.95} toca={1} /></g></G>
      <QuadroImpacto a={a} t={M.nao} x={NUV[0]} y={NUV[1] + 120} r={260} />
      <CarimboGrande texto="NÃO ESPERA" a={a} de={M.nao} x={NUV[0]} y={NUV[1] + 130} s={0.64} rot={-7} />
    </V>
  );
};
const camBriga2 = (a: number): Cam3 => (a < M.nao - 0.04
  ? camEntre(a, M.aC - 0.12, M.aC + 0.2, [1.12, 520, 640], [1.02, 1180, 560], Easing.out(Easing.cubic))
  : camGolpe(M.nao, M.rapidinho, [1.02, 1180, 560], [1.03, 1190, 560], [1.09, 1230, 570], [1.11, 1240, 570], M.nao - 0.3)(a));

// ================================================================================================ Q1 — CTA como cena
const T_CONG = M.rapidinho - 0.14;
const PCX = 870, PCY = 520, PS = 0.92; // celular
const OXQ = 400, OYQ = 1040, OSQ = 2.0; // ovelha de terno no CTA
const JXQ = 1570, JSQ = 1.42; // Jesus no fundo, à direita
const T_HOME = M.mando + 0.16; // o aviãozinho bate no celular
type Tela = { t: number; n?: string; el: (a: number) => React.ReactNode };
const telaPrint = (n: string, t: number): Tela => ({ t, n, el: (a) => <TelaPrint22 n={n} circ={k01(a, t + 0.12, t + 0.5)} z={ir(a, t + 0.45, t + 1.1, 0, 1, Easing.inOut(Easing.cubic))} /> });
const T_CRIA = M.contada - 0.07, T_FACIL = M.facil - 0.1, T_MAPA = M.mapas - 0.1, T_LINHA = M.linha - 0.1;
const MSG = Array.from("me desculpa, mano 🙏");
const ENVIA = M.msg2; // ela envia a mensagem
/** a conversa com o irmão (tela DESENHADA), do "faz tempo" ao envio */
const chat = (a: number) => {
  const n = a < M.deusD ? 0 : Math.floor(ir(a, M.deusD, M.essa + 0.12, 0, MSG.length + 0.99, linear));
  const env = a >= ENVIA;
  return (
    <TelaChat a={a} teia={ir(a, M.tempoD, M.tempoD + 0.9, 0, 1)} destaque={ir(a, M.msg1 - 0.1, M.msg1 + 0.2, 0, 1) * (1 - ir(a, M.sem + 0.4, M.sem + 0.9, 0, 0.7))}
      visto={ir(a, M.sem - 0.1, M.sem + 0.3, 0, 1)} teclado={ir(a, M.antes + 0.9, M.deusD - 0.02, 0, 1, sai) * (1 - ir(a, ENVIA + 0.35, ENVIA + 0.65, 0, 1))}
      txt={env ? "" : MSG.slice(0, n).join("")} enviado={env ? a - ENVIA : -1} />
  );
};
const T_COM = M.comenta - 0.1; // a tela passa da conversa para os comentários
const TELAS: Tela[] = [
  { t: -1, el: (a) => chat(a) },
  {
    t: T_COM,
    el: (a) => <TelaComentarios a={a} txt={a >= M.que ? "" : "EU QUERO".slice(0, Math.floor(digita(a)))} enviado={a >= M.que ? a - M.que : -1} />,
  },
  { t: T_HOME, n: "home", el: (a) => <TelaPrint22 n="home" z={0} circ={0} /> },
  telaPrint("criacao", T_CRIA),
  telaPrint("conversa_jose", T_FACIL),
  telaPrint("mapa_gn", T_MAPA),
  { ...telaPrint("origens_caim", T_LINHA), el: (a) => <TelaPrint22 n="origens_caim" circ={k01(a, M.tempo - 0.05, M.tempo + 0.3)} z={ir(a, M.tempo + 0.2, M.tempo + 0.9, 0, 1, Easing.inOut(Easing.cubic))} /> },
];
function digita(a: number) { return a < M.eu ? 0 : ir(a, M.eu, M.fimQuero - 0.05, 0, 8.99, linear); }
/** a tela do celular no instante a (troca deslizando, como passar o dedo; a 1ª do app entra com clarão) */
const TelaApp: React.FC<{ a: number }> = ({ a }) => {
  let i = 0;
  TELAS.forEach((x, j) => { if (a >= x.t) i = j; });
  const p = ir(a, TELAS[i].t, TELAS[i].t + 0.22, 0, 1, sai);
  const cur = TELAS[i].el(a);
  if (i === 0 || p >= 1) return <>{cur}</>;
  if (i === 2) return <g>{cur}<rect x={0} y={0} width={SW} height={SH} fill="#ffffff" opacity={1 - p} /></g>;
  return (
    <g>
      <g transform={`translate(${-SW * p} 0)`}>{TELAS[i - 1].el(a)}</g>
      <g transform={`translate(${SW * (1 - p)} 0)`}>{cur}</g>
    </g>
  );
};
/** centro da prova da tela n, em coordenadas da cena (celular sem giro) */
const provaCena = (n: string): Pt => {
  const c = PRINTS[n].c!;
  const [sx, sy] = ptPrint(n, c[0], c[1]);
  return [PCX + PS * (-200 + 16 + sx), PCY + PS * (-410 + 16 + sy)];
};
const PROVA_CAIM = provaCena("origens_caim");

/** fundo do CTA: a mesma igreja, desfocada e quente (papel claro por cima) */
const fundoCta = (a: number) => (
  <V style={{ filter: "blur(6px)" }}>
    <g transform="translate(960 560) scale(1.2) translate(-960 -560)"><G><IgrejaFundo18 a={a} luz={0.9} /></G></g>
    <rect x={-100} y={-100} width={2120} height={1300} fill="#f6ead0" opacity={0.42} />
  </V>
);
/** cena do CTA: fundo, Jesus (à direita, sorrindo, olhando o celular), celular com a tela do app, a ovelha segurando; `extra` por cima */
const cenaCta = (a: number, o: { ov?: Partial<React.ComponentProps<typeof OT>>; jes?: Partial<React.ComponentProps<typeof Ps>>; extra?: React.ReactNode; rotCel?: number; luzCel?: number; atras?: React.ReactNode }) => {
  const ke = mola(a, M.tempoD - 0.12, { damping: 12, stiffness: 140 });
  const rot = o.rotCel ?? -3 + 1.4 * Math.sin(a * 1.2);
  const [sx, sy] = amassa(a, [T_HOME], 0.07, 0.3);
  const respJ = Math.sin(a * 2.3) * 1.5;
  return (
    <>
      {fundoCta(a)}
      <V>
        <Brilho cx={PCX} cy={PCY} rx={430} ry={560} cor="#fff1c4" op={0.55 * (o.luzCel ?? 1)} />
        {o.atras}
        <G><Ps id="jesq" a={a} k={5} x={JXQ} y={1010} s={JSQ} {...JESUS2} expr="sorri" olho={[-26, 6]} incl={-6 + respJ} maoE={[-70, -130]} maoD={[66, -128]} {...o.jes} /></G>
        <g transform={`translate(${PCX} ${PCY + (1 - ke) * 900}) rotate(${rot}) scale(${PS * sx} ${PS * sy})`}>
          <CelularGrande id="cel22" luz={1}><TelaApp a={a} /></CelularGrande>
        </g>
        <G><OT id="otq" a={a} k={2} x={OXQ} y={OYQ} s={OSQ} expr="feliz" olho={[0, -4]} maoE={[-70, -66]} maoD={[142, -128]} {...o.ov} /></G>
        {o.extra}
      </V>
    </>
  );
};
/** ⏸ pequenino no canto (lembra que o vídeo tá pausado) — no CTA inteiro até o "Agora" */
const PausaCanto: React.FC<{ a: number }> = ({ a }) => {
  const k = mola(a, M.comenta - 0.3, { damping: 12, stiffness: 200 });
  if (k <= 0.01 || a >= M.agora) return null;
  return <g transform={`translate(150 150) scale(${0.3 * k * (1 + 0.04 * Math.sin(a * 5))})`}><Pausa /></g>;
};

// ================================================================================================ I2a — ⏸ vira ▶, AGORA VOLTA, mergulho no "Caim e Abel" → amanhecer
const PZ: Pt = [640, 500]; // onde o ⏸ fica pra ela apertar
const MERGULHO0 = M.porque - 0.1, MERGULHO1 = T_VOLTA - 0.06;
const camVolta = (a: number): Cam3 => {
  if (a < MERGULHO0) return camEntre(a, M.agora - 0.1, M.voltaB, [1.18, 920, 525], [1.08, 900, 540]);
  return camEntre(a, MERGULHO0, MERGULHO1, [1.08, 900, 540], [5.2, PROVA_CAIM[0], PROVA_CAIM[1]], Easing.in(Easing.cubic));
};
const cenaAgora = (a: number) => {
  const hit = M.voltaB;
  const kk = acao(a, hit, 0, 1, { prep: 0.28, recuo: 0.3, sobra: 0.08 });
  const flip = k01(a, hit, hit + 0.2);
  const [sx, sy] = amassa(a, [hit], 0.25, 0.35);
  const chega = ir(a, M.agora - 0.05, M.agora + 0.22, 0, 1, sai);
  const pz: Pt = [lerp(150, PZ[0], chega), lerp(150, PZ[1], chega)];
  const sP = lerp(0.3, 0.52, chega);
  const alvo: Pt = [(PZ[0] - 70 - OXQ) / OSQ, (PZ[1] + 40 - OYQ) / OSQ];
  return cenaCta(a, {
    rotCel: ir(a, M.agora, MERGULHO0, -3, 0),
    ov: {
      expr: a > hit ? "ri" : "feliz", olho: [14, -12], maoD: [142, -128],
      maoE: [lerp(-70, alvo[0], kk), lerp(-66, alvo[1], kk)], incl: a > hit ? -6 : 0,
    },
    jes: { olho: [-26, 4], expr: "sorri" },
    extra: (
      <>
        <g filter="url(#tinta)">
          {flip > 0.5 && <g opacity={1 - k01(a, MERGULHO0, MERGULHO0 + 0.3)}><Brilho cx={pz[0]} cy={pz[1]} rx={240} ry={240} cor="#fff1c4" op={0.7} /></g>}
          <g transform={`translate(${pz[0]} ${pz[1]}) rotate(${(1 - chega) * -200}) scale(${Math.max(0.05, Math.abs(Math.cos(Math.PI * flip))) * sx * sP} ${sy * sP})`}><Pausa play={flip > 0.5} /></g>
          <Impacto a={a} de={hit} x={pz[0]} y={pz[1]} r={150} n={12} />
        </g>
        <QuadroImpacto a={a} t={hit} x={pz[0]} y={pz[1]} r={170} />
        <CarimboGrande texto="AGORA VOLTA" a={a} de={hit + 0.14} x={1330} y={810} s={0.46} rot={-6} />
        {/* o "Caim e Abel" do celular acende dourado antes do mergulho */}
        <g opacity={k01(a, MERGULHO0 + 0.1, MERGULHO0 + 0.5)}>
          <ellipse cx={PROVA_CAIM[0]} cy={PROVA_CAIM[1]} rx={110} ry={44} fill="#ffe7a0" opacity={0.55} filter="url(#bri2)" />
        </g>
      </>
    ),
  });
};
/** amanhecer que se abre a partir do centro (onde a câmera mergulha) e cobre a tela; quadro final claro e dourado */
const hudAmanhecer = (a: number) => {
  const r = ir(a, MERGULHO1 - 0.5, MERGULHO1 - 0.05, 0, 1250, Easing.in(Easing.quad));
  if (r <= 1) return null;
  return (
    <H>
      <defs><clipPath id="aman2"><circle cx={960} cy={540} r={r} /></clipPath></defs>
      <g clipPath="url(#aman2)"><Amanhecer id="am2" a={a} sol={ir(a, MERGULHO1 - 0.5, T_VOLTA + 0.4, 0.3, 1)} /></g>
      <circle cx={960} cy={540} r={r} fill="none" stroke="#fff6d6" strokeWidth={40 * (1 - r / 1250)} opacity={0.8} filter="url(#bri2)" />
    </H>
  );
};

// ================================================================================================ I1d — a mensagem sem resposta
// P11a "Sabe aquele irmão que você não fala faz tempo?" — no altar com o envelope, o celular vibra no bolso; ela tira e olha; murcha
const cenaVibra = (a: number) => {
  const vib = ir(a, M.irmaoD - 0.05, M.irmaoD + 0.05, 0, 1) * (1 - ir(a, M.voceD + 0.1, M.voceD + 0.3, 0, 1));
  const tira = ir(a, M.voceD - 0.1, M.voceD + 0.3, 0, 1, Easing.out(Easing.back(1.6)));
  const triste = ir(a, M.tempoD - 0.5, M.tempoD - 0.1, 0, 1);
  const bolso: Pt = [-34, -96];
  const cel = <g transform="rotate(-8) scale(0.55)"><CelularMini a={a} vibra={vib} luz={vib > 0 || tira > 0 ? 1 : 0} /></g>;
  return cenaIgreja(a, {
    jes: { expr: "calmo", olho: [-26, 8], incl: -4 * triste },
    ela: (
      <>
      <G><OT id="otd1" a={a} k={2} x={OXA} y={1000} s={OSA} expr={triste > 0.5 ? "triste" : vib > 0.1 ? "surpresa" : "feliz"} reacao={vib > 0.4 && tira < 0.5}
        olho={tira > 0.3 ? [-10, 16] : [22, -6]} orelha={0.8 * triste} incl={tira > 0.3 ? 8 : 0}
        maoD={[86, -150]} objD={envMao(a, { rot: 4 })}
        maoE={tira > 0.02 ? [lerp(bolso[0], -64, tira), lerp(bolso[1], -170, tira)] : [-70, -66]}
        objE={tira > 0.02 ? cel : undefined} /></G>
      {tira <= 0.02 && <G><g transform={`translate(${OXA + bolso[0] * OSA} ${1000 + (bolso[1] + 24) * OSA}) scale(${OSA})`}>{cel}</g></G>}
      </>
    ),
  });
};
// P11c "Antes do envelope," — ela pousa o envelope no altar (com o celular na outra mão); Jesus olha e espera
const PA = M.envelopeD + 0.2;
const cenaAntes = (a: number) => {
  const leva = ir(a, M.antes, PA, 0, 1, Easing.inOut(Easing.cubic));
  const solta = ir(a, PA + 0.1, PA + 0.4, 0, 1);
  const pousou = a >= PA;
  const [sx, sy] = amassa(a, [PA], 0.05, 0.3);
  return cenaIgreja(a, {
    jes: { expr: a > PA + 0.1 ? "sorri" : "calmo", olho: [-26, 10], incl: a > PA ? -6 : -3 },
    env: pousou ? <G><g transform={`translate(${ENV_ALT[0]} ${ENV_ALT[1]}) rotate(-6)`}><EnvelopeOferta2 a={a} s={0.52} /></g></G> : null,
    ela: (
      <>
        <G><OT id="otd3" a={a} k={2} x={OXA} y={1000} s={OSA} ss={[sx, sy]} expr={pousou ? "doce" : "triste"} olho={pousou ? [-12, 14] : [24, 6]} orelha={pousou ? 0.2 : 0.6}
          maoD={[lerp(lerp(86, 112, leva), 70, solta), lerp(lerp(-150, -196, leva), -110, solta)]} objD={pousou ? undefined : envMao(a, { rot: -2 })}
          maoE={[-64, -170]} objE={<g transform="rotate(-8) scale(0.55)"><CelularMini a={a} /></g>} /></G>
        <Impacto a={a} de={PA} x={ENV_ALT[0]} y={ALT_TOPO} r={46} n={7} />
      </>
    ),
  });
};
// P11b/P11d: o celular grande (mesma cena do CTA): a conversa, o "visto", a teia; depois ela digita e envia; Jesus sorri e acena
const camChat = (a: number): Cam3 => (a < M.sem - 0.1
  ? camEntre(a, M.tempoD - 0.05, M.sem - 0.1, [1.42, PCX - 250, PCY - 70], [1.52, PCX - 270, PCY - 100])
  : camEntre(a, M.sem - 0.1, M.sem + 0.4, [1.52, PCX - 270, PCY - 100], [1.68, PCX - 240, PCY - 130], Easing.inOut(Easing.cubic)));
// (celular à direita do quadro: o canto de cima à esquerda é do letreiro do item)
const camEnvia = (a: number): Cam3 => camEntre(a, M.deusD - 0.1, ENVIA + 0.5, [1.2, 800, 560], [1.26, 780, 560]); // (a câmera não passa da borda: x ≥ 960/zoom)
const cenaEnvia = (a: number) => {
  const env = a >= ENVIA;
  const nod = env && a < ENVIA + 0.9 ? Math.sin(((a - ENVIA) / 0.45) * Math.PI) : 0;
  const digitando = a > M.deusD && !env;
  return cenaCta(a, {
    ov: { expr: env ? "ri" : "doce", olho: env ? [30, -10] : [24, -14], incl: env ? -6 : 4, maoE: digitando ? [60 + 6 * Math.sin(a * 30), -150] : env ? [-110, -170] : [-70, -66] },
    jes: { x: 1360, expr: env ? "sorri" : "calmo", olho: [-28, 8], incl: -7 + 7 * nod },
    extra: (
      <>
        <Impacto a={a} de={ENVIA} x={PCX + 40} y={PCY + 40} r={140} n={10} />
        <Brilhos a={a} pts={env ? [[PCX + 230, PCY - 120, 18], [PCX - 220, PCY - 60, 14], [1240, 420, 14]] : []} />
      </>
    ),
  });
};

// ================================================================================================ PLANOS
const P10: Plano = { de: M.aC - 0.12, cam: camBriga2, cena: (a) => cenaBriga2(a), tremor: (a) => tremor(a, [M.nao], 18, 0.45) };
const camCong = (): Cam3 => camEnvia(T_CONG);

export const PLANOS_2: Plano[] = [
  // 1 · I1a "Um: a oferta de quem tá brigado." — vira a página: casa de manhã; briga na porta; ela BATE A PORTA na cara do irmão; "hunf"; sai
  {
    de: INICIO, virada: true, cam: camBriga, cena: (a) => cenaBriga(a),
    tremor: (a) => tremor(a, [SL], 20, 0.45),
    filtro: (a) => (a > T.I1b - 0.1 ? `blur(${ir(a, T.I1b - 0.1, T.I1b, 0, 6)}px)` : undefined),
  },
  // 2 · I1b "Jesus disse: se você tá…" — chicote pra igreja: ela entra pela esquerda com o envelope; Jesus ao lado do altar, à direita
  {
    de: T.I1b,
    cam: (a) => camEntre(a, T.I1b, T.I1b + 0.28, [1.05, 420, 560], [1.0, 960, 540], sai),
    filtro: (a) => (a < T.I1b + 0.12 ? `blur(${ir(a, T.I1b, T.I1b + 0.12, 6, 0)}px)` : undefined),
    cena: (a) => cenaCaminho(a),
  },
  // 3 · "…levando a tua oferta pro altar" — a câmera acompanha de perto; ela ergue o envelope (orgulho) e chega ao altar
  {
    de: M.levando - 0.08,
    cam: (a) => {
      // continua o plano anterior (sem corte): a câmera se aproxima e passa a acompanhar
      const x = xCaminho(a);
      const alvo = camEntre(a, M.levando - 0.08, M.altar + 0.3, [1.3, x + 220, 610], [1.34, OXA + 190, 600]);
      const k = ir(a, M.levando - 0.08, M.levando + 1.0, 0, 1, Easing.inOut(Easing.quad));
      return [lerp(1.0, alvo[0], k), lerp(960, alvo[1], k), lerp(540, alvo[2], k)];
    },
    cena: (a) => cenaCaminho(a),
  },
  // 4 · "…e lembra que teu irmão tem alguma coisa contra você," — ela trava; balão com a briga; engole seco
  { de: M.lembra - 0.12, cam: (a) => camEntre(a, M.lembra - 0.12, T.J1 - 0.1, [1.28, OXA + 190, 620], [1.38, 780, 650]), cena: (a) => cenaLembra(a) },
  // 5 · J1 "deixa ali a tua…" — close a dois: Jesus põe a mão no ombro dela e fala, calmo; ela olha pra ele
  { de: T.J1 - 0.1, cam: (a, de, ate) => camEntre(a, de, ate, [1.02, 930, 560], [1.08, 930, 540]), cena: (a) => cenaDeixa(a) },
  // 6 · "…oferta." — ela pousa o envelope no altar: ESPERANDO + ampulheta; Jesus mostra o altar com a mão aberta
  { de: M.oferta3 - 0.12, cam: camPousa, cena: (a) => cenaPousa(a) },
  // 7 · "Vai primeiro fazer as pazes." — corre em arco até a casa; o irmão abre; ABRAÇO (corações)
  { de: M.vai - 0.08, cam: camPazes, cena: (a) => cenaPazes(a), tremor: (a) => tremor(a, [POUSO6], 6, 0.2) },
  // 8 · "Depois volta." — ela volta correndo e pega o envelope, que agora brilha; Jesus sorri
  { de: M.depois - 0.1, cam: (a) => camEntre(a, M.depois - 0.1, M.fimJ1 + 0.1, [1.08, 860, 600], [1.16, 840, 590]), cena: (a) => cenaVolta(a) },
  // 9 · I1c "Mateus cinco, vinte e quatro." — close a dois, envelope brilhando no peito, mão no ombro; carimbo MT 5:24
  {
    de: T.I1c - 0.1, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 930, 560], [1.08, 905, 540]), cena: (a) => cenaMt(a),
    hud: (a) => <H>{a >= M.mateus && <Carimbo texto="MT 5:24" de={Math.round((M.mateus + 0.05) * 30)} x={1640} y={820} />}</H>,
  },
  // 10 · "Deus deixa a oferta esperando." — close no altar: o envelope sentado de pernas cruzadas olhando o relógio (luz de cima)
  { de: M.deus - 0.1, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 560], [1.1, 960, 590]), cena: (a) => cenaEspera(a) },
  // 11 · "A briga, não." — chicote pra nuvem de briga com despertador; carimbo NÃO ESPERA (golpe); acende o item 1
  P10,

  // ================================================================ I1d — a mensagem sem resposta (tela de mensagem DESENHADA)
  // 12 · "Sabe aquele irmão que você não fala faz tempo?" — no altar, o celular vibra no bolso; ela tira, olha e murcha
  { de: T.I1d - 0.03, cam: (a, de, ate) => camEntre(a, de, ate, [1.2, 820, 620], [1.3, 770, 600]), cena: (a) => cenaVibra(a) },
  // 13 · "…tempo? Aquela mensagem que você deixou sem resposta?" — o celular sobe grande: a última mensagem dele, "visto", relógio, teia
  { de: M.tempoD - 0.06, cam: camChat, cena: (a) => cenaCta(a, { ov: { expr: "triste", olho: [26, -12], orelha: 0.7 }, jes: { expr: "calmo", olho: [-28, 8] } }) },
  // 14 · "Antes do envelope," — ela pousa o envelope no altar; Jesus olha
  { de: M.antes - 0.08, cam: (a, de, ate) => camEntre(a, de, ate, [1.24, 860, 640], [1.32, 840, 630]), cena: (a) => cenaAntes(a) },
  // 15 · "Deus quer essa mensagem." — ela digita "me desculpa, mano 🙏" e ENVIA; Jesus sorri e acena com a cabeça (acende o item 1)
  { de: M.deusD - 0.1, cam: camEnvia, cena: (a) => cenaEnvia(a) },

  // ================================================================ CTA (Q1) como cena
  // 12 · "Rapidinho:" — o quadro CONGELA em cinza, o ⏸ cai com impacto, PAUSA RÁPIDA, barra de player
  {
    de: T_CONG,
    cam: (a) => { const c = camCong(); return camEntre(a, M.rapidinho, M.comenta, c, [c[0] * 1.03, c[1], c[2]]); },
    filtro: (a) => `grayscale(${ir(a, M.rapidinho, M.rapidinho + 0.2, 0, 0.9)}) brightness(${ir(a, M.rapidinho, M.rapidinho + 0.2, 1, 0.82)})`,
    cena: () => cenaEnvia(T_CONG),
    tremor: (a) => tremor(a, [M.rapidinho + 0.2], 12, 0.3),
    hud: (a) => {
      const t0 = M.rapidinho, bate = t0 + 0.2;
      const y = a < bate ? ir(a, t0, bate, -260, 420, Easing.in(Easing.quad)) : 420;
      const [sx, sy] = amassa(a, [bate], 0.28, 0.4);
      return (
        <H>
          <rect x={0} y={0} width={1920} height={1080} fill="#1d1820" opacity={0.16 * ir(a, t0, t0 + 0.2, 0, 1)} />
          <g filter="url(#tinta)">
            <g transform="translate(160 880)"><BarraPlayer w={1600} p={M.rapidinho / DURACAO} tempo={`${mmss(M.rapidinho)} / ${mmss(DURACAO)}`} /></g>
            <QuadroImpacto a={a} t={bate} x={960} y={420} r={300} />
            <g transform={`translate(960 ${y + 150}) scale(${sx} ${sy}) translate(0 -150)`}><Pausa s={1.05} /></g>
            <Impacto a={a} de={bate} x={960} y={420} r={200} n={12} />
          </g>
          <CarimboGrande texto="PAUSA RÁPIDA" a={a} de={bate + 0.16} x={960} y={700} s={0.52} rot={-6} />
        </H>
      );
    },
  },
  // 13 · "comenta eu quero," — na igreja (desfocada, quente): o celular sobe; ela olha pra câmera; EU QUERO digitado e enviado com coração; Jesus sorri
  {
    de: M.comenta - 0.08,
    cam: (a) => camEntre(a, M.comenta - 0.08, M.que + 0.2, [1.0, 960, 540], [1.06, 1000, 530]),
    tremor: (a) => tremor(a, [M.que], 6, 0.22),
    cena: (a) => {
      const n = digita(a);
      const kb = mola(a, M.comenta + 0.05, { damping: 11, stiffness: 220 });
      const env = a >= M.que;
      const pulo = env ? Math.abs(Math.sin((a - M.que) * 7)) * 30 * Math.exp(-(a - M.que) * 1.4) : 0;
      return cenaCta(a, {
        ov: { expr: env ? "ri" : "feliz", olho: [0, -2], y: OYQ - pulo, maoE: env ? [-110, -190] : [-70, -66] },
        jes: { olho: [-28, 8], expr: env ? "sorri" : "calmo", incl: env ? -10 : -5 },
        extra: (
          <>
            {kb > 0 && <Em x={1330} y={330}><g transform={`scale(${(0.55 + 0.45 * Math.min(kb, 1.1)) * 0.78}) rotate(-3)`}><BalaoDigita txt="EU QUERO" n={n} tam={100} a={a} enviado={env} /></g></Em>}
            <Impacto a={a} de={M.que} x={1330} y={330} r={240} n={14} />
            <Coracoes a={a} t0={M.que} x={1350} y={300} n={9} alt={300} s={0.55} />
          </>
        ),
      });
    },
    hud: (a) => <H><PausaCanto a={a} />{ET("COMENTA", M.comenta - 0.06, 1330, 112, 92, -3, COR.verm)}</H>,
  },
  // 14 · "…que eu te mando a Bíblia inteira" — o aviãozinho de papel entra em arco e ABRE o celular na tela inicial do app
  {
    de: M.mando - 0.3,
    cam: (a) => camEntre(a, T_HOME - 0.05, M.contada, [1.06, 1000, 530], [1.16, 900, 520]),
    tremor: (a) => tremor(a, [T_HOME], 6, 0.22),
    cena: (a) => {
      const [ax, ay, ang] = arco(a, M.mando - 0.3, T_HOME, [2000, 80], [PCX + 30, PCY - 330], 140, Easing.inOut(Easing.quad));
      const sai2 = ir(a, M.mando - 0.3, M.mando, 1, 0);
      return cenaCta(a, {
        ov: { expr: a > T_HOME ? "ri" : "feliz", olho: a > T_HOME ? [20, -10] : [24, -20] },
        jes: { olho: [-28, 4], incl: -9 },
        extra: (
          <>
            {sai2 > 0 && <Em x={1330} y={330}><g transform={`scale(${0.78 * sai2}) rotate(-3)`}><BalaoDigita txt="EU QUERO" n={9} tam={100} a={a} enviado /></g></Em>}
            {a < T_HOME && <Em x={ax} y={ay} rot={ang}><Aviao s={0.5} /></Em>}
            <Impacto a={a} de={T_HOME} x={PCX + 30} y={PCY - 330} r={110} n={12} />
            <Brilhos a={a} pts={a > T_HOME ? [[PCX - 240, PCY - 300, 20], [PCX + 250, PCY - 200, 16], [PCX + 230, PCY + 300, 13]] : []} />
          </>
        ),
      });
    },
    hud: (a) => <H><PausaCanto a={a} /></H>,
  },
  // 15–18 · uma tela REAL por palavra, com círculo vermelho na prova: contada → criação · fácil → conversa de José · mapas → mapa de Gênesis ·
  //         linha do tempo → "Caim e Abel" (a ponte pro item 2). A câmera é CONTÍNUA (cada troca puxa/solta o zoom, sem corte); Jesus e ela reagem.
  ...([
    [T_CRIA, [1.16, 900, 520], [1.27, 870, 510], "criacao"],
    [T_FACIL, [1.27, 870, 510], [1.17, 960, 545], "conversa_jose"],
    [T_MAPA, [1.17, 960, 545], [1.27, 900, 535], "mapa_gn"],
    [T_LINHA, [1.27, 900, 535], [1.18, 920, 525], "origens_caim"],
  ] as [number, Cam3, Cam3, string][]).map(([t, c0, c1, n], i): Plano => ({
    de: t - 0.04,
    cam: (a, de, ate) => camEntre(a, de, ate, c0, c1, Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const nod = Math.sin(Math.min(1, Math.max(0, (a - t) / 0.45)) * Math.PI);
      const caim = n === "origens_caim";
      const aponta = caim ? ir(a, M.tempo - 0.15, M.tempo + 0.15, 0, 1, sai) : 0;
      return cenaCta(a, {
        ov: { expr: i % 2 ? "ri" : "feliz", olho: [22, -14 + 6 * nod], incl: -5 * nod, maoE: i === 2 ? [-104, -150] : [-70, -66] },
        jes: { olho: [-28, 6], incl: -8 - 4 * nod - 6 * aponta, maoE: caim ? [lerp(-70, -120, aponta), lerp(-130, -232, aponta)] : [-70, -130] },
        extra: <Brilhos a={a} pts={[[PCX - 230 + i * 30, PCY - 290, 16], [PCX + 240, PCY + 180 - i * 40, 13]]} />,
      });
    },
    hud: (a) => <H><PausaCanto a={a} /></H>,
  })),
  // 19 · I2a "Agora volta, porque a segunda…" — o ⏸ voa do canto, ela aperta, ele GIRA e vira ▶; AGORA VOLTA;
  //      a câmera mergulha no "Caim e Abel" do celular, que se abre num amanhecer dourado (a parte 3 assume em T_VOLTA)
  {
    de: M.agora - 0.1, cam: camVolta, cena: (a) => cenaAgora(a),
    tremor: (a) => tremor(a, [M.voltaB], 10, 0.3),
    hud: (a) => hudAmanhecer(a),
  },
];

// ================================================================================================ faixa de apoio, rastreador, som
export const APOIO_2: Ap[] = [
  { t: T.I1a - 0.05, txt: "1: A OFERTA DE QUEM TÁ *BRIGADO*" },
  { t: T.I1b - 0.05, txt: "*JESUS* DISSE:" },
  { t: M.levando - 0.1, txt: "LEVANDO A OFERTA PRO *ALTAR*…" },
  { t: M.lembra - 0.1, txt: "…E LEMBRA DO *IRMÃO*" },
  { t: T.J1 - 0.08, txt: "“DEIXA ALI A TUA *OFERTA*”" },
  { t: M.vai - 0.1, txt: "“VAI FAZER AS *PAZES*”" },
  { t: M.depois - 0.1, txt: "“DEPOIS *VOLTA*”" },
  { t: T.I1c - 0.08, txt: "TÁ ESCRITO: *MT 5:24*" },
  { t: M.deus - 0.1, txt: "A OFERTA *ESPERA*…" },
  { t: M.aC - 0.1, txt: "A BRIGA, *NÃO*." },
  { t: M.sabe - 0.1, txt: "AQUELE *IRMÃO*…" },
  { t: M.aquela - 0.1, txt: "A MENSAGEM *SEM RESPOSTA*" },
  { t: M.antes - 0.1, txt: "ANTES DO *ENVELOPE*…" },
  { t: M.deusD - 0.1, txt: "DEUS QUER ESSA *MENSAGEM*" },
  { t: M.comenta - 0.1, txt: "COMENTA *EU QUERO*" },
  { t: M.mando - 0.1, txt: "A BÍBLIA *INTEIRA* CONTADA" },
  { t: M.jeito - 0.1, txt: "DE UM JEITO *FÁCIL*" },
  { t: M.mapas - 0.1, txt: "*MAPAS* E LINHA DO TEMPO" },
  { t: M.agora - 0.1, txt: "AGORA *VOLTA*…" },
];
export const ACENDE_2: number[] = [ENVIA];

export const SFX_2: { t: number; sfx: string; forca?: number }[] = [
  { t: B0, sfx: "pop", forca: 0.25 },
  { t: B0 + 0.71, sfx: "pop", forca: 0.25 },
  { t: B0 + 1.21, sfx: "pop", forca: 0.25 },
  { t: SL, sfx: "porta_bate", forca: 1 },
  { t: SAI_ANDA, sfx: "whoosh", forca: 0.2 },
  { t: T.I1b - 0.12, sfx: "whoosh", forca: 0.45 },
  { t: T.I1b + 0.1, sfx: "sino", forca: 0.22 },
  { t: M.oferta2, sfx: "brilho", forca: 0.3 },
  { t: M.altar, sfx: "tum", forca: 0.22 },
  { t: M.lembra, sfx: "pop", forca: 0.5 },
  { t: M.irmao, sfx: "pop", forca: 0.25 },
  { t: M.contra, sfx: "porta_bate", forca: 0.3 },
  { t: POUSA, sfx: "papel", forca: 0.5 },
  { t: TAG, sfx: "plim", forca: 0.4 },
  { t: M.vai - 0.06, sfx: "whoosh", forca: 0.55 },
  { t: POUSO6, sfx: "tum", forca: 0.35 },
  { t: ABRE6, sfx: "porta_abre", forca: 0.45 },
  { t: ABRACO, sfx: "pop", forca: 0.45 },
  { t: ABRACO + 0.05, sfx: "brilho", forca: 0.3 },
  { t: M.depois - 0.12, sfx: "whoosh", forca: 0.5 },
  { t: CHEGA7, sfx: "tum", forca: 0.3 },
  { t: PEGA7, sfx: "brilho", forca: 0.6 },
  { t: M.mateus + 0.05, sfx: "carimbo", forca: 0.55 },
  { t: M.deus, sfx: "coral", forca: 0.2 },
  { t: M.esperando + 0.55, sfx: "vento", forca: 0.15 },
  { t: M.aC - 0.12, sfx: "whoosh", forca: 0.45 },
  { t: M.briga - 0.05, sfx: "sino", forca: 0.3 },
  { t: M.nao, sfx: "carimbo", forca: 1 },
  { t: M.irmaoD, sfx: "tum", forca: 0.2 },
  { t: M.irmaoD + 0.25, sfx: "tum", forca: 0.2 },
  { t: M.tempoD - 0.1, sfx: "whoosh", forca: 0.35 },
  { t: M.msg1, sfx: "pop", forca: 0.3 },
  { t: M.sem, sfx: "tum", forca: 0.3 },
  { t: PA, sfx: "papel", forca: 0.4 },
  { t: M.deusD + 0.2, sfx: "pop", forca: 0.12 },
  { t: M.deusD + 0.6, sfx: "pop", forca: 0.12 },
  { t: ENVIA, sfx: "whoosh", forca: 0.5 },
  { t: ENVIA + 0.15, sfx: "plim", forca: 0.55 },
  { t: M.rapidinho + 0.2, sfx: "baque", forca: 0.9 },
  { t: M.rapidinho + 0.36, sfx: "carimbo", forca: 0.5 },
  { t: M.comenta - 0.05, sfx: "whoosh", forca: 0.35 },
  { t: M.eu, sfx: "pop", forca: 0.15 },
  { t: M.eu + 0.3, sfx: "pop", forca: 0.15 },
  { t: M.que, sfx: "plim", forca: 0.6 },
  { t: M.mando - 0.3, sfx: "whoosh", forca: 0.45 },
  { t: T_HOME, sfx: "pop", forca: 0.5 },
  { t: T_CRIA, sfx: "papel", forca: 0.3 },
  { t: T_FACIL, sfx: "papel", forca: 0.3 },
  { t: T_MAPA, sfx: "papel", forca: 0.3 },
  { t: T_LINHA, sfx: "papel", forca: 0.3 },
  { t: M.agora, sfx: "pop", forca: 0.4 },
  { t: M.voltaB, sfx: "baque", forca: 0.8 },
  { t: M.voltaB + 0.14, sfx: "carimbo", forca: 0.5 },
  { t: MERGULHO0, sfx: "whoosh", forca: 0.7 },
  { t: MERGULHO1 - 0.4, sfx: "brilho", forca: 0.5 },
];

