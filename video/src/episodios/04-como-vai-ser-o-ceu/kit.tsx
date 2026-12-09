// Kit de montagem do ep. 4: camadas (fundo PNG / desenho SVG), câmera, tempo, objetos pequenos desenhados à mão.
import React from "react";
import { Easing, Img, interpolate, spring, staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";

export const FPS = 30;
export const T_ = COR.tinta;
export const q = (s: number) => Math.round(s * FPS);

const suave = Easing.bezier(0.45, 0, 0.55, 1);
/** interpolação de tempo (segundos) com trava nas pontas */
export const ir = (a: number, t0: number, t1: number, v0: number, v1: number, ease: (x: number) => number = suave) =>
  interpolate(a, [t0, t1], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const linear = (x: number) => x;
/** mola curta (0 antes de `de`) */
export const mola = (a: number, de: number, cfg = { damping: 14, stiffness: 160 }) =>
  a < de ? 0 : spring({ frame: Math.round((a - de) * FPS), fps: FPS, config: cfg });
/** piscar: 4 quadros a cada ~3,8 s, defasado por personagem */
export const pisca = (a: number, k = 0) => (Math.floor(a * FPS) + k * 41) % 113 < 4;
/** balanço de caminhada (0..1) */
export const passo = (a: number, ritmo = 1.7) => Math.abs(Math.sin(a * Math.PI * ritmo));

// ---------------------------------------------------------------- camadas
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => (
  <Img src={staticFile(`ep4/fundos/${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />
);
/** camada SVG 1920x1080; `tinta` aplica o filtro de linha fervendo no conteúdo */
export const S: React.FC<{ children: React.ReactNode; tinta?: boolean; style?: React.CSSProperties }> = ({ children, tinta = true, style }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
    {tinta ? <g filter="url(#tinta)">{children}</g> : children}
  </svg>
);
/** posiciona um personagem (pés em x,y) com escala e espelho opcional */
export const Em: React.FC<{ x: number; y: number; s?: number; espelho?: boolean; rot?: number; children: React.ReactNode; op?: number }> = ({ x, y, s = 1, espelho, rot = 0, children, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${espelho ? -s : s} ${s})`} opacity={op}>{children}</g>
);

// ---------------------------------------------------------------- câmera
export type Cam3 = [number, number, number]; // zoom, centro x, centro y
export const camCss = ([z, x, y]: Cam3, tremor: [number, number] = [0, 0]): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 960 / z), 1920 - 960 / z);
  const cy = Math.min(Math.max(y, 540 / z), 1080 - 540 / z);
  return { transform: `translate(${960 + tremor[0]}px, ${540 + tremor[1]}px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};
export const camEntre = (a: number, t0: number, t1: number, de: Cam3, ate: Cam3, ease = suave): Cam3 =>
  [ir(a, t0, t1, de[0], ate[0], ease), ir(a, t0, t1, de[1], ate[1], ease), ir(a, t0, t1, de[2], ate[2], ease)];

// ---------------------------------------------------------------- textos/elementos de tela
/** carimbo grande no meio da tela (NÃO / SIM) */
export const CarimboGrande: React.FC<{ texto: string; a: number; de: number; x?: number; y?: number; cor?: string; rot?: number; s?: number }> = ({
  texto, a, de, x = 960, y = 540, cor = COR.verm, rot = -8, s = 1,
}) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 11, stiffness: 220 });
  const w = 140 + texto.length * 110;
  return (
    <g filter="url(#tinta)" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * interpolate(k, [0, 1], [2.2, 1])})`} opacity={Math.min(1, k * 2.5)}>
      <path d={`M${-w / 2} -110 L${w / 2} -118 L${w / 2 + 8} 110 L${-w / 2 - 8} 118 Z`} fill="none" stroke={cor} strokeWidth={14} />
      <path d={`M${-w / 2 + 24} -88 L${w / 2 - 24} -94 L${w / 2 - 16} 88 L${-w / 2 + 16} 94 Z`} fill="none" stroke={cor} strokeWidth={5} />
      <text x={0} y={62} fontFamily={FONTE.titulo} fontSize={180} fill={cor} textAnchor="middle" letterSpacing={8}>{texto}</text>
    </g>
  );
};
/** risco vermelho à mão que se desenha (para riscar itens) */
export const Risco: React.FC<{ a: number; de: number; x0: number; y0: number; x1: number; y1: number; dur?: number; sw?: number }> = ({ a, de, x0, y0, x1, y1, dur = 0.22, sw = 12 }) => {
  if (a < de) return null;
  const L = Math.hypot(x1 - x0, y1 - y0) + 40;
  const p = ir(a, de, de + dur, 0, 1, linear);
  return <path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - 10} ${x1} ${y1}`} stroke={COR.verm} strokeWidth={sw} strokeLinecap="round" fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />;
};
/** X pequeno vermelho que se desenha */
export const Xis: React.FC<{ a: number; de: number; cx: number; cy: number; tam?: number; sw?: number }> = ({ a, de, cx, cy, tam = 120, sw = 14 }) => (
  <g>
    <Risco a={a} de={de} x0={cx - tam / 2} y0={cy - tam / 2} x1={cx + tam / 2} y1={cy + tam / 2} dur={0.16} sw={sw} />
    <Risco a={a} de={de + 0.14} x0={cx + tam / 2} y0={cy - tam / 2} x1={cx - tam / 2} y1={cy + tam / 2} dur={0.16} sw={sw} />
  </g>
);
/** brilhinhos de 4 pontas que piscam */
export const Brilhos: React.FC<{ a: number; pts: [number, number, number][]; cor?: string }> = ({ a, pts, cor = "#fff7d8" }) => (
  <g>
    {pts.map(([x, y, r], i) => {
      const k = 0.4 + 0.6 * Math.abs(Math.sin(a * 3 + i * 1.7));
      const R = r * k;
      return <path key={i} d={`M${x} ${y - R} Q${x + R * 0.18} ${y - R * 0.18} ${x + R} ${y} Q${x + R * 0.18} ${y + R * 0.18} ${x} ${y + R} Q${x - R * 0.18} ${y + R * 0.18} ${x - R} ${y} Q${x - R * 0.18} ${y - R * 0.18} ${x} ${y - R} Z`} fill={cor} stroke={T_} strokeWidth={2.2} />;
    })}
  </g>
);
/** linhas de movimento / impacto em volta de um ponto */
export const Impacto: React.FC<{ a: number; de: number; x: number; y: number; r?: number; n?: number }> = ({ a, de, x, y, r = 60, n = 8 }) => {
  const p = ir(a, de, de + 0.35, 0, 1, linear);
  if (a < de || p >= 1) return null;
  return (
    <g stroke={T_} strokeWidth={4} strokeLinecap="round" opacity={1 - p}>
      {Array.from({ length: n }, (_, i) => {
        const ang = (i / n) * Math.PI * 2 + 0.3;
        const r0 = r * (0.6 + p * 0.8), r1 = r * (1 + p * 1.1);
        return <path key={i} d={`M${x + Math.cos(ang) * r0} ${y + Math.sin(ang) * r0} L${x + Math.cos(ang) * r1} ${y + Math.sin(ang) * r1}`} />;
      })}
    </g>
  );
};
/** nuvenzinhas de poeira (pouso) */
export const Poeira: React.FC<{ a: number; de: number; x: number; y: number; s?: number }> = ({ a, de, x, y, s = 1 }) => {
  const p = ir(a, de, de + 0.6, 0, 1, linear);
  if (a < de || p >= 1) return null;
  return (
    <g opacity={1 - p} fill={COR.papelClaro} stroke={T_} strokeWidth={3}>
      {[-1, 1].map((l) => [0, 1, 2].map((k) => <circle key={`${l}${k}`} cx={x + l * (40 + k * 34 + p * 80) * s} cy={y - (10 + k * 8) * s - p * 20 * s} r={(18 - k * 4) * s * (1 - p * 0.4)} />))}
    </g>
  );
};

// ---------------------------------------------------------------- objetos à mão
export const Martelo: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`} stroke={T_} strokeWidth={4} strokeLinejoin="round">
    <rect x={-6} y={-80} width={12} height={92} rx={5} fill="#a8743f" />
    <rect x={-30} y={-104} width={60} height={30} rx={5} fill="#8b8f96" />
  </g>
);
export const Uvas: React.FC<{ s?: number; comidas?: number }> = ({ s = 1, comidas = 0 }) => {
  const g: [number, number][] = [[0, 0], [-12, 12], [12, 12], [0, 24], [-12, 36], [12, 36], [0, 48]];
  return (
    <g transform={`scale(${s})`} stroke={T_} strokeWidth={2.6}>
      <path d="M0 -6 Q4 -22 14 -26" fill="none" strokeWidth={3.5} />
      <path d="M8 -20 q20 -18 34 -2 q-18 10 -34 2 z" fill="#7f9a62" />
      {g.slice(0, g.length - comidas).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="#7b4f8a" />)}
    </g>
  );
};
export const Peixe: React.FC<{ mordido?: boolean; s?: number }> = ({ mordido, s = 1 }) => (
  <g transform={`scale(${s})`} stroke={T_} strokeWidth={3.5} strokeLinejoin="round">
    <path d={mordido ? "M-50 0 C-30 -26 20 -26 36 -8 q-8 -2 -10 4 q8 4 6 10 C10 24 -30 24 -50 0 Z" : "M-50 0 C-30 -26 20 -26 40 0 C20 26 -30 26 -50 0 Z"} fill="#c98a4f" />
    <path d="M-50 0 L-72 -18 L-70 18 Z" fill="#b5763f" />
    <circle cx={22} cy={-5} r={3.5} fill={T_} />
    <path d="M-20 -14 q8 14 0 28 M-4 -16 q8 16 0 32" fill="none" strokeWidth={2} />
  </g>
);
export const Bengala: React.FC = () => <path d="M0 0 L6 130 M0 0 q-4 -24 -26 -22" stroke={T_} strokeWidth={9} strokeLinecap="round" fill="none" />;
export const Vara: React.FC<{ a: number }> = ({ a }) => {
  const b = Math.sin(a * 3) * 8;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M0 0 L150 ${-120 + b}`} stroke={T_} strokeWidth={8} />
      <path d={`M0 0 L150 ${-120 + b}`} stroke="#a8743f" strokeWidth={3.5} />
      <path d={`M150 ${-120 + b} Q190 ${-40 + b} 200 ${80}`} stroke={T_} strokeWidth={1.8} />
      <circle cx={200} cy={84} r={6} fill={COR.verm} stroke={T_} strokeWidth={2} />
    </g>
  );
};
export const Notas: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => (
  <g stroke={T_} strokeWidth={3} fill={T_}>
    {[0, 1, 2].map((i) => {
      const t = (a * 0.8 + i / 3) % 1;
      return (
        <g key={i} transform={`translate(${x + i * 34 + Math.sin(t * 6) * 10} ${y - t * 120})`} opacity={1 - t}>
          <ellipse cx={0} cy={0} rx={9} ry={7} /><path d="M8 0 L8 -32 L20 -26" fill="none" />
        </g>
      );
    })}
  </g>
);
export const Carta: React.FC = () => (
  <g stroke={T_} strokeWidth={3.5} strokeLinejoin="round">
    <path d="M-60 -40 L60 -46 L64 40 L-56 46 Z" fill={COR.papelClaro} />
    <path d="M-60 -40 L2 4 L60 -46" fill="none" />
    <path d="M-14 6 q-8 -12 4 -14 q8 0 10 8 q2 -8 10 -8 q12 2 4 14 l-14 14 z" fill={COR.verm} strokeWidth={2.2} />
  </g>
);
export const Papelzinho: React.FC = () => (
  <g stroke={T_} strokeWidth={3}>
    <path d="M-50 -70 L50 -74 L52 60 L-48 64 Z" fill={COR.papelClaro} />
    <path d="M-34 -44 L36 -46 M-34 -20 L30 -22 M-34 4 L34 2 M-34 28 L20 26" strokeWidth={2.2} />
  </g>
);
export const BarraOuro: React.FC<{ s?: number; cinza?: boolean }> = ({ s = 1, cinza }) => (
  <g transform={`scale(${s})`} stroke={T_} strokeWidth={4} strokeLinejoin="round">
    <path d="M-80 20 L-56 -22 L56 -22 L80 20 Z" fill={cinza ? "#b9b2a6" : COR.ouro} />
    <path d="M-56 -22 L-40 -36 L44 -36 L56 -22" fill={cinza ? "#cfc9be" : "#ecc66e"} />
  </g>
);
/** lamparina pequena: chama viva */
export const Chama: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => {
  const b = Math.sin(a * 13) * 5 + Math.sin(a * 7.3) * 3;
  return (
    <g transform={`scale(${s})`} stroke={T_} strokeWidth={4} strokeLinejoin="round">
      <path d={`M-26 0 C-34 -40 ${-6 + b} -70 ${b * 1.4} -120 C${12 + b} -70 36 -40 26 0 Q0 14 -26 0 Z`} fill="#f2b84b" />
      <path d={`M-12 -2 C-16 -26 ${b * 0.6} -46 ${b} -70 C${8 + b * 0.6} -46 16 -26 12 -2 Q0 6 -12 -2 Z`} fill="#fff1c4" strokeWidth={2.4} />
    </g>
  );
};
export const Sol: React.FC = () => (
  <g stroke={T_} strokeWidth={4} strokeLinecap="round">
    <circle r={56} fill="#f6d77e" />
    {Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2; return <path key={i} d={`M${Math.cos(g) * 74} ${Math.sin(g) * 74} L${Math.cos(g) * 100} ${Math.sin(g) * 100}`} />; })}
  </g>
);
export const Lua: React.FC = () => <path d="M20 -60 A62 62 0 1 0 40 50 A48 48 0 1 1 20 -60 Z" fill="#efe6c8" stroke={T_} strokeWidth={4} strokeLinejoin="round" />;
export const IconeHospital: React.FC = () => (
  <g stroke={T_} strokeWidth={4} strokeLinejoin="round">
    <path d="M-60 40 L-60 -40 L60 -40 L60 40 Z" fill="#eee6d6" />
    <path d="M-12 -30 L12 -30 L12 -14 L28 -14 L28 10 L12 10 L12 26 L-12 26 L-12 10 L-28 10 L-28 -14 L-12 -14 Z" fill={COR.verm} strokeWidth={3} />
  </g>
);
export const IconeTumulo: React.FC = () => (
  <g stroke={T_} strokeWidth={4} strokeLinejoin="round">
    <path d="M-40 44 L-40 -20 C-40 -60 40 -60 40 -20 L40 44 Z" fill="#b8b2a6" />
    <path d="M0 -36 L0 20 M-16 -16 L16 -16" strokeWidth={5} />
    <path d="M-60 44 L60 44" strokeWidth={5} />
  </g>
);
export const IconeMala: React.FC = () => (
  <g stroke={T_} strokeWidth={4} strokeLinejoin="round">
    <rect x={-56} y={-30} width={112} height={74} rx={10} fill={COR.couro} />
    <path d="M-20 -30 L-20 -48 L20 -48 L20 -30" fill="none" />
    <path d="M-56 0 L56 0 M-30 -30 L-30 44 M30 -30 L30 44" strokeWidth={2.4} />
  </g>
);
/** auréola simples (anel dourado) */
export const Aureola: React.FC<{ y?: number }> = ({ y = -300 }) => (
  <g><ellipse cx={0} cy={y} rx={44} ry={12} fill="none" stroke={T_} strokeWidth={11} /><ellipse cx={0} cy={y} rx={44} ry={12} fill="none" stroke={COR.ouro} strokeWidth={5} /></g>
);
/** mão aberta de 5 dedos (sobreposta à mão-bolinha) */
export const MaoAberta: React.FC<{ pele?: string; s?: number; marca?: boolean }> = ({ pele = COR.pele, s = 1, marca }) => (
  <g transform={`scale(${s})`} stroke={T_} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    {[-48, -24, 0, 24].map((g, i) => {
      const r = (g * Math.PI) / 180, L = i === 2 ? 40 : 36;
      return <g key={g}><path d={`M${Math.sin(r) * 10} ${-Math.cos(r) * 10} L${Math.sin(r) * L} ${-Math.cos(r) * L}`} strokeWidth={15} /><path d={`M${Math.sin(r) * 10} ${-Math.cos(r) * 10} L${Math.sin(r) * L} ${-Math.cos(r) * L}`} stroke={pele} strokeWidth={8} /></g>;
    })}
    <path d="M14 6 L38 -6" strokeWidth={15} /><path d="M14 6 L38 -6" stroke={pele} strokeWidth={8} />
    <circle cx={0} cy={0} r={19} fill={pele} />
    {marca && <circle cx={0} cy={2} r={6} fill="#9c3f38" strokeWidth={2} />}
  </g>
);
/** página dobrando (aba da virada de página) — usada pela transição */
export const AbaPagina: React.FC<{ x: number; w: number }> = ({ x, w }) => {
  const d = `M${x + 26} -20 L${x - w + 16} -20 Q${x - w - 26} 540 ${x - w * 0.7 - 10} 1100 L${x - 26} 1100 Z`;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <g filter="url(#tintaFixa)">
        <path d={`M${x - 26} 1100 L${x + 26} -20 L${x + 26 + w * 0.35} -20 L${x - 26 + w * 0.35} 1100 Z`} fill={T_} opacity={0.12} />
        <path d={d} fill={COR.papelClaro} stroke={T_} strokeWidth={5} strokeLinejoin="round" />
        <path d={Array.from({ length: 12 }, (_, i) => `M${x - w * 0.25 - i * 3 + 20} ${40 + i * 90} l${-w * 0.25} 30`).join(" ")} stroke={T_} strokeWidth={2} opacity={0.35} />
      </g>
    </svg>
  );
};
