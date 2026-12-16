// CENÁRIOS DO EP. 02 — kit comum (só dos cenários novos do lote C: salaJantar, salaEstar, casaMaquinas,
// cabineCiclo, palco, banheiro). Piso de tábuas em perspectiva, penumbra quente, brilho emissivo e números.
import React from "react";
import { C, Pt, useUid } from "../base";
import { mistura } from "../fx";

export const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
/** área padrão desenhada (com sobra p/ câmera) */
export const AREA = { x0: -240, x1: 2160, y0: -160, y1: 1240 } as const;

/** piso de tábuas em perspectiva: linhas convergem para `vp`; emendas desencontradas por fileira. */
export const PisoTabuas: React.FC<{ y0: number; y1?: number; x0?: number; x1?: number; vp?: Pt; cor: string; cor2: string; linha: string; n?: number; fileiras?: number[]; seed?: number }> = ({
  y0, y1 = AREA.y1, x0 = AREA.x0, x1 = AREA.x1, vp = [960, 200], cor, cor2, linha, n = 26, fileiras = [0, 26, 60, 104, 160, 232, 324, 440], seed = 3,
}) => {
  const xAt = (xb: number, y: number) => vp[0] + (xb - vp[0]) * ((y - vp[1]) / (y1 - vp[1]));
  const cols = Array.from({ length: n + 1 }, (_, i) => x0 - 900 + i * ((x1 - x0 + 1800) / n));
  const out: React.ReactNode[] = [];
  for (let c = 0; c < n; c++) {
    const a0 = cols[c], a1 = cols[c + 1];
    const d = `M${f1(xAt(a0, y0))} ${y0} L${f1(xAt(a1, y0))} ${y0} L${f1(xAt(a1, y1))} ${y1} L${f1(xAt(a0, y1))} ${y1} Z`;
    out.push(<path key={"t" + c} d={d} fill={c % 2 ? cor : cor2} />);
    // emendas (cada tábua tem 1–2 cortes em fileiras diferentes)
    fileiras.slice(1).forEach((dy, r) => {
      if ((c * 7 + r * 3 + seed) % 4) return;
      const y = y0 + dy, xa = xAt(a0, y), xb = xAt(a1, y);
      out.push(<path key={`e${c}_${r}`} d={`M${f1(xa)} ${y} L${f1(xb)} ${y}`} stroke={linha} strokeWidth={2.5} opacity={0.6} />);
    });
    out.push(<path key={"l" + c} d={`M${f1(xAt(a0, y0))} ${y0} L${f1(xAt(a0, y1))} ${y1}`} stroke={linha} strokeWidth={2.5} opacity={0.55} />);
  }
  return <g>{out}</g>;
};

/** penumbra (escurece as bordas, foco num ponto de luz). Só cenário (não personagem). */
export const Penumbra: React.FC<{ cx: number; cy: number; r?: number; cor?: string; op?: number; x0?: number; y0?: number; w?: number; h?: number }> = ({
  cx, cy, r = 1300, cor = "#3a1408", op = 0.5, x0 = AREA.x0, y0 = AREA.y0, w = AREA.x1 - AREA.x0, h = AREA.y1 - AREA.y0,
}) => {
  const id = useUid("pn");
  return (
    <g>
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={r}>
          <stop offset="0.35" stopColor={cor} stopOpacity={0} />
          <stop offset="1" stopColor={cor} stopOpacity={op} />
        </radialGradient>
      </defs>
      <rect x={x0} y={y0} width={w} height={h} fill={`url(#${id})`} />
    </g>
  );
};

/** halo de luz macio (emissivo) — gradiente radial (bem mais barato que blur grande) */
export const Halo: React.FC<{ x: number; y: number; r: number; cor: string; op?: number }> = ({ x, y, r, cor, op = 0.5 }) => {
  const id = useUid("hl");
  if (op <= 0.001 || r <= 0) return null;
  return (
    <g opacity={Math.min(1, op)}>
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={f1(x)} cy={f1(y)} r={f1(r * 1.6)}>
          <stop offset="0" stopColor={mistura(cor, "#ffffff", 0.5)} stopOpacity={1} />
          <stop offset="0.18" stopColor={cor} stopOpacity={0.8} />
          <stop offset="0.5" stopColor={cor} stopOpacity={0.3} />
          <stop offset="1" stopColor={cor} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={f1(x)} cy={f1(y)} r={f1(r * 1.6)} fill={`url(#${id})`} />
    </g>
  );
};

/** chaminha de vela (emissiva), base em (x,y), altura ~h */
export const Chaminha: React.FC<{ x: number; y: number; a: number; h?: number; seed?: number }> = ({ x, y, a, h = 26, seed = 0 }) => {
  const k = 1 + 0.12 * Math.sin(a * 17 + seed * 3) + 0.08 * Math.sin(a * 29 + seed);
  const inc = 3 * Math.sin(a * 6 + seed);
  const d = (hh: number, w: number) => `M0 0 C${-w} ${-hh * 0.25} ${-w * 0.7} ${-hh * 0.7} ${inc} ${-hh} C${w * 0.7} ${-hh * 0.7} ${w} ${-hh * 0.25} 0 0 Z`;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)})`}>
      <circle cy={-h * 0.5} r={h * 0.9} fill="#ffc45a" opacity={0.35} filter="url(#glowP)" />
      <path d={d(h * k, h * 0.38)} fill="#ff9a2a" stroke={C.linha} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={d(h * k * 0.62, h * 0.22)} fill="#fff3a0" />
    </g>
  );
};

/** cruz de mapa (para as folhas): vermelha com contorno branco e rótulo */
export const CruzMapa: React.FC<{ x: number; y: number; t?: string; r?: number; tam?: number; cor?: string; dx?: number; dy?: number; anc?: "start" | "middle" | "end" }> = ({
  x, y, t, r = 22, tam = 34, cor = "#ff2d55", dx = 0, dy = -30, anc = "middle",
}) => (
  <g>
    <g strokeLinecap="round">
      <path d={`M${x - r} ${y} L${x + r} ${y} M${x} ${y - r} L${x} ${y + r}`} stroke="#fff" strokeWidth={14} />
      <path d={`M${x - r} ${y} L${x + r} ${y} M${x} ${y - r} L${x} ${y + r}`} stroke={cor} strokeWidth={7} />
    </g>
    {t && (
      <text x={x + dx} y={y + dy} textAnchor={anc} fontFamily="Mon" fontWeight={800} fontSize={tam} fill={cor} stroke="#fff" strokeWidth={tam * 0.28} paintOrder="stroke" strokeLinejoin="round">{t}</text>
    )}
  </g>
);
