// Cenários do ep. 9 ("Por que todo anjo diz não tenha medo?"), no traço "Tinta e Papel".
// Pré-renderizados em PNG pela composição "Fundos9" (node tools/fundos.mjs Fundos9 ep9).
// templo (Is 6:1) · campoNoite (Lc 2:8) · campoGloria (Lc 2:9) · santuario (Lc 1:9-11) · galeria (o quadro do anjinho)
// breu (mistério) · eden (Gn 3:24) · quebar (Ez 1:1-4) · nuvemFogo (Ez 1:4) · gloriaArco (Ez 1:26-28) · patio (2Co 11:14)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Grama, Hach, Montanha, Nuvem, Ondas, Raios, Terreno, rng } from "../../estilo/pecas";
import { Ag, Brilho, Tin } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;
const Papel: React.FC<{ cor?: string }> = ({ cor = COR.papel }) => <rect x={-100} y={-100} width={2120} height={1280} fill={cor} />;

/** forma com preenchimento, hachura recortada opcional e contorno de tinta */
const Fx: React.FC<{ id: string; d: string; fill: string; sw?: number; h?: [number, number, number, number, number?, number?, number?]; op?: number }> = ({ id, d, fill, sw = 5, h, op = 1 }) => (
  <g opacity={op}>
    <clipPath id={id}><path d={d} /></clipPath>
    <path d={d} fill={fill} />
    {h && <Hach id={`${id}h`} clip={id} x0={h[0]} y0={h[1]} x1={h[2]} y1={h[3]} ang={h[4] ?? -40} gap={h[5] ?? 10} op={h[6] ?? 0.5} seed={id.length + 3} />}
    <path d={d} fill="none" stroke={T} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/** estrelas claras para céu noturno */
const EstrelasClaras: React.FC<{ n: number; seed: number; y1?: number }> = ({ n, seed, y1 = 640 }) => {
  const r = rng(seed);
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = r() * 1920, y = Math.pow(r(), 1.25) * y1, q = r();
    if (q < 0.06) {
      const s = 12 + r() * 10;
      els.push(<path key={i} transform={`translate(${x.toFixed(0)} ${y.toFixed(0)})`} d={`M0 ${-s} Q${s * 0.2} ${-s * 0.2} ${s} 0 Q${s * 0.2} ${s * 0.2} 0 ${s} Q${-s * 0.2} ${s * 0.2} ${-s} 0 Q${-s * 0.2} ${-s * 0.2} 0 ${-s} Z`} fill="#f6ecd0" stroke={T} strokeWidth={2.4} strokeLinejoin="round" />);
    } else if (q < 0.28) {
      els.push(<path key={i} d={`M${x - 5} ${y} L${x + 5} ${y} M${x} ${y - 5} L${x} ${y + 5}`} stroke="#f6ecd0" strokeWidth={2.4} strokeLinecap="round" />);
    } else els.push(<circle key={i} cx={x} cy={y} r={1.4 + r() * 2.2} fill="#f6ecd0" />);
  }
  return <g>{els}</g>;
};

/** coluna com capitel (templo) */
const Coluna: React.FC<{ id: string; x: number; y0: number; y1: number; w: number; cor?: string; capitel?: string }> = ({ id, x, y0, y1, w, cor = "#e6d3a8", capitel = COR.ouro }) => (
  <g>
    <Fx id={id} d={`M${x - w / 2} ${y1} L${x - w / 2} ${y0} L${x + w / 2} ${y0} L${x + w / 2} ${y1} Z`} fill={cor} h={[x + w * 0.15, y0, x + w / 2, y1, 80, 8, 0.45]} />
    {[0.2, 0.4, 0.6, 0.8].map((k) => <path key={k} d={`M${x - w / 2 + w * k} ${y0 + 20} L${x - w / 2 + w * k} ${y1 - 20}`} stroke={T} strokeWidth={2.2} opacity={0.45} />)}
    <path d={`M${x - w / 2 - 34} ${y0} L${x + w / 2 + 34} ${y0} L${x + w / 2 + 20} ${y0 - 40} L${x - w / 2 - 20} ${y0 - 40} Z`} fill={capitel} stroke={T} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${x - w / 2 - 50} ${y0 - 40} L${x + w / 2 + 50} ${y0 - 40} L${x + w / 2 + 50} ${y0 - 70} L${x - w / 2 - 50} ${y0 - 70} Z`} fill={capitel} stroke={T} strokeWidth={5} strokeLinejoin="round" />
    {[-1, 1].map((l) => <circle key={l} cx={x + l * (w / 2 + 26)} cy={y0 - 20} r={16} fill="#f3d27a" stroke={T} strokeWidth={4} />)}
    <path d={`M${x - w / 2 - 30} ${y1} L${x + w / 2 + 30} ${y1} L${x + w / 2 + 30} ${y1 + 30} L${x - w / 2 - 30} ${y1 + 30} Z`} fill={cor} stroke={T} strokeWidth={5} />
  </g>
);

// ================================================================= 1. TEMPLO (Is 6:1) — trono alto de luz, a barra do manto enche o templo
export const Templo: React.FC = () => (
  <g>
    <Papel />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#b98a4a" opacity={0.55} /></Ag>
    <Ag><path d="M-40 -40 L1960 -40 L1960 1120 L-40 1120 Z M400 1120 L700 120 L1220 120 L1520 1120 Z" fill="#5a3a22" opacity={0.35} fillRule="evenodd" /></Ag>
    <Brilho cx={960} cy={220} rx={760} ry={520} cor="#fff6d6" op={0.8} />
    <Brilho cx={960} cy={220} rx={420} ry={280} cor="#fff0b8" op={1} />
    <Tin>
      <Raios cx={960} cy={210} de={0} ate={360} n={80} r0={130} r1={1000} op={0.42} achata={0.85} seed={901} />
      {/* umbral do fundo */}
      <path d="M640 700 L640 150 Q960 30 1280 150 L1280 700" fill="none" stroke={T} strokeWidth={7} />
      <path d="M600 700 L600 140 Q960 0 1320 140 L1320 700" fill="none" stroke={T} strokeWidth={3} opacity={0.6} />
      {/* degraus que sobem até o trono */}
      {Array.from({ length: 9 }, (_, i) => {
        const y = 430 + i * 50, w = 240 + i * 70;
        return <path key={i} d={`M${960 - w} ${y} L${960 + w} ${y} L${960 + w} ${y + 50} L${960 - w} ${y + 50} Z`} fill={i % 2 ? "#e9d6a8" : "#e2cb98"} stroke={T} strokeWidth={4.5} strokeLinejoin="round" />;
      })}
      {/* trono: só a forma do assento, tomado de luz */}
      <path d="M840 430 L840 300 Q960 250 1080 300 L1080 430 Z" fill="#fff6d8" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d="M810 430 L1110 430 L1110 410 L810 410 Z" fill={COR.ouro} stroke={T} strokeWidth={4.5} />
      {/* a barra do manto descendo os degraus e se espalhando pelo chão */}
      <Fx id="tpManto" d="M900 420 C860 560 700 700 520 800 C380 880 160 920 -40 960 L-40 1120 L1960 1120 L1960 960 C1760 920 1540 880 1400 800 C1220 700 1060 560 1020 420 Z" fill="#fbf4e2" h={[1100, 420, 1960, 1120, -30, 14, 0.25]} />
      {[[-40, 990, 1960, 990], [-40, 1050, 1960, 1050]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} C600 ${b - 30} 1300 ${d - 30} ${c} ${d}`} stroke={T} strokeWidth={2.4} fill="none" opacity={0.5} />)}
      {[700, 820, 960, 1100, 1220].map((x, i) => <path key={x} d={`M${960 + (x - 960) * 0.12} 440 C${960 + (x - 960) * 0.5} 700 ${x} 900 ${x + (x - 960) * 0.8} 1120`} stroke={T} strokeWidth={2.4} fill="none" opacity={0.45 + (i % 2) * 0.1} />)}
      <path d="M-40 960 C160 920 380 880 520 800 C700 700 860 560 900 420" stroke={COR.ouro} strokeWidth={14} fill="none" />
      <path d="M1960 960 C1760 920 1540 880 1400 800 C1220 700 1060 560 1020 420" stroke={COR.ouro} strokeWidth={14} fill="none" />
      <Coluna id="tpC1" x={210} y0={150} y1={900} w={170} />
      <Coluna id="tpC2" x={1710} y0={150} y1={900} w={170} />
      <path d="M-40 60 L1960 60 L1960 110 L-40 110 Z" fill={COR.ouro2} stroke={T} strokeWidth={5} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${i * 92} 66 q23 36 46 0`} stroke={T} strokeWidth={2.6} fill="none" />)}
    </Tin>
  </g>
);

// ================================================================= 2/3. CAMPO DOS PASTORES (Lc 2:8) — à noite; e com a glória
const Campo: React.FC<{ gloria?: boolean }> = ({ gloria }) => (
  <g>
    <Papel />
    {gloria ? (
      <>
        <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#1f2a44" opacity={0.85} /></Ag>
        <Brilho cx={960} cy={150} rx={1200} ry={700} cor="#fff1c4" op={0.9} />
        <Brilho cx={960} cy={150} rx={700} ry={420} cor="#ffe39a" op={1} />
      </>
    ) : (
      <>
        <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#1f2a44" opacity={0.92} /></Ag>
        <Ag ceu><path d="M-40 -40 L1960 -40 L1960 260 C1400 200 600 300 -40 220 Z" fill="#141b2e" opacity={0.7} /></Ag>
      </>
    )}
    <Tin>
      {gloria ? <Raios cx={960} cy={120} de={0} ate={360} n={100} r0={160} r1={1300} op={0.5} achata={0.75} seed={922} /> : <EstrelasClaras n={170} seed={921} y1={560} />}
      {!gloria && <circle cx={1580} cy={170} r={50} fill="#f3e6be" stroke={T} strokeWidth={4} />}
      {/* morros de Belém ao longe, com a cidadezinha */}
      <Montanha id={gloria ? "cgM" : "cnM"} pts={[[-40, 640], [260, 590], [520, 620], [760, 560], [1040, 600], [1300, 520], [1560, 540], [1960, 590]]} base={700} cor={gloria ? "#6d6a6a" : "#3e4a5a"} />
      {[[1250, 520, 60, 46], [1310, 510, 50, 56], [1360, 522, 70, 40], [1430, 516, 54, 50], [1480, 528, 44, 34]].map(([x, y, w, h], i) => (
        <g key={i}>
          <path d={`M${x} ${y} L${x} ${y - h} L${x + w} ${y - h} L${x + w} ${y} Z`} fill={gloria ? "#8a8070" : "#4e5868"} stroke={T} strokeWidth={3.5} />
          <rect x={x + w * 0.4} y={y - h * 0.65} width={10} height={12} fill="#f6c35a" stroke={T} strokeWidth={2} />
        </g>
      ))}
      <Terreno id={gloria ? "cgT1" : "cnT1"} d="M-40 760 C300 700 600 740 900 710 C1200 680 1500 720 1960 700 L1960 1120 L-40 1120 Z" cor={gloria ? "#6f7a52" : "#334636"} hach={[1100, 700, 1960, 1120]} />
      <Terreno id={gloria ? "cgT2" : "cnT2"} d="M-40 920 C400 880 800 930 1200 900 C1500 880 1760 910 1960 900 L1960 1120 L-40 1120 Z" cor={gloria ? "#5f6a44" : "#2a3a2c"} />
      <Grama pts={[[120, 930], [400, 910], [1500, 900], [1760, 920], [1860, 940], [700, 940]]} />
      {/* pedras e um cajado encostado */}
      {[[180, 960, 90], [1700, 950, 110], [1560, 990, 60]].map(([x, y, w], i) => <path key={i} d={`M${x - w} ${y} C${x - w} ${y - w * 0.7} ${x + w} ${y - w * 0.8} ${x + w} ${y} Z`} fill={gloria ? "#9a8f7a" : "#525a5e"} stroke={T} strokeWidth={4.5} />)}
    </Tin>
  </g>
);
export const CampoNoite: React.FC = () => <Campo />;
export const CampoGloria: React.FC = () => <Campo gloria />;

// ================================================================= 4. SANTUÁRIO (Lc 1:9-11) — o altar do incenso
export const Santuario: React.FC = () => (
  <g>
    <Papel />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8a6a46" opacity={0.6} /></Ag>
    <Brilho cx={1180} cy={560} rx={560} ry={420} cor="#ffd98a" op={0.75} />
    <Tin>
      {/* véu ao fundo (azul, púrpura e carmesim) */}
      <path d="M380 80 L1540 80 L1540 820 L380 820 Z" fill="#4f5f8a" stroke={T} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${420 + i * 96} 84 C${430 + i * 96} 300 ${410 + i * 96} 560 ${424 + i * 96} 816`} stroke={i % 3 === 0 ? "#8a3a5a" : i % 3 === 1 ? "#b4452f" : "#2f3f66"} strokeWidth={14} fill="none" opacity={0.75} />)}
      {[0, 1, 2].map((k) => <path key={k} d={`M560 ${260 + k * 180} l40 -30 l40 30 l-40 30 Z M1280 ${260 + k * 180} l40 -30 l40 30 l-40 30 Z`} fill={COR.ouro} stroke={T} strokeWidth={3} />)}
      <path d="M360 60 L1560 60 L1560 100 L360 100 Z" fill={COR.ouro} stroke={T} strokeWidth={5} />
      {/* paredes de cedro com ouro */}
      <Fx id="sanPE" d="M-40 -40 L380 60 L380 860 L-40 980 Z" fill="#b48a52" h={[-40, -40, 380, 980, 60, 12, 0.4]} />
      <Fx id="sanPD" d="M1960 -40 L1540 60 L1540 860 L1960 980 Z" fill="#b48a52" h={[1540, -40, 1960, 980, -60, 12, 0.4]} />
      {[[60, 200], [60, 520], [1700, 200], [1700, 520]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l120 0 l0 200 l-120 0 Z`} fill="none" stroke={COR.ouro} strokeWidth={6} />)}
      {/* candelabro à esquerda */}
      <g transform="translate(560 820)">
        <path d="M0 0 L0 -300 M-120 -300 C-120 -160 120 -160 120 -300 M-70 -300 C-70 -200 70 -200 70 -300 M-30 -300 C-30 -250 30 -250 30 -300" stroke={COR.ouro} strokeWidth={14} fill="none" />
        <path d="M0 0 L0 -300 M-120 -300 C-120 -160 120 -160 120 -300 M-70 -300 C-70 -200 70 -200 70 -300 M-30 -300 C-30 -250 30 -250 30 -300" stroke={T} strokeWidth={3} fill="none" />
        <path d="M-70 0 L70 0 L40 -30 L-40 -30 Z" fill={COR.ouro} stroke={T} strokeWidth={4} />
        {[-120, -70, -30, 0, 30, 70, 120].map((x) => <g key={x}><path d={`M${x} -304 C${x - 10} -318 ${x - 6} -334 ${x} -348 C${x + 6} -334 ${x + 10} -318 ${x} -304 Z`} fill="#f2b84a" stroke={T} strokeWidth={2.6} /></g>)}
      </g>
      {/* chão */}
      <path d="M-40 860 L1960 860 L1960 1120 L-40 1120 Z" fill="#c9ab7a" stroke={T} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${960 + (i - 4) * 140} 860 L${960 + (i - 4) * 330} 1120`} stroke={T} strokeWidth={2.4} opacity={0.5} />)}
      {[930, 1010].map((y) => <path key={y} d={`M-40 ${y} L1960 ${y}`} stroke={T} strokeWidth={2.2} opacity={0.45} />)}
    </Tin>
  </g>
);

// ================================================================= 5. GALERIA (parede de museu para o quadro do anjinho)
export const Galeria: React.FC = () => {
  const r = rng(951);
  return (
    <g>
      <Papel />
      <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#9a3d33" opacity={0.6} /></Ag>
      <Brilho cx={960} cy={420} rx={620} ry={420} cor="#ffe7b0" op={0.7} />
      <Tin>
        {Array.from({ length: 48 }, (_, i) => {
          const x = (i % 8) * 260 + ((Math.floor(i / 8) % 2) * 130) - 40, y = Math.floor(i / 8) * 150 - 20;
          return <path key={i} d={`M${x} ${y} c20 -30 50 -30 60 0 c10 30 -20 50 -30 40 c-10 -10 0 -20 10 -14`} stroke="#6e2a22" strokeWidth={3} fill="none" opacity={0.5 + r() * 0.2} />;
        })}
        <path d="M-40 800 L1960 800 L1960 830 L-40 830 Z" fill={COR.ouro} stroke={T} strokeWidth={5} />
        <Fx id="galRod" d="M-40 830 L1960 830 L1960 930 L-40 930 Z" fill="#6b4630" h={[-40, 830, 1960, 930, 30, 14, 0.35]} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 210} 845 l160 0 l0 70 l-160 0 Z`} fill="none" stroke={T} strokeWidth={2.4} opacity={0.6} />)}
        <path d="M-40 930 L1960 930 L1960 1120 L-40 1120 Z" fill="#8a6440" stroke={T} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 180 - 40} 930 L${i * 180 - 160} 1120`} stroke={T} strokeWidth={2.4} opacity={0.5} />)}
        {/* corda de museu */}
        {[260, 1660].map((x) => <g key={x}><path d={`M${x} 1000 L${x} 860`} stroke={T} strokeWidth={10} /><circle cx={x} cy={852} r={14} fill={COR.ouro} stroke={T} strokeWidth={4} /></g>)}
        <path d="M274 866 C700 960 1220 960 1646 866" stroke="#8f3427" strokeWidth={16} fill="none" />
        <path d="M274 866 C700 960 1220 960 1646 866" stroke={T} strokeWidth={3} fill="none" />
      </Tin>
    </g>
  );
};

// ================================================================= 6. BREU (mistério: cartas, o quinto)
export const Breu: React.FC = () => (
  <g>
    <Papel cor="#2a2430" />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#1a1622" opacity={0.9} /></Ag>
    <Brilho cx={960} cy={520} rx={900} ry={560} cor="#5a4a6a" op={0.55} />
    <Tin>
      <EstrelasClaras n={40} seed={961} y1={1080} />
      <path d="M-40 860 C500 830 1400 830 1960 860 L1960 1120 L-40 1120 Z" fill="#1f1a26" stroke="#000" strokeWidth={4} opacity={0.8} />
    </Tin>
  </g>
);

// ================================================================= 7. PORTÃO DO ÉDEN (Gn 3:24) — entardecer
export const Eden: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill="#e59a5a" opacity={0.6} /></Ag>
    <Ag ceu><rect x={-40} y={-40} width={2000} height={300} fill="#7a5a8a" opacity={0.55} /></Ag>
    <Brilho cx={960} cy={520} rx={420} ry={300} cor="#fff0b8" op={0.95} />
    <Tin>
      <Nuvem id="edN1" x0={-80} x1={520} yb={220} alt={110} seed={971} fill="#e8b48a" />
      <Nuvem id="edN2" x0={1380} x1={2000} yb={200} alt={120} seed={972} fill="#e8b48a" />
      {/* o jardim lá dentro, luminoso */}
      <path d="M760 640 C800 520 880 470 960 470 C1040 470 1120 520 1160 640 Z" fill="#cfe0a0" stroke={T} strokeWidth={4} />
      {[[860, 560, 50], [960, 520, 60], [1060, 560, 50]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#9fbf6f" stroke={T} strokeWidth={4} />)}
      {/* muros de árvores dos dois lados da entrada */}
      {[[-60, 760, 180], [120, 700, 190], [320, 650, 180], [520, 620, 150], [660, 600, 120]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y - r * 1.2} r={r} fill={i % 2 ? "#4f6a3a" : "#5f7a44"} stroke={T} strokeWidth={6} />)}
      {[[1980, 760, 180], [1800, 700, 190], [1600, 650, 180], [1400, 620, 150], [1260, 600, 120]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y - r * 1.2} r={r} fill={i % 2 ? "#4f6a3a" : "#5f7a44"} stroke={T} strokeWidth={6} />)}
      <Fx id="edMuroE" d="M-40 1120 L-40 520 C200 520 520 560 760 640 L760 700 C520 720 200 820 -40 1120 Z" fill="#46603a" h={[-40, 520, 760, 1120, 50, 11, 0.5]} />
      <Fx id="edMuroD" d="M1960 1120 L1960 520 C1720 520 1400 560 1160 640 L1160 700 C1400 720 1720 820 1960 1120 Z" fill="#46603a" h={[1160, 520, 1960, 1120, -50, 11, 0.5]} />
      {/* fora do jardim: chão seco e o caminho saindo */}
      <Terreno id="edCh" d="M-40 1120 C200 820 520 720 760 700 L1160 700 C1400 720 1720 820 1960 1120 Z" cor="#c9a46a" hach={[1200, 700, 1960, 1120]} />
      <path d="M900 700 L1020 700 L1260 1120 L660 1120 Z" fill="#e2c48e" stroke={T} strokeWidth={4.5} />
      {[[740, 1000], [1200, 980], [600, 1080], [1320, 1080]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-10 -26 M${x + 8} ${y} l4 -30 M${x + 16} ${y} l14 -22`} stroke={T} strokeWidth={3} />)}
    </Tin>
  </g>
);

// ================================================================= 8. RIO QUEBAR (Ez 1:1-4) — a tempestade vem do norte
export const Quebar: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={760} fill="#9a8a7a" opacity={0.55} /></Ag>
    <Ag ceu><path d="M-40 -40 L1500 -40 C1300 120 1100 300 700 420 C400 500 100 460 -40 520 Z" fill="#3a3446" opacity={0.85} /></Ag>
    <Brilho cx={520} cy={250} rx={420} ry={240} cor="#ffb04a" op={0.85} />
    <Tin>
      <Nuvem id="qbN1" x0={-80} x1={700} yb={380} alt={240} seed={981} fill="#4a4456" />
      <Nuvem id="qbN2" x0={500} x1={1300} yb={240} alt={200} seed={982} fill="#55506a" />
      <Nuvem id="qbN3" x0={1100} x1={1600} yb={120} alt={120} seed={983} fill="#625c74" />
      {[[330, 330, 1.2], [450, 300, 1.6], [580, 320, 1.4], [700, 340, 1.1], [520, 250, 1.0]].map(([x, y, k], i) => (
        <path key={i} d={`M${x - 60 * k} ${y} C${x - 70 * k} ${y - 60 * k} ${x - 20 * k} ${y - 90 * k} ${x} ${y - 150 * k} C${x + 20 * k} ${y - 90 * k} ${x + 70 * k} ${y - 60 * k} ${x + 60 * k} ${y} Z`} fill={i % 2 ? "#f2a63a" : "#f6c35a"} stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
      ))}
      <Raios cx={520} cy={260} de={0} ate={360} n={36} r0={150} r1={360} op={0.5} achata={0.6} seed={984} />
      <path d="M-40 640 C400 620 900 650 1400 630 C1600 622 1800 630 1960 626 L1960 700 L-40 700 Z" fill="#c9b07a" stroke={T} strokeWidth={5} />
    </Tin>
    <Ag><path d="M-40 700 C600 690 1300 710 1960 700 L1960 860 C1300 850 600 870 -40 860 Z" fill="#6f8a98" opacity={0.9} /></Ag>
    <Tin>
      <Ondas pts={[[200, 760, 100], [620, 800, 120], [1100, 740, 90], [1500, 800, 110], [1760, 750, 80]]} />
      <Terreno id="qbMargem" d="M-40 860 C500 840 1000 880 1400 850 C1700 830 1840 850 1960 845 L1960 1120 L-40 1120 Z" cor="#bfa576" hach={[1200, 850, 1960, 1120]} />
      {[80, 130, 170, 1700, 1750, 1800, 1850].map((x, i) => <path key={i} d={`M${x} 880 l-8 -120 M${x + 12} 880 l6 -140 M${x + 22} 880 l16 -100`} stroke={T} strokeWidth={3.5} />)}
      {[90, 1740, 1820].map((x) => <ellipse key={x} cx={x + 10} cy={770} rx={8} ry={22} fill="#7a5a3a" stroke={T} strokeWidth={3} />)}
    </Tin>
  </g>
);

// ================================================================= 9. NUVEM DE FOGO (Ez 1:4) — por dentro da tempestade
export const NuvemFogo: React.FC = () => (
  <g>
    <Papel cor="#3a2e34" />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#2c2330" opacity={0.9} /></Ag>
    <Brilho cx={960} cy={520} rx={1000} ry={700} cor="#ff9a3a" op={0.7} />
    <Brilho cx={960} cy={520} rx={560} ry={380} cor="#ffd98a" op={1} />
    <Tin>
      <Raios cx={960} cy={520} de={0} ate={360} n={70} r0={200} r1={1100} op={0.45} achata={0.8} seed={991} cor="#5a2a1a" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2, r0 = 430, r1 = 640;
        const x0 = 960 + Math.cos(a) * r0, y0 = 520 + Math.sin(a) * r0 * 0.7, x1 = 960 + Math.cos(a + 0.6) * r1, y1 = 520 + Math.sin(a + 0.6) * r1 * 0.7;
        return <path key={i} d={`M${x0.toFixed(0)} ${y0.toFixed(0)} Q${(960 + Math.cos(a + 0.3) * 620).toFixed(0)} ${(520 + Math.sin(a + 0.3) * 420).toFixed(0)} ${x1.toFixed(0)} ${y1.toFixed(0)}`} stroke="#f28a3a" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.8} />;
      })}
      <Nuvem id="nfN1" x0={-100} x1={560} yb={1000} alt={300} seed={992} fill="#4a3a42" />
      <Nuvem id="nfN2" x0={1360} x1={2020} yb={1000} alt={300} seed={993} fill="#4a3a42" />
      <Nuvem id="nfN3" x0={-100} x1={500} yb={200} alt={180} seed={994} fill="#4a3a42" />
      <Nuvem id="nfN4" x0={1420} x1={2020} yb={200} alt={180} seed={995} fill="#4a3a42" />
    </Tin>
  </g>
);

// ================================================================= 10. GLÓRIA COM ARCO-ÍRIS (Ez 1:26-28)
export const GloriaArco: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#3a4a66" opacity={0.75} /></Ag>
    <Brilho cx={960} cy={320} rx={800} ry={520} cor="#fff4d0" op={0.75} />
    <Brilho cx={960} cy={320} rx={460} ry={300} cor="#fff0b8" op={1} />
    <Tin>
      {/* arco-íris em volta do trono */}
      {["#c0392b", "#e67e22", "#f1c40f", "#7fb069", "#4f7397", "#6d6aa0"].map((c, i) => (
        <path key={c} d={`M${400 + i * 34} 640 A${560 - i * 34} ${520 - i * 34} 0 0 1 ${1520 - i * 34} 640`} stroke={c} strokeWidth={30} fill="none" opacity={0.85} />
      ))}
      <path d="M400 640 A560 520 0 0 1 1520 640" stroke={T} strokeWidth={4} fill="none" />
      <path d="M604 640 A356 316 0 0 1 1316 640" stroke={T} strokeWidth={4} fill="none" />
      {/* o firmamento, como cristal, e o trono cor de safira */}
      <path d="M420 640 L1500 640 L1440 690 L480 690 Z" fill="#dff0f2" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {[560, 700, 840, 980, 1120, 1260, 1400].map((x) => <path key={x} d={`M${x} 646 l-30 40`} stroke={T} strokeWidth={2.2} opacity={0.6} />)}
      <path d="M850 640 L850 470 Q960 420 1070 470 L1070 640 Z" fill="#4f6fae" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d="M820 640 L1100 640 L1100 610 L820 610 Z" fill="#3f5a92" stroke={T} strokeWidth={5} />
      <Raios cx={960} cy={420} de={0} ate={360} n={50} r0={120} r1={520} op={0.45} achata={0.9} seed={1001} />
      <Nuvem id="gaN1" x0={-80} x1={620} yb={980} alt={230} seed={1002} fill="#5a6478" />
      <Nuvem id="gaN2" x0={1300} x1={2000} yb={980} alt={230} seed={1003} fill="#5a6478" />
      <Terreno id="gaCh" d="M-40 940 C500 910 1400 920 1960 930 L1960 1120 L-40 1120 Z" cor="#a99a7a" hach={[1200, 920, 1960, 1120]} />
    </Tin>
  </g>
);

// ================================================================= 11. PÁTIO AO ENTARDECER (2Co 11:14) — chão largo para a sombra
export const Patio: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={600} fill="#d98a5a" opacity={0.55} /></Ag>
    <Ag ceu><rect x={-40} y={-40} width={2000} height={240} fill="#6a5a8a" opacity={0.5} /></Ag>
    <Brilho cx={1700} cy={500} rx={400} ry={240} cor="#ffe0a0" op={0.9} />
    <Tin>
      <circle cx={1700} cy={520} r={70} fill="#f6c35a" stroke={T} strokeWidth={4} />
      <Nuvem id="ptN1" x0={100} x1={600} yb={220} alt={90} seed={1011} fill="#e8b48a" />
      {[180, 520, 1400].map((x, i) => <Coluna key={x} id={`ptC${i}`} x={x} y0={240} y1={600} w={90} cor="#e8d4b0" capitel="#d6be8c" />)}
      <path d="M-40 600 L1960 600 L1960 640 L-40 640 Z" fill="#cdb48a" stroke={T} strokeWidth={5} />
      <path d="M-40 640 L1960 640 L1960 1120 L-40 1120 Z" fill="#dcc49a" stroke={T} strokeWidth={6} />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${960 + (i - 6) * 150} 640 L${960 + (i - 6) * 420} 1120`} stroke={T} strokeWidth={2.4} opacity={0.45} />)}
      {[700, 780, 880, 1000].map((y) => <path key={y} d={`M-40 ${y} L1960 ${y}`} stroke={T} strokeWidth={2.2} opacity={0.4} />)}
    </Tin>
  </g>
);

export const FUNDOS9: [string, React.ReactNode][] = [
  ["templo", <Templo key="a" />],
  ["campoNoite", <CampoNoite key="b" />],
  ["campoGloria", <CampoGloria key="c" />],
  ["santuario", <Santuario key="d" />],
  ["galeria", <Galeria key="e" />],
  ["breu", <Breu key="f" />],
  ["eden", <Eden key="g" />],
  ["quebar", <Quebar key="h" />],
  ["nuvemFogo", <NuvemFogo key="i" />],
  ["gloriaArco", <GloriaArco key="j" />],
  ["patio", <Patio key="k" />],
];
export const NOMES9 = FUNDOS9.map(([n]) => n);

export const Fundos9: React.FC<{ nomes?: string[] }> = () => {
  const f = useCurrentFrame();
  const [, el] = FUNDOS9[Math.min(f, FUNDOS9.length - 1)];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} />
        {el}
      </svg>
    </AbsoluteFill>
  );
};
