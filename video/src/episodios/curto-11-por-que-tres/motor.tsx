// Motor do teatro de papel: cada camada mora numa profundidade z e a câmera só anda para a frente (nunca corta).
// Projeção: escala = 1000 / distância. A pose da cena i deixa o plano principal (dz = 0) com escala 1.
import React from "react";
import { L, Pt, c01, lerp } from "./comum";

export const F = 1000, GAP = 2000;
export type Camada = { dz: number; el: (a: number) => React.ReactNode; lado?: number; de?: number; ate?: number; liso?: boolean };
/** `fio` = ponto do fio (mundo) no plano principal e `furo` = centro do buraco da parede, por onde a câmera sai */
export type Cena = { nome: string; cor: string; ini: number; fim: number; dash?: number; anda?: number; ox?: number; oy?: number; furo?: Pt; fio?: Pt[]; camadas: Camada[]; parado?: boolean };
export type Cam = { x: number; y: number; z: number; i: number };

const herm = (p0: number, p1: number, m0: number, m1: number, u: number) => { const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * p1 + (u3 - u2) * m1; };
export const pose = (i: number) => i * GAP;
export const camera = (cs: Cena[], a: number): Cam => {
  let i = cs.length - 1; while (i > 0 && a < cs[i].ini) i--;
  const c = cs[i], n = cs[i + 1], an = c.anda ?? 230, z0 = pose(i), v = an / (c.fim - c.ini);
  if (!n || a <= c.fim) return { x: 540 + (c.ox ?? 0), y: 960 + (c.oy ?? 0), z: z0 + an * c01((a - c.ini) / (c.fim - c.ini)), i };
  const d = n.ini - c.fim, u = (a - c.fim) / d, vn = (n.anda ?? 230) / (n.fim - n.ini), e = c01(u / 0.52), k = e * e * (3 - 2 * e);
  return { x: 540 + lerp(c.ox ?? 0, n.ox ?? 0, k), y: 960 + lerp(c.oy ?? 0, n.oy ?? 0, k), z: herm(z0 + an, pose(i + 1), v * d, vn * d, u), i };
};

/** contorno branco de papel recortado + sombra dura */
export const FiltrosPapel: React.FC = () => <defs>
  <filter id="rec" x="-12%" y="-8%" width="126%" height="118%">
    <feGaussianBlur in="SourceAlpha" stdDeviation={9} result="b" /><feComponentTransfer in="b" result="d"><feFuncA type="linear" slope={26} intercept={-4.4} /></feComponentTransfer>
    <feFlood floodColor="#ffffff" /><feComposite in2="d" operator="in" result="w" />
    <feOffset in="d" dx={11} dy={16} /><feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 0.26 0" result="s" />
    <feMerge><feMergeNode in="s" /><feMergeNode in="w" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
</defs>;

const proj = (c: Cam, x: number, y: number, z: number): [number, number, number] => { const k = F / Math.max(60, z - c.z); return [540 + (x - c.x) * k, 960 + (y - c.y) * k, k]; };

/** fio dourado entre dois pontos do mundo, recortado em pedacinhos para passar atrás/na frente das camadas */
const Trecho: React.FC<{ c: Cam; p: [number, number, number][]; a: number }> = ({ c, p, a }) => <g>{p.slice(1).map((q, i) => { const o = p[i]; if (q[2] - c.z < 90 || o[2] - c.z < 90) return null; const A = proj(c, ...o), B = proj(c, ...q), w = Math.min(34, 11 * (A[2] + B[2]) / 2); return <g key={i} strokeLinecap="round"><path d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]}`} stroke="#8a5a12" strokeWidth={w + Math.min(12, 6 * A[2])} /></g>; })}{p.slice(1).map((q, i) => { const o = p[i]; if (q[2] - c.z < 90 || o[2] - c.z < 90) return null; const A = proj(c, ...o), B = proj(c, ...q), w = Math.min(34, 11 * (A[2] + B[2]) / 2), lz = (Math.floor(o[2] / 60) - Math.floor(a * 14)) % 6 === 0; return <path key={i} d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]}`} stroke={lz ? "#fff6c2" : "#ffc928"} strokeWidth={w} strokeLinecap="round" />; })}</g>;

export const Mundo: React.FC<{ cs: Cena[]; a: number; prefixo?: string }> = ({ cs, a }) => {
  const c = camera(cs, a);
  // pontos do fio: da câmera até duas cenas à frente
  const pts: [number, number, number][] = [];
  for (let i = Math.max(0, c.i - 1); i <= Math.min(cs.length - 1, c.i + 2); i++) (cs[i].fio ?? []).forEach((p, j, l) => pts.push([p[0] + (cs[i].ox ?? 0), p[1] + (cs[i].oy ?? 0), pose(i) + 420 + (j * 1500) / Math.max(1, l.length)]));
  const fino: [number, number, number][] = [];
  for (let i = 0; i + 1 < pts.length; i++) for (let s = 0; s < 12; s++) { const u = s / 12, [A, B, C, E] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]], f = (n: 0 | 1) => 0.5 * (2 * B[n] + (C[n] - A[n]) * u + (2 * A[n] - 5 * B[n] + 4 * C[n] - E[n]) * u * u + (3 * B[n] - A[n] - 3 * C[n] + E[n]) * u * u * u); const z = lerp(B[2], C[2], u); fino.push([f(0), f(1) + 9 * Math.sin(z / 260 + a * 3), z]); }
  const it: { z: number; k: string; el: React.ReactNode }[] = [];
  for (let i = c.i; i <= Math.min(cs.length - 1, c.i + 2); i++) {
    const S = cs[i], fundo2 = i === c.i + 2;
    S.camadas.forEach((q, j) => {
      const z = pose(i) + F + q.dz, d = z - c.z; if (d < 130 || a < (q.de ?? -1) || a >= (q.ate ?? 1e9) || (fundo2 && !q.liso)) return;
      const k = F / d, abre = (q.lado ?? 0) * Math.max(0, 820 - d) * 1.1, nitido = q.liso || k > 3.2;
      it.push({ z, k: `${i}-${j}`, el: <g key={`${i}-${j}`} transform={`translate(540 960) scale(${k}) translate(${-c.x + (S.ox ?? 0) + abre} ${-c.y + (S.oy ?? 0)})`}><g filter={nitido ? undefined : "url(#rec)"}>{q.el(a)}</g></g> });
    });
  }
  it.sort((p, q) => q.z - p.z);
  const out: React.ReactNode[] = []; let lim = 1e9;
  it.forEach((q) => { const t = fino.filter((p) => p[2] <= lim + 45 && p[2] > q.z); if (t.length > 1) out.push(<Trecho key={`f${q.k}`} c={c} p={t} a={a} />); out.push(q.el); lim = q.z; });
  const t = fino.filter((p) => p[2] <= lim + 45); if (t.length > 1) out.push(<Trecho key="fz" c={c} p={t} a={a} />);
  return <g><rect width={1080} height={1920} fill={cs[Math.min(cs.length - 1, c.i + 2)].cor} />{out}</g>;
};

/** PAREDE de papel com buraco (furo = path em coordenadas do mundo). `pintura` = o que está impresso nela */
export const Parede: React.FC<{ cor: string; furo?: string; id: string; children?: React.ReactNode; luz?: number; corLuz?: string }> = ({ cor, furo, id, children, luz = 0, corLuz = "#fff3b0" }) => <g>
  {furo && luz > 0 && <path d={furo} fill={corLuz} opacity={luz} />}
  <defs><clipPath id={`cp${id}`}><path clipRule="evenodd" d={`M-2600 -2800 H3700 V4400 H-2600 Z ${furo ?? ""}`} /></clipPath></defs>
  <g clipPath={`url(#cp${id})`}><rect x={-2600} y={-2800} width={6300} height={7200} fill={cor} />{children}</g>
  {furo && <g fill="none" strokeLinejoin="round"><path d={furo} stroke="#2a1520" strokeOpacity={0.22} strokeWidth={34} transform="translate(8 12)" /><path d={furo} stroke="#ffffff" strokeWidth={20} /><path d={furo} stroke={L} strokeOpacity={0.35} strokeWidth={3} /></g>}
</g>;
/** arco de porta: centro da base (x,y) */
export const arco = (x: number, y: number, w: number, h: number) => `M${x - w / 2} ${y} L${x - w / 2} ${y - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y - h + w / 2} L${x + w / 2} ${y} Z`;
export const bola = (x: number, y: number, r: number) => `M${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} Z`;
/** silhueta de gente (a que sobra no papel quando a pessoa é recortada). Pés em (x,y) */
export const silhueta = (x: number, y: number, s: number) => { const P = (u: number, v: number) => `${(x + u * s).toFixed(1)} ${(y + v * s).toFixed(1)}`; return `M${P(-74, -18)} C${P(-66, -70)} ${P(-60, -108)} ${P(-58, -128)} L${P(-86, -122)} C${P(-84, -170)} ${P(-74, -216)} ${P(-54, -232)} C${P(-40, -242)} ${P(-34, -240)} ${P(-34, -248)} C${P(-64, -266)} ${P(-66, -352)} ${P(0, -356)} C${P(66, -352)} ${P(64, -266)} ${P(34, -248)} C${P(34, -240)} ${P(40, -242)} ${P(54, -232)} C${P(74, -216)} ${P(84, -170)} ${P(86, -122)} L${P(58, -128)} C${P(60, -108)} ${P(66, -70)} ${P(74, -18)} C${P(60, 4)} ${P(-60, 4)} ${P(-74, -18)} Z`; };
