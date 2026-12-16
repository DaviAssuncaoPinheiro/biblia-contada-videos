// HUMANOS do ep. 02 (ELE e ELA) — peças compartilhadas pelos dois: rosto com sobrancelha própria e expressões extras,
// janela de raio-X da barriga, gotas de suor, vergonha, Zzz, cadeira de jantar, halter, almofada, celular e garfo.
// Tudo função pura de props/`a` (s). Linha única C.linha, volume com Massa (sombra embaixo/direita, brilho em cima/esquerda).
//
// RostoH: igual ao `Rosto` da base (centro = ponto entre os olhos) + 2 expressões novas:
//   "esforco"  olhos apertados >  < , dentes trincados, sobrancelha brava (puxar o cós, levantar halter)
//   "semgraca" olhar triste + sorriso amarelo de dentes (pego no flagra)
//   "fulminante" pálpebra brava + boca fechada torta pra baixo (indignação calada, sem gritar)
// e camadas: sobrancelha desenhada por cima em TODAS as expressões (cor/espessura do personagem), cílios, olho tremendo
// (`olhoTreme` 0…1, tique cômico no olho direito), `vergonha` 0…1 (bochecha vermelha com hachura).
import React from "react";
import { C, Expr, FONTE, Massa, Pt, Risco, Rosto, SW, Suor, c01, useUid } from "../base";

export type ExprH = Expr | "esforco" | "semgraca" | "fulminante";
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** posição dos olhos que o `Rosto` da base usa (mesma conta), para as camadas por cima casarem */
export const olhosGeo = (tam: number, dist: number, vira: number) => {
  const r = tam, dx = r * dist * 0.5;
  const sh = vira * r * 1.4, esq = 1 - Math.abs(vira) * 0.28;
  return {
    sh,
    xE: sh - dx * esq * (vira < 0 ? 0.85 : 1), xD: sh + dx * esq * (vira > 0 ? 0.85 : 1),
    rE: r * (vira > 0 ? 1 - vira * 0.12 : 1), rD: r * (vira < 0 ? 1 + vira * 0.12 : 1),
  };
};

/** caminho da sobrancelha por expressão (o mesmo desenho do Rosto + uma forma padrão para quem não tem) */
const pathSobr = (x: number, r: number, e: ExprH, lado: number, arco: number) => {
  const yy = -r * 1.75, o = x + lado * r * 0.95, i = x - lado * r * 0.8;
  switch (e) {
    case "bravo": case "determinado": case "esforco": case "fulminante": return `M${o} ${yy - r * 0.35} Q${x} ${yy - r * 0.1} ${i} ${yy + r * 0.55}`;
    case "triste": case "medo": case "panico": case "semgraca": return `M${o} ${yy + r * 0.35} Q${x} ${yy - r * 0.05} ${i} ${yy - r * 0.55}`;
    case "surpresa": return `M${o} ${yy - r * 0.1} Q${x} ${yy - r * 0.75} ${i} ${yy - r * 0.2}`;
    case "maroto": return lado > 0 ? `M${o} ${yy - r * 0.55} Q${x} ${yy - r * 0.9} ${i} ${yy - r * 0.35}` : `M${o} ${yy + r * 0.25} L${i} ${yy + r * 0.25}`;
    case "nojo": return `M${o} ${yy + r * 0.2} Q${x} ${yy + r * 0.45} ${i} ${yy + r * 0.05}`;
    case "ri": case "feliz": return `M${o} ${yy - r * 0.15} Q${x} ${yy - r * (0.55 + arco)} ${i} ${yy - r * 0.25}`;
    default: return `M${o} ${yy - r * 0.05} Q${x} ${yy - r * (0.4 + arco)} ${i} ${yy - r * 0.12}`;
  }
};

export type RostoHProps = {
  expr?: ExprH; olhar?: Pt; pisca?: number; boca?: number; tam?: number; dist?: number; vira?: number; pele?: string;
  corSobr?: string; swSobr?: number; arcoSobr?: number; cilios?: boolean; olhoTreme?: number; vergonha?: number; a?: number;
  semBoca?: boolean; semBochecha?: boolean;
};

export const RostoH: React.FC<RostoHProps> = ({
  expr = "neutro", olhar = [0, 0], pisca = 0, boca = 0, tam = 14, dist = 2.8, vira = 0, pele = C.pele,
  corSobr = C.linha, swSobr = 0.4, arcoSobr = 0, cilios = false, olhoTreme = 0, vergonha = 0, a = 0, semBoca, semBochecha,
}) => {
  const r = tam;
  const g = olhosGeo(tam, dist, vira);
  const base: Expr = expr === "semgraca" ? "triste" : expr === "esforco" || expr === "fulminante" ? "bravo" : expr;
  const yB = r * 2.1, w = r * 2.3, mx = g.sh * 1.15;
  // olho aberto normal? (para cílios e tique)
  const fechado = (lado: number) =>
    expr === "esforco" || expr === "ri" || expr === "sono" || (expr === "feliz" && pisca > 0.95) || (expr === "piscadinha" && lado > 0) || (pisca > 0.85 && expr !== "piscadinha");
  const arregala = base === "surpresa" || base === "medo" || base === "panico";
  return (
    <g>
      {/* vergonha por baixo do rosto */}
      {vergonha > 0.01 && [g.xE - r * 0.5, g.xD + r * 0.5].map((x, i) => (
        <g key={i} opacity={c01(vergonha * 1.3)}>
          <ellipse cx={x} cy={r * 1.6} rx={r * (1.1 + 0.35 * vergonha)} ry={r * (0.62 + 0.2 * vergonha)} fill="#ff4f66" opacity={0.75} />
          {[-1, 0, 1].map((k) => <Risco key={k} d={`M${x + k * r * 0.5 - r * 0.15} ${r * 1.85} l${r * 0.32} ${-r * 0.55}`} sw={r * 0.16} cor="#c42a44" />)}
        </g>
      ))}
      {expr === "esforco" ? (
        <g>
          {!semBochecha && [g.xE - r * 0.5, g.xD + r * 0.5].map((x, i) => <ellipse key={i} cx={x} cy={r * 1.55} rx={r * 0.95} ry={r * 0.55} fill={C.rosaBochecha} opacity={0.8} />)}
          {/* olhos  >  <  */}
          {[[g.xE, g.rE, -1], [g.xD, g.rD, 1]].map(([x, rr, l]) => (
            <Risco key={l} d={`M${x + l * rr * 0.8} ${-rr * 0.75} L${x - l * rr * 0.7} 0 L${x + l * rr * 0.8} ${rr * 0.75}`} sw={rr * 0.42} />
          ))}
          {/* dentes trincados */}
          {!semBoca && (
            <g transform={`translate(${mx} 0)`}>
              <rect x={-w * 0.5} y={yB - r * 0.42} width={w} height={r * 0.95} rx={r * 0.36} fill="#fff" stroke={C.linha} strokeWidth={w * 0.11} />
              <path d={`M${-w * 0.46} ${yB + 0.05 * r} L${w * 0.46} ${yB + 0.05 * r} M${-w * 0.18} ${yB - r * 0.4} L${-w * 0.18} ${yB + r * 0.5} M${w * 0.14} ${yB - r * 0.4} L${w * 0.14} ${yB + r * 0.5}`} stroke={C.linha} strokeWidth={r * 0.14} />
            </g>
          )}
        </g>
      ) : (
        <Rosto expr={base} olhar={olhar} pisca={pisca} boca={boca} tam={tam} dist={dist} vira={vira} pele={pele}
          semBoca={semBoca || expr === "semgraca" || expr === "fulminante"} corBochecha={semBochecha ? null : C.rosaBochecha} />
      )}
      {/* boca fulminante: fechada, torta pra baixo */}
      {expr === "fulminante" && !semBoca && (
        <Risco d={`M${mx - w * 0.36} ${yB + r * 0.28} Q${mx - w * 0.05} ${yB - r * 0.22} ${mx + w * 0.3} ${yB + r * 0.12}`} sw={w * 0.13} />
      )}
      {/* sorriso amarelo */}
      {expr === "semgraca" && !semBoca && (
        <g transform={`translate(${mx} 0)`}>
          <path d={`M${-w * 0.6} ${yB - r * 0.25} Q0 ${yB - r * 0.05} ${w * 0.6} ${yB - r * 0.35} L${w * 0.52} ${yB + r * 0.5} Q0 ${yB + r * 0.7} ${-w * 0.52} ${yB + r * 0.45} Z`}
            fill="#fff" stroke={C.linha} strokeWidth={w * 0.11} strokeLinejoin="round" />
          <path d={`M${-w * 0.56} ${yB + r * 0.12} Q0 ${yB + r * 0.3} ${w * 0.56} ${yB + r * 0.06}`} fill="none" stroke={C.linha} strokeWidth={r * 0.13} />
          {[-0.3, 0, 0.3].map((k) => <path key={k} d={`M${w * k} ${yB - r * 0.18} L${w * k} ${yB + r * 0.55}`} stroke={C.linha} strokeWidth={r * 0.11} />)}
          <Risco d={`M${w * 0.62} ${yB - r * 0.5} q${r * 0.25} ${r * 0.1} ${r * 0.2} ${r * 0.4}`} sw={r * 0.13} />
        </g>
      )}
      {/* sobrancelhas do personagem (cobrem as finas do Rosto) */}
      <Risco d={pathSobr(g.xE, g.rE, expr, -1, arcoSobr)} sw={r * swSobr} cor={corSobr} />
      <Risco d={pathSobr(g.xD, g.rD, expr, 1, arcoSobr)} sw={r * swSobr} cor={corSobr} />
      {/* cílios (2 por olho, no canto de fora) */}
      {cilios && [[g.xE, g.rE, -1], [g.xD, g.rD, 1]].map(([x0, rr, l]) => {
        const x = x0 + olhar[0] * rr * 0.22, y = olhar[1] * rr * 0.2;
        if (fechado(l)) {
          const ye = expr === "sono" || (pisca > 0.85 && expr !== "ri") ? rr * 0.15 : rr * 0.25;
          return <g key={l}><Risco d={`M${x0 + l * rr * 0.95} ${ye} l${l * rr * 0.45} ${-rr * 0.2}`} sw={rr * 0.22} /><Risco d={`M${x0 + l * rr * 0.75} ${ye + rr * 0.05} l${l * rr * 0.3} ${rr * 0.35}`} sw={rr * 0.2} /></g>;
        }
        const rx = rr * (arregala ? 1.08 : 0.92), ry = rr * (arregala ? 1.32 : 1.18) * (1 - pisca);
        const ax = arregala ? x0 : x;
        return (
          <g key={l}>
            <Risco d={`M${ax + l * rx * 0.72} ${y - ry * 0.68} l${l * rr * 0.42} ${-rr * 0.42}`} sw={rr * 0.22} />
            <Risco d={`M${ax + l * rx * 0.96} ${y - ry * 0.3} l${l * rr * 0.5} ${-rr * 0.16}`} sw={rr * 0.2} />
          </g>
        );
      })}
      {/* tique: pálpebra do olho direito batendo + risquinhos */}
      {olhoTreme > 0.01 && !fechado(1) && (() => {
        const k = 0.5 + 0.5 * Math.sin(a * 41) * Math.sin(a * 13.7 + 1);
        const rr = g.rD, x = g.xD + (arregala ? 0 : olhar[0] * rr * 0.22), ry = rr * (arregala ? 1.32 : 1.18);
        const h = ry * (0.35 + 0.85 * k) * olhoTreme;
        const id = `ot${Math.round(rr * 10)}`;
        return (
          <g>
            <clipPath id={id}><ellipse cx={x} cy={0} rx={rr * 1.25} ry={ry * 1.1} /></clipPath>
            <g clipPath={`url(#${id})`}>
              <rect x={x - rr * 1.4} y={-ry * 1.2} width={rr * 2.8} height={h + ry * 0.2} fill={pele} />
            </g>
            <Risco d={`M${x - rr * 1.05} ${-ry + h} Q${x} ${-ry + h + rr * 0.25} ${x + rr * 1.05} ${-ry + h}`} sw={rr * 0.3} />
            {Math.sin(a * 23) > -0.3 && [-1, 0, 1].map((i) => (
              <Risco key={i} d={`M${x + rr * 1.55} ${i * rr * 0.55 - rr * 0.2} l${rr * 0.5} ${i * rr * 0.2}`} sw={rr * 0.18} op={olhoTreme} />
            ))}
          </g>
        );
      })()}
    </g>
  );
};

/* ------------------------------------------------------------------ JANELA DE RAIO-X */
/** Janela de raio-X redonda (lente de exame com aro, brilho ciano de tela e retícula). Centro (0,0), raio útil `r`.
 *  `children` = conteúdo desenhado centrado em (0,0), recortado no raio. `abre` 0…1 = íris abrindo. */
export const JanelaRX: React.FC<{ r: number; a?: number; abre?: number; children?: React.ReactNode }> = ({ r, a = 0, abre = 1, children }) => {
  const id = useUid("rx");
  const ra = r * c01(abre);
  const scan = ((a * 0.7) % 1) * 2 - 1;
  return (
    <g>
      {/* aro grosso de borracha + anel de tela (emissivo) */}
      <circle r={r + 13} fill={C.borracha} stroke={C.linha} strokeWidth={SW} />
      <circle r={r + 13} fill="none" stroke={C.borrachaB} strokeWidth={3} strokeDasharray={`${r * 0.5} ${r * 6}`} strokeDashoffset={-r * 3.6} strokeLinecap="round" />
      <circle r={r + 4} fill="#8ff6ff" opacity={0.55} filter="url(#glowP)" />
      <circle r={r + 4} fill="#bdfbff" stroke={C.linha} strokeWidth={3} />
      <circle r={r} fill="#0d2b36" />
      <clipPath id={id}><circle r={Math.max(0.1, ra)} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <circle r={r} fill="#123c4a" />
        {children}
        {/* linha de varredura */}
        <rect x={-r} y={scan * r - 3} width={r * 2} height={6} fill="#bdfbff" opacity={0.28} />
      </g>
      {/* íris fechando (lâminas) quando abre<1 */}
      {abre < 0.999 && Array.from({ length: 6 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 60 + abre * 50})`} d={`M0 ${-ra} L${r * 1.1} ${-r * 0.4} A${r} ${r} 0 0 0 ${r * 0.1} ${-r * 1.05} Z`}
          fill={C.metalS} stroke={C.linha} strokeWidth={2.5} strokeLinejoin="round" opacity={c01((1 - abre) * 4)} />
      ))}
      {/* retícula nos 4 cantos */}
      {[0, 90, 180, 270].map((g) => (
        <path key={g} transform={`rotate(${g})`} d={`M${-r * 0.72} ${-r * 0.45} L${-r * 0.72} ${-r * 0.72} L${-r * 0.45} ${-r * 0.72}`} fill="none" stroke="#8ff6ff" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
      ))}
      {/* reflexo do vidro */}
      <path d={`M${-r * 0.62} ${-r * 0.28} A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.2} ${-r * 0.66}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      {/* plaquinha RX */}
      <g transform={`translate(${r * 0.72} ${r * 0.86})`}>
        <rect x={-15} y={-10} width={30} height={20} rx={6} fill={C.amarelo} stroke={C.linha} strokeWidth={3} />
        <text x={0} y={6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={15} fill={C.linha}>RX</text>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ SUOR / Zzz */
/** gotas de suor na testa. `pts` = posições (sistema do personagem); `int` 0…1 acende 1, 2, 3 gotas; escorrem com `a`. */
export const SuorTesta: React.FC<{ int: number; a: number; pts: [number, number, number][]; s?: number }> = ({ int, a, pts, s = 1 }) => (
  <g>
    {pts.map(([x, y, rot], i) => {
      const lig = c01(int * pts.length - i);
      if (lig <= 0) return null;
      const p = (a * 0.55 + i * 0.37) % 1;
      return <g key={i} opacity={lig * (p > 0.85 ? (1 - p) / 0.15 : 1)}><Suor x={x + Math.sin(rot / 30) * p * 6} y={y + p * 18} s={s * (0.8 + 0.3 * lig)} rot={rot} /></g>;
    })}
  </g>
);

/** Zzz subindo em diagonal a partir de (x,y) */
export const Zzz: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const p = (a * 0.45 + i / 3) % 1;
      const tam = (22 + p * 30) * s;
      return (
        <text key={i} x={x + p * 70 * s + Math.sin(p * 7 + i) * 8} y={y - p * 110 * s} fontFamily={FONTE.titulo} fontSize={tam} fill="#fff"
          stroke={C.linha} strokeWidth={tam * 0.16} paintOrder="stroke" opacity={Math.sin(p * Math.PI) * 1.2} transform={`rotate(${-12 + p * 10} ${x} ${y})`}>Z</text>
      );
    })}
  </g>
);

/* ------------------------------------------------------------------ OBJETOS DE MÃO */
/** GARFO com garfada. Origem = ponto de pega (no punho); aponta para cima (−y). `comida` 0…1 = tamanho da garfada. ~ 22 × 96 */
export const Garfo: React.FC<{ comida?: number; a?: number }> = ({ comida = 1, a = 0 }) => (
  <g>
    <path d="M0 10 L0 -52" stroke={C.linha} strokeWidth={13} strokeLinecap="round" />
    <path d="M0 10 L0 -52" stroke={C.metal} strokeWidth={6} strokeLinecap="round" />
    {[-9, -3, 3, 9].map((x) => <path key={x} d={`M${x} -62 L${x} -92`} stroke={C.linha} strokeWidth={7} strokeLinecap="round" />)}
    {[-9, -3, 3, 9].map((x) => <path key={"m" + x} d={`M${x} -62 L${x} -91`} stroke={C.metalB} strokeWidth={2.6} strokeLinecap="round" />)}
    <path d="M-12 -52 C-12 -62 -10 -64 -9 -64 L9 -64 C10 -64 12 -62 12 -52 Z" fill={C.metal} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
    {comida > 0.02 && (
      <g transform={`translate(0 -80) scale(${0.4 + 0.6 * comida})`}>
        {/* arroz + feijão + pedacinho de bife */}
        <Massa d="M-22 6 C-28 -6 -18 -20 -4 -20 C8 -26 24 -16 22 -2 C26 8 14 14 0 12 C-12 14 -20 12 -22 6 Z" cor="#fffaf0" sombra="#e3d9c4" luz={4} brilho={[-8, -12, 6, 3]} sw={SW * 0.8}>
          {[[-12, -4], [-2, -12], [8, -6], [12, 4], [-6, 6]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={3} ry={1.6} transform={`rotate(${i * 40} ${x} ${y})`} fill="#e3d9c4" />)}
        </Massa>
        <Massa d="M4 -2 C2 -12 14 -18 22 -12 C30 -6 26 6 16 6 C8 8 4 4 4 -2 Z" cor="#6b3a26" sombra="#4a2414" luz={3} brilho={null} sw={SW * 0.7} />
        {[[-14, -18], [-4, -24]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={5} ry={3.6} fill="#5b2a1e" stroke={C.linha} strokeWidth={2.2} />)}
        {/* vaporzinho */}
        <path d={`M-4 -30 q${4 + Math.sin(a * 4) * 3} -8 0 -16 q-4 -8 0 -16`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>
    )}
  </g>
);

/** CELULAR na mão. Origem = centro; 52 × 92. Tela emissiva (pode brilhar). `tela` = conteúdo (desenhe em ±20 × ±36). */
export const Celular: React.FC<{ tela?: React.ReactNode; brilho?: number; costas?: boolean }> = ({ tela, brilho = 1, costas }) => {
  const id = useUid("cel");
  return (
    <g>
      <rect x={-26} y={-46} width={52} height={92} rx={11} fill={costas ? "#4b4f8f" : C.borracha} stroke={C.linha} strokeWidth={SW * 0.9} />
      {costas ? (
        <g><rect x={-18} y={-38} width={16} height={22} rx={5} fill={C.borrachaS} stroke={C.linha} strokeWidth={2.4} /><circle cx={-10} cy={-31} r={4} fill="#7fd0ff" /></g>
      ) : (
        <g>
          {brilho > 0 && <rect x={-24} y={-40} width={48} height={80} rx={8} fill="#a9e8ff" opacity={0.45 * brilho} filter="url(#glowP)" />}
          <clipPath id={id}><rect x={-20} y={-38} width={40} height={76} rx={5} /></clipPath>
          <rect x={-20} y={-38} width={40} height={76} rx={5} fill="#dff6ff" />
          <g clipPath={`url(#${id})`}>{tela}</g>
          <rect x={-20} y={-38} width={40} height={76} rx={5} fill="none" stroke={C.linha} strokeWidth={2} />
          <rect x={-7} y={-43} width={14} height={3} rx={1.5} fill={C.borrachaB} />
        </g>
      )}
    </g>
  );
};

/** HALTER (desenho próprio dos humanos, encaixa nas duas mãos). Origem = meio da barra; mãos em x = ±20. ~ 150 × 60. */
export const HalterH: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-62 0 L62 0" stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
    <path d="M-62 0 L62 0" stroke={C.metal} strokeWidth={6} strokeLinecap="round" />
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 52} 0) scale(${l} 1)`}>
        <Massa d="M-2 -30 C-2 -36 18 -36 18 -30 L18 30 C18 36 -2 36 -2 30 Z" cor="#8a5cf0" sombra="#5d36b8" luz={4} brilho={[3, -20, 3, 8, 0]} corBrilho="#d3c2ff" sw={SW * 0.9} />
        <Massa d="M18 -20 C18 -25 30 -25 30 -20 L30 20 C30 25 18 25 18 20 Z" cor="#8a5cf0" sombra="#5d36b8" luz={3} brilho={null} sw={SW * 0.9} />
        <rect x={-10} y={-7} width={10} height={14} rx={3} fill={C.metalS} stroke={C.linha} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/** ALMOFADA fofa (≈ 130 × 110) com botão no meio e cantos de orelhinha. Origem = centro. */
export const Almofada: React.FC<{ cor?: string; sombra?: string; amassa?: number }> = ({ cor = "#f2b544", sombra = "#c98a1e", amassa = 0 }) => {
  const k = amassa * 10;
  return (
    <g>
      <Massa d={`M-60 ${-46 + k} C-30 ${-56 + k} 30 ${-56 + k} 60 ${-46 + k} C70 -20 70 20 62 48 C30 58 -30 58 -62 48 C-70 20 -70 -20 -60 ${-46 + k} Z`} cor={cor} sombra={sombra} luz={10} brilho={[-30, -28 + k, 18, 9, -20]} corBrilho="#fff1c4">
        {[[-60, -46], [60, -46], [62, 48], [-62, 48]].map(([x, y], i) => <path key={i} d={`M0 ${f1(k * 0.3)} L${x * 0.55} ${y * 0.55}`} stroke={sombra} strokeWidth={3} strokeLinecap="round" opacity={0.7} />)}
        <path d="M-50 30 Q0 40 50 30" fill="none" stroke="#fff1c4" strokeWidth={3} strokeDasharray="6 7" opacity={0.7} />
      </Massa>
      <circle cx={0} cy={k * 0.3} r={7} fill={sombra} stroke={C.linha} strokeWidth={3} />
    </g>
  );
};

/* ------------------------------------------------------------------ CADEIRA DE JANTAR */
const MAD = "#b0703f", MAD_S = "#7c4723", MAD_B = "#e0a876";
/** Cadeira de jantar de madeira (vista de frente). Origem = chão no meio. `assento` = altura do tampo do assento (y = −assento),
 *  `larg` = largura, `encosto` = altura do encosto acima do assento. Desenhe ATRÁS do personagem sentado. */
export const CadeiraJantar: React.FC<{ assento: number; larg: number; encosto?: number; cor?: [string, string, string] }> = ({ assento, larg, encosto = 210, cor = [MAD, MAD_S, MAD_B] }) => {
  const [m, ms, mb] = cor;
  const hx = larg / 2, yS = -assento, yT = yS - encosto;
  return (
    <g>
      {/* pés de trás (mais curtos e para dentro) */}
      {[-1, 1].map((l) => <g key={"t" + l}><path d={`M${l * (hx - 18)} ${yS + 10} L${l * (hx - 20)} -12`} stroke={C.linha} strokeWidth={16} strokeLinecap="round" /><path d={`M${l * (hx - 18)} ${yS + 10} L${l * (hx - 20)} -12`} stroke={ms} strokeWidth={7} strokeLinecap="round" /></g>)}
      {/* encosto: 2 colunas + travessa curva + ripas */}
      {[-1, 1].map((l) => <Massa key={"c" + l} d={`M${l * hx - 9} ${yS} L${l * hx - 9} ${yT + 12} C${l * hx - 9} ${yT - 6} ${l * hx + 9} ${yT - 6} ${l * hx + 9} ${yT + 12} L${l * hx + 9} ${yS} Z`} cor={m} sombra={ms} luz={4} brilho={[l * hx - 2, yT + 30, 2, 18, 0]} corBrilho={mb} sw={SW * 0.85} />)}
      <Massa d={`M${-hx} ${yT + 16} Q0 ${yT - 6} ${hx} ${yT + 16} L${hx} ${yT + 44} Q0 ${yT + 22} ${-hx} ${yT + 44} Z`} cor={m} sombra={ms} luz={5} brilho={[-hx * 0.4, yT + 18, hx * 0.3, 3, -4]} corBrilho={mb} sw={SW * 0.85} />
      {[-0.4, 0, 0.4].map((k) => <path key={k} d={`M${k * hx} ${yT + 34} L${k * hx} ${yS - 6}`} stroke={C.linha} strokeWidth={12} strokeLinecap="round" />)}
      {[-0.4, 0, 0.4].map((k) => <path key={"r" + k} d={`M${k * hx} ${yT + 34} L${k * hx} ${yS - 6}`} stroke={ms} strokeWidth={5} strokeLinecap="round" />)}
      {/* pés da frente */}
      {[-1, 1].map((l) => <g key={"f" + l}><path d={`M${l * (hx - 4)} ${yS + 8} L${l * (hx - 2)} -2`} stroke={C.linha} strokeWidth={19} strokeLinecap="round" /><path d={`M${l * (hx - 4)} ${yS + 8} L${l * (hx - 2)} -2`} stroke={m} strokeWidth={9} strokeLinecap="round" /></g>)}
      {/* assento */}
      <Massa d={`M${-hx - 8} ${yS - 6} C${-hx - 8} ${yS - 14} ${hx + 8} ${yS - 14} ${hx + 8} ${yS - 6} L${hx + 6} ${yS + 10} C${hx + 6} ${yS + 16} ${-hx - 6} ${yS + 16} ${-hx - 6} ${yS + 10} Z`} cor={m} sombra={ms} luz={5} brilho={[-hx * 0.4, yS - 6, hx * 0.35, 2.5, 0]} corBrilho={mb} sw={SW * 0.9} />
    </g>
  );
};

/** ponto da curva quadrática P0→C→P2 em t */
export const qPt = (p0: Pt, c: Pt, p2: Pt, t: number): Pt => [
  (1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p2[1],
];
