// Curto 08 — MÓDULO GANCHO (a = 0 … T.A1 − 0,17): H1 · H2 · H3. ids SVG com prefixo "g8". Tudo ancorado na fala (w/T/TF).
// OS 3 PRIMEIROS SEGUNDOS SÃO O QUE IMPORTA: quadro 0 = imagem mais dramática em close (Pedro afundando, raio, placa com 3 "?"),
// movimento desde o quadro 0, golpe forte em "respondeu". Cortes de 0,4–1,6 s até 5 s; depois ~2,3–2,6 s.
//   g1  0 → "E"          QUADRO 0 (CenaQuadro0 + PlacaQuadro0 + CAM_QUADRO0): raio .85→0 em .25 s (e um 2º clarão em "Bíblia"),
//                        Pedro afunda (água .3→.55), os 3 "?" pulam em três/…/palavras, uma onda grande passa na frente.
//   g2  "E Jesus"        corte: água no queixo, braço erguido; luz dourada e a MÃO de Jesus descem do alto à esquerda.
//   g3  "respondeu"      HIT: close das mãos (MaosClose) — agarra o pulso, respingo + faíscas, hit-stop 2 quadros, ÚNICO tremor do H1.
//   g4  "antes dele…"    a câmera abre: Jesus em pé sobre a água puxando Pedro (sai até a cintura), barco ao fundo; a placa desce,
//                        encolhe e some em TF.H1.
//   g5  H2 "Se você…"    hoje, de noite: Carneiro ajoelhado ao lado da cama com o rolo ORAÇÃO PERFEITA desenrolando até o chão,
//                        suando; Cronômetro "10 min…" girando. Letreiro SÓ ORAÇÃO / COMPRIDA E BONITA?
//   g6  "bonita, esquece" mais perto; "esquece" = HIT: a luzinha dourada dá um peteleco, o rolo vira bola e sai voando. ESQUECE.
//   g7  H3 "A Bíblia…"   a Bíblia aparece na cama e abre; saem as cartas 1·2·3 (mão na água · cabeça baixa · cruz) em leque.
//                        Letreiro 3 ORAÇÕES / DE UMA FRASE. O rastreador aparece (3 slots apagados).
//   g8  "E a terceira…"  close na carta 3 (colina ao entardecer, 3 cruzes em silhueta). Letreiro A TERCEIRA: / NUMA CRUZ.
//   g9  "pregado numa cruz" mais perto; em "cruz" a carta brilha e voa pro slot 3 do rastreador (fica apagado, só brilha).
// VARIANTE B (PLANOS_GANCHO_B, 0 → FIM_GANCHO_B): quadro 0 = as duas mãos quase se tocando (MaosClose "B") + placa;
//   em "três" corta e a câmera recua revelando o Pedro afundando (CenaQuadro0). De FIM_GANCHO_B em diante é igual ao A.
import { React, Easing, ir, pk, amassa, tremor, T, TF, w, VERM, TINTA, COR, FONTE } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela, arco, QuadroImpacto } from "../../estilo/dinamica";
import { CenaQuadro0, PlacaQuadro0, CAM_QUADRO0 } from "./quadro0";
import {
  MarTempestade, PedroNaAgua, PEDRO_AGUA, BracoJesus, MaosClose, JesusNaAgua, maoJesusAgua, BarcoDiscipulos, Cronometro, Respingo, MAR_COR, MAR_QUADRO0,
} from "./elenco_mar";
import { QuartoFrente, Carneiro, NaLuz, BibliaDourada, Glow, Cintila, BolaPapel } from "./elenco";
import type { LuzCena } from "./elenco";
import { Gota } from "./elenco_templo";
import { RoloOracao, CartaOracao, RastreadorG8, Luzinha, SLOT_X, SLOT_Y } from "./elenco_gancho";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, r: Pt, t: number): Pt => [mix(p[0], r[0], t), mix(p[1], r[1], t)];
const f1 = (n: number) => n.toFixed(1);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** interpolação por chaves [t, v] */
const kf = (a: number, ks: [number, number][], ease: (x: number) => number = io) => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (a <= ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1] = ks[i]; return v0 + (v1 - v0) * ease(c01((a - t0) / (t1 - t0))); }
  return ks[ks.length - 1][1];
};
/** ponto da cena → tela, com a mesma trava de câmera da Montagem */
const tela = ([z, x, y]: Cam, p: Pt): Pt => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [540 + (p[0] - cx) * z, 960 + (p[1] - cy) * z];
};

// ------------------------------------------------------------------ marcas da fala
const M = {
  biblia: w("H1", "Bíblia"), tres: w("H1", "três"), palavras: w("H1", "palavras"), e: w("H1", "E"), jesus: w("H1", "Jesus"),
  resp: w("H1", "respondeu"), antes: w("H1", "antes"), dele: w("H1", "dele"), afundar: w("H1", "afundar"),
  voce: w("H2", "você"), acha: w("H2", "acha"), deus: w("H2", "Deus"), so: w("H2", "só"), ouve: w("H2", "ouve"), oracao2: w("H2", "oração"),
  comprida: w("H2", "comprida"), bonita: w("H2", "bonita"), esquece: w("H2", "esquece"),
  biblia3: w("H3", "Bíblia"), tres3: w("H3", "três"), oracoes: w("H3", "orações"), de3: w("H3", "de"), uma: w("H3", "uma"), frase: w("H3", "frase"),
  e3: w("H3", "E"), terceira: w("H3", "terceira"), homem: w("H3", "homem"), pregado: w("H3", "pregado"), numa: w("H3", "numa"), cruz: w("H3", "cruz"),
};
// inícios dos planos
const P1 = 0, P2 = M.e - 0.05, P3 = M.resp - 0.1, P4 = M.antes - 0.08, P5 = T.H2 - 0.12, P6 = M.bonita - 0.1, P7 = T.H3 - 0.12, P8 = M.e3 - 0.1, P9 = M.pregado - 0.1;
/** fim do módulo = começo do item 1 */
const FIM = T.A1 - 0.17;
/** variante B: troca de 0 até aqui (= início exato do plano g2) */
export const FIM_GANCHO_B = P2;
/** B: em "três" corta pro Pedro */
const PB2 = M.tres - 0.05;
/** golpes */
const HIT = M.resp + 0.02, HIT_ESQ = M.esquece + 0.05;
/** pulos dos "?" */
const PULSOS = [M.tres, (M.tres + M.palavras) / 2, M.palavras];

// ------------------------------------------------------------------ letreiro de papel (linhas de partes coloridas; ks = entrada de cada linha; ps = pulso)
type Parte = { t: string; cor?: string };
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; ps?: number[]; rot?: number; sq?: [number, number] }> = ({ x = 540, y, linhas, tam, ks, ps = [], rot = -2, sq = [1, 1] }) => {
  const k0 = ks[0] ?? 0;
  if (k0 <= 0.001) return null;
  const largs = linhas.map((l, i) => l.reduce((s, p) => s + p.t.length, 0) * tam * 0.5 * (i === 0 ? 1 : c01((ks[i] ?? 0) * 1.5)));
  const nVis = 1 + linhas.slice(1).reduce((s, _, i) => s + c01((ks[i + 1] ?? 0) * 1.5), 0);
  const wd = Math.max(...largs) + tam * 0.9, lh = tam * 1.08, h = lh * nVis + tam * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(k0 * sq[0]).toFixed(3)} ${(k0 * sq[1]).toFixed(3)})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={TINTA} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
      {linhas.map((l, i) => {
        const k = (ks[i] ?? 0) * (1 + (ps[i] ?? 0));
        if (k <= 0.001) return null;
        const yb = -h / 2 + tam * 0.25 + lh * i + lh * 0.5;
        return (
          <g key={i} transform={`translate(0 ${f1(yb)}) scale(${k.toFixed(3)})`}>
            <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== g1 · QUADRO 0
const aguaQ0 = (a: number) => ir(a, 0, P2, 0.3, 0.55, lin);
/** raio do quadro 0 (.85 → 0 em .25 s) + um 2º clarão menor em "Bíblia" */
const raioQ0 = (a: number) => Math.max(ir(a, 0, 0.25, 0.85, 0, lin), 0.6 * bump(a, M.biblia - 0.03, 0.04, 0.32));
/** a onda grande da frente passa entre ~2,0 e ~2,7 */
const ondaQ0 = (a: number) => kf(a, [[M.palavras - 0.08, 0], [M.palavras + 0.32, 1], [P2 - 0.08, 0.15]]);
const cenaQ0 = (a: number) => <CenaQuadro0 a={a} raio={raioQ0(a)} agua={aguaQ0(a)} onda={ondaQ0(a)} />;
/** a placa do topo, igual nos planos g1–g4 */
const placa = (a: number) => <PlacaQuadro0 a={a} pulsos={PULSOS} />;

// ================================================================== g2 · água no queixo + mão de Jesus descendo
const PD2 = { x: 575, y: 2200, s: 3.2 };
const camG2: Plano["cam"] = (a) => [ir(a, P2, P3, 1.13, 1.2, lin), 575, 1100];
/** punho de Jesus (cena): entra do alto à esquerda */
const punhoJ2 = (a: number): Pt => mixP([-340, 520], [600, 900], sai(c01((a - P2 + 0.04) / (P3 - P2 + 0.02))));
/** fachos de luz dourada vindos do alto à esquerda */
const Fachos: React.FC<{ a: number; k: number; o?: Pt; ang?: number }> = ({ a, k, o = [-260, -200], ang = 50 }) => {
  if (k <= 0.01) return null;
  const rad = (d: number) => (d * Math.PI) / 180;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={k}>
      {[-16, -7, 2, 11, 19].map((d, i) => {
        const g0 = rad(ang + d), g1 = rad(ang + d + 4 + (i % 2) * 2);
        const R = 3000;
        return <path key={i} d={`M${o[0]} ${o[1]} L${f1(o[0] + Math.cos(g0) * R)} ${f1(o[1] + Math.sin(g0) * R)} L${f1(o[0] + Math.cos(g1) * R)} ${f1(o[1] + Math.sin(g1) * R)} Z`} fill={MAR_COR.ouro} opacity={0.14 + 0.06 * Math.sin(a * 3 + i)} />;
      })}
    </g>
  );
};
const cenaG2 = (a: number) => {
  const kL = ir(a, P2 - 0.02, P2 + 0.2, 0.2, 1);
  const pj = punhoJ2(a);
  return (
    <g>
      <MarTempestade a={a} parte="fundo" horizonte={MAR_QUADRO0.horizonte} raioX={MAR_QUADRO0.raioX} raioY={MAR_QUADRO0.raioY} id="g8q2Mar" />
      <Fachos a={a} k={kL} />
      <Glow id="g8q2gl" cx={pj[0] + 60} cy={pj[1]} rx={560} ry={520} cor={MAR_COR.ouro} op={0.5 * kL} miolo={0.25} />
      <g transform={`translate(${PD2.x} ${PD2.y}) scale(${PD2.s})`}>
        <PedroNaAgua a={a} agua={1} braco={1} expr="pavor" olhar={[-4, -4]} id="g8q2Pd" />
      </g>
      <g transform={`translate(${f1(pj[0])} ${f1(pj[1])}) rotate(${f1(ir(a, P2, P3, 18, 26))}) scale(3.4)`}>
        <BracoJesus a={a} comp={340} id="g8q2Bj" />
      </g>
      <MarTempestade a={a} parte="frente" frente={1760} id="g8q2Mar" />
    </g>
  );
};

// ================================================================== g3 · HIT — as mãos (MaosClose)
const camG3: Plano["cam"] = (a) => {
  const [tx, ty] = tremor(a, [HIT], 24, 0.42);
  const z = 1.08 + 0.06 * bump(a, HIT, 0.02, 0.35) + ir(a, HIT + 0.3, P4, 0, 0.03, lin);
  return [z, 540 + tx / z, ir(a, P3, P4, 980, 940, lin) + ty / z];
};
const toqueG3 = (aL: number) => (aL < HIT ? ir(aL, P3 - 0.02, HIT, 0.42, 0.8, entra) : ir(aL, HIT, HIT + 0.16, 0.8, 1, sai));
const cenaG3 = (a: number) => {
  const aL = congela(a, [HIT], 2);
  const fl = a >= HIT && a < HIT + 0.16 ? 1 - (a - HIT) / 0.16 : 0;
  return (
    <g>
      <MaosClose a={aL} toque={toqueG3(aL)} estouro={ir(aL, HIT, HIT + 0.5, 0, 1, sai)} id="g8mc" />
      {fl > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#fff3c4" opacity={0.7 * fl} />}
    </g>
  );
};

// ================================================================== g4 · Jesus sobre a água puxando Pedro
const SUP = 1360, SJ = 1.9, JX = 350, PX = 790;
/** linha d'água do Pedro (tela/cena) */
const W0 = SUP + 30;
const puxaG4 = (a: number) => ir(a, P4, P4 + 0.85, 0.15, 0.85, sai);
const aguaG4 = (a: number) => ir(a, P4, P4 + 0.9, 0.85, 0, sai);
const camG4: Plano["cam"] = (a) => {
  const k = ir(a, P4, P4 + 0.75, 0, 1, sai);
  return [mix(1.34, 1.02, k) + ir(a, P4 + 0.75, P5, 0, 0.02, lin), mix(640, 540, k), mix(1000, 980, k)];
};
const cenaG4 = (a: number) => {
  const puxa = puxaG4(a), agua = aguaG4(a);
  const py = W0 - PEDRO_AGUA.linhaAgua(agua) * SJ;
  const mj = maoJesusAgua(1, puxa);
  const mjT: Pt = [JX + mj[0] * SJ, SUP + mj[1] * SJ];
  const alvo: Pt = [-(mjT[0] - PX) / SJ - 6, (mjT[1] - py) / SJ + 4];
  const kR = ir(a, P4, P4 + 0.55, 0.15, 1, sai);
  return (
    <g>
      <MarTempestade a={a} calma={0.12} parte="fundo" horizonte={820} id="g8puMar" />
      <g transform={`translate(840 ${f1(935)}) scale(0.62)`}><BarcoDiscipulos a={a} id="g8puBc" /></g>
      <g transform={`translate(${PX} ${f1(py)}) scale(${SJ})`}>
        <g transform="scale(-1 1)"><PedroNaAgua a={a} agua={agua} alvo={alvo} expr={a < P4 + 0.28 ? "pavor" : "alivio"} olhar={[2, -3]} lw={4} id="g8puPd" balanca={0.3} /></g>
      </g>
      <g transform={`translate(${JX} ${SUP}) scale(${SJ})`}>
        <JesusNaAgua a={a} estende={1} puxa={puxa} expr="sorri" id="g8puJs" />
      </g>
      {kR < 0.999 && <g transform={`translate(${PX} ${W0 - 10}) scale(1.6)`}><Respingo k={kR} r={170} n={16} seed={6} /></g>}
      <MarTempestade a={a} calma={0.12} parte="frente" frente={1810} id="g8puMar" />
    </g>
  );
};
/** a placa desce um pouco, encolhe e some em TF.H1 */
const placaG4 = (a: number) => {
  const k = ir(a, M.dele - 0.05, TF.H1, 0, 1, io);
  const op = 1 - ir(a, TF.H1 - 0.28, TF.H1, 0, 1, lin);
  if (op <= 0.01) return null;
  return (
    <g opacity={op} transform={`translate(540 ${f1(420 + 70 * k)}) scale(${f1(1 - 0.38 * k)}) translate(-540 -420)`}>{placa(a)}</g>
  );
};

// ================================================================== g5–g9 · o QUARTO (hoje, de noite)
/** Carneiro ajoelhado na frente da cama (pés/joelhos em CAR, escala total CAR.s·1,05) */
const CAR = { x: 380, y: 1500, s: 2.6 };
const SC = CAR.s * 1.05;
/** borda de cima do rolo (onde as mãos seguram) e o comprimento até o chão */
const ROLO_TOPO: Pt = [CAR.x, CAR.y - 62 * SC];
const ROLO_LARG = 330;
const PENDURA = CAR.y - ROLO_TOPO[1];
const NO_CHAO = 330;
const ROLO_MEIO: Pt = [CAR.x, ROLO_TOPO[1] + 210];
/** cronômetro (cena) */
const CRONO: Pt = [745, 965];
/** Bíblia em cima da cama */
const BIB: Pt = [720, 1080];
/** no plano aberto (g7–g9) o quarto todo encolhe ABERTO em volta de ABRE_C (= câmera mais aberta, sem sair da sangria) */
const ABERTO = 0.86, ABRE_C: Pt = [540, 1300];
const desabre = (p: Pt): Pt => [ABRE_C[0] + (p[0] - ABRE_C[0]) / ABERTO, ABRE_C[1] + (p[1] - ABRE_C[1]) / ABERTO];
/** leque das cartas (cena; pensado na tela do plano aberto) */
const CARTAS: { x: number; y: number; rot: number }[] = ([[290, 765, -12], [540, 735, -1], [790, 765, 11]] as const).map(([x, y, rot]) => {
  const [cx, cy] = desabre([x, y]);
  return { x: cx, y: cy, rot };
});
const CL = 205 / ABERTO;
const T_SAI = [M.tres3 - 0.06, M.oracoes - 0.02, M.de3 - 0.02];
const VOO_C = 0.5;
/** a carta 3 voa pro rastreador */
const VOA3 = M.cruz + 0.08, VOO3 = 0.45;
/** a luzinha (peteleco): vem do alto, bate no rolo em HIT_ESQ, depois vai pra cama (onde a Bíblia vai aparecer) */
const luzinhaDe = (a: number): { p: Pt; k: number } | null => {
  const t0 = HIT_ESQ - 0.32;
  if (a < t0 || a > M.biblia3 + 0.05) return null;
  if (a < HIT_ESQ) { const [x, y] = arco(a, t0, HIT_ESQ, [1060, 640], [ROLO_MEIO[0] + 40, ROLO_MEIO[1] - 60], 120, entra); return { p: [x, y], k: 1 }; }
  if (a < HIT_ESQ + 0.5) { const [x, y] = arco(a, HIT_ESQ, HIT_ESQ + 0.5, [ROLO_MEIO[0] + 40, ROLO_MEIO[1] - 60], [BIB[0], BIB[1] - 150], 200, io); return { p: [x, y], k: 1 }; }
  const pousa = ir(a, M.biblia3 - 0.25, M.biblia3, 0, 1, entra);
  return { p: [BIB[0] + 18 * Math.sin(a * 2.2) * (1 - pousa), BIB[1] - 150 + 14 * Math.sin(a * 3.1) + 120 * pousa], k: 1 - 0.85 * pousa };
};
/** luz do quarto: noite → dourada quando a Bíblia abre */
const luzQ = (a: number) => ir(a, M.biblia3 - 0.08, M.biblia3 + 0.6, 0, 0.55);
const LUZ0: LuzCena = "noite", LUZ1: LuzCena = "dourada";

/** estado do Carneiro */
const carneiroDe = (a: number) => {
  const aL = congela(a, [HIT_ESQ], 2);
  const solta = ir(aL, HIT_ESQ, HIT_ESQ + 0.2, 0, 1, sai);
  const reza = ir(a, HIT_ESQ + 0.5, HIT_ESQ + 0.9, 0, 1);
  const tremeR = a < HIT_ESQ ? 1.5 * Math.sin(a * 23) : 0;
  const seg: Pt[] = [[-62, -62], [62, -62]];
  const abre: Pt[] = [[-108, -112], [108, -112]];
  const junta: Pt[] = [[-12, -72], [12, -72]];
  const m = (i: number) => mixP(mixP([seg[i][0], seg[i][1] + tremeR], abre[i], solta), junta[i], reza);
  let expr: "medo" | "surpresa" | "feliz" | "doce" = "medo";
  if (a >= HIT_ESQ && a < HIT_ESQ + 0.5) expr = "surpresa";
  else if (a >= HIT_ESQ + 0.5 && a < M.biblia3) expr = "doce";
  else if (a >= M.biblia3 && a < M.terceira) expr = "surpresa";
  else if (a >= M.terceira) expr = "feliz";
  let olhar: Pt = a < M.deus ? [4, 3] : Math.sin(a * 4.5) > 0 ? [5, -5] : [4, 3];
  if (a >= HIT_ESQ && a < HIT_ESQ + 0.6) olhar = [-5, -6];
  else if (a >= HIT_ESQ + 0.6 && a < M.biblia3 - 0.1) olhar = [5, 0];
  else if (a >= M.biblia3 - 0.1) {
    const i = a < T_SAI[1] + 0.2 ? 0 : a < T_SAI[2] + 0.2 ? 1 : 2;
    olhar = a < T_SAI[0] + 0.1 ? [5, 1] : ([[-5, -6], [1, -7], [5, -6]][i] as Pt);
  }
  return { maoE: m(0), maoD: m(1), expr, olhar, incl: a < HIT_ESQ ? -4 + 2 * Math.sin(a * 2.4) : 3 * Math.sin(a * 1.6), solta };
};
const rolaDe = (a: number) => ir(a, P5 + 0.05, M.comprida + 0.3, 0.04, 1, Easing.inOut(Easing.quad));
/** gotas de suor (cena), caindo em ciclos */
const Suor: React.FC<{ a: number }> = ({ a }) => {
  const k = ir(a, P5 + 0.4, P5 + 0.7, 0, 1) * (1 - ir(a, HIT_ESQ, HIT_ESQ + 0.1, 0, 1));
  if (k <= 0.01) return null;
  const cab: Pt = [CAR.x, CAR.y - 150 * SC];
  const pts: [number, number, number][] = [[-78, -40, 0], [82, -56, 0.37], [-60, -78, 0.71]];
  return (
    <g>
      {pts.map(([dx, dy, ph], i) => {
        const t = ((a * 1.4 + ph) % 1 + 1) % 1;
        const x = cab[0] + dx * SC * 0.5 + Math.sign(dx) * 30 * t, y = cab[1] + dy + 120 * t * t;
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={k * (t < 0.8 ? 1 : (1 - t) / 0.2)}><Gota s={1.9} /></g>;
      })}
    </g>
  );
};
/** rolo + bola de papel */
const RoloCena: React.FC<{ a: number }> = ({ a }) => {
  const aL = congela(a, [HIT_ESQ], 2);
  if (a < P5) return null;
  const kA = ir(aL, HIT_ESQ, HIT_ESQ + 0.16, 0, 1, sai);
  const bola = ir(aL, HIT_ESQ + 0.08, HIT_ESQ + 0.18, 0, 1, sai);
  const t0 = HIT_ESQ + 0.18, t1 = HIT_ESQ + 0.8;
  const [bx, by] = a < t0 ? [ROLO_MEIO[0], ROLO_MEIO[1]] : arco(a, t0, t1, ROLO_MEIO, [1380, 1000], 380, lin);
  return (
    <g>
      {kA < 0.98 && (
        <g transform={`translate(${ROLO_MEIO[0]} ${ROLO_MEIO[1]}) rotate(${f1(40 * kA)}) scale(${f1(1 - 0.88 * kA)}) translate(${-ROLO_MEIO[0]} ${-ROLO_MEIO[1]})`} opacity={1 - c01((kA - 0.6) / 0.4)}>
          <g transform={`translate(${ROLO_TOPO[0]} ${ROLO_TOPO[1]})`}>
            <RoloOracao rola={rolaDe(a)} pendura={PENDURA} chao={NO_CHAO} larg={ROLO_LARG} a={a} id="g8ro" />
          </g>
        </g>
      )}
      {bola > 0.01 && a < t1 && (
        <g transform={`translate(${f1(bx)} ${f1(by)}) rotate(${f1((a - HIT_ESQ) * 900)})`}><BolaPapel r={80} s={bola} seed={4} /></g>
      )}
      {/* risquinhos do impacto */}
      {a >= HIT_ESQ && a < HIT_ESQ + 0.25 && (
        <g transform={`translate(${ROLO_MEIO[0]} ${ROLO_MEIO[1]})`} stroke={TINTA} strokeWidth={6} strokeLinecap="round" opacity={1 - c01((a - HIT_ESQ) / 0.25)}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const g = (i / 8) * Math.PI * 2 + 0.2, r0 = 120 + 160 * c01((a - HIT_ESQ) / 0.25); return <path key={i} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} L${f1(Math.cos(g) * (r0 + 60))} ${f1(Math.sin(g) * (r0 + 60))}`} />; })}
        </g>
      )}
    </g>
  );
};
/** carta i no leque (cena) */
const cartaPos = (a: number, i: number) => {
  const C = CARTAS[i], t = T_SAI[i];
  const v = ir(a, t, t + VOO_C, 0, 1, lin);
  const [x, y] = arco(a, t, t + VOO_C, [BIB[0], BIB[1] - 40], [C.x, C.y], 220, Easing.out(Easing.quad));
  const [sx, sy] = amassa(a, [t + VOO_C], 0.12, 0.35);
  const giro = mix(-220 + 70 * i, 0, Easing.out(Easing.quad)(v));
  return { x, y: y + (v >= 1 ? 6 * Math.sin(a * 1.8 + i * 1.3) : 0), rot: C.rot + giro + (v >= 1 ? 2 * Math.sin(a * 1.5 + i) : 0), sx, sy, s: mix(0.15, 1, sai(v)), v };
};
type ModoQ = { semCarta3?: boolean; escuro?: number; aberto?: boolean };
const cenaQuarto = (a: number, modo: ModoQ = {}) => {
  const kL = luzQ(a);
  const car = carneiroDe(a);
  const lz = luzinhaDe(a);
  const kC = pk(a, M.acha - 0.1, 0.35) * (1 - ir(a, HIT_ESQ + 0.05, HIT_ESQ + 0.25, 0, 1, entra));
  const giraC = ir(a, M.acha, M.comprida, 0.35, 1);
  const kB = pk(a, M.biblia3 - 0.06, 0.4);
  const flareB = Math.max(bump(a, M.biblia3, 0.06, 0.6), ...T_SAI.map((t) => 0.7 * bump(a, t, 0.05, 0.35)));
  const nl = (id: string, el: React.ReactNode) => <NaLuz id={id} luz={LUZ0} para={LUZ1} k={kL} forca={0.55}>{el}</NaLuz>;
  const carneiro = (camada: "corpo" | "bracos") => (
    <g transform={`translate(${CAR.x} ${CAR.y}) scale(${CAR.s})`} filter="url(#t2)">
      <rect x={-200} y={-340} width={400} height={360} fill="#000" opacity={0} />
      <Carneiro id={`g8car${camada}`} pose="ajoelhado" camada={camada} expr={car.expr} olhar={car.olhar} incl={car.incl} maoE={car.maoE} maoD={car.maoD}
        orelha={car.expr === "medo" ? 0.7 : undefined} reacao={a >= HIT_ESQ && a < HIT_ESQ + 0.4} piscar={false} />
    </g>
  );
  const ab = modo.aberto ? `translate(${ABRE_C[0]} ${ABRE_C[1]}) scale(${ABERTO}) translate(${-ABRE_C[0]} ${-ABRE_C[1]})` : undefined;
  return (
    <g>
      <g transform={ab}>
      <QuartoFrente a={a} luz={LUZ0} para={LUZ1} k={kL} janela="lua" abajurAceso={[0, 1]} id="g8qf" />
      {/* a Bíblia abre em cima da cama */}
      {kB > 0.01 && (
        <g transform={`translate(${BIB[0]} ${BIB[1]}) scale(${f1(0.78 * kB)})`} filter="url(#t2)">
          <Glow id="g8bbg" cx={0} cy={-50} rx={340} ry={260} cor="#ffd98a" op={0.4 + 0.5 * flareB} />
          <BibliaDourada luz={0.45 + 0.55 * flareB} a={a} />
        </g>
      )}
      {nl("g8nlc", carneiro("corpo"))}
      {nl("g8nlr", <RoloCena a={a} />)}
      {nl("g8nlb", carneiro("bracos"))}
      <Suor a={a} />
      {kC > 0.01 && (
        <g transform={`translate(${CRONO[0]} ${CRONO[1]}) scale(${f1(0.82 * kC)}) rotate(${f1(4 * Math.sin(a * 3))})`}>
          <Cronometro a={a} gira={giraC} texto="10 min…" id="g8cr" />
        </g>
      )}
      {/* cartas 1·2·3 saindo da Bíblia */}
      {[0, 1, 2].map((i) => {
        if (a < T_SAI[i]) return null;
        if (i === 2 && modo.semCarta3) return null;
        const p = cartaPos(a, i);
        return (
          <g key={i} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.rot)}) scale(${(p.s * p.sx).toFixed(3)} ${(p.s * p.sy).toFixed(3)})`} filter="url(#t2)">
            <CartaOracao n={i + 1} larg={CL} a={a} id={`g8c${i}`} brilho={0.25 + 0.5 * bump(a, t0Pouso(i), 0.05, 0.4)} />
          </g>
        );
      })}
      {/* rastro de cintila das cartas */}
      {T_SAI.map((t, i) => (a > t && a < t + VOO_C + 0.2 ? (
        <g key={i}>{[0.06, 0.12, 0.18].map((d, j) => {
          const p = cartaPos(Math.max(t, a - d), i);
          return <g key={j} transform={`translate(${f1(p.x)} ${f1(p.y)})`} opacity={(1 - j * 0.3) * (1 - c01((a - t - VOO_C) / 0.2))}><Cintila r={20 - j * 4} /></g>;
        })}</g>
      ) : null))}
      {lz && <g transform={`translate(${f1(lz.p[0])} ${f1(lz.p[1])})`}><Luzinha a={a} k={lz.k} id="g8lz" /></g>}
      {/* estouro dourado do peteleco */}
      {a >= HIT_ESQ - 0.02 && a < HIT_ESQ + 0.4 && (
        <g transform={`translate(${ROLO_MEIO[0] + 40} ${ROLO_MEIO[1] - 60})`} style={{ mixBlendMode: "screen" }}>
          <circle r={60 + 300 * sai(c01((a - HIT_ESQ) / 0.4))} fill="none" stroke="#ffe39a" strokeWidth={30 * (1 - c01((a - HIT_ESQ) / 0.4)) + 2} opacity={1 - c01((a - HIT_ESQ) / 0.4)} />
          {Array.from({ length: 9 }, (_, i) => {
            const g = (i / 9) * Math.PI * 2, d = 50 + 280 * sai(c01((a - HIT_ESQ) / 0.4));
            return <g key={i} transform={`translate(${f1(Math.cos(g) * d)} ${f1(Math.sin(g) * d)})`} opacity={1 - c01((a - HIT_ESQ) / 0.4)}><Cintila r={22} cor="#fff3c4" /></g>;
          })}
        </g>
      )}
      </g>
      {(modo.escuro ?? 0) > 0.01 && <rect x={-400} y={-400} width={1880} height={2720} fill="#1a1530" opacity={modo.escuro} />}
    </g>
  );
};
/** instante em que a carta i pousa no leque */
const t0Pouso = (i: number) => T_SAI[i] + VOO_C;

const camG5: Plano["cam"] = (a) => [ir(a, P5, P6, 1.1, 1.15, lin), ir(a, P5, P6, 540, 560, lin), 1063];
const camG6: Plano["cam"] = (a) => {
  const [tx, ty] = tremor(a, [HIT_ESQ], 18, 0.4);
  const z = ir(a, P6, P7, 1.22, 1.27, lin) + 0.05 * bump(a, HIT_ESQ, 0.02, 0.3) - ir(a, HIT_ESQ + 0.3, P7, 0, 0.06);
  return [z, 525 + tx / z, ir(a, P6, P7, 1095, 1105, lin) + ty / z];
};
const camG7: Plano["cam"] = (a) => [ir(a, P7, P8, 1.0, 1.03, lin), 540, 960];

// ------------------------------------------------------------------ g8/g9 · close na carta 3
const C3: Pt = [540, 1075];
const larg3 = (a: number) => ir(a, P8, P9, 600, 640, sai);
const rot3 = (a: number) => ir(a, P8, P8 + 0.5, 7, 1.5, sai) + 1.2 * Math.sin(a * 1.4);
const brilho3 = (a: number) => Math.max(0.15, bump(a, M.cruz + 0.02, 0.12, 0.5));
const sol3 = (a: number) => ir(a, P8, FIM, 0.05, 1, lin);
const halo3 = (a: number) => ir(a, M.homem - 0.1, M.homem + 0.5, 0.15, 0.9);
const Carta3: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`translate(${C3[0]} ${f1(C3[1] + 8 * Math.sin(a * 1.7))}) rotate(${f1(rot3(a))})`} filter="url(#t2)">
    <CartaOracao n={3} larg={larg3(a)} a={a} brilho={brilho3(a)} sol={sol3(a)} halo={halo3(a)} id="g8c3g" />
  </g>
);
const cenaG8 = (a: number) => (
  <g>
    {cenaQuarto(a, { semCarta3: true, escuro: 0.55, aberto: true })}
    <Glow id="g8c3gl" cx={C3[0]} cy={C3[1]} rx={620} ry={760} cor="#ffd98a" op={0.45} />
    <Carta3 a={a} />
  </g>
);
const camG8: Plano["cam"] = (a) => [ir(a, P8, P9, 1.0, 1.05, lin), 540, ir(a, P8, P9, 990, 1000, lin)];
const camG9 = (a: number): Cam => {
  const fecha: Cam = [ir(a, P9, VOA3, 1.1, 1.13, lin), 540, 1000];
  if (a < VOA3) return fecha;
  const ab = ir(a, VOA3 + 0.1, FIM, 0, 1, io);
  const c0: Cam = [1.13, 540, 1000];
  return [mix(c0[0], 1.04, ab), mix(c0[1], 540, ab), mix(c0[2], 960, ab)];
};
const cenaG9 = (a: number) => {
  const esc = a < VOA3 ? 0.55 : mix(0.55, 0.12, ir(a, VOA3 + 0.1, FIM, 0, 1));
  return (
    <g>
      {cenaQuarto(a, { semCarta3: true, escuro: esc, aberto: true })}
      <Glow id="g8c3gl" cx={C3[0]} cy={C3[1]} rx={620} ry={760} cor="#ffd98a" op={0.45 * (1 - ir(a, VOA3, VOA3 + 0.3, 0, 1))} />
      {a < VOA3 && <Carta3 a={a} />}
    </g>
  );
};
/** carta 3 voando da cena pro slot 3 (HUD) */
const Carta3Voa: React.FC<{ a: number }> = ({ a }) => {
  if (a < VOA3) return null;
  const v = ir(a, VOA3, VOA3 + VOO3, 0, 1, Easing.inOut(Easing.quad));
  if (v >= 1) return null;
  const cam = camG9(VOA3 - 0.001);
  const p0 = tela(cam, C3);
  const [x, y] = arco(a, VOA3, VOA3 + VOO3, p0, [SLOT_X[2], SLOT_Y], 120, Easing.inOut(Easing.quad));
  const larg = mix(larg3(VOA3) * cam[0], 56, v);
  return (
    <g>
      {[0.05, 0.1, 0.15].map((d, j) => {
        const [xx, yy] = arco(Math.max(VOA3, a - d), VOA3, VOA3 + VOO3, p0, [SLOT_X[2], SLOT_Y], 120, Easing.inOut(Easing.quad));
        return <g key={j} transform={`translate(${f1(xx)} ${f1(yy)})`} opacity={0.8 - j * 0.22}><Cintila r={28 - j * 6} cor="#fff3c4" /></g>;
      })}
      <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(mix(rot3(VOA3), 4, v) - 30 * Math.sin(v * Math.PI))})`} opacity={1 - c01((v - 0.8) / 0.2)} filter="url(#t2)">
        <CartaOracao n={3} larg={larg} a={a} brilho={0.8} sol={sol3(a)} halo={1} id="g8c3v" />
      </g>
    </g>
  );
};
/** estrelinha quando a carta chega no slot 3 */
const ChegaSlot: React.FC<{ a: number }> = ({ a }) => {
  const t = VOA3 + VOO3;
  if (a < t - 0.03 || a > t + 0.5) return null;
  const k = c01((a - t) / 0.5);
  return (
    <g transform={`translate(${SLOT_X[2]} ${SLOT_Y})`}>
      {Array.from({ length: 8 }, (_, i) => {
        const g = (i / 8) * Math.PI * 2, d = 30 + 90 * sai(k);
        return <g key={i} transform={`translate(${f1(Math.cos(g) * d)} ${f1(Math.sin(g) * d)})`} opacity={1 - k}><Cintila r={16} cor="#ffe39a" /></g>;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ HUDs do quarto
const LetreiroComprida: React.FC<{ a: number }> = ({ a }) => {
  const sai1 = ir(a, M.esquece - 0.12, M.esquece - 0.02, 1, 0);
  const k1 = pk(a, M.so - 0.06, 0.3) * sai1;
  const k2 = pk(a, M.comprida - 0.08, 0.3) * sai1;
  return (
    <Letreiro y={420} tam={80} rot={-2 + 0.4 * Math.sin(a * 2)} ks={[k1, k2]} ps={[0.06 * bump(a, M.oracao2 + 0.08, 0.05, 0.3), 0.08 * bump(a, M.bonita + 0.1, 0.05, 0.35)]}
      linhas={[[{ t: "SÓ ORAÇÃO" }], [{ t: "COMPRIDA E BONITA", cor: VERM }, { t: "?" }]]} />
  );
};
const LetreiroEsquece: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, M.esquece - 0.04, 0.28) * ir(a, P7 - 0.08, P7 + 0.02, 1, 0);
  const [sx, sy] = amassa(a, [HIT_ESQ + 0.02], 0.28, 0.4);
  const [tx, ty] = tremor(a, [HIT_ESQ], 10, 0.35);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)})`}>
      <QuadroImpacto a={a} t={HIT_ESQ} x={540} y={410} r={280} />
      <Letreiro y={410} tam={136} rot={-3} ks={[k]} sq={[sx, sy]} linhas={[[{ t: "ESQUECE.", cor: VERM }]]} />
    </g>
  );
};
const LetreiroOracoes: React.FC<{ a: number }> = ({ a }) => {
  const k1 = pk(a, M.tres3 - 0.06, 0.3);
  const k2 = pk(a, M.uma - 0.08, 0.3);
  return (
    <Letreiro x={585} y={482} tam={80} rot={-2 + 0.4 * Math.sin(a * 2)} ks={[k1, k2]} ps={[0, 0.1 * bump(a, M.frase + 0.08, 0.05, 0.35)]}
      linhas={[[{ t: "3 ", cor: VERM }, { t: "ORAÇÕES" }], [{ t: "DE " }, { t: "UMA FRASE", cor: VERM }]]} />
  );
};
const LetreiroTerceira: React.FC<{ a: number }> = ({ a }) => {
  const saiL = ir(a, FIM - 0.12, FIM, 1, 0);
  const k1 = pk(a, M.terceira - 0.1, 0.3) * saiL;
  const k2 = pk(a, M.numa - 0.06, 0.3) * saiL;
  return (
    <Letreiro x={585} y={482} tam={80} rot={-2} ks={[k1, k2]} ps={[0.06 * bump(a, M.terceira + 0.1, 0.05, 0.3), 0.12 * bump(a, M.cruz + 0.06, 0.05, 0.35)]}
      linhas={[[{ t: "A TERCEIRA:" }], [{ t: "NUMA " }, { t: "CRUZ", cor: VERM }]]} />
  );
};
/** rastreador do gancho: aparece em "Bíblia" (H3); cada slot surge quando a carta pousa; o 3 brilha quando a carta 3 chega */
const rastreador = (a: number) => (
  <RastreadorG8 a={a} k={pk(a, M.biblia3 + 0.05, 0.35)} pops={[0.16, 0.26, 0.36].map((d) => M.biblia3 + 0.05 + d)} brilho3={ir(a, VOA3 + VOO3 - 0.05, VOA3 + VOO3 + 0.15, 0, 1)} />
);

// ================================================================== planos
export const PLANOS_GANCHO: Plano[] = [
  // g1 · QUADRO 0 — Pedro afundando, raio, placa com 3 "?" (pulam em três / … / palavras), onda grande na frente
  { de: P1, cam: CAM_QUADRO0, cena: cenaQ0, hud: placa },
  // g2 · "E Jesus" — água no queixo; a mão de Jesus desce do alto à esquerda com luz dourada
  { de: P2, cam: camG2, cena: cenaG2, hud: placa },
  // g3 · "respondeu" HIT — o agarrão (MaosClose), respingo + faíscas, hit-stop 2 quadros, tremor
  { de: P3, flash: false, cam: camG3, cena: cenaG3, hud: placa },
  // g4 · "antes dele afundar" — Jesus em pé sobre a água puxa Pedro; a placa desce, encolhe e some
  { de: P4, cam: camG4, cena: cenaG4, hud: placaG4 },
  // g5 · H2 — Carneiro ajoelhado com o rolo ORAÇÃO PERFEITA, cronômetro; SÓ ORAÇÃO / COMPRIDA E BONITA?
  { de: P5, cam: camG5, cena: (a) => cenaQuarto(a), hud: (a) => <LetreiroComprida a={a} /> },
  // g6 · "bonita, esquece" — mais perto; HIT: peteleco dourado, o rolo vira bola e voa; ESQUECE.
  { de: P6, cam: camG6, cena: (a) => cenaQuarto(a), hud: (a) => (<><LetreiroComprida a={a} /><LetreiroEsquece a={a} /></>) },
  // g7 · H3 — a Bíblia abre na cama, saem as cartas 1·2·3 em leque; 3 ORAÇÕES / DE UMA FRASE; rastreador aparece
  { de: P7, cam: camG7, cena: (a) => cenaQuarto(a, { aberto: true }), hud: (a) => (<><LetreiroOracoes a={a} />{rastreador(a)}</>) },
  // g8 · "E a terceira foi feita por um homem" — close na carta 3 (colina ao entardecer, 3 cruzes)
  { de: P8, cam: camG8, cena: cenaG8, hud: (a) => (<><LetreiroTerceira a={a} />{rastreador(a)}</>) },
  // g9 · "pregado numa cruz." — mais perto; em "cruz" a carta brilha e voa pro slot 3
  { de: P9, cam: camG9, cena: cenaG9, hud: (a) => (<><LetreiroTerceira a={a} />{rastreador(a)}<Carta3Voa a={a} /><ChegaSlot a={a} /></>) },
];

// ================================================================== VARIANTE B (0 → FIM_GANCHO_B)
/** B1: as duas mãos quase se tocando (variante "B"), chuva + raio no quadro 0 */
const camB1: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.04, 1.15, lin), 540, ir(a, de, ate, 1000, 980, lin)];
const cenaB1 = (a: number) => <MaosClose a={a} toque={ir(a, 0, PB2, 0.48, 0.62, lin) + 0.04 * Math.sin(a * 4.4)} variante="B" raio={raioQ0(a)} id="g8mb" />;
/** B2: em "três" corta e a câmera recua, revelando o Pedro afundando (mesma cena do quadro 0) */
const MAO_Q0: Pt = [MAR_QUADRO0.pedro.x + PEDRO_AGUA.maoErguida[0] * MAR_QUADRO0.pedro.s, MAR_QUADRO0.pedro.y + PEDRO_AGUA.maoErguida[1] * MAR_QUADRO0.pedro.s];
const camB2: Plano["cam"] = (a) => {
  const k = ir(a, PB2, PB2 + 0.6, 0, 1, sai);
  return [mix(1.6, 1.1, k) + ir(a, PB2 + 0.6, P2, 0, 0.04, lin), mix(MAO_Q0[0], 540, k), mix(MAO_Q0[1] + 40, 1100, k)];
};
export const PLANOS_GANCHO_B: Plano[] = [
  { de: P1, cam: camB1, cena: cenaB1, hud: placa },
  { de: PB2, cam: camB2, cena: cenaQ0, hud: placa },
];
