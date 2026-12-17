// Ep. 18 — PARTE 4: o INSERTO da carta (mesa de madeira da cela vista de cima, pergaminho grande, a mão do Paulo
// escrevendo com a pena) e os ícones que "sobem em fila" (conta, celular, remédio; o coração vem do elenco).
import React from "react";
import { Pt } from "../../estilo/v2/base";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Pena } from "./elenco";
import { c01 } from "./extra4_cela";

const L = "#3b2416";
const st = (sw = 4) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

/** tampo de madeira da mesa da cela, de cima, com a luz da janelinha */
export const MesaMadeira: React.FC<{ a: number; luz?: number }> = ({ a, luz = 1 }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#a8774d" />
    {Array.from({ length: 9 }, (_, i) => {
      const y = -40 + i * 140;
      return (
        <g key={i}>
          <rect x={-60} y={y} width={2040} height={136} fill={i % 2 ? "#ad7c52" : "#a27148"} />
          <path d={`M-60 ${y + 136} L1980 ${y + 136}`} stroke={L} strokeWidth={4} opacity={0.55} />
          <path d={`M${200 + ((i * 377) % 1400)} ${y + 40} q60 -14 140 0 q70 14 150 -2 M${80 + ((i * 613) % 1500)} ${y + 92} q90 10 200 -4`} stroke="#7e5434" strokeWidth={3} fill="none" opacity={0.45} />
          <circle cx={300 + ((i * 911) % 1300)} cy={y + 70} r={9} fill="none" stroke="#7e5434" strokeWidth={3} opacity={0.4} />
        </g>
      );
    })}
    <Brilho cx={1100} cy={420} rx={1100} ry={620} cor="#ffe9b0" op={0.42 * luz * (0.92 + 0.08 * Math.sin(a * 1.3))} />
    <rect x={-60} y={-60} width={2040} height={1200} fill="url(#vin4)" />
    <defs>
      <radialGradient id="vin4" cx="0.55" cy="0.42" r="0.75">
        <stop offset="0.55" stopColor="#2a1d14" stopOpacity={0} />
        <stop offset="1" stopColor="#2a1d14" stopOpacity={0.55} />
      </radialGradient>
    </defs>
    {/* tinteiro no canto */}
    <g transform="translate(1730 230)">
      <ellipse cx={0} cy={50} rx={78} ry={22} fill={L} opacity={0.18} />
      <path d="M-56 40 C-62 0 -50 -40 -30 -50 L30 -50 C50 -40 62 0 56 40 Z" fill="#3c4a5a" {...st()} />
      <ellipse cx={0} cy={-50} rx={30} ry={10} fill="#1d222a" {...st(3)} />
      <path d="M-36 -10 C-30 -30 -20 -38 -10 -40" stroke="#6f8095" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  </g>
);

export type Parte = { t: string; cor?: string };
export type Linha = { partes: Parte[]; t0: number; t1: number };
/** largura média de um caractere da fonte de mão (fração do tamanho) */
export const CW = 0.43;
const total = (l: Linha) => l.partes.reduce((s, p) => s + p.t.length, 0);
/** quantos caracteres da linha já foram escritos no tempo a */
export const escritos = (l: Linha, a: number) => Math.round(total(l) * c01((a - l.t0) / (l.t1 - l.t0)));

export type PergP = { a: number; x: number; y: number; w: number; h: number; linhas: Linha[]; tam?: number; dy?: number; y0?: number; esconde?: number[] };
/** posição (tela) do caractere `i` da linha `n` (base do texto) */
export const posLetra = (p: PergP, n: number, i: number): Pt => {
  const tam = p.tam ?? 66, dy = p.dy ?? tam * 1.45;
  return [p.x - p.w / 2 + 80 + i * tam * CW, p.y - p.h / 2 + (p.y0 ?? 120) + n * dy];
};
/** ponta da pena: fim do texto escrito agora */
export const pontaPena = (p: PergP): Pt => {
  let n = 0;
  p.linhas.forEach((l, i) => { if (p.a >= l.t0) n = i; });
  const l = p.linhas[n], k = escritos(l, p.a);
  const [x, y] = posLetra(p, n, k);
  const escrevendo = p.a > l.t0 && p.a < l.t1;
  return [x + 6 + (escrevendo ? Math.sin(p.a * 26) * 5 : 0), y - 6 + (escrevendo ? Math.sin(p.a * 37) * 4 : -10)];
};

/** pergaminho grande aberto, deitado na mesa, com as frases sendo escritas (cada parte pode ter cor própria) */
export const Pergaminho: React.FC<PergP> = (p) => {
  const { a, x, y, w, h, linhas, esconde = [] } = p;
  const tam = p.tam ?? 66;
  return (
    <g>
      <rect x={x - w / 2 + 14} y={y - h / 2 + 22} width={w} height={h} rx={10} fill={L} opacity={0.22} />
      <path d={`M${x - w / 2} ${y - h / 2} C${x - w / 4} ${y - h / 2 - 8} ${x + w / 4} ${y - h / 2 + 8} ${x + w / 2} ${y - h / 2} L${x + w / 2} ${y + h / 2} C${x + w / 4} ${y + h / 2 + 6} ${x - w / 4} ${y + h / 2 - 8} ${x - w / 2} ${y + h / 2} Z`} fill="#f4e1b9" {...st(5)} />
      <ellipse cx={x + w * 0.28} cy={y + h * 0.22} rx={90} ry={40} fill="#e6c995" opacity={0.45} />
      <ellipse cx={x - w * 0.3} cy={y - h * 0.25} rx={60} ry={26} fill="#e6c995" opacity={0.35} />
      {linhas.map((l, n) => {
        const k = escritos(l, a);
        if (k <= 0 || esconde.includes(n)) return null;
        const [lx, ly] = posLetra(p, n, 0);
        let resto = k;
        return (
          <text key={n} x={lx} y={ly} fontFamily={FONTE.mao} fontSize={tam} fill={L}>
            {l.partes.map((pt, j) => {
              if (resto <= 0) return null;
              const s = pt.t.slice(0, resto);
              resto -= pt.t.length;
              return <tspan key={j} fill={pt.cor ?? L}>{s}</tspan>;
            })}
          </text>
        );
      })}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${x + (l * w) / 2} ${y})`}>
          <rect x={-24} y={-h / 2 - 18} width={48} height={h + 36} rx={22} fill="#dcbf8a" {...st(5)} />
          <path d={`M${-8} ${-h / 2} L${-8} ${h / 2}`} stroke="#f3e2bd" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          <ellipse cx={0} cy={-h / 2 - 18} rx={24} ry={9} fill="#ecd7ad" {...st(4)} />
        </g>
      ))}
    </g>
  );
};

/** a mão direita do Paulo segurando a pena (manga da túnica entra pelo canto de baixo à direita). Origem = ponta da pena. */
export const MaoPena: React.FC<{ p: Pt; s?: number }> = ({ p, s = 1.5 }) => {
  const [x, y] = p;
  const A = (42 * Math.PI) / 180, d: Pt = [Math.sin(A), -Math.cos(A)], n: Pt = [Math.cos(A), Math.sin(A)];
  const g: Pt = [x + d[0] * 62 * s + n[0] * 10 * s, y + d[1] * 62 * s + n[1] * 10 * s];
  const pu: Pt = [g[0] + n[0] * 34 * s + 12 * s, g[1] + n[1] * 34 * s + 18 * s];
  const f: Pt = [0.74, 0.67];
  const fim: Pt = [pu[0] + f[0] * 900, pu[1] + f[1] * 900];
  const larg = 62 * s, px = -f[1], py = f[0];
  const manga = `M${pu[0] + px * larg * 0.8} ${pu[1] + py * larg * 0.8} L${fim[0] + px * larg * 1.3} ${fim[1] + py * larg * 1.3} L${fim[0] - px * larg * 1.3} ${fim[1] - py * larg * 1.3} L${pu[0] - px * larg * 0.8} ${pu[1] - py * larg * 0.8} Z`;
  const R = (A * 180) / Math.PI;
  return (
    <g>
      <ellipse cx={g[0] + 30} cy={g[1] + 40} rx={70 * s} ry={40 * s} fill={L} opacity={0.12} transform={`rotate(${R} ${g[0] + 30} ${g[1] + 40})`} />
      <path d={manga} fill="#efe5cc" {...st(5)} />
      <path d={`M${pu[0] - px * larg * 0.8} ${pu[1] - py * larg * 0.8} L${fim[0] - px * larg * 1.3} ${fim[1] - py * larg * 1.3} L${fim[0] - px * larg * 0.5} ${fim[1] - py * larg * 0.5} L${pu[0] - px * larg * 0.35} ${pu[1] - py * larg * 0.35} Z`} fill="#d8cba9" opacity={0.8} />
      {[0.25, 0.45].map((u, i) => <path key={i} d={`M${pu[0] + f[0] * 900 * u - px * larg * (0.9 + u * 0.4)} ${pu[1] + f[1] * 900 * u - py * larg * (0.9 + u * 0.4)} q${f[0] * 40 + px * 30} ${f[1] * 40 + py * 30} ${px * larg * (1.2 + u * 0.6)} ${py * larg * (1.2 + u * 0.6)}`} stroke={L} strokeWidth={3} fill="none" opacity={0.35} />)}
      <path d={`M${pu[0] + px * larg * 0.3 + f[0] * 120} ${pu[1] + py * larg * 0.3 + f[1] * 120} L${pu[0] + px * larg * 0.5 + f[0] * 500} ${pu[1] + py * larg * 0.5 + f[1] * 500}`} stroke={L} strokeWidth={3} opacity={0.3} />
      <path d={`M${pu[0] + px * larg * 0.85} ${pu[1] + py * larg * 0.85} L${pu[0] - px * larg * 0.85} ${pu[1] - py * larg * 0.85} L${pu[0] - px * larg * 0.9 + f[0] * 34 * s} ${pu[1] - py * larg * 0.9 + f[1] * 34 * s} L${pu[0] + px * larg * 0.9 + f[0] * 34 * s} ${pu[1] + py * larg * 0.9 + f[1] * 34 * s} Z`} fill="#d9cba8" {...st(4.5)} />
      <g transform={`translate(${g[0]} ${g[1]}) rotate(${R})`}>
        <path d={`M${-30 * s} ${-26 * s} C${-10 * s} ${-44 * s} ${30 * s} ${-40 * s} ${42 * s} ${-14 * s} C${52 * s} ${12 * s} ${40 * s} ${40 * s} ${10 * s} ${44 * s} C${-20 * s} ${46 * s} ${-44 * s} ${20 * s} ${-40 * s} ${-4 * s} C${-38 * s} ${-14 * s} ${-36 * s} ${-20 * s} ${-30 * s} ${-26 * s} Z`} fill="#ecbd96" {...st(4.5)} />
      </g>
      <g transform={`translate(${x} ${y})`}><Pena s={1.25 * s} rot={42} /></g>
      <g transform={`translate(${g[0]} ${g[1]}) rotate(${R})`}>
        {[-14, 2, 18].map((yy, i) => <ellipse key={i} cx={-30 * s + i * 2} cy={yy * s} rx={13 * s} ry={9 * s} fill="#ecbd96" {...st(3.6)} />)}
        <path d={`M${6 * s} ${-36 * s} C${-6 * s} ${-46 * s} ${-26 * s} ${-42 * s} ${-28 * s} ${-30 * s}`} fill="none" {...st(3.6)} />
        <ellipse cx={18 * s} cy={-6 * s} rx={10 * s} ry={5 * s} fill="#f3cfae" opacity={0.7} />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ ícones (≈ 130 de altura, centro na origem)
export const Conta: React.FC = () => (
  <g>
    <path d="M-52 -70 L52 -70 L52 60 L40 70 L28 60 L16 70 L4 60 L-8 70 L-20 60 L-32 70 L-44 60 L-52 70 Z" fill="#fffaf0" {...st()} />
    <text x={0} y={-26} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={36} fill={COR.verm}>R$</text>
    {[-2, 14, 30].map((yy, i) => <path key={i} d={`M-34 ${yy} L${i === 2 ? 10 : 34} ${yy}`} stroke={L} strokeWidth={4} strokeLinecap="round" opacity={0.45} />)}
    <g transform="translate(30 42) rotate(-14)">
      <rect x={-26} y={-12} width={52} height={24} rx={4} fill="none" stroke={COR.verm} strokeWidth={4} />
      <text x={0} y={8} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={17} fill={COR.verm}>VENCE</text>
    </g>
  </g>
);
export const Celular: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-44} y={-76} width={88} height={152} rx={16} fill="#34343e" {...st()} />
    <rect x={-34} y={-62} width={68} height={116} rx={6} fill="#bfe0ee" stroke={L} strokeWidth={2.4} />
    {[0, 1, 2].map((i) => <rect key={i} x={-26} y={-52 + i * 30} width={52} height={22} rx={5} fill="#fffaf0" stroke={L} strokeWidth={2} opacity={0.95} />)}
    <circle cx={0} cy={64} r={6} fill="#6a6a78" />
    <g transform={`translate(40 -72) scale(${1 + 0.15 * Math.abs(Math.sin(a * 8))})`}>
      <circle r={20} fill="#e0503f" {...st(3.4)} />
      <text y={9} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill="#fffaf0">9</text>
    </g>
  </g>
);
export const Remedio: React.FC = () => (
  <g>
    <path d="M-40 -40 L40 -40 L40 62 C40 72 32 76 24 76 L-24 76 C-32 76 -40 72 -40 62 Z" fill="#e89a4c" {...st()} />
    <path d="M-30 -30 L-30 60" stroke="#f6c58f" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    <rect x={-48} y={-72} width={96} height={34} rx={8} fill="#fffaf0" {...st()} />
    {[-30, -14, 2, 18, 34].map((xx) => <path key={xx} d={`M${xx} -68 L${xx} -42`} stroke={L} strokeWidth={2.4} opacity={0.4} />)}
    <rect x={-32} y={-8} width={64} height={54} rx={6} fill="#fffaf0" stroke={L} strokeWidth={3} />
    <path d="M0 4 L0 34 M-15 19 L15 19" stroke="#e0503f" strokeWidth={9} strokeLinecap="round" />
  </g>
);
