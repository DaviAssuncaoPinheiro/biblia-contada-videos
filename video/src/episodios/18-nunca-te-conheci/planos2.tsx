// Planos do ep. 18 — PARTE 2: item 1 "CHAMAR DE SENHOR" (I1a–I1e, Mt 7:21) + CTA (Q1). De T.I1a − 0,12 até T.I2a.
// Cor: igreja por dentro, quente e contida (madeira, vitral dessaturado) → raio-X azul-escuro no peito → papel claro no CTA.
// Eixo: multidão/Ovelha de terno à ESQUERDA, Jesus à DIREITA. Tudo ancorado em palavra (w/wf); nada de segundo solto.
//  p1  I1a  igreja cheia cantando, braços pro alto; a Ovelha de terno no meio, debaixo da cruz (virada de página)
//  p2  I1b  "Jesus disse": a porta lateral abre e Jesus está no vão, sério; em "nem" ele balança a cabeça
//  p3  I1b  "Senhor, Senhor": balões SENHOR! estouram da multidão, um por palavra (+ ecos)
//  p4  I1b  "vai entrar no reino": a porta dourada fechada; os balões batem nela e estouram/murcham. Carimbo MT 7:21
//  p5  I1c  close: a Ovelha de terno canta de olhos fechados, notas subindo
//  p6  I1c  "e nunca ter falado com ele": a câmera mergulha no peito → raio-X: coração com cadeado; Jesus bate (TOC TOC)
//  p7  I1d  close doce: "SENHOR!" (balão), mão no peito
//  p8  I1d  "e na vida quem manda é você": tela dividida; a outra mão segura o CONTROLE REMOTO ("QUEM MANDA: EU");
//           em "você" ela aperta o botão com cara marota e uma coroa cai na cabeça dela
//  p9  I1e  "Ele não procura quem fala o nome": Jesus balança a cabeça; o balão SENHOR! murcha
//  p10 I1e  "Procura quem faz a vontade do Pai": Jesus estende a mão; ela larga o controle (a coroa cai) e põe o casco
//           na mão dele em "Pai" (batida de fecho). Etiqueta A VONTADE DO PAI
//  p11 Q1   CTA: papel claro, celular grande com os prints reais + 2 inclinados, letreiro COMENTA / EU QUERO
import React from "react";
import { Easing } from "remotion";
import { Carimbo, FONTE } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { amassa, SS, tremor } from "../../estilo/dinamica";
import { Ceu2, Nuvem2 } from "../../estilo/v2/cenario2";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Em, Impacto, ir, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Rasgo } from "../17-como-vencer-a-tentacao/extra1";
import { ET, H, Ov, Plano, Ps, T, w } from "./comum";
import { OvelhaTerno, OvelhaTernoProps, TERNO } from "./terno";
import { PortaDourada } from "./porta";
import {
  BalaoSenhor18, Banco18, Clic, ControleRemoto18, CoracaoCadeado18, Coroa18, IgrejaFundo18, Lenco, NotasSaindo, RaioX18, TocToc18,
} from "./elenco2";
import { Celular18, FundoCTA18, TiraCTA18 } from "./elenco2_cta";
import type { TelaApp18 } from "./elenco2_cta";

type Pt = [number, number];
const L = "#3b2416";
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const lim = (v: number, x: number, y: number) => Math.max(x, Math.min(y, v));
const f1 = (n: number) => n.toFixed(1);
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const eo = Easing.out(Easing.cubic);
const ei = Easing.in(Easing.quad);
/** sino 0→1→0 num intervalo */
const bump = (a: number, t: number, dur = 0.16) => (a < t || a > t + dur ? 0 : Math.sin((Math.PI * (a - t)) / dur));

export const M2 = {
  um: w("I1a", "Um:"), chamar: w("I1a", "chamar"), senhorA: w("I1a", "Senhor."),
  jesus: w("I1b", "Jesus"), disse: w("I1b", "disse:"), nem: w("I1b", "nem"), diz: w("I1b", "diz"), s1: w("I1b", "Senhor,", 1), s2: w("I1b", "Senhor,", 2),
  vai: w("I1b", "vai"), entrar: w("I1b", "entrar"), reino: w("I1b", "reino."), mateus: w("I1b", "Mateus"), vinte: w("I1b", "vinte"),
  cantar: w("I1c", "cantar"), nome: w("I1c", "nome"), culto: w("I1c", "culto"), inteiro: w("I1c", "inteiro…"), eC: w("I1c", "e"), nunca: w("I1c", "nunca"), falado: w("I1c", "falado"), comC: w("I1c", "com"), eleC: w("I1c", "ele."),
  dizer: w("I1d", "dizer"), senhorD: w("I1d", "Senhor"), boca: w("I1d", "boca…"), eD: w("I1d", "e"), vida: w("I1d", "vida"), quem: w("I1d", "quem"), manda: w("I1d", "manda"), voce: w("I1d", "você."),
  naoE: w("I1e", "não"), procura: w("I1e", "procura", 1), fala: w("I1e", "fala"), nomeE: w("I1e", "nome."), procura2: w("I1e", "procura", 2), faz: w("I1e", "faz"), vontade: w("I1e", "vontade"), pai: w("I1e", "Pai."),
  rap: w("Q1", "Rapidinho:"), comenta: w("Q1", "comenta"), eu: w("Q1", "eu", 1), quero: w("Q1", "quero,"), mando: w("Q1", "mando"), biblia: w("Q1", "Bíblia"), inteira: w("Q1", "inteira,"),
  contada: w("Q1", "contada"), facil: w("Q1", "fácil."), deG: w("Q1", "De"), genesis: w("Q1", "Gênesis"), apoc: w("Q1", "Apocalipse,"), uma: w("Q1", "uma"), historia: w("Q1", "história"),
  comQ: w("Q1", "com"), mapas: w("Q1", "mapas,"), personagens: w("Q1", "personagens"), linha: w("Q1", "linha"), tempoQ: w("Q1", "tempo."),
};
const M = M2;

// inícios dos planos
const P1 = T.I1a - 0.12, P2 = M.jesus - 0.1, P3 = M.s1 - 0.12, P4 = M.vai - 0.1, P5 = T.I1c - 0.1, P6 = M.eC - 0.06,
  P7 = T.I1d - 0.1, P8 = M.eD - 0.08, P9 = T.I1e - 0.1, P10 = M.procura2 - 0.1, P11 = T.Q1 - 0.17;

// ------------------------------------------------------------------------------------------------ atalhos
type PosT = { x: number; y: number; s?: number; ss?: Pt; rot?: number; a: number; k?: number; olho?: Pt; pulo?: number; frente?: React.ReactNode };
/** Ovelha de terno posicionada (pisca sozinha; `olho` em px como no Ov) */
const OvT: React.FC<Omit<OvelhaTernoProps, "olhar"> & PosT> = ({ x, y, s = 1, ss = [1, 1], rot = 0, a, k = 3, olho = [0, 0], pulo = 0, vira, frente, ...p }) => (
  <Em x={x} y={y - pulo * s} s={s} rot={rot}><SS s={ss}>
    <OvelhaTerno id="ovt" piscar={pisca(a, k)} olhar={[lim(olho[0] * 0.16, -3.5, 3.5), lim(olho[1] * 0.16, -3.5, 3.5)]} vira={vira ?? lim(olho[0] / 26, -1, 1) * 0.7} {...p} />
    {frente}
  </SS></Em>
);
/** grupo desenhado ao vivo com o tremor de tinta v2 */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g filter="url(#t2)">{children}</g></svg>
);
/** coroa + sorriso maroto presos na cabeça (vão em `frente`, coordenadas locais da ovelha) */
const NaCabeca: React.FC<{ incl?: number; vira?: number; coroa?: number; marota?: boolean }> = ({ incl = 0, vira = 0, coroa = 0, marota }) => (
  <g transform={`rotate(${f1(incl)} 0 -134)`}>
    {marota && (
      <g transform={`translate(${f1(vira * 22)} 0)`}>
        <ellipse cx={0} cy={-163} rx={11} ry={5} fill="#fff7ea" />
        <path d="M-10 -166 Q1 -157 12 -170" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        <path d="M12 -170 l4 -3" stroke={L} strokeWidth={2.6} strokeLinecap="round" />
      </g>
    )}
    {coroa > 0.01 && (
      <g transform={`translate(${f1(vira * 4)} ${f1(-266 - 70 * (1 - eo(c01(coroa))))}) rotate(${f1(-8 + 6 * (1 - c01(coroa)))})`} opacity={c01(coroa * 3)}><Coroa18 s={0.82} /></g>
    )}
  </g>
);

// ------------------------------------------------------------------------------------------------ a congregação
type Fiel = { x: number; y: number; s: number; c: number; t: number; ph: number };
const LENCOS = ["#c9704f", "#7e9ea3", "#93a573", "#9a7590", "#d6aa5c", "#b4452f"];
const TRAS: Fiel[] = [
  { x: 280, y: 735, s: 0.74, c: 0, t: 1, ph: 0.3 }, { x: 500, y: 735, s: 0.74, c: 2, t: 0, ph: 1.4 },
  { x: 1230, y: 735, s: 0.74, c: 4, t: 2, ph: 2.1 }, { x: 1450, y: 735, s: 0.74, c: 1, t: 0, ph: 0.9 },
];
const MEIO: Fiel[] = [
  { x: 170, y: 860, s: 0.92, c: 3, t: 0, ph: 2.6 }, { x: 420, y: 860, s: 0.92, c: 5, t: 1, ph: 0.2 },
  { x: 1150, y: 860, s: 0.92, c: 0, t: 0, ph: 1.7 }, { x: 1390, y: 860, s: 0.92, c: 2, t: 2, ph: 3.1 },
];
const FRENTE: Fiel[] = [
  { x: 300, y: 1010, s: 1.12, c: 1, t: 2, ph: 1.1 }, { x: 620, y: 1010, s: 1.12, c: 4, t: 0, ph: 2.3 }, { x: 1290, y: 1010, s: 1.12, c: 5, t: 1, ph: 0.6 },
];
/** uma ovelha da congregação: t 0 = dois braços pro alto, 1 = palmas, 2 = um braço só */
const Fiel1: React.FC<{ f: Fiel; a: number; i: number; grita?: number }> = ({ f, a, i, grita = 0 }) => {
  const sw = Math.sin(a * 2.3 + f.ph);
  const up = (l: number): Pt => [l * (100 + 8 * sw * l), -224 + 6 * Math.cos(a * 2.3 + f.ph)];
  const palma = Math.abs(Math.sin(a * Math.PI * 1.15 + f.ph));
  const maoE: Pt = f.t === 1 && grita < 0.5 ? [-14 - 26 * palma, -128] : up(-1);
  const maoD: Pt = f.t === 1 && grita < 0.5 ? [14 + 26 * palma, -128] : f.t === 2 && grita < 0.5 ? [66, -66] : up(1);
  return (
    <Ov id={`fiel${i}`} x={f.x} y={f.y} s={f.s} rot={2.2 * sw} a={a} k={i + 2} expr={grita > 0.5 ? "fala" : i % 3 === 1 ? "fala" : "ri"}
      boca={grita > 0.5 ? 0.9 : 0.5 + 0.4 * Math.abs(Math.sin(a * 6 + f.ph))} incl={4 * sw} maoE={maoE} maoD={maoD} objPeito={<Lenco cor={LENCOS[f.c]} />} />
  );
};
/** a igreja cheia (fundo + 3 fileiras + bancos + a Ovelha de terno no meio da fila da frente) */
const Congregacao: React.FC<{ a: number; grita?: number; ternoGrita?: number; porta?: number; portaDentro?: React.ReactNode; sem?: (f: Fiel) => boolean; terno?: React.ReactNode }> = ({
  a, grita = 0, ternoGrita = 0, porta = 0, portaDentro, sem = () => false, terno,
}) => (
  <g>
    <IgrejaFundo18 a={a} porta={porta} portaDentro={portaDentro} luz={0.55} />
    {TRAS.filter((f) => !sem(f)).map((f, i) => <Fiel1 key={`t${i}`} f={f} a={a} i={i} grita={grita} />)}
    <g transform="translate(380 680)"><Banco18 w={540} /></g>
    <g transform="translate(1340 680)"><Banco18 w={540} /></g>
    <rect x={-100} y={300} width={2120} height={520} fill="#ecd3a6" opacity={0.18} />
    {MEIO.filter((f) => !sem(f)).map((f, i) => <Fiel1 key={`m${i}`} f={f} a={a} i={i + 4} grita={grita} />)}
    <g transform="translate(300 790)"><Banco18 w={580} /></g>
    <g transform="translate(1270 790)"><Banco18 w={580} /></g>
    {FRENTE.filter((f) => !sem(f)).map((f, i) => <Fiel1 key={`f${i}`} f={f} a={a} i={i + 8} grita={grita} />)}
    {terno ?? <TernoCanta a={a} x={960} y={1010} s={1.3} grita={ternoGrita} />}
  </g>
);
/** a Ovelha de terno cantando na fila (Bíblia debaixo do braço, um braço pro alto, olhos fechados) */
const TernoCanta: React.FC<{ a: number; x: number; y: number; s: number; grita?: number }> = ({ a, x, y, s, grita = 0 }) => {
  const sw = Math.sin(a * 2.3 + 0.5);
  return (
    <OvT a={a} x={x} y={y} s={s} rot={1.6 * sw} biblia expr="fala" piscar={grita < 0.5} boca={grita > 0.5 ? 0.95 : 0.4 + 0.5 * Math.abs(Math.sin(a * 6.5))}
      incl={5 * sw} maoD={[102 + 6 * sw, -230]} />
  );
};

// ================================================================== p1 · I1a "Um: chamar ele de Senhor."
const cenaP1 = (a: number) => (
  <V>
    <Congregacao a={a} />
    <NotasSaindo a={a} x={960 + 70} y={1010 - 200 * 1.3} de={P1 - 2} s={1.1} lado={1} seed={1} />
    <NotasSaindo a={a} x={620 - 70} y={1010 - 200 * 1.12} de={P1 - 2} s={0.9} lado={-1} ritmo={1.1} seed={2} />
    <NotasSaindo a={a} x={1290 + 70} y={1010 - 200 * 1.12} de={P1 - 2} s={0.9} lado={1} ritmo={1.2} seed={3} />
    <NotasSaindo a={a} x={1150 + 60} y={860 - 200 * 0.92} de={P1 - 2} s={0.7} lado={1} ritmo={0.9} seed={4} cor="#6b4c38" />
  </V>
);

// ================================================================== p2 · "Jesus disse:" — a porta lateral abre e ele está lá
const cenaP2 = (a: number) => {
  const abre = ir(a, M.jesus - 0.06, M.jesus + 0.3, 0, 1, eo);
  const nega = a > M.nem - 0.05 ? Math.sin((a - M.nem + 0.05) * 13) * 7 * Math.exp(-2.6 * (a - M.nem)) : 0;
  const jesus = (
    <Ps id="jp2" {...JESUS2} x={0} y={0} s={1.0} a={a} k={5} expr={a < M.disse ? "calmo" : "triste"} vira={-0.55} incl={nega} maoE={[-60, -128]} maoD={[60, -128]} />
  );
  return (
    <V>
      <Congregacao a={a} porta={abre} portaDentro={jesus} sem={(f) => f.x > 1500} />
    </V>
  );
};

// ================================================================== p3 · "Senhor, Senhor": balões
type Bal = { t: number; de: Pt; em: Pt; tam: number; forte?: boolean };
const BALOES3: Bal[] = [
  { t: M.s1, de: [960, 795], em: [720, 560], tam: 78, forte: true },
  { t: M.s1 + 0.14, de: [620, 820], em: [430, 650], tam: 44 },
  { t: M.s1 + 0.22, de: [1290, 820], em: [1480, 700], tam: 44 },
  { t: M.s2, de: [960, 795], em: [1240, 530], tam: 92, forte: true },
  { t: M.s2 + 0.12, de: [300, 820], em: [250, 520], tam: 42 },
];
const cenaP3 = (a: number) => {
  const grita = a > M.s1 - 0.1 ? 1 : 0;
  return (
    <V>
      <Congregacao a={a} grita={grita} ternoGrita={grita} />
      {BALOES3.map((b, i) => {
        if (a < b.t) return null;
        const k = c01((a - b.t) / 0.22), dt = a - b.t;
        const x = b.em[0] + 14 * dt, y = b.em[1] - 20 * dt;
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><BalaoSenhor18 k={k} tam={b.tam} forte={b.forte} cauda={[b.de[0] - x, b.de[1] - y].map((v) => v * 0.45) as Pt} /></g>;
      })}
    </V>
  );
};

// ================================================================== p4 · "vai entrar no reino": a porta fechada
const PX = 1330, PY = 900, PS = 0.95; // porta
const HIT1 = M.entrar, HIT2 = M.reino;
const VOO = 0.34;
const cenaP4 = (a: number) => {
  // balões: saem da boca dela e voam em arco até a porta
  const voo = (t: number, alvo: Pt, n: number) => {
    const t0 = t - VOO;
    if (a < t0) return null;
    const k = c01((a - t0) / VOO), de: Pt = [520, 610];
    const x = lerp(de[0], alvo[0], ei(k)), y = lerp(de[1], alvo[1], ei(k)) - 120 * Math.sin(Math.PI * k);
    if (n === 1) {
      // estoura no choque
      if (a > t + 0.02) return (
        <g>
          <Impacto a={a} de={t} x={alvo[0]} y={alvo[1]} r={90} n={10} />
          {a < t + 0.5 && [0, 1, 2, 3, 4, 5].map((j) => {
            const p = (a - t) / 0.5, ang = j * 1.05 + 0.4;
            return <path key={j} d="M-14 -8 L14 -4 L8 10 L-12 6 Z" fill="#fffaf0" stroke={L} strokeWidth={3} transform={`translate(${f1(alvo[0] + Math.cos(ang) * 140 * p)} ${f1(alvo[1] + Math.sin(ang) * 90 * p + 260 * p * p)}) rotate(${f1(j * 60 + p * 200)})`} opacity={1 - p} />;
          })}
        </g>
      );
      return <g transform={`translate(${f1(x)} ${f1(y)})`}><BalaoSenhor18 k={1} tam={64} cauda={[-60, 80]} /></g>;
    }
    // o 2º amassa na porta, murcha e escorrega
    if (a > t) {
      const p = c01((a - t) / 1.0);
      const [sx, sy] = amassa(a, [t], 0.4, 0.3);
      return (
        <g>
          <Impacto a={a} de={t} x={alvo[0]} y={alvo[1]} r={80} n={8} />
          <g transform={`translate(${f1(alvo[0] - 10 * p)} ${f1(alvo[1] + 300 * p * p)}) scale(${f1(sy)} ${f1(sx)})`}><BalaoSenhor18 k={1} tam={64} cauda={[-60, 80]} murcha={p * 0.9} /></g>
        </g>
      );
    }
    return <g transform={`translate(${f1(x)} ${f1(y)})`}><BalaoSenhor18 k={1} tam={64} cauda={[-60, 80]} /></g>;
  };
  const reage = a > HIT2 + 0.15;
  const treme = bump(a, HIT1, 0.12) * 5 - bump(a, HIT2, 0.12) * 4;
  return (
    <V>
      <Ceu2 tipo="dia" id="c18p4" />
      <ellipse cx={PX} cy={540} rx={420} ry={420} fill="#fff6dc" opacity={0.35} filter="url(#nev2)" />
      {/* chão de nuvens */}
      {[[120, 990, 2.6], [520, 1010, 2.9], [960, 1000, 2.4], [1380, 1010, 3.0], [1800, 990, 2.6], [300, 1060, 3.2], [1120, 1070, 3.2], [1700, 1070, 3.0]].map(([x, y, s], i) => (
        <Nuvem2 key={i} x={x} y={y} s={s} espelha={i % 2 === 1} />
      ))}
      <Em x={PX} y={PY} s={PS}><PortaDourada treme={treme} id="pd18p4" /></Em>
      <OvT a={a} x={470} y={965} s={1.35} biblia expr={reage ? "surpresa" : "fala"} boca={reage ? undefined : 0.4 + 0.5 * Math.abs(Math.sin(a * 9))}
        orelha={reage ? ir(a, HIT2 + 0.15, HIT2 + 0.5, 0, 0.5) : 0} reacao={reage && a < HIT2 + 1.2} olho={reage ? [8, -6] : [14, -10]}
        maoD={reage ? [70, -62] : [104, -150]} incl={reage ? -6 : 4} />
      {voo(HIT1, [PX - 70, 520], 1)}
      {voo(HIT2, [PX - 40, 640], 2)}
    </V>
  );
};

// ================================================================== p5 · I1c close cantando de olhos fechados
const CL = { x: 900, y: 1100, s: 2.5 };
const closeCanta = (a: number) => {
  const sw = Math.sin(a * 1.9);
  return (
    <g>
      <g transform="translate(960 540) scale(1.35) translate(-960 -560)"><IgrejaFundo18 a={a} lavado={0.55} luz={0.7} /></g>
      <OvT a={a} x={CL.x} y={CL.y} s={CL.s} rot={1.2 * sw} expr="fala" piscar boca={0.4 + 0.5 * Math.abs(Math.sin(a * 6.2))} incl={5 * sw}
        maoE={[-104 - 6 * sw, -226]} maoD={[104 - 6 * sw, -226]} />
      <NotasSaindo a={a} x={CL.x + 150} y={CL.y - 200 * CL.s} de={P5 - 2} s={1.6} lado={1} ritmo={1.4} seed={5} />
      <NotasSaindo a={a} x={CL.x - 150} y={CL.y - 200 * CL.s} de={P5 - 2} s={1.3} lado={-1} ritmo={0.9} seed={6} />
    </g>
  );
};
const cenaP5 = (a: number) => <V>{closeCanta(a)}</V>;

// ================================================================== p6 · mergulho no peito → raio-X; Jesus bate
const DIVE0 = P6, DIVE1 = P6 + 0.42, IRIS0 = P6 + 0.2, IRIS1 = P6 + 0.5;
const BATIDAS = [M.falado, M.falado + 0.17, M.eleC, M.eleC + 0.17];
const HX = 760, HY = 600, HS = 1.45; // coração
const JX = 1190, JY = 975, JS = 1.42; // Jesus
const cenaP6 = (a: number) => {
  const kz = c01((a - DIVE0) / (DIVE1 - DIVE0));
  const z = lerp(1.1, 5.2, Math.pow(kz, 2.4));
  const cx = lerp(873, 838, kz), cy = lerp(589, 830, kz);
  const r = ir(a, IRIS0, IRIS1, 0, 1250, ei);
  const bate = BATIDAS.reduce((s, t) => s + bump(a, t, 0.12), 0);
  const pulso = Math.pow(Math.max(0, Math.sin(a * Math.PI * 2 * 1.1)), 6);
  const giz = ir(a, IRIS1 - 0.1, IRIS1 + 0.4, 0, 1);
  const raio = (
    <g>
      <RaioX18 a={a} k={giz} />
      {/* luz quente que vem de Jesus (contida) */}
      <ellipse cx={JX} cy={JY - 280} rx={300} ry={360} fill="#ffe9bf" opacity={0.28} filter="url(#nev2)" />
      <Em x={HX} y={HY}><CoracaoCadeado18 s={HS} pulso={pulso} treme={-bate * 7} apagado={0.25} /></Em>
      <Ps id="jp6" {...JESUS2} x={JX} y={JY} s={JS} a={a} k={6} expr={a > M.eleC + 0.5 ? "triste" : "calmo"} vira={-0.6} incl={-4}
        maoE={[-128 - 20 * bate, -252]} maoD={[60, -128]} />
      {BATIDAS.filter((_, i) => i % 2 === 0).map((t, i) => (
        <g key={i} transform={`translate(${1010 + i * 40} ${400 - i * 24})`}><TocToc18 k={c01((a - t) / 0.52)} tam={60} /></g>
      ))}
    </g>
  );
  return (
    <V>
      {a < IRIS1 + 0.02 && <g transform={`translate(960 540) scale(${z.toFixed(3)}) translate(${f1(-cx)} ${f1(-cy)})`}>{closeCanta(a)}</g>}
      {r > 1 && (
        <g>
          <defs><clipPath id="p6iris"><circle cx={960} cy={540} r={r} /></clipPath></defs>
          <g clipPath="url(#p6iris)">{raio}</g>
          {r < 1240 && <circle cx={960} cy={540} r={r} fill="none" stroke="#cfe3ea" strokeWidth={12} />}
        </g>
      )}
    </V>
  );
};

// ================================================================== p7 · I1d close doce "SENHOR!"
const FX7 = { x: 760, y: 1150, s: 2.6 };
const rostoDoce = (a: number, x: number, y: number, s: number, o: { marota?: number; coroa?: number; falaT?: number } = {}) => {
  const mar = (o.marota ?? 0) > 0.5;
  const fala = o.falaT !== undefined && a > o.falaT - 0.06 && a < o.falaT + 0.5;
  const incl = mar ? -9 : 4 * Math.sin(a * 1.4);
  const vira = mar ? 0.35 : 0;
  return (
    <OvT a={a} x={x} y={y} s={s} expr={mar ? "firme" : fala ? "fala" : "doce"} boca={fala ? 0.85 : undefined} incl={incl} vira={vira}
      olho={mar ? [22, 0] : [0, 0]} maoE={[-22, -126]} maoD={[60, -40]}
      frente={<NaCabeca incl={incl} vira={vira} marota={mar} coroa={o.coroa ?? 0} />} />
  );
};
const cenaP7 = (a: number) => (
  <V>
    <g transform="translate(960 540) scale(1.45) translate(-1000 -520)"><IgrejaFundo18 a={a} lavado={0.6} luz={0.7} /></g>
    {rostoDoce(a, FX7.x, FX7.y, FX7.s, { falaT: M.senhorD })}
    {a > M.senhorD - 0.04 && (
      <g transform={`translate(1240 ${f1(470 - 18 * (a - M.senhorD))})`}>
        <BalaoSenhor18 k={c01((a - M.senhorD + 0.04) / 0.25)} tam={96} cauda={[-330, 210]} />
      </g>
    )}
  </V>
);

// ================================================================== p8 · tela dividida: a boca diz SENHOR / a mão segura o controle
const SPLIT0 = P8, SPLIT1 = P8 + 0.34;
const APERTA = M.voce;
const cenaP8 = (a: number) => {
  const k = eo(c01((a - SPLIT0) / (SPLIT1 - SPLIT0)));
  const fx = lerp(FX7.x, 480, k);
  const aperta = bump(a, APERTA - 0.03, 0.3);
  const luz = a > APERTA ? Math.max(0, 1 - (a - APERTA) / 0.9) : 0;
  const coroa = c01((a - APERTA - 0.06) / 0.3);
  const marota = a > M.manda - 0.1 ? 1 : 0;
  const dx = (1 - k) * 960; // o painel da direita entra deslizando
  const remY = aperta * 8;
  return (
    <V>
      {/* esquerda: o rosto */}
      <defs>
        <clipPath id="p8e"><rect x={-10} y={-10} width={lerp(1940, 970, k)} height={1100} /></clipPath>
        <clipPath id="p8d"><rect x={960 + dx} y={-10} width={980} height={1100} /></clipPath>
      </defs>
      <g clipPath="url(#p8e)">
        <g transform={`translate(${f1(lerp(0, -280, k))} 0)`}>
          <g transform="translate(960 540) scale(1.45) translate(-1000 -520)"><IgrejaFundo18 a={a} lavado={0.6} luz={0.7} /></g>
        </g>
        {rostoDoce(a, fx, lerp(FX7.y, 1120, k), lerp(FX7.s, 2.5, k), { marota, coroa })}
        <g transform={`translate(${f1(lerp(1240, 690, k))} ${f1(lerp(470 - 18 * (a - M.senhorD), 430, k))}) scale(${f1(lerp(1, 0.72, k))})`}>
          <BalaoSenhor18 k={1} tam={96} cauda={[-330 * lerp(1, 0.55, k), 210 * lerp(1, 0.9, k)]} />
        </g>
      </g>
      {/* direita: a mão com o controle remoto */}
      {k > 0.001 && (
        <g clipPath="url(#p8d)">
          <g transform={`translate(${f1(dx)} 0)`}>
            <rect x={960} y={-10} width={980} height={1100} fill="#ead2a6" />
            <rect x={960} y={-10} width={980} height={1100} fill="#fff4dc" opacity={0.35} />
            {/* o paletó dela (canto) e o braço de lã até o casco */}
            <path d="M940 1100 L940 640 C1010 600 1080 640 1120 720 C1160 800 1180 900 1190 1100 Z" fill={TERNO.pano} stroke={L} strokeWidth={8} strokeLinejoin="round" />
            <path d="M940 700 L1040 820 L1010 840 L1060 900" stroke={TERNO.panoS} strokeWidth={10} fill="none" />
            <g transform={`translate(0 ${f1(remY)})`}>
              {[[1010, 980, 64], [1090, 900, 62], [1170, 830, 60], [1250, 768, 58], [1330, 716, 56]].map(([x, y, r], i) => <circle key={`b${i}`} cx={x} cy={y} r={r + 8} fill={L} />)}
              {[[1010, 980, 64], [1090, 900, 62], [1170, 830, 60], [1250, 768, 58], [1330, 716, 56]].map(([x, y, r], i) => <circle key={`c${i}`} cx={x} cy={y} r={r} fill="#fff7ea" />)}
              <g transform="translate(1440 640) rotate(-8)">
                <ControleRemoto18 s={1.9} aperta={aperta} luz={luz} />
                <circle cx={-6} cy={36} r={62} fill="#8a5631" stroke={L} strokeWidth={8} />
                <path d="M-36 14 q22 -22 50 -12" stroke="#b98557" strokeWidth={6} fill="none" strokeLinecap="round" />
              </g>
            </g>
            <g transform="translate(1640 210)"><Clic k={c01((a - APERTA) / 0.55)} tam={76} /></g>
          </g>
        </g>
      )}
      {k > 0.02 && <g transform={`translate(${f1(dx)} 0)`}><Rasgo x={960} w={26} /></g>}
    </V>
  );
};

// ================================================================== p9/p10 · I1e Jesus × a Ovelha de terno
const OX = 760, OY = 1000, OS = 1.55; // ovelha
const JX2 = 1250, JY2 = 1000, JS2 = 1.5; // Jesus
const LARGA = M.faz, COROA_CAI = M.faz + 0.12, TOQUE = M.pai;
const MAO_J: Pt = [-160, -170]; // mão aberta de Jesus (local)
const cenaDupla = (a: number, o: { balao?: boolean }) => {
  // Jesus
  const nega = a > M.naoE - 0.05 && a < M.naoE + 1.2 ? Math.sin((a - M.naoE + 0.05) * 13) * 6 * Math.exp(-2.4 * (a - M.naoE)) : 0;
  const estende = ir(a, M.procura2 - 0.12, M.procura2 + 0.25, 0, 1, eo);
  const maoJE: Pt = [lerp(-62, MAO_J[0], estende), lerp(-130, MAO_J[1], estende)];
  const jExpr = a > M.procura2 - 0.1 ? "sorri" : "calmo";
  // ovelha
  const largou = a > LARGA;
  const vaiMao = ir(a, TOQUE - 0.3, TOQUE, 0, 1, eo);
  const alvo: Pt = [(JX2 + MAO_J[0] * JS2 - OX) / OS, (JY2 + MAO_J[1] * JS2 - OY) / OS];
  const maoD: Pt = [lerp(70, alvo[0], vaiMao), lerp(-66, alvo[1], vaiMao)];
  const murcha = c01((a - M.nomeE) / 0.55);
  const dpois = a > M.nomeE + 0.1;
  const olhaMao = a > M.procura2 + 0.15 && a < LARGA - 0.25;
  const olhaControle = a >= LARGA - 0.25 && a < LARGA + 0.3;
  const oExpr = a > TOQUE - 0.1 ? "doce" : a > LARGA - 0.1 ? "feliz" : dpois ? "surpresa" : "feliz";
  const olho: Pt = olhaMao ? [22, 6] : olhaControle ? [12, 16] : [16, -2];
  const [sx, sy] = amassa(a, [TOQUE], 0.08, 0.4);
  const coroaNaCabeca = a < COROA_CAI;
  // controle caindo (sai da mão e quica no chão)
  const mao0: Pt = [OX + 70 * OS, OY - 66 * OS];
  const qT = 0.32, pc = c01((a - LARGA) / qT);
  const quica = a > LARGA + qT ? Math.abs(Math.sin((a - LARGA - qT) * 12)) * 30 * Math.exp(-6 * (a - LARGA - qT)) : 0;
  const remX = mao0[0] + 40 * pc, remY = lerp(mao0[1], OY + 160, ei(pc)) - quica;
  // coroa caindo para trás
  const pk = c01((a - COROA_CAI) / 0.45);
  const coroaX = OX - 40 - 150 * pk, coroaY = lerp(OY - 266 * OS, OY + 170, ei(pk)) - 60 * Math.sin(Math.PI * pk);
  const brilho = a > TOQUE - 0.04 ? Math.exp(-2.2 * (a - TOQUE)) : 0;
  const contato: Pt = [JX2 + MAO_J[0] * JS2, JY2 + MAO_J[1] * JS2];
  return (
    <V>
      <g transform="translate(960 540) scale(1.12) translate(-960 -560)"><IgrejaFundo18 a={a} lavado={0.3} luz={0.6} /></g>
      {/* luz quente (contida) que cresce quando ela segura a mão dele */}
      <ellipse cx={contato[0]} cy={contato[1]} rx={180 + 160 * brilho} ry={180 + 160 * brilho} fill="#fff0cc" opacity={0.15 + 0.5 * brilho} filter="url(#nev2)" />
      <Ps id="jp9" {...JESUS2} x={JX2} y={JY2} s={JS2} a={a} k={7} expr={jExpr} vira={-0.55} incl={nega + (a > TOQUE ? -4 : 0)} maoE={maoJE} maoD={[62, -128]} />
      <OvT a={a} x={OX} y={OY} s={OS} ss={[sx, sy]} expr={oExpr} olho={olho} incl={a > TOQUE ? 6 : 0} orelha={dpois && a < LARGA ? 0.25 : 0}
        maoE={[-70, -62]} maoD={maoD} objD={!largou ? <g transform="rotate(-10)"><ControleRemoto18 s={0.5} /></g> : undefined}
        frente={<NaCabeca coroa={coroaNaCabeca ? 1 : 0} />} />
      {largou && <g transform={`translate(${f1(remX)} ${f1(remY)}) rotate(${f1(-10 + 100 * pc)})`}><ControleRemoto18 s={0.5 * OS} /></g>}
      {!coroaNaCabeca && <g transform={`translate(${f1(coroaX)} ${f1(coroaY)}) rotate(${f1(-8 - 120 * pk)})`}><Coroa18 s={0.82 * OS} /></g>}
      {o.balao && murcha < 1 && (
        <g transform={`translate(${f1(610 - 30 * murcha)} ${f1(440 + 380 * murcha * murcha)})`}><BalaoSenhor18 k={1} tam={64} murcha={murcha} cauda={[90, 120]} /></g>
      )}
      {a > TOQUE && a < TOQUE + 0.7 && (() => {
        const p = (a - TOQUE) / 0.7;
        return <circle cx={contato[0]} cy={contato[1]} r={f1(40 + 260 * eo(p))} fill="none" stroke="#e0a45a" strokeWidth={f1(12 * (1 - p))} opacity={1 - p} />;
      })()}
      {brilho > 0.05 && [0, 1, 2, 3, 4].map((i) => {
        const ang = -Math.PI / 2 + (i - 2) * 0.5, d = 70 + 120 * (1 - brilho);
        return <path key={i} d={`M${f1(contato[0] + Math.cos(ang) * d)} ${f1(contato[1] + Math.sin(ang) * d)} l${f1(Math.cos(ang) * 30)} ${f1(Math.sin(ang) * 30)}`} stroke="#c98a3a" strokeWidth={6} strokeLinecap="round" opacity={brilho} />;
      })}
    </V>
  );
};

// ================================================================== p11 · CTA (demonstração do produto)
// Cada benefício dito na voz = 1 tela real do app + 1 item marcado na lista da esquerda (uma coisa nova por vez).
const eoc = (x: number) => eo(c01(x));
const TELAS: TelaApp18[] = [
  { src: "home", de: P11 },
  { src: "biblioteca", de: M.facil - 0.03 },
  { src: "criacao", de: M.genesis - 0.03 },
  { src: "exodo_mar", de: M.genesis + 0.26 },
  { src: "apoc_nova", de: M.apoc - 0.03 },
  { src: "mateus_sermao", de: M.uma - 0.03 },
  { src: "home", de: M.comQ - 0.03 },
  { src: "conversa_jose", de: M.personagens - 0.03 },
];
const ZOOM = M.personagens - 0.1;
const CelLado: React.FC<{ a: number; src: string; x: number; y: number; rot: number; de: number; lado: number; id: string; some: number }> = ({ a, src, x, y, rot, de, lado, id, some }) => {
  const k = Easing.out(Easing.back(1.3))(c01((a - de) / 0.36));
  if (k <= 0.001) return null;
  const sai = eoc((a - some) / 0.3);
  const xx = lerp(1010, x, k) + (x - 1010) * 0.6 * sai, yy = y + 9 * Math.sin(a * 1.7 + lado);
  return <g opacity={1 - sai} transform={`translate(${f1(xx)} ${f1(yy)}) rotate(${f1(rot * k + 1.2 * Math.sin(a * 1.2 + lado))})`}><Celular18 a={a} w={300} h={630} src={src} id={id} /></g>;
};
/** círculo vermelho feito à mão em volta de um trecho da tela (coordenadas do celular) */
const Marca: React.FC<{ a: number; de: number; ate: number; cx: number; cy: number; rx: number; ry: number }> = ({ a, de, ate, cx, cy, rx, ry }) => {
  if (a < de || a > ate + 0.25) return null;
  const k = eoc((a - de) / 0.35), op = 1 - c01((a - ate) / 0.25);
  const d = `M${cx - rx * 0.9} ${cy - ry * 0.35} C${cx - rx * 1.05} ${cy - ry * 1.15} ${cx + rx * 1.1} ${cy - ry * 1.2} ${cx + rx * 1.02} ${cy + ry * 0.1} C${cx + rx * 0.95} ${cy + ry * 1.2} ${cx - rx * 1.1} ${cy + ry * 1.15} ${cx - rx * 1.0} ${cy - ry * 0.05} L${cx - rx * 0.7} ${cy - ry * 0.75}`;
  return <path d={d} fill="none" stroke="#c8392b" strokeWidth={9} strokeLinecap="round" strokeDasharray="2400" strokeDashoffset={f1(2400 * (1 - k))} opacity={op} filter="url(#tinta)" />;
};
const cenaCTA = (a: number) => {
  const entra = eoc(c01((a - P11) / 0.3));
  const troca = TELAS.slice(1).reduce((s, t) => s + bump(a, t.de, 0.2), 0);
  const ovk = Easing.out(Easing.back(1.6))(c01((a - P11 - 0.25) / 0.35));
  const zk = eoc((a - ZOOM) / 0.4);
  const cs = 1 + 0.16 * zk;
  return (
    <V>
      <FundoCTA18 a={a} />
      <CelLado a={a} src="sentir" x={720} y={560} rot={-12} de={P11 + 0.08} lado={-1} id="ctal" some={ZOOM} />
      <CelLado a={a} src="biblioteca" x={1310} y={560} rot={12} de={P11 + 0.14} lado={1} id="ctar" some={ZOOM} />
      <g transform={`translate(1010 ${f1(500 + (1 - entra) * 1100 + 8 * Math.sin(a * 1.9) + 20 * zk)}) rotate(${f1((-1.5 + 1 * Math.sin(a * 1.3)) * (1 - zk))}) scale(${f1(cs)})`}>
        <Celular18 a={a} w={450} h={880} telas={TELAS} id="ctac" pulsa={troca} />
        <Marca a={a} de={M.biblia - 0.05} ate={M.facil - 0.1} cx={0} cy={50} rx={200} ry={62} />
        <Marca a={a} de={M.uma - 0.02} ate={M.comQ - 0.1} cx={-40} cy={-175} rx={175} ry={70} />
        <Marca a={a} de={M.mapas - 0.05} ate={M.personagens - 0.1} cx={0} cy={140} rx={200} ry={40} />
        <Marca a={a} de={M.personagens} ate={T.I2a} cx={-30} cy={88} rx={200} ry={70} />
      </g>
      {ovk > 0.001 && (
        <OvT a={a} x={1700} y={lerp(1250, 930, ovk)} s={1.3} expr="ri" maoE={[-132, -118 + 6 * Math.sin(a * 5)]} maoD={[70, -62]} incl={-5} vira={-0.3} pulo={Math.abs(Math.sin(a * 4.2)) * 6} />
      )}
    </V>
  );
};
/** item da lista de benefícios: caixinha + ✓ desenhado + texto (entra no instante `de`) */
const ItemCTA: React.FC<{ a: number; de: number; y: number; txt: string }> = ({ a, de, y, txt }) => {
  if (a < de - 0.05) return null;
  const k = eoc((a - de + 0.05) / 0.25), ck = eoc((a - de) / 0.22);
  return (
    <g transform={`translate(${f1(60 - 30 * (1 - k))} ${y})`} opacity={k}>
      <rect x={0} y={-30} width={46} height={46} rx={6} fill="#fffaf0" stroke={L} strokeWidth={5} filter="url(#tinta)" />
      <path d="M8 -8 L20 6 L44 -32" fill="none" stroke="#3f7a3a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="70" strokeDashoffset={f1(70 * (1 - ck))} />
      <text x={64} y={8} fontFamily={FONTE.titulo} fontSize={44} fill={L} letterSpacing={1}>{txt}</text>
    </g>
  );
};
const hudCTA = (a: number) => (
  <H>
    <g transform="translate(290 235)"><TiraCTA18 texto="COMENTA" k={c01((a - M.comenta + 0.05) / 0.25)} tam={96} /></g>
    <g transform="translate(290 385)"><TiraCTA18 texto="EU QUERO" k={c01((a - M.eu + 0.05) / 0.25)} tam={96} cor="#c8392b" rot={2} /></g>
    <ItemCTA a={a} de={M.biblia} y={560} txt="A BÍBLIA INTEIRA" />
    <ItemCTA a={a} de={M.genesis} y={645} txt="GÊNESIS A APOCALIPSE" />
    <ItemCTA a={a} de={M.uma} y={730} txt="1 HISTÓRIA POR VEZ" />
    <ItemCTA a={a} de={M.mapas} y={815} txt="MAPAS E PERSONAGENS" />
    <ItemCTA a={a} de={M.linha} y={900} txt="LINHA DO TEMPO" />
  </H>
);

// ================================================================== lista de planos
export const PLANOS_2: Plano[] = [
  { de: P1, virada: true, cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); return [lerp(1.0, 1.1, k), 960, lerp(540, 640, k)]; }, cena: cenaP1 },
  { de: P2, cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); return [lerp(1.62, 1.7, k), 1400, lerp(560, 548, k)]; }, cena: cenaP2 },
  { de: P3, cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); return [lerp(1.28, 1.36, k), lerp(900, 930, k), lerp(680, 670, k)]; }, cena: cenaP3 },
  {
    de: P4, cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); return [lerp(1.0, 1.06, k), lerp(960, 1000, k), 540]; },
    filtro: () => "saturate(0.88)", cena: cenaP4,
    hud: () => <H><Carimbo texto="MT 7:21" de={Math.round(M.mateus * 30)} /></H>,
  },
  { de: P5, cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); return [lerp(1.0, 1.1, k), lerp(900, 873, k), lerp(540, 589, k)]; }, cena: cenaP5 },
  { de: P6, tremor: (a) => tremor(a, [M.falado], 6, 0.25), cena: cenaP6 },
  { de: P7, cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); return [lerp(1.0, 1.05, k), 960, 540]; }, cena: cenaP7 },
  {
    de: P8, tremor: (a) => tremor(a, [APERTA], 9, 0.3), cena: cenaP8,
    hud: (a) => <H>{a > M.manda - 0.08 && ET("QUEM MANDA: EU", M.manda - 0.08, 1560, 860, 62, 3, "#c8392b")}</H>,
  },
  { de: P9, cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); return [lerp(1.0, 1.05, k), lerp(960, 980, k), lerp(540, 560, k)]; }, cena: (a) => cenaDupla(a, { balao: true }) },
  {
    de: P10,
    cam: (a, de, ate) => { const k = c01((a - de) / (ate - de)); const b = 0.035 * c01((a - TOQUE + 0.05) / 0.25); return [lerp(1.2, 1.26, k) + b, lerp(980, 1000, k), lerp(610, 620, k)]; },
    cena: (a) => cenaDupla(a, {}),
    hud: () => <H>{ET("A VONTADE DO PAI", M.vontade - 0.05, 1360, 250, 66, -2)}</H>,
  },
  { de: P11, cena: cenaCTA, hud: hudCTA },
];

export const APOIO_2: Ap[] = [
  { t: M.um - 0.1, txt: "CHAMAR ELE DE *SENHOR*" },
  { t: M.nem - 0.1, txt: "*NEM TODO* QUE DIZ SENHOR" },
  { t: M.vai - 0.1, txt: "VAI ENTRAR NO *REINO*" },
  { t: M.cantar - 0.1, txt: "CANTA O *NOME* DELE NO CULTO" },
  { t: M.nunca - 0.1, txt: "E *NUNCA* FALOU COM ELE" },
  { t: M.dizer - 0.1, txt: "DIZ *SENHOR* COM A BOCA" },
  { t: M.vida - 0.1, txt: "MAS QUEM MANDA É *VOCÊ*" },
  { t: M.naoE - 0.1, txt: "ELE NÃO PROCURA QUEM FALA O *NOME*" },
  { t: M.procura2 - 0.1, txt: "PROCURA QUEM FAZ A *VONTADE DO PAI*" },
  { t: M.rap - 0.1, txt: "COMENTA *EU QUERO*" },
  { t: M.mando - 0.1, txt: "A BÍBLIA INTEIRA, *FÁCIL*" },
  { t: M.deG - 0.1, txt: "DE *GÊNESIS* A *APOCALIPSE*" },
  { t: M.uma - 0.1, txt: "UMA *HISTÓRIA* POR VEZ" },
  { t: M.comQ - 0.1, txt: "*MAPAS*, PERSONAGENS, *LINHA DO TEMPO*" },
];

export const ACENDE_2: number[] = [M.um];

export const SFX_2: { t: number; sfx: string; forca?: number }[] = [
  { t: P1, sfx: "papel", forca: 0.5 },
  { t: M.um + 0.1, sfx: "coral", forca: 0.3 },
  { t: M.jesus - 0.05, sfx: "porta_abre", forca: 0.4 },
  { t: M.s1, sfx: "multidao", forca: 0.45 },
  { t: M.s1, sfx: "pop", forca: 0.55 },
  { t: M.s2, sfx: "pop", forca: 0.65 },
  { t: HIT1, sfx: "pop", forca: 0.6 },
  { t: HIT2, sfx: "tum", forca: 0.5 },
  { t: M.mateus, sfx: "carimbo", forca: 0.7 },
  { t: M.cantar, sfx: "coral", forca: 0.25 },
  { t: P6, sfx: "whoosh", forca: 0.6 },
  { t: BATIDAS[0], sfx: "tum", forca: 0.7 },
  { t: BATIDAS[1], sfx: "tum", forca: 0.6 },
  { t: BATIDAS[2], sfx: "tum", forca: 0.7 },
  { t: BATIDAS[3], sfx: "tum", forca: 0.6 },
  { t: M.senhorD, sfx: "pop", forca: 0.45 },
  { t: P8, sfx: "papel", forca: 0.45 },
  { t: APERTA, sfx: "pop", forca: 1 },
  { t: M.nomeE, sfx: "whoosh", forca: 0.3 },
  { t: LARGA + 0.32, sfx: "baque", forca: 0.55 },
  { t: COROA_CAI + 0.45, sfx: "tum", forca: 0.35 },
  { t: M.vontade - 0.05, sfx: "papel", forca: 0.35 },
  { t: TOQUE, sfx: "brilho", forca: 1 },
  { t: P11, sfx: "whoosh", forca: 0.6 },
  { t: M.comenta, sfx: "pop", forca: 0.5 },
  { t: M.eu, sfx: "pop", forca: 0.6 },
  { t: M.biblia, sfx: "pop", forca: 0.4 },
  { t: M.facil - 0.03, sfx: "papel", forca: 0.25 },
  { t: M.genesis, sfx: "pop", forca: 0.4 },
  { t: M.genesis + 0.26, sfx: "papel", forca: 0.25 },
  { t: M.apoc - 0.03, sfx: "papel", forca: 0.3 },
  { t: M.uma, sfx: "pop", forca: 0.4 },
  { t: M.mapas, sfx: "pop", forca: 0.4 },
  { t: M.personagens - 0.03, sfx: "papel", forca: 0.25 },
  { t: M.linha, sfx: "pop", forca: 0.45 },
  { t: ZOOM, sfx: "brilho", forca: 0.35 },
];
