// Ep. 18 — CTA (Q1) na horizontal: a mesma solução do curto 09 (prints REAIS do app num celular desenhado, sem preço,
// sem animação de comentário), adaptada para 1920×1080: celular central grande + 2 celulares inclinados + letreiro.
// Prints: public/curtos/09-portas/app/*.png (1170 × 2532).
import React from "react";
import { Easing, staticFile } from "remotion";
import { FONTE } from "../../estilo/tintaPapel";

const L = "#3b2416";
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
const PRINT_H = 2532 / 1170;

export type TelaApp18 = { src: string; de: number };

/** telas do app trocando: a 1ª sobe (o app abre), as outras deslizam da direita (o dedo arrastando) */
const Telas: React.FC<{ a: number; telas: TelaApp18[]; x0: number; y0: number; w: number; h: number; topo: number }> = ({ a, telas, x0, y0, w, h, topo }) => {
  if (a < telas[0].de) return null;
  let i = 0;
  for (let j = 0; j < telas.length; j++) if (a >= telas[j].de) i = j;
  const tr = (j: number) => eo((a - telas[j].de) / 0.22);
  const img = (j: number, dx: number, dy: number) => (
    <g key={j} transform={`translate(${f1(dx)} ${f1(dy)})`}>
      <rect x={x0} y={y0} width={w} height={h} fill="#ffffff" />
      <image href={staticFile(`curtos/09-portas/app/${telas[j].src}.png`)} x={x0} y={y0 + topo} width={w} height={w * PRINT_H} />
      <rect x={x0} y={y0} width={w} height={topo} fill="#ffffff" />
      {j > 0 && dx > 0.5 && <rect x={x0 - 16} y={y0} width={16} height={h} fill="#000" opacity={0.12} />}
    </g>
  );
  if (i === 0) return img(0, 0, (1 - tr(0)) * h);
  return (
    <g>
      {img(i - 1, -tr(i) * w * 0.3, 0)}
      {tr(i) < 1 && <rect x={x0} y={y0} width={w} height={h} fill="#000" opacity={0.1 * tr(i)} />}
      {img(i, (1 - tr(i)) * w, 0)}
    </g>
  );
};

/**
 * Celular desenhado (centro na origem, w × h). `telas` = prints que trocam no tempo; `src` = print fixo.
 * `pulsa` 0..1 = pequeno "salto" (quando a tela troca).
 */
export const Celular18: React.FC<{ a: number; w: number; h: number; telas?: TelaApp18[]; src?: string; id: string; pulsa?: number }> = ({ a, w, h, telas, src, id, pulsa = 0 }) => {
  const b = w * 0.045, r = w * 0.16, iw = w - 2 * b, ih = h - 2 * b, topo = w * 0.075;
  const x0 = -w / 2 + b, y0 = -h / 2 + b;
  const s = 1 + 0.025 * pulsa;
  return (
    <g transform={`scale(${f1(s)})`}>
      <rect x={-w / 2 + 14} y={-h / 2 + 20} width={w} height={h} rx={r} fill="#5a3a1e" opacity={0.26} />
      <g filter="url(#t2)">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#2e2230" stroke={L} strokeWidth={6} />
        <rect x={w / 2 - 3} y={-h / 2 + h * 0.2} width={9} height={h * 0.1} rx={4} fill="#2e2230" stroke={L} strokeWidth={3} />
      </g>
      <clipPath id={`${id}cp`}><rect x={x0} y={y0} width={iw} height={ih} rx={r - b} /></clipPath>
      <g clipPath={`url(#${id}cp)`}>
        <rect x={x0} y={y0} width={iw} height={ih} fill="#ffffff" />
        {telas && <Telas a={a} telas={telas} x0={x0} y0={y0} w={iw} h={ih} topo={topo} />}
        {src && (
          <g>
            <image href={staticFile(`curtos/09-portas/app/${src}.png`)} x={x0} y={y0 + topo} width={iw} height={iw * PRINT_H} />
            <rect x={x0} y={y0} width={iw} height={topo} fill="#ffffff" />
          </g>
        )}
      </g>
      <rect x={-w * 0.13} y={y0 + b * 0.5} width={w * 0.26} height={w * 0.055} rx={w * 0.027} fill="#2e2230" />
      <rect x={x0} y={y0} width={iw} height={ih} rx={r - b} fill="none" stroke={L} strokeWidth={4} />
      <path d={`M${f1(x0 + iw * 0.08)} ${f1(y0 + ih * 0.3)} L${f1(x0 + iw * 0.4)} ${f1(y0 + ih * 0.1)}`} stroke="#fff" strokeWidth={14} opacity={0.1} strokeLinecap="round" />
    </g>
  );
};

/** papel claro do CTA: creme, brilho quente bem suave atrás do celular e pontilhado de papel */
export const FundoCTA18: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1300} fill="#f6edd8" />
    <ellipse cx={1000} cy={500} rx={620} ry={480} fill="#fbe6b8" opacity={0.75} filter="url(#nev2)" />
    <g transform={`translate(1000 500) rotate(${f1(a * 4)})`} opacity={0.22}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d="M0 -20 L1300 -120 L1300 120 L0 20 Z" fill="#fff8e6" />)}
    </g>
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 16 }, (_, c) => (
      <circle key={`${r}${c}`} cx={60 + c * 120 + (r % 2) * 60} cy={60 + r * 120} r={3} fill="#d9c7a3" opacity={0.5} />
    )))}
  </g>
);

/** letreiro do CTA: tira de papel com texto Londrina (centro na origem), carimba com `k` 0..1 */
export const TiraCTA18: React.FC<{ texto: string; k: number; tam?: number; cor?: string; fundo?: string; rot?: number }> = ({ texto, k, tam = 110, cor = L, fundo = "#fffaf0", rot = -3 }) => {
  if (k <= 0.001) return null;
  const s = k < 1 ? 1.35 - 0.35 * Easing.out(Easing.back(2))(k) : 1;
  const w = texto.length * tam * 0.5 + tam * 0.9, h = tam * 1.3;
  return (
    <g transform={`rotate(${rot}) scale(${f1(s)})`} opacity={c01(k * 3)} filter="url(#tinta)">
      <path d={`M${-w / 2 + 8} ${-h / 2 + 12} L${w / 2 + 10} ${-h / 2 + 8} L${w / 2 + 14} ${h / 2 + 12} L${-w / 2 + 10} ${h / 2 + 16} Z`} fill={L} opacity={0.25} />
      <path d={`M${-w / 2} ${-h / 2 + 3} L${w / 2} ${-h / 2 - 2} L${w / 2 + 4} ${h / 2 + 1} L${-w / 2 + 2} ${h / 2 + 4} Z`} fill={fundo} stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} letterSpacing={2}>{texto}</text>
    </g>
  );
};
