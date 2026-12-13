// ESTILO "TINTA E PAPEL" (aprovado em 04/12/2026) — base visual da série horizontal 16:9.
// Guia completo: claude/estilo-tinta-papel.md. Quadro de referência: claude/teste-estilo-v3-ceu.png.
// Uso numa cena (SVG 1920x1080):
//   <svg viewBox="0 0 1920 1080"><TintaDefs/> <rect fill={COR.papel} .../> ...arte com filter="url(#tinta)"... <PapelPorCima/></svg>
//   HUD por cima: <Letreiro n={2} texto="..."/> <Rastreador total={5} feitos={2} rotulo="5 coisas sobre o céu"/> <Carimbo texto="AP 21:16"/>
import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const COR = {
  papel: "#eadfc6",
  papelClaro: "#f6edd8",
  tinta: "#2b1d17",
  ouro: "#dcaa48",
  ouro2: "#c18a33",
  verm: "#b4452f",
  verm2: "#8f3427",
  azul: "#8fadc0",
  azul2: "#6f8ea6",
  salvia: "#9fae80",
  salvia2: "#7f9064",
  la: "#f8f2e6",
  pele: "#e9b58d",
  cabelo: "#5a3923",
  couro: "#8b5a35",
  casco: "#6b4630",
  rosa: "#eba39a",
  nuvem: "#f7f1e3",
  gemas: ["#b4452f", "#4f7397", "#5f8a62", "#8a5b8c", "#d6a13e", "#3f7f86", "#c46a3a", "#6d6aa0"],
} as const;

/** Espessuras de linha: contorno externo grosso, detalhe interno fino. */
export const LINHA = { contorno: 5.5, personagem: 4.4, detalhe: 2.2, hachura: 1.8 } as const;

export const FONTES_CSS = `
@font-face{font-family:Lon;src:url('${staticFile("fonts/LondrinaSolid-Black.ttf")}')}
@font-face{font-family:Cav;src:url('${staticFile("fonts/CaveatBrush-Regular.ttf")}')}
@font-face{font-family:Pat;src:url('${staticFile("fonts/PatrickHand-Regular.ttf")}')}
`;
/** Londrina = letreiros/títulos; Caveat Brush = anotações à mão; Patrick Hand = texto corrido pequeno. */
export const FONTE = { titulo: "Lon", mao: "Cav", corrido: "Pat" } as const;

/**
 * Filtros do estilo. `ferver`: troca a semente da tinta a cada 4 quadros (efeito "linha fervendo" de animação
 * feita à mão — usar em personagens/objetos; deixar false em fundos grandes para não cansar).
 */
export const TintaDefs: React.FC<{ ferver?: boolean }> = ({ ferver = true }) => {
  const f = useCurrentFrame();
  const seed = ferver ? 3 + (Math.floor(f / 4) % 3) : 3;
  return (
    <defs>
      <style>{FONTES_CSS}</style>
      <filter id="tinta" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={seed} result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale={4.5} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="tintaFixa" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={3} result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale={4.5} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="aguada" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves={3} seed={5} result="t1" />
        <feDisplacementMap in="SourceGraphic" in2="t1" scale={22} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={4} seed={11} result="t2" />
        <feColorMatrix in="t2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.1 0 0 0 0.22" result="m" />
        <feComposite in="d" in2="m" operator="in" />
      </filter>
      <filter id="ceu" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves={3} seed={5} result="t1" />
        <feDisplacementMap in="SourceGraphic" in2="t1" scale={30} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves={4} seed={17} result="t2" />
        <feColorMatrix in="t2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.4 0 0 0 0.68" result="m" />
        <feComposite in="d" in2="m" operator="in" />
      </filter>
      <filter id="papel" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves={5} seed={21} result="a" />
        <feColorMatrix in="a" type="matrix" values="0.32 0 0 0 0.80  0.32 0 0 0 0.76  0.32 0 0 0 0.70  0 0 0 0 1" />
      </filter>
      <filter id="fibra" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves={2} seed={8} result="f" />
        <feColorMatrix in="f" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.1  0.75 0 0 0 -0.36" />
      </filter>
      <radialGradient id="borda" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.6" stopColor="#fff" stopOpacity={0} />
        <stop offset="1" stopColor="#7a5530" stopOpacity={0.55} />
      </radialGradient>
    </defs>
  );
};

/** Sempre a ÚLTIMA camada da arte: papel em multiply + fibras + borda queimada. */
export const PapelPorCima: React.FC = () => (
  <g pointerEvents="none">
    <rect width="1920" height="1080" filter="url(#papel)" style={{ mixBlendMode: "multiply" }} />
    <rect width="1920" height="1080" filter="url(#fibra)" />
    <rect width="1920" height="1080" fill="url(#borda)" style={{ mixBlendMode: "multiply" }} />
  </g>
);

/** Aguada: grupo de cor com borda irregular e granulação, em multiply sobre o papel. */
export const Aguada: React.FC<{ children: React.ReactNode; ceu?: boolean; multiply?: boolean }> = ({ children, ceu, multiply = true }) => (
  <g filter={`url(#${ceu ? "ceu" : "aguada"})`} style={multiply ? { mixBlendMode: "multiply" } : undefined}>{children}</g>
);

/** Hachura à mão (sombra). Determinística por `seed`. Passe o id de um clipPath da forma sombreada. */
export const Hachura: React.FC<{
  clip: string; x0: number; y0: number; x1: number; y1: number;
  ang?: number; gap?: number; sw?: number; op?: number; seed?: number;
}> = ({ clip, x0, y0, x1, y1, ang = -35, gap = 11, sw = LINHA.hachura, op = 0.6, seed = 1 }) => {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0);
  const a = (ang * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const linhas: string[] = [];
  for (let k = -L / 2; k < L / 2; k += gap * (0.8 + rnd() * 0.4)) {
    const ox = cx + nx * k, oy = cy + ny * k, a0 = -L / 2 + rnd() * 30, a1 = L / 2 - rnd() * 30, j = rnd() * 3 - 1.5;
    linhas.push(`M${(ox + dx * a0).toFixed(1)} ${(oy + dy * a0).toFixed(1)} L${(ox + dx * a1 + nx * j).toFixed(1)} ${(oy + dy * a1 + ny * j).toFixed(1)}`);
  }
  const rid = `${clip}-h${seed}`;
  return (
    <g>
      <clipPath id={rid}><rect x={Math.min(x0, x1)} y={Math.min(y0, y1)} width={Math.abs(x1 - x0)} height={Math.abs(y1 - y0)} /></clipPath>
      <g clipPath={`url(#${clip})`}>
        <g clipPath={`url(#${rid})`}>
          <path d={linhas.join(" ")} stroke={COR.tinta} strokeWidth={sw} strokeLinecap="round" opacity={op} fill="none" />
        </g>
      </g>
    </g>
  );
};

const entra = (f: number, fps: number, de: number) => spring({ frame: f - de, fps, config: { damping: 14, stiffness: 160 } });

/** Selo preto com número + faixa de letreiro (canto sup. esquerdo). Entra com mola quando `de` (quadro) chega. */
export const Letreiro: React.FC<{ n: number | string; texto: string; de?: number }> = ({ n, texto, de = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = entra(f, fps, de);
  const larg = 64 + texto.length * 27.5;
  return (
    <g filter="url(#tinta)" transform={`rotate(-2 300 100) translate(${interpolate(k, [0, 1], [-60, 0])} 0)`} opacity={Math.min(1, k * 1.5)}>
      <path d="M58 44 L156 40 L160 140 L54 144 Z" fill={COR.tinta} />
      <text x={107} y={126} fontFamily={FONTE.titulo} fontSize={96} fill={COR.papel} textAnchor="middle">{n}</text>
      <path d={`M166 56 L${166 + larg} 50 L${136 + larg} 92 L${170 + larg} 132 L166 136 Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <text x={190} y={116} fontFamily={FONTE.titulo} fontSize={58} fill={COR.tinta} letterSpacing={1}>{texto}</text>
    </g>
  );
};

/** Rastreador de progresso (HUD de retenção): "5 coisas sobre o céu ●●○○○". O último feito "pinga" ao acender. */
export const Rastreador: React.FC<{ total: number; feitos: number; rotulo: string; x?: number; y?: number; acendeEm?: number }> = ({
  total, feitos, rotulo, x = 64, y = 206, acendeEm = 0,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulo = entra(f, fps, acendeEm);
  const x0 = x + rotulo.length * 14.6 + 30;
  const x1 = x0 + (total - 1) * 44 + 30;
  return (
    <g filter="url(#tinta)">
      {/* cartão de papel por trás: o texto não some em fundo escuro */}
      <path d={`M${x - 22} ${y - 50} L${x1 + 4} ${y - 54} L${x1 + 8} ${y + 22} L${x - 18} ${y + 26} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4.5} strokeLinejoin="round" />
      <text x={x} y={y} fontFamily={FONTE.mao} fontSize={40} fill={COR.tinta}>{rotulo}</text>
      {Array.from({ length: total }, (_, i) => {
        const cheio = i < feitos;
        const ultimo = i === feitos - 1;
        const r = ultimo ? 14 * interpolate(pulo, [0, 1], [1.6, 1]) : 14;
        return <circle key={i} cx={x0 + i * 44} cy={y - 13} r={r} fill={cheio && (!ultimo || pulo > 0.05) ? COR.verm : COR.papelClaro} stroke={COR.tinta} strokeWidth={3.5} />;
      })}
    </g>
  );
};

/** Carimbo vermelho da referência bíblica (canto inf. direito). Bate na tela (escala 1.4 → 1). */
export const Carimbo: React.FC<{ texto: string; de?: number; x?: number; y?: number }> = ({ texto, de = 0, x = 1742, y = 990 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = entra(f, fps, de);
  const w = 60 + texto.length * 26;
  const s = interpolate(k, [0, 1], [1.4, 1]);
  return (
    <g filter="url(#tinta)" opacity={Math.min(1, k * 2)} transform={`translate(${x} ${y}) rotate(-4) scale(${s})`}>
      <path d={`M${-w / 2} -40 L${w / 2} -44 L${w / 2 + 4} 40 L${-w / 2 - 4} 44 Z`} fill="none" stroke={COR.verm} strokeWidth={5} />
      <path d={`M${-w / 2 + 10} -31 L${w / 2 - 10} -34 L${w / 2 - 6} 31 L${-w / 2 + 6} 34 Z`} fill="none" stroke={COR.verm} strokeWidth={2} />
      <text x={0} y={20} fontFamily={FONTE.titulo} fontSize={58} fill={COR.verm} textAnchor="middle" letterSpacing={2}>{texto}</text>
    </g>
  );
};

/** Anotação escrita à mão (número/medida) — ex.: "2.200 km" + "de altura!". Aparece com wipe da esquerda. */
export const Nota: React.FC<{ x: number; y: number; grande: string; pequena?: string; de?: number; cor?: string; rot?: number }> = ({
  x, y, grande, pequena, de = 0, cor = COR.verm, rot = -5,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = entra(f, fps, de);
  const id = `nota-${x}-${y}`;
  return (
    <g filter="url(#tinta)" transform={`rotate(${rot} ${x + 100} ${y})`}>
      <clipPath id={id}><rect x={x - 20} y={y - 100} width={interpolate(k, [0, 1], [0, 560])} height={180} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <text x={x} y={y} fontFamily={FONTE.mao} fontSize={84} fill={cor}>{grande}</text>
        {pequena && <text x={x + 20} y={y + 52} fontFamily={FONTE.mao} fontSize={46} fill={COR.tinta}>{pequena}</text>}
      </g>
    </g>
  );
};

/** X vermelho riscado à mão sobre a "ideia errada" (gancho "Esquece."). Desenha os 2 traços em sequência. */
export const XErrado: React.FC<{ cx: number; cy: number; tam?: number; de?: number }> = ({ cx, cy, tam = 220, de = 0 }) => {
  const f = useCurrentFrame();
  const p1 = interpolate(f - de, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = interpolate(f - de, [5, 11], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const L = tam * 1.5;
  const h = tam / 2;
  return (
    <g filter="url(#tinta)" stroke={COR.verm} strokeWidth={22} strokeLinecap="round" fill="none">
      <path d={`M${cx - h} ${cy - h} L${cx + h} ${cy + h}`} strokeDasharray={L} strokeDashoffset={L * (1 - p1)} />
      <path d={`M${cx + h} ${cy - h} L${cx - h} ${cy + h}`} strokeDasharray={L} strokeDashoffset={L * (1 - p2)} />
    </g>
  );
};

/** Etiqueta de conceito: faixa de papel com contorno de tinta e texto em Londrina; entra com mola. */
export const Etiqueta: React.FC<{ x: number; y: number; texto: string; de?: number; tam?: number; cor?: string; fundo?: string; rot?: number; ancora?: "start" | "middle" }> = ({
  x, y, texto, de = 0, tam = 56, cor = COR.tinta, fundo = COR.papelClaro, rot = -2, ancora = "middle",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < de) return null;
  const k = entra(f, fps, de);
  const w = texto.length * tam * 0.5 + tam * 0.9;
  const h = tam * 1.3;
  const x0 = ancora === "middle" ? -w / 2 : 0;
  return (
    <g filter="url(#tinta)" transform={`translate(${x} ${y}) rotate(${rot}) scale(${interpolate(k, [0, 1], [0.6, 1])})`} opacity={Math.min(1, k * 2)}>
      <path d={`M${x0 - 4} ${-h / 2 + 3} L${x0 + w + 2} ${-h / 2 - 2} L${x0 + w + 5} ${h / 2 + 1} L${x0 - 2} ${h / 2 + 4} Z`} fill={fundo} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <text x={x0 + w / 2} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor="middle" letterSpacing={1}>{texto}</text>
    </g>
  );
};
