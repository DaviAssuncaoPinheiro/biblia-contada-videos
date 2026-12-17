// Ep. 18 — utilidades do elenco (traço v2): constantes, mistura de cor e as "camadas" que deixam pôr coisas
// ENTRE o corpo e os braços da Ovelha2/Pessoa2 (alça de mochila, couraça, espinho, colo de sentado…) sem mexer nelas:
// desenha o personagem, desenha o `meio`, e redesenha o personagem recortado só na região dos braços.
import React from "react";
import { curvaMembro, manga, Pt } from "../../estilo/v2/base";
import { M, Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";

export type N = React.ReactNode;
export const L = M.linha;
export const SW = 4;
export const st = (sw = SW) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const f1 = (n: number) => n.toFixed(1);
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerpPt = (a: Pt, b: Pt, k: number): Pt => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const suave = (x: number) => { const t = cl(x); return t * t * (3 - 2 * t); };
/** mistura duas cores #rrggbb */
export const mixCor = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(lerp(v, b[i], cl(t))).toString(16).padStart(2, "0")).join("");
};
/** contorno de pedra: polígono irregular com cantos arredondados (centro cx,cy; raios rx,ry). `chao` achata a base em y = cy + ry. */
export const rochaPath = (cx: number, cy: number, rx: number, ry: number, seed = 1, n = 7, varia = 0.16, chao = false) => {
  let x = seed * 9301 + 49297;
  const g = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 + (g() - 0.5) * 0.5;
    const k = 1 - varia + g() * varia * 2;
    let y = cy + Math.sin(t) * ry * k;
    if (chao) y = Math.min(y, cy + ry);
    pts.push([cx + Math.cos(t) * rx * k, y]);
  }
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  let d = `M${m0[0].toFixed(1)} ${m0[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) { const m = mid(pts[i], pts[(i + 1) % n]); d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }
  return d + " Z";
};
export const OURO = "#edbd4f", OURO_C = "#f8dc8f", OURO_E = "#c99538", LUZ = "#fff3c4", VERM = "#b8432e", CREME = "#fffaf0";

/* ------------------------------------------------------------------ Ovelha2 em camadas */
const ALC_OV = 132;
const alcOv = (de: Pt, ate: Pt): Pt => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy);
  return d <= ALC_OV ? ate : [de[0] + (dx / d) * ALC_OV, de[1] + (dy / d) * ALC_OV];
};
/** mão efetiva da Ovelha2 (aplica o alcance máximo e o padrão) — coordenadas da Ovelha2 */
export const maoOvelha = (l: number, mao: Pt | undefined, sentada?: boolean): Pt => {
  const oy = sentada ? 18 : 0;
  const omb: Pt = [l * 50, -112 + oy];
  return alcOv(omb, mao ?? (sentada ? [l * 60, -84] : [l * 70, -62]));
};
/** região dos braços da Ovelha2 (para recorte) */
const regiaoBracosOv = (p: Ovelha2Props) => {
  const oy = p.sentada ? 18 : 0;
  const out: React.ReactNode[] = [];
  ([-1, 1] as const).forEach((l) => {
    const de: Pt = [l * 50, -112 + oy];
    const ate = maoOvelha(l, l < 0 ? p.maoE : p.maoD, p.sentada);
    const { c, ang } = curvaMembro(de, ate, 0.16, l);
    for (let i = 0; i <= 12; i++) {
      const t = 0.06 + (0.94 * i) / 12, u = 1 - t;
      out.push(<circle key={`${l}${i}`} cx={u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0]} cy={u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1]} r={20} />);
    }
    const r = ((ang - 90) * Math.PI) / 180;
    out.push(<circle key={`${l}m`} cx={ate[0] - Math.sin(r) * 6} cy={ate[1] + Math.cos(r) * 6} r={24} />);
  });
  return out;
};

/**
 * Ovelha2 com camadas. Coordenadas FINAIS (pés na origem). `dy` desce o corpo (sentar/ajoelhar), `corte` (y final)
 * corta o que fica abaixo, `tras` vai atrás, `meio` entre o corpo e os braços, `frente` por cima de tudo.
 * maoE/maoD continuam nas coordenadas da Ovelha2 (antes do `dy`).
 */
export const OvelhaCamadas: React.FC<{ p: Ovelha2Props; dy?: number; corte?: number; tras?: N; meio?: N; frente?: N; sombra?: boolean }> = ({ p, dy = 0, corte, tras, meio, frente, sombra }) => {
  const id = p.id ?? "o2";
  const cut = `${id}k`, arm = `${id}b`;
  const corpo = <g transform={dy ? `translate(0 ${dy})` : undefined}><Ovelha2 {...p} /></g>;
  return (
    <g>
      {sombra && <ellipse cx={4} cy={3} rx={86} ry={11} fill={L} opacity={0.14} />}
      {tras}
      {corte !== undefined ? (
        <>
          <clipPath id={cut}><rect x={-600} y={-900} width={1200} height={900 + corte} /></clipPath>
          <g clipPath={`url(#${cut})`}>{corpo}</g>
        </>
      ) : corpo}
      {meio}
      {meio && (
        <>
          <clipPath id={arm} transform={dy ? `translate(0 ${dy})` : undefined}>{regiaoBracosOv(p)}</clipPath>
          {corte !== undefined ? <g clipPath={`url(#${cut})`}><g clipPath={`url(#${arm})`}>{corpo}</g></g> : <g clipPath={`url(#${arm})`}>{corpo}</g>}
        </>
      )}
      {frente}
    </g>
  );
};

/** casco da Ovelha2 redesenhado por cima (para segurar um cabo por cima do objeto) — coordenadas da Ovelha2 */
export const CascoPorCima: React.FC<{ l: number; mao: Pt; sentada?: boolean }> = ({ l, mao, sentada }) => {
  const oy = sentada ? 18 : 0;
  const de: Pt = [l * 50, -112 + oy];
  const ate = maoOvelha(l, mao, sentada);
  const { ang } = curvaMembro(de, ate, 0.16, l);
  return (
    <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${ang - 90})`}>
      <g transform="translate(0 9)">
        <circle r={12.5} fill={M.casco} stroke={L} strokeWidth={SW} />
        <path d="M-6.2 -4.4 q5 -5 10.6 -3.1" stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ Pessoa2 em camadas */
const regiaoBracosP = (p: Pessoa2Props) => {
  const larg = p.larg ?? 1;
  const out: React.ReactNode[] = [];
  ([-1, 1] as const).forEach((l) => {
    const mao: Pt = (l < 0 ? p.maoE : p.maoD) ?? [l * 66, -128];
    const omb: Pt = [l * 46 * larg, -222];
    const sobe = mao[1] < omb[1] - 10;
    const m = manga(omb, mao, sobe ? 0.16 : 0.1, l, 19, 23);
    out.push(<path key={`${l}a`} d={m.d} />);
    const r = (m.ang * Math.PI) / 180;
    out.push(<circle key={`${l}m`} cx={mao[0] + Math.cos(r) * 9} cy={mao[1] + Math.sin(r) * 9} r={19} />);
    if (l > 0 && p.dedoD) out.push(<circle key="d" cx={mao[0] + Math.cos(r) * 30} cy={mao[1] + Math.sin(r) * 30} r={12} />);
  });
  return out;
};

/**
 * Pessoa2 com camadas (mesma ideia da OvelhaCamadas). maoE/maoD nas coordenadas da Pessoa2 (antes do `dy`).
 * `extraBraco` = formas a mais (coordenadas da Pessoa2) que também ficam por cima do `meio` (ex.: objeto na mão).
 */
export const PessoaCamadas: React.FC<{ p: Pessoa2Props; dy?: number; corte?: number; tras?: N; meio?: N; frente?: N; sombra?: boolean; extraBraco?: N }> = ({ p, dy = 0, corte, tras, meio, frente, sombra, extraBraco }) => {
  const cut = `${p.id}k`, arm = `${p.id}b`;
  const corpo = <g transform={dy ? `translate(0 ${dy})` : undefined}><Pessoa2 {...p} /></g>;
  return (
    <g>
      {sombra && <ellipse cx={4} cy={3} rx={100 * (p.larg ?? 1)} ry={12} fill={L} opacity={0.14} />}
      {tras}
      {corte !== undefined ? (
        <>
          <clipPath id={cut}><rect x={-600} y={-900} width={1200} height={900 + corte} /></clipPath>
          <g clipPath={`url(#${cut})`}>{corpo}</g>
        </>
      ) : corpo}
      {meio}
      {meio && (
        <>
          <clipPath id={arm} transform={dy ? `translate(0 ${dy})` : undefined}>{regiaoBracosP(p)}{extraBraco}</clipPath>
          {corte !== undefined ? <g clipPath={`url(#${cut})`}><g clipPath={`url(#${arm})`}>{corpo}</g></g> : <g clipPath={`url(#${arm})`}>{corpo}</g>}
        </>
      )}
      {frente}
    </g>
  );
};
