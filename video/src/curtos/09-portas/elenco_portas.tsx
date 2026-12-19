// Curto 09 — ELENCO COMPARTILHADO das portas (ids SVG com prefixo "e9"; todo componente recebe `id` para não colidir).
//   Sombra · SombraRasteja · OlhosNoEscuro · CupulaLuz · PortaClose · RastreadorPortas · Letreiro9 · CarimboRef · FumacaRoxa
//   ExteriorCasa9 (casa do curto 06 + cúpula, no enquadramento CASA9) · CASA9 · SOMBRA_REF · RASTREADOR · PORTA
// Estilo Mascote v2: linha marrom #3b2416, cor chapada, cabeça grande, tremor url(#t2) (precisa de <TintaDefs/> + <Defs2/>).
// A SOMBRA (o diabo) é fumaça roxo-preta: sem rosto humano, só olhos de brasa e sorriso de lua torto. Fofo-sinistro, nunca gore.
// Luz: brilhos são Glow (gradiente radial) — não usar blur bri2/nev2 em forma pequena dentro de url(#t2) (vira caixa dura).
// `a` = tempo (s): tudo que ondula/pisca/sobe anda com ele.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import { CASA, CasinhaNoite, luaNoCeu } from "../06-anjo-na-casa/elenco_casa_cenarios";
import { MaoCasco } from "../05-celular-na-cama/elenco_casal";
import { SOMBRA, BRASA, DOURADO, ir, pk } from "./comum";
import type { Pt } from "./comum";

// ------------------------------------------------------------------ utilidades
const L = "#3b2416";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, q: Pt, t: number): Pt => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const sino = (t: number) => Math.sin(Math.PI * c01(t));
const fr = (v: number) => v - Math.floor(v);
const rad = (d: number) => (d * Math.PI) / 180;
/** hash determinístico 0..1 */
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
/** volta com overshoot (pop) */
const back = (t: number) => { const k = 2.2, u = c01(t) - 1; return 1 + (k + 1) * u * u * u + k * u * u; };
const girar = (p: Pt, deg: number, o: Pt = [0, 0]): Pt => {
  const r = rad(deg), c = Math.cos(r), s = Math.sin(r), x = p[0] - o[0], y = p[1] - o[1];
  return [o[0] + x * c - y * s, o[1] + x * s + y * c];
};
const P = (p: Pt) => `${f1(p[0])} ${f1(p[1])}`;
const estrela4 = (R: number) =>
  `M0 ${f1(-R)} Q${f1(R * 0.18)} ${f1(-R * 0.18)} ${f1(R)} 0 Q${f1(R * 0.18)} ${f1(R * 0.18)} 0 ${f1(R)} Q${f1(-R * 0.18)} ${f1(R * 0.18)} ${f1(-R)} 0 Q${f1(-R * 0.18)} ${f1(-R * 0.18)} 0 ${f1(-R)} Z`;
/** caminho suave passando pelos pontos médios (fechado ou aberto) */
const suave = (p: Pt[], fechado = true) => {
  const n = p.length;
  const m = (i: number) => mixP(p[i % n], p[(i + 1) % n], 0.5);
  if (fechado) {
    let d = `M${P(m(n - 1))}`;
    for (let i = 0; i < n; i++) d += ` Q${P(p[i])} ${P(m(i))}`;
    return d + " Z";
  }
  let d = `M${P(p[0])}`;
  for (let i = 1; i < n - 1; i++) d += ` Q${P(p[i])} ${P(m(i))}`;
  return d + ` L${P(p[n - 1])}`;
};
/**
 * Contorno de FUMAÇA: polígono fechado → lóbulos (bolhas, como a lã do estilo) que ondulam com o tempo.
 * `lobo` = tamanho de cada bolha (px); `amp` = quanto ela estufa; `ampY(y)` multiplica a estufada conforme a altura.
 */
const fumacaPath = (pts: Pt[], lobo: number, a: number, amp = 0.42, seed = 0, ampY?: (y: number) => number) => {
  const n = pts.length;
  let area = 0;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; }
  const sg = area > 0 ? 1 : -1;
  let d = `M${P(pts[0])}`;
  let k = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n];
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const nb = Math.max(1, Math.round(len / lobo));
    const dx = (q[0] - p[0]) / len, dy = (q[1] - p[1]) / len;
    const nx = sg * dy, ny = -sg * dx;
    for (let j = 0; j < nb; j++) {
      const b1 = mixP(p, q, (j + 1) / nb), mid = mixP(p, q, (j + 0.5) / nb);
      const h = (len / nb) * amp * (0.72 + 0.28 * Math.sin(a * 2.3 + k * 1.7 + seed)) * (ampY ? ampY(mid[1]) : 1);
      d += ` Q${f1(mid[0] + nx * h)} ${f1(mid[1] + ny * h)} ${P(b1)}`;
      k++;
    }
  }
  return d + " Z";
};
/** tubo afinando de w0 a w1 ao longo de uma curva quadrática (braço de fumaça) */
const tubo = (p0: Pt, c: Pt, p1: Pt, w0: number, w1: number, a: number, seed = 0) => {
  const N = 9, esq: Pt[] = [], dir: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0];
    const y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1];
    const tx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
    const ty = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
    const l = Math.hypot(tx, ty) || 1;
    const w = (mix(w0, w1, t) / 2) * (1 + 0.1 * Math.sin(a * 3.1 + t * 7 + seed));
    esq.push([x - (ty / l) * w, y + (tx / l) * w]);
    dir.push([x + (ty / l) * w, y - (tx / l) * w]);
  }
  return suave([...esq, ...dir.reverse()], true);
};

// paleta da fumaça
const ROXO_L = "#6d4f9c"; // contraluz roxa (borda iluminada)
const ROXO_F = "#3b2d55"; // tufo de fumaça
const ROXO_A = "#7a55c0"; // aura
const LUA = "#f7e9bf"; // sorriso de lua
const BRASA_C = "#ffd98a"; // miolo do olho
const OURO_L = "#fff1b8", OURO_E = "#c98a1a", OURO_M = "#ffd36b";

/** forma de fumaça com contraluz roxa (de cima-esquerda) e, se `brilho`, contraluz dourada do lado de +x (a luz da cúpula) */
const FormaF: React.FC<{ d: string; id: string; brilho?: number; fill?: string; rim?: number; sw?: number }> = ({ d, id, brilho = 0, fill = SOMBRA, rim = 1, sw = 4 }) => (
  <g>
    <clipPath id={id}><path d={d} /></clipPath>
    <path d={d} fill={fill} />
    <g clipPath={`url(#${id})`}>
      <path d={d} fill="none" stroke={ROXO_L} strokeWidth={18} opacity={0.8 * rim} transform="translate(7 9)" />
      {brilho > 0.01 && <path d={d} fill="none" stroke={OURO_M} strokeWidth={22} opacity={0.85 * c01(brilho)} transform="translate(-10 3)" />}
    </g>
    <path d={d} fill="none" stroke={L} strokeWidth={sw} strokeLinejoin="round" />
  </g>
);

// ================================================================== FUMAÇA ROXA
/** Tufos de fumaça roxa que sobem e somem (loop com `a`). Origem = de onde saem. `k` 0..1 = quanta fumaça; `s` = tamanho. */
export const FumacaRoxa: React.FC<{ a: number; x?: number; y?: number; k?: number; s?: number; n?: number; sobe?: number; espalha?: number; id?: string }> = ({
  a, x = 0, y = 0, k = 1, s = 1, n = 5, sobe = 190, espalha = 50, id = "e9fr",
}) => {
  if (k <= 0.01) return null;
  const sd = id.length * 7.3;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s)})`}>
      {Array.from({ length: n }, (_, i) => {
        const ph = fr(a * 0.55 + i / n + hs(i, sd) * 0.3);
        const px = (hs(i, sd + 1) - 0.5) * espalha + Math.sin(ph * 5 + i * 2) * 16 + ph * 22;
        const py = -ph * sobe;
        const r = 14 + 30 * ph;
        const op = k * (ph < 0.15 ? ph / 0.15 : 1 - (ph - 0.15) / 0.85);
        if (op <= 0.01) return null;
        return (
          <g key={i} transform={`translate(${f1(px)} ${f1(py)})`} opacity={op}>
            <path d={fumacaPath([[-r, 0], [-r * 0.5, -r * 0.85], [r * 0.5, -r * 0.85], [r, 0], [r * 0.5, r * 0.8], [-r * 0.5, r * 0.8]], r * 0.7, a, 0.5, i + sd)}
              fill={i % 2 ? "#4e3d72" : "#5f4b88"} stroke={L} strokeWidth={2.6} strokeLinejoin="round" opacity={0.92} />
            <path d={`M${f1(-r * 0.45)} ${f1(-r * 0.2)} q${f1(r * 0.3)} ${f1(-r * 0.35)} ${f1(r * 0.6)} ${f1(-r * 0.1)}`} stroke="#8f74c4" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== SOMBRA (o diabo)
export type PoseSombra = "pe" | "golpe" | "espia" | "rasteja" | "estende" | "ri" | "recua";
type Geo = { H: number; incl: number; cab: Pt; inclCab: number; maoF: Pt; cF: Pt; maoT: Pt; cT: Pt; olhar: number; boca: "lua" | "aberta" | "careta"; olho: "brasa" | "ri" | "aperta" };
/** geometria de cada pose (s = 1, virada pra +x, antes da inclinação) */
const GEO: Record<PoseSombra, Geo> = {
  pe: { H: 620, incl: 0, cab: [0, -462], inclCab: 0, maoF: [172, -150], cF: [196, -262], maoT: [-172, -150], cT: [-196, -262], olhar: 0, boca: "lua", olho: "brasa" },
  golpe: { H: 620, incl: 12, cab: [6, -462], inclCab: 6, maoF: [200, -400], cF: [150, -392], maoT: [-120, -180], cT: [-160, -270], olhar: 5, boca: "lua", olho: "brasa" },
  espia: { H: 620, incl: 22, cab: [16, -456], inclCab: 12, maoF: [200, -476], cF: [232, -360], maoT: [-124, -168], cT: [-158, -262], olhar: 7, boca: "lua", olho: "brasa" },
  rasteja: { H: 360, incl: 5, cab: [10, -212], inclCab: 4, maoF: [300, -8], cF: [238, -92], maoT: [196, -6], cT: [120, -70], olhar: 6, boca: "lua", olho: "brasa" },
  estende: { H: 620, incl: 8, cab: [4, -462], inclCab: 4, maoF: [372, -322], cF: [252, -336], maoT: [-164, -168], cT: [-190, -262], olhar: 6, boca: "lua", olho: "brasa" },
  ri: { H: 620, incl: -7, cab: [0, -466], inclCab: -10, maoF: [72, -222], cF: [176, -252], maoT: [-64, -232], cT: [-176, -262], olhar: 0, boca: "aberta", olho: "ri" },
  recua: { H: 620, incl: -15, cab: [-4, -460], inclCab: -9, maoF: [196, -468], cF: [204, -326], maoT: [-212, -404], cT: [-206, -300], olhar: -3, boca: "careta", olho: "aperta" },
};
const pescoco = (H: number) => -(H - 250);
/** ponto da pose (coords locais s = 1, vira = 1) já com a inclinação do corpo (e da cabeça, se `cabeca`) */
const pontoSombra = (pose: PoseSombra, p: Pt, cabeca = false): Pt => {
  const g = GEO[pose];
  const q = cabeca ? girar(p, g.inclCab, [0, pescoco(g.H)]) : p;
  return girar(q, g.incl);
};
const POSES: PoseSombra[] = ["pe", "golpe", "espia", "rasteja", "estende", "ri", "recua"];
const porPose = (fn: (p: PoseSombra) => Pt) => Object.fromEntries(POSES.map((p) => [p, fn(p)])) as Record<PoseSombra, Pt>;

/**
 * Pontos de referência da Sombra (coords LOCAIS: origem = base no chão, s = 1, vira = 1 → multiplique por s e espelhe x se vira = −1).
 * Tela: [x + px·s·vira, y + py·s]. `garra` = ponta da mão da frente (a que bate/estende); `garraTras` = a outra.
 */
export const SOMBRA_REF = {
  altura: 620,
  alturaRasteja: 360,
  pe: [0, 0] as Pt,
  /** largura da poça de fumaça no chão (±) */
  poca: 240,
  cabeca: porPose((p) => pontoSombra(p, GEO[p].cab, true)),
  olhos: porPose((p) => pontoSombra(p, [GEO[p].cab[0] + 12, GEO[p].cab[1] - 6], true)),
  boca: porPose((p) => pontoSombra(p, [GEO[p].cab[0] + 12, GEO[p].cab[1] + 46], true)),
  garra: porPose((p) => { const g = GEO[p]; const d = Math.hypot(g.maoF[0] - g.cF[0], g.maoF[1] - g.cF[1]) || 1; return pontoSombra(p, [g.maoF[0] + ((g.maoF[0] - g.cF[0]) / d) * 52, g.maoF[1] + ((g.maoF[1] - g.cF[1]) / d) * 52]); }),
  mao: porPose((p) => pontoSombra(p, GEO[p].maoF)),
  garraTras: porPose((p) => pontoSombra(p, GEO[p].maoT)),
} as const;

export type SombraProps = {
  a: number;
  pose?: PoseSombra;
  s?: number;
  /** brilho dos olhos 0..1 */
  olhos?: number;
  /** tamanho do sorriso 0..1 */
  sorriso?: number;
  /** garras abertas 0..1 (ataque) */
  garra?: number;
  /** mão da frente queimada soltando fumaça 0..1 */
  queimada?: number;
  /** 1 = olha pra direita (+x), −1 = pra esquerda */
  vira?: 1 | -1;
  opacidade?: number;
  /** contraluz dourada do lado que ela olha (luz da cúpula) 0..1 */
  brilho?: number;
  /** aura roxa em volta 0..1 */
  aura?: number;
  id?: string;
};

/** olho de brasa (direito; o esquerdo vai espelhado) */
const OlhoBrasa: React.FC<{ k: number; tipo: Geo["olho"]; olhar: number; lado: 1 | -1 }> = ({ k, tipo, olhar, lado }) => {
  const c = cor("#6a2a24", BRASA, k);
  if (tipo === "ri") return <g transform={`scale(${lado} 1)`}><path d="M-22 6 Q0 -16 22 6" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-22 6 Q0 -16 22 6" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
  const sy = tipo === "aperta" ? 0.5 : 1;
  return (
    <g transform={`scale(${lado} ${sy})`}>
      <path d="M-26 5 Q-4 -9 26 -15 Q29 6 9 13 Q-15 16 -26 5 Z" fill={c} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {k > 0.05 && <ellipse cx={4 + olhar * lado} cy={1} rx={9} ry={6.5} fill={BRASA_C} opacity={k} />}
      {k > 0.05 && <circle cx={10 + olhar * lado} cy={-3} r={2.6} fill="#fffaf0" opacity={k} />}
    </g>
  );
};

/** boca de lua torta (clara) */
const BocaLua: React.FC<{ tipo: Geo["boca"]; k: number; a: number }> = ({ tipo, k, a }) => {
  if (tipo === "careta") {
    const d = "M-42 4 L-26 -7 L-9 6 L8 -7 L25 6 L42 -5";
    return <g><path d={d} stroke={L} strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke={LUA} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>;
  }
  if (tipo === "aberta") {
    const ab = 44 + 8 * Math.sin(a * 18);
    return (
      <g transform="rotate(-7)">
        <path d={`M-50 -8 Q0 ${f1(ab + 14)} 52 -14 Q2 0 -50 -8 Z`} fill={LUA} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d={`M-36 -1 Q0 ${f1(ab)} 40 -6 Q2 10 -36 -1 Z`} fill="#3a1222" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-10 12 L-4 22 L2 13 Z M14 10 L20 20 L25 9 Z" fill={LUA} />
      </g>
    );
  }
  const kk = c01(k);
  return (
    <g transform={`rotate(-9) scale(${f1(0.55 + 0.45 * kk)} 1)`}>
      <path d={`M-48 -6 Q0 ${f1(16 + 22 * kk)} 50 -16 Q6 ${f1(4 + 12 * kk)} -48 -6 Z`} fill={LUA} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {/* um dentinho de lado (fofo-sinistro) */}
      <path d={`M22 ${f1(2 + 6 * kk)} L27 ${f1(13 + 6 * kk)} L32 ${f1(0 + 5 * kk)} Z`} fill={LUA} stroke={L} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
};

/** mão em garra de fumaça. Origem = punho; aponta pra +x (gire com `ang`). */
const Garra: React.FC<{ ang: number; garra: number; queimada: number; a: number; id: string; brilho: number }> = ({ ang, garra, queimada, a, id, brilho }) => {
  const sp = 1 + 0.5 * c01(garra), Lf = 52 + 26 * c01(garra);
  const fill = cor(SOMBRA, "#4a2026", queimada * 0.8);
  const dedo = (phi: number, l: number, k: number) => (
    <g key={k} transform={`rotate(${f1(phi)})`}>
      <path d={`M16 -13 C${f1(l * 0.45)} -17 ${f1(l * 0.85)} -11 ${f1(l + 18)} 8 C${f1(l * 0.75)} 1 ${f1(l * 0.4)} 8 16 13 Z`} fill={fill} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      <path d={`M${f1(l * 0.5)} -9 C${f1(l * 0.8)} -7 ${f1(l + 6)} -2 ${f1(l + 13)} 4`} stroke={brilho > 0.3 ? OURO_M : ROXO_L} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  );
  const palma = fumacaPath([[-30, -6], [-9, -36], [24, -33], [40, 0], [24, 33], [-9, 36]], 22, a, 0.38, 5);
  return (
    <g transform={`rotate(${f1(ang)})`}>
      {queimada > 0.01 && <Glow id={`${id}q`} cx={30} cy={0} rx={110} cor={BRASA} op={0.5 * queimada} />}
      {dedo(-40 * sp, Lf * 0.92, 0)}
      {dedo(-6 * sp, Lf, 1)}
      {dedo(28 * sp, Lf * 0.9, 2)}
      {dedo(-86 * sp, Lf * 0.6, 3)}
      <FormaF d={palma} id={`${id}p`} fill={fill} brilho={brilho} rim={0.8} sw={3.6} />
    </g>
  );
};

/**
 * A SOMBRA — o diabo como silhueta de FUMAÇA roxo-preta. Origem = base (no chão). Altura ≈ 620 em s = 1 (rasteja ≈ 360).
 * Cabeça grande e redonda com chifrinhos de fumaça, olhos de brasa (com brilho) e sorriso de lua torto; mãos em garra;
 * a parte de baixo vira uma poça de fumaça que ondula. Pontos úteis em SOMBRA_REF.
 */
export const Sombra: React.FC<SombraProps> = ({
  a, pose = "pe", s = 1, olhos = 1, sorriso = 1, garra = 0, queimada = 0, vira = 1, opacidade = 1, brilho = 0, aura = 1, id = "e9sb",
}) => {
  const g = GEO[pose];
  const H = g.H, n = pescoco(H);
  const resp = Math.sin(a * 2.1);
  const treme = pose === "ri" ? Math.sin(a * 21) * 2.4 : 0;
  const incl = g.incl + treme + 0.8 * resp;
  const ic = g.inclCab + (pose === "ri" ? Math.sin(a * 10.5) * 4 : 0) + 1.2 * Math.sin(a * 1.3);
  const oF: Pt = [108, n + 42], oT: Pt = [-108, n + 42];
  const w = (i: number) => Math.sin(a * 1.7 + i * 1.3) * 7;
  const rz = H / 620;
  // corpo: ombros largos, cintura fina e a fumaça abrindo no chão
  const corpoPts: Pt[] = [
    [-60, n], [60, n], [118, n + 44], [102, n + 112 * rz], [62, -172 * rz], [76 + w(1), -100 * rz], [150 + w(2), -42], [238 + w(3), -10], [130, 6], [0, 2],
    [-130, 8], [-242 + w(4), -12], [-150 + w(5), -44], [-80 + w(6), -104 * rz], [-64, -172 * rz], [-104, n + 112 * rz], [-118, n + 44],
  ];
  const corpo = fumacaPath(corpoPts, 44, a, 0.42, 1, (y) => 0.3 + 0.7 * c01((y - n) / -n));
  // cabeça: redonda e grande, bochechas largas
  const cab = g.cab;
  const cabPts: Pt[] = Array.from({ length: 16 }, (_, i) => {
    const t = (i / 16) * Math.PI * 2;
    return [cab[0] + 146 * Math.cos(t) * (1 + 0.05 * Math.sin(t)), cab[1] + 124 * Math.sin(t) + (Math.sin(t) > 0 ? 6 : 0) + 1.5 * resp];
  });
  const cabeca = fumacaPath(cabPts, 66, a, 0.2, 3);
  // chifrinhos de fumaça
  const chifre = (l: 1 | -1) => {
    const bx = cab[0] + l * 62, by = cab[1] - 100;
    const o = Math.sin(a * 2 + l) * 3;
    return `M${f1(bx - l * 22)} ${f1(by + 8)} C${f1(bx - l * 18)} ${f1(by - 32)} ${f1(bx + l * 4 + o)} ${f1(by - 58)} ${f1(bx + l * 34 + o)} ${f1(by - 72)} C${f1(bx + l * 22)} ${f1(by - 50)} ${f1(bx + l * 20)} ${f1(by - 24)} ${f1(bx + l * 22)} ${f1(by + 8)} Z`;
  };
  const braco = (o: Pt, c: Pt, m: Pt, sd: number) => tubo(o, c, m, 60, 34, a, sd);
  const angF = (Math.atan2(g.maoF[1] - g.cF[1], g.maoF[0] - g.cF[0]) * 180) / Math.PI;
  const angT = (Math.atan2(g.maoT[1] - g.cT[1], g.maoT[0] - g.cT[0]) * 180) / Math.PI;
  const ok = c01(olhos);
  const olhoX = 48, olhoY = -4, faceX = 12 + g.olhar * 0.6;
  // redemoinhos de fumaça dentro do corpo
  const redem = [0, 1, 2].map((i) => {
    const ph = fr(a * 0.22 + i / 3);
    const x = [-40, 50, -10][i], y = n + 80 + i * 90 * rz - ph * 40;
    return <path key={i} d={`M${f1(x - 22)} ${f1(y)} c0 -18 30 -22 34 -4 c3 12 -12 18 -18 10`} stroke={ROXO_L} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.45 * sino(ph)} />;
  });
  // tufos que se desprendem e sobem
  const tufos = Array.from({ length: 7 }, (_, i) => {
    const ph = fr(a * 0.32 + i / 7 + hs(i, 4) * 0.2);
    const x = mix(-150, 150, hs(i, 5)) + Math.sin(ph * 6 + i) * 20 + ph * 30;
    const y = -H * (0.25 + 0.5 * hs(i, 6)) - ph * H * 0.55;
    const r = 8 + 14 * ph;
    const op = 0.9 * sino(ph);
    return op < 0.02 ? null : <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={i % 2 ? ROXO_F : SOMBRA} stroke={L} strokeWidth={2.4} opacity={op} />;
  });
  const faiscas = Array.from({ length: 6 }, (_, i) => {
    const ph = fr(a * 0.5 + i / 6 + hs(i, 8) * 0.4);
    const x = mix(-170, 170, hs(i, 9)) + Math.sin(ph * 8 + i) * 12;
    const y = -20 - ph * H * 0.9;
    return <circle key={i} cx={f1(x)} cy={f1(y)} r={3.2} fill={i % 3 ? "#b48cff" : BRASA} opacity={0.8 * sino(ph) * ok} />;
  });
  // poça de fumaça no chão
  const pocaW = pose === "rasteja" ? 300 : 240;
  const pocaPts: Pt[] = Array.from({ length: 12 }, (_, i) => {
    const t = (i / 12) * Math.PI * 2;
    return [pocaW * Math.cos(t) * (1 + 0.08 * Math.sin(a * 1.4 + i)), 30 * Math.sin(t) - 4];
  });
  const poca = fumacaPath(pocaPts, 46, a, 0.5, 7);
  return (
    <g transform={`scale(${f1(s * vira)} ${f1(s)})`} opacity={opacidade}>
      {aura > 0.01 && <Glow id={`${id}au`} cx={30} cy={-H * 0.52} rx={300} ry={H * 0.62} cor={ROXO_A} op={0.42 * aura} miolo={0.3} />}
      {ok > 0.01 && <Glow id={`${id}go`} cx={cab[0] + faceX + 40} cy={cab[1] - 20} rx={190} ry={110} cor={BRASA} op={0.32 * ok} miolo={0.25} />}
      <g filter="url(#t2)">
        {tufos}
        {[-1, 1].map((l) => [0, 1].map((j) => {
          const ph = fr(a * 0.4 + j * 0.5 + (l > 0 ? 0.25 : 0));
          const r = 10 + 8 * ph;
          return <circle key={`${l}${j}`} cx={f1(l * (pocaW * 0.8 + 24 * ph))} cy={f1(-6 - 34 * ph)} r={f1(r)} fill={SOMBRA} stroke={L} strokeWidth={2.6} opacity={0.8 * sino(ph)} />;
        }))}
        <path d={poca} fill={SOMBRA} stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${-pocaW * 0.6} 2 q40 -14 80 0 M${pocaW * 0.2} 6 q40 -12 80 2`} stroke={ROXO_L} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.6} />
        <g transform={`rotate(${f1(incl)})`}>
          {/* braço de trás */}
          <FormaF d={braco(oT, g.cT, g.maoT, 2)} id={`${id}bt`} rim={0.6} />
          <g transform={`translate(${P(g.maoT)})`}><Garra ang={angT} garra={garra * 0.6} queimada={0} a={a} id={`${id}gt`} brilho={0} /></g>
          {/* corpo */}
          <FormaF d={corpo} id={`${id}co`} brilho={brilho * 0.8} />
          {redem}
          {/* cabeça (inclina em volta do pescoço) */}
          <g transform={`rotate(${f1(ic)} 0 ${n})`}>
            {([1, -1] as const).map((l) => <FormaF key={l} d={chifre(l)} id={`${id}ch${l}`} rim={0.7} brilho={l === 1 ? brilho * 0.45 : 0} sw={3.6} />)}
            <FormaF d={cabeca} id={`${id}ca`} brilho={brilho} />
            <g transform={`translate(${f1(cab[0] + faceX)} ${f1(cab[1])})`}>
              <g transform={`translate(${olhoX} ${olhoY}) scale(1.12)`}><OlhoBrasa k={ok} tipo={g.olho} olhar={g.olhar * 0.4} lado={1} /></g>
              <g transform={`translate(${-olhoX} ${olhoY}) scale(1.12)`}><OlhoBrasa k={ok} tipo={g.olho} olhar={g.olhar * 0.4} lado={-1} /></g>
              <g transform="translate(2 54) scale(1.1)"><BocaLua tipo={g.boca} k={sorriso} a={a} /></g>
            </g>
          </g>
          {/* braço da frente + garra */}
          <FormaF d={braco(oF, g.cF, g.maoF, 4)} id={`${id}bf`} brilho={brilho} />
          <g transform={`translate(${P(g.maoF)})`}><Garra ang={angF} garra={garra} queimada={queimada} a={a} id={`${id}gf`} brilho={brilho} /></g>
        </g>
      </g>
      {/* olhos acesos por cima do tremor (brilho limpo) */}
      {ok > 0.01 && (
        <g transform={`rotate(${f1(incl)}) rotate(${f1(ic)} 0 ${n}) translate(${f1(cab[0] + faceX)} ${f1(cab[1] + olhoY)})`}>
          {[1, -1].map((l) => <Glow key={l} id={`${id}o${l}`} cx={l * olhoX + 4} cy={0} rx={34} ry={24} cor={BRASA} op={0.55 * ok} miolo={0.35} />)}
        </g>
      )}
      {faiscas}
      {/* mão queimada: fumaça e brasinhas subindo */}
      {queimada > 0.01 && (() => {
        const m = girar(g.maoF, incl);
        return (
          <g>
            <FumacaRoxa a={a} x={m[0] + 20} y={m[1] - 20} k={queimada} s={0.8} n={6} sobe={220} espalha={60} id={`${id}fq`} />
            {Array.from({ length: 6 }, (_, i) => {
              const ph = fr(a * 0.9 + i / 6);
              return <circle key={i} cx={f1(m[0] + 10 + Math.sin(ph * 9 + i) * 26)} cy={f1(m[1] - 10 - ph * 160)} r={4} fill={i % 2 ? BRASA : "#ffd27a"} opacity={queimada * sino(ph)} />;
            })}
          </g>
        );
      })()}
    </g>
  );
};

// ================================================================== SOMBRA RASTEJANDO
/** ponta (olhinhos) da SombraRasteja, coords locais */
export const pontaRasteja = (k: number, comprimento = 520): Pt => [comprimento * eo(k) - 34, -62];
/**
 * Fumaça rastejando no chão (pra passar por baixo de porta), com olhinhos de brasa na ponta. Origem = rabo no chão; avança pra +x.
 * `k` 0..1 = quanto já avançou (comprimento·k); altura ≈ 70 (a "cabecinha" da ponta ≈ 120). Espelhe com scale(-1 1).
 */
export const SombraRasteja: React.FC<{ a: number; k: number; comprimento?: number; olhos?: number; altura?: number; id?: string }> = ({ a, k, comprimento = 520, olhos = 1, altura = 1, id = "e9sr" }) => {
  const len = comprimento * eo(k);
  if (len < 8) return null;
  const sc = Math.min(1, len / 160);
  const hA = 64 * altura * sc, hC = 118 * altura * sc;
  const ond = (i: number) => Math.sin(a * 3.2 - i * 0.9) * 8 * sc;
  const N = Math.max(3, Math.round(len / 60));
  const topo: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = len * t;
    const hh = mix(18, hA, Math.min(1, t * 2.2)) + (t > 0.78 ? (hC - hA) * sino((t - 0.78) / 0.3) : 0);
    topo.push([x, -hh + ond(i)]);
  }
  const pts: Pt[] = [[0, 2], ...topo.slice(1, -1), [len + 18 * sc, -hC * 0.45], [len + 26 * sc, -6], [len * 0.6, 8]];
  const d = fumacaPath(pts, 40 * Math.max(0.6, sc), a, 0.5, 11);
  const o = [len - 34 * sc, -hC * 0.62];
  return (
    <g>
      {olhos > 0.01 && <Glow id={`${id}g`} cx={o[0]} cy={o[1]} rx={110 * sc} ry={60 * sc} cor={BRASA} op={0.35 * olhos} />}
      <g filter="url(#t2)">
        <FormaF d={d} id={`${id}c`} />
        {/* garrinhas na frente */}
        {[0, 1].map((i) => (
          <path key={i} d={`M${f1(len + (4 + i * 16) * sc)} -4 q${f1(14 * sc)} -2 ${f1(22 * sc)} ${f1(8 * sc)} q${f1(-12 * sc)} -2 ${f1(-20 * sc)} 2 Z`} fill={SOMBRA} stroke={L} strokeWidth={2.8} strokeLinejoin="round" />
        ))}
        <g transform={`translate(${f1(o[0])} ${f1(o[1])}) scale(${f1(0.62 * sc)})`}>
          <g transform="translate(30 0)"><OlhoBrasa k={olhos} tipo="brasa" olhar={4} lado={1} /></g>
          <g transform="translate(-30 0)"><OlhoBrasa k={olhos} tipo="brasa" olhar={4} lado={-1} /></g>
          <g transform="translate(4 40) scale(.7)"><BocaLua tipo="lua" k={1} a={a} /></g>
        </g>
      </g>
      <FumacaRoxa a={a} x={len * 0.3} y={-20} k={0.6} s={0.5 * sc} n={4} sobe={140} espalha={len * 0.5} id={`${id}f`} />
    </g>
  );
};

// ================================================================== OLHOS NO ESCURO
const PARES: [number, number, number][] = [
  [-210, -120, 0.9], [30, -170, 0.72], [232, -96, 1], [-96, 10, 0.82], [150, 40, 1.08], [-250, 150, 0.78], [16, 160, 0.96], [256, 186, 0.86],
];
/**
 * Pares de olhos de brasa acendendo no escuro ("e traz outros sete"). Origem = centro da área (≈ 600×420 com espalha 1).
 * `acesos` 0..N: quantos já acenderam (fracionário anima o pop do último). Cada par pisca sozinho. `cabecas` = silhueta de cabeça com chifrinhos atrás.
 */
export const OlhosNoEscuro: React.FC<{ a: number; pares: number; acesos: number; espalha?: number; cabecas?: boolean; id?: string }> = ({ a, pares, acesos, espalha = 1, cabecas = true, id = "e9on" }) => (
  <g>
    {Array.from({ length: pares }, (_, i) => {
      const base = PARES[i % PARES.length];
      const x = (base[0] + (i >= PARES.length ? (hs(i, 2) - 0.5) * 200 : 0)) * espalha, y = (base[1] + (i >= PARES.length ? (hs(i, 3) - 0.5) * 140 : 0)) * espalha;
      const s = base[2];
      const k = c01(acesos - i);
      if (k <= 0.001) return null;
      const pop = back(c01(k / 0.6));
      const pisca = fr(a * 0.3 + hs(i, 4)) < 0.035 ? 0.12 : 1;
      const flash = sino(c01(k / 0.5));
      return (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s)})`}>
          <Glow id={`${id}g${i}`} rx={120} ry={70} cor={BRASA} op={0.32 * k + 0.4 * flash} miolo={0.3} />
          {cabecas && (
            <g opacity={0.9 * c01(k * 2)} filter="url(#t2)">
              <path d="M-46 -48 C-40 -80 -30 -94 -18 -100 C-22 -84 -24 -70 -26 -58 Z M46 -48 C40 -80 30 -94 18 -100 C22 -84 24 -70 26 -58 Z" fill="#150f1e" stroke="#2c2140" strokeWidth={3} />
              <ellipse cx={0} cy={0} rx={78} ry={64} fill="#150f1e" stroke="#2c2140" strokeWidth={3} />
              <path d="M-60 -30 Q-40 -58 -6 -62" stroke={ROXO_L} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
            </g>
          )}
          <g transform={`scale(${f1(pop)} ${f1(pop * pisca)})`}>
            <g transform="translate(26 -4) scale(.82)"><OlhoBrasa k={1} tipo="brasa" olhar={0} lado={1} /></g>
            <g transform="translate(-26 -4) scale(.82)"><OlhoBrasa k={1} tipo="brasa" olhar={0} lado={-1} /></g>
          </g>
        </g>
      );
    })}
  </g>
);

// ================================================================== CÚPULA DE LUZ
export type Impacto = { x: number; y: number; k: number };
export type BuracoPorta = { x0: number; x1: number; y0: number; y1: number; k: number };
export type CupulaLuzProps = {
  a: number;
  /** centro da BASE da cúpula (no chão) e raios (rx = meia largura, ry = altura) */
  cx: number; cy: number; rx: number; ry: number;
  /** força da luz 0..1 */
  forca?: number;
  /** golpe no ponto (x,y): k 0..1 = onda de choque + faíscas douradas */
  impacto?: Impacto;
  /** abre um vão em forma de porta (k 0..1) */
  buracoPorta?: BuracoPorta;
  /** "cupula" = só a barreira · "impacto" = só o golpe (pra pôr por cima da Sombra) · "tudo" */
  parte?: "tudo" | "cupula" | "impacto";
  id?: string;
};
/** y da borda da cúpula na coluna x (pra saber onde a garra encosta) */
export const bordaCupula = (c: { cx: number; cy: number; rx: number; ry: number }, x: number) => c.cy - c.ry * Math.sqrt(Math.max(0, 1 - ((x - c.cx) / c.rx) ** 2));
/** x da borda esquerda (lado = −1) ou direita (1) da cúpula na altura y */
export const ladoCupula = (c: { cx: number; cy: number; rx: number; ry: number }, y: number, lado: 1 | -1 = -1) => c.cx + lado * c.rx * Math.sqrt(Math.max(0, 1 - ((c.cy - y) / c.ry) ** 2));

const portaArco = (b: BuracoPorta) => {
  const r = (b.x1 - b.x0) / 2;
  return `M${f1(b.x0)} ${f1(b.y1)} L${f1(b.x0)} ${f1(b.y0 + r)} A${f1(r)} ${f1(r)} 0 0 1 ${f1(b.x1)} ${f1(b.y0 + r)} L${f1(b.x1)} ${f1(b.y1)} Z`;
};

const Golpe: React.FC<{ a: number; imp: Impacto; id: string; camada: "atras" | "frente" }> = ({ a, imp, id, camada }) => {
  const k = imp.k;
  if (k <= 0 || k >= 1) return null;
  const fl = Math.pow(1 - k, 2);
  if (camada === "atras") return (
    <g transform={`translate(${f1(imp.x)} ${f1(imp.y)})`}>
      <Glow id={`${id}gi`} rx={260 + 120 * k} ry={300 + 120 * k} cor={DOURADO} op={0.75 * (1 - k)} miolo={0.3} />
      <Glow id={`${id}gf`} rx={110 + 60 * k} cor="#fffbe8" op={fl} miolo={0.35} />
      {/* ondas de choque */}
      {[0, 1, 2].map((j) => {
        const kk = c01(k * 1.5 - j * 0.16);
        if (kk <= 0 || kk >= 1) return null;
        const r = 24 + 190 * eo(kk);
        return <ellipse key={j} rx={f1(r * 0.8)} ry={f1(r)} fill="none" stroke={j === 1 ? "#fffbe8" : OURO_M} strokeWidth={f1(9 * (1 - kk) + 1.5)} opacity={0.75 * (1 - kk)} />;
      })}
      {/* rachadinhas de luz na barreira */}
      <g opacity={1 - k} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const g = -150 + i * 60 + hs(i, 3) * 20, l = (70 + 70 * hs(i, 4)) * eo(k * 4);
          const p1 = girar([l * 0.5, 10 * (hs(i, 5) - 0.5)], g), p2 = girar([l, 0], g);
          const dd = `M0 0 L${P(p1)} L${P(p2)}`;
          return <g key={i}><path d={dd} stroke={OURO_E} strokeWidth={8} /><path d={dd} stroke="#fffbe8" strokeWidth={3.6} /></g>;
        })}
      </g>
    </g>
  );
  return (
    <g transform={`translate(${f1(imp.x)} ${f1(imp.y)})`}>
      <Glow id={`${id}gc`} rx={50 + 30 * k} cor="#fffbe8" op={0.7 * fl} miolo={0.4} />
      {/* raios de luz do estalo */}
      {k < 0.45 && (
        <g opacity={1 - k / 0.45}>
          {Array.from({ length: 10 }, (_, i) => {
            const g = i * 36 + 12 * hs(i, 9), l = (90 + 90 * hs(i, 10)) * (0.6 + 0.8 * k);
            return <path key={i} d={`M0 -4 L${f1(l)} 0 L0 4 Z`} transform={`rotate(${f1(g)})`} fill="#fff6d0" opacity={0.8} />;
          })}
        </g>
      )}
      {/* faíscas douradas */}
      {Array.from({ length: 18 }, (_, i) => {
        const g = rad(-200 + 220 * hs(i, 7)), v = 380 + 520 * hs(i, 8), t = k * 0.75;
        const x = Math.cos(g) * v * t, y = Math.sin(g) * v * t + 700 * t * t;
        const vx = Math.cos(g) * v, vy = Math.sin(g) * v + 1400 * t;
        const op = c01((1 - k) * 1.6) * (0.6 + 0.4 * Math.sin(a * 30 + i));
        if (i % 3 === 0)
          return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(k * 300 + i * 20)})`} opacity={op}><path d={estrela4(13 * (1 - 0.5 * k))} fill={OURO_L} stroke={OURO_E} strokeWidth={2.4} /></g>;
        const d = `M${f1(x)} ${f1(y)} L${f1(x - vx * 0.035)} ${f1(y - vy * 0.035)}`;
        return <g key={i} opacity={op} strokeLinecap="round"><path d={d} stroke={OURO_E} strokeWidth={9} /><path d={d} stroke="#fff3b0" strokeWidth={4.6} /></g>;
      })}
    </g>
  );
};

/**
 * Barreira de luz dourada translúcida em volta da casa: meia-elipse com base em (cx, cy), largura 2·rx, altura ry.
 * Borda brilhante, meridianos/paralelos de luz bem leves, faixa de luz que sobe, cintilas e anel no chão.
 * `impacto` = golpe (onda de choque, rachadinhas e faíscas). `buracoPorta` = vão em forma de porta com borda em brasa.
 * Use parte="cupula" atrás da Sombra e parte="impacto" por cima dela.
 */
export const CupulaLuz: React.FC<CupulaLuzProps> = ({ a, cx, cy, rx, ry, forca = 1, impacto, buracoPorta, parte = "tudo", id = "e9cp" }) => {
  const fz = c01(forca);
  const arco = `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(cx + rx)} ${f1(cy)}`;
  const domo = arco + " Z";
  const bk = buracoPorta ? c01(buracoPorta.k) : 0;
  const hit = impacto && impacto.k > 0 && impacto.k < 1 ? impacto : null;
  const brilhoHit = hit ? 1 - hit.k : 0;
  const cupula = fz > 0.01 && (
    <g>
      <defs>
        <radialGradient id={`${id}rg`} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={rx} gradientTransform={`translate(${cx} ${cy}) scale(1 ${f1(ry / rx)}) translate(${-cx} ${-cy})`}>
          <stop offset={0} stopColor="#fff3c4" stopOpacity={0.05 * fz} />
          <stop offset={0.62} stopColor={DOURADO} stopOpacity={0.1 * fz} />
          <stop offset={0.86} stopColor={DOURADO} stopOpacity={0.22 * fz} />
          <stop offset={0.97} stopColor="#ffe7a0" stopOpacity={0.5 * fz} />
          <stop offset={1} stopColor="#fff6d0" stopOpacity={0.62 * fz} />
        </radialGradient>
        {bk > 0.001 && buracoPorta && (
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={cx - rx - 300} y={cy - ry - 300} width={2 * rx + 600} height={ry + 600}>
            <rect x={cx - rx - 300} y={cy - ry - 300} width={2 * rx + 600} height={ry + 600} fill="#fff" />
            <g transform={`translate(${f1((buracoPorta.x0 + buracoPorta.x1) / 2)} ${f1(buracoPorta.y1)}) scale(${f1(eo(bk))}) translate(${f1(-(buracoPorta.x0 + buracoPorta.x1) / 2)} ${f1(-buracoPorta.y1)})`}>
              <path d={portaArco(buracoPorta)} fill="#000" />
            </g>
          </mask>
        )}
      </defs>
      {/* anel de luz no chão */}
      <Glow id={`${id}ch`} cx={cx} cy={cy} rx={rx * 1.08} ry={ry * 0.13} cor={OURO_M} op={0.45 * fz} miolo={0.5} />
      <g mask={bk > 0.001 ? `url(#${id}m)` : undefined}>
        <path d={domo} fill={`url(#${id}rg)`} />
        {hit && <Glow id={`${id}hb`} cx={hit.x} cy={hit.y} rx={rx * 0.9} ry={ry * 0.8} cor={DOURADO} op={0.4 * brilhoHit} miolo={0.2} />}
        {/* meridianos e paralelos de luz (leves) */}
        <g fill="none" stroke={OURO_L} strokeWidth={3} opacity={0.22 * fz}>
          {[0.55, 0.15].map((m, i) => <path key={i} d={`M${f1(cx - rx * m)} ${f1(cy)} A${f1(rx * m)} ${f1(ry)} 0 0 1 ${f1(cx + rx * m)} ${f1(cy)}`} />)}
          {[0.35, 0.68].map((h, i) => {
            const y = cy - ry * h, r = rx * Math.sqrt(1 - h * h);
            return <path key={i} d={`M${f1(cx - r)} ${f1(y)} A${f1(r)} ${f1(r * 0.12)} 0 0 0 ${f1(cx + r)} ${f1(y)}`} />;
          })}
        </g>
        {/* faixa de luz que sobe devagar */}
        {(() => {
          const h = fr(a * 0.16) * 0.92, y = cy - ry * h, r = rx * Math.sqrt(1 - h * h);
          return <path d={`M${f1(cx - r)} ${f1(y)} A${f1(r)} ${f1(r * 0.12)} 0 0 0 ${f1(cx + r)} ${f1(y)}`} fill="none" stroke="#fff6d0" strokeWidth={7} opacity={0.4 * fz * sino(h / 0.92)} strokeLinecap="round" />;
        })()}
        {/* borda brilhante */}
        <g fill="none" strokeLinecap="round">
          <path d={arco} stroke={DOURADO} strokeWidth={54} opacity={0.1 * fz} />
          <path d={arco} stroke={OURO_M} strokeWidth={30} opacity={(0.18 + 0.15 * brilhoHit) * fz} />
          <path d={arco} stroke={OURO_M} strokeWidth={14} opacity={(0.42 + 0.3 * brilhoHit) * fz * (0.9 + 0.1 * Math.sin(a * 4))} />
          <path d={arco} stroke="#fffbe8" strokeWidth={5} opacity={0.95 * fz} />
        </g>
        {/* reflexo de vidro do lado de cima-esquerda */}
        <path d={`M${f1(cx - rx * 0.78)} ${f1(cy - ry * 0.52)} A${f1(rx * 0.86)} ${f1(ry * 0.9)} 0 0 1 ${f1(cx - rx * 0.36)} ${f1(cy - ry * 0.84)}`} fill="none" stroke="#fffbe8" strokeWidth={9} strokeLinecap="round" opacity={0.5 * fz} />
        {/* cintilas na superfície */}
        {Array.from({ length: 12 }, (_, i) => {
          const t = hs(i, 21), h = 0.15 + 0.8 * hs(i, 22);
          const x = cx + (t * 2 - 1) * rx * Math.sqrt(1 - h * h) * 0.96, y = cy - ry * h;
          const tw = Math.pow(Math.abs(Math.sin(a * (1.2 + hs(i, 23)) + i * 1.7)), 3);
          return tw < 0.05 ? null : <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={tw * fz}><path d={estrela4(8 + 10 * tw)} fill={OURO_L} stroke={OURO_E} strokeWidth={2} /></g>;
        })}
      </g>
      {/* borda do vão em brasa dourada */}
      {bk > 0.001 && buracoPorta && (() => {
        const bx = (buracoPorta.x0 + buracoPorta.x1) / 2;
        const tr = `translate(${f1(bx)} ${f1(buracoPorta.y1)}) scale(${f1(eo(bk))}) translate(${f1(-bx)} ${f1(-buracoPorta.y1)})`;
        return (
          <g transform={tr} fill="none" strokeLinejoin="round">
            <path d={portaArco(buracoPorta)} fill="#3b2463" opacity={0.22 * fz} stroke="none" />
            <path d={portaArco(buracoPorta)} stroke="#ff9a3c" strokeWidth={24} opacity={0.4 * fz} />
            <path d={portaArco(buracoPorta)} stroke={OURO_M} strokeWidth={8} opacity={0.95 * fz} strokeDasharray="26 10" strokeDashoffset={f1(a * 60)} />
            <path d={portaArco(buracoPorta)} stroke="#fffbe8" strokeWidth={2.6} opacity={0.9 * fz} />
            {Array.from({ length: 8 }, (_, i) => {
              const ph = fr(a * 0.8 + i / 8), x = mix(buracoPorta.x0, buracoPorta.x1, hs(i, 31)), y = buracoPorta.y0 + 30 - ph * 80;
              return <circle key={i} cx={f1(x)} cy={f1(y)} r={3.4} fill={i % 2 ? "#ffd27a" : "#ff9a3c"} opacity={fz * sino(ph)} />;
            })}
          </g>
        );
      })()}
    </g>
  );
  return (
    <g>
      {parte !== "impacto" && cupula}
      {parte !== "impacto" && hit && fz > 0.01 && <Golpe a={a} imp={hit} id={`${id}a`} camada="atras" />}
      {parte !== "cupula" && hit && <Golpe a={a} imp={hit} id={`${id}f`} camada="frente" />}
    </g>
  );
};

// ================================================================== CASA DE FORA (CASA9)
const S9 = 0.68, TX9 = 367, TY9 = 372, LUA_K9 = 0.62;
const tela9 = (p: Pt): Pt => [TX9 + p[0] * S9, TY9 + p[1] * S9];
const V6 = CASA.vaoPorta;
const CUP9 = { cx: 680, cy: 1236, rx: 345, ry: 525 };
const SB9 = { x: 72, y: 1270, s: 1.12 };
const IMP9: Pt = (() => {
  const g = SOMBRA_REF.garra.golpe;
  const p: Pt = [SB9.x + g[0] * SB9.s, SB9.y + g[1] * SB9.s];
  return [ladoCupula(CUP9, p[1], -1) + 6, p[1]];
})();
/**
 * Enquadramento EXTERNO da casa do curto 09 (coordenadas de TELA 1080×1920). É a CasinhaNoite do curto 06 em escala 0,68
 * (translate(367 372) scale(.68)), com a cúpula em volta e a Sombra à esquerda (quadro 0). `tela(p)` leva um ponto de CASA (06) pra tela.
 */
export const CASA9 = {
  s: S9, tx: TX9, ty: TY9,
  transform: `translate(${TX9} ${TY9}) scale(${S9})`,
  tela: tela9,
  /** chão (base das paredes) */
  chao: TY9 + CASA.chao * S9,
  porta: tela9(CASA.porta),
  vaoPorta: { x0: TX9 + V6.x0 * S9, x1: TX9 + V6.x1 * S9, y0: TY9 + V6.y0 * S9, y1: TY9 + V6.y1 * S9 },
  /** centro das janelas: 0 sala (esq.) · 1 sótão (redonda) · 2 quarto (dir.) */
  janelas: CASA.centroJanela.map(tela9),
  cumeeira: tela9(CASA.cumeeira),
  chamine: tela9(CASA.chamine),
  centro: tela9(CASA.centro),
  luaK: LUA_K9,
  lua: tela9(luaNoCeu(LUA_K9)),
  /** cúpula (base no chão) */
  cupula: CUP9,
  /** vão em forma de porta na cúpula, bem na frente da porta da casa (k: anime de 0 a 1) */
  buraco: { x0: TX9 + V6.x0 * S9 - 16, x1: TX9 + V6.x1 * S9 + 16, y0: TY9 + V6.y0 * S9 - 34, y1: CUP9.cy },
  /** Sombra do quadro 0 (pés, escala) — pose "golpe", virada pra direita */
  sombra: SB9,
  /** ponto onde a garra bate na cúpula no quadro 0 */
  impacto: IMP9,
  /** chão da frente (onde a Sombra pisa) e a cerquinha */
  frente: 1270, cerca: TY9 + CASA.cerca * S9,
  /** placa do topo (HUD) e câmera do quadro 0 */
  placa: [540, 380] as Pt,
  cam: { z0: 1.04, z1: 1.1, x: 520, y: 1000 },
} as const;

/** árvore pelada em silhueta (longe, lavada) — origem na base */
const ArvoreSeca: React.FC<{ s?: number; cor?: string; linha?: string }> = ({ s = 1, cor: c = "#2a2f5c", linha = "#232650" }) => (
  <g transform={`scale(${s})`}>
    <path d="M-14 0 C-10 -60 -16 -120 -8 -170 C-40 -200 -70 -214 -96 -250 L-86 -256 C-60 -226 -34 -210 -6 -196 C-2 -236 -20 -270 -14 -310 L-2 -312 C-4 -276 10 -240 6 -200 C30 -230 60 -246 80 -290 L92 -284 C76 -240 44 -214 12 -180 C16 -120 10 -60 16 0 Z"
      fill={c} stroke={linha} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-60 -226 L-82 -214 M40 -238 L54 -262 M-6 -270 L-26 -290" stroke={c} strokeWidth={8} strokeLinecap="round" />
  </g>
);

export type ExteriorCasa9Props = {
  a: number;
  /** janelas acesas [sala, sótão, quarto] */
  janelas?: [number, number, number];
  /** porta da casa 0..1 */
  porta?: number;
  /** força da cúpula 0..1 (0 = sem cúpula) */
  cupula?: number;
  impacto?: Impacto;
  /** vão em forma de porta na cúpula (0..1) */
  buraco?: number;
  /** casa toda dourada (fim): luz quente transbordando 0..1 */
  dourada?: number;
  /** frio roxo do lado de fora da cúpula 0..1 */
  frio?: number;
  /** entre a casa e a cúpula */
  atras?: React.ReactNode;
  /** na frente da cúpula (a Sombra vai aqui) */
  naFrente?: React.ReactNode;
  /** por cima de tudo (depois do golpe) */
  porCima?: React.ReactNode;
  id?: string;
};

/**
 * Exterior da casa à noite (tela cheia com sangria) no enquadramento CASA9: céu azul-roxo estrelado, lua, colinas, árvores secas
 * em silhueta, a CasinhaNoite do curto 06 com janelas quentes, a cúpula dourada em volta, vagalumes/poeira de luz,
 * frio roxo do lado de fora. Use `naFrente` pra Sombra e `impacto` pro golpe (o golpe é desenhado por cima de `naFrente`).
 */
export const ExteriorCasa9: React.FC<ExteriorCasa9Props> = ({
  a, janelas = [1, 1, 1], porta = 0, cupula = 1, impacto, buraco = 0, dourada = 0, frio = 1, atras, naFrente, porCima, id = "e9ex",
}) => {
  const C = CUP9;
  const dz = c01(dourada);
  const B = CASA9.buraco;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={-220} x2={0} y2={1260} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#1d2654" /><stop offset={0.55} stopColor="#2f3c76" /><stop offset={1} stopColor="#5a6aa2" />
        </linearGradient>
        <linearGradient id={`${id}gr`} x1={0} y1={1180} x2={0} y2={2140} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#4d6e8e" /><stop offset={1} stopColor="#3b5878" />
        </linearGradient>
        <radialGradient id={`${id}vg`}><stop offset={0} stopColor="#fff3b0" stopOpacity={1} /><stop offset={0.35} stopColor={OURO_M} stopOpacity={0.5} /><stop offset={1} stopColor={OURO_M} stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}vh`} cx={0.55} cy={0.55} r={0.75}><stop offset={0.55} stopColor="#0c0a1c" stopOpacity={0} /><stop offset={1} stopColor="#0c0a1c" stopOpacity={0.6} /></radialGradient>
        <mask id={`${id}fora`} maskUnits="userSpaceOnUse" x={-400} y={-400} width={1880} height={2720}>
          <rect x={-400} y={-400} width={1880} height={2720} fill="#fff" />
          <path d={`M${C.cx - C.rx} ${C.cy + 20} A${C.rx} ${C.ry} 0 0 1 ${C.cx + C.rx} ${C.cy + 20} Z`} fill="#000" />
        </mask>
      </defs>
      {/* fundo estendido (mesmas cores da CasinhaNoite, pra emendar sem costura) */}
      <g transform={CASA9.transform}>
        <rect x={-1100} y={-800} width={3000} height={2100} fill={`url(#${id}ceu)`} />
        {Array.from({ length: 40 }, (_, i) => {
          const x = -760 + hs(i, 41) * 560, y = -560 + hs(i, 42) * 1500, r = 2 + hs(i, 43) * 8;
          const tw = 0.45 + 0.55 * Math.abs(Math.sin(a * (0.8 + hs(i, 44) * 1.6) + i));
          return r > 7.5 ? <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={tw}><path d={estrela4(r * 1.6)} fill="#fdf3cf" /></g> : <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * 0.4)} fill="#fdf3cf" opacity={tw * 0.9} />;
        })}
        {Array.from({ length: 16 }, (_, i) => {
          const x = -200 + hs(i, 45) * 1500, y = -560 + hs(i, 46) * 350, r = 2 + hs(i, 47) * 6;
          const tw = 0.45 + 0.55 * Math.abs(Math.sin(a * (0.8 + hs(i, 48) * 1.6) + i));
          return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * 0.45)} fill="#fdf3cf" opacity={tw * 0.9} />;
        })}
        <g filter="url(#t2)">
          <path d="M-1100 1060 C-900 1000 -560 1070 -200 1110 L-200 1320 L-1100 1320 Z" fill="#3c4a82" />
          <path d="M-1100 1060 C-900 1000 -560 1070 -200 1110" fill="none" stroke="#2c3766" strokeWidth={2.6} />
          <path d="M-1100 1170 C-820 1140 -480 1200 -200 1190 L-200 1330 L-1100 1330 Z" fill="#46598f" />
          <path d="M-1100 1170 C-820 1140 -480 1200 -200 1190" fill="none" stroke="#2c3766" strokeWidth={2.6} />
          <path d="M-1100 1236 L-200 1236 L-200 2200 L-1100 2200 Z" fill={`url(#${id}gr)`} />
          <path d="M-1100 1236 L-200 1236" fill="none" stroke={L} strokeWidth={4} />
          <rect x={-1100} y={2100} width={3100} height={900} fill="#3b5878" />
          <path d={`M-1100 ${CASA.cerca - 70} L-190 ${CASA.cerca - 70} M-1100 ${CASA.cerca - 30} L-190 ${CASA.cerca - 30}`} stroke={L} strokeWidth={16} strokeLinecap="round" />
          <path d={`M-1100 ${CASA.cerca - 70} L-190 ${CASA.cerca - 70} M-1100 ${CASA.cerca - 30} L-190 ${CASA.cerca - 30}`} stroke="#dfe2ee" strokeWidth={8} strokeLinecap="round" />
          {Array.from({ length: 14 }, (_, i) => {
            const x = -190 - 66 * (i + 1);
            return <path key={i} d={`M${x - 16} ${CASA.cerca + 10} L${x - 16} ${CASA.cerca - 100} L${x} ${CASA.cerca - 120} L${x + 16} ${CASA.cerca - 100} L${x + 16} ${CASA.cerca + 10} Z`} fill="#e6e8f2" stroke={L} strokeWidth={4} strokeLinejoin="round" />;
          })}
        </g>
      </g>
      {/* a casa do curto 06 (coords do 06 → escala CASA9) */}
      <g transform={CASA9.transform}>
        <clipPath id={`${id}cc`}><rect x={-206} y={-230} width={1500} height={2358} /></clipPath>
        <g clipPath={`url(#${id}cc)`}>
          <CasinhaNoite a={a} id={`${id}cn`} janelas={janelas} porta={porta} luaK={LUA_K9} luaRosto="nenhum" fumaca={0.7} />
        </g>
      </g>
      {/* árvores secas longe, à esquerda (lavadas, atrás da Sombra) */}
      <g filter="url(#t2)">
        <g transform="translate(150 1150)"><ArvoreSeca s={0.62} /></g>
        <g transform="translate(-10 1170) scale(-1 1)"><ArvoreSeca s={0.82} /></g>
      </g>
      {/* frio roxo do lado de fora da cúpula + vinheta */}
      {frio > 0.01 && (
        <g mask={`url(#${id}fora)`}>
          <rect x={-400} y={-400} width={1880} height={2720} fill="#3b2463" opacity={0.3 * frio} />
          <Glow id={`${id}nv`} cx={120} cy={1290} rx={460} ry={130} cor="#5b3f8f" op={0.5 * frio} miolo={0.4} />
        </g>
      )}
      <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id}vh)`} />
      {/* poça de luz quente no chão, dentro da cúpula */}
      <Glow id={`${id}pq`} cx={C.cx} cy={C.cy + 10} rx={C.rx * 1.05} ry={110} cor="#ffcf7a" op={0.35 * cupula + 0.3 * dz} miolo={0.45} />
      {dz > 0.01 && <Glow id={`${id}dz`} cx={C.cx} cy={C.cy - C.ry * 0.45} rx={C.rx * 1.3} ry={C.ry * 0.9} cor={OURO_M} op={0.55 * dz} miolo={0.3} />}
      {atras}
      {cupula > 0.01 && (
        <CupulaLuz a={a} {...C} forca={cupula} parte="cupula" id={`${id}cp`} impacto={impacto}
          buracoPorta={buraco > 0.001 ? { ...B, k: buraco } : undefined} />
      )}
      {/* vagalumes / poeira de luz */}
      <g>
        {Array.from({ length: 16 }, (_, i) => {
          const ph = fr(a * 0.07 + hs(i, 51));
          const x = C.cx + (hs(i, 52) * 2 - 1) * C.rx * 1.05 + Math.sin(a * 0.9 + i) * 18;
          const y = C.cy - 40 - hs(i, 53) * C.ry * 0.95 - ph * 60;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(a * (1.3 + hs(i, 54)) + i * 2.1));
          return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(10 + 8 * hs(i, 55))} fill={`url(#${id}vg)`} opacity={tw * (0.5 + 0.5 * cupula)} />;
        })}
      </g>
      {/* névoa roxa rasteira do lado de fora (anda devagar) */}
      {frio > 0.01 && (
        <g opacity={0.55 * frio}>
          {Array.from({ length: 7 }, (_, i) => {
            const x = -60 + i * 70 + Math.sin(a * 0.6 + i) * 16, y = 1290 + (i % 2) * 22;
            return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={90} ry={26} fill="#6a4c9a" opacity={0.35} />;
          })}
        </g>
      )}
      {naFrente}
      {/* moitas escuras no primeiro plano (cantos de baixo) */}
      <g filter="url(#t2)">
        {[[-70, 1880, 1], [1130, 1860, 0.95]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            {[[-120, -40, 110], [0, -90, 120], [120, -30, 100], [60, 30, 120], [-80, 40, 110]].map(([cx, cy, r], j) => <circle key={j} cx={cx} cy={cy} r={r + 8} fill={L} />)}
            {[[-120, -40, 110], [0, -90, 120], [120, -30, 100], [60, 30, 120], [-80, 40, 110]].map(([cx, cy, r], j) => <circle key={j} cx={cx} cy={cy} r={r} fill="#1e2846" />)}
            <path d="M-110 -80 q20 -24 46 -10 M10 -150 q22 -22 50 -6" stroke="#3a4a78" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>
      {cupula > 0.01 && impacto && <CupulaLuz a={a} {...C} forca={cupula} parte="impacto" impacto={impacto} id={`${id}ci`} />}
      {porCima}
    </g>
  );
};

// ================================================================== PORTA (close por dentro)
/** geometria do close da porta (tela 1080×1920): vão x 260–820, y 300–1300, dobradiça à ESQUERDA, abre pra dentro (vem pra câmera) */
export const PORTA = { x0: 260, x1: 820, y0: 300, y1: 1300, chao: 1300, foco: [540, 800] as Pt, macaneta: [0.875, 0.56] as Pt } as const;
const FOCO = 1500;
/** ponto da folha da porta (u 0 = dobradiça → 1 = lado da maçaneta; v 0 = topo → 1 = pé) com a porta aberta `abre` (perspectiva) */
export const pontoPorta = (abre: number, u: number, v: number): Pt => {
  const th = rad(95 * c01(abre));
  const larg = PORTA.x1 - PORTA.x0;
  const x = PORTA.x0 + u * larg * Math.cos(th), dz = u * larg * Math.sin(th);
  const s = FOCO / (FOCO - dz);
  const y = mix(PORTA.y0, PORTA.y1, v);
  return [PORTA.foco[0] + (x - PORTA.foco[0]) * s, PORTA.foco[1] + (y - PORTA.foco[1]) * s];
};
/** fresta: x da borda da folha (lado da maçaneta) com a porta aberta `abre` (o vão vai daqui até x1 = 820) */
export const frestaPorta = (abre: number) => pontoPorta(abre, 1, 0.5)[0];

export type PortaCloseProps = {
  a: number;
  /** 0 = fechada · 1 = escancarada (folha vem pra câmera e encosta na esquerda) */
  abre?: number;
  /** giro da maçaneta 0..1 (alavanca desce) */
  macaneta?: number;
  luzFora?: "noite" | "dia";
  /** luz quente da sala 0..1 */
  luzDentro?: number;
  /** fumaça roxa entrando pela fresta e rastejando no chão 0..1 */
  fumacaFresta?: number;
  /** olhos de brasa (e o sorriso) no escuro lá fora 0..1 */
  olhosFora?: number;
  /** casco do Carneiro (manga de pijama azul) segurando a maçaneta 0..1 (entra de baixo-direita) */
  mao?: number;
  id?: string;
};

/**
 * Close da porta da sala vista POR DENTRO (tela cheia 1080×1920): parede com papel listrado e lambri de madeira, batente creme,
 * porta de madeira quente com almofadas, olho mágico e maçaneta de alavanca dourada; arandela acesa, cabideiro, tapete e assoalho.
 * Quando abre, o vão mostra a noite azul lá fora (com a Sombra espiando se `olhosFora`), entra luz fria no chão e a fumaça roxa.
 */
export const PortaClose: React.FC<PortaCloseProps> = ({ a, abre = 0, macaneta = 0, luzFora = "noite", luzDentro = 1, fumacaFresta = 0, olhosFora = 0, mao = 0, id = "e9pc" }) => {
  const ab = c01(abre), ld = c01(luzDentro), ff = c01(fumacaFresta), of = c01(olhosFora);
  const { x0, x1, y0, y1 } = PORTA;
  const pp = (u: number, v: number) => pontoPorta(ab, u, v);
  const quad = (u0: number, v0: number, u1: number, v1: number) => `M${P(pp(u0, v0))} L${P(pp(u1, v0))} L${P(pp(u1, v1))} L${P(pp(u0, v1))} Z`;
  const folha = quad(0, 0, 1, 1);
  const xf = frestaPorta(ab);
  const noite = luzFora === "noite";
  const th = rad(95 * ab);
  const K = pp(PORTA.macaneta[0], PORTA.macaneta[1]);
  const sK = (pp(1, 1)[1] - pp(1, 0)[1]) / (y1 - y0);
  const giro = -38 * c01(macaneta);
  const vao = `M${x0} ${y1} L${x0} ${y0} L${x1} ${y0} L${x1} ${y1} Z`;
  const MAD = "#a8693f", MAD_E = "#8a5230", MAD_C = "#c4875a";
  return (
    <g>
      <defs>
        <linearGradient id={`${id}fo`} x1={0} y1={y0} x2={0} y2={y1} gradientUnits="userSpaceOnUse">
          {noite ? <><stop offset={0} stopColor="#141a3c" /><stop offset={0.7} stopColor="#2c3770" /><stop offset={1} stopColor="#3d4f86" /></>
            : <><stop offset={0} stopColor="#8fc4ea" /><stop offset={1} stopColor="#dcefff" /></>}
        </linearGradient>
        <clipPath id={`${id}vc`}><path d={vao} /></clipPath>
      </defs>
      {/* ---------- parede */}
      <rect x={-300} y={-300} width={1680} height={1620} fill="#e6c48e" />
      <g opacity={0.5}>{Array.from({ length: 24 }, (_, i) => <rect key={i} x={-300 + i * 72} y={-300} width={26} height={1300} fill="#d8b277" />)}</g>
      <g opacity={0.55}>{Array.from({ length: 24 }, (_, i) => <path key={i} d={estrela4(7)} transform={`translate(${-264 + i * 72} ${120 + (i % 2) * 260})`} fill="#f3dcae" />)}</g>
      {/* lambri */}
      <g filter="url(#t2)">
        <rect x={-300} y={980} width={1680} height={320} fill="#b97c4c" stroke={L} strokeWidth={4} />
        <path d={Array.from({ length: 30 }, (_, i) => `M${-300 + i * 58} 1000 L${-300 + i * 58} 1300`).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.35} />
        <rect x={-300} y={966} width={1680} height={22} rx={4} fill="#f1e2c2" stroke={L} strokeWidth={4} />
        <rect x={-300} y={1272} width={1680} height={30} fill="#8a5230" stroke={L} strokeWidth={4} />
      </g>
      {/* luz quente da sala (arandela à esquerda) */}
      <Glow id={`${id}lq`} cx={110} cy={600} rx={520} ry={600} cor="#ffd98a" op={0.55 * ld} miolo={0.25} />
      <g filter="url(#t2)">
        <path d="M96 700 L124 700 L120 660 L100 660 Z" fill="#c18a33" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M110 660 L110 630" stroke={L} strokeWidth={5} />
        <path d="M70 630 C70 560 150 560 150 630 Z" fill={cor("#e8d7b0", "#fff1c4", ld)} stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M84 616 C88 590 104 582 116 584" stroke="#fffaf0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
      <Glow id={`${id}la`} cx={110} cy={612} rx={70} cor="#fff1c4" op={0.8 * ld} />
      {/* ---------- lá fora (no vão) */}
      {ab > 0.002 && (
        <g clipPath={`url(#${id}vc)`}>
          <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}fo)`} />
          {noite && Array.from({ length: 22 }, (_, i) => {
            const x = x0 + hs(i, 61) * (x1 - x0), y = y0 + hs(i, 62) * 560, tw = 0.4 + 0.6 * Math.abs(Math.sin(a * 1.3 + i));
            return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(1.6 + 2.4 * hs(i, 63))} fill="#fdf3cf" opacity={tw} />;
          })}
          <g filter="url(#t2)">
            <path d={`M${x0 - 20} 1010 C${x0 + 120} 960 ${x0 + 300} 990 ${x1 + 20} 950 L${x1 + 20} ${y1} L${x0 - 20} ${y1} Z`} fill={noite ? "#2b3a66" : "#8cb37a"} stroke={noite ? "#232a52" : L} strokeWidth={3} />
            <path d={`M${x0 - 20} 1090 C${x0 + 200} 1060 ${x0 + 380} 1080 ${x1 + 20} 1070 L${x1 + 20} ${y1} L${x0 - 20} ${y1} Z`} fill={noite ? "#34507a" : "#a7c98a"} stroke={noite ? "#232a52" : L} strokeWidth={3} />
            {/* cerquinha lá fora */}
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${x0 + 10 + i * 70} 1120 l0 -64 l10 -12 l10 12 l0 64 Z`} fill={noite ? "#6d7aa8" : "#f4f4f8"} stroke={noite ? "#232a52" : L} strokeWidth={3} />)}
            <path d={`M${x0} 1080 L${x1} 1080 M${x0} 1104 L${x1} 1104`} stroke={noite ? "#6d7aa8" : "#f4f4f8"} strokeWidth={8} />
          </g>
          {/* a Sombra espiando no escuro */}
          {of > 0.01 && (
            <g transform="translate(700 1530)">
              <Sombra a={a} pose="espia" s={1.4} vira={-1} olhos={of} sorriso={of} opacidade={c01(of * 1.4)} aura={0.6} id={`${id}sb`} />
            </g>
          )}
          {noite && <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#1a2350" opacity={0.18} />}
        </g>
      )}
      {/* luz fria entrando no chão */}
      {ab > 0.01 && noite && (
        <g>
          <path d={`M${f1(xf)} ${y1} L${x1} ${y1} L${f1(x1 + 160 * ab)} 1920 L${f1(xf - 260 * ab)} 1920 Z`} fill="#8ea6ff" opacity={0.22 * Math.min(1, ab * 3)} />
          <Glow id={`${id}lf`} cx={(xf + x1) / 2} cy={y1 - 40} rx={260} ry={120} cor="#9fb4ff" op={0.35 * Math.min(1, ab * 3)} />
        </g>
      )}
      {/* ---------- batente (creme) */}
      <g filter="url(#t2)">
        <path d={`M${x0 - 46} ${y1} L${x0 - 46} ${y0 - 46} L${x1 + 46} ${y0 - 46} L${x1 + 46} ${y1} L${x1} ${y1} L${x1} ${y0} L${x0} ${y0} L${x0} ${y1} Z`} fill="#f2e4c6" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${x0 - 30} ${y1} L${x0 - 30} ${y0 - 30} L${x1 + 30} ${y0 - 30} L${x1 + 30} ${y1}`} fill="none" stroke={L} strokeWidth={2.4} opacity={0.4} />
        <rect x={x0 - 70} y={y0 - 84} width={x1 - x0 + 140} height={40} rx={6} fill="#f6ead0" stroke={L} strokeWidth={4} />
        {/* soleira */}
        <path d={`M${x0 - 10} ${y1 - 6} L${x1 + 10} ${y1 - 6} L${x1 + 30} ${y1 + 16} L${x0 - 30} ${y1 + 16} Z`} fill="#c99363" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      </g>
      {/* ---------- assoalho */}
      <g filter="url(#t2)">
        <rect x={-300} y={1300} width={1680} height={720} fill="#a5653a" stroke={L} strokeWidth={4} />
        <path d={Array.from({ length: 23 }, (_, i) => { const k = i - 11; return `M${f1(540 + k * 69)} 1300 L${f1(540 + k * 69 * (2120 - 800) / 500)} 2120`; }).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.32} />
        <path d="M-300 1420 L1380 1420 M-300 1600 L1380 1600 M-300 1820 L1380 1820" stroke={L} strokeWidth={2} opacity={0.18} />
        {/* tapete */}
        <ellipse cx={540} cy={1600} rx={380} ry={120} fill="#b4452f" stroke={L} strokeWidth={4} />
        <ellipse cx={540} cy={1600} rx={330} ry={94} fill="none" stroke="#f1d39a" strokeWidth={6} strokeDasharray="18 12" />
        <ellipse cx={540} cy={1600} rx={200} ry={52} fill="#c9613f" stroke={L} strokeWidth={3} />
      </g>
      {/* luz quente no chão */}
      <Glow id={`${id}lc`} cx={240} cy={1420} rx={420} ry={140} cor="#ffd98a" op={0.35 * ld} />
      {/* ---------- folha da porta */}
      <g filter="url(#t2)">
        {ab > 0.01 && (() => {
          // espessura da porta (lado da fresta)
          const w = 26 * Math.sin(th) * sK;
          const t0 = pp(1, 0), t1 = pp(1, 1);
          return <path d={`M${P(t0)} L${f1(t0[0] + w)} ${f1(t0[1] + 4)} L${f1(t1[0] + w)} ${f1(t1[1] - 4)} L${P(t1)} Z`} fill={MAD_E} stroke={L} strokeWidth={4} strokeLinejoin="round" />;
        })()}
        <path d={folha} fill={cor(MAD, "#7d5a6a", ab * 0.25)} stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        {/* almofadas */}
        {[[0.12, 0.07, 0.46, 0.44], [0.54, 0.07, 0.88, 0.44], [0.12, 0.54, 0.46, 0.93], [0.54, 0.54, 0.88, 0.93]].map(([u0, v0, u1, v1], i) => (
          <g key={i}>
            <path d={quad(u0, v0, u1, v1)} fill={MAD_E} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
            <path d={quad(u0 + 0.025, v0 + 0.015, u1 - 0.025, v1 - 0.015)} fill={MAD} stroke={L} strokeWidth={2.4} opacity={0.95} strokeLinejoin="round" />
            <path d={`M${P(pp(u0 + 0.04, v0 + 0.03))} L${P(pp(u1 - 0.04, v0 + 0.03))}`} stroke={MAD_C} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
          </g>
        ))}
        {/* dobradiças */}
        {[0.1, 0.5, 0.9].map((v, i) => { const p = pp(0.0, v); return <rect key={i} x={f1(p[0] - 6)} y={f1(p[1] - 22 * sK)} width={14} height={f1(44 * sK)} rx={3} fill="#c18a33" stroke={L} strokeWidth={2.8} />; })}
        {/* veio da madeira */}
        {[0.3, 0.7].map((u, i) => <path key={i} d={`M${P(pp(u, 0.47))} Q${P(pp(u + 0.04, 0.495))} ${P(pp(u, 0.52))}`} stroke={L} strokeWidth={2.2} fill="none" opacity={0.35} />)}
        {/* olho mágico */}
        {(() => { const o = pp(0.5, 0.29); return <g transform={`translate(${P(o)}) scale(${f1(sK * Math.max(0.3, Math.cos(th)))} ${f1(sK)})`}><circle r={13} fill="#e0a83a" stroke={L} strokeWidth={3.4} /><circle r={5} fill="#2b2a48" /></g>; })()}
      </g>
      {/* luz quente batendo na folha (do lado da arandela) */}
      <path d={folha} fill="#ffd98a" opacity={0.1 * ld} />
      {/* fresta: risco de luz fria quando a porta acabou de abrir */}
      {ab > 0.003 && ab < 0.4 && noite && (
        <g opacity={sino(ab / 0.4) * 0.9}>
          <path d={`M${f1(xf + 4)} ${y0} L${f1(xf + 4)} ${y1}`} stroke="#bcd0ff" strokeWidth={6} />
          <Glow id={`${id}fr`} cx={xf + 10} cy={(y0 + y1) / 2} rx={60} ry={520} cor="#9fb4ff" op={0.6} />
        </g>
      )}
      {/* ---------- maçaneta (alavanca dourada) */}
      <g transform={`translate(${P(K)}) scale(${f1(sK * Math.max(0.28, Math.cos(th)))} ${f1(sK)})`} filter="url(#t2)">
        <Glow id={`${id}mg`} rx={70} cor="#ffe7a0" op={0.4 * ld} />
        <rect x={-22} y={-70} width={44} height={150} rx={20} fill="#e0a83a" stroke={L} strokeWidth={4} />
        <path d="M-12 -56 L-12 66" stroke="#f6d68a" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        <circle cx={0} cy={48} r={8} fill="#3b2416" />
        <path d="M-3.5 48 L-3.5 64 L3.5 64 L3.5 48" fill="#3b2416" />
        <g transform={`rotate(${f1(giro)})`}>
          <path d="M10 -15 L-118 -17 C-138 -17 -142 12 -122 13 L10 14 Z" fill="#f2c14e" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
          <path d="M-110 -8 L-8 -8" stroke="#fff1b8" strokeWidth={5} strokeLinecap="round" />
          <circle r={24} fill="#f2c14e" stroke={L} strokeWidth={4.4} />
          <circle cx={-6} cy={-7} r={6} fill="#fff1b8" />
        </g>
      </g>
      {/* ---------- fumaça entrando pela fresta e rastejando no chão */}
      {ff > 0.01 && ab > 0.01 && (() => {
        const g0 = Math.max(xf, x0), g1 = x1, cx = (g0 + g1) / 2, wd = (g1 - g0) / 2;
        const pts: Pt[] = [
          [g0 + 6, y1 - 6], [cx, y1 - 14 - 10 * ff], [g1 - 4, y1 - 6], [g1 + 220 * ff, y1 + 60 * ff], [cx + wd + 330 * ff, y1 + 170 * ff],
          [cx + 60, y1 + 230 * ff], [cx - wd - 360 * ff, y1 + 200 * ff], [g0 - 280 * ff, y1 + 70 * ff],
        ];
        const d = fumacaPath(pts, 56, a, 0.55, 13);
        return (
          <g opacity={c01(ff * 2)}>
            <Glow id={`${id}fg`} cx={cx} cy={y1 + 150 * ff} rx={300 + 200 * ff} ry={180 * ff + 40} cor={ROXO_A} op={0.4 * ff} />
            <g filter="url(#t2)" opacity={0.88}><FormaF d={d} id={`${id}fm`} fill="#2c2140" /></g>
            {/* redemoinhos rasteiros na névoa */}
            <g fill="none" strokeLinecap="round" stroke="#8f74c4" strokeWidth={4} opacity={0.7}>
              {[0, 1, 2, 3].map((i) => {
                const x = mix(g0 - 200 * ff, g1 + 200 * ff, (i + 0.5) / 4) + Math.sin(a * 0.8 + i) * 20, y = y1 + (60 + 70 * (i % 2)) * ff;
                return <path key={i} d={`M${f1(x - 34)} ${f1(y)} c10 -16 40 -16 44 0 c3 10 -10 14 -16 8`} />;
              })}
            </g>
            {/* fiapos subindo pela fresta */}
            <FumacaRoxa a={a} x={g1 - 20} y={y1 - 60} k={ff} s={1.1} n={6} sobe={620} espalha={50} id={`${id}f1`} />
            <FumacaRoxa a={a + 1.7} x={cx} y={y1 + 120 * ff} k={ff * 0.8} s={0.9} n={5} sobe={260} espalha={300} id={`${id}f2`} />
          </g>
        );
      })()}
      {/* ---------- casco do Carneiro segurando a maçaneta */}
      {mao > 0.01 && (() => {
        const e = eo(mao);
        const rr = girar([-62, 0], giro);
        const alvo: Pt = [K[0] + rr[0] * sK * Math.max(0.28, Math.cos(th)), K[1] + rr[1] * sK];
        const sc = 0.98 * sK, rot = -18 + 0.3 * giro;
        // centro do casco fica ~46 acima do punho (coords da MaoCasco)
        const c = girar([0, -40 * sc], rot);
        const hx = alvo[0] - c[0] + (1 - e) * 460, hy = alvo[1] - c[1] + (1 - e) * 820;
        return (
          <g transform={`translate(${f1(hx)} ${f1(hy)}) rotate(${f1(rot)}) scale(${f1(sc)})`} filter="url(#t2)">
            <MaoCasco quem="ele" rot={0} aberta={0.1} braco={1200} />
          </g>
        );
      })()}
    </g>
  );
};

// ================================================================== RASTREADOR DAS 4 PORTINHAS
/** centro de cada portinha (tela) e o cartão — pro carimbo voar até lá */
export const RASTREADOR = {
  slots: [[126, 318], [193, 318], [260, 318], [327, 318]] as Pt[],
  card: { x0: 88, x1: 366, y0: 266, y1: 368 },
  centro: [227, 317] as Pt,
} as const;

/**
 * 4 portinhas numeradas 1·2·3·4 no canto superior esquerdo (área segura: x 88–366, y 266–368). HUD (fora da câmera).
 * `abertas[i]` 0..1: a portinha i range e abre (dobradiça à esquerda) e sai fumaça roxa com olhinhos lá dentro.
 * `douradas` 0..1 (fim): todas fecham e acendem douradas com brilho. `visivel` 0..1: pop de entrada/saída.
 */
export const RastreadorPortas: React.FC<{ a: number; abertas: [number, number, number, number] | number[]; douradas?: number; visivel?: number; id?: string }> = ({
  a, abertas, douradas = 0, visivel = 1, id = "e9ra",
}) => {
  if (visivel <= 0.001) return null;
  const dz = c01(douradas);
  const fecha = eo(dz * 1.6);
  const brilha = c01((dz - 0.35) / 0.65);
  const { x0, x1, y0, y1 } = RASTREADOR.card;
  const cx = RASTREADOR.centro[0], cy = RASTREADOR.centro[1];
  const card = `M${x0} ${y0 + 6} L${x1 - 4} ${y0} L${x1} ${y1 - 6} L${x0 + 4} ${y1} Z`;
  const W = 46, Hh = 66;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${f1(back(c01(visivel)))}) rotate(-2) translate(${-cx} ${-cy})`} opacity={c01(visivel * 3)}>
      <g filter="url(#tintaFixa)">
        <path d={card} fill={COR.tinta} opacity={0.22} transform="translate(6 9)" />
        <path d={card} fill={cor(COR.papelClaro, "#fff3cf", brilha)} stroke={brilha > 0.5 ? OURO_E : COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {RASTREADOR.slots.map(([sx, sy], i) => {
        const ab0 = c01(abertas[i] ?? 0) * (1 - fecha);
        const ab = eo(ab0);
        // rangido: tremidinha enquanto abre
        const range = ab0 > 0.02 && ab0 < 0.98 ? Math.sin(a * 40 + i) * 1.6 : 0;
        const lx = sx - W / 2, ty = sy - Hh / 2;
        const wl = W * (1 - 0.82 * ab), dh = 7 * ab;
        const madeira = cor("#b07a4e", DOURADO, brilha);
        return (
          <g key={i}>
            {brilha > 0.01 && <Glow id={`${id}g${i}`} cx={sx} cy={sy} rx={52} ry={58} cor={OURO_M} op={0.8 * brilha * (0.85 + 0.15 * Math.sin(a * 4 + i))} />}
            <g filter="url(#tintaFixa)">
              {/* batente + vão escuro */}
              <path d={`M${lx - 5} ${ty + Hh} L${lx - 5} ${ty + 8} Q${sx} ${ty - 12} ${lx + W + 5} ${ty + 8} L${lx + W + 5} ${ty + Hh} Z`} fill="#f1e2c2" stroke={COR.tinta} strokeWidth={3.6} strokeLinejoin="round" />
              <path d={`M${lx} ${ty + Hh} L${lx} ${ty + 10} Q${sx} ${ty - 6} ${lx + W} ${ty + 10} L${lx + W} ${ty + Hh} Z`} fill={ab > 0.02 ? "#1d1726" : madeira} stroke={COR.tinta} strokeWidth={3} />
            </g>
            {/* olhinhos lá dentro */}
            {ab > 0.25 && (
              <g opacity={c01((ab - 0.25) * 3)} transform={`translate(${sx + 8} ${sy - 4})`}>
                <Glow id={`${id}o${i}`} rx={22} ry={12} cor={BRASA} op={0.7} />
                {[-1, 1].map((l) => <path key={l} d={`M${l * 4} 0 l${l * 7} -3 l0 4 Z`} fill={BRASA} stroke={BRASA} strokeWidth={2} strokeLinejoin="round" />)}
              </g>
            )}
            {/* folha (abre pra fora, dobradiça à esquerda) */}
            <g filter="url(#tintaFixa)" transform={`rotate(${f1(range)} ${lx} ${sy})`}>
              <path d={`M${lx} ${ty + 10} L${f1(lx + wl)} ${f1(ty + 10 - dh)} L${f1(lx + wl)} ${f1(ty + Hh + dh)} L${lx} ${ty + Hh} Z`} fill={madeira} stroke={COR.tinta} strokeWidth={3.4} strokeLinejoin="round" />
              {wl > 14 && <circle cx={f1(lx + wl - 8)} cy={sy + 22} r={3.4} fill={brilha > 0.5 ? COR.tinta : "#f2c14e"} stroke={COR.tinta} strokeWidth={1.6} />}
              {ab < 0.6 && (
                <g transform={`translate(${f1(lx + wl / 2)} ${sy + 9}) scale(${f1(Math.max(0.05, 1 - ab * 1.4))} 1)`}>
                  <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill={brilha > 0.5 ? COR.tinta : "#fffaf0"} stroke={COR.tinta} strokeWidth={brilha > 0.5 ? 0 : 5} style={{ paintOrder: "stroke" }}>{i + 1}</text>
                </g>
              )}
            </g>
            {/* fumaça saindo */}
            {ab > 0.05 && <FumacaRoxa a={a + i * 0.7} x={sx + 6} y={ty + 18} k={ab * (1 - fecha)} s={0.34} n={4} sobe={180} espalha={30} id={`${id}f${i}`} />}
            {brilha > 0.3 && <g transform={`translate(${sx + 18} ${ty + 2}) rotate(${f1(a * 60 + i * 40)})`} opacity={brilha * Math.abs(Math.sin(a * 3 + i))}><path d={estrela4(10)} fill={OURO_L} stroke={OURO_E} strokeWidth={2} /></g>}
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== LETREIRO
/**
 * Cartão creme torto (rot −2) com 1 ou 2 linhas em FONTE.titulo; pipoca em `de` (e some em `ate`, se dado).
 * `destaque` = palavra (ou trecho) pintada em `cor` (padrão vermelho). Largura máx. ~720 (com x = 540 vai de 180 a 900).
 */
export const Letreiro9: React.FC<{ a: number; de: number; ate?: number; linhas: [string, string?] | string[]; destaque?: string; cor?: string; x?: number; y?: number; tam?: number; rot?: number; id?: string }> = ({
  a, de, ate, linhas, destaque, cor: corD = COR.verm, x = 540, y = 420, tam, rot = -2,
}) => {
  const k = pk(a, de, 0.32) * (ate === undefined ? 1 : ir(a, ate - 0.14, ate, 1, 0));
  if (k <= 0.001) return null;
  const ls: string[] = (linhas as (string | undefined)[]).filter((l): l is string => !!l);
  const maxLen = Math.max(...ls.map((l) => l.length));
  const t = Math.min(tam ?? 104, 620 / Math.max(1, maxLen * 0.54));
  const wd = Math.min(720, maxLen * t * 0.54 + 84), lh = t * 1.0, h = ls.length * lh + 40;
  const card = `M${f1(-wd / 2 - 6)} ${f1(-h / 2 + 5)} L${f1(wd / 2 + 2)} ${f1(-h / 2 - 5)} L${f1(wd / 2 + 8)} ${f1(h / 2 + 2)} L${f1(-wd / 2 - 2)} ${f1(h / 2 + 8)} Z`;
  const partes = (l: string) => {
    if (!destaque) return [{ t: l, d: false }];
    const i = l.toUpperCase().indexOf(destaque.toUpperCase());
    if (i < 0) return [{ t: l, d: false }];
    return [{ t: l.slice(0, i), d: false }, { t: l.slice(i, i + destaque.length), d: true }, { t: l.slice(i + destaque.length), d: false }].filter((p) => p.t.length);
  };
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(k)})`} filter="url(#tintaFixa)">
      <path d={card} fill={COR.tinta} opacity={0.24} transform="translate(9 13)" />
      <path d={card} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
      {ls.map((l, i) => (
        <text key={i} x={0} y={f1(-h / 2 + 20 + lh * i + t * 0.84)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={f1(t)} fill={COR.tinta} letterSpacing={1.5}>
          {partes(l).map((p, j) => <tspan key={j} fill={p.d ? corD : COR.tinta}>{p.t}</tspan>)}
        </text>
      ))}
    </g>
  );
};

// ================================================================== CARIMBO DE REFERÊNCIA
/** Selo de referência bíblica ("EF 4:27") que cai grande, amassa e assenta em `de` (some em `ate`, se dado). Centro em (x, y). */
export const CarimboRef: React.FC<{ a: number; de: number; ate?: number; txt: string; x: number; y: number; rot?: number; s?: number; cor?: string; id?: string }> = ({
  a, de, ate, txt, x, y, rot = -8, s = 1, cor: cr = COR.verm,
}) => {
  if (a < de - 0.14) return null;
  const kk = c01((a - (de - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const op = c01(kk * 4) * (ate === undefined ? 1 : ir(a, ate - 0.14, ate, 1, 0));
  if (op <= 0.001) return null;
  const tam = 58, w = txt.length * tam * 0.5 + 64, h = 100;
  const respingo = c01((kk - 0.26) / 0.25);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(s * s0 * (1 + sq))} ${f1(s * s0 * (1 - sq))})`} opacity={op}>
      {respingo > 0 && respingo < 1 && Array.from({ length: 8 }, (_, i) => {
        const g = rad(i * 45 + 20), d = w * 0.55 + 50 * eo(respingo);
        return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d * 0.5)} r={f1(5 * (1 - respingo) + 2)} fill={cr} opacity={1 - respingo} />;
      })}
      <g filter="url(#tintaFixa)">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#fffaf0" opacity={0.92} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="none" stroke={cr} strokeWidth={10} />
        <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={9} fill="none" stroke={cr} strokeWidth={3.6} />
        <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cr} letterSpacing={2}>{txt}</text>
        {/* falhas de tinta */}
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={f1((hs(i, 71) - 0.5) * w)} cy={f1((hs(i, 72) > 0.5 ? -1 : 1) * (h / 2 - 2))} r={f1(2 + 3 * hs(i, 73))} fill="#fffaf0" />)}
      </g>
    </g>
  );
};
