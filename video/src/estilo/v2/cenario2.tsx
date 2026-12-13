// Cenário v2 — no mesmo traço do mascote: linha marrom uniforme, cor chapada, céu em degradê suave.
// Profundidade por camadas: longe = linha fina e cor lavada; perto = linha cheia e cor viva.
import React from "react";
import { rng } from "../pecas";
import { Fio, Forma } from "./base";
import { M } from "./ovelha2";

const L = M.linha;
const SW = 4;
const LONGE = "#8a6c58";
type Circ = [number, number, number];
type P3 = [number, number, number?];
const f1 = (n: number) => n.toFixed(1);

/** União de círculos com contorno (copa, moita, nuvem). `children` recortados dentro. */
export const Massa: React.FC<{ id?: string; cs: Circ[]; fill: string; sw?: number; linha?: string; children?: React.ReactNode }> = ({ id, cs, fill, sw = SW, linha = L, children }) => {
  const circ = cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />);
  return (
    <g>
      <g fill={linha} stroke={linha} strokeWidth={sw * 2}>{circ}</g>
      <g fill={fill}>{circ}</g>
      {children && id && (<><clipPath id={id}>{circ}</clipPath><g clipPath={`url(#${id})`}>{children}</g></>)}
    </g>
  );
};

export type TipoCeu = "dia" | "aurora" | "tarde" | "noite" | "tempestade" | "gloria";
const CEU: Record<TipoCeu, [string, string, string]> = {
  dia: ["#9fcbe0", "#d3e6e0", "#f8eed2"],
  aurora: ["#bcd3e2", "#f6d9c4", "#fcebc8"],
  tarde: ["#8ea6c4", "#f1c4a0", "#f9dda4"],
  noite: ["#1b2445", "#2c3966", "#515d8c"],
  tempestade: ["#4a4f66", "#7b7887", "#b3a79e"],
  gloria: ["#f6d27a", "#fbe7ae", "#fff6dc"],
};
/** Céu em degradê suave + duas manchas de aguada (sem grão). */
export const Ceu2: React.FC<{ tipo?: TipoCeu; id?: string }> = ({ tipo = "dia", id = "ceu2" }) => {
  const [a, b, c] = CEU[tipo];
  return (
    <g>
      <defs><linearGradient id={`${id}${tipo}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.55" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id}${tipo})`} />
      <ellipse cx={520} cy={300} rx={520} ry={150} fill="#fff" opacity={tipo === "noite" || tipo === "tempestade" ? 0.06 : 0.3} filter="url(#nev2)" />
      <ellipse cx={1500} cy={520} rx={480} ry={130} fill="#fff" opacity={tipo === "noite" || tipo === "tempestade" ? 0.05 : 0.26} filter="url(#nev2)" />
    </g>
  );
};

/** Sol: disco creme com contorno, raios curtos arredondados e um halo suave. */
export const Sol2: React.FC<{ x: number; y: number; r?: number; n?: number; halo?: number; cor?: string }> = ({ x, y, r = 80, n = 14, halo = 1, cor = "#fbe2a0" }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.4} fill="#fff3c8" opacity={0.5 * halo} filter="url(#nev2)" />
    <g stroke={L} strokeWidth={SW + 1} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, r0 = r + 20, r1 = r + (i % 2 ? 42 : 60); return <path key={i} d={`M${f1(x + Math.cos(a) * r0)} ${f1(y + Math.sin(a) * r0)} L${f1(x + Math.cos(a) * r1)} ${f1(y + Math.sin(a) * r1)}`} />; })}
    </g>
    <circle cx={x} cy={y} r={r} fill={cor} stroke={L} strokeWidth={SW + 1} />
    <path d={`M${x - r * 0.55} ${y - r * 0.3} q${r * 0.25} ${-r * 0.4} ${r * 0.7} ${-r * 0.42}`} stroke="#fff8e0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);

export const Lua2: React.FC<{ x: number; y: number; r?: number; cor?: string }> = ({ x, y, r = 70, cor = "#fdf3cf" }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.2} fill="#dfe6ff" opacity={0.28} filter="url(#nev2)" />
    <path d={`M${x + r * 0.2} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.9} ${y + r * 0.45} A${r * 0.78} ${r * 0.78} 0 1 1 ${x + r * 0.2} ${y - r} Z`} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
  </g>
);

/** Céu estrelado: `n` estrelas espalhadas (as maiores têm 4 pontas). */
export const Estrelas2: React.FC<{ n?: number; seed?: number; y1?: number; cor?: string }> = ({ n = 70, seed = 3, y1 = 620, cor = "#fdf3cf" }) => {
  const q = rng(seed);
  return (
    <g fill={cor}>
      {Array.from({ length: n }, (_, i) => {
        const x = q() * 1920, y = q() * y1, s = 2 + q() * 9;
        return s > 8 ? <path key={i} d={`M${f1(x)} ${f1(y - s * 1.6)} q${f1(s * 0.2)} ${f1(s * 1.3)} ${f1(s * 1.6)} ${f1(s * 1.6)} q${f1(-s * 1.4)} ${f1(s * 0.3)} ${f1(-s * 1.6)} ${f1(s * 1.6)} q${f1(-s * 0.2)} ${f1(-s * 1.3)} ${f1(-s * 1.6)} ${f1(-s * 1.6)} q${f1(s * 1.4)} ${f1(-s * 0.3)} ${f1(s * 1.6)} ${f1(-s * 1.6)} z`} opacity={0.95} />
          : <circle key={i} cx={x} cy={y} r={s * 0.36} opacity={0.5 + q() * 0.5} />;
      })}
    </g>
  );
};

/** Nuvem desenhada à mão (uma forma só). Centro em (x,y). */
export const Nuvem2: React.FC<{ x: number; y: number; s?: number; cor?: string; linha?: string; sw?: number; op?: number; espelha?: boolean }> = ({ x, y, s = 1, cor = "#fffaf0", linha = L, sw = SW, op = 1, espelha }) => (
  <g transform={`translate(${x} ${y}) scale(${espelha ? -s : s} ${s})`} opacity={op}>
    <path d="M-96 22 C-122 22 -126 -12 -100 -18 C-104 -50 -60 -66 -40 -42 C-28 -80 36 -82 48 -40 C72 -58 108 -38 98 -8 C122 -4 120 22 96 22 Z" fill={cor} stroke={linha} strokeWidth={sw / s} strokeLinejoin="round" />
    <path d="M-62 -6 q14 -12 30 -4 M14 -18 q16 -12 34 0" stroke={linha} strokeWidth={(sw * 0.7) / s} fill="none" strokeLinecap="round" opacity={0.45} />
  </g>
);

/** Morro/chão: forma chapada com contorno. `longe` = linha fina e lavada. */
export const Morro2: React.FC<{ id?: string; d: string; cor: string; longe?: boolean; children?: React.ReactNode }> = ({ id, d, cor, longe, children }) => (
  <Forma id={id} d={d} fill={cor} linha={longe ? LONGE : L} sw={longe ? 2.6 : SW} peso={0} pig={false}>{children}</Forma>
);

/** Tufos de capim. */
export const Tufos: React.FC<{ pts: P3[]; cor?: string; sw?: number; op?: number }> = ({ pts, cor = L, sw = 3, op = 0.8 }) => (
  <path d={pts.map(([x, y, s = 1]) => `M${x - 8 * s} ${y} q${2 * s} ${-12 * s} ${-4 * s} ${-20 * s} M${x} ${y} q${-1 * s} ${-16 * s} ${2 * s} ${-27 * s} M${x + 8 * s} ${y} q${1 * s} ${-12 * s} ${8 * s} ${-20 * s}`).join(" ")} stroke={cor} strokeWidth={sw} strokeLinecap="round" fill="none" opacity={op} />
);

/** Florzinhas de campo. */
export const Flores2: React.FC<{ pts: P3[]; cor?: string }> = ({ pts, cor = "#d8604a" }) => (
  <g>
    {pts.map(([x, y, s = 1], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M0 0 q-2 -12 1 -22" stroke="#5f7a45" strokeWidth={3} fill="none" strokeLinecap="round" />
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={1} cy={-31} rx={4.6} ry={7} fill={i % 3 === 2 ? "#f0c768" : cor} stroke={L} strokeWidth={2} transform={`rotate(${a} 1 -24)`} />)}
        <circle cx={1} cy={-24} r={3.4} fill="#fbe2a0" stroke={L} strokeWidth={1.6} />
      </g>
    ))}
  </g>
);

export const Pedra2: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#cdbfa6" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 0 C-38 -20 -16 -30 2 -26 C24 -30 38 -14 34 0 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-16 -14 q10 -6 20 -2" stroke={L} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Oliveira / árvore de copa redonda. Base em (x,y). */
export const Arvore2: React.FC<{ id?: string; x: number; y: number; s?: number; seed?: number; cor?: string; tronco?: string; longe?: boolean }> = ({ x, y, s = 1, seed = 3, cor = "#9dbb7c", tronco = "#a37450", longe }) => {
  const q = rng(seed), ln = longe ? LONGE : L, sw = longe ? 3 : SW;
  const cs: Circ[] = [[0, -190, 70]];
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + q() * 0.4, d = 64 + q() * 26; cs.push([Math.cos(a) * d * 1.3, -190 + Math.sin(a) * d * 0.7, 42 + q() * 20]); }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-24 2 C-16 -34 -26 -70 -12 -104 L-40 -134 L-28 -146 L-2 -122 L4 -160 L20 -158 L18 -118 L44 -140 L54 -128 L26 -98 C34 -64 22 -32 30 2 Z" fill={tronco} stroke={ln} strokeWidth={sw} strokeLinejoin="round" />
      <Massa cs={cs} fill={cor} sw={sw} linha={ln} />
      <path d="M-70 -200 q14 -14 30 -4 M-10 -230 q16 -14 34 -2 M40 -180 q14 -12 30 -2 M-40 -150 q14 -10 28 0 M60 -224 q10 -8 22 0" stroke={ln} strokeWidth={sw * 0.7} fill="none" strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

export const Cipreste2: React.FC<{ x: number; y: number; s?: number; cor?: string; longe?: boolean }> = ({ x, y, s = 1, cor = "#7f9c6c", longe }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -160 C18 -116 24 -62 18 -12 C10 -2 -10 -2 -18 -12 C-24 -62 -18 -116 0 -160 Z" fill={cor} stroke={longe ? LONGE : L} strokeWidth={longe ? 3 : SW} strokeLinejoin="round" />
    <path d="M-6 -100 q5 8 0 18 M5 -64 q5 8 0 18" stroke={longe ? LONGE : L} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);

export const Palmeira2: React.FC<{ x: number; y: number; s?: number; espelha?: boolean }> = ({ x, y, s = 1, espelha }) => (
  <g transform={`translate(${x} ${y}) scale(${espelha ? -s : s} ${s})`}>
    <path d="M-16 2 C-8 -90 2 -190 34 -290 L56 -284 C30 -188 22 -90 20 2 Z" fill="#b98557" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-8 -50 l26 -4 M-2 -110 l26 -5 M8 -170 l26 -6 M20 -230 l26 -7" stroke={L} strokeWidth={2.6} strokeLinecap="round" opacity={0.5} />
    {[[-150, -8], [-108, -34], [-62, -44], [-18, -40], [24, -22], [58, 6]].map(([a, k], i) => (
      <path key={i} d="M0 0 C40 -34 110 -34 160 6 C108 -6 50 -2 0 0 Z" fill={i % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform={`translate(44 -290) rotate(${a}) translate(0 ${k * 0})`} />
    ))}
    <circle cx={40} cy={-280} r={11} fill="#8a5631" stroke={L} strokeWidth={3} /><circle cx={56} cy={-272} r={10} fill="#8a5631" stroke={L} strokeWidth={3} />
  </g>
);

/** Casa de teto reto. Base (canto inferior esquerdo) em (x,y). */
export const Casa2: React.FC<{ x: number; y: number; w?: number; h?: number; cor?: string; porta?: boolean; longe?: boolean }> = ({ x, y, w = 110, h = 90, cor = "#f1e0b8", porta = true, longe }) => {
  const ln = longe ? LONGE : L, sw = longe ? 2.6 : SW;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0 L0 ${-h} L${w} ${-h} L${w} 0 Z`} fill={cor} stroke={ln} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M-6 ${-h} L${w + 6} ${-h}`} stroke={ln} strokeWidth={sw + 2} strokeLinecap="round" />
      {porta && <path d={`M${w * 0.34} 0 v${-h * 0.4} q${w * 0.11} ${-h * 0.14} ${w * 0.22} 0 v${h * 0.4} z`} fill="#8a5631" stroke={ln} strokeWidth={sw * 0.8} strokeLinejoin="round" />}
      <rect x={w * 0.68} y={-h * 0.72} width={w * 0.16} height={h * 0.2} rx={3} fill="#6b4a36" stroke={ln} strokeWidth={sw * 0.7} />
      {!porta && <rect x={w * 0.2} y={-h * 0.72} width={w * 0.16} height={h * 0.2} rx={3} fill="#6b4a36" stroke={ln} strokeWidth={sw * 0.7} />}
    </g>
  );
};

/** Vilarejo ao longe. Centro da base em (x,y). */
export const Vila2: React.FC<{ x: number; y: number; s?: number; longe?: boolean }> = ({ x, y, s = 1, longe = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Casa2 x={-150} y={-52} w={76} h={60} cor="#ead8b0" porta={false} longe={longe} />
    <Casa2 x={10} y={-50} w={70} h={64} cor="#ead8b0" porta={false} longe={longe} />
    <Casa2 x={-210} y={0} w={96} h={70} longe={longe} />
    <Casa2 x={-112} y={0} w={84} h={98} cor="#f6e8c6" longe={longe} />
    <Casa2 x={-26} y={0} w={110} h={66} longe={longe} />
    <Casa2 x={86} y={0} w={78} h={104} cor="#f6e8c6" longe={longe} />
    <Casa2 x={166} y={0} w={96} h={72} longe={longe} />
  </g>
);

/** Muralha com torres e portão (cidade ao fundo). Centro da base em (x,y). */
export const Muralha2: React.FC<{ x: number; y: number; s?: number; cor?: string; longe?: boolean }> = ({ x, y, s = 1, cor = "#ead8b0", longe = true }) => {
  const ln = longe ? LONGE : L, sw = longe ? 2.6 : SW;
  const muro = (x0: number, x1: number, yy: number) => {
    let d = `M${x0} 0 L${x0} ${yy}`;
    for (let xx = x0; xx < x1; xx += 28) d += ` L${xx} ${yy - 14} L${xx + 14} ${yy - 14} L${xx + 14} ${yy} L${Math.min(xx + 28, x1)} ${yy}`;
    return `${d} L${x1} 0 Z`;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={muro(-360, 360, -110)} fill={cor} stroke={ln} strokeWidth={sw} strokeLinejoin="round" />
      {[-300, 0, 300].map((tx) => (
        <g key={tx} transform={`translate(${tx} 0)`}>
          <path d={muro(-49, 49, -170)} fill="#f6e8c6" stroke={ln} strokeWidth={sw} strokeLinejoin="round" />
          <rect x={-8} y={-130} width={16} height={30} rx={8} fill="#6b4a36" stroke={ln} strokeWidth={sw * 0.7} />
        </g>
      ))}
      <path d="M-30 0 v-56 q30 -34 60 0 v56 z" fill="#6b4a36" stroke={ln} strokeWidth={sw} strokeLinejoin="round" />
    </g>
  );
};

/** Tenda de pastor. Centro da base em (x,y). */
export const Tenda2: React.FC<{ x: number; y: number; s?: number; cor?: string; cor2?: string }> = ({ x, y, s = 1, cor = "#e8cfa0", cor2 = "#b8734a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 C-110 -60 -60 -130 0 -170 C60 -130 110 -60 150 0 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-96 0 C-70 -60 -36 -124 0 -170 L-30 0 Z M96 0 C70 -60 36 -124 0 -170 L30 0 Z" fill={cor2} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-30 0 C-22 -60 -10 -120 0 -170 C10 -120 22 -60 30 0 Z" fill="#5a3d2c" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M0 -170 L0 -196 M-150 0 L-186 12 M150 0 L186 12" stroke={L} strokeWidth={SW} strokeLinecap="round" />
  </g>
);

/** Barco de pesca com vela. Centro do casco em (x,y) = linha d'água. */
export const Barco2: React.FC<{ x: number; y: number; s?: number; vela?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, vela = true, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {vela && (
      <g>
        <path d="M-10 -40 L-6 -300" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M-10 -40 L-6 -300" stroke="#a37450" strokeWidth={5} strokeLinecap="round" />
        <path d="M4 -290 C70 -250 110 -170 116 -76 L2 -70 Z" fill="#fbf1d6" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M30 -250 C56 -200 66 -140 68 -76 M4 -180 L100 -150" stroke={L} strokeWidth={2.6} fill="none" opacity={0.4} />
      </g>
    )}
    {children}
    <path d="M-190 -50 C-150 -40 150 -40 190 -50 C176 -6 140 24 100 28 L-100 28 C-140 24 -176 -6 -190 -50 Z" fill="#b98557" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-176 -26 C-120 -18 120 -18 176 -26 M-150 0 C-100 6 100 6 150 0" stroke={L} strokeWidth={2.8} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

/** Risquinhos de onda. */
export const Ondas2: React.FC<{ pts: P3[]; cor?: string; op?: number }> = ({ pts, cor = "#fffaf0", op = 0.85 }) => (
  <path d={pts.map(([x, y, s = 1]) => `M${x - 30 * s} ${y} q${10 * s} ${-9 * s} ${20 * s} 0 q${10 * s} ${9 * s} ${20 * s} 0 q${10 * s} ${-9 * s} ${20 * s} 0`).join(" ")} stroke={cor} strokeWidth={4} fill="none" strokeLinecap="round" opacity={op} />
);

/** Fogueira com brilho. Base em (x,y). */
export const Fogueira2: React.FC<{ x: number; y: number; s?: number; brilho?: number }> = ({ x, y, s = 1, brilho = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-50} r={230} fill="#ffb347" opacity={0.42 * brilho} filter="url(#nev2)" />
    <path d="M-58 0 L52 -22 M58 0 L-52 -22" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M-58 0 L52 -22 M58 0 L-52 -22" stroke="#8a5631" strokeWidth={13} strokeLinecap="round" />
    <path d="M0 -150 C34 -110 50 -70 28 -30 C16 -14 -16 -14 -28 -30 C-46 -62 -30 -84 -22 -104 C-12 -92 -8 -84 -6 -76 C-6 -104 -4 -128 0 -150 Z" fill="#f29a3a" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M2 -98 C18 -76 24 -56 12 -36 C4 -28 -8 -28 -14 -38 C-20 -52 -10 -62 -4 -72 C-2 -80 0 -88 2 -98 Z" fill="#fde7a0" />
  </g>
);

export const Passaros2: React.FC<{ pts: P3[]; cor?: string }> = ({ pts, cor = L }) => (
  <path d={pts.map(([x, y, s = 1]) => `M${x - 16 * s} ${y - 3 * s} q${8 * s} ${-9 * s} ${16 * s} 0 q${8 * s} ${-9 * s} ${16 * s} 0`).join(" ")} stroke={cor} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
);

/** Caminho de terra clara (usar dentro de um Morro2). */
export const Caminho2: React.FC<{ d: string; cor?: string }> = ({ d, cor = "#efdcae" }) => <path d={d} fill={cor} opacity={0.95} />;

export { Fio as Fio2 };
