// CENÁRIOS — utilitários comuns (só usados pelos cenários de src/corpo/cenarios).
// Fita (prega de carne em curva), caminho suave por Catmull-Rom, gota escorrendo, parafuso, faixa zebrada,
// moldura de quadro para as folhas e a câmera de paralaxe por camada.
import React from "react";
import { C, Cam, Massa, Pt, useUid } from "../base";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** Câmera de uma CAMADA para paralaxe: k=1 acompanha a câmera; k<1 (fundo) anda e aproxima menos; k>1 (frente) anda mais.
 *  Uso: <Camera cam={camCamada(cam, 0.55)}><EstomagoFundo/></Camera> … <Camera cam={camCamada(cam, 1.3)}><EstomagoFrente/></Camera> */
export const camCamada = (cam: Cam, k: number): Cam => ({
  z: 1 + ((cam.z ?? 1) - 1) * k,
  x: 960 + ((cam.x ?? 960) - 960) * k,
  y: 540 + ((cam.y ?? 540) - 540) * k,
  rot: (cam.rot ?? 0) * Math.min(1, k),
});

/** ponto numa cúbica de 4 pontos */
export const bez = (p: Pt[], t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
    u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1],
  ];
};
/** tangente (normalizada) numa cúbica */
export const bezT = (p: Pt[], t: number): Pt => {
  const u = 1 - t;
  const dx = 3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
  const dy = 3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
  const l = Math.hypot(dx, dy) || 1;
  return [dx / l, dy / l];
};

/** caminho suave (Catmull-Rom → Bézier) passando pelos pontos */
export const curvaPor = (pts: Pt[], fechado = true, k = 1): string => {
  const n = pts.length;
  const P = (i: number) => (fechado ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  const m = fechado ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${f1(p1[0] + ((p2[0] - p0[0]) / 6) * k)} ${f1(p1[1] + ((p2[1] - p0[1]) / 6) * k)} ${f1(p2[0] - ((p3[0] - p1[0]) / 6) * k)} ${f1(p2[1] - ((p3[1] - p1[1]) / 6) * k)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return fechado ? d + " Z" : d;
};

/** linha (aberta) por pontos, suave */
export const linhaPor = (pts: Pt[]) => curvaPor(pts, false);

/**
 * Fita ao longo de uma cúbica `p` com largura `w` afinando nas pontas.
 * `desl` desloca a fita na normal (negativo = para "cima" da curva), `perfil` controla a ponta (0,3 bem redonda … 1 fina).
 * Devolve o contorno fechado e as bordas (cima = lado da normal que aponta para y negativo quando a curva vai p/ direita).
 */
export const fita = (p: Pt[], w: number, o: { n?: number; desl?: number; perfil?: number; t0?: number; t1?: number; onda?: (t: number) => number } = {}) => {
  const { n = 22, desl = 0, perfil = 0.5, t0 = 0, t1 = 1, onda } = o;
  const cima: Pt[] = [], baixo: Pt[] = [], centro: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    const c = bez(p, t), tg = bezT(p, t);
    const nr: Pt = [tg[1], -tg[0]];
    const ww = (w / 2) * Math.pow(Math.max(0.0001, Math.sin(Math.PI * (0.02 + 0.96 * (i / n)))), perfil) * (onda ? onda(t) : 1);
    const cc: Pt = [c[0] + nr[0] * desl, c[1] + nr[1] * desl];
    centro.push(cc);
    cima.push([cc[0] + nr[0] * ww, cc[1] + nr[1] * ww]);
    baixo.push([cc[0] - nr[0] * ww, cc[1] - nr[1] * ww]);
  }
  return { d: curvaPor([...cima, ...baixo.slice().reverse()], true), cima, baixo, centro };
};

export type PaletaCarne = { cor: string; sombra: string; brilho: string; linha: string; sw: number; mancha: string };
/** carne do plano do meio (cor cheia, linha escura) */
export const CARNE_MEIO: PaletaCarne = { cor: C.carne, sombra: C.carneS, brilho: C.carneB, linha: C.linha, sw: 5, mancha: "#c9506a" };
/** carne do fundo: mais escura, dessaturada, linha clara */
export const CARNE_FUNDO: PaletaCarne = { cor: "#ad5267", sombra: "#863a50", brilho: "#d4808f", linha: C.linhaLonge, sw: 3.5, mancha: "#9d4a5f" };
/** carne muito longe (teto/arcos lá atrás) */
export const CARNE_LONGE: PaletaCarne = { cor: "#94475d", sombra: "#75354b", brilho: "#b8707f", linha: "#8a5868", sw: 3, mancha: "#844055" };
/** carne da frente (passa perto da câmera): escura, em contraluz */
export const CARNE_PERTO: PaletaCarne = { cor: "#a93d55", sombra: "#7a2238", brilho: "#e8899a", linha: C.linha, sw: 7, mancha: "#8e2d45" };

/**
 * PREGA (ruga grossa de carne): fita em vinil com sombra em crescente, faixa de brilho úmido em cima,
 * pontinhos especulares, manchas pintadas e luz de borda verde (o lago de ácido ilumina por baixo).
 */
export const Prega: React.FC<{
  p: Pt[]; w: number; pal?: PaletaCarne; luz?: number; a?: number; seed?: number; rim?: number; molhado?: number; manchas?: number;
  pingos?: number[]; /** posições t (0..1) de onde escorrem gotas pela borda de baixo */ compPingo?: number; vive?: number; /** respira (0..1) */
  perfil?: number; /** afinamento das pontas: 0,1 quase reta … 1 bem fina */
}> = ({ p, w, pal = CARNE_MEIO, luz, a = 0, seed = 1, rim = 0, molhado = 1, manchas = 3, pingos = [], compPingo = 120, vive = 0.5, perfil = 0.5 }) => {
  const onda = vive > 0 ? (t: number) => 1 + 0.06 * vive * Math.sin(a * 1.4 + t * 5 + seed) : undefined;
  const F = fita(p, w, { onda, perfil });
  const brilhoF = fita(p, w * 0.2, { desl: w * 0.2, perfil: 0.9, t0: 0.08, t1: 0.86, n: 14 });
  const r = seededList(seed, 12);
  const L = luz ?? Math.max(6, w * 0.22);
  return (
    <g>
      <Massa d={F.d} cor={pal.cor} sombra={pal.sombra} luz={L} brilho={null} linha={pal.linha} sw={pal.sw}>
        {Array.from({ length: manchas }, (_, i) => {
          const t = 0.15 + r[i] * 0.7, c = bez(p, t);
          return <ellipse key={i} cx={c[0] + (r[i + 3] - 0.5) * w * 0.3} cy={c[1] + (r[i + 5] - 0.3) * w * 0.25} rx={w * (0.08 + r[i + 1] * 0.1)} ry={w * (0.05 + r[i + 2] * 0.05)} fill={pal.mancha} opacity={0.5} />;
        })}
        {molhado > 0 && <path d={brilhoF.d} fill={pal.brilho} opacity={0.55 * molhado} />}
        {molhado > 0 && [0.22 + r[7] * 0.1, 0.5 + r[8] * 0.12].map((t, i) => {
          const c = brilhoF.centro[Math.round(t * 14)];
          return <ellipse key={i} cx={c[0]} cy={c[1]} rx={w * 0.09} ry={w * 0.045} fill="#fff" opacity={0.85 * molhado} transform={`rotate(${-15} ${c[0]} ${c[1]})`} />;
        })}
        {rim > 0 && <path d={linhaPor(F.baixo.slice(2, -2))} fill="none" stroke={C.acidoBrilho} strokeWidth={w * 0.16} opacity={rim} strokeLinecap="round" />}
      </Massa>
      {pingos.map((t, i) => {
        const c = F.baixo[Math.round(t * 22)];
        return <Gotejo key={i} x={c[0]} y={c[1] - 2} a={a} seed={seed * 7 + i * 3.1} comp={compPingo} linha={pal.linha} s={pal.sw / 5} />;
      })}
    </g>
  );
};

/** lista determinística de números 0..1 */
export const seededList = (seed: number, n: number) => {
  let s = Math.abs(Math.floor(seed * 7919 + 17)) % 2147483647 || 1;
  return Array.from({ length: n }, () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646);
};

/** GOTA ESCORRENDO: incha na borda, escorre devagar deixando rastro, solta e cai. Ciclo `per` s. */
export const Gotejo: React.FC<{ x: number; y: number; a: number; seed?: number; comp?: number; per?: number; cor?: string; linha?: string; s?: number; op?: number }> = ({
  x, y, a, seed = 1, comp = 120, per = 3.2, cor = "#ffe0e6", linha = C.linha, s = 1, op = 1,
}) => {
  const r0 = seededList(seed, 2);
  const P = per * (0.8 + r0[0] * 0.5);
  const p = (((a + r0[1] * P) / P) % 1 + 1) % 1;
  let dy = 0, k = 1, trilha = 0, alpha = 1;
  if (p < 0.3) { k = 0.3 + (p / 0.3) * 0.7; dy = 0; }
  else if (p < 0.75) { const q = (p - 0.3) / 0.45; dy = comp * 0.45 * q * q; trilha = dy; }
  else { const q = (p - 0.75) / 0.25; dy = comp * (0.45 + 0.55 * q * q); trilha = comp * 0.45 * (1 - q); alpha = 1 - q * q; }
  const R = 7 * s * k;
  const estica = p >= 0.75 ? 1.35 : 1;
  return (
    <g opacity={op * alpha}>
      {trilha > 2 && <path d={`M${x} ${y} L${x} ${y + trilha}`} stroke={cor} strokeWidth={4.5 * s} strokeLinecap="round" opacity={0.75} />}
      <g transform={`translate(${f1(x)} ${f1(y + dy)}) scale(${f1(R / 10)} ${f1((R / 10) * estica)})`}>
        <path d="M0 -14 C5 -6 10 -1 10 5 A10 10 0 0 1 -10 5 C-10 -1 -5 -6 0 -14 Z" fill={cor} stroke={linha} strokeWidth={2.4 / (R / 10)} strokeLinejoin="round" />
        <ellipse cx={-3.2} cy={3} rx={2.4} ry={3.6} fill="#fff" />
      </g>
    </g>
  );
};

/** parafuso de painel (cabeça com fenda) */
export const Parafuso: React.FC<{ x: number; y: number; r?: number; ang?: number }> = ({ x, y, r = 7, ang = 30 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)})`}>
    <circle r={r} fill={C.metal} stroke={C.linha} strokeWidth={Math.max(1.5, r * 0.32)} />
    <circle cx={-r * 0.25} cy={-r * 0.3} r={r * 0.35} fill={C.metalB} opacity={0.8} />
    <path d={`M${-r * 0.62} 0 L${r * 0.62} 0`} transform={`rotate(${ang})`} stroke={C.linha} strokeWidth={Math.max(1.2, r * 0.26)} strokeLinecap="round" />
  </g>
);

/** faixa zebrada amarelo/preto (obra) em um retângulo, com contorno */
export const Zebra: React.FC<{ x: number; y: number; w: number; h: number; larg?: number; rx?: number; sw?: number }> = ({ x, y, w, h, larg = 22, rx = 3, sw = 4 }) => {
  const id = useUid("zb");
  return (
    <g>
      <defs>
        <pattern id={id} width={larg * 2} height={larg * 2} patternUnits="userSpaceOnUse" patternTransform={`translate(${x} ${y}) rotate(45)`}>
          <rect width={larg * 2} height={larg * 2} fill={C.amarelo} />
          <rect width={larg} height={larg * 2} fill="#2b2530" />
        </pattern>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={`url(#${id})`} />
      <rect x={x} y={y} width={w} height={h * 0.3} rx={rx} fill="#fff" opacity={0.18} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke={C.linha} strokeWidth={sw} />
    </g>
  );
};

/** tubo de metal (andaime/corrimão) entre dois pontos, com brilho e contorno */
export const Tubo: React.FC<{ de: Pt; ate: Pt; r?: number; cor?: string; sombra?: string; brilho?: string; sw?: number; linha?: string }> = ({
  de, ate, r = 9, cor = C.metal, sombra = C.metalS, brilho = C.metalB, sw = 4, linha = C.linha,
}) => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  const d = `M${f1(de[0])} ${f1(de[1])} L${f1(ate[0])} ${f1(ate[1])}`;
  return (
    <g strokeLinecap="round" fill="none">
      <path d={d} stroke={linha} strokeWidth={r * 2 + sw * 2} />
      <path d={d} stroke={sombra} strokeWidth={r * 2} />
      <path d={`M${f1(de[0] - nx * r * 0.25)} ${f1(de[1] - ny * r * 0.25)} L${f1(ate[0] - nx * r * 0.25)} ${f1(ate[1] - ny * r * 0.25)}`} stroke={cor} strokeWidth={r * 1.3} />
      <path d={`M${f1(de[0] - nx * r * 0.5)} ${f1(de[1] - ny * r * 0.5)} L${f1(ate[0] - nx * r * 0.5)} ${f1(ate[1] - ny * r * 0.5)}`} stroke={brilho} strokeWidth={r * 0.4} opacity={0.9} />
    </g>
  );
};

/** QUADRO de folha: mostra um mundo 1920x1080 reduzido dentro de uma caixa com moldura e rótulo */
export const Quadro: React.FC<{ x: number; y: number; w: number; rotulo?: string; fundo?: string; cam?: Cam; children: React.ReactNode; h?: number }> = ({ x, y, w, rotulo, fundo = "#2a0c18", cam, children, h }) => {
  const id = useUid("qd");
  const s = w / 1920, H = h ?? 1080 * s;
  const z = cam?.z ?? 1, cx = cam?.x ?? 960, cy = cam?.y ?? 540;
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={H} rx={10} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={H} fill={fundo} />
        <g transform={`translate(${f1(x + w / 2)} ${f1(y + H / 2)}) scale(${s * z}) translate(${-cx} ${-cy})`}>{children}</g>
      </g>
      <rect x={x} y={y} width={w} height={H} rx={10} fill="none" stroke={C.linha} strokeWidth={4} />
      {rotulo && (
        <g>
          <rect x={x + 10} y={y + H - 40} width={rotulo.length * 13 + 26} height={30} rx={15} fill="#fff" stroke={C.linha} strokeWidth={3} />
          <text x={x + 23} y={y + H - 18} fontFamily="Mon" fontWeight={800} fontSize={18} fill={C.linha}>{rotulo}</text>
        </g>
      )}
    </g>
  );
};
