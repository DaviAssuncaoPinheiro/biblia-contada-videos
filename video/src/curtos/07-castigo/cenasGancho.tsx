// Curto 07 — MÓDULO GANCHO (a = −0,4 … T.A1 − 0,17): H1 · H2 · H3
// Regras: tudo ancorado na fala (w/T); ids SVG com prefixo "g7"; RITMO CALMO: 7 planos (≈ 2 s), 1–2 coisas animando por vez,
// tremor/hit-stop só em "Não." e "Esquece."; letreiro um por vez (centro y 360–470, nada acima de 260, nada na faixa 1480–1560).
// A cozinha inteira fica dentro de translate(0, DY_COZ) (coordenadas "K" = as do COZ; cena = K + DY_COZ).
//   g1  QUADRO 0: cozinha de madrugada, câmera [1, 540, 960]; Carneiro sozinho, cabeça nas mãos; NuvemCastigo chovendo só nele;
//       conta VENCIDA; letreiro TUA DOR É / CASTIGO DE DEUS? desde o quadro 0. "castigo": o carimbo bate na nuvem + raiozinho.
//   g2  "Não." HIT (único tremor dos 4 s): rasgo de luz no teto, o carimbo racha; Jesus desce de braços abertos, pega a nuvem
//       e espreme até sumir (poof). "Tá escrito na Bíblia": onda de luz quente (luz 0→0,6); Bíblia dourada abre na mesa (JO 9:3);
//       o Carneiro levanta a cabeça surpreso; Jesus põe a mão no ombro dele e sobe; fica uma LUZINHA no ombro.
//   g3  "Se você pensou: eu devo ter feito…" plano médio: ele escreve O QUE EU FIZ? no papel; balão de pensamento (3 ícones de erro).
//   g4  "…alguma coisa pra merecer isso." os ícones se enfileiram e tremem; letreiro O QUE EU FIZ / PRA MERECER?
//   g5  "Esquece." HIT: a luzinha dá um peteleco; o papel vira bola e cai na cesta; o balão estoura; ESQUECE. (amassa + tremor).
//   g6  "A Bíblia mostra isso três vezes." a luzinha mergulha na Bíblia; saem as cartas 1·2·3 e caem em leque na mesa. 3 VEZES.
//   g7  "E a terceira saiu da boca de Jesus." close na carta 3: vira e mostra o balão de fala com auréola; A TERCEIRA… / JESUS
//       RESPONDEU; a carta voa pro rastreador (slot 3 apagado); a luz da cozinha volta meio fria (o item 1 é madrugada de novo).
import { React, Easing, COR, FONTE, Etiqueta, ir, q, pk, amassa, tremor, T, w, W, VERM, L, INICIO, DY_COZ, TINTA, JESUS2 } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela, arco, QuadroImpacto, balanco } from "../../estilo/dinamica";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import { Massa } from "../../estilo/v2/cenario2";
import {
  CozinhaMadrugada, CarneiroNaMesa, NuvemCastigo, ContaPapel, ExameEnvelope, CanecaCozinha, PocaChuva, BolaPapel, CestaLixo, NaCozinha,
  COZ, matrizCozinha, Glow, BibliaDourada, LuzDeus, Cintila,
} from "./elenco";
import type { CarneiroNaMesaProps } from "./elenco";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, r: Pt, t: number): Pt => [mix(p[0], r[0], t), mix(p[1], r[1], t)];
const f1 = (n: number) => n.toFixed(1);
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.1, dn = 0.25) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** quadro (frames absolutos) de um instante da fala, para a Etiqueta */
const fq = (t: number) => q(t + INICIO);
/** interpolação por chaves [t, v] (suave em cada trecho) */
const kf = (a: number, ks: [number, number][], ease: (x: number) => number = suave) => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (a <= ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1] = ks[i]; return v0 + (v1 - v0) * ease(c01((a - t0) / (t1 - t0))); }
  return ks[ks.length - 1][1];
};
/** ponto da cena → ponto da tela, com a mesma trava de câmera da Montagem */
const tela = ([z, x, y]: Cam, p: Pt): Pt => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [540 + (p[0] - cx) * z, 960 + (p[1] - cy) * z];
};
/** ponto K (coordenadas do COZ) → cena */
const kS = (p: Pt): Pt => [p[0], p[1] + DY_COZ];
/** cor de parede tingida pela luz da cozinha */
const tinge = (hex: string, luz: number) => {
  const m = matrizCozinha(luz);
  return "#" + [0, 1, 2].map((i) => Math.round(Math.min(255, parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * m[i])).toString(16).padStart(2, "0")).join("");
};
/** faixa de tinta (retângulo girado) de p0 a p1, largura w */
const faixa = (p0: Pt, p1: Pt, wd: number) => {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], d = Math.hypot(dx, dy) || 1;
  const nx = (-dy / d) * wd / 2, ny = (dx / d) * wd / 2;
  return `M${f1(p0[0] + nx)} ${f1(p0[1] + ny)} L${f1(p1[0] + nx)} ${f1(p1[1] + ny)} L${f1(p1[0] - nx)} ${f1(p1[1] - ny)} L${f1(p0[0] - nx)} ${f1(p0[1] - ny)} Z`;
};

// ------------------------------------------------------------------ marcas da fala
const M = {
  castigo: w("H1", "castigo"), deus: w("H1", "Deus"), nao: w("H1", "Não"), ta: w("H1", "Tá"), escrito: w("H1", "escrito"), biblia: w("H1", "Bíblia"),
  pensou: w("H2", "pensou"), eu: w("H2", "eu"), feito: w("H2", "feito"), alguma: w("H2", "alguma"), coisa: w("H2", "coisa"), merecer: w("H2", "merecer"),
  isso: w("H2", "isso"), esquece: w("H2", "Esquece"),
  biblia3: w("H3", "Bíblia"), mostra: w("H3", "mostra"), isso3: w("H3", "isso"), tres: w("H3", "três"), vezes: w("H3", "vezes"),
  e3: w("H3", "E"), terceira: w("H3", "terceira"), saiu: w("H3", "saiu"), boca: w("H3", "boca"), jesus: w("H3", "Jesus"),
};
/** fim do módulo = começo do item 1 */
const FIM = T.A1 - 0.17;
// inícios dos planos
const P1 = -INICIO, P2 = M.nao - 0.08, P3 = T.H2 - 0.12, P4 = M.alguma - 0.1, P5 = M.esquece - 0.08, P6 = T.H3 - 0.12, P7 = M.e3 - 0.1;
/** os dois golpes do módulo (únicos com tremor/hit-stop) */
const HIT_NAO = M.nao + 0.03, HIT_ESQ = M.esquece + 0.05;
/** a carta 3 sai pro rastreador */
const VOA3 = M.jesus + 0.45;

// ------------------------------------------------------------------ defs do módulo (prefixo g7)
const DefsG: React.FC = () => (
  <defs>
    <radialGradient id="g7Ouro"><stop offset={0} stopColor="#fff6d6" stopOpacity={0.95} /><stop offset={0.4} stopColor="#ffd98a" stopOpacity={0.5} /><stop offset={1} stopColor="#f2c14e" stopOpacity={0} /></radialGradient>
    <radialGradient id="g7Rasgo" cx={0.5} cy={0.5} r={0.5}>
      <stop offset={0} stopColor="#ffffff" /><stop offset={0.45} stopColor="#fff3c4" /><stop offset={0.8} stopColor="#ffd98a" /><stop offset={1} stopColor="#f2c14e" />
    </radialGradient>
    <linearGradient id="g7Facho" x1={0} y1={40} x2={0} y2={1200} gradientUnits="userSpaceOnUse">
      <stop offset={0} stopColor="#fff3c4" stopOpacity={0.85} /><stop offset={1} stopColor="#ffd98a" stopOpacity={0} />
    </linearGradient>
  </defs>
);

// ================================================================== tempos de cada coisa
/** luz da cozinha: madrugada → quente no "Tá escrito na Bíblia" → meio fria no fim do gancho */
const luzDe = (a: number) => kf(a, [[M.ta - 0.02, 0], [M.biblia + 0.05, 0.6], [VOA3, 0.6], [FIM, 0.25]]);
/** nuvem: carimbo (impacto ≈ "castigo"), racha no HIT, espreme nas mãos de Jesus */
const ESP0 = M.nao + 0.44, ESP1 = ESP0 + 0.47;
const carimboDe = (a: number) => ir(a, M.castigo - 0.16, M.castigo + 0.14, 0, 1, lin);
const rachaDe = (a: number) => ir(a, HIT_NAO, HIT_NAO + 0.4, 0, 1);
const espremeDe = (a: number) => kf(a, [[ESP0, 0], [ESP0 + 0.25, 0.55], [ESP1, 1]], lin);
/** meia-largura da nuvem na hora do aperto (mesma conta do NuvemCastigo) → onde ficam as mãos */
const meiaNuvem = (e: number) => {
  const e1 = eo(c01(e / 0.55)), e2 = eo(c01((e - 0.55) / 0.45));
  return 150 * mix(1, 0.5, e1) * mix(1, 0.3, e2) + 8;
};
/** onda de luz quente (raio, K) */
const ondaR = (a: number) => ir(a, M.ta - 0.02, M.biblia + 0.25, 0, 1500, Easing.out(Easing.quad));
const ONDA_C: Pt = [540, 600];
/** Bíblia na mesa (K) — por cima do envelope do exame */
const BIB: Pt = [868, 1140], BIB_S = 0.7;
const kBiblia = (a: number) => pk(a, M.escrito - 0.04, 0.4);
/** papel em que ele escreve (K) e o texto */
const PAPEL: Pt = [512, 1176];
const TXT = ["O QUE", "EU FIZ?"];
const ESC0 = M.pensou + 0.25, ESC1 = M.coisa - 0.05; // escrevendo as letras
/** ombro do Carneiro onde Jesus põe a mão (e onde fica a luzinha) */
const OMBRO: Pt = [420, 1030];
/** cesta de lixo (K, base no chão, na frente da mesa) */
const CESTA: Pt = [112, 1552], CESTA_S = 0.85;
const BOCA_CESTA: Pt = [CESTA[0], CESTA[1] - 170 * CESTA_S + 14];
const POUSA_BOLA = HIT_ESQ + 0.62;

// ================================================================== JESUS (coordenadas K)
const JS = 1.55;
const Y_SQ = 905; // pés de Jesus enquanto espreme a nuvem (rosto logo acima dela)
const JX2 = 220, JY2 = 1195; // ao lado do Carneiro, mão no ombro
const T_LADO0 = M.escrito + 0.15, T_LADO1 = M.biblia + 0.05, T_SOBE = M.biblia + 0.3;
type EstJ = { x: number; y: number; op: number; maoE: Pt; maoD: Pt; expr: "sorri" | "calmo" | "firme"; lado: number; pega: number; sobe: number };
const jesusDe = (a: number): EstJ | null => {
  const aL = congela(a, [HIT_NAO], 3);
  if (aL < M.nao - 0.02) return null;
  const desc = ir(aL, M.nao - 0.02, M.nao + 0.3, 0, 1, Easing.out(Easing.cubic));
  const lado = ir(a, T_LADO0, T_LADO1, 0, 1, suave);
  const sobe = ir(a, T_SOBE, T_SOBE + 0.5, 0, 1, entra);
  if (sobe >= 1) return null;
  const x = mix(540, JX2, lado);
  const y = mix(mix(-480, Y_SQ, desc), JY2, lado) - 1250 * sobe + 6 * Math.sin(a * 2.4);
  // mãos: braços abertos → pegam a nuvem → apertam → abrem de novo
  const pega = ir(aL, M.nao + 0.3, M.nao + 0.42, 0, 1, sai);
  const solta = ir(a, ESP1 + 0.02, ESP1 + 0.2, 0, 1, sai);
  const hw = meiaNuvem(espremeDe(a));
  const yN = (COZ.nuvem[1] - y) / JS;
  const aberto = (l: number): Pt => [l * 122, -252];
  const segura = (l: number): Pt => [(l * hw) / JS, yN];
  const festa = (l: number): Pt => [l * 112, -268];
  const mao = (l: number): Pt => mixP(mixP(aberto(l), segura(l), pega * (1 - solta)), festa(l), solta);
  let maoE = mao(-1), maoD = mao(1);
  // vai pro lado: a direita no ombro do Carneiro (com 2 tapinhas), a esquerda relaxa
  const alvo: Pt = [(OMBRO[0] - x) / JS, (OMBRO[1] - y + 10 * Math.abs(Math.sin((a - T_LADO1) * 14)) * ir(a, T_LADO1, T_LADO1 + 0.05, 0, 1) * (1 - ir(a, T_SOBE - 0.05, T_SOBE, 0, 1))) / JS];
  const larga = ir(a, T_SOBE, T_SOBE + 0.16, 0, 1, sai);
  maoD = mixP(maoD, mixP(alvo, [96, -250], larga), lado);
  maoE = mixP(maoE, mixP([-72, -150], [-104, -250], larga), lado);
  return { x, y, op: 1 - 0.9 * sobe, maoE, maoD, expr: a > ESP1 ? "sorri" : "calmo", lado, pega: pega * (1 - solta), sobe };
};
/** a figura de Jesus (pés em x,y, K). glow=false para a sobreposição recortada (mãos por cima da nuvem/do Carneiro). */
const JesusFig: React.FC<{ a: number; e: EstJ; id: string; glow?: boolean }> = ({ a, e, id, glow = true }) => (
  <g transform={`translate(${f1(e.x)} ${f1(e.y)}) scale(${JS})`} opacity={e.op}>
    {glow && <Glow id={`${id}g`} cx={0} cy={-210} rx={300} ry={330} cor="#ffe39a" op={0.85} miolo={0.35} />}
    {glow && <g transform="translate(0 -300)"><LuzDeus a={a} k={1} r={140} /></g>}
    <g filter="url(#t2)">
      <Pessoa2 id={id} {...JESUS2} expr={e.expr} maoE={e.maoE} maoD={e.maoD} piscar={pisca(a, 3)} />
    </g>
  </g>
);
/** recorte das mãos (e do braço direito no ombro) para desenhar Jesus de novo por cima */
const recorteMaos = (e: EstJ): string => {
  const P = (m: Pt): Pt => [e.x + m[0] * JS, e.y + m[1] * JS];
  const omb = (l: number): Pt => [e.x + l * 46 * JS, e.y - 222 * JS];
  const circ = (p: Pt, r: number) => `M${f1(p[0] - r)} ${f1(p[1])} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
  let d = "";
  if (e.pega > 0.05 && e.lado < 0.5) {
    for (const l of [-1, 1]) {
      const m = P(l < 0 ? e.maoE : e.maoD), o = omb(l);
      d += circ(m, 34) + " " + faixa(mixP(m, o, 0.5), m, 50) + " ";
    }
  }
  if (e.lado > 0.6) {
    const m = P(e.maoD), o = omb(1);
    d += circ(m, 36) + " " + faixa(mixP(o, m, 0.22), m, 56) + " ";
  }
  return d;
};

// ================================================================== peças do gancho
/** rasgo de luz no teto (K): buraco de papel rasgado com luz dentro, facho descendo e caquinhos caindo */
const RasgoTeto: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0.01) return null;
  const cx = 540, cy = 36, rx = 290 * k, ry = 92 * k;
  const n = 34;
  const pts = Array.from({ length: n }, (_, i) => {
    const g = (i / n) * Math.PI * 2, j = i % 2 ? 0.9 + 0.06 * hs(i, 3) : 1 + 0.05 * hs(i, 4);
    return [cx + Math.cos(g) * rx * j, cy + Math.sin(g) * ry * j] as Pt;
  });
  const d = "M" + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L") + " Z";
  const cai = c01((a - HIT_NAO) / 0.9);
  return (
    <g>
      {/* facho de luz descendo até a mesa */}
      <path d={`M${cx - 210 * k} ${cy + 20} L${cx + 210 * k} ${cy + 20} L${cx + 460 * k} 1190 L${cx - 460 * k} 1190 Z`} fill="url(#g7Facho)" opacity={0.55 * c01(k)} style={{ mixBlendMode: "screen" }} />
      <ellipse cx={cx} cy={cy} rx={rx * 1.9 + 60} ry={ry * 2.6 + 40} fill="url(#g7Ouro)" opacity={0.9 * c01(k)} />
      <g transform={`translate(${cx} ${cy}) rotate(${f1(a * 8)})`} opacity={0.4 * c01(k)}>
        {Array.from({ length: 12 }, (_, i) => {
          const comp = 520 + 80 * Math.sin(a * 1.5 + i);
          return <path key={i} transform={`rotate(${f1((360 / 12) * i)})`} d={`M0 -12 L${f1(comp)} -40 L${f1(comp)} 40 L0 12 Z`} fill="#fff1b8" />;
        })}
      </g>
      {/* borda rasgada (papel do teto dobrado pra dentro) */}
      <path d={d} fill="#d8c8a8" stroke={L} strokeWidth={6} strokeLinejoin="round" transform={`translate(${cx} ${cy}) scale(1.12) translate(${-cx} ${-cy})`} />
      <path d={d} fill="url(#g7Rasgo)" stroke="#e0a53a" strokeWidth={5} strokeLinejoin="round" />
      {/* caquinhos do teto caindo */}
      {cai > 0 && cai < 1 && Array.from({ length: 9 }, (_, i) => {
        const x = cx + (hs(i, 1) - 0.5) * 2 * rx, vy = 0.3 + hs(i, 2) * 0.5;
        const t = cai * 0.9;
        const y = cy + 30 + 1400 * vy * t * t + 60 * t;
        return <path key={i} d="M-9 -6 L8 -8 L11 5 L-6 9 Z" fill="#e6dccb" stroke={L} strokeWidth={3} strokeLinejoin="round"
          transform={`translate(${f1(x + (hs(i, 5) - 0.5) * 120 * t)} ${f1(y)}) rotate(${f1(t * 400 * (hs(i, 6) - 0.5))}) scale(${f1(0.7 + hs(i, 7) * 0.8)})`} opacity={1 - c01((cai - 0.7) / 0.3)} />;
      })}
    </g>
  );
};

/** luzinha dourada que Jesus deixa (K) */
const Luzinha: React.FC<{ a: number; x: number; y: number; k: number; flare?: number }> = ({ a, x, y, k, flare = 0 }) => {
  if (k <= 0.01) return null;
  const p = 0.8 + 0.2 * Math.sin(a * 4.2);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(c01(k))})`}>
      <Glow id="g7Lz" rx={(120 + 120 * flare) * p} cor="#ffd27a" op={0.8} />
      <circle r={14 * p + 10 * flare} fill="#fff3c4" />
      <circle r={7 + 4 * flare} fill="#ffffff" />
      <g transform={`rotate(${f1(a * 40)})`} opacity={0.6 + 0.4 * Math.sin(a * 5)}><Cintila r={22 + 18 * flare} /></g>
    </g>
  );
};
/** onde a luzinha está (K) e quanto ela aparece */
const T_LUZ = T_SOBE + 0.04; // nasce na mão de Jesus, no ombro
const FLICK0 = M.esquece - 0.2;
const POUSO_LUZ: Pt = [720, 960];
const MERGULHO0 = M.biblia3 - 0.18, MERGULHO1 = M.biblia3 + 0.04;
const luzinhaDe = (a: number): { p: Pt; k: number; flare: number } | null => {
  if (a < T_LUZ || a > MERGULHO1 + 0.02) return null;
  const nasce = pk(a, T_LUZ, 0.35);
  const bob: Pt = [5 * Math.sin(a * 1.7), 7 * Math.sin(a * 2.3)];
  let p: Pt = [OMBRO[0] + bob[0], OMBRO[1] - 22 + bob[1]];
  if (a >= FLICK0) {
    // arco até a ponta direita do papel → peteleco → sobe e paira perto da Bíblia
    if (a < HIT_ESQ) { const [x, y] = arco(a, FLICK0, HIT_ESQ, [OMBRO[0], OMBRO[1] - 22], [PAPEL[0] + 120, PAPEL[1] - 18], 150, Easing.in(Easing.quad)); p = [x, y]; }
    else if (a < MERGULHO0) { const v = ir(a, HIT_ESQ + 0.05, HIT_ESQ + 0.6, 0, 1, suave); p = mixP([PAPEL[0] + 120, PAPEL[1] - 18], [POUSO_LUZ[0] + bob[0], POUSO_LUZ[1] + bob[1]], v); }
    else { const [x, y] = arco(a, MERGULHO0, MERGULHO1, POUSO_LUZ, [BIB[0], BIB[1] - 20], 80, Easing.in(Easing.quad)); p = [x, y]; }
  }
  const flare = Math.max(bump(a, HIT_ESQ, 0.04, 0.25), bump(a, T_LUZ + 0.05, 0.05, 0.3));
  return { p, k: nasce * (a > MERGULHO1 - 0.04 ? 1 - c01((a - (MERGULHO1 - 0.04)) / 0.06) : 1), flare };
};

/** o papel em que ele escreve (K, centro na origem), deitado na mesa; n = letras visíveis */
const PapelEscrito: React.FC<{ n: number; k?: number }> = ({ n, k = 1 }) => {
  if (k <= 0.01) return null;
  let resto = n;
  return (
    <g transform={`rotate(-3) scale(${(1.12 * k).toFixed(3)} ${(0.72 * k).toFixed(3)})`}>
      <path d="M-132 -82 L128 -88 L134 84 L-128 88 Z" fill={L} opacity={0.15} transform="translate(6 8)" />
      <path d="M-132 -82 L128 -88 L134 84 L-128 88 Z" fill="#fbf6ea" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {[-30, 34].map((y) => <path key={y} d={`M-110 ${y + 14} L112 ${y + 10}`} stroke="#9fb4d9" strokeWidth={3} />)}
      {TXT.map((linha, i) => {
        const vis = linha.slice(0, Math.max(0, Math.min(linha.length, resto)));
        resto -= linha.length;
        return <text key={i} x={-100 + i * 6} y={-24 + i * 64} fontFamily={FONTE.mao} fontSize={66} fill="#33304a" letterSpacing={2}>{vis}</text>;
      })}
    </g>
  );
};
const letrasDe = (a: number) => Math.floor(ir(a, ESC0, ESC1, 0, TXT.join("").length + 0.99, lin));

// ------------------------------------------------------------------ balão de pensamento com 3 ícones de erro
const PratoQuebrado: React.FC = () => {
  const z = "L-8 -30 L6 -8 L-6 16 L4 58";
  return (
    <g strokeLinejoin="round">
      <ellipse cx={4} cy={6} rx={60} ry={58} fill={L} opacity={0.15} />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 9} ${l * 3}) rotate(${l * 7})`}>
          <path d={`M0 -58 ${z} A58 58 0 0 ${l < 0 ? 1 : 0} 0 -58 Z`} fill="#fffaf0" stroke={L} strokeWidth={5} />
          <path d={l < 0 ? "M-2 -38 A38 38 0 0 0 -3 38" : "M2 -38 A38 38 0 0 1 3 38"} fill="none" stroke="#6f97c4" strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      <path d="M-30 -70 l-8 -12 M0 -76 l0 -14 M30 -70 l8 -12" stroke={L} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
const RelogioAtrasado: React.FC<{ a: number }> = ({ a }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((l) => <circle key={l} cx={l * 30} cy={-46} r={16} fill="#d8574b" stroke={L} strokeWidth={5} />)}
    <path d="M-30 46 L-40 62 M30 46 L40 62" stroke={L} strokeWidth={8} />
    <circle r={50} fill="#d8574b" stroke={L} strokeWidth={5} />
    <circle r={38} fill="#fffaf0" stroke={L} strokeWidth={4} />
    <path d={`M0 0 L0 -26`} stroke={L} strokeWidth={6} />
    <path d={`M0 0 L${f1(22 * Math.cos(a * 9))} ${f1(22 * Math.sin(a * 9))}`} stroke={VERM} strokeWidth={5} />
    <circle r={5} fill={L} />
    <g transform="translate(72 -8)"><path d="M0 -34 L0 2" stroke={VERM} strokeWidth={12} /><circle cx={0} cy={20} r={7} fill={VERM} /></g>
  </g>
);
const IgrejaX: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-40 54 L-40 -4 L0 -40 L40 -4 L40 54 Z" fill="#fbe9c8" stroke={L} strokeWidth={5} />
    <path d="M-48 0 L0 -46 L48 0" fill="none" stroke="#b9614a" strokeWidth={10} />
    <path d="M0 -40 L0 -76 M-12 -64 L12 -64" stroke={L} strokeWidth={6} />
    <path d="M-12 54 L-12 22 Q0 10 12 22 L12 54" fill="#8a5631" stroke={L} strokeWidth={4} />
    <g stroke={L} strokeWidth={22}><path d="M-56 -60 L56 60 M56 -60 L-56 60" /></g>
    <g stroke={VERM} strokeWidth={13}><path d="M-56 -60 L56 60 M56 -60 L-56 60" /></g>
  </g>
);
/** balão (K) */
const BALAO: Pt = [862, 738];
const T_ICONE = [M.eu - 0.04, M.feito - 0.04, M.coisa - 0.04];
const SLOT_IC = [-92, 0, 92];
const BalaoPensa: React.FC<{ a: number }> = ({ a }) => {
  const t0 = M.pensou - 0.05;
  if (a < t0) return null;
  const k = pk(a, t0 + 0.18, 0.4);
  const estoura = ir(a, HIT_ESQ, HIT_ESQ + 0.16, 0, 1, lin);
  if (estoura >= 1) return null;
  const tremeIc = ir(a, M.isso - 0.1, M.isso + 0.1, 0, 1) * (1 - estoura);
  const bolinhas: [number, number, number][] = [[742, 828, 11], [764, 806, 15], [792, 782, 19]];
  const cs: [number, number, number][] = [[-96, 10, 66], [-40, -34, 74], [40, -40, 76], [104, 0, 66], [50, 46, 66], [-40, 48, 62]];
  const s = (1 + 0.25 * estoura) * (1 + 0.015 * Math.sin(a * 3));
  return (
    <g opacity={1 - estoura}>
      {bolinhas.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * pk(a, t0 + i * 0.06, 0.3)} fill="#fffaf0" stroke={L} strokeWidth={4.5} />)}
      {k > 0.01 && (
        <g transform={`translate(${BALAO[0]} ${BALAO[1]}) scale(${f1(k * s)})`} filter="url(#t2)">
          <Massa id="g7bl" cs={cs} fill="#fffaf0" sw={5} />
          {T_ICONE.map((t, i) => {
            if (a < t) return null;
            const kk = pk(a, t, 0.35);
            const vai = ir(a, t + 0.42, t + 0.72, 0, 1, suave);
            const sc = mix(1.05, 0.62, vai) * kk;
            const x = mix(0, SLOT_IC[i], vai) + tremeIc * 4 * Math.sin(a * 40 + i * 2);
            const rot = tremeIc * 8 * Math.sin(a * 31 + i);
            return (
              <g key={i} transform={`translate(${f1(x)} ${f1(mix(-4, 4, vai))}) rotate(${f1(rot)}) scale(${f1(sc)})`}>
                {i === 0 ? <PratoQuebrado /> : i === 1 ? <RelogioAtrasado a={a} /> : <IgrejaX />}
              </g>
            );
          })}
        </g>
      )}
      {estoura > 0 && Array.from({ length: 8 }, (_, i) => {
        const g = (i / 8) * Math.PI * 2, d = 120 + 140 * estoura;
        return <circle key={i} cx={BALAO[0] + Math.cos(g) * d} cy={BALAO[1] + Math.sin(g) * d * 0.7} r={14 * (1 - estoura) + 4} fill="#fffaf0" stroke={L} strokeWidth={3.4} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ CARTAS 1·2·3 (mesmo desenho das cartas do curto 06; o verso da 3 = balão de fala com auréola)
const CW = 560, CH = 760;
/** balão de fala com auréola (desenho no verso da carta, unidades da carta). fala 0..1 = bolinhas pulando; brilho = auréola acesa */
const BalaoJesus: React.FC<{ a: number; fala?: number; brilho?: number; id: string }> = ({ a, fala = 0, brilho = 0, id }) => {
  const balao = "M-200 -150 C-200 -206 -150 -222 -60 -222 L60 -222 C150 -222 200 -206 200 -150 L200 20 C200 76 150 92 60 92 L-30 92 L-120 176 L-100 90 C-170 82 -200 60 -200 20 Z";
  return (
    <g>
      <Glow id={`${id}gl`} cx={0} cy={-280} rx={260} ry={150} cor="#ffd77a" op={0.55 + 0.4 * brilho} />
      <g transform={`translate(0 -282) scale(${f1(1 + 0.12 * brilho)})`}>
        <ellipse rx={130} ry={40} fill="none" stroke={L} strokeWidth={30} />
        <ellipse rx={130} ry={40} fill="none" stroke="#f2c14e" strokeWidth={18} />
        <ellipse rx={130} ry={40} fill="none" stroke="#fff6d6" strokeWidth={5} transform="translate(-4 -6)" opacity={0.8} />
        {[[-150, -30], [150, -40], [0, -80]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a * 60 + i * 40)})`} opacity={0.5 + 0.5 * Math.abs(Math.sin(a * 3 + i))}><Cintila r={26 + 14 * brilho} /></g>
        ))}
      </g>
      <path d={balao} fill={L} opacity={0.18} transform="translate(12 16)" />
      <path d={balao} fill="#ffffff" stroke={L} strokeWidth={14} strokeLinejoin="round" />
      {[-90, 0, 90].map((x, i) => {
        const pul = fala > 0 ? Math.max(0, Math.sin(a * 16 - i * 1.1)) * fala : 0;
        return <circle key={i} cx={x} cy={-64 - 28 * pul} r={30} fill={VERM} stroke={L} strokeWidth={6} />;
      })}
    </g>
  );
};
/** carta (centro na origem), largura `larg` px. verso 0..1 = virada (escala X passa por 0) */
const Carta: React.FC<{ n: number; larg: number; verso?: number; a?: number; fala?: number; brilho?: number; id: string }> = ({ n, larg, verso = 0, a = 0, fala = 0, brilho = 0, id }) => {
  const sc = larg / CW;
  const c = Math.cos(Math.PI * c01(verso));
  const sw = Math.max(9, 3.4 / sc), sw2 = Math.max(6, 2.2 / sc);
  return (
    <g transform={`scale(${(sc * Math.max(0.02, Math.abs(c))).toFixed(4)} ${sc.toFixed(4)})`}>
      {brilho > 0 && <Glow id={`${id}gb`} rx={560} ry={640} cor="#ffd77a" op={0.8 * brilho} />}
      <rect x={-CW / 2} y={-CH / 2} width={CW} height={CH} rx={36} fill={L} opacity={0.3} transform="translate(14 20)" />
      <rect x={-CW / 2} y={-CH / 2} width={CW} height={CH} rx={36} fill={c > 0 ? "#fbf3df" : "#fff7e4"} stroke={L} strokeWidth={sw} />
      <rect x={-CW / 2 + 26} y={-CH / 2 + 26} width={CW - 52} height={CH - 52} rx={22} fill="none" stroke="#d9a63a" strokeWidth={sw2} />
      {c > 0 ? (
        <g>
          <text y={150} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={440} fill={L}>{n}</text>
          <text x={-CW / 2 + 70} y={-CH / 2 + 110} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={72} fill={VERM}>{n}</text>
          <text x={CW / 2 - 70} y={CH / 2 - 50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={72} fill={VERM}>{n}</text>
        </g>
      ) : (
        <g>
          <g transform="translate(0 40) scale(0.98)"><BalaoJesus a={a} fala={fala} brilho={brilho} id={`${id}bj`} /></g>
          <text y={CH / 2 - 60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={VERM}>{n}</text>
        </g>
      )}
    </g>
  );
};
/** leque das cartas em cima da mesa (K) */
const CARTAS: { x: number; y: number; rot: number }[] = [{ x: 300, y: 1112, rot: -13 }, { x: 470, y: 1098, rot: -3 }, { x: 640, y: 1110, rot: 9 }];
const CL = 182;
const T_SAI = [M.mostra - 0.02, M.isso3 - 0.02, M.tres - 0.04];
const VOO_C = 0.5;
const FLIP3 = M.terceira - 0.06;
const cartaPos = (a: number, i: number) => {
  const C = CARTAS[i], t = T_SAI[i];
  const v = ir(a, t, t + VOO_C, 0, 1, lin);
  const [x, y] = arco(a, t, t + VOO_C, [BIB[0], BIB[1] - 30], [C.x, C.y], 300, Easing.out(Easing.quad));
  const [sx, sy] = amassa(a, [t + VOO_C], 0.14, 0.35);
  const parado = i === 2 && a > FLIP3 - 0.3;
  const giro = mix(-200 + 60 * i, 0, Easing.out(Easing.quad)(v));
  const rot = parado ? C.rot * (1 - ir(a, FLIP3 - 0.3, FLIP3, 0, 1)) : C.rot + giro + (v >= 1 ? 1.5 * Math.sin(a * 1.5 + i) : 0);
  return { x, y: y + (v >= 1 && !parado ? 3 * Math.sin(a * 1.8 + i) : 0), rot, sx, sy, s: mix(0.18, 1, sai(v)), v };
};

// ------------------------------------------------------------------ RASTREADOR 1·2·3 (mesmo desenho/posição do curto 06: cartão creme y 280–382)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
/** k = entrada do cartão; tem3 = instante em que o slot 3 aparece (apagado) */
const Rastreador: React.FC<{ a: number; k?: number; tem3?: number }> = ({ a, k = 1, tem3 = -99 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(195 330) rotate(-2) scale(${f1(k)}) translate(-195 -330)`} filter="url(#tintaFixa)">
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={L} opacity={0.22} transform="translate(6 9)" />
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={L} />)}
      {SLOT_X.map((x, i) => {
        const k3 = i === 2 ? pk(a, tem3, 0.35) : 1;
        if (k3 <= 0.01) return null;
        return (
          <g key={i} transform={`translate(${x} ${SLOT_Y}) scale(${f1(k3)})`}>
            <circle r={30} fill="#e6d7b8" stroke={L} strokeWidth={4.5} />
            <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill="#a8977a">{i + 1}</text>
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ letreiro de papel (linhas de partes coloridas; ks = entrada de cada linha; ps = pulso de cada linha)
type Parte = { t: string; cor?: string };
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; ps?: number[]; rot?: number; sq?: [number, number] }> = ({ x = 540, y, linhas, tam, ks, ps = [], rot = -2, sq = [1, 1] }) => {
  const k0 = ks[0] ?? 0;
  if (k0 <= 0.001) return null;
  const largs = linhas.map((l, i) => l.reduce((s, p) => s + p.t.length, 0) * tam * 0.5 * (i === 0 ? 1 : c01((ks[i] ?? 0) * 1.5)));
  const nVis = 1 + linhas.slice(1).reduce((s, _, i) => s + c01((ks[i + 1] ?? 0) * 1.5), 0);
  const wd = Math.max(...largs) + tam * 0.9, lh = tam * 1.08, h = lh * nVis + tam * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k0 * sq[0])} ${f1(k0 * sq[1])})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={TINTA} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
      {linhas.map((l, i) => {
        const k = (ks[i] ?? 0) * (1 + (ps[i] ?? 0));
        if (k <= 0.001) return null;
        const yb = -h / 2 + tam * 0.25 + lh * i + lh * 0.5;
        return (
          <g key={i} transform={`translate(0 ${f1(yb)}) scale(${(k).toFixed(3)})`}>
            <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== A CENA (uma só, contínua no tempo; os planos mudam câmera e HUD)
const NAMESA_BASE = (a: number, luz: number) => (
  <g>
    <g transform={`translate(${COZ.naMesa.conta[0]} ${COZ.naMesa.conta[1] - 30}) scale(0.62)`}><ContaPapel carimbo="VENCIDA" k={1} a={a} rot={-8} id="g7ct" /></g>
    <g transform={`translate(${BIB[0] + 10} ${BIB[1] + 6}) scale(0.6)`}><ExameEnvelope rot={6} /></g>
    <g transform={`translate(${COZ.naMesa.caneca[0] + 72} ${COZ.naMesa.caneca[1]}) scale(0.8)`}><CanecaCozinha a={a} quente={c01(luz * 1.5)} /></g>
  </g>
);

/** estados do Carneiro ao longo do gancho */
const carneiroDe = (a: number): Partial<CarneiroNaMesaProps> => {
  const levanta = ir(a, M.ta + 0.06, M.escrito + 0.25, 0, 1, sai);
  const abaixa = ir(a, M.pensou - 0.2, M.pensou + 0.15, 0, 1);
  const escreve = ir(a, M.pensou - 0.05, ESC0, 0, 1, suave) * (1 - ir(a, HIT_ESQ, HIT_ESQ + 0.2, 0, 1));
  const alivio = ir(a, HIT_ESQ + 0.4, HIT_ESQ + 0.8, 0, 0.45);
  const cartas = ir(a, M.biblia3 - 0.2, M.mostra + 0.1, 0, 1);
  const olhaCima = mix(0.55 * levanta * (1 - abaixa), 0.22, cartas) * (1 - ir(a, P7 - 0.1, P7 + 0.2, 0, 1));
  let expr: CarneiroNaMesaProps["expr"] = "triste";
  if (a >= M.ta + 0.06 && a < M.pensou - 0.2) expr = "surpresa";
  else if (a >= HIT_ESQ && a < HIT_ESQ + 0.45) expr = "surpresa";
  else if (a >= HIT_ESQ + 0.45 && a < M.mostra - 0.1) expr = "doce";
  else if (a >= M.mostra - 0.1 && a < M.terceira + 0.3) expr = "surpresa";
  else if (a >= M.terceira + 0.3) expr = "feliz";
  // olhar: pra Jesus (cima-esquerda), pro papel, pra cesta, pras cartas
  let olhar: Pt | undefined;
  if (a >= T_LADO0 && a < T_SOBE + 0.3) olhar = [-5, -4];
  else if (a >= T_SOBE + 0.3 && a < M.pensou - 0.2) olhar = [-2, -6];
  else if (a >= HIT_ESQ && a < HIT_ESQ + 0.7) olhar = [-6, 4];
  else if (a >= M.mostra - 0.1 && a < P7) { const i = a < T_SAI[1] + 0.3 ? 0 : a < T_SAI[2] + 0.3 ? 1 : 2; olhar = [[-6, 3], [-1, 4], [4, 4]][i] as Pt; }
  else if (a >= P7) olhar = [3, 5];
  // mão do lápis seguindo as letras
  let maoD: Pt | undefined;
  if (escreve > 0.98 && a < HIT_ESQ) {
    const nTot = TXT.join("").length, pos = c01((a - ESC0) / (ESC1 - ESC0)) * nTot;
    const linha = pos < TXT[0].length ? 0 : 1;
    const fr = linha === 0 ? pos / TXT[0].length : (pos - TXT[0].length) / TXT[1].length;
    const alvo: Pt = [-54 + (linha ? 104 : 76) * c01(fr) + Math.sin(a * 13) * 3, -66 + 10 * linha + Math.cos(a * 17) * 2];
    const pad: Pt = [24 + Math.sin(a * 13) * 4, -62 + Math.cos(a * 17) * 2];
    maoD = mixP(pad, alvo, ir(a, ESC0, ESC0 + 0.15, 0, 1) * (1 - ir(a, ESC1, ESC1 + 0.3, 0, 1)));
  }
  // a mão esquerda segura o canto do papel (longe das letras)
  const maoE: Pt | undefined = escreve > 0.02 && a < HIT_ESQ + 0.2 ? mixP([-46, -60], [-86, -56], escreve) : undefined;
  return { cabecaNasMaos: 1 - levanta, olhaCima, escreve, alivio, expr, olhar, maoD, maoE };
};

const cenaGancho = (a: number) => {
  const luz = luzDe(a);
  const e = jesusDe(a);
  const aL = congela(a, [HIT_NAO], 3);
  const kR = ir(aL, M.nao - 0.05, M.nao + 0.12, 0, 1, Easing.out(Easing.back(1.6))) * (1 - ir(a, T_SOBE + 0.1, T_SOBE + 0.45, 0, 1));
  // nuvem
  const esp = espremeDe(a);
  const nuvemViva = esp < 1;
  const raio = Math.max(bump(a, M.castigo + 0.05, 0.04, 0.5), 0.6 * bump(a, M.deus + 0.12, 0.04, 0.4));
  // onda de luz
  const R = ondaR(a);
  const kOnda = a >= M.ta - 0.02 && R < 1490 ? 1 - R / 1500 : 0;
  // poça seca com a luz; papel aparece no plano médio
  const poca = 1 - ir(a, M.ta, M.biblia, 0, 1);
  const verPapel = a >= P3;
  const kPapel = 1 - ir(a, HIT_ESQ, HIT_ESQ + 0.1, 0, 1, lin);
  // Bíblia
  const kB = kBiblia(a);
  const flareB = Math.max(bump(a, M.biblia + 0.05, 0.08, 0.5), bump(a, MERGULHO1, 0.04, 0.6), 0.5 * ir(a, M.mostra - 0.1, M.mostra + 0.1, 0, 1) * (1 - ir(a, M.vezes, M.vezes + 0.4, 0, 1)));
  const luzB = 0.3 + 0.7 * flareB;
  const lz = luzinhaDe(a);
  // bola de papel
  const bolaT0 = HIT_ESQ + 0.08;
  const bola = a >= HIT_ESQ + 0.02 && a < POUSA_BOLA ? (() => {
    const [x, y] = arco(a, bolaT0, POUSA_BOLA, [PAPEL[0] + 10, PAPEL[1] - 30], BOCA_CESTA, 260, lin);
    const s = ir(a, HIT_ESQ + 0.02, HIT_ESQ + 0.12, 0.3, 1, sai);
    return { x: a < bolaT0 ? PAPEL[0] + 10 : x, y: a < bolaT0 ? PAPEL[1] - 30 : y, s, rot: (a - bolaT0) * 720 };
  })() : null;
  const naCesta = a >= POUSA_BOLA;
  const balancaCesta = balanco(a, [POUSA_BOLA], 1, 3, 4);
  const verCesta = a >= P3;
  const car = carneiroDe(a);
  const cartasVis = a >= T_SAI[0];
  const verso3 = ir(a, FLIP3, FLIP3 + 0.32, 0, 1, Easing.inOut(Easing.quad));
  const fala3 = ir(a, M.saiu - 0.05, M.saiu + 0.1, 0, 1) * (1 - ir(a, M.jesus + 0.3, M.jesus + 0.5, 0, 1));
  const brilho3 = Math.max(bump(a, M.jesus + 0.05, 0.1, 0.6), 0.25 * ir(a, FLIP3 + 0.3, FLIP3 + 0.6, 0, 1));
  const clipM = e ? recorteMaos(e) : "";
  // flash dourado do HIT
  const fl = a >= M.nao && a < M.nao + 0.15 ? 1 - (a - M.nao) / 0.15 : 0;
  return (
    <>
      <DefsG />
      {/* faixa de cima (0..DY_COZ) = parede/teto da cozinha */}
      <rect x={-300} y={-300} width={1680} height={300 + DY_COZ + 20} fill={tinge("#e6dccb", luz)} />
      <g transform={`translate(0 ${DY_COZ})`}>
        <CozinhaMadrugada a={a} luz={luz} parte="fundo" id="g7cz" />
        <RasgoTeto a={a} k={kR} />
        {e && <JesusFig a={a} e={e} id="g7J" />}
        <CarneiroNaMesa id="g7car" a={a} luz={luz} {...car}
          naMesa={<g>
            {NAMESA_BASE(a, luz)}
            {verPapel && <g transform={`translate(${PAPEL[0]} ${PAPEL[1]})`}><PapelEscrito n={letrasDe(a)} k={kPapel} /></g>}
          </g>}
          sobreMesa={<g>
            {poca > 0.01 && <g transform="translate(566 1184)"><PocaChuva k={poca} a={a} /></g>}
            {kB > 0.01 && (
              <g transform={`translate(${BIB[0]} ${BIB[1]}) scale(${f1(BIB_S * kB)})`} filter="url(#t2)">
                <Glow id="g7bbg" cx={0} cy={-40} rx={300} ry={220} cor="#ffd98a" op={0.35 + 0.4 * flareB} />
                <BibliaDourada luz={luzB} a={a} />
              </g>
            )}
          </g>} />
        {verCesta && (
          <NaCozinha id="g7cs" luz={luz} forca={0.5}>
            <g transform={`translate(${CESTA[0]} ${CESTA[1]})`}>
              <CestaLixo s={CESTA_S} balanca={balancaCesta}
                dentro={naCesta ? <g transform={`translate(${f1(8 + 4 * balancaCesta)} -176)`}><BolaPapel r={40} rot={30} seed={5} /></g> : undefined} />
            </g>
          </NaCozinha>
        )}
        <CozinhaMadrugada a={a} luz={luz} parte="luz" id="g7cz" />
        {/* a nuvem de castigo (chove só nele) */}
        {nuvemViva && (
          <g transform={`translate(${COZ.nuvem[0]} ${COZ.nuvem[1]})`}>
            <NuvemCastigo a={a} queda={COZ.quedaNuvem} carimbo={carimboDe(a)} racha={rachaDe(a)} espreme={esp} raio={raio} id="g7nv"
              rosto={a < M.nao ? "bravo" : "triste"} chuva={1 - ir(a, M.nao + 0.2, ESP0, 0, 0.4)} />
          </g>
        )}
        {/* cintilas onde a nuvem sumiu */}
        {a > ESP1 - 0.1 && a < ESP1 + 0.6 && Array.from({ length: 7 }, (_, i) => {
          const t = c01((a - (ESP1 - 0.1)) / 0.7), g = (i / 7) * Math.PI * 2 + 0.3;
          return <g key={i} transform={`translate(${f1(COZ.nuvem[0] + Math.cos(g) * (30 + 170 * t))} ${f1(COZ.nuvem[1] + Math.sin(g) * (20 + 110 * t))}) rotate(${f1(a * 200)})`} opacity={1 - t}><Cintila r={18} /></g>;
        })}
        {/* mãos de Jesus por cima da nuvem / do Carneiro */}
        {e && clipM && (
          <g>
            <clipPath id="g7JclM"><path d={clipM} /></clipPath>
            <g clipPath="url(#g7JclM)"><JesusFig a={a} e={e} id="g7Jo" glow={false} /></g>
          </g>
        )}
        {/* bola de papel voando */}
        {bola && <g transform={`translate(${f1(bola.x)} ${f1(bola.y)})`}><BolaPapel r={40} rot={bola.rot} s={bola.s} seed={5} /></g>}
        {bola && a < bolaT0 + 0.15 && (
          <g transform={`translate(${PAPEL[0]} ${PAPEL[1] - 20})`} stroke={L} strokeWidth={5} strokeLinecap="round" opacity={1 - c01((a - HIT_ESQ) / 0.2)}>
            {[0, 1, 2, 3, 4, 5].map((i) => { const g = (i / 6) * Math.PI * 2; return <path key={i} d={`M${f1(Math.cos(g) * 60)} ${f1(Math.sin(g) * 40)} L${f1(Math.cos(g) * 100)} ${f1(Math.sin(g) * 66)}`} />; })}
          </g>
        )}
        <BalaoPensa a={a} />
        {/* cartas 1·2·3 saindo da Bíblia e caindo em leque */}
        {cartasVis && CARTAS.map((_, i) => {
          if (a < T_SAI[i]) return null;
          if (i === 2 && a >= VOA3) return null;
          const p = cartaPos(a, i);
          return (
            <g key={i} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.rot)}) scale(${(p.s * p.sx).toFixed(3)} ${(p.s * p.sy).toFixed(3)})`} filter="url(#t2)">
              <Carta n={i + 1} larg={CL} verso={i === 2 ? verso3 : 0} a={a} fala={i === 2 ? fala3 : 0} brilho={i === 2 ? brilho3 : 0} id={`g7c${i}`} />
            </g>
          );
        })}
        {/* rastro de cintila das cartas saindo */}
        {cartasVis && T_SAI.map((t, i) => (a > t && a < t + VOO_C + 0.2 ? (
          <g key={i}>{[0.06, 0.12, 0.18].map((d, j) => {
            const p = cartaPos(Math.max(t, a - d), i);
            return <g key={j} transform={`translate(${f1(p.x)} ${f1(p.y)})`} opacity={(1 - j * 0.3) * (1 - c01((a - t - VOO_C) / 0.2))}><Cintila r={16 - j * 3} /></g>;
          })}</g>
        ) : null))}
        {lz && <Luzinha a={a} x={lz.p[0]} y={lz.p[1]} k={lz.k} flare={lz.flare} />}
        {/* onda de luz quente varrendo a cozinha */}
        {kOnda > 0 && (
          <g style={{ mixBlendMode: "screen" }}>
            <circle cx={ONDA_C[0]} cy={ONDA_C[1]} r={R} fill="none" stroke="#ffd98a" strokeWidth={180} opacity={0.3 * kOnda} />
            <circle cx={ONDA_C[0]} cy={ONDA_C[1]} r={R} fill="none" stroke="#fff3c4" strokeWidth={26 * kOnda + 6} opacity={0.9 * kOnda} />
            {Array.from({ length: 14 }, (_, i) => {
              const g = (i / 14) * Math.PI * 2 + 0.2;
              return <g key={i} transform={`translate(${f1(ONDA_C[0] + Math.cos(g) * R)} ${f1(ONDA_C[1] + Math.sin(g) * R)}) rotate(${f1(a * 90 + i * 20)})`} opacity={kOnda}><Cintila r={20 + 8 * Math.sin(a * 6 + i)} /></g>;
            })}
          </g>
        )}
      </g>
      {fl > 0 && <rect x={-300} y={-300} width={1680} height={2520} fill="#fff6d6" opacity={0.75 * fl} />}
    </>
  );
};

// ================================================================== câmeras
const camG1 = (a: number): Cam => [ir(a, P1, P2, 1.0, 1.06, lin), 540, ir(a, P1, P2, 960, 948, lin)];
const camG2 = (a: number): Cam => {
  const [tx, ty] = tremor(a, [HIT_NAO], 22, 0.45);
  const z = ir(a, M.nao - 0.02, M.nao + 0.4, 1.06, 1.05, sai) + 0.04 * bump(a, HIT_NAO, 0.02, 0.3) - ir(a, M.nao + 0.4, P3, 0, 0.02, lin);
  return [z, 540 + tx, ir(a, P2, P3, 948, 960, lin) + ty];
};
const camG3 = (a: number): Cam => [ir(a, P3, P4, 1.12, 1.18, lin), ir(a, P3, P4, 640, 630, lin), ir(a, P3, P4, 1075, 1088, lin)];
const camG4 = (a: number): Cam => [ir(a, P4, P5, 1.18, 1.25, lin), ir(a, P4, P5, 630, 618, lin), ir(a, P4, P5, 1088, 1108, lin)];
const camG5 = (a: number): Cam => {
  const [tx, ty] = tremor(a, [HIT_ESQ], 20, 0.45);
  return [ir(a, P5, P6, 1.05, 1.07, lin) + 0.05 * bump(a, HIT_ESQ, 0.02, 0.3), 540 + tx, 995 + ty];
};
const camG6 = (a: number): Cam => [ir(a, P6, P7, 1.06, 1.11, lin), ir(a, P6, P7, 560, 570, lin), ir(a, P6, P7, 1000, 1015, lin)];
const C3S = kS([CARTAS[2].x, CARTAS[2].y]);
const camG7 = (a: number): Cam => {
  const p = ir(a, P7, VOA3, 0, 1, lin);
  const close: Cam = [mix(1.82, 1.92, p), mix(C3S[0], C3S[0] - 6, p), 1128];
  if (a < VOA3) return close;
  const ab = ir(a, VOA3 + 0.05, FIM, 0, 1, suave);
  const c0 = camG7(VOA3 - 0.001);
  return [mix(c0[0], 1.3, ab), mix(c0[1], 580, ab), mix(c0[2], 1090, ab)];
};

// ================================================================== HUDs
const LetreiroGancho: React.FC<{ a: number }> = ({ a }) => {
  const k = ir(a, M.nao - 0.16, M.nao - 0.05, 1, 0);
  return (
    <Letreiro y={372} tam={82} rot={-1.5 + 0.5 * Math.sin(a * 2)} ks={[k, k]} ps={[0, 0.08 * bump(a, M.castigo + 0.06, 0.05, 0.35)]}
      linhas={[[{ t: "TUA DOR É" }], [{ t: "CASTIGO", cor: VERM }, { t: " DE DEUS?" }]]} />
  );
};
const LetreiroNao: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, M.nao - 0.05, 0.3) * ir(a, M.biblia + 0.18, M.biblia + 0.3, 1, 0);
  return <Letreiro y={384} tam={140} rot={-3} ks={[k]} ps={[0.1 * bump(a, HIT_NAO + 0.1, 0.05, 0.3)]} linhas={[[{ t: "NÃO.", cor: VERM }]]} />;
};
/** etiqueta JO 9:3 debaixo da Bíblia (segue a câmera do plano) */
const EtiqJo: React.FC<{ a: number; cam: Cam; ate?: number }> = ({ a, cam, ate = 99 }) => {
  if (a < M.biblia - 0.04) return null;
  const [x, y] = tela(cam, kS([BIB[0] - 10, BIB[1] + 118]));
  const op = 1 - ir(a, ate - 0.15, ate, 0, 1);
  if (op <= 0.01) return null;
  return <g opacity={op}><Etiqueta texto="JO 9:3" de={fq(M.biblia - 0.04)} x={Math.min(x, 900)} y={Math.min(y, 1420)} tam={58} rot={-3} cor={COR.papelClaro} fundo={VERM} /></g>;
};
const LetreiroFiz: React.FC<{ a: number }> = ({ a }) => {
  const k1 = pk(a, M.eu - 0.06, 0.32) * ir(a, M.esquece - 0.14, M.esquece - 0.04, 1, 0);
  const k2 = pk(a, M.merecer - 0.08, 0.32);
  return (
    <Letreiro y={420} tam={84} rot={-2} ks={[k1, k2]} ps={[0, 0.08 * bump(a, M.merecer + 0.12, 0.05, 0.3)]}
      linhas={[[{ t: "O QUE EU " }, { t: "FIZ", cor: VERM }], [{ t: "PRA " }, { t: "MERECER?", cor: VERM }]]} />
  );
};
const LetreiroEsquece: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, M.esquece - 0.04, 0.28) * ir(a, P6 - 0.06, P6 + 0.04, 1, 0);
  const [sx, sy] = amassa(a, [HIT_ESQ + 0.02], 0.28, 0.4);
  return (
    <>
      <QuadroImpacto a={a} t={HIT_ESQ} x={540} y={400} r={280} />
      <Letreiro y={400} tam={136} rot={-3} ks={[k]} sq={[sx, sy]} linhas={[[{ t: "ESQUECE.", cor: VERM }]]} />
    </>
  );
};
const Letreiro3x: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, M.tres - 0.06, 0.3) * ir(a, P7 - 0.08, P7 + 0.02, 1, 0);
  return <Letreiro y={404} tam={136} rot={-2.5} ks={[k]} ps={[0.1 * bump(a, M.vezes + 0.08, 0.05, 0.3)]} linhas={[[{ t: "3 ", cor: VERM }, { t: "VEZES" }]]} />;
};
const LetreiroTerceira: React.FC<{ a: number }> = ({ a }) => {
  const sai3 = ir(a, VOA3 - 0.1, VOA3 + 0.06, 1, 0);
  const k1 = pk(a, M.terceira - 0.1, 0.3) * sai3;
  const k2 = pk(a, M.saiu - 0.08, 0.3) * sai3;
  return (
    <Letreiro y={440} tam={84} rot={-2} ks={[k1, k2]} ps={[0.06 * bump(a, M.terceira + 0.1, 0.05, 0.3), 0.1 * bump(a, M.jesus + 0.06, 0.05, 0.35)]}
      linhas={[[{ t: "A TERCEIRA…" }], [{ t: "JESUS", cor: VERM }, { t: " RESPONDEU" }]]} />
  );
};
/** carta 3 voando da cena (close) pro rastreador */
const Carta3Voa: React.FC<{ a: number }> = ({ a }) => {
  if (a < VOA3) return null;
  const cam = camG7(VOA3 - 0.001);
  const p = cartaPos(VOA3, 2);
  const p0 = tela(cam, kS([p.x, p.y]));
  const p1: Pt = [SLOT_X[2], SLOT_Y];
  const v = ir(a, VOA3, VOA3 + 0.42, 0, 1, Easing.inOut(Easing.quad));
  if (v >= 1) return null;
  const [x, y] = arco(a, VOA3, VOA3 + 0.42, p0, p1, 90, Easing.inOut(Easing.quad));
  const larg = mix(CL * cam[0], 60, v);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(mix(p.rot, 3, v) - 25 * Math.sin(v * Math.PI))})`} opacity={1 - c01((v - 0.75) / 0.25)}>
      <Carta n={3} larg={larg} verso={1} a={a} brilho={0.4} id="g7C3v" />
    </g>
  );
};

// ================================================================== planos
export const PLANOS_GANCHO: Plano[] = [
  // g1 · QUADRO 0 · "Tua dor é castigo de Deus?" — carimbo CASTIGO bate na nuvem; raiozinho
  { de: P1, cam: camG1, hud: (a) => <LetreiroGancho a={a} />, cena: cenaGancho },
  // g2 · "Não." HIT — rasgo no teto, Jesus espreme a nuvem · "Tá escrito na Bíblia." — onda de luz, Bíblia JO 9:3, mão no ombro
  {
    de: P2, flash: false, cam: camG2,
    hud: (a) => (<><LetreiroNao a={a} /><EtiqJo a={a} cam={camG2(a)} /></>),
    cena: cenaGancho,
  },
  // g3 · "Se você pensou: eu devo ter feito…" — plano médio: escreve O QUE EU FIZ?; balão com os ícones de erro
  {
    de: P3, cam: camG3,
    hud: (a) => (<><EtiqJo a={a} cam={camG3(a)} ate={M.eu - 0.1} /><LetreiroFiz a={a} /></>),
    cena: cenaGancho,
  },
  // g4 · "…alguma coisa pra merecer isso." — ícones enfileiram e tremem; O QUE EU FIZ / PRA MERECER?
  { de: P4, flash: false, cam: camG4, hud: (a) => <LetreiroFiz a={a} />, cena: cenaGancho },
  // g5 · "Esquece." HIT — peteleco dourado, bola de papel na cesta, balão estoura
  { de: P5, cam: camG5, hud: (a) => <LetreiroEsquece a={a} />, cena: cenaGancho },
  // g6 · "A Bíblia mostra isso três vezes." — cartas 1·2·3 saem da Bíblia e caem em leque
  { de: P6, cam: camG6, hud: (a) => <Letreiro3x a={a} />, cena: cenaGancho },
  // g7 · "E a terceira saiu da boca de Jesus." — close na carta 3 (balão com auréola); voa pro rastreador
  {
    de: P7, cam: camG7,
    hud: (a) => (
      <>
        <LetreiroTerceira a={a} />
        <Rastreador a={a} k={pk(a, VOA3 - 0.05, 0.35)} tem3={VOA3 + 0.4} />
        <Carta3Voa a={a} />
      </>
    ),
    cena: cenaGancho,
  },
];
void W; void PELE;
