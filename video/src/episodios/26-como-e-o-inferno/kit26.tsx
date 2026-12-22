// Kit do ep. 26: o "inferno que todo mundo imagina" é um TEATRINHO DE PAPELÃO claro e colorido (cenário que cai), nunca um lugar assustador.
// Reexporta as peças do ep. 25 (Balao, Placa, Quadrinho, Mesa, Cozinha, Mae, Vo...). Estilo Mascote v2: traço #3b2416 ~4,5, cor chapada, tudo de dia.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";
export { Balao, Bolo, Cozinha, Garrafa25, JACO_PRE, JOSE_PRE, GolaOuro, AGAR_PRE, Barriga, Mae, MAE_PRE, Mesa, Placa, Quadrinho, Vo, Xicara } from "../25-quem-ja-morreu/kit25";
export { BibliaGrande, CartaoNum, FundoRaios } from "../23-e-pecado-ou-nao/elenco1";
export { PAI7, PAULO7, TufosPaulo, Margarida, Borboleta, Celular7, AviaoCoracao } from "../25-quem-ja-morreu/elenco7";
export { Corrente20 } from "../20-maldicao-de-familia/elenco20";
export { CoroaPapel, Diabo26 } from "./diabo26";

const L = M.linha, s_ = Math.sin;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ------------------------------------------------------------------ gente
/** CUNHADO: camisa polo listrada azul, bigode/barba curta, topete. É quem manda os outros pro inferno. */
export const CUNHADO_PRE: Partial<Pessoa2Props> = { tunica: "#5f8fb0", faixa: null, cabeloTipo: "curto", cabelo: "#2f2018", barba: "curta", pele: PELE.media, larg: 1.12 };
/** gola + botões da polo (passar em frente={<Polo/>}) */
export const Polo: React.FC<{ cor?: string }> = ({ cor = "#fffaf0" }) => <g><path d="M-30 -240 L0 -206 L30 -240 L44 -226 L10 -186 L-10 -186 L-44 -226 Z" fill={cor} {...J} strokeWidth={3.6} /><circle cy={-172} r={4.5} fill={cor} stroke={L} strokeWidth={2.4} /><circle cy={-154} r={4.5} fill={cor} stroke={L} strokeWidth={2.4} /></g>;
/** NECESSITADO de Mateus 25: túnica remendada cor de barro, descalço, magro */
export const POBRE_PRE: Partial<Pessoa2Props> = { tunica: "#b89a78", faixa: "#8a6b4d", cabeloTipo: "cacheado", cabelo: "#4a3324", barba: "curta", pele: PELE.morena, larg: 0.9 };
export const Remendos: React.FC = () => <g><path d="M-34 -120 L-8 -124 L-6 -96 L-32 -94 Z" fill="#d9c09a" {...J} strokeWidth={3} /><path d="M10 -78 L36 -74 L32 -50 L8 -54 Z" fill="#9d8f7a" {...J} strokeWidth={3} /><path d="M-38 -114 l8 0 M-38 -104 l8 0 M-20 -128 l0 8 M14 -84 l0 9 M26 -82 l0 9" stroke={L} strokeWidth={2.6} /></g>;

// ------------------------------------------------------------------ chave dourada (o objeto do vídeo: com quem ela está?)
/** chave de ouro grande. Origem = centro da argola; aponta para baixo (≈ 270). papel = versão de papelão (a falsa, do diabinho) */
export const ChaveOuro: React.FC<{ s?: number; rot?: number; brilho?: number; papel?: boolean }> = ({ s = 1, rot = 0, brilho = 0, papel }) => {
  const c = papel ? "#c9a06a" : "#f2c94c", e = papel ? "#a87d4a" : "#d9a02e", luz = papel ? "#dfc096" : "#fff3c0";
  return <g transform={`rotate(${rot}) scale(${s})`}>
    {brilho > 0 && <circle cy={110} r={250} fill="#fff1b8" opacity={0.85 * brilho} filter="url(#bri2)" />}
    <rect x={-14} y={52} width={28} height={212} rx={9} fill={c} {...J} strokeWidth={5.5} />
    <path d="M14 200 L62 200 L62 222 L44 222 L44 240 L62 240 L62 258 L14 258 Z M14 160 L46 160 L46 182 L14 182 Z" fill={c} {...J} strokeWidth={5.5} />
    <path d="M-22 62 L22 62 L22 82 L-22 82 Z" fill={e} {...J} strokeWidth={5} />
    <circle r={52} fill="none" stroke={L} strokeWidth={36} /><circle r={52} fill="none" stroke={c} strokeWidth={25} /><path d="M-38 -34 Q-6 -66 36 -38" fill="none" stroke={luz} strokeWidth={7} strokeLinecap="round" /><path d="M-6 92 L-6 250" stroke={luz} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
    {!papel && <path d="M0 -12 C-8 -24 -24 -14 -14 2 L0 16 L14 2 C24 -14 8 -24 0 -12 Z" fill="#d8604a" stroke={L} strokeWidth={3.4} />}
    {papel && <path d="M-34 20 L-6 36 L-14 50 L-42 34 Z" fill="#fff8e0" stroke={L} strokeWidth={2.6} />}
  </g>;
};
/** CANETA DO JUIZ: pena dourada enorme. Origem = ponta da escrita; sobe inclinada (≈ 330) */
export const CanetaJuiz: React.FC<{ s?: number; rot?: number; brilho?: number }> = ({ s = 1, rot = 0, brilho = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {brilho > 0 && <ellipse cy={-190} rx={170} ry={230} fill="#fff1b8" opacity={0.8 * brilho} filter="url(#bri2)" />}
  <path d="M0 0 L-13 -44 L13 -44 Z" fill="#f2c94c" {...J} /><path d="M0 -6 L0 -36" stroke={L} strokeWidth={3} /><path d="M-13 -44 L-9 -112 L9 -112 L13 -44 Z" fill="#8a5631" {...J} />
  <path d="M0 -104 C-70 -150 -84 -250 -30 -340 C-6 -372 34 -374 44 -344 C78 -262 62 -160 0 -104 Z" fill="#fffaf0" {...J} strokeWidth={5} /><path d="M0 -104 Q-6 -230 20 -344" fill="none" stroke="#d9a02e" strokeWidth={7} strokeLinecap="round" />
  <path d="M-58 -200 l30 14 M-64 -240 l36 14 M-54 -284 l34 10 M56 -230 l-40 20 M58 -272 l-42 18 M52 -312 l-32 14" stroke={L} strokeWidth={3} opacity={0.55} strokeLinecap="round" />
</g>;

// ------------------------------------------------------------------ teatrinho de papelão
/** chama de PAPEL recortado num palito. Base em (0,0), altura ≈ 230 */
export const ChamaPapel: React.FC<{ a: number; s?: number; k?: number; seed?: number; palito?: boolean }> = ({ a, s = 1, k = 1, seed = 0, palito = true }) => <g transform={`rotate(${3.4 * s_(a * 3.2 + seed)}) scale(${s} ${s * k})`}>
  {palito && <path d="M-7 -20 L7 -20 L7 60 L-7 60 Z" fill="#c98a4e" {...J} strokeWidth={4} />}
  <path d="M0 0 C-74 0 -92 -64 -58 -112 C-52 -92 -40 -86 -34 -92 C-46 -146 -14 -190 14 -232 C16 -186 46 -166 44 -122 C54 -128 58 -138 58 -150 C96 -92 84 0 0 0 Z" fill="#f08a3c" {...J} strokeWidth={5} />
  <path d="M2 -8 C-40 -8 -50 -46 -28 -80 C-20 -66 -12 -66 -8 -72 C-12 -104 4 -126 16 -146 C18 -112 40 -98 36 -66 C46 -34 34 -8 2 -8 Z" fill="#fbd064" stroke={L} strokeWidth={3.4} />
</g>;
/** tridente de papelão. Ponta para cima; base em (0,0), altura ≈ 420 */
export const TridentePapel: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-10 0 L-10 -290 L10 -290 L10 0 Z" fill="#c98a4e" {...J} strokeWidth={5} /><path d="M-72 -414 L-84 -300 Q-82 -268 0 -268 Q82 -268 84 -300 L72 -414 L52 -384 L58 -308 L16 -302 L16 -396 L0 -430 L-16 -396 L-16 -302 L-58 -308 L-52 -384 Z" fill="#d8604a" {...J} strokeWidth={5} /></g>;
/** TRONO DE PAPELÃO (assento em y≈-150, altura 470). quebra 0..1: racha no meio e as metades tombam */
export const TronoPapelao: React.FC<{ s?: number; quebra?: number }> = ({ s = 1, quebra = 0 }) => {
  const q = c01(quebra), metade = (l: -1 | 1) => <g key={l} transform={`translate(${l * 90 * q} 0) rotate(${l * 66 * q} ${l * 120} 0)`}>
    <clipPath id={`tp${l}${Math.round(s * 100)}`}><path d={l < 0 ? "M-260 -560 L8 -560 L-14 -420 L14 -300 L-12 -180 L6 0 L6 40 L-260 40 Z" : "M260 -560 L8 -560 L-14 -420 L14 -300 L-12 -180 L6 0 L6 40 L260 40 Z"} /></clipPath>
    <g clipPath={`url(#tp${l}${Math.round(s * 100)})`}>
      <path d="M-120 -150 L-132 -420 Q-128 -470 -80 -452 Q-50 -520 0 -524 Q50 -520 80 -452 Q128 -470 132 -420 L120 -150 Z" fill="#e0b073" {...J} strokeWidth={6} /><path d="M-84 -170 L-92 -396 Q0 -450 92 -396 L84 -170 Z" fill="#c8503f" {...J} />
      {[[-46, -350], [0, -372], [46, -350], [-26, -290], [26, -290], [0, -236]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#f2c94c" stroke={L} strokeWidth={2.4} />)}
      <path d="M-150 -240 L-104 -240 L-104 0 L-150 0 Z M150 -240 L104 -240 L104 0 L150 0 Z" fill="#cf9b5c" {...J} strokeWidth={5} /><circle cx={-127} cy={-250} r={26} fill="#e0b073" {...J} /><circle cx={127} cy={-250} r={26} fill="#e0b073" {...J} />
      <path d="M-112 -160 L112 -160 L112 -110 L-112 -110 Z" fill="#c8503f" {...J} /><path d="M-104 -110 L104 -110 L104 0 L-104 0 Z" fill="#e0b073" {...J} />
      <path d="M-104 -72 l208 0 M-104 -36 l208 0" stroke="#b98448" strokeWidth={4} strokeDasharray="14 9" /><path d="M-22 -84 L24 -76 L20 -50 L-26 -58 Z" fill="#fff8e0" stroke={L} strokeWidth={2.6} />
      <path d="M8 -560 L-14 -420 L14 -300 L-12 -180 L6 0" fill="none" stroke={L} strokeWidth={q > 0 ? 8 : 0} />
    </g></g>;
  return <g transform={`scale(${s})`}><ellipse rx={170} ry={16} cy={4} fill={L} opacity={0.16} />{q > 0 ? ([-1, 1] as const).map(metade) : <>{metade(-1)}{metade(1)}</>}</g>;
};
const CORT = (abre: number, l: -1 | 1) => { // cortina vermelha clara; abre 0 fechada, 1 aberta
  const w = 1010 - 720 * c01(abre), dobras = 7;
  return <g key={l} transform={l < 0 ? "translate(-40 0)" : "translate(1960 0) scale(-1 1)"}>
    <path d={`M0 90 L${w} 90 Q${w - 26} 480 ${w - 90 * abre} 838 Q${w * 0.5} 872 0 850 Z`} fill="#d8604a" {...J} strokeWidth={6} />
    {Array.from({ length: dobras }, (_, i) => { const x = ((i + 0.6) / dobras) * w; return <path key={i} d={`M${x} 96 Q${x - 12} 480 ${x - 60 * abre * (i / dobras)} 846`} fill="none" stroke={i % 2 ? "#b8432e" : "#ee8468"} strokeWidth={i % 2 ? 9 : 13} opacity={0.75} />; })}
    <path d={`M0 832 Q${w * 0.5} 856 ${w - 88 * abre} 820`} fill="none" stroke="#f2c94c" strokeWidth={16} />
    {abre > 0.6 && <g transform={`translate(${w - 60} 560)`}><path d="M-190 -10 Q-80 40 34 -6 L36 26 Q-80 74 -192 22 Z" fill="#f2c94c" {...J} /></g>}
  </g>;
};
/** TEATRO DE PAPEL claro (moldura creme, cortina vermelha, luzinhas, chão de tábua). Palco: chão em y≈850, vão x 300–1620.
 *  abre = cortina 0..1 · cena: "inferno" = fundo laranja-pêssego recortado (morros de papel) que TOMBA com cai 0..1 e revela o céu claro atrás · "ceu" = céu e colinas · "vazio" = parede creme. children = o que está no palco (atrás da cortina e da moldura). */
export const Teatro26: React.FC<{ a: number; abre?: number; cena?: "inferno" | "ceu" | "vazio"; cai?: number; plateia?: boolean; children?: React.ReactNode; id?: string }> = ({ a, abre = 1, cena = "inferno", cai = 0, plateia = false, children, id = "tt" }) => {
  const q = c01(cai);
  return <g>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#f7e6bd" />
    <defs><linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6a45e" /><stop offset="0.6" stopColor="#fbc777" /><stop offset="1" stopColor="#fde3a4" /></linearGradient></defs>
    {cena !== "vazio" && <g filter="url(#t2)"><rect x={100} y={60} width={1720} height={800} fill="#bfe0ea" /><ellipse cx={560} cy={260} rx={150} ry={46} fill="#fffaf0" /><ellipse cx={1330} cy={200} rx={190} ry={52} fill="#fffaf0" /><path d="M60 720 Q420 560 860 690 T1860 640 L1860 880 L60 880 Z" fill="#b5d08d" {...J} /></g>}
    {cena === "vazio" && <g><rect x={100} y={60} width={1720} height={800} fill="#fbeccb" />{[380, 660, 940, 1220, 1500].map((x) => <path key={x} d={`M${x} 90 L${x} 850`} stroke="#e4cc98" strokeWidth={8} />)}</g>}
    {cena === "inferno" && q < 1 && <g transform={`translate(0 850) scale(1 ${Math.cos((q * Math.PI) / 2)}) translate(0 ${-850})`} filter="url(#t2)">
      <path d="M150 70 L1770 64 L1776 852 L146 852 Z" fill={`url(#${id}f)`} {...J} strokeWidth={6} />
      {Array.from({ length: 14 }, (_, i) => { const g = Math.PI + (i / 14) * Math.PI; return <path key={i} d={`M960 700 L${960 + 1100 * Math.cos(g - 0.05)} ${700 + 760 * s_(g - 0.05)} L${960 + 1100 * Math.cos(g + 0.05)} ${700 + 760 * s_(g + 0.05)} Z`} fill="#ffdf96" opacity={0.42} />; })}
      <path d="M150 640 L300 460 L420 600 L560 380 L700 620 L860 520 L1020 640 L1180 430 L1330 610 L1480 400 L1620 580 L1774 470 L1776 852 L146 852 Z" fill="#e98a55" {...J} /><path d="M146 760 L340 650 L520 740 L760 660 L980 750 L1220 660 L1450 750 L1640 670 L1776 740 L1776 852 L146 852 Z" fill="#d9704a" {...J} />
      {[[560, 380], [1180, 430], [1480, 400]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-40 62 q20 14 38 -4 q22 18 44 -4 Z`} fill="#ffdf96" stroke={L} strokeWidth={3.4} />)}
      <path d="M190 100 L250 98 L252 118 L192 120 Z M1690 96 L1748 100 L1746 120 L1688 116 Z" fill="#fff8e0" stroke={L} strokeWidth={3} opacity={0.9} />
    </g>}
    {/* chão de tábuas */}
    <g filter="url(#t2)"><path d="M-300 850 L2220 850 L2220 1400 L-300 1400 Z" fill="#e2b578" {...J} strokeWidth={5} />{[886, 936, 1004].map((y) => <path key={y} d={`M-300 ${y} L2220 ${y}`} stroke="#b98448" strokeWidth={4} opacity={0.75} />)}{Array.from({ length: 13 }, (_, i) => { const x = -240 + i * 200; return <path key={i} d={`M${960 + (x - 960) * 0.72} 850 L${x} 1100`} stroke="#b98448" strokeWidth={3.4} opacity={0.6} />; })}</g>
    {children}
    <g filter="url(#t2)">{CORT(abre, -1)}{CORT(abre, 1)}
      <path d={`M-40 -80 L1960 -80 L1960 128 ${Array.from({ length: 10 }, (_, i) => `Q${1860 - i * 200} 206 ${1760 - i * 200} 128`).join(" ")} Z`} fill="#c8503f" {...J} strokeWidth={6} /><path d={`M1960 128 ${Array.from({ length: 10 }, (_, i) => `Q${1860 - i * 200} 206 ${1760 - i * 200} 128`).join(" ")}`} fill="none" stroke="#f2c94c" strokeWidth={12} />
      <path d="M-60 -80 L1980 -80 L1980 40 L-60 46 Z" fill="#f0d79c" {...J} strokeWidth={6} />{Array.from({ length: 17 }, (_, i) => <circle key={i} cx={40 + i * 115} cy={8} r={16} fill={(i + Math.floor(a * 3)) % 2 ? "#fff6c8" : "#f7c95a"} stroke={L} strokeWidth={4} />)}
    </g>
    {plateia && <Plateia26 a={a} />}
  </g>;
};
/** fileira de ovelhinhas de costas na plateia, primeiro plano (y≈1000) */
export const Plateia26: React.FC<{ a: number; y?: number; n?: number }> = ({ a, y = 1030, n = 8 }) => <g filter="url(#t2)">{Array.from({ length: n }, (_, i) => { const x = 90 + (i * 1760) / (n - 1), b = 5 * s_(a * 3 + i * 1.7), c = ["#fff7ea", "#efdcc0", "#fbeed4", "#e3cda8"][i % 4]; return <g key={i} transform={`translate(${x} ${y + b})`}><path d="M-104 150 Q-104 60 0 56 Q104 60 104 150 Z" fill={c} {...J} />{[-1, 1].map((l) => <ellipse key={l} cx={l * 74} cy={6} rx={32} ry={17} transform={`rotate(${l * 24} ${l * 74} 6)`} fill={c} {...J} />)}<path d="M-66 30 Q-86 -4 -60 -30 Q-50 -66 -14 -62 Q16 -80 42 -56 Q78 -44 70 -8 Q82 30 46 46 Q10 66 -22 52 Q-56 58 -66 30 Z" fill={c} {...J} /><path d="M-24 -18 q14 -12 30 -4 M2 18 q14 -10 28 0" fill="none" stroke={L} strokeWidth={3} opacity={0.4} /></g>; })}</g>;

// ------------------------------------------------------------------ versículo e lupa
/** folha grande de Bíblia (centro 0,0; 1040x860) com título; linhas = texto grande já marcado com *destaque*; marca 0..1 = marca-texto na linha i */
export const Folha26: React.FC<{ titulo: string; linhas: { txt: string; m?: number; tam?: number }[]; rot?: number; h?: number; w?: number }> = ({ titulo, linhas, rot = -1.4, h = 860, w = 1040 }) => {
  const y0 = -h / 2 + 250, d = (h - 330) / Math.max(1, linhas.length);
  return <g transform={`rotate(${rot})`} filter="url(#t2)">
    <path d={`M${-w / 2 - 26} ${-h / 2 - 22} L${w / 2 + 26} ${-h / 2 - 34} L${w / 2 + 38} ${h / 2 + 26} L${-w / 2 - 36} ${h / 2 + 40} Z`} fill="#6b3f24" {...J} strokeWidth={8} /><path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 10} L${w / 2 + 12} ${h / 2} L${-w / 2 - 10} ${h / 2 + 14} Z`} fill="#fbf1d6" {...J} strokeWidth={5} /><path d={`M${-w / 2 + 34} ${-h / 2 + 34} L${w / 2 - 32} ${-h / 2 + 24} L${w / 2 - 22} ${h / 2 - 34} L${-w / 2 + 26} ${h / 2 - 20} Z`} fill="none" stroke="#dcaa48" strokeWidth={4} opacity={0.8} />
    <text y={-h / 2 + 142} fontFamily={FONTE.titulo} fontSize={titulo.length > 14 ? 104 : 124} fill="#c8392b" textAnchor="middle">{titulo}</text><path d={`M${-w * 0.36} ${-h / 2 + 176} L${w * 0.36} ${-h / 2 + 170}`} stroke={L} strokeWidth={4} opacity={0.45} />
    {linhas.map((q, i) => { const tam = q.tam ?? 108, y = y0 + d * (i + 0.5), n = q.txt.replace(/\*/g, "").length * tam * 0.475 + 50; return <g key={i}>{(q.m ?? 0) > 0 && <path d={`M${-n / 2} ${y - tam * 0.3} L${-n / 2 + n * (q.m ?? 0)} ${y - tam * 0.34}`} stroke="#f7d24a" strokeWidth={tam * 1.06} opacity={0.78} />}<TextoDestaque txt={q.txt} x={0} y={y} tam={tam} /></g>; })}
  </g>;
};
/** lupa: centro da lente em (0,0), raio 130; cabo para baixo à direita */
export const Lupa26: React.FC<{ s?: number; rot?: number; children?: React.ReactNode }> = ({ s = 1, rot = 0, children }) => <g transform={`rotate(${rot}) scale(${s})`}><g transform="rotate(-42)"><path d="M-20 140 L20 140 L26 330 L-26 330 Z" fill="#a86b3c" {...J} strokeWidth={6} /><path d="M-22 140 L22 140 L22 172 L-22 172 Z" fill="#f2c94c" {...J} /></g><circle r={130} fill="#eaf6fa" opacity={0.35} />{children}<circle r={136} fill="none" stroke={L} strokeWidth={34} /><circle r={136} fill="none" stroke="#f2c94c" strokeWidth={22} /><path d="M-86 -56 Q-60 -100 -10 -104" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.85} /></g>;
/** barra de texto pequena de versículo (carimbo de papel) */
export const Ref26: React.FC<{ x: number; y: number; txt: string; s?: number; rot?: number }> = ({ x, y, txt, s = 1, rot = 3 }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#tinta)"><rect x={-txt.length * 19 - 30} y={-46} width={txt.length * 38 + 60} height={92} fill="#fffaf0" stroke="#c8392b" strokeWidth={7} /><text y={24} fontFamily={FONTE.titulo} fontSize={70} fill="#c8392b" textAnchor="middle">{txt}</text></g>;
