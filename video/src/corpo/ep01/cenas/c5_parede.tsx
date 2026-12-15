// Peças da CENA 5 (O PERIGO): parede de tijolinhos em close com caras que reagem, coluna da parede de perfil,
// telão de ALERTA VERMELHO, marca vermelha "à mão", medida "2 cm" e o filtro de dessaturação do congelamento.
import React from "react";
import { C, Expr, FONTE, Pt, Risco, Suor, c01, mola, piscar, rng, saida, useUid } from "../../base";
import { FaceTijolo, ParedeTijolinhos } from "../../personagens/tijolinho";

const n1 = (v: number) => Math.round(v * 10) / 10;

/* ---------------------------------------------------------------- PAREDE EM CLOSE (plano 2) */
/** parede do close: origem, tamanho dos tijolos e semente (iguais aos da ParedeTijolinhos desenhada) */
export const PAR = { x: -200, y: -150, cols: 10, rows: 6, bw: 230, bh: 190, gap: 12, seed: 2 };
const EXPRS: Expr[] = ["feliz", "neutro", "feliz", "sono", "feliz", "neutro", "maroto", "feliz"];

/** centro (mundo) da célula (c, r) da parede do close */
export const celula = (c: number, r: number): Pt => {
  const off = r % 2 ? -PAR.bw / 2 : 0;
  return [PAR.x + off + c * PAR.bw + PAR.bw / 2, PAR.y + r * PAR.bh + PAR.bh / 2];
};
/** aparência original da célula (mesma conta da ParedeTijolinhos) para sobrepor uma cara que reage sem "trocar" o tijolo */
const aparencia = (c: number, r: number) => {
  const k = r * 31 + c * 7 + PAR.seed * 13, R = rng(k);
  const tint = R() * 0.35, ex = EXPRS[Math.floor(R() * EXPRS.length)], nu: Pt = [(R() > 0.5 ? 1 : -1) * 0.6, 0.5 + R() * 0.1];
  return { k, tint, ex, nu };
};

export const ParedeClose: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`translate(${PAR.x} ${PAR.y})`}>
    <ParedeTijolinhos a={a} cols={PAR.cols} rows={PAR.rows} bw={PAR.bw} bh={PAR.bh} gap={PAR.gap} seed={PAR.seed} borda={false} />
  </g>
);

/** cara de uma célula da parede do close que REAGE (sobreposta exatamente na célula). `sq` = [sx, sy] de susto/engolir. */
export const CelulaViva: React.FC<{ a: number; c: number; r: number; expr?: Expr; olhar?: Pt; boca?: number; sq?: Pt; dx?: number; vira?: number }> = ({ a, c, r, expr, olhar = [0, 0], boca = 0, sq = [1, 1], dx = 0, vira = 0 }) => {
  const [x, y] = celula(c, r), ap = aparencia(c, r);
  return (
    <g transform={`translate(${n1(x + dx)} ${n1(y)}) scale(${n1(sq[0] * 1000) / 1000} ${n1(sq[1] * 1000) / 1000})`}>
      {/* argamassa por trás (cobre a cara original quando a célula encolhe) */}
      <rect x={-PAR.bw / 2} y={-PAR.bh / 2} width={PAR.bw} height={PAR.bh} fill="#c4566a" opacity={sq[1] < 0.999 || dx !== 0 ? 1 : 0} />
      <FaceTijolo w={PAR.bw - PAR.gap} h={PAR.bh - PAR.gap} expr={expr ?? ap.ex} olhar={olhar} boca={boca} pisca={expr === "medo" || expr === "panico" ? 0 : piscar(a, ap.k)} seed={ap.k} tint={ap.tint} nucleo={ap.nu} vira={vira} />
    </g>
  );
};

/* ---------------------------------------------------------------- COLUNA DA PAREDE DE PERFIL (plano 6) */
/** parede vista de lado, à esquerda do quadro: 2 colunas de tijolinhos (caras viradas pra direita, com medo).
 *  `borda` = x da face da parede (onde o ácido vai encostar). `encolhe` 0…1: tijolos perto de `alvoY` se encolhem pra trás. */
export const ColunaParede: React.FC<{ a: number; borda: number; alvoY: number; encolhe: number; treme?: number }> = ({ a, borda, alvoY, encolhe, treme = 0 }) => {
  const id = useUid("col");
  const bw = 236, bh = 196;
  const cols = [borda - bw / 2 - 8, borda - bw * 1.5 - 20];
  const tijolos: React.ReactNode[] = [];
  cols.forEach((cx, ci) => {
    for (let r = -1; r < 7; r++) {
      const cy = -40 + r * bh + (ci % 2 ? bh / 2 : 0) + (r % 2 ? 0 : 0);
      const perto = Math.exp(-Math.pow((cy - alvoY) / 260, 2)) * (ci === 0 ? 1 : 0.5);
      const k = r * 13 + ci * 5 + 3, R = rng(k);
      const tr = treme * Math.sin(a * 60 + k) * 3 * perto;
      const ex: Expr = perto * encolhe > 0.45 ? "panico" : "medo";
      tijolos.push(
        <g key={`${ci}${r}`} transform={`translate(${n1(cx - 26 * encolhe * perto + tr)} ${n1(cy)}) scale(${n1((1 - 0.08 * encolhe * perto) * 1000) / 1000} 1)`}>
          <FaceTijolo w={bw - 14} h={bh - 14} expr={ex} olhar={[1, (alvoY - cy) / 600]} boca={ex === "panico" ? 0.3 : 0} vira={0.55} seed={k} tint={R() * 0.3} nucleo={[-0.6, 0.55]} pisca={ex === "medo" ? piscar(a, k) : 0} />
          {perto > 0.6 && encolhe > 0.3 && <Suor x={bw * 0.36} y={-bh * 0.3} s={1.3} rot={-10} />}
        </g>,
      );
    }
  });
  return (
    <g>
      <clipPath id={id}><rect x={-400} y={-300} width={borda + 400} height={1800} /></clipPath>
      <rect x={-400} y={-300} width={borda + 400} height={1800} fill="#c4566a" />
      <g clipPath={`url(#${id})`}>{tijolos}</g>
      {/* brilho úmido e linha da face */}
      <path d={`M${borda} -300 L${borda} 1500`} stroke={C.linha} strokeWidth={6} />
      <path d={`M${borda - 10} -300 L${borda - 10} 1500`} stroke="#fff" strokeWidth={5} opacity={0.25} />
    </g>
  );
};

/* ---------------------------------------------------------------- TELÃO DE ALERTA (cena 5 · 760 × 370) */
export const TelaAlerta: React.FC<{ a: number; t0: number }> = ({ a, t0 }) => {
  const pisc = Math.floor(a * 6) % 2;
  const pop = mola(a, t0, 14, 7);
  return (
    <g>
      <rect width={760} height={370} fill={pisc ? "#4a0a14" : "#7a1020"} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${n1(((i * 110 + a * 160) % 1100) - 200)} -10 l-120 400`} stroke="#ff3b3b" strokeWidth={36} opacity={0.18} />)}
      {/* triângulo de perigo */}
      <g transform={`translate(150 196) scale(${n1(pop * (1 + 0.08 * Math.sin(a * 12)) * 100) / 100})`}>
        <path d="M0 -112 L104 74 L-104 74 Z" fill={C.amarelo} stroke={C.linha} strokeWidth={10} strokeLinejoin="round" />
        <path d="M-10 -50 L10 -50 L6 22 L-6 22 Z" fill={C.linha} />
        <circle cx={0} cy={46} r={11} fill={C.linha} />
      </g>
      {/* esquema: parede + gotas chegando */}
      <g transform="translate(300 70)">
        <rect x={330} y={0} width={110} height={230} fill="#c4566a" stroke={C.linha} strokeWidth={5} />
        {[0, 1, 2, 3].map((r) => <rect key={r} x={340} y={10 + r * 56} width={90} height={46} rx={10} fill="#ffd5c8" stroke={C.linha} strokeWidth={3} />)}
        {[0, 1, 2].map((i) => {
          const x = 60 + i * 70 + ((a * 60) % 70), y = 150 + Math.abs(Math.sin(a * 6 + i)) * -16;
          return <path key={i} d={`M${n1(x)} ${n1(y - 32)} C${n1(x + 6)} ${n1(y - 20)} ${n1(x + 18)} ${n1(y - 12)} ${n1(x + 18)} ${n1(y - 2)} A18 16 0 0 1 ${n1(x - 18)} ${n1(y - 2)} C${n1(x - 18)} ${n1(y - 12)} ${n1(x - 6)} ${n1(y - 20)} ${n1(x)} ${n1(y - 32)} Z`} fill={C.acido} stroke={C.linha} strokeWidth={3.5} />;
        })}
        <path d="M20 200 L300 200" stroke="#ff5a5a" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 14" strokeDashoffset={n1(-a * 90)} />
        <path d="M300 200 l-26 -18 M300 200 l-26 18" stroke="#ff5a5a" strokeWidth={10} strokeLinecap="round" />
      </g>
      <text x={380} y={58} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={pisc ? C.amarelo : C.branco} stroke={C.linha} strokeWidth={8} paintOrder="stroke" letterSpacing={2} transform={`translate(380 46) scale(${n1(pop * 100) / 100}) translate(-380 -46)`}>PAREDE EM PERIGO!</text>
      {a - t0 < 0.12 && <rect width={760} height={370} fill="#fff" opacity={0.7 * (1 - (a - t0) / 0.12)} />}
    </g>
  );
};

/* ---------------------------------------------------------------- MARCAS À MÃO */
/** círculo vermelho "de marcador" desenhado em volta de (x, y) a partir de t */
export const CirculoMarca: React.FC<{ a: number; t: number; x: number; y: number; rx: number; ry: number; cor?: string }> = ({ a, t, x, y, rx, ry, cor = C.verm }) => {
  if (a < t) return null;
  const p = saida(c01((a - t) / 0.4));
  const pts = Array.from({ length: 41 }, (_, i) => {
    const g = -2.2 + (i / 40) * Math.PI * 2.25, w = 1 + 0.05 * Math.sin(i * 1.7);
    return `${n1(x + Math.cos(g) * rx * w)},${n1(y + Math.sin(g) * ry * w)}`;
  }).join(" ");
  const L = Math.PI * (rx + ry) * 1.15;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <polyline points={pts} stroke={C.linha} strokeWidth={17} strokeDasharray={L} strokeDashoffset={n1(L * (1 - p))} />
      <polyline points={pts} stroke={cor} strokeWidth={9} strokeDasharray={L} strokeDashoffset={n1(L * (1 - p))} />
    </g>
  );
};

/** medida "‹—› 2 cm" entre x0 e x1 na altura y */
export const MedidaCm: React.FC<{ a: number; t: number; x0: number; x1: number; y: number; texto?: string }> = ({ a, t, x0, x1, y, texto = "2 cm!" }) => {
  if (a < t) return null;
  const k = mola(a, t, 16, 8);
  const m = (x0 + x1) / 2;
  return (
    <g transform={`translate(${n1(m)} ${n1(y)}) scale(${n1(k * 100) / 100}) translate(${n1(-m)} ${n1(-y)})`}>
      {[C.linha, C.branco].map((c, i) => (
        <g key={i} stroke={c} strokeWidth={i ? 4 : 10} strokeLinecap="round" fill="none">
          <path d={`M${x0} ${y} L${x1} ${y} M${x0 + 12} ${y - 10} L${x0} ${y} L${x0 + 12} ${y + 10} M${x1 - 12} ${y - 10} L${x1} ${y} L${x1 - 12} ${y + 10}`} />
          <path d={`M${x0} ${y - 22} L${x0} ${y + 22} M${x1} ${y - 22} L${x1} ${y + 22}`} />
        </g>
      ))}
      <text x={m + 8} y={y - 40} textAnchor="middle" fontFamily={FONTE.mao} fontSize={96} fill={C.amarelo} stroke={C.linha} strokeWidth={12} strokeLinejoin="round" paintOrder="stroke" transform={`rotate(-6 ${m} ${y - 34})`}>{texto}</text>
    </g>
  );
};

/** "glup!" à mão com risquinhos */
export const Glup: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const s = a - t;
  if (s < 0 || s > 1.1) return null;
  const k = mola(a, t, 18, 8), op = 1 - c01((s - 0.8) / 0.3);
  return (
    <g transform={`translate(${x} ${y - s * 20}) scale(${n1(k * 100) / 100}) rotate(-8)`} opacity={op}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.mao} fontSize={104} fill={C.branco} stroke={C.linha} strokeWidth={13} strokeLinejoin="round" paintOrder="stroke">glup!</text>
      <Risco d="M-125 -60 L-150 -84 M-105 -90 L-115 -122 M110 -72 L140 -96" sw={6} />
    </g>
  );
};

/** filtro de saturação (0 = cinza … 1 = normal) para envolver um grupo */
export const useDesat = (sat: number) => {
  const id = useUid("ds");
  const def = (
    <filter id={id} x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse">
      <feColorMatrix type="saturate" values={String(Math.round(c01(sat) * 1000) / 1000)} />
    </filter>
  );
  return { id, def };
};
