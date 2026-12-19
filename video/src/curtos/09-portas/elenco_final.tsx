// Curto 09 — peças SÓ do módulo FINAL + CTA + LOOP (ids SVG com prefixo "f9").
//   CasaCorteF9   a casa em CORTE (de casinha de boneca): sala embaixo, quarto do filho e sótão em cima, noite em volta.
//                 Começa escura e vazia (sombras rindo nas janelas e no telhado); `luz` acende cômodo por cômodo (a família
//                 ajoelhada orando em volta da Bíblia aberta, Jesus de pé com a mão no ombro do Carneiro); `estouro` = a luz
//                 explode pelas janelas e as 8 sombras viram fumaça.
//   CelularF9     celular grande desenhado (post com a casa dourada, comentários, "EU QUERO" sendo digitado, coração).
//   BolhaDMF9     bolha de direct com o LIVRO DOURADO "A BÍBLIA INTEIRA EXPLICADA".
// Coordenadas de TELA 1080×1920. `a` = tempo (s): tudo que respira, pisca e brilha anda com ele.
import React from "react";
import { staticFile } from "remotion";
import { FONTE, COR, PELE, JESUS2 } from "./comum";
import type { Pt } from "./comum";
import {
  Carneiro, Ovelhinha, Cordeirinho, FILHO_REF, BibliaDourada, Cintila, Coracao, Glow, Sombra, SombraRasteja, FumacaRoxa, ExteriorCasa9,
} from "./elenco";
import type { PoseSombra } from "./elenco";
import { Pessoa2 } from "../../estilo/v2/pessoa2";

// ------------------------------------------------------------------ utilidades
const L = "#3b2416";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const sino = (t: number) => Math.sin(Math.PI * c01(t));
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const fr = (v: number) => v - Math.floor(v);
const OURO = "#f2c14e", OURO_C = "#fff3c4", OURO_E = "#c98a1a";

/** estrelinha de 4 pontas (centro na origem) */
const estrela4 = (R: number) => `M0 ${-R} Q${R * 0.16} ${-R * 0.16} ${R} 0 Q${R * 0.16} ${R * 0.16} 0 ${R} Q${-R * 0.16} ${R * 0.16} ${-R} 0 Q${-R * 0.16} ${-R * 0.16} 0 ${-R} Z`;

// ================================================================== CASA EM CORTE
/** geometria da casa em corte (tela). Interior x 142–848; sala até o forro 868; sótão triangular até a cumeeira 568. */
export const CORTE = {
  x0: 120, x1: 870, xi0: 142, xi1: 848, cx: 495,
  forro: 868, laje: 846, rodape: 1190, pes: 1250, piso: 1268, base: 1292,
  apice: [495, 568] as Pt, telhado: { e: [72, 884] as Pt, topo: [495, 516] as Pt, d: [918, 884] as Pt },
  biblia: [420, 1180] as Pt,
  /** fonte da luz de cada cômodo: sala (a Bíblia) · quarto · sótão */
  fontes: [[420, 1168], [330, 790], [660, 790]] as Pt[],
  janelas: [
    { x: 182, y: 892, w: 128, h: 92 }, // sala, esquerda (acima da Ovelhinha)
    { x: 355, y: 892, w: 130, h: 132 }, // sala, centro (acima do Cordeirinho)
    { x: 382, y: 690, w: 84, h: 80 }, // quarto do filho
  ],
  redonda: { cx: 600, cy: 742, r: 42 }, // sótão
  centro: [495, 1000] as Pt,
};
const C = CORTE;
/** y do lado de dentro do telhado na coluna x */
const tetoY = (x: number) => C.laje - (x < C.cx ? (x - C.xi0) : (C.xi1 - x)) / 1.27;

const SALA = `M${C.xi0} ${C.forro} L${C.xi1} ${C.forro} L${C.xi1} ${C.piso} L${C.xi0} ${C.piso} Z`;
const QUARTO = `M${C.xi0} ${C.laje} L${C.cx - 8} ${tetoY(C.cx - 8)} L${C.cx - 8} ${C.laje} Z`;
const SOTAO = `M${C.cx + 8} ${tetoY(C.cx + 8)} L${C.xi1} ${C.laje} L${C.cx + 8} ${C.laje} Z`;
const COMODOS = [SALA, QUARTO, SOTAO];
const RAIO_LUZ = [640, 380, 380];

/** sombra numa janela / atrás do telhado: rosto de brasa rindo; foge (vira fumaça) com `foge` */
type SombraPos = { x: number; y: number; s: number; vira: 1 | -1; pose: PoseSombra; dir: Pt };

/** sombra rindo dentro do vidro (só a cabeça aparece) */
const RostoJanela: React.FC<{ a: number; j: { x: number; y: number; w: number; h: number }; foge: number; id: string; s?: number; vira?: 1 | -1 }> = ({ a, j, foge, id, s = 0.3, vira = 1 }) => {
  const cx = j.x + j.w / 2, cy = j.y + j.h * 0.58;
  const k = eo(foge);
  const sc = s * (1 - 0.75 * k);
  // cabeça (pose "ri") no centro do vidro
  const bx = cx + 73 * sc * vira, by = cy + 459 * sc;
  return (
    <g>
      <clipPath id={`${id}cl`}><rect x={j.x} y={j.y} width={j.w} height={j.h} /></clipPath>
      <g clipPath={`url(#${id}cl)`}>
        {k < 0.98 && (
          <g opacity={1 - k} transform={`translate(${f1(bx)} ${f1(by - 30 * k)})`}>
            <Sombra a={a} pose="ri" s={sc} vira={vira} id={`${id}sb`} brilho={0} aura={0.6} />
          </g>
        )}
      </g>
    </g>
  );
};

/** janela vista de dentro: moldura de madeira, vidro com a noite, cortininhas; `luz` esquenta o vidro, `flash` = estouro */
const JanelaDentro: React.FC<{ a: number; j: { x: number; y: number; w: number; h: number }; luz: number; flash: number; foge: number; id: string; vira?: 1 | -1; s?: number }> = ({ a, j, luz, flash, foge, id, vira, s }) => {
  const { x, y, w, h } = j;
  return (
    <g>
      {/* vidro: noite */}
      <rect x={x} y={y} width={w} height={h} fill="#26305a" />
      {Array.from({ length: 4 }, (_, i) => (
        <circle key={i} cx={f1(x + w * (0.15 + 0.7 * hs(i, x)))} cy={f1(y + h * (0.12 + 0.4 * hs(i, y)))} r={2.4} fill="#fdf3cf" opacity={0.5 + 0.5 * Math.abs(Math.sin(a * 2 + i))} />
      ))}
      <RostoJanela a={a} j={j} foge={foge} id={`${id}r`} vira={vira} s={s} />
      {/* reflexo de vidro e luz dourada transbordando */}
      <rect x={x} y={y} width={w} height={h} fill={OURO} opacity={0.18 * luz} />
      <rect x={x} y={y} width={w} height={h} fill="#fffbe8" opacity={0.95 * flash} />
      <path d={`M${x + w * 0.18} ${y + h * 0.9} L${x + w * 0.42} ${y + h * 0.1} M${x + w * 0.34} ${y + h * 0.95} L${x + w * 0.56} ${y + h * 0.2}`} stroke="#fff" strokeWidth={5} opacity={0.18} strokeLinecap="round" />
      <g filter="url(#t2)">
        {/* caixilho */}
        <rect x={x} y={y} width={w} height={h} fill="none" stroke="#9a6444" strokeWidth={12} />
        <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill="none" stroke={L} strokeWidth={4} />
        <path d={`M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h / 2} L${x + w} ${y + h / 2}`} stroke="#9a6444" strokeWidth={7} />
        <rect x={x - 16} y={y + h + 4} width={w + 32} height={14} rx={4} fill="#b47a52" stroke={L} strokeWidth={4} />
        {/* cortininhas */}
        <path d={`M${x - 14} ${y - 12} C${x + 10} ${y + h * 0.4} ${x - 4} ${y + h * 0.7} ${x + 8} ${y + h + 2} L${x - 18} ${y + h + 2} Z`} fill="#e98f72" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d={`M${x + w + 14} ${y - 12} C${x + w - 10} ${y + h * 0.4} ${x + w + 4} ${y + h * 0.7} ${x + w - 8} ${y + h + 2} L${x + w + 18} ${y + h + 2} Z`} fill="#e98f72" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <rect x={x - 26} y={y - 18} width={w + 52} height={10} rx={5} fill="#8a5631" stroke={L} strokeWidth={3} />
      </g>
    </g>
  );
};

/** a família + Jesus + mesinha com a Bíblia (sala). sussurro: bocas mexendo; brilho: aura de Jesus. */
const FamiliaOrando: React.FC<{ a: number; luz: number; id: string }> = ({ a, luz, id }) => {
  const resp = (k: number) => 1 + 0.012 * Math.sin(a * 2.4 + k);
  const sus = (k: number) => 0.08 + 0.14 * Math.abs(Math.sin(a * 8 + k));
  const SA = 1.12, SF = 1.42, SJ = 0.9;
  // (deslocados 50 px pra esquerda: o manto de Jesus não passa de x 850 na tela)
  const XM = 250, XF = 420, XP = 590, XJ = 722, YP = C.pes;
  // mão de Jesus no ombro direito do Carneiro (tela) → coords locais de Jesus
  const ombro: Pt = [XP + 50 * SA * 1.05, YP - 80 * SA * 1.05];
  const maoJ: Pt = [(ombro[0] - XJ) / SJ, (ombro[1] - (YP + 4)) / SJ];
  return (
    <g>
      {/* Jesus: aura dourada atrás */}
      <Glow id={`${id}aj`} cx={XJ} cy={YP - 250} rx={210} ry={260} cor="#ffe39a" op={0.7 * luz} miolo={0.35} />
      <g transform={`translate(${XJ} ${YP + 4}) scale(${SJ} ${f1(SJ * resp(0.5))})`} filter="url(#t2)">
        <Pessoa2 id={`${id}js`} {...JESUS2} expr="sorri" vira={-0.25} maoE={maoJ} maoD={[58, -132]} />
      </g>
      {/* Ovelhinha (esq.) e Carneiro (dir.) ajoelhados, Cordeirinho no meio atrás da mesinha */}
      <g transform={`translate(${XM} ${YP}) scale(${SA} ${f1(SA * resp(1))})`} filter="url(#t2)">
        <Ovelhinha id={`${id}ov`} pose="ajoelhado" expr="reza" vira={0.22} incl={-2} maoE={[2, -96]} maoD={[12, -98]} boca={sus(0)} />
      </g>
      {/* luz da Bíblia atrás do Cordeirinho (o brilho forte fica atrás dele, pra não apagar o rosto) */}
      <Glow id={`${id}gb`} cx={C.biblia[0]} cy={C.biblia[1] - 50} rx={250} ry={170} cor="#ffe39a" op={0.75 * luz} miolo={0.35} />
      <g transform={`translate(${XF} ${YP - 14}) scale(${SF} ${f1(SF * resp(2))})`} filter="url(#t2)">
        <Cordeirinho id={`${id}fi`} pose="pe" expr="reza" vira={0} maoE={FILHO_REF.maos.reza[0]} maoD={FILHO_REF.maos.reza[1]} boca={sus(2)} />
      </g>
      {/* mesinha redonda baixa com a Bíblia aberta */}
      <g filter="url(#t2)">
        <path d={`M${XF - 112} 1206 L${XF - 96} 1252 M${XF + 112} 1206 L${XF + 96} 1252`} stroke={L} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${XF - 112} 1206 L${XF - 96} 1252 M${XF + 112} 1206 L${XF + 96} 1252`} stroke="#9a6444" strokeWidth={7} strokeLinecap="round" />
        <ellipse cx={XF} cy={1196} rx={150} ry={26} fill="#b47a52" stroke={L} strokeWidth={4} />
        <path d={`M${XF - 150} 1196 Q${XF} 1240 ${XF + 150} 1196 L${XF + 150} 1206 Q${XF} 1252 ${XF - 150} 1206 Z`} fill="#8a5631" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <g transform={`translate(${C.biblia[0]} ${C.biblia[1]})`}>
        <BibliaDourada a={a} luz={0.4 * luz} s={0.4} />
      </g>
      <g transform={`translate(${XP} ${YP}) scale(${SA} ${f1(SA * resp(3))})`} filter="url(#t2)">
        <Carneiro id={`${id}ca`} pose="ajoelhado" expr="reza" vira={-0.22} incl={2} maoE={[-12, -98]} maoD={[-2, -96]} boca={sus(1.3)} />
      </g>
      {/* a mão de Jesus por cima do ombro do Carneiro (a manga vem de trás) */}
      {(() => {
        const sh: Pt = [XJ - 46 * SJ, YP + 4 - 222 * SJ];
        const dx = sh[0] - ombro[0], dy = sh[1] - ombro[1], d = Math.hypot(dx, dy);
        const b: Pt = [ombro[0] + (dx / d) * 46, ombro[1] + (dy / d) * 46];
        return (
          <g filter="url(#t2)">
            <path d={`M${f1(b[0])} ${f1(b[1])} L${f1(ombro[0] + dx / d * 8)} ${f1(ombro[1] + dy / d * 8)}`} stroke={L} strokeWidth={34} strokeLinecap="round" />
            <path d={`M${f1(b[0])} ${f1(b[1])} L${f1(ombro[0] + dx / d * 8)} ${f1(ombro[1] + dy / d * 8)}`} stroke="#fffaf0" strokeWidth={26} strokeLinecap="round" />
            <ellipse cx={f1(ombro[0])} cy={f1(ombro[1] + 2)} rx={15} ry={12} fill={PELE.media} stroke={L} strokeWidth={4} />
            <path d={`M${f1(ombro[0] - 12)} ${f1(ombro[1] + 6)} q4 8 10 6 M${f1(ombro[0] - 4)} ${f1(ombro[1] + 9)} q4 7 10 4`} stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          </g>
        );
      })()}
    </g>
  );
};

/** fumaça roxa que sobra quando uma sombra é expulsa (puf que cresce, sobe e some) */
const Puf: React.FC<{ a: number; x: number; y: number; k: number; s?: number; id: string }> = ({ a, x, y, k, s = 1, id }) => {
  if (k <= 0.001 || k >= 1) return null;
  const op = sino(k * 0.9 + 0.1);
  return (
    <g opacity={op} transform={`translate(${f1(x)} ${f1(y - 40 * k * s)}) scale(${f1(s * (0.6 + 0.8 * eo(k)))})`}>
      {Array.from({ length: 6 }, (_, i) => {
        const g = (i / 6) * Math.PI * 2 + 0.4, d = 34 * eo(k);
        const r = 26 - 6 * (i % 2);
        return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d * 0.7)} r={r} fill={i % 2 ? "#4e3d72" : "#5f4b88"} stroke={L} strokeWidth={2.6} />;
      })}
      <circle r={22} fill="#6d58a0" />
      <FumacaRoxa a={a} k={1 - k} s={0.7} n={3} sobe={90} espalha={40} id={`${id}fm`} />
    </g>
  );
};

/** sombras de fora (atrás do telhado, no canto direito e rastejando no quintal) */
const SOMBRAS_FORA: SombraPos[] = [
  { x: 330, y: 905, s: 0.46, vira: 1, pose: "ri", dir: [-160, -260] }, // atrás do telhado, esq.
  { x: 668, y: 915, s: 0.52, vira: -1, pose: "ri", dir: [170, -250] }, // atrás do telhado, dir.
  { x: 975, y: 1300, s: 0.72, vira: -1, pose: "ri", dir: [300, -60] }, // canto direito, atrás da casa
];

export type CasaCorteF9Props = {
  a: number;
  /** luz de cada cômodo 0..1 [sala, quarto, sótão] */
  luz: [number, number, number];
  /** 0..1 a luz explode pelas janelas (raios, anel, clarão) */
  estouro?: number;
  /** 0..1 as sombras são empurradas pra fora e viram fumaça */
  foge?: number;
  id?: string;
};

/** A casa em corte (tela cheia com sangria). Ver CORTE. */
export const CasaCorteF9: React.FC<CasaCorteF9Props> = ({ a, luz, estouro = 0, foge = 0, id = "f9cc" }) => {
  const [ls, lq, lt] = luz.map(c01);
  const lMed = (ls + lq + lt) / 3;
  const ex = c01(estouro);
  const fg = c01(foge);
  const flash = sino(c01(ex / 0.5));
  const T = C.telhado;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={-200} x2={0} y2={1300} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#1a2250" /><stop offset={0.6} stopColor="#2c3872" /><stop offset={1} stopColor="#4f5f98" />
        </linearGradient>
        <linearGradient id={`${id}gr`} x1={0} y1={1280} x2={0} y2={2100} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#46658a" /><stop offset={1} stopColor="#2c4363" />
        </linearGradient>
        <linearGradient id={`${id}pp`} x1={0} y1={C.forro} x2={0} y2={C.rodape} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#f6e4be" /><stop offset={1} stopColor="#efd5a5" />
        </linearGradient>
        {COMODOS.map((_, i) => (
          <radialGradient key={i} id={`${id}rg${i}`} gradientUnits="userSpaceOnUse" cx={C.fontes[i][0]} cy={C.fontes[i][1]} r={Math.max(1, RAIO_LUZ[i] * [ls, lq, lt][i])}>
            <stop offset={0} stopColor="#000" /><stop offset={0.72} stopColor="#000" /><stop offset={1} stopColor="#fff" />
          </radialGradient>
        ))}
        {COMODOS.map((_, i) => (
          <radialGradient key={i} id={`${id}rv${i}`} gradientUnits="userSpaceOnUse" cx={C.fontes[i][0]} cy={C.fontes[i][1]} r={Math.max(1, RAIO_LUZ[i] * [ls, lq, lt][i])}>
            <stop offset={0} stopColor="#fff" /><stop offset={0.72} stopColor="#fff" /><stop offset={1} stopColor="#000" />
          </radialGradient>
        ))}
        {COMODOS.map((d, i) => (
          <mask key={i} id={`${id}mk${i}`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={1480} height={2320}>
            <path d={d} fill={`url(#${id}rg${i})`} />
          </mask>
        ))}
        <mask id={`${id}rvm`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={1480} height={2320}>
          <rect x={-200} y={-200} width={1480} height={2320} fill={`url(#${id}rv0)`} />
        </mask>
        <clipPath id={`${id}sala`}><path d={SALA} /></clipPath>
        <clipPath id={`${id}qt`}><path d={QUARTO} /></clipPath>
        <clipPath id={`${id}st`}><path d={SOTAO} /></clipPath>
      </defs>

      {/* ---------------- céu, estrelas, colinas */}
      <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}ceu)`} />
      {Array.from({ length: 34 }, (_, i) => {
        const x = -40 + hs(i, 61) * 1160, y = 40 + hs(i, 62) * 1150, r = 2 + hs(i, 63) * 7;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(a * (0.9 + hs(i, 64) * 1.5) + i));
        return r > 7 ? <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={tw}><path d={estrela4(r * 1.5)} fill="#fdf3cf" /></g>
          : <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * 0.42)} fill="#fdf3cf" opacity={tw * 0.9} />;
      })}
      {/* lua */}
      <g transform="translate(940 600)">
        <Glow id={`${id}lg`} rx={130} cor="#cfd6ff" op={0.35} />
        <path d="M30 -52 A60 60 0 1 0 54 30 A48 48 0 1 1 30 -52 Z" fill="#f7e9bf" stroke={L} strokeWidth={4} />
      </g>
      <g filter="url(#t2)">
        <path d="M-200 1200 C40 1140 260 1190 520 1170 C760 1150 960 1190 1280 1160 L1280 1400 L-200 1400 Z" fill="#3c4a82" stroke="#2c3766" strokeWidth={3} />
        <path d="M-200 1292 L1280 1292 L1280 2200 L-200 2200 Z" fill={`url(#${id}gr)`} />
        <path d="M-200 1292 L1280 1292" stroke={L} strokeWidth={4} />
      </g>

      {/* ---------------- raios do estouro (atrás da casa, saindo pelo contorno) */}
      {ex > 0.01 && (
        <g opacity={sino(c01(ex * 1.05))} transform={`translate(${C.centro[0]} ${C.centro[1] - 60})`}>
          {Array.from({ length: 18 }, (_, i) => {
            const ang = -90 + (i - 8.5) * 19 + Math.sin(a * 2 + i) * 2;
            const comp = 420 + 760 * eo(ex) * (0.75 + 0.25 * hs(i, 3));
            return <path key={i} transform={`rotate(${f1(ang)})`} d={`M0 -18 L${f1(comp)} -60 L${f1(comp)} 60 L0 18 Z`} fill={i % 2 ? "#fff3c4" : "#ffd36b"} opacity={0.5} />;
          })}
        </g>
      )}

      {/* ---------------- sombras atrás da casa (a casa cobre o corpo) */}
      {SOMBRAS_FORA.map((p, i) => {
        const k = eo(c01(fg * 1.2 - i * 0.08));
        if (k >= 0.99) return null;
        return (
          <g key={i} opacity={1 - k} transform={`translate(${f1(p.x + p.dir[0] * k)} ${f1(p.y + p.dir[1] * k)}) rotate(${f1(p.vira * 25 * k)})`}>
            <Sombra a={a + i * 0.7} pose={p.pose} s={p.s * (1 - 0.4 * k)} vira={p.vira} id={`${id}sf${i}`} brilho={0.25 * lMed} />
          </g>
        );
      })}

      {/* ---------------- interior: paredes do fundo de cada cômodo */}
      <g filter="url(#t2)">
        {/* sala: papel de parede listrado + lambri + piso */}
        <path d={SALA} fill={`url(#${id}pp)`} />
        <g clipPath={`url(#${id}sala)`}>
          {Array.from({ length: 19 }, (_, i) => <rect key={i} x={C.xi0 + 10 + i * 38} y={C.forro} width={14} height={C.rodape - C.forro} fill="#ead09c" opacity={0.6} />)}
          <rect x={C.xi0} y={1120} width={C.xi1 - C.xi0} height={C.rodape - 1120} fill="#c98d5b" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${C.xi0 + 30 + i * 60} 1128 L${C.xi0 + 30 + i * 60} ${C.rodape - 6}`} stroke="#a8703f" strokeWidth={3} />)}
          <path d={`M${C.xi0} 1120 L${C.xi1} 1120`} stroke={L} strokeWidth={4} />
          <rect x={C.xi0} y={1110} width={C.xi1 - C.xi0} height={12} fill="#e2b27e" stroke={L} strokeWidth={3} />
          {/* piso de tábuas em perspectiva */}
          <path d={`M${C.xi0} ${C.rodape} L${C.xi1} ${C.rodape} L${C.xi1} ${C.piso} L${C.xi0} ${C.piso} Z`} fill="#b47a52" />
          {Array.from({ length: 16 }, (_, i) => {
            const xb = C.xi0 + i * 48, xf = C.cx + (xb - C.cx) * 1.12;
            return <path key={i} d={`M${xb} ${C.rodape} L${f1(xf)} ${C.piso}`} stroke="#9a6444" strokeWidth={3} />;
          })}
          <path d={`M${C.xi0} ${C.rodape} L${C.xi1} ${C.rodape}`} stroke={L} strokeWidth={4} />
          {/* tapete */}
          <ellipse cx={420} cy={1238} rx={300} ry={26} fill="#c8513a" stroke={L} strokeWidth={4} />
          <ellipse cx={420} cy={1238} rx={262} ry={18} fill="none" stroke="#f0c768" strokeWidth={3} strokeDasharray="10 8" />
          {/* quadrinho e arandela à direita (atrás de Jesus) */}
          <rect x={560} y={930} width={96} height={76} rx={6} fill="#fff1d2" stroke={L} strokeWidth={4} />
          <path d={`M608 944 L608 994 M590 960 L626 960`} stroke="#c8513a" strokeWidth={6} strokeLinecap="round" />
          <path d={`M790 960 l0 40 M772 960 h36 l-8 -26 h-20 Z`} fill="#fff1d2" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        </g>
        {/* quarto do filho (azul-clarinho com estrelas) */}
        <path d={QUARTO} fill="#cfe3ef" />
        <g clipPath={`url(#${id}qt)`}>
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={`translate(${f1(170 + (i % 3) * 100 + (Math.floor(i / 3) % 2) * 50)} ${f1(700 + Math.floor(i / 3) * 48)})`}><path d={estrela4(9)} fill="#f7d35c" opacity={0.8} /></g>
          ))}
          <rect x={C.xi0} y={818} width={C.cx - C.xi0} height={28} fill="#b47a52" />
          <path d={`M${C.xi0} 818 L${C.cx} 818`} stroke={L} strokeWidth={3.4} />
          {/* caminha */}
          <rect x={222} y={790} width={150} height={40} rx={10} fill="#a9d0ec" stroke={L} strokeWidth={4} />
          <rect x={210} y={770} width={18} height={66} rx={6} fill="#9a6444" stroke={L} strokeWidth={3.4} />
          <rect x={232} y={778} width={46} height={20} rx={9} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
          <path d="M300 792 l6 -8 l6 8 l-6 8 Z M336 804 l5 -7 l5 7 l-5 7 Z" fill="#f7d35c" />
        </g>
        {/* sótão (madeira com caixas e baú) */}
        <path d={SOTAO} fill="#e9caa0" />
        <g clipPath={`url(#${id}st)`}>
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${C.cx + 20 + i * 44} 560 L${C.cx + 20 + i * 44} 846`} stroke="#d4ae80" strokeWidth={4} />)}
          <rect x={C.cx} y={818} width={C.xi1 - C.cx} height={28} fill="#b47a52" />
          <path d={`M${C.cx} 818 L${C.xi1} 818`} stroke={L} strokeWidth={3.4} />
          <rect x={666} y={778} width={58} height={44} rx={4} fill="#d9a066" stroke={L} strokeWidth={3.4} />
          <rect x={700} y={796} width={64} height={30} rx={4} fill="#c58a52" stroke={L} strokeWidth={3.4} />
          <path d="M666 794 L724 794 M700 810 L764 810" stroke={L} strokeWidth={2.4} opacity={0.5} />
        </g>
      </g>

      {/* janelas do fundo (noite + rostos rindo) */}
      <JanelaDentro a={a} j={C.janelas[0]} luz={ls} flash={flash} foge={fg} id={`${id}j0`} vira={1} />
      <JanelaDentro a={a + 0.4} j={C.janelas[1]} luz={ls} flash={flash} foge={c01(fg * 1.1 - 0.05)} id={`${id}j1`} vira={-1} s={0.34} />
      <JanelaDentro a={a + 0.8} j={C.janelas[2]} luz={lq} flash={flash} foge={c01(fg * 1.15 - 0.1)} id={`${id}j2`} vira={1} s={0.22} />
      {/* janela redonda do sótão */}
      {(() => {
        const R = C.redonda, k = eo(c01(fg * 1.2 - 0.12));
        return (
          <g>
            <clipPath id={`${id}rdc`}><circle cx={R.cx} cy={R.cy} r={R.r} /></clipPath>
            <circle cx={R.cx} cy={R.cy} r={R.r} fill="#26305a" />
            <g clipPath={`url(#${id}rdc)`}>
              {k < 0.98 && (
                <g opacity={1 - k} transform={`translate(${f1(R.cx + 73 * 0.22 * (1 - 0.7 * k) * -1)} ${f1(R.cy + 14 + 459 * 0.22 * (1 - 0.7 * k))})`}>
                  <Sombra a={a + 1.3} pose="ri" s={0.22 * (1 - 0.7 * k)} vira={-1} id={`${id}rds`} aura={0.6} />
                </g>
              )}
            </g>
            <circle cx={R.cx} cy={R.cy} r={R.r} fill={OURO} opacity={0.18 * lt} />
            <circle cx={R.cx} cy={R.cy} r={R.r} fill="#fffbe8" opacity={0.95 * flash} />
            <g filter="url(#t2)">
              <circle cx={R.cx} cy={R.cy} r={R.r} fill="none" stroke="#9a6444" strokeWidth={10} />
              <circle cx={R.cx} cy={R.cy} r={R.r + 7} fill="none" stroke={L} strokeWidth={4} />
              <path d={`M${R.cx - R.r} ${R.cy} L${R.cx + R.r} ${R.cy} M${R.cx} ${R.cy - R.r} L${R.cx} ${R.cy + R.r}`} stroke="#9a6444" strokeWidth={6} />
            </g>
          </g>
        );
      })()}

      {/* lampião pendurado no sótão */}
      <g filter="url(#t2)">
        <path d={`M748 ${f1(tetoY(748))} L748 752`} stroke={L} strokeWidth={3} />
        <path d="M734 752 h28 l4 34 h-36 Z" fill="#e2b65a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      </g>

      {/* mesinha vazia no escuro (antes da luz): a família ainda não está */}
      {ls < 0.999 && (
        <g filter="url(#t2)" opacity={1}>
          <ellipse cx={420} cy={1196} rx={150} ry={26} fill="#b47a52" stroke={L} strokeWidth={4} />
          <path d="M270 1196 Q420 1240 570 1196 L570 1206 Q420 1252 270 1206 Z" fill="#8a5631" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M308 1206 L324 1252 M532 1206 L516 1252" stroke={L} strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
      {/* ---------------- a família (só aparece onde a luz da sala chegou) */}
      <g mask={`url(#${id}rvm)`}>
        <FamiliaOrando a={a} luz={ls} id={`${id}fa`} />
      </g>

      {/* ---------------- escuro frio (some onde a luz chega) */}
      {COMODOS.map((d, i) => {
        const l = [ls, lq, lt][i];
        if (l >= 0.999) return null;
        return (
          <g key={i} mask={`url(#${id}mk${i})`}>
            <path d={d} fill="#121735" opacity={0.8} />
            <path d={d} fill="#3b2463" opacity={0.18} />
          </g>
        );
      })}
      {/* luar frio entrando pelas janelas (no escuro) */}
      {ls < 0.99 && (
        <g opacity={0.5 * (1 - ls)}>
          {C.janelas.slice(0, 2).map((j, i) => (
            <path key={i} d={`M${j.x} ${j.y + j.h} L${j.x + j.w} ${j.y + j.h} L${j.x + j.w + 70} ${C.piso} L${j.x + 30} ${C.piso} Z`} fill="#9fb8ff" opacity={0.14} />
          ))}
        </g>
      )}

      {/* ---------------- luz quente por cômodo */}
      <g clipPath={`url(#${id}sala)`}>
        <Glow id={`${id}gs`} cx={C.biblia[0]} cy={C.biblia[1] - 40} rx={520 * eo(ls)} ry={340 * eo(ls) + 1} cor="#ffd36b" op={0.42 * ls} miolo={0.3} />
      </g>
      <g clipPath={`url(#${id}qt)`}><Glow id={`${id}gq`} cx={330} cy={790} rx={300 * eo(lq) + 1} ry={200 * eo(lq) + 1} cor="#ffd36b" op={0.5 * lq} miolo={0.3} /></g>
      <g clipPath={`url(#${id}st)`}><Glow id={`${id}gt`} cx={700} cy={780} rx={300 * eo(lt) + 1} ry={200 * eo(lt) + 1} cor="#ffd36b" op={0.5 * lt} miolo={0.3} /></g>
      {/* chama do lampião acende com o sótão */}
      {lt > 0.01 && <Glow id={`${id}lp`} cx={748} cy={772} rx={50} cor="#ffe39a" op={lt} miolo={0.4} />}
      {/* poeira de luz subindo */}
      {lMed > 0.01 && Array.from({ length: 16 }, (_, i) => {
        const ph = fr(a * 0.12 + hs(i, 81));
        const x = C.xi0 + 30 + hs(i, 82) * (C.xi1 - C.xi0 - 60) + Math.sin(a + i) * 10;
        const y = 1240 - ph * 620;
        const tw = 0.3 + 0.7 * Math.abs(Math.sin(a * 2.2 + i * 1.7));
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={lMed * tw * sino(ph)}><Cintila r={6 + 6 * tw} cor={OURO_C} /></g>;
      })}

      {/* ---------------- a ESTRUTURA em corte (paredes, laje, telhado, fundação) — por cima de tudo de dentro */}
      <g filter="url(#t2)">
        {/* poste do sótão */}
        <rect x={C.cx - 8} y={C.apice[1]} width={16} height={C.laje - C.apice[1]} fill="#9a6444" stroke={L} strokeWidth={3.4} />
        {/* paredes laterais */}
        <rect x={C.x0} y={C.laje} width={C.xi0 - C.x0} height={C.base - C.laje} fill="#f6ead2" stroke={L} strokeWidth={4} />
        <rect x={C.xi1} y={C.laje} width={C.x1 - C.xi1} height={C.base - C.laje} fill="#f6ead2" stroke={L} strokeWidth={4} />
        {/* laje (forro da sala / piso do sótão) */}
        <rect x={C.x0} y={C.laje} width={C.x1 - C.x0} height={C.forro - C.laje} fill="#b98557" stroke={L} strokeWidth={4} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${C.x0 + 40 + i * 76} ${C.laje + 4} l18 ${C.forro - C.laje - 8}`} stroke="#9a6444" strokeWidth={3} />)}
        {/* piso da sala (corte) */}
        <rect x={C.x0} y={C.piso} width={C.x1 - C.x0} height={C.base - C.piso} fill="#9a6444" stroke={L} strokeWidth={4} />
        {/* fundação de pedra */}
        <rect x={C.x0 - 12} y={C.base} width={C.x1 - C.x0 + 24} height={28} rx={6} fill="#a7a3b3" stroke={L} strokeWidth={4} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${C.x0 + 40 + i * 86} ${C.base + 3} l0 22`} stroke={L} strokeWidth={3} />)}
        {/* telhado em corte (telhas terracota com espessura) */}
        <path d={`M${T.e[0]} ${T.e[1]} L${T.topo[0]} ${T.topo[1]} L${T.d[0]} ${T.d[1]} L${T.d[0] - 30} ${T.d[1]} L${C.cx} ${C.apice[1] - 6} L${T.e[0] + 30} ${T.e[1]} Z`}
          fill="#d0694a" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={`M${T.e[0] + 12} ${T.e[1] - 14} L${T.topo[0]} ${T.topo[1] + 14} L${T.d[0] - 12} ${T.d[1] - 14}`} fill="none" stroke="#a54a30" strokeWidth={4} strokeDasharray="22 14" />
        <path d={`M${C.xi0} ${C.laje} L${C.cx} ${C.apice[1]} L${C.xi1} ${C.laje}`} fill="none" stroke={L} strokeWidth={4} />
        {/* chaminé */}
        <path d="M742 760 L742 640 L790 640 L790 800 Z" fill="#c4563e" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <rect x={734} y={628} width={64} height={18} rx={4} fill="#a54a30" stroke={L} strokeWidth={4} />
      </g>
      {/* fumacinha da chaminé */}
      {Array.from({ length: 4 }, (_, i) => {
        const ph = fr(a * 0.35 + i / 4);
        return <circle key={i} cx={f1(770 + ph * 60 + Math.sin(ph * 6 + i) * 8)} cy={f1(612 - ph * 150)} r={f1(12 + 18 * ph)} fill="#c9cde6" opacity={0.45 * sino(ph)} />;
      })}

      {/* ---------------- sombra rastejando no quintal (vem chegando; foge no estouro) */}
      {(() => {
        const k = eo(c01(fg * 1.1));
        if (k >= 0.99) return null;
        return (
          <g opacity={1 - k} transform={`translate(${f1(-80 - 240 * k)} 1560) scale(0.9)`}>
            <SombraRasteja a={a} k={0.75 + 0.05 * Math.sin(a * 2)} comprimento={480} id={`${id}rj`} />
          </g>
        );
      })()}
      {/* fumaça que sobra das sombras expulsas */}
      {fg > 0.001 && (
        <g>
          {[...C.janelas.map((j) => [j.x + j.w / 2, j.y + j.h / 2] as Pt), [C.redonda.cx, C.redonda.cy] as Pt,
            ...SOMBRAS_FORA.map((p) => [p.x + p.dir[0] * 0.5, p.y - 470 * p.s + p.dir[1] * 0.5] as Pt), [200, 1500] as Pt].map(([x, y], i) => (
            <Puf key={i} a={a} x={x} y={y} k={c01(fg * 1.25 - i * 0.03)} s={i < 4 ? 0.7 : 1.2} id={`${id}pf${i}`} />
          ))}
        </g>
      )}

      {/* ---------------- anel de luz e brilhos voando pra fora */}
      {ex > 0.01 && ex < 1 && (
        <g>
          <ellipse cx={C.centro[0]} cy={C.centro[1]} rx={f1(200 + 700 * eo(ex))} ry={f1(170 + 640 * eo(ex))} fill="none" stroke="#fff3c4" strokeWidth={f1(30 * (1 - ex) + 2)} opacity={1 - ex} />
          <ellipse cx={C.centro[0]} cy={C.centro[1]} rx={f1(160 + 560 * eo(ex))} ry={f1(140 + 500 * eo(ex))} fill="none" stroke={OURO} strokeWidth={f1(14 * (1 - ex) + 1)} opacity={0.8 * (1 - ex)} />
          {Array.from({ length: 14 }, (_, i) => {
            const g = (i / 14) * Math.PI * 2 + 0.2, d = 180 + 620 * eo(ex) * (0.7 + 0.3 * hs(i, 5));
            return <g key={i} transform={`translate(${f1(C.centro[0] + Math.cos(g) * d)} ${f1(C.centro[1] + Math.sin(g) * d * 0.9)}) rotate(${f1(a * 200 + i * 30)})`} opacity={1 - ex}><Cintila r={18 + 10 * hs(i, 6)} cor={OURO_C} /></g>;
          })}
        </g>
      )}
    </g>
  );
};

// ================================================================== CTA: CELULAR DESENHADO
/** carinha de ovelha (avatar). Centro na origem, raio r. */
const AvatarOvelha: React.FC<{ r?: number; fundo?: string; la?: string }> = ({ r = 30, fundo = "#f6c9a0", la = "#fffaf0" }) => {
  const s = r / 30;
  return (
    <g>
      <circle r={r} fill={fundo} stroke={L} strokeWidth={3.4} />
      <g transform={`scale(${f1(s)})`}>
        {[-14, 0, 14].map((x, i) => <circle key={i} cx={x} cy={-14} r={9} fill={la} stroke={L} strokeWidth={2.6} />)}
        <ellipse cx={0} cy={4} rx={15} ry={14} fill={la} stroke={L} strokeWidth={2.6} />
        <circle cx={-5} cy={2} r={2.4} fill={L} /><circle cx={5} cy={2} r={2.4} fill={L} />
        <path d="M-4 10 q4 4 8 0" stroke={L} strokeWidth={2} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/** ícone coração de contorno (centro na origem) */
const CoracaoIcone: React.FC<{ s?: number; cheio?: number }> = ({ s = 1, cheio = 0 }) => (
  <g transform={`scale(${f1(s * (1 + 0.25 * sino(cheio * 1.4)))})`}>
    <path d="M0 14 C-16 4 -20 -6 -15 -12 C-10 -18 -2 -16 0 -9 C2 -16 10 -18 15 -12 C20 -6 16 4 0 14 Z" fill={cheio > 0.3 ? "#e8574d" : "none"} stroke={L} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

export const CEL9 = { x0: 178, x1: 722, y0: 452, y1: 1282, cx: 450, tela: { x0: 196, x1: 704, y0: 470, y1: 1264 } } as const;

export type CelularF9Props = {
  a: number;
  /** quantas letras de "EU QUERO" já foram digitadas (0..8, fracionário ok) */
  digita: number;
  /** tempo do pop do comentário (coração) */
  pop: number;
  /** 0..1 o celular entra (sobe de baixo) */
  entra?: number;
  /** notificação do direct cai do topo da tela neste tempo */
  notif?: number;
  /** prints REAIS do app (public/curtos/09-portas/app/<src>.png): cada um entra no seu tempo */
  telas?: TelaApp[];
  id?: string;
};
export type TelaApp = { src: string; de: number };

/** print real do app, 1170×2532: largura da tela do celular, rola devagar pra cima enquanto está na tela */
const PRINT_H = 2532 / 1170;
const TelasApp: React.FC<{ a: number; telas: TelaApp[]; x0: number; y0: number; w: number; h: number }> = ({ a, telas, x0, y0, w, h }) => {
  if (a < telas[0].de) return null;
  let i = 0;
  for (let j = 0; j < telas.length; j++) if (a >= telas[j].de) i = j;
  const tr = (j: number) => eo((a - telas[j].de) / 0.24);
  const img = (j: number, dx: number, dy: number) => {
    const rola = -Math.min(70, Math.max(0, a - telas[j].de - 0.1) * 110);
    return (
      <g key={j} transform={`translate(${f1(dx)} ${f1(dy)})`}>
        <rect x={x0} y={y0} width={w} height={h} fill="#ffffff" />
        <image href={staticFile(`curtos/09-portas/app/${telas[j].src}.png`)} x={x0} y={y0 + 46 + rola} width={w} height={w * PRINT_H} />
        <rect x={x0} y={y0} width={w} height={46} fill="#ffffff" />
        {/* sombra na borda de quem entra por cima */}
        {j > 0 && dx > 0.5 && <rect x={x0 - 18} y={y0} width={18} height={h} fill="#000" opacity={0.12} />}
      </g>
    );
  };
  // 1ª tela sobe de baixo (o app abre); as outras deslizam da direita (arrastando o dedo)
  if (i === 0) return img(0, 0, (1 - tr(0)) * h);
  return (
    <g>
      {img(i - 1, -tr(i) * w * 0.3, 0)}
      {img(i, (1 - tr(i)) * w, 0)}
      {tr(i) < 1 && <rect x={x0} y={y0} width={w} height={h} fill="#000" opacity={0.08 * tr(i)} pointerEvents="none" transform={`translate(${f1(-tr(i) * w * 0.3)} 0)`} />}
    </g>
  );
};

/** notificação do direct (estilo iOS) caindo do topo da tela */
const NotifDM: React.FC<{ a: number; de: number; x0: number; y0: number; w: number }> = ({ a, de, x0, y0, w }) => {
  const k = eo((a - de) / 0.26);
  if (k <= 0.001) return null;
  const y = y0 + 52 - (1 - k) * 170;
  return (
    <g transform={`translate(0 ${f1(y)})`}>
      <rect x={x0 + 16} y={6} width={w - 32} height={118} rx={28} fill="#000" opacity={0.16} />
      <rect x={x0 + 14} y={0} width={w - 28} height={118} rx={28} fill="#f7f4ef" stroke="#d9cdb8" strokeWidth={2.4} />
      {/* ícone: livro do app */}
      <rect x={x0 + 34} y={22} width={74} height={74} rx={18} fill="#1d1d1f" />
      <path d={`M${x0 + 47} 44 q12 -6 24 0 v32 q-12 -6 -24 0 Z M${x0 + 71} 44 q12 -6 24 0 v32 q-12 -6 -24 0 Z`} fill="none" stroke="#fff" strokeWidth={3.4} strokeLinejoin="round" />
      <text x={x0 + 126} y={48} fontFamily="Liberation Sans, Arial, sans-serif" fontWeight={800} fontSize={27} fill="#1d1d1f">Bíblia Contada</text>
      <text x={x0 + 126} y={86} fontFamily="Liberation Sans, Arial, sans-serif" fontWeight={500} fontSize={25} fill="#3b3b40">A Bíblia inteira explicada</text>
      <text x={x0 + w - 40} y={48} textAnchor="end" fontFamily="Liberation Sans, Arial, sans-serif" fontSize={21} fill="#8a8a90">agora</text>
    </g>
  );
};

/** Celular grande desenhado (estilo do canal): post com a casa dourada + comentários; "EU QUERO" sendo digitado, pop com coração. */
export const CelularF9: React.FC<CelularF9Props> = ({ a, digita, pop, entra = 1, notif, telas, id = "f9cel" }) => {
  const P = CEL9, S = P.tela;
  const W = S.x1 - S.x0;
  const txt = "EU QUERO";
  const n = Math.max(0, Math.min(txt.length, Math.floor(digita + 0.0001)));
  const vis = txt.slice(0, n);
  const kp = a < pop ? 0 : c01((a - pop) / 0.4);
  const popS = a < pop ? 1 : 1 + 0.16 * Math.sin(Math.PI * c01((a - pop) / 0.3)) * (1 - c01((a - pop) / 0.5));
  const cursor = n < txt.length && Math.floor(a * 3.4) % 2 === 0;
  const tamT = 58;
  const yC = S.y0 + 712; // centro da linha do comentário novo
  const sobe = (1 - eo(entra)) * 1100;
  return (
    <g transform={`translate(0 ${f1(sobe)}) rotate(${f1(-2.5 + 1.1 * Math.sin(a * 1.3))} ${P.cx} 860) translate(0 ${f1(11 * Math.sin(a * 1.9))})`}>
      <defs>
        <clipPath id={`${id}tl`}><rect x={S.x0} y={S.y0} width={W} height={S.y1 - S.y0} rx={46} /></clipPath>
        <clipPath id={`${id}im`}><rect x={S.x0} y={S.y0 + 112} width={W} height={360} /></clipPath>
      </defs>
      {/* sombra, corpo e brilho do aparelho */}
      <rect x={P.x0 + 16} y={P.y0 + 22} width={P.x1 - P.x0} height={P.y1 - P.y0} rx={66} fill={COR.tinta} opacity={0.28} />
      <g filter="url(#t2)">
        <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} rx={66} fill="#2e2230" stroke={L} strokeWidth={6} />
        <rect x={P.x1 - 2} y={P.y0 + 190} width={10} height={90} rx={4} fill="#2e2230" stroke={L} strokeWidth={3} />
      </g>
      <g clipPath={`url(#${id}tl)`}>
        <rect x={S.x0} y={S.y0} width={W} height={S.y1 - S.y0} fill="#fffaf0" />
        {/* barra de status */}
        <rect x={S.x0 + 34} y={S.y0 + 16} width={50} height={12} rx={6} fill={L} opacity={0.7} />
        <rect x={S.x1 - 80} y={S.y0 + 14} width={44} height={16} rx={5} fill="none" stroke={L} strokeWidth={2.6} opacity={0.7} />
        <rect x={S.x1 - 77} y={S.y0 + 17} width={26} height={10} rx={3} fill={L} opacity={0.7} />
        {/* cabeçalho do post */}
        <g transform={`translate(${S.x0 + 42} ${S.y0 + 76})`}><AvatarOvelha r={26} /></g>
        <circle cx={S.x0 + 42} cy={S.y0 + 76} r={31} fill="none" stroke="#e8574d" strokeWidth={3.4} />
        <rect x={S.x0 + 84} y={S.y0 + 64} width={170} height={14} rx={7} fill={L} opacity={0.55} />
        <rect x={S.x0 + 84} y={S.y0 + 86} width={96} height={10} rx={5} fill={L} opacity={0.25} />
        {[0, 1, 2].map((i) => <circle key={i} cx={S.x1 - 54 + i * 12} cy={S.y0 + 76} r={3.6} fill={L} opacity={0.6} />)}
        {/* imagem do post: a casa dourada com a cúpula (o próprio vídeo) */}
        <g clipPath={`url(#${id}im)`}>
          <g transform={`translate(${S.x0 + W / 2} ${S.y0 + 112 + 180}) scale(0.62) translate(-680 -1010)`}>
            <ExteriorCasa9 a={a} id={`${id}ex`} dourada={1} cupula={1} frio={0.4} janelas={[1, 1, 1]} />
          </g>
          {/* coração grande do toque duplo no pop */}
          {kp > 0 && kp < 1 && (
            <g transform={`translate(${S.x0 + W / 2} ${S.y0 + 290}) scale(${f1(1.6 * (0.5 + 0.7 * eo(kp / 0.4)) * (1 - 0.2 * c01((kp - 0.6) / 0.4)))})`} opacity={1 - c01((kp - 0.7) / 0.3)}>
              <Coracao s={1} cor="#ffffff" />
            </g>
          )}
        </g>
        <path d={`M${S.x0} ${S.y0 + 472} L${S.x1} ${S.y0 + 472}`} stroke={L} strokeWidth={3} opacity={0.4} />
        {/* ícones */}
        <g transform={`translate(${S.x0 + 40} ${S.y0 + 506})`}><CoracaoIcone s={1.15} cheio={kp} /></g>
        <g transform={`translate(${S.x0 + 92} ${S.y0 + 506})`}>
          <path d="M-14 -12 h28 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-14 l-10 8 v-8 h-4 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6 Z" fill="none" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        </g>
        <g transform={`translate(${S.x0 + 142} ${S.y0 + 506})`}>
          <path d="M-16 -2 L16 -14 L6 16 L0 4 Z M0 4 L16 -14" fill="none" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        </g>
        <path d={`M${S.x1 - 46} ${S.y0 + 492} h22 v30 l-11 -8 l-11 8 Z`} fill="none" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        <rect x={S.x0 + 26} y={S.y0 + 538} width={150} height={13} rx={6} fill={L} opacity={0.5} />
        {/* comentários antigos (rabiscos) */}
        {[[S.y0 + 590, "#cfe3ef", 240], [S.y0 + 646, "#f4c9c0", 190]].map(([y, c, wd], i) => (
          <g key={i}>
            <g transform={`translate(${S.x0 + 46} ${y})`}><AvatarOvelha r={21} fundo={c as string} /></g>
            <rect x={S.x0 + 80} y={(y as number) - 14} width={90} height={11} rx={5} fill={L} opacity={0.5} />
            <rect x={S.x0 + 80} y={(y as number) + 4} width={wd as number} height={11} rx={5} fill={L} opacity={0.22} />
          </g>
        ))}
        {/* COMENTÁRIO NOVO: "EU QUERO" */}
        <g transform={`translate(${S.x0 + W / 2} ${yC}) scale(${f1(popS)}) translate(${-(S.x0 + W / 2)} ${-yC})`}>
          <rect x={S.x0 + 14} y={yC - 50} width={W - 28} height={100} rx={26} fill={kp > 0 ? "#fff0bf" : "#f3ece0"} stroke={kp > 0 ? OURO_E : "#d9cdb8"} strokeWidth={3.4} />
          <g transform={`translate(${S.x0 + 60} ${yC})`}><AvatarOvelha r={30} fundo="#a9d0ec" /></g>
          <text x={S.x0 + 106} y={yC + tamT * 0.36} fontFamily={FONTE.titulo} fontSize={tamT} fill={COR.tinta} letterSpacing={1.5}>{vis}</text>
          {cursor && (() => {
            const xc = S.x0 + 110 + vis.length * tamT * 0.5 + (vis.includes(" ") ? -8 : 0);
            return <rect x={xc} y={yC - 26} width={5} height={52} rx={2} fill="#e8574d" />;
          })()}
          {/* coraçãozinho do comentário */}
          <g transform={`translate(${S.x1 - 52} ${yC}) scale(${f1(kp >= 1 ? 1 + 0.16 * Math.abs(Math.sin(a * 4.4)) : 1)})`}><CoracaoIcone s={1.2} cheio={kp} /></g>
        </g>
        {telas && telas.length > 0 && <TelasApp a={a} telas={telas} x0={S.x0} y0={S.y0} w={W} h={S.y1 - S.y0} />}
        {notif !== undefined && (!telas || a < telas[0].de + 0.12) && <NotifDM a={a} de={notif} x0={S.x0} y0={S.y0} w={W} />}
      </g>
      {/* corações subindo do comentário (fora do recorte: escapam do celular) */}
      {kp > 0 && [0, 1, 2, 3].map((i) => {
        const t = c01((a - pop - i * 0.08) / 0.9);
        if (t <= 0 || t >= 1) return null;
        const x = S.x1 - 52 + Math.sin(t * 6 + i * 2) * 26 + (i - 1.5) * 18, y = yC - 30 - t * (260 + 40 * i);
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((i - 1.5) * 12)})`} opacity={sino(t)}><Coracao s={0.42 + 0.12 * (i % 2)} /></g>;
      })}
      {/* ilha e borda */}
      <rect x={P.cx - 56} y={S.y0 + 10} width={112} height={26} rx={13} fill="#2e2230" />
      <rect x={S.x0} y={S.y0} width={W} height={S.y1 - S.y0} rx={46} fill="none" stroke={L} strokeWidth={4} />
      {/* reflexo do vidro */}
      <path d={`M${S.x0 + 30} ${S.y0 + 260} L${S.x0 + 200} ${S.y0 + 90}`} stroke="#fff" strokeWidth={14} opacity={0.12} strokeLinecap="round" />
    </g>
  );
};

/** livro DOURADO fechado com o título (centro na origem; ≈ 260×330). a = tempo (brilho que passa). */
const LivroDourado: React.FC<{ a: number; id: string }> = ({ a, id }) => {
  const w = 252, h = 326;
  const faixa = fr(a * 0.45);
  return (
    <g>
      <defs>
        <clipPath id={`${id}cp`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} /></clipPath>
        <linearGradient id={`${id}lg`} x1={0} y1={-h / 2} x2={0} y2={h / 2} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#ffd970" /><stop offset={1} stopColor="#eab13c" />
        </linearGradient>
      </defs>
      {/* páginas (lombada de folhas) */}
      <rect x={-w / 2 + 12} y={-h / 2 + 10} width={w} height={h} rx={14} fill="#fffaf0" stroke={L} strokeWidth={4} />
      {[4, 8, 12].map((d) => <path key={d} d={`M${w / 2 + 12 - d * 0.2} ${-h / 2 + 18} L${w / 2 + 12 - d * 0.2} ${h / 2 + 4}`} stroke={L} strokeWidth={1.6} opacity={0.3} />)}
      {/* capa */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={`url(#${id}lg)`} stroke={L} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={30} height={h} rx={10} fill="#d99a2b" stroke={L} strokeWidth={4} />
      <rect x={-w / 2 + 44} y={-h / 2 + 16} width={w - 60} height={h - 32} rx={10} fill="none" stroke="#a8721c" strokeWidth={3.4} />
      {/* cruz */}
      <g transform={`translate(${15} ${-h / 2 + 68})`}>
        <rect x={-7} y={-30} width={14} height={60} rx={3} fill="#fff3c4" stroke="#a8721c" strokeWidth={3} />
        <rect x={-22} y={-16} width={44} height={14} rx={3} fill="#fff3c4" stroke="#a8721c" strokeWidth={3} />
      </g>
      {/* título */}
      {[["A BÍBLIA", 44, 16], ["INTEIRA", 50, 66], ["EXPLICADA", 40, 112]].map(([t, tam, y], i) => (
        <text key={i} x={15} y={y as number} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam as number} fill="#6b2a1f" letterSpacing={1}>{t}</text>
      ))}
      {/* brilho que passa */}
      <g clipPath={`url(#${id}cp)`}>
        <path d={`M${f1(-w + faixa * 2.4 * w)} ${-h / 2 - 20} l60 0 l-120 ${h + 40} l-60 0 Z`} fill="#fffbe8" opacity={0.5} />
      </g>
    </g>
  );
};

/** bolha de DIRECT subindo com o livro dourado. Centro em (x, y); k 0..1 = sobe (de y0 com escala .2 até y com escala 1). */
export const BolhaDMF9: React.FC<{ a: number; k: number; x: number; y: number; y0: number; id?: string }> = ({ a, k, x, y, y0, id = "f9dm" }) => {
  if (k <= 0.001) return null;
  const e = c01(k);
  const back = (t: number) => { const c = 1.9, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
  const s = mix(0.2, 1, back(e));
  const yy = mix(y0, y, eo(e));
  const w = 470, h = 470;
  return (
    <g transform={`translate(${f1(x)} ${f1(yy + 9 * Math.sin(a * 2.1))}) rotate(${f1(1.2 * Math.sin(a * 1.5))}) scale(${f1(s)})`}>
      {/* raios e glow atrás */}
      <Glow id={`${id}gl`} rx={360} ry={360} cor="#ffe39a" op={0.75 + 0.2 * Math.sin(a * 3.4)} miolo={0.35} />
      <g transform={`rotate(${f1(a * 32)})`} opacity={0.5 + 0.2 * Math.sin(a * 2.6)}>
        {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -14 L330 -46 L330 46 L0 14 Z" fill="#fff3c4" opacity={0.5} />)}
      </g>
      {/* bolha */}
      <path d={`M${-w / 2 + 40} ${h / 2 - 2} L${-w / 2 + 20} ${h / 2 + 46} L${-w / 2 + 96} ${h / 2 - 2} Z`} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={56} fill="#fffaf0" stroke={L} strokeWidth={5} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={48} fill="none" stroke={OURO} strokeWidth={5} />
      <path d={`M${-w / 2 + 42} ${h / 2 - 5} L${-w / 2 + 92} ${h / 2 - 5}`} stroke="#fffaf0" strokeWidth={9} />
      {/* aviãozinho do direct */}
      <g transform={`translate(${-w / 2 + 52} ${-h / 2 + 52})`}>
        <circle r={30} fill="#e8574d" stroke={L} strokeWidth={4} />
        <path d="M-15 -1 L15 -12 L6 14 L0 3 Z M0 3 L15 -12" fill="#fffaf0" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
      </g>
      <Glow id={`${id}gl2`} cy={20} rx={190} ry={210} cor="#ffd36b" op={0.5 + 0.25 * Math.abs(Math.sin(a * 3.4))} miolo={0.3} />
      {/* brilho girando logo atrás do livro */}
      <g transform={`translate(0 28) rotate(${f1(-a * 45)})`} opacity={0.75}>
        {Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -10 L205 -26 L205 26 L0 10 Z" fill="#fff6d0" opacity={0.55} />)}
      </g>
      {/* livro pulsa devagar e balança */}
      <g transform={`translate(0 28) rotate(${f1(-4 + 2.5 * Math.sin(a * 1.8))}) scale(${f1(1 + 0.04 * Math.sin(a * 3.4))})`}><LivroDourado a={a} id={`${id}lv`} /></g>
      {/* cintilas subindo do livro */}
      {Array.from({ length: 7 }, (_, i) => {
        const ph = fr(a * 0.6 + i / 7);
        const px = (hs(i, 21) - 0.5) * 300 + Math.sin(a * 2 + i) * 14, py = 150 - ph * 380;
        return <g key={`s${i}`} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(a * 90 + i * 40)})`} opacity={sino(ph)}><Cintila r={8 + 6 * hs(i, 22)} cor={OURO_C} /></g>;
      })}
      {[[-180, -120, 0], [170, -170, 1.2], [190, 120, 2.4], [-170, 160, 3.6], [0, -205, 4.8]].map(([px, py, ph], i) => {
        const tw = Math.abs(Math.sin(a * 2.6 + ph));
        return <g key={i} transform={`translate(${px} ${py}) rotate(${f1(a * 40 + i * 20)})`} opacity={0.4 + 0.6 * tw}><Cintila r={12 + 10 * tw} cor={OURO_C} /></g>;
      })}
    </g>
  );
};

/** fundo quente do CTA: degradê dourado, raios girando devagar, poeira de luz */
export const FundoCTAF9: React.FC<{ a: number; id?: string }> = ({ a, id = "f9fd" }) => (
  <g>
    <defs>
      <radialGradient id={`${id}rg`} cx={450} cy={820} r={1100} gradientUnits="userSpaceOnUse">
        <stop offset={0} stopColor="#fff1c9" /><stop offset={0.45} stopColor="#f3c87a" /><stop offset={1} stopColor="#b8703c" />
      </radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}rg)`} />
    <g transform={`translate(450 860) rotate(${f1(a * 5)})`} opacity={0.5}>
      {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 -30 L1300 -170 L1300 170 L0 30 Z" fill="#fff6d8" opacity={i % 2 ? 0.35 : 0.6} />)}
    </g>
    {/* papel de parede listrado bem suave nas bordas */}
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-40 + i * 84} y={-300} width={26} height={2520} fill="#fff6d8" opacity={0.08} />)}
    {Array.from({ length: 22 }, (_, i) => {
      const ph = fr(a * 0.08 + hs(i, 91));
      const x = 40 + hs(i, 92) * 1000 + Math.sin(a * 0.8 + i) * 14, y = 1700 - ph * 1500;
      const tw = 0.3 + 0.7 * Math.abs(Math.sin(a * 2 + i * 1.9));
      return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={tw * sino(ph)}><Cintila r={7 + 7 * tw} cor="#fffbe8" /></g>;
    })}
  </g>
);

/** traços de impacto (porta batendo) em volta de um retângulo: k 0..1 */
export const BatidaF9: React.FC<{ k: number; x0: number; x1: number; y0: number; y1: number }> = ({ k, x0, x1, y0, y1 }) => {
  if (k <= 0 || k >= 1) return null;
  const e = eo(k), op = 1 - k;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const raios: [number, number][] = [[-1, -0.6], [-1, 0], [-1, 0.6], [1, -0.6], [1, 0], [1, 0.6], [-0.5, -1], [0, -1], [0.5, -1]];
  return (
    <g opacity={op}>
      {raios.map(([dx, dy], i) => {
        const px = cx + dx * ((x1 - x0) / 2 + 8), py = cy + dy * ((y1 - y0) / 2 + 8);
        const l0 = 6 + 18 * e, l1 = 22 + 40 * e;
        const n = Math.hypot(dx, dy);
        return <path key={i} d={`M${f1(px + (dx / n) * l0)} ${f1(py + (dy / n) * l0)} L${f1(px + (dx / n) * l1)} ${f1(py + (dy / n) * l1)}`} stroke="#fff3c4" strokeWidth={6} strokeLinecap="round" />;
      })}
      {/* poeira na soleira */}
      {Array.from({ length: 7 }, (_, i) => {
        const g = Math.PI + (i / 6) * Math.PI, d = 30 + 60 * e;
        return <circle key={i} cx={f1(cx + Math.cos(g) * d * 1.4)} cy={f1(y1 - 4 + Math.sin(g) * d * 0.25)} r={f1(10 + 10 * e)} fill="#c9c3d6" opacity={0.7} stroke={L} strokeWidth={2} />;
      })}
    </g>
  );
};

/** sombrinhas rindo no quintal (F1, porta fechada): posições de tela, escala e para onde olham */
export const SOMBRINHAS_F9: { x: number; y: number; s: number; vira: 1 | -1; ph: number }[] = [
  { x: 420, y: 1296, s: 0.36, vira: 1, ph: 0.3 },
  { x: 948, y: 1300, s: 0.4, vira: -1, ph: 1.1 },
  { x: 1050, y: 1250, s: 0.3, vira: -1, ph: 2.2 },
  { x: 300, y: 1240, s: 0.26, vira: 1, ph: 0.8 },
  { x: 560, y: 790, s: 0.2, vira: 1, ph: 1.7 }, // no telhado
  { x: 810, y: 800, s: 0.2, vira: -1, ph: 2.6 }, // no telhado, perto da chaminé
  { x: 860, y: 1050, s: 0.24, vira: -1, ph: 3.1 }, // na janela do quarto
];
