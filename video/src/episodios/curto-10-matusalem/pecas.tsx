import React from "react";
import { Pessoa2, Pessoa2Props, PELE } from "../../estilo/v2/pessoa2";
import { Arvore2, Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { J, L, Pt, lerp, s_ } from "./comum";

export const BRANCO = "#f6f1e6";
export const MATUSA: Partial<Pessoa2Props> = { tunica: "#e0b768", faixa: "#8a5631", manto: { tipo: "capa", cor: "#a9573a", cor2: "#8d452d" }, cabeloTipo: "longo", cabelo: BRANCO, barba: "longa", barbaCor: BRANCO, pele: PELE.media };
export const ENOQUE: Partial<Pessoa2Props> = { tunica: "#fbeed4", faixa: "#4a7696", manto: { tipo: "capa", cor: "#5f8fb0", cor2: "#4a7696" }, cabeloTipo: "curto", cabelo: "#5a3a24", barba: "cheia", pele: PELE.morena };
export const LAMEQUE: Partial<Pessoa2Props> = { tunica: "#8fae7c", faixa: "#6b4a2e", cabeloTipo: "cacheado", cabelo: "#4a3324", barba: "curta", pele: PELE.media };
export const NOE: Partial<Pessoa2Props> = { tunica: "#b9764a", faixa: "#5f4128", cabeca: "touca", cabecaCor: "#fbeed4", cabecaCor2: "#4a7696", cabelo: "#a79c8c", barba: "longa", barbaCor: "#cfc5b4", pele: PELE.media };

type Gente = Partial<Pessoa2Props> & { id: string; a: number; x: number; y: number; s: number; rot?: number; k?: number; frente?: React.ReactNode };
/** pessoa posicionada, respirando e piscando */
export const P: React.FC<Gente> = ({ a, x, y, s, rot = 0, k = 1, frente, ...p }) => (
  <g filter="url(#t2)" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * (1 + 0.006 * s_(a * 2.4 + k))})`}><Pessoa2 piscar={pisca(a, k)} {...p} />{frente}</g>
);

/** barba comprida que escorre do queixo (p0) até a ponta (p3), curva cúbica; larg = meia-largura no queixo */
export const BarbaRio: React.FC<{ p: [Pt, Pt, Pt, Pt]; larg: number; ponta?: number; cor?: string }> = ({ p, larg, ponta = 12, cor = BRANCO }) => {
  const n = 26, em = (k: number, o: number): Pt => {
    const u = 1 - k, b = [u * u * u, 3 * u * u * k, 3 * u * k * k, k * k * k], d = [-3 * u * u, 3 * u * u - 6 * u * k, 6 * u * k - 3 * k * k, 3 * k * k];
    const x = b.reduce((z, c, i) => z + c * p[i][0], 0), y = b.reduce((z, c, i) => z + c * p[i][1], 0), dx = d.reduce((z, c, i) => z + c * p[i][0], 0), dy = d.reduce((z, c, i) => z + c * p[i][1], 0), m = Math.hypot(dx, dy) || 1;
    const lg = lerp(larg, ponta, Math.pow(k, 0.8)) * o; return [x - (dy / m) * lg, y + (dx / m) * lg];
  };
  const lado = (o: number, de = 0, ate = 1) => Array.from({ length: n + 1 }, (_, i) => em(lerp(de, ate, i / n), o));
  const str = (l: Pt[]) => l.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
  const e = lado(1), d = lado(-1).reverse(), fim = p[3];
  const corpo = `M${str(e)} Q${fim[0] + (fim[0] - em(0.93, 0)[0]) * 0.7} ${fim[1] + (fim[1] - em(0.93, 0)[1]) * 0.7} ${str(d)}`;
  return <g filter="url(#t2)"><path d={corpo} fill={cor} {...J} strokeWidth={9} /><path d={`${corpo} Z`} fill={cor} />{[-0.45, 0, 0.45].map((o) => <path key={o} d={`M${str(lado(o, 0.06 + Math.abs(o) * 0.1, 0.94))}`} fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" opacity={0.32} strokeDasharray="60 26" />)}</g>;
};

/** céu vertical de dia */
export const Ceu: React.FC<{ id: string; c?: [string, string, string] }> = ({ id, c = ["#9fcbe0", "#d3e6e0", "#f8eed2"] }) => (
  <g><defs><linearGradient id={`cv${id}`} x1="0" y1="0" x2="0" y2="1">{c.map((x, i) => <stop key={i} offset={i * 0.36} stopColor={x} />)}</linearGradient></defs><rect x={-300} y={-300} width={1680} height={2520} fill={`url(#cv${id})`} /></g>
);
/** campo de dia: sol, nuvens que andam, morros em 3 camadas, capim e flores */
export const Campo: React.FC<{ a: number; id: string; chao?: string; meio?: string; longe?: string; sol?: Pt; arvores?: boolean; caminho?: boolean; ceu?: [string, string, string]; topo?: number }> = ({ a, id, chao = "#bcd08a", meio = "#cfdca0", longe = "#dbe3c4", sol = [890, 330], arvores = true, caminho, ceu, topo = 1090 }) => (
  <g>
    <Ceu id={id} c={ceu} />
    <g transform={`rotate(${a * 5} ${sol[0]} ${sol[1]})`}><Sol2 x={sol[0]} y={sol[1]} r={78} /></g>
    <Nuvem2 x={170 + a * 9} y={topo - 520} s={1.25} /><Nuvem2 x={840 - a * 7} y={topo - 380} s={0.95} op={0.95} />
    <Morro2 longe d={`M-300 ${topo - 60} C-60 ${topo - 210} 200 ${topo - 200} 420 ${topo - 90} C620 ${topo - 230} 900 ${topo - 240} 1380 ${topo - 70} L1380 2200 L-300 2200 Z`} cor={longe} />
    <Morro2 d={`M-300 ${topo + 40} C0 ${topo - 70} 260 ${topo - 40} 560 ${topo + 10} C800 ${topo - 60} 1050 ${topo - 50} 1380 ${topo + 40} L1380 2200 L-300 2200 Z`} cor={meio} />
    {arvores && <g><Arvore2 x={70} y={topo + 40} s={1.15} seed={4} /><Arvore2 x={1010} y={topo + 30} s={1.3} seed={9} cor="#8fb06c" /></g>}
    <Morro2 d={`M-300 ${topo + 110} C100 ${topo + 60} 700 ${topo + 50} 1380 ${topo + 110} L1380 2200 L-300 2200 Z`} cor={chao} />
    {caminho && <path d={`M470 ${topo + 74} C520 ${topo + 180} 300 ${topo + 400} 120 2100 L980 2100 C860 ${topo + 420} 640 ${topo + 200} 560 ${topo + 74} Z`} fill="#f0dcae" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />}
    <Tufos pts={[[110, topo + 190, 1.7], [930, topo + 170, 1.6], [990, topo + 420, 2], [80, topo + 480, 2.1], [560, topo + 700, 2.2]]} />
    <Flores2 pts={[[60, topo + 330, 1.5], [1010, topo + 280, 1.4], [170, topo + 610, 1.8], [890, topo + 640, 1.8], [400, topo + 760, 1.7]]} />
  </g>
);

/** bebê enrolado (origem = centro) */
export const Bebe: React.FC<{ s?: number; rot?: number; pano?: string; sorri?: boolean }> = ({ s = 1, rot = 0, pano = "#a8cfe0", sorri = true }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-34 -10 C-40 -44 40 -44 36 -8 C52 34 26 66 0 68 C-28 66 -50 34 -34 -10 Z" fill={pano} {...J} /><path d="M-38 22 C-10 40 18 34 42 12 M-24 52 C-4 58 14 52 34 38" fill="none" {...J} strokeWidth={3} opacity={0.6} />
    <circle cy={-16} r={27} fill="#f8d3b4" {...J} strokeWidth={4} /><path d="M-4 -42 q8 -12 12 -2" fill="none" {...J} strokeWidth={3.4} />
    {sorri ? <path d="M-15 -18 q5 -7 10 0 M5 -18 q5 -7 10 0 M-6 -7 q6 6 12 0" fill="none" {...J} strokeWidth={3} /> : <path d="M-15 -18 q5 5 10 0 M5 -18 q5 5 10 0" fill="none" {...J} strokeWidth={3} />}
    <circle cx={-17} cy={-8} r={4.5} fill="#f2b7a6" /><circle cx={17} cy={-8} r={4.5} fill="#f2b7a6" />
  </g>
);
export const Lapis: React.FC<{ rot?: number; s?: number }> = ({ rot = 0, s = 1 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-9 34 L-9 -62 L0 -88 L9 -62 L9 34 Z" fill="#edbd4f" {...J} strokeWidth={4} /><path d="M-9 -62 L0 -88 L9 -62 Q0 -56 -9 -62 Z" fill="#f8d3b4" {...J} strokeWidth={3.4} /><path d="M-4 -77 L0 -88 L4 -77 Z" fill={L} /><path d="M-9 34 L9 34 L9 46 Q0 54 -9 46 Z" fill="#e58f7c" {...J} strokeWidth={3.4} /></g>;
export const Guarda: React.FC<{ s?: number; k?: number; rot?: number }> = ({ s = 1, k = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 10 L0 -190" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 10 L0 -190" stroke="#b98557" strokeWidth={5} strokeLinecap="round" />
    <g transform={`translate(0 -190) scale(${lerp(0.18, 1, k)} ${lerp(1.3, 1, k)})`}><path d="M-128 30 C-116 -56 -50 -92 0 -94 C50 -92 116 -56 128 30 Q108 6 84 26 Q64 4 42 26 Q22 4 0 26 Q-22 4 -42 26 Q-64 4 -84 26 Q-108 6 -128 30 Z" fill="#edbd4f" {...J} /><path d="M-42 26 C-40 -40 -14 -84 0 -94 C14 -84 40 -40 42 26" fill="none" {...J} strokeWidth={3.2} opacity={0.6} /><path d="M0 -94 L0 -110" {...J} strokeWidth={7} /></g>
  </g>
);
/** gotas de chuva leve (claras, sem assustar) */
export const Chuva: React.FC<{ a: number; n?: number; op?: number; y0?: number; y1?: number }> = ({ a, n = 46, op = 0.8, y0 = 300, y1 = 1400 }) => (
  <g stroke="#6fa9c9" strokeWidth={6} strokeLinecap="round" opacity={op}>{Array.from({ length: n }, (_, i) => { const x = (i * 197) % 1120 - 20, y = y0 + (((i * 331) % (y1 - y0)) + a * 900) % (y1 - y0); return <path key={i} d={`M${x} ${y} l-7 34`} />; })}</g>
);
export const Mar: React.FC<{ a: number; y: number; cor?: string; amp?: number; vel?: number; f?: number }> = ({ a, y, cor = "#7fbcd6", amp = 16, vel = 60, f = 0 }) => {
  const pts = Array.from({ length: 13 }, (_, i) => i * 130 - 400 - ((a * vel + f) % 130));
  return <g><path d={`M${pts[0]} ${y} ${pts.slice(1).map((x) => `Q${x - 65} ${y - amp * 2} ${x} ${y}`).join(" ")} L1600 2300 L-600 2300 Z`} fill={cor} {...J} />{pts.map((x, i) => <path key={i} d={`M${x + 30} ${y + 60 + (i % 3) * 44} q26 -14 52 0`} fill="none" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={0.75} />)}</g>;
};
export const Castelo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {[[-190, 250], [190, 250]].map(([x, h]) => <g key={x}><path d={`M${x - 56} 0 L${x - 56} ${-h} L${x + 56} ${-h} L${x + 56} 0 Z`} fill="#e6d6b8" {...J} /><path d={`M${x - 74} ${-h} L${x} ${-h - 130} L${x + 74} ${-h} Z`} fill="#c2513a" {...J} /><path d={`M${x} ${-h - 130} l0 -60`} {...J} /><path d={`M${x} ${-h - 190} q24 ${-10 + 8 * s_(a * 5)} 58 ${4 + 8 * s_(a * 5 + 1)} l-4 30 q-30 6 -54 0 Z`} fill="#edbd4f" {...J} strokeWidth={3.6} /><path d={`M${x - 16} ${-h + 90} l0 -36 q16 -24 32 0 l0 36 Z`} fill="#6b4a2e" {...J} strokeWidth={3.6} /></g>)}
    <path d="M-150 0 L-150 -200 L-110 -200 L-110 -172 L-60 -172 L-60 -200 L-20 -200 L-20 -172 L20 -172 L20 -200 L60 -200 L60 -172 L110 -172 L110 -200 L150 -200 L150 0 Z" fill="#f0e3c8" {...J} />
    <path d="M-46 0 L-46 -70 Q0 -130 46 -70 L46 0 Z" fill="#8a5631" {...J} /><path d="M-16 -4 L-16 -94 M16 -4 L16 -94" {...J} strokeWidth={3} opacity={0.6} />
    <path d="M-120 -120 l30 0 M70 -130 l34 0 M88 -70 l30 0 M-124 -52 l34 0" {...J} strokeWidth={3} opacity={0.4} />
  </g>
);
/** capacete de astronauta para a cabeça da ovelha (coordenadas da ovelha) */
export const Capacete: React.FC = () => <g><circle cy={-192} r={104} fill="#cfe9f4" opacity={0.35} /><circle cy={-192} r={104} fill="none" stroke={L} strokeWidth={5} /><path d="M-66 -238 Q-46 -274 -8 -280" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><path d="M-62 -108 Q0 -78 62 -108 L58 -86 Q0 -58 -58 -86 Z" fill="#fffaf0" {...J} /><circle cx={104} cy={-192} r={13} fill="#c2513a" {...J} strokeWidth={4} /></g>;
export const Carimbo10: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-13 -20 L-13 -60 Q0 -90 13 -60 L13 -20 Z" fill="#c98a4e" {...J} /><path d="M-40 -20 L40 -20 L40 12 L-40 12 Z" fill="#a86b3c" {...J} /><path d="M-44 12 L44 12 L44 24 L-44 24 Z" fill="#c2513a" {...J} strokeWidth={4} /></g>;
export const Ampulheta: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => { const k = Math.min(1, a / 3); return <g transform={`scale(${s})`}><path d="M-62 -130 L62 -130 C62 -60 14 -30 14 0 C14 30 62 60 62 130 L-62 130 C-62 60 -14 30 -14 0 C-14 -30 -62 -60 -62 -130 Z" fill="#e4f2f6" {...J} strokeWidth={5} /><path d={`M${-44 + 12 * k} ${-90 + 40 * k} L${44 - 12 * k} ${-90 + 40 * k} C34 -40 8 -26 0 0 C-8 -26 -34 -40 ${-44 + 12 * k} ${-90 + 40 * k} Z`} fill="#edbd4f" /><path d={`M-56 124 Q0 ${112 - 90 * k} 56 124 Z`} fill="#edbd4f" /><path d="M0 0 L0 116" stroke="#edbd4f" strokeWidth={5} />{[-1, 1].map((l) => <path key={l} d={`M-78 ${l * 130 - 12} L78 ${l * 130 - 12} L78 ${l * 130 + 14} L-78 ${l * 130 + 14} Z`} fill="#a86b3c" {...J} strokeWidth={5} />)}</g>; };
