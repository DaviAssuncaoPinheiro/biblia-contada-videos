// Ep. 20 — ELENCO DO MÓDULO FINAL (marca, objeção, final). Só o cenasFinal.tsx usa. ids SVG com prefixo "fn".
//   FundoPapel20    papel claro creme com brilho quente e raios girando devagar (marca M1–M3a).
//   SeloCadeado20   o selo "ONDE PARA ?" do Hud20 (mesmo desenho, r = 112 em escala 1), com o cadeado que abre.
//   CarimboVoce20   carimbo redondo vermelho "PARA EM / VOCÊ" (golpe da tese), cai grande e amassa (`k` 0..1 = tempo da batida).
//   Medalhao20      moldura redonda de árvore genealógica com um busto (Pessoa2) dentro; `sombrio` roxo, `brilho` dourado.
//   EloPartido20    o elo aberto (em C) que fica onde a corrente parou.
//   Trevo20 / Risco20 / Cruz20 / Martelo20 / Mesa20 / Prato20 / SetaCurva20 / Celular20 / BalaoFala20 / BibliaMao20
import React from "react";
import { Easing } from "remotion";
import { L, FONTE, DOURADO, CORRENTE, CORRENTE_S, CORRENTE_LUZ } from "./comum";
import { Cadeado20, mix } from "./elenco20";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
const hs = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
export const VERM20 = "#c8392b";
export type Pt2 = [number, number];

// ================================================================== FUNDO DE PAPEL
export const FundoPapel20: React.FC<{ a: number; cx?: number; cy?: number; quente?: number }> = ({ a, cx = 540, cy = 960, quente = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill={mix("#f6edd8", "#f7dcc0", quente)} />
    <ellipse cx={cx} cy={cy} rx={560} ry={720} fill={mix("#fbe6b8", "#ffd3a2", quente)} opacity={0.75} filter="url(#nev2)" />
    <g transform={`translate(${cx} ${cy}) rotate(${f1(a * 3)})`} opacity={0.2}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d="M0 -20 L1500 -140 L1500 140 L0 20 Z" fill="#fff8e6" />)}
    </g>
    {Array.from({ length: 17 }, (_, r) => Array.from({ length: 10 }, (_, c) => (
      <circle key={`${r}-${c}`} cx={40 + c * 120 + (r % 2) * 60} cy={40 + r * 120} r={3} fill="#d9c7a3" opacity={0.5} />
    )))}
  </g>
);

// ================================================================== SELO "ONDE PARA ?" (o mesmo do Hud20, sem a escala 0,62)
/** centro na origem (r = 112). `abre` 0..1 solta a alça do cadeado; `q` graus do "?" balançando; `rotulo` 0..1 = "ONDE PARA" embaixo. */
export const SeloCadeado20: React.FC<{ a: number; abre?: number; rotulo?: number; texto?: string }> = ({ a, abre = 0, rotulo = 1, texto = "?" }) => (
  <g>
    <circle r={116} cx={9} cy={13} fill={L} opacity={0.16} />
    <circle r={112} fill="#fffaf0" stroke={L} strokeWidth={8} />
    <circle r={96} fill="none" stroke={VERM20} strokeWidth={5} strokeDasharray="9 8" />
    <g transform="translate(0 4) scale(0.72)"><Cadeado20 a={a} abre={abre} texto={texto} /></g>
    {rotulo > 0.01 && (
      <text x={0} y={156} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#ffffff" stroke={L} strokeWidth={12} paintOrder="stroke" letterSpacing={1} opacity={rotulo}>ONDE PARA</text>
    )}
  </g>
);

// ================================================================== CARIMBO "PARA EM VOCÊ"
/** carimbo redondo vermelho (r ≈ 190), centro na origem. k 0..1 = progresso da batida (0,5 s): cai de 2,2× e amassa. */
export const CarimboVoce20: React.FC<{ k: number; cor?: string }> = ({ k, cor = VERM20 }) => {
  if (k <= 0) return null;
  const kk = c01(k);
  const s0 = kk < 0.28 ? 2.2 + (0.9 - 2.2) * (kk / 0.28) ** 2 : kk < 0.6 ? 0.9 + 0.15 * ((kk - 0.28) / 0.32) : 1.05 - 0.05 * ((kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const respingo = c01((kk - 0.26) / 0.3);
  return (
    <g transform={`scale(${f1(s0 * (1 + sq))} ${f1(s0 * (1 - sq))})`} opacity={c01(kk * 4)}>
      {respingo > 0 && respingo < 1 && Array.from({ length: 10 }, (_, i) => {
        const g = (i * 36 + 12) * (Math.PI / 180), d = 210 + 70 * eo(respingo);
        return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d)} r={f1(7 * (1 - respingo) + 3)} fill={cor} opacity={1 - respingo} />;
      })}
      <g filter="url(#tintaFixa)">
        <circle r={192} fill="#fffaf0" opacity={0.94} />
        <circle r={190} fill="none" stroke={cor} strokeWidth={14} />
        <circle r={166} fill="none" stroke={cor} strokeWidth={4.5} />
        <g transform="translate(0 -98) scale(0.42)"><Cadeado20 abre={1} cor="#f1d2cc" texto="" /></g>
        <text x={0} y={18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={cor} letterSpacing={3}>PARA EM</text>
        <text x={0} y={122} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={116} fill={cor} letterSpacing={3}>VOCÊ</text>
        {Array.from({ length: 12 }, (_, i) => {
          const g = hs(i, 5) * Math.PI * 2, r = 166 + 26 * hs(i, 6);
          return <circle key={i} cx={f1(Math.cos(g) * r)} cy={f1(Math.sin(g) * r)} r={f1(2.5 + 3.5 * hs(i, 7))} fill="#fffaf0" />;
        })}
      </g>
    </g>
  );
};

// ================================================================== MEDALHÃO (árvore da família de reis)
/** moldura redonda r com um busto de Pessoa2 (cabeça perto do centro). sombrio 0..1 = véu roxo; brilho 0..1 = halo dourado. */
export const Medalhao20: React.FC<{ id: string; r?: number; p: Omit<Pessoa2Props, "id">; moldura?: string; fundo?: string; sombrio?: number; brilho?: number; nome?: string; a?: number }> = ({
  id, r = 100, p, moldura = "#b98a3e", fundo = "#efe2c6", sombrio = 0, brilho = 0, nome, a = 0,
}) => {
  const s = (r / 100) * 0.86;
  return (
    <g>
      {brilho > 0.01 && <circle r={r * 1.55} fill="#ffe39a" opacity={0.8 * brilho * (0.9 + 0.1 * Math.sin(a * 3))} filter="url(#nev2)" />}
      <circle r={r + 6} cx={8} cy={12} fill={L} opacity={0.16} />
      <circle r={r} fill={moldura} stroke={L} strokeWidth={6} />
      <clipPath id={`${id}cl`}><circle r={r - 14} /></clipPath>
      <g clipPath={`url(#${id}cl)`}>
        <rect x={-r} y={-r} width={r * 2} height={r * 2} fill={fundo} />
        <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.6} fill="#fff7e6" opacity={0.35} />
        <g transform={`translate(0 ${f1(285 * s)}) scale(${f1(s)})`}><Pessoa2 id={`${id}p`} {...p} /></g>
        {sombrio > 0.01 && <rect x={-r} y={-r} width={r * 2} height={r * 2} fill="#3a2550" opacity={0.45 * sombrio} />}
      </g>
      <circle r={r - 14} fill="none" stroke={L} strokeWidth={4} />
      <circle r={r - 6} fill="none" stroke={mix(moldura, "#ffffff", 0.35)} strokeWidth={3.4} />
      {nome && (
        <text x={0} y={r + 52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill="#ffffff" stroke={L} strokeWidth={11} paintOrder="stroke" letterSpacing={1}>{nome}</text>
      )}
    </g>
  );
};

// ================================================================== ELO PARTIDO
/** um elo aberto (em C), centro na origem, ~elo px de largura. */
export const EloPartido20: React.FC<{ elo?: number; rot?: number; cor?: string }> = ({ elo = 44, rot = 0, cor = CORRENTE }) => {
  const rx = elo * 0.56, ry = elo * 0.34, t = elo * 0.2;
  const d = `M${f1(rx * 0.55)} ${f1(-ry * 0.85)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(rx * 0.75)} ${f1(ry * 0.68)}`;
  return (
    <g transform={`rotate(${f1(rot)})`}>
      <path d={d} fill="none" stroke={L} strokeWidth={t + 6} strokeLinecap="round" />
      <path d={d} fill="none" stroke={cor} strokeWidth={t} strokeLinecap="round" />
      <path d={`M${f1(-rx * 0.6)} ${f1(-ry * 0.5)} q${f1(rx * 0.4)} ${f1(-ry * 0.35)} ${f1(rx * 0.8)} ${f1(-ry * 0.2)}`} stroke={CORRENTE_LUZ} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

// ================================================================== TREVO DE QUATRO FOLHAS
export const Trevo20: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} filter="url(#t2)">
    <path d="M0 10 C6 60 20 100 46 130" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" />
    <path d="M0 10 C6 60 20 100 46 130" fill="none" stroke="#5f9a46" strokeWidth={8} strokeLinecap="round" />
    {[0, 90, 180, 270].map((g) => (
      <g key={g} transform={`rotate(${g + 45})`}>
        <path d="M0 0 C-14 -20 -48 -34 -56 -62 C-62 -86 -34 -96 -16 -80 C-8 -74 -2 -66 0 -58 C2 -66 8 -74 16 -80 C34 -96 62 -86 56 -62 C48 -34 14 -20 0 0 Z" fill="#79b85a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M0 -6 L0 -52" stroke="#4f8a3a" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>
    ))}
    <circle r={10} fill="#5f9a46" stroke={L} strokeWidth={4} />
  </g>
);

// ================================================================== RISCO / X VERMELHO
/** traço de caneta vermelha de (x0,y0) a (x1,y1); k 0..1 = quanto já foi riscado */
export const Risco20: React.FC<{ x0: number; y0: number; x1: number; y1: number; k: number; sw?: number; cor?: string }> = ({ x0, y0, x1, y1, k, sw = 22, cor = VERM20 }) => {
  if (k <= 0.001) return null;
  const xm = (x0 + x1) / 2 + (y1 - y0) * 0.06, ym = (y0 + y1) / 2 - (x1 - x0) * 0.06;
  const d = `M${f1(x0)} ${f1(y0)} Q${f1(xm)} ${f1(ym)} ${f1(x1)} ${f1(y1)}`;
  return (
    <g>
      <path d={d} fill="none" stroke={L} strokeWidth={sw + 8} strokeLinecap="round" pathLength={100} strokeDasharray="100 200" strokeDashoffset={f1(100 * (1 - c01(k)))} opacity={0.9} />
      <path d={d} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" pathLength={100} strokeDasharray="100 200" strokeDashoffset={f1(100 * (1 - c01(k)))} />
    </g>
  );
};
export const XVermelho20: React.FC<{ k: number; r?: number; sw?: number }> = ({ k, r = 130, sw = 24 }) => (
  <g>
    <Risco20 x0={-r} y0={-r} x1={r} y1={r} k={c01(k * 2)} sw={sw} />
    <Risco20 x0={r} y0={-r} x1={-r} y1={r} k={c01(k * 2 - 1)} sw={sw} />
  </g>
);

// ================================================================== CRUZ VAZIA (madeira, base na origem)
export const Cruz20: React.FC<{ h?: number; brilho?: number; a?: number }> = ({ h = 520, brilho = 0, a = 0 }) => {
  const w = 30, bw = h * 0.6, by = -h * 0.74;
  return (
    <g>
      {brilho > 0.01 && <ellipse cx={0} cy={by} rx={h * 0.7} ry={h * 0.75} fill="#ffe7a8" opacity={brilho * (0.85 + 0.15 * Math.sin(a * 3))} filter="url(#nev2)" />}
      <g filter="url(#t2)" strokeLinejoin="round">
        <path d={`M${-w} 8 L${-w + 3} ${-h} L${w - 3} ${-h - 4} L${w} 8 Z`} fill="#9a6a44" stroke={L} strokeWidth={6} />
        <path d={`M${-bw / 2} ${by - 26} L${bw / 2} ${by - 30} L${bw / 2 + 2} ${by + 26} L${-bw / 2 - 2} ${by + 30} Z`} fill="#9a6a44" stroke={L} strokeWidth={6} />
        <Fio d={`M${-w + 12} ${-h + 30} L${-w + 14} ${by - 40} M${-w + 14} ${by + 50} L${-w + 16} -10 M${-bw / 2 + 30} ${by - 6} L${-60} ${by - 8} M${60} ${by - 10} L${bw / 2 - 30} ${by - 12}`} sw={3} op={0.45} cor={L} />
        <path d={`M${w - 12} ${-h + 10} L${w - 10} 0 L${w} 0 L${w - 2} ${-h} Z`} fill={L} opacity={0.14} />
      </g>
    </g>
  );
};

// ================================================================== MARTELO DE JUIZ (v2)
/** cabeça do martelo em pé centrada em (0,0) (face de bater embaixo, y ≈ +66); cabo pra direita até o punho em (210, 0).
 *  Gire pelo punho: `rotate(r 210 0)` (r > 0 levanta a cabeça). */
export const Martelo20: React.FC = () => (
  <g filter="url(#t2)" strokeLinejoin="round">
    <path d="M20 0 L206 -6" stroke={L} strokeWidth={28} strokeLinecap="round" />
    <path d="M20 0 L206 -6" stroke="#a06a40" strokeWidth={17} strokeLinecap="round" />
    <path d="M60 -4 L190 -8" stroke="#fff3d8" strokeWidth={3.4} opacity={0.35} strokeLinecap="round" />
    <rect x={-44} y={-56} width={88} height={112} rx={16} fill="#7a4a2b" stroke={L} strokeWidth={6} />
    <rect x={-52} y={-68} width={104} height={26} rx={8} fill={DOURADO} stroke={L} strokeWidth={5} />
    <rect x={-52} y={42} width={104} height={26} rx={8} fill={DOURADO} stroke={L} strokeWidth={5} />
    <path d="M-26 -36 L-26 30" stroke="#fff3d8" strokeWidth={4} opacity={0.3} strokeLinecap="round" />
  </g>
);

// ================================================================== MESA DE JANTAR (de frente)
/** tampo com toalha de x0 a x1, borda de cima em y; `frente` = só a toalha da frente (desenhar por cima de quem senta atrás) */
export const Mesa20: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g filter="url(#t2)" strokeLinejoin="round">
    <ellipse cx={(x0 + x1) / 2} cy={y + 330} rx={(x1 - x0) / 2 + 40} ry={22} fill={L} opacity={0.14} />
    {[x0 + 50, x1 - 90].map((x, i) => <rect key={i} x={x} y={y + 120} width={40} height={210} fill="#93603f" stroke={L} strokeWidth={5} />)}
    <path d={`M${x0 - 20} ${y} L${x1 + 20} ${y} L${x1 + 34} ${y + 150} C${x1 - 60} ${y + 170} ${x0 + 60} ${y + 170} ${x0 - 34} ${y + 150} Z`} fill="#f4efe2" stroke={L} strokeWidth={5} />
    {Array.from({ length: Math.floor((x1 - x0) / 70) }, (_, i) => (
      <path key={i} d={`M${x0 + 20 + i * 70} ${y + 8} L${x0 + 12 + i * 70} ${y + 152}`} stroke="#d9634e" strokeWidth={8} opacity={0.55} />
    ))}
    <path d={`M${x0 - 20} ${y + 52} L${x1 + 24} ${y + 52}`} stroke="#d9634e" strokeWidth={8} opacity={0.55} />
    <rect x={x0 - 24} y={y - 14} width={x1 - x0 + 48} height={22} rx={8} fill="#b98560" stroke={L} strokeWidth={5} />
  </g>
);
/** prato com comida (centro na origem, sobre a borda da mesa) */
export const Prato20: React.FC<{ cor?: string; s?: number }> = ({ cor = "#e7a04a", s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={62} ry={18} fill="#fffaf0" stroke={L} strokeWidth={4} />
    <ellipse cx={0} cy={-2} rx={40} ry={10} fill="#ece3d0" />
    <path d="M-26 -4 C-24 -22 24 -22 26 -4 Z" fill={cor} stroke={L} strokeWidth={3.4} />
  </g>
);

// ================================================================== SETA CURVA (influência)
/** seta curva de p0 a p1 com barriga `alt` (px pra cima); k 0..1 = quanto já foi desenhada */
export const SetaCurva20: React.FC<{ p0: Pt2; p1: Pt2; alt?: number; k: number; cor?: string; sw?: number; op?: number }> = ({ p0, p1, alt = 120, k, cor = "#f08a3c", sw = 13, op = 1 }) => {
  if (k <= 0.001) return null;
  const c: Pt2 = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 - alt];
  const q = (t: number): Pt2 => { const u = 1 - t; return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]; };
  const kk = c01(k);
  const n = 16;
  const pts = Array.from({ length: n + 1 }, (_, i) => q((kk * i) / n));
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${f1(x)} ${f1(y)}`).join(" ");
  const [hx, hy] = pts[n], [px, py] = q(Math.max(0, kk - 0.04));
  const ang = (Math.atan2(hy - py, hx - px) * 180) / Math.PI;
  return (
    <g opacity={op}>
      <path d={d} fill="none" stroke={L} strokeWidth={sw + 8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${f1(hx)} ${f1(hy)}) rotate(${f1(ang)})`}>
        <path d="M14 0 L-22 -22 L-14 0 L-22 22 Z" fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

// ================================================================== CELULAR PEQUENO (na mão)
/** celular centrado na origem (w × h); `tela` desenhada na mesma origem, recortada; `brilho` acende a tela */
export const Celular20: React.FC<{ id: string; w?: number; h?: number; tela?: React.ReactNode; brilho?: number }> = ({ id, w = 64, h = 116, tela, brilho = 0 }) => {
  const sw = w - 10, sh = h - 14;
  return (
    <g>
      {brilho > 0.01 && <ellipse rx={w * 1.2} ry={h * 0.9} fill="#bfe6ff" opacity={0.55 * brilho} filter="url(#nev2)" />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={11} fill="#2e2230" stroke={L} strokeWidth={4} />
      <clipPath id={`${id}tl`}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={7} /></clipPath>
      <g clipPath={`url(#${id}tl)`}>
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#cfe9f7" />
        {tela}
      </g>
      <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={7} fill="none" stroke={L} strokeWidth={2} opacity={0.5} />
    </g>
  );
};

// ================================================================== BALÃO DE FALA
/** balão centrado na origem (w × h), rabinho até `cauda` (relativo); linhas de texto; k 0..1 pop */
export const BalaoFala20: React.FC<{ w: number; h: number; cauda: Pt2; linhas: string[]; tam?: number; k?: number; destaque?: string }> = ({ w, h, cauda, linhas, tam = 62, k = 1, destaque }) => {
  if (k <= 0.001) return null;
  const lh = tam * 1.06, y0 = -((linhas.length - 1) * lh) / 2 + tam * 0.35;
  const caudaD = `M${f1(-w * 0.12)} ${f1(h / 2 - 8)} L${f1(cauda[0])} ${f1(cauda[1])} L${f1(w * 0.06)} ${f1(h / 2 - 8)} Z`;
  return (
    <g transform={`scale(${f1(k)})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={h * 0.32} fill={L} opacity={0.18} />
      <path d={caudaD} fill="#fffaf0" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill="#fffaf0" stroke={L} strokeWidth={6} />
      <path d={`M${f1(-w * 0.11)} ${f1(h / 2 - 3)} L${f1(w * 0.05)} ${f1(h / 2 - 3)}`} stroke="#fffaf0" strokeWidth={9} />
      {linhas.map((l, i) => (
        <text key={i} x={0} y={f1(y0 + i * lh)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={l === destaque ? VERM20 : L} letterSpacing={1}>{l}</text>
      ))}
    </g>
  );
};

// ================================================================== BÍBLIA DE MÃO (aberta, de frente)
/** Bíblia aberta ~150 × 100, centro na origem. brilho 0..1 = luz dourada saindo das páginas. */
export const BibliaMao20: React.FC<{ brilho?: number; a?: number; s?: number }> = ({ brilho = 0, a = 0, s = 1 }) => (
  <g transform={`scale(${s})`}>
    {brilho > 0.01 && <ellipse cx={0} cy={-30} rx={150} ry={120} fill="#ffe39a" opacity={0.85 * brilho * (0.9 + 0.1 * Math.sin(a * 4))} filter="url(#nev2)" />}
    <g filter="url(#t2)" strokeLinejoin="round">
      <path d="M-82 -44 L82 -44 L86 48 L-86 48 Z" fill="#7a3d32" stroke={L} strokeWidth={5} />
      <path d="M0 -36 C-26 -50 -56 -48 -76 -40 L-76 38 C-56 30 -26 30 0 42 Z" fill="#fbf3dd" stroke={L} strokeWidth={4} />
      <path d="M0 -36 C26 -50 56 -48 76 -40 L76 38 C56 30 26 30 0 42 Z" fill="#fbf3dd" stroke={L} strokeWidth={4} />
      {[-20, -6, 8, 22].map((y) => <path key={y} d={`M-64 ${y - 6} Q-34 ${y - 12} -10 ${y - 2} M10 ${y - 2} Q34 ${y - 12} 64 ${y - 6}`} stroke={L} strokeWidth={2.2} opacity={0.35} fill="none" />)}
      <path d="M0 -36 L0 42" stroke={L} strokeWidth={3} />
      <path d="M-4 42 L-2 62 L4 56 L8 62 L8 42" fill="#c8392b" stroke={L} strokeWidth={3} />
    </g>
  </g>
);

/** corrente "boa" (dourada) — cores pra Corrente20 */
export const OURO_ELO = { cor: "#e9b949", corS: "#c99a32" } as const;
export const FERRO = { cor: CORRENTE, corS: CORRENTE_S } as const;
