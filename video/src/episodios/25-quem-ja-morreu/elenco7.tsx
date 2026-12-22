// Ep. 25 — peças da PARTE 7 (final): pai, Paulo, Isaque/Jacó, louça, mesa do Reino, flor que abre, celular e aviãozinho de mensagem.
import React from "react";
import { Forma, manga, Pt } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";

const L = M.linha;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ------------------------------------------------------------------ elenco
export const PAI7: Partial<Pessoa2Props> = { tunica: "#7fa3c4", faixa: null, cabeloTipo: "curto", cabelo: "#3a2418", barba: "curta", pele: PELE.media, larg: 1.08 };
/** PAULO: túnica vinho, barba castanha cheia, calvo (tufos dos lados em `TufosPaulo`) */
export const PAULO7: Partial<Pessoa2Props> = { tunica: "#8e3b4a", faixa: "#d9b46a", manto: { tipo: "capa", cor: "#b8855a", cor2: "#9a6c47" }, cabeloTipo: "nenhum", barba: "cheia", barbaCor: "#5a3420", cabelo: "#5a3420", pele: PELE.media };
export const TufosPaulo: React.FC = () => <g>
  {[-1, 1].map((l) => <path key={l} transform={`scale(${l} 1)`} d="M36 -337 C52 -336 62 -318 57 -298 C55 -292 50 -294 50 -300 C49 -314 44 -326 36 -337 Z" fill="#5a3420" {...J} strokeWidth={4} />)}
  <path d="M-12 -346 q12 -9 24 -1" fill="none" stroke={L} strokeWidth={2.6} strokeLinecap="round" opacity={0.45} />
</g>;
export const ISAQUE7: Partial<Pessoa2Props> = { tunica: "#8fb0a6", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "cheia", barbaCor: "#9a8a7a", cabelo: "#9a8a7a", pele: PELE.morena };

/** braço extra (manga + mão) por cima de outro personagem, em coordenadas do mundo */
export const Braco7: React.FC<{ de: Pt; ate: Pt; lado: number; cor: string; pele?: string; s?: number; curva?: number }> = ({ de, ate, lado, cor, pele = PELE.clara, s = 2, curva = 0.14 }) => {
  const m = manga(de, ate, curva, lado, 15 * s, 19 * s);
  return <g>
    <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${m.ang}) scale(${s})`}><circle cx={9} cy={0} r={13} fill={pele} stroke={L} strokeWidth={4} /><path d={`M6 ${lado * -11} q6 ${lado * -8} 11 ${lado * -1}`} fill={pele} stroke={L} strokeWidth={3.4} strokeLinecap="round" /></g>
    <Forma d={m.d} fill={cor} linha={L} sw={4 * Math.min(s, 1.8)} peso={0} pig={false} />
  </g>;
};

// ------------------------------------------------------------------ coisas de mesa (origem = centro da base)
/** a xícara da vó, virada pra baixo no pires */
export const XicaraVirada: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={0} rx={74} ry={15} fill="#fffaf0" {...J} /><ellipse cx={0} cy={-2} rx={52} ry={9} fill="none" stroke="#e2705a" strokeWidth={3.5} />
  <path d="M38 -42 Q70 -44 66 -22 Q62 -6 36 -10" fill="none" stroke={L} strokeWidth={13} /><path d="M38 -42 Q70 -44 66 -22 Q62 -6 36 -10" fill="none" stroke="#f6b8a8" strokeWidth={5.5} />
  <path d="M-44 -4 Q-44 -62 -18 -66 L18 -66 Q44 -62 44 -4 Q0 6 -44 -4 Z" fill="#f6b8a8" {...J} />
  <ellipse cx={0} cy={-66} rx={19} ry={6} fill="#fbeed4" {...J} strokeWidth={4} />
  {[-20, 8].map((x, i) => <g key={i} transform={`translate(${x} ${-34 + i * 8})`}>{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={6 * Math.cos((g * Math.PI) / 180)} cy={6 * Math.sin((g * Math.PI) / 180)} r={4.6} fill="#fffaf0" />)}<circle r={3.4} fill="#f6d27a" /></g>)}
</g>;
export const Margarida: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M0 0 Q6 24 -2 52" fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 0 Q6 24 -2 52" fill="none" stroke="#7fa35c" strokeWidth={5} strokeLinecap="round" />
  <path d="M1 30 q20 -14 30 -2 q-14 14 -30 2 Z" fill="#9dbb7c" {...J} strokeWidth={3} />
  {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={0} cy={-18} rx={8} ry={15} fill="#fffdf6" stroke={L} strokeWidth={3} transform={`rotate(${i * 45})`} />)}
  <circle r={11} fill="#f2b934" stroke={L} strokeWidth={3} />
</g>;
export const CestaPao: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  {[[-46, -58, -18], [44, -60, 16], [0, -74, 0]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={46} ry={28} fill="#dba460" {...J} /><path d="M-22 -8 l10 14 M-2 -12 l10 14 M18 -8 l8 12" stroke="#f4d28e" strokeWidth={7} strokeLinecap="round" /></g>)}
  <path d="M-96 -52 Q0 -32 96 -52 L76 0 Q0 14 -76 0 Z" fill="#c98a4e" {...J} />
  <path d="M-86 -28 Q0 -8 86 -28 M-52 -42 L-46 4 M0 -38 L0 6 M52 -42 L46 4" fill="none" stroke={L} strokeWidth={3} opacity={0.6} />
</g>;
export const Uvas7: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={0} rx={92} ry={15} fill="#edbd4f" {...J} />
  {[[-52, -18], [-24, -18], [4, -18], [32, -18], [58, -18], [-38, -40], [-10, -40], [18, -40], [44, -40], [-24, -62], [4, -62], [30, -62], [-8, -82]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={17} fill={i % 3 ? "#8b5a9c" : "#a06ab0"} {...J} strokeWidth={3.4} /><circle cx={x - 5} cy={y - 5} r={4} fill="#e6cdf0" /></g>)}
  <path d="M-6 -98 q4 -16 18 -20" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" /><path d="M6 -100 q30 -30 56 -8 q-24 26 -56 8 Z" fill="#8fb36a" {...J} strokeWidth={3.4} />
</g>;
export const Taca7: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={0} rx={30} ry={8} fill="#edbd4f" {...J} /><path d="M-6 -2 L-5 -36 L5 -36 L6 -2 Z" fill="#edbd4f" {...J} strokeWidth={3.6} />
  <path d="M-36 -92 L36 -92 Q34 -36 0 -34 Q-34 -36 -36 -92 Z" fill="#f0c768" {...J} /><ellipse cx={0} cy={-92} rx={36} ry={8} fill="#7d2c4a" {...J} strokeWidth={4} />
  <path d="M-22 -78 q2 20 14 30" fill="none" stroke="#fff4cc" strokeWidth={6} strokeLinecap="round" />
</g>;
export const Jarro7: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M34 -130 Q80 -126 72 -86 Q66 -62 40 -58" fill="none" stroke={L} strokeWidth={17} /><path d="M34 -130 Q80 -126 72 -86 Q66 -62 40 -58" fill="none" stroke="#d07a48" strokeWidth={8} />
  <path d="M-30 -160 L30 -160 Q22 -130 40 -100 Q62 -60 40 -18 L30 0 L-30 0 L-40 -18 Q-62 -60 -40 -100 Q-22 -130 -30 -160 Z" fill="#d07a48" {...J} />
  <path d="M-48 -78 Q0 -66 48 -78 M-50 -58 Q0 -46 50 -58" fill="none" stroke="#f6dba0" strokeWidth={7} />
</g>;
/** toalha branca comprida com barra dourada (mesa do Reino). y0 = tampo */
export const MesaReino: React.FC<{ y0: number }> = ({ y0 }) => {
  const x0 = -60, x1 = 1980, n = 24, dx = (x1 - x0) / n, y1 = y0 + 190;
  const bainha = `L${x1} ${y1} ${Array.from({ length: n }, (_, i) => `Q${x1 - dx * (i + 0.5)} ${y1 + 28} ${x1 - dx * (i + 1)} ${y1}`).join(" ")} Z`;
  return <g>
    <path d={`M${x0} ${y0 + 20} L${x1} ${y0 + 20} ${bainha}`} fill="#fffdf6" {...J} strokeWidth={5} />
    {Array.from({ length: n }, (_, i) => <path key={i} d={`M${x0 + dx * (i + 1)} ${y0 + 46} q-8 70 2 ${y1 - y0 - 48}`} fill="none" stroke="#d9c9a4" strokeWidth={7} strokeLinecap="round" opacity={0.6} />)}
    <path d={`M${x0} ${y1 - 34} L${x1} ${y1 - 34}`} stroke="#edbd4f" strokeWidth={16} />
    {Array.from({ length: n }, (_, i) => <circle key={i} cx={x0 + dx * (i + 0.5)} cy={y1 - 10} r={8} fill="#edbd4f" stroke={L} strokeWidth={2.4} />)}
    <path d={`M${x0} ${y0 - 22} L${x1} ${y0 - 22} L${x1} ${y0 + 24} L${x0} ${y0 + 24} Z`} fill="#fbf1dc" {...J} strokeWidth={5} />
  </g>;
};

// ------------------------------------------------------------------ flor que rompe a terra. Origem = chão; g 0..1 haste, abre 0..1 flor
export const FlorNova: React.FC<{ g: number; abre: number; a: number }> = ({ g, abre, a }) => {
  const h = 330 * g, sway = 8 * Math.sin(a * 2) * abre, topo: Pt = [sway, -h];
  const haste = `M0 0 C-22 ${-h * 0.35} 26 ${-h * 0.65} ${topo[0]} ${topo[1]}`;
  const folha = (l: number, y: number, k: number) => k <= 0 ? null : <g transform={`translate(${l * 4} ${y}) scale(${l * k} ${k})`}><path d="M0 0 C40 -62 116 -76 150 -46 C118 4 50 22 0 0 Z" fill="#8fb36a" {...J} strokeWidth={5} /><path d="M10 -6 Q70 -32 128 -44" fill="none" stroke={L} strokeWidth={3} opacity={0.5} /></g>;
  const c = (x: number) => Math.max(0, Math.min(1, x));
  const petalas = (n: number, comp: number, larg: number, cor: string, off: number) => Array.from({ length: n }, (_, i) => {
    const alvo = (i / n) * 360 + off, rel = ((alvo + 180) % 360) - 180, ang = rel * abre;
    return <path key={i} transform={`rotate(${ang}) scale(${0.45 + 0.55 * abre})`} d={`M0 0 C${-larg} ${-comp * 0.35} ${-larg * 0.8} ${-comp} 0 ${-comp} C${larg * 0.8} ${-comp} ${larg} ${-comp * 0.35} 0 0 Z`} fill={cor} {...J} />;
  });
  return <g>
    {g > 0.01 && <><path d={haste} fill="none" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d={haste} fill="none" stroke="#7fa35c" strokeWidth={20} strokeLinecap="round" /></>}
    {folha(1, -h * 0.3, c((g - 0.25) * 2.2))}{folha(-1, -h * 0.48, c((g - 0.4) * 2.2))}
    {g > 0.05 && <g transform={`translate(${topo[0]} ${topo[1]}) scale(${0.3 + 0.7 * g})`}>
      {petalas(10, 200, 62, "#f08a6e", 0)}{petalas(10, 150, 50, "#f8b08c", 18)}{petalas(8, 96, 36, "#fdd9b0", 8)}
      {abre < 0.5 && <path d="M-40 6 Q-44 -60 0 -110 Q44 -60 40 6 Q0 26 -40 6 Z" fill="#8fb36a" {...J} opacity={1 - abre * 2} />}
      <circle r={52 * abre} fill="#f2b934" {...J} />{abre > 0.6 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(10 + (i % 3) * 13) * Math.cos(i * 2.4)} cy={(10 + (i % 3) * 13) * Math.sin(i * 2.4)} r={5} fill="#a86b3c" />)}
    </g>}
  </g>;
};
export const Borboleta: React.FC<{ a: number; k: number; cor?: string; s?: number }> = ({ a, k, cor = "#f2b934", s = 1 }) => { const bate = 0.35 + 0.65 * Math.abs(Math.sin(a * 11 + k)); return <g transform={`scale(${s})`}>{[-1, 1].map((l) => <g key={l} transform={`scale(${l * bate} 1)`}><path d="M0 0 C14 -46 66 -40 46 -6 C68 14 30 40 0 8 Z" fill={cor} {...J} strokeWidth={4} /><circle cx={30} cy={-16} r={6} fill="#fffaf0" /></g>)}<path d="M0 -12 L0 16 M0 -12 l-10 -16 M0 -12 l10 -16" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>; };

// ------------------------------------------------------------------ celular simples e aviãozinho-mensagem
export const Celular7: React.FC<{ toque?: number; s?: number; rot?: number }> = ({ toque = 0, s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <rect x={-58} y={-108} width={116} height={216} rx={20} fill="#4a3a78" {...J} strokeWidth={5} /><rect x={-48} y={-92} width={96} height={180} rx={8} fill="#fdf6e4" stroke={L} strokeWidth={3} />
  <rect x={-40} y={-82} width={80} height={96} rx={6} fill="#a9d6ea" stroke={L} strokeWidth={3} /><path d="M-40 6 Q-6 -30 40 2 L40 14 L-40 14 Z" fill="#8fb36a" /><path d="M-12 -54 L20 -36 L-12 -18 Z" fill="#fffaf0" stroke={L} strokeWidth={3} strokeLinejoin="round" />
  <path d="M-34 30 L34 30 M-34 44 L14 44" stroke={L} strokeWidth={4} opacity={0.4} strokeLinecap="round" />
  <circle cx={0} cy={68} r={17} fill="#5f9a52" stroke={L} strokeWidth={3} /><path d="M-9 68 L9 60 L3 78 L0 70 Z" fill="#fffaf0" />
  {toque > 0 && toque < 1 && <circle cx={0} cy={68} r={18 + 40 * toque} fill="none" stroke="#5f9a52" strokeWidth={6} opacity={1 - toque} />}
</g>;
export const AviaoCoracao: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-90 -46 L100 0 L-90 8 L-58 -10 Z" fill="#fffdf6" {...J} strokeWidth={5} /><path d="M-90 8 L100 0 L-56 44 L-58 14 Z" fill="#e6dcc4" {...J} strokeWidth={5} /><path d="M-58 -10 L100 0 L-58 14 Z" fill="#fffaf0" {...J} strokeWidth={3} />
  <path d="M-26 -12 C-40 -30 -60 -12 -46 2 L-26 18 L-6 2 C8 -12 -12 -30 -26 -12 Z" fill="#e2453a" {...J} strokeWidth={4} />
</g>;
export const Cor7: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#e2705a" }) => <path transform={`scale(${s})`} d="M0 -10 C-12 -30 -40 -16 -24 6 L0 28 L24 6 C40 -16 12 -30 0 -10 Z" fill={cor} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />;
