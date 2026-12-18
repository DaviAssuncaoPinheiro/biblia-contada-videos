// Curto 06 — CENÁRIOS novos (1080×1920, com sangria de ~200 px pra câmera): CasinhaNoite (fora) e QuartoFilho (dentro),
// e os móveis do quarto do filho: CamaFilho (solteiro, de lado), CadeiraBalanco, AbajurLua.
// Visual v2: linha única #3b2416, cor chapada, longe = lavado. Noite AZUL ACONCHEGANTE (nunca sombria).
// Precisa de <TintaDefs/> + <Defs2/> no svg raiz. A zona segura é y 260–1660 (legenda em y≈1480–1560: só fundo ali).
import React from "react";
import { Fio, Pt, laPath } from "../../estilo/v2/base";
import { Lua2, Massa, Tufos } from "../../estilo/v2/cenario2";
import { CriadoMudo, Janela, NaLuz, LuzCena } from "../05-celular-na-cama/cenarios";
import { CasalProps, Ovelhinha } from "../05-celular-na-cama/elenco_casal";
import { CordeirinhoDeitado, CordeirinhoDeitadoProps, estrela5, refDeitado } from "./elenco_casa_filho";

const L = "#3b2416";
const LONGE = "#2c3766";
const SW = 4;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
const st = (sw = SW, ln: string = L) => ({ stroke: ln, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const estrela4 = (x: number, y: number, R: number) =>
  `M${f1(x)} ${f1(y - R)} Q${f1(x + R * 0.18)} ${f1(y - R * 0.18)} ${f1(x + R)} ${f1(y)} Q${f1(x + R * 0.18)} ${f1(y + R * 0.18)} ${f1(x)} ${f1(y + R)} Q${f1(x - R * 0.18)} ${f1(y + R * 0.18)} ${f1(x - R)} ${f1(y)} Q${f1(x - R * 0.18)} ${f1(y - R * 0.18)} ${f1(x)} ${f1(y - R)} Z`;
const Brilho: React.FC<{ id: string; x: number; y: number; r: number; corB: string; op?: number; ry?: number }> = ({ id, x, y, r, corB, op = 1, ry }) => (
  <g>
    <defs><radialGradient id={id}><stop offset={0} stopColor={corB} stopOpacity={1} /><stop offset={0.45} stopColor={corB} stopOpacity={0.45} /><stop offset={1} stopColor={corB} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={op} />
  </g>
);

// paleta
const MAD = "#b07a4e", MAD2 = "#8f5c38", MAD3 = "#c99363", MADC = "#d8ac7c";
const LUZ_QUENTE = "#ffd98a";

// ================================================================== CASINHA À NOITE (fora)

/** Coordenadas de TELA da CasinhaNoite. */
export const CASA = {
  /** chão (base das paredes) */
  chao: 1240,
  /** porta: meio da soleira (pés de quem está na porta) e o vão */
  porta: [460, 1240] as Pt,
  vaoPorta: { x0: 398, x1: 522, y0: 1012, y1: 1240 },
  /** onde o ANJO sentado de vigia fica (pés), do lado direito da porta, na varandinha. Escala sugerida 0,6. */
  anjoPorta: [585, 1262] as Pt,
  escalaAnjo: 0.6,
  /** quintal: onde a BarracaAnjo pisa (origem da barraca). Escala sugerida 0,78. */
  quintal: [838, 1432] as Pt,
  escalaBarraca: 0.78,
  /** janelas (índice de `janelas`): 0 = esquerda (sala) · 1 = redonda do sótão (pais) · 2 = direita (quarto do filho).
   *  retângulo do vidro; a 1 é redonda (cx, cy, r). */
  janelas: [
    { x: 196, y: 958, w: 140, h: 136 },
    { cx: 460, cy: 842, r: 52 },
    { x: 584, y: 958, w: 140, h: 136 },
  ] as const,
  /** centro de cada janela (pra pôr gente olhando / brilhos) */
  centroJanela: [[266, 1026], [460, 842], [654, 1026]] as Pt[],
  /** boca da chaminé (de onde sai o Zzz/fumacinha) */
  chamine: [664, 700] as Pt,
  /** centro da casa (pra anel de luz em volta) e raio que abraça casa + barraca */
  centro: [520, 1080] as Pt, raio: 520,
  /** topo do telhado */
  cumeeira: [460, 660] as Pt,
  /** lua na posição padrão (luaK = 0.72) */
  lua: [813, 510] as Pt,
  /** cerquinha (y da base) e vão do portão */
  cerca: 1640, portao: { x0: 370, x1: 500 },
  /** fora da casa, na grama da frente (pés) — pra família/visitante andando */
  frente: [300, 1470] as Pt,
} as const;

/** posição da lua no arco do céu (k 0..1: esquerda baixa → direita baixa; 0.72 = alto à direita) */
export const luaNoCeu = (k: number): Pt => [mix(-80, 1160, k), 880 - Math.sin(Math.PI * c01(k)) * 480];

const CEU_N = ["#1d2654", "#2f3c76", "#5a6aa2"];

/** Lua com rosto (dormindo com touca, ou acordada). Centro na origem; r = raio. */
export const LuaRosto: React.FC<{ r?: number; rosto?: "dorme" | "acordada" | "nenhum"; touca?: boolean; a?: number }> = ({ r = 92, rosto = "dorme", touca = false, a = 0 }) => (
  <g>
    <Lua2 x={0} y={0} r={r} />
    {rosto !== "nenhum" && (
      <g transform={`translate(${-r * 0.34} ${r * 0.06}) scale(${r / 92})`}>
        {rosto === "dorme"
          ? <Fio d="M-30 -8 q8 8 16 0" sw={4} op={1} cor={L} />
          : <g><ellipse cx={-22} cy={-10} rx={6} ry={8} fill={L} /><circle cx={-24} cy={-13} r={2} fill="#fff" /></g>}
        <ellipse cx={-30} cy={14} rx={9} ry={5} fill="#f2b7a6" opacity={0.7} />
        <Fio d={rosto === "dorme" ? "M-24 30 q6 5 12 0" : "M-26 28 q8 8 16 0"} sw={3.4} op={1} cor={L} />
      </g>
    )}
    {touca && (
      <g transform={`translate(${-r * 0.1} ${-r * 0.78}) scale(${r / 92}) rotate(-24)`}>
        <path d="M-50 10 C-40 -40 10 -70 60 -60 C70 -40 76 -10 70 20 C20 30 -20 26 -50 10 Z" fill="#7d9ad0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M60 -60 C90 -70 110 -50 116 -20" fill="none" stroke={L} strokeWidth={SW} />
        <circle cx={118} cy={-14 + 3 * Math.sin(a * 2)} r={14} fill="#fffaf0" stroke={L} strokeWidth={SW} />
        <path d="M-56 6 C-20 30 30 34 76 18 L74 36 C30 50 -24 46 -60 24 Z" fill="#fffaf0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-20 -20 L0 -50 M10 -6 L36 -50" stroke="#fffaf0" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** janelinha retangular de casa vista de fora: vidro (luz 0..1), cortininhas, cruz, floreira. */
const JanelaFora: React.FC<{ x: number; y: number; w: number; h: number; luz: number; id: string; dentro?: React.ReactNode; floreira?: boolean }> = ({ x, y, w, h, luz, id, dentro, floreira = true }) => {
  const k = c01(luz);
  const vidro = cor("#27305a", LUZ_QUENTE, k);
  return (
    <g>
      <clipPath id={`${id}v`}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <rect x={x} y={y} width={w} height={h} fill={vidro} />
      <g clipPath={`url(#${id}v)`}>
        {k > 0.01 && <ellipse cx={x + w / 2} cy={y + h * 0.55} rx={w * 0.6} ry={h * 0.6} fill="#fff6d8" opacity={0.6 * k} filter="url(#bri2)" />}
        {/* reflexo de lua quando apagada */}
        <path d={`M${x + w * 0.12} ${y + h * 0.42} L${x + w * 0.38} ${y + h * 0.1} M${x + w * 0.2} ${y + h * 0.52} L${x + w * 0.44} ${y + h * 0.22}`} stroke="#ffffff" strokeWidth={6} opacity={0.14 * (1 - k)} strokeLinecap="round" />
        {dentro}
        {/* cortininhas presas dos lados */}
        {[-1, 1].map((l) => {
          const xe = l < 0 ? x : x + w;
          return <path key={l} d={`M${xe} ${y - 2} L${xe - l * w * 0.34} ${y - 2} C${xe - l * w * 0.26} ${y + h * 0.3} ${xe - l * w * 0.1} ${y + h * 0.5} ${xe - l * w * 0.06} ${y + h + 2} L${xe} ${y + h + 2} Z`}
            fill={cor("#9a5a66", "#f0a08a", k)} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
        })}
      </g>
      {/* moldura e cruz */}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#e9e1d2" strokeWidth={16} />
      <path d={`M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h / 2} L${x + w} ${y + h / 2}`} stroke="#e9e1d2" strokeWidth={9} />
      <path d={`M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h / 2} L${x + w} ${y + h / 2}`} stroke={L} strokeWidth={2.4} opacity={0.55} />
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={3} fill="none" {...st()} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} fill="none" stroke={L} strokeWidth={2.4} opacity={0.6} />
      {/* peitoril + floreira */}
      <rect x={x - 18} y={y + h + 6} width={w + 36} height={16} rx={4} fill="#e9e1d2" {...st(3.4)} />
      {floreira && (
        <g>
          <rect x={x - 4} y={y + h + 22} width={w + 8} height={30} rx={5} fill="#b9614a" {...st(3.4)} />
          {Array.from({ length: 6 }, (_, i) => {
            const fx = x + 8 + (i + 0.5) * ((w - 16) / 6), fy = y + h + 16 - (i % 2) * 8;
            return (
              <g key={i}>
                <circle cx={fx} cy={fy + 8} r={11} fill="#5f8a6a" stroke={L} strokeWidth={2.4} />
                <circle cx={fx} cy={fy} r={6} fill={i % 3 === 0 ? "#f3c862" : i % 3 === 1 ? "#f08a6b" : "#fffaf0"} stroke={L} strokeWidth={2.2} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

export type CasinhaNoiteProps = {
  /** tempo (s): estrelas piscam, fumacinha, chuva */
  a?: number;
  /** 3 janelas acesas 0..1: [0 esquerda (sala), 1 redonda do sótão, 2 direita (quarto do filho)] */
  janelas?: [number, number, number];
  /** porta 0..1 (0 = fechada; 1 = aberta com luz quente) */
  porta?: number;
  /** posição da lua no arco (0..1; padrão 0.72). Ver luaNoCeu(). */
  luaK?: number;
  luaRosto?: "dorme" | "acordada" | "nenhum";
  luaTouca?: boolean;
  /** 0..1 chuva leve (nuvens, pingos, céu mais fechado — continua azul, não sombrio) */
  chuva?: number;
  /** 0..1 clarão de raio ao longe */
  raio?: number;
  /** 0..1 fumacinha da chaminé */
  fumaca?: number;
  /** gente/coisas DENTRO das janelas (coordenadas de tela; recortado no vidro, entre a luz e a cortina) */
  naJanela?: [React.ReactNode?, React.ReactNode?, React.ReactNode?];
  /** no céu (depois das estrelas, antes dos morros): BibliaDourada, anel de luz grande… */
  noCeu?: React.ReactNode;
  /** entre a casa e a cerquinha: anjo, barraca, família no quintal */
  noQuintal?: React.ReactNode;
  /** por cima de tudo */
  naFrente?: React.ReactNode;
  id?: string;
};

/**
 * Casinha simples térrea à noite, vista de fora (1080×1920). Parede creme, telhado terracota, chaminé, porta de madeira com
 * arco e varandinha, 3 janelas com cortinas (acendem/apagam), quintal de grama azulada à direita, cerquinha branca na frente,
 * árvore atrás do quintal, lua grande e estrelas piscando, morrinhos ao fundo. Coordenadas em CASA.
 */
export const CasinhaNoite: React.FC<CasinhaNoiteProps> = ({
  a = 0, janelas = [1, 1, 1], porta = 0, luaK = 0.72, luaRosto = "nenhum", luaTouca = false, chuva = 0, raio = 0, fumaca = 0,
  naJanela = [], noCeu, noQuintal, naFrente, id = "cn",
}) => {
  const ch = c01(chuva), rz = c01(raio), po = c01(porta);
  const [lx, ly] = luaNoCeu(luaK);
  const J = CASA.janelas;
  const j0 = J[0] as { x: number; y: number; w: number; h: number };
  const j2 = J[2] as { x: number; y: number; w: number; h: number };
  const j1 = J[1] as { cx: number; cy: number; r: number };
  const jl = janelas.map(c01);
  const V = CASA.vaoPorta;
  // parede: retângulo + empena (frontão triangular)
  const parede = `M150 ${CASA.chao} L150 900 L460 700 L770 900 L770 ${CASA.chao} Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={-220} x2={0} y2={1260} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor={cor(CEU_N[0], "#2a2f4a", ch * 0.6)} />
          <stop offset={0.55} stopColor={cor(CEU_N[1], "#3d4466", ch * 0.6)} />
          <stop offset={1} stopColor={cor(CEU_N[2], "#5f6684", ch * 0.6)} />
        </linearGradient>
        <linearGradient id={`${id}gr`} x1={0} y1={1180} x2={0} y2={2140} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#4d6e8e" /><stop offset={1} stopColor="#3b5878" />
        </linearGradient>
      </defs>
      {/* céu */}
      <rect x={-220} y={-220} width={1520} height={1500} fill={`url(#${id}ceu)`} />
      <ellipse cx={540} cy={1000} rx={760} ry={200} fill="#8f9fd0" opacity={0.18} filter="url(#nev2)" />
      {/* estrelas (piscam) */}
      <g opacity={1 - ch * 0.85}>
        {Array.from({ length: 64 }, (_, i) => {
          const x = -120 + hs(i, 1) * 1320, y = -150 + hs(i, 2) * 1120, r = 2 + hs(i, 3) * 9;
          const tw = 0.45 + 0.55 * Math.abs(Math.sin(a * (0.8 + hs(i, 4) * 1.6) + i));
          return r > 8 ? <path key={i} d={estrela4(x, y, r * 1.5)} fill="#fdf3cf" opacity={tw} /> : <circle key={i} cx={x} cy={y} r={r * 0.36} fill="#fdf3cf" opacity={tw * 0.9} />;
        })}
      </g>
      {/* lua */}
      <g transform={`translate(${f1(lx)} ${f1(ly)})`} opacity={1 - ch * 0.7}><LuaRosto r={92} rosto={luaRosto} touca={luaTouca} a={a} /></g>
      {/* nuvens de chuva */}
      {ch > 0.01 && (
        <g opacity={ch} filter="url(#t2)">
          {[[180, 300, 1.6], [620, 220, 2], [960, 420, 1.5], [360, 520, 1.3]].map(([x, y, s], i) => (
            <Massa key={i} cs={[[x - 90 * s, y, 50 * s], [x - 30 * s, y - 30 * s, 64 * s], [x + 40 * s, y - 10 * s, 56 * s], [x + 96 * s, y + 6 * s, 40 * s], [x, y + 20 * s, 54 * s]]} fill={i % 2 ? "#6b7396" : "#7a82a4"} sw={3} linha="#2c3150" />
          ))}
        </g>
      )}
      {rz > 0.01 && (
        <g>
          <rect x={-220} y={-220} width={1520} height={1500} fill="#dfe6ff" opacity={0.25 * rz} />
          <path d="M980 360 L940 470 L970 470 L920 600 L1010 450 L976 450 L1020 360 Z" fill="#fff6c4" stroke={L} strokeWidth={3} strokeLinejoin="round" opacity={rz} />
        </g>
      )}
      {noCeu}
      <g filter="url(#t2)">
        {/* morros longe */}
        <path d="M-220 1110 C0 1010 180 1040 340 1080 C520 1010 760 990 960 1060 C1100 1010 1220 1030 1300 1050 L1300 1300 L-220 1300 Z" fill="#3c4a82" stroke={LONGE} strokeWidth={2.6} />
        {/* casinhas longe com luzinha */}
        {[[60, 1080], [1010, 1060]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(0.7)`}>
            <path d="M-30 0 L-30 -34 L0 -58 L30 -34 L30 0 Z" fill="#334075" stroke={LONGE} strokeWidth={3} strokeLinejoin="round" />
            <rect x={-8} y={-30} width={14} height={14} fill="#ffd27a" opacity={jl[0] > 0.5 || i === 1 ? 0.9 : 0.3} />
          </g>
        ))}
        <path d="M-220 1190 C60 1120 300 1150 520 1170 C760 1130 980 1120 1300 1170 L1300 1320 L-220 1320 Z" fill="#46598f" stroke={LONGE} strokeWidth={2.6} />
        {/* gramado */}
        <path d="M-220 1236 C200 1220 700 1222 1300 1232 L1300 2140 L-220 2140 Z" fill={`url(#${id}gr)`} stroke={L} strokeWidth={SW} />
        {/* árvore atrás do quintal */}
        <g>
          <path d="M974 1262 C984 1200 970 1120 990 1040 L960 1000 L976 988 L998 1016 L1006 960 L1024 962 L1020 1024 L1052 996 L1062 1010 L1030 1046 C1042 1120 1034 1200 1046 1262 Z" fill="#7a5a48" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <Massa cs={[[1010, 880, 120], [900, 930, 80], [1110, 940, 90], [960, 800, 80], [1070, 790, 76], [1000, 970, 70]]} fill="#4f7a72" />
          <path d="M920 900 q14 -14 30 -4 M1000 830 q16 -14 34 -2 M1060 900 q14 -12 30 -2 M960 960 q14 -10 28 0" stroke={L} strokeWidth={2.8} fill="none" strokeLinecap="round" opacity={0.5} />
          {/* frutinhas */}
          {[[930, 880], [1040, 860], [1100, 930], [980, 940], [1010, 780]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#e8785a" stroke={L} strokeWidth={2.2} />)}
        </g>
        {/* moita à esquerda */}
        <Massa cs={[[40, 1230, 60], [110, 1220, 50], [-10, 1210, 46], [70, 1190, 44]]} fill="#527a6e" />
        {/* chaminé (atrás do telhado) */}
        <g>
          <path d="M632 830 L632 712 L696 712 L696 870 Z" fill="#b9614a" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <rect x={622} y={700} width={84} height={20} rx={4} fill="#9a4e3c" {...st()} />
          <path d="M640 750 L688 750 M640 790 L688 790 M664 712 L664 750 M650 750 L650 790 M676 790 L676 830" stroke={L} strokeWidth={2.4} opacity={0.45} />
        </g>
        {/* parede */}
        <path d={parede} fill="#e2d6c0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <clipPath id={`${id}pw`}><path d={parede} /></clipPath>
        <g clipPath={`url(#${id}pw)`}>
          {/* tábuas horizontais leves */}
          <path d={Array.from({ length: 14 }, (_, i) => `M150 ${930 + i * 24} L770 ${930 + i * 24}`).join(" ")} stroke={L} strokeWidth={2} opacity={0.12} />
          <path d="M770 700 L770 1240 L640 1240 C690 1100 700 900 690 700 Z" fill="#6d6aa0" opacity={0.18} />
          {/* rodapé de pedra */}
          <rect x={140} y={1196} width={640} height={50} fill="#b8ad9c" />
          <path d={Array.from({ length: 12 }, (_, i) => `M${160 + i * 54} 1200 l0 40`).join(" ") + " M150 1218 L770 1218"} stroke={L} strokeWidth={2.4} opacity={0.45} />
        </g>
        <path d={parede} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        {/* telhado (beiral em duas águas por cima da empena) */}
        <path d="M96 930 L460 662 L824 930 L800 952 L460 704 L120 952 Z" fill="#b9614a" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M150 916 L460 690 L770 916" fill="none" stroke="#d98a6a" strokeWidth={5} opacity={0.8} />
        <path d={Array.from({ length: 9 }, (_, i) => { const t = (i + 0.5) / 9; const xl = mix(108, 460, t), yl = mix(941, 683, t), xr = mix(812, 460, t), yr = mix(941, 683, t); return `M${f1(xl)} ${f1(yl)} l${f1(16)} ${f1(14)} M${f1(xr)} ${f1(yr)} l${f1(-16)} ${f1(14)}`; }).join(" ")} stroke={L} strokeWidth={2.6} opacity={0.5} />
        <circle cx={460} cy={668} r={10} fill="#9a4e3c" {...st(3)} />
      </g>
      {/* JANELAS (vidro fora do tremor pra luz ficar limpa) */}
      <JanelaFora x={j0.x} y={j0.y} w={j0.w} h={j0.h} luz={jl[0]} id={`${id}j0`} dentro={naJanela[0]} />
      <JanelaFora x={j2.x} y={j2.y} w={j2.w} h={j2.h} luz={jl[2]} id={`${id}j2`} dentro={naJanela[2]} />
      {/* janela redonda do sótão */}
      <g>
        <clipPath id={`${id}j1v`}><circle cx={j1.cx} cy={j1.cy} r={j1.r} /></clipPath>
        <circle cx={j1.cx} cy={j1.cy} r={j1.r} fill={cor("#27305a", LUZ_QUENTE, jl[1])} />
        <g clipPath={`url(#${id}j1v)`}>
          {jl[1] > 0.01 && <circle cx={j1.cx} cy={j1.cy + 8} r={j1.r} fill="#fff6d8" opacity={0.6 * jl[1]} filter="url(#bri2)" />}
          {naJanela[1]}
          <path d={`M${j1.cx - j1.r} ${j1.cy - j1.r} L${j1.cx - j1.r * 0.2} ${j1.cy - j1.r} C${j1.cx - j1.r * 0.3} ${j1.cy - 10} ${j1.cx - j1.r * 0.6} ${j1.cy + 20} ${j1.cx - j1.r * 0.7} ${j1.cy + j1.r} L${j1.cx - j1.r} ${j1.cy + j1.r} Z`} fill={cor("#9a5a66", "#f0a08a", jl[1])} stroke={L} strokeWidth={3} />
        </g>
        <circle cx={j1.cx} cy={j1.cy} r={j1.r} fill="none" stroke="#e9e1d2" strokeWidth={14} />
        <path d={`M${j1.cx} ${j1.cy - j1.r} L${j1.cx} ${j1.cy + j1.r} M${j1.cx - j1.r} ${j1.cy} L${j1.cx + j1.r} ${j1.cy}`} stroke="#e9e1d2" strokeWidth={8} />
        <path d={`M${j1.cx} ${j1.cy - j1.r} L${j1.cx} ${j1.cy + j1.r} M${j1.cx - j1.r} ${j1.cy} L${j1.cx + j1.r} ${j1.cy}`} stroke={L} strokeWidth={2.2} opacity={0.5} />
        <circle cx={j1.cx} cy={j1.cy} r={j1.r + 7} fill="none" {...st()} />
        <circle cx={j1.cx} cy={j1.cy} r={j1.r - 7} fill="none" stroke={L} strokeWidth={2.4} opacity={0.6} />
      </g>
      <g filter="url(#t2)">
        {/* PORTA com arco */}
        <path d={`M${V.x0 - 18} ${V.y1} L${V.x0 - 18} ${V.y0 + 50} C${V.x0 - 18} ${V.y0 - 30} ${V.x1 + 18} ${V.y0 - 30} ${V.x1 + 18} ${V.y0 + 50} L${V.x1 + 18} ${V.y1} Z`} fill="#e9e1d2" {...st()} />
        {(() => {
          const vao = `M${V.x0} ${V.y1} L${V.x0} ${V.y0 + 50} C${V.x0} ${V.y0 - 12} ${V.x1} ${V.y0 - 12} ${V.x1} ${V.y0 + 50} L${V.x1} ${V.y1} Z`;
          const xr = mix(V.x1, V.x0 + 26, po);
          return (
            <g>
              <path d={vao} fill={cor("#2b2a48", "#ffd27a", po)} {...st()} />
              <clipPath id={`${id}pv`}><path d={vao} /></clipPath>
              <g clipPath={`url(#${id}pv)`}>
                <path d={`M${V.x0} ${V.y0 - 40} L${xr} ${V.y0 - 40 + 14 * po} L${xr} ${V.y1 - 6 * po} L${V.x0} ${V.y1} Z`} fill="#9a6444" {...st()} />
                {po < 0.6 && (
                  <g opacity={1 - po / 0.6}>
                    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${mix(V.x0, xr, (i + 1) / 5)} ${V.y0 - 20} L${mix(V.x0, xr, (i + 1) / 5)} ${V.y1}`} stroke={L} strokeWidth={2.4} opacity={0.4} />)}
                    <path d={estrela4(mix(V.x0, xr, 0.5), V.y0 + 46, 14)} fill="#f3c862" stroke={L} strokeWidth={2.4} />
                    <circle cx={xr - 18} cy={(V.y0 + V.y1) / 2 + 20} r={8} fill="#d9b25a" {...st(2.6)} />
                  </g>
                )}
              </g>
            </g>
          );
        })()}
        {/* toldinho da varanda */}
        <path d={`M${V.x0 - 46} ${V.y0 - 40} L${V.x1 + 46} ${V.y0 - 40} L${V.x1 + 30} ${V.y0 - 74} L${V.x0 - 30} ${V.y0 - 74} Z`} fill="#b9614a" {...st()} />
        <path d={`M${V.x0 - 40} ${V.y0 - 46} L${V.x1 + 40} ${V.y0 - 46}`} stroke="#d98a6a" strokeWidth={4} />
        {[-1, 1].map((l) => <path key={l} d={`M${l < 0 ? V.x0 - 30 : V.x1 + 30} ${V.y0 - 40} l${-l * 0} 34 l${-l * 26} 0`} fill="none" stroke={L} strokeWidth={5} strokeLinejoin="round" />)}
        {/* plaquinha com número */}
        <rect x={V.x1 + 30} y={V.y0 + 30} width={36} height={28} rx={4} fill="#f6efe0" {...st(3)} />
        <path d="M546 1050 l6 -6 l0 22" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
        {/* varandinha (deck) + degrau */}
        <path d="M352 1236 L668 1236 L676 1264 L344 1264 Z" fill={MAD3} {...st()} />
        <path d="M356 1250 L664 1250 M420 1238 L418 1262 M500 1238 L500 1262 M580 1238 L582 1262" stroke={L} strokeWidth={2.4} opacity={0.45} />
        <path d="M396 1264 L524 1264 L530 1288 L390 1288 Z" fill="#b8ad9c" {...st()} />
        {/* capacho */}
        <path d="M418 1240 L502 1240 L506 1254 L414 1254 Z" fill="#c97b63" stroke={L} strokeWidth={2.6} />
        {/* caminho de pedrinhas até o portão */}
        {Array.from({ length: 7 }, (_, i) => {
          const t = i / 6, x = mix(458, 432, t) + Math.sin(t * 3) * 30, y = mix(1320, 1640, t), r = mix(34, 50, t);
          return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.42} fill="#8d94b4" stroke={L} strokeWidth={3} />;
        })}
        {/* tufos e florzinhas no gramado */}
        <Tufos pts={[[90, 1340, 1.2], [250, 1300, 1], [640, 1320, 1.1], [980, 1300, 1], [130, 1500, 1.3], [700, 1540, 1.2], [1000, 1560, 1.1], [300, 1600, 1.2], [560, 1440, 1]]} cor="#2a3d58" sw={3.4} op={0.7} />
      </g>
      {/* luz das janelas no gramado e da porta */}
      <g style={{ mixBlendMode: "screen" }}>
        {jl[0] > 0.01 && <path d={`M${j0.x} ${j0.y + j0.h + 50} L${j0.x + j0.w} ${j0.y + j0.h + 50} L${j0.x + j0.w + 120} 1380 L${j0.x - 100} 1380 Z`} fill={LUZ_QUENTE} opacity={0.0} />}
        {jl.map((k, i) => (k > 0.01 ? <Brilho key={i} id={`${id}jb${i}`} x={CASA.centroJanela[i][0]} y={CASA.centroJanela[i][1]} r={i === 1 ? 140 : 190} corB="#ffc766" op={0.42 * k} /> : null))}
        {jl[0] > 0.01 && <ellipse cx={266} cy={1300} rx={150} ry={36} fill="#ffcf7a" opacity={0.32 * jl[0]} filter="url(#bri2)" />}
        {jl[2] > 0.01 && <ellipse cx={654} cy={1300} rx={150} ry={36} fill="#ffcf7a" opacity={0.32 * jl[2]} filter="url(#bri2)" />}
        {po > 0.01 && <path d={`M${V.x0} ${V.y1} L${V.x1} ${V.y1} L${V.x1 + 120} 1520 L${V.x0 - 120} 1520 Z`} fill="#ffcf7a" opacity={0.35 * po} filter="url(#bri2)" />}
        {/* luar suave na parede */}
        <Brilho id={`${id}lu`} x={lx} y={ly} r={420} corB="#b9c6ff" op={0.18 * (1 - ch)} />
      </g>
      {/* fumacinha da chaminé */}
      {fumaca > 0.01 && (
        <g opacity={c01(fumaca)}>
          {[0, 1, 2, 3].map((i) => {
            const ph = (a * 0.25 + i / 4) % 1;
            return <circle key={i} cx={CASA.chamine[0] + ph * 60 + Math.sin(ph * 7) * 10} cy={CASA.chamine[1] - ph * 220} r={14 + ph * 30} fill="#c9d0ec" stroke="#2c3766" strokeWidth={2.6} opacity={0.7 * (1 - ph)} />;
          })}
        </g>
      )}
      {noQuintal}
      {/* cerquinha branca na frente */}
      <g filter="url(#t2)">
        <path d={`M-220 ${CASA.cerca - 70} L${CASA.portao.x0} ${CASA.cerca - 70} M${CASA.portao.x1} ${CASA.cerca - 70} L1300 ${CASA.cerca - 70} M-220 ${CASA.cerca - 30} L${CASA.portao.x0} ${CASA.cerca - 30} M${CASA.portao.x1} ${CASA.cerca - 30} L1300 ${CASA.cerca - 30}`} stroke={L} strokeWidth={16} strokeLinecap="round" />
        <path d={`M-220 ${CASA.cerca - 70} L${CASA.portao.x0} ${CASA.cerca - 70} M${CASA.portao.x1} ${CASA.cerca - 70} L1300 ${CASA.cerca - 70} M-220 ${CASA.cerca - 30} L${CASA.portao.x0} ${CASA.cerca - 30} M${CASA.portao.x1} ${CASA.cerca - 30} L1300 ${CASA.cerca - 30}`} stroke="#dfe2ee" strokeWidth={8} strokeLinecap="round" />
        {Array.from({ length: 22 }, (_, i) => {
          const x = -190 + i * 66;
          if (x > CASA.portao.x0 - 20 && x < CASA.portao.x1 + 10) return null;
          return <path key={i} d={`M${x - 16} ${CASA.cerca + 10} L${x - 16} ${CASA.cerca - 100} L${x} ${CASA.cerca - 120} L${x + 16} ${CASA.cerca - 100} L${x + 16} ${CASA.cerca + 10} Z`} fill="#e6e8f2" {...st()} />;
        })}
        {/* pilares do portão */}
        {[CASA.portao.x0 - 6, CASA.portao.x1 + 6].map((x, i) => (
          <g key={i}>
            <rect x={x - 18} y={CASA.cerca - 140} width={36} height={150} rx={4} fill="#e6e8f2" {...st()} />
            <circle cx={x} cy={CASA.cerca - 152} r={14} fill="#f3c862" {...st(3)} />
          </g>
        ))}
        <path d={`M-220 ${CASA.cerca + 10} L1300 ${CASA.cerca + 10}`} stroke={L} strokeWidth={0} />
      </g>
      {/* chuva por cima */}
      {ch > 0.01 && (
        <g stroke="#cfe0ff" strokeWidth={3} strokeLinecap="round" opacity={0.55 * ch}>
          {Array.from({ length: 90 }, (_, i) => {
            const x0 = hs(i, 5) * 1500 - 210, ph = (a * 1.6 + hs(i, 6)) % 1, y = -220 + ph * 2360;
            return <path key={i} d={`M${f1(x0 - ph * 120)} ${f1(y)} l-14 44`} />;
          })}
          <rect x={-220} y={-220} width={1520} height={2360} fill="#3a4470" opacity={0.12 * ch} stroke="none" />
        </g>
      )}
      {naFrente}
    </g>
  );
};

// ================================================================== MÓVEIS DO QUARTO DO FILHO

/**
 * Abajur de lua (luz noturna): base redondinha de madeira, haste, e uma LUA crescente amarela que acende.
 * Origem = centro da base (apoiado no tampo). Altura ≈ 190; a lua fica em (0, −126). `aceso` 0..1.
 * `parte`: "objeto" | "luz" (só o brilho, p/ camada por cima) | "tudo".
 */
export const AbajurLua: React.FC<{ aceso?: number; parte?: "tudo" | "objeto" | "luz"; id?: string; a?: number }> = ({ aceso = 0, parte = "tudo", id = "al", a = 0 }) => {
  const k = c01(aceso);
  const lua = "M10 -188 A62 62 0 1 0 54 -82 A50 50 0 1 1 10 -188 Z";
  const objeto = (
    <g>
      <path d="M-46 0 C-50 -20 -30 -30 0 -30 C30 -30 50 -20 46 0 Z" fill={MAD} {...st()} />
      <path d="M-30 -14 q14 -8 30 -6" stroke="#fff" strokeWidth={3} opacity={0.3} fill="none" strokeLinecap="round" />
      <path d="M-4 -30 L-4 -58 L4 -58 L4 -30 Z" fill={MADC} {...st(3)} />
      <path d={lua} fill={cor("#d9cf9e", "#ffe48a", k)} {...st()} transform="translate(-12 0)" />
      <circle cx={-26} cy={-116} r={5} fill={L} opacity={0.35} />
      <path d="M-38 -96 q8 6 16 0" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
      <circle cx={-40} cy={-104} r={5} fill="#f2a99a" opacity={0.6} />
      {/* estrelinha pendurada */}
      <path d="M30 -170 L30 -130" stroke={L} strokeWidth={2} opacity={0.7} />
      <path d={estrela5(30, -122, 11)} fill={cor("#d9cf9e", "#ffe48a", k)} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
    </g>
  );
  const luz = k > 0.01 && (
    <g style={{ mixBlendMode: "screen" }}>
      <Brilho id={`${id}g`} x={-12} y={-126} r={300} corB="#ffd36a" op={0.55 * k * (1 + 0.03 * Math.sin(a * 2))} />
      <circle cx={-16} cy={-128} r={46} fill="#fff6c8" opacity={0.5 * k} filter="url(#bri2)" />
    </g>
  );
  return <g>{parte !== "luz" && objeto}{parte !== "objeto" && luz}</g>;
};

/** geometria da CadeiraBalanco (origem = meio dos balancins no chão). Ovelhinha pose="sentado" pisa em `sentado` (escala 1). */
export const CADEIRA = { assento: -150, sentado: [0, -112] as Pt, encostoTopo: -430, larg: 240 } as const;

/**
 * Cadeira de balanço de madeira, de frente (balancins curvos aparecendo dos lados).
 * Origem = meio da base, no chão (ponto de apoio). `balanca` −1..1 gira em volta do apoio (±7°).
 * `sentado` = quem senta (coordenadas LOCAIS da cadeira; ex.: <g transform={`translate(0 -112) scale(1)`}><Ovelhinha pose="sentado"…/></g>)
 * — é desenhado entre o encosto e o assento/braços, e balança junto. Almofada xadrez e mantinha dobrada no braço.
 */
export const CadeiraBalanco: React.FC<{ balanca?: number; sentado?: React.ReactNode; manta?: boolean; s?: number }> = ({ balanca = 0, sentado, manta = true, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={170} ry={14} fill={L} opacity={0.16} />
    <g transform={`rotate(${f1(balanca * 7)} 0 0)`}>
      {/* balancins */}
      <path d="M-190 -24 C-120 8 120 8 190 -24 L192 -10 C120 22 -120 22 -192 -10 Z" fill={MAD2} {...st()} />
      {/* pernas de trás + encosto */}
      <path d="M-108 -14 L-118 -420 L-94 -420 L-84 -14 Z M108 -14 L118 -420 L94 -420 L84 -14 Z" fill={MAD} {...st()} />
      <circle cx={-106} cy={-428} r={14} fill={MAD3} {...st()} /><circle cx={106} cy={-428} r={14} fill={MAD3} {...st()} />
      <path d="M-100 -392 C-40 -410 40 -410 100 -392 L100 -350 C40 -366 -40 -366 -100 -350 Z" fill={MAD3} {...st()} />
      <path d={estrela5(0, -378, 13)} fill="#f3c862" stroke={L} strokeWidth={2.4} />
      {[-60, -30, 0, 30, 60].map((x) => <path key={x} d={`M${x} -358 L${x * 1.05} -190`} stroke={L} strokeWidth={11} strokeLinecap="round" />)}
      {[-60, -30, 0, 30, 60].map((x) => <path key={`b${x}`} d={`M${x} -358 L${x * 1.05} -190`} stroke={MAD3} strokeWidth={5} strokeLinecap="round" />)}
      {/* almofada do encosto */}
      <path d="M-84 -330 C-84 -350 84 -350 84 -330 L80 -200 C40 -190 -40 -190 -80 -200 Z" fill="#9cc0de" {...st()} />
      <path d="M-70 -300 L70 -300 M-74 -250 L74 -250 M-30 -340 L-34 -196 M30 -340 L34 -196" stroke="#fff6e4" strokeWidth={3} strokeDasharray="6 5" opacity={0.8} />
      {sentado}
      {/* assento */}
      <path d="M-128 -160 C-128 -178 128 -178 128 -160 L122 -128 C60 -118 -60 -118 -122 -128 Z" fill={MAD3} {...st()} />
      <path d="M-110 -150 C-50 -160 50 -160 110 -150" stroke={L} strokeWidth={2.4} fill="none" opacity={0.35} />
      {/* pernas da frente */}
      <path d="M-112 -130 L-120 -16 L-98 -16 L-92 -130 Z M112 -130 L120 -16 L98 -16 L92 -130 Z" fill={MAD} {...st()} />
      <path d="M-104 -70 L104 -70" stroke={L} strokeWidth={10} strokeLinecap="round" /><path d="M-104 -70 L104 -70" stroke={MAD3} strokeWidth={4} strokeLinecap="round" />
      {/* braços */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${l} 1)`}>
          <path d="M100 -250 C130 -254 150 -246 152 -232 C152 -222 140 -216 118 -218 L104 -218 Z" fill={MAD3} {...st()} />
          <path d="M126 -218 L120 -150 L106 -150 L110 -218 Z" fill={MAD} {...st(3.4)} />
        </g>
      ))}
      {manta && (
        <g>
          <path d="M100 -252 C130 -256 150 -248 152 -234 L156 -150 C140 -142 118 -142 104 -150 L100 -228 Z" fill="#f6c8b4" {...st()} />
          <path d="M104 -200 L154 -204 M104 -172 L156 -176" stroke="#e0806a" strokeWidth={5} opacity={0.7} />
          <path d={Array.from({ length: 5 }, (_, i) => `M${108 + i * 11} -148 l-1 14`).join(" ")} stroke="#f6c8b4" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
    </g>
  </g>
);

/** geometria da CamaFilho (origem = canto de baixo da cabeceira, no chão; a cama vai pra +x). */
export const CAMA_FILHO = {
  comprimento: 600,
  /** topo do colchão (y) e frente do colchão */
  colchao: -210,
  /** centro do travesseiro / onde fica o CENTRO DA CABEÇA do CordeirinhoDeitado (com escala `escalaFilho`) */
  cabeca: [150, -262] as Pt,
  escalaFilho: 1.55,
  /** borda de cima do cobertor, perto do queixo (y) */
  cobertor: -228,
} as const;

/**
 * Caminha de solteiro de madeira, vista de lado (cabeceira à esquerda com estrela, pezeira à direita), colchão, travesseiro,
 * cobertor de retalhos com estrelinhas. Origem = pé da cabeceira no chão; comprimento 600.
 * Com o filho deitado, use `semCobertor` e o cobertor do próprio CordeirinhoDeitado (camadas cabeca → cobertor → braco),
 * como o QuartoFilho faz (comprimento ≈ 277 e queda ≈ 72 com escala 1,55).
 * `naCama` (coordenadas locais) fica entre o travesseiro e o cobertor; `sobreCobertor` por cima (bracinho, leão).
 * `cobertor` 0..1 (1 = puxado até o queixo; 0 = dobrado nos pés).
 */
export const CamaFilho: React.FC<{ naCama?: React.ReactNode; sobreCobertor?: React.ReactNode; cobertor?: number; corpo?: boolean; semCobertor?: boolean; id?: string }> = ({
  naCama, sobreCobertor, cobertor = 1, corpo = true, semCobertor = false, id = "cf",
}) => {
  const C = CAMA_FILHO.comprimento;
  const kc = c01(cobertor);
  const yT = CAMA_FILHO.cobertor;
  const x0 = mix(C - 150, 70, kc); // onde o cobertor começa (perto do queixo quando 1)
  const corpoD = corpo && kc > 0.5
    ? `M${x0} ${yT + 4} C${x0 + 40} ${yT - 14} ${x0 + 120} ${yT - 22} ${x0 + 170} ${yT - 14} C${x0 + 250} ${yT} ${x0 + 300} ${yT + 4} ${x0 + 360} ${yT - 6} C${x0 + 420} ${yT - 14} ${C - 30} ${yT - 4} ${C - 6} ${yT + 18}`
    : `M${x0} ${yT + 16} C${x0 + 100} ${yT + 10} ${C - 100} ${yT + 10} ${C - 6} ${yT + 18}`;
  const cobD = `${corpoD} L${C + 4} -60 C${(C + x0) / 2} -44 ${x0} -50 ${x0 - 12} -64 Z`;
  return (
    <g>
      <ellipse cx={C / 2} cy={4} rx={C / 2 + 40} ry={16} fill={L} opacity={0.16} />
      {/* estrado + pés */}
      <path d={`M30 -112 L${C - 10} -112 L${C - 10} -70 L30 -70 Z`} fill={MAD} {...st()} />
      <path d={`M60 -70 L64 0 L86 0 L88 -70 Z M${C - 70} -70 L${C - 66} 0 L${C - 44} 0 L${C - 42} -70 Z`} fill={MAD2} {...st()} />
      {/* colchão */}
      <path d={`M40 -210 L${C - 10} -210 C${C} -210 ${C} -200 ${C} -190 L${C} -122 C${C} -112 ${C - 10} -110 ${C - 20} -110 L40 -110 Z`} fill="#f8f0e0" {...st()} />
      <path d={`M50 -150 L${C - 10} -150`} stroke="#a9bad1" strokeWidth={3} strokeDasharray="4 10" opacity={0.6} />
      {/* travesseiro */}
      <path d="M58 -236 C56 -272 90 -284 150 -282 C214 -280 246 -270 248 -238 C250 -212 220 -204 150 -204 C84 -204 60 -210 58 -236 Z" fill="#fffaf0" {...st()} />
      <path d="M80 -224 Q150 -214 230 -226" stroke="#c9b8a0" strokeWidth={3} fill="none" strokeDasharray="7 7" />
      {naCama}
      {/* cobertor de retalhos */}
      {!semCobertor && (<g>
      <clipPath id={`${id}c`}><path d={cobD} /></clipPath>
      <path d={cobD} fill="#f4dfa6" />
      <g clipPath={`url(#${id}c)`}>
        {Array.from({ length: 14 }, (_, i) => Array.from({ length: 5 }, (_, j) => {
          const cores = ["#f4dfa6", "#cfe0f2", "#f6c8b4", "#c8e0cc"];
          const k = (i + j) % 2 === 0 ? 0 : 1 + ((i * 3 + j) % 3);
          return <rect key={`${i}-${j}`} x={i * 48} y={-270 + j * 48} width={48} height={48} fill={cores[k]} />;
        }))}
        {Array.from({ length: 14 }, (_, i) => Array.from({ length: 5 }, (_, j) => ((i + j) % 2 === 0 ? <path key={`e${i}-${j}`} d={estrela5(i * 48 + 24, -270 + j * 48 + 24, 7)} fill="#fff6e4" opacity={0.8} /> : null)))}
        <path d={Array.from({ length: 14 }, (_, i) => `M${i * 48} -300 l0 300`).join(" ") + Array.from({ length: 6 }, (_, j) => ` M0 ${-270 + j * 48} L${C + 20} ${-270 + j * 48}`).join("")} stroke="#fff6e4" strokeWidth={2.6} strokeDasharray="7 6" opacity={0.7} />
        {/* dobra de lençol perto do queixo */}
        <path d={`M${x0 - 20} -300 L${x0 + 34} -300 L${x0 + 34} 0 L${x0 - 20} 0 Z`} fill="#fffaf0" />
        <path d={`M${x0 + 34} -300 L${x0 + 34} 0`} stroke={L} strokeWidth={3} />
        <path d={`M${x0 + 20} -300 L${x0 + 20} 0`} stroke="#c9b8a0" strokeWidth={2.6} strokeDasharray="7 7" />
        <rect x={0} y={-112} width={C + 20} height={60} fill="#5a4a6a" opacity={0.14} />
        <Fio d={`M${x0 + 120} -180 q-10 50 0 100 M${x0 + 300} -170 q10 50 0 90`} sw={2.6} op={0.3} cor={L} />
      </g>
      <path d={cobD} fill="none" {...st()} />
      </g>)}
      {sobreCobertor}
      {/* cabeceira (por cima de tudo, à esquerda) */}
      <path d="M-6 0 L-6 -330 C-6 -390 92 -390 92 -330 L92 -200 L58 -200 L58 0 Z" fill={MAD} {...st()} />
      <path d="M8 -320 C8 -368 78 -368 78 -320 L78 -214 L8 -214 Z" fill={MAD3} {...st(3)} />
      <path d={estrela5(43, -300, 24)} fill="#f3c862" stroke={L} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={43} cy={-392} r={0} />
      <Fio d="M20 -260 L20 -220 M66 -250 L66 -224" sw={2.2} op={0.3} cor={L} />
      {/* pezeira (mais baixa) */}
      <path d={`M${C - 20} 0 L${C - 20} -250 C${C - 20} -280 ${C + 50} -280 ${C + 50} -250 L${C + 50} 0 Z`} fill={MAD} {...st()} />
      <path d={`M${C - 8} -240 C${C - 8} -262 ${C + 38} -262 ${C + 38} -240 L${C + 38} -130 L${C - 8} -130 Z`} fill={MAD3} {...st(3)} />
      <circle cx={C + 15} cy={-200} r={10} fill="#f3c862" {...st(2.6)} />
    </g>
  );
};

// ================================================================== QUARTO DO FILHO (dentro)

/** Coordenadas de TELA do QuartoFilho (1080×1920). */
export const QFILHO = {
  /** encontro parede/chão */
  parede: 1200,
  /** vão da porta (à esquerda), a fresta de luz abre do lado direito da folha */
  porta: { x0: 46, x1: 262, y0: 520, y1: 1200 },
  /** criado-mudo e o abajur de lua em cima */
  criado: [346, 1238] as Pt, abajur: [346, 1038] as Pt,
  /** origem da CamaFilho (pé da cabeceira no chão) e escala */
  cama: [436, 1480] as Pt, escalaCama: 1,
  /** CENTRO DA CABEÇA do filho deitado (tela) e escala do CordeirinhoDeitado */
  cabecaFilho: [586, 1218] as Pt,
  escalaFilho: 1.55,
  /** meio da testa do filho (tela, com lado=1 e incl padrão) — onde pousa o casco da mãe */
  testa: [0, 0] as Pt, // calculado abaixo
  /** borda de cima do cobertor (tela) */
  cobertor: 1252,
  /** Ovelhinha EM PÉ atrás da cama, debruçada sobre o filho: pés (fica escondida pela cama), escala, maoD p/ a testa */
  maeAoLado: { pes: [770, 1320] as Pt, s: 1.5, incl: -12, vira: -0.45 },
  /** cadeira de balanço (origem no chão) e escala; quem senta: Ovelhinha pose="sentado" em CADEIRA.sentado */
  cadeira: [196, 1640] as Pt, escalaCadeira: 1,
  /** vidro da janela (Janela do curto 05) */
  janela: { x: 640, y: 320, w: 290, h: 320 },
  /** tapete redondo e brinquedos */
  tapete: [560, 1680] as Pt,
  brinquedos: { blocos: [770, 1640] as Pt, barquinho: [930, 1700] as Pt },
  /** lugar livre pra um Relogio10/relógio de parede ("3:12") */
  relogio: [470, 700] as Pt,
};
{
  // mesmo cálculo do refDeitado (giro em volta do queixo), na escala da cama
  const t = refDeitado(1).testa;
  QFILHO.testa = [QFILHO.cabecaFilho[0] + t[0] * QFILHO.escalaFilho, QFILHO.cabecaFilho[1] + t[1] * QFILHO.escalaFilho];
}

/**
 * A MÃE (Ovelhinha do curto 05) debruçada ao lado da cama do filho, com o casco na testa dele — já posicionada em
 * QFILHO.maeAoLado. Use DUAS vezes no QuartoFilho (o corpo fica atrás do filho, o braço por cima da cabeça dele):
 *   <QuartoFilho atrasDaCama={<MaeNaCama camada="corpo" luz=".." />} sobreFilho={<MaeNaCama camada="bracos" luz=".." />} />
 * `mao` 0..1: 0 = braço apoiado na beira da cama · 1 = casco na testa (QFILHO.testa). Anime de 0→1 pra "pôr a mão".
 * `luz`/`para`/`k`: a mesma do QuartoFilho (tinge com NaLuz, `forca` 0.8 padrão). Demais props vão direto pra Ovelhinha.
 */
export const MaeNaCama: React.FC<{
  camada: "corpo" | "bracos" | "tudo"; mao?: number; luz?: LuzCena; para?: LuzCena; k?: number; forca?: number; id?: string;
} & Partial<Omit<CasalProps, "camada" | "id">>> = ({ camada, mao = 1, luz = "escuro", para, k = 0, forca = 0.8, id = "mnc", expr = "doce", ...rest }) => {
  const M = QFILHO.maeAoLado;
  const naTesta: Pt = [(QFILHO.testa[0] - M.pes[0]) / M.s + 4, (QFILHO.testa[1] - M.pes[1]) / M.s - 6];
  const apoio: Pt = [-62, -70];
  const t = c01(mao), e = t * t * (3 - 2 * t);
  const maoE: Pt = [mix(apoio[0], naTesta[0], e), mix(apoio[1], naTesta[1], e) - Math.sin(Math.PI * e) * 18];
  return (
    <NaLuz id={`${id}nl${camada}`} luz={luz} para={para} k={k} forca={forca}>
      <g transform={`translate(${M.pes[0]} ${M.pes[1]}) scale(${M.s})`} filter="url(#t2)">
        {/* retângulo invisível: aumenta a caixa do filtro (senão o topo das mangas sai cortado na camada "bracos") */}
        <rect x={-260} y={-330} width={520} height={360} fill="#000" opacity={0} />
        <Ovelhinha id={`${id}${camada}`} expr={expr} incl={M.incl} vira={M.vira} maoE={maoE} camada={camada} {...rest} />
      </g>
    </NaLuz>
  );
};

export type QuartoFilhoProps = {
  a?: number;
  /** "escuro" (luar + fresta) | "abajur" (luz quente do abajur de lua) — ou qualquer LuzCena do curto 05 */
  luz?: LuzCena; para?: LuzCena; k?: number;
  /** abajur de lua 0..1 (padrão: 1 se luz = "abajur") */
  aceso?: number;
  /** porta 0..1: 0 = fechada · ~0.12 = fresta · 1 = aberta (luz do corredor entra) */
  porta?: number;
  /** o filho dormindo na cama (props do CordeirinhoDeitado; false = cama vazia). Padrão: dormindo abraçado no leão. */
  filho?: Partial<CordeirinhoDeitadoProps> | false;
  /** cobertor da cama 0..1 */
  cobertor?: number;
  /** atrás da cama (ex.: a mãe em pé debruçada — os pés somem atrás do colchão). Coordenadas de tela. */
  atrasDaCama?: React.ReactNode;
  /** por cima da cama e do filho, mas atrás da cadeira/tapete (ex.: os BRAÇOS da mãe — camada="bracos" — com o casco na testa).
   *  Coordenadas de tela. Dica: mãe = atrasDaCama com camada="corpo" + sobreFilho com camada="bracos". */
  sobreFilho?: React.ReactNode;
  /** quem senta na cadeira de balanço (coordenadas LOCAIS da cadeira: Ovelhinha em translate(CADEIRA.sentado)) */
  naCadeira?: React.ReactNode;
  /** −1..1 balanço da cadeira */
  balanca?: number;
  /** por cima de tudo (tela) */
  naFrente?: React.ReactNode;
  id?: string;
};

/**
 * Quarto do filho à noite: parede azul-noite com estrelinhas pintadas, Janela do curto 05 com lua, caminha de solteiro
 * (cabeceira com estrela), criado-mudo com abajur de LUA, cadeira de balanço, tapete redondo, brinquedos,
 * porta entreaberta à esquerda com fresta de luz do corredor. Ver QFILHO.
 */
export const QuartoFilho: React.FC<QuartoFilhoProps> = ({
  a = 0, luz = "escuro", para, k = 0, aceso, porta = 0.12, filho, cobertor = 1, atrasDaCama, sobreFilho, naCadeira, balanca = 0, naFrente, id = "qfi",
}) => {
  const kAb = c01(aceso ?? (luz === "abajur" ? (para && para !== "abajur" ? 1 - k : 1) : para === "abajur" ? k : 0));
  const po = c01(porta);
  const P = QFILHO.porta;
  const fresta = mix(0, 180, po);
  const xFolha = P.x1 - fresta;
  const C = QFILHO.cama;
  const J = QFILHO.janela;
  const sF = QFILHO.escalaFilho;
  const fp: Partial<CordeirinhoDeitadoProps> | null = filho === false ? null : { expr: "dorme", ...(filho ?? {}) };
  const loc = (p: Pt): Pt => [p[0] - C[0], p[1] - C[1]];
  const cab = loc(QFILHO.cabecaFilho);
  const filhoCam = (camada: "cabeca" | "cobertor" | "braco") => fp && (
    <g transform={`translate(${cab[0]} ${cab[1]}) scale(${sF})`}>
      <CordeirinhoDeitado id={`${id}fi${camada.slice(0, 3)}`} a={a} comprimento={(CAMA_FILHO.comprimento - 20 - CAMA_FILHO.cabeca[0]) / sF} queda={72} {...fp} lado={1} travesseiro={false} camada={camada} />
    </g>
  );
  const room = (tag: string, children: React.ReactNode) => (
    <NaLuz id={`${id}${tag}`} luz={luz} para={para} k={k}><g filter="url(#t2)">{children}</g></NaLuz>
  );
  return (
    <g>
      <defs>
        <pattern id={`${id}pp`} width={150} height={170} patternUnits="userSpaceOnUse">
          <path d={estrela5(36, 40, 13)} fill="#f6df8f" opacity={0.75} />
          <path d={estrela4(110, 126, 9)} fill="#f6df8f" opacity={0.6} />
          <circle cx={112} cy={40} r={3.6} fill="#f6df8f" opacity={0.6} />
          <circle cx={36} cy={126} r={3} fill="#f6df8f" opacity={0.5} />
        </pattern>
        <linearGradient id={`${id}cor`} x1={0} y1={P.y0} x2={0} y2={P.y1} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#ffe6a8" /><stop offset={1} stopColor="#f5b860" /></linearGradient>
        <linearGradient id={`${id}fx`} x1={0} y1={P.y1} x2={0} y2={1950} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#ffcf7a" stopOpacity={0.7} /><stop offset={1} stopColor="#ffcf7a" stopOpacity={0} /></linearGradient>
      </defs>
      {/* corredor iluminado atrás da porta (fora da luz do quarto) */}
      <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={`url(#${id}cor)`} />
      {room("a", <>
        {/* parede azul com estrelinhas pintadas */}
        <path d={`M-220 -220 L1300 -220 L1300 ${QFILHO.parede} L-220 ${QFILHO.parede} Z M${P.x0} ${P.y0} L${P.x0} ${P.y1} L${P.x1} ${P.y1} L${P.x1} ${P.y0} Z`} fill="#8ea6d8" fillRule="evenodd" />
        <path d={`M-220 -220 L1300 -220 L1300 ${QFILHO.parede} L-220 ${QFILHO.parede} Z M${P.x0} ${P.y0} L${P.x0} ${P.y1} L${P.x1} ${P.y1} L${P.x1} ${P.y0} Z`} fill={`url(#${id}pp)`} fillRule="evenodd" />
        <rect x={-220} y={-220} width={1520} height={290} fill="#dcd6e8" />
        <rect x={-220} y={62} width={1520} height={24} fill="#efe4cc" {...st()} />
        {/* chão de tábuas */}
        <rect x={-220} y={QFILHO.parede} width={1520} height={940} fill="#c89a6a" />
        <path d={Array.from({ length: 24 }, (_, i) => { const x = -200 + i * 66; return `M${540 + (x - 540) * 0.55} ${QFILHO.parede} L${540 + (x - 540) * 1.5} 2140`; }).join(" ")} stroke={L} strokeWidth={2.6} opacity={0.35} />
        <path d={Array.from({ length: 22 }, (_, i) => { const y = QFILHO.parede + 40 + hs(i, 3) * 820, x = -150 + hs(i, 4) * 1300; return `M${f1(x)} ${f1(y)} l70 0`; }).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.3} />
        <rect x={-220} y={QFILHO.parede - 32} width={1520} height={32} fill="#efe4cc" {...st()} />
        {/* porta: guarnição + folha */}
        <path d={`M${P.x0 - 24} ${P.y1} L${P.x0 - 24} ${P.y0 - 24} L${P.x1 + 24} ${P.y0 - 24} L${P.x1 + 24} ${P.y1} L${P.x1} ${P.y1} L${P.x1} ${P.y0} L${P.x0} ${P.y0} L${P.x0} ${P.y1} Z`} fill="#efe4cc" {...st()} />
        {(() => {
          const xr = xFolha, dy = 12 * po;
          const wf = xr - P.x0;
          return (
            <g>
              <path d={`M${P.x0} ${P.y0} L${xr} ${P.y0 + dy} L${xr} ${P.y1 - dy * 0.4} L${P.x0} ${P.y1} Z`} fill="#f2e6cf" {...st()} />
              {wf > 40 && <rect x={P.x0 + wf * 0.14} y={P.y0 + 50} width={wf * 0.72} height={240} rx={6} fill="none" stroke={L} strokeWidth={3} opacity={0.6} />}
              {wf > 40 && <rect x={P.x0 + wf * 0.14} y={P.y0 + 340} width={wf * 0.72} height={280} rx={6} fill="none" stroke={L} strokeWidth={3} opacity={0.6} />}
              {/* plaquinha de estrela com o nome (sem texto) */}
              {wf > 80 && <path d={estrela5(P.x0 + wf * 0.5, P.y0 + 170, 30)} fill="#f3c862" stroke={L} strokeWidth={3} strokeLinejoin="round" />}
              <circle cx={xr - 22} cy={(P.y0 + P.y1) / 2 + 30} r={10} fill="#d9b25a" {...st(2.6)} />
            </g>
          );
        })()}
        {/* quadro de ovelhinha + varal de bandeirinhas */}
        <g transform="translate(470 470)">
          <rect x={-70} y={-60} width={140} height={120} rx={8} fill={MAD3} {...st()} />
          <rect x={-56} y={-46} width={112} height={92} fill="#f6edd8" {...st(2.6)} />
          <path d="M-56 30 Q-20 4 8 18 Q30 6 56 16 L56 46 L-56 46 Z" fill="#a9bf86" stroke={L} strokeWidth={2.4} />
          <path d={laPath(0, 8, 22, 16, 9, 3)} fill="#fffaf0" stroke={L} strokeWidth={2.4} />
          <circle cx={-14} cy={2} r={8} fill="#fffaf0" stroke={L} strokeWidth={2.4} />
          <circle cx={34} cy={-26} r={9} fill="#f6d98a" stroke={L} strokeWidth={2.2} />
        </g>
        <path d="M320 290 Q600 380 1040 300" fill="none" stroke={L} strokeWidth={3} />
        {Array.from({ length: 9 }, (_, i) => {
          const t = (i + 0.5) / 9, x = mix(320, 1040, t), y = 290 + 4 * t * (1 - t) * 90 + (t - 0.5) * 0 - t * 10;
          return <path key={i} d={`M${x - 22} ${y} L${x + 22} ${y} L${x} ${y + 40} Z`} fill={["#f3c862", "#9cc0de", "#f6c8b4", "#c8e0cc"][i % 4]} {...st(3)} />;
        })}
        {/* criado-mudo */}
        <g transform={`translate(${QFILHO.criado[0]} ${QFILHO.criado[1]})`}><CriadoMudo w={170} h={200} corM="#a87048" /></g>
        <g transform={`translate(${QFILHO.abajur[0]} ${QFILHO.abajur[1]})`}><AbajurLua aceso={kAb} parte="objeto" /></g>
        {/* livrinho no criado */}
        <g transform={`translate(${QFILHO.criado[0] + 50} ${QFILHO.criado[1] - 200})`}>
          <path d="M-26 0 L-22 -14 L28 -14 L24 0 Z" fill="#c97b63" {...st(3)} />
        </g>
      </>)}
      {/* vidro da janela (céu com lua — fora do filtro) */}
      <Janela x={J.x} y={J.y} w={J.w} h={J.h} k={0} a={a} id={`${id}J`} parte="ceu" />
      {room("b", <>
        <Janela x={J.x} y={J.y} w={J.w} h={J.h} k={0} a={a} id={`${id}J`} parte="moldura" corCortina="#7d9ad0" />
      </>)}
      {/* luar entrando pela janela + luz da porta */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d={`M${J.x} ${J.y + J.h} L${J.x + J.w} ${J.y + J.h} L${J.x + J.w - 60} 1500 L${J.x - 260} 1500 Z`} fill="#9fb4ff" opacity={0.16} filter="url(#bri2)" />
        <Brilho id={`${id}lu`} x={J.x + J.w * 0.66} y={J.y + J.h * 0.3} r={260} corB="#c9d6ff" op={0.3} />
        {po > 0.01 && (
          <g>
            <path d={`M${xFolha} ${P.y1} L${P.x1} ${P.y1} L${P.x1 + 420 * po + 240} 1960 L${xFolha + 30} 1960 Z`} fill={`url(#${id}fx)`} opacity={Math.min(1, po * 3)} filter="url(#bri2)" />
            <Brilho id={`${id}pl`} x={(xFolha + P.x1) / 2} y={(P.y0 + P.y1) / 2} r={260} ry={420} corB="#ffc766" op={0.35 * Math.min(1, po * 3)} />
          </g>
        )}
      </g>
      {atrasDaCama}
      {/* cama (com o filho no meio das camadas) */}
      <NaLuz id={`${id}c`} luz={luz} para={para} k={k}>
        <g transform={`translate(${C[0]} ${C[1]})`} filter="url(#t2)">
          <CamaFilho id={`${id}cm`} cobertor={cobertor} corpo={!!fp} semCobertor={!!fp} naCama={<>{filhoCam("cabeca")}{filhoCam("cobertor")}</>} sobreCobertor={filhoCam("braco")} />
        </g>
      </NaLuz>
      {sobreFilho}
      {/* tapete, brinquedos, cadeira */}
      {room("d", <>
        <g transform={`translate(${QFILHO.tapete[0]} ${QFILHO.tapete[1]})`}>
          <ellipse rx={330} ry={92} fill="#7d9ac0" {...st()} />
          <ellipse rx={270} ry={70} fill="#f2e3c2" {...st(3)} />
          <ellipse rx={190} ry={46} fill="none" stroke="#c97b63" strokeWidth={8} />
          {Array.from({ length: 8 }, (_, i) => { const t = (i / 8) * Math.PI * 2; return <path key={i} d={estrela5(Math.cos(t) * 232, Math.sin(t) * 58, 10)} fill="#f3c862" stroke={L} strokeWidth={2} />; })}
        </g>
        {/* bloquinhos */}
        <g transform={`translate(${QFILHO.brinquedos.blocos[0]} ${QFILHO.brinquedos.blocos[1]})`}>
          {([[-40, 0, "#e8785a", "A"], [12, 0, "#7d9ad0", "B"], [-14, -50, "#f3c862", "C"]] as [number, number, string, string][]).map(([x, y, c, t]) => (
            <g key={t} transform={`translate(${x} ${y})`}>
              <path d="M-24 0 L-24 -46 L24 -46 L24 0 Z" fill={c} {...st(3.4)} />
              <path d="M-24 -46 L-14 -56 L34 -56 L24 -46 Z M24 0 L34 -10 L34 -56 L24 -46 Z" fill={cor(c, "#ffffff", 0.3)} {...st(3)} />
              <text x={0} y={-12} textAnchor="middle" fontSize={30} fontFamily="sans-serif" fontWeight={800} fill="#fffaf0" stroke={L} strokeWidth={1.4}>{t}</text>
            </g>
          ))}
        </g>
        {/* barquinho de madeira */}
        <g transform={`translate(${QFILHO.brinquedos.barquinho[0]} ${QFILHO.brinquedos.barquinho[1]}) rotate(-6)`}>
          <path d="M-60 -20 L60 -20 L42 10 L-42 10 Z" fill="#c97b63" {...st()} />
          <path d="M0 -20 L0 -104" stroke={L} strokeWidth={5} />
          <path d="M4 -100 L50 -34 L4 -34 Z" fill="#fffaf0" {...st(3.4)} />
          <path d="M-4 -90 L-38 -34 L-4 -34 Z" fill="#9cc0de" {...st(3.4)} />
        </g>
        {/* leãozinho? não: ele está na cama. Pelúcia de estrela no chão */}
        <g transform={`translate(${QFILHO.cama[0] + 240} 1600) rotate(12)`}>
          <path d={estrela5(0, 0, 40)} fill="#f3c862" {...st()} />
          <circle cx={-10} cy={-2} r={3} fill={L} /><circle cx={10} cy={-2} r={3} fill={L} /><path d="M-6 8 q6 5 12 0" stroke={L} strokeWidth={2.6} fill="none" />
        </g>
      </>)}
      <NaLuz id={`${id}e`} luz={luz} para={para} k={k}>
        <g transform={`translate(${QFILHO.cadeira[0]} ${QFILHO.cadeira[1]}) scale(${QFILHO.escalaCadeira})`} filter="url(#t2)">
          <CadeiraBalanco balanca={balanca} sentado={naCadeira} />
        </g>
      </NaLuz>
      {/* luz do abajur por cima */}
      {kAb > 0.01 && (
        <g>
          <g transform={`translate(${QFILHO.abajur[0]} ${QFILHO.abajur[1]})`}><AbajurLua aceso={kAb} parte="luz" id={`${id}al`} a={a} /></g>
          <g style={{ mixBlendMode: "screen" }}>
            <Brilho id={`${id}ab2`} x={QFILHO.cabecaFilho[0] - 60} y={QFILHO.cabecaFilho[1] + 20} r={380} ry={300} corB="#ffb75c" op={0.28 * kAb} />
          </g>
        </g>
      )}
      {naFrente}
    </g>
  );
};
