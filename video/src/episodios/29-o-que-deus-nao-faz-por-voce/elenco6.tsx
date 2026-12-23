// Ep. 29 — peças da PARTE 6 (SUA PORTA): tarde dourada, casa por dentro, museu, Bia sentada, teia, folhas, toque na porta.
import React from "react";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Flores2, Morro2, Nuvem2, Tufos } from "../../estilo/v2/cenario2";
import { Ps } from "./comum";
import { BIA, J27, JESUS2, Lanterna29, Moldura29, PortaVelha } from "./kit29";

const L = MASC.linha, s_ = Math.sin;

/** fim de tarde DOURADO e claro (chão a partir de y≈850) */
export const Tarde: React.FC<{ id: string; a: number }> = ({ id, a }) => <>
  <defs><linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0e6" /><stop offset="0.45" stopColor="#ffe9b8" /><stop offset="1" stopColor="#ffd08a" /></linearGradient></defs>
  <rect x={-600} y={-400} width={3120} height={1800} fill={`url(#${id}ceu)`} />
  <circle cx={1700} cy={430} r={210} fill="#fff3c4" opacity={0.8} filter="url(#bri2)" /><circle cx={1700} cy={430} r={82} fill="#ffe29a" {...J27} />
  <Nuvem2 x={330 + 14 * s_(a * 0.4)} y={230} s={1.05} /><Nuvem2 x={1250 - 10 * s_(a * 0.3)} y={140} s={0.8} />
  <Morro2 id={`${id}m1`} longe d="M-600 760 Q200 570 800 700 T2520 660 L2520 1500 L-600 1500 Z" cor="#e3cd8c" />
  <Morro2 id={`${id}m2`} d="M-600 880 Q500 800 1100 860 T2520 850 L2520 1500 L-600 1500 Z" cor="#bfc97c" />
  <Tufos pts={[[120, 960], [520, 1040], [1640, 970], [1840, 1050]]} /><Flores2 pts={[[300, 1020], [1760, 930]]} />
</>;

/** casa simples por dentro, de dia (piso a partir de y≈990) */
export const Casa: React.FC<{ a: number; janela?: boolean }> = ({ a, janela = true }) => <>
  <rect x={-600} y={-400} width={3120} height={1800} fill="#f7dcae" />
  {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-200 + i * 190} -400 L${-200 + i * 190} 960`} stroke="#f2d29c" strokeWidth={60} />)}
  <rect x={-600} y={960} width={3120} height={500} fill="#c98f5a" /><path d="M-600 960 L2520 960 M-600 1040 L2520 1040 M300 960 L260 1040 M1000 960 L1000 1040 M1700 960 L1740 1040" stroke={L} strokeWidth={5} opacity={0.6} />
  {janela && <g filter="url(#t2)"><rect x={1570} y={250} width={270} height={290} fill="#bfe0e6" {...J27} strokeWidth={9} /><circle cx={1770} cy={320} r={36} fill="#ffe29a" {...J27} /><path d="M1575 500 Q1680 430 1835 490 L1835 535 L1575 535 Z" fill="#bfc97c" stroke={L} strokeWidth={4} /><path d="M1705 250 L1705 540 M1570 395 L1840 395" stroke={L} strokeWidth={8} /><path d="M1550 232 Q1610 380 1556 560 L1530 560 L1530 232 Z M1860 232 Q1800 380 1854 560 L1880 560 L1880 232 Z" fill="#e2705a" {...J27} /><path d="M1500 232 L1910 232" stroke={L} strokeWidth={12} strokeLinecap="round" /></g>}
  {janela && <path d="M1570 260 L1840 260 L1500 1060 L1000 1060 Z" fill="#fff6c8" opacity={0.34 + 0.05 * s_(a * 2)} filter="url(#bri2)" />}
</>;

/** maçaneta solta (origem = centro) */
export const Macaneta: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><rect x={-20} y={-44} width={40} height={88} rx={10} fill="#e0a53a" {...J27} /><circle r={25} fill="#f6c945" {...J27} strokeWidth={5} /><circle cx={-8} cy={-8} r={7} fill="#fff3c4" /></g>;

/** riscos de "toc" em volta do ponto onde a mão bate; `k` 0..1 */
export const Toc: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k < 0.12 ? null : <g transform={`translate(${x} ${y}) scale(${s * (0.8 + 0.4 * k)})`} opacity={Math.min(1, k * 1.6)} strokeLinecap="round" fill="none">{[-150, -115, -80, 80, 115, 150].map((g) => { const r = (g * Math.PI) / 180, c = Math.cos(r), n = Math.sin(r); return <g key={g}><path d={`M${48 * c} ${48 * n} L${100 * c} ${100 * n}`} stroke={L} strokeWidth={17} /><path d={`M${48 * c} ${48 * n} L${100 * c} ${100 * n}`} stroke="#fffaf0" strokeWidth={8} /></g>; })}</g>;

const Folhinha: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = "#d99a3c" }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0 C-12 -8 -12 -22 0 -28 C12 -22 12 -8 0 0 Z" fill={c} stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M0 4 L0 -18" stroke={L} strokeWidth={2} /></g>;

/** Jesus esperando do lado de fora: mão esquerda bate (k 0..1 encosta), direita segura a lanterna. `folhas` = muito tempo esperando */
export const JesusPorta: React.FC<{ id: string; a: number; x: number; y: number; s: number; toca?: number; recuo?: number; folhas?: boolean; expr?: "calmo" | "sorri" | "fala"; boca?: number; lanterna?: boolean; incl?: number; alto?: number }> = ({ id, a, x, y, s, toca = 0, recuo = 0, folhas, expr = "calmo", boca, lanterna = true, incl = -2, alto = 0 }) =>
  <Ps id={id} a={a} k={0} x={x} y={y} s={s} {...JESUS2} expr={expr} boca={boca} vira={-0.45} olho={[-6, 0]} incl={incl}
    maoE={[-108 - 30 * toca + 34 * recuo, -214 + 22 * recuo]} maoD={[94, -168 - alto + 3 * s_(a * 2)]} objD={lanterna ? <g transform="translate(8 4)"><Lanterna29 a={a} s={0.62} /></g> : undefined}
    frente={folhas ? <g><Folhinha x={-52} y={-228} r={-50} /><Folhinha x={-34} y={-238} r={20} c="#a9b85c" /><Folhinha x={46} y={-232} r={55} /><Folhinha x={58} y={-214} r={100} c="#c9702f" /><Folhinha x={12} y={-372} r={30} c="#a9b85c" />{[0, 1].map((i) => { const t = (a * 0.45 + i * 0.5) % 1; return <g key={i} opacity={1 - t * 0.5}><Folhinha x={(i ? 80 : -90) + 24 * s_(t * 7)} y={-420 + 320 * t} r={200 * t} /></g>; })}</g> : undefined} />;

/** parede do museu com o quadro famoso; coordenadas do quadro: centro (1060, 560), escala 1.1 */
export const Museu: React.FC<{ a: number; bate?: number; id: string; alvo?: number }> = ({ a, bate = 0, id, alvo = 0 }) => <>
  <rect x={-900} y={-700} width={3720} height={2600} fill="#dfe8cf" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-800 + i * 210} -700 L${-800 + i * 210} 940`} stroke="#d2dec0" strokeWidth={70} />)}<rect x={-900} y={960} width={3720} height={900} fill="#c98f5a" /><path d="M-900 960 L2820 960 M-900 925 L2820 925" stroke={L} strokeWidth={6} />
  <path d="M960 -300 L520 980 L1600 980 L1160 -300 Z" fill="#fff6c8" opacity={0.55} filter="url(#bri2)" />
  <g transform="translate(1060 560)" filter="url(#t2)"><Moldura29 id={`${id}m`} s={1.1}><rect x={-400} y={-280} width={800} height={560} fill="#ffe6b0" /><circle cx={330} cy={-190} r={46} fill="#fff3c4" {...J27} /><path d="M-400 120 Q0 60 400 130 L400 300 L-400 300 Z" fill="#bfc97c" {...J27} /><g transform="translate(-120 262) scale(0.66)"><PortaVelha a={a} alvo={alvo} /></g>
    <Ps id={`${id}j`} a={a} k={0} x={200} y={360} s={1.5} {...JESUS2} esp vira={0.6} olho={[8, 0]} maoD={[96 + 14 * bate, -206]} maoE={[-86, -160]} objE={<g transform="translate(-6 2)"><Lanterna29 a={a} s={0.6} /></g>} /></Moldura29></g>
</>;
/** transforma o museu para o ponto (fx, fy) da parede cair em (sx, sy) com zoom S */
export const zoom = (S: number, fx: number, fy: number, sx = 960, sy = 540) => `translate(${sx - S * fx} ${sy - S * fy}) scale(${S})`;

/** teia de aranha (origem = canto de cima à direita) */
export const Teia: React.FC<{ s?: number; a: number }> = ({ s = 1, a }) => <g transform={`scale(${s})`} fill="none" stroke="#fffdf6" strokeWidth={4} strokeLinecap="round">{[0, 22, 45, 68, 90].map((g) => { const r = (g * Math.PI) / 180; return <path key={g} d={`M0 0 L${-230 * Math.cos(r)} ${230 * Math.sin(r)}`} />; })}{[70, 130, 195].map((d) => <path key={d} d={[0, 22, 45, 68, 90].map((g, i) => { const r = (g * Math.PI) / 180, m = ((g - 11) * Math.PI) / 180, x = -d * Math.cos(r), y = d * Math.sin(r); return i ? `Q${-d * 0.82 * Math.cos(m)} ${d * 0.82 * Math.sin(m)} ${x} ${y}` : `M${x} ${y}`; }).join(" ")} />)}<g transform={`translate(-110 ${170 + 14 * s_(a * 2)})`}><path d="M0 -80 L0 0" strokeWidth={3} /><g stroke={L} strokeWidth={3.4}>{[-1, 1].map((l) => <path key={l} d={`M0 6 q${l * 18} -12 ${l * 24} 4 M0 12 q${l * 18} -2 ${l * 22} 14`} />)}<circle cy={10} r={11} fill={L} /></g></g></g>;

/** mato crescido no pé da porta */
export const Mato: React.FC<{ x: number; y: number; a: number; s?: number }> = ({ x, y, a, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-70, -38, -8, 24, 56].map((d, i) => <path key={d} d={`M${d} 0 q${-8 + 5 * s_(a * 2 + i)} -62 ${-26 + 14 * i + 7 * s_(a * 2 + i)} -${96 + (i % 3) * 30}`} stroke={i % 2 ? "#7ba35a" : "#94bb6c"} strokeWidth={15} strokeLinecap="round" fill="none" />)}</g>;

const Manga: React.FC<{ d: string }> = ({ d }) => <><path d={d} stroke={L} strokeWidth={33} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={BIA.tunica} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
const Mao: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={14} fill={PELE.media} stroke={L} strokeWidth={4} />;
/** BIA sentada no chão abraçando os joelhos: (x, y) = chão. `mao` 0..1 = a mão direita sai do joelho e vai até `alvo` (coordenadas da pessoa; o chão fica em y=-80) */
export const BiaSentada: React.FC<{ id: string; a: number; x: number; y: number; s: number; expr: "triste" | "chora" | "calmo" | "sorri" | "espanto"; incl?: number; olho?: [number, number]; lagrima?: number; mao?: number; alvo?: [number, number] }> = ({ id, a, x, y, s, expr, incl = 0, olho = [0, 0], lagrima = 0, mao = 0, alvo = [140, -290] }) => {
  const hx = -8 + (alvo[0] + 8) * mao, hy = -132 + (alvo[1] + 132) * mao - 30 * s_(Math.PI * mao);
  return <g>
    <ellipse cx={x} cy={y + 6} rx={130 * s} ry={15 * s} fill={L} opacity={0.14} />
    <clipPath id={`${id}cp`}><rect x={x - 400 * s} y={y - 700 * s} width={800 * s} height={700 * s - 30 * s} /></clipPath>
    <g clipPath={`url(#${id}cp)`}><Ps id={id} a={a} k={3} x={x} y={y + 80 * s} s={s} {...BIA} expr={expr} incl={incl} olho={olho} vira={olho[0] / 26} lagrima={lagrima} maoE={[-30, -130]} maoD={[30, -130]}
      frente={<g transform={`rotate(${incl} 0 -246)`}>{[-1, 1].map((l) => <path key={l} d={`M${l * 57} -300 Q${l * 66} -250 ${l * 52} -206`} stroke="#7a4526" strokeWidth={3.6} strokeLinecap="round" fill="none" />)}<path d="M-49 -320 Q0 -352 49 -320" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" /><path d="M-49 -320 Q0 -352 49 -320" fill="none" stroke="#f2c063" strokeWidth={9} strokeLinecap="round" /></g>} /></g>
    <g transform={`translate(${x} ${y + 80 * s}) scale(${s})`}>
      {[-1, 1].map((l) => <g key={l}><path d={`M${l * 4} -88 L${l * 8} -150 Q${l * 26} -188 ${l * 56} -166 Q${l * 80} -140 ${l * 70} -88 Z`} fill="#4f6f95" {...J27} /><path d={`M${l * 24} -164 q${l * 18} -6 ${l * 30} 8`} stroke="#fffaf0" strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round" /><path d={`M${l * 10} -72 Q${l * 8} -100 ${l * 44} -98 Q${l * 90} -94 ${l * 86} -72 Z`} fill="#fffaf0" {...J27} /></g>)}
      <Manga d="M-48 -214 Q-100 -150 -62 -136 Q-30 -126 4 -132" /><Mao x={14} y={-132} />
      <Manga d={`M48 -214 Q${100 + 4 * mao} ${-150 - 50 * mao} ${hx + (60 - 40 * mao)} ${hy + 4 + 16 * mao} L${hx + 12} ${hy}`} /><Mao x={hx} y={hy} />
    </g>
  </g>;
};
