// Ep. 21 — peças do GANCHO, parte 2 (ids SVG com prefixo "g21"). Estilo Mascote v2. TUDO DE DIA.
//   CeuJesus     H2: céu dourado de manhã, raios atrás de Jesus (à DIREITA, de pé numa nuvem) e, lá embaixo, a cidadezinha.
//   CartaHud     cartinha do rastreador (mesmo desenho das cartas do Hud21) — voa da Bíblia pro HUD.
//   Vinheta      quadrinho de papel com uma história (1 Jacó · 2 Balaão · 3 Pedro): o anjo atrás, a pessoa na frente sem ver.
//   Exclama      "!" vermelho que pipoca em cima da cabeça.
//   Formacao     céu claro cheio de anjos IMÓVEIS em fileiras (desenhados uma vez e repetidos com <use>).
import React from "react";
import { Easing } from "remotion";
import { L, FONTE, DESERTO, DESERTO_S, VINHA, VINHA_S, MURO, MURO_S, PEDRA_CELA, PEDRA_CELA_S, LUZ_ANJO, OURO_ANJO, CEU_MANHA, DOURADO } from "./comum";
import { Pessoa2, JESUS2, ANJO2, PEDRO2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Nuvem2, Casa2, Arvore2, Pedra2, Tufos } from "../../estilo/v2/cenario2";
import { Burro } from "../19-deus-fala-por-sonho/elenco_item3";
import type { Pt } from "./elenco_gancho";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const LONGE = "#8a6c58";

// ================================================================== H2 · CÉU DOURADO COM JESUS
export const CJ = {
  jesus: [712, 1176] as Pt,
  sJesus: 1.72,
  /** de onde os anjinhos saem (a luz atrás de Jesus) */
  saida: [612, 860] as Pt,
  chao: 1330,
};
/** Céu dourado de manhã, raios, nuvens, Jesus de pé numa nuvem à direita e a cidadezinha lá embaixo. `jp` = atuação de Jesus; `luz` 0..1. */
export const CeuJesus: React.FC<{ a: number; jp?: Partial<Pessoa2Props>; luz?: number; extra?: React.ReactNode; id?: string }> = ({ a, jp = {}, luz = 1, extra, id = "g21cj" }) => {
  const [jx, jy] = CJ.jesus;
  const gira = a * 2.5;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6cf6e" /><stop offset="0.45" stopColor="#fbe3a2" /><stop offset="0.75" stopColor="#fff2cf" /><stop offset="1" stopColor="#fff8e6" />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={CJ.chao + 320} fill={`url(#${id}c)`} />
      {/* raios atrás de Jesus */}
      <g transform={`translate(${jx - 20} ${jy - 520}) rotate(${f1(gira)})`} opacity={0.55 * luz}>
        {Array.from({ length: 14 }, (_, i) => {
          const g = (i / 14) * 360;
          return <path key={i} d="M0 0 L-60 -1300 L60 -1300 Z" fill="#fffaf0" opacity={i % 2 ? 0.5 : 0.85} transform={`rotate(${g})`} />;
        })}
      </g>
      <ellipse cx={jx - 30} cy={jy - 420} rx={420} ry={460} fill="#fff6d8" opacity={0.85 * luz} filter="url(#nev2)" />
      {/* nuvens do fundo */}
      <g filter="url(#t2)">
        <Nuvem2 x={170} y={420} s={1.1} op={0.95} />
        <Nuvem2 x={360} y={650} s={0.7} espelha op={0.9} />
        <Nuvem2 x={980} y={560} s={0.9} op={0.9} />
      </g>
      {/* lá embaixo: campo e cidadezinha (longe, lavada) */}
      <path d={`M-300 ${CJ.chao} C200 ${CJ.chao - 40} 700 ${CJ.chao - 30} 1380 ${CJ.chao - 10} L1380 2300 L-300 2300 Z`} fill="#b9d89a" stroke={LONGE} strokeWidth={2.6} />
      <path d={`M-300 ${CJ.chao + 120} C300 ${CJ.chao + 90} 800 ${CJ.chao + 110} 1380 ${CJ.chao + 80}`} stroke="#efdcae" strokeWidth={30} fill="none" />
      <g filter="url(#t2)">
        {[[-20, 1440, "#f7c6b6"], [90, 1452, "#f9e09a"], [200, 1446, "#c6d8f2"], [320, 1458, "#bfe3d2"], [440, 1444, "#f5c9a3"], [560, 1460, "#f7c6b6"], [680, 1448, "#cfe9c2"], [800, 1462, "#f9e09a"], [930, 1450, "#c6d8f2"]].map(([x, y, cor], i) => (
          <g key={i}>
            <path d={`M${(x as number) - 6} ${(y as number) - 52} L${(x as number) + 38} ${(y as number) - 80} L${(x as number) + 82} ${(y as number) - 52} Z`} fill="#e08a5f" stroke={LONGE} strokeWidth={2.4} strokeLinejoin="round" />
            <Casa2 x={x as number} y={y as number} w={76} h={54} cor={cor as string} porta={i % 2 === 0} longe />
          </g>
        ))}
        {[150, 500, 860].map((x, i) => <Arvore2 key={i} x={x} y={1470} s={0.32} seed={i + 4} cor="#8fbf6c" longe />)}
      </g>
      {/* banco de nuvens na frente da cidade */}
      <g filter="url(#t2)">
        <Nuvem2 x={-40} y={1250} s={2.2} />
        <Nuvem2 x={330} y={1290} s={1.6} espelha />
      </g>
      {/* a nuvem de Jesus */}
      <g filter="url(#t2)">
        <Nuvem2 x={jx + 20} y={jy + 10} s={2.5} />
        <Nuvem2 x={jx + 230} y={jy + 50} s={1.6} espelha />
      </g>
      {/* JESUS à direita */}
      <g transform={`translate(${jx} ${jy}) scale(${CJ.sJesus})`} filter="url(#t2)">
        <ellipse cx={0} cy={-200} rx={190} ry={240} fill="#fffaf0" opacity={0.5 * luz} filter="url(#bri2)" />
        <Pessoa2 id={`${id}j`} {...JESUS2} expr="sorri" {...jp} />
      </g>
      <g filter="url(#t2)"><Nuvem2 x={jx - 40} y={jy + 34} s={1.5} /></g>
      {extra}
    </g>
  );
};

// ================================================================== CARTINHA DO HUD (voa)
/** cartinha do rastreador (centro na origem, ≈ 112 × 112 + rótulo). Mesmo desenho do Hud21 (sem o estado de ativa). */
export const CartaHud: React.FC<{ n: number; rotulo?: string; brilho?: number }> = ({ n, rotulo, brilho = 0 }) => (
  <g>
    {brilho > 0.01 && <rect x={-74} y={-74} width={148} height={148} rx={28} fill={DOURADO} opacity={0.5 * brilho} filter="url(#bri2)" />}
    <rect x={-56} y={-56} width={112} height={112} rx={18} fill="#fbf6ea" stroke={L} strokeWidth={6} />
    <rect x={-46} y={-46} width={92} height={92} rx={12} fill="none" stroke="#d8c7a4" strokeWidth={4} />
    <path d="M-30 -22 q-14 -18 -6 -30 q10 8 18 22 q2 -16 14 -20 q4 14 -6 28 Z" transform="translate(30 0) scale(0.55)" fill="#e6d6b4" stroke={L} strokeWidth={4} opacity={0.9} />
    <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={L} stroke="#fffaf0" strokeWidth={4} paintOrder="stroke">{n}</text>
    {rotulo && <text x={0} y={100} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={28} fill="#ffffff" stroke={L} strokeWidth={8} paintOrder="stroke" letterSpacing={1}>{rotulo}</text>}
  </g>
);

// ================================================================== VINHETAS (H3)
export const VINHETA = { w: 700, h: 236 } as const;
/** "!" vermelho com risquinhos (centro na base do "!"); k = pop 0..1 */
export const Exclama: React.FC<{ k: number; s?: number }> = ({ k, s = 1 }) => {
  if (k <= 0.01) return null;
  const kk = Easing.out(Easing.back(2.6))(c01(k));
  return (
    <g transform={`scale(${f1(s * kk)})`}>
      <path d="M-34 -78 l-14 -10 M34 -78 l14 -10 M-40 -50 l-18 0 M40 -50 l18 0" stroke={L} strokeWidth={5} strokeLinecap="round" />
      <path d="M-11 -108 L11 -108 L7 -34 L-7 -34 Z" fill="#d6402e" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
      <circle cx={0} cy={-14} r={10} fill="#d6402e" stroke={L} strokeWidth={4.4} />
    </g>
  );
};

const JACO: Partial<Pessoa2Props> = { tunica: "#c98a4e", faixa: "#7a5230", manto: { tipo: "faixa", cor: "#6f8f5a", cor2: "#587548" }, cabeca: "touca", cabecaCor: "#efe0bd", cabecaCor2: "#9b6a3c", barba: "curta", cabelo: "#5a3923", cajado: true, pele: PELE.media };
const BALAAO: Partial<Pessoa2Props> = { tunica: "#5f86ad", faixa: "#e3b150", manto: { tipo: "capa", cor: "#9b4a3a", cor2: "#7e3a2e" }, cabeca: "turbante", cabecaCor: "#f3e6c8", cabecaCor2: "#b8432e", barba: "longa", barbaCor: "#ece6da", cabelo: "#d9d2c4", pele: PELE.media };

/**
 * Quadrinho de papel (centro na origem, 700 × 236) com uma história: i = 0 Jacó (deserto) · 1 Balaão (vinhas, na jumenta) · 2 Pedro (cela clara).
 * O anjo (ANJO2, dourado) fica atrás à esquerda; a pessoa anda pra direita sem ver. `olha` 0..1 = a pessoa vira pra trás; `alerta` 0..1 = "!".
 */
export const Vinheta: React.FC<{ i: number; a: number; olha?: number; alerta?: number; id: string }> = ({ i, a, olha = 0, alerta = 0, id }) => {
  const { w, h } = VINHETA;
  const chao = h / 2 - 30;
  const fundo = [["#f8e6bd", DESERTO, DESERTO_S], ["#e6f2f6", "#e9d7a8", VINHA], ["#efe4cf", PEDRA_CELA, PEDRA_CELA_S]][i];
  const vira = lerp(0.4, -0.7, olha);
  const ppl: Partial<Pessoa2Props> = { expr: olha > 0.5 ? "espanto" : "calmo", vira, incl: olha > 0.5 ? -6 : 3, piscar: Math.floor(a * 30 + i * 11) % 97 < 3 };
  const anda = olha < 0.2 ? Math.sin(a * 7 + i) * 2 : 0;
  const clip = `${id}cp`;
  return (
    <g>
      {/* sombra + papel */}
      <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} rx={14} fill={L} opacity={0.22} />
      <clipPath id={clip}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} /></clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fundo[0]} />
        {i === 0 && (
          <g>
            <circle cx={250} cy={-60} r={34} fill="#ffe08a" stroke={L} strokeWidth={3} />
            <path d={`M${-w / 2} ${chao - 30} C-150 ${chao - 60} 100 ${chao - 46} ${w / 2} ${chao - 70} L${w / 2} ${h} L${-w / 2} ${h} Z`} fill={fundo[2]} stroke={LONGE} strokeWidth={2.4} />
            <path d={`M${-w / 2} ${chao - 6} C-100 ${chao - 20} 120 ${chao - 4} ${w / 2} ${chao - 14} L${w / 2} ${h} L${-w / 2} ${h} Z`} fill={fundo[1]} stroke={L} strokeWidth={3} />
            <Tufos pts={[[-260, chao + 10, 0.7], [180, chao + 14, 0.8], [300, chao + 6, 0.6]]} />
          </g>
        )}
        {i === 1 && (
          <g>
            {/* muro de pedra e parreiras dos dois lados (Nm 22:24) */}
            <rect x={-w / 2} y={chao - 120} width={w} height={70} fill={MURO} stroke={L} strokeWidth={3} />
            {Array.from({ length: 10 }, (_, j) => <path key={j} d={`M${-w / 2 + j * 72} ${chao - 120} v70 M${-w / 2 + j * 72 + 36} ${chao - 85} v35`} stroke={MURO_S} strokeWidth={3} />)}
            <path d={`M${-w / 2} ${chao - 85} H${w / 2}`} stroke={MURO_S} strokeWidth={3} />
            {Array.from({ length: 9 }, (_, j) => <circle key={j} cx={-w / 2 + 40 + j * 80} cy={chao - 132} r={30} fill={j % 2 ? VINHA : VINHA_S} stroke={L} strokeWidth={3} />)}
            <rect x={-w / 2} y={chao - 50} width={w} height={h} fill={fundo[1]} />
            <path d={`M${-w / 2} ${chao - 50} H${w / 2}`} stroke={L} strokeWidth={3} />
          </g>
        )}
        {i === 2 && (
          <g>
            {Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, j) => (
              <rect key={`${r}-${j}`} x={-w / 2 + j * 96 + (r % 2) * 48 - 40} y={-h / 2 + r * 44} width={92} height={40} rx={6} fill={PEDRA_CELA} stroke={PEDRA_CELA_S} strokeWidth={3} />
            )))}
            {/* grade alta com luz do dia */}
            <rect x={150} y={-h / 2 + 20} width={110} height={70} rx={6} fill="#fff4cf" stroke={L} strokeWidth={3} />
            {[0, 1, 2].map((j) => <path key={j} d={`M${172 + j * 32} ${-h / 2 + 20} v70`} stroke={L} strokeWidth={5} />)}
            <path d={`M150 ${-h / 2 + 90} L60 ${chao} L360 ${chao} L260 ${-h / 2 + 90} Z`} fill="#fff4cf" opacity={0.45} />
            <rect x={-w / 2} y={chao - 4} width={w} height={h} fill={PEDRA_CELA_S} />
            <path d={`M${-w / 2} ${chao - 4} H${w / 2}`} stroke={L} strokeWidth={3} />
          </g>
        )}
        {/* o anjo atrás (dourado) */}
        <g transform={`translate(-200 ${chao + 4})`}>
          <ellipse cx={0} cy={-110} rx={120} ry={130} fill={OURO_ANJO} opacity={0.55} filter="url(#bri2)" />
          <g transform="scale(0.52)" filter="url(#t2)">
            <Pessoa2 id={`${id}an`} {...ANJO2} expr="sorri" maoE={[-70, -150]} maoD={[90, -190]} />
          </g>
        </g>
        {/* a pessoa (anda pra direita sem ver) */}
        {i === 0 && (
          <g transform={`translate(${f1(40 + anda)} ${chao + 4}) scale(0.55)`} filter="url(#t2)">
            <Pessoa2 id={`${id}p`} {...JACO} {...ppl} />
          </g>
        )}
        {i === 1 && (
          <g transform={`translate(${f1(70 + anda)} ${chao + 6}) scale(0.5)`} filter="url(#t2)">
            <Burro a={olha > 0.2 ? 0 : a} anda={olha > 0.2 ? 0 : 0.6}>
              <g transform="translate(-6 -118) scale(0.95)"><Pessoa2 id={`${id}p`} {...BALAAO} {...ppl} maoE={[-60, -150]} maoD={[70, -150]} /></g>
            </Burro>
          </g>
        )}
        {i === 2 && (
          <g transform={`translate(${f1(40 + anda)} ${chao + 4}) scale(0.55)`} filter="url(#t2)">
            <Pessoa2 id={`${id}p`} {...PEDRO2} {...ppl} />
            {/* pedaço de corrente no pulso */}
            <g transform="translate(-70 -124)" fill="none" stroke="#6f6a72" strokeWidth={6}>
              <ellipse cx={0} cy={10} rx={9} ry={13} /><ellipse cx={4} cy={30} rx={13} ry={9} />
            </g>
          </g>
        )}
        {/* "!" */}
        <g transform={`translate(${i === 1 ? 70 : 40} ${i === 1 ? -36 : -42})`}><Exclama k={alerta} s={0.8} /></g>
      </g>
      {/* moldura */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={L} strokeWidth={6} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={9} fill="none" stroke="#fffaf0" strokeWidth={3} opacity={0.8} />
      {/* número da história */}
      <g transform={`translate(${-w / 2 + 6} ${-h / 2 + 6}) rotate(-6)`}>
        <rect x={-34} y={-34} width={68} height={68} rx={12} fill="#fbf6ea" stroke={L} strokeWidth={5} />
        <text x={0} y={18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={L}>{i + 1}</text>
      </g>
    </g>
  );
};

// ================================================================== FORMAÇÃO DE ANJOS (H4)
/** fileiras: pés em y, escala, quantos, espaço, opacidade (de trás pra frente) */
export const FILEIRAS: { y: number; s: number; n: number; dx: number; op: number }[] = [
  { y: 430, s: 0.19, n: 9, dx: 104, op: 0.7 },
  { y: 560, s: 0.23, n: 8, dx: 122, op: 0.8 },
  { y: 705, s: 0.28, n: 7, dx: 142, op: 0.88 },
  { y: 866, s: 0.33, n: 6, dx: 168, op: 0.95 },
  { y: 1046, s: 0.39, n: 5, dx: 200, op: 1 },
];
/** Céu claro cheio de anjos IMÓVEIS em formação (dourados). Desenha um anjo uma vez (<defs>) e repete com <use>. */
export const Formacao: React.FC<{ id?: string; cx?: number; brilho?: number }> = ({ id = "g21fo", cx = 540, brilho = 1 }) => (
  <g>
    <defs>
      <g id={`${id}a`}>
        <ellipse cx={0} cy={-200} rx={150} ry={190} fill={OURO_ANJO} opacity={0.45} />
        <Pessoa2 id={`${id}p`} {...ANJO2} expr="calmo" maoE={[-30, -170]} maoD={[30, -170]} />
      </g>
    </defs>
    {FILEIRAS.map((f, r) => (
      <g key={r} opacity={f.op}>
        <ellipse cx={cx} cy={f.y - 70 * f.s * 3} rx={f.n * f.dx * 0.62} ry={170 * f.s * 3} fill={LUZ_ANJO} opacity={0.5 * brilho} filter="url(#nev2)" />
        <g filter="url(#t2)">
          {Array.from({ length: f.n }, (_, j) => {
            const x = cx + (j - (f.n - 1) / 2) * f.dx + (r % 2 ? f.dx * 0.1 : 0);
            return <use key={j} href={`#${id}a`} transform={`translate(${f1(x)} ${f.y}) scale(${f.s})`} />;
          })}
        </g>
      </g>
    ))}
  </g>
);

/** céu claro de manhã (H4): degradê + nuvens leves */
export const CeuManha: React.FC<{ horiz: number; id?: string }> = ({ horiz, id = "g21cm" }) => (
  <g>
    <defs>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fbe8b4" /><stop offset="0.5" stopColor={CEU_MANHA} /><stop offset="1" stopColor="#eef7f8" />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={horiz + 320} fill={`url(#${id}g)`} />
    <ellipse cx={540} cy={200} rx={700} ry={360} fill="#fff4cf" opacity={0.75} filter="url(#nev2)" />
  </g>
);
export { Pedra2 };
