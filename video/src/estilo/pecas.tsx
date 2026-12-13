// Peças de cenário no estilo "Tinta e Papel" (ver claude/estilo-tinta-papel.md).
// Tudo determinístico (semente), em coordenadas do quadro 1920x1080. Use dentro de um <svg> que tenha <TintaDefs/>.
import React from "react";
import { COR } from "./tintaPapel";

export const rng = (seed: number) => {
  let a = seed * 2654435761 >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const f1 = (n: number) => n.toFixed(1);

/** Linhas de hachura (só o path), para usar com clipPath próprio. */
export const linhasHachura = (x0: number, y0: number, x1: number, y1: number, ang: number, gap: number, seed: number) => {
  const r = rng(seed);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0);
  const a = (ang * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  let d = "";
  for (let k = -L / 2; k < L / 2; k += gap * (0.8 + r() * 0.4)) {
    const ox = cx + nx * k, oy = cy + ny * k, a0 = -L / 2 + r() * 30, a1 = L / 2 - r() * 30, j = r() * 3 - 1.5;
    d += `M${f1(ox + dx * a0)} ${f1(oy + dy * a0)} L${f1(ox + dx * a1 + nx * j)} ${f1(oy + dy * a1 + ny * j)} `;
  }
  return d;
};

/** Hachura recortada por um clipPath (id) e por um retângulo. */
export const Hach: React.FC<{ id: string; clip: string; x0: number; y0: number; x1: number; y1: number; ang?: number; gap?: number; sw?: number; op?: number; seed?: number; cor?: string }> = ({
  id, clip, x0, y0, x1, y1, ang = -35, gap = 10, sw = 1.8, op = 0.55, seed = 1, cor = COR.tinta,
}) => (
  <g>
    <clipPath id={id}><rect x={Math.min(x0, x1)} y={Math.min(y0, y1)} width={Math.abs(x1 - x0)} height={Math.abs(y1 - y0)} /></clipPath>
    <g clipPath={`url(#${clip})`}>
      <path clipPath={`url(#${id})`} d={linhasHachura(x0, y0, x1, y1, ang, gap, seed)} stroke={cor} strokeWidth={sw} strokeLinecap="round" opacity={op} fill="none" />
    </g>
  </g>
);

type Circ = [number, number, number];
/** Lóbulos de um cúmulo (maiores no meio) + fileira menor na base. */
export const lobulos = (x0: number, x1: number, yb: number, alt: number, seed: number): Circ[] => {
  const r = rng(seed);
  const n = Math.max(3, Math.floor((x1 - x0) / 80));
  const cs: Circ[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, dome = Math.pow(Math.sin(Math.PI * t), 0.8);
    const rad = (0.32 + 0.68 * dome) * alt * 0.62 * (0.8 + r() * 0.4);
    cs.push([x0 + t * (x1 - x0) + (r() * 36 - 18), yb - rad * 0.45 - dome * alt * 0.38 + (r() * 20 - 10), rad]);
  }
  for (let i = 0; i < n - 1; i++) {
    const rad = alt * (0.18 + r() * 0.12);
    cs.push([x0 + ((i + 1) / n) * (x1 - x0) + (r() * 50 - 25), yb - rad * 0.5, rad]);
  }
  return cs;
};

/** Nuvem de gravura: contorno de tinta, base reta, arcos internos e hachura na base. */
export const Nuvem: React.FC<{ id: string; x0: number; x1: number; yb: number; alt: number; seed?: number; fill?: string; hachura?: boolean; sw?: number }> = ({
  id, x0, x1, yb, alt, seed = 1, fill = COR.nuvem, hachura = true, sw = 4.5,
}) => {
  const cs = lobulos(x0, x1, yb, alt, seed);
  const n = Math.max(3, Math.floor((x1 - x0) / 80));
  const xa = Math.min(...cs.map(([x, , q]) => x - q)) - 10, xb = Math.max(...cs.map(([x, , q]) => x + q)) + 10;
  const circ = cs.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} />);
  const r = rng(seed + 99);
  let arcos = "";
  cs.slice(1, n - 1).forEach(([x, y, q]) => {
    if (r() < 0.75) {
      const a0 = ((95 + r() * 15) * Math.PI) / 180, a1 = ((135 + r() * 15) * Math.PI) / 180;
      arcos += `M${f1(x + q * Math.cos(a0))} ${f1(y - q * Math.sin(a0))} A${f1(q)} ${f1(q)} 0 0 0 ${f1(x + q * Math.cos(a1))} ${f1(y - q * Math.sin(a1))} `;
    }
  });
  const toca = cs.filter(([, y, q]) => y + q > yb);
  const xs = Math.min(...toca.map(([x, y, q]) => x - Math.sqrt(Math.max(0, q * q - (yb - y) ** 2))));
  const xe = Math.max(...toca.map(([x, y, q]) => x + Math.sqrt(Math.max(0, q * q - (yb - y) ** 2))));
  return (
    <g>
      <clipPath id={`${id}r`}><rect x={xa} y={-3000} width={xb - xa} height={3000 + yb} /></clipPath>
      <clipPath id={id} clipPath={`url(#${id}r)`}>{circ}</clipPath>
      <g clipPath={`url(#${id}r)`}>
        <g fill={COR.tinta} stroke={COR.tinta} strokeWidth={sw * 2}>{circ}</g>
        <g fill={fill}>{circ}</g>
      </g>
      {hachura && <Hach id={`${id}h`} clip={id} x0={xa} y0={yb - alt * 0.2} x1={xb} y1={yb} ang={-18} gap={9} op={0.5} seed={seed} />}
      <path clipPath={`url(#${id})`} d={arcos} fill="none" stroke={COR.tinta} strokeWidth={3} strokeLinecap="round" />
      {toca.length > 0 && <path d={`M${f1(xs)} ${yb} Q${f1((xs + xe) / 2)} ${yb + 3} ${f1(xe)} ${yb}`} stroke={COR.tinta} strokeWidth={sw} fill="none" strokeLinecap="round" />}
    </g>
  );
};

/** Raios de glória (gravura). */
export const Raios: React.FC<{ cx: number; cy: number; de?: number; ate?: number; n?: number; r0?: number; r1?: number; op?: number; seed?: number; achata?: number; cor?: string }> = ({
  cx, cy, de = 185, ate = 355, n = 70, r0 = 470, r1 = 900, op = 0.55, seed = 7, achata = 0.85, cor = COR.tinta,
}) => {
  const r = rng(seed);
  let d1 = "", d2 = "";
  for (let i = 0; i < n; i++) {
    const ang = ((de + (i * (ate - de)) / (n - 1) + (r() * 1.2 - 0.6)) * Math.PI) / 180;
    const a = r0 + r() * 40, b = (i % 2 === 0 ? r1 : r1 * 0.78) + (r() * 120 - 60);
    const s = `M${f1(cx + Math.cos(ang) * a)} ${f1(cy + Math.sin(ang) * a * achata)} L${f1(cx + Math.cos(ang) * b)} ${f1(cy + Math.sin(ang) * b * achata)} `;
    if (i % 2) d1 += s; else d2 += s;
  }
  return (
    <g stroke={cor} strokeLinecap="round" fill="none" opacity={op}>
      <path d={d1} strokeWidth={1.4} /><path d={d2} strokeWidth={2.2} />
    </g>
  );
};

export const Estrelas: React.FC<{ pts: [number, number, number][]; sw?: number }> = ({ pts, sw = 2.4 }) => (
  <path d={pts.map(([x, y, s]) => `M${x - s} ${y} L${x + s} ${y} M${x} ${y - s} L${x} ${y + s}`).join(" ")} stroke={COR.tinta} strokeWidth={sw} strokeLinecap="round" />
);

/** Tufos de grama (3 traços). */
export const Grama: React.FC<{ pts: [number, number][]; s?: number }> = ({ pts, s = 1 }) => (
  <path d={pts.map(([x, y]) => `M${x - 10 * s} ${y} q${4 * s} ${-14 * s} ${2 * s} ${-22 * s} M${x} ${y} q0 ${-16 * s} ${2 * s} ${-28 * s} M${x + 10 * s} ${y} q${-2 * s} ${-14 * s} ${6 * s} ${-22 * s}`).join(" ")}
    stroke={COR.tinta} strokeWidth={2.6} strokeLinecap="round" fill="none" />
);

export const Flores: React.FC<{ pts: [number, number][]; cor?: string; r?: number }> = ({ pts, cor = COR.ouro, r = 7 }) => (
  <g>{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 1 ? COR.rosa : cor} stroke={COR.tinta} strokeWidth={2.2} />)}</g>
);

/** Copa de árvore (lóbulos) + tronco. Base do tronco em (x, y). */
export const Arvore: React.FC<{ id: string; x: number; y: number; s?: number; seed?: number; cor?: string; fruto?: string }> = ({ id, x, y, s = 1, seed = 3, cor = "#8fa36f", fruto }) => {
  const r = rng(seed);
  const cs: Circ[] = [];
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + r() * 0.5;
    const d = 70 * (0.5 + r() * 0.5);
    cs.push([Math.cos(a) * d * 1.25, -250 + Math.sin(a) * d * 0.8, 55 + r() * 30]);
  }
  cs.push([0, -260, 80]);
  const circ = cs.map(([cx, cy, q], i) => <circle key={i} cx={cx} cy={cy} r={q} />);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18 0 C-12 -60 -16 -120 -8 -190 L10 -190 C14 -120 12 -60 20 0 Z" fill="#8a6142" stroke={COR.tinta} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M-4 -150 q-30 -20 -50 -60 M6 -130 q30 -20 46 -56" stroke={COR.tinta} strokeWidth={6} fill="none" strokeLinecap="round" />
      <clipPath id={id}>{circ}</clipPath>
      <g fill={COR.tinta} stroke={COR.tinta} strokeWidth={10}>{circ}</g>
      <g fill={cor}>{circ}</g>
      <Hach id={`${id}h`} clip={id} x0={-20} y0={-360} x1={190} y1={-150} ang={55} gap={9} op={0.5} seed={seed} />
      {fruto && cs.slice(0, 7).map(([cx, cy], i) => <circle key={i} cx={cx * 0.8} cy={cy + 20} r={9} fill={fruto} stroke={COR.tinta} strokeWidth={2.4} />)}
    </g>
  );
};

/** Morro/colina: path livre, com aguada, hachura opcional e contorno. */
export const Terreno: React.FC<{ id: string; d: string; cor?: string; hach?: [number, number, number, number]; sw?: number; op?: number }> = ({ id, d, cor = COR.salvia, hach, sw = 5.5, op = 1 }) => (
  <g>
    <clipPath id={id}><path d={d} /></clipPath>
    <path d={d} fill={cor} opacity={op} />
    {hach && <Hach id={`${id}h`} clip={id} x0={hach[0]} y0={hach[1]} x1={hach[2]} y1={hach[3]} ang={-55} gap={12} sw={2} op={0.5} seed={id.length} />}
    <path d={d} fill="none" stroke={COR.tinta} strokeWidth={sw} strokeLinejoin="round" />
  </g>
);

/** Ondinhas de água em tinta. */
export const Ondas: React.FC<{ pts: [number, number, number][] }> = ({ pts }) => (
  <path d={pts.map(([x, y, w]) => `M${x} ${y} q${w / 4} ${-8} ${w / 2} 0 q${w / 4} 8 ${w / 2} 0`).join(" ")} stroke={COR.tinta} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />
);

/** Montanha de perfil com neve opcional. */
export const Montanha: React.FC<{ id: string; pts: [number, number][]; base: number; cor?: string; neve?: boolean; ladoSombra?: number }> = ({ id, pts, base, cor = "#a59a86", neve, ladoSombra }) => {
  const d = `M${pts[0][0]} ${base} ` + pts.map(([x, y]) => `L${x} ${y}`).join(" ") + ` L${pts[pts.length - 1][0]} ${base} Z`;
  const pico = pts.reduce((a, b) => (b[1] < a[1] ? b : a));
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={cor} />
      {neve && <path clipPath={`url(#${id})`} d={`M${pico[0] - 120} ${pico[1] + 80} L${pico[0] - 60} ${pico[1] + 60} L${pico[0] - 20} ${pico[1] + 90} L${pico[0] + 30} ${pico[1] + 55} L${pico[0] + 90} ${pico[1] + 85} L${pico[0] + 140} ${pico[1] + 40} L${pico[0]} ${pico[1] - 10} Z`} fill={COR.la} stroke={COR.tinta} strokeWidth={3} />}
      <Hach id={`${id}h`} clip={id} x0={ladoSombra ?? pico[0]} y0={pico[1]} x1={pts[pts.length - 1][0]} y1={base} ang={60} gap={10} op={0.5} seed={3} />
      <path d={d} fill="none" stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
