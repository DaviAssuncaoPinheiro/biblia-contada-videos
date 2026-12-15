// MICRÓBIO — a bactéria penetra. Bolota com espinhos MACIOS arredondados (pili) em volta, flagelo ondulante atrás,
// óculos escuros de metido e sorriso de canto. Chega surfando numa batata frita pelo esôfago e se dá mal no ácido:
// tira os óculos em choque e DERRETE virando fumacinha com olhinhos X (cômico, nada nojento).
// Variantes (`tipo`): 1 roxo redondo · 2 verde-musgo bastonete · 3 laranja espiralzinho.
// Pés na origem; altura ≈ 150. `a` = tempo (s) para flagelo/pili/fumaça.
import React from "react";
import { C, Expr, FONTE, Mao, Massa, Membro, Pt, Risco, Rosto, SombraChao, SW, Suor, curva, useUid } from "../base";
import { misturaCor, suaviza } from "./gosmo";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const c01 = (x: number) => Math.min(1, Math.max(0, x));

export const CORES_MICROBIO = {
  1: { cor: C.microbio, sombra: C.microbioS, brilho: C.microbioB, nome: "roxo" },
  2: { cor: "#8fa84c", sombra: "#5d7430", brilho: "#d4e59a", nome: "verde-musgo" },
  3: { cor: "#ff9a3c", sombra: "#d46a14", brilho: "#ffd6a6", nome: "laranja" },
} as const;

/* ------------------------------------------------------------------ BATATA FRITA */
/** Batata frita (palito) deitada; base no chão (y=0), centrada em x. `comp` = comprimento. */
export const BatataFrita: React.FC<{ comp?: number; esp?: number; rot?: number; seed?: number }> = ({ comp = 250, esp = 30, rot = 0, seed = 1 }) => {
  const L = comp / 2, h = esp;
  const d = `M${-L + 10} ${-h} Q${-L * 0.3} ${-h - 3} ${L - 12} ${-h + 1} Q${L + 2} ${-h + 2} ${L} ${-h * 0.45} Q${L + 1} 0 ${L - 12} 0 Q0 2 ${-L + 12} -1 Q${-L - 2} -2 ${-L} ${-h * 0.5} Q${-L} ${-h} ${-L + 10} ${-h} Z`;
  const sal = Array.from({ length: Math.round(comp / 22) }, (_, i) => [(-L + 18 + ((i * 47 + seed * 13) % (comp - 36))), -h * (0.25 + ((i * 29) % 10) / 16), (i * 37) % 90] as const);
  return (
    <g transform={`rotate(${rot})`}>
      <Massa d={d} cor="#ffd45a" sombra="#e3a22a" luz={7} brilho={[-L * 0.3, -h * 0.72, L * 0.45, h * 0.12, -1]} corBrilho="#fff6c4" opBrilho={0.9}>
        {/* pontas tostadas */}
        <ellipse cx={-L} cy={-h / 2} rx={16} ry={h} fill="#c9842a" opacity={0.55} />
        <ellipse cx={L} cy={-h / 2} rx={14} ry={h} fill="#c9842a" opacity={0.55} />
        {/* aresta do palito (é quadradinho) */}
        <path d={`M${-L + 14} ${-h * 0.36} Q0 ${-h * 0.42} ${L - 14} ${-h * 0.36}`} fill="none" stroke="#e3a22a" strokeWidth={3} opacity={0.8} />
        {[-0.5, 0.15, 0.6].map((k, i) => <circle key={i} cx={L * k} cy={-h * 0.18} r={2.2} fill="#c9842a" opacity={0.7} />)}
      </Massa>
      {sal.map(([x, y, r], i) => <rect key={i} x={x - 2.5} y={y - 2.5} width={5} height={5} rx={1} fill="#fff" stroke={C.linha} strokeWidth={1.3} transform={`rotate(${r} ${x} ${y})`} />)}
    </g>
  );
};

/* ------------------------------------------------------------------ ÓCULOS ESCUROS */
const Lente: React.FC<{ x: number; lado: number }> = ({ x, lado }) => {
  const id = useUid("ln");
  const d = `M${x - 17} -12 L${x + 17} -12 Q${x + 20} -12 ${x + 19} -7 L${x + 15} 8 Q${x + 13} 13 ${x + 7} 13 L${x - 8} 13 Q${x - 14} 13 ${x - 16} 7 L${x - 20} -7 Q${x - 20} -12 ${x - 17} -12 Z`;
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#1d1824" />
      <g clipPath={`url(#${id})`}>
        <path d={`M${x - 20} 13 L${x - 20} 2 Q${x} -2 ${x + 20} -6 L${x + 20} 13 Z`} fill="#3c3150" />
        <path d={`M${x - 10 + lado} -14 l-12 30 l7 0 l12 -30 Z M${x + 5 + lado} -14 l-12 30 l4 0 l12 -30 Z`} fill="#fff" opacity={0.85} />
      </g>
      <path d={d} fill="none" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};
/** óculos escuros de metido; centro entre as lentes, largura ≈ 80 */
export const OculosEscuros: React.FC<{ s?: number; hastes?: boolean }> = ({ s = 1, hastes = true }) => (
  <g transform={`scale(${s})`}>
    {hastes && <path d="M-36 -8 L-46 -10 M36 -8 L46 -10" stroke={C.linha} strokeWidth={5} strokeLinecap="round" />}
    <path d="M-4 -8 Q0 -12 4 -8" fill="none" stroke={C.linha} strokeWidth={6} strokeLinecap="round" />
    <Lente x={-21} lado={0} />
    <Lente x={21} lado={2} />
  </g>
);

/* ------------------------------------------------------------------ FUMACINHA (derretido) */
/** fumacinha com olhinhos X (o micróbio depois do "pof"); base da fumaça na origem */
export const Fumacinha: React.FC<{ a?: number; cor?: string; s?: number }> = ({ a = 0, cor = "#e9def6", s = 1 }) => {
  const sw = Math.sin(a * 5) * 4;
  const d = `M-24 -34 C-26 -66 26 -66 24 -34 C23 -20 14 -14 8 -4 C${4 + sw} 4 ${12 + sw} 10 ${6 + sw} 18 C${-6 + sw} 12 ${-2 + sw} 4 -8 -2 C-16 -8 -23 -18 -24 -34 Z`;
  return (
    <g transform={`scale(${s})`}>
      <Massa d={d} cor={cor} sombra={misturaCor(cor, "#9b8aae", 0.45)} luz={6} brilho={[-10, -50, 8, 5, -30]} sw={SW * 0.85} />
      {[-9, 9].map((x) => <Risco key={x} d={`M${x - 5} -45 L${x + 5} -35 M${x + 5} -45 L${x - 5} -35`} sw={3.4} />)}
      <ellipse cx={0} cy={-26} rx={3.6} ry={4.4} fill={C.bocaDentro} stroke={C.linha} strokeWidth={2.6} />
    </g>
  );
};

/** nuvem do "pof" (centro na origem) */
const Pof: React.FC<{ k: number; texto?: boolean }> = ({ k, texto = true }) => {
  if (k <= 0 || k >= 1) return null;
  const sc = k < 0.25 ? 1.2 * (1 - Math.pow(1 - k / 0.25, 3)) : 1.2 - 0.25 * ((k - 0.25) / 0.75);
  const op = k < 0.5 ? 1 : 1 - (k - 0.5) / 0.5;
  const bolas: [number, number, number][] = [[-34, 4, 26], [0, -14, 32], [34, 2, 26], [-16, 20, 22], [20, 20, 22], [0, 8, 28]];
  return (
    <g opacity={op} transform={`scale(${sc})`}>
      {bolas.map(([x, y, r], i) => <circle key={"l" + i} cx={x} cy={y} r={r + 3} fill={C.linha} />)}
      {bolas.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r - 1} fill="#efe8f6" />)}
      {bolas.slice(0, 3).map(([x, y, r], i) => <ellipse key={"b" + i} cx={x - r * 0.3} cy={y - r * 0.35} rx={r * 0.35} ry={r * 0.2} fill="#fff" />)}
      {texto && <text x={0} y={-58} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#fff" stroke={C.linha} strokeWidth={8} paintOrder="stroke" transform={`rotate(-8)`}>POF!</text>}
    </g>
  );
};

/* ------------------------------------------------------------------ CORPO */
type Forma = { pts: Pt[]; face: Pt; flag: Pt; flagDir: Pt };
const forma = (tipo: 1 | 2 | 3): Forma => {
  if (tipo === 2) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 8; i++) { const g = Math.PI + (i / 8) * Math.PI; pts.push([Math.cos(g) * 42, -110 + Math.sin(g) * 42]); }
    pts.push([43, -92]);
    for (let i = 0; i <= 8; i++) { const g = (i / 8) * Math.PI; pts.push([Math.cos(g) * 42, -72 + Math.sin(g) * 42]); }
    pts.push([-43, -92]);
    return { pts, face: [0, -104], flag: [40, -112], flagDir: [0.9, -0.42] };
  }
  if (tipo === 3) {
    // saca-rolha: lados ondulam EM FASE (parece mola/espiral), pontas redondas
    const N = 14, cx = (t: number) => 11 * Math.sin(t * Math.PI * 2 * 1.75 + 0.6), cy = (t: number) => -42 - 98 * t, wd = (t: number) => 38 + 5 * Math.sin(Math.PI * t);
    const dir: Pt[] = [], esq: Pt[] = [];
    for (let i = 0; i <= N; i++) { const t = i / N; dir.push([cx(t) + wd(t), cy(t)]); esq.push([cx(t) - wd(t), cy(t)]); }
    const topo: Pt[] = [[cx(1) + 26, cy(1) - 26], [cx(1), cy(1) - 36], [cx(1) - 26, cy(1) - 26]];
    const base: Pt[] = [[cx(0) - 24, cy(0) + 24], [cx(0), cy(0) + 30], [cx(0) + 24, cy(0) + 24]];
    return { pts: [...base.slice(1), ...dir, ...topo, ...esq.reverse(), base[0]], face: [cx(0.66) * 0.5, -108], flag: [36, -112], flagDir: [0.9, -0.42] };
  }
  const pts: Pt[] = Array.from({ length: 13 }, (_, i) => { const g = (i / 13) * Math.PI * 2 + 0.25, r = 55 + 2.5 * Math.sin(g * 3 + 1); return [Math.cos(g) * r, -88 + Math.sin(g) * r * 0.97] as Pt; });
  return { pts, face: [0, -94], flag: [38, -110], flagDir: [0.9, -0.42] };
};

/** pilus: espinho macio com ponta redonda, saindo do ponto p na direção n */
const pilus = (p: Pt, n: Pt, L = 17, w = 6.5) => {
  const t: Pt = [-n[1], n[0]], tip: Pt = [p[0] + n[0] * L, p[1] + n[1] * L];
  const r = w * 0.95;
  return `M${f1(p[0] - t[0] * w)} ${f1(p[1] - t[1] * w)} Q${f1(tip[0] - t[0] * w * 0.6 - n[0] * 4)} ${f1(tip[1] - t[1] * w * 0.6 - n[1] * 4)} ${f1(tip[0] - t[0] * r)} ${f1(tip[1] - t[1] * r)} A${r} ${r} 0 1 1 ${f1(tip[0] + t[0] * r)} ${f1(tip[1] + t[1] * r)} Q${f1(tip[0] + t[0] * w * 0.6 - n[0] * 4)} ${f1(tip[1] + t[1] * w * 0.6 - n[1] * 4)} ${f1(p[0] + t[0] * w)} ${f1(p[1] + t[1] * w)} Z`;
};

export type MicrobioProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number; a?: number; seed?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number; s?: [number, number]; sombra?: boolean;
  tipo?: 1 | 2 | 3; oculos?: boolean | "mao" | "baixo"; /** true = no rosto; "mao" = segurando; "baixo" = escorregou (olhos aparecem) */
  derrete?: number; /** 0…1: encolhe → "pof" → fumacinha com olhinhos X */ pof?: boolean; surfando?: boolean; batataRot?: number;
};

export const Microbio: React.FC<MicrobioProps> = ({
  expr = "maroto", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, a = 0, seed = 1, maoE, maoD, fechaE = 0.5, fechaD = 0.5, dedoD, dedoE, passo,
  s = [1, 1], sombra = true, tipo = 1, oculos = true, derrete = 0, pof = true, surfando = false, batataRot = -4,
}) => {
  const k = c01(derrete), p1 = c01(k / 0.6), p2 = c01((k - 0.6) / 0.4);
  const pal = CORES_MICROBIO[tipo];
  const cor = misturaCor(pal.cor, "#ddd2ea", p1 * 0.55), som = misturaCor(pal.sombra, "#a596b8", p1 * 0.5);
  const F = forma(tipo);
  const ctr: Pt = [F.pts.reduce((s0, p) => s0 + p[0], 0) / F.pts.length, F.pts.reduce((s0, p) => s0 + p[1], 0) / F.pts.length];
  const d = suaviza(F.pts);
  const ps = passo ?? (surfando ? 0.75 : 0);
  const ex: Expr = k > 0.02 ? "panico" : expr;
  const elev = surfando ? 26 : 0;
  // pili: em volta, menos embaixo (pernas)
  const pili = F.pts.map((p, i) => {
    if (p[1] > -46 || (tipo === 3 && (i % 3 || p[1] < -150))) return null;
    const v: Pt = [p[0] - ctr[0], p[1] - ctr[1]], L = Math.hypot(v[0], v[1]);
    const g = Math.atan2(v[1], v[0]) + 0.16 * Math.sin(a * 5 + i * 1.7);
    return pilus([p[0] - (v[0] / L) * 7, p[1] - (v[1] / L) * 7], [Math.cos(g), Math.sin(g)], 11 + (i % 3) * 2.5, 7.5);
  }).filter(Boolean) as string[];
  // flagelo ondulante
  const fd = F.flagDir, fp: Pt = [-fd[1], fd[0]], LF = surfando ? 96 : 80;
  const flag = Array.from({ length: 16 }, (_, i) => {
    const sl = (i / 15) * LF, amp = 12 * Math.pow(sl / LF, 0.7) + 2;
    const w = Math.sin(sl * 0.085 - a * 10 + seed) * amp + (surfando ? sl * 0.25 : 0);
    return [F.flag[0] + fd[0] * sl + fp[0] * w, F.flag[1] + fd[1] * sl + fp[1] * w] as Pt;
  });
  const dFlag = suaviza(flag, false);
  const ultimo = flag[flag.length - 1];
  // membros
  const ombroY = tipo === 2 ? -84 : -80, ombroX = tipo === 2 ? 36 : 44;
  const oE: Pt = [-ombroX, ombroY], oD: Pt = [ombroX, ombroY];
  const mE: Pt = maoE ?? (surfando ? [-92, -126] : k > 0.02 ? [-56, -150] : [-76, -56]);
  const mD: Pt = maoD ?? (surfando ? [86, -66] : k > 0.02 ? [56, -150] : oculos === "mao" ? [74, -112] : [74, -62]);
  const bE = curva(oE, mE, 0.16, 1), bD = curva(oD, mD, 0.16, -1);
  const pE: Pt = [-17 - ps * 22, -4 + Math.max(0, ps) * -8], pD: Pt = [17 + ps * 22, -4 + Math.max(0, -ps) * -8];
  const sh = vira * 10.5 * 1.4;
  const faceX = F.face[0] + vira * 16, faceY = F.face[1];
  // derretendo: o corpo encolhe e amolece (pivô nos pés)
  const sx = 1 - 0.3 * p1 + 0.04 * Math.sin(a * 30) * p1, sy = 1 - 0.55 * p1;
  const corpoVisivel = k < 0.6;
  const oculosNoRosto = (oculos === true || oculos === "baixo") && k < 0.1;
  const oculosNoChao = !!oculos && oculos !== "mao" && k >= 0.1;
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {surfando && <BatataFrita rot={batataRot} />}
      <g transform={`translate(0 ${-elev}) rotate(${surfando ? batataRot : 0})`}>
        {sombra && !surfando && corpoVisivel && <SombraChao rx={62 * sx} />}
        {corpoVisivel && (
          <g transform={`scale(${sx} ${sy})`}>
            <g transform={`rotate(${incl} 0 -40)`}>
              {/* flagelo (atrás) */}
              <path d={dFlag} fill="none" stroke={C.linha} strokeWidth={13} strokeLinecap="round" />
              <path d={dFlag} fill="none" stroke={som} strokeWidth={6} strokeLinecap="round" />
              <circle cx={ultimo[0]} cy={ultimo[1]} r={6} fill={cor} stroke={C.linha} strokeWidth={3.5} />
              {/* pernas + tênis */}
              {[[-16, pE, -1], [16, pD, 1]].map(([x0, p, l], i) => {
                const P = p as Pt, L = l as number;
                return (
                  <g key={i}>
                    <Membro de={[x0 as number, -40]} ate={P} larg={10} cor={som} k={0.08} lado={-L} sw={SW * 0.85} />
                    <g transform={`translate(${P[0] + L * 4} ${P[1] + 3}) scale(${L} 1)`}>
                      <Massa d="M-10 -9 C-10 -15 4 -16 9 -11 C16 -10 21 -6 21 -1 C21 3 18 4 14 4 L-9 4 C-13 4 -13 -4 -10 -9 Z" cor={C.branco} sombra="#d8d2e6" luz={3} brilho={null} sw={SW * 0.75} />
                      <path d="M-11 1 L20 1" stroke={pal.sombra} strokeWidth={3.5} strokeLinecap="round" />
                    </g>
                  </g>
                );
              })}
              {/* pili (atrás do corpo) */}
              {pili.map((pd, i) => <Massa key={i} d={pd} cor={cor} sombra={som} luz={3} brilho={null} sw={SW * 0.8} />)}
              <Massa d={d} cor={cor} sombra={som} luz={13} brilho={[ctr[0] - 24, ctr[1] - 30, 15, 9, -30]} corBrilho={pal.brilho} opBrilho={0.8}>
                {tipo === 3 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-70 ${-34 - i * 28} Q0 ${-52 - i * 28} 70 ${-66 - i * 28}`} fill="none" stroke={som} strokeWidth={7} opacity={0.4} />)}
                {tipo === 2 && <path d="M-30 -92 Q0 -86 30 -92" fill="none" stroke={som} strokeWidth={4} opacity={0.4} />}
                {/* pintinhas de bactéria */}
                {[[-30, -60, 4], [26, -132 + (tipo === 2 ? -8 : 0), 3], [-36, -116, 3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={som} opacity={0.55} />)}
              </Massa>
              <g transform={`translate(${f1(faceX)} ${f1(faceY)})`}>
                <Rosto expr={ex} olhar={olhar} pisca={pisca} boca={boca} tam={10.5} dist={2.75} vira={vira * 0.7} pele={cor} corBochecha={C.rosaBochecha} />
                {oculosNoRosto && <g transform={`translate(${sh} ${oculos === "baixo" ? 15 : 0}) scale(${1 - Math.abs(vira) * 0.22} ${oculos === "baixo" ? 0.92 : 1}) rotate(${oculos === "baixo" ? -4 : 0})`}><OculosEscuros s={0.86} /></g>}
              </g>
              {k > 0.05 && <g opacity={p1}>
                <Suor x={ctr[0] - 58} y={ctr[1] - 22} s={0.8} rot={-20} />
                <Suor x={ctr[0] + 60} y={ctr[1] - 34} s={0.7} rot={20} />
              </g>}
            </g>
            {/* braços */}
            <Membro de={oE} ate={mE} larg={9} cor={som} k={0.16} lado={1} sw={SW * 0.85} />
            <Membro de={oD} ate={mD} larg={9} cor={som} k={0.16} lado={-1} sw={SW * 0.85} />
            {oculos === "mao" && <g transform={`translate(${mD[0] + 30} ${mD[1] - 4}) rotate(${-18})`}><OculosEscuros s={0.8} hastes={false} /><path d="M-34 -6 L-46 -4" stroke={C.linha} strokeWidth={4.5} strokeLinecap="round" /></g>}
            <Mao x={mE[0]} y={mE[1]} ang={bE.ang} r={10.5} cor={cor} sombra={som} lado={-1} fecha={fechaE} dedo={dedoE} />
            <Mao x={mD[0]} y={mD[1]} ang={bD.ang} r={10.5} cor={cor} sombra={som} lado={1} fecha={oculos === "mao" ? 0.85 : fechaD} dedo={dedoD} />
          </g>
        )}
        {/* vapor saindo enquanto derrete */}
        {k > 0.05 && k < 0.75 && [0, 1, 2].map((i) => {
          const ph = (a * 1.3 + i / 3) % 1, x = (i - 1) * 26 + Math.sin(ph * 8 + i) * 6, y = -150 * sy - ph * 70;
          return <Risco key={i} d={`M${x} ${y} q8 -10 0 -18 q-8 -8 0 -18`} sw={5} cor="#bdb0cf" op={Math.sin(ph * Math.PI) * Math.min(1, k * 4)} />;
        })}
        {/* pof + fumacinha */}
        {k >= 0.6 && <g transform="translate(0 -60)"><Pof k={p2 * 1.35} texto={pof} /></g>}
        {k >= 0.62 && <g transform={`translate(${Math.sin(p2 * 7) * 12} ${-40 - p2 * 120})`} opacity={1 - Math.max(0, p2 - 0.75) * 1.6}>
          <Fumacinha a={a} cor={misturaCor(pal.brilho, "#ffffff", 0.35)} s={0.6 + 0.4 * c01(p2 * 3)} />
        </g>}
      </g>
      {oculosNoChao && <g transform={`translate(${20} ${-6 - Math.max(0, 1 - k * 5) * 60}) rotate(${-8 + Math.min(1, k * 5) * 14})`}><OculosEscuros s={0.8} hastes={false} /></g>}
      {(k > 0.62) && sombra && <SombraChao rx={30} op={0.12} />}
    </g>
  );
};

