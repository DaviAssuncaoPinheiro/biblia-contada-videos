// CENÁRIO · CABINE DE DJ DO CICLO (dentro DELA) — ep. 02, cena 5 (hormônios). O corpo dela tem uma "rádio" interna:
// ESTRO e PROGE são as DJs; a MESA DE SOM tem 3 faders grandes (FOME, ÁGUA, ENERGIA) com medidores VU de LED,
// um knob grande ÁGUA e o TOCA-DISCOS cujo disco é o calendário do mês (28 marquinhas, 7 vermelhas = "SEMANA ANTES").
// Pista com piso de LED, globo espelhado, fachos coloridos, caixas de som que pulsam, paredes de carne lilás/rosa com cabos,
// espuma acústica, letreiro de LED "TODO MÊS" e um cano d'água atrás com a saída onde nascem os balões.
//
// MUNDO: 1920x1080 padrão; desenhado em x −240…2160, y −160…1240.
// CAMADAS (trás → frente):
//   <CabineFundo a letreiro pisca batida/>   parede, letreiro, globo, fachos, caixas de som, cano d'água, pista
//   …balões d'água (nascem em CAB.cano.saida e flutuam em CAB.baloes)… ESTRO e PROGE atrás da mesa (CAB.estro / CAB.proge)…
//   <MesaSom a fome agua energia knob gira/>  mesa (com o TocaDiscos embutido em CAB.toca) — cobre as DJs até a cintura
//   …mãos das DJs nos faders: desenhe por cima usando faderPonto(nome, v) / CAB.knob …
//   …ADIPAS em fila na frente da mesa (CAB.adipas; chegam por CAB.adipasEntrada)…
// TocaDiscos também serve sozinho num close (inclina=1 → disco de frente, calendário legível).
// PROPS: CabineFundo { a, letreiro? 0…1 (brilho), pisca? (letreiro piscando), batida? 0…1 (força do pulso das caixas) }
//        MesaSom { a, fome/agua/energia 0…1 (posição dos faders), knob 0…1 (−135°…+135°), gira (graus do disco), toca? }
//        TocaDiscos { a, gira (graus), inclina? (0,55 na mesa … 1 de frente), braco? 0…1 (agulha fora … no disco) }
import React from "react";
import { C, FONTE, Massa, Pt, c01, useUid } from "../base";
import { h01, mistura } from "../fx";
import { curvaPor } from "./comum";
import { AREA, Halo, f1 } from "./ep02kit";

const { x0: X0, x1: X1, y0: Y0, y1: Y1 } = AREA;

/** faders: centro do trilho (x) e curso em y (v=1 em cima, v=0 embaixo) */
const FADERS = { fome: 840, agua: 960, energia: 1080 } as const;
const FAD_Y1 = 642, FAD_Y0 = 800;
export type Fader = keyof typeof FADERS;

export const CAB = {
  area: AREA,
  /** chão da pista */
  chao: 820,
  /** DJs atrás da mesa: pés escondidos em y=800; escala sugerida 1,3 (hormônio 220 → 286) */
  estro: { x: 640, y: 800, s: 1.3 },
  proge: { x: 1290, y: 800, s: 1.3 },
  /** mesa: tampo de trás / frente e x */
  mesa: { yFundo: 760, yFrente: 880, x0: 300, x1: 1620 },
  /** banco de faders (face quase de frente) */
  banco: { x0: 760, x1: 1160, y0: 600, y1: 860 },
  /** toca-discos embutido (centro do prato) e knob ÁGUA (centro) */
  toca: { x: 500, y: 812, inclina: 0.55, r: 150 },
  knob: { x: 1330, y: 818 },
  /** cano d'água atrás: saída (bico) virada pra esquerda/cima — balões nascem aqui */
  cano: { saida: [1548, 470] as Pt },
  /** área livre pros balões flutuarem */
  baloes: { x0: 260, x1: 1500, y0: 150, y1: 600 },
  /** letreiro "TODO MÊS" (centro) e globo espelhado */
  letreiro: { x: 960, y: 118 },
  globo: { x: 470, y: 170, r: 78 },
  /** ADIPAS em fila (pés), na frente da mesa; escala sugerida 1 (230) */
  adipas: [{ x: 420, y: 1130 }, { x: 700, y: 1140 }, { x: 960, y: 1145 }, { x: 1220, y: 1140 }, { x: 1500, y: 1130 }],
  adipasEntrada: [-200, 1130] as Pt,
};

const PAR = "#b77ac8", PAR_S = "#8a4f9e", PAR_B = "#e2b4ee", ROSA = "#ef8fbf", ROSA_S = "#c6649a", FUNDO = "#2a1238";
const NEON = ["#ff5ab8", "#5ae0ff", "#ffe25a", "#a06aff", "#5aff9a"];

/** ponto do pegador de um fader (pra pôr a mão da DJ) */
export const faderPonto = (nome: Fader, v: number): Pt => [FADERS[nome], FAD_Y0 + (FAD_Y1 - FAD_Y0) * c01(v)];

/** pulso da batida (120 bpm): 1 no tempo, decai rápido */
export const batidaEm = (a: number) => Math.exp(-((a * 2) % 1) * 7);

/* ================================================================== FUNDO */
export const CabineFundo: React.FC<{ a: number; letreiro?: number; pisca?: boolean; batida?: number }> = ({ a, letreiro = 1, pisca = false, batida = 1 }) => {
  const bt = batidaEm(a) * batida;
  return (
    <g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill={FUNDO} />
      <ParedeCarne a={a} />
      <Espuma />
      <Cabos a={a} />
      <Letreiro a={a} v={letreiro} pisca={pisca} />
      <Fachos a={a} />
      <Globo a={a} />
      <Pista a={a} bt={bt} />
      <CanoAgua a={a} />
      <Caixa x={-210} topo={260} w={440} a={a} bt={bt} />
      <Caixa x={1690} topo={300} w={430} a={a} bt={bt * 0.9} />
    </g>
  );
};

/** parede de carne lilás com pregas rosadas grossas (em cima e nas laterais) */
const ParedeCarne: React.FC<{ a: number }> = ({ a }) => {
  const r = 1 + 0.015 * Math.sin(a * 1.5);
  const pregas: Pt[][] = [
    [[X0, 60], [300, -20], [700, 40], [1000, -30], [1400, 40], [1800, -10], [X1, 60]],
    [[X0, 300], [120, 220], [260, 340]],
    [[X1, 330], [1820, 240], [1640, 330]],
  ];
  return (
    <g>
      <rect x={X0} y={Y0} width={X1 - X0} height={CAB.chao - Y0} fill={PAR} />
      {Array.from({ length: 16 }, (_, i) => {
        const x = X0 + i * 160 + (i % 2) * 40, w = 90 + h01(i, 4) * 60;
        return <ellipse key={i} cx={x} cy={420 + h01(i, 5) * 300} rx={w * r} ry={w * 2.2 * r} fill={PAR_S} opacity={0.35} />;
      })}
      {Array.from({ length: 22 }, (_, i) => <ellipse key={"m" + i} cx={X0 + h01(i, 7) * 2400} cy={180 + h01(i, 8) * 600} rx={10 + h01(i, 9) * 18} ry={6 + h01(i, 9) * 10} fill={PAR_B} opacity={0.35} />)}
      {pregas.map((p, i) => (
        <Massa key={i} d={curvaPor([...p, ...p.slice().reverse().map(([x, y]) => [x, y - 150 - 20 * Math.sin(a * 1.5 + x * 0.01)] as Pt)], true)} cor={ROSA} sombra={ROSA_S} luz={14} brilho={null}>
          {p.map(([x, y], k) => <ellipse key={k} cx={x} cy={y - 90} rx={40} ry={14} fill="#ffc4de" opacity={0.6} />)}
        </Massa>
      ))}
    </g>
  );
};

/** espuma acústica em pirâmides (painéis rosa) */
const Espuma: React.FC = () => (
  <g>
    {[[280, 300], [1260, 260]].map(([x0, y0], k) => (
      <g key={k}>
        <rect x={x0} y={y0} width={320} height={240} rx={14} fill={ROSA_S} stroke={C.linha} strokeWidth={4} />
        {Array.from({ length: 20 }, (_, i) => {
          const cx = x0 + 32 + (i % 5) * 64, cy = y0 + 30 + Math.floor(i / 5) * 60;
          return <g key={i}><path d={`M${cx - 28} ${cy + 26} L${cx} ${cy - 26} L${cx + 28} ${cy + 26} Z`} fill={ROSA} stroke={C.linha} strokeWidth={2.5} strokeLinejoin="round" /><path d={`M${cx} ${cy - 26} L${cx + 28} ${cy + 26} L${cx + 6} ${cy + 26} Z`} fill={ROSA_S} /></g>;
        })}
      </g>
    ))}
  </g>
);

/** cabos pendurados em catenária com conectores, balançando de leve */
const Cabos: React.FC<{ a: number }> = ({ a }) => (
  <g fill="none" strokeLinecap="round">
    {[[[-100, 250], [700, 230], 120, "#3a2a50"], [[620, 200], [1500, 210], 90, "#5a2a6a"], [[1200, 240], [2000, 300], 130, "#2a2a3a"], [[200, 560], [1700, 600], 60, "#4a2a5a"]].map(([p0, p1, cai, cor], i) => {
      const [x0, y0] = p0 as Pt, [x1, y1] = p1 as Pt, s = 6 * Math.sin(a * 1.1 + i);
      const d = `M${x0} ${y0} Q${(x0 + x1) / 2 + s} ${(y0 + y1) / 2 + (cai as number) * 2} ${x1} ${y1}`;
      return (
        <g key={i}>
          <path d={d} stroke={C.linha} strokeWidth={14} />
          <path d={d} stroke={cor as string} strokeWidth={7} />
          {[p0, p1].map((p, k) => <rect key={k} x={(p as Pt)[0] - 12} y={(p as Pt)[1] - 12} width={24} height={24} rx={5} fill="#3a3640" stroke={C.linha} strokeWidth={3.5} />)}
        </g>
      );
    })}
  </g>
);

/** letreiro de LED (matriz de pontos) "TODO MÊS" */
const Letreiro: React.FC<{ a: number; v: number; pisca: boolean }> = ({ a, v, pisca }) => {
  const id = useUid("led");
  const { x, y } = CAB.letreiro;
  const on = v * (pisca ? (Math.floor(a * 3) % 2 ? 1 : 0.15) : 1) * (0.92 + 0.08 * Math.sin(a * 30));
  const cor = mistura("#5a2a40", "#ff4a9a", on), corB = mistura("#5a2a40", "#ffe0f0", on);
  return (
    <g>
      <defs>
        <pattern id={id} width={13} height={13} patternUnits="userSpaceOnUse">
          <circle cx={6.5} cy={6.5} r={5} fill={cor} />
          <circle cx={5} cy={5} r={2} fill={corB} />
        </pattern>
        <pattern id={id + "o"} width={13} height={13} patternUnits="userSpaceOnUse"><circle cx={6.5} cy={6.5} r={4} fill="#3a1830" /></pattern>
      </defs>
      {[-1, 1].map((l) => <path key={l} d={`M${x + l * 200} ${y - 70} L${x + l * 220} ${Y0}`} stroke={C.linha} strokeWidth={5} />)}
      <Massa d={`M${x - 290} ${y - 74} L${x + 290} ${y - 74} L${x + 290} ${y + 74} L${x - 290} ${y + 74} Z`} cor="#2a1a2e" sombra="#160c18" luz={8} brilho={null} />
      <rect x={x - 270} y={y - 56} width={540} height={112} rx={8} fill={`url(#${id}o)`} />
      {on > 0.05 && <text x={x} y={y + 40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={118} letterSpacing={6} fill="#ff4a9a" filter="url(#glowP)" opacity={0.75 * on}>TODO MÊS</text>}
      <text x={x} y={y + 40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={118} letterSpacing={6} fill={`url(#${id})`}>TODO MÊS</text>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([lx, ly], i) => <circle key={i} cx={x + lx * 276} cy={y + ly * 60} r={6} fill="#8a7a88" stroke={C.linha} strokeWidth={2.5} />)}
    </g>
  );
};

/** fachos de luz coloridos varrendo (emissivos, transparentes) */
const Fachos: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {[[300, 0], [960, 1], [1620, 2], [640, 3], [1300, 4]].map(([x, i]) => {
      const ang = 22 * Math.sin(a * (0.7 + i * 0.13) + i * 1.9), cor = NEON[i % NEON.length];
      return (
        <g key={i} transform={`rotate(${f1(ang)} ${x} -60)`}>
          <path d={`M${x - 16} -60 L${x - 150} 860 L${x + 150} 860 L${x + 16} -60 Z`} fill={cor} opacity={0.13} />
          <path d={`M${x - 8} -60 L${x - 60} 860 L${x + 60} 860 L${x + 8} -60 Z`} fill={cor} opacity={0.1} />
          <ellipse cx={x} cy={-48} rx={30} ry={16} fill="#3a3640" stroke={C.linha} strokeWidth={4} />
          <ellipse cx={x} cy={-38} rx={18} ry={8} fill={cor} />
        </g>
      );
    })}
  </g>
);

/** globo espelhado girando (facetas andam) com reflexos */
const Globo: React.FC<{ a: number }> = ({ a }) => {
  const { x, y, r } = CAB.globo;
  const id = useUid("gb");
  const gira = (a * 40) % 30;
  return (
    <g>
      <path d={`M${x} ${Y0} L${x} ${y - r}`} stroke={C.linha} strokeWidth={5} />
      <Halo x={x} y={y} r={r * 1.3} cor="#cfe8ff" op={0.35} />
      <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
      <circle cx={x} cy={y} r={r} fill="#9ab0c8" />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 8 }, (_, j) => {
          const yy = y - r + (j + 0.5) * (r / 4), ww = Math.sqrt(Math.max(0, r * r - (yy - y) * (yy - y)));
          return Array.from({ length: 10 }, (_, i) => {
            const u = ((i * 30 + gira) % 300) / 300, xx = x - ww + u * ww * 2, larg = (ww * 2) / 10 * Math.sin(Math.PI * u) + 2;
            const k = h01(i * 9 + j, Math.floor(a * 4 + i));
            return <rect key={`${j}_${i}`} x={f1(xx - larg / 2)} y={f1(yy - r / 8 + 1)} width={f1(larg - 2)} height={f1(r / 4 - 3)} fill={k > 0.8 ? "#ffffff" : mistura("#7a8ea8", "#e8f2ff", k)} />;
          });
        })}
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.linha} strokeWidth={5} />
      <ellipse cx={x - r * 0.4} cy={y - r * 0.45} rx={r * 0.22} ry={r * 0.12} transform={`rotate(-35 ${x - r * 0.4} ${y - r * 0.45})`} fill="#fff" opacity={0.8} />
      {/* pontinhos de reflexo espalhados na parede */}
      {Array.from({ length: 14 }, (_, i) => {
        const g = (i / 14) * Math.PI * 2 + a * 0.6, d = 200 + h01(i, 3) * 420;
        const px = x + Math.cos(g) * d * 1.4, py = y + 120 + Math.sin(g) * d * 0.5;
        return <circle key={i} cx={f1(px)} cy={f1(py)} r={5 + h01(i, 4) * 4} fill="#fff" opacity={0.25 + 0.3 * Math.abs(Math.sin(a * 3 + i))} />;
      })}
    </g>
  );
};

/** pista: piso de LED em perspectiva que muda de cor com a batida */
const Pista: React.FC<{ a: number; bt: number }> = ({ a, bt }) => {
  const y0 = CAB.chao, vp: Pt = [960, 300];
  const xAt = (xb: number, y: number) => vp[0] + (xb - vp[0]) * ((y - vp[1]) / (Y1 - vp[1]));
  const linhas = [0, 40, 100, 190, 300, 420];
  const cols = Array.from({ length: 17 }, (_, i) => X0 - 700 + i * 240);
  const passo = Math.floor(a * 2);
  return (
    <g>
      <rect x={X0} y={y0} width={X1 - X0} height={Y1 - y0} fill="#1a0c22" />
      {linhas.slice(0, -1).map((d0, r) => cols.slice(0, -1).map((xb, c) => {
        const ya = y0 + d0, yb = y0 + linhas[r + 1];
        const k = h01(r * 31 + c, passo);
        const cor = NEON[Math.floor(k * NEON.length)];
        const on = k > 0.45;
        return <path key={`${r}_${c}`} d={`M${f1(xAt(xb, ya) + 4)} ${ya + 3} L${f1(xAt(cols[c + 1], ya) - 4)} ${ya + 3} L${f1(xAt(cols[c + 1], yb) - 4)} ${yb - 3} L${f1(xAt(xb, yb) + 4)} ${yb - 3} Z`} fill={on ? cor : "#2e1a3a"} opacity={on ? 0.45 + 0.4 * bt : 1} />;
      }))}
      <path d={`M${X0} ${y0} L${X1} ${y0}`} stroke={C.linha} strokeWidth={5} />
    </g>
  );
};

/** cano d'água atrás (desce do teto, registro, bico) com pinga-pinga */
const CanoAgua: React.FC<{ a: number }> = ({ a }) => {
  const [sx, sy] = CAB.cano.saida;
  const d = `M1640 ${Y0} L1640 ${sy - 30} Q1640 ${sy} ${1610} ${sy} L${sx + 20} ${sy}`;
  const p = (a * 0.8) % 1;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={C.linha} strokeWidth={46} />
      <path d={d} stroke="#5ab8e8" strokeWidth={36} />
      <path d={d} stroke="#bfeaff" strokeWidth={8} transform="translate(-8 -8)" />
      {[[1640, 120], [1640, 300]].map(([x, y], i) => <rect key={i} x={x - 30} y={y - 9} width={60} height={18} rx={5} fill="#3a8ac0" stroke={C.linha} strokeWidth={4} />)}
      {/* registro */}
      <g transform={`translate(1640 220) rotate(${a * 20})`}>
        <circle r={30} stroke={C.linha} strokeWidth={12} />
        <circle r={30} stroke="#ff5ab8" strokeWidth={5} />
        {[0, 60, 120].map((g) => <path key={g} d="M-28 0 L28 0" transform={`rotate(${g})`} stroke={C.linha} strokeWidth={5} />)}
      </g>
      {/* bico em funil */}
      <path d={`M${sx + 30} ${sy - 22} L${sx - 20} ${sy - 40} L${sx - 20} ${sy + 40} L${sx + 30} ${sy + 22} Z`} fill="#5ab8e8" stroke={C.linha} strokeWidth={5} />
      <ellipse cx={sx - 20} cy={sy} rx={12} ry={40} fill="#1a4a6a" stroke={C.linha} strokeWidth={5} />
      <text x={sx + 70} y={sy + 80} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill="#bfeaff" stroke={C.linha} strokeWidth={5} paintOrder="stroke">ÁGUA</text>
      {/* gotinha */}
      <path d={`M${sx - 24} ${sy + 36 + p * 120} c4 6 8 10 8 15 a8 8 0 0 1 -16 0 c0 -5 4 -9 8 -15 Z`} fill="#bfeaff" stroke={C.linha} strokeWidth={2.5} opacity={1 - p} />
    </g>
  );
};

/** caixa de som em pilha (grave + médio), cones pulsando com a batida */
const Caixa: React.FC<{ x: number; topo: number; w: number; a: number; bt: number }> = ({ x, topo, w, a, bt }) => {
  const chao = CAB.chao + 20;
  const cone = (cx: number, cy: number, r: number, k: number) => {
    const s = 1 + 0.08 * k;
    return (
      <g transform={`translate(${cx} ${cy})`}>
        <circle r={r + 12} fill="#24212a" stroke={C.linha} strokeWidth={5} />
        <g transform={`scale(${Math.round(s * 100) / 100})`}>
          <circle r={r} fill="#3a3640" stroke={C.linha} strokeWidth={4} />
          <circle r={r * 0.7} fill="#4a4652" />
          <circle r={r * 0.36} fill="#2a2830" stroke={C.linha} strokeWidth={4} />
          <ellipse cx={-r * 0.12} cy={-r * 0.14} rx={r * 0.12} ry={r * 0.07} fill="#fff" opacity={0.5} />
          <circle r={r * 0.9} fill="none" stroke="#ff5ab8" strokeWidth={3} opacity={0.4 + 0.5 * k} />
        </g>
      </g>
    );
  };
  return (
    <g>
      <Massa d={`M${x} ${topo} L${x + w} ${topo} L${x + w} ${chao} L${x} ${chao} Z`} cor="#3a3640" sombra="#24212a" luz={10} brilho={null}>
        <path d={`M${x} ${topo + (chao - topo) * 0.42} L${x + w} ${topo + (chao - topo) * 0.42}`} stroke="#24212a" strokeWidth={10} />
      </Massa>
      {cone(x + w / 2, topo + (chao - topo) * 0.2, (chao - topo) * 0.12, bt)}
      {cone(x + w / 2, topo + (chao - topo) * 0.7, (chao - topo) * 0.2, bt)}
      {[0.1, 0.9].map((k) => <circle key={k} cx={x + w * k} cy={topo + 24} r={6} fill="#8a7a88" stroke={C.linha} strokeWidth={2.5} />)}
      <rect x={x + 18} y={topo + (chao - topo) * 0.42 - 20} width={w - 36} height={14} rx={7} fill={NEON[Math.floor(a * 2) % NEON.length]} opacity={0.5 + 0.5 * bt} />
    </g>
  );
};

/* ================================================================== TOCA-DISCOS */
const NDIAS = 28;
/** ângulo (graus SVG, 0 = direita, −90 = cima) onde a agulha encosta no disco */
export const AGULHA_ANG = -38;
/** dia (1…28) que está sob a agulha para um giro do disco */
export const diaSobAgulha = (gira: number) => ((Math.round((AGULHA_ANG - gira + 90) / (360 / NDIAS) - 0.5) % NDIAS) + NDIAS) % NDIAS + 1;
/** giro (graus) que põe o dia `d` (1…28, pode ser fracionário) sob a agulha */
export const giraParaDia = (d: number) => AGULHA_ANG + 90 - (d - 0.5) * (360 / NDIAS);

/** Toca-discos com DISCO-CALENDÁRIO: 28 marquinhas (dias), dias 22–28 vermelhos com "SEMANA ANTES" em arco,
 *  rótulo central "MÊS". Origem = centro do prato. `inclina` achata (vista de cima); 1 = de frente. */
export const TocaDiscos: React.FC<{ a: number; gira?: number; inclina?: number; braco?: number; s?: number }> = ({ a, gira = 0, inclina = 1, braco = 1, s = 1 }) => {
  const id = useUid("dc");
  const R = CAB.toca.r;
  const giraT = gira;
  const pt = (ang: number, r: number): Pt => [Math.cos((ang * Math.PI) / 180) * r, Math.sin((ang * Math.PI) / 180) * r * inclina];
  // agulha: base do braço em cima à direita da base; ponta no AGULHA_ANG
  const [nx, ny] = pt(AGULHA_ANG, R * 0.86);
  const piv: Pt = [R * 1.18, -R * 0.62 * inclina - 20];
  const fora: Pt = [R * 1.3, R * 0.2 * inclina];
  const ponta: Pt = [fora[0] + (nx - fora[0]) * braco, fora[1] + (ny - fora[1]) * braco];
  return (
    <g transform={`scale(${s})`}>
      {/* base */}
      <Massa d={`M${-R * 1.25} ${-R * 1.0 * inclina - 30} L${R * 1.45} ${-R * 1.0 * inclina - 30} L${R * 1.45} ${R * 1.0 * inclina + 26} L${-R * 1.25} ${R * 1.0 * inclina + 26} Z`} cor="#3a3640" sombra="#24212a" luz={8} brilho={[-R * 0.8, -R * 0.9 * inclina - 14, 40, 5, 0]} corBrilho="#8a8696" opBrilho={0.7} />
      <rect x={-R * 1.25} y={R * 1.0 * inclina + 8} width={R * 2.7} height={18} fill="#24212a" />
      <circle cx={R * 1.28} cy={R * 0.8 * inclina} r={10} fill={Math.floor(a * 2) % 2 ? "#ff4a7a" : "#5a2a3a"} stroke={C.linha} strokeWidth={2.5} />
      {/* prato */}
      <ellipse cx={0} cy={10 * (1 - inclina) + 8} rx={R * 1.04} ry={R * 1.04 * inclina} fill="#24212a" stroke={C.linha} strokeWidth={4} />
      <g transform={`scale(1 ${inclina})`}>
        <clipPath id={id}><circle r={R} /></clipPath>
        <g transform={`rotate(${f1(giraT)})`}>
          <circle r={R} fill="#1e1a24" />
          <g clipPath={`url(#${id})`}>
            {[0.92, 0.84, 0.76, 0.68, 0.6, 0.52].map((k) => <circle key={k} r={R * k} fill="none" stroke="#3a3446" strokeWidth={2} />)}
            <path d={`M${-R} ${-R * 0.2} L${R} ${R * 0.2}`} stroke="#fff" strokeWidth={R * 0.25} opacity={0.06} />
          </g>
          {/* arco vermelho da semana antes (dias 22–28) */}
          {(() => {
            const a0 = -90 + 21 * (360 / NDIAS), a1 = -90 + 28 * (360 / NDIAS);
            const p0 = [Math.cos((a0 * Math.PI) / 180) * R * 0.95, Math.sin((a0 * Math.PI) / 180) * R * 0.95], p1 = [Math.cos((a1 * Math.PI) / 180) * R * 0.95, Math.sin((a1 * Math.PI) / 180) * R * 0.95];
            return <path d={`M${f1(p0[0])} ${f1(p0[1])} A${R * 0.95} ${R * 0.95} 0 0 1 ${f1(p1[0])} ${f1(p1[1])}`} stroke="#ff3b5c" strokeWidth={R * 0.12} fill="none" opacity={0.45} />;
          })()}
          {/* 28 marquinhas */}
          {Array.from({ length: NDIAS }, (_, i) => {
            const ang = -90 + (i + 0.5) * (360 / NDIAS), red = i >= 21, sem = i % 7 === 0;
            return <rect key={i} x={R * 0.84} y={-R * (sem ? 0.045 : 0.03)} width={R * (sem ? 0.14 : 0.11)} height={R * (sem ? 0.09 : 0.06)} rx={R * 0.02} transform={`rotate(${f1(ang)})`} fill={red ? "#ff3b5c" : "#fff4e6"} stroke={C.linha} strokeWidth={1.5} />;
          })}
          {/* números 1, 7, 14, 21, 28 */}
          {[1, 7, 14, 21, 28].map((d) => {
            const ang = -90 + (d - 0.5) * (360 / NDIAS), r = R * 0.72;
            return <text key={d} x={f1(Math.cos((ang * Math.PI) / 180) * r)} y={f1(Math.sin((ang * Math.PI) / 180) * r + R * 0.04)} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={R * 0.1} fill={d >= 22 ? "#ff7a90" : "#fff4e6"}>{d}</text>;
          })}
          {/* "SEMANA ANTES" em arco */}
          <defs><path id={id + "a"} d={`M${f1(Math.cos(((-90 + 21.2 * (360 / NDIAS)) * Math.PI) / 180) * R * 0.6)} ${f1(Math.sin(((-90 + 21.2 * (360 / NDIAS)) * Math.PI) / 180) * R * 0.6)} A${R * 0.6} ${R * 0.6} 0 0 1 ${f1(Math.cos(((-90 + 27.8 * (360 / NDIAS)) * Math.PI) / 180) * R * 0.6)} ${f1(Math.sin(((-90 + 27.8 * (360 / NDIAS)) * Math.PI) / 180) * R * 0.6)}`} /></defs>
          <text fontFamily={FONTE.legenda} fontWeight={800} fontSize={R * 0.105} fill="#ff3b5c" letterSpacing={1}><textPath href={`#${id}a`} startOffset="50%" textAnchor="middle">SEMANA ANTES</textPath></text>
          {/* rótulo central */}
          <circle r={R * 0.36} fill="#ff8ac0" stroke={C.linha} strokeWidth={3} />
          <circle r={R * 0.36} fill="none" stroke="#ffd0e6" strokeWidth={R * 0.04} strokeDasharray={`${R * 0.08} ${R * 0.06}`} opacity={0.8} />
          <text y={-R * 0.04} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={R * 0.2} fill="#fff" stroke={C.linha} strokeWidth={R * 0.025} paintOrder="stroke">MÊS</text>
          <text y={R * 0.17} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={R * 0.08} fill={C.linha}>28 DIAS</text>
          <circle r={R * 0.04} fill="#e8e0f0" stroke={C.linha} strokeWidth={2} />
        </g>
        <circle r={R} fill="none" stroke={C.linha} strokeWidth={4 / inclina} />
      </g>
      {/* braço da agulha */}
      <circle cx={piv[0]} cy={piv[1]} r={22} fill="#8a8696" stroke={C.linha} strokeWidth={4} />
      <path d={`M${piv[0]} ${piv[1]} Q${piv[0] + 10} ${(piv[1] + ponta[1]) / 2} ${ponta[0] + 18} ${ponta[1] - 10}`} stroke={C.linha} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M${piv[0]} ${piv[1]} Q${piv[0] + 10} ${(piv[1] + ponta[1]) / 2} ${ponta[0] + 18} ${ponta[1] - 10}`} stroke="#dcd6e6" strokeWidth={6} fill="none" strokeLinecap="round" />
      <g transform={`translate(${f1(ponta[0])} ${f1(ponta[1])}) rotate(-20)`}>
        <rect x={-8} y={-22} width={34} height={22} rx={4} fill="#ff5ab8" stroke={C.linha} strokeWidth={3.5} />
        <path d="M2 0 L0 8" stroke={C.linha} strokeWidth={3} />
      </g>
      <circle cx={piv[0]} cy={piv[1]} r={8} fill="#3a3640" />
    </g>
  );
};

/* ================================================================== MESA DE SOM (frente) */
export const MesaSom: React.FC<{ a: number; fome?: number; agua?: number; energia?: number; knob?: number; gira?: number; toca?: boolean; braco?: number }> = ({
  a, fome = 0.35, agua = 0.35, energia = 0.6, knob = 0.2, gira = 0, toca = true, braco = 1,
}) => {
  const M = CAB.mesa, B = CAB.banco;
  const tampo = `M${M.x0 + 60} ${M.yFundo} L${M.x1 - 60} ${M.yFundo} L${M.x1} ${M.yFrente} L${M.x0} ${M.yFrente} Z`;
  const bt = batidaEm(a);
  const val = { fome, agua, energia } as Record<Fader, number>;
  const ROT: Record<Fader, string> = { fome: "FOME", agua: "ÁGUA", energia: "ENERGIA" };
  return (
    <g>
      {/* frente da mesa */}
      <Massa d={`M${M.x0} ${M.yFrente} L${M.x1} ${M.yFrente} L${M.x1 - 20} ${Y1} L${M.x0 + 20} ${Y1} Z`} cor="#4a2a5a" sombra="#2e1a3a" luz={14} brilho={null}>
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${M.x0 + 60 + i * 56} 950 L${M.x0 + 60 + i * 56} 1220`} stroke="#3a2048" strokeWidth={18} strokeLinecap="round" />)}
      </Massa>
      <rect x={M.x0 + 30} y={M.yFrente + 14} width={M.x1 - M.x0 - 60} height={16} rx={8} fill="#1a0c22" stroke={C.linha} strokeWidth={3} />
      {Array.from({ length: 30 }, (_, i) => {
        const k = (i / 30 + a * 0.5) % 1;
        return <rect key={i} x={M.x0 + 36 + i * ((M.x1 - M.x0 - 72) / 30)} y={M.yFrente + 17} width={(M.x1 - M.x0 - 72) / 30 - 6} height={10} rx={4} fill={NEON[Math.floor(k * NEON.length)]} opacity={0.6 + 0.4 * bt} />;
      })}
      {/* placa RÁDIO CICLO FM */}
      <g transform={`translate(960 1010)`}>
        <rect x={-210} y={-46} width={420} height={92} rx={46} fill="#ff8ac0" stroke={C.linha} strokeWidth={5} />
        <text y={16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill="#fff" stroke={C.linha} strokeWidth={8} paintOrder="stroke" letterSpacing={2}>RÁDIO CICLO FM</text>
      </g>
      {/* tampo */}
      <Massa d={tampo} cor="#5a3a6e" sombra="#3e2650" luz={8} brilho={[700, M.yFundo + 20, 300, 6, 0]} corBrilho="#8a6aa0" opBrilho={0.6}>
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${M.x0 + 80} ${M.yFundo + 20 + i * 20} L${M.x1 - 80} ${M.yFundo + 20 + i * 20}`} stroke="#4a2e5c" strokeWidth={2} />)}
      </Massa>
      {/* pads de batida (esq. do banco) e fileiras de knobs pequenos (dir.) */}
      {Array.from({ length: 8 }, (_, i) => {
        const px = 650 + (i % 4) * 30 - Math.floor(i / 4) * 6, py = 800 + Math.floor(i / 4) * 34;
        const on = h01(i, Math.floor(a * 4)) > 0.55;
        return <rect key={i} x={px} y={py} width={24} height={24} rx={5} fill={on ? NEON[i % 5] : "#3a2a48"} stroke={C.linha} strokeWidth={2.5} />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const px = 1200 + (i % 5) * 26, py = 790 + Math.floor(i / 5) * 40;
        return <g key={i}><ellipse cx={px} cy={py + 4} rx={10} ry={6} fill="#24212a" /><circle cx={px} cy={py} r={9} fill="#e8e0f0" stroke={C.linha} strokeWidth={2.5} /><path d={`M${px} ${py} l${f1(Math.cos(i * 1.3 + a * 0.3) * 7)} ${f1(Math.sin(i * 1.3 + a * 0.3) * 7)}`} stroke={C.linha} strokeWidth={2.5} /></g>;
      })}
      {/* banco de faders (face quase de frente) */}
      <Massa d={`M${B.x0 + 20} ${B.y0} L${B.x1 - 20} ${B.y0} L${B.x1} ${B.y1} L${B.x0} ${B.y1} Z`} cor="#3a2a48" sombra="#24182e" luz={10} brilho={[B.x0 + 80, B.y0 + 14, 80, 5, 0]} corBrilho="#7a6a8a" opBrilho={0.7} />
      <path d={`M${B.x0 + 20} ${B.y0} L${B.x1 - 20} ${B.y0} L${B.x1 - 30} ${B.y0 - 18} L${B.x0 + 30} ${B.y0 - 18} Z`} fill="#5a4a6a" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      {(Object.keys(FADERS) as Fader[]).map((nome) => {
        const fx = FADERS[nome], v = c01(val[nome]);
        const [, py] = faderPonto(nome, v);
        const nivel = c01(v * (0.82 + 0.18 * bt) + 0.04 * Math.sin(a * 13 + fx));
        const estoura = v > 0.97;
        return (
          <g key={nome}>
            {/* trilho */}
            <rect x={fx - 7} y={FAD_Y1 - 14} width={14} height={FAD_Y0 - FAD_Y1 + 28} rx={7} fill="#120a18" stroke={C.linha} strokeWidth={3} />
            {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${fx - 26} ${FAD_Y1 + k * ((FAD_Y0 - FAD_Y1) / 5)} l12 0`} stroke="#bba8cc" strokeWidth={2.5} />)}
            {/* VU de LED */}
            {Array.from({ length: 10 }, (_, k) => {
              const lit = (k + 0.5) / 10 <= nivel || (estoura && Math.floor(a * 8) % 2 === 0);
              const cor = k >= 8 ? "#ff3b3b" : k >= 6 ? "#ffd23a" : "#5aff7a";
              const ly = FAD_Y0 + 6 - (k + 1) * ((FAD_Y0 - FAD_Y1 + 12) / 10);
              return <rect key={k} x={fx + 22} y={f1(ly)} width={20} height={11} rx={3} fill={lit ? cor : "#2a1e34"} stroke={C.linha} strokeWidth={1.8} />;
            })}
            {/* brilho dos LEDs acesos */}
            <rect x={fx + 20} y={f1(FAD_Y0 - nivel * (FAD_Y0 - FAD_Y1))} width={24} height={f1(nivel * (FAD_Y0 - FAD_Y1))} fill={nivel > 0.8 ? "#ff6a3a" : "#7aff8a"} opacity={0.35} filter="url(#glowP)" />
            {/* pegador */}
            <g transform={`translate(${fx} ${f1(py)})`}>
              <rect x={-30} y={-18} width={60} height={36} rx={8} fill="#24212a" />
              <rect x={-28} y={-20} width={56} height={34} rx={8} fill={nome === "fome" ? "#ff7a5c" : nome === "agua" ? "#5ab8e8" : "#ffd23a"} stroke={C.linha} strokeWidth={4} />
              <path d="M-22 -3 L22 -3" stroke={C.linha} strokeWidth={4} />
              <ellipse cx={-14} cy={-13} rx={9} ry={3} fill="#fff" opacity={0.6} />
            </g>
            <text x={fx + 8} y={B.y1 - 12} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={nome === "energia" ? 19 : 22} fill="#fff" stroke={C.linha} strokeWidth={5} paintOrder="stroke">{ROT[nome]}</text>
          </g>
        );
      })}
      {/* knob grande ÁGUA (no tampo, à direita, perto da PROGE) */}
      <Knob x={CAB.knob.x} y={CAB.knob.y} v={knob} />
      {toca && <g transform={`translate(${CAB.toca.x} ${CAB.toca.y})`}><TocaDiscos a={a} gira={gira} inclina={CAB.toca.inclina} braco={braco} s={0.9} /></g>}
    </g>
  );
};

/** knob grande "ÁGUA": cilindro visto de cima/frente, escala de −135° a +135°, gotinha no rótulo */
const Knob: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => {
  const g = -135 + 270 * c01(v);
  const ry = 0.55;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 11 }, (_, i) => {
        const ang = ((-135 + i * 27 - 90) * Math.PI) / 180;
        return <path key={i} d={`M${f1(Math.cos(ang) * 74)} ${f1(Math.sin(ang) * 74 * ry)} L${f1(Math.cos(ang) * 88)} ${f1(Math.sin(ang) * 88 * ry)}`} stroke={i > 7 ? "#5ab8e8" : "#e8e0f0"} strokeWidth={4} strokeLinecap="round" />;
      })}
      <ellipse cx={0} cy={22} rx={62} ry={62 * ry} fill="#24212a" />
      <path d={`M-58 0 L-58 22 A58 ${58 * ry} 0 0 0 58 22 L58 0 Z`} fill="#3a7ab0" stroke={C.linha} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-52 + i * 13} ${6 + Math.abs(i - 4) * -0.6} l0 ${20 - Math.abs(i - 4) * 1.4}`} stroke="#2a5a88" strokeWidth={3} />)}
      <ellipse cx={0} cy={0} rx={58} ry={58 * ry} fill="#5ab8e8" stroke={C.linha} strokeWidth={4} />
      <ellipse cx={-16} cy={-8} rx={20} ry={7} fill="#bfeaff" opacity={0.7} />
      <path d={`M0 0 L${f1(Math.cos(((g - 90) * Math.PI) / 180) * 48)} ${f1(Math.sin(((g - 90) * Math.PI) / 180) * 48 * ry)}`} stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
      <path d={`M0 0 L${f1(Math.cos(((g - 90) * Math.PI) / 180) * 48)} ${f1(Math.sin(((g - 90) * Math.PI) / 180) * 48 * ry)}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <g transform="translate(0 72)">
        <rect x={-50} y={-16} width={100} height={32} rx={16} fill="#fff" stroke={C.linha} strokeWidth={3.5} />
        <path d="M-30 -8 c3 5 6 8 6 11 a6 6 0 0 1 -12 0 c0 -3 3 -6 6 -11 Z" fill="#5ab8e8" stroke={C.linha} strokeWidth={2} />
        <text x={10} y={8} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={C.linha}>ÁGUA</text>
      </g>
    </g>
  );
};

// lista de cores de neon (pra quem quiser sincronizar luzes extras)
export const NEON_CICLO = NEON;
