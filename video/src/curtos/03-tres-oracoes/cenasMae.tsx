// Curto 03 — cenas da mãe e do filho (gancho, item 1, final).
// Quarto visto de lado: cama de solteiro na horizontal (cabeceira à esquerda), o filho deitado de lado com a cabeça
// no travesseiro e a coberta por cima; a mãe ajoelhada do outro lado da cama (a cama esconde as pernas), mão no
// cabelo dele. A ovelha ("você") assiste sentada no pé da cama. Tudo nivelado: chão, cama e janela na horizontal.
// Luz: a noite fica no cenário; mãe e filho guardam a cor (só um leve frio) e recebem a luz quente do abajur.
import { React, Easing, COR, FONTE, Etiqueta, Ov, Brilhos, ir, q, PopIn, pk, Coracao, Quadro, M, T, VERM, VERDE, MAE, FILHO, Cabec, L } from "./comum";
import type { Plano, Pt } from "./comum";
import { acao, amassa, arco, balanco } from "../../estilo/dinamica";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Forma, Somb, manga } from "../../estilo/v2/base";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";

// ------------------------------------------------------------------ cor
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const hex = (v: number[]) => "#" + v.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");
/** mistura de duas cores */
const mix = (c1: string, c2: string, t: number) => { const a = rgb(c1), b = rgb(c2); return hex(a.map((v, i) => v + (b[i] - v) * t)); };
/** multiplica a cor por um tom (noite) com força k */
const tinge = (c: string, k: number, tom = "#4a4f8c") => { const a = rgb(c), b = rgb(tom); return hex(a.map((v, i) => v * (1 - k + (k * b[i]) / 255))); };
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
/** pulso de destaque (sobe rápido, assenta com uma oscilação) */
const pulso = (a: number, t: number, amp = 0.16) => {
  if (a < t) return 1;
  const p = a - t;
  return p < 0.1 ? 1 + amp * Easing.out(Easing.quad)(p / 0.1) : 1 + amp * Math.exp(-6 * (p - 0.1)) * Math.cos((p - 0.1) * 9);
};

// ------------------------------------------------------------------ luz (gradientes radiais, somam por "screen")
const Defs: React.FC = () => (
  <defs>
    {([["mcQ", "#ffcf7a"], ["mcF", "#bcd2ff"], ["mcO", "#fff0b8"], ["mcB", "#ffffff"]] as const).map(([id, c]) => (
      <radialGradient key={id} id={id}>
        <stop offset="0" stopColor={c} stopOpacity={1} />
        <stop offset="0.45" stopColor={c} stopOpacity={0.45} />
        <stop offset="1" stopColor={c} stopOpacity={0} />
      </radialGradient>
    ))}
    <linearGradient id="mcRaio" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff3c4" stopOpacity={0.9} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="mcVinheta" cx="0.5" cy="0.55" r="0.75">
      <stop offset="0.55" stopColor="#1b1838" stopOpacity={0} />
      <stop offset="1" stopColor="#1b1838" stopOpacity={0.85} />
    </radialGradient>
  </defs>
);
const Luz: React.FC<{ x: number; y: number; r: number; g?: "mcQ" | "mcF" | "mcO" | "mcB"; op?: number; ry?: number }> = ({ x, y, r, g = "mcQ", op = 0.5, ry }) =>
  op > 0.004 ? <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${g})`} opacity={op} style={{ mixBlendMode: "screen" }} /> : null;

// ------------------------------------------------------------------ peças de gente
type Cores = { tunica: string; faixa: string; pele: string; cabelo: string };
const tom = (p: Cores, k: number): Cores => ({ tunica: tinge(p.tunica, k, "#8b8cc4"), faixa: tinge(p.faixa, k, "#8b8cc4"), pele: tinge(p.pele, k * 0.7, "#b0a0c8"), cabelo: tinge(p.cabelo, k * 0.5, "#8b8cc4") });
const CMAE: Cores = { tunica: MAE.tunica, faixa: MAE.faixa, pele: MAE.pele, cabelo: MAE.cabelo };
const CFILHO: Cores = { tunica: FILHO.tunica as string, faixa: FILHO.faixa as string, pele: FILHO.pele as string, cabelo: FILHO.cabelo as string };

/** braço de Pessoa2 (mesma geometria do original) — para redesenhar o braço por cima de outro personagem */
const BracoP: React.FC<{ l: number; mao: Pt; tunica: string; pele: string; larg?: number; semMao?: boolean; w?: [number, number] }> = ({ l, mao, tunica, pele, larg = 1, semMao, w = [15, 19] }) => {
  const omb: Pt = [l * 46 * larg, -222];
  const m = manga(omb, mao, mao[1] < omb[1] - 10 ? 0.16 : 0.1, l, w[0], w[1]);
  return (
    <g>
      {!semMao && (
        <g transform={`translate(${mao[0]} ${mao[1]}) rotate(${m.ang})`}>
          <circle cx={9} cy={0} r={13} fill={pele} stroke={L} strokeWidth={4} />
          <path d={`M6 ${l * -11} q6 ${l * -8} 11 ${l * -1}`} fill={pele} stroke={L} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      <Forma d={m.d} fill={tunica} linha={L} sw={4} peso={0} pig={false} />
    </g>
  );
};
/** só a mão (para pousar por cima de outro personagem) */
const MaoP: React.FC<{ p: Pt; ang: number; pele: string; l?: number }> = ({ p, ang, pele, l = 1 }) => (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(${ang})`}>
    <circle cx={9} cy={0} r={13} fill={pele} stroke={L} strokeWidth={4} />
    <path d={`M6 ${l * -11} q6 ${l * -8} 11 ${l * -1}`} fill={pele} stroke={L} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ quarto
// geometria (coordenadas da cena 1080x1920)
const CHAO = 1336; // pé da parede
const PISO = 1404; // onde os pés da cama tocam o chão
const TOPO_COLCHAO = 1208;
const CAB = { x0: 262, x1: 312, topo: 986 }; // cabeceira
const PE = { x0: 780, x1: 818, topo: 1110 }; // pé da cama
const JAN = { x: 722, y: 905, w: 240, h: 290 }; // janela (centro)
const CRIADO = { x0: 110, x1: 250, topo: 1224 };
const LAMP = { x: 170, y: 1120 };
// mãe e filho
const MAE_X = 522, MAE_Y = 1368, MAE_S = 1.42;
const CAB_F: Pt = [424, 1138]; // centro da cabeça do filho
const FILHO_S = 1.06, FILHO_ANG = -74;
/** o quarto é desenhado em coordenadas de projeto e ampliado K vezes (pivô no chão, sob a cama) */
const K = 1.18;
const ZOOM = `translate(540 1445) scale(${K}) translate(-520 -1404)`;
/** ponto do projeto → ponto na tela da cena */
export const naCena = (p: Pt): Pt => [540 + K * (p[0] - 520), 1445 + K * (p[1] - 1404)];

/** céu da janela: dia 0 (noite) … 1 (dia); aurora pinta o horizonte; `fase` (ciclo) move sol/lua */
const Janela: React.FC<{ a: number; dia: number; aurora: number; sol: number; flor: number; noite: number; fase?: number; brilho?: number }> = ({ a, dia, aurora, sol, flor, noite, fase, brilho = 0 }) => {
  const { x, y, w, h } = JAN;
  const x0 = x - w / 2, y0 = y - h / 2;
  const topo = mix(mix("#1a1d4a", "#8fcbeb", dia), "#4d4f94", aurora * (1 - dia));
  const baixo = mix(mix("#3a4182", "#e4f2f6", dia), "#f6aa6c", aurora * (1 - dia));
  const madeira = tinge("#b98557", noite * 0.7);
  const cortina = tinge("#de9b8f", noite * 0.7), cortinaS = tinge("#c47f74", noite * 0.7);
  // lua e sol: posição fixa, ou correndo no ciclo (passagem dos anos)
  const ciclo = fase !== undefined;
  const ph = ciclo ? ((fase % 1) + 1) % 1 : 0;
  const luaX = ciclo ? x0 - 40 + (w + 80) * ((ph + 0.5) % 1) : x + 58, luaY = ciclo ? y - 40 - 70 * Math.sin(Math.PI * ((ph + 0.5) % 1)) : y - 78;
  const solX = ciclo ? x0 - 40 + (w + 80) * ph : x - 46, solY = ciclo ? y + 10 - 110 * Math.sin(Math.PI * ph) : y + 170 - 190 * sol;
  return (
    <g>
      <defs>
        <linearGradient id="mcCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={topo} /><stop offset="1" stopColor={baixo} /></linearGradient>
        <clipPath id="mcVidro"><rect x={x0} y={y0} width={w} height={h} rx={10} /></clipPath>
      </defs>
      {/* luz da janela na parede em volta */}
      <Luz x={x} y={y} r={260} g={dia > 0.5 || aurora > 0.3 ? "mcO" : "mcF"} op={0.18 + 0.3 * Math.max(dia, aurora) + 0.4 * brilho} />
      <rect x={x0 - 18} y={y0 - 18} width={w + 36} height={h + 36} rx={16} fill={madeira} stroke={L} strokeWidth={5} />
      <g clipPath="url(#mcVidro)">
        <rect x={x0} y={y0} width={w} height={h} fill="url(#mcCeu)" />
        {/* estrelas */}
        {(1 - dia) * (1 - aurora) > 0.02 && [[-80, -110, 3], [-30, -40, 2.4], [70, 10, 2.6], [-90, 40, 2.2], [20, -120, 2], [90, 90, 2.4], [-40, 100, 2], [100, -20, 1.8]].map(([dx, dy, r], i) => (
          <circle key={i} cx={x + dx} cy={y + dy} r={r * (0.7 + 0.3 * Math.sin(a * 3 + i * 2.1))} fill="#fff7d8" opacity={(1 - dia) * (1 - aurora) * (0.6 + 0.4 * Math.sin(a * 2.3 + i))} />
        ))}
        {/* lua */}
        {dia < 0.6 && <g opacity={c01(1 - dia * 1.7)}>
          <Luz x={luaX} y={luaY} r={90} g="mcF" op={0.6} />
          <circle cx={luaX} cy={luaY} r={30} fill="#f3ecd0" stroke={L} strokeWidth={3.5} />
          <circle cx={luaX - 9} cy={luaY - 6} r={6} fill="#e2d8b4" /><circle cx={luaX + 10} cy={luaY + 9} r={4} fill="#e2d8b4" />
        </g>}
        {/* sol */}
        {(dia > 0.05 || aurora > 0.05 || sol > 0) && <g>
          <Luz x={solX} y={solY} r={150} g="mcO" op={0.8 * Math.max(dia, aurora)} />
          <circle cx={solX} cy={solY} r={40} fill="#ffd66b" stroke={L} strokeWidth={3.5} opacity={c01(Math.max(dia, aurora) * 1.5)} />
        </g>}
        {/* morros lá fora */}
        <path d={`M${x0} ${y + 112} C${x - 70} ${y + 80} ${x - 20} ${y + 96} ${x + 30} ${y + 110} C${x + 70} ${y + 90} ${x + 110} ${y + 92} ${x0 + w} ${y + 104} L${x0 + w} ${y0 + h} L${x0} ${y0 + h} Z`}
          fill={mix(mix("#26285a", "#9cc58a", dia), "#6a4d74", aurora * (1 - dia))} />
        {/* reflexo no vidro */}
        <path d={`M${x0 + 30} ${y0 + h} L${x0 + 110} ${y0} L${x0 + 140} ${y0} L${x0 + 60} ${y0 + h} Z`} fill="#fff" opacity={0.08} />
      </g>
      <path d={`M${x} ${y0} L${x} ${y0 + h} M${x0} ${y} L${x0 + w} ${y}`} stroke={madeira} strokeWidth={14} />
      <path d={`M${x} ${y0} L${x} ${y0 + h} M${x0} ${y} L${x0 + w} ${y}`} stroke={L} strokeWidth={3} opacity={0.5} />
      <rect x={x0} y={y0} width={w} height={h} rx={10} fill="none" stroke={L} strokeWidth={4} />
      {/* parapeito + vaso com botão (abre em `flor`) */}
      <rect x={x0 - 34} y={y0 + h + 12} width={w + 68} height={22} rx={6} fill={madeira} stroke={L} strokeWidth={4.5} />
      <g transform={`translate(${x + 86} ${y0 + h + 12})`} stroke={L} strokeWidth={3.5} strokeLinejoin="round">
        <path d={`M0 0 C${-2} ${-30 - 10 * flor} ${4} ${-52 - 16 * flor} ${2} ${-64 - 22 * flor}`} fill="none" stroke={tinge("#5f8a4e", noite * 0.6)} strokeWidth={5} strokeLinecap="round" />
        <path d={`M1 -26 C-14 -34 -24 -30 -26 -22 C-16 -16 -6 -18 1 -26 Z`} fill={tinge("#7fae64", noite * 0.6)} />
        <path d={`M2 -40 C16 -48 26 -44 28 -36 C18 -30 8 -32 2 -40 Z`} fill={tinge("#7fae64", noite * 0.6)} />
        <g transform={`translate(2 ${-66 - 22 * flor})`}>
          {flor > 0.05 && [0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={0} cy={-12 * flor} rx={8 * flor} ry={13 * flor} fill={tinge("#f2b7a6", noite * 0.5)} transform={`rotate(${i * 72})`} />
          ))}
          {flor > 0.05 ? <circle r={7 * flor + 3} fill="#f3c24a" /> : <ellipse rx={7} ry={10} fill={tinge("#e99a8a", noite * 0.6)} />}
        </g>
        <path d="M-24 -2 L24 -2 L19 34 L-19 34 Z" fill={tinge("#c9774f", noite * 0.6)} />
        <path d="M-28 -8 L28 -8 L28 4 L-28 4 Z" fill={tinge("#b06640", noite * 0.6)} />
      </g>
      {/* varão + cortinas presas */}
      <path d={`M${x0 - 70} ${y0 - 36} L${x0 + w + 70} ${y0 - 36}`} stroke={L} strokeWidth={13} strokeLinecap="round" />
      <path d={`M${x0 - 70} ${y0 - 36} L${x0 + w + 70} ${y0 - 36}`} stroke={madeira} strokeWidth={6} strokeLinecap="round" />
      {[-1, 1].map((l) => {
        const bx = l < 0 ? x0 - 18 : x0 + w + 18, s = l < 0 ? 1 : -1, sw = Math.sin(a * 1.1 + l) * 3;
        return (
          <g key={l} transform={`translate(${bx} ${y0 - 36}) scale(${s} 1)`} stroke={L} strokeWidth={4} strokeLinejoin="round">
            <path d={`M-52 0 L36 0 C34 60 ${24 + sw} 120 14 160 C${30 + sw} 210 ${34 + sw} 290 ${44 + sw} 360 L-58 360 C-60 250 -56 120 -52 0 Z`} fill={cortina} />
            <path d={`M-30 20 C-32 120 -34 240 -36 350 M-8 20 C-8 80 -6 130 0 160`} fill="none" stroke={cortinaS} strokeWidth={4} />
            <path d={`M-58 150 C-30 170 0 170 22 152 L26 172 C0 192 -30 190 -58 172 Z`} fill={tinge("#b47543", noite * 0.6)} />
          </g>
        );
      })}
    </g>
  );
};

/** quarto (fundo) — parede, chão, tapete, criado-mudo com abajur, quadrinho, janela */
const Quarto: React.FC<{ a: number; noite: number; dia: number; aurora?: number; sol?: number; flor?: number; fase?: number; brilho?: number }> = ({ a, noite, dia, aurora = 0, sol = 0, flor = 0, fase, brilho = 0 }) => {
  const parede = mix("#f2e1bd", "#5f5e95", noite), listra = mix("#f8ecd2", "#6a69a2", noite);
  const piso = mix("#c99f77", "#5a4447", noite), pisoL = mix("#b48a63", "#4c393f", noite);
  const madeira = tinge("#b98557", noite * 0.65), madeiraE = tinge("#8a5631", noite * 0.65);
  const tapete = tinge("#c86f5a", noite * 0.55), tapeteB = tinge("#f0c768", noite * 0.55);
  const cx = (CRIADO.x0 + CRIADO.x1) / 2;
  return (
    <g>
      <rect x={-600} y={-700} width={2300} height={CHAO + 700} fill={parede} />
      {Array.from({ length: 20 }, (_, i) => -580 + i * 120).map((x) => <rect key={x} x={x} y={-700} width={44} height={CHAO + 700} fill={listra} opacity={0.55} />)}
      {/* estrelinhas pintadas na parede */}
      {[[150, 760], [390, 700], [560, 800], [930, 1170], [1000, 780], [470, 620], [60, 1000], [80, 640], [900, 640]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + (i % 3) * 0.2})`} d="M0 -12 L3.5 -3.5 L12 0 L3.5 3.5 L0 12 L-3.5 3.5 L-12 0 L-3.5 -3.5 Z" fill={mix("#f6d98a", "#8f8cc0", noite * 0.85)} opacity={0.75} />
      ))}
      {/* chão */}
      <rect x={-600} y={CHAO} width={2300} height={1400} fill={piso} />
      {[1372, 1420, 1484, 1566, 1670, 1800, 1960].map((y, i) => <path key={y} d={`M-600 ${y} L1700 ${y}`} stroke={pisoL} strokeWidth={4 + i * 0.6} />)}
      {[[150, 1336, 1372], [620, 1336, 1372], [380, 1372, 1420], [900, 1372, 1420], [120, 1420, 1484], [700, 1420, 1484], [430, 1484, 1566], [980, 1484, 1566], [240, 1566, 1670], [820, 1566, 1670], [-40, 1566, 1670], [520, 1670, 1800]].map(([x, y0, y1], i) => (
        <path key={i} d={`M${x} ${y0} L${x} ${y1}`} stroke={pisoL} strokeWidth={4} />
      ))}
      <rect x={-600} y={CHAO - 22} width={2300} height={26} fill={madeiraE} stroke={L} strokeWidth={4} />
      {/* tapete redondo */}
      <ellipse cx={540} cy={1462} rx={340} ry={40} fill={tapete} stroke={L} strokeWidth={4.5} />
      <ellipse cx={540} cy={1462} rx={300} ry={28} fill="none" stroke={tapeteB} strokeWidth={6} strokeDasharray="2 16" strokeLinecap="round" />
      {/* chinelinhos no tapete */}
      <g transform="translate(560 1452)" stroke={L} strokeWidth={3.6} strokeLinejoin="round">
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${i * 54} ${i * 6}) rotate(${-6 + i * 10})`}>
            <path d="M-22 4 C-24 -8 20 -10 24 0 C26 10 -20 14 -22 4 Z" fill={tinge("#8fb0d6", noite * 0.55)} />
            <path d="M2 -6 C10 -10 22 -6 22 2" fill="none" stroke={tinge("#f6edd8", noite * 0.55)} strokeWidth={5} />
          </g>
        ))}
      </g>
      {/* quadrinho com coração */}
      <g transform={`translate(${cx + 4} 900) rotate(-3)`} stroke={L} strokeWidth={4} strokeLinejoin="round">
        <rect x={-44} y={-52} width={88} height={104} rx={6} fill={madeira} />
        <rect x={-32} y={-40} width={64} height={80} rx={3} fill={tinge("#fbf2de", noite * 0.6)} />
        <path d="M0 20 C-22 4 -20 -16 -8 -16 C-3 -16 0 -12 0 -9 C0 -12 3 -16 8 -16 C20 -16 22 4 0 20 Z" fill={tinge("#d8604a", noite * 0.5)} strokeWidth={3} />
      </g>
      <Janela a={a} dia={dia} aurora={aurora} sol={sol} flor={flor} noite={noite} fase={fase} brilho={brilho} />
      {/* criado-mudo + abajur */}
      <ellipse cx={cx} cy={PISO + 2} rx={86} ry={9} fill={L} opacity={0.2} />
      <g stroke={L} strokeWidth={4.5} strokeLinejoin="round">
        <rect x={CRIADO.x0 + 10} y={CRIADO.topo + 14} width={14} height={PISO - CRIADO.topo - 14} fill={madeiraE} />
        <rect x={CRIADO.x1 - 24} y={CRIADO.topo + 14} width={14} height={PISO - CRIADO.topo - 14} fill={madeiraE} />
        <rect x={CRIADO.x0 + 4} y={CRIADO.topo + 14} width={CRIADO.x1 - CRIADO.x0 - 8} height={96} rx={6} fill={madeira} />
        <path d={`M${CRIADO.x0 + 16} ${CRIADO.topo + 62} L${CRIADO.x1 - 16} ${CRIADO.topo + 62}`} strokeWidth={3} opacity={0.6} />
        <circle cx={cx} cy={CRIADO.topo + 40} r={6} fill={madeiraE} strokeWidth={3} />
        <circle cx={cx} cy={CRIADO.topo + 86} r={6} fill={madeiraE} strokeWidth={3} />
        <rect x={CRIADO.x0} y={CRIADO.topo} width={CRIADO.x1 - CRIADO.x0} height={18} rx={6} fill={madeira} />
        {/* livrinho */}
        <rect x={CRIADO.x1 - 54} y={CRIADO.topo - 16} width={44} height={16} rx={3} fill={tinge("#6f9a7a", noite * 0.6)} />
        {/* abajur */}
        <ellipse cx={LAMP.x} cy={CRIADO.topo - 4} rx={30} ry={8} fill={tinge("#d8b38a", noite * 0.5)} />
        <path d={`M${LAMP.x - 5} ${CRIADO.topo - 8} L${LAMP.x - 5} ${LAMP.y + 30} L${LAMP.x + 5} ${LAMP.y + 30} L${LAMP.x + 5} ${CRIADO.topo - 8} Z`} fill={tinge("#d8b38a", noite * 0.5)} />
        <path d={`M${LAMP.x - 44} ${LAMP.y + 36} L${LAMP.x + 44} ${LAMP.y + 36} L${LAMP.x + 28} ${LAMP.y - 30} L${LAMP.x - 28} ${LAMP.y - 30} Z`} fill={mix("#f3dcae", "#ffdc94", noite)} />
        <path d={`M${LAMP.x - 20} ${LAMP.y - 20} L${LAMP.x - 28} ${LAMP.y + 28}`} stroke="#fff6d8" strokeWidth={5} opacity={0.6 * noite} />
      </g>
    </g>
  );
};

/** cama (parte de trás: vão, colchão, cabeceira) */
const CamaTras: React.FC<{ noite: number }> = ({ noite }) => {
  const madeira = tinge("#b98557", noite * 0.5), madeiraE = tinge("#8a5631", noite * 0.5);
  return (
    <g stroke={L} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={(CAB.x0 + PE.x1) / 2} cy={PISO + 4} rx={(PE.x1 - CAB.x0) / 2 + 30} ry={14} fill={L} opacity={0.2} stroke="none" />
      <rect x={CAB.x1} y={1300} width={PE.x0 - CAB.x1} height={PISO - 1300} fill={tinge("#3a2c3c", noite * 0.3)} stroke="none" opacity={0.75} />
      <rect x={CAB.x1 - 6} y={TOPO_COLCHAO - 4} width={PE.x0 - CAB.x1 + 12} height={66} rx={24} fill={tinge("#f4ead6", noite * 0.35)} />
      <path d={`M${CAB.x0} ${PISO} L${CAB.x0} ${CAB.topo + 30} Q${CAB.x0} ${CAB.topo} ${(CAB.x0 + CAB.x1) / 2} ${CAB.topo} Q${CAB.x1} ${CAB.topo} ${CAB.x1} ${CAB.topo + 30} L${CAB.x1} ${PISO} Z`} fill={madeira} />
      <path d={`M${CAB.x0 + 16} ${CAB.topo + 50} L${CAB.x0 + 16} 1240 M${CAB.x1 - 16} ${CAB.topo + 50} L${CAB.x1 - 16} 1240`} stroke={madeiraE} strokeWidth={4} opacity={0.7} />
      <circle cx={(CAB.x0 + CAB.x1) / 2} cy={CAB.topo - 10} r={13} fill={madeira} />
    </g>
  );
};
/** travesseiro deitado (cabeça do filho em cima) ou em pé (encostado na cabeceira) */
const Travesseiro: React.FC<{ noite: number; emPe?: boolean }> = ({ noite, emPe }) => (
  <g stroke={L} strokeWidth={4.5} strokeLinejoin="round" transform={emPe ? `translate(${CAB.x1 + 40} 1150) rotate(-74) translate(-410 -1180)` : undefined}>
    <path d="M330 1210 C316 1186 322 1158 348 1150 C380 1142 450 1142 482 1150 C504 1158 506 1190 492 1210 Z" fill={tinge("#fffaf0", noite * 0.35)} />
    <path d="M348 1168 C360 1176 370 1180 382 1182 M470 1168 C462 1176 454 1180 444 1182" fill="none" strokeWidth={3} opacity={0.45} />
  </g>
);
/** frente da cama: lateral, pé da cama */
const CamaFrente: React.FC<{ noite: number }> = ({ noite }) => {
  const madeira = tinge("#b98557", noite * 0.5), madeiraE = tinge("#8a5631", noite * 0.5);
  return (
    <g stroke={L} strokeWidth={5} strokeLinejoin="round">
      <rect x={CAB.x1 - 10} y={1262} width={PE.x0 - CAB.x1 + 20} height={56} rx={10} fill={madeira} />
      <path d={`M${CAB.x1 + 4} 1300 L${PE.x0 - 4} 1300`} stroke={madeiraE} strokeWidth={4} opacity={0.6} />
      <path d={`M${PE.x0} ${PISO} L${PE.x0} ${PE.topo + 24} Q${PE.x0} ${PE.topo} ${(PE.x0 + PE.x1) / 2} ${PE.topo} Q${PE.x1} ${PE.topo} ${PE.x1} ${PE.topo + 24} L${PE.x1} ${PISO} Z`} fill={madeira} />
      <circle cx={(PE.x0 + PE.x1) / 2} cy={PE.topo - 9} r={11} fill={madeira} />
    </g>
  );
};
/** coberta de retalhos. Deitado: cobre do pescoço aos pés (`r` = respiração, `puxa` sobe a dobra no ombro).
 *  Sentado: cobre do colo pra baixo. */
const Coberta: React.FC<{ noite: number; r: number; sentado?: boolean; puxa?: number }> = ({ noite, r, sentado, puxa = 0 }) => {
  const cor = tinge("#e7a85a", noite * 0.42), cor2 = tinge("#f2c77c", noite * 0.42), lencol = tinge("#fffaf0", noite * 0.35);
  const x0 = sentado ? 352 : 470, x9 = PE.x0 + 6;
  const topo = sentado
    ? `M${x0} 1186 C${x0 + 60} 1178 ${x0 + 160} 1176 ${x0 + 220} 1180 C${x0 + 280} 1184 ${x0 + 310} 1158 ${x0 + 350} 1158 C${x0 + 390} 1158 ${x0 + 410} 1184 ${x9} 1212`
    : `M${x0} 1178 C${x0 + 12} ${1142 - r - 6 * puxa} ${x0 + 36} ${1120 - r - 6 * puxa} ${x0 + 80} ${1116 - r} C${x0 + 130} ${1112 - r} ${x0 + 150} ${1132 - r * 0.6} ${x0 + 196} ${1144 - r * 0.3} C${x0 + 236} ${1152} ${x0 + 246} ${1132} ${x0 + 272} ${1134} C${x0 + 296} ${1136} ${x0 + 304} ${1170} ${x9} 1212`;
  const d = `${topo} L${x9 + 2} 1298 C${x9 - 40} 1312 ${x9 - 80} 1290 ${x9 - 120} 1304 C${x9 - 170} 1318 ${x9 - 210} 1292 ${x9 - 260} 1306 C${x9 - 300} 1318 ${x9 - 330} 1296 ${x0 - 4} 1302 C${x0 - 22} 1270 ${x0 - 18} 1214 ${x0} ${sentado ? 1186 : 1178} Z`;
  return (
    <g stroke={L} strokeWidth={5} strokeLinejoin="round">
      <Forma id={sentado ? "mcCobS" : "mcCob"} d={d} fill={cor} linha={L} sw={5} peso={0} pig={false}>
        {[[x0 + 40, 1160], [x0 + 190, 1150], [x0 + 330, 1160], [x0 + 110, 1250], [x0 + 260, 1246], [x0 + 400, 1250]].map(([x, y], i) => (
          <rect key={i} x={x - 48} y={y - 38} width={96} height={68} fill={cor2} opacity={0.9} />
        ))}
        <path d={`M${x0 - 40} 1205 C${x0 + 120} 1214 ${x0 + 300} 1214 ${x9 + 20} 1212 M${x0 + 60} 1100 L${x0 + 52} 1320 M${x0 + 200} 1100 L${x0 + 196} 1320 M${x0 + 340} 1100 L${x0 + 338} 1320`} fill="none" stroke={L} strokeWidth={2.6} strokeDasharray="7 7" opacity={0.4} />
        <Somb d={`M${x0 - 40} 1240 C${x0 + 150} 1262 ${x9 - 100} 1262 ${x9 + 20} 1246 L${x9 + 20} 1330 L${x0 - 40} 1330 Z`} op={0.12} />
      </Forma>
      {/* dobra do lençol */}
      {!sentado && <path d={`M${x0 - 2} 1182 C${x0 + 10} ${1146 - r - 6 * puxa} ${x0 + 36} ${1124 - r - 6 * puxa} ${x0 + 80} ${1120 - r} C${x0 + 116} ${1118 - r} ${x0 + 136} ${1124 - r} ${x0 + 150} ${1130 - r * 0.8} L${x0 + 146} ${1154 - r * 0.8} C${x0 + 124} ${1148 - r} ${x0 + 100} ${1146 - r} ${x0 + 76} ${1148 - r} C${x0 + 44} ${1152 - r} ${x0 + 28} ${1170} ${x0 + 20} ${1196} Z`} fill={lencol} />}
      {sentado && <path d={`M${x0 - 4} 1190 C${x0 + 60} 1180 ${x0 + 160} 1178 ${x0 + 220} 1182 L${x0 + 218} 1206 C${x0 + 160} 1202 ${x0 + 60} 1204 ${x0 - 2} 1214 Z`} fill={lencol} />}
    </g>
  );
};

/** filho deitado de lado (só a cabeça aparece; o corpo é a coberta) */
const FilhoDeitado: React.FC<{ a: number; noite: number; expr: Pessoa2Props["expr"]; sq?: [number, number] }> = ({ a, noite, expr, sq = [1, 1] }) => (
  <g transform={`translate(${CAB_F[0]} ${CAB_F[1]}) rotate(${FILHO_ANG + Math.sin(a * 2.1) * 0.6}) scale(${FILHO_S * sq[1]} ${FILHO_S * sq[0]}) translate(0 298)`}>
    <defs><clipPath id="mcSoCabeca"><rect x={-200} y={-500} width={400} height={262} /></clipPath></defs>
    <g clipPath="url(#mcSoCabeca)" filter="url(#t2)">
      <Pessoa2 id="mcFd" {...FILHO} {...tom(CFILHO, noite * 0.35)} expr={expr} vira={0.15} />
    </g>
  </g>
);

/** pose da mãe ajoelhada */
type PoseMae = { maoE: Pt; maoD: Pt; incl: number; vira: number; lean: number; dx?: number; dy?: number; expr?: Pessoa2Props["expr"]; lagrima?: number };
const maeTransf = (p: PoseMae, a: number) => {
  const resp = 1 + 0.012 * Math.sin(a * 2.2);
  return `translate(${MAE_X + (p.dx ?? 0)} ${MAE_Y + (p.dy ?? 0)}) scale(${MAE_S}) rotate(${p.lean} 0 -150) translate(0 -150) scale(${1 / resp + 0.006} ${resp}) translate(0 150)`;
};
/** ponto local da mãe → projeto (ignora a respiração) */
const daMae = (p: PoseMae, q0: Pt): Pt => {
  const r = (p.lean * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  const x = q0[0], y = q0[1] + 150;
  return [MAE_X + (p.dx ?? 0) + MAE_S * (x * c - y * s), MAE_Y + (p.dy ?? 0) + MAE_S * (x * s + y * c - 150)];
};
/** ponto do projeto → local da mãe */
const praMae = (p: PoseMae, q0: Pt): Pt => {
  const r = (-p.lean * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  const x = (q0[0] - MAE_X - (p.dx ?? 0)) / MAE_S, y = (q0[1] - MAE_Y - (p.dy ?? 0)) / MAE_S + 150;
  return [x * c - y * s, x * s + y * c - 150];
};
/** olho esquerdo (lado do filho) da mãe, em coordenadas do projeto */
const olhoMae = (p: PoseMae): Pt => {
  const ex = -20 * (1 - 0.15 * Math.max(0, -p.vira)) + p.vira * 10, ey = -298;
  const r = (p.incl * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return daMae(p, [ex * c - (ey + 246) * s, ex * s + (ey + 246) * c - 246]);
};

// ------------------------------------------------------------------ cena reaproveitada
type CenaCamaProps = {
  a: number; lagrima?: number; luz?: number; acorda?: number;
  /** extras (opcionais) */
  pose?: Partial<PoseMae>; noite?: number; aurora?: number; sol?: number; flor?: number; fase?: number; ovelha?: boolean; zzz?: boolean;
  exprOv?: "feliz" | "doce" | "reza" | "surpresa" | "ri"; maosOv?: number; ombro?: number; aninha?: number; extra?: React.ReactNode;
};
/** mão da mãe no cabelo do filho (projeto): carinho lento, ida e volta */
const maoCabelo = (a: number): Pt => [378 + 8 * Math.sin(a * 2.4), 1104 - 3 * Math.cos(a * 2.4)];
/** quarto do filho à noite: mãe ajoelhada do outro lado da cama, mão no cabelo dele; a ovelha assiste */
export const CenaMaeCama: React.FC<CenaCamaProps> = ({ a, lagrima = 0, luz = 0, acorda = 0, pose = {}, noite = 1, aurora = 0, sol = 0, flor = 0, fase, ovelha = true, zzz = true, exprOv, maosOv = 0, ombro = 0, aninha = 0, extra }) => {
  const r = 3.2 * Math.sin(a * 2.1); // respiração do filho
  const base: PoseMae = {
    maoE: [0, 0], maoD: [-4, -200], incl: -9 + 2 * Math.sin(a * 0.9), vira: -0.38, lean: -3 + 1.2 * Math.sin(a * 0.9),
    expr: "olhos-fechados", lagrima, ...pose,
  };
  // mão: do cabelo (0) para o ombro, puxando a coberta (1)
  const alvo: Pt = [lerp(maoCabelo(a)[0], 494, ombro), lerp(maoCabelo(a)[1], 1124 - 4 * Math.sin(a * 2.1), ombro)];
  // braço do carinho: o original fica escondido sob o cabelo dela e um braço de manga justa é desenhado por cima de tudo
  const carinho = pose.maoE === undefined;
  const p: PoseMae = { ...base, maoE: pose.maoE ?? praMae(base, alvo) };
  const cm = tom(CMAE, noite * 0.3);
  const exprF: Pessoa2Props["expr"] = acorda > 0.5 ? "sorri" : "olhos-fechados";
  const tf = maeTransf(p, a);
  const quente = noite * (0.55 + 0.04 * Math.sin(a * 7) + 0.03 * Math.sin(a * 11.3)); // abajur tremeluz de leve
  const cabeca = olhoMae({ ...p, vira: 0 });
  return (
    <g transform={ZOOM}>
      <Defs />
      <Quarto a={a} noite={noite} dia={1 - noite} aurora={aurora} sol={sol} flor={flor} fase={fase} brilho={luz} />
      <Luz x={LAMP.x} y={LAMP.y} r={420} g="mcQ" op={0.5 * quente} />
      {/* contraluz atrás da mãe: a luz de Deus acende por trás */}
      <Luz x={cabeca[0] + 10} y={cabeca[1] - 10} r={170 + 80 * luz} g="mcO" op={0.25 * noite + 0.75 * luz} />
      <CamaTras noite={noite} />
      {/* mãe (atrás da cama: a cama esconde as pernas) */}
      <g clipPath="url(#mcAteCama)">
        <defs><clipPath id="mcAteCama"><rect x={-600} y={-700} width={2300} height={2000} /></clipPath></defs>
        <g transform={tf} filter="url(#t2)">
          <Pessoa2 id="mcM" {...MAE} {...cm} expr={p.expr} maoE={carinho ? [-50, -200] : p.maoE} maoD={p.maoD} incl={p.incl} vira={p.vira} lagrima={p.lagrima} piscar={p.expr !== "olhos-fechados" && pisca(a, 3)} />
        </g>
      </g>
      <Travesseiro noite={noite} />
      <FilhoDeitado a={a} noite={noite} expr={exprF} sq={aninha > 0 ? amassa(aninha, [0], 0.08) : [1, 1]} />
      <Coberta noite={noite} r={r} puxa={ombro} />
      {/* o braço da mãe por cima do filho / da coberta (abaixo do cabelo dela) */}
      {carinho && <g transform={tf} filter="url(#t2)"><BracoP l={-1} mao={p.maoE} tunica={cm.tunica} pele={cm.pele} w={[14, 13]} /></g>}
      <CamaFrente noite={noite} />
      {/* ovelha ("você") sentada na frente do pé da cama, assistindo */}
      {ovelha && (
        <g filter="url(#t2)">
          <Luz x={850} y={1300} r={140} g="mcQ" op={0.22 * noite + 0.25 * luz} />
          <Ov a={a} x={846} y={1420} s={0.72} sentada expr={exprOv ?? (luz > 0.3 ? "doce" : "feliz")} olho={[-18, -8]} vira={-0.45} incl={-4 + 2 * Math.sin(a * 1.3)}
            maoE={[-14 + 4 * maosOv, -118 + 8 * Math.sin(a * 2) * (1 - maosOv)]} maoD={[14 - 4 * maosOv, -118 + 8 * Math.sin(a * 2 + 1) * (1 - maosOv)]} />
        </g>
      )}
      {/* zzz saindo do filho (sobem pra esquerda, longe do rosto da mãe) */}
      {zzz && acorda < 0.5 && [0, 1, 2].map((i) => {
        const ph = (a * 0.42 + i / 3) % 1, x = 360 - ph * 96, y = 1074 - ph * 150;
        return <text key={i} x={x} y={y} fontFamily={FONTE.titulo} fontSize={24 + ph * 24} fill="#dfe8ff" stroke={L} strokeWidth={3} paintOrder="stroke"
          opacity={Math.min(1, ph * 5) * (1 - ph) * 0.9 * noite} transform={`rotate(${-12 + ph * 10} ${x} ${y})`}>z</text>;
      })}
      {extra}
      {/* luz: abajur nos rostos, lua fria de contraluz, raio da janela (luz de Deus) */}
      <Luz x={330} y={1090} r={260} g="mcQ" op={0.22 * quente} />
      <Luz x={JAN.x - 120} y={JAN.y + 200} r={320} ry={240} g="mcF" op={0.12 * noite} />
      {luz > 0.01 && (
        <g style={{ mixBlendMode: "screen" }} opacity={luz}>
          <path d={`M${JAN.x - 110} ${JAN.y - 140} L${JAN.x + 110} ${JAN.y - 140} L${560} ${1300} L${250} ${1300} Z`} fill="url(#mcRaio)" opacity={0.42} />
        </g>
      )}
      {luz > 0.2 && <Brilhos a={a} pts={[[330, 960, 12 * luz], [640, 930, 13 * luz], [600, 1080, 9 * luz], [420, 880, 8 * luz]]} />}
      <rect x={-600} y={-700} width={2300} height={2900} fill="url(#mcVinheta)" opacity={0.5 * noite} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

// ------------------------------------------------------------------ ônibus de madrugada
const Onibus: React.FC<{ a: number }> = ({ a }) => {
  const carro = Math.sin(a * 3.1) * 2.2 + Math.sin(a * 13) * 0.8;
  const W0 = -40, W1 = 1120, JY0 = 600, JY1 = 1120;
  const mo = Math.sin(a * 3.1 - 0.5) * 2.4; // mãe balança um pouco depois do ônibus
  const cm = tom(CMAE, 0.18);
  const varre = ((a * 1.25) % 1) * 2400 - 700; // faixa de luz de poste varrendo o interior
  const S = 2.9, MX = 540, MY = 1830;
  const resp = 1 + 0.012 * Math.sin(a * 2.2);
  return (
    <>
      <Defs />
      <defs>
        <linearGradient id="mcAurora" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262a5c" /><stop offset="0.5" stopColor="#5d4f8a" /><stop offset="0.82" stopColor="#e08a6c" /><stop offset="1" stopColor="#f6c27c" />
        </linearGradient>
        <clipPath id="mcJanOni"><rect x={W0} y={JY0} width={W1 - W0} height={JY1 - JY0} rx={26} /></clipPath>
      </defs>
      <g transform={`translate(0 ${carro})`}>
        {/* lataria por dentro */}
        <rect x={-400} y={-400} width={1880} height={2720} fill="#58707f" />
        <rect x={-400} y={-400} width={1880} height={880} fill="#d5d8d0" />
        <rect x={-400} y={470} width={1880} height={16} fill="#aeb2aa" />
        <rect x={150} y={300} width={780} height={28} rx={14} fill="#f6f8ee" stroke={L} strokeWidth={4} />
        <Luz x={540} y={320} r={520} ry={150} g="mcB" op={0.3} />
        {/* janela comprida: céu de madrugada, cidade e postes passando */}
        <g clipPath="url(#mcJanOni)">
          <rect x={W0} y={JY0} width={W1 - W0} height={JY1 - JY0} fill="url(#mcAurora)" />
          {[[860, 700, 4], [240, 680, 3], [620, 650, 2.5], [420, 720, 2.2], [980, 650, 2]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff7d8" opacity={0.5 + 0.3 * Math.sin(a * 3 + i)} />)}
          {Array.from({ length: 12 }, (_, i) => {
            const x = ((i * 130 - a * 60) % 1560 + 1560) % 1560 - 200, hh = 130 + ((i * 53) % 5) * 36;
            return <g key={i}>
              <rect x={x} y={JY1 - 30 - hh} width={110} height={hh + 30} fill="#2f2b52" />
              {[0, 1, 2].map((j) => <rect key={j} x={x + 16 + j * 30} y={JY1 - hh + 6 + (j % 2) * 34} width={14} height={18} fill="#ffd98a" opacity={(i + j) % 3 ? 0.85 : 0.25} />)}
            </g>;
          })}
          {Array.from({ length: 4 }, (_, i) => {
            const x = ((i * 420 - a * 900) % 1680 + 1680) % 1680 - 300;
            return <g key={i}>
              <Luz x={x + 44} y={740} r={130} g="mcQ" op={0.9} />
              <path d={`M${x} ${JY1} L${x} 752 Q${x} 732 ${x + 30} 732 L${x + 50} 732`} stroke="#1d1a33" strokeWidth={14} fill="none" />
              <ellipse cx={x + 48} cy={740} rx={20} ry={8} fill="#fff1c4" />
            </g>;
          })}
          <path d={`M60 ${JY1} L280 ${JY0} L350 ${JY0} L130 ${JY1} Z M720 ${JY1} L920 ${JY0} L950 ${JY0} L750 ${JY1} Z`} fill="#fff" opacity={0.07} />
        </g>
        <rect x={W0} y={JY0} width={W1 - W0} height={JY1 - JY0} rx={26} fill="none" stroke="#2a3540" strokeWidth={14} />
        <rect x={W0} y={JY0} width={W1 - W0} height={JY1 - JY0} rx={26} fill="none" stroke={L} strokeWidth={4} />
        <rect x={880} y={JY0 - 10} width={40} height={JY1 - JY0 + 20} fill="#58707f" stroke={L} strokeWidth={4} />
        <rect x={W0} y={JY1} width={W1 - W0} height={30} fill="#46606f" stroke={L} strokeWidth={4} />
        {/* barra + alças balançando */}
        <path d="M-60 500 L1140 500" stroke={L} strokeWidth={16} strokeLinecap="round" />
        <path d="M-60 500 L1140 500" stroke="#c9ced3" strokeWidth={8} strokeLinecap="round" />
        {[300, 560, 820].map((x, i) => {
          const ang = balanco(a, [19.62 + i * 0.05, 20.55], 10, 1.4, 1.6) + 3 * Math.sin(a * 3.1 - i);
          return (
            <g key={x} transform={`translate(${x} 500) rotate(${ang})`} stroke={L} strokeWidth={4} strokeLinejoin="round">
              <rect x={-7} y={0} width={14} height={64} rx={5} fill="#3b4a5a" />
              <path d="M-24 64 L24 64 L0 104 Z" fill="none" stroke={L} strokeWidth={13} />
              <path d="M-24 64 L24 64 L0 104 Z" fill="none" stroke="#f0c768" strokeWidth={6} />
            </g>
          );
        })}
      </g>
      {/* banco duplo (encosto atrás dela) */}
      <g transform={`translate(0 ${carro * 0.6})`} stroke={L} strokeWidth={5} strokeLinejoin="round">
        {[[200, 540], [540, 880]].map(([x0, x1], k) => (
          <g key={k}>
            <path d={`M${x0} 1960 L${x0} 1060 C${x0} 1000 ${x0 + 30} 980 ${x0 + 80} 980 L${x1 - 80} 980 C${x1 - 30} 980 ${x1} 1000 ${x1} 1060 L${x1} 1960 Z`} fill="#355a7a" />
            <path d={`M${x0 + 24} 1960 L${x0 + 24} 1074 C${x0 + 24} 1030 ${x0 + 44} 1012 ${x0 + 86} 1012 L${x1 - 86} 1012 C${x1 - 44} 1012 ${x1 - 24} 1030 ${x1 - 24} 1074 L${x1 - 24} 1960 Z`} fill="#3f6a8e" strokeWidth={0} />
            {[[60, 120], [170, 80], [260, 170], [90, 260], [210, 320], [120, 420], [250, 470]].map(([dx, dy], i) => (
              <path key={i} d={`M${x0 + dx} ${1010 + dy} l14 8 l-5 14 l12 5`} fill="none" stroke={["#f0c768", "#e46f5a", "#8fd0c4"][i % 3]} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
            ))}
            <rect x={x0 + 60} y={990} width={x1 - x0 - 120} height={64} rx={22} fill="#e9ebe4" />
            <path d={`M${x0 + 80} 1040 L${x1 - 80} 1040`} stroke="#5f86ad" strokeWidth={6} />
            <path d={`M${x0 + 70} 980 C${x0 + 70} 944 ${x1 - 70} 944 ${x1 - 70} 980`} fill="none" stroke={L} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${x0 + 70} 980 C${x0 + 70} 944 ${x1 - 70} 944 ${x1 - 70} 980`} fill="none" stroke="#d8dcd4" strokeWidth={7} strokeLinecap="round" />
          </g>
        ))}
        {/* assento */}
        <rect x={190} y={1420} width={700} height={70} rx={26} fill="#2f5170" />
      </g>
      {/* mãe sentada: olhos fechados, mão no peito */}
      <g transform={`translate(0 ${carro * 0.6 + mo})`}>
        <g transform={`translate(${MX} ${MY}) scale(${S}) rotate(${1 + 0.6 * Math.sin(a * 1.7)} 0 -160) translate(0 -160) scale(${1 / resp + 0.006} ${resp}) translate(0 160)`} filter="url(#t2)">
          <Pessoa2 id="mcMo" {...MAE} {...cm} expr="olhos-fechados" incl={6 + 1.5 * Math.sin(a * 1.9)} vira={0.1} maoD={[-6, -218]} maoE={[-36, -140]} />
        </g>
        {/* bolsa no colo, presa pela alça */}
        <g stroke={L} strokeWidth={5} strokeLinejoin="round" filter="url(#t2)">
          <path d="M452 1462 C440 1414 490 1398 496 1426 M628 1462 C640 1414 590 1398 584 1426" fill="none" stroke="#6b3f2a" strokeWidth={8} strokeLinecap="round" />
          <rect x={420} y={1450} width={240} height={128} rx={28} fill="#b5654f" />
          <path d="M432 1470 C500 1460 580 1460 648 1470" fill="none" strokeWidth={3} opacity={0.4} />
          <rect x={444} y={1478} width={192} height={22} rx={10} fill="#8f4a3a" strokeWidth={3} />
          <circle cx={540} cy={1520} r={10} fill="#f0c768" strokeWidth={3} />
        </g>
        <g transform={`translate(${MX} ${MY}) scale(${S})`}><MaoP p={[-36, -140]} ang={-60} pele={cm.pele} l={-1} /></g>
      </g>
      {/* poste de segurar (frente) */}
      <g transform={`translate(0 ${carro})`}>
        <rect x={104} y={-400} width={38} height={2720} fill="#f0c768" stroke={L} strokeWidth={5} />
        <rect x={112} y={-400} width={8} height={2720} fill="#fff4c8" opacity={0.8} />
        <rect x={96} y={1150} width={54} height={62} rx={10} fill="#c9ced3" stroke={L} strokeWidth={4} />
        <circle cx={123} cy={1181} r={14} fill="#d8604a" stroke={L} strokeWidth={4} />
      </g>
      <path d={`M${varre} 300 L${varre + 180} 300 L${varre - 160} 1900 L${varre - 340} 1900 Z`} fill="#ffd98a" opacity={0.15} style={{ mixBlendMode: "screen" }} />
      <rect x={-400} y={-400} width={1880} height={2720} fill="#3d3d78" opacity={0.14} style={{ mixBlendMode: "multiply" }} />
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#mcVinheta)" opacity={0.55} style={{ mixBlendMode: "multiply" }} />
    </>
  );
};

// ------------------------------------------------------------------ abraço de manhã
/** de manhã: o filho sentado na cama, a mãe ajoelhada do outro lado abraça ele, bochecha com bochecha */
const CenaAbraco: React.FC<{ a: number; fecha: number }> = ({ a, fecha }) => {
  const embala = Math.sin(a * 2.2) * 1.4 * fecha; // embalo do abraço
  const sq = amassa(a, [T.F1 + 0.2, M.coracao, M.sincero], 0.05);
  const FX = 402, FY = 1352 + 1.5 * Math.sin(a * 2.2 + 0.6), FS = 1.06;
  const pose: PoseMae = { maoE: [0, 0], maoD: [0, 0], incl: lerp(-2, -10, fecha) + embala * 0.6, vira: lerp(-0.2, -0.45, fecha), lean: lerp(0, -4, fecha) + embala, expr: "sorri",
    dx: lerp(30, 6, fecha), dy: lerp(20, 58, fecha) };
  // mão de trás: no ombro de lá dele · mão da frente: no peito dele
  const mE: Pt = [lerp(400, 352, fecha), lerp(1150, 1114, fecha)], mD: Pt = [lerp(520, 428, fecha), lerp(1180, 1168, fecha)];
  pose.maoE = praMae(pose, mE); pose.maoD = praMae(pose, mD);
  const tf = maeTransf(pose, a);
  // a mão dele vai até o pescoço dela
  const pescoco = daMae(pose, [-8, -238]);
  const mF: Pt = [lerp(40, (pescoco[0] - FX) / FS, fecha), lerp(-150, (pescoco[1] - FY) / FS, fecha)];
  const angE = (Math.atan2(mE[1] - daMae(pose, [-46, -222])[1], mE[0] - daMae(pose, [-46, -222])[0]) * 180) / Math.PI;
  return (
    <g transform={ZOOM}>
      <Defs />
      <Quarto a={a} noite={0} dia={1} flor={1} />
      <g style={{ mixBlendMode: "screen" }}>
        <path d={`M${JAN.x - 120} ${JAN.y - 140} L${JAN.x + 120} ${JAN.y - 140} L${600} ${1400} L${250} ${1400} Z`} fill="url(#mcRaio)" opacity={0.32 + 0.05 * Math.sin(a * 1.4)} />
      </g>
      <Luz x={470} y={1010} r={260} g="mcO" op={0.55} />
      <CamaTras noite={0} />
      <g clipPath="url(#mcAteCama2)">
        <defs><clipPath id="mcAteCama2"><rect x={-600} y={-700} width={2300} height={2000} /></clipPath></defs>
        <g transform={tf} filter="url(#t2)">
          <Pessoa2 id="mcMa" {...MAE} expr="sorri" maoE={pose.maoE} maoD={pose.maoD} incl={pose.incl} vira={pose.vira} />
        </g>
      </g>
      <Travesseiro noite={0} emPe />
      {/* filho sentado (da cintura pra baixo na coberta), o braço dele em volta do pescoço dela */}
      <g clipPath="url(#mcAteCama3)">
      <defs><clipPath id="mcAteCama3"><rect x={-600} y={-700} width={2300} height={1990} /></clipPath></defs>
      <g transform={`translate(${FX} ${FY}) scale(${FS}) translate(0 -150) scale(${sq[0]} ${sq[1]}) translate(0 150)`} filter="url(#t2)">
        <Pessoa2 id="mcFa" {...FILHO} expr="sorri" incl={lerp(0, 9, fecha) + embala * 0.5} vira={lerp(0.1, 0.4, fecha)} maoE={[-40, -150]} maoD={mF} />
      </g>
      </g>
      <Coberta noite={0} r={0} sentado />
      {/* braço da frente da mãe, por cima do corpo dele */}
      <g clipPath="url(#mcAbr)">
        <defs><clipPath id="mcAbr"><rect x={330} y={FY - 222 * FS} width={540 - 330} height={1200 - FY + 222 * FS} /></clipPath></defs>
        <g transform={tf} filter="url(#t2)"><BracoP l={1} mao={pose.maoD} tunica={CMAE.tunica} pele={CMAE.pele} /></g>
      </g>
      {/* mão de trás aparecendo no ombro de lá dele */}
      <g filter="url(#t2)"><g transform={`translate(${mE[0]} ${mE[1]}) scale(${MAE_S}) translate(${-mE[0]} ${-mE[1]})`}><MaoP p={mE} ang={angE} pele={CMAE.pele} l={-1} /></g></g>
      <CamaFrente noite={0} />
      <g filter="url(#t2)">
        <Ov a={a} x={846} y={1420} s={0.72} sentada expr={a > M.coracao ? "ri" : "doce"} olho={[-18, -8]} vira={-0.45} incl={-3 + 2 * Math.sin(a * 1.3)}
          maoE={[-12, -122 - 30 * pk(a, M.coracao + 0.1, 0.3)]} maoD={[12, -122 - 30 * pk(a, M.coracao + 0.1, 0.3)]} />
      </g>
      {/* coração grande ao lado + coraçõezinhos subindo */}
      <PopIn a={a} t={M.coracao} x={196} y={1000 + Math.sin(a * 3) * 8} s={1.0} rot={-12}><Coracao s={2.1} /></PopIn>
      {[0, 1, 2].map((i) => {
        const t0 = M.coracao + 0.3 + i * 0.32;
        if (a < t0) return null;
        const ph = ((a - t0) * 0.55) % 1;
        return <g key={i} opacity={Math.sin(ph * Math.PI)} transform={`translate(${[250, 650, 330][i] + Math.sin(a * 2 + i) * 14} ${[1060, 980, 860][i] - ph * 150}) scale(${0.5 + 0.12 * i})`}><Coracao s={1} /></g>;
      })}
      <Brilhos a={a} pts={a > M.sincero ? [[230, 1080, 14], [680, 900, 18], [640, 1040, 12], [330, 820, 10]] : [[680, 960, 8]]} />
    </g>
  );
};

// ------------------------------------------------------------------ lágrima que escorre e cai em arco
const LagrimaQueCai: React.FC<{ a: number; t0: number; olho: Pt; queda: Pt }> = ({ a, t0, olho, queda }) => {
  if (a < t0) return null;
  const forma = Easing.out(Easing.back(2))(c01((a - t0) / 0.35));
  const escorre = ir(a, t0 + 0.45, t0 + 1.05, 0, 1, Easing.in(Easing.quad));
  const tq = t0 + 1.05, tc = tq + 0.45;
  const desce = 30; // quanto escorre pela bochecha
  let x = olho[0] - 3 * escorre, y = olho[1] + desce * escorre, ang = 0;
  if (a >= tq) { [x, y, ang] = arco(a, tq, tc, [olho[0] - 3, olho[1] + desce], queda, 16, Easing.in(Easing.quad)); ang -= 90; }
  if (a >= tc) {
    const s = (a - tc) / 0.4;
    if (s > 1) return null;
    return (
      <g opacity={1 - s}>
        {[-1, -0.4, 0.4, 1].map((d, i) => <circle key={i} cx={queda[0] + d * 18 * s} cy={queda[1] - 14 * Math.sin(Math.PI * Math.min(1, s * 1.2)) * (1 - Math.abs(d) * 0.3)} r={3.4 - 1.4 * s} fill="#cfe6f2" stroke={L} strokeWidth={1.6} />)}
      </g>
    );
  }
  const est = a >= tq ? [0.85, 1.2] : [1, 1 + 0.15 * escorre];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a >= tq ? ang * 0.6 : 0}) scale(${0.62 * forma * est[0]} ${0.62 * forma * est[1]})`}>
      {a < tq && <path d={`M0 ${-desce * escorre / 0.62} L0 -10`} stroke="#cfe6f2" strokeWidth={5} opacity={0.8} strokeLinecap="round" />}
      <path d="M0 -14 C5 -6 10 0 10 6 C10 12 5 16 0 16 C-5 16 -10 12 -10 6 C-10 0 -5 -6 0 -14 Z" fill="#cfe6f2" stroke={L} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-4 4 C-4 0 -2 -3 0 -5" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ------------------------------------------------------------------ planos
const camEase = Easing.out(Easing.sin);
/** pose base da mãe (igual à de CenaMaeCama) — usada para achar o olho dela */
const poseBase = (a: number): PoseMae => ({ maoE: [0, 0], maoD: [-4, -200], incl: -9 + 2 * Math.sin(a * 0.9), vira: -0.38, lean: -3 + 1.2 * Math.sin(a * 0.9) });
export const PLANOS_MAE: Plano[] = [
  // 1 · gancho: "Tem oração que Deus não ouve. Mas tem três que Ele sempre ouve." — mãe ajoelhada na cama do filho
  {
    de: 0, fundo: "nenhum",
    cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.06, camEase), ir(a, de, ate, 540, 520, camEase), ir(a, de, ate, 960, 1060, camEase)],
    hud: (a) => (
      <g transform={`translate(0 ${Math.sin(a * 1.6) * 4})`}>
        <Quadro x={540} y={460} rot={-2 + 0.5 * Math.sin(a * 1.1)} k={1} larg={860} linhas={[
          { t: "3 ORAÇÕES", tam: 150, k: pulso(a, M.tres - 0.04, 0.14) },
          { t: "QUE DEUS", tam: 96 },
          { t: "SEMPRE OUVE", tam: 132, cor: VERDE, k: pulso(a, M.sempre - 0.04, 0.18) },
        ]} />
      </g>
    ),
    cena: (a) => {
      const luz = acao(a, M.sempre, 0, 0.6, { prep: 0.18, recuo: 0.12, dur: 0.22, sobra: 0.35, assenta: 0.7 });
      const ergue = acao(a, M.sempre - 0.05, 0, 1, { prep: 0.25, recuo: 0.2, dur: 0.25, sobra: 0.12, assenta: 0.5 });
      const t = a + 1.3;
      return (
        <CenaMaeCama a={t} luz={Math.max(0, luz)} acorda={a > M.ouveH2 ? 1 : 0}
          pose={{ incl: -9 + 2 * Math.sin(t * 0.9) + 8 * ergue, vira: -0.38 + 0.2 * ergue, expr: ergue > 0.5 ? "sorri" : "olhos-fechados" }}
          exprOv={a > M.sempre + 0.1 ? "doce" : "feliz"} maosOv={c01(ergue)} />
      );
    },
  },
  // 3 · item 1: "Primeira: a oração de mãe pelo filho." — no "filho", ela se inclina sobre ele e sorri; ele se aninha
  {
    de: T.P1a - 0.2, fundo: "nenhum",
    cam: (a, de, ate) => [ir(a, de, ate, 1.22, 1.32, camEase), 500, ir(a, de, ate, 1060, 1080, camEase)],
    hud: (a) => <Cabec a={a} t={T.P1a - 0.15} n="1" l1="ORAÇÃO DE MÃE" l2="PELO FILHO" t2={M.filho - 0.1} tam2={120} />,
    cena: (a) => {
      const vai = c01(acao(a, M.filho, 0, 1, { prep: 0.28, recuo: 0.1, dur: 0.3, sobra: 0.08, assenta: 0.5 }));
      return (
        <CenaMaeCama a={a} aninha={a - M.filho - 0.3} acorda={a > M.filho + 0.3 ? 1 : 0} exprOv={a > M.filho + 0.3 ? "doce" : "feliz"}
          pose={{ lean: -3 + 1.2 * Math.sin(a * 0.9) - 4 * vai, incl: -9 + 2 * Math.sin(a * 0.9) - 7 * vai, dy: 12 * vai, dx: -6 * vai, expr: vai > 0.6 ? "sorri" : "olhos-fechados" }}
          extra={<PopIn a={a} t={M.filho + 0.3} x={330} y={1010 + Math.sin(a * 3) * 6} s={0.85}><Coracao s={1.3} /></PopIn>} />
      );
    },
  },
  // 5 · "Tem mãe que ora pelo filho há anos, no banho," — rosto da mãe, dias e noites passando na janela, uma lágrima
  {
    de: T.P1c - 0.12, fundo: "nenhum",
    cam: (a, de, ate) => [ir(a, de, ate, 1.45, 1.72, Easing.inOut(Easing.sin)), ir(a, de, ate, 530, 515), ir(a, de, ate, 980, 960)],
    hud: (a) => (a > M.anos - 0.1 ? <Etiqueta texto="HÁ ANOS" de={q(M.anos - 0.1)} x={540} y={470} tam={110} rot={-3} cor={COR.papelClaro} fundo={VERM} /> : null),
    cena: (a) => {
      const fase = a < M.anos ? 0 : (a - M.anos) * 1.6 * ir(a, M.anos, M.anos + 0.4, 0.3, 1);
      const olho = olhoMae(poseBase(a));
      return (
        <CenaMaeCama a={a} fase={fase} zzz={false}
          extra={<LagrimaQueCai a={a} t0={M.anos - 0.3} olho={[olho[0] - 2, olho[1] + 10]} queda={[olho[0] - 70, 1104]} />} />
      );
    },
  },
  // 6 · "no ônibus, de madrugada." — mãe no ônibus, olhos fechados, mão no peito
  {
    de: M.onibus - 0.25, fundo: "nenhum",
    cam: (a, de, ate) => [ir(a, de, ate, 1.26, 1.36, camEase), 540, ir(a, de, ate, 930, 900, camEase)],
    hud: (a) => (a > M.madrugada - 0.1 ? <Etiqueta texto="5:12 DA MANHÃ" de={q(M.madrugada - 0.1)} x={540} y={380} tam={84} rot={2} cor={COR.papelClaro} fundo="#2b1d17" /> : null),
    cena: (a) => <Onibus a={a} />,
  },
  // 7 · "Deus não tá surdo. Ele tá preparando." — mãe orando, o dia nascendo na janela, a flor abrindo
  {
    de: T.P1d - 0.12, fundo: "nenhum",
    cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.06, camEase), 540, ir(a, de, ate, 960, 1040, camEase)],
    hud: (a) => (
      <Quadro x={540} y={460} rot={-1.5} k={pk(a, T.P1d - 0.05, 0.3)} larg={820} linhas={[
        { t: "DEUS NÃO TÁ SURDO", tam: 96 },
        { t: "ELE TÁ", tam: 80, k: pk(a, M.ele - 0.1, 0.3) },
        { t: "PREPARANDO", tam: 140, cor: VERDE, k: pk(a, M.preparando - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const sobe = ir(a, M.ele - 0.2, M.preparando + 1.0, 0, 1, Easing.out(Easing.cubic));
      const luz = c01(acao(a, M.preparando, 0.1, 0.8, { prep: 0.2, recuo: 0.1, dur: 0.25, sobra: 0.2, assenta: 0.6 }));
      const flor = c01(acao(a, M.preparando + 0.2, 0, 1, { prep: 0.15, recuo: 0.1, dur: 0.3, sobra: 0.15, assenta: 0.5 }));
      const reza = acao(a, T.P1d + 0.05, 0, 1, { prep: 0.15, recuo: 0.1, dur: 0.25, sobra: 0.1, assenta: 0.4 });
      return (
        <CenaMaeCama a={a} noite={lerp(0.92, 0.4, sobe)} aurora={sobe} sol={sobe} flor={flor} luz={luz} acorda={a > M.preparando + 0.3 ? 1 : 0}
          pose={{ maoE: [lerp(-60, -14, reza), lerp(-184, -216, reza)], maoD: [lerp(-4, 14, reza), lerp(-200, -216, reza)], incl: lerp(-9, 3, c01(reza)), vira: lerp(-0.38, -0.05, c01(reza)), expr: a > M.preparando ? "sorri" : "olhos-fechados" }}
          exprOv={a > M.preparando + 0.1 ? "surpresa" : "reza"} maosOv={1} />
      );
    },
  },
  // 18 · "Deus não ouve oração bonita. Ouve coração sincero." — mãe e filho abraçados, luz da manhã
  {
    de: T.F1 - 0.15, fundo: "nenhum",
    cam: (a, de, ate) => [ir(a, de, ate, 1.12, 1.2, camEase), 500, ir(a, de, ate, 1040, 1060, camEase)],
    hud: (a) => (
      <Quadro x={540} y={460} rot={-2} k={pk(a, T.F1 - 0.05, 0.3)} larg={820} linhas={[
        { t: "DEUS OUVE", tam: 104 },
        { t: "CORAÇÃO", tam: 140, cor: VERM, k: pk(a, M.coracao - 0.1, 0.3) },
        { t: "SINCERO", tam: 120, k: pk(a, M.sincero - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const fecha = c01(acao(a, T.F1 + 0.05, 0.25, 1, { prep: 0.12, recuo: 0.2, dur: 0.24, sobra: 0.1, assenta: 0.5 }));
      return <CenaAbraco a={a} fecha={fecha} />;
    },
  },
];
