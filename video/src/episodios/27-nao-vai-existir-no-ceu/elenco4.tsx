// Ep. 27 — peças da PARTE 4 (item 2, igreja): gravata e Bíblia da ovelha, pena, igrejinha-caixa de presente, crachás, prancheta, bairro.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";
import { Casa2, Arvore2, Flores2 } from "../../estilo/v2/cenario2";
import { c01 } from "./comum";
import { J27 as J, Igrejinha } from "./kit27";

const L = M.linha, s_ = Math.sin;

/** gravata no peito da ovelha (passar em objPeito) */
export const Gravata: React.FC = () => <g><path d="M-30 -134 L-4 -122 L-28 -108 Z M30 -134 L4 -122 L28 -108 Z" fill="#fffaf0" {...J} strokeWidth={3.4} /><path d="M-11 -128 L11 -128 L7 -114 L-7 -114 Z" fill="#c8392b" {...J} strokeWidth={3.4} /><path d="M-7 -114 L7 -114 L15 -68 L0 -52 L-15 -68 Z" fill="#c8392b" {...J} strokeWidth={3.6} /><path d="M-8 -98 L9 -86 M-11 -80 L11 -66" stroke="#f2c94c" strokeWidth={4} /></g>;
/** Bíblia fechada (~56×68), origem no centro */
export const Biblia4: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><rect x={-28} y={-36} width={56} height={70} rx={6} fill="#7a3f2a" {...J} strokeWidth={4} /><path d="M20 -34 L26 -30 L26 28 L20 32" fill="#fff3d0" {...J} strokeWidth={2.6} /><path d="M-4 -22 L-4 16 M-16 -10 L8 -10" stroke="#f2c94c" strokeWidth={6} strokeLinecap="round" /></g>;
/** pena de escrever; a ponta fica na origem */
export const Pena4: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 0 C6 -26 14 -60 46 -96 C66 -104 70 -90 62 -70 C52 -40 26 -22 8 -16 Z" fill="#fffaf0" {...J} strokeWidth={3.6} /><path d="M0 0 C16 -30 34 -62 58 -92" fill="none" stroke={L} strokeWidth={3} /><path d="M24 -40 l18 -4 M34 -58 l18 -4" stroke={L} strokeWidth={2.4} opacity={0.5} /></g>;

/** igrejinha que abre como caixa de presente. `k` 0 = fechada; 1 = paredes deitadas no chão e telhado voando. Base em (0,0) */
export const IgrejaCaixa: React.FC<{ k: number; a: number }> = ({ k, a }) => {
  const q = c01(k);
  if (q <= 0) return <Igrejinha />;
  const lado = (l: 1 | -1) => <g transform={`translate(${l * 270} 0) rotate(${l * 100 * q})`}>
    <path d={`M0 0 L0 -330 L${-l * 150} -330 L${-l * 150} 0 Z`} fill="#f3ead6" {...J} strokeWidth={7} />
    <path d={`M${-l * 110} -90 L${-l * 110} -210 Q${-l * 75} -262 ${-l * 40} -210 L${-l * 40} -90 Z`} fill="#a9d6ea" {...J} strokeWidth={5} />
  </g>;
  const frente = 1 - 1.34 * q;
  return <g>
    <path d="M-270 0 L-270 -330 L270 -330 L270 0 Z" fill="#fff6d2" opacity={1 - q} {...J} strokeWidth={6} />
    {lado(-1)}{lado(1)}
    <g transform={`scale(1 ${frente})`}>
      <path d="M-270 0 L-270 -330 L270 -330 L270 0 Z" fill="#fffaf0" {...J} strokeWidth={7} />
      {[-190, 190].map((x) => <path key={x} d={`M${x - 42} -90 L${x - 42} -210 Q${x - 42} -254 ${x} -254 Q${x + 42} -254 ${x + 42} -210 L${x + 42} -90 Z`} fill="#a9d6ea" {...J} strokeWidth={5} />)}
      <path d="M-72 0 L-72 -170 Q-72 -238 0 -238 Q72 -238 72 -170 L72 0 Z" fill="#a8683a" {...J} strokeWidth={6} />
    </g>
    {/* a tampa: telhado + torre voam */}
    <g transform={`translate(${-40 * q} ${-270 * q + 6 * s_(a * 5)}) rotate(${-16 * q} 0 -500)`}>
      <path d="M-310 -318 L0 -520 L310 -318 Z" fill="#c25a41" {...J} strokeWidth={7} /><path d="M-240 -338 L0 -494 L240 -338" fill="none" stroke="#e38a6d" strokeWidth={8} opacity={0.7} />
      <path d="M-86 -410 L-86 -650 L86 -650 L86 -410 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M-112 -642 L0 -780 L112 -642 Z" fill="#c25a41" {...J} strokeWidth={7} /><path d="M0 -776 L0 -870 M-32 -838 L32 -838" stroke={L} strokeWidth={20} strokeLinecap="round" /><path d="M0 -776 L0 -870 M-32 -838 L32 -838" stroke="#f2c94c" strokeWidth={9} strokeLinecap="round" />
      <path d="M-46 -470 L-46 -560 Q-46 -606 0 -606 Q46 -606 46 -560 L46 -470 Z" fill="#cfe4ef" {...J} strokeWidth={5} />
    </g>
  </g>;
};

/** rua de bairro: fileira de casas coloridas. base em y */
export const Bairro4: React.FC<{ y: number; xs: number[]; s?: number }> = ({ y, xs, s = 1 }) => <g>{xs.map((x, i) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><Casa2 x={0} y={0} w={190} h={150 + 50 * (i % 2)} cor={["#f6dc8e", "#f2c3a8", "#cfe4ef", "#dce8c2"][i % 4]} /><path d={`M-14 ${-150 - 50 * (i % 2)} L95 ${-236 - 50 * (i % 2)} L204 ${-150 - 50 * (i % 2)} Z`} fill={["#c25a41", "#8a5631"][i % 2]} {...J} strokeWidth={5} /></g>)}</g>;
export const Jardim4: React.FC<{ x: number; y: number }> = ({ x, y }) => <g><Arvore2 x={x} y={y} s={2} seed={5} />{[[-60, -420], [70, -470], [20, -340], [-110, -350], [120, -360]].map(([dx, dy]) => <circle key={dx} cx={x + dx} cy={y + dy} r={17} fill="#e2705a" {...J} strokeWidth={4} />)}<Flores2 pts={[[x - 140, y + 30, 1.6], [x + 130, y + 20, 1.6], [x + 210, y + 50, 1.4]]} /></g>;
/** mesa posta pequena (pães, uvas, copos); base em (0,0) */
export const MesaLanche: React.FC = () => <g><path d="M-170 0 L-150 -170 M170 0 L150 -170" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M-170 0 L-150 -170 M170 0 L150 -170" stroke="#a86b3c" strokeWidth={18} strokeLinecap="round" /><path d="M-230 -170 L230 -170 L222 -112 Q190 -86 150 -110 Q110 -86 70 -110 Q30 -86 -10 -110 Q-50 -86 -90 -110 Q-130 -86 -170 -110 Q-200 -90 -222 -112 Z" fill="#fffaf0" {...J} strokeWidth={5} /><path d="M-215 -138 L215 -138" stroke="#d8604a" strokeWidth={14} opacity={0.5} />
  {[-130, -84].map((x) => <path key={x} d={`M${x - 46} -172 C${x - 50} -236 ${x + 44} -236 ${x + 46} -172 Z`} fill="#e0a052" {...J} />)}
  {[[60, -188], [86, -188], [110, -188], [72, -210], [98, -210], [86, -232]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={15} fill="#8a6aa6" {...J} strokeWidth={3.4} />)}
  <path d="M150 -240 L200 -240 L192 -172 L158 -172 Z" fill="#f29a3c" {...J} strokeWidth={4} /></g>;

export type Simb = "circulo" | "estrela" | "folha" | "gota" | "coracao";
export const COR_SIMB: Record<Simb, string> = { circulo: "#4b86b4", estrela: "#e0952a", folha: "#4f9a62", gota: "#8a5fa8", coracao: "#d8473a" };
/** crachá com cordão e símbolo genérico; o centro do cartão é a origem (~84×96) */
export const Cracha: React.FC<{ simb: Simb; s?: number; rot?: number; cordao?: boolean }> = ({ simb, s = 1, rot = 0, cordao = true }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {cordao && <path d="M-34 -100 L-4 -46 M34 -100 L4 -46" stroke={COR_SIMB[simb]} strokeWidth={9} strokeLinecap="round" />}
  <rect x={-42} y={-48} width={84} height={96} rx={10} fill="#fffaf0" {...J} /><rect x={-42} y={-48} width={84} height={20} rx={8} fill={COR_SIMB[simb]} {...J} strokeWidth={3.4} />
  <g transform="translate(0 10)" fill={COR_SIMB[simb]} stroke={L} strokeWidth={3.4} strokeLinejoin="round">
    {simb === "circulo" ? <circle r={24} /> : simb === "estrela" ? <path d={Array.from({ length: 10 }, (_, i) => { const g = (i / 10) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 13 : 30; return `${i ? "L" : "M"}${r * Math.cos(g)} ${r * Math.sin(g)}`; }).join(" ") + " Z"} />
      : simb === "folha" ? <path d="M-22 24 C-34 -14 -2 -32 26 -26 C30 4 10 30 -22 24 Z" /> : simb === "gota" ? <path d="M0 -30 C18 -4 26 6 22 16 C16 32 -16 32 -22 16 C-26 6 -18 -4 0 -30 Z" />
        : <path d="M0 26 C-38 2 -32 -26 -14 -26 Q-4 -26 0 -14 Q4 -26 14 -26 C32 -26 38 2 0 26 Z" />}
  </g>
</g>;
/** prancheta em branco (origem no centro, ~70×92) */
export const Prancheta: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><rect x={-38} y={-48} width={76} height={100} rx={8} fill="#b98557" {...J} /><rect x={-30} y={-36} width={60} height={80} fill="#fffdf6" {...J} strokeWidth={3} /><rect x={-18} y={-58} width={36} height={18} rx={5} fill="#c3ced3" {...J} strokeWidth={3.4} /></g>;
/** nota musical */
export const Nota4: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#c8392b" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M12 8 L12 -52 q26 4 28 26" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /><path d="M12 8 L12 -52 q26 4 28 26" fill="none" stroke={cor} strokeWidth={7} strokeLinecap="round" /><ellipse cy={10} rx={17} ry={13} fill={cor} {...J} /></g>;
/** voo de um crachá: do peito (x,y) sobe girando e sai pela direita */
export const voo = (a: number, t0: number, x: number, y: number) => { const k = c01((a - t0) / 1.05); return { x: x + 1000 * k * k + 60 * s_(k * 9 + x), y: y - 1050 * k + 120 * k * k, rot: k * (x % 2 ? 420 : -380), k }; };
