// Cenários do ep. 8 — todos inéditos (nenhum fundo de episódio anterior), no traço "Tinta e Papel".
// Pré-renderizados em PNG pela composição "Fundos8" (node tools/fundos.mjs Fundos8 ep8).
// escrivaninha · ceuAberto · estrelas (Gn 15:5) · manre (Gn 18:1) · tendaDentro · biblioteca · mapa (Jn 1:3)
// porto (Jope) · tempestade (Jn 1:4) · barriga (Jn 1:17) · fundoMar (Jn 2:3; Mq 7:19) · praia (Jn 2:10)
// prisao (Gn 39:20) · palacio (Gn 41:41) · lar (Is 49:15) · estrada (Lc 15:20) · amanhecer (final)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Grama, Hach, Montanha, Nuvem, Raios, Terreno, rng } from "../../estilo/pecas";
import { Ag, Brilho, Tin } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;
const Papel: React.FC<{ cor?: string }> = ({ cor = COR.papel }) => <rect x={-100} y={-100} width={2120} height={1280} fill={cor} />;
/** papel "levantado" (luz em aguada clara, sem multiply) */
const Luz: React.FC<{ children: React.ReactNode; op?: number }> = ({ children, op = 1 }) => <g filter="url(#aguada)" opacity={op}>{children}</g>;

/** Forma com preenchimento, hachura opcional (recortada) e contorno em tinta. */
const Fx: React.FC<{ id: string; d: string; fill: string; sw?: number; h?: [number, number, number, number, number?, number?, number?]; op?: number }> = ({ id, d, fill, sw = 5, h, op = 1 }) => (
  <g opacity={op}>
    <clipPath id={id}><path d={d} /></clipPath>
    <path d={d} fill={fill} />
    {h && <Hach id={`${id}h`} clip={id} x0={h[0]} y0={h[1]} x1={h[2]} y1={h[3]} ang={h[4] ?? -40} gap={h[5] ?? 10} op={h[6] ?? 0.5} seed={id.length + 3} />}
    <path d={d} fill="none" stroke={T} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/** Copa de árvore larga (lóbulos com contorno grosso por fora), como as nuvens de gravura. */
const Copa: React.FC<{ id: string; cs: [number, number, number][]; cor: string; h?: [number, number, number, number] }> = ({ id, cs, cor, h }) => {
  const circ = cs.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} />);
  return (
    <g>
      <clipPath id={id}>{circ}</clipPath>
      <g fill={T} stroke={T} strokeWidth={10}>{circ}</g>
      <g fill={cor}>{circ}</g>
      {h && <Hach id={`${id}h`} clip={id} x0={h[0]} y0={h[1]} x1={h[2]} y1={h[3]} ang={50} gap={9} op={0.5} seed={id.length} />}
      <g clipPath={`url(#${id})`} stroke={T} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.7}>
        {cs.map(([x, y, q], i) => i % 2 === 0 && <path key={i} d={`M${x - q * 0.4} ${y + q * 0.2} q${q * 0.25} ${-q * 0.25} ${q * 0.5} 0`} />)}
      </g>
    </g>
  );
};

/** Rolo de pergaminho deitado (ponta circular à vista). */
const RoloDeitado: React.FC<{ x: number; y: number; w: number; r?: number; cor?: string; fita?: boolean }> = ({ x, y, w, r = 26, cor = "#efe2c2", fita }) => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d={`M${x} ${y - r} L${x + w} ${y - r} A${r * 0.45} ${r} 0 0 1 ${x + w} ${y + r} L${x} ${y + r} Z`} fill={cor} />
    <ellipse cx={x} cy={y} rx={r * 0.45} ry={r} fill="#e0cfa6" />
    <ellipse cx={x} cy={y} rx={r * 0.16} ry={r * 0.4} fill="none" strokeWidth={2.4} />
    {fita && <path d={`M${x + w * 0.45} ${y - r} L${x + w * 0.45} ${y + r} M${x + w * 0.5} ${y - r} L${x + w * 0.5} ${y + r}`} stroke={COR.verm} strokeWidth={6} />}
  </g>
);

/** Fileiras de pedra (parede), traço fino em tinta. */
const Pedras: React.FC<{ x0: number; y0: number; x1: number; y1: number; bw?: number; bh?: number; seed?: number; op?: number; cor?: string }> = ({ x0, y0, x1, y1, bw = 200, bh = 100, seed = 1, op = 0.55, cor }) => {
  const r = rng(seed);
  const els: React.ReactNode[] = [];
  for (let j = 0, y = y0; y < y1; j++, y += bh) {
    for (let i = 0, x = x0 - (j % 2) * bw * 0.5; x < x1; i++, x += bw) {
      const w = bw - 8 - r() * 10, h = bh - 8 - r() * 8;
      els.push(<rect key={`${i}-${j}`} x={x + 4 + r() * 4} y={y + 4} width={w} height={h} rx={14 + r() * 8} fill={cor ? cor : "none"} opacity={cor ? 0.25 + r() * 0.3 : 1} stroke={T} strokeWidth={2.6} />);
    }
  }
  return <g opacity={op}>{els}</g>;
};

/** Chama de lamparina com riscos de luz. */
const Chama: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Raios cx={0} cy={-20} de={0} ate={360} n={18} r0={40} r1={90} op={0.55} achata={1} seed={9} />
    <path d="M0 0 C-16 -14 -12 -34 0 -58 C12 -34 16 -14 0 0 Z" fill="#f2b84a" stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M0 -6 C-6 -14 -5 -24 0 -34 C5 -24 6 -14 0 -6 Z" fill="#fbe7a6" />
  </g>
);

/** Lamparina de barro. */
const Lamparina: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 C-70 -40 40 -46 70 -22 L96 -30 L88 -12 C60 6 -50 14 -70 0 Z" fill="#b86a42" stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-40 -26 q30 -10 60 0" stroke={T} strokeWidth={3} fill="none" />
    <path d="M-64 -14 q-26 -6 -26 12 q0 16 22 12" stroke={T} strokeWidth={4.5} fill="none" />
    <Chama x={92} y={-30} s={0.9} />
  </g>
);

/** Estrelas claras sobre céu escuro (traço de tinta em volta das maiores). */
const EstrelasClaras: React.FC<{ n: number; seed: number; y1?: number }> = ({ n, seed, y1 = 640 }) => {
  const r = rng(seed);
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = r() * 1920, y = Math.pow(r(), 1.25) * y1, q = r();
    if (q < 0.06) {
      const s = 14 + r() * 12;
      els.push(<path key={i} transform={`translate(${x.toFixed(0)} ${y.toFixed(0)})`} d={`M0 ${-s} Q${s * 0.2} ${-s * 0.2} ${s} 0 Q${s * 0.2} ${s * 0.2} 0 ${s} Q${-s * 0.2} ${s * 0.2} ${-s} 0 Q${-s * 0.2} ${-s * 0.2} 0 ${-s} Z`} fill="#f6ecd0" stroke={T} strokeWidth={2.4} strokeLinejoin="round" />);
    } else if (q < 0.28) {
      els.push(<path key={i} d={`M${x - 6} ${y} L${x + 6} ${y} M${x} ${y - 6} L${x} ${y + 6}`} stroke="#f6ecd0" strokeWidth={2.6} strokeLinecap="round" />);
    } else els.push(<circle key={i} cx={x} cy={y} r={1.5 + r() * 2.4} fill="#f6ecd0" />);
  }
  return <g>{els}</g>;
};

/** Casa de pedra de teto plano (casario de Jope, casa do pai). */
const Casa: React.FC<{ id: string; x: number; y: number; w: number; h: number; cor: string; jan?: number; porta?: boolean; luz?: boolean }> = ({ id, x, y, w, h, cor, jan = 1, porta = true, luz }) => (
  <g>
    <Fx id={id} d={`M${x} ${y} L${x} ${y - h} L${x + w} ${y - h} L${x + w} ${y} Z`} fill={cor} h={[x + w * 0.72, y - h, x + w, y, -60, 8, 0.45]} />
    <path d={`M${x - 10} ${y - h} L${x + w + 10} ${y - h} L${x + w + 10} ${y - h - 20} L${x - 10} ${y - h - 20} Z`} fill={cor} stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
    {Array.from({ length: jan }, (_, i) => {
      const jx = x + (w * (i + 1)) / (jan + 1) - 14, jy = y - h * 0.68;
      return <path key={i} d={`M${jx} ${jy + 40} L${jx} ${jy + 10} Q${jx + 14} ${jy - 6} ${jx + 28} ${jy + 10} L${jx + 28} ${jy + 40} Z`} fill={luz ? "#f3cf7a" : "#3a2c24"} stroke={T} strokeWidth={3.5} />;
    })}
    {porta && <path d={`M${x + w * 0.18} ${y} L${x + w * 0.18} ${y - h * 0.42} Q${x + w * 0.29} ${y - h * 0.55} ${x + w * 0.4} ${y - h * 0.42} L${x + w * 0.4} ${y} Z`} fill="#6b4a3a" stroke={T} strokeWidth={3.5} />}
  </g>
);

// ================================================================= 1. ESCRIVANINHA (gancho: a lista, os selos)
export const Escrivaninha: React.FC = () => (
  <g>
    <Papel />
    <Ag><rect x={-40} y={-40} width={2000} height={820} fill="#cdb48e" opacity={0.85} /></Ag>
    <Ag><path d="M-40 -40 L1960 -40 L1960 140 C1400 190 600 120 -40 170 Z" fill="#8f7354" opacity={0.45} /></Ag>
    <Tin>
      <Pedras x0={-60} y0={-20} x1={1980} y1={770} bw={230} bh={112} seed={801} op={0.5} />
      <Fx id="esNi" d="M1360 700 L1360 330 Q1360 180 1530 180 Q1700 180 1700 330 L1700 700 Z" fill="#5b4535" h={[1360, 180, 1700, 700, 60, 9, 0.45]} />
      <path d="M1370 470 L1690 470 M1370 600 L1690 600" stroke={T} strokeWidth={6} />
      <RoloDeitado x={1420} y={440} w={200} r={24} />
      <RoloDeitado x={1440} y={392} w={170} r={22} cor="#e8d7b0" fita />
      <RoloDeitado x={1400} y={570} w={230} r={26} />
      <path d="M1440 670 q30 -40 60 0 q30 -40 60 0 q30 -40 60 0" stroke={T} strokeWidth={3} fill="#e8d7b0" />
      <path d="M120 420 L560 420 L560 446 L120 446 Z" fill="#8b5a35" stroke={T} strokeWidth={4.5} />
      <path d="M150 420 C140 360 170 330 200 330 C230 330 260 360 250 420 Z" fill="#c07a4e" stroke={T} strokeWidth={4} />
      <path d="M180 330 L220 330 L216 310 L184 310 Z" fill="#c07a4e" stroke={T} strokeWidth={4} />
      <path d="M300 420 C290 380 310 350 340 350 C370 350 390 380 380 420 Z" fill="#9a8a6a" stroke={T} strokeWidth={4} />
      <path d="M430 420 L430 360 L520 360 L520 420 Z" fill="#7d6a52" stroke={T} strokeWidth={4} />
      <path d="M430 380 L520 380" stroke={T} strokeWidth={3} />
      <Fx id="esTp" d="M-60 770 L1980 770 L1980 850 L-60 850 Z" fill="#a7744a" h={[-60, 770, 1980, 850, -10, 14, 0.25]} />
      <Fx id="esFr" d="M-60 850 L1980 850 L1980 1140 L-60 1140 Z" fill="#7d5233" h={[-60, 850, 1980, 1140, -70, 12, 0.45]} />
      {[260, 760, 1260, 1760].map((x) => <path key={x} d={`M${x} 856 L${x - 4} 1140`} stroke={T} strokeWidth={3.5} />)}
      {[0, 1, 2].map((k) => <path key={k} d={`M${-60} ${790 + k * 20} C600 ${786 + k * 20} 1300 ${796 + k * 20} 1980 ${788 + k * 20}`} stroke={T} strokeWidth={1.8} fill="none" opacity={0.5} />)}
      <path d="M250 800 C230 760 240 730 280 724 L320 724 C360 730 370 760 350 800 Z" fill="#3a3a48" stroke={T} strokeWidth={4.5} />
      <path d="M280 724 L284 706 L316 706 L320 724" fill="#3a3a48" stroke={T} strokeWidth={4} />
      <path d="M300 712 C330 640 380 560 470 500 C430 580 380 650 304 716 Z" fill={COR.la} stroke={T} strokeWidth={4} strokeLinejoin="round" />
      <path d="M306 708 C350 640 400 580 462 512" stroke={T} strokeWidth={2.4} fill="none" />
      <Lamparina x={1560} y={792} s={1.1} />
      <ellipse cx={1560} cy={800} rx={110} ry={12} fill={T} opacity={0.25} />
    </Tin>
  </g>
);

// ================================================================= 2. CÉU ABERTO (Deus pode tudo? / voz de Deus)
export const CeuAberto: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill={COR.azul} opacity={0.55} /></Ag>
    <Ag ceu><path d="M-40 -40 L700 -40 C560 180 380 380 -40 480 Z M1960 -40 L1220 -40 C1360 180 1540 380 1960 480 Z" fill={COR.azul2} opacity={0.6} /></Ag>
    <Luz op={0.85}><ellipse cx={960} cy={260} rx={420} ry={330} fill={COR.papelClaro} /></Luz>
    <Brilho cx={960} cy={250} rx={360} ry={280} cor="#ffe9b0" op={0.8} />
    <Tin>
      <Raios cx={960} cy={250} de={0} ate={360} n={90} r0={170} r1={900} op={0.5} achata={0.9} seed={802} />
      <Nuvem id="caN1" x0={-80} x1={620} yb={420} alt={190} seed={803} />
      <Nuvem id="caN2" x0={1300} x1={2000} yb={430} alt={200} seed={804} />
      <Nuvem id="caN3" x0={-60} x1={520} yb={700} alt={170} seed={805} />
      <Nuvem id="caN4" x0={1420} x1={1990} yb={690} alt={160} seed={806} />
      <Nuvem id="caN5" x0={520} x1={800} yb={560} alt={90} seed={807} />
      <Nuvem id="caN6" x0={1130} x1={1420} yb={560} alt={90} seed={808} />
      <Terreno id="caCh" d="M-40 930 C300 890 700 940 1000 905 C1400 870 1700 920 1960 900 L1960 1120 L-40 1120 Z" cor={COR.salvia} hach={[1000, 900, 1960, 1120]} />
      {[220, 300, 1600, 1680, 1740].map((x, i) => (
        <g key={x}><path d={`M${x} ${905 + (i % 2) * 6} L${x} ${880}`} stroke={T} strokeWidth={4} /><path d={`M${x} ${790 + (i % 2) * 12} C${x + 22} ${830} ${x + 20} ${870} ${x} ${885} C${x - 20} ${870} ${x - 22} ${830} ${x} ${790 + (i % 2) * 12} Z`} fill={COR.salvia2} stroke={T} strokeWidth={4} /></g>
      ))}
    </Tin>
  </g>
);

// ================================================================= 3. CÉU ESTRELADO (Gn 15:5)
export const CeuEstrelas: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#232d45" opacity={0.95} /></Ag>
    <Ag ceu><path d="M-40 -40 L900 -40 C700 160 300 260 -40 300 Z" fill="#151b2c" opacity={0.6} /></Ag>
    <Luz op={0.32}><path d="M-40 560 C300 440 700 300 1100 220 C1500 140 1800 60 1960 -40 L1960 160 C1700 260 1400 330 1100 400 C700 490 300 620 -40 720 Z" fill="#e8e2cc" /></Luz>
    <Tin>
      <EstrelasClaras n={260} seed={811} y1={760} />
      <Terreno id="esDu1" d="M-40 800 C200 760 520 790 760 770 C1100 740 1300 790 1600 760 C1760 745 1880 760 1960 750 L1960 1120 L-40 1120 Z" cor="#4a4250" />
      <Terreno id="esDu2" d="M-40 880 C400 840 800 900 1200 870 C1500 850 1760 880 1960 860 L1960 1120 L-40 1120 Z" cor="#6b5a50" hach={[1100, 860, 1960, 1120]} />
      <path d="M380 880 C384 820 370 770 400 700 M392 760 C360 730 330 720 300 700 M400 720 C440 700 470 690 500 680" stroke={T} strokeWidth={10} fill="none" strokeLinecap="round" />
      <Copa id="esAc" cs={[[300, 680, 40], [370, 660, 52], [450, 664, 48], [520, 676, 36], [410, 690, 40]]} cor="#3e4a3c" />
      <path d="M1290 880 L1360 712 L1500 660 L1640 712 L1710 880 Z" fill="#4d3d33" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {[1380, 1440, 1560, 1620].map((x) => <path key={x} d={`M${x} 690 L${x + (x - 1500) * 0.2} 880`} stroke={T} strokeWidth={3} opacity={0.6} />)}
      <path d="M1460 880 L1470 770 Q1500 750 1530 770 L1540 880 Z" fill="#f0c25e" stroke={T} strokeWidth={4} />
      <Raios cx={1500} cy={820} de={180} ate={360} n={16} r0={70} r1={130} op={0.55} achata={1} seed={812} />
      <path d="M1290 880 L1230 900 M1710 880 L1770 900 M1360 712 L1250 880 M1640 712 L1750 880" stroke={T} strokeWidth={2.4} />
      {[[820, 905, 1], [1010, 925, -1]].map(([x, y, sx], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${sx} 1)`}>
          <path d="M-90 0 C-100 -40 -70 -70 -30 -70 C-10 -100 30 -100 46 -66 C70 -60 84 -40 80 0 Z" fill="#8a6a4a" stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M74 -30 C100 -50 110 -90 118 -110 L142 -112 C150 -104 146 -92 132 -92 C126 -70 112 -36 84 -6" fill="#8a6a4a" stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M-70 0 L-40 6 M20 0 L50 6" stroke={T} strokeWidth={4.5} />
          <circle cx={132} cy={-104} r={2.6} fill={T} />
        </g>
      ))}
    </Tin>
  </g>
);

// ================================================================= 4. MANRE (Gn 18:1) — a tenda debaixo do grande carvalho, de dia
export const Manre: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={760} fill={COR.azul} opacity={0.42} /></Ag>
    <Brilho cx={1600} cy={200} rx={420} ry={300} cor="#fff0c4" op={0.9} />
    <Tin>
      <circle cx={1600} cy={190} r={62} fill="#f4cf7e" stroke={T} strokeWidth={4.5} />
      <Raios cx={1600} cy={190} de={0} ate={360} n={36} r0={90} r1={190} op={0.45} achata={1} seed={821} />
      <Montanha id="mnM" pts={[[-40, 640], [300, 560], [620, 620], [980, 540], [1340, 610], [1700, 560], [1960, 620]]} base={760} cor="#c2ad88" />
      <Terreno id="mnCh" d="M-40 740 C500 700 1200 750 1960 715 L1960 1120 L-40 1120 Z" cor="#c8b27a" hach={[-40, 900, 1960, 1120]} />
      <Ag><ellipse cx={720} cy={900} rx={560} ry={70} fill="#6b5a3a" opacity={0.45} /></Ag>
      <path d="M640 910 C660 800 640 700 600 600 L700 590 C720 690 760 800 790 910 Z" fill="#7a5236" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d="M612 640 C560 580 480 540 400 520 M680 600 C740 540 820 500 920 480 M650 620 C650 540 640 470 620 400" stroke={T} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M612 640 C560 580 480 540 400 520 M680 600 C740 540 820 500 920 480 M650 620 C650 540 640 470 620 400" stroke="#7a5236" strokeWidth={7} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${660 + k * 26} 900 C${662 + k * 22} 820 ${650 + k * 18} 720 ${626 + k * 16} 620`} stroke={T} strokeWidth={2.2} fill="none" opacity={0.6} />)}
      <Copa id="mnCp" cs={[[300, 470, 110], [440, 390, 130], [620, 330, 150], [800, 360, 140], [960, 440, 110], [380, 520, 90], [560, 480, 110], [760, 480, 110], [900, 520, 80]]} cor="#869c62" h={[620, 300, 1080, 600]} />
      <clipPath id="mnTc"><path d="M1180 880 L1250 690 L1430 640 L1610 690 L1680 880 Z" /></clipPath>
      <path d="M1180 880 L1250 690 L1430 640 L1610 690 L1680 880 Z" fill="#5b4636" />
      {[1300, 1370, 1490, 1560].map((x) => <path key={x} d={`M${x} 668 L${x + (x - 1430) * 0.22} 880`} stroke={T} strokeWidth={3} opacity={0.6} />)}
      <Hach id="mnTh" clip="mnTc" x0={1430} y0={640} x1={1680} y1={880} ang={-60} gap={9} op={0.4} />
      <path d="M1180 880 L1250 690 L1430 640 L1610 690 L1680 880 Z" fill="none" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d="M1380 880 L1392 750 Q1430 730 1468 750 L1480 880 Z" fill="#2e231c" stroke={T} strokeWidth={4} />
      <path d="M1250 690 L1140 880 M1610 690 L1720 880" stroke={T} strokeWidth={2.4} />
      <Grama pts={[[140, 960], [980, 990], [1120, 930], [1800, 980], [1500, 1010]]} />
    </Tin>
  </g>
);

// ================================================================= 5. DENTRO DA TENDA (anos de espera)
export const TendaDentro: React.FC = () => (
  <g>
    <Papel cor="#d8c3a0" />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8a6c52" opacity={0.5} /></Ag>
    <Tin>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${-40 + i * 170} ${-40} L${-40 + i * 170} 820 L${130 + i * 170} 820 L${130 + i * 170} ${-40} Z`} fill={i % 2 ? "#6e5644" : "#83694f"} opacity={0.85} />
      ))}
      {Array.from({ length: 12 }, (_, i) => <path key={`l${i}`} d={`M${-40 + i * 170} -40 C${-30 + i * 170} 300 ${-50 + i * 170} 600 ${-40 + i * 170} 820`} stroke={T} strokeWidth={2.6} fill="none" opacity={0.7} />)}
      <path d="M-40 -40 L1960 -40 L1960 120 C1520 200 1220 60 960 40 C700 60 400 200 -40 120 Z" fill="#4e3c30" opacity={0.6} />
      <path d="M-40 120 C400 200 700 60 960 40 C1220 60 1520 200 1960 120" stroke={T} strokeWidth={5} fill="none" />
      <path d="M1500 820 L1540 300 Q1640 240 1740 300 L1780 820 Z" fill="#26304a" stroke={T} strokeWidth={5} />
      {[[1580, 380], [1690, 340], [1640, 460], [1720, 520], [1600, 560]].map(([x, y], i) => <path key={i} d={`M${x - 6} ${y} L${x + 6} ${y} M${x} ${y - 6} L${x} ${y + 6}`} stroke="#f6ecd0" strokeWidth={2.6} />)}
      <path d="M1500 820 C1520 600 1530 420 1540 300 C1500 420 1470 600 1440 820 Z" fill="#7a5f4a" stroke={T} strokeWidth={4} />
      <Fx id="tdMa" d="M944 -40 L976 -40 L980 900 L940 900 Z" fill="#7a5236" h={[960, -40, 980, 900, 80, 8, 0.5]} />
      <path d="M960 250 L900 330 M960 250 L1020 330" stroke={T} strokeWidth={2.6} />
      <path d="M880 330 L1040 330 L1020 360 L900 360 Z" fill="#b86a42" stroke={T} strokeWidth={4} />
      <Chama x={960} y={330} s={0.8} />
      <path d="M-40 820 L1960 820 L1960 1120 L-40 1120 Z" fill="#9c7a56" stroke={T} strokeWidth={5} />
      <Fx id="tdTp" d="M180 880 L1700 880 L1820 1060 L60 1060 Z" fill={COR.verm} h={[60, 880, 1820, 1060, -20, 14, 0.25]} />
      <path d="M200 900 L1690 900 L1790 1040 L90 1040 Z" fill="none" stroke={COR.ouro} strokeWidth={6} />
      {[300, 560, 820, 1080, 1340, 1600].map((x) => <path key={x} d={`M${x} 930 L${x + 40} 970 L${x} 1010 L${x - 40} 970 Z`} fill={COR.ouro} stroke={T} strokeWidth={3} />)}
      <path d="M120 870 C100 820 140 780 220 790 C300 780 330 830 300 870 Z" fill="#c9a86a" stroke={T} strokeWidth={4.5} />
      <path d="M1340 860 C1330 800 1350 760 1390 740 L1390 720 L1430 720 L1430 740 C1470 760 1490 800 1480 860 Z" fill="#c07a4e" stroke={T} strokeWidth={4.5} />
    </Tin>
  </g>
);

// ================================================================= 6. BIBLIOTECA (o produto: de Gênesis a Apocalipse)
export const Biblioteca: React.FC = () => {
  const r = rng(831);
  const lomb: React.ReactNode[] = [];
  const cores = ["#8f3427", "#4f7397", "#5f8a62", "#8a5b8c", "#c18a33", "#3f7f86", "#c46a3a", "#6d6aa0", "#7d5233"];
  [150, 390, 630].forEach((y, row) => {
    let x = 40;
    while (x < 1880) {
      if (x > 700 && x < 1220) { x = 1220; continue; }
      const w = 26 + r() * 26, h = 150 + r() * 50;
      lomb.push(<rect key={`${row}-${x}`} x={x} y={y + 200 - h} width={w} height={h} fill={cores[Math.floor(r() * cores.length)]} stroke={T} strokeWidth={3.5} />);
      if (r() < 0.5) lomb.push(<path key={`f${row}-${x}`} d={`M${x + 4} ${y + 200 - h + 22} L${x + w - 4} ${y + 200 - h + 22} M${x + 4} ${y + 176} L${x + w - 4} ${y + 176}`} stroke={COR.ouro} strokeWidth={3} />);
      x += w + 2;
    }
  });
  return (
    <g>
      <Papel />
      <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#a7744a" opacity={0.55} /></Ag>
      <Tin>
        <rect x={20} y={60} width={1880} height={830} fill="#6b4530" stroke={T} strokeWidth={6} />
        {lomb}
        {[350, 590, 830].map((y) => <Fx key={y} id={`bbP${y}`} d={`M0 ${y} L1920 ${y} L1920 ${y + 26} L0 ${y + 26} Z`} fill="#8b5a35" h={[0, y, 1920, y + 26, 0, 8, 0.4]} />)}
        <Fx id="bbJ" d="M720 890 L720 300 Q720 110 970 110 Q1220 110 1220 300 L1220 890 Z" fill="#e9dcbc" />
        <Luz op={0.9}><path d="M740 880 L740 310 Q740 130 970 130 Q1200 130 1200 310 L1200 880 Z" fill="#fff4d6" /></Luz>
        <Raios cx={970} cy={300} de={0} ate={360} n={60} r0={140} r1={560} op={0.35} achata={1} seed={832} />
        <path d="M970 110 L970 890 M720 420 L1220 420" stroke={T} strokeWidth={6} opacity={0.75} />
        <path d="M-40 890 L1960 890 L1960 1120 L-40 1120 Z" fill="#9a6c46" stroke={T} strokeWidth={5} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M-40 ${920 + k * 50} L1960 ${916 + k * 52}`} stroke={T} strokeWidth={2} opacity={0.5} />)}
      </Tin>
    </g>
  );
};

// ================================================================= 7. MAPA (Jn 1:3 — Nínive a leste, Társis a oeste)
export const Mapa: React.FC = () => (
  <g>
    <Papel cor="#e9d8ae" />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#d9c08a" opacity={0.45} /></Ag>
    <Ag><path d="M-40 -40 L1960 -40 L1960 1120 L-40 1120 Z M60 70 L1860 70 L1860 1010 L60 1010 Z" fill="#8a6a3a" opacity={0.5} fillRule="evenodd" /></Ag>
    <Ag><path d="M60 600 C160 610 240 570 280 500 C320 420 300 350 380 320 C460 300 540 350 620 320 L700 470 L744 476 L724 330 C800 280 900 320 980 290 C1050 270 1080 330 1090 420 C1104 560 1080 700 1100 800 C1080 860 1000 900 900 880 C700 850 420 890 200 860 C140 852 100 846 60 846 Z" fill="#5b8cbc" opacity={0.9} /></Ag>
    <Tin>
      <path d="M60 600 C160 610 240 570 280 500 C320 420 300 350 380 320 C460 300 540 350 620 320 L700 470 L744 476 L724 330 C800 280 900 320 980 290 C1050 270 1080 330 1090 420 C1104 560 1080 700 1100 800 C1080 860 1000 900 900 880 C700 850 420 890 200 860 C140 852 100 846 60 846" stroke={T} strokeWidth={5} fill="none" />
      {[[420, 600], [620, 560], [820, 620], [560, 760], [900, 420], [300, 720]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q15 -10 30 0 q15 10 30 0 M${x + 14} ${y + 18} q15 -10 30 0`} stroke={T} strokeWidth={2.6} fill="none" opacity={0.7} />)}
      <path d="M440 680 C460 640 500 640 510 680 C520 720 560 720 570 680 C580 640 620 640 630 680" stroke={T} strokeWidth={5} fill="none" />
      <path d="M630 680 C636 660 660 654 670 668 L656 684 Z" fill={COR.salvia} stroke={T} strokeWidth={3.5} />
      {[[1300, 420], [1370, 450], [1440, 400], [1260, 600], [1500, 700], [1580, 660]].map(([x, y], i) => <path key={i} d={`M${x - 30} ${y} L${x} ${y - 40} L${x + 30} ${y} M${x} ${y - 40} L${x + 10} ${y - 14}`} stroke={T} strokeWidth={3.5} fill="none" />)}
      <path d="M1640 150 C1660 260 1700 340 1690 440 C1680 560 1740 640 1760 760 C1780 860 1820 940 1840 1010" stroke="#6f8ea6" strokeWidth={8} fill="none" />
      <path d="M1640 150 C1660 260 1700 340 1690 440 C1680 560 1740 640 1760 760 C1780 860 1820 940 1840 1010" stroke={T} strokeWidth={2.4} fill="none" />
      <g transform="translate(1540 880)">
        <circle r={62} fill="none" stroke={T} strokeWidth={3} />
        <path d="M0 -90 L14 -14 L90 0 L14 14 L0 90 L-14 14 L-90 0 L-14 -14 Z" fill={COR.papelClaro} stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M0 -90 L14 -14 L0 0 Z M90 0 L14 14 L0 0 Z M0 90 L-14 14 L0 0 Z M-90 0 L-14 -14 L0 0 Z" fill={COR.verm} />
        <text y={-102} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={T}>N</text>
      </g>
    </Tin>
  </g>
);

// ================================================================= 8. PORTO DE JOPE (Jn 1:3)
export const Porto: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={640} fill={COR.azul} opacity={0.45} /></Ag>
    <Brilho cx={1560} cy={180} rx={380} ry={260} cor="#fff0c4" op={0.85} />
    <Tin>
      <circle cx={1560} cy={170} r={56} fill="#f4cf7e" stroke={T} strokeWidth={4.5} />
      <Nuvem id="ptN1" x0={900} x1={1300} yb={230} alt={80} seed={841} />
      <Nuvem id="ptN2" x0={1700} x1={1990} yb={330} alt={70} seed={842} />
      <path d="M-40 600 L1960 600 L1960 1120 L-40 1120 Z" fill="#7a9fb2" stroke={T} strokeWidth={5} />
      {[[900, 660], [1250, 700], [1600, 650], [1800, 760], [1100, 820], [1500, 880], [1750, 960]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q20 -12 40 0 q20 12 40 0`} stroke={T} strokeWidth={2.8} fill="none" />)}
      <path d="M1660 600 L1760 600 L1745 615 L1675 615 Z" fill="#8b5a35" stroke={T} strokeWidth={3} />
      <path d="M1710 600 L1710 540 L1745 590 Z" fill={COR.la} stroke={T} strokeWidth={3} />
      <Terreno id="ptMo" d="M-40 640 C80 520 260 470 420 500 C560 530 640 600 700 640 L700 1120 L-40 1120 Z" cor="#c2ad88" />
      <Casa id="ptC1" x={40} y={560} w={150} h={110} cor="#e2cfa6" jan={1} porta={false} />
      <Casa id="ptC2" x={200} y={520} w={170} h={130} cor="#d6bf94" jan={2} porta={false} />
      <Casa id="ptC3" x={390} y={560} w={140} h={100} cor="#e2cfa6" jan={1} porta={false} />
      <Fx id="ptCa" d="M-40 760 L840 760 L880 800 L880 1120 L-40 1120 Z" fill="#b5a487" h={[500, 760, 880, 1120, -60, 10, 0.4]} />
      <Pedras x0={-60} y0={800} x1={880} y1={1120} bw={170} bh={90} seed={843} op={0.5} />
      <path d="M-40 760 L840 760 L880 800" stroke={T} strokeWidth={5} fill="none" />
      {[620, 790].map((x) => <g key={x}><rect x={x - 14} y={700} width={28} height={66} fill="#7a5236" stroke={T} strokeWidth={4} /><path d={`M${x - 16} 716 L${x + 16} 716`} stroke={T} strokeWidth={3} /></g>)}
      <path d="M780 730 C840 760 900 770 960 760" stroke={T} strokeWidth={3} fill="none" />
      <path d="M120 760 C110 700 110 680 120 640 L200 640 C210 680 210 700 200 760 Z" fill="#9a6a42" stroke={T} strokeWidth={4} />
      <path d="M114 670 L206 670 M114 730 L206 730" stroke={T} strokeWidth={3} />
      <path d="M230 760 L230 680 L330 680 L330 760 Z M230 680 L330 760 M330 680 L230 760" fill="#b88a5a" stroke={T} strokeWidth={4} />
      {[[1000, 300], [1080, 260], [1180, 330]].map(([x, y], i) => <path key={i} d={`M${x - 20} ${y} q10 -12 20 0 q10 -12 20 0`} stroke={T} strokeWidth={3} fill="none" />)}
    </Tin>
  </g>
);

// ================================================================= 9. TEMPESTADE (Jn 1:4)
export const Tempestade: React.FC = () => {
  const r = rng(851);
  let chuva = "";
  for (let i = 0; i < 140; i++) { const x = r() * 2100 - 100, y = r() * 900; chuva += `M${x.toFixed(0)} ${y.toFixed(0)} l-26 70 `; }
  return (
    <g>
      <Papel />
      <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#3a4356" opacity={0.92} /></Ag>
      <Ag ceu><path d="M-40 -40 L1960 -40 L1960 340 C1500 280 1200 400 800 320 C400 250 200 350 -40 300 Z" fill="#1f2433" opacity={0.75} /></Ag>
      <Tin>
        <Nuvem id="tpN1" x0={-80} x1={760} yb={250} alt={170} seed={852} fill="#5a6072" />
        <Nuvem id="tpN2" x0={880} x1={2000} yb={220} alt={180} seed={853} fill="#5a6072" />
        <Nuvem id="tpN3" x0={500} x1={1200} yb={360} alt={110} seed={854} fill="#6a7082" />
        <path d="M1560 300 L1520 420 L1560 420 L1500 560 L1600 400 L1560 400 L1600 300 Z" fill="#f2d27a" stroke={T} strokeWidth={4} strokeLinejoin="round" />
        <path d={chuva} stroke="#cfd6dc" strokeWidth={2.2} opacity={0.55} strokeLinecap="round" />
        <path d="M-40 640 C120 560 240 600 340 560 C440 520 520 620 660 580 C800 540 880 470 1020 520 C1160 570 1260 520 1380 500 C1520 480 1600 600 1760 560 C1860 535 1920 560 1960 550 L1960 1120 L-40 1120 Z" fill="#3d5f74" stroke={T} strokeWidth={5} />
        <path d="M-40 780 C160 700 300 820 460 740 C600 670 700 640 820 700 C960 770 1080 760 1200 700 C1340 630 1460 700 1600 760 C1740 820 1860 720 1960 700 L1960 1120 L-40 1120 Z" fill="#2f4c5f" stroke={T} strokeWidth={5} />
        <path d="M-40 940 C200 860 380 960 560 900 C740 840 860 900 1020 940 C1200 990 1380 880 1560 900 C1720 920 1840 960 1960 930 L1960 1120 L-40 1120 Z" fill="#253e4e" stroke={T} strokeWidth={5} />
        {[[340, 560], [1020, 520], [1380, 500], [460, 740], [1200, 700], [560, 900], [1560, 900]].map(([x, y], i) => (
          <path key={i} d={`M${x - 70} ${y + 14} C${x - 40} ${y - 30} ${x + 10} ${y - 40} ${x + 40} ${y - 14} C${x + 20} ${y - 26} ${x - 6} ${y - 16} ${x + 4} ${y + 4} C${x - 20} ${y - 6} ${x - 44} ${y} ${x - 70} ${y + 14} Z`} fill="#e8eef0" stroke={T} strokeWidth={4} strokeLinejoin="round" />
        ))}
        <clipPath id="tpHc"><rect x={-40} y={800} width={2000} height={320} /></clipPath>
        <Hach id="tpHa" clip="tpHc" x0={-40} y0={800} x1={1960} y1={1120} ang={-15} gap={12} op={0.4} />
      </Tin>
    </g>
  );
};

// ================================================================= 10. DENTRO DO PEIXE (Jn 1:17)
export const Barriga: React.FC = () => (
  <g>
    <Papel cor="#cfa894" />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#7a3d3a" opacity={0.8} /></Ag>
    <Ag><ellipse cx={960} cy={560} rx={620} ry={380} fill="#a85a50" opacity={0.6} /></Ag>
    <Tin>
      <path d="M800 970 C800 820 870 760 960 760 C1050 760 1120 820 1120 970 Z" fill="#2e1416" stroke={T} strokeWidth={5} />
      {[[960, 1100, 1000, 980, 46], [960, 1060, 800, 760, 36], [960, 1020, 620, 580, 28], [960, 990, 460, 430, 22], [960, 970, 320, 300, 16]].map(([cx, cy, rx, ry, w], i) => (
        <g key={i}>
          <path d={`M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`} stroke={T} strokeWidth={w + 10} fill="none" />
          <path d={`M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`} stroke="#eadcc0" strokeWidth={w} fill="none" />
          <path d={`M${cx - rx + w * 0.2} ${cy} A${rx - w * 0.2} ${ry - w * 0.2} 0 0 1 ${cx} ${cy - ry + w * 0.2}`} stroke={T} strokeWidth={2.2} fill="none" opacity={0.5} />
        </g>
      ))}
      <path d="M-40 900 C300 880 600 910 960 890 C1300 870 1600 905 1960 890 L1960 1120 L-40 1120 Z" fill="#5f7f7a" stroke={T} strokeWidth={5} />
      {[[300, 930], [800, 960], [1300, 940], [1700, 980]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q20 -10 40 0 q20 10 40 0`} stroke={T} strokeWidth={2.6} fill="none" />)}
      <path d="M180 900 C160 840 210 800 190 740 M220 900 C240 860 220 820 250 780 M1680 900 C1700 840 1650 800 1680 740" stroke="#4f6a4a" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M180 900 C160 840 210 800 190 740 M220 900 C240 860 220 820 250 780 M1680 900 C1700 840 1650 800 1680 740" stroke={T} strokeWidth={2.2} fill="none" />
      {[[520, 300], [1420, 340], [700, 180], [1240, 200]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q-10 18 0 26 q10 -8 0 -26 Z`} fill="#c9d8c8" stroke={T} strokeWidth={2.6} />)}
    </Tin>
  </g>
);

// ================================================================= 11. PROFUNDEZAS DO MAR (Jn 2:3; Mq 7:19) — faixas chapadas, sem degradê
export const FundoMar: React.FC = () => {
  const r = rng(861);
  return (
    <g>
      <Papel />
      <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#6f9cb0" opacity={0.9} /></Ag>
      <Ag><path d="M-40 300 C400 260 900 340 1400 290 C1700 260 1860 300 1960 280 L1960 1120 L-40 1120 Z" fill="#3f6a80" opacity={0.75} /></Ag>
      <Ag><path d="M-40 560 C500 520 1000 600 1500 540 C1760 510 1880 560 1960 540 L1960 1120 L-40 1120 Z" fill="#294b5d" opacity={0.8} /></Ag>
      <Ag><path d="M-40 800 C400 770 900 830 1400 790 C1700 770 1860 800 1960 790 L1960 1120 L-40 1120 Z" fill="#17303d" opacity={0.75} /></Ag>
      <Luz op={0.22}>{[200, 620, 1080, 1500].map((x, i) => <path key={x} d={`M${x} -40 L${x + 130} -40 L${x + 400 + i * 30} 1120 L${x + 230 + i * 30} 1120 Z`} fill="#e9f4f4" />)}</Luz>
      <Tin>
        <path d="M-40 990 C300 950 600 1010 960 970 C1300 940 1600 1000 1960 960 L1960 1120 L-40 1120 Z" fill="#2a2f2c" stroke={T} strokeWidth={5} />
        {[[260, 980, 70, 40], [1500, 975, 90, 52], [880, 985, 50, 30]].map(([x, y, w, h], i) => <path key={i} d={`M${x - w} ${y} C${x - w} ${y - h} ${x + w} ${y - h} ${x + w} ${y} Z`} fill="#4a4a44" stroke={T} strokeWidth={4} />)}
        {[[120, 990, 1], [390, 1000, 0.8], [1660, 980, 1.1], [1820, 990, 0.8]].map(([x, y, s], i) => (
          <g key={i}>
            <path d={`M${x} ${y} q-24 -70 0 -140 q24 -70 0 -140 M${x + 34} ${y} q22 -60 0 -120 q-20 -50 4 -100`} stroke={T} strokeWidth={14 * s + 6} fill="none" strokeLinecap="round" />
            <path d={`M${x} ${y} q-24 -70 0 -140 q24 -70 0 -140 M${x + 34} ${y} q22 -60 0 -120 q-20 -50 4 -100`} stroke="#4a7a56" strokeWidth={14 * s} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={r() * 1920} cy={80 + r() * 800} r={5 + r() * 9} fill="none" stroke="#e9f4f4" strokeWidth={2.6} opacity={0.7} />)}
        {[[1320, 420, 1], [1400, 460, 0.7], [520, 640, -1]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}>
            <path d="M-40 0 C-20 -22 24 -22 40 0 C24 22 -20 22 -40 0 Z M40 0 L64 -18 L60 0 L64 18 Z" fill="#2c4250" stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
          </g>
        ))}
      </Tin>
    </g>
  );
};

// ================================================================= 12. PRAIA (Jn 2:10)
export const Praia: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={640} fill={COR.azul} opacity={0.42} /></Ag>
    <Brilho cx={360} cy={220} rx={420} ry={300} cor="#fff0c4" op={0.95} />
    <Tin>
      <circle cx={360} cy={210} r={66} fill="#f4cf7e" stroke={T} strokeWidth={4.5} />
      <Raios cx={360} cy={210} de={0} ate={360} n={40} r0={96} r1={210} op={0.45} achata={1} seed={871} />
      <Nuvem id="prN1" x0={1200} x1={1680} yb={250} alt={90} seed={872} />
      <path d="M-40 540 L1960 540 L1960 760 L-40 760 Z" fill="#7a9fb2" stroke={T} strokeWidth={5} />
      {[[200, 600], [700, 640], [1200, 590], [1600, 650], [1000, 700]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q20 -12 40 0 q20 12 40 0`} stroke={T} strokeWidth={2.8} fill="none" />)}
      <Terreno id="prAr" d="M-40 780 C300 720 700 760 1100 720 C1500 690 1760 730 1960 710 L1960 1120 L-40 1120 Z" cor="#e4cc96" hach={[1200, 720, 1960, 1120]} />
      <path d="M-40 780 C300 720 700 760 1100 720 C1500 690 1760 730 1960 710" stroke="#fbf6e8" strokeWidth={16} fill="none" opacity={0.85} />
      <path d="M-40 780 C300 720 700 760 1100 720 C1500 690 1760 730 1960 710" stroke={T} strokeWidth={5} fill="none" />
      <path d="M1700 960 C1690 860 1700 760 1760 640 L1784 650 C1730 760 1724 860 1734 960 Z" fill="#9a7650" stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${1700 + k * 7} ${940 - k * 44} q14 -8 28 0`} stroke={T} strokeWidth={2.6} fill="none" />)}
      {[[-150, 60], [-110, 20], [-60, -10], [10, -20], [70, 0], [120, 40]].map(([dx, dy], i) => (
        <path key={i} d={`M1772 640 Q${1772 + dx * 0.5} ${640 + dy - 60} ${1772 + dx} ${640 + dy + 40} Q${1772 + dx * 0.55} ${640 + dy - 20} 1772 640 Z`} fill={i % 2 ? "#7f9a5e" : "#6e8a50"} stroke={T} strokeWidth={4} strokeLinejoin="round" />
      ))}
      {[[420, 900], [980, 960], [1320, 880]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q20 -18 40 0 q-20 12 -40 0`} fill="#d9b0a0" stroke={T} strokeWidth={3} />)}
      <Grama pts={[[1640, 980], [1820, 1000]]} />
    </Tin>
  </g>
);

// ================================================================= 13. PRISÃO (Gn 39:20)
export const Prisao: React.FC = () => (
  <g>
    <Papel cor="#b3a48e" />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#5e534b" opacity={0.78} /></Ag>
    <Luz op={0.45}><path d="M1180 150 L1460 150 L1180 880 L560 880 Z" fill="#f3ead2" /></Luz>
    <Tin>
      <Pedras x0={-60} y0={-30} x1={1980} y1={860} bw={240} bh={118} seed={881} op={0.6} cor="#8a7d70" />
      <path d="M1180 150 L1460 150 L1460 360 L1180 360 Z" fill="#cfe0e8" stroke={T} strokeWidth={7} />
      {[1236, 1292, 1348, 1404].map((x) => <path key={x} d={`M${x} 150 L${x} 360`} stroke={T} strokeWidth={14} />)}
      <path d="M1180 255 L1460 255" stroke={T} strokeWidth={10} />
      {[0, 1, 2, 3].map((g) => <g key={g} transform={`translate(${200 + g * 90} 470)`}>
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${k * 14} 0 L${k * 14 + 2} 56`} stroke={T} strokeWidth={3.5} strokeLinecap="round" />)}
        <path d="M-6 44 L54 10" stroke={T} strokeWidth={3.5} strokeLinecap="round" />
      </g>)}
      <circle cx={1700} cy={560} r={20} fill="none" stroke={T} strokeWidth={7} />
      {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={1700 + (k % 2) * 4} cy={600 + k * 34} rx={10} ry={18} fill="none" stroke={T} strokeWidth={5} />)}
      <path d="M-40 860 L1960 860 L1960 1120 L-40 1120 Z" fill="#5a5048" stroke={T} strokeWidth={6} />
      <clipPath id="pzCc"><rect x={-40} y={860} width={2000} height={260} /></clipPath>
      <Hach id="pzCh" clip="pzCc" x0={-40} y0={860} x1={1960} y1={1120} ang={-8} gap={16} op={0.4} />
      <path d="M160 900 C230 860 380 870 460 890 C520 880 560 900 540 930 C420 950 260 950 150 930 Z" fill="#c9b06a" stroke={T} strokeWidth={4} />
      {[200, 260, 320, 380, 440, 500].map((x, i) => <path key={x} d={`M${x} ${905 + (i % 2) * 8} l40 ${-10 + (i % 3) * 8}`} stroke={T} strokeWidth={2.4} />)}
      <path d="M1560 900 C1540 860 1550 830 1580 820 L1580 800 L1620 800 L1620 820 C1650 830 1660 860 1640 900 Z" fill="#a8704a" stroke={T} strokeWidth={4.5} />
    </Tin>
  </g>
);

// ================================================================= 14. PALÁCIO DO FARAÓ (Gn 41:41)
export const Palacio: React.FC = () => (
  <g>
    <Papel />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#d8b98a" opacity={0.55} /></Ag>
    <Brilho cx={960} cy={460} rx={640} ry={400} cor="#fff0c4" op={0.7} />
    <Tin>
      <path d="M-40 60 L1960 60 L1960 130 L-40 130 Z" fill="#3f6f9e" stroke={T} strokeWidth={6} />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${i * 84} 72 l20 0 l-10 46 Z`} fill={COR.ouro} stroke={T} strokeWidth={2.4} />)}
      <path d="M-40 130 L1960 130 L1960 160 L-40 160 Z" fill={COR.ouro} stroke={T} strokeWidth={5} />
      <path d="M-40 160 L360 160 C300 400 220 600 140 860 L-40 860 Z" fill={COR.verm} stroke={T} strokeWidth={5} />
      <path d="M1960 160 L1560 160 C1620 400 1700 600 1780 860 L1960 860 Z" fill={COR.verm} stroke={T} strokeWidth={5} />
      {[60, 160, 260].map((x) => <path key={x} d={`M${x} 160 C${x - 20} 400 ${x - 60} 640 ${x - 100} 860`} stroke={T} strokeWidth={2.6} fill="none" opacity={0.7} />)}
      {[1860, 1760, 1660].map((x) => <path key={x} d={`M${x} 160 C${x + 20} 400 ${x + 60} 640 ${x + 100} 860`} stroke={T} strokeWidth={2.6} fill="none" opacity={0.7} />)}
      {[460, 700, 1220, 1460].map((x) => (
        <g key={x}>
          <Fx id={`plC${x}`} d={`M${x - 50} 860 L${x - 50} 250 L${x + 50} 250 L${x + 50} 860 Z`} fill="#efe2c4" h={[x + 10, 250, x + 50, 860, 80, 8, 0.45]} />
          <path d={`M${x - 86} 250 Q${x - 70} 170 ${x - 30} 160 Q${x} 130 ${x + 30} 160 Q${x + 70} 170 ${x + 86} 250 Z`} fill="#7f9a5e" stroke={T} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${x - 40} 250 L${x - 30} 170 M${x} 250 L${x} 140 M${x + 40} 250 L${x + 30} 170`} stroke={T} strokeWidth={2.6} />
          {[330, 480, 630, 780].map((y) => <path key={y} d={`M${x - 50} ${y} L${x + 50} ${y}`} stroke="#3f6f9e" strokeWidth={12} />)}
          {[400, 550, 700].map((y) => <path key={y} d={`M${x - 16} ${y} l10 -18 l10 18 M${x + 10} ${y - 4} q8 -14 16 0`} stroke={T} strokeWidth={2.6} fill="none" />)}
        </g>
      ))}
      <path d="M760 860 L1160 860 L1140 820 L780 820 Z M800 820 L1120 820 L1104 790 L816 790 Z" fill="#d6be8c" stroke={T} strokeWidth={4.5} />
      <path d="M850 790 L850 470 Q960 410 1070 470 L1070 790" fill={COR.ouro} stroke={T} strokeWidth={6} />
      <path d="M884 520 Q960 480 1036 520 L1036 770 L884 770 Z" fill="#3f6f9e" stroke={T} strokeWidth={4} />
      <path d="M960 440 C940 420 940 400 960 390 C980 400 980 420 960 440 Z" fill={COR.verm} stroke={T} strokeWidth={3} />
      <path d="M-40 860 L1960 860 L1960 1120 L-40 1120 Z" fill="#d9c49a" stroke={T} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${960 + (i - 4) * 120} 860 L${960 + (i - 4) * 300} 1120`} stroke={T} strokeWidth={2.4} opacity={0.5} />)}
      {[920, 990, 1070].map((y) => <path key={y} d={`M-40 ${y} L1960 ${y}`} stroke={T} strokeWidth={2.2} opacity={0.45} />)}
    </Tin>
  </g>
);

// ================================================================= 15. LAR À NOITE (Is 49:15)
export const Lar: React.FC = () => (
  <g>
    <Papel cor="#d9c4a0" />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8a6a4e" opacity={0.55} /></Ag>
    <Brilho cx={1340} cy={480} rx={720} ry={520} cor="#ffd88a" op={0.75} />
    <Tin>
      <Pedras x0={-60} y0={-20} x1={1980} y1={860} bw={260} bh={120} seed={891} op={0.35} />
      <path d="M240 170 L520 170 L520 480 L240 480 Z" fill="#2a3550" stroke={T} strokeWidth={7} />
      <path d="M440 250 a34 34 0 1 0 30 52 a26 26 0 1 1 -30 -52 Z" fill="#efe6c8" stroke={T} strokeWidth={3} />
      {[[300, 230], [330, 400], [470, 420]].map(([x, y], i) => <path key={i} d={`M${x - 6} ${y} L${x + 6} ${y} M${x} ${y - 6} L${x} ${y + 6}`} stroke="#f6ecd0" strokeWidth={2.6} />)}
      <path d="M380 170 L380 480 M240 325 L520 325" stroke={T} strokeWidth={6} />
      <path d="M220 480 L540 480 L540 504 L220 504 Z" fill="#8b5a35" stroke={T} strokeWidth={4} />
      <Fx id="lrNi" d="M1220 600 L1220 420 Q1220 330 1330 330 Q1440 330 1440 420 L1440 600 Z" fill="#6b4c38" h={[1220, 330, 1440, 600, 60, 9, 0.4]} />
      <Lamparina x={1320} y={596} s={0.9} />
      <path d="M1580 520 L1880 520 L1880 544 L1580 544 Z" fill="#8b5a35" stroke={T} strokeWidth={4} />
      <path d="M1610 520 C1600 470 1620 440 1650 440 C1680 440 1700 470 1690 520 Z" fill="#c07a4e" stroke={T} strokeWidth={4} />
      <path d="M1740 520 C1730 480 1750 460 1780 460 C1810 460 1830 480 1820 520 Z" fill="#9a8a6a" stroke={T} strokeWidth={4} />
      <path d="M-40 860 L1960 860 L1960 1120 L-40 1120 Z" fill="#7a5a40" stroke={T} strokeWidth={6} />
      <Fx id="lrEs" d="M560 900 L1400 900 L1440 980 L520 980 Z" fill={COR.verm2} h={[520, 900, 1440, 980, -20, 14, 0.3]} />
      {[640, 800, 960, 1120, 1280].map((x) => <path key={x} d={`M${x} 920 l20 20 l-20 20 l-20 -20 Z`} fill={COR.ouro} stroke={T} strokeWidth={2.6} />)}
    </Tin>
  </g>
);

// ================================================================= 16. ESTRADA DE VOLTA (Lc 15:20) — a casa do pai no alto, entardecer
export const Estrada: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill="#e7a86a" opacity={0.5} /></Ag>
    <Ag ceu><rect x={-40} y={-40} width={2000} height={300} fill="#b78aa0" opacity={0.35} /></Ag>
    <Brilho cx={1460} cy={440} rx={620} ry={330} cor="#ffe2a0" op={0.95} />
    <Tin>
      <circle cx={1460} cy={450} r={84} fill="#f6c35a" stroke={T} strokeWidth={4.5} />
      <Raios cx={1460} cy={450} de={180} ate={360} n={40} r0={110} r1={330} op={0.4} achata={1} seed={901} />
      <Nuvem id="edN1" x0={200} x1={700} yb={260} alt={80} seed={902} fill="#f4dcc0" />
      <Montanha id="edM" pts={[[-40, 580], [360, 500], [760, 560], [1200, 490], [1600, 540], [1960, 520]]} base={680} cor="#b29a7a" />
      <Terreno id="edCh" d="M-40 660 C400 620 900 680 1400 610 C1700 580 1860 610 1960 600 L1960 1120 L-40 1120 Z" cor="#b9b27a" hach={[-40, 900, 1960, 1120]} />
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M-40 ${720 + k * 40} C200 ${700 + k * 44} 500 ${720 + k * 50} 760 ${760 + k * 60}`} stroke={T} strokeWidth={2.6} fill="none" opacity={0.6} />)}
      <Casa id="edC1" x={1380} y={650} w={260} h={170} cor="#e6d2a8" jan={2} luz />
      <Casa id="edC2" x={1650} y={650} w={160} h={120} cor="#dac39a" jan={1} porta={false} luz />
      <path d="M1250 660 L1380 660 M1810 660 L1900 660" stroke={T} strokeWidth={14} />
      <path d="M1250 660 L1380 660 M1810 660 L1900 660" stroke="#cdb48c" strokeWidth={8} />
      <path d="M1500 668 C1420 720 1200 740 1020 780 C760 840 480 920 300 1120 L760 1120 C860 960 1060 870 1240 810 C1400 760 1520 720 1560 668 Z" fill="#e8d6ac" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {[[1100, 800], [900, 860], [700, 940], [560, 1030]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l${30 + i * 8} -4`} stroke={T} strokeWidth={2.4} opacity={0.6} />)}
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${1000 + k * 120} ${900 - k * 30} L${1000 + k * 120} ${850 - k * 30}`} stroke={T} strokeWidth={6} />)}
      <path d="M990 880 L1610 730 M990 862 L1610 712" stroke={T} strokeWidth={4} />
      <path d="M286 760 C280 720 290 700 286 670" stroke={T} strokeWidth={10} fill="none" />
      <Copa id="edOl" cs={[[220, 640, 60], [290, 610, 70], [360, 640, 56], [290, 670, 50]]} cor="#8a9a6a" />
      {[[700, 300], [760, 270], [820, 310]].map(([x, y], i) => <path key={i} d={`M${x - 16} ${y} q8 -10 16 0 q8 -10 16 0`} stroke={T} strokeWidth={3} fill="none" />)}
      <Grama pts={[[120, 1000], [880, 1040], [1500, 960], [1840, 1010]]} />
    </Tin>
  </g>
);

// ================================================================= 17. AMANHECER NO MAR (final)
export const Amanhecer: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={640} fill="#f0b98a" opacity={0.55} /></Ag>
    <Ag ceu><path d="M-40 -40 L1960 -40 L1960 220 C1400 260 600 200 -40 250 Z" fill="#9fb3c4" opacity={0.6} /></Ag>
    <Brilho cx={960} cy={600} rx={760} ry={360} cor="#ffe3a0" op={0.95} />
    <Tin>
      <Raios cx={960} cy={600} de={180} ate={360} n={80} r0={190} r1={900} op={0.45} achata={0.9} seed={911} />
      <path d="M800 600 A160 160 0 0 1 1120 600 Z" fill="#f6c35a" stroke={T} strokeWidth={5} />
      <Nuvem id="amN1" x0={120} x1={560} yb={330} alt={80} seed={912} fill="#f6dcc4" />
      <Nuvem id="amN2" x0={1380} x1={1820} yb={300} alt={86} seed={913} fill="#f6dcc4" />
      <path d="M240 600 C300 560 380 560 440 600 Z M1500 600 C1540 576 1620 570 1680 600 Z" fill="#9a8a8a" stroke={T} strokeWidth={4} />
      <path d="M-40 600 L1960 600 L1960 1120 L-40 1120 Z" fill="#6f95a8" stroke={T} strokeWidth={5} />
      <Luz op={0.75}><path d="M880 610 L1040 610 L1140 1120 L780 1120 Z" fill="#ffe8b0" /></Luz>
      {Array.from({ length: 16 }, (_, i) => { const y = 630 + i * 30, w = 40 + i * 12; return <path key={i} d={`M${960 - w + ((i * 37) % 60) - 30} ${y} l${w * 0.8} 0`} stroke="#f6c35a" strokeWidth={5} strokeLinecap="round" />; })}
      {[[200, 700], [500, 760], [300, 880], [1500, 720], [1700, 820], [1400, 920], [600, 980]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q20 -12 40 0 q20 12 40 0`} stroke={T} strokeWidth={2.8} fill="none" />)}
    </Tin>
  </g>
);

export const FUNDOS8: [string, React.ReactNode][] = [
  ["escrivaninha", <Escrivaninha key="a" />],
  ["ceuAberto", <CeuAberto key="b" />],
  ["estrelas", <CeuEstrelas key="c" />],
  ["manre", <Manre key="d" />],
  ["tendaDentro", <TendaDentro key="e" />],
  ["biblioteca", <Biblioteca key="f" />],
  ["mapa", <Mapa key="g" />],
  ["porto", <Porto key="h" />],
  ["tempestade", <Tempestade key="i" />],
  ["barriga", <Barriga key="j" />],
  ["fundoMar", <FundoMar key="k" />],
  ["praia", <Praia key="l" />],
  ["prisao", <Prisao key="m" />],
  ["palacio", <Palacio key="n" />],
  ["lar", <Lar key="o" />],
  ["estrada", <Estrada key="p" />],
  ["amanhecer", <Amanhecer key="q" />],
];
export const NOMES8 = FUNDOS8.map(([n]) => n);

export const Fundos8: React.FC<{ nomes?: string[] }> = () => {
  const f = useCurrentFrame();
  const [, el] = FUNDOS8[Math.min(f, FUNDOS8.length - 1)];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} />
        {el}
      </svg>
    </AbsoluteFill>
  );
};
