// Curto 08 — elenco próprio do MÓDULO TEMPLO (Lc 18:9-14): publicano, fariseu, fiéis, cronômetro de bolso,
// rolo de fala (fita que cresce e pode se enrolar), pátio do Templo (santuário, colunas, piso de pedra clara),
// balão de oração e carimbo dourado "JUSTIFICADO". Traço do estilo mascote (linha marrom #3b2416, cor chapada).
import React from "react";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import { FONTE, COR } from "../../estilo/tintaPapel";

export type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;
const L = "#3b2416";
const LONGE = "#8a6c58";
const TINTA = COR.tinta;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;

// ================================================================== GENTE
/** publicano (cobrador de impostos): túnica escura, faixa ferrugem, cabelo e barba curtos */
export const PUBLICANO: Pre = { tunica: "#655770", faixa: "#b8733e", cabeloTipo: "curto", cabelo: "#3a2a20", barba: "curta", barbaCor: "#3a2a20", pele: PELE.media, larg: 0.97 };
/** fariseu: túnica azul rica, tallit branco (capa) com listras e franjas azuis, barba longa, filactério na testa */
export const FARISEU: Pre = {
  tunica: "#5a72b0", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#fbf6ea", cor2: "#ece2cc" }, cabeloTipo: "curto", cabelo: "#4a3226",
  barba: "longa", barbaCor: "#4a3226", pele: PELE.clara, larg: 1.12,
};
export const AZUL_FRANJA = "#3f63b0";
/** fiéis do pátio */
export const FIEIS: Pre[] = [
  { mulher: true, tunica: "#c98a6a", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#f3e6c8", cabecaCor2: "#9a5a3e", cabelo: "#4a2f1e", pele: PELE.morena },
  { tunica: "#9fb681", faixa: "#775638", cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "cheia", barbaCor: "#3a2a22", pele: PELE.escura },
  { tunica: "#d9bd8a", faixa: "#8a5631", cabeca: "touca", cabecaCor: "#efe2c4", cabecaCor2: "#8a6c4d", barba: "longa", barbaCor: "#e3ddd0", pele: PELE.morena },
  { mulher: true, tunica: "#8fa9c4", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#5f86ad", cabelo: "#3f2718", pele: PELE.clara },
];

/** olhos baixos (pálpebra pesada, pupila embaixo) desenhados por cima dos olhos do Pessoa2 */
const OlhosBaixos: React.FC<{ pele: string; incl: number; vira: number; lagrima?: number }> = ({ pele, incl, vira, lagrima = 0 }) => {
  const exE = -20 * (1 - 0.15 * Math.max(0, -vira)), exD = 20 * (1 - 0.15 * Math.max(0, vira));
  const y = -296;
  return (
    <g transform={`rotate(${f1(incl)} 0 -246)`}>
      <g transform={`translate(${f1(vira * 10)} 0)`}>
        {[exE, exD].map((x, i) => (
          <g key={i}>
            <ellipse cx={x} cy={-298} rx={9.5} ry={11.5} fill={pele} />
            <path d={`M${f1(x - 6.6)} ${y} A6.6 6.6 0 0 0 ${f1(x + 6.6)} ${y} Z`} fill={L} />
            <path d={`M${f1(x - 8.4)} ${y - 0.6} Q${f1(x)} ${y + 1.6} ${f1(x + 8.4)} ${y - 0.6}`} stroke={L} strokeWidth={3.6} fill="none" strokeLinecap="round" />
            <circle cx={x - 2} cy={y + 2.6} r={1.5} fill="#fff" />
          </g>
        ))}
        {lagrima > 0 && lagrima < 1 && (
          <path transform={`translate(${f1(exD + 4)} ${f1(-288 + lagrima * 34)})`} d="M0 -8 q7 11 0 16 q-7 -5 0 -16 z" fill="#bfdcea" stroke={L} strokeWidth={2.2} strokeLinejoin="round" opacity={1 - lagrima * lagrima} />
        )}
      </g>
    </g>
  );
};

/** bolsinha de moedas (ponto de amarrar na origem) */
export const Bolsinha: React.FC<{ a?: number; s?: number }> = ({ a = 0, s = 1 }) => (
  <g transform={`scale(${s}) rotate(${f1(Math.sin(a * 3.1) * 6)})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -4 L0 6" stroke={L} strokeWidth={3} />
    <path d="M-15 8 C-24 18 -26 38 -14 46 C-6 51 8 51 15 45 C26 36 22 18 14 8 Z" fill="#9a6a3e" stroke={L} strokeWidth={3.6} />
    <path d="M-13 9 C-6 14 6 14 13 9" stroke={L} strokeWidth={3} fill="none" />
    <path d="M-8 22 q8 5 16 0" stroke={L} strokeWidth={2} fill="none" opacity={0.4} />
    <circle cx={-5} cy={5} r={6} fill="#edbd4f" stroke={L} strokeWidth={2.4} />
    <circle cx={6} cy={4} r={5.4} fill="#f5d27a" stroke={L} strokeWidth={2.4} />
    <text x={0} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={15} fill="#f5d27a">$</text>
  </g>
);

export type PublicanoProps = Pre & { id: string; a?: number; baixos?: boolean; lagr?: number };
/** publicano: Pessoa2 + bolsinha de moedas na cintura + (opcional) olhos baixos e lágrima */
export const Publicano: React.FC<PublicanoProps> = ({ id, a = 0, baixos, lagr = 0, ...p }) => {
  const incl = p.incl ?? 0, vira = p.vira ?? 0;
  return (
    <g>
      <Pessoa2 id={id} {...PUBLICANO} {...p} />
      <g transform="translate(-34 -150)"><Bolsinha a={a} /></g>
      {/* remendo na túnica (gente simples, mas de roupa escura de cobrador) */}
      <Fio d="M-30 -98 l14 2 M24 -60 l12 -2" sw={2.4} op={0.4} cor={L} />
      {baixos && <OlhosBaixos pele={p.pele ?? PUBLICANO.pele ?? PELE.media} incl={incl} vira={vira} lagrima={lagr} />}
    </g>
  );
};

/** fariseu: Pessoa2 + listras e franjas azuis no tallit + filactério na testa */
export const Fariseu: React.FC<Pre & { id: string }> = ({ id, ...p }) => {
  const incl = p.incl ?? 0, vira = p.vira ?? 0, larg = p.larg ?? FARISEU.larg ?? 1;
  return (
    <g>
      <Pessoa2 id={id} {...FARISEU} {...p} />
      {/* listras azuis e franjas (tsitsit) nas pontas do tallit */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${f1(l * larg)} 1)`} strokeLinecap="round">
          <path d="M60 -78 L89 -82 M61 -62 L91 -66" stroke={AZUL_FRANJA} strokeWidth={5} />
          <path d="M84 -26 L82 6 M90 -26 L91 8 M96 -27 L100 4" stroke={L} strokeWidth={6} />
          <path d="M84 -26 L82 6 M90 -26 L91 8 M96 -27 L100 4" stroke={AZUL_FRANJA} strokeWidth={3} />
          <circle cx={90} cy={-20} r={6} fill={AZUL_FRANJA} stroke={L} strokeWidth={2.4} />
        </g>
      ))}
      {/* filactério: caixinha preta na testa com a tira */}
      <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(vira * 3)} 0)`}>
        <path d="M-53 -322 Q0 -344 53 -322" stroke="#2b1d17" strokeWidth={5} fill="none" strokeLinecap="round" />
        <rect x={-13} y={-356} width={26} height={22} rx={3} fill="#2b1d17" stroke={L} strokeWidth={2.4} />
        <path d="M-8 -351 L6 -351" stroke="#6b5a50" strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** pessoa posicionada (pés em x,y); esp = espelhada; lavado = mais clara (longe) */
export const Pos: React.FC<{ x: number; y: number; s: number; esp?: boolean; sq?: [number, number]; rot?: number; op?: number; children: React.ReactNode }> = ({ x, y, s, esp, sq = [1, 1], rot = 0, op = 1, children }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * sq[0] * (esp ? -1 : 1))} ${f1(s * sq[1])})`} filter="url(#t2)" opacity={op}>{children}</g>
);

/** gota de suor (centro na origem) */
export const Gota: React.FC<{ s?: number; op?: number }> = ({ s = 1, op = 1 }) => (
  <path transform={`scale(${s})`} d="M0 -13 C5 -6 9 -1 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 -1 -5 -6 0 -13 Z" fill="#bfe3f5" stroke={L} strokeWidth={2.6} opacity={op} />
);

// ================================================================== CRONÔMETRO DE BOLSO
/** cronômetro dourado de bolso (centro do mostrador na origem). ang = ponteiro (graus); rotulo embaixo; giro = risquinhos de velocidade */
export const CronoBolso: React.FC<{ r?: number; ang?: number; rotulo?: string; giro?: number; corRot?: string }> = ({ r = 60, ang = 0, rotulo, giro = 0, corRot = TINTA }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={6} cy={r * 0.22 + 10} rx={r * 1.02} ry={r * 1.02} fill={TINTA} opacity={0.18} />
    {/* coroa e argola */}
    <circle cx={0} cy={-r - 26} r={13} fill="none" stroke={L} strokeWidth={9} />
    <circle cx={0} cy={-r - 26} r={13} fill="none" stroke="#edbd4f" strokeWidth={4.5} />
    <rect x={-11} y={-r - 16} width={22} height={20} rx={4} fill="#d9a23a" stroke={L} strokeWidth={4} />
    <rect x={r * 0.62} y={-r * 0.92} width={16} height={14} rx={3} fill="#d9a23a" stroke={L} strokeWidth={3.4} transform={`rotate(40 ${r * 0.7} ${-r * 0.85})`} />
    {/* caixa e mostrador */}
    <circle r={r} fill="#edbd4f" stroke={L} strokeWidth={5} />
    <circle r={r * 0.8} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
    {Array.from({ length: 12 }, (_, i) => {
      const g = (i / 12) * Math.PI * 2, r0 = r * (i % 3 ? 0.66 : 0.6), r1 = r * 0.74;
      return <path key={i} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} L${f1(Math.cos(g) * r1)} ${f1(Math.sin(g) * r1)}`} stroke={L} strokeWidth={i % 3 ? 2.4 : 4} />;
    })}
    <path d={`M${f1(-r * 0.45)} ${f1(-r * 0.35)} q${f1(r * 0.2)} ${f1(-r * 0.25)} ${f1(r * 0.5)} ${f1(-r * 0.3)}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} />
    <g transform={`rotate(${f1(ang)})`}>
      <path d={`M0 ${f1(r * 0.14)} L0 ${f1(-r * 0.64)}`} stroke={COR.verm} strokeWidth={5} />
    </g>
    <circle r={6} fill={L} />
    {giro > 0.01 && (
      <g opacity={c01(giro)} stroke={L} strokeWidth={4.5} fill="none">
        <path d={`M${f1(-r * 1.25)} ${f1(-r * 0.3)} A${f1(r * 1.28)} ${f1(r * 1.28)} 0 0 1 ${f1(-r * 0.55)} ${f1(-r * 1.15)}`} />
        <path d={`M${f1(r * 1.25)} ${f1(r * 0.3)} A${f1(r * 1.28)} ${f1(r * 1.28)} 0 0 1 ${f1(r * 0.55)} ${f1(r * 1.15)}`} />
      </g>
    )}
    {rotulo && (
      <g transform={`translate(0 ${f1(r + 44)}) rotate(-3)`}>
        <rect x={-rotulo.length * 15 - 18} y={-30} width={rotulo.length * 30 + 36} height={58} rx={10} fill={COR.papelClaro} stroke={TINTA} strokeWidth={4.5} />
        <text y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={corRot} letterSpacing={1}>{rotulo}</text>
      </g>
    )}
  </g>
);

// ================================================================== ROLO DE FALA (fita de pergaminho)
export type Seg = { d: [Pt, Pt, Pt, Pt]; verso?: boolean; marca?: string } | { pts: Pt[]; verso?: boolean; marca?: string };
export type Caminho = { pts: Pt[]; s: number[]; verso: boolean[]; total: number; marca: Record<string, number> };
const bez = (p: [Pt, Pt, Pt, Pt], t: number): Pt => {
  const u = 1 - t;
  return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0], u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]];
};
/** amostra uma lista de segmentos (cúbicas ou pontos) numa polilinha com comprimento acumulado */
export const caminho = (segs: Seg[], passo = 14): Caminho => {
  const pts: Pt[] = [], verso: boolean[] = [], marca: Record<string, number> = {};
  for (const sg of segs) {
    let ps: Pt[];
    if ("d" in sg) {
      const p = sg.d;
      const est = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) + Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]) + Math.hypot(p[3][0] - p[2][0], p[3][1] - p[2][1]);
      const n = Math.max(4, Math.ceil(est / passo));
      ps = Array.from({ length: n + 1 }, (_, i) => bez(p, i / n));
    } else ps = sg.pts;
    if (pts.length) ps = ps.slice(1);
    if (sg.marca) marca[sg.marca] = pts.length ? pts.length - 1 : 0;
    for (const q of ps) { pts.push(q); verso.push(!!sg.verso); }
  }
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const m2: Record<string, number> = {};
  for (const k in marca) m2[k] = s[marca[k]];
  return { pts, s, verso, total: s[s.length - 1], marca: m2 };
};

/** índice e ponto final para o comprimento visível vis */
const corta = (c: { pts: Pt[]; s: number[] }, vis: number): { n: number; fim: Pt; ang: number } => {
  const { pts, s } = c;
  if (vis >= s[s.length - 1]) {
    const n = pts.length - 1, a0 = pts[n - 1], a1 = pts[n];
    return { n, fim: a1, ang: Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) };
  }
  let i = 1;
  while (i < s.length - 1 && s[i] < vis) i++;
  const t = (vis - s[i - 1]) / Math.max(0.001, s[i] - s[i - 1]);
  const p0 = pts[i - 1], p1 = pts[i];
  return { n: i - 1, fim: [mix(p0[0], p1[0], t), mix(p0[1], p1[1], t)], ang: Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) };
};

const dPts = (ps: Pt[]) => ps.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ");

export type Frase = { t: string; s0: number; tam?: number; cor?: string };
/**
 * Fita de pergaminho que sai da boca e cresce (vis = comprimento visível). `pts` pode estar deformado (queda/enrolar).
 * `atras` (opcional) marca os pontos que ficam ATRÁS do corpo; parte = "atras" desenha só esses, "frente" só o resto.
 */
export const Rolo: React.FC<{
  id: string; c: Caminho; pts?: Pt[]; vis: number; larg?: number; frases?: Frase[]; textoOp?: number; parte?: "tudo" | "frente" | "atras"; atras?: boolean[]; ponta?: boolean;
}> = ({ id, c, pts: ptsD, vis, larg = 60, frases = [], textoOp = 1, parte = "tudo", atras, ponta = true }) => {
  if (vis <= 2) return null;
  const pts = ptsD ?? c.pts;
  const cc = { pts, s: c.s };
  const { n, fim, ang } = corta(cc, vis);
  const vp: Pt[] = [...pts.slice(0, n + 1), fim];
  // trechos contínuos por grupo (frente/atrás) e por verso
  const runs: { ps: Pt[]; verso: boolean; atras: boolean }[] = [];
  for (let i = 0; i < vp.length - 1; i++) {
    const at = !!atras?.[i], vs = c.verso[i];
    const last = runs[runs.length - 1];
    if (last && last.atras === at && last.verso === vs) last.ps.push(vp[i + 1]);
    else runs.push({ ps: [vp[i], vp[i + 1]], verso: vs, atras: at });
  }
  const sel = runs.filter((r) => parte === "tudo" || (parte === "atras" ? r.atras : !r.atras));
  const full = dPts(pts);
  const mostraTexto = parte !== "atras" && textoOp > 0.01;
  return (
    <g strokeLinejoin="round" strokeLinecap="butt" fill="none">
      {sel.map((r, i) => <path key={`s${i}`} d={dPts(r.ps)} stroke={TINTA} strokeWidth={larg + 8} opacity={0.14} transform="translate(7 11)" />)}
      {sel.map((r, i) => <path key={`o${i}`} d={dPts(r.ps)} stroke={L} strokeWidth={larg + 8} />)}
      {sel.map((r, i) => <path key={`f${i}`} d={dPts(r.ps)} stroke={r.verso ? "#e2cd9c" : "#fbf1d6"} strokeWidth={larg} />)}
      {sel.map((r, i) => <path key={`l${i}`} d={dPts(r.ps)} stroke={L} strokeWidth={2} opacity={0.22} strokeDasharray="2 16" />)}
      {mostraTexto && (
        <g>
          <defs><path id={id} d={full} /></defs>
          {frases.map((fr, i) => {
            const tam = fr.tam ?? larg * 0.6;
            const len = fr.t.length * tam * 0.53;
            const k = c01((vis - fr.s0 - len * 0.35) / (len * 0.65));
            if (k <= 0) return null;
            return (
              <text key={i} fontFamily={FONTE.titulo} fontSize={tam} fill={fr.cor ?? TINTA} letterSpacing={1} dy={tam * 0.36} opacity={textoOp * k}>
                <textPath href={`#${id}`} startOffset={f1(fr.s0)}>{fr.t}</textPath>
              </text>
            );
          })}
        </g>
      )}
      {ponta && parte !== "atras" && (
        <g transform={`translate(${f1(fim[0])} ${f1(fim[1])}) rotate(${f1((ang * 180) / Math.PI)})`}>
          <rect x={-14} y={-larg / 2 - 10} width={28} height={larg + 20} rx={13} fill="#f1e0b8" stroke={L} strokeWidth={4} />
          <path d={`M0 ${f1(-larg / 2 - 6)} L0 ${f1(larg / 2 + 6)}`} stroke={L} strokeWidth={2.4} opacity={0.35} />
          <ellipse cx={0} cy={-larg / 2 - 10} rx={14} ry={5} fill="#d9c08e" stroke={L} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

// ================================================================== TEMPLO
const PEDRA = "#f2e5c7", PEDRA2 = "#e5d3ac", OURO_T = "#e9b949";

/** coluna (base no centro, em x,y): fuste com caneluras, base e capitel */
export const Coluna: React.FC<{ x: number; y: number; w: number; h: number; cor?: string; longe?: boolean }> = ({ x, y, w, h, cor = PEDRA, longe }) => {
  const ln = longe ? LONGE : L, sw = longe ? 2.6 : 4;
  const hw = w / 2, bh = w * 0.32, ch = w * 0.42;
  const top = y - h;
  return (
    <g strokeLinejoin="round">
      <rect x={x - hw * 1.32} y={y - bh} width={w * 1.32} height={bh} rx={3} fill={PEDRA2} stroke={ln} strokeWidth={sw} />
      <rect x={x - hw * 1.18} y={y - bh * 1.7} width={w * 1.18} height={bh * 0.75} rx={3} fill={cor} stroke={ln} strokeWidth={sw} />
      <path d={`M${x - hw} ${y - bh * 1.7} L${x - hw * 0.9} ${top + ch} L${x + hw * 0.9} ${top + ch} L${x + hw} ${y - bh * 1.7} Z`} fill={cor} stroke={ln} strokeWidth={sw} />
      <path d={`M${x + hw * 0.4} ${y - bh * 1.7} L${x + hw * 0.36} ${top + ch} L${x + hw * 0.9} ${top + ch} L${x + hw} ${y - bh * 1.7} Z`} fill="#7a6c94" opacity={0.13} />
      {[-0.5, -0.1, 0.3].map((k, i) => <path key={i} d={`M${f1(x + hw * k)} ${f1(y - bh * 1.8)} L${f1(x + hw * k * 0.92)} ${f1(top + ch + 6)}`} stroke={ln} strokeWidth={sw * 0.55} opacity={0.35} />)}
      <path d={`M${x - hw * 1.3} ${top + ch} L${x - hw * 1.1} ${top + ch * 0.35} L${x + hw * 1.1} ${top + ch * 0.35} L${x + hw * 1.3} ${top + ch} Z`} fill={PEDRA2} stroke={ln} strokeWidth={sw} />
      <rect x={x - hw * 1.42} y={top} width={w * 1.42} height={ch * 0.38} rx={3} fill={cor} stroke={ln} strokeWidth={sw} />
      {[-1, 1].map((l) => <circle key={l} cx={x + l * hw * 1.08} cy={top + ch * 0.62} r={w * 0.11} fill={cor} stroke={ln} strokeWidth={sw * 0.7} />)}
    </g>
  );
};

/** santuário do Templo de Herodes (centro da base em x,y; escala s): bloco alto de pedra clara, cornija dourada com
 *  pontinhas, portal alto com o véu colorido e a videira de ouro, alas laterais e escadaria */
export const Santuario: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* fumaça do incenso subindo atrás */}
    {[0, 1, 2].map((i) => {
      const u = (a * 0.22 + i / 3) % 1;
      return <circle key={i} cx={f1(-120 + Math.sin(a * 0.9 + i * 2) * 14 + u * 30)} cy={f1(-500 - u * 260)} r={f1(20 + u * 34)} fill="#fffaf0" opacity={0.55 * Math.sin(Math.PI * u)} />;
    })}
    {/* alas */}
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l} 1)`}>
        <rect x={180} y={-300} width={130} height={300} fill={PEDRA2} stroke={L} strokeWidth={4} />
        <rect x={176} y={-314} width={138} height={18} fill={OURO_T} stroke={L} strokeWidth={4} />
        {[214, 268].map((wx) => <rect key={wx} x={wx - 12} y={-230} width={24} height={44} rx={10} fill="#8a6a4e" stroke={L} strokeWidth={3} />)}
        <Fio d="M184 -120 L306 -120 M184 -200 L306 -200" sw={2.4} op={0.25} cor={L} />
      </g>
    ))}
    {/* bloco principal */}
    <rect x={-180} y={-480} width={360} height={480} fill={PEDRA} stroke={L} strokeWidth={4} />
    <path d="M100 -470 L176 -470 L176 -4 L100 -4 Z" fill="#7a6c94" opacity={0.1} />
    <Fio d="M-180 -360 L180 -360 M-180 -240 L180 -240 M-180 -120 L180 -120 M-120 -480 l0 120 M60 -480 l0 120 M-60 -360 l0 120 M120 -360 l0 120 M-130 -240 l0 120 M130 -240 l0 120" sw={2.4} op={0.22} cor={L} />
    {/* cornija + pontinhas douradas */}
    <rect x={-192} y={-500} width={384} height={26} fill={OURO_T} stroke={L} strokeWidth={4} />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-180 + i * 30} -500 l0 -18`} stroke={L} strokeWidth={6} strokeLinecap="round" />)}
    {Array.from({ length: 13 }, (_, i) => <path key={`b${i}`} d={`M${-180 + i * 30} -500 l0 -18`} stroke={OURO_T} strokeWidth={2.6} strokeLinecap="round" />)}
    {/* portal */}
    <rect x={-74} y={-336} width={148} height={336} fill="#e8c46a" stroke={L} strokeWidth={4} />
    <rect x={-58} y={-320} width={116} height={320} fill="#5e3a46" stroke={L} strokeWidth={3.4} />
    {/* o véu (azul, púrpura, escarlate) */}
    {["#4f6fa8", "#7a4f8f", "#b8432e", "#f1e4c6", "#4f6fa8", "#7a4f8f", "#b8432e"].map((c, i) => (
      <rect key={i} x={-56} y={-318 + i * 45.4} width={112} height={45.4} fill={c} />
    ))}
    <Fio d={`M-30 -318 C${f1(-34 + Math.sin(a * 1.3) * 3)} -200 -26 -100 -30 0 M18 -318 C${f1(14 + Math.sin(a * 1.1 + 1) * 3)} -200 22 -100 18 0`} sw={2.4} op={0.35} cor={L} />
    <rect x={-58} y={-320} width={116} height={320} fill="none" stroke={L} strokeWidth={3.4} />
    {/* videira de ouro sobre o portal */}
    <path d="M-80 -352 C-50 -372 -20 -340 0 -356 C20 -372 50 -340 80 -356" stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-80 -352 C-50 -372 -20 -340 0 -356 C20 -372 50 -340 80 -356" stroke={OURO_T} strokeWidth={4.5} fill="none" strokeLinecap="round" />
    {[-56, -14, 30, 66].map((cx, i) => <circle key={i} cx={cx} cy={i % 2 ? -346 : -366} r={7} fill="#f5d27a" stroke={L} strokeWidth={2.4} />)}
    {/* pilastras */}
    {[-140, -104, 104, 140].map((px) => (
      <g key={px}>
        <rect x={px - 11} y={-440} width={22} height={440} fill="#f7eedb" stroke={L} strokeWidth={3} />
        <rect x={px - 15} y={-452} width={30} height={14} fill={OURO_T} stroke={L} strokeWidth={3} />
      </g>
    ))}
    {/* escadaria */}
    {[0, 1, 2].map((i) => <rect key={i} x={-330 - i * 22} y={i * 14} width={660 + i * 44} height={14} fill={i % 2 ? PEDRA2 : PEDRA} stroke={L} strokeWidth={3.4} />)}
  </g>
);

/** piso de pedra clara do pátio (do horizonte y0 até o fim), com juntas em perspectiva a partir de (vx, y0 − 80) */
export const Piso: React.FC<{ y0: number; vx?: number; cor?: string }> = ({ y0, vx = 540, cor = "#efe2c3" }) => {
  const ys: number[] = [];
  for (let k = 0, yy = y0 + 22; yy < 2100; k++) { ys.push(yy); yy += 26 + k * k * 4.2 + k * 10; }
  return (
    <g>
      <rect x={-400} y={y0} width={1880} height={2200 - y0} fill={cor} />
      <path d={`M-400 ${y0} L1480 ${y0}`} stroke={L} strokeWidth={4} />
      <g stroke={L} strokeWidth={2.6} opacity={0.22}>
        {ys.map((yy) => <path key={yy} d={`M-400 ${yy} L1480 ${yy}`} />)}
        {Array.from({ length: 15 }, (_, i) => {
          const xb = -1200 + i * 250;
          return <path key={i} d={`M${f1(mix(vx, xb, 0.03))} ${y0} L${xb} 2100`} />;
        })}
      </g>
      <rect x={-400} y={y0} width={1880} height={140} fill="#fffaf0" opacity={0.25} />
    </g>
  );
};

// ================================================================== BALÃO E CARIMBO
export type Palav = { t: string; cor?: string; on: number };
/** balão de fala simples e arredondado (centro na origem; cauda até `cauda`); linhas de palavras que entram (on 0..1) */
export const BalaoReza: React.FC<{ w: number; h: number; linhas: Palav[][]; tam: number; cauda: Pt }> = ({ w: bw, h: bh, linhas, tam, cauda }) => {
  const r = Math.min(bh / 2, 70);
  const bx = Math.max(-bw / 2 + 80, Math.min(bw / 2 - 80, cauda[0] * 0.35));
  const caudaD = `M${f1(bx - 40)} ${bh / 2 - 6} Q${f1(bx + (cauda[0] - bx) * 0.2)} ${f1(bh / 2 + (cauda[1] - bh / 2) * 0.5)} ${f1(cauda[0])} ${f1(cauda[1])} Q${f1(bx + 30)} ${f1(bh / 2 + 20)} ${f1(bx + 34)} ${bh / 2 - 6} Z`;
  const lh = tam * 1.12;
  const y0 = -((linhas.length - 1) * lh) / 2;
  return (
    <g strokeLinejoin="round">
      <rect x={-bw / 2 + 8} y={-bh / 2 + 12} width={bw} height={bh} rx={r} fill={TINTA} opacity={0.2} />
      <path d={caudaD} fill="#fffdf6" stroke={L} strokeWidth={6} />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={r} fill="#fffdf6" stroke={L} strokeWidth={6} />
      <path d={`M${f1(bx - 34)} ${bh / 2 - 2} L${f1(bx + 30)} ${bh / 2 - 2}`} stroke="#fffdf6" strokeWidth={10} />
      {linhas.map((l, i) => (
        <text key={i} y={f1(y0 + i * lh + tam * 0.36)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
          {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA} opacity={c01(p.on)}>{p.t}</tspan>)}
        </text>
      ))}
    </g>
  );
};

/** carimbo dourado "JUSTIFICADO" (centro na origem). k = 0..1 do baque (escala), brilho = cintilas */
export const CarimboOuro: React.FC<{ txt?: string; tam?: number; brilho?: number; a?: number }> = ({ txt = "JUSTIFICADO", tam = 70, brilho = 0, a = 0 }) => {
  const bw = txt.length * tam * 0.56 + tam * 1.1, bh = tam * 1.7;
  return (
    <g strokeLinejoin="round">
      <rect x={-bw / 2 + 8} y={-bh / 2 + 12} width={bw} height={bh} rx={18} fill={TINTA} opacity={0.2} />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={18} fill="#fff6da" stroke={L} strokeWidth={6} />
      <rect x={-bw / 2 + 12} y={-bh / 2 + 12} width={bw - 24} height={bh - 24} rx={12} fill="none" stroke="#d9a23a" strokeWidth={7} />
      <rect x={-bw / 2 + 24} y={-bh / 2 + 24} width={bw - 48} height={bh - 48} rx={8} fill="none" stroke="#d9a23a" strokeWidth={2.6} />
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#c4861f" stroke={L} strokeWidth={3} paintOrder="stroke" letterSpacing={3}>{txt}</text>
      {brilho > 0.01 && [[-bw / 2 + 6, -bh / 2 + 4, 26], [bw / 2 - 4, -bh / 2 + 10, 20], [bw / 2 - 20, bh / 2 - 2, 16]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a * 50 + i * 30)})`} opacity={brilho * (0.5 + 0.5 * Math.abs(Math.sin(a * 4 + i)))}><Cintila r={r} cor="#fff1b8" /></g>
      ))}
    </g>
  );
};
