// CORPO EM GUERRA — base visual do nicho "corpo humano" (dez/2026).
// Herda do mascote v2 o que dá certo (cabeça grande, olho de bolinha com brilho, bochecha rosa, linha única escura,
// cor chapada) e acrescenta volume de "boneco de vinil": cada massa tem 1 sombra em crescente (embaixo/direita)
// e 1 brilho (em cima/esquerda). Ácido e luzes de alarme são os únicos emissivos (podem brilhar).
// Tudo é função do tempo `a` (segundos). Personagens: pés na origem (0,0), altura ≈ 300 unidades em escala 1.
import React, { useId } from "react";
import { staticFile } from "remotion";
export { acao, amassa, estica, veloc, congela, parado, tremor, arco, balanco, SS } from "../estilo/dinamica";

export type Pt = [number, number];
export const FPS = 30;

/** Paleta do nicho. Cada cor tem base / sombra / brilho. */
export const C = {
  linha: "#2a1420",
  linhaLonge: "#7a4f5e",
  branco: "#fffaf3",
  rosaBochecha: "#ff8fa3",
  bocaDentro: "#8c1f33",
  lingua: "#ff7b8c",
  // mascote GLÓBI (hemácia)
  globi: "#ef3b45", globiS: "#b71f33", globiB: "#ff8a8a", globiMiolo: "#d92a3a",
  // BUCHO (estômago)
  bucho: "#f7a1ad", buchoS: "#d9707f", buchoB: "#ffd2d7", buchoDobra: "#c75a6c",
  // GOTA (ácido clorídrico) — emissivo
  acido: "#a6f23a", acidoS: "#5fb51c", acidoB: "#eaffb0", acidoBrilho: "#c8ff4d", acidoEscuro: "#2f6b12",
  // capacete / amarelo de obra
  amarelo: "#ffc93c", amareloS: "#e09a12", amareloB: "#fff0b0",
  // MUCO (escudo) — translúcido
  muco: "#7fd8f5", mucoS: "#3fa6d6", mucoB: "#e4f8ff",
  // CARNE / parede do estômago
  carne: "#e8707e", carneS: "#b84559", carneB: "#ffb0b8", carneFundo: "#7a2236",
  // cérebro
  miolo: "#f6b3cf", mioloS: "#d97aa6", mioloB: "#ffe0ee",
  // coração
  coracao: "#e5333f", coracaoS: "#a81d2e", coracaoB: "#ff8888", veia: "#4f7fd9", veiaS: "#2f55a8",
  // micróbio
  microbio: "#9b5de5", microbioS: "#6a35b0", microbioB: "#d3b3ff",
  // genéricos
  azul: "#4aa3ff", azulS: "#2a6fd1", roxo: "#3a1d4f", laranja: "#ff8a2a", verm: "#ff3b3b",
  metal: "#b9c3cf", metalS: "#7b8796", metalB: "#f2f6fb", borracha: "#3a3640", borrachaS: "#24212a", borrachaB: "#6d6878",
  pele: "#ffcfa8", peleS: "#e7a57d", peleB: "#ffe7d1",
} as const;

export const SW = 5; // espessura da linha principal (escala 1)
export const SWD = 3.2; // detalhe

export const FONTES_CORPO = `
@font-face{font-family:Lon;src:url('${staticFile("fonts/LondrinaSolid-Black.ttf")}')}
@font-face{font-family:Mon;src:url('${staticFile("fonts/montserrat-latin-800-normal.woff2")}') format('woff2');font-weight:800}
@font-face{font-family:Mon;src:url('${staticFile("fonts/montserrat-latin-ext-800-normal.woff2")}') format('woff2');font-weight:800;unicode-range:U+0100-024F}
@font-face{font-family:Cav;src:url('${staticFile("fonts/CaveatBrush-Regular.ttf")}')}
`;
export const FONTE = { titulo: "Lon", legenda: "Mon", mao: "Cav" } as const;

export const c01 = (x: number) => Math.min(1, Math.max(0, x));
export const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
/** interpola v0→v1 entre t0 e t1 com easing (padrão smoothstep) */
export const ir = (a: number, t0: number, t1: number, v0: number, v1: number, ease: (x: number) => number = suave) =>
  v0 + (v1 - v0) * ease(c01((a - t0) / (t1 - t0)));
export const suave = (x: number) => x * x * (3 - 2 * x);
export const saida = (x: number) => 1 - Math.pow(1 - x, 3);
export const entrada = (x: number) => x * x * x;
/** mola: 0 → 1 com passa-do-ponto (pop de entrada) */
export const mola = (a: number, t: number, rig = 9, amort = 5.5) => {
  if (a < t) return 0;
  const s = a - t;
  return 1 - Math.exp(-amort * s) * Math.cos(rig * s);
};
/** gerador pseudo-aleatório determinístico */
export const rng = (seed: number) => {
  let s = Math.abs(Math.floor(seed * 9973)) % 2147483647 || 1;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
};
export const ruido = (x: number, seed = 0) => {
  const i = Math.floor(x), f = x - i;
  const h = (n: number) => { const v = Math.sin((n + seed * 131.7) * 127.1) * 43758.5453; return v - Math.floor(v); };
  return lerp(h(i), h(i + 1), suave(f)) * 2 - 1;
};
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** piscada: 0 aberto … 1 fechado. Intervalos 1,8–4,2 s, 4 quadros, por semente. */
export const piscar = (a: number, seed = 1) => {
  let t = 0.6 + (seed % 7) * 0.31;
  const r = rng(seed + 3);
  while (t < a - 0.2) t += 1.8 + r() * 2.4;
  let k = 0;
  // olha a piscada anterior também
  for (const tp of [t, t - 0]) { const d = a - tp + 0.067; if (d >= 0 && d < 0.134) k = Math.max(k, 1 - Math.abs(d - 0.067) / 0.067); }
  return c01(k * 1.3);
};
/** respiração: escala vertical do corpo (pivô nos pés) */
export const respira = (a: number, seed = 0, amp = 0.018, vel = 2.2) => 1 + amp * Math.sin(a * vel + seed);
/** boca falando entre t0 e t1 (0..1); null fora */
export const tagarela = (a: number, t0: number, t1: number, vel = 15) =>
  a >= t0 && a <= t1 ? 0.25 + 0.75 * Math.abs(Math.sin((a - t0) * vel)) * (0.6 + 0.4 * Math.abs(Math.sin((a - t0) * vel * 0.37))) : 0;

/* ------------------------------------------------------------------ DEFS */
/** filtros do nicho; pôr uma vez no <svg> raiz */
export const DefsCorpo: React.FC = () => (
  <defs>
    <style>{FONTES_CORPO}</style>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={14} /></filter>
    <filter id="glowP" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={6} /></filter>
    <filter id="glowG" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={40} /></filter>
    <filter id="borrao" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={3} /></filter>
    <filter id="desfoque" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={9} /></filter>
    <radialGradient id="vinheta" cx="50%" cy="50%" r="75%">
      <stop offset="55%" stopColor="#000" stopOpacity={0} />
      <stop offset="100%" stopColor="#1a0610" stopOpacity={0.55} />
    </radialGradient>
  </defs>
);

/** id único e válido em url(#…) */
export const useUid = (p = "u") => p + useId().replace(/[^a-zA-Z0-9]/g, "");

/* ------------------------------------------------------------------ MASSA (boneco de vinil) */
/**
 * Forma com volume: base + sombra em crescente (deslocada para baixo/direita, recortada) + brilho + contorno.
 * `luz` = deslocamento da sombra (px). `brilho` = elipse de brilho [cx, cy, rx, ry, rot] em coordenadas da forma.
 * `children` são desenhados dentro (recortados): manchas, dobras, estampas.
 */
export const Massa: React.FC<{
  d: string; cor: string; sombra?: string; brilho?: [number, number, number, number, number?] | null; corBrilho?: string;
  luz?: number; sw?: number; linha?: string; children?: React.ReactNode; opBrilho?: number; op?: number;
}> = ({ d, cor, sombra, brilho, corBrilho = "#fff", luz = 16, sw = SW, linha = C.linha, children, opBrilho = 0.55, op = 1 }) => {
  const id = useUid("m");
  return (
    <g opacity={op}>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={sombra ?? cor} />
      <g clipPath={`url(#${id})`}>
        {sombra && <path d={d} fill={cor} transform={`translate(${-luz * 0.75} ${-luz})`} />}
        {children}
        {brilho && <ellipse cx={brilho[0]} cy={brilho[1]} rx={brilho[2]} ry={brilho[3]} transform={`rotate(${brilho[4] ?? -25} ${brilho[0]} ${brilho[1]})`} fill={corBrilho} opacity={opBrilho} />}
      </g>
      {sw > 0 && <path d={d} fill="none" stroke={linha} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
};

/** traço solto (dobra, risco de expressão) */
export const Risco: React.FC<{ d: string; sw?: number; cor?: string; op?: number }> = ({ d, sw = SWD, cor = C.linha, op = 1 }) => (
  <path d={d} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" opacity={op} />
);

/** curva quadrática de membro: de → ate, com barriga `curva` para o `lado` */
export const curva = (de: Pt, ate: Pt, k: number, lado: number) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2;
  const px = -(ate[1] - de[1]) * lado, py = (ate[0] - de[0]) * lado;
  const c: Pt = [mx + px * k, my + py * k];
  return { d: `M${f1(de[0])} ${f1(de[1])} Q${f1(c[0])} ${f1(c[1])} ${f1(ate[0])} ${f1(ate[1])}`, c, ang: (Math.atan2(ate[1] - c[1], ate[0] - c[0]) * 180) / Math.PI };
};

/** membro de "macarrão" (braço/perna) com contorno */
export const Membro: React.FC<{ de: Pt; ate: Pt; larg?: number; cor: string; k?: number; lado?: number; sw?: number }> = ({ de, ate, larg = 15, cor, k = 0.18, lado = 1, sw = SW }) => {
  const { d } = curva(de, ate, k, lado);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={C.linha} strokeWidth={larg + sw * 2} />
      <path d={d} stroke={cor} strokeWidth={larg} />
    </g>
  );
};

/** mão de luva/bolinha (com polegar). `ang` = direção do braço (graus); o dedo (se houver) aponta nessa direção.
 *  `lado` 1/−1 espelha o polegar. `fecha` 0 aberta … 1 punho (polegar encolhe). */
export const Mao: React.FC<{ x: number; y: number; ang?: number; r?: number; cor: string; sombra?: string; lado?: number; fecha?: number; dedo?: boolean }> = ({ x, y, ang = 0, r = 15, cor, sombra, lado = 1, fecha = 0.5, dedo }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(1 ${lado})`}>
    {dedo && <Massa d={`M${r * 0.2} ${-r * 0.36} L${r * 1.75} ${-r * 0.36} A${r * 0.36} ${r * 0.36} 0 0 1 ${r * 1.75} ${r * 0.36} L${r * 0.2} ${r * 0.36} Z`} cor={cor} sombra={sombra} luz={3} brilho={null} sw={SW * 0.8} />}
    <Massa d={`M${-r} 0 A${r} ${r * 0.95} 0 1 1 ${r} 0 A${r} ${r * 0.95} 0 1 1 ${-r} 0 Z`} cor={cor} sombra={sombra} luz={r * 0.35} brilho={[-r * 0.3, -r * 0.4, r * 0.35, r * 0.22]} sw={SW * 0.9} />
    <g transform={`translate(${r * (0.25 - fecha * 0.2)} ${-r * 0.92}) rotate(${-30 + fecha * 25})`}>
      <Massa d={`M${-r * 0.42} 0 A${r * 0.42} ${r * 0.3} 0 1 1 ${r * 0.42} 0 A${r * 0.42} ${r * 0.3} 0 1 1 ${-r * 0.42} 0 Z`} cor={cor} sombra={sombra} luz={2} brilho={null} sw={SW * 0.8} />
    </g>
  </g>
);

/** sombra de contato no chão */
export const SombraChao: React.FC<{ rx?: number; op?: number; y?: number }> = ({ rx = 90, op = 0.22, y = 4 }) => (
  <ellipse cx={0} cy={y} rx={rx} ry={rx * 0.16} fill="#3a0d1f" opacity={op} />
);

/* ------------------------------------------------------------------ ROSTO */
export type Expr =
  | "neutro" | "feliz" | "ri" | "fala" | "surpresa" | "medo" | "bravo" | "triste" | "maroto" | "tonto" | "determinado" | "piscadinha" | "nojo" | "sono" | "panico";

export type RostoProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; tam?: number; dist?: number; vira?: number;
  corBochecha?: string | null; corLinha?: string; dentes?: boolean; presas?: boolean; corBoca?: string; semBoca?: boolean; brilhoOlho?: boolean; corOlho?: string; pele?: string;
};

/** Olho de bolinha com 2 brilhos; surpresa/medo/pânico viram olho branco com pupila pequena. */
const Olho: React.FC<{ x: number; y: number; r: number; expr: Expr; olhar: Pt; pisca: number; lado: number; cor: string; brilho: boolean; linha: string; pele: string }> = ({ x, y, r, expr, olhar, pisca, lado, cor, brilho, linha, pele }) => {
  const [gx, gy] = olhar;
  if (expr === "ri" || expr === "feliz" && pisca > 0.95)
    return <Risco d={`M${x - r} ${y + r * 0.25} Q${x} ${y - r * 1.25} ${x + r} ${y + r * 0.25}`} sw={r * 0.42} cor={linha} />;
  if (expr === "piscadinha" && lado > 0)
    return <Risco d={`M${x - r} ${y} Q${x} ${y - r * 0.9} ${x + r} ${y}`} sw={r * 0.42} cor={linha} />;
  if (expr === "tonto") {
    const pts = Array.from({ length: 22 }, (_, i) => { const t = i / 21, g = t * Math.PI * 4.2 + lado; return `${x + Math.cos(g) * r * t}, ${y + Math.sin(g) * r * t}`; }).join(" ");
    return <polyline points={pts} fill="none" stroke={linha} strokeWidth={r * 0.26} strokeLinecap="round" />;
  }
  if (expr === "sono") return <Risco d={`M${x - r} ${y + r * 0.1} Q${x} ${y + r * 0.6} ${x + r} ${y + r * 0.1}`} sw={r * 0.38} cor={linha} />;
  const arregala = expr === "surpresa" || expr === "medo" || expr === "panico";
  const ry = r * (arregala ? 1.32 : 1.18) * (1 - pisca);
  const rx = r * (arregala ? 1.08 : 0.92);
  if (pisca > 0.85) return <Risco d={`M${x - rx} ${y + r * 0.2} Q${x} ${y + r * 0.55} ${x + rx} ${y + r * 0.2}`} sw={r * 0.36} cor={linha} />;
  // pálpebras de expressão (recortes por cima)
  const palp = expr === "bravo" || expr === "determinado" ? 1 : expr === "triste" ? -1 : expr === "maroto" || expr === "nojo" ? 0.01 : 0;
  return (
    <g>
      {arregala ? (
        <g>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={C.branco} stroke={linha} strokeWidth={r * 0.22} />
          <circle cx={x + gx * r * 0.45} cy={y + gy * r * 0.45} r={r * (expr === "panico" ? 0.32 : 0.42)} fill={cor} />
          {brilho && <circle cx={x + gx * r * 0.45 - r * 0.14} cy={y + gy * r * 0.45 - r * 0.16} r={r * 0.12} fill="#fff" />}
        </g>
      ) : (
        <g>
          <ellipse cx={x + gx * r * 0.22} cy={y + gy * r * 0.2} rx={rx} ry={ry} fill={cor} />
          {brilho && <ellipse cx={x + gx * r * 0.22 - rx * 0.38} cy={y + gy * r * 0.2 - ry * 0.42} rx={r * 0.34} ry={r * 0.4 * (1 - pisca)} fill="#fff" />}
          {brilho && <circle cx={x + gx * r * 0.22 + rx * 0.35} cy={y + gy * r * 0.2 + ry * 0.42} r={r * 0.15} fill="#fff" opacity={0.9} />}
        </g>
      )}
      {palp === 1 && <path d={`M${x - r * 1.5} ${y - r * 1.6} L${x + r * 1.5} ${y - r * 1.6} L${x + r * 1.5 * lado} ${y - r * 1.6} L${x + 1.5 * r * lado} ${y - r * 0.15} L${x - 1.5 * r * lado} ${y - r * 0.95} Z`} fill={pele} />}
      {palp === 1 && <Risco d={`M${x - 1.25 * r * lado} ${y - r * 0.85} L${x + 1.25 * r * lado} ${y - r * 0.2}`} sw={r * 0.3} cor={linha} />}
      {palp === -1 && <path d={`M${x - r * 1.5} ${y - r * 1.6} L${x + r * 1.5} ${y - r * 1.6} L${x + 1.5 * r * lado} ${y - r * 0.95} L${x - 1.5 * r * lado} ${y - r * 0.25} Z`} fill={pele} />}
      {palp === 0.01 && <path d={`M${x - r * 1.5} ${y - r * 1.6} L${x + r * 1.5} ${y - r * 1.6} L${x + r * 1.5} ${y - r * 0.12} L${x - r * 1.5} ${y - r * 0.12} Z`} fill={pele} />}
      {palp === 0.01 && <Risco d={`M${x - r * 1.05} ${y - r * 0.12} L${x + r * 1.05} ${y - r * 0.12}`} sw={r * 0.3} cor={linha} />}
    </g>
  );
};

const Sobrancelha: React.FC<{ x: number; y: number; r: number; expr: Expr; lado: number; linha: string }> = ({ x, y, r, expr, lado, linha }) => {
  const sw = r * 0.34, yy = y - r * 1.75, o = x + lado * r * 0.95, i = x - lado * r * 0.8;
  switch (expr) {
    case "bravo": case "determinado": return <Risco d={`M${o} ${yy - r * 0.35} Q${x} ${yy - r * 0.1} ${i} ${yy + r * 0.55}`} sw={sw} cor={linha} />;
    case "triste": case "medo": case "panico": return <Risco d={`M${o} ${yy + r * 0.35} Q${x} ${yy - r * 0.05} ${i} ${yy - r * 0.55}`} sw={sw} cor={linha} />;
    case "surpresa": return <Risco d={`M${o} ${yy - r * 0.1} Q${x} ${yy - r * 0.75} ${i} ${yy - r * 0.2}`} sw={sw} cor={linha} />;
    case "maroto": return lado > 0 ? <Risco d={`M${o} ${yy - r * 0.55} Q${x} ${yy - r * 0.9} ${i} ${yy - r * 0.35}`} sw={sw} cor={linha} /> : <Risco d={`M${o} ${yy + r * 0.25} L${i} ${yy + r * 0.25}`} sw={sw} cor={linha} />;
    case "nojo": return <Risco d={`M${o} ${yy + r * 0.2} Q${x} ${yy + r * 0.45} ${i} ${yy + r * 0.05}`} sw={sw} cor={linha} />;
    default: return null;
  }
};

/** Boca por expressão; `boca` (0..1) abre para falar (sobrepõe a forma). */
const Boca: React.FC<{ y: number; w: number; expr: Expr; boca: number; dentes: boolean; presas: boolean; linha: string; corBoca: string }> = ({ y, w, expr, boca, dentes, presas, linha, corBoca }) => {
  const sw = w * 0.13;
  const aberta = (h: number, larg = w, sorri = 0.35) => {
    const top = y - h * sorri, bot = y + h;
    const d = `M${-larg / 2} ${y - h * 0.1} Q0 ${top + (sorri > 0 ? h * 0.5 : -h * 0.2)} ${larg / 2} ${y - h * 0.1} Q${larg * 0.45} ${bot} 0 ${bot} Q${-larg * 0.45} ${bot} ${-larg / 2} ${y - h * 0.1} Z`;
    const id = `b${Math.round(y * 10)}${Math.round(h * 10)}${Math.round(larg)}`;
    return (
      <g>
        <clipPath id={id}><path d={d} /></clipPath>
        <path d={d} fill={corBoca} />
        <g clipPath={`url(#${id})`}>
          <ellipse cx={0} cy={bot + h * 0.05} rx={larg * 0.32} ry={h * 0.42} fill={C.lingua} />
          {dentes && <rect x={-larg * 0.42} y={y - h * 0.6} width={larg * 0.84} height={h * 0.38} rx={3} fill="#fff" />}
          {presas && <path d={`M${-larg * 0.34} ${y - h * 0.2} l${larg * 0.09} ${h * 0.5} l${larg * 0.09} ${-h * 0.5} M${larg * 0.16} ${y - h * 0.2} l${larg * 0.09} ${h * 0.5} l${larg * 0.09} ${-h * 0.5}`} fill="#fff" />}
        </g>
        <path d={d} fill="none" stroke={linha} strokeWidth={sw} strokeLinejoin="round" />
      </g>
    );
  };
  if (boca > 0.05) return aberta(w * (0.18 + 0.55 * boca), w * (0.8 + 0.15 * boca), expr === "triste" || expr === "medo" ? -0.2 : 0.35);
  switch (expr) {
    case "ri": return aberta(w * 0.62, w * 1.1, 0.5);
    case "feliz": return aberta(w * 0.36, w * 0.95, 0.5);
    case "fala": return aberta(w * 0.4, w * 0.8);
    case "surpresa": return <ellipse cx={0} cy={y + w * 0.12} rx={w * 0.22} ry={w * 0.3} fill={corBoca} stroke={linha} strokeWidth={sw} />;
    case "medo": return aberta(w * 0.32, w * 0.75, -0.25);
    case "panico": return aberta(w * 0.75, w * 0.95, -0.15);
    case "bravo": return aberta(w * 0.3, w * 0.85, -0.3);
    case "determinado": return <Risco d={`M${-w * 0.38} ${y + w * 0.05} Q0 ${y - w * 0.08} ${w * 0.38} ${y - w * 0.02}`} sw={sw} cor={linha} />;
    case "triste": return <Risco d={`M${-w * 0.3} ${y + w * 0.18} Q0 ${y - w * 0.15} ${w * 0.3} ${y + w * 0.18}`} sw={sw} cor={linha} />;
    case "maroto": case "piscadinha": return <Risco d={`M${-w * 0.4} ${y} Q${w * 0.05} ${y + w * 0.32} ${w * 0.45} ${y - w * 0.15}`} sw={sw} cor={linha} />;
    case "tonto": return <Risco d={`M${-w * 0.4} ${y} q${w * 0.2} ${-w * 0.2} ${w * 0.4} 0 q${w * 0.2} ${w * 0.2} ${w * 0.4} 0`} sw={sw} cor={linha} />;
    case "nojo": return <Risco d={`M${-w * 0.4} ${y + w * 0.05} q${w * 0.2} ${-w * 0.15} ${w * 0.4} 0 q${w * 0.2} ${w * 0.15} ${w * 0.4} -${w * 0.08}`} sw={sw} cor={linha} />;
    case "sono": return <ellipse cx={0} cy={y + w * 0.1} rx={w * 0.12} ry={w * 0.14} fill={corBoca} stroke={linha} strokeWidth={sw * 0.8} />;
    default: return <Risco d={`M${-w * 0.32} ${y - w * 0.04} Q0 ${y + w * 0.26} ${w * 0.32} ${y - w * 0.04}`} sw={sw} cor={linha} />;
  }
};

/**
 * Rosto completo centrado em (0,0) = ponto entre os olhos. `tam` = raio do olho. `vira` (−1…1) desloca e estreita
 * o rosto para dar 3/4. `pele` = cor atrás dos olhos (pálpebra de expressão).
 */
export const Rosto: React.FC<RostoProps> = ({
  expr = "neutro", olhar = [0, 0], pisca = 0, boca = 0, tam = 13, dist = 2.6, vira = 0, corBochecha = C.rosaBochecha,
  corLinha = C.linha, dentes = true, presas = false, corBoca = C.bocaDentro, semBoca, brilhoOlho = true, corOlho = C.linha, pele = C.bucho,
}) => {
  const r = tam, dx = r * dist * 0.5;
  const sh = vira * r * 1.4, esq = 1 - Math.abs(vira) * 0.28;
  const xE = sh - dx * esq * (vira < 0 ? 0.85 : 1), xD = sh + dx * esq * (vira > 0 ? 0.85 : 1);
  const rE = r * (vira > 0 ? 1 - vira * 0.12 : 1), rD = r * (vira < 0 ? 1 + vira * 0.12 : 1);
  const p = expr === "piscadinha" ? 0 : pisca;
  return (
    <g>
      {corBochecha && <ellipse cx={xE - r * 0.5} cy={r * 1.55} rx={r * 0.95} ry={r * 0.55} fill={corBochecha} opacity={0.7} />}
      {corBochecha && <ellipse cx={xD + r * 0.5} cy={r * 1.55} rx={r * 0.95} ry={r * 0.55} fill={corBochecha} opacity={0.7} />}
      <Olho x={xE} y={0} r={rE} expr={expr} olhar={olhar} pisca={p} lado={-1} cor={corOlho} brilho={brilhoOlho} linha={corLinha} pele={pele} />
      <Olho x={xD} y={0} r={rD} expr={expr} olhar={olhar} pisca={expr === "piscadinha" ? 1 : p} lado={1} cor={corOlho} brilho={brilhoOlho} linha={corLinha} pele={pele} />
      <Sobrancelha x={xE} y={0} r={rE} expr={expr} lado={-1} linha={corLinha} />
      <Sobrancelha x={xD} y={0} r={rD} expr={expr} lado={1} linha={corLinha} />
      {!semBoca && <g transform={`translate(${sh * 1.15} 0)`}><Boca y={r * 2.1} w={r * 2.3} expr={expr} boca={boca} dentes={dentes} presas={presas} linha={corLinha} corBoca={corBoca} /></g>}
    </g>
  );
};

/* ------------------------------------------------------------------ REAÇÕES / FX simples de personagem */
/** gota de suor */
export const Suor: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -16 C6 -6 10 0 10 6 A10 10 0 0 1 -10 6 C-10 0 -6 -6 0 -16 Z" fill="#bfeaff" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={-3} cy={4} rx={2.5} ry={4} fill="#fff" />
  </g>
);
/** risquinhos de susto/ênfase em volta de um ponto */
export const Risquinhos: React.FC<{ x: number; y: number; r?: number; ang?: number; n?: number; sw?: number; cor?: string }> = ({ x, y, r = 50, ang = -90, n = 3, sw = 5, cor = C.linha }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const g = ((ang + (i - (n - 1) / 2) * 32) * Math.PI) / 180;
      return <Risco key={i} d={`M${x + Math.cos(g) * r} ${y + Math.sin(g) * r} L${x + Math.cos(g) * (r + 24)} ${y + Math.sin(g) * (r + 24)}`} sw={sw} cor={cor} />;
    })}
  </g>
);

/* ------------------------------------------------------------------ CÂMERA */
export type Cam = { z?: number; x?: number; y?: number; rot?: number }; // z = zoom; (x,y) = ponto do mundo no centro da tela
/** Câmera 2D: mostra o ponto (x,y) no centro da tela 1920x1080 com zoom z e rotação rot (graus). */
export const Camera: React.FC<{ cam: Cam; tremor?: Pt; children: React.ReactNode }> = ({ cam, tremor = [0, 0], children }) => {
  const { z = 1, x = 960, y = 540, rot = 0 } = cam;
  return <g transform={`translate(${960 + tremor[0]} ${540 + tremor[1]}) rotate(${rot}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};
/** interpola câmeras */
export const camEntre = (a: number, t0: number, t1: number, c0: Cam, c1: Cam, ease = suave): Cam => {
  const k = ease(c01((a - t0) / (t1 - t0)));
  return { z: lerp(c0.z ?? 1, c1.z ?? 1, k), x: lerp(c0.x ?? 960, c1.x ?? 960, k), y: lerp(c0.y ?? 540, c1.y ?? 540, k), rot: lerp(c0.rot ?? 0, c1.rot ?? 0, k) };
};
/** posiciona um filho em (x,y) com escala s, espelho e rotação */
export const Em: React.FC<{ x: number; y: number; s?: number; sx?: number; rot?: number; op?: number; children: React.ReactNode }> = ({ x, y, s = 1, sx = 1, rot = 0, op = 1, children }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s * sx} ${s})`} opacity={op}>{children}</g>
);
