// Curto 06 — MÓDULO GANCHO + ITEM 1 (a = −0,4 … T.C1 − 0,17): H1 · H2 · H3 · A1 · A2
// Regras: tudo ancorado na fala (w/T); ids SVG com prefixo "gg"; RITMO CALMO (decupagem): 11 planos, plano médio ≈ 2,3 s,
// tremor/hit-stop só em "Não." (Jesus), "Esquece." e "ACAMPA"; letreiro um por vez; rastreador 1·2·3 (canto sup. esq.) a partir do A1.
//   g1  CasinhaNoite (descida 220 px pra caber o céu), push-in desde o quadro 0, letreiro TUA CASA FICA SOZINHA? desde o quadro 0;
//       janelas apagam (sozinha · todo · dorme) e a NÉVOA PRETA (lóbulos de tinta roxo-quase-preto, fiapos, cristais de gelo) sobe:
//       cerca → paredes → telhado; as estrelas somem
//   g2  "Não." HIT: rasgo de luz dourada no céu; JESUS desce na luz abrindo os braços, dois ANJOS de asas abertas. NÃO.
//   g3  "Tá escrito na Bíblia." Jesus empurra as mãos: anel de luz varre a névoa (foge em fiapos); casa limpa; Bíblia dourada
//       brilha nas mãos de Jesus (SL 34:7); Jesus sobe na luz e fica a LUZINHA dourada na porta
//   g4  close da porta: a FECHADURA-personagem, metida (braços cruzados, estufa o peito, chave no cinto). A FECHADURA?
//   g5  "Esquece." a luzinha dá um peteleco: boing, o cadeado abre e cai sentado, tonto; X; ESQUECE.
//   g6  casa inteira: luz de Deus; três cartas 1·2·3 caem no céu; "dorme" = a casa fecha os olhos (janelas) e ronca
//   g7  close na carta 3: vira e mostra o OLHO FECHADO; "?" dourado; A TERCEIRA… / NINGUÉM PERCEBE; a carta voa pro rastreador
//   g8  "Um: ele manda acampar." carimbo 1 (rastreador acende 1); raio dourado até a porta; ACAMPA (hit)
//   g9  "O anjo do Senhor" a luzinha era a lanterna do ANJO na porta; ele acena (SL 34:7). "acampa ao redor": asas abrem,
//       câmera abre, anel de luz em volta da casa; "temem": a casa brilha
//   g10 "Não é visita." gag: anjo de mochila passa correndo, para, acena; o da porta balança a cabeça; VISITA riscada
//   g11 "É barraca armada no teu quintal, a noite inteira." barraca monta; o anjo pula pra lá, pendura a lanterna, pega a caneca;
//       câmera abre: a lua atravessa o céu, estrelas giram, relógio 23:00 → 3:00 → 5:30
import { React, Easing, COR, FONTE, Etiqueta, Quadro, Brilhos, JESUS2, ir, q, pk, amassa, tremor, T, w, W, VERM, L, INICIO } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela, arco, QuadroImpacto } from "../../estilo/dinamica";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import {
  CasinhaNoite, CASA, Anjo, ANJO_REF, Lanterna, Caneca, BarracaAnjo, Glow,
  BibliaDourada, LuzDeus, Zzz, Cintila, RelogioDigital, InterrogacaoDourada,
} from "./elenco";
import type { CasinhaNoiteProps, AnjoProps } from "./elenco";
import { OlhoCarta } from "./elenco_eliseu";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const linear = (x: number) => x;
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
/** boca falando nas palavras de um bloco entre t0 e t1 */
const falaB = (a: number, bloco: string, t0 = -1, t1 = 999) => {
  if (a < t0 || a > t1) return 0;
  const p = W.words.find((x) => x.block === bloco && a >= x.start && a <= x.end);
  return p ? 0.3 + 0.6 * Math.abs(Math.sin((a - p.start) * 15)) : 0;
};

// ------------------------------------------------------------------ marcas da fala
const M = {
  sozinha: w("H1", "sozinha"), todo: w("H1", "todo"), dorme: w("H1", "dorme"), nao: w("H1", "Não"), ta: w("H1", "Tá"), escrito: w("H1", "escrito"), biblia: w("H1", "Bíblia"),
  acha: w("H2", "acha"), guarda: w("H2", "guarda"), noite: w("H2", "noite"), fechadura: w("H2", "fechadura"), esquece: w("H2", "Esquece"),
  deus: w("H3", "Deus"), tres: w("H3", "três"), coisas: w("H3", "coisas"), dorme3: w("H3", "dorme"), e3: w("H3", "E"), terceira: w("H3", "terceira"), ninguem: w("H3", "ninguém"), percebe: w("H3", "percebe"),
  um: w("A1", "Um"), ele: w("A1", "ele"), acampar: w("A1", "acampar"), o: w("A1", "O"), anjo: w("A1", "anjo"), senhor: w("A1", "Senhor"), acampa: w("A1", "acampa"), redor: w("A1", "redor"), temem: w("A1", "temem"),
  naoV: w("A2", "Não"), visita: w("A2", "visita"), eA2: w("A2", "É", 2), barraca: w("A2", "barraca"), armada: w("A2", "armada"), quintal: w("A2", "quintal"), noiteA2: w("A2", "noite"), inteira: w("A2", "inteira"),
};
/** fim do módulo = começo do CTA */
const FIM = T.C1 - 0.17;
// inícios dos planos
const P1 = -INICIO, P2 = M.nao - 0.08, P3 = M.ta - 0.06, P4 = T.H2 - 0.12, P5 = M.esquece - 0.08, P6 = T.H3 - 0.12, P7 = M.e3 - 0.1;
const P8 = T.A1 - 0.12, P9 = M.o - 0.08, P10 = T.A2 - 0.1, P11 = M.eA2 - 0.08;
/** os três golpes do módulo (únicos com tremor/hit-stop) */
const HIT_NAO = M.nao + 0.03, HIT_ESQ = M.esquece + 0.06, HIT_ACA = M.acampar + 0.04;

// ------------------------------------------------------------------ defs do módulo (prefixo gg)
const DefsG: React.FC = () => (
  <defs>
    <radialGradient id="ggOuro"><stop offset={0} stopColor="#fff6d6" stopOpacity={0.95} /><stop offset={0.4} stopColor="#ffd98a" stopOpacity={0.5} /><stop offset={1} stopColor="#f2c14e" stopOpacity={0} /></radialGradient>
    <linearGradient id="ggRasgo" x1={0} y1={0} x2={1} y2={0}>
      <stop offset={0} stopColor="#f2c14e" /><stop offset={0.3} stopColor="#ffe9a8" /><stop offset={0.5} stopColor="#ffffff" /><stop offset={0.7} stopColor="#ffe9a8" /><stop offset={1} stopColor="#f2c14e" />
    </linearGradient>
  </defs>
);

/** descida da casa nos planos do gancho (cabe o céu com Jesus em cima) */
const DY_G = 220;
const CEU_TOPO = "#1d2654";
/** casa (com descida opcional; o céu de cima é completado) */
const Casa: React.FC<CasinhaNoiteProps & { dy?: number }> = ({ dy = 0, ...p }) => (
  <g transform={dy ? `translate(0 ${dy})` : undefined}>
    {dy > 0 && <rect x={-300} y={-300 - dy} width={1680} height={dy + 120} fill={CEU_TOPO} />}
    <CasinhaNoite {...p} />
  </g>
);

// ================================================================== NÉVOA PRETA
// Campo de lóbulos fixos (coordenadas da casa) em 2 camadas; cada lóbulo "nasce" quando o nível da névoa passa por ele.
// Desenho: contorno da união (todos os círculos com traço grosso) → preenchimento → luz de volume. Fiapos que se enroscam e
// cristais de gelo na borda de cima. `onda` desfaz a névoa em anel (os lóbulos fogem pra fora rodopiando).
type Lobo = { x: number; y: number; r: number; c: 0 | 1; i: number };
const LOBOS: Lobo[] = (() => {
  const out: Lobo[] = [];
  let i = 0;
  for (const c of [0, 1] as const) {
    const pY = c ? 104 : 96, pX = c ? 128 : 116;
    for (let row = 0; ; row++) {
      const y0 = 340 + row * pY + (c ? 44 : 0);
      if (y0 > 1860) break;
      for (let col = -1; ; col++) {
        const x = col * pX + (row % 2 ? pX / 2 : 0) + (hs(i, 7) - 0.5) * 44 + (c ? 26 : 0);
        if (x > 1300) break;
        out.push({ x, y: y0 + (hs(i, 8) - 0.5) * 34, r: (c ? 80 : 70) + hs(i, 9) * 48, c, i });
        i++;
      }
    }
  }
  return out;
})();
const PAL = [
  { cor: "#2c2142", linha: "#0d0816", luz: "#433463", fiapo: "#3a2c57" },
  { cor: "#1a1128", linha: "#07040c", luz: "#2d2145", fiapo: "#271c3c" },
] as const;
const FIAPO = "M0 0 C-8 -30 18 -52 14 -80 C11 -102 -12 -106 -16 -90 C-19 -78 -6 -72 0 -80";
const ESPIRAL = "M0 0 C40 -6 64 -40 44 -66 C28 -86 -6 -76 -4 -52 C-2 -36 18 -34 22 -48";
/** floquinho de gelo (r ≈ raio) */
const Floco: React.FC<{ r: number; op: number; rot: number }> = ({ r, op, rot }) => (
  <g transform={`rotate(${f1(rot)})`} opacity={op} strokeLinecap="round">
    {[0, 1].map((cam) => (
      <g key={cam} stroke={cam ? "#e4f4ff" : "#07040c"} strokeWidth={cam ? 2.6 : 6}>
        {[0, 60, 120].map((g) => <path key={g} transform={`rotate(${g})`} d={`M0 ${-r} L0 ${r} M${-r * 0.3} ${-r * 0.72} L0 ${-r * 0.48} L${r * 0.3} ${-r * 0.72} M${-r * 0.3} ${r * 0.72} L0 ${r * 0.48} L${r * 0.3} ${r * 0.72}`} fill="none" />)}
      </g>
    ))}
  </g>
);
type Onda = { c: Pt; R: number };
const Nevoa: React.FC<{ a: number; nivel: number; afasta?: number; onda?: Onda | null }> = ({ a, nivel, afasta = 0, onda }) => {
  type V = { x: number; y: number; r: number; op: number; i: number; c: 0 | 1; borda: boolean; kd: number; ang: number };
  const vis: V[] = [];
  for (const L0 of LOBOS) {
    const topo = nivel - (L0.c === 0 ? 96 : 0);
    const dist = L0.y + 40 - topo;
    const k = c01(dist / 150);
    if (k <= 0) continue;
    let x = L0.x + 16 * Math.sin(a * 0.6 + L0.i * 1.7);
    let y = L0.y + 10 * Math.sin(a * 0.8 + L0.i * 2.3) + (1 - k) * 60;
    let r = L0.r * (0.3 + 0.7 * sai(k)) * (1 + 0.05 * Math.sin(a * 1.3 + L0.i));
    if (afasta > 0) { const dx = x - 540; x += Math.sign(dx || 1) * afasta * 140 * Math.exp(-Math.abs(dx) / 220); }
    let op = 1, kd = 0, ang = 0;
    if (onda) {
      const dx = x - onda.c[0], dy = y - onda.c[1], d = Math.hypot(dx, dy) || 1;
      kd = c01((onda.R - d) / 360);
      if (kd >= 0.97) continue;
      if (kd > 0) {
        const e = kd * kd;
        x += (dx / d) * e * 700; y += (dy / d) * e * 700 - e * 60;
        r *= 1 - 0.72 * kd; op = 1 - kd;
      }
      ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    }
    vis.push({ x, y, r, op, i: L0.i, c: L0.c, borda: dist < 240, kd, ang });
  }
  const camada = (c: 0 | 1) => {
    const vs = vis.filter((v) => v.c === c);
    const P = PAL[c];
    return (
      <g key={c}>
        <g fill={P.linha} stroke={P.linha} strokeWidth={11}>{vs.map((v) => <circle key={v.i} cx={f1(v.x)} cy={f1(v.y)} r={f1(v.r)} opacity={v.op} />)}</g>
        <g fill={P.cor}>{vs.map((v) => <circle key={v.i} cx={f1(v.x)} cy={f1(v.y)} r={f1(v.r)} opacity={v.op} />)}</g>
        <g fill={P.luz}>{vs.map((v) => <circle key={v.i} cx={f1(v.x - v.r * 0.24)} cy={f1(v.y - v.r * 0.3)} r={f1(v.r * 0.5)} opacity={(v.borda ? 0.8 : 0.3) * v.op} />)}</g>
      </g>
    );
  };
  const borda = vis.filter((v) => v.borda && v.kd < 0.05);
  const fogem = vis.filter((v) => v.kd > 0.04 && v.kd < 0.92 && v.i % 2 === 0);
  return (
    <g>
      {camada(0)}
      {camada(1)}
      {/* fiapos que se enroscam na borda de cima */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {borda.filter((v) => v.i % 5 === 0).map((v) => {
          const s = (0.8 + 0.7 * hs(v.i, 3)) * (v.r / 100), esp = v.i % 4 === 0 ? -1 : 1;
          const rot = 14 * Math.sin(a * 1.4 + v.i) + (hs(v.i, 4) - 0.5) * 40;
          const tr = `translate(${f1(v.x + (hs(v.i, 5) - 0.5) * v.r)} ${f1(v.y - v.r * 0.8)}) rotate(${f1(rot)}) scale(${f1(esp * s)} ${f1(s * (1 + 0.1 * Math.sin(a * 2 + v.i)))})`;
          return (
            <g key={v.i} transform={tr} opacity={0.85 * v.op}>
              <path d={FIAPO} stroke={PAL[v.c].linha} strokeWidth={15 / s} />
              <path d={FIAPO} stroke={PAL[v.c].fiapo} strokeWidth={8 / s} />
            </g>
          );
        })}
        {/* desfazendo: espirais que rodopiam pra fora */}
        {fogem.map((v) => {
          const s = 1.1 + 1.4 * v.kd;
          return (
            <g key={v.i} transform={`translate(${f1(v.x)} ${f1(v.y)}) rotate(${f1(v.ang + v.kd * 320)}) scale(${f1(s)})`} opacity={1 - v.kd}>
              <path d={ESPIRAL} stroke={PAL[v.c].linha} strokeWidth={14 / s} />
              <path d={ESPIRAL} stroke={PAL[v.c].fiapo} strokeWidth={7 / s} />
            </g>
          );
        })}
      </g>
      {/* cristais de gelo na borda */}
      {borda.filter((v) => v.c === 1 && v.i % 3 === 1).map((v) => (
        <g key={v.i} transform={`translate(${f1(v.x + v.r * 0.28)} ${f1(v.y - v.r * 0.78)})`}>
          <Floco r={9 + 7 * hs(v.i, 6)} op={(0.55 + 0.45 * Math.abs(Math.sin(a * 2.2 + v.i))) * v.op} rot={a * 25 + v.i * 13} />
        </g>
      ))}
      {borda.filter((v) => v.c === 0 && v.i % 4 === 2).map((v) => (
        <circle key={v.i} cx={f1(v.x - v.r * 0.3)} cy={f1(v.y - v.r * 0.7)} r={3.5} fill="#e4f4ff" opacity={0.5 + 0.5 * Math.sin(a * 3 + v.i)} />
      ))}
    </g>
  );
};
/** nível da névoa (y da borda, coords da casa): cerca → paredes → telhado */
const nivelNevoa = (a: number) => kf(a, [[-INICIO, 1700], [M.sozinha, 1490], [M.todo, 1150], [M.dorme, 930], [M.nao - 0.08, 610], [M.nao + 0.5, 570]]);

// ================================================================== JESUS e os ANJOS na luz
/** rasgo vertical de luz dourada (bordas de papel rasgado), centro x, de y0 a y1, meia-largura máx. 150·k */
const Rasgo: React.FC<{ a: number; k: number; x?: number; y0?: number; y1?: number }> = ({ a, k, x = 540, y0 = -260, y1 = 1180 }) => {
  if (k <= 0.01) return null;
  const n = 18, wd = 150 * k;
  const lado = (l: number) => Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, y = mix(y0, y1, t);
    const larg = wd * Math.pow(Math.sin(Math.PI * t), 0.6) + (i % 2 ? 14 : -8) * k * (0.6 + 0.4 * hs(i, l > 0 ? 2 : 3));
    return [x + l * Math.max(0, larg), y] as Pt;
  });
  const esq = lado(-1), dir = lado(1).reverse();
  const d = "M" + [...esq, ...dir].map(([px, py]) => `${f1(px)} ${f1(py)}`).join(" L") + " Z";
  return (
    <g>
      <ellipse cx={x} cy={(y0 + y1) / 2} rx={wd * 3.4 + 80} ry={(y1 - y0) * 0.62} fill="url(#ggOuro)" opacity={0.85 * c01(k)} />
      <g transform={`translate(${x} ${(y0 + y1) / 2})`} opacity={0.35 * c01(k)}>
        {Array.from({ length: 14 }, (_, i) => {
          const ang = (360 / 14) * i + a * 8;
          const comp = 700 + 120 * Math.sin(a * 1.5 + i);
          return <path key={i} transform={`rotate(${f1(ang)})`} d={`M0 -14 L${f1(comp)} -46 L${f1(comp)} 46 L0 14 Z`} fill="#fff1b8" />;
        })}
      </g>
      <path d={d} fill="url(#ggRasgo)" stroke="#e0a53a" strokeWidth={7} strokeLinejoin="round" />
      <path d={d} fill="#ffffff" opacity={0.55} transform={`translate(${x} 0) scale(0.45 1) translate(${-x} 0)`} />
    </g>
  );
};
/** Jesus na luz (pés na origem) */
const JesusLuz: React.FC<{ a: number; x: number; y: number; s: number; op?: number; maoE: Pt; maoD: Pt; expr?: "sorri" | "fala" | "firme" | "calmo"; boca?: number; obj?: React.ReactNode; id: string }> = ({
  a, x, y, s, op = 1, maoE, maoD, expr = "sorri", boca, obj, id,
}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`} opacity={op}>
    <Glow id={`${id}g`} cx={0} cy={-210} rx={300} ry={330} cor="#ffe39a" op={0.9} miolo={0.35} />
    <g transform="translate(0 -300)"><LuzDeus a={a} k={1} r={150} /></g>
    <g filter="url(#t2)">
      <Pessoa2 id={id} {...JESUS2} expr={expr} boca={boca} maoE={maoE} maoD={maoD} piscar={pisca(a, 3)} />
    </g>
    {obj}
  </g>
);
/** anjo de asas abertas que acompanha Jesus (pés na origem) */
const AnjoVoa: React.FC<{ a: number; x: number; y: number; s: number; op?: number; id: string; lado: number; expr?: AnjoProps["expr"] }> = ({ a, x, y, s, op = 1, id, lado, expr = "firme" }) => (
  <g transform={`translate(${f1(x)} ${f1(y + 8 * Math.sin(a * 3 + lado))}) rotate(${f1(lado * 4)}) scale(${s})`} opacity={op}>
    <Glow id={`${id}g`} cx={0} cy={-170} rx={260} ry={250} cor="#fff0bf" op={0.8} />
    <g filter="url(#t2)">
      <Anjo id={id} expr={expr} a={a} asasAbertas={1} bate={0.5 * Math.sin(a * 11 + lado)} brilho={1} sombra={false}
        maoE={ANJO_REF.maos.bracosAbertos[0]} maoD={ANJO_REF.maos.bracosAbertos[1]} vira={-lado * 0.2} />
    </g>
  </g>
);

// ================================================================== luzinha dourada da porta (a lanterna do anjo, antes da revelação)
/** escala do anjo da porta (igual ao cenasQuarto) */
const ESC_ANJO = 0.72;
/** chama da lanterna do anjo da porta (escala 0,72) */
const PORTA_LUZ: Pt = [651, 1232];
const Luzinha: React.FC<{ a: number; k: number; x?: number; y?: number; flare?: number }> = ({ a, k, x = PORTA_LUZ[0], y = PORTA_LUZ[1], flare = 0 }) => {
  if (k <= 0.01) return null;
  const p = 0.8 + 0.2 * Math.sin(a * 4.2);
  return (
    <g transform={`translate(${x} ${y})`} opacity={c01(k)}>
      <Glow id="ggLz" rx={(150 + 120 * flare) * p} cor="#ffd27a" op={0.75} />
      <circle r={16 * p + 10 * flare} fill="#fff3c4" />
      <circle r={8 + 4 * flare} fill="#ffffff" />
      <g transform={`rotate(${f1(a * 40)})`} opacity={0.6 + 0.4 * Math.sin(a * 5)}><Cintila r={24 + 20 * flare} /></g>
    </g>
  );
};

// ================================================================== a FECHADURA (cadeado metido)
type ExprCad = "metido" | "fechado" | "pisca" | "susto" | "tonto";
type BracoCad = "cruzados" | "peito" | "quadril" | "flex" | "cai";
const BRASS = "#e8b84f", BRASS_S = "#c99538";
/** Cadeado-personagem. Pés na origem; altura ≈ 210 (com a alça). aberto 0..1 = alça solta; estufa 0..1 = peito estufado. */
const Cadeado: React.FC<{ a: number; expr?: ExprCad; bracos?: BracoCad; aberto?: number; estufa?: number; chave?: number; sentado?: boolean; olhar?: Pt }> = ({
  a, expr = "metido", bracos = "cruzados", aberto = 0, estufa = 0, chave = 0, sentado, olhar = [3, 0],
}) => {
  const sw = 5;
  const by = sentado ? 18 : 0; // corpo desce sentado
  const sx = 1 + 0.1 * estufa, sy = 1 + 0.05 * estufa;
  const omb = (l: number): Pt => [l * 58 * sx, -104 + by];
  const pose: Record<BracoCad, [Pt, Pt, Pt, Pt]> = {
    // [cotoveloE, mãoE, cotoveloD, mãoD]
    cruzados: [[-78, -76], [24, -78], [78, -76], [-24, -70]],
    peito: [[-92, -80], [-70, -52], [66, -64], [12, -96]],
    quadril: [[-94, -84], [-66, -54], [94, -84], [66, -54]],
    flex: [[-104, -112], [-92, -168], [104, -112], [92, -168]],
    cai: [[-92, -140], [-110, -186], [92, -140], [118, -176]],
  };
  const [ceE, mE, ceD, mD] = pose[bracos];
  const braco = (l: number, co: Pt, mao: Pt) => {
    const o = omb(l);
    const d = `M${f1(o[0])} ${f1(o[1])} Q${f1(co[0])} ${f1(co[1] + by)} ${f1(mao[0])} ${f1(mao[1] + by)}`;
    return (
      <g key={l}>
        <path d={d} fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
        <path d={d} fill="none" stroke={BRASS} strokeWidth={6} strokeLinecap="round" />
        <circle cx={mao[0]} cy={mao[1] + by} r={12} fill={BRASS} stroke={L} strokeWidth={4} />
      </g>
    );
  };
  const frente = bracos === "cruzados" || bracos === "peito";
  // alça (U de aço); aberta: gira em volta da perna esquerda e sobe
  const alca = (
    <g transform={`translate(-38 ${-138 + by}) rotate(${f1(-38 * aberto)}) translate(0 ${f1(-22 * aberto)}) translate(38 ${138 - by})`}>
      <path d={`M-38 ${-134 + by} L-38 ${-176 + by} A38 38 0 0 1 38 ${-176 + by} L38 ${-134 + by}`} fill="none" stroke={L} strokeWidth={28} strokeLinecap="round" />
      <path d={`M-38 ${-134 + by} L-38 ${-176 + by} A38 38 0 0 1 38 ${-176 + by} L38 ${-134 + by}`} fill="none" stroke="#c3c9d6" strokeWidth={17} strokeLinecap="round" />
      <path d={`M-30 ${-170 + by} A30 30 0 0 1 4 ${-205 + by}`} fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    </g>
  );
  const olho = (l: number) => {
    const ox = l * 24, oy = -106 + by;
    if (expr === "tonto") return <path key={l} d={`M${ox - 10} ${oy} a10 10 0 1 1 10 10 a6 6 0 1 1 -6 -6`} fill="none" stroke={L} strokeWidth={4} transform={`rotate(${f1(a * 500 * l)} ${ox} ${oy})`} />;
    if (expr === "fechado" || (expr === "pisca" && l < 0)) return <path key={l} d={`M${ox - 12} ${oy + 2} Q${ox} ${oy - 8} ${ox + 12} ${oy + 2}`} fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />;
    const ry = expr === "susto" ? 15 : 12;
    return (
      <g key={l}>
        <ellipse cx={ox} cy={oy} rx={11} ry={ry} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
        <circle cx={ox + olhar[0]} cy={oy + olhar[1] + (expr === "susto" ? 0 : 2)} r={expr === "susto" ? 4.5 : 6.5} fill={L} />
        <circle cx={ox + olhar[0] - 2} cy={oy + olhar[1] - 1} r={2} fill="#fff" />
        {/* pálpebra caída = cara de metido */}
        {(expr === "metido" || expr === "pisca") && <path d={`M${ox - 13} ${oy - 1} Q${ox} ${oy - 18} ${ox + 13} ${oy - 1} Z`} fill={BRASS} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />}
      </g>
    );
  };
  return (
    <g>
      <ellipse cx={0} cy={4} rx={70} ry={11} fill={L} opacity={0.2} />
      {/* perninhas */}
      {sentado ? (
        [-1, 1].map((l) => <g key={l}><path d={`M${l * 22} -10 L${l * 34} 4`} stroke={L} strokeWidth={12} strokeLinecap="round" /><ellipse cx={l * 38} cy={4} rx={15} ry={12} fill="#5b4636" stroke={L} strokeWidth={3.4} /></g>)
      ) : (
        [-1, 1].map((l) => <g key={l}><path d={`M${l * 20} -30 L${l * 20} -6`} stroke={L} strokeWidth={11} strokeLinecap="round" /><ellipse cx={l * 24} cy={-5} rx={17} ry={9} fill="#5b4636" stroke={L} strokeWidth={3.4} /></g>)
      )}
      {alca}
      {!frente && braco(-1, ceE, mE)}{!frente && braco(1, ceD, mD)}
      <g transform={`translate(0 ${-82 + by}) scale(${f1(sx)} ${f1(sy)}) translate(0 ${82 - by})`}>
        {/* corpo */}
        <rect x={-62} y={-142 + by} width={124} height={118} rx={28} fill={BRASS} stroke={L} strokeWidth={sw} />
        <path d={`M-58 ${-62 + by} Q0 ${-46 + by} 58 ${-62 + by} L58 ${-50 + by} Q58 ${-26 + by} 34 ${-26 + by} L-34 ${-26 + by} Q-58 ${-26 + by} -58 ${-50 + by} Z`} fill={BRASS_S} opacity={0.7} />
        <path d={`M-46 ${-126 + by} Q-50 ${-110 + by} -48 ${-92 + by}`} stroke="#fff6d6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
        {/* cinto com fivela */}
        <rect x={-63} y={-58 + by} width={126} height={15} fill="#6b4329" stroke={L} strokeWidth={3.4} />
        <rect x={-12} y={-61 + by} width={24} height={21} rx={4} fill="#f3d27a" stroke={L} strokeWidth={3.4} />
        {/* buraco da fechadura = nariz */}
        <circle cx={0} cy={-90 + by} r={5.5} fill={L} /><path d={`M-3 ${-88 + by} L-4 ${-79 + by} L4 ${-79 + by} L3 ${-88 + by} Z`} fill={L} />
        {/* bochechas, olhos, sobrancelhas, boca */}
        <ellipse cx={-38} cy={-84 + by} rx={9} ry={6} fill="#f2a08a" opacity={0.7} />
        <ellipse cx={38} cy={-84 + by} rx={9} ry={6} fill="#f2a08a" opacity={0.7} />
        {olho(-1)}{olho(1)}
        {expr !== "tonto" && (
          <g stroke={L} strokeWidth={4.5} strokeLinecap="round" fill="none">
            <path d={expr === "susto" ? `M-34 ${-130 + by} Q-24 ${-138 + by} -14 ${-130 + by}` : `M-34 ${-124 + by} L-14 ${-128 + by}`} />
            <path d={expr === "susto" ? `M14 ${-130 + by} Q24 ${-138 + by} 34 ${-130 + by}` : `M14 ${-132 + by} Q26 ${-140 + by} 36 ${-130 + by}`} />
          </g>
        )}
        {expr === "susto" ? <ellipse cx={4} cy={-66 + by} rx={8} ry={10} fill="#7a3327" stroke={L} strokeWidth={3.4} />
          : expr === "tonto" ? <path d={`M-14 ${-68 + by} q7 -6 14 0 q7 6 14 0`} fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" />
            : <path d={`M-12 ${-70 + by} Q6 ${-62 + by} 20 ${-76 + by}`} fill="none" stroke={L} strokeWidth={4.5} strokeLinecap="round" />}
        {/* chave pendurada no cinto */}
        <g transform={`translate(44 ${-44 + by}) rotate(${f1(chave)})`}>
          <path d="M0 0 L0 12" stroke={L} strokeWidth={4} />
          <circle cx={0} cy={22} r={11} fill="#f3d27a" stroke={L} strokeWidth={3.4} /><circle cx={0} cy={22} r={4} fill={BRASS_S} />
          <path d="M0 33 L0 62 M0 50 L8 50 M0 58 L10 58" stroke={L} strokeWidth={7} strokeLinecap="round" />
          <path d="M0 33 L0 62 M0 50 L8 50 M0 58 L10 58" stroke="#f3d27a" strokeWidth={3} strokeLinecap="round" />
        </g>
      </g>
      {frente && braco(-1, ceE, mE)}{frente && braco(1, ceD, mD)}
    </g>
  );
};

// ================================================================== CARTAS 1·2·3 (mesmo desenho da carta do módulo Eliseu)
const CW = 560, CH = 760;
/** carta (centro na origem), largura `larg` px. verso 0..1 = virada (escala X passa por 0). abre = olho do verso. */
const Carta: React.FC<{ n: number; larg: number; verso?: number; abre?: number; a?: number; id: string; brilho?: number }> = ({ n, larg, verso = 0, abre = 0, a = 0, id, brilho = 0 }) => {
  const sc = larg / CW;
  const c = Math.cos(Math.PI * c01(verso));
  const sw = Math.max(9, 3.4 / sc), sw2 = Math.max(6, 2.2 / sc);
  return (
    <g transform={`scale(${(sc * Math.max(0.02, Math.abs(c))).toFixed(4)} ${sc.toFixed(4)})`}>
      {brilho > 0 && <Glow id={`${id}gl`} rx={560} ry={640} cor="#ffd77a" op={0.8 * brilho} />}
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
          <g transform={`translate(0 -20) scale(${f1(1.55 * Math.max(1, 0.45 / (sc * 1.55)))})`}><OlhoCarta abre={abre} a={a} id={`${id}ol`} /></g>
          <text y={CH / 2 - 74} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={VERM}>{n}</text>
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ RASTREADOR 1·2·3 (mesmo desenho/posição do cenasQuarto: cartão creme y 280–382)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
/** posição do rastreador na TELA (HUD) */
export const RASTRO = { xs: SLOT_X, y: SLOT_Y };
/** ativo = item aceso (0 = nenhum), acende = instante do pop; k = entrada do cartão; tem3 = instante em que o slot 3 aparece */
const Rastreador: React.FC<{ a: number; ativo?: number; acende?: number; k?: number; tem3?: number }> = ({ a, ativo = 0, acende = -99, k = 1, tem3 = -99 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(195 330) rotate(-2) scale(${f1(k)}) translate(-195 -330)`} filter="url(#tintaFixa)">
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={L} opacity={0.22} transform="translate(6 9)" />
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={L} />)}
      {SLOT_X.map((x, i) => {
        const k3 = i === 2 ? pk(a, tem3, 0.35) : 1;
        if (k3 <= 0.01) return null;
        const ac = i + 1 === ativo && a >= acende;
        const pop = ac ? 0.6 + 0.4 * pk(a, acende, 0.4) : 1;
        const pul = ac ? 1.12 + 0.05 * Math.sin(a * 6) : 1;
        return (
          <g key={i} transform={`translate(${x} ${SLOT_Y}) scale(${f1(pop * pul * k3)})`}>
            {ac && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={OURO_G} strokeWidth={6} opacity={0.75} />}
            <circle r={30} fill={ac ? VERM : "#e6d7b8"} stroke={L} strokeWidth={4.5} />
            <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={ac ? "#fffaf0" : "#a8977a"}>{i + 1}</text>
          </g>
        );
      })}
    </g>
  );
};
const OURO_G = "#f2c14e";

// ================================================================== CENAS
// ------------------------------------------------------------------ g1/g2/g3 · gancho (casa descida DY_G)
const JX = 540, JY = 1130, JS = 1.6; // Jesus: pés na cena (tela), escala
const CENTRO_J: Pt = [JX, JY - 220 * JS]; // peito de Jesus (de onde sai o anel)
const ANJ = [{ x: 178, lado: -1 }, { x: 902, lado: 1 }];
/** raio do anel de luz que varre a névoa */
const ondaR = (a: number) => ir(a, M.ta + 0.02, M.biblia + 0.3, 0, 1900, Easing.out(Easing.quad));
const cenaGancho = (a: number) => {
  const aL = congela(a, [HIT_NAO], 3);
  const nivel = nivelNevoa(a);
  const R = ondaR(a);
  const onda: Onda | null = a >= M.ta ? { c: [CENTRO_J[0], CENTRO_J[1] - DY_G], R } : null;
  const dist = (p: Pt) => Math.hypot(p[0] - CENTRO_J[0], p[1] + DY_G - CENTRO_J[1]);
  const volta = (p: Pt) => (onda ? c01((R - dist(p)) / 220) : 0);
  // janelas: apagam uma a uma; voltam quando o anel passa
  const jan = ([[M.sozinha, 0], [M.dorme, 1], [M.todo, 2]] as [number, number][]).reduce((acc, [t, j]) => {
    acc[j] = Math.max(ir(a, t - 0.05, t + 0.12, 1, 0), volta(CASA.centroJanela[j]));
    return acc;
  }, [1, 1, 1] as [number, number, number]);
  const veu = ir(a, M.sozinha, M.nao, 0, 0.55) * (1 - c01(R / 1100));
  // a luz
  const kR = ir(aL, M.nao - 0.04, M.nao + 0.16, 0, 1, Easing.out(Easing.back(1.6)));
  const sobe = ir(a, M.biblia + 0.32, T.H2 + 0.05, 0, 1, entra);
  const afasta = ir(aL, M.nao, M.nao + 0.45, 0, 1, sai);
  // Jesus desce no rasgo, abre os braços; empurra as mãos no "Tá"; segura a Bíblia; sobe
  const jy = ir(aL, M.nao - 0.02, M.nao + 0.3, 420, JY, Easing.out(Easing.cubic)) - 900 * sobe + 6 * Math.sin(a * 2);
  const abre = ir(aL, M.nao + 0.1, M.nao + 0.4, 0, 1, sai);
  const empurra = ir(a, M.ta - 0.08, M.ta + 0.1, 0, 1, sai) * (1 - ir(a, M.biblia - 0.2, M.biblia, 0, 1));
  const segura = ir(a, M.biblia - 0.2, M.biblia, 0, 1, sai);
  const maoPt = (l: number): Pt => {
    const base: Pt = [mix(l * 46, l * 106, abre), mix(-150, -200, abre)];
    const emp: Pt = [l * 90, -246];
    const seg: Pt = [l * 84, -128];
    return [mix(mix(base[0], emp[0], empurra), seg[0], segura), mix(mix(base[1], emp[1], empurra), seg[1], segura)];
  };
  const kBib = pk(a, M.biblia - 0.08, 0.35);
  const bib = kBib > 0.01 ? (
    <g transform={`translate(0 -124) scale(${(0.52 * kBib).toFixed(3)})`} filter="url(#t2)"><BibliaDourada luz={ir(a, M.biblia - 0.05, M.biblia + 0.3, 0.2, 0.5)} a={a} /></g>
  ) : null;
  // anjos saem do rasgo pros lados
  const kA = ir(aL, M.nao + 0.08, M.nao + 0.45, 0, 1, sai);
  const anjoTxt = (): AnjoProps["expr"] => (a > M.ta ? "sorri" : "firme");
  // flash dourado do HIT
  const fl = a >= M.nao && a < M.nao + 0.15 ? 1 - (a - M.nao) / 0.15 : 0;
  // anel de luz
  const kAnel = a >= M.ta && R < 1880 ? 1 - R / 1900 : 0;
  // luzinha na porta (fica depois que a névoa sai)
  const kLuz = volta([PORTA_LUZ[0], PORTA_LUZ[1]]);
  return (
    <>
      <DefsG />
      <Casa a={a} dy={DY_G} id="gg1" janelas={jan}
        noCeu={<rect x={-300} y={-600} width={1680} height={1900} fill="#0b0716" opacity={veu} />}
        naFrente={<g>
          <Nevoa a={a} nivel={nivel} afasta={afasta} onda={onda} />
          <Luzinha a={a} k={kLuz} />
        </g>} />
      {/* luz e Jesus por cima de tudo (coords de tela) */}
      <Rasgo a={a} k={kR * (1 - sobe)} />
      {kAnel > 0 && (
        <g>
          <circle cx={CENTRO_J[0]} cy={CENTRO_J[1]} r={R} fill="none" stroke="#fff3c4" strokeWidth={110} opacity={0.3 * kAnel} />
          <circle cx={CENTRO_J[0]} cy={CENTRO_J[1]} r={R} fill="none" stroke="#e0a53a" strokeWidth={42 * kAnel + 8} opacity={kAnel} />
          <circle cx={CENTRO_J[0]} cy={CENTRO_J[1]} r={R} fill="none" stroke="#fffbe8" strokeWidth={14 * kAnel + 4} opacity={kAnel} />
          {Array.from({ length: 16 }, (_, i) => {
            const g = (i / 16) * Math.PI * 2 + 0.2;
            return <g key={i} transform={`translate(${f1(CENTRO_J[0] + Math.cos(g) * R)} ${f1(CENTRO_J[1] + Math.sin(g) * R)}) rotate(${f1(a * 90 + i * 20)})`} opacity={kAnel}><Cintila r={22 + 10 * Math.sin(a * 6 + i)} /></g>;
          })}
        </g>
      )}
      {ANJ.map(({ x, lado }) => kA > 0.01 && (
        <AnjoVoa key={lado} a={a} id={`ggA${lado > 0 ? "d" : "e"}`} lado={lado} expr={anjoTxt()} s={0.82 * (0.5 + 0.5 * kA)}
          x={mix(JX, x, kA)} y={mix(700, 1110, kA) - 900 * sobe} op={c01(kA * 2) * (1 - sobe)} />
      ))}
      {aL >= M.nao - 0.02 && (
        <JesusLuz a={a} id="ggJ" x={JX} y={jy} s={JS} op={1 - 0.8 * sobe} maoE={maoPt(-1)} maoD={maoPt(1)}
          expr={falaB(a, "H1", M.ta - 0.05) > 0 ? "fala" : "sorri"} boca={falaB(a, "H1", M.ta - 0.05) * 0.6} obj={bib} />
      )}
      {fl > 0 && <rect x={-300} y={-300} width={1680} height={2520} fill="#fff6d6" opacity={0.75 * fl} />}
    </>
  );
};
/** letreiro do quadro 0: legível desde o primeiro quadro; sai no "Não." */
const LetreiroGancho: React.FC<{ a: number }> = ({ a }) => {
  const k = ir(a, M.nao - 0.16, M.nao - 0.06, 1, 0);
  if (k <= 0.01) return null;
  return (
    <Quadro x={540} y={440} rot={-1.5 + 0.6 * Math.sin(a * 2)} k={k} larg={780} linhas={[
      { t: "TUA CASA FICA", tam: 92 },
      { t: "SOZINHA?", tam: 156, cor: VERM, k: 1 + 0.12 * bump(a, M.sozinha + 0.1, 0.06, 0.35) },
    ]} />
  );
};
const LetreiroNao: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, M.nao - 0.05, 0.3) * ir(a, M.biblia - 0.12, M.biblia + 0.02, 1, 0);
  if (k <= 0.01) return null;
  return <Quadro x={540} y={382} rot={-3} k={k} larg={400} linhas={[{ t: "NÃO.", tam: 172, cor: VERM, k: 1 + 0.1 * bump(a, M.nao + 0.12, 0.05, 0.3) }]} />;
};

// ------------------------------------------------------------------ g4/g5 · close da porta: a FECHADURA metida → "Esquece."
const CAD: Pt = [470, 1240]; // pés do cadeado (na soleira, em frente à porta)
const CAD_S = 0.95;
const cenaPorta = (a: number) => {
  const aL = congela(a, [HIT_ESQ], 3);
  // peteleco: a luzinha da porta dispara um brilho até o cadeado
  const t0 = M.esquece - 0.14, t1 = HIT_ESQ;
  const voo = a >= t0 && a < t1 ? arco(a, t0, t1, PORTA_LUZ, [CAD[0] + 30, CAD[1] - 150], 60, Easing.in(Easing.quad)) : null;
  const caiu = aL >= HIT_ESQ;
  const aberto = caiu ? ir(aL, HIT_ESQ, HIT_ESQ + 0.12, 0, 1, Easing.out(Easing.back(2))) : 0;
  // queda: pula pra trás e cai sentado
  const qy = caiu && aL < HIT_ESQ + 0.32 ? -4 * 70 * ((aL - HIT_ESQ) / 0.32) * (1 - (aL - HIT_ESQ) / 0.32) : 0;
  const qx = caiu ? ir(aL, HIT_ESQ, HIT_ESQ + 0.32, 0, -40, sai) : 0;
  const rot = caiu ? ir(aL, HIT_ESQ, HIT_ESQ + 0.32, 0, -12) + 4 * Math.sin(aL * 7) * ir(aL, HIT_ESQ + 0.3, HIT_ESQ + 0.5, 0, 1) : 0;
  const [sx, sy] = amassa(aL, [HIT_ESQ + 0.32], 0.25, 0.4);
  const sentado = caiu && aL > HIT_ESQ + 0.3;
  // antes: pose de metido seguindo a fala
  const estufa = caiu ? 0 : ir(a, M.guarda - 0.1, M.guarda + 0.2, 0, 1, sai) * (1 - ir(a, M.noite - 0.1, M.noite + 0.1, 0, 0.5));
  const expr: ExprCad = caiu ? (aL < HIT_ESQ + 0.3 ? "susto" : "tonto") : a < M.acha - 0.05 ? "fechado" : a < M.guarda ? "pisca" : "metido";
  const bracos: BracoCad = caiu ? (sentado ? "quadril" : "cai") : a < M.guarda - 0.1 ? "cruzados" : a < M.fechadura - 0.1 ? "peito" : a < M.esquece - 0.2 ? "flex" : "quadril";
  const chave = 14 * Math.sin(a * 5) * (caiu ? 2 : 1) + 10 * bump(a, M.guarda, 0.05, 0.5);
  const quica = caiu ? 0 : -6 * Math.abs(Math.sin(a * 2.6));
  // estrelinhas de tonto
  const tonto = sentado ? ir(aL, HIT_ESQ + 0.35, HIT_ESQ + 0.5, 0, 1) : 0;
  const cx = CAD[0] + qx, cy = CAD[1] + quica + qy;
  return (
    <>
      <DefsG />
      <Casa a={a} id="gg4" janelas={[1, 1, 1]}
        naFrente={<g>
          <Luzinha a={a} k={1} flare={bump(a, t0, 0.08, 0.2)} />
          <g transform={`translate(${f1(cx)} ${f1(cy)}) rotate(${f1(rot)}) scale(${f1(CAD_S * sx)} ${f1(CAD_S * sy)})`} filter="url(#t2)">
            <Cadeado a={aL} expr={expr} bracos={bracos} aberto={aberto} estufa={estufa} chave={chave} sentado={sentado}
              olhar={a > M.acha && a < M.guarda ? [5, -1] : [3, 0]} />
          </g>
          {/* brilho de metido na lataria */}
          {!caiu && a > M.fechadura - 0.05 && <g transform={`translate(${cx - 40} ${cy - 150}) rotate(${f1(a * 120)})`} opacity={bump(a, M.fechadura + 0.25, 0.1, 0.5)}><Cintila r={30} /></g>}
          {voo && (
            <g transform={`translate(${f1(voo[0])} ${f1(voo[1])})`}>
              <Glow id="ggPt" rx={70} cor="#ffd27a" op={0.9} />
              <circle r={14} fill="#fff6d6" stroke="#e0a53a" strokeWidth={4} />
            </g>
          )}
          {/* boing: molinhas */}
          {caiu && aL < HIT_ESQ + 0.5 && (
            <g transform={`translate(${cx + 20} ${cy - 210})`} stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" opacity={1 - ir(aL, HIT_ESQ + 0.3, HIT_ESQ + 0.5, 0, 1)}>
              <path d="M0 0 c10 -6 -10 -14 0 -20 c10 -6 -10 -14 0 -20 c10 -6 -10 -14 0 -20" transform={`scale(1 ${f1(1 + 0.4 * Math.sin(aL * 40))})`} />
              <path d="M-40 10 l-24 -10 M44 6 l24 -12 M-30 -40 l-20 -20 M34 -44 l20 -20" />
            </g>
          )}
          {tonto > 0 && [0, 1, 2].map((i) => {
            const g = a * 5 + (i * Math.PI * 2) / 3;
            return <g key={i} transform={`translate(${f1(cx + Math.cos(g) * 64)} ${f1(cy - 196 + Math.sin(g) * 16)}) rotate(${f1(a * 200)})`} opacity={tonto}><path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill="#f6d98a" stroke={L} strokeWidth={3} strokeLinejoin="round" /></g>;
          })}
          {/* X vermelho por cima do cadeado */}
          {caiu && (() => {
            const k1 = ir(aL, HIT_ESQ + 0.04, HIT_ESQ + 0.14, 0, 1), k2 = ir(aL, HIT_ESQ + 0.12, HIT_ESQ + 0.22, 0, 1);
            const X0 = CAD[0], Y0 = CAD[1] - 100;
            return (
              <g strokeLinecap="round" fill="none">
                {[[k1, `M${X0 - 120} ${Y0 - 120} L${X0 + 120} ${Y0 + 120}`], [k2, `M${X0 + 120} ${Y0 - 120} L${X0 - 120} ${Y0 + 120}`]].map(([k, d], i) => (
                  <g key={i}>
                    <path d={d as string} stroke={L} strokeWidth={36} pathLength={1} strokeDasharray={`${k} 1`} />
                    <path d={d as string} stroke={VERM} strokeWidth={24} pathLength={1} strokeDasharray={`${k} 1`} />
                  </g>
                ))}
              </g>
            );
          })()}
        </g>} />
    </>
  );
};

// ------------------------------------------------------------------ g6/g7 · três cartas no céu; a 3 vira (olho fechado)
const CARTAS: { x: number; y: number; rot: number }[] = [{ x: 286, y: 478, rot: -12 }, { x: 540, y: 452, rot: 0 }, { x: 794, y: 478, rot: 12 }];
const CL = 196; // largura das cartas no céu
const T_CAI = [M.tres - 0.02, M.tres + 0.14, M.tres + 0.3];
const FLIP3 = M.terceira - 0.06;
const VOA3 = M.percebe + 0.38; // a carta 3 sai pro rastreador (HUD)
const cartaPos = (a: number, i: number) => {
  const C = CARTAS[i], t = T_CAI[i];
  const cai = ir(a, t - 0.32, t, 0, 1, entra);
  const [sx, sy] = amassa(a, [t], 0.14, 0.35);
  const parado = i === 2 && a > FLIP3 - 0.3;
  const rot = parado ? C.rot * (1 - ir(a, FLIP3 - 0.3, FLIP3, 0, 1)) : mix(C.rot - 30 + i * 20, C.rot, cai) + 2 * Math.sin(a * 1.5 + i);
  return { x: C.x, y: mix(160, C.y, cai) + (parado ? 0 : 5 * Math.sin(a * 1.8 + i)), rot, sx, sy, k: cai };
};
const cenaCartas = (a: number, close: boolean) => {
  const dorme = ir(a, M.dorme3 - 0.05, M.dorme3 + 0.25, 0, 1);
  const kLuz = ir(a, M.deus - 0.15, M.deus + 0.3, 0, 1) * (1 - ir(a, M.dorme3 - 0.2, M.dorme3 + 0.3, 0, 0.6));
  const verso3 = ir(a, FLIP3, FLIP3 + 0.32, 0, 1, Easing.inOut(Easing.quad));
  // provocação: o olho quase abre no "percebe" e fecha de novo
  const abre3 = 0.22 * bump(a, M.percebe + 0.12, 0.1, 0.3);
  const foco = close ? ir(a, P7, P7 + 0.3, 0, 0.45) : 0;
  const ronco = 1 + 0.012 * Math.sin(a * 3.2) * dorme;
  return (
    <>
      <DefsG />
      <g transform={`translate(540 1240) scale(1 ${ronco.toFixed(4)}) translate(-540 -1240)`}>
        <Casa a={a} id={close ? "gg7" : "gg6"} janelas={[1 - dorme, 1 - dorme, 1 - dorme]} fumaca={0} luaK={0.93}
          noCeu={<g transform="translate(540 300)"><LuzDeus a={a} k={kLuz * 0.8} r={130} /></g>}
          naFrente={<g>
            <Luzinha a={a} k={1} />
            {/* a casa dorme: pálpebras nas janelas + ronco pela chaminé */}
            {dorme > 0.01 && [0, 2].map((j) => {
              const J = CASA.janelas[j] as { x: number; y: number; w: number; h: number };
              const yy = J.y + J.h * 0.5;
              return (
                <g key={j} opacity={dorme} stroke={L} strokeLinecap="round" fill="none">
                  <path d={`M${J.x + 14} ${yy - 6} Q${J.x + J.w / 2} ${yy + 34} ${J.x + J.w - 14} ${yy - 6}`} strokeWidth={8} />
                  {[0.25, 0.5, 0.75].map((t, i) => <path key={i} d={`M${J.x + J.w * t} ${yy + 12 + (i === 1 ? 6 : 0)} l${(t - 0.5) * 20} 18`} strokeWidth={6} />)}
                </g>
              );
            })}
            {dorme > 0.01 && <g transform={`translate(${CASA.chamine[0] + 10} ${CASA.chamine[1] - 20})`} opacity={dorme}><Zzz a={a} s={1.4} /></g>}
          </g>} />
      </g>
      {foco > 0 && <rect x={-300} y={-300} width={1680} height={2520} fill="#0d1030" opacity={foco} />}
      {/* cartas */}
      {CARTAS.map((_, i) => {
        if (a < T_CAI[i] - 0.34) return null;
        if (i === 2 && close && a >= VOA3) return null;
        const p = cartaPos(a, i);
        return (
          <g key={i} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.rot)}) scale(${f1(p.sx)} ${f1(p.sy)})`} filter="url(#t2)">
            <Carta n={i + 1} larg={CL} verso={i === 2 ? verso3 : 0} abre={abre3} a={a} id={`gg${close ? "7" : "6"}c${i}`} />
          </g>
        );
      })}
      {/* "?" dourado rodando em volta da carta 3 */}
      {close && a > M.terceira + 0.3 && a < VOA3 && (() => {
        const k = ir(a, M.terceira + 0.3, M.terceira + 0.7, 0, 1);
        const g = (a - M.terceira) * 2.6;
        const p = cartaPos(a, 2);
        return <g transform={`translate(${f1(p.x + Math.cos(g) * 142)} ${f1(p.y - 60 + Math.sin(g) * 120)}) rotate(${f1(12 * Math.sin(g))})`}><InterrogacaoDourada k={k} a={a} s={0.3} /></g>;
      })()}
    </>
  );
};
const camCartas: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.07, linear), 540, ir(a, de, ate, 980, 950, linear)];
const camCarta3 = (a: number): Cam => {
  const p = ir(a, P7, VOA3, 0, 1, linear);
  const C = CARTAS[2];
  return [mix(2.05, 2.15, p), C.x, C.y];
};

// ------------------------------------------------------------------ g8 · "Um: ele manda acampar."
const cenaUm = (a: number) => {
  const raio = ir(a, M.ele - 0.05, M.acampar - 0.05, 0, 1, Easing.inOut(Easing.quad));
  const flare = bump(a, HIT_ACA, 0.06, 0.6);
  const kLuz = ir(a, M.ele - 0.3, M.ele, 0, 1) * (1 - ir(a, HIT_ACA + 0.2, HIT_ACA + 0.7, 0, 1));
  const top: Pt = [560, 250];
  const pt: Pt = [mix(top[0], PORTA_LUZ[0], raio), mix(top[1], PORTA_LUZ[1], raio)];
  return (
    <>
      <DefsG />
      <Casa a={a} id="gg8" janelas={[0, 0, 0]}
        noCeu={<g transform={`translate(${top[0]} ${top[1]})`}><LuzDeus a={a} k={kLuz * 0.9} r={120} /></g>}
        naFrente={<g>
          {raio > 0 && kLuz > 0.01 && (
            <g strokeLinecap="round" opacity={kLuz}>
              <path d={`M${top[0]} ${top[1]} L${f1(pt[0])} ${f1(pt[1])}`} stroke="#ffe39a" strokeWidth={36} opacity={0.35} />
              <path d={`M${top[0]} ${top[1]} L${f1(pt[0])} ${f1(pt[1])}`} stroke="#fff6d6" strokeWidth={10} />
              <g transform={`translate(${f1(pt[0])} ${f1(pt[1])}) rotate(${f1(a * 200)})`}><Cintila r={26} /></g>
            </g>
          )}
          <Luzinha a={a} k={1} flare={flare} />
          {flare > 0 && <Brilhos a={a} pts={[[PORTA_LUZ[0] - 90, PORTA_LUZ[1] - 120, 22 * flare], [PORTA_LUZ[0] + 100, PORTA_LUZ[1] - 80, 18 * flare], [PORTA_LUZ[0] + 40, PORTA_LUZ[1] - 190, 16 * flare]]} />}
        </g>} />
    </>
  );
};
const camUm = (a: number): Cam => {
  const p = ir(a, P8, M.acampar, 0, 1, linear);
  const pu = ir(a, HIT_ACA - 0.06, HIT_ACA + 0.25, 0, 1, Easing.out(Easing.back(1.4)));
  const [tx, ty] = tremor(a, [HIT_ACA], 18, 0.4);
  return [mix(1.18, 1.26, p) + 0.22 * pu, mix(540, 590, pu) + tx, mix(1060, 1120, pu) + ty];
};

// ------------------------------------------------------------------ g9 · "O anjo do Senhor acampa ao redor dos que o temem."
const SD = ANJO_REF.sentadoDesce;
const MAO_LANT: Pt = [ANJO_REF.maos.lanterna[1][0], ANJO_REF.maos.lanterna[1][1] + SD];
/** o anjo de vigia sentado na porta */
const AnjoPorta: React.FC<{ a: number; id: string; k?: number; asas?: number; acena?: number; expr?: AnjoProps["expr"]; vira?: number; olhar?: Pt; brilho?: number; ss?: Pt; x?: number; y?: number; s?: number; lanterna?: boolean; caneca?: boolean }> = ({
  a, id, k = 1, asas = 0, acena = 0, expr = "atento", vira = 0, olhar, brilho = 0, ss = [1, 1], x = CASA.anjoPorta[0], y = CASA.anjoPorta[1], s = ESC_ANJO, lanterna = true, caneca = false,
}) => {
  if (k <= 0.01) return null;
  const maoE: Pt = caneca ? [ANJO_REF.maos.caneca[0][0], ANJO_REF.maos.caneca[0][1] + SD] : acena > 0 ? [-112 + 10 * Math.sin(a * 16) * acena, -200 + 10 * Math.cos(a * 16)] : [-62, -70];
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s * k * ss[0])} ${f1(s * k * ss[1])})`} filter="url(#t2)">
      <Anjo id={id} pose="sentado" expr={expr} a={a} asasAbertas={asas} bate={asas > 0.5 ? 0.3 * Math.sin(a * 6) : 0} brilho={brilho} vira={vira} olhar={olhar}
        piscar={pisca(a, 2)} maoE={maoE} objE={caneca ? <Caneca a={a} espelha /> : undefined}
        maoD={lanterna ? MAO_LANT : [62, -70]} objD={lanterna ? <Lanterna a={a} brilho={200} id={`${id}l`} /> : undefined} />
    </g>
  );
};
const ANEL = { cx: 540, cy: 1268, rx: 500, ry: 150 };
const cenaAnjo = (a: number) => {
  const T_REV = M.anjo - 0.03;
  const kAnjo = pk(a, T_REV, 0.4);
  const [sx, sy] = amassa(a, [T_REV + 0.12], 0.18, 0.35);
  const bloom = a >= T_REV - 0.05 ? ir(a, T_REV - 0.05, T_REV + 0.45, 0, 1, sai) : -1;
  const acena = ir(a, M.anjo + 0.12, M.anjo + 0.25, 0, 1) * (1 - ir(a, M.senhor + 0.3, M.acampa, 0, 1));
  const asas = ir(a, M.acampa, M.acampa + 0.45, 0, 1, Easing.out(Easing.back(1.4)));
  const kAnel = ir(a, M.acampa + 0.15, M.redor + 0.4, 0, 1, Easing.inOut(Easing.quad));
  const temem = bump(a, M.temem + 0.05, 0.1, 0.7);
  const janela = ir(a, M.temem - 0.05, M.temem + 0.3, 0, 0.55);
  const anelTras = `M${ANEL.cx - ANEL.rx} ${ANEL.cy} A${ANEL.rx} ${ANEL.ry} 0 0 1 ${ANEL.cx + ANEL.rx} ${ANEL.cy}`;
  const anelFrente = `M${ANEL.cx + ANEL.rx} ${ANEL.cy} A${ANEL.rx} ${ANEL.ry} 0 0 1 ${ANEL.cx - ANEL.rx} ${ANEL.cy}`;
  const kF = c01((kAnel - 0.5) * 2);
  return (
    <>
      <DefsG />
      <Casa a={a} id="gg9" janelas={[janela, janela, janela]}
        noQuintal={<g>
          {/* cúpula de luz por cima da casa */}
          {kAnel > 0.01 && <Glow id="ggCup" cx={540} cy={1000} rx={600} ry={560} cor="#ffe39a" op={0.45 * kAnel + 0.25 * temem} />}
          {/* metade de trás do anel (mais fina, "atrás" da casa) */}
          {kAnel > 0.01 && (
            <g fill="none" strokeLinecap="round" opacity={0.55}>
              <path d={anelTras} stroke="#e0a53a" strokeWidth={18} pathLength={1} strokeDasharray={`${c01(kAnel * 2)} 1`} />
              <path d={anelTras} stroke="#fff3c4" strokeWidth={7} pathLength={1} strokeDasharray={`${c01(kAnel * 2)} 1`} />
            </g>
          )}
          {bloom >= 0 && bloom < 1 && <circle cx={PORTA_LUZ[0] - 30} cy={PORTA_LUZ[1] - 70} r={40 + 260 * bloom} fill="#fff6d6" opacity={0.85 * (1 - bloom)} />}
          {a < T_REV && <Luzinha a={a} k={1} flare={ir(a, P9, T_REV, 0, 0.8)} />}
          <AnjoPorta a={a} id="gg9a" k={kAnjo} ss={[sx, sy]} asas={asas} acena={acena} expr={acena > 0.3 ? "sorri" : asas > 0.2 ? "feliz" : "atento"} brilho={0.5 * asas + 0.5 * temem} />
        </g>}
        naFrente={<g>
          {/* frente do anel (por cima de tudo) */}
          {kAnel > 0.01 && (
            <g fill="none" strokeLinecap="round">
              <path d={anelFrente} stroke="#ffe39a" strokeWidth={70} opacity={0.25 * kF} pathLength={1} strokeDasharray={`${kF} 1`} />
              <path d={anelFrente} stroke="#e0a53a" strokeWidth={26} pathLength={1} strokeDasharray={`${kF} 1`} />
              <path d={anelFrente} stroke="#fff3c4" strokeWidth={10} pathLength={1} strokeDasharray={`${kF} 1`} />
              {Array.from({ length: 10 }, (_, i) => {
                const g = (i / 10) * Math.PI * 2 + a * 0.6;
                const kk = c01(kAnel * 10 - i);
                return <g key={i} transform={`translate(${f1(ANEL.cx + Math.cos(g) * ANEL.rx)} ${f1(ANEL.cy + Math.sin(g) * ANEL.ry)}) rotate(${f1(a * 60 + i * 30)})`} opacity={kk * (0.5 + 0.5 * Math.sin(a * 4 + i))}><Cintila r={22} /></g>;
              })}
            </g>
          )}
          {temem > 0.01 && <Brilhos a={a} pts={[[300, 900, 26 * temem], [700, 880, 22 * temem], [460, 760, 30 * temem], [230, 1120, 18 * temem], [780, 1110, 20 * temem]]} />}
        </g>} />
    </>
  );
};
const camAnjo = (a: number): Cam => {
  const p0 = ir(a, P9, M.acampa, 0, 1, linear);
  const ab = ir(a, M.acampa - 0.02, M.redor + 0.35, 0, 1, Easing.inOut(Easing.cubic));
  const p1 = ir(a, M.redor + 0.35, P10, 0, 1, linear);
  return [mix(mix(2.45, 2.6, p0), 1.04, ab) + 0.04 * p1, mix(600, 540, ab), mix(1140, 1050, ab)];
};

// ------------------------------------------------------------------ g10 · "Não é visita." — o anjo de mochila passa correndo
const MOCHILA = "M-34 -10 C-36 -40 -20 -56 0 -56 C20 -56 36 -40 34 -10 L34 46 C34 56 26 62 16 62 L-16 62 C-26 62 -34 56 -34 46 Z";
const runX = (a: number) => {
  const t0 = P10, tPara = M.visita - 0.12, tSai = M.visita + 0.5;
  if (a < tPara) return ir(a, t0, tPara, -180, 270, Easing.out(Easing.quad));
  if (a < tSai) return 270 + 12 * ir(a, tPara, tPara + 0.12, 0, 1, sai);
  return ir(a, tSai, tSai + 0.4, 282, 1320, Easing.in(Easing.quad));
};
const cenaVisita = (a: number) => {
  const x = runX(a);
  const tPara = M.visita - 0.12, tSai = M.visita + 0.5;
  const correndo = a < tPara || a > tSai;
  const y = 1500 - (correndo ? Math.abs(Math.sin(a * 17)) * 18 : 0);
  const incl = correndo ? 12 : -6 * ir(a, tPara, tPara + 0.1, 1, 0) + 0;
  const acena = !correndo;
  const balanca = ir(a, M.visita + 0.05, M.visita + 0.15, 0, 1) * (1 - ir(a, tSai + 0.3, tSai + 0.5, 0, 1));
  const olhaX = c01((x - 150) / 900) * 2 - 1;
  const RS = 0.78;
  return (
    <>
      <DefsG />
      <Casa a={a} id="gg10" janelas={[0, 0, 0]}
        noQuintal={<AnjoPorta a={a} id="gg10a" expr={balanca > 0.3 ? "firme" : "atento"} vira={balanca > 0 ? 0.6 * Math.sin(a * 16) * balanca : olhaX * 0.4} olhar={[olhaX * 5, 2]} />}
        naFrente={<g>
          {/* rabiscos de velocidade e poeira */}
          {correndo && (
            <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={0.7}>
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M${f1(x - 110 - i * 14)} ${f1(y - 70 - i * 46)} l${-120 - (i % 2) * 50} 0`} />)}
            </g>
          )}
          {(a > tPara - 0.05 && a < tPara + 0.4) && [0, 1, 2].map((i) => {
            const k = ir(a, tPara - 0.05, tPara + 0.4, 0, 1);
            return <circle key={i} cx={x - 40 - i * 36 - 40 * k} cy={y - 10 - i * 8 - 20 * k} r={16 + 14 * k} fill="#c9d0ec" stroke="#2c3766" strokeWidth={3} opacity={1 - k} />;
          })}
          <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(incl)}) scale(${RS})`} filter="url(#t2)">
            {/* mochila nas costas (aparece atrás do ombro esquerdo) */}
            <g transform="translate(-56 -150) rotate(-8)">
              <path d={MOCHILA} fill="#d8794f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
              <path d="M-34 -4 C-10 6 10 6 34 -4 L34 14 C10 24 -10 24 -34 14 Z" fill="#b9614a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
              <rect x={-20} y={26} width={40} height={26} rx={6} fill="#b9614a" stroke={L} strokeWidth={4} />
              <path d="M-30 -60 C-40 -90 -10 -96 0 -70" fill="none" stroke="#7a5a48" strokeWidth={7} strokeLinecap="round" />
            </g>
            <Anjo id="gg10r" expr={acena ? "sorri" : "feliz"} a={a} vira={0.45} sombra={!correndo}
              maoE={acena ? [-60, -96] : [-80, -60 + 30 * Math.sin(a * 17)]}
              maoD={acena ? [118 + 10 * Math.sin(a * 18), -222] : [80, -60 - 30 * Math.sin(a * 17)]} />
            {/* alça da mochila no peito */}
            <path d="M-38 -150 C-20 -120 -4 -110 6 -96" fill="none" stroke={L} strokeWidth={13} strokeLinecap="round" />
            <path d="M-38 -150 C-20 -120 -4 -110 6 -96" fill="none" stroke="#b9614a" strokeWidth={6} strokeLinecap="round" />
          </g>
        </g>} />
    </>
  );
};

// ------------------------------------------------------------------ g11 · barraca armada no quintal, a noite inteira
const montaB = (a: number) => kf(a, [[M.barraca - 0.08, 0], [M.barraca + 0.2, 0.22], [M.armada - 0.05, 0.42], [M.armada + 0.32, 0.82], [M.quintal + 0.1, 1]], linear);
/** o anjo continua na porta (igual ao cenasQuarto): lanterna pendurada na barraca e caneca no chão do lado dele */
const PENDURA = M.quintal + 0.12, CANECA_T = M.quintal + 0.4;
const CANECA_CHAO: Pt = [-104, -6]; // coords do anjo (mesmo lugar do cenasQuarto)
const T_NOITE = M.noiteA2 - 0.1;
const cenaBarraca = (a: number) => {
  const m = montaB(a);
  const [bx, by] = amassa(a, [M.barraca + 0.04, M.barraca + 0.13, M.barraca + 0.21], 0.05, 0.2);
  const pendurou = a >= PENDURA;
  const kCan = pk(a, CANECA_T, 0.35);
  const [sx, sy] = amassa(a, [M.armada + 0.3], 0.12, 0.35);
  const noite = ir(a, T_NOITE, T_NOITE + 1.25, 0, 1, linear);
  const luaK = mix(0.22, 0.9, noite);
  return (
    <>
      <DefsG />
      <Casa a={a} id="gg11" janelas={[0, 0, 0]} luaK={luaK}
        noCeu={noite > 0 ? (
          // estrelas girando (time-lapse)
          <g transform={`rotate(${f1(noite * 28)} 540 1500)`} opacity={0.9 * c01(noite * 4) * (1 - c01((noite - 0.9) * 10))}>
            {Array.from({ length: 26 }, (_, i) => {
              const x = hs(i, 11) * 1200 - 60, y = hs(i, 12) * 900 + 40;
              return <path key={i} d={`M${f1(x)} ${f1(y)} a700 700 0 0 1 ${f1(-30 - 40 * noite)} ${f1(6)}`} stroke="#fdf3cf" strokeWidth={2.4 + hs(i, 13) * 2} fill="none" strokeLinecap="round" opacity={0.5} />;
            })}
          </g>
        ) : undefined}
        noQuintal={<g>
          <g transform={`translate(${CASA.quintal[0]} ${CASA.quintal[1]}) scale(${f1(CASA.escalaBarraca * bx)} ${f1(CASA.escalaBarraca * by)})`} filter="url(#t2)">
            <BarracaAnjo monta={m} luz={ir(a, M.armada + 0.1, M.armada + 0.5, 0, 1)} lanterna={pendurou ? ir(a, PENDURA, PENDURA + 0.2, 0, 1) : undefined} a={a} id="gg11b" />
          </g>
          {kCan > 0.01 && (
            <g transform={`translate(${f1(CASA.anjoPorta[0] + CANECA_CHAO[0] * ESC_ANJO)} ${f1(CASA.anjoPorta[1] + CANECA_CHAO[1] * ESC_ANJO)}) scale(${f1(ESC_ANJO * kCan)})`} filter="url(#t2)"><Caneca a={a} espelha /></g>
          )}
          <AnjoPorta a={a} id="gg11a" ss={[sx, sy]} acena={a > M.armada + 0.3 && a < M.quintal + 0.1 ? 1 : 0}
            expr={a > M.armada + 0.3 && a < M.quintal + 0.3 ? "feliz" : "atento"} olhar={a < T_NOITE ? [6, 1] : [0, 0]} vira={a < T_NOITE ? 0.3 : 0} />
        </g>} />
    </>
  );
};
const camBarraca = (a: number): Cam => {
  const p = ir(a, P11, T_NOITE, 0, 1, linear);
  const ab = ir(a, T_NOITE, T_NOITE + 0.6, 0, 1, Easing.inOut(Easing.cubic));
  const p2 = ir(a, T_NOITE + 0.6, FIM, 0, 1, linear);
  return [mix(mix(1.4, 1.48, p), 1.0, ab) + 0.03 * p2, mix(700, 540, ab), mix(1250, 960, ab)];
};
/** relógio pequeno do time-lapse */
const RelogioNoite: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, T_NOITE, 0.3);
  if (k <= 0.01) return null;
  const txt = a < M.inteira ? "23:00" : a < M.inteira + 0.5 ? "03:00" : "05:30";
  const tr = Math.max(bump(a, M.inteira, 0.04, 0.2), bump(a, M.inteira + 0.5, 0.04, 0.2));
  return <g transform={`translate(890 ${372}) scale(${f1(k * (1 + 0.1 * tr))})`} filter="url(#t2)"><RelogioDigital txt={txt} w={170} cor="#ffd27a" /></g>;
};

// ================================================================== HUDs
/** carta 3 voando da cena (close) pro rastreador */
const Carta3Voa: React.FC<{ a: number }> = ({ a }) => {
  if (a < VOA3) return null;
  const cam = camCarta3(VOA3);
  const p = cartaPos(VOA3, 2);
  const p0 = tela(cam, [p.x, p.y]);
  const p1: Pt = [SLOT_X[2], SLOT_Y];
  const v = ir(a, VOA3, VOA3 + 0.42, 0, 1, Easing.inOut(Easing.quad));
  if (v >= 1) return null;
  const [x, y] = arco(a, VOA3, VOA3 + 0.42, p0, p1, 90, Easing.inOut(Easing.quad));
  const larg = mix(CL * cam[0], 60, v);
  return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(mix(p.rot, 3, v) - 25 * Math.sin(v * Math.PI))})`} opacity={1 - c01((v - 0.7) / 0.3)}><Carta n={3} larg={larg} verso={1} a={a} id="ggC3v" /></g>;
};
/** carimbo "1": cai e amassa no "Um", fica um instante e voa pro slot 1 do rastreador */
const VOO1 = M.um + 0.45, ACENDE1 = M.um + 0.78;
const Selo1: React.FC<{ a: number }> = ({ a }) => {
  if (a < M.um - 0.12 || a >= ACENDE1) return null;
  const cai = ir(a, M.um - 0.12, M.um, 0, 1, entra);
  const [sx, sy] = amassa(a, [M.um], 0.2, 0.35);
  const v = ir(a, VOO1, ACENDE1, 0, 1, Easing.inOut(Easing.quad));
  const [x, y] = arco(a, VOO1, ACENDE1, [540, 780], [SLOT_X[0], SLOT_Y], 80, Easing.inOut(Easing.quad));
  const s = mix(mix(2.2, 1, cai), 0.2, v);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(-8 + 8 * v)}) scale(${(s * sx).toFixed(3)} ${(s * sy).toFixed(3)})`} opacity={c01(cai * 2)} filter="url(#tintaFixa)">
      <circle r={150} fill={COR.papelClaro} stroke={L} strokeWidth={8} />
      <circle r={132} fill="none" stroke={VERM} strokeWidth={14} />
      <circle r={110} fill="none" stroke={VERM} strokeWidth={5} />
      <text y={84} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={240} fill={VERM}>1</text>
    </g>
  );
};
const HUD_ACAMPA = (a: number) => {
  const k = pk(a, M.acampar - 0.08, 0.3);
  return (
    <>
      <QuadroImpacto a={a} t={HIT_ACA} x={540} y={520} r={300} />
      <Quadro x={540} y={520} rot={-2.5} k={k} larg={640} linhas={[{ t: "ACAMPA", tam: 176, cor: VERM, k: 1 + 0.12 * bump(a, HIT_ACA, 0.04, 0.35) }]} />
    </>
  );
};

// ================================================================== planos
export const PLANOS_GANCHO: Plano[] = [
  // g1 · "Tua casa fica sozinha quando todo mundo dorme?" — push-in desde o quadro 0; janelas apagam; a névoa preta sobe
  {
    de: P1,
    cam: (a) => [ir(a, P1, P2, 1.0, 1.1, linear), 540, ir(a, P1, P2, 1010, 1040, linear)],
    hud: (a) => <LetreiroGancho a={a} />,
    cena: cenaGancho,
  },
  // g2 · "Não." — rasgo de luz, Jesus desce com dois anjos (único tremor do gancho)
  {
    de: P2, flash: false,
    cam: (a) => {
      const o = ir(a, M.nao - 0.02, M.nao + 0.4, 0, 1, sai);
      const [tx, ty] = tremor(a, [HIT_NAO], 22, 0.45);
      return [mix(1.1, 1.0, o) + 0.05 * bump(a, HIT_NAO, 0.02, 0.25), 540 + tx, mix(1040, 960, o) + ty];
    },
    hud: (a) => <LetreiroNao a={a} />,
    cena: cenaGancho,
  },
  // g3 · "Tá escrito na Bíblia." — anel de luz varre a névoa; Bíblia dourada; Jesus sobe e fica a luzinha na porta
  {
    de: P3, flash: false,
    cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.05, linear) + 0.03 * bump(a, M.biblia, 0.05, 0.35), 540, ir(a, de, ate, 960, 990, linear)],
    hud: (a) => (
      <>
        <LetreiroNao a={a} />
        {a >= M.biblia - 0.04 && <Etiqueta texto="SL 34:7" de={fq(M.biblia - 0.04)} x={540} y={1262} tam={62} rot={-3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: cenaGancho,
  },
  // g4 · "Você acha que quem guarda tua casa à noite é a fechadura." — close da porta, o cadeado metido
  {
    de: P4,
    cam: (a, de) => [ir(a, de, M.esquece, 2.3, 2.5, linear), 480, ir(a, de, M.esquece, 1110, 1100, linear)],
    hud: (a) => (
      <Quadro x={540} y={460} rot={-2} k={pk(a, M.fechadura - 0.08, 0.3) * ir(a, M.esquece - 0.14, M.esquece - 0.04, 1, 0)} larg={760} linhas={[
        { t: "A FECHADURA?", tam: 116, cor: VERM, k: 1 + 0.1 * bump(a, M.fechadura + 0.1, 0.05, 0.3) },
      ]} />
    ),
    cena: cenaPorta,
  },
  // g5 · "Esquece." — peteleco da luzinha: boing, cai sentado, X (hit-stop + tremor)
  {
    de: P5, flash: false,
    cam: (a, de) => {
      const [tx, ty] = tremor(a, [HIT_ESQ], 20, 0.45);
      return [ir(a, de, P6, 2.5, 2.3, linear) + 0.1 * bump(a, HIT_ESQ, 0.02, 0.3), 470 + tx, 1110 + ty];
    },
    hud: (a) => (
      <>
        <QuadroImpacto a={a} t={HIT_ESQ} x={540} y={470} r={280} />
        <Quadro x={540} y={470} rot={-3} k={pk(a, M.esquece - 0.04, 0.3)} larg={620} linhas={[{ t: "ESQUECE.", tam: 160, cor: VERM, k: 1 + 0.1 * bump(a, HIT_ESQ + 0.05, 0.04, 0.35) }]} />
      </>
    ),
    cena: cenaPorta,
  },
  // g6 · "Deus faz três coisas pela tua casa enquanto você dorme." — luz de Deus; três cartas caem; a casa dorme e ronca
  {
    de: P6,
    cam: camCartas,
    cena: (a) => cenaCartas(a, false),
  },
  // g7 · "E a terceira quase ninguém percebe." — close na carta 3: vira, olho fechado, "?"; voa pro rastreador
  {
    de: P7, flash: false,
    cam: (a) => camCarta3(Math.min(a, VOA3)),
    hud: (a) => (
      <>
        <Quadro x={540} y={420} rot={-2} k={pk(a, M.terceira - 0.1, 0.3) * ir(a, VOA3 - 0.1, VOA3 + 0.1, 1, 0)} larg={720} linhas={[
          { t: "A TERCEIRA…", tam: 124, cor: VERM, k: 1 + 0.08 * bump(a, M.terceira + 0.1, 0.05, 0.3) },
          { t: "NINGUÉM PERCEBE", tam: 70, k: pk(a, M.ninguem - 0.08, 0.3) },
        ]} />
        <Rastreador a={a} k={pk(a, VOA3 - 0.05, 0.35)} tem3={VOA3 + 0.4} />
        <Carta3Voa a={a} />
      </>
    ),
    cena: (a) => cenaCartas(a, true),
  },
  // g8 · "Um: ele manda acampar." — carimbo 1, rastreador acende 1; raio dourado até a porta; ACAMPA (hit)
  {
    de: P8,
    cam: camUm,
    hud: (a) => {
      return (
        <>
          <Rastreador a={a} ativo={1} acende={ACENDE1} />
          <Selo1 a={a} />
          {HUD_ACAMPA(a)}
        </>
      );
    },
    cena: cenaUm,
  },
  // g9 · "O anjo do Senhor acampa ao redor dos que o temem." — revelação do anjo; asas; anel de luz em volta da casa
  {
    de: P9, flash: false,
    cam: camAnjo,
    hud: (a) => (
      <>
        <Rastreador a={a} ativo={1} />
        {a >= M.senhor - 0.08 && <Etiqueta texto="SL 34:7" de={fq(M.senhor - 0.08)} x={560} y={520} tam={62} rot={-3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: cenaAnjo,
  },
  // g10 · "Não é visita." — o anjo de mochila passa correndo; VISITA riscada
  {
    de: P10, flash: false,
    cam: (a, de, ate) => [ir(a, de, ate, 1.3, 1.36, linear), 540, 1180],
    hud: (a) => {
      const k = pk(a, M.visita - 0.08, 0.3);
      const x1 = ir(a, M.visita + 0.12, M.visita + 0.24, 0, 1), x2 = ir(a, M.visita + 0.22, M.visita + 0.34, 0, 1);
      return (
        <>
          <Rastreador a={a} ativo={1} />
          <Quadro x={540} y={520} rot={2} k={k} larg={560} linhas={[{ t: "VISITA", tam: 150 }]} />
          {k > 0.5 && (
            <g strokeLinecap="round" fill="none">
              {[[x1, "M300 420 L780 620"], [x2, "M780 420 L300 620"]].map(([kk, d], i) => (
                <g key={i}>
                  <path d={d as string} stroke={L} strokeWidth={34} pathLength={1} strokeDasharray={`${kk} 1`} />
                  <path d={d as string} stroke={VERM} strokeWidth={22} pathLength={1} strokeDasharray={`${kk} 1`} />
                </g>
              ))}
            </g>
          )}
        </>
      );
    },
    cena: cenaVisita,
  },
  // g11 · "É barraca armada no teu quintal, a noite inteira." — barraca monta; o anjo se instala; a noite passa
  {
    de: P11, flash: false,
    cam: camBarraca,
    hud: (a) => (
      <>
        <Rastreador a={a} ativo={1} />
        <RelogioNoite a={a} />
      </>
    ),
    cena: cenaBarraca,
  },
];
void FIM;
