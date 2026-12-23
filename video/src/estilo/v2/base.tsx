// ESTILO v2 (proposta de 12/12/2026): mesma tinta e papel, com mais acabamento.
// O que muda em relação a src/estilo/personagens.tsx:
//  - contorno grosso-fino (cópia escura deslocada por baixo de cada forma: o lado da sombra fica mais grosso);
//  - aquarela em 2 tons: cor base + sombra única violeta-acinzentada em multiply (dá volume sem degradê);
//  - pigmento irregular dentro de cada forma (filtro #pig2), como aguada de verdade;
//  - olhos com brilho de papel, mãos com polegar, dobras de pano, proporção com ombro e pescoço.
import React from "react";
import { RUIDO_T2 } from "./ruidoT2";
import { rng } from "../pecas";

export type Pt = [number, number];
export const T2 = "#2a1b15";
export const SOMBRA = "#7a6c94";

export const V2 = {
  la: "#fbf5e8", rosto: "#fdf8ee", pano: "#f1e1bd", panoS: "#d9c08e", couro: "#935f38", couro2: "#6b4329",
  casco: "#5d3d2b", rosa: "#eda79c", verm: "#b8432e", verm2: "#8f3427", ouro: "#e3b150", ouro2: "#c18a33",
  pele: "#f0bd95", pele2: "#d99f78", cabelo: "#5a3923", cabelo2: "#3f2718", branco: "#fffaf0",
} as const;

const f1 = (n: number) => n.toFixed(1);

/** Filtros do v2. Usar junto com <TintaDefs/> (o papel e as aguadas de céu continuam os mesmos). */
export const Defs2: React.FC = () => (
  <defs>
    <filter id="t2" x="-4%" y="-4%" width="108%" height="108%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={4} result="t" />
      <feDisplacementMap in="SourceGraphic" in2="t" scale={3.2} xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id="t2img" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
      <feImage href={RUIDO_T2} x={0} y={0} width={512} height={512} preserveAspectRatio="none" result="i" />
      <feTile in="i" result="t" />
      <feDisplacementMap in="SourceGraphic" in2="t" scale={3.2} xChannelSelector="R" yChannelSelector="G" />
    </filter>
    {/* pigmento: manchas claras e escuras só dentro da forma */}
    <filter id="pig2" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves={3} seed={9} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.9  0.9 0 0 0 -0.36" result="claro" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.3  0 0.6 0 0 -0.27" result="escuro" />
      <feMerge result="m"><feMergeNode in="claro" /><feMergeNode in="escuro" /></feMerge>
      <feComposite in="m" in2="SourceGraphic" operator="in" />
    </filter>
    {/* borda de aguada: sombra com contorno irregular */}
    <filter id="sb2" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={13} result="t" />
      <feDisplacementMap in="SourceGraphic" in2="t" scale={9} xChannelSelector="R" yChannelSelector="G" />
    </filter>
    {/* névoa: borrão largo para aguada de céu e brilho de fogo/sol */}
    <filter id="nev2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={42} /></filter>
    <filter id="bri2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={16} /></filter>
    {/* aguada larga (céu, chão): borda borrada + grão */}
    <filter id="ag2" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur in="SourceGraphic" stdDeviation={7} result="b" />
      <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves={3} seed={5} result="t1" />
      <feDisplacementMap in="b" in2="t1" scale={46} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={4} seed={11} result="t2" />
      <feColorMatrix in="t2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.0 0 0 0 0.3" result="m" />
      <feComposite in="d" in2="m" operator="in" />
    </filter>
  </defs>
);

/**
 * Forma com contorno grosso-fino. `children` são desenhados recortados dentro dela (sombras, dobras, estampas).
 * `peso` = quanto o lado de baixo/direita engrossa. `pig` liga a variação de pigmento.
 */
export const Forma: React.FC<{
  id?: string; d: string; fill: string; sw?: number; peso?: number; pig?: boolean; children?: React.ReactNode; linha?: string;
}> = ({ id, d, fill, sw = 3.4, peso = 2.4, pig = true, children, linha = T2 }) => (
  <g>
    {peso > 0 && <path d={d} fill={linha} stroke={linha} strokeWidth={sw} strokeLinejoin="round" transform={`translate(${f1(peso * 0.55)} ${f1(peso)})`} />}
    <path d={d} fill={fill} />
    {pig && <path d={d} fill="#fff" filter="url(#pig2)" />}
    {children && id && (
      <>
        <clipPath id={id}><path d={d} /></clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
      </>
    )}
    <path d={d} fill="none" stroke={linha} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/** Sombra de aquarela (usar dentro de uma Forma, como filho recortado). */
export const Somb: React.FC<{ d: string; op?: number; cor?: string }> = ({ d, op = 0.3, cor = SOMBRA }) => (
  <path d={d} fill={cor} opacity={op} style={{ mixBlendMode: "multiply" }} filter="url(#sb2)" />
);

/** Luz de papel (reserva branca da aquarela). */
export const Luz: React.FC<{ d: string; op?: number }> = ({ d, op = 0.55 }) => <path d={d} fill={V2.branco} opacity={op} filter="url(#sb2)" />;

/** Traço fino de detalhe (dobra, fio de cabelo). */
export const Fio: React.FC<{ d: string; sw?: number; op?: number; cor?: string }> = ({ d, sw = 2, op = 0.8, cor = T2 }) => (
  <path d={d} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" opacity={op} />
);

/** Contorno de lã: lóbulos em volta de uma elipse. */
export const laPath = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number, vari = 0.3) => {
  const r = rng(seed);
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = ((i + (r() - 0.5) * vari) / n) * Math.PI * 2 - Math.PI / 2, k = 1 + (r() - 0.5) * 0.06;
    pts.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]);
  }
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 1; i <= n; i++) {
    const p = pts[i % n], q = pts[i - 1], c = Math.hypot(p[0] - q[0], p[1] - q[1]), rad = c * (0.56 + r() * 0.12);
    d += ` A${f1(rad)} ${f1(rad)} 0 0 1 ${f1(p[0])} ${f1(p[1])}`;
  }
  return d + "Z";
};

/** Membro como curva grossa com contorno grosso-fino. Retorna também o ângulo final (para girar a mão). */
export const curvaMembro = (de: Pt, ate: Pt, curva: number, lado: number) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2;
  let px = -(ate[1] - de[1]), py = ate[0] - de[0];
  if (Math.sign(px) !== Math.sign(lado) && px !== 0) { px = -px; py = -py; }
  const cx = mx + px * curva, cy = my + py * curva;
  const ang = (Math.atan2(ate[1] - cy, ate[0] - cx) * 180) / Math.PI;
  return { d: `M${f1(de[0])} ${f1(de[1])} Q${f1(cx)} ${f1(cy)} ${f1(ate[0])} ${f1(ate[1])}`, ang, c: [cx, cy] as Pt };
};

export const Membro: React.FC<{ de: Pt; ate: Pt; larg: number; cor: string; curva?: number; lado: number; ponta?: "round" | "butt" }> = ({ de, ate, larg, cor, curva = 0.22, lado, ponta = "round" }) => {
  const { d } = curvaMembro(de, ate, curva, lado);
  return (
    <g fill="none" strokeLinecap={ponta} strokeLinejoin="round">
      <path d={d} stroke={T2} strokeWidth={larg + 6.8} transform="translate(1.3 2.4)" />
      <path d={d} stroke={T2} strokeWidth={larg + 6.8} />
      <path d={d} stroke={cor} strokeWidth={larg} />
    </g>
  );
};

/** Manga em sino: polígono ao longo da curva do braço, fina no ombro (w0) e larga no punho (w1). */
export const manga = (de: Pt, ate: Pt, curva: number, lado: number, w0: number, w1: number) => {
  const { c } = curvaMembro(de, ate, curva, lado);
  const N = 12, L: Pt[] = [], R: Pt[] = [];
  let ang = 0;
  for (let i = 0; i <= N; i++) {
    const t = i / N, u = 1 - t;
    const x = u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0], y = u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1];
    let tx = 2 * u * (c[0] - de[0]) + 2 * t * (ate[0] - c[0]), ty = 2 * u * (c[1] - de[1]) + 2 * t * (ate[1] - c[1]);
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const w = w0 + (w1 - w0) * Math.pow(t, 1.4);
    L.push([x - ty * w, y + tx * w]); R.push([x + ty * w, y - tx * w]);
    if (i === N) ang = (Math.atan2(ty, tx) * 180) / Math.PI;
  }
  const pt = (p: Pt) => `${f1(p[0])} ${f1(p[1])}`;
  const d = `M${pt(L[0])} ${L.slice(1).map((p) => `L${pt(p)}`).join(" ")} L${pt(R[N])} ${R.slice(0, N).reverse().map((p) => `L${pt(p)}`).join(" ")} A${w0} ${w0} 0 0 ${lado > 0 ? 0 : 1} ${pt(L[0])} Z`;
  return { d, ang, c, punhoA: L[N], punhoB: R[N] };
};
