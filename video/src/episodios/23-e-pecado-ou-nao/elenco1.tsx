// Ep. 23 — parte 1 (gancho): peças de cena novas (caneca, mesa com toalha, mão da tia com carimbo, balão de palavrão, caixa de mudança,
// Bíblia grande que abre, selo LIBERA/PROÍBE, cartões numerados, bloquinho, vento, fundos). Tudo em estilo v2 (traço #3b2416, cor chapada).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { CarimboMao } from "./quiz";

const L = M.linha;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ caneca de cerveja (origem = centro da base)
export const Caneca: React.FC<{ a: number; esp?: number }> = ({ a, esp = 1 }) => (
  <g>
    <ellipse cx={4} cy={4} rx={92} ry={12} fill={L} opacity={0.18} />
    <path d="M76 -160 Q136 -164 134 -102 Q132 -44 70 -42" fill="none" stroke={L} strokeWidth={22} strokeLinecap="round" />
    <path d="M76 -160 Q136 -164 134 -102 Q132 -44 70 -42" fill="none" stroke="#f0b73d" strokeWidth={9} strokeLinecap="round" />
    <path d="M-80 -192 L80 -192 L72 -10 Q70 0 60 0 L-60 0 Q-70 0 -72 -10 Z" fill="#f2b73c" stroke={L} strokeWidth={5.5} strokeLinejoin="round" />
    <path d="M-62 -168 L-56 -34" stroke="#fde39a" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
    <path d="M-72 -96 L72 -96" stroke="#d99a26" strokeWidth={4} opacity={0.6} />
    {/* bolhinhas subindo */}
    {Array.from({ length: 8 }, (_, i) => {
      const ph = ((a * 0.55 + i * 0.173) % 1);
      return <circle key={i} cx={-48 + ((i * 37) % 96) + Math.sin(a * 3 + i) * 3} cy={-14 - ph * 160} r={3.5 + (i % 3)} fill="#fff3c4" stroke="#d99a26" strokeWidth={1.6} opacity={1 - ph * 0.4} />;
    })}
    {/* espuma transbordando */}
    {[[-62, -192, 32], [-28, -214, 38], [8, -204, 36], [44, -216, 36], [70, -194, 30]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y + Math.sin(a * 5 + i * 1.3) * 4 * esp - (esp > 1 ? (esp - 1) * 20 : 0)} r={r * (0.96 + 0.06 * Math.sin(a * 6 + i))} fill="#fffaf0" stroke={L} strokeWidth={4.5} />
    ))}
    <path d="M-84 -186 Q-92 -150 -80 -132 Q-70 -148 -72 -180 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M84 -186 Q96 -140 82 -114 Q72 -140 74 -180 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => {
      const ph = ((a * 0.9 + i * 0.37) % 1);
      return <circle key={i} cx={-30 + i * 34 + Math.sin(a * 4 + i) * 5} cy={-250 - ph * 56} r={9 * (1 - ph * 0.7)} fill="#fffaf0" stroke={L} strokeWidth={3} opacity={1 - ph} />;
    })}
  </g>
);

// ------------------------------------------------------------------ mesa de toalha de crochê (primeiro plano)
export const MesaToalha: React.FC<{ x0: number; x1: number; y0: number; yf: number }> = ({ x0, x1, y0, yf }) => {
  const n = Math.round((x1 - x0) / 70), dx = (x1 - x0 - 40) / n;
  return (
    <g filter="url(#t2)">
      <path d={`M${x0 + 20} ${y0 + 26} L${x1 - 20} ${y0 + 26} L${x1 - 20} ${yf} ${[...Array(n)].map((_, i) => `L${x1 - 20 - dx * (i + 1) + dx * 0.5} ${yf + 46} L${x1 - 20 - dx * (i + 1)} ${yf}`).join(" ")} Z`} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${x0} ${y0 + 26} L${x0 + 60} ${y0 - 10} L${x1 - 60} ${y0 - 10} L${x1} ${y0 + 26} Z`} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {/* crochê: bolinhas e arco na barra */}
      {Array.from({ length: n * 2 }, (_, i) => <circle key={i} cx={x0 + 40 + (i * (x1 - x0 - 80)) / (n * 2 - 1)} cy={y0 + 66 + (i % 2) * 10} r={6} fill="none" stroke="#c9b48c" strokeWidth={3} />)}
      <path d={`M${x0 + 20} ${yf - 34} Q${(x0 + x1) / 2} ${yf - 12} ${x1 - 20} ${yf - 34}`} fill="none" stroke="#c9b48c" strokeWidth={3} strokeDasharray="4 8" />
    </g>
  );
};

// ------------------------------------------------------------------ mão da tia com o carimbo (entra de fora da tela)
/** origem = centro da base de borracha do carimbo; o braço sobe em −y. */
export const MaoCarimbo: React.FC<{ s?: number; rot?: number; tinta?: number }> = ({ s = 1, rot = 0, tinta = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <CarimboMao s={1} tinta={tinta} />
    <g filter="url(#t2)">
      <path d="M-38 -128 L-30 -1300 L30 -1300 L38 -128 Z" fill="#6f8fbf" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-34 -150 Q-10 -160 34 -150 L38 -128 Q0 -118 -38 -128 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={-88} r={27} fill={PELE.clara} stroke={L} strokeWidth={4.5} />
      <path d="M-22 -96 q14 -14 40 -6 M-22 -84 q14 -8 40 -2 M-18 -72 q14 -4 34 2" fill="none" stroke={L} strokeWidth={3.2} strokeLinecap="round" />
    </g>
  </g>
);

// ------------------------------------------------------------------ balão de grito (palavrão com símbolos)
export const BalaoGrito: React.FC<{ k: number; a: number; txt: string; x: number; y: number; rx?: number; ry?: number; tam?: number; cauda?: [number, number] }> = ({
  k, a, txt, x, y, rx = 260, ry = 170, tam = 170, cauda,
}) => {
  if (k <= 0.01) return null;
  const n = 15;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const g = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 0.78 : 1 + 0.06 * Math.sin(a * 14 + i);
    return `${Math.cos(g) * rx * r},${Math.sin(g) * ry * r}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${-4 + Math.sin(a * 9) * 1.4}) scale(${k})`} filter="url(#t2)">
      {cauda && <path d={`M-40 ${ry * 0.5} L${cauda[0] - x} ${cauda[1] - y} L40 ${ry * 0.55} Z`} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />}
      <polygon points={pts} fill="#fffaf0" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <text x={0} y={tam * 0.34} fontFamily={FONTE.titulo} fontSize={tam} fill={COR.verm} textAnchor="middle" letterSpacing={4}>{txt}</text>
    </g>
  );
};

/** balão de fala redondo (para "MENINO!") */
export const BalaoFala: React.FC<{ k: number; txt: string; x: number; y: number; w: number; h?: number; tam?: number; cauda: [number, number]; rot?: number }> = ({ k, txt, x, y, w, h = 170, tam = 110, cauda, rot = -3 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} filter="url(#t2)">
      <path d={`M${-w / 4} ${h / 2 - 8} L${cauda[0] - x} ${cauda[1] - y} L${w / 6} ${h / 2 - 8} Z`} fill="#fffaf0" stroke={L} strokeWidth={5.5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#fffaf0" stroke={L} strokeWidth={6} />
      <path d={`M${-w / 4 + 4} ${h / 2 - 5} L${w / 6 - 4} ${h / 2 - 5}`} stroke="#fffaf0" strokeWidth={9} />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={COR.verm} textAnchor="middle" letterSpacing={3}>{txt}</text>
    </g>
  );
};

// ------------------------------------------------------------------ caixa de mudança
export const Caixa: React.FC<{ w?: number; h?: number }> = ({ w = 250, h = 180 }) => (
  <g filter="url(#t2)">
    <path d={`M${-w / 2} ${-h / 2} L${-w / 2 + 26} ${-h / 2 - 34} L${w / 2 + 26} ${-h / 2 - 34} L${w / 2} ${-h / 2} Z`} fill="#dcb07a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${w / 2} ${-h / 2} L${w / 2 + 26} ${-h / 2 - 34} L${w / 2 + 26} ${h / 2 - 34} L${w / 2} ${h / 2} Z`} fill="#b88652" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#c8975c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M-30 ${-h / 2} L-30 ${-h / 2 - 34} L30 ${-h / 2 - 34} L30 ${-h / 2} Z`} fill="#eed7a0" stroke={L} strokeWidth={4} />
    <rect x={-30} y={-h / 2} width={60} height={h} fill="#eed7a0" stroke={L} strokeWidth={4} />
    <rect x={-w / 2 + 16} y={h / 2 - 54} width={60} height={22} rx={11} fill="#8f6538" stroke={L} strokeWidth={3} />
    <text x={w / 2 - 74} y={h / 2 - 40} fontFamily={FONTE.titulo} fontSize={44} fill={COR.tinta} textAnchor="middle" letterSpacing={1}>MUDANÇA</text>
  </g>
);

// ------------------------------------------------------------------ selo redondo (LIBERA / PROÍBE)
export const Selo: React.FC<{ txt: string; cor: string; escuro: string; s?: number; rot?: number; ex?: number }> = ({ txt, cor, escuro, s = 1, rot = -8, ex = 1 }) => {
  const n = 18;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const g = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 150 : 172;
    return `${Math.cos(g) * r},${Math.sin(g) * r}`;
  }).join(" ");
  return (
    <g transform={`rotate(${rot}) scale(${s * ex} ${s})`} filter="url(#tinta)">
      <polygon points={pts} fill={cor} stroke={escuro} strokeWidth={8} strokeLinejoin="round" />
      <circle r={128} fill="none" stroke="#fffaf0" strokeWidth={6} />
      <circle r={116} fill="none" stroke="#fffaf0" strokeWidth={3} strokeDasharray="2 10" strokeLinecap="round" />
      <text x={0} y={30} fontFamily={FONTE.titulo} fontSize={txt.length > 6 ? 84 : 98} fill="#fffaf0" textAnchor="middle" letterSpacing={4}>{txt}</text>
    </g>
  );
};

// ------------------------------------------------------------------ Bíblia grande que abre (origem = centro do livro aberto)
const BW = 420, BH = 560;
export const BibliaGrande: React.FC<{ abre: number; a: number; vento?: number; fita?: boolean }> = ({ abre, a, vento = 0, fita = true }) => {
  const sx = Math.cos(Math.PI * c01(abre));
  const hx = (-BW / 2) * (1 - c01(abre));
  const aberto = Math.max(0, -sx);
  const linhas = (x0: number, n = 17) => Array.from({ length: n }, (_, i) => (
    <path key={i} d={`M${x0 + 38} ${-BH / 2 + 96 + i * 24} L${x0 + BW - 48 - (i % 5 === 4 ? 70 : 0)} ${-BH / 2 + 96 + i * 24}`} stroke="#5c4a36" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
  ));
  const pagina = (x0: number, dir: 1 | -1) => (
    <g>
      <path d={`M${x0} ${-BH / 2} L${x0 + dir * BW} ${-BH / 2 + 8} L${x0 + dir * BW} ${BH / 2 - 8} L${x0} ${BH / 2} Z`} fill="#fbf1d6" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
  // folhas virando com o vento
  const folhas = vento > 0 ? [0, 1, 2, 3].map((i) => {
    const p = ((a * 1.5 * (0.6 + 0.4 * vento) + i * 0.27) % 1);
    const fx = Math.cos(Math.PI * p);
    const lift = Math.sin(Math.PI * p) * 36 * vento;
    return (
      <g key={i} transform={`translate(${hx} ${-lift * 0.4}) scale(${fx} 1)`}>
        <path d={`M0 ${-BH / 2 + lift * 0.2} L${BW - 14} ${-BH / 2 + 8 - lift} L${BW - 14} ${BH / 2 - 8 - lift * 0.2} L0 ${BH / 2} Z`} fill="#fbf1d6" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        {linhas(-BW * 0.04, 12)}
      </g>
    );
  }) : null;
  const capaEl = (
    <g transform={`translate(${hx} 0) scale(${sx} 1)`}>
      <path d={`M0 ${-BH / 2 - 14} L${BW + 16} ${-BH / 2 - 14} L${BW + 16} ${BH / 2 + 14} L0 ${BH / 2 + 14} Z`} fill={sx > 0 ? "#7b4a2c" : "#caa56e"} stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {sx > 0 && (
        <g>
          <rect x={26} y={-BH / 2 + 18} width={BW - 20} height={BH - 8} fill="none" stroke="#dcaa48" strokeWidth={5} />
          <g transform={`translate(${BW / 2 + 12} -10)`}>
            <path d="M0 -130 L0 130 M-70 -52 L70 -52" stroke={L} strokeWidth={30} strokeLinecap="round" />
            <path d="M0 -130 L0 130 M-70 -52 L70 -52" stroke="#e7b94f" strokeWidth={18} strokeLinecap="round" />
          </g>
          <path d="M0 -270 L0 290" stroke="#5a3219" strokeWidth={14} />
        </g>
      )}
    </g>
  );
  return (
    <g filter="url(#t2)">
      <ellipse cx={0} cy={BH / 2 + 26} rx={BW * 1.02} ry={34} fill={L} opacity={0.2} />
      {/* capa de trás */}
      <path d={`M${hx - BW * aberto - 30} ${-BH / 2 - 26} L${hx + BW + 30} ${-BH / 2 - 26} L${hx + BW + 30} ${BH / 2 + 28} L${hx - BW * aberto - 30} ${BH / 2 + 28} Z`} fill="#6b3f24" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {abre > 0.3 && <path d={`M${hx - BW * aberto - 16} ${-BH / 2 - 12} L${hx + BW + 16} ${-BH / 2 - 12} L${hx + BW + 16} ${BH / 2 + 14} L${hx - BW * aberto - 16} ${BH / 2 + 14} Z`} fill="none" stroke="#dcaa48" strokeWidth={4} />}
      {sx <= 0 && capaEl}
      {abre > 0.3 && <>
        {/* páginas direita e esquerda */}
        {pagina(hx, 1)}
        <path d={`M${hx + BW - 12} ${-BH / 2 + 10} L${hx + BW - 2} ${-BH / 2 + 14} L${hx + BW - 2} ${BH / 2 - 14} L${hx + BW - 12} ${BH / 2 - 10}`} fill="none" stroke="#d6c39a" strokeWidth={4} />
        {linhas(hx)}
        <g transform={`translate(${hx + BW / 2} ${-BH / 2 + 56})`}><path d="M0 -26 L0 26 M-18 -8 L18 -8" stroke="#c18a33" strokeWidth={8} strokeLinecap="round" /></g>
        {aberto > 0.85 && <>
          {pagina(hx, -1)}
          {linhas(hx - BW)}
          <g transform={`translate(${hx - BW / 2} ${-BH / 2 + 56})`}><path d="M-22 0 q22 -30 44 0 q-22 16 -44 0" fill="#dcaa48" stroke={L} strokeWidth={3} /></g>
        </>}
        {fita && <path d={`M${hx + 80} ${BH / 2 - 6} L${hx + 100} ${BH / 2 + 74} L${hx + 90} ${BH / 2 + 62} L${hx + 76} ${BH / 2 + 78} L${hx + 62} ${BH / 2 - 4} Z`} fill="#b4452f" stroke={L} strokeWidth={4} strokeLinejoin="round" />}
        {aberto > 0.85 && <path d={`M${hx - 26} ${-BH / 2 + 4} L${hx + 26} ${-BH / 2 + 8} L${hx + 26} ${BH / 2 - 8} L${hx - 26} ${BH / 2 - 4} Z`} fill={L} opacity={0.16} />}
        {aberto > 0.85 && [0, 1, 2].map((i) => <path key={i} d={`M${hx - BW + 6} ${BH / 2 + 4 + i * 5} L${hx + BW - 6} ${BH / 2 + 4 + i * 5}`} stroke={L} strokeWidth={3} opacity={0.5} />)}
        {folhas}
      </>}
      {sx > 0 && capaEl}
    </g>
  );
};

// ------------------------------------------------------------------ cartão numerado (só o número aparece)
export const CartaoNum: React.FC<{ n: number; brilho?: number }> = ({ n, brilho = 0 }) => (
  <g filter="url(#tinta)">
    <path d="M-104 -150 L104 -156 L108 150 L-100 156 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-84 -130 L84 -136 L88 130 L-80 136 Z" fill="none" stroke={n === 10 ? COR.verm : COR.tinta} strokeWidth={3} opacity={0.7} />
    <path d="M-104 -150 L-34 -154 L-38 -112 L-100 -108 Z" fill={n === 10 ? COR.verm : COR.tinta} />
    <text x={-68} y={-122} fontFamily={FONTE.titulo} fontSize={30} fill={COR.papel} textAnchor="middle">?</text>
    <text x={2} y={n === 10 ? 52 : 62} fontFamily={FONTE.titulo} fontSize={n === 10 ? 138 : 176} fill={n === 10 ? COR.verm : COR.tinta} textAnchor="middle" letterSpacing={n === 10 ? -4 : 0}>{n}</text>
    {brilho > 0 && <rect x={-104} y={-156} width={212} height={312} fill="#fff7d8" opacity={brilho * 0.5} />}
  </g>
);

// ------------------------------------------------------------------ bloquinho com riscos de contagem + lápis (origem = mão)
export const Bloquinho: React.FC<{ n: number; rot?: number; s?: number }> = ({ n, rot = -6, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <path d="M-52 -26 L52 -30 L56 -150 L-48 -156 Z" fill="#fff3b0" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-42 ${-60 - i * 22} L46 ${-62 - i * 22}`} stroke="#c9b27a" strokeWidth={2.4} />)}
    <path d="M-52 -152 L56 -150" stroke={L} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-44 + i * 11.5} cy={-152} r={3.4} fill={L} />)}
    {/* riscos de contagem (grupos de 5) */}
    {Array.from({ length: Math.min(n, 5) }, (_, i) => <path key={i} d={`M${-34 + i * 11} -126 L${-34 + i * 11 + 1} -90`} stroke={COR.verm} strokeWidth={4.4} strokeLinecap="round" />)}
    {n >= 5 && <path d="M-40 -100 L24 -118" stroke={COR.verm} strokeWidth={4.4} strokeLinecap="round" />}
    {Array.from({ length: Math.max(0, Math.min(n - 5, 5)) }, (_, i) => <path key={i} d={`M${-34 + i * 11} -78 L${-34 + i * 11 + 1} -44`} stroke={COR.verm} strokeWidth={4.4} strokeLinecap="round" />)}
  </g>
);
export const Lapis: React.FC<{ rot?: number }> = ({ rot = 30 }) => (
  <g transform={`rotate(${rot})`} filter="url(#t2)">
    <path d="M-7 8 L7 8 L7 -78 L-7 -78 Z" fill="#f2c14e" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M-7 8 L0 26 L7 8 Z" fill="#f1d5b0" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-2.5 20 L0 26 L2.5 20 Z" fill={L} />
    <path d="M-7 -78 L7 -78 L7 -92 Q0 -98 -7 -92 Z" fill="#e48c8c" stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ vento (riscos horizontais correndo para a esquerda)
export const Vento: React.FC<{ a: number; de: number; ate: number; ys: number[]; vel?: number }> = ({ a, de, ate, ys, vel = 2.4 }) => {
  if (a < de || a > ate) return null;
  const fade = Math.min(1, (a - de) / 0.12, (ate - a) / 0.2);
  return (
    <g opacity={fade} fill="none" strokeLinecap="round">
      {ys.map((y, i) => {
        const ph = ((a - de) * vel * (0.8 + (i % 3) * 0.2) + i * 0.31) % 1;
        const x = 2300 - ph * 2900;
        const len = 380 + (i % 4) * 90;
        const d = `M${x} ${y} q${-len * 0.3} ${-26 - (i % 3) * 8} ${-len * 0.6} 0 t${-len * 0.4} 6`;
        return (
          <g key={i}>
            <path d={d} stroke={L} strokeWidth={26} />
            <path d={d} stroke="#fffaf0" strokeWidth={15} />
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ fundos
export const FundoRaios: React.FC<{ a: number; cx: number; cy: number; cor?: string; cor2?: string }> = ({ a, cx, cy, cor = "#f6dba0", cor2 = "#f0c777" }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill={cor} />
    {Array.from({ length: 18 }, (_, i) => {
      const g0 = (i / 18) * 360 + a * 4, g1 = g0 + 10;
      const p = (g: number) => `${cx + Math.cos((g * Math.PI) / 180) * 2600} ${cy + Math.sin((g * Math.PI) / 180) * 2600}`;
      return <path key={i} d={`M${cx} ${cy} L${p(g0)} L${p(g1)} Z`} fill={cor2} opacity={0.55} />;
    })}
  </g>
);

/** mesa de madeira com tapete verde, vista de cima (cartões / ovelha) */
export const FundoMesa: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#b98558" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-200 + i * 220} -200 L${-200 + i * 220} 1280`} stroke={L} strokeWidth={3} opacity={0.2} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${60 + i * 360} ${100 + (i % 3) * 300} q40 -20 120 0`} stroke="#8f5f38" strokeWidth={5} fill="none" opacity={0.5} />)}
    <g filter="url(#t2)">
      <path d="M90 130 L1830 110 L1850 1010 L70 1030 Z" fill="#6f9a74" stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <path d="M120 160 L1800 142 L1818 982 L100 1000 Z" fill="none" stroke="#f4e9cc" strokeWidth={4} strokeDasharray="14 12" opacity={0.6} />
    </g>
  </g>
);
