// Helpers das cenas 1, 2 e 8 (animador das cenas 1/2/8). Objeto plantado: o metal derretendo no gancho (pneu/parafuso)
// rima com a barra de FERRO no fim — mesmo vapor verde (VaporMetal), mesmo "blop" (Blop), mesmo close (CLOSE_METAL).
import React from "react";
import { C, Em, FONTE, Massa, Pt, Risco, c01, entrada, lerp, mola, saida, useUid } from "../../base";
import { Globi, GlobiProps } from "../../personagens/globi";
import { TextoGrosso, Vapor, mistura } from "../../fx";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** enquadramento de close usado no parafuso (cena 1) e na barra de ferro (cena 8): zoom e altura da superfície na tela */
export const CLOSE_METAL = { z: 2.4, lagoTela: 700, objetoTela: [1150, 520] as Pt, globiTela: 520 };

/** vapor verde do metal derretendo (o MESMO nos dois momentos) */
export const VaporMetal: React.FC<{ a: number; x: number; y: number; int?: number; tam?: number; seed?: number; t?: number; ate?: number; vento?: number }> = ({
  a, x, y, int = 1, tam = 1, seed = 11, t, ate, vento = 0,
}) => <Vapor a={a} x={x} y={y} cor={C.acidoB} brilha n={14} alt={380 * tam} larg={130 * tam} tam={1.15 * tam} int={int} voltas={1.6} seed={seed} t={t} ate={ate} vento={vento} vel={1.1} />;

/**
 * Desenha `children` duas vezes: inteiro acima da superfície do lago e apagado (translúcido) abaixo dela,
 * para objetos/personagens que boiam ou afundam. `surf(x)` = y da superfície (use ondaEm com os mesmos parâmetros do lago).
 */
export const Submerso: React.FC<{ surf: (x: number) => number; x0: number; x1: number; op?: number; topo?: number; fundo?: number; children: React.ReactNode }> = ({
  surf, x0, x1, op = 0.32, topo = -600, fundo = 1600, children,
}) => {
  const id = useUid("sub");
  const n = Math.max(4, Math.ceil((x1 - x0) / 24));
  const pts = Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${f1(x)} ${f1(surf(x))}`; });
  const linha = "L" + pts.join(" L");
  return (
    <g>
      <clipPath id={id + "a"}><path d={`M${x0} ${topo} L${x1} ${topo} L${x1} ${f1(surf(x1))} ${"L" + pts.slice().reverse().join(" L")} Z`} /></clipPath>
      <clipPath id={id + "b"}><path d={`M${x0} ${fundo} ${linha} L${x1} ${fundo} Z`} /></clipPath>
      <g clipPath={`url(#${id}b)`} opacity={op}>{children}</g>
      <g clipPath={`url(#${id}a)`}>{children}</g>
    </g>
  );
};

/** anéis na linha d'água em volta de algo que boia */
export const LinhaDagua: React.FC<{ a: number; x: number; y: number; rx: number; seed?: number; op?: number }> = ({ a, x, y, rx, seed = 0, op = 1 }) => (
  <g opacity={op}>
    {[0, 1].map((i) => {
      const q = ((a * 0.7 + i * 0.5 + seed * 0.13) % 1);
      return <ellipse key={i} cx={x} cy={y + 4} rx={rx * (1 + q * 0.7)} ry={rx * 0.16 * (1 + q * 0.7)} fill="none" stroke={C.acidoB} strokeWidth={4 * (1 - q)} opacity={1 - q} />;
    })}
    <ellipse cx={x} cy={y + 2} rx={rx * 0.92} ry={rx * 0.13} fill="none" stroke="#f4ffd2" strokeWidth={5} opacity={0.9} />
  </g>
);

/* ------------------------------------------------------------------ BOIA + GLÓBI */
const ANEL = { cy: -95, rx: 150, ry: 50, hx: 98, hy: 22 };
const anel = () => {
  const { cy, rx, ry, hx, hy } = ANEL;
  return `M${-rx} ${cy} A${rx} ${ry} 0 1 1 ${rx} ${cy} A${rx} ${ry} 0 1 1 ${-rx} ${cy} Z M${-hx} ${cy - 6} A${hx} ${hy} 0 1 0 ${hx} ${cy - 6} A${hx} ${hy} 0 1 0 ${-hx} ${cy - 6} Z`;
};
/** boia salva-vidas (branca com faixas laranja). `metade` "tras" = anel inteiro, "frente" = só a metade da frente */
const Boia: React.FC<{ metade: "tras" | "frente" }> = ({ metade }) => {
  const id = useUid("boia");
  const { cy, rx } = ANEL;
  const faixas = [40, 140, 220, 320].map((g) => {
    const r1 = ((g - 17) * Math.PI) / 180, r2 = ((g + 17) * Math.PI) / 180, R = rx * 2;
    return `M0 ${cy} L${f1(Math.cos(r1) * R)} ${f1(cy + Math.sin(r1) * R)} L${f1(Math.cos(r2) * R)} ${f1(cy + Math.sin(r2) * R)} Z`;
  });
  const corpo = (
    <g>
      <path d={anel()} fillRule="evenodd" fill="#d8d2e6" />
      <clipPath id={id}><path d={anel()} clipRule="evenodd" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={anel()} fillRule="evenodd" fill={C.branco} transform="translate(-6 -9)" />
        {faixas.map((d, i) => <path key={i} d={d} fill={C.laranja} />)}
        {faixas.map((d, i) => <path key={"s" + i} d={d} fill="#d9621a" transform="translate(6 9)" opacity={0.6} />)}
        <ellipse cx={-70} cy={cy - 30} rx={36} ry={8} fill="#fff" opacity={0.85} transform={`rotate(-8 -70 ${cy - 30})`} />
      </g>
      <path d={anel()} fillRule="evenodd" fill="none" stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
  if (metade === "tras") return corpo;
  return (
    <g>
      <clipPath id={id + "f"}><rect x={-rx - 20} y={cy - 4} width={rx * 2 + 40} height={200} /></clipPath>
      <g clipPath={`url(#${id}f)`}>{corpo}</g>
    </g>
  );
};

/**
 * Glóbi de boia no lago. Pés do Glóbi submersos; a linha d'água passa pelo meio do anel.
 * Desenha só o boneco + boia (sem água): envolva em <Submerso> no mundo para apagar a parte de baixo.
 * (x, yAgua) = ponto da superfície; `incl` extra; o resto das props vai pro Globi.
 */
export const GlobiBoia: React.FC<{ x: number; yAgua: number; s?: number; rot?: number; sq?: [number, number]; g: GlobiProps }> = ({ x, yAgua, s = 1, rot = 0, sq = [1, 1], g }) => (
  <Em x={x} y={yAgua + 62 * s} s={s} rot={rot}>
    <g transform={`translate(0 ${ANEL.cy}) scale(${sq[0]} ${sq[1]}) translate(0 ${-ANEL.cy})`}>
      <Boia metade="tras" />
      <Globi sombra={false} {...g} />
      <Boia metade="frente" />
    </g>
  </Em>
);

/* ------------------------------------------------------------------ BLOP */
/**
 * "Blop": cúpula de bolha incha na superfície (t−0,28 → t), estoura em t: anel, gotinhas, risquinhos e a palavra
 * "blop!" (à mão) pulando e subindo. É o MESMO nos dois momentos do metal afundando (cena 1 e cena 8).
 */
export const Blop: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; texto?: string; lado?: number }> = ({ a, t, x, y, tam = 1, texto = "blop!", lado = 1 }) => {
  const s = a - t;
  if (s < -0.3 || s > 1.1) return null;
  const R0 = 34 * tam;
  if (s < 0) {
    const q = saida(c01((s + 0.3) / 0.28));
    const R = R0 * q * (1 + 0.06 * Math.sin(a * 40));
    return (
      <g transform={`translate(${f1(x)} ${f1(y)})`}>
        <ellipse cx={0} cy={3} rx={R * 1.5} ry={R * 0.3} fill="none" stroke={C.acidoB} strokeWidth={3 * tam} />
        <path d={`M${-R} 0 A${R} ${R * 1.02} 0 0 1 ${R} 0 Z`} fill={C.acido} stroke={C.linha} strokeWidth={4 * tam} strokeLinejoin="round" />
        <path d={`M${-R * 0.6} ${-R * 0.4} A${R * 0.7} ${R * 0.7} 0 0 1 ${-R * 0.05} ${-R * 0.82}`} fill="none" stroke="#fff" strokeWidth={4 * tam} strokeLinecap="round" />
      </g>
    );
  }
  const p = c01(s / 0.45);
  const m = mola(a, t, 13, 6);
  const sobe = 70 * tam * saida(c01(s / 1.0));
  const opT = 1 - c01((s - 0.7) / 0.4);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)})`}>
      {p < 1 && (
        <g opacity={1 - p}>
          <ellipse rx={R0 * (1 + 2.6 * p)} ry={R0 * 0.3 * (1 + 2.6 * p)} fill="none" stroke={C.acidoB} strokeWidth={6 * tam * (1 - p)} />
          <ellipse rx={R0 * (0.6 + 1.6 * p)} ry={R0 * 0.2 * (0.6 + 1.6 * p)} fill="none" stroke={C.acidoS} strokeWidth={4 * tam * (1 - p)} />
          {[-1, -0.35, 0.35, 1].map((l, i) => {
            const xx = l * R0 * (0.5 + 1.8 * p), yy = -R0 * (2.6 - 0.6 * Math.abs(l)) * 4 * p * (1 - p);
            return <circle key={i} cx={f1(xx)} cy={f1(yy)} r={f1(6 * tam * (1 - p * 0.5))} fill={C.acido} stroke={C.linha} strokeWidth={2.5 * tam} />;
          })}
        </g>
      )}
      {s < 0.1 && [0, 1, 2, 3, 4].map((i) => {
        const g = ((-150 + i * 30) * Math.PI) / 180, r1 = R0 * 1.3, r2 = R0 * 2.1;
        return <Risco key={i} d={`M${f1(Math.cos(g) * r1)} ${f1(Math.sin(g) * r1)} L${f1(Math.cos(g) * r2)} ${f1(Math.sin(g) * r2)}`} sw={5 * tam} />;
      })}
      <g transform={`translate(${f1(lado * R0 * 1.4)} ${f1(-R0 * 2.2 - sobe)}) rotate(${-8 * lado}) scale(${(Math.round(m * 1000) / 1000).toString()})`} opacity={opT}>
        <TextoGrosso tam={64 * tam} fonte={FONTE.mao} contorno={0.16} sombra={0.07} cor={C.branco}>{texto}</TextoGrosso>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ MÃO APONTANDO PRA CÂMERA */
/** punho grande com a ponta do indicador vindo na direção da câmera (escorço). Centro na origem, `r` = raio do punho. */
export const DedoCamera: React.FC<{ r?: number; cor?: string; sombra?: string; ang?: number }> = ({ r = 30, cor = C.branco, sombra = "#d8d2e6", ang = 0 }) => (
  <g transform={`rotate(${ang})`}>
    <Massa d={`M${-r} 0 A${r} ${r * 0.92} 0 1 1 ${r} 0 A${r} ${r * 0.92} 0 1 1 ${-r} 0 Z`} cor={cor} sombra={sombra} luz={r * 0.3} brilho={[-r * 0.35, -r * 0.4, r * 0.3, r * 0.18]} />
    {/* dedos dobrados */}
    <Risco d={`M${-r * 0.55} ${r * 0.25} Q${-r * 0.4} ${r * 0.55} ${-r * 0.1} ${r * 0.6}`} sw={3.4} />
    <Risco d={`M${-r * 0.05} ${r * 0.35} Q${r * 0.15} ${r * 0.62} ${r * 0.42} ${r * 0.5}`} sw={3.4} />
    {/* polegar */}
    <g transform={`translate(${-r * 0.75} ${-r * 0.35}) rotate(-35)`}>
      <Massa d={`M${-r * 0.42} 0 A${r * 0.42} ${r * 0.3} 0 1 1 ${r * 0.42} 0 A${r * 0.42} ${r * 0.3} 0 1 1 ${-r * 0.42} 0 Z`} cor={cor} sombra={sombra} luz={2} brilho={null} sw={4} />
    </g>
    {/* indicador em escorço: tubo curto + ponta redonda com unha */}
    <Massa d={`M${r * 0.05} ${-r * 0.35} A${r * 0.5} ${r * 0.5} 0 1 1 ${r * 1.05} ${-r * 0.35} A${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.05} ${-r * 0.35} Z`} cor={cor} sombra={sombra} luz={r * 0.15} brilho={[r * 0.4, -r * 0.55, r * 0.14, r * 0.1]} />
    <ellipse cx={r * 0.58} cy={-r * 0.42} rx={r * 0.2} ry={r * 0.16} fill="#ffe6ee" stroke={C.linha} strokeWidth={2.4} />
  </g>
);

/** língua lambendo os beiços (desenhe no mesmo sistema da Gota: origem na base, escala 1). `q` 0…1 = lado a lado. */
export const LinguaGota: React.FC<{ q: number; vira?: number; op?: number }> = ({ q, vira = 0, op = 1 }) => {
  if (op <= 0) return null;
  const mx = vira * 10.5 * 1.4 * 1.15, my = -62 + 10.5 * 2.1 + 3;
  const x = mx + lerp(-13, 13, q), y = my + 3 - 3 * Math.sin(q * Math.PI);
  return (
    <g opacity={op}>
      <path d={`M${f1(x - 7)} ${f1(y - 2)} Q${f1(x - 8)} ${f1(y + 11)} ${f1(x)} ${f1(y + 12)} Q${f1(x + 8)} ${f1(y + 11)} ${f1(x + 7)} ${f1(y - 2)} Z`} fill={C.lingua} stroke={C.linha} strokeWidth={2.6} strokeLinejoin="round" />
      <path d={`M${f1(x)} ${f1(y + 1)} L${f1(x)} ${f1(y + 7)}`} stroke={mistura(C.lingua, C.linha, 0.35)} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
};

/** câmera com zoom em escala logarítmica (zoom grande → pequeno fica natural) */
export const zoomLog = (k: number, z0: number, z1: number) => Math.exp(lerp(Math.log(z0), Math.log(z1), k));
/** respiração suave de entrada */
export const entra = (a: number, t: number, d = 0.25) => entrada(c01((a - t) / d));
