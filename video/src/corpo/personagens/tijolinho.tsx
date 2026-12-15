// TIJOLINHO — uma célula da parede do estômago. Bloco cúbico arredondado rosa-creme (marshmallow/tijolo fofo) com o
// NÚCLEO roxo à mostra como uma "pinta". Operário trabalhador: capacetinho amarelo e colher de pedreiro. São vários iguais;
// encaixados formam a parede (ParedeTijolinhos). `velho` = célula gasta (acinzentada, rachada); `tonto` = estrelinhas.
// Pés na origem; altura ≈ 160 (sem capacete). `a` = tempo (s) para estrelinhas/respiração.
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SombraChao, SW, SWD, curva, piscar, rng, useUid } from "../base";
import { Brilhinho, misturaCor } from "./gosmo";

export const TIJ = { cor: "#ffd5c8", sombra: "#eea89d", brilho: "#fff6f0", topo: "#ffebe3", lado: "#efb0a6", nucleo: "#9b5bc8", nucleoS: "#6c3597", nucleoB: "#dcbaf6", massa: "#c4566a", massaS: "#9a3a50", velho: "#cdbfbe", velhoS: "#a2959a" } as const;

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
/** retângulo fofo (lados levemente estufados) centrado na origem */
export const ladrilho = (w: number, h: number, r = 22, inch = 3) => {
  const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
  return `M${x0 + r} ${y0} Q0 ${y0 - inch} ${x1 - r} ${y0} Q${x1} ${y0} ${x1} ${y0 + r} Q${x1 + inch} 0 ${x1} ${y1 - r} Q${x1} ${y1} ${x1 - r} ${y1} Q0 ${y1 + inch} ${x0 + r} ${y1} Q${x0} ${y1} ${x0} ${y1 - r} Q${x0 - inch} 0 ${x0} ${y0 + r} Q${x0} ${y0} ${x0 + r} ${y0} Z`;
};

/** núcleo roxo (a "pinta") */
const Nucleo: React.FC<{ x: number; y: number; r: number; velho?: number }> = ({ x, y, r, velho = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)})`} opacity={1 - velho * 0.45}>
    <Massa d={`M${-r} 0 A${r} ${r * 0.94} 0 1 1 ${r} 0 A${r} ${r * 0.94} 0 1 1 ${-r} 0 Z`} cor={TIJ.nucleo} sombra={TIJ.nucleoS} luz={r * 0.35} brilho={[-r * 0.3, -r * 0.38, r * 0.3, r * 0.2]} corBrilho={TIJ.nucleoB} opBrilho={0.9} sw={SW * 0.7} />
    <circle cx={r * 0.22} cy={r * 0.18} r={r * 0.3} fill={TIJ.nucleoS} />
  </g>
);

export type FaceTijoloProps = {
  w?: number; h?: number; expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; velho?: number; rosto?: boolean;
  seed?: number; nucleo?: Pt | null; /** posição do núcleo relativa (−1…1) */ tint?: number; tam?: number;
};
/** Face frontal do tijolinho (centro na origem): corpo fofo + núcleo + rosto + rachaduras se velho. */
export const FaceTijolo: React.FC<FaceTijoloProps> = ({ w = 112, h = 116, expr = "feliz", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, velho = 0, rosto = true, seed = 1, nucleo, tint = 0, tam }) => {
  const v = Math.max(0, Math.min(1, velho));
  const cor = misturaCor(misturaCor(TIJ.cor, "#ffb3b3", tint), TIJ.velho, v * 0.85), som = misturaCor(misturaCor(TIJ.sombra, "#e48a8f", tint), TIJ.velhoS, v * 0.85);
  const r = tam ?? Math.min(w, h) * 0.095;
  const nu: Pt = nucleo ?? [-0.62, 0.55];
  const R = rng(seed + 11);
  const manchas = Array.from({ length: 4 }, () => [(R() - 0.5) * w * 0.8, (R() - 0.5) * h * 0.8, 2 + R() * 3] as const);
  return (
    <g>
      <Massa d={ladrilho(w, h, Math.min(w, h) * 0.22, 3)} cor={cor} sombra={som} luz={Math.min(w, h) * 0.12} brilho={[-w * 0.26, -h * 0.3, w * 0.16, h * 0.09, -20]} corBrilho={TIJ.brilho} opBrilho={0.85 - v * 0.4}>
        {/* textura fofa: dois furinhos de marshmallow */}
        <circle cx={w * 0.3} cy={-h * 0.33} r={2.4} fill={som} opacity={0.6} />
        <circle cx={w * 0.37} cy={-h * 0.25} r={1.8} fill={som} opacity={0.6} />
        {v > 0 && manchas.map((m, i) => <circle key={i} cx={m[0]} cy={m[1]} r={m[2]} fill="#8d7f83" opacity={0.45 * v} />)}
      </Massa>
      <Nucleo x={nu[0] * w * 0.5} y={nu[1] * h * 0.5} r={Math.min(w, h) * 0.085} velho={v} />
      {v > 0.05 && (
        <g opacity={Math.min(1, v * 1.6)}>
          <Risco d={`M${-w * 0.5} ${-h * 0.18} l${w * 0.12} ${h * 0.04} l${-w * 0.03} ${h * 0.1} l${w * 0.1} ${h * 0.05}`} sw={SWD * 0.9} />
          <Risco d={`M${w * 0.5} ${h * 0.12} l${-w * 0.13} ${-h * 0.02} l${w * 0.02} ${-h * 0.11} l${-w * 0.08} ${-h * 0.03}`} sw={SWD * 0.9} />
          <Risco d={`M${w * 0.08} ${-h * 0.5} l${w * 0.02} ${h * 0.09} l${w * 0.07} ${h * 0.03}`} sw={SWD * 0.8} />
        </g>
      )}
      {rosto && (
        <g transform={`translate(${f1(vira * w * 0.12)} ${f1(-h * 0.06)})`}>
          <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={r} dist={3.0} vira={vira * 0.7} pele={cor} corBochecha={v > 0.5 ? "#d9a3ad" : C.rosaBochecha} />
        </g>
      )}
    </g>
  );
};

/** capacetinho amarelo de obra (origem na base; largura ≈ 112·s) */
export const Capacetinho: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <Massa d="M-48 0 C-48 -40 -26 -58 0 -58 C26 -58 48 -40 48 0 Z" cor={C.amarelo} sombra={C.amareloS} luz={8} brilho={[-22, -38, 12, 6, -30]}>
      <path d="M-8 -58 L-8 0 L8 0 L8 -58 Z" fill={C.amareloB} opacity={0.5} />
    </Massa>
    <Risco d="M-8 -56 L-8 -4 M8 -56 L8 -4" sw={2.6} />
    <Massa d="M-60 -3 C-30 -11 30 -11 60 -3 L60 6 C30 -2 -30 -2 -60 6 Z" cor={C.amarelo} sombra={C.amareloS} luz={3} brilho={null} sw={SW * 0.9} />
  </g>
);

/** colher de pedreiro; origem no punho, aponta para +x. `massa` = bolota de argamassa na lâmina */
export const ColherPedreiro: React.FC<{ massa?: boolean; s?: number }> = ({ massa = false, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <Massa d="M-16 -7 L18 -7 A7 7 0 0 1 18 7 L-16 7 A7 7 0 0 1 -16 -7 Z" cor="#b9784a" sombra="#8a5230" luz={3} brilho={[-4, -3, 10, 2, 0]} sw={SW * 0.8} />
    <path d="M18 0 L30 -14 L36 -14" fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 0 L30 -14 L36 -14" fill="none" stroke={C.metalS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    <Massa d="M30 -14 L66 -34 Q74 -36 78 -30 L110 -12 Q112 -8 108 -6 L66 4 Q60 4 56 0 Z" cor={C.metal} sombra={C.metalS} luz={5} brilho={[62, -22, 14, 3, -25]} corBrilho={C.metalB} opBrilho={0.9} sw={SW * 0.85} />
    {massa && <Massa d="M58 -22 C60 -40 90 -42 96 -24 C100 -14 64 -10 58 -22 Z" cor={TIJ.massa} sombra={TIJ.massaS} luz={4} brilho={[70, -32, 8, 3, -10]} sw={SW * 0.8} />}
  </g>
);

const Estrela: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => {
  const pts = Array.from({ length: 10 }, (_, i) => { const g = (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.48 : r; return `${f1(Math.cos(g) * rr)},${f1(Math.sin(g) * rr)}`; }).join(" ");
  return <polygon transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`} points={pts} fill={C.amarelo} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />;
};
/** estrelinhas de tontura girando numa elipse (centro na origem) */
export const EstrelasTontas: React.FC<{ a: number; rx?: number; ry?: number; n?: number; r?: number }> = ({ a, rx = 54, ry = 13, n = 3, r = 11 }) => {
  const its = Array.from({ length: n }, (_, i) => { const g = a * 4.2 + (i * Math.PI * 2) / n; return { x: Math.cos(g) * rx, y: Math.sin(g) * ry, z: Math.sin(g), g }; }).sort((p, q) => p.z - q.z);
  return <g>{its.map((p, i) => <Estrela key={i} x={p.x} y={p.y} r={r * (0.8 + 0.3 * p.z)} rot={p.g * 40} />)}</g>;
};

export type TijolinhoProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number; a?: number; seed?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number; s?: [number, number]; sombra?: boolean;
  capacete?: boolean; colher?: boolean; massa?: boolean; /** argamassa na colher */ colherAng?: number;
  tonto?: boolean; velho?: number; encaixado?: boolean; objD?: React.ReactNode; objE?: React.ReactNode;
};

const FW = 112, FH = 116, FY = -30 - FH / 2; // face frontal: 112×116, base a 30 do chão

export const Tijolinho: React.FC<TijolinhoProps> = ({
  expr, olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, a = 0, seed = 1, maoE, maoD, fechaE = 0.5, fechaD, dedoD, dedoE, passo = 0, s = [1, 1], sombra = true,
  capacete = false, colher = false, massa = false, colherAng = -30, tonto = false, velho = 0, encaixado = false, objD, objE,
}) => {
  const ex: Expr = expr ?? (tonto ? "tonto" : "feliz");
  const v = Math.max(0, Math.min(1, velho));
  if (encaixado) return <g transform={`scale(${s[0]} ${s[1]}) translate(0 ${-FH / 2})`}><FaceTijolo w={FW} h={FH} expr={ex} olhar={olhar} pisca={pisca} boca={boca} vira={vira} velho={v} seed={seed} /></g>;
  const top = misturaCor(TIJ.topo, "#ddd3d2", v * 0.85), lado = misturaCor(TIJ.lado, TIJ.velhoS, v * 0.85), som = misturaCor(TIJ.sombra, TIJ.velhoS, v * 0.85), cor = misturaCor(TIJ.cor, TIJ.velho, v * 0.85);
  const dx = 12 + vira * 22, dy = 15;
  const x0 = -FW / 2, x1 = FW / 2, y0 = FY - FH / 2, y1 = FY + FH / 2, rr = 22;
  // tampa (topo) e lateral: aparecem por trás da face
  const tampa = `M${x0 + rr * 0.5} ${y0 + 6} Q${x0 + 4} ${y0 - 2} ${x0 + dx + rr * 0.7} ${y0 - dy} L${x1 + dx - rr * 0.5} ${y0 - dy} Q${x1 + dx} ${y0 - dy} ${x1 + dx - 2} ${y0 - dy + 8} L${x1 - 4} ${y0 + 8} Z`;
  const ladoD = dx > 0
    ? `M${x1 - 6} ${y0 + 10} L${x1 + dx - 3} ${y0 - dy + 10} Q${x1 + dx + 2} ${FY} ${x1 + dx - 3} ${y1 - dy - 10} L${x1 - 6} ${y1 - 8} Z`
    : `M${x0 + 6} ${y0 + 10} L${x0 + dx + 3} ${y0 - dy + 10} Q${x0 + dx - 2} ${FY} ${x0 + dx + 3} ${y1 - dy - 10} L${x0 + 6} ${y1 - 8} Z`;
  const pE: Pt = [-24 - passo * 18, -4 + Math.max(0, passo) * -10], pD: Pt = [24 + passo * 18, -4 + Math.max(0, -passo) * -10];
  const oE: Pt = [-FW / 2 + 6, FY + 8], oD: Pt = [FW / 2 - 6, FY + 8];
  const mE: Pt = maoE ?? [-84, -46], mD: Pt = maoD ?? (colher ? [86, -70] : [84, -46]);
  const bE = curva(oE, mE, 0.16, 1), bD = curva(oD, mD, 0.16, -1);
  const pele = misturaCor(TIJ.sombra, TIJ.velhoS, v * 0.85);
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={72} />}
      {/* pernas + pés */}
      <Membro de={[-22, -34]} ate={pE} larg={12} cor={pele} k={0.08} lado={1} sw={SW * 0.9} />
      <Membro de={[22, -34]} ate={pD} larg={12} cor={pele} k={0.08} lado={-1} sw={SW * 0.9} />
      {[[pE, -1], [pD, 1]].map(([p, l], i) => {
        const P = p as Pt, L = l as number;
        return capacete
          ? <g key={i} transform={`translate(${P[0] + L * 4} ${P[1] + 4}) scale(${L} 1)`}><Massa d="M-11 -16 L8 -16 L9 -8 C19 -7 25 -3 25 3 L25 5 L-12 5 Z" cor="#8a5a34" sombra="#5e3a20" luz={4} brilho={[-3, -11, 5, 3]} sw={SW * 0.8} /><path d="M-12 2 L25 2" stroke={C.linha} strokeWidth={3} /></g>
          : <g key={i} transform={`translate(${P[0] + L * 5} ${P[1] + 2})`}><Massa d="M-13 0 A13 9 0 1 1 13 0 A13 9 0 1 1 -13 0 Z" cor={cor} sombra={som} luz={3} brilho={[-4, -4, 5, 2.5]} sw={SW * 0.85} /></g>;
      })}
      <g transform={`rotate(${incl} 0 ${y1})`}>
        <Massa d={tampa} cor={top} sombra={top} brilho={null} luz={0} />
        <Massa d={ladoD} cor={lado} sombra={lado} brilho={null} luz={0} />
        <g transform={`translate(0 ${FY})`}>
          <FaceTijolo w={FW} h={FH} expr={ex} olhar={olhar} pisca={pisca} boca={boca} vira={vira} velho={v} seed={seed} />
        </g>
        {capacete && <Em x={dx * 0.55} y={y0 - dy * 0.35} rot={-4 + vira * 4}><Capacetinho s={0.98} /></Em>}
        {tonto && <g transform={`translate(${dx * 0.5} ${y0 - (capacete ? 52 : 18)})`}><EstrelasTontas a={a} /></g>}
      </g>
      {/* braços */}
      <Membro de={oE} ate={mE} larg={11} cor={pele} k={0.16} lado={1} sw={SW * 0.9} />
      <Membro de={oD} ate={mD} larg={11} cor={pele} k={0.16} lado={-1} sw={SW * 0.9} />
      {objE && <Em x={mE[0]} y={mE[1]}>{objE}</Em>}
      {objD && <Em x={mD[0]} y={mD[1]}>{objD}</Em>}
      {colher && <Em x={mD[0]} y={mD[1]} rot={colherAng}><ColherPedreiro massa={massa} s={1} /></Em>}
      <Mao x={mE[0]} y={mE[1]} ang={bE.ang} r={12} cor={cor} sombra={som} lado={-1} fecha={fechaE} dedo={dedoE} />
      <Mao x={mD[0]} y={mD[1]} ang={colher ? colherAng : bD.ang} r={12} cor={cor} sombra={som} lado={1} fecha={fechaD ?? (colher ? 0.9 : 0.5)} dedo={dedoD} />
    </g>
  );
};

/* ------------------------------------------------------------------ PAREDE */
export type Troca = { col: number; row: number; t: number; soEntra?: boolean };
/** quanto depois de `t` o tijolo novo encaixa (s) */
export const TROCA_ENCAIXE = 1.2;

/**
 * Parede de carne feita de tijolinhos encaixados em zigue-zague (fiadas alternadas meio tijolo), com argamassa rosa-escura.
 * Origem no canto superior esquerdo; tamanho = cols·bw × rows·bh. Linhas ímpares têm cols+1 tijolos (col 0 é o meio-tijolo
 * cortado da esquerda). `faltando`: buracos. `trocando`: em t o tijolo velho treme e cai; em t+1,2 um novo encaixa
 * (soEntra = só o novo encaixa em t+1,2, o buraco já existia).
 */
export const ParedeTijolinhos: React.FC<{
  cols?: number; rows?: number; a?: number; rostos?: boolean; faltando?: [number, number][]; trocando?: Troca[];
  bw?: number; bh?: number; gap?: number; seed?: number; velhos?: [number, number][]; borda?: boolean;
}> = ({ cols = 6, rows = 4, a = 0, rostos = true, faltando = [], trocando = [], bw = 124, bh = 100, gap = 12, seed = 1, velhos = [], borda = true }) => {
  const id = useUid("par");
  const W = cols * bw, H = rows * bh;
  const tem = (l: [number, number][], c: number, r: number) => l.some(([cc, rr]) => cc === c && rr === r);
  const EXPRS: Expr[] = ["feliz", "neutro", "feliz", "sono", "feliz", "neutro", "maroto", "feliz"];
  const caindo: React.ReactNode[] = [];
  const tijolos: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? -bw / 2 : 0, n = r % 2 ? cols + 1 : cols;
    for (let c = 0; c < n; c++) {
      const cx = off + c * bw + bw / 2, cy = r * bh + bh / 2, k = r * 31 + c * 7 + seed * 13;
      const R = rng(k);
      const tint = R() * 0.35, ex = EXPRS[Math.floor(R() * EXPRS.length)], nu: Pt = [(R() > 0.5 ? 1 : -1) * 0.6, 0.5 + R() * 0.1];
      const ol: Pt = [Math.sin(a * 0.7 + k) * 0.6, Math.cos(a * 0.5 + k) * 0.3];
      const resp = 1 + 0.012 * Math.sin(a * 2.2 + k);
      const tr = trocando.find((t) => t.col === c && t.row === r);
      const buraco = (
        <g key={`h${c}`} transform={`translate(${cx} ${cy})`}>
          <path d={ladrilho(bw - gap, bh - gap, 18, 0)} fill={C.carneFundo} stroke={C.linha} strokeWidth={SW * 0.8} />
          <path d={`M${-(bw - gap) / 2 + 6} ${-(bh - gap) / 2 + 14} Q0 ${-(bh - gap) / 2 + 2} ${(bw - gap) / 2 - 6} ${-(bh - gap) / 2 + 14}`} fill="none" stroke="#4a0f1f" strokeWidth={14} opacity={0.7} />
        </g>
      );
      if (tem(faltando, c, r) && !tr) { tijolos.push(buraco); continue; }
      const face = (o: Partial<FaceTijoloProps>) => <FaceTijolo w={bw - gap} h={bh - gap} expr={rostos ? ex : "neutro"} rosto={rostos} olhar={ol} pisca={piscar(a, k)} seed={k} tint={tint} nucleo={nu} {...o} />;
      if (tr) {
        const tE = tr.t + TROCA_ENCAIXE;
        // velho: treme e cai
        if (!tr.soEntra) {
          if (a < tr.t) {
            const treme = a > tr.t - 0.5 ? Math.sin(a * 70) * 3 : 0;
            tijolos.push(<g key={c} transform={`translate(${cx + treme} ${cy})`}>{face({ velho: 1, expr: a > tr.t - 0.5 ? "tonto" : "sono" })}</g>);
            continue;
          }
          const p = (a - tr.t) / 1.1;
          if (p < 1) caindo.push(<g key={`c${r}-${c}`} opacity={1 - Math.max(0, p - 0.7) / 0.3} transform={`translate(${cx + p * 40} ${cy + 26 * p + 820 * p * p}) rotate(${p * 80}) scale(${1 + p * 0.25})`}>{face({ velho: 1, expr: "tonto" })}</g>);
        }
        if (a < tE - 0.32) { tijolos.push(buraco); continue; }
        if (a < tE) {
          const q = (a - (tE - 0.32)) / 0.32, e = q * q;
          tijolos.push(buraco);
          caindo.push(<g key={`n${r}-${c}`} opacity={Math.min(1, q * 3)} transform={`translate(${cx} ${cy - 30 * (1 - e)}) scale(${1.45 - 0.45 * e})`}>{face({ expr: "feliz" })}</g>);
          continue;
        }
        const sq = 1 - 0.12 * Math.exp(-6 * (a - tE)) * Math.cos((a - tE) * 22);
        tijolos.push(<g key={c} transform={`translate(${cx} ${cy}) scale(${2 - sq} ${sq})`}>{face({ expr: a < tE + 1.2 ? "ri" : ex })}</g>);
        if (a < tE + 0.8) {
          const p = (a - tE) / 0.8;
          caindo.push(<g key={`b${r}-${c}`} transform={`translate(${cx} ${cy})`} opacity={1 - p}>{[0, 1, 2, 3, 4, 5].map((i) => { const g = (i / 6) * Math.PI * 2 + 0.4; return <Brilhinho key={i} x={Math.cos(g) * (bw * 0.45 + p * 60)} y={Math.sin(g) * (bh * 0.45 + p * 50)} r={14 * (1 - p * 0.5)} cor={C.amareloB} />; })}</g>);
        }
        continue;
      }
      tijolos.push(<g key={c} transform={`translate(${cx} ${cy}) scale(1 ${resp})`}>{face({ velho: tem(velhos, c, r) ? 0.8 : 0, expr: tem(velhos, c, r) ? "sono" : ex })}</g>);
    }
  }
  return (
    <g>
      <clipPath id={id}><rect x={0} y={0} width={W} height={H} rx={borda ? 26 : 0} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {/* argamassa */}
        <rect x={0} y={0} width={W} height={H} fill={TIJ.massa} />
        {Array.from({ length: Math.round(W * H / 9000) }, (_, i) => { const R = rng(i + seed * 3); return <circle key={i} cx={R() * W} cy={R() * H} r={1.5 + R() * 2.5} fill={TIJ.massaS} opacity={0.6} />; })}
        {tijolos}
        {/* brilho úmido passando na parede */}
        <path d={`M${-40} ${H * 0.25} Q${W * 0.3} ${H * 0.12} ${W + 40} ${H * 0.2}`} fill="none" stroke="#fff" strokeWidth={10} opacity={0.18} />
      </g>
      {borda && <rect x={0} y={0} width={W} height={H} rx={26} fill="none" stroke={C.linha} strokeWidth={SW} />}
      {caindo}
    </g>
  );
};
