// Curto 05 — CENÁRIOS e MÓVEIS (visual v2: linha única #3b2416, cor chapada creme/terrosa, longe = lavado).
// Tudo SVG ao vivo, 1080×1920, com sangria de ~200 px para fora (a câmera pode dar zoom/tremor).
// Precisa de <TintaDefs/> + <Defs2/> no svg raiz (a Montagem já põe).
//
// LUZ: os cenários são desenhados nas cores "de dia" e tingidos por um filtro de cor (feColorMatrix) conforme `luz`.
// O slot `naCama` NÃO é tingido (os personagens trazem a própria luz: `luzTela` etc.). Se quiser tingir um personagem
// com a mesma luz do cenário, embrulhe-o em <NaLuz id="..." luz="tela" forca={0.5}>…</NaLuz>.
// Troca de luz suave: `luz` = de, `para` = até, `k` = 0..1.
import React from "react";
import { Fio, laPath } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { Lua2, Sol2, Nuvem2, Morro2, Massa, Tufos, Flores2, Pedra2, Passaros2, Caminho2, Cipreste2 } from "../../estilo/v2/cenario2";
import { FONTE } from "../../estilo/tintaPapel";

type Pt = [number, number];
const L = M.linha;
const LONGE = "#8a6c58";
const SW = 4;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
/** hash determinístico 0..1 */
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
const st = (sw = SW, ln: string = L) => ({ stroke: ln, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
/** estrela de 4 pontas */
const estrela = (x: number, y: number, R: number) =>
  `M${f1(x)} ${f1(y - R)} Q${f1(x + R * 0.18)} ${f1(y - R * 0.18)} ${f1(x + R)} ${f1(y)} Q${f1(x + R * 0.18)} ${f1(y + R * 0.18)} ${f1(x)} ${f1(y + R)} Q${f1(x - R * 0.18)} ${f1(y + R * 0.18)} ${f1(x - R)} ${f1(y)} Q${f1(x - R * 0.18)} ${f1(y - R * 0.18)} ${f1(x)} ${f1(y - R)} Z`;
const poly = (pts: Pt[]) => `M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`;
const coracao = (x: number, y: number, s: number) =>
  `M${f1(x)} ${f1(y + s * 0.9)} C${f1(x - s * 1.4)} ${f1(y)} ${f1(x - s * 0.9)} ${f1(y - s * 1.1)} ${f1(x)} ${f1(y - s * 0.4)} C${f1(x + s * 0.9)} ${f1(y - s * 1.1)} ${f1(x + s * 1.4)} ${f1(y)} ${f1(x)} ${f1(y + s * 0.9)} Z`;

// paleta da casa
const MAD = "#b07a4e", MAD2 = "#8f5c38", MAD3 = "#c99363", MADC = "#d8ac7c";
const LENCOL = "#f8f0e0", LENCOL2 = "#ecdfc8", FRONHA = "#fffaf0";
const AZUL_TELA = "#7fd3ff", DOURADO = "#f2c14e";

// ================================================================== LUZ
export type LuzCena = "dia" | "tela" | "abajur" | "escuro" | "amanhecer" | "dourada" | "noite";
const TINT: Record<LuzCena, [number, number, number]> = {
  dia: [1, 1, 1],
  tela: [0.34, 0.42, 0.72],
  escuro: [0.42, 0.49, 0.8],
  abajur: [0.66, 0.52, 0.46],
  amanhecer: [1.0, 0.94, 0.82],
  dourada: [1.0, 0.95, 0.83],
  noite: [0.46, 0.5, 0.78],
};
type Pesos = Partial<Record<LuzCena, number>>;
const pesosDe = (luz: LuzCena, para?: LuzCena, k = 0): Pesos => {
  const kk = c01(k);
  if (!para || para === luz || kk <= 0) return { [luz]: 1 };
  if (kk >= 1) return { [para]: 1 };
  return { [luz]: 1 - kk, [para]: kk };
};
const pw = (p: Pesos, l: LuzCena) => p[l] ?? 0;
const tintDe = (p: Pesos, forca = 1): [number, number, number] => {
  const t = [0, 0, 0];
  (Object.keys(p) as LuzCena[]).forEach((l) => TINT[l].forEach((v, i) => { t[i] += v * (p[l] ?? 0); }));
  return t.map((v) => 1 - forca * (1 - v)) as [number, number, number];
};
const FiltroCor: React.FC<{ id: string; m: [number, number, number] }> = ({ id, m }) => (
  <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
    <feColorMatrix type="matrix" values={`${m[0].toFixed(3)} 0 0 0 0  0 ${m[1].toFixed(3)} 0 0 0  0 0 ${m[2].toFixed(3)} 0 0  0 0 0 1 0`} />
  </filter>
);
/** grupo tingido pela luz (e com o tremor de tinta t2) */
const Tinto: React.FC<{ fid: string | null; children: React.ReactNode; t2?: boolean }> = ({ fid, children, t2 = true }) => {
  const g = t2 ? <g filter="url(#t2)">{children}</g> : <>{children}</>;
  return fid ? <g filter={`url(#${fid})`}>{g}</g> : g;
};
const ehNeutro = (m: [number, number, number]) => m.every((v) => Math.abs(v - 1) < 0.004);
/** Tinge os filhos com a mesma luz dos cenários (`forca` 0..1). Use em personagens que devem "entrar" na luz do quarto. */
export const NaLuz: React.FC<{ id: string; luz: LuzCena; para?: LuzCena; k?: number; forca?: number; children: React.ReactNode }> = ({ id, luz, para, k = 0, forca = 1, children }) => {
  const m = tintDe(pesosDe(luz, para, k), forca);
  if (ehNeutro(m)) return <>{children}</>;
  return (<g><defs><FiltroCor id={`${id}NL`} m={m} /></defs><g filter={`url(#${id}NL)`}>{children}</g></g>);
};
/** brilho redondo (gradiente radial) */
const Brilho: React.FC<{ id: string; x: number; y: number; r: number; corB: string; op?: number; ry?: number }> = ({ id, x, y, r, corB, op = 1, ry }) => (
  <g>
    <defs>
      <radialGradient id={id}><stop offset={0} stopColor={corB} stopOpacity={1} /><stop offset={0.45} stopColor={corB} stopOpacity={0.45} /><stop offset={1} stopColor={corB} stopOpacity={0} /></radialGradient>
    </defs>
    <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={op} />
  </g>
);

// ================================================================== MÓVEIS

/** Criado-mudo de frente. Origem = centro da base (no chão). Tampo em y = −h (é ali que se apoiam abajur/relógio). */
export const CriadoMudo: React.FC<{ w?: number; h?: number; corM?: string }> = ({ w = 220, h = 250, corM = MAD }) => {
  const W2 = w / 2, yT = -h, yB = -34;
  return (
    <g>
      {/* pés */}
      <path d={`M${-W2 + 12} ${yB} L${-W2 + 18} 0 L${-W2 + 34} 0 L${-W2 + 36} ${yB} Z M${W2 - 12} ${yB} L${W2 - 18} 0 L${W2 - 34} 0 L${W2 - 36} ${yB} Z`} fill={MAD2} {...st(3.4)} />
      {/* corpo */}
      <rect x={-W2} y={yT + 22} width={w} height={yB - yT - 22} rx={6} fill={corM} {...st()} />
      {/* gaveta */}
      <rect x={-W2 + 14} y={yT + 36} width={w - 28} height={68} rx={6} fill={MAD3} {...st(3.4)} />
      <Fio d={`M${-W2 + 30} ${yT + 56} q${w * 0.2} -6 ${w * 0.4} 0 M${-W2 + 40} ${yT + 86} q${w * 0.25} 4 ${w * 0.5} -2`} sw={2.2} op={0.3} cor={L} />
      <circle cx={0} cy={yT + 70} r={9} fill="#d9b25a" {...st(3)} />
      {/* nicho com livros */}
      <rect x={-W2 + 14} y={yT + 118} width={w - 28} height={yB - yT - 132} rx={5} fill="#6e4630" {...st(3.4)} />
      {(() => {
        const yb = yB - 14, hh = yB - yT - 140;
        const lv: [number, number, string][] = [[-W2 + 26, 0.86, "#8fa3c0"], [-W2 + 52, 0.95, "#c97b63"], [-W2 + 80, 0.78, "#e2b65a"]];
        return (
          <g>
            {lv.map(([x, k, c], i) => <rect key={i} x={x} y={yb - hh * k} width={24} height={hh * k} rx={3} fill={c} {...st(3)} />)}
            <path d={`M${-W2 + 112} ${yb} L${-W2 + 132} ${yb - hh * 0.82} L${-W2 + 154} ${yb - hh * 0.78} L${-W2 + 136} ${yb} Z`} fill="#9db48a" {...st(3)} />
          </g>
        );
      })()}
      {/* tampo */}
      <rect x={-W2 - 10} y={yT} width={w + 20} height={24} rx={7} fill={MAD3} {...st()} />
      <Fio d={`M${-W2 + 4} ${yT + 10} q${w * 0.3} -4 ${w * 0.6} 0`} sw={2} op={0.35} cor={L} />
      <Fio d={`M${-W2 + 20} ${yT + 150} q10 30 0 60 M${W2 - 30} ${yT + 40} q8 20 0 40`} sw={2} op={0.25} cor={L} />
    </g>
  );
};

/** Abajur de mesa. Origem = centro da base (apoiado no tampo). Cúpula de y −190 a −104. `aceso` 0..1 (com cone de luz).
 *  `parte`: "objeto" (só o abajur), "luz" (só a luz: cúpula acesa + brilho + cones, para pôr numa camada por cima), "tudo". */
export const Abajur: React.FC<{ aceso?: number; parte?: "tudo" | "objeto" | "luz"; corBase?: string; id?: string; cone?: boolean }> = ({ aceso = 0, parte = "tudo", corBase = "#6f9c97", id = "abj", cone = true }) => {
  const cup = "M-44 -190 Q0 -196 44 -190 L70 -108 Q0 -98 -70 -108 Z";
  const k = c01(aceso);
  const objeto = (
    <g>
      <path d="M-26 0 C-44 -6 -46 -46 -22 -64 L-11 -76 L11 -76 L22 -64 C46 -46 44 -6 26 0 Z" fill={corBase} {...st()} />
      <path d="M-24 -18 C-30 -30 -26 -48 -14 -58" stroke="#fff" strokeWidth={4} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d="M-14 -40 q14 -8 28 0" stroke={L} strokeWidth={2.4} fill="none" opacity={0.4} />
      <rect x={-5} y={-114} width={10} height={40} fill="#d9b25a" {...st(3)} />
      <path d={cup} fill="#f3e2bd" {...st()} />
      <path d="M-22 -190 L-36 -104 M0 -193 L0 -102 M22 -190 L36 -104" stroke={L} strokeWidth={2.2} opacity={0.28} />
      <path d="M-68 -114 Q0 -104 68 -114" stroke="#c97b63" strokeWidth={7} fill="none" />
      <path d={cup} fill="none" {...st()} />
    </g>
  );
  const luz = k > 0.001 && (
    <g>
      <defs>
        <linearGradient id={`${id}cb`} x1={0} y1={-104} x2={0} y2={60} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#ffe3a0" stopOpacity={0.8} /><stop offset={1} stopColor="#ffe3a0" stopOpacity={0} /></linearGradient>
        <linearGradient id={`${id}cc`} x1={0} y1={-190} x2={0} y2={-470} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#ffe3a0" stopOpacity={0.6} /><stop offset={1} stopColor="#ffe3a0" stopOpacity={0} /></linearGradient>
      </defs>
      <g style={{ mixBlendMode: "screen" }}>
        <Brilho id={`${id}g`} x={0} y={-140} r={380} corB="#ffc766" op={0.75 * k} />
        {cone && <path d="M-70 -106 L70 -106 L190 40 L-190 40 Z" fill={`url(#${id}cb)`} opacity={k} />}
        {cone && <path d="M-44 -190 L44 -190 L150 -470 L-150 -470 Z" fill={`url(#${id}cc)`} opacity={k} />}
      </g>
      <path d={cup} fill="#fff2c4" opacity={k} />
      <path d="M-22 -190 L-36 -104 M0 -193 L0 -102 M22 -190 L36 -104" stroke="#e8b866" strokeWidth={2.2} opacity={0.5 * k} />
      <path d={cup} fill="none" {...st()} opacity={k} />
    </g>
  );
  return <g>{parte !== "luz" && objeto}{parte !== "objeto" && luz}</g>;
};

/** ovelhinha de desenho simples (para o quadro de casamento). Origem = centro da cabeça. */
const MiniOvelha: React.FC<{ s?: number; noiva?: boolean; seed?: number }> = ({ s = 1, noiva, seed = 3 }) => (
  <g transform={`scale(${s})`}>
    {noiva && <path d="M-6 -34 C-44 -36 -54 10 -50 70 L50 70 C54 10 44 -36 6 -34 Z" fill="#fffdf6" stroke={L} strokeWidth={2.4} opacity={0.92} />}
    <path d={laPath(0, 52, 30, 24, 10, seed + 4)} fill={M.la} stroke={L} strokeWidth={2.6} />
    {noiva ? <circle cx={0} cy={34} r={6} fill="#f2b7a6" stroke={L} strokeWidth={1.8} />
      : <path d="M-12 26 L-2 32 L-12 38 Z M12 26 L2 32 L12 38 Z" fill="#3e5878" stroke={L} strokeWidth={1.8} strokeLinejoin="round" />}
    <ellipse cx={-30} cy={2} rx={9} ry={15} fill={M.la} stroke={L} strokeWidth={2.4} transform="rotate(30 -30 2)" />
    <ellipse cx={30} cy={2} rx={9} ry={15} fill={M.la} stroke={L} strokeWidth={2.4} transform="rotate(-30 30 2)" />
    <path d={laPath(0, 0, 28, 25, 11, seed)} fill={M.la} stroke={L} strokeWidth={2.6} />
    {!noiva && <path d="M-16 -20 c-12 -6 -14 -20 -2 -20 c8 0 8 8 2 8 M16 -20 c12 -6 14 -20 2 -20 c-8 0 -8 8 -2 8" fill="none" stroke={M.casco} strokeWidth={4} strokeLinecap="round" />}
    {noiva && <g>{[-14, 0, 14].map((x, i) => <circle key={i} cx={x} cy={-23 + Math.abs(x) * 0.18} r={4.4} fill={i === 1 ? "#f0c768" : "#e58a7a"} stroke={L} strokeWidth={1.6} />)}</g>}
    <circle cx={-9} cy={2} r={3.4} fill={L} /><circle cx={9} cy={2} r={3.4} fill={L} />
    <ellipse cx={-16} cy={10} rx={5} ry={3} fill={M.rosa} opacity={0.8} /><ellipse cx={16} cy={10} rx={5} ry={3} fill={M.rosa} opacity={0.8} />
    <path d="M-3 9 L3 9 L0 12 Z M-4 15 q4 3 8 0" fill={L} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
  </g>
);

/** Quadro do casamento (moldura com as duas ovelhinhas de véu e gravata). Origem = centro. */
export const QuadroCasamento: React.FC<{ w?: number; h?: number; prego?: boolean; id?: string }> = ({ w = 236, h = 196, prego = true, id = "qc" }) => {
  const x0 = -w / 2, y0 = -h / 2, b = 18, m = 14;
  const s = h / 196;
  return (
    <g>
      {prego && <path d={`M${-w * 0.28} ${y0 + 6} L0 ${y0 - 46} L${w * 0.28} ${y0 + 6}`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.7} />}
      {prego && <circle cx={0} cy={y0 - 46} r={5} fill="#9a8a7a" stroke={L} strokeWidth={2} />}
      <rect x={x0} y={y0} width={w} height={h} rx={10} fill="#c08a4e" {...st()} />
      <rect x={x0 + b} y={y0 + b} width={w - 2 * b} height={h - 2 * b} rx={4} fill="#f6edd8" {...st(3)} />
      {[[x0 + 9, y0 + 9], [-x0 - 9, y0 + 9], [x0 + 9, -y0 - 9], [-x0 - 9, -y0 - 9]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#e8c27a" stroke={L} strokeWidth={2} />)}
      <clipPath id={`${id}Foto`}><rect x={x0 + b + m} y={y0 + b + m} width={w - 2 * (b + m)} height={h - 2 * (b + m)} rx={3} /></clipPath>
      <g clipPath={`url(#${id}Foto)`}>
        <rect x={x0} y={y0} width={w} height={h} fill="#cfe3ea" />
        <path d={`M${x0} ${h * 0.18} Q0 ${h * 0.06} ${-x0} ${h * 0.16} L${-x0} ${-y0} L${x0} ${-y0} Z`} fill="#bcd39a" />
        <path d={coracao(0, y0 + b + m + 26 * s, 12 * s)} fill="#e58a7a" stroke={L} strokeWidth={2.2} />
        <g transform={`translate(${-w * 0.16} ${h * 0.0})`}><MiniOvelha s={0.95 * s} seed={5} /></g>
        <g transform={`translate(${w * 0.16} ${h * 0.02})`}><MiniOvelha s={0.9 * s} noiva seed={9} /></g>
      </g>
      <rect x={x0 + b + m} y={y0 + b + m} width={w - 2 * (b + m)} height={h - 2 * (b + m)} rx={3} fill="none" {...st(3)} />
    </g>
  );
};

/** Janela com cortina. (x,y) = canto de cima à esquerda do vidro; w×h = vidro.
 *  `ceu` "lua" | "sol" ou `k` 0..1 (0 = noite de lua, 1 = amanhecer com o sol subindo).
 *  `parte`: "ceu" (só o que se vê pelo vidro — fica fora do filtro de luz), "moldura" (moldura, peitoril e cortinas), "tudo". */
export const Janela: React.FC<{ x: number; y: number; w?: number; h?: number; ceu?: "lua" | "sol"; k?: number; a?: number; cortina?: boolean; corCortina?: string; id?: string; parte?: "tudo" | "ceu" | "moldura" }> = ({
  x, y, w = 300, h = 360, ceu = "lua", k, a = 0, cortina = true, corCortina = "#c98a7c", id = "jan", parte = "tudo",
}) => {
  const ks = c01(k ?? (ceu === "sol" ? 1 : 0));
  const xm = x + w / 2, yh = y + h * 0.44;
  const vidro = (
    <g>
      <defs>
        <clipPath id={`${id}v`}><rect x={x} y={y} width={w} height={h} /></clipPath>
        <linearGradient id={`${id}n`} x1={0} y1={y} x2={0} y2={y + h} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#141b38" /><stop offset={1} stopColor="#3a4778" /></linearGradient>
        <linearGradient id={`${id}d`} x1={0} y1={y} x2={0} y2={y + h} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#a9cde3" /><stop offset={0.55} stopColor="#f6d9c4" /><stop offset={1} stopColor="#fde3a8" /></linearGradient>
      </defs>
      <g clipPath={`url(#${id}v)`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}n)`} />
        <g opacity={1 - ks}>
          {Array.from({ length: 16 }, (_, i) => {
            const sx = x + hs(i, 1) * w, sy = y + hs(i, 2) * h * 0.62, r = 2 + hs(i, 3) * 6, tw = 0.55 + 0.45 * Math.sin(a * (1.5 + hs(i, 4) * 2) + i);
            return r > 6 ? <path key={i} d={estrela(sx, sy, r)} fill="#fdf3cf" opacity={tw} /> : <circle key={i} cx={sx} cy={sy} r={r * 0.4} fill="#fdf3cf" opacity={tw} />;
          })}
          <Lua2 x={x + w * 0.66} y={y + h * 0.26} r={w * 0.115} />
        </g>
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}d)`} opacity={ks} />
        {ks > 0.01 && (
          <g opacity={ks}>
            <Sol2 x={x + w * 0.34} y={y + h * mix(0.92, 0.52, ks)} r={w * 0.1} n={12} />
            <Nuvem2 x={x + w * 0.74} y={y + h * 0.2} s={0.42} sw={3} />
          </g>
        )}
        {/* morros e telhados lá fora */}
        <path d={`M${x - 10} ${y + h * 0.8} C${x + w * 0.25} ${y + h * 0.7} ${x + w * 0.5} ${y + h * 0.78} ${x + w * 0.7} ${y + h * 0.74} C${x + w * 0.85} ${y + h * 0.71} ${x + w} ${y + h * 0.76} ${x + w + 10} ${y + h * 0.75} L${x + w + 10} ${y + h + 10} L${x - 10} ${y + h + 10} Z`}
          fill={cor("#26305a", "#bcd0a0", ks)} stroke={cor("#1a2142", LONGE, ks)} strokeWidth={2.6} />
        <g transform={`translate(${x + w * 0.2} ${y + h * 0.86})`}>
          <path d="M-30 0 L-30 -34 L0 -58 L30 -34 L30 0 Z" fill={cor("#1f2850", "#efdcb8", ks)} stroke={cor("#141a36", LONGE, ks)} strokeWidth={2.6} strokeLinejoin="round" />
          <rect x={-8} y={-30} width={14} height={14} fill={cor("#ffd27a", "#8a6650", ks)} opacity={0.95} />
        </g>
        <g transform={`translate(${x + w * 0.8} ${y + h * 0.82})`}>
          <path d="M-3 0 L-3 -34 M3 0 L3 -34" stroke={cor("#141a36", LONGE, ks)} strokeWidth={3} />
          <circle cx={0} cy={-52} r={26} fill={cor("#1d2a4a", "#9dbb7c", ks)} stroke={cor("#141a36", LONGE, ks)} strokeWidth={2.6} />
        </g>
        {/* reflexo no vidro */}
        <path d={`M${x + w * 0.12} ${y + h * 0.4} L${x + w * 0.34} ${y + h * 0.1} M${x + w * 0.2} ${y + h * 0.48} L${x + w * 0.4} ${y + h * 0.2} M${x + w * 0.62} ${y + h * 0.92} L${x + w * 0.86} ${y + h * 0.6}`} stroke="#ffffff" strokeWidth={6} opacity={0.12} strokeLinecap="round" />
      </g>
    </g>
  );
  const sway = 5 * Math.sin(a * 0.7);
  const cortinaLado = (l: -1 | 1) => {
    const xe = l < 0 ? x - 18 : x + w + 18; // borda externa no topo
    const xi = xe - l * 96; // borda interna no topo (por cima do vidro)
    const yt = y - 44, ya = y + h * 0.6, yb = y + h + 130;
    const d = `M${xe + l * 34} ${yt} L${xi} ${yt} C${xi + l * 6} ${y + h * 0.3} ${xe - l * 12 + sway} ${ya - 40} ${xe - l * 4} ${ya} C${xe - l * 10} ${ya + 60} ${xe - l * 40} ${yb - 50} ${xe - l * 54} ${yb} Q${xe + l * 2} ${yb + 14} ${xe + l * 50} ${yb - 4} C${xe + l * 44} ${ya + 60} ${xe + l * 38} ${ya + 20} ${xe + l * 36} ${ya} C${xe + l * 40} ${y + h * 0.3} ${xe + l * 36} ${yt + 40} ${xe + l * 34} ${yt} Z`;
    return (
      <g key={l}>
        <path d={d} fill={corCortina} {...st()} />
        <Fio d={`M${xi + l * 30} ${yt + 10} C${xi + l * 34} ${y + h * 0.3} ${xe - l * 4} ${ya - 50} ${xe + l * 6} ${ya - 6} M${xe + l * 14} ${yt + 10} C${xe + l * 18} ${y + h * 0.3} ${xe + l * 20} ${ya - 50} ${xe + l * 18} ${ya - 4} M${xe - l * 4} ${ya + 20} C${xe - l * 10} ${ya + 80} ${xe - l * 24} ${yb - 60} ${xe - l * 26} ${yb + 2} M${xe + l * 22} ${ya + 20} C${xe + l * 22} ${ya + 80} ${xe + l * 18} ${yb - 60} ${xe + l * 16} ${yb + 6}`} sw={2.6} op={0.38} cor={L} />
        {/* laço que prende */}
        <path d={`M${xe - l * 18} ${ya - 8} Q${xe + l * 16} ${ya + 10} ${xe + l * 44} ${ya - 4}`} stroke="#e8c27a" strokeWidth={11} fill="none" strokeLinecap="round" />
        <path d={`M${xe - l * 18} ${ya - 8} Q${xe + l * 16} ${ya + 10} ${xe + l * 44} ${ya - 4}`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.6} />
        <circle cx={xe + l * 44} cy={ya - 4} r={8} fill="#e8c27a" {...st(2.6)} />
      </g>
    );
  };
  const moldura = (
    <g>
      {/* moldura pintada de creme */}
      <path d={`M${x - 18} ${y - 18} L${x + w + 18} ${y - 18} L${x + w + 18} ${y + h + 18} L${x - 18} ${y + h + 18} Z M${x} ${y} L${x} ${y + h} L${x + w} ${y + h} L${x + w} ${y} Z`} fill="#efe4cc" fillRule="evenodd" {...st()} />
      <rect x={xm - 7} y={y} width={14} height={h} fill="#efe4cc" {...st(3)} />
      <rect x={x} y={yh - 7} width={w} height={14} fill="#efe4cc" {...st(3)} />
      <circle cx={xm + 16} cy={yh + 26} r={5} fill="#d9b25a" stroke={L} strokeWidth={2} />
      {/* peitoril */}
      <rect x={x - 38} y={y + h + 14} width={w + 76} height={24} rx={6} fill="#e6d6b6" {...st()} />
      {/* vasinho de suculenta no peitoril */}
      <g transform={`translate(${x + w * 0.78} ${y + h + 14})`}>
        <path d="M-18 0 L-14 -26 L14 -26 L18 0 Z" fill="#c97b63" {...st(3)} />
        {[-14, -5, 5, 14].map((dx, i) => <path key={i} d={`M0 -26 Q${dx} ${-46 - (i % 2) * 8} ${dx * 1.3} ${-50 - (i % 2) * 10}`} stroke="#6f9a5c" strokeWidth={9} strokeLinecap="round" fill="none" />)}
        {[-14, -5, 5, 14].map((dx, i) => <path key={`l${i}`} d={`M0 -26 Q${dx} ${-46 - (i % 2) * 8} ${dx * 1.3} ${-50 - (i % 2) * 10}`} stroke={L} strokeWidth={2.2} strokeLinecap="round" fill="none" opacity={0.6} />)}
      </g>
      {cortina && (
        <g>
          {cortinaLado(-1)}{cortinaLado(1)}
          {/* bandô de babado */}
          <path d={`M${x - 70} ${y - 64} L${x + w + 70} ${y - 64} L${x + w + 70} ${y - 22} ${Array.from({ length: 7 }, (_, i) => { const x1 = x + w + 70 - ((i + 1) * (w + 140)) / 7, xmid = x1 + (w + 140) / 14; return `Q${f1(xmid)} ${y + 8} ${f1(x1)} ${y - 22}`; }).join(" ")} Z`} fill={cor(corCortina, "#ffffff", 0.12)} {...st()} />
          <Fio d={`M${x - 60} ${y - 40} L${x + w + 60} ${y - 40}`} sw={2.4} op={0.4} cor={L} />
          {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x - 70 + ((i + 0.5) * (w + 140)) / 7} cy={y - 4} r={4} fill="#e8c27a" stroke={L} strokeWidth={1.8} />)}
          {/* varão */}
          <path d={`M${x - 104} ${y - 70} L${x + w + 104} ${y - 70}`} stroke={L} strokeWidth={14} strokeLinecap="round" />
          <path d={`M${x - 104} ${y - 70} L${x + w + 104} ${y - 70}`} stroke="#c9a55a" strokeWidth={7} strokeLinecap="round" />
          <circle cx={x - 110} cy={y - 70} r={11} fill="#c9a55a" {...st(3)} /><circle cx={x + w + 110} cy={y - 70} r={11} fill="#c9a55a" {...st(3)} />
        </g>
      )}
    </g>
  );
  return <g>{parte !== "moldura" && vidro}{parte !== "ceu" && moldura}</g>;
};

// ================================================================== CAMA DE FRENTE
export type Cobertor = "dois" | "um" | "nenhum";
export type Trav = "esq" | "meio" | "dir";

/** Coordenadas LOCAIS da CamaCasal (origem = centro do travesseiro do meio). No QuartoFrente a origem fica em (540, 1035). */
export const CAMA_FRENTE = {
  travesseiros: { esq: [-205, 0] as Pt, meio: [0, 0] as Pt, dir: [205, 0] as Pt },
  /** borda de cima do cobertor (a dobra de lençol vai até +100) */
  linhaCobertor: 77,
  /** borda da frente do colchão (o cobertor dobra pra baixo daqui até a barra em ~+522) */
  frenteColchao: 395,
  /** pés da cama no chão */
  chao: 605,
  /** meia-largura do colchão: no fundo (y −45) e na frente (y 395) */
  meiaFundo: 345, meiaFrente: 400,
} as const;
const hwF = (y: number) => 345 + ((y + 45) / 440) * 55;

const CORES_UM = ["#f2e0bd", "#e2b65a", "#d98f78", "#a3b98d", "#8fa3c0"];
/** retalho do cobertor de casal: xadrez creme × cor, as cores andando em diagonal */
const idxUm = (c: number, r: number) => (((c + r) % 2) + 2) % 2 === 0 ? 0 : 1 + ((((Math.floor((c - r) / 2)) % 4) + 4) % 4);
const CORES_ESQ = ["#8fa3c0", "#7b92b2", "#a9bad1"]; // ele: azul acinzentado
const CORES_DIR = ["#e2a48c", "#d48f78", "#efbfa8"]; // ela: coral claro

/** Cama de casal vista de frente. Origem = centro do travesseiro do meio (ver CAMA_FRENTE).
 *  `parte`: "fundo" (cabeceira, colchão, lençol, travesseiros), "frente" (cobertores e estrado), "tudo" (com `naCama` no meio). */
export const CamaCasal: React.FC<{ travesseiros?: Trav[]; cobertor?: Cobertor; puxa?: number; naCama?: React.ReactNode; parte?: "tudo" | "fundo" | "frente"; id?: string }> = ({
  travesseiros = ["esq", "meio", "dir"], cobertor = "dois", puxa = 0, naCama, parte = "tudo", id = "cf",
}) => {
  const Y0 = 77, Y1 = 395, YH = 522;
  const fundo = (
    <g>
      {/* colunas da cabeceira */}
      {[-1, 1].map((l) => (
        <g key={l}>
          <rect x={l * 365 - 27} y={-236} width={54} height={433} rx={8} fill={MAD} {...st()} />
          <rect x={l * 365 - 34} y={-250} width={68} height={22} rx={8} fill={MAD3} {...st()} />
          <circle cx={l * 365} cy={-270} r={21} fill={MAD3} {...st()} />
          <Fio d={`M${l * 365 - 8} -210 L${l * 365 - 8} 180 M${l * 365 + 10} -200 q4 40 0 80`} sw={2.2} op={0.3} cor={L} />
          <path d={`M${l * 365 - 20} -150 L${l * 365 + 20} -150 M${l * 365 - 20} -140 L${l * 365 + 20} -140`} stroke={L} strokeWidth={2.4} opacity={0.5} />
        </g>
      ))}
      {/* painel entalhado */}
      <path d="M-338 -170 C-250 -176 -120 -280 0 -278 C120 -280 250 -176 338 -170 L338 -30 L-338 -30 Z" fill={MAD} {...st()} />
      <path d="M-306 -150 C-226 -156 -112 -250 0 -248 C112 -250 226 -156 306 -150 L306 -40 L-306 -40 Z" fill={MAD3} {...st(3)} />
      {[-230, -150, -75, 75, 150, 230].map((x) => <path key={x} d={`M${x} ${x === -75 || x === 75 ? -188 : -140 - (Math.abs(x) === 150 ? 22 : 0)} L${x} -42`} stroke={L} strokeWidth={2.6} opacity={0.35} />)}
      {/* entalhe do centro: coraçãozinho com volutas */}
      <path d={coracao(0, -210, 16)} fill={MADC} {...st(3)} />
      <path d="M-26 -206 c-26 -14 -54 4 -76 -4 c-14 -6 -14 -22 0 -22 c10 0 12 12 2 14 M26 -206 c26 -14 54 4 76 -4 c14 -6 14 -22 0 -22 c-10 0 -12 12 -2 14" fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      <Fio d="M-290 -120 q60 -8 120 -2 M180 -110 q60 -6 110 0" sw={2} op={0.25} cor={L} />
      {/* colchão + lençol */}
      <path d="M-345 -45 L345 -45 L400 395 L-400 395 Z" fill={LENCOL} {...st()} />
      <path d={`M-400 395 L400 395 L404 ${YH} L-404 ${YH} Z`} fill={LENCOL2} {...st()} />
      <Fio d={`M-300 ${YH - 30} q30 -40 10 -110 M260 ${YH - 24} q-20 -50 4 -110`} sw={2.4} op={0.3} cor={L} />
      <Fio d="M-250 160 q40 60 20 150 M-120 240 q-30 50 -6 110 M90 140 q30 70 6 160 M230 260 q-24 40 0 90 M-40 330 q50 -10 90 10" sw={2.6} op={0.28} cor={L} />
      <path d="M-330 100 L330 100" stroke="#a9bad1" strokeWidth={3} opacity={0.35} strokeDasharray="4 10" />
      {/* travesseiros */}
      {(["meio", "esq", "dir"] as Trav[]).filter((t) => travesseiros.includes(t)).map((t) => {
        const x = CAMA_FRENTE.travesseiros[t][0];
        return (
          <g key={t} transform={`translate(${x} 0)`}>
            <path d="M-96 -46 Q0 -64 96 -46 Q108 0 96 48 Q0 62 -96 48 Q-108 0 -96 -46 Z" fill={FRONHA} {...st()} />
            <path d="M-84 30 Q0 42 84 30" stroke="#c9b8a0" strokeWidth={3} fill="none" strokeDasharray="7 7" />
            <Fio d="M-60 -30 q14 10 4 26 M70 -20 q-10 8 -4 20" sw={2.4} op={0.3} cor={L} />
          </g>
        );
      })}
    </g>
  );

  // ---- cobertores
  const peca = (xa: (y: number) => number, xb: (y: number) => number, cores: string[], dx: number, key: string, um = false) => {
    const onda = (x0: number, x1: number, y: number) => {
      const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 90));
      let s = "";
      for (let i = 1; i <= n; i++) { const xx = mix(x0, x1, i / n), xc = mix(x0, x1, (i - 0.5) / n); s += ` Q${f1(xc)} ${f1(y + (i % 2 ? 12 : -4))} ${f1(xx)} ${f1(y)}`; }
      return s;
    };
    const d = `M${f1(xa(Y0))} ${Y0} Q${f1((xa(Y0) + xb(Y0)) / 2)} ${Y0 - 6} ${f1(xb(Y0))} ${Y0} L${f1(xb(Y1))} ${Y1} L${f1(xb(Y1 + 1) + 2)} ${YH}${onda(xb(Y1 + 1) + 2, xa(Y1 + 1) - 2, YH)} L${f1(xa(Y1))} ${Y1} Z`;
    const cid = `${id}${key}`;
    // grade de retalhos: colunas convergem pro fundo; no caimento ficam retas
    const cols = Array.from({ length: 19 }, (_, i) => -1.125 + i * 0.125);
    const rowsS = [Y0, 150, 230, 315, Y1];
    const rowsD = [Y1, 460, YH + 14];
    const X = (u: number, y: number) => (y <= Y1 ? u * hwF(y) : u * (hwF(Y1) + 4)) + dx;
    const quads: React.ReactNode[] = [];
    [rowsS, rowsD].forEach((rows, ri) => rows.slice(0, -1).forEach((y0, r) => cols.slice(0, -1).forEach((u, c) => {
      const y1 = rows[r + 1], u1 = cols[c + 1];
      const idx = um ? idxUm(c, r + ri * 4) : (c + r + ri) % 2 === 0 ? 0 : 1 + ((c + r) % 4 === 1 ? 1 : 0);
      quads.push(<path key={`${ri}-${r}-${c}`} d={poly([[X(u, y0), y0], [X(u1, y0), y0], [X(u1, y1), y1], [X(u, y1), y1]])} fill={cores[idx % cores.length]} />);
    })));
    const pontos: string[] = [];
    [...rowsS.slice(1, -1), ...rowsD.slice(1, -1)].forEach((y) => pontos.push(`M${f1(X(-1.2, y))} ${y} L${f1(X(1.2, y))} ${y}`));
    cols.forEach((u) => pontos.push(`M${f1(X(u, Y0))} ${Y0} L${f1(X(u, Y1))} ${Y1} L${f1(X(u, YH + 14))} ${YH + 14}`));
    return (
      <g key={key}>
        <clipPath id={cid}><path d={d} /></clipPath>
        <g clipPath={`url(#${cid})`}>
          {quads}
          <path d={pontos.join(" ")} stroke="#fff6e4" strokeWidth={2.6} strokeDasharray="8 7" opacity={0.6} fill="none" />
          {/* estrelinhas/florzinhas nos retalhos claros */}
          {rowsS.slice(0, -1).map((y0, r) => cols.slice(0, -1).map((u, c) => ((c + r) % 2 === 0 ? null : <circle key={`p${r}-${c}`} cx={X(u + 0.0625, (y0 + rowsS[r + 1]) / 2)} cy={(y0 + rowsS[r + 1]) / 2} r={4} fill="#fff6e4" opacity={0.7} />)))}
          {/* sombra do caimento */}
          <rect x={-500} y={Y1} width={1000} height={140} fill="#5a4a6a" opacity={0.14} />
          {/* dobra de lençol por cima */}
          <path d={poly([[xa(Y0) - 4, Y0 - 8], [xb(Y0) + 4, Y0 - 8], [xb(Y0 + 26) + 2, Y0 + 26], [xa(Y0 + 26) - 2, Y0 + 26]])} fill={LENCOL} />
          <path d={`M${f1(xa(Y0 + 26))} ${Y0 + 26} L${f1(xb(Y0 + 26))} ${Y0 + 26}`} stroke={L} strokeWidth={3} />
          <path d={`M${f1(xa(Y0 + 15) + 10)} ${Y0 + 15} L${f1(xb(Y0 + 15) - 10)} ${Y0 + 15}`} stroke="#c9b8a0" strokeWidth={2.6} strokeDasharray="7 7" />
          <Fio d={`M${f1(mix(xa(200), xb(200), 0.3))} 140 q-20 90 -6 180 M${f1(mix(xa(200), xb(200), 0.72))} 150 q16 80 4 170`} sw={2.6} op={0.3} cor={L} />
        </g>
        <path d={d} fill="none" {...st()} />
      </g>
    );
  };
  const g = 11;
  const fora = (l: number, p: number) => (y: number) => l * ((y <= Y1 ? hwF(y) : hwF(Y1) + 2) + 8) + p;
  const frente = (
    <g>
      {/* sombra no chão + estrado */}
      <ellipse cx={0} cy={604} rx={440} ry={22} fill="#2a1d30" opacity={0.22} />
      <rect x={-414} y={508} width={828} height={50} rx={8} fill={MAD} {...st()} />
      <Fio d="M-380 532 q160 -6 320 0 M60 528 q150 6 300 0" sw={2.2} op={0.3} cor={L} />
      <path d="M-408 556 L-402 604 L-372 604 L-368 556 Z M408 556 L402 604 L372 604 L368 556 Z" fill={MAD2} {...st()} />
      {cobertor === "um" && peca(fora(-1, 0), fora(1, 0), CORES_UM, 0, "u", true)}
      {cobertor === "dois" && (
        <g>
          {peca(fora(-1, puxa), () => -g + puxa, CORES_ESQ, puxa, "e")}
          {peca(() => g - puxa, fora(1, -puxa), CORES_DIR, -puxa, "d")}
        </g>
      )}
    </g>
  );
  return <g>{parte !== "frente" && fundo}{parte === "tudo" && naCama}{parte !== "fundo" && frente}</g>;
};

// ================================================================== QUARTO DE FRENTE

/** Coordenadas de TELA do QuartoFrente (1080×1920). */
export const QF = {
  /** centros dos travesseiros (a cabeça deitada fica ~ aqui, um pouco acima) */
  travesseiros: { esq: [335, 1035] as Pt, meio: [540, 1035] as Pt, dir: [745, 1035] as Pt },
  /** borda de cima do cobertor (dobra do lençol até y 1135); queixo/pescoço do casal deitado ≈ aqui */
  linhaCobertor: 1112,
  /** origem da CamaCasal */
  cama: [540, 1035] as Pt,
  colchao: { fundo: 990, frente: 1430, barra: 1557 },
  /** chão: encontro parede/chão e onde a cama pisa */
  parede: 1232, chaoCama: 1640,
  criados: { esq: [55, 1232] as Pt, dir: [1025, 1232] as Pt, topo: 982 },
  abajur: { esq: [40, 982] as Pt, dir: [1048, 982] as Pt },
  /** lugar livre no tampo do criado-mudo direito para o RelogioDigital (centro da base) */
  relogio: [958, 982] as Pt,
  /** vidro da janela */
  janela: { x: 135, y: 300, w: 300, h: 360 },
  quadro: [745, 500] as Pt,
} as const;

const PapelParede: React.FC<{ id: string; base: string; x?: number; y?: number; w?: number; h?: number }> = ({ id, base, x = -220, y = -220, w = 1520, h = 1460 }) => (
  <g>
    <defs>
      <pattern id={`${id}pp`} width={130} height={150} patternUnits="userSpaceOnUse">
        <path d={estrela(32, 36, 11)} fill="#eef2f8" opacity={0.75} />
        <path d={estrela(97, 111, 8)} fill="#eef2f8" opacity={0.6} />
        <circle cx={97} cy={36} r={3.2} fill="#eef2f8" opacity={0.6} />
        <circle cx={32} cy={111} r={3.2} fill="#eef2f8" opacity={0.6} />
        <circle cx={65} cy={74} r={2} fill="#eef2f8" opacity={0.45} />
      </pattern>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={base} />
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}pp)`} />
  </g>
);

/** chão de tábuas visto de frente (linhas fugindo para o ponto (540, vpY)) */
const PisoFrente: React.FC<{ y0: number; y1?: number; vpY?: number; corP?: string; seed?: number }> = ({ y0, y1 = 2140, vpY = 330, corP = "#c89a6a", seed = 1 }) => {
  const k = (y1 - vpY) / (y0 - vpY);
  const n = 16, passo = 66;
  const xs = Array.from({ length: 2 * n + 1 }, (_, i) => (i - n) * passo);
  const X = (xi: number, y: number) => 540 + xi * ((y - vpY) / (y0 - vpY));
  return (
    <g>
      <rect x={-220} y={y0} width={1520} height={y1 - y0} fill={corP} />
      {xs.slice(0, -1).map((xi, i) => (i % 3 === 1 ? <path key={`t${i}`} d={poly([[X(xi, y0), y0], [X(xi + passo, y0), y0], [X(xi + passo, y1), y1], [X(xi, y1), y1]])} fill="#000" opacity={0.035} /> : null))}
      <path d={xs.map((xi) => `M${f1(X(xi, y0))} ${y0} L${f1(540 + xi * k)} ${y1}`).join(" ")} stroke={L} strokeWidth={2.6} opacity={0.4} />
      <path d={xs.slice(0, -1).map((xi, i) => {
        let s = "";
        for (let j = 0; j < 3; j++) { const y = y0 + 30 + hs(i + seed * 50, j) * (y1 - y0 - 60); s += `M${f1(X(xi, y))} ${f1(y)} L${f1(X(xi + passo, y))} ${f1(y)} `; }
        return s;
      }).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.35} />
      <path d={xs.slice(0, -1).map((xi, i) => { const y = y0 + 60 + hs(i, 7 + seed) * (y1 - y0 - 120), xc = X(xi + passo / 2, y), wd = passo * 0.25 * ((y - vpY) / (y0 - vpY)); return `M${f1(xc - wd)} ${f1(y)} q${f1(wd)} -8 ${f1(wd * 2)} 0`; }).join(" ")} stroke={L} strokeWidth={2} opacity={0.22} fill="none" />
    </g>
  );
};

/** Quarto do casal visto de frente. Ver QF para as coordenadas. `naCama` fica ENTRE travesseiros e cobertor (coordenadas de tela). */
export const QuartoFrente: React.FC<{
  a?: number; luz?: LuzCena; para?: LuzCena; k?: number; janela?: "lua" | "sol" | number; cobertor?: Cobertor; puxa?: number; travesseiros?: Trav[];
  abajurAceso?: boolean | number | [number, number]; naCama?: React.ReactNode; naFrente?: React.ReactNode; id?: string;
}> = ({ a = 0, luz = "tela", para, k = 0, janela, cobertor = "dois", puxa = 0, travesseiros, abajurAceso, naCama, naFrente, id = "qf" }) => {
  const p = pesosDe(luz, para, k);
  const m = tintDe(p);
  const fid = ehNeutro(m) ? null : `${id}T`;
  const kj = typeof janela === "number" ? c01(janela) : janela === "sol" ? 1 : janela === "lua" ? 0 : pw(p, "amanhecer") + pw(p, "dourada") + pw(p, "dia");
  const ab = abajurAceso === undefined ? [pw(p, "abajur"), pw(p, "abajur")] : Array.isArray(abajurAceso) ? abajurAceso : [Number(abajurAceso), Number(abajurAceso)];
  const J = QF.janela;
  const wTela = pw(p, "tela"), wEsc = pw(p, "escuro"), wAm = pw(p, "amanhecer") + pw(p, "dourada");
  // feixe que entra pela janela e cai na cama
  const feixeTopo = `M${J.x} ${J.y} L${J.x + J.w} ${J.y} L${J.x + J.w + 520} 1480 L${J.x + 150} 1560 L${J.x} ${J.y + J.h} Z`;
  const luzes = (forte: number) => (
    <g style={{ mixBlendMode: "screen" }}>
      {wEsc > 0.01 && <path d={feixeTopo} fill="#9fb4ff" opacity={0.2 * wEsc * forte} filter="url(#bri2)" />}
      {wAm > 0.01 && <path d={feixeTopo} fill="#ffcf6a" opacity={0.42 * wAm * forte} filter="url(#bri2)" />}
      {wAm > 0.01 && <Brilho id={`${id}am${forte}`} x={J.x + J.w / 2} y={J.y + J.h * 0.6} r={520} corB="#ffd98a" op={0.5 * wAm * forte} />}
      {wTela > 0.01 && <Brilho id={`${id}tl${forte}`} x={540} y={1080} r={430} ry={300} corB={AZUL_TELA} op={0.22 * wTela * forte} />}
      {wEsc > 0.01 && <Brilho id={`${id}lu${forte}`} x={J.x + J.w * 0.66} y={J.y + J.h * 0.3} r={260} corB="#c9d6ff" op={0.35 * wEsc * forte} />}
    </g>
  );
  return (
    <g>
      {fid && <defs><FiltroCor id={fid} m={m} /></defs>}
      {/* parede, teto, papel de parede */}
      <Tinto fid={fid}>
        <PapelParede id={id} base="#b7c2d8" />
        <rect x={-220} y={-220} width={1520} height={300} fill="#d9d2c4" />
        <rect x={-220} y={70} width={1520} height={26} fill="#efe4cc" {...st()} />
        <path d="M-220 108 L1300 108" stroke={L} strokeWidth={2.4} opacity={0.5} />
        {/* sombra suave nos cantos (dá profundidade) */}
        <rect x={-220} y={96} width={1520} height={60} fill="#3a3550" opacity={0.08} />
      </Tinto>
      <Janela x={J.x} y={J.y} w={J.w} h={J.h} k={kj} a={a} id={`${id}J`} parte="ceu" />
      <Tinto fid={fid}>
        <Janela x={J.x} y={J.y} w={J.w} h={J.h} k={kj} a={a} id={`${id}J`} parte="moldura" />
        <g transform={`translate(${QF.quadro[0]} ${QF.quadro[1]})`}><QuadroCasamento /></g>
        {/* bastidor bordado com coração */}
        <g transform="translate(990 520)">
          <path d="M0 -76 L0 -58" stroke={L} strokeWidth={2.4} opacity={0.7} /><circle cx={0} cy={-78} r={4} fill="#9a8a7a" stroke={L} strokeWidth={2} />
          <circle cx={0} cy={0} r={56} fill="#c9a06a" {...st()} />
          <circle cx={0} cy={0} r={46} fill="#f6edd8" {...st(3)} />
          <path d={coracao(0, 2, 20)} fill="none" stroke="#e58a7a" strokeWidth={4} strokeDasharray="5 4" />
          <path d="M-30 30 q8 -10 16 0 M14 30 q8 -10 16 0" stroke="#7d9c6a" strokeWidth={3} fill="none" />
          <rect x={-8} y={-64} width={16} height={12} rx={3} fill="#c9a06a" {...st(2.4)} />
        </g>
        {/* prateleira com plantinha e livros */}
        <g>
          <rect x={900} y={690} width={240} height={18} rx={4} fill={MAD3} {...st()} />
          <path d="M930 708 L930 740 L962 708 Z M1080 708 L1080 740 L1112 708 Z" fill={MAD2} {...st(3)} />
          <rect x={1010} y={640} width={20} height={50} rx={3} fill="#8fa3c0" {...st(3)} />
          <rect x={1032} y={650} width={18} height={40} rx={3} fill="#e2b65a" {...st(3)} />
          <path d="M1054 690 L1066 646 L1084 650 L1074 690 Z" fill="#c97b63" {...st(3)} />
          <g transform="translate(955 690)">
            {[[-40, 90], [-20, 120], [8, 70], [30, 104]].map(([dx, len], i) => (
              <path key={i} d={`M${dx * 0.3} -10 C${dx} 10 ${dx * 1.2} ${len * 0.6} ${dx * 0.9} ${len}`} stroke="#5f7a45" strokeWidth={3} fill="none" />
            ))}
            {[[-40, 90], [-20, 120], [8, 70], [30, 104]].flatMap(([dx, len], i) => [0.35, 0.65, 0.95].map((t, j) => (
              <ellipse key={`${i}-${j}`} cx={dx * (0.4 + 0.6 * t)} cy={len * t} rx={11} ry={8} fill={j % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2.4} transform={`rotate(${(i % 2 ? 30 : -30) + j * 10} ${dx * (0.4 + 0.6 * t)} ${len * t})`} />
            )))}
            {[-24, -8, 8, 22].map((dx, i) => <ellipse key={i} cx={dx} cy={-42 - (i % 2) * 10} rx={12} ry={18} fill={i % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2.6} transform={`rotate(${dx * 1.4} ${dx} ${-42 - (i % 2) * 10})`} />)}
            <path d="M-26 0 L-22 -32 L22 -32 L26 0 Z" fill="#d98a62" {...st(3)} />
            <path d="M-28 -32 L28 -32" stroke={L} strokeWidth={6} strokeLinecap="round" />
          </g>
        </g>
        {/* rodapé + chão */}
        <PisoFrente y0={QF.parede} />
        <rect x={-220} y={QF.parede - 34} width={1520} height={34} fill="#efe4cc" {...st()} />
        <path d={`M-220 ${QF.parede - 24} L1300 ${QF.parede - 24}`} stroke={L} strokeWidth={2.2} opacity={0.4} />
        {/* tapete na frente da cama */}
        <g>
          <path d="M150 1662 L930 1662 L1030 1990 L50 1990 Z" fill="#7d9c9a" {...st()} />
          <path d="M196 1686 L884 1686 L968 1964 L112 1964 Z" fill="#f2e3c2" {...st(3)} />
          <path d="M236 1710 L844 1710 L918 1940 L162 1940 Z" fill="none" stroke="#c97b63" strokeWidth={5} />
          {Array.from({ length: 7 }, (_, i) => { const u = (i + 0.5) / 7, y = 1825, x = mix(190, 890, u); return <path key={i} d={`M${x} ${y - 46} L${x + 30} ${y} L${x} ${y + 46} L${x - 30} ${y} Z`} fill={i % 2 ? "#c97b63" : "#7d9c9a"} {...st(2.6)} />; })}
          <path d={Array.from({ length: 40 }, (_, i) => { const x = mix(60, 1020, i / 39); return `M${f1(x)} 1990 l${f1((x - 540) * 0.02)} 18`; }).join(" ")} stroke="#e6d6b6" strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* chinelos */}
        {[[300, 1745, "#8fa3c0", -8], [790, 1745, "#e2a48c", 8]].map(([x, y, c, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            {[-26, 26].map((dx) => (
              <g key={dx}>
                <ellipse cx={dx} cy={0} rx={22} ry={44} fill={c as string} {...st(3)} />
                <path d={`M${dx - 22} -6 Q${dx} -30 ${dx + 22} -6`} fill="none" stroke={L} strokeWidth={3} />
                <path d={`M${dx - 20} -10 Q${dx} -26 ${dx + 20} -10 L${dx + 21} 4 Q${dx} -10 ${dx - 21} 4 Z`} fill={cor(c as string, "#ffffff", 0.4)} />
              </g>
            ))}
          </g>
        ))}
        {/* criados-mudos e abajures */}
        <g transform={`translate(${QF.criados.esq[0]} ${QF.criados.esq[1]})`}><CriadoMudo /></g>
        <g transform={`translate(${QF.criados.dir[0]} ${QF.criados.dir[1]})`}><CriadoMudo corM="#a87048" /></g>
        <g transform={`translate(${QF.abajur.esq[0]} ${QF.abajur.esq[1]})`}><Abajur parte="objeto" /></g>
        <g transform={`translate(${QF.abajur.dir[0]} ${QF.abajur.dir[1]})`}><Abajur parte="objeto" corBase="#c98a7c" /></g>
        {/* cama (fundo) */}
        <g transform={`translate(${QF.cama[0]} ${QF.cama[1]})`}><CamaCasal parte="fundo" travesseiros={travesseiros} id={`${id}C`} /></g>
      </Tinto>
      {/* luzes (por baixo do casal) */}
      {luzes(1)}
      {ab[0] > 0.01 && <g transform={`translate(${QF.abajur.esq[0]} ${QF.abajur.esq[1]})`} filter="url(#t2)"><Abajur parte="luz" aceso={ab[0]} id={`${id}a1`} /></g>}
      {ab[1] > 0.01 && <g transform={`translate(${QF.abajur.dir[0]} ${QF.abajur.dir[1]})`} filter="url(#t2)"><Abajur parte="luz" aceso={ab[1]} id={`${id}a2`} /></g>}
      {naCama}
      <Tinto fid={fid}>
        <g transform={`translate(${QF.cama[0]} ${QF.cama[1]})`}><CamaCasal parte="frente" cobertor={cobertor} puxa={puxa} id={`${id}C`} /></g>
      </Tinto>
      {/* luz por cima (suave) */}
      {luzes(0.5)}
      {(ab[0] > 0.01 || ab[1] > 0.01) && (
        <g style={{ mixBlendMode: "screen" }}>
          <Brilho id={`${id}ab1`} x={QF.abajur.esq[0] + 60} y={1000} r={360} corB="#ffb75c" op={0.32 * ab[0]} />
          <Brilho id={`${id}ab2`} x={QF.abajur.dir[0] - 60} y={1000} r={360} corB="#ffb75c" op={0.32 * ab[1]} />
        </g>
      )}
      {naFrente}
    </g>
  );
};

// ================================================================== CAMA DE CIMA (estica)

/** Coordenadas LOCAIS da CamaDeCima (origem = centro do colchão) em função de `larg`.
 *  esq/meio/dir = centro de cada travesseiro; w×h = tamanho do travesseiro; cobertor = borda de cima do cobertor (y);
 *  pe = borda dos pés do colchão; meia = meia-largura do colchão. */
export const travesseirosDeCima = (larg: number) => {
  const w = Math.min(220, (larg - 60) / 3.15), y = -355, x = larg / 2 - 34 - w / 2;
  return { esq: [-x, y] as Pt, meio: [0, y] as Pt, dir: [x, y] as Pt, w, h: 150, cobertor: -235, pe: 470, meia: larg / 2 };
};

/** Cama de casal vista de cima. Origem = centro do colchão. `larg` 600..4000 (a cama ESTICA: os retalhos se repetem, não esticam).
 *  Colchão: x ±larg/2, y −480..482. Cabeceira em y −560..−488. Travesseiros: travesseirosDeCima(larg).
 *  `cobertor` "dois" (fresta no meio) | "um" | "nenhum"; `puxa` (px) leva os dois cobertores para o meio. */
export const CamaDeCima: React.FC<{ larg?: number; travesseiros?: Trav[]; cobertor?: Cobertor; puxa?: number; naCama?: React.ReactNode; parte?: "tudo" | "fundo" | "frente"; id?: string }> = ({
  larg = 900, travesseiros = ["esq", "meio", "dir"], cobertor = "dois", puxa = 0, naCama, parte = "tudo", id = "cc",
}) => {
  const H = larg / 2, T = travesseirosDeCima(larg);
  const Q = 118, YC = T.cobertor, YP = 494;
  const fundo = (
    <g>
      {/* estrado */}
      <rect x={-H - 28} y={-500} width={larg + 56} height={1022} rx={16} fill={MAD} {...st()} />
      <path d={`M${-H - 14} -480 L${-H - 14} 500 M${H + 14} -480 L${H + 14} 500`} stroke={L} strokeWidth={2.2} opacity={0.3} />
      {/* pé da cama */}
      <rect x={-H - 42} y={488} width={larg + 84} height={34} rx={10} fill={MAD3} {...st()} />
      {[-1, 1].map((l) => <g key={l}><rect x={l * (H + 42) - 30} y={475} width={60} height={60} rx={10} fill={MAD} {...st()} /><circle cx={l * (H + 42)} cy={505} r={17} fill={MAD3} {...st(3)} /></g>)}
      {/* cabeceira */}
      <rect x={-H - 46} y={-566} width={larg + 92} height={78} rx={14} fill={MAD} {...st()} />
      <rect x={-H - 20} y={-550} width={larg + 40} height={46} rx={10} fill={MAD3} {...st(3)} />
      <path d={Array.from({ length: Math.ceil(larg / 220) + 1 }, (_, i) => { const x = -H + 40 + i * 220; return x < H - 20 ? `M${x} -540 q60 -6 120 0` : ""; }).join(" ")} stroke={L} strokeWidth={2.2} opacity={0.3} fill="none" />
      <path d={coracao(0, -526, 11)} fill={MADC} {...st(2.6)} />
      {[-1, 1].map((l) => <g key={l}><rect x={l * (H + 46) - 42} y={-570} width={84} height={84} rx={12} fill={MAD} {...st()} /><circle cx={l * (H + 46)} cy={-528} r={27} fill={MAD3} {...st()} /><circle cx={l * (H + 46)} cy={-528} r={12} fill={MADC} {...st(2.4)} /></g>)}
      {/* lençol */}
      <rect x={-H} y={-482} width={larg} height={964} rx={26} fill={LENCOL} {...st()} />
      <path d={Array.from({ length: Math.floor(H / 46) * 2 + 1 }, (_, i) => { const x = (i - Math.floor(H / 46)) * 46; return Math.abs(x) < H - 14 ? `M${x} -470 L${x} 470` : ""; }).join(" ")} stroke="#a9bad1" strokeWidth={2} opacity={0.35} />
      <Fio d={`M${-H * 0.5} -200 q30 60 0 120 M${H * 0.45} -180 q-24 50 0 110`} sw={2.4} op={0.25} cor={L} />
      {/* travesseiros */}
      {(["meio", "esq", "dir"] as Trav[]).filter((t) => travesseiros.includes(t)).map((t) => {
        const [x, y] = T[t], w = T.w, h = T.h;
        return (
          <g key={t} transform={`translate(${x} ${y})`}>
            <path d={`M${-w / 2} ${-h / 2 + 6} Q0 ${-h / 2 - 8} ${w / 2} ${-h / 2 + 6} Q${w / 2 + 12} 0 ${w / 2} ${h / 2 - 6} Q0 ${h / 2 + 8} ${-w / 2} ${h / 2 - 6} Q${-w / 2 - 12} 0 ${-w / 2} ${-h / 2 + 6} Z`} fill={FRONHA} {...st()} />
            <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={14} fill="none" stroke="#c9b8a0" strokeWidth={2.6} strokeDasharray="7 7" />
            <Fio d={`M${-w * 0.2} -20 q14 14 0 34 M${w * 0.22} -14 q-10 12 2 28`} sw={2.4} op={0.3} cor={L} />
          </g>
        );
      })}
    </g>
  );
  const peca = (x0: number, x1: number, ancora: number, cores: string[], key: string, um = false) => {
    if (x1 - x0 < 4) return null;
    const cid = `${id}${key}`;
    const ondaB = (() => { const n = Math.max(2, Math.round((x1 - x0) / 120)); let s = ""; for (let i = 1; i <= n; i++) { const xx = mix(x1, x0, i / n), xc = mix(x1, x0, (i - 0.5) / n); s += ` Q${f1(xc)} ${YP + (i % 2 ? 12 : -2)} ${f1(xx)} ${YP}`; } return s; })();
    const d = `M${f1(x0 + 8)} ${YC} L${f1(x1 - 8)} ${YC} Q${f1(x1)} ${YC} ${f1(x1)} ${YC + 10} L${f1(x1 + 2)} ${YP}${ondaB} L${f1(x0)} ${YC + 10} Q${f1(x0)} ${YC} ${f1(x0 + 8)} ${YC} Z`;
    const i0 = Math.floor((x0 - ancora) / Q) - 1, i1 = Math.ceil((x1 - ancora) / Q) + 1;
    const rows = Math.ceil((YP + 20 - YC) / Q);
    const tiles: React.ReactNode[] = [];
    const dots: React.ReactNode[] = [];
    for (let i = i0; i <= i1; i++) for (let r = 0; r < rows; r++) {
      const x = ancora + i * Q, y = YC + 30 + r * Q;
      const idx = um ? idxUm(i, r) : ((i + r) % 2 + 2) % 2 === 0 ? 0 : 1 + (((i - r) % 4 + 4) % 4 === 1 ? 1 : 0);
      tiles.push(<rect key={`${i}-${r}`} x={x} y={y} width={Q} height={Q} fill={cores[idx % cores.length]} />);
      if (((i + r) % 2 + 2) % 2 === 1) dots.push(<path key={`s${i}-${r}`} d={estrela(x + Q / 2, y + Q / 2, 10)} fill="#fff6e4" opacity={0.7} />);
    }
    const grade: string[] = [];
    for (let i = i0; i <= i1 + 1; i++) grade.push(`M${ancora + i * Q} ${YC} L${ancora + i * Q} ${YP + 20}`);
    for (let r = 0; r <= rows; r++) grade.push(`M${x0} ${YC + 30 + r * Q} L${x1} ${YC + 30 + r * Q}`);
    const dobras: string[] = [];
    for (let xx = x0 + 150; xx < x1 - 100; xx += 330) dobras.push(`M${f1(xx)} ${YC + 90} q-26 120 -4 230 M${f1(xx + 90)} ${YC + 300} q18 70 0 150`);
    return (
      <g key={key}>
        <path d={d} fill="#2a1d30" opacity={0.12} transform="translate(6 10)" />
        <clipPath id={cid}><path d={d} /></clipPath>
        <g clipPath={`url(#${cid})`}>
          {tiles}{dots}
          <path d={grade.join(" ")} stroke="#fff6e4" strokeWidth={2.6} strokeDasharray="8 7" opacity={0.6} fill="none" />
          <path d={dobras.join(" ")} stroke={L} strokeWidth={2.6} opacity={0.25} fill="none" strokeLinecap="round" />
          <rect x={x0 - 10} y={YC - 4} width={x1 - x0 + 20} height={36} fill={LENCOL} />
          <path d={`M${x0} ${YC + 32} L${x1} ${YC + 32}`} stroke={L} strokeWidth={3} />
          <path d={`M${x0 + 12} ${YC + 18} L${x1 - 12} ${YC + 18}`} stroke="#c9b8a0" strokeWidth={2.6} strokeDasharray="7 7" />
        </g>
        <path d={d} fill="none" {...st()} />
      </g>
    );
  };
  const g = 13, aba = 16;
  const frente = (
    <g>
      {cobertor === "um" && peca(-H - aba, H + aba, 0, CORES_UM, "u", true)}
      {cobertor === "dois" && (
        <g>
          {peca(-H - aba + puxa, -g + puxa, -g + puxa, CORES_ESQ, "e")}
          {peca(g - puxa, H + aba - puxa, g - puxa, CORES_DIR, "d")}
        </g>
      )}
    </g>
  );
  return <g>{parte !== "frente" && fundo}{parte === "tudo" && naCama}{parte !== "fundo" && frente}</g>;
};

// ================================================================== QUARTO DE CIMA

/** Centro da CamaDeCima na tela, no QuartoDeCima (com zoom 1). Tela = CENTRO + local × zoom. */
export const QC = { centro: [540, 1100] as Pt } as const;

/** Piso visto de cima com a CamaDeCima no centro. TUDO dentro (naCama, naFrente, brilhos) usa as coordenadas LOCAIS da cama
 *  (origem = centro do colchão; ver travesseirosDeCima). `zoom` (0,2..1) afasta a câmera para caber a cama esticada.
 *  `luz`: "tela" | "escuro" | "amanhecer" | "dourada" (ou "dia"). `brilhos` = pontos de luz azul das telas [x, y, raio]. */
export const QuartoDeCima: React.FC<{
  a?: number; larg?: number; luz?: LuzCena; para?: LuzCena; k?: number; zoom?: number; cobertor?: Cobertor; puxa?: number; travesseiros?: Trav[];
  naCama?: React.ReactNode; naFrente?: React.ReactNode; brilhos?: [number, number, number][]; hora?: string | null; abajurAceso?: number; id?: string;
}> = ({ a = 0, larg = 900, luz = "tela", para, k = 0, zoom = 1, cobertor = "dois", puxa = 0, travesseiros, naCama, naFrente, brilhos = [], hora = "23:47", abajurAceso, id = "qc" }) => {
  const p = pesosDe(luz, para, k);
  const m = tintDe(p);
  const fid = ehNeutro(m) ? null : `${id}T`;
  const H = larg / 2, z = Math.max(0.05, zoom);
  const ab = abajurAceso ?? 0;
  // área visível em coordenadas locais (com sangria)
  const vx = 760 / z, vy0 = (-1100 - 220) / z, vy1 = (1920 - 1100 + 220) / z;
  const wTela = pw(p, "tela"), wEsc = pw(p, "escuro"), wAm = pw(p, "amanhecer"), wDo = pw(p, "dourada");
  const XC = H + 152, YC = -398; // criados-mudos
  // luz da janela (que fica à esquerda, fora do quadro) caindo no chão e na cama: 4 vidraças
  const vid = (() => {
    const A: Pt = [-H - 620, -80], B: Pt = [-H - 200, -200], C: Pt = [-H + 380, 520], D: Pt = [-H - 60, 700];
    const P = (u: number, v: number): Pt => { const t: Pt = [mix(A[0], B[0], u), mix(A[1], B[1], u)], b: Pt = [mix(D[0], C[0], u), mix(D[1], C[1], u)]; return [mix(t[0], b[0], v), mix(t[1], b[1], v)]; };
    return [[0, 0.47, 0, 0.47], [0.53, 1, 0, 0.47], [0, 0.47, 0.53, 1], [0.53, 1, 0.53, 1]].map(([u0, u1, v0, v1]) => poly([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)])).join(" ");
  })();
  const luzes = (forte: number) => (
    <g style={{ mixBlendMode: "screen" }}>
      {wEsc > 0.01 && <path d={vid} fill="#a9bdff" opacity={0.3 * wEsc * forte} filter="url(#bri2)" />}
      {wAm > 0.01 && <path d={vid} fill="#ffcf6a" opacity={0.55 * wAm * forte} filter="url(#bri2)" />}
      {wAm > 0.01 && <Brilho id={`${id}am${forte}`} x={-H - 300} y={300} r={900} corB="#ffd98a" op={0.35 * wAm * forte} />}
      {wDo > 0.01 && <Brilho id={`${id}do${forte}`} x={0} y={-420} r={Math.max(900, H + 300)} ry={900} corB="#ffd27a" op={0.55 * wDo * forte} />}
      {wTela > 0.01 && brilhos.map(([x, y, r], i) => <Brilho key={i} id={`${id}b${forte}${i}`} x={x} y={y} r={r} corB={AZUL_TELA} op={0.75 * wTela * forte + 0.25 * forte} />)}
      {wTela < 0.01 && brilhos.map(([x, y, r], i) => <Brilho key={i} id={`${id}b${forte}${i}`} x={x} y={y} r={r} corB={AZUL_TELA} op={0.5 * forte} />)}
      {ab > 0.01 && [-1, 1].map((l) => <Brilho key={l} id={`${id}ab${forte}${l}`} x={l * XC - l * 40} y={YC + 10} r={420} corB="#ffc766" op={0.5 * ab * forte} />)}
    </g>
  );
  const criado = (l: -1 | 1) => (
    <g transform={`translate(${l * XC} ${YC})`}>
      <rect x={-104} y={-92} width={208} height={184} rx={12} fill="#2a1d30" opacity={0.15} transform="translate(8 12)" />
      <rect x={-104} y={-92} width={208} height={184} rx={12} fill={MAD3} {...st()} />
      <rect x={-90} y={-78} width={180} height={156} rx={8} fill="none" stroke={L} strokeWidth={2.4} opacity={0.4} />
      <Fio d="M-80 -40 q60 -8 120 0 M-60 30 q60 6 120 -2" sw={2} op={0.3} cor={L} />
      {/* abajur visto de cima */}
      <g transform={`translate(${-l * 30} -10)`}>
        <circle cx={0} cy={0} r={62} fill="#f3e2bd" {...st()} />
        <path d={Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return `M${f1(Math.cos(t) * 26)} ${f1(Math.sin(t) * 26)} L${f1(Math.cos(t) * 60)} ${f1(Math.sin(t) * 60)}`; }).join(" ")} stroke={L} strokeWidth={2} opacity={0.25} />
        <circle cx={0} cy={0} r={56} fill="none" stroke="#c97b63" strokeWidth={6} />
        <circle cx={0} cy={0} r={26} fill={cor("#e8d2a6", "#fff2c4", ab)} {...st(3)} />
        <circle cx={0} cy={0} r={10} fill={cor("#d9c49a", "#fffbe6", ab)} stroke={L} strokeWidth={2} />
      </g>
      {l < 0 ? (
        <g transform="translate(52 46) rotate(-12)"><rect x={-30} y={-40} width={60} height={80} rx={4} fill="#8fa3c0" {...st(3)} /><path d="M-22 -40 L-22 40" stroke={L} strokeWidth={2.4} opacity={0.5} /></g>
      ) : (
        <g>
          {hora !== null && (
            <g transform="translate(-46 50) rotate(-6)">
              <rect x={-46} y={-26} width={92} height={52} rx={10} fill="#4a3a3a" {...st(3)} />
              <rect x={-38} y={-18} width={76} height={36} rx={5} fill="#1d1622" />
              <text x={0} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={28} fill="#ff6a50">{hora}</text>
            </g>
          )}
          <g transform="translate(60 58)"><circle cx={0} cy={0} r={22} fill="#dfeff5" {...st(3)} /><circle cx={0} cy={0} r={14} fill="#b9dbe8" opacity={0.8} /><path d="M-8 -8 q4 -4 10 -2" stroke="#fff" strokeWidth={3} fill="none" /></g>
        </g>
      )}
    </g>
  );
  const chinelos = (l: -1 | 1, c: string) => (
    <g transform={`translate(${l * (H + 92)} 170) rotate(${l * 10})`}>
      {[-24, 24].map((dx) => (
        <g key={dx}>
          <ellipse cx={dx} cy={0} rx={21} ry={46} fill={c} {...st(3)} />
          <path d={`M${dx - 20} -14 Q${dx} -26 ${dx + 20} -14 L${dx + 21} 4 Q${dx} -8 ${dx - 21} 4 Z`} fill={cor(c, "#ffffff", 0.45)} {...st(2.4)} />
        </g>
      ))}
    </g>
  );
  return (
    <g transform={`translate(${QC.centro[0]} ${QC.centro[1]}) scale(${z})`}>
      <defs>
        {fid && <FiltroCor id={fid} m={m} />}
        <pattern id={`${id}pi`} width={160} height={960} patternUnits="userSpaceOnUse" x={0} y={0}>
          <rect width={80} height={960} fill="#c89a6a" /><rect x={80} width={80} height={960} fill="#c29262" />
          <path d="M0 0 L0 960 M80 0 L80 960 M0 0 L80 0 M0 480 L80 480 M80 240 L160 240 M80 720 L160 720" stroke={L} strokeWidth={2.6} opacity={0.4} />
          <path d="M24 120 q16 -8 32 0 M30 640 q14 -6 28 0 M104 420 q16 -8 32 0 M110 880 q12 -6 26 0" stroke={L} strokeWidth={2} opacity={0.22} fill="none" />
        </pattern>
      </defs>
      <Tinto fid={fid}>
        {/* chão (só a área visível) */}
        <rect x={-vx} y={vy0} width={vx * 2} height={vy1 - vy0} fill={`url(#${id}pi)`} />
        {/* parede atrás da cabeceira (vista um pouco de cima): papel de estrelinhas, rodapé e o quadro do casamento */}
        <PapelParede id={`${id}W`} base="#b7c2d8" x={-vx} y={vy0} w={vx * 2} h={-600 - vy0} />
        <rect x={-vx} y={-640} width={vx * 2} height={40} fill="#efe4cc" {...st()} />
        <path d={`M${-vx} -628 L${vx} -628`} stroke={L} strokeWidth={2.2} opacity={0.4} />
        <rect x={-vx} y={-600} width={vx * 2} height={26} fill="#2a1d30" opacity={0.12} />
        <g transform="translate(0 -830)"><QuadroCasamento id={`${id}Q`} /></g>
        {/* tapete debaixo da cama */}
        <g>
          <rect x={-H - 190} y={-440} width={larg + 380} height={1220} rx={20} fill="#8a9cb3" {...st()} />
          <rect x={-H - 148} y={-400} width={larg + 296} height={1140} rx={12} fill="#e2cfa8" {...st(3)} />
          <rect x={-H - 126} y={-376} width={larg + 252} height={1092} rx={8} fill="none" stroke="#b9745e" strokeWidth={5} strokeDasharray="22 10" />
          <path d={Array.from({ length: 2 * Math.ceil((H + 120) / 170) + 1 }, (_, i) => { const x = (i - Math.ceil((H + 120) / 170)) * 170; return Math.abs(x) < H + 110 ? `M${x} 600 L${x + 36} 640 L${x} 680 L${x - 36} 640 Z` : ""; }).join(" ")} fill="#8a9cb3" {...st(2.6)} />
          {[-1, 1].map((l) => <path key={l} d={Array.from({ length: 7 }, (_, i) => { const x = l * (H + 88), y = -260 + i * 150; return `M${x} ${y - 30} L${x + 24} ${y} L${x} ${y + 30} L${x - 24} ${y} Z`; }).join(" ")} fill="#b9745e" {...st(2.6)} />)}
          <path d={Array.from({ length: Math.floor((larg + 360) / 22) }, (_, i) => `M${-H - 180 + i * 22} 780 l0 26`).join(" ")} stroke="#e6d6b6" strokeWidth={6} strokeLinecap="round" />
        </g>
        {/* sombra da cama */}
        <rect x={-H - 40} y={-560} width={larg + 80} height={1100} rx={20} fill="#2a1d30" opacity={0.18} transform="translate(10 16)" />
        {criado(-1)}{criado(1)}
        {chinelos(-1, "#8fa3c0")}{chinelos(1, "#e2a48c")}
        {/* plantinha e pufe */}
        <g transform={`translate(${-H - 200} 600)`}>
          <circle cx={0} cy={0} r={70} fill="#d98a62" {...st()} /><circle cx={0} cy={0} r={56} fill="#6e4a32" {...st(3)} />
          {Array.from({ length: 9 }, (_, i) => { const t = (i / 9) * Math.PI * 2 + 0.3, r = 64 + (i % 3) * 10; return <ellipse key={i} cx={Math.cos(t) * r * 0.62} cy={Math.sin(t) * r * 0.62} rx={r * 0.42} ry={17} fill={i % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2.6} transform={`rotate(${(t * 180) / Math.PI} ${Math.cos(t) * r * 0.62} ${Math.sin(t) * r * 0.62})`} />; })}
        </g>
        <g transform={`translate(${H + 210} 610)`}>
          <circle cx={0} cy={0} r={74} fill="#d9a0a0" {...st()} />
          <path d="M-74 0 Q0 -16 74 0 M0 -74 Q-14 0 0 74" stroke={L} strokeWidth={2.6} opacity={0.4} fill="none" />
          <circle cx={0} cy={0} r={9} fill="#c97b63" {...st(2.4)} />
        </g>
        <CamaDeCima larg={larg} travesseiros={travesseiros} parte="fundo" id={`${id}C`} />
      </Tinto>
      {luzes(1)}
      {naCama}
      <Tinto fid={fid}>
        <CamaDeCima larg={larg} cobertor={cobertor} puxa={puxa} parte="frente" id={`${id}C`} />
      </Tinto>
      {luzes(0.55)}
      {naFrente}
    </g>
  );
};

// ================================================================== VINHA (Cantares 2:15)

/** cachos do primeiro plano da Vinha (base do cabinho, escala). Os índices servem para `comidos`. */
export const VINHA_CACHOS: [number, number, number][] = [[70, 1262, 1], [190, 1286, 1.15], [300, 1258, 0.95], [790, 1260, 1], [905, 1290, 1.15], [1020, 1262, 0.95]];
/** chão onde as raposinhas correm (pés) */
export const VINHA = { chao: 1470, centroLivre: [540, 1420] as Pt, lua: [790, 470] as Pt } as const;

const Cacho: React.FC<{ s?: number; murcha?: number }> = ({ s = 1, murcha = 0 }) => {
  const c1 = cor("#7b4a8c", "#5f5060", murcha), c2 = cor("#94609f", "#6f6070", murcha);
  const r = 12 * (1 - 0.22 * murcha);
  const bagos: Pt[] = [];
  [4, 4, 3, 3, 2, 1].forEach((n, row) => { for (let i = 0; i < n; i++) bagos.push([(i - (n - 1) / 2) * 21, 14 + row * 17]); });
  return (
    <g transform={`scale(${s})`}>
      <path d="M0 0 L0 14" stroke={L} strokeWidth={4} strokeLinecap="round" />
      <path d="M2 4 C18 -6 34 -2 38 8 C26 14 12 12 2 4 Z" fill={cor("#7da05c", "#9a7a4a", murcha)} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
      {bagos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? c1 : c2} stroke={L} strokeWidth={2.6} />)}
      {bagos.filter((_, i) => i % 2 === 0).map(([x, y], i) => <circle key={`b${i}`} cx={x - 4} cy={y - 4} r={2.6} fill="#fff" opacity={0.55 * (1 - murcha)} />)}
    </g>
  );
};

/** Vinha numa noite de lua (Cantares). `murcha` 0..1 (folhas escurecem e caem), `comidos` = índices de VINHA_CACHOS que sumiram. */
export const Vinha: React.FC<{ a?: number; murcha?: number; comidos?: number[]; naFrente?: React.ReactNode; id?: string }> = ({ a = 0, murcha = 0, comidos = [], naFrente, id = "vi" }) => {
  const mu = c01(murcha);
  const folha = cor("#8fb06c", "#9a7a48", mu), folha2 = cor("#7da05c", "#7e6038", mu);
  const encolhe = 1 - 0.3 * mu;
  const parreira = (x0: number, x1: number, seed: number) => {
    const cs: [number, number, number][] = [];
    const q = (i: number, kk: number) => hs(i + seed * 31, kk);
    for (let i = 0; i < 9; i++) { const x = mix(x0, x1, i / 8); cs.push([x + (q(i, 1) - 0.5) * 30, 1150 + (q(i, 2) - 0.5) * 50, (46 + q(i, 3) * 22) * encolhe]); }
    for (let i = 0; i < 6; i++) { const x = mix(x0 + 30, x1 - 30, i / 5); cs.push([x, 1205 + q(i, 4) * 20, (34 + q(i, 5) * 14) * encolhe]); }
    return cs;
  };
  const tronco = (x: number) => `M${x - 12} 1470 C${x - 22} 1400 ${x + 18} 1350 ${x - 2} 1290 C${x - 14} 1250 ${x + 10} 1220 ${x} 1180 L${x + 14} 1182 C${x + 22} 1230 ${x + 6} 1260 ${x + 18} 1300 C${x + 34} 1360 ${x + 8} 1410 ${x + 14} 1470 Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}c`} x1={0} y1={-200} x2={0} y2={1300} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#141b38" /><stop offset={0.55} stopColor="#2c3966" /><stop offset={1} stopColor="#5a6696" /></linearGradient>
      </defs>
      <rect x={-220} y={-220} width={1520} height={1560} fill={`url(#${id}c)`} />
      <ellipse cx={300} cy={300} rx={520} ry={160} fill="#fff" opacity={0.06} filter="url(#nev2)" />
      <ellipse cx={760} cy={820} rx={560} ry={150} fill="#fff" opacity={0.06} filter="url(#nev2)" />
      <g>
        {Array.from({ length: 70 }, (_, i) => {
          const x = -200 + hs(i, 1) * 1480, y = -200 + hs(i, 2) * 1180, s = 2 + hs(i, 3) * 9, tw = 0.6 + 0.4 * Math.sin(a * (1.2 + hs(i, 4) * 2.2) + i * 1.7);
          return s > 8.4 ? <path key={i} d={estrela(x, y, s * 1.5)} fill="#fdf3cf" opacity={0.95 * tw} /> : <circle key={i} cx={x} cy={y} r={s * 0.36} fill="#fdf3cf" opacity={(0.5 + hs(i, 5) * 0.5) * tw} />;
        })}
      </g>
      <g filter="url(#t2)">
        <Lua2 x={VINHA.lua[0]} y={VINHA.lua[1]} r={112} />
        <circle cx={VINHA.lua[0]} cy={VINHA.lua[1]} r={330} fill="#dfe6ff" opacity={0.12} filter="url(#nev2)" />
        <Nuvem2 x={250} y={640} s={1.1} cor="#4a5684" linha="#2a3358" sw={3} op={0.9} />
        <Nuvem2 x={1000} y={760} s={0.8} cor="#4a5684" linha="#2a3358" sw={3} op={0.8} espelha />
      </g>
      <g filter="url(#t2)">
        {/* morros longe (lavados) com fileirinhas */}
        <Morro2 longe d="M-220 1010 C60 940 300 1000 520 960 C760 920 980 990 1300 950 L1300 1400 L-220 1400 Z" cor="#a9b48e" />
        <path d={Array.from({ length: 6 }, (_, r) => { const y = 990 + r * 16; return Array.from({ length: 22 }, (_, i) => `M${-200 + i * 70 + (r % 2) * 35} ${y + Math.sin(i * 0.7) * 6} l30 0`).join(" "); }).join(" ")} stroke={LONGE} strokeWidth={4} strokeLinecap="round" opacity={0.45} />
        <Cipreste2 x={110} y={985} s={0.55} longe cor="#8aa078" /><Cipreste2 x={150} y={990} s={0.42} longe cor="#8aa078" />
        {/* casinha do vinhateiro ao longe */}
        <g transform="translate(930 968)">
          <path d="M-40 0 L-40 -40 L0 -66 L40 -40 L40 0 Z" fill="#e4d4b0" stroke={LONGE} strokeWidth={2.6} strokeLinejoin="round" />
          <rect x={-10} y={-34} width={16} height={16} fill="#ffd27a" stroke={LONGE} strokeWidth={2} />
        </g>
        {/* morro do meio com fileiras de videira em perspectiva */}
        <Morro2 d="M-220 1100 C100 1060 360 1110 600 1080 C820 1052 1040 1100 1300 1070 L1300 1500 L-220 1500 Z" cor="#a3b97f" />
        {[1108, 1140, 1180, 1232].map((y, r) => {
          const passo = 26 + r * 13, n = Math.ceil(1560 / passo) + 1, rr = passo * 0.66;
          const yy = (x: number) => y + 8 * Math.sin(x / 260 + r);
          const cs = Array.from({ length: n }, (_, i) => { const x = -220 + i * passo + (r % 2) * passo * 0.5; return [x, yy(x) - rr * 0.7 + (hs(i, r) - 0.5) * rr * 0.3, rr * (0.85 + hs(i, r + 3) * 0.3) * encolhe] as [number, number, number]; });
          return (
            <g key={r}>
              {Array.from({ length: Math.ceil(n / 4) }, (_, i) => { const x = -220 + i * passo * 4 + passo * 0.3; return <path key={i} d={`M${x} ${yy(x) + 2} L${x} ${yy(x) - rr * 1.6}`} stroke={r < 2 ? LONGE : L} strokeWidth={2 + r * 0.8} opacity={0.8} />; })}
              <Massa cs={cs} fill={r % 2 ? folha : folha2} sw={1.4 + r * 0.7} linha={r < 2 ? LONGE : L} />
              <path d={cs.filter((_, i) => i % 2 === 0).map(([x, yv, rv]) => `M${f1(x - rv * 0.4)} ${f1(yv - rv * 0.1)} q${f1(rv * 0.2)} ${f1(-rv * 0.25)} ${f1(rv * 0.4)} 0`).join(" ")} stroke={r < 2 ? LONGE : L} strokeWidth={1 + r * 0.4} opacity={0.5} fill="none" />
              {cs.map(([x, yv, rv], i) => (hs(i, r + 9) > 0.55 ? (
                <g key={i} fill={cor("#7b4a8c", "#5f5060", mu)} stroke={r < 2 ? LONGE : L} strokeWidth={0.8 + r * 0.3}>
                  {([[-1, 0], [1, 0], [0, 1.6]] as Pt[]).map(([dx, dy], j) => <circle key={j} cx={x + rv * 0.2 + dx * rv * 0.15} cy={yv + rv * 0.62 + dy * rv * 0.15} r={rv * 0.16} />)}
                </g>
              ) : null))}
            </g>
          );
        })}
        {/* cerquinha do fundo */}
        <g>
          <path d="M-220 1282 L1300 1282 M-220 1306 L1300 1306" stroke={L} strokeWidth={12} strokeLinecap="round" />
          <path d="M-220 1282 L1300 1282 M-220 1306 L1300 1306" stroke="#c9a06a" strokeWidth={6} strokeLinecap="round" />
          {Array.from({ length: 26 }, (_, i) => { const x = -200 + i * 60; return <path key={i} d={`M${x - 9} 1330 L${x - 9} 1262 L${x} 1250 L${x + 9} 1262 L${x + 9} 1330 Z`} fill="#d8b47e" {...st(3)} />; })}
        </g>
        {/* chão do primeiro plano */}
        <Morro2 id={`${id}m3`} d="M-220 1340 C120 1320 400 1350 640 1336 C860 1324 1060 1346 1300 1330 L1300 2140 L-220 2140 Z" cor="#b4c98b">
          <Caminho2 d="M470 1340 C430 1500 360 1700 260 2140 L820 2140 C720 1700 640 1500 600 1340 Z" cor="#e2cf9e" />
        </Morro2>
        <Tufos pts={[[90, 1520, 1.2], [210, 1600], [880, 1540, 1.2], [1000, 1640], [140, 1780, 1.4], [960, 1800, 1.4], [400, 1500, 0.9], [690, 1520, 0.9]]} />
        <Pedra2 x={330} y={1700} s={1.2} /><Pedra2 x={800} y={1760} s={0.9} />
        <Flores2 pts={[[60, 1700, 1.2], [110, 1730], [990, 1720, 1.2], [1040, 1690], [240, 1860, 1.3], [880, 1880, 1.3]]} cor="#d8a0c8" />
        {/* parreiras do primeiro plano (esquerda e direita) */}
        {[[-60, 360, 1], [720, 1140, 2]].map(([x0, x1, sd]) => (
          <g key={sd}>
            {[x0 + 60, (x0 + x1) / 2, x1 - 60].map((x, i) => <path key={i} d={tronco(x)} fill="#9a6a44" {...st()} />)}
            {[x0 + 20, x1 - 20].map((x, i) => <g key={`p${i}`}><rect x={x - 11} y={1120} width={22} height={370} rx={4} fill="#c9a06a" {...st()} /><path d={`M${x - 4} 1140 L${x - 4} 1470`} stroke={L} strokeWidth={2} opacity={0.3} /></g>)}
            <path d={`M${x0 - 40} 1170 L${x1 + 40} 1170 M${x0 - 40} 1230 L${x1 + 40} 1230`} stroke={L} strokeWidth={2.6} opacity={0.7} />
            <Massa cs={parreira(x0, x1, sd)} fill={folha} />
            <path d={parreira(x0, x1, sd).map(([x, y, r]) => `M${f1(x - r * 0.5)} ${f1(y - r * 0.1)} q${f1(r * 0.25)} ${f1(-r * 0.3)} ${f1(r * 0.5)} 0`).join(" ")} stroke={L} strokeWidth={2.6} opacity={0.45} fill="none" />
            {parreira(x0, x1, sd).filter((_, i) => i % 3 === 0).map(([x, y, r], i) => (
              <path key={i} d={`M${x} ${y + r * 0.3} c${-r * 0.4} ${-r * 0.2} ${-r * 0.5} ${-r * 0.8} 0 ${-r * 0.9} c${r * 0.5} ${r * 0.1} ${r * 0.4} ${r * 0.7} 0 ${r * 0.9} Z`} fill={folha2} stroke={L} strokeWidth={2.4} />
            ))}
            {/* gavinhas */}
            <path d={`M${x0 + 100} 1250 c-10 20 14 30 4 44 c-6 8 -16 2 -10 -6 M${x1 - 120} 1246 c12 18 -10 30 0 44 c6 8 16 2 10 -6`} stroke="#6f8a4c" strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {VINHA_CACHOS.map(([x, y, s], i) => (comidos.includes(i) ? null : <g key={i} transform={`translate(${x} ${y})`}><Cacho s={s} murcha={mu} /></g>))}
        {/* cerquinha da frente (cantos) */}
        {[-1, 1].map((l) => (
          <g key={l}>
            <path d={`M${l < 0 ? -220 : 760} 1640 L${l < 0 ? 320 : 1300} ${l < 0 ? 1610 : 1640}`} stroke={L} strokeWidth={16} strokeLinecap="round" />
            <path d={`M${l < 0 ? -220 : 760} 1640 L${l < 0 ? 320 : 1300} ${l < 0 ? 1610 : 1640}`} stroke="#c9a06a" strokeWidth={9} strokeLinecap="round" />
            {Array.from({ length: 6 }, (_, i) => { const x = l < 0 ? -160 + i * 90 : 790 + i * 90; const yb = l < 0 ? 1700 - i * 4 : 1700; return <path key={i} d={`M${x - 14} ${yb} L${x - 14} ${yb - 120} L${x} ${yb - 138} L${x + 14} ${yb - 120} L${x + 14} ${yb} Z`} fill="#d8b47e" {...st()} />; })}
          </g>
        ))}
        {/* folhas caindo (murcha) */}
        {mu > 0.01 && Array.from({ length: 14 }, (_, i) => {
          const x0 = i < 7 ? mix(-20, 360, hs(i, 1)) : mix(720, 1120, hs(i, 1));
          const t = c01(mu * 1.4 - hs(i, 2) * 0.4);
          if (t <= 0) return null;
          const y = mix(1160, 1440 + hs(i, 3) * 200, t), x = x0 + Math.sin(t * 6 + i) * 30, r = t * 300 + i * 40;
          return <path key={i} d="M0 -14 C12 -6 12 8 0 14 C-12 8 -12 -6 0 -14 Z" fill={cor(folha, "#8a6c40", t)} stroke={L} strokeWidth={2.4} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})`} />;
        })}
      </g>
      {/* noite: multiply sobre tudo que é chão */}
      <defs><linearGradient id={`${id}mn`} x1={0} y1={900} x2={0} y2={1010} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#7f8cc4" stopOpacity={0} /><stop offset={1} stopColor="#7f8cc4" stopOpacity={0.5} /></linearGradient></defs>
      <g style={{ mixBlendMode: "multiply" }}><rect x={-220} y={900} width={1520} height={1260} fill={`url(#${id}mn)`} /></g>
      {/* luar batendo nas folhas (borda clara) + vaga-lumes */}
      <Brilho id={`${id}lu`} x={VINHA.lua[0]} y={1200} r={520} ry={280} corB="#c9d6ff" op={0.18} />
      <g>
        {Array.from({ length: 12 }, (_, i) => {
          const x = 80 + hs(i, 11) * 920 + 30 * Math.sin(a * 0.8 + i), y = 1100 + hs(i, 12) * 420 + 20 * Math.cos(a * 0.6 + i * 2), pisca = c01(0.5 + Math.sin(a * 2.4 + i * 1.9));
          return <g key={i} opacity={pisca}><circle cx={x} cy={y} r={14} fill="#fff0a0" opacity={0.25} /><circle cx={x} cy={y} r={4} fill="#fff6c8" /></g>;
        })}
      </g>
      {naFrente}
    </g>
  );
};

// ================================================================== SALA (caminha do celular + tomada)

/** Caminha (cestinha de cachorro com almofada e cobertorzinho). Origem = centro da base. Largura `w` (padrão 300; altura ≈ 0,66·w).
 *  `dentro` (ReactNode) é desenhado deitado na almofada (centro da almofada ≈ (0, −0,35·w)), ENTRE a almofada e o cobertorzinho.
 *  `cobertor` 0..1: 0 = cobertorzinho só dobrado na beirada da frente, 1 = puxado até em cima (cobre o que está dentro).
 *  `parte`: "fundo" (costas da cesta + almofada), "frente" (frente da cesta + cobertorzinho), "tudo". */
export const Caminha: React.FC<{ w?: number; cobertor?: number; dentro?: React.ReactNode; corCesta?: string; corAlmofada?: string; parte?: "tudo" | "fundo" | "frente"; id?: string }> = ({
  w = 300, cobertor = 0.5, dentro, corCesta = "#c99363", corAlmofada = "#8fa3c0", parte = "tudo", id = "cm",
}) => {
  const s = w / 300, kc = c01(cobertor);
  const yr = -96;
  const costas = `M-150 ${yr} C-158 ${yr - 64} -112 ${yr - 104} 0 ${yr - 108} C112 ${yr - 104} 158 ${yr - 64} 150 ${yr} C110 ${yr - 26} -110 ${yr - 26} -150 ${yr} Z`;
  const bordaCostas = `M-150 ${yr} C-158 ${yr - 64} -112 ${yr - 104} 0 ${yr - 108} C112 ${yr - 104} 158 ${yr - 64} 150 ${yr}`;
  const frenteD = `M-150 ${yr} C-152 ${yr + 50} -128 -4 -100 0 L100 0 C128 -4 152 ${yr + 50} 150 ${yr} C110 ${yr + 44} -110 ${yr + 44} -150 ${yr} Z`;
  const trama = (yy0: number, n: number, x0 = -170) => Array.from({ length: n }, (_, r) => Array.from({ length: 13 }, (_, i) => { const x = x0 + i * 28 + (r % 2) * 14, y = yy0 + r * 20; return `M${x} ${y} q7 -8 14 0`; }).join(" ")).join(" ");
  const topo = mix(yr + 14, yr - 44, kc);
  const cob = `M-112 ${topo + 8} Q0 ${topo - 12} 112 ${topo + 6} C126 ${yr + 14} 124 ${yr + 30} 104 ${yr + 36} L98 ${yr + 90} Q66 ${yr + 102} 34 ${yr + 90} Q2 ${yr + 104} -30 ${yr + 92} Q-50 ${yr + 100} -66 ${yr + 90} L-72 ${yr + 38} C-104 ${yr + 34} -124 ${yr + 18} -112 ${topo + 8} Z`;
  const fundo = (
    <g>
      <ellipse cx={0} cy={2} rx={156} ry={14} fill="#2a1d30" opacity={0.2} />
      <path d={costas} fill={corCesta} {...st()} />
      <clipPath id={`${id}Co`}><path d={costas} /></clipPath>
      <g clipPath={`url(#${id}Co)`}><path d={trama(yr - 96, 5)} stroke={L} strokeWidth={2.4} opacity={0.45} fill="none" /></g>
      <path d={bordaCostas} stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d={bordaCostas} stroke={MADC} strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={bordaCostas} stroke={L} strokeWidth={2} strokeDasharray="6 10" fill="none" opacity={0.5} />
      <ellipse cx={0} cy={yr + 6} rx={138} ry={34} fill="#6e4630" />
      {/* almofada fofa */}
      <path d={`M-130 ${yr + 8} C-140 ${yr - 50} 140 ${yr - 50} 130 ${yr + 8} C122 ${yr + 34} -122 ${yr + 34} -130 ${yr + 8} Z`} fill={corAlmofada} {...st()} />
      <path d={`M-104 ${yr - 8} Q0 ${yr - 30} 104 ${yr - 8}`} stroke="#fff6e4" strokeWidth={3} strokeDasharray="7 7" fill="none" opacity={0.7} />
      {[-80, -36, 8, 52, 92].map((x, i) => <circle key={i} cx={x} cy={yr + 2 - (i % 2) * 10} r={4.4} fill="#fff6e4" opacity={0.75} />)}
    </g>
  );
  const frente = (
    <g>
      <path d={frenteD} fill={corCesta} {...st()} />
      <clipPath id={`${id}Ce`}><path d={frenteD} /></clipPath>
      <g clipPath={`url(#${id}Ce)`}><path d={trama(yr + 34, 4)} stroke={L} strokeWidth={2.4} opacity={0.45} fill="none" /></g>
      <path d={`M-150 ${yr} C-110 ${yr + 44} 110 ${yr + 44} 150 ${yr}`} stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d={`M-150 ${yr} C-110 ${yr + 44} 110 ${yr + 44} 150 ${yr}`} stroke={MADC} strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={`M-140 ${yr + 3} C-100 ${yr + 41} 100 ${yr + 41} 140 ${yr + 3}`} stroke={L} strokeWidth={2} strokeDasharray="6 10" fill="none" opacity={0.5} />
      {/* cobertorzinho xadrez: deita na almofada e cai por cima da beirada */}
      <path d={cob} fill="#e2b65a" />
      <clipPath id={`${id}Cob`}><path d={cob} /></clipPath>
      <g clipPath={`url(#${id}Cob)`}>
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-140 + i * 32} y={yr - 80} width={12} height={200} fill="#c97b63" opacity={0.55} />)}
        {Array.from({ length: 8 }, (_, i) => <rect key={`h${i}`} x={-140} y={yr - 60 + i * 24} width={280} height={8} fill="#c97b63" opacity={0.45} />)}
        <path d={`M-150 ${yr + 26} C-20 ${yr + 40} 60 ${yr + 38} 150 ${yr + 26} L150 ${yr + 120} L-150 ${yr + 120} Z`} fill="#5a3d3d" opacity={0.14} />
      </g>
      <path d={cob} fill="none" {...st()} />
      <path d={`M-70 ${yr + 39} C-20 ${yr + 46} 60 ${yr + 44} 104 ${yr + 36}`} stroke={L} strokeWidth={2.6} opacity={0.45} fill="none" />
      {/* barra dobrada do cobertorzinho */}
      <path d={`M-112 ${topo + 8} Q0 ${topo - 12} 112 ${topo + 6} L114 ${topo + 22} Q0 ${topo + 6} -112 ${topo + 24} Z`} fill="#f2d48a" {...st(3)} />
      <path d={`M-10 ${yr + 46} q6 18 -2 34 M54 ${yr + 44} q-4 18 4 32`} stroke={L} strokeWidth={2.4} opacity={0.35} fill="none" />
    </g>
  );
  return <g transform={`scale(${s})`}>{parte !== "frente" && fundo}{parte === "tudo" && dentro}{parte !== "fundo" && frente}</g>;
};

/** Tomada de parede (padrão BR) com carregador plugado. Origem = centro do espelho. `fioAte` = ponta do fio (coordenadas locais),
 *  `led` 0..1 acende a luzinha verde do carregador. */
export const Tomada: React.FC<{ carregador?: boolean; fioAte?: Pt; led?: number }> = ({ carregador = true, fioAte = [-160, 90], led = 1 }) => {
  const [fx, fy] = fioAte;
  return (
    <g>
      <rect x={-36} y={-48} width={72} height={96} rx={10} fill="#f6f0e2" {...st()} />
      <circle cx={0} cy={0} r={22} fill="#e6dcc8" {...st(3)} />
      {!carregador && <g fill={L}><circle cx={-8} cy={-3} r={3.6} /><circle cx={8} cy={-3} r={3.6} /><circle cx={0} cy={9} r={3.6} /></g>}
      {carregador && (
        <g>
          <path d={`M0 34 C0 ${34 + Math.max(40, fy * 0.6)} ${fx * 0.6} ${fy + 40} ${fx} ${fy}`} stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d={`M0 34 C0 ${34 + Math.max(40, fy * 0.6)} ${fx * 0.6} ${fy + 40} ${fx} ${fy}`} stroke="#5a5a66" strokeWidth={4.5} fill="none" strokeLinecap="round" />
          <rect x={-22} y={-26} width={44} height={58} rx={8} fill="#fbfaf6" {...st()} />
          <rect x={-8} y={28} width={16} height={12} rx={3} fill="#e6e2d8" {...st(2.6)} />
          <circle cx={0} cy={-12} r={4.4} fill={cor("#6b7a6b", "#6cf08a", led)} stroke={L} strokeWidth={1.8} />
          {led > 0.01 && <circle cx={0} cy={-12} r={14} fill="#6cf08a" opacity={0.3 * led} />}
          <Fio d="M-14 4 L14 4" sw={2} op={0.3} cor={L} />
        </g>
      )}
    </g>
  );
};

/** Coordenadas de TELA da Sala. */
export const SALA = {
  /** centro da base da Caminha (em cima do aparador) */
  caminha: [790, 1050] as Pt,
  /** centro da almofada (onde o celular deita) */
  caminhaDentro: [790, 946] as Pt,
  /** centro da tomada (o fio sai de baixo dela) e a ponta do fio (cai dentro da caminha) */
  tomada: [1000, 975] as Pt, fioAte: [900, 975] as Pt,
  /** vão da porta do quarto */
  porta: { x0: 96, x1: 354, y0: 586, y1: 1255 },
  chao: 1255,
} as const;

/** Sala à noite: sofá, aparador com a Caminha e a Tomada, porta do quarto ao fundo.
 *  `porta` 0..1: 1 = entreaberta com fresta de luz quente; 0 = fechada (a luz some). `luz`: "noite" | "escuro" | "dia".
 *  `naCaminha` é desenhado dentro da caminha (coordenadas de tela; centro da almofada em SALA.caminhaDentro). */
export const Sala: React.FC<{ a?: number; luz?: LuzCena; para?: LuzCena; k?: number; porta?: number; cobertorCaminha?: number; led?: number; naCaminha?: React.ReactNode; naFrente?: React.ReactNode; id?: string }> = ({
  a = 0, luz = "noite", para, k = 0, porta = 1, cobertorCaminha = 0.5, led = 1, naCaminha, naFrente, id = "sa",
}) => {
  const p = pesosDe(luz, para, k);
  const m = tintDe(p);
  const fid = ehNeutro(m) ? null : `${id}T`;
  const po = c01(porta), P = SALA.porta;
  const fresta = 92 * po;
  const xFolha = P.x1 - fresta; // borda direita da folha
  const relH = 11 + 47 / 60, ang = (h: number, per: number) => (h / per) * Math.PI * 2 - Math.PI / 2;
  const tom = SALA.tomada, cam = SALA.caminha;
  return (
    <g>
      <defs>
        {fid && <FiltroCor id={fid} m={m} />}
        <linearGradient id={`${id}qt`} x1={0} y1={P.y0} x2={0} y2={P.y1} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#ffe6a8" /><stop offset={1} stopColor="#f5b860" /></linearGradient>
        <linearGradient id={`${id}fx`} x1={0} y1={P.y1} x2={0} y2={1900} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#ffcf7a" stopOpacity={0.7} /><stop offset={1} stopColor="#ffcf7a" stopOpacity={0} /></linearGradient>
      </defs>
      {/* luz do quarto atrás da porta (fora do filtro) */}
      <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={`url(#${id}qt)`} />
      <Tinto fid={fid}>
        {/* parede: listras em cima, lambri embaixo */}
        <defs>
          <pattern id={`${id}li`} width={64} height={64} patternUnits="userSpaceOnUse"><rect width={64} height={64} fill="#d2c4a2" /><rect width={22} height={64} fill="#dccfae" /><circle cx={43} cy={32} r={2.6} fill="#c4b38e" /></pattern>
        </defs>
        <path d={`M-220 -220 L1300 -220 L1300 1260 L-220 1260 Z M${P.x0} ${P.y0} L${P.x0} ${P.y1} L${P.x1} ${P.y1} L${P.x1} ${P.y0} Z`} fill={`url(#${id}li)`} fillRule="evenodd" />
        <rect x={-220} y={-220} width={1520} height={290} fill="#ddd3c0" />
        <rect x={-220} y={62} width={1520} height={24} fill="#efe4cc" {...st()} />
        <path d={`M-220 900 L${P.x0 - 26} 900 L${P.x0 - 26} 1260 L-220 1260 Z M${P.x1 + 26} 900 L1300 900 L1300 1260 L${P.x1 + 26} 1260 Z`} fill="#a9b8a0" />
        <path d={Array.from({ length: 30 }, (_, i) => { const x = -200 + i * 52; return x > P.x0 - 30 && x < P.x1 + 30 ? "" : `M${x} 912 L${x} 1225`; }).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.35} />
        <path d={`M-220 900 L${P.x0 - 26} 900 M${P.x1 + 26} 900 L1300 900`} stroke={L} strokeWidth={14} strokeLinecap="round" />
        <path d={`M-220 900 L${P.x0 - 26} 900 M${P.x1 + 26} 900 L1300 900`} stroke="#efe4cc" strokeWidth={8} />
        {/* chão */}
        <PisoFrente y0={SALA.chao} corP="#b98c5e" seed={3} />
        <rect x={-220} y={SALA.chao - 30} width={1520} height={30} fill="#efe4cc" {...st()} />
        {/* relógio de parede 23:47 */}
        <g transform="translate(560 520)">
          <circle cx={0} cy={0} r={78} fill={MAD} {...st()} />
          <circle cx={0} cy={0} r={62} fill="#fbf3e0" {...st(3)} />
          {Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return <path key={i} d={`M${f1(Math.cos(t) * 50)} ${f1(Math.sin(t) * 50)} L${f1(Math.cos(t) * (i % 3 ? 55 : 46))} ${f1(Math.sin(t) * (i % 3 ? 55 : 46))}`} stroke={L} strokeWidth={i % 3 ? 2.4 : 4} strokeLinecap="round" />; })}
          <path d={`M0 0 L${f1(Math.cos(ang(relH, 12)) * 30)} ${f1(Math.sin(ang(relH, 12)) * 30)}`} stroke={L} strokeWidth={6} strokeLinecap="round" />
          <path d={`M0 0 L${f1(Math.cos(ang(47, 60)) * 46)} ${f1(Math.sin(ang(47, 60)) * 46)}`} stroke={L} strokeWidth={4} strokeLinecap="round" />
          <path d={`M0 0 L${f1(Math.cos(ang(a % 60, 60)) * 48)} ${f1(Math.sin(ang(a % 60, 60)) * 48)}`} stroke="#c0503a" strokeWidth={2} strokeLinecap="round" />
          <circle cx={0} cy={0} r={6} fill="#c9a55a" stroke={L} strokeWidth={2} />
        </g>
        {/* quadrinhos em cima do aparador */}
        <g transform="translate(680 750)">
          <rect x={-74} y={-58} width={148} height={116} rx={6} fill="#c08a4e" {...st()} />
          <rect x={-58} y={-42} width={116} height={84} fill="#cfe3ea" {...st(2.6)} />
          <path d="M-58 20 Q-20 -6 10 10 Q34 -4 58 8 L58 42 L-58 42 Z" fill="#a9bf86" stroke={L} strokeWidth={2.4} />
          <circle cx={26} cy={-14} r={12} fill="#f6d98a" stroke={L} strokeWidth={2.4} />
        </g>
        <g transform="translate(880 730)">
          <rect x={-52} y={-68} width={104} height={136} rx={6} fill="#efe4cc" {...st()} />
          <rect x={-38} y={-54} width={76} height={108} fill="#f6edd8" {...st(2.6)} />
          <path d="M0 -34 L0 30 M-22 -12 L22 -12" stroke="#c9a55a" strokeWidth={8} strokeLinecap="round" />
          <path d="M0 -34 L0 30 M-22 -12 L22 -12" stroke={L} strokeWidth={2} opacity={0.5} />
        </g>
        {/* porta: guarnição, folha */}
        <path d={`M${P.x0 - 26} ${P.y1} L${P.x0 - 26} ${P.y0 - 26} L${P.x1 + 26} ${P.y0 - 26} L${P.x1 + 26} ${P.y1} L${P.x1} ${P.y1} L${P.x1} ${P.y0} L${P.x0} ${P.y0} L${P.x0} ${P.y1} Z`} fill="#efe4cc" {...st()} />
        {(() => {
          const xr = xFolha, dy = 10 * po;
          const d = `M${P.x0} ${P.y0} L${xr} ${P.y0 + dy} L${xr} ${P.y1 - dy * 0.4} L${P.x0} ${P.y1} Z`;
          const wf = xr - P.x0;
          return (
            <g>
              <path d={d} fill="#a8714a" {...st()} />
              <rect x={P.x0 + wf * 0.14} y={P.y0 + 50} width={wf * 0.72} height={230} rx={6} fill="none" stroke={L} strokeWidth={3} opacity={0.7} />
              <rect x={P.x0 + wf * 0.14} y={P.y0 + 330} width={wf * 0.72} height={280} rx={6} fill="none" stroke={L} strokeWidth={3} opacity={0.7} />
              <rect x={P.x0 + wf * 0.14 + 8} y={P.y0 + 58} width={wf * 0.72 - 16} height={214} rx={4} fill="#b98557" opacity={0.6} />
              <rect x={P.x0 + wf * 0.14 + 8} y={P.y0 + 338} width={wf * 0.72 - 16} height={264} rx={4} fill="#b98557" opacity={0.6} />
              <circle cx={xr - 26} cy={(P.y0 + P.y1) / 2 + 20} r={10} fill="#d9b25a" {...st(2.6)} />
            </g>
          );
        })()}
        {/* tapete redondo */}
        <ellipse cx={640} cy={1560} rx={470} ry={150} fill="#c97b63" {...st()} />
        <ellipse cx={640} cy={1560} rx={400} ry={118} fill="#f2e3c2" {...st(3)} />
        <ellipse cx={640} cy={1560} rx={300} ry={80} fill="none" stroke="#7d9c9a" strokeWidth={10} />
        <ellipse cx={640} cy={1560} rx={150} ry={36} fill="#c97b63" opacity={0.7} />
        {/* aparador */}
        <g>
          <path d="M600 1200 L606 1258 L626 1258 L630 1200 Z M1010 1200 L1004 1258 L984 1258 L980 1200 Z" fill={MAD2} {...st(3)} />
          <rect x={584} y={1062} width={442} height={146} rx={8} fill={MAD} {...st()} />
          {[0, 1, 2].map((i) => <g key={i}><rect x={598 + i * 140} y={1076} width={132} height={118} rx={6} fill={MAD3} {...st(3)} /><circle cx={664 + i * 140} cy={1104} r={7} fill="#d9b25a" stroke={L} strokeWidth={2} /></g>)}
          <Fio d="M612 1150 q40 -6 80 0 M760 1170 q40 6 80 0 M900 1140 q40 -4 80 0" sw={2} op={0.3} cor={L} />
          <rect x={570} y={1044} width={470} height={22} rx={7} fill={MAD3} {...st()} />
          {/* vaso com planta à esquerda */}
          <g transform="translate(626 1044)">
            {[-30, -12, 6, 24, 38].map((dx, i) => <path key={i} d={`M0 -40 Q${dx * 0.6} ${-90 - (i % 2) * 30} ${dx * 1.4} ${-140 - (i % 3) * 22}`} stroke="#5f7a45" strokeWidth={3} fill="none" />)}
            {[-30, -12, 6, 24, 38].map((dx, i) => <ellipse key={`f${i}`} cx={dx * 1.4} cy={-140 - (i % 3) * 22} rx={16} ry={30} fill={i % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2.6} transform={`rotate(${dx} ${dx * 1.4} ${-140 - (i % 3) * 22})`} />)}
            <path d="M-26 0 L-30 -44 L30 -44 L26 0 Z" fill="#e6dcc8" {...st()} />
            <path d="M-28 -30 L28 -30" stroke="#7d9c9a" strokeWidth={5} />
          </g>
        </g>
        {/* caminha (fundo: borda de trás e almofada) */}
        <g transform={`translate(${cam[0]} ${cam[1]})`}><Caminha cobertor={cobertorCaminha} parte="fundo" id={`${id}cm`} /></g>
      </Tinto>
      {/* luz quente da porta no chão (por trás do sofá) */}
      {po > 0.01 && (
        <g style={{ mixBlendMode: "screen" }}>
          <path d={`M${xFolha} ${P.y1} L${P.x1} ${P.y1} L${P.x1 + 300 * po + 160} 1960 L${xFolha + 20} 1960 Z`} fill={`url(#${id}fx)`} opacity={po} filter="url(#bri2)" />
          <Brilho id={`${id}pl`} x={(xFolha + P.x1) / 2} y={(P.y0 + P.y1) / 2} r={300} ry={420} corB="#ffc766" op={0.35 * po} />
        </g>
      )}
      {/* o que dorme na caminha (fora do filtro), depois cobertorzinho e frente da cesta por cima */}
      {naCaminha}
      <Tinto fid={fid}>
        <g transform={`translate(${cam[0]} ${cam[1]})`}><Caminha cobertor={cobertorCaminha} parte="frente" id={`${id}cm`} /></g>
        <g transform={`translate(${tom[0]} ${tom[1]})`}><Tomada fioAte={[SALA.fioAte[0] - tom[0], SALA.fioAte[1] - tom[1]]} led={0} /></g>
      </Tinto>
      {led > 0.01 && <g style={{ mixBlendMode: "screen" }}><circle cx={tom[0]} cy={tom[1] - 12} r={5} fill="#6cf08a" opacity={led} /><Brilho id={`${id}led`} x={tom[0]} y={tom[1] - 12} r={40} corB="#6cf08a" op={0.6 * led} /></g>}
      {/* sofá em primeiro plano (esquerda) */}
      <Tinto fid={fid}>
        <ellipse cx={150} cy={1790} rx={390} ry={30} fill="#2a1d30" opacity={0.22} />
        <path d="M-220 1340 Q-220 1296 -176 1296 L376 1296 Q420 1296 420 1340 L420 1560 L-220 1560 Z" fill="#6f8f8c" {...st()} />
        {[[-200, 96], [106, 400]].map(([x0, x1]) => <path key={x0} d={`M${x0} 1334 Q${x0} 1316 ${x0 + 18} 1316 L${x1 - 18} 1316 Q${x1} 1316 ${x1} 1334 L${x1 - 4} 1536 L${x0 + 4} 1536 Z`} fill="#85a5a2" {...st(3)} />)}
        <Fio d="M-120 1360 q40 30 10 80 M200 1350 q30 40 0 90" sw={2.4} op={0.3} cor={L} />
        <path d="M-226 1524 L414 1524 Q424 1560 414 1604 L-226 1604 Z" fill="#85a5a2" {...st()} />
        <path d="M100 1528 L100 1602" stroke={L} strokeWidth={3} />
        <rect x={-226} y={1602} width={650} height={112} fill="#6f8f8c" {...st()} />
        <path d="M-226 1640 L424 1640" stroke={L} strokeWidth={2.4} opacity={0.35} />
        <path d="M-180 1712 L-172 1764 L-144 1764 L-140 1712 Z M330 1712 L334 1764 L362 1764 L366 1712 Z" fill={MAD2} {...st(3)} />
        {/* braço */}
        <path d="M368 1450 C368 1410 398 1398 440 1398 C484 1398 510 1414 510 1452 L510 1736 L368 1736 Z" fill="#7d9c9a" {...st()} />
        <path d="M370 1478 C404 1462 470 1462 508 1478" stroke={L} strokeWidth={3} fill="none" opacity={0.5} />
        <path d="M474 1736 L478 1786 L504 1786 L508 1736 Z" fill={MAD2} {...st(3)} />
        {/* almofadinhas */}
        <g transform="rotate(7 -2 1470)">
          <path d="M-72 1414 Q-2 1398 68 1414 Q78 1470 68 1528 Q-2 1542 -72 1528 Q-82 1470 -72 1414 Z" fill="#c97b63" {...st()} />
          <path d="M-56 1470 L52 1470" stroke="#fff6e4" strokeWidth={3} strokeDasharray="7 6" opacity={0.7} />
        </g>
        <g transform="rotate(-9 300 1466)">
          <path d="M236 1404 Q300 1390 364 1404 Q374 1466 364 1526 Q300 1540 236 1526 Q226 1466 236 1404 Z" fill="#e2b65a" {...st()} />
          <path d={coracao(300, 1466, 20)} fill="#c97b63" stroke={L} strokeWidth={2.4} />
        </g>
        {/* manta dobrada no encosto, caindo no assento */}
        <path d="M110 1290 C140 1284 200 1284 226 1292 L232 1420 C236 1470 230 1520 236 1606 C200 1616 144 1614 112 1604 C116 1520 108 1470 112 1420 Z" fill="#f2e0bd" {...st()} />
        <path d="M112 1330 L228 1334 M112 1470 L232 1472 M114 1560 L234 1562" stroke="#c97b63" strokeWidth={6} opacity={0.6} />
        <path d="M112 1420 C150 1430 200 1430 232 1420" stroke={L} strokeWidth={2.6} fill="none" opacity={0.45} />
        <path d={Array.from({ length: 7 }, (_, i) => `M${116 + i * 19} 1606 l-2 16`).join(" ")} stroke="#e6d6b6" strokeWidth={5} strokeLinecap="round" />
      </Tinto>
      {naFrente}
    </g>
  );
};

// ================================================================== CASAMENTO

/** Coordenadas de tela do Casamento: chão onde pisam os personagens, vão livre do arco. */
export const CASAMENTO = { chao: 1360, arco: { x0: 300, x1: 780, topo: 440 }, centro: 540 } as const;

/** Fundo claro e quente para "os dois se tornarão uma só carne": céu de dia, arco de flores, jardim. Centro livre para o casal e Jesus. */
export const Casamento: React.FC<{ a?: number; naFrente?: React.ReactNode; id?: string }> = ({ a = 0, naFrente, id = "ca" }) => {
  const R = 262, cx = 540, cy = 700;
  // pontos ao longo do arco (topo em semicírculo + começo das colunas), com o ângulo da tangente
  const guir: { x: number; y: number; t: number }[] = [];
  for (let i = 0; i <= 36; i++) { const an = Math.PI + (i / 36) * Math.PI; guir.push({ x: cx + Math.cos(an) * R, y: cy + Math.sin(an) * R, t: an + Math.PI / 2 }); }
  for (let i = 1; i <= 11; i++) [-1, 1].forEach((l) => guir.push({ x: cx + l * R, y: cy + i * 26, t: Math.PI / 2 }));
  const CF = ["#e58a7a", "#fbf1d6", "#f0c768", "#f2b7a6"];
  const rosa = (x: number, y: number, c: string, r: number, k: number) => (
    <g key={k} transform={`translate(${f1(x)} ${f1(y)})`}>
      <circle cx={0} cy={0} r={r} fill={c} stroke={L} strokeWidth={3} />
      <path d={`M${-r * 0.5} ${-r * 0.1} q${r * 0.5} ${-r * 0.6} ${r} 0 q${-r * 0.2} ${r * 0.5} ${-r * 0.6} ${r * 0.4}`} stroke={L} strokeWidth={2.2} fill="none" opacity={0.55} />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={`${id}c`} x1={0} y1={-200} x2={0} y2={1340} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#9fcbe0" /><stop offset={0.55} stopColor="#d3e6e0" /><stop offset={1} stopColor="#f8eed2" /></linearGradient>
      </defs>
      <rect x={-220} y={-220} width={1520} height={1600} fill={`url(#${id}c)`} />
      <ellipse cx={360} cy={360} rx={480} ry={140} fill="#fff" opacity={0.3} filter="url(#nev2)" />
      <Brilho id={`${id}g`} x={540} y={760} r={620} corB="#fff3c8" op={0.75} />
      <g filter="url(#t2)">
        <Nuvem2 x={200 + 10 * Math.sin(a * 0.2)} y={420} s={1.15} />
        <Nuvem2 x={900 - 8 * Math.sin(a * 0.2)} y={330} s={0.85} espelha />
        <Passaros2 pts={[[760, 520, 0.9], [810, 500, 0.7], [700, 560, 0.6]]} />
        <Morro2 longe d="M-220 1130 C80 1070 300 1120 520 1090 C740 1060 960 1110 1300 1080 L1300 1500 L-220 1500 Z" cor="#cbd9b2" />
        <Cipreste2 x={120} y={1110} s={0.6} longe /><Cipreste2 x={160} y={1114} s={0.45} longe /><Cipreste2 x={960} y={1100} s={0.55} longe />
        {/* sebes floridas do meio */}
        <Massa cs={Array.from({ length: 16 }, (_, i) => [-200 + i * 100, 1250 + (hs(i, 3) - 0.5) * 20, 62 + hs(i, 4) * 16] as [number, number, number])} fill="#9dbb7c" />
        {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-190 + i * 70 + hs(i, 8) * 30} cy={1215 + hs(i, 9) * 50} r={8} fill={["#f2b7a6", "#fbf1d6", "#f0c768"][i % 3]} stroke={L} strokeWidth={2.2} />)}
        {/* gramado + passarela */}
        <Morro2 id={`${id}m3`} d="M-220 1300 C200 1286 800 1292 1300 1300 L1300 2140 L-220 2140 Z" cor="#b9d08f">
          <Caminho2 d="M440 1300 L640 1300 L900 2140 L180 2140 Z" cor="#f3e5c0" />
        </Morro2>
        <path d="M440 1300 L180 2140 M640 1300 L900 2140" stroke={L} strokeWidth={3} opacity={0.4} />
        {Array.from({ length: 26 }, (_, i) => { const t = hs(i, 1), y = mix(1330, 2080, t), hw2 = mix(100, 360, t), x = 540 + (hs(i, 2) - 0.5) * 2 * hw2 * 0.9; return <ellipse key={i} cx={x} cy={y} rx={6 + t * 6} ry={4 + t * 3} fill={i % 2 ? "#f2b7a6" : "#fffaf0"} stroke={L} strokeWidth={1.6} transform={`rotate(${hs(i, 3) * 180} ${x} ${y})`} />; })}
        {/* arco de flores: arco de madeira branca com guirlanda de folhas, rosas e ramos pendurados */}
        <path d={`M${cx - R} 1360 L${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} L${cx + R} 1360`} stroke={L} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d={`M${cx - R} 1360 L${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} L${cx + R} 1360`} stroke="#f6edd8" strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d={`M${cx - R - 4} 1000 L${cx - R - 4} 1350 M${cx + R - 4} 1000 L${cx + R - 4} 1350`} stroke={L} strokeWidth={2.4} opacity={0.3} />
        {/* ramos pendurados */}
        {[200, 232, 300, 330].map((deg, i) => {
          const an = (deg * Math.PI) / 180, x = cx + Math.cos(an) * R, y = cy + Math.sin(an) * R, comp = 70 + (i % 2) * 50, bal = 6 * Math.sin(a * 1.2 + i);
          return (
            <g key={i}>
              <path d={`M${f1(x)} ${f1(y)} q${f1(bal + 6)} ${comp * 0.5} ${f1(bal)} ${comp}`} stroke="#6f8a4c" strokeWidth={3} fill="none" />
              {[0.35, 0.65, 0.95].map((t, j) => <ellipse key={j} cx={x + bal * t + (j % 2 ? 7 : -7)} cy={y + comp * t} rx={9} ry={5} fill={j % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2} transform={`rotate(${j % 2 ? 40 : -40} ${x + bal * t + (j % 2 ? 7 : -7)} ${y + comp * t})`} />)}
            </g>
          );
        })}
        {guir.flatMap((p, i) => [-1, 1].map((l) => {
          const off = 14 + hs(i, l + 2) * 6, nx = Math.cos(p.t + Math.PI / 2) * off * l, ny = Math.sin(p.t + Math.PI / 2) * off * l;
          const ang = (p.t * 180) / Math.PI + l * (30 + hs(i, l) * 30);
          return <ellipse key={`${i}${l}`} cx={p.x + nx} cy={p.y + ny} rx={18} ry={9} fill={(i + (l > 0 ? 1 : 0)) % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2.4} transform={`rotate(${f1(ang)} ${f1(p.x + nx)} ${f1(p.y + ny)})`} />;
        }))}
        {guir.filter((_, i) => i % 3 === 1).map((p, i) => (
          <g key={`fl${i}`}>
            {rosa(p.x + (hs(i, 4) - 0.5) * 10, p.y + (hs(i, 5) - 0.5) * 10, CF[i % 4], 15 + hs(i, 6) * 7, i)}
            <circle cx={p.x + 18 * Math.cos(p.t)} cy={p.y + 18 * Math.sin(p.t)} r={6} fill={CF[(i + 2) % 4]} stroke={L} strokeWidth={2} />
          </g>
        ))}
        {/* fitas no topo */}
        <g transform={`translate(${cx} ${cy - R - 8})`}>
          <path d={`M0 0 C-16 50 -40 80 -30 ${130 + 6 * Math.sin(a * 1.4)} M0 0 C14 50 36 90 28 ${140 + 6 * Math.sin(a * 1.4 + 1)}`} stroke="#f2b7a6" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M0 0 C-30 -26 -56 -6 -40 12 C-28 22 -10 10 0 0 C10 10 28 22 40 12 C56 -6 30 -26 0 0 Z" fill="#f2b7a6" {...st(3)} />
          <circle cx={0} cy={0} r={8} fill="#e58a7a" {...st(2.6)} />
        </g>
        {/* vasos de flores na base do arco */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${cx + l * (R + 70)} 1380)`}>
            <Massa cs={[[0, -70, 46], [-34, -50, 34], [34, -50, 34], [0, -110, 30]]} fill="#9dbb7c" />
            {[[-20, -90], [18, -100], [-34, -54], [30, -60], [0, -126], [4, -70]].map(([x, y], i) => rosa(x, y, ["#e58a7a", "#fbf1d6", "#f0c768"][i % 3], 12, i))}
            <path d="M-46 0 L-38 -40 L38 -40 L46 0 Z" fill="#e6dcc8" {...st()} />
            <path d="M-42 -26 L42 -26" stroke="#c97b63" strokeWidth={5} />
          </g>
        ))}
        {/* cadeiras dos convidados (de costas), com laço */}
        {[[70, 1800, 1], [230, 1800, 1], [850, 1800, 1], [1010, 1800, 1]].map(([x, y, sc], i) => (
          <g key={`cd${i}`} transform={`translate(${x} ${y}) scale(${sc})`}>
            <path d="M-50 0 L-46 -150 M50 0 L46 -150" stroke={L} strokeWidth={14} strokeLinecap="round" />
            <path d="M-50 0 L-46 -150 M50 0 L46 -150" stroke="#fbf6ea" strokeWidth={7} strokeLinecap="round" />
            <rect x={-54} y={-176} width={108} height={36} rx={14} fill="#fbf6ea" {...st()} />
            <path d="M-26 -140 L-26 -60 M0 -140 L0 -60 M26 -140 L26 -60" stroke={L} strokeWidth={10} strokeLinecap="round" />
            <path d="M-26 -140 L-26 -60 M0 -140 L0 -60 M26 -140 L26 -60" stroke="#fbf6ea" strokeWidth={4} strokeLinecap="round" />
            <rect x={-60} y={-66} width={120} height={22} rx={8} fill="#fbf6ea" {...st()} />
            <path d="M0 -158 C-24 -178 -44 -164 -32 -150 C-24 -142 -10 -150 0 -158 C10 -150 24 -142 32 -150 C44 -164 24 -178 0 -158 Z" fill="#f2b7a6" {...st(2.6)} />
            <path d="M-4 -156 L-16 -110 M4 -156 L14 -112" stroke="#f2b7a6" strokeWidth={6} strokeLinecap="round" />
          </g>
        ))}
        <Tufos pts={[[60, 1500, 1.2], [160, 1620], [960, 1520, 1.2], [1020, 1680], [90, 1820, 1.4], [1000, 1840, 1.4]]} />
        <Flores2 pts={[[40, 1560, 1.3], [110, 1600], [200, 1720, 1.2], [880, 1580, 1.2], [960, 1640], [1040, 1760, 1.3], [80, 1900, 1.4], [990, 1920, 1.4]]} />
      </g>
      {/* pétalas caindo */}
      <g>
        {Array.from({ length: 14 }, (_, i) => {
          const per = 6 + hs(i, 1) * 4, u = ((a + hs(i, 2) * per) % per) / per;
          const x = 80 + hs(i, 3) * 920 + Math.sin(u * 8 + i) * 40, y = mix(200, 1700, u);
          return <ellipse key={i} cx={x} cy={y} rx={9} ry={5} fill={i % 2 ? "#f2b7a6" : "#fffaf0"} stroke={L} strokeWidth={1.6} opacity={u < 0.1 ? u * 10 : u > 0.9 ? (1 - u) * 10 : 1} transform={`rotate(${f1(u * 720 + i * 30)} ${f1(x)} ${f1(y)})`} />;
        })}
      </g>
      {naFrente}
    </g>
  );
};

// ================================================================== CÉU DOURADO (cartões / CTA)

/** Fundo claro de papel quente com raios dourados girando devagar (`a` em s). Centro dos raios em (cx, cy). */
export const CeuDourado: React.FC<{ a?: number; cx?: number; cy?: number; forca?: number; brilhos?: boolean; nuvens?: boolean; naFrente?: React.ReactNode; id?: string }> = ({ a = 0, cx = 540, cy = 900, forca = 1, brilhos = true, nuvens = true, naFrente, id = "cd" }) => {
  const n = 18, R = 2600, rot = a * 5;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}f`} x1={0} y1={-200} x2={0} y2={2120} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#fbeed0" /><stop offset={0.5} stopColor="#f8e2b0" /><stop offset={1} stopColor="#f1cf8e" /></linearGradient>
      </defs>
      <rect x={-220} y={-220} width={1520} height={2360} fill={`url(#${id}f)`} />
      <g transform={`rotate(${f1(rot)} ${cx} ${cy})`} opacity={0.5 * forca}>
        {Array.from({ length: n }, (_, i) => {
          const t0 = (i / n) * Math.PI * 2, t1 = t0 + (Math.PI / n) * 0.9;
          return <path key={i} d={`M${cx} ${cy} L${f1(cx + Math.cos(t0) * R)} ${f1(cy + Math.sin(t0) * R)} L${f1(cx + Math.cos(t1) * R)} ${f1(cy + Math.sin(t1) * R)} Z`} fill="#f6c860" opacity={0.55} />;
        })}
      </g>
      <Brilho id={`${id}g`} x={cx} y={cy} r={620} corB="#fff6d8" op={0.9 * forca} />
      <Brilho id={`${id}g2`} x={cx} y={cy} r={260} corB="#ffffff" op={0.7 * forca} />
      {nuvens && (
        <g filter="url(#t2)">
          <Nuvem2 x={150 + 8 * Math.sin(a * 0.3)} y={1730} s={1.9} cor="#fff8e6" linha="#c9a06a" sw={3.4} />
          <Nuvem2 x={930 - 8 * Math.sin(a * 0.3)} y={1810} s={1.6} cor="#fff8e6" linha="#c9a06a" sw={3.4} espelha />
          <Nuvem2 x={900 + 6 * Math.sin(a * 0.25)} y={360} s={0.9} cor="#fff8e6" linha="#c9a06a" sw={3} op={0.85} />
          <Nuvem2 x={170 - 6 * Math.sin(a * 0.25)} y={470} s={0.7} cor="#fff8e6" linha="#c9a06a" sw={3} op={0.8} espelha />
        </g>
      )}
      {brilhos && (
        <g>
          {Array.from({ length: 16 }, (_, i) => {
            const x = 60 + hs(i, 1) * 960, y = 200 + hs(i, 2) * 1500, s = 8 + hs(i, 3) * 14, tw = c01(0.4 + 0.6 * Math.sin(a * (1.4 + hs(i, 4)) + i * 2.1));
            return <path key={i} d={estrela(x, y, s)} fill={DOURADO} stroke={L} strokeWidth={2} opacity={tw * forca} />;
          })}
        </g>
      )}
      {naFrente}
    </g>
  );
};
