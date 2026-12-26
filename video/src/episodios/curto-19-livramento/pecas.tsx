// Curto 19 — placas, balões e fundos de papel (mesmas peças do curto 18).
import { React, FONTE, J, L, OURO, VERM, eo, k_, pk, s_ } from "./comum";
import type { Pt } from "./comum";
import { Vila2 } from "../../estilo/v2/cenario2";
const f = (n: number) => n.toFixed(1);
/** tremida viva: pulinhos com amasso. devolve [y, rot, sx, sy, abertura] */
export const treme = (a: number, k = 1): [number, number, number, number, number] => { const p = Math.abs(s_(a * 7.4 + 0.9)), sq = Math.max(0, 1 - p * 3); return [-26 * p * k, 3.4 * s_(a * 14.8) * k, 1 + 0.06 * sq * k, 1 - 0.09 * sq * k, 0.32 * Math.max(0, p - 0.45) * k]; };

// ------------------------------------------------------------------ PLACA de papel (título) com bolinha do número
type Ln = { t: string; tam: number; cor?: string };
export const Placa: React.FC<{ a: number; de: number; ate?: number; x?: number; y?: number; linhas: Ln[]; n?: number; rot?: number; ja?: boolean; bate?: number }> = ({ a, de, ate, x = 480, y = 400, linhas, n, rot = -2, ja, bate }) => {
  const k = (ja ? 1 : pk(a, de, 0.34)) * (ate ? 1 - k_(a, ate - 0.12, ate) : 1); if (k <= 0.001) return null;
  const wd = Math.max(...linhas.map((l) => l.t.length * l.tam * 0.485)) + 92, hs = linhas.map((l) => l.tam * 0.98), h = hs.reduce((p, c) => p + c, 0) + 54; let yy = -h / 2 + 24;
  const b = bate ? Math.max(0, 1 - Math.abs(a - bate - 0.05) / 0.16) : 0;
  return <g transform={`translate(${x} ${y}) rotate(${rot + b * 1.4}) scale(${(k * (1 + 0.05 * b)).toFixed(3)})`}>
    <path d={`M${-wd / 2 + 8} ${-h / 2 + 14} L${wd / 2 + 14} ${-h / 2 + 8} L${wd / 2 + 10} ${h / 2 + 12} L${-wd / 2 + 10} ${h / 2 + 16} Z`} fill={L} opacity={0.22} />
    <path d={`M${-wd / 2 - 4} ${-h / 2 + 6} L${wd / 2 + 2} ${-h / 2 - 6} L${wd / 2 + 7} ${h / 2 + 2} L${-wd / 2 - 1} ${h / 2 + 7} Z`} fill="#fbf2dc" {...J} strokeWidth={6} />
    {linhas.map((l, i) => { yy += hs[i]; return <text key={i} y={yy - l.tam * 0.12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={l.tam} fill={l.cor ?? "#2a1b15"} letterSpacing={1}>{l.t}</text>; })}
    {n && <g transform={`translate(${-wd / 2 + 2} ${-h / 2 + 4}) scale(${pk(a, de + 0.1, 0.3).toFixed(3)})`}><circle r={62} fill={VERM} {...J} strokeWidth={6} /><text y={32} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill="#fffaf0">{n}</text></g>}
  </g>;
};
/** tira vermelha: versículo ou nome */
export const Tira: React.FC<{ a: number; de: number; t: string; x?: number; y?: number; tam?: number; rot?: number; fundo?: string }> = ({ a, de, t, x = 480, y = 330, tam = 58, rot = -2, fundo = VERM }) => { const k = pk(a, de, 0.3); if (k <= 0.001) return null; const wd = t.length * tam * 0.5 + 60; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k.toFixed(3)})`}><path d={`M${-wd / 2} ${-tam * 0.72} L${wd / 2 + 6} ${-tam * 0.78} L${wd / 2} ${tam * 0.66} L${-wd / 2 + 5} ${tam * 0.72} Z`} fill={fundo} {...J} strokeWidth={5} /><text y={tam * 0.34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#fffaf0" letterSpacing={1}>{t}</text></g>; };
/** balão de fala: (x,y) = centro; bico aponta pra (bx,by) */
export const Balao: React.FC<{ a: number; de: number; ate?: number; x: number; y: number; b: Pt; t: string; tam?: number; cor?: string; esc?: number }> = ({ a, de, ate, x, y, b, t, tam = 74, cor = "#2a1b15", esc = 1 }) => {
  const k = pk(a, de, 0.26) * (ate ? 1 - k_(a, ate - 0.1, ate) : 1) * esc; if (k <= 0.001) return null;
  const ls = t.split("|"), rx = Math.max(...ls.map((l) => l.length)) * tam * 0.27 + 52, ry = ls.length * tam * 0.52 + 34, dx = b[0] - x, dy = b[1] - y, n = Math.hypot(dx, dy) || 1, px = -dy / n * 26, py = dx / n * 26, m = Math.min(rx, ry) * 0.7;
  const bico = `M${f(dx / n * m + px)} ${f(dy / n * m + py)} L${f(dx)} ${f(dy)} L${f(dx / n * m - px)} ${f(dy / n * m - py)} Z`, corpo = `M${-rx} 0 C${-rx} ${-ry * 1.25} ${rx} ${-ry * 1.25} ${rx} 0 C${rx} ${ry * 1.25} ${-rx} ${ry * 1.25} ${-rx} 0 Z`;
  return <g transform={`translate(${x} ${y}) scale(${k.toFixed(3)})`}><path d={bico} fill="#fffaf0" {...J} /><path d={corpo} fill="#fffaf0" {...J} /><path d={bico} fill="#fffaf0" />{ls.map((l, i) => <text key={i} y={(i - (ls.length - 1) / 2) * tam * 0.96 + tam * 0.34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor}>{l}</text>)}</g>;
};
export const Coracao: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#e2604f" }) => <g transform={`scale(${s})`}><path d="M0 34 C-60 -4 -48 -50 -22 -48 C-8 -47 0 -34 0 -28 C0 -34 8 -47 22 -48 C48 -50 60 -4 0 34 Z" fill={cor} {...J} strokeWidth={6 / Math.max(0.6, s)} /><path d="M-26 -30 q4 -10 14 -8" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} /></g>;
export const Pontos: React.FC<{ a: number; de: number; x: number; y: number; n?: number; r?: number; cor?: string }> = ({ a, de, x, y, n = 9, r = 150, cor = "#e9d3a4" }) => { const t = k_(a, de, de + 0.5); if (t <= 0 || t >= 1) return null; return <g>{Array.from({ length: n }, (_, i) => { const g = Math.PI * (1 + i / (n - 1)), d = eo(t) * r * (0.8 + 0.3 * (i % 3)); return <circle key={i} cx={x + Math.cos(g) * d * 1.5} cy={y + s_(g) * d * 0.5} r={30 * (1 - t)} fill={cor} {...J} strokeWidth={5} />; })}</g>; };
export const Brilho: React.FC<{ a: number; pts: [number, number, number][] }> = ({ a, pts }) => <g>{pts.map(([x, y, r], i) => { const k = Math.max(0, s_(a * 5 + i * 2.1)); return <path key={i} transform={`translate(${x} ${y}) scale(${(r * k / 40).toFixed(3)})`} d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40 Z" fill="#fff6cf" {...J} strokeWidth={5} />; })}</g>;
export const Raios: React.FC<{ a: number; c1?: string; c2?: string; y?: number }> = ({ a, c1 = "#fdeebc", c2 = "#f8d98c", y = 1000 }) => <g><rect x={-300} y={-300} width={1700} height={2600} fill={c1} /><g transform={`translate(540 ${y}) rotate(${f(a * 7)})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0 L-190 -1700 L190 -1700 Z" fill={c2} opacity={0.8} />)}</g></g>;
export const Palacio: React.FC = () => <g><rect x={-300} y={-300} width={1700} height={1500} fill="#f9e7bf" /><g transform="translate(540 760)"><path d="M-190 330 L-190 -150 Q-190 -330 0 -330 Q190 -330 190 -150 L190 330 Z" fill="#aadcec" {...J} strokeWidth={9} /><path d="M-186 200 Q-60 120 40 180 Q120 140 186 190 L186 326 L-186 326 Z" fill="#a9cd86" /></g><g transform="translate(470 960)"><Vila2 x={0} y={0} s={0.8} /></g>
  {[40, 1040].map((x) => <g key={x}><rect x={x - 58} y={-300} width={116} height={1440} fill="#f3c9a8" {...J} strokeWidth={8} /><path d={`M${x - 20} -300 L${x - 20} 1120 M${x + 20} -300 L${x + 20} 1120`} stroke={L} strokeWidth={4} opacity={0.3} /><rect x={x - 84} y={1090} width={168} height={58} fill="#eab38c" {...J} strokeWidth={8} /></g>)}
  {[-1, 1].map((l) => <path key={l} transform={`translate(540 0) scale(${l} 1)`} d="M210 -300 Q240 200 200 560 Q300 640 360 1080 L440 1080 L440 -300 Z" fill="#b8574a" {...J} strokeWidth={8} />)}
  <path d="M-300 1130 L1400 1130 L1400 2300 L-300 2300 Z" fill="#e4b98c" {...J} /><path d="M180 1130 L900 1130 L1160 2300 L-80 2300 Z" fill="#c8513f" {...J} /><path d="M214 1130 L866 1130 L1108 2300 L-28 2300 Z" fill="none" stroke={OURO} strokeWidth={10} /></g>;
export const Moeda: React.FC<{ g?: number }> = ({ g = 1 }) => <g transform={`scale(${Math.max(0.15, Math.abs(g)).toFixed(3)} 1)`}><circle r={30} fill="#d5dbe2" {...J} strokeWidth={6} /><circle r={16} fill="none" stroke={L} strokeWidth={4} opacity={0.5} /></g>;
export const Saco: React.FC = () => <g><path d="M-40 -120 Q-130 -20 -96 40 Q0 76 96 40 Q130 -20 40 -120 Z" fill="#a9713f" {...J} strokeWidth={8} /><path d="M-54 -150 Q0 -128 54 -150 L40 -112 Q0 -100 -40 -112 Z" fill="#c08850" {...J} /><path d="M-44 -114 Q0 -100 44 -114" fill="none" stroke={OURO} strokeWidth={12} strokeLinecap="round" /></g>;
