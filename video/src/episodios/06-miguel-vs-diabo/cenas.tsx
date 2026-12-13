// Cenários novos do ep. 6 (estáticos) — pré-renderizados em PNG pela composição "Fundos6" (public/ep6/fundos/<nome>.png).
// Os demais vêm do ep. 4 (ceu, ceuNoite, escuro, patmos, transfig, sala, lista…) e do ep. 5 (cruz, montanha, deserto).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Estrelas, Grama, Montanha, Nuvem, Ondas, Raios, Terreno } from "../../estilo/pecas";
import { Ag, Brilho, Tin } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;
const Papel: React.FC<{ cor?: string }> = ({ cor = COR.papel }) => <rect x={-100} y={-100} width={2120} height={1280} fill={cor} />;

/** palmeira simples */
const Palmeira: React.FC<{ x: number; y: number; s?: number; inc?: number }> = ({ x, y, s = 1, inc = 8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={T} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M-10 0 C-6 -120 ${inc} -240 ${inc * 2} -330 L${inc * 2 + 16} -328 C${inc + 14} -240 8 -120 12 0 Z`} fill="#9c7a52" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${inc * 2 + 6} -330 l${-12 + i * 6} 4`} strokeWidth={2} />)}
    {[-150, -105, -60, -15, 30, 75, 120].map((g, i) => (
      <path key={i} transform={`translate(${inc * 2 + 8} -332) rotate(${g})`} d="M0 0 C40 -30 110 -30 150 10 C110 -6 50 -8 0 0 Z" fill={i % 2 ? "#7f9a5e" : "#6f8a52"} />
    ))}
  </g>
);

// ---------------------------------------------------------------- RIO TIGRE ao entardecer
export const RioTigre: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={700} fill="#e7b981" opacity={0.55} />
      <rect x={-40} y={-40} width={2000} height={300} fill={COR.azul} opacity={0.3} />
    </Ag>
    <Brilho cx={1320} cy={420} rx={520} ry={300} cor="#ffe2a6" op={0.95} />
    <Tin>
      <circle cx={1320} cy={450} r={86} fill="#f7d488" stroke={T} strokeWidth={4} />
      <Nuvem id="rtN1" x0={180} x1={640} yb={260} alt={80} seed={61} />
      <Montanha id="rtM" pts={[[-40, 560], [260, 500], [520, 540], [800, 490], [1100, 540], [1500, 500], [1960, 540]]} base={600} cor="#c9a983" />
      <Terreno id="rtMargemL" d="M-40 600 C300 590 700 600 1960 600 L1960 640 C1300 650 700 640 -40 660 Z" cor="#a9b07a" />
    </Tin>
    <Ag><path d="M-40 640 C500 650 1300 640 1960 630 L1960 860 C1300 840 600 880 -40 860 Z" fill="#6f95a8" opacity={0.9} /></Ag>
    <Brilho cx={1320} cy={700} rx={300} ry={60} cor="#fff1c8" op={0.8} />
    <Tin>
      <Ondas pts={[[200, 720, 90], [600, 780, 110], [1000, 700, 80], [1500, 760, 100], [1750, 690, 70], [900, 820, 100]]} />
      <Terreno id="rtMargem" d="M-40 860 C400 840 900 880 1300 850 C1600 830 1800 850 1960 845 L1960 1120 L-40 1120 Z" cor="#cbb486" />
      <Grama pts={[[120, 880], [340, 900], [1460, 870], [1700, 880], [1880, 870]]} />
      {[60, 110, 1780, 1830].map((x, i) => <path key={i} d={`M${x} 880 l-6 -90 M${x + 10} 880 l6 -110 M${x + 20} 880 l14 -80`} stroke={T} strokeWidth={3.5} />)}
      <Palmeira x={230} y={880} s={1.15} inc={6} />
      <Palmeira x={1640} y={870} s={1.0} inc={-8} />
      <Palmeira x={1760} y={890} s={0.85} inc={10} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- MONTE NEBO (Moisés vê a terra prometida)
export const Nebo: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill={COR.azul} opacity={0.35} /></Ag>
    <Brilho cx={1400} cy={300} rx={560} ry={340} cor="#fff0c4" op={0.9} />
    <Tin>
      <Raios cx={1400} cy={320} n={28} op={0.4} />
      <Nuvem id="nbN1" x0={120} x1={520} yb={240} alt={80} seed={71} />
      {/* terra prometida lá embaixo: verde, rio Jordão */}
      <Montanha id="nbMl" pts={[[400, 600], [700, 540], [1000, 590], [1300, 520], [1600, 580], [1960, 530]]} base={640} cor="#b7a98f" />
      <Terreno id="nbLonge" d="M300 640 C700 610 1300 630 1960 600 L1960 1120 L300 1120 Z" cor="#b9c38c" />
      <Terreno id="nbPerto" d="M300 900 C800 860 1400 900 1960 870 L1960 1120 L300 1120 Z" cor="#a3b07a" />
      <path d="M900 640 C960 680 940 720 1010 760 C1080 800 1060 820 1100 840" stroke="#6f95a8" strokeWidth={12} fill="none" />
      <path d="M900 640 C960 680 940 720 1010 760 C1080 800 1060 820 1100 840" stroke={T} strokeWidth={2} fill="none" opacity={0.6} />
      {[[1300, 660], [1420, 690], [1560, 650], [1700, 700], [1820, 660]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={16} fill="#7f9a5e" stroke={T} strokeWidth={3} />)}
      {/* topo do monte, em primeiro plano à esquerda */}
      <Terreno id="nbTopo" d="M-40 700 C200 640 480 660 700 760 C820 820 900 900 980 1120 L-40 1120 Z" cor="#c5a77c" hach={[-40, 700, 980, 1120]} />
      <path d="M120 760 q40 -14 80 0 M380 800 q50 -16 100 0" stroke={T} strokeWidth={3} fill="none" />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- VALE DE MOABE À NOITE (onde Deus enterrou Moisés)
export const ValeNoite: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#2c3550" opacity={0.85} /></Ag>
    <Brilho cx={1500} cy={200} rx={260} ry={220} cor="#e9e3c7" op={0.55} />
    <Tin>
      <circle cx={1500} cy={200} r={64} fill="#efe6c8" stroke={T} strokeWidth={4} />
      <Estrelas pts={[[200, 120, 9], [420, 260, 6], [700, 90, 8], [1000, 180, 7], [1200, 80, 6], [1760, 300, 8], [1850, 110, 6], [560, 380, 5]]} />
      <Montanha id="vnM1" pts={[[-40, 620], [240, 430], [520, 600], [760, 520], [980, 640]]} base={760} cor="#5a5a66" />
      <Montanha id="vnM2" pts={[[900, 640], [1180, 470], [1460, 600], [1700, 480], [1960, 600]]} base={760} cor="#4f5060" />
      <Terreno id="vnChao" d="M-40 760 C400 720 800 780 1200 760 C1500 744 1760 760 1960 752 L1960 1120 L-40 1120 Z" cor="#6c6658" hach={[-40, 780, 1960, 1120]} />
      <path d="M300 880 q40 -10 80 0 M1300 900 q60 -12 120 0 M800 960 q50 -10 100 0" stroke={T} strokeWidth={3} fill="none" />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- CÉU DE BATALHA (tempestade avermelhada)
export const CeuGuerra: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#4a3a52" opacity={0.75} />
      <path d="M-40 520 C400 460 800 600 1200 520 C1500 460 1760 540 1960 500 L1960 1120 L-40 1120 Z" fill="#a8463a" opacity={0.55} />
      <path d="M-40 -40 L1960 -40 L1960 260 C1500 320 1100 200 700 280 C400 330 160 260 -40 300 Z" fill="#2c2738" opacity={0.6} />
    </Ag>
    <Brilho cx={960} cy={560} rx={760} ry={260} cor="#f0a067" op={0.45} />
    <Tin>
      <Nuvem id="cgN1" x0={-60} x1={520} yb={360} alt={110} seed={91} fill="#b9aebd" />
      <Nuvem id="cgN2" x0={1380} x1={1980} yb={320} alt={120} seed={92} fill="#b9aebd" />
      <Nuvem id="cgN3" x0={-80} x1={760} yb={1110} alt={170} seed={93} fill="#e9dccb" />
      <Nuvem id="cgN4" x0={1080} x1={2000} yb={1120} alt={190} seed={94} fill="#e9dccb" />
      <path d="M1560 120 l-40 90 l30 4 l-50 110" stroke="#f6e7a6" strokeWidth={8} fill="none" strokeLinejoin="round" />
      <path d="M1560 120 l-40 90 l30 4 l-50 110" stroke={T} strokeWidth={2} fill="none" strokeLinejoin="round" />
      <path d="M360 80 l-30 70 l26 4 l-36 90" stroke="#f6e7a6" strokeWidth={6} fill="none" strokeLinejoin="round" />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- SALA DO TRONO (luz)
export const SalaTrono: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#e9cf8e" opacity={0.45} /></Ag>
    <Brilho cx={960} cy={380} rx={820} ry={560} cor="#fff6d8" op={0.95} />
    <Tin>
      <Raios cx={960} cy={380} n={40} r0={300} r1={1100} op={0.45} />
      {/* piso de nuvem */}
      <Nuvem id="stN1" x0={-80} x1={900} yb={1120} alt={200} seed={101} />
      <Nuvem id="stN2" x0={1020} x1={2000} yb={1120} alt={210} seed={102} />
      {/* degraus */}
      <path d="M560 900 L1360 900 L1320 860 L600 860 Z M620 860 L1300 860 L1270 826 L650 826 Z" fill="#f3e2b4" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {/* trono */}
      <g stroke={T} strokeWidth={6} strokeLinejoin="round">
        <path d="M760 826 L760 360 C760 280 820 230 960 220 C1100 230 1160 280 1160 360 L1160 826 Z" fill="#f0c862" />
        <path d="M810 826 L810 380 C810 320 860 286 960 280 C1060 286 1110 320 1110 380 L1110 826 Z" fill="#f8e3a2" />
        <path d="M700 826 L700 600 L840 600 L840 826 Z M1080 826 L1080 600 L1220 600 L1220 826 Z" fill="#e2b44a" />
        <path d="M680 600 L860 600 L860 570 L680 570 Z M1060 600 L1240 600 L1240 570 L1060 570 Z" fill="#c9952e" />
        <circle cx={960} cy={250} r={26} fill="#c0392b" />
      </g>
      <path d="M840 420 L1080 420 M840 520 L1080 520" stroke={T} strokeWidth={2} opacity={0.4} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- QUARTO DE DANIEL (janela aberta para Jerusalém)
export const QuartoDaniel: React.FC = () => (
  <g>
    <Papel />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#b9a48a" opacity={0.75} /></Ag>
    <Tin>
      {/* janela em arco */}
      <path d="M1180 760 L1180 380 C1180 250 1500 250 1500 380 L1500 760 Z" fill="#cfdde3" stroke={T} strokeWidth={7} />
      <Brilho cx={1340} cy={500} rx={300} ry={260} cor="#fff3cf" op={0.9} />
      <path d="M1200 700 C1260 640 1320 680 1380 640 C1430 610 1470 650 1490 640 L1490 750 L1200 750 Z" fill="#c9b48e" stroke={T} strokeWidth={3} />
      <path d="M1340 270 L1340 760 M1180 520 L1500 520" stroke={T} strokeWidth={6} />
      <path d="M1160 770 L1520 770 L1530 800 L1150 800 Z" fill="#9c7a52" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {/* tapete e chão */}
      <path d="M-40 880 L1960 880 L1960 1120 L-40 1120 Z" fill="#8d6e50" stroke={T} strokeWidth={5} />
      <path d="M300 1000 L1100 1000 L1180 920 L380 920 Z" fill="#a14b3c" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d="M400 940 L1110 940 M360 980 L1070 980" stroke="#e2b44a" strokeWidth={4} />
      {/* lamparina na parede */}
      <path d="M300 520 L380 520 L370 540 L310 540 Z" fill="#9c7a52" stroke={T} strokeWidth={4} />
      <path d="M340 520 q-12 -24 0 -40 q12 16 0 40 z" fill="#f2b33d" stroke={T} strokeWidth={3} />
    </Tin>
    <Brilho cx={340} cy={480} rx={160} ry={140} cor="#ffe2a6" op={0.6} />
  </g>
);

export const FUNDOS6: [string, React.ReactNode][] = [
  ["rio", <RioTigre key="r" />],
  ["nebo", <Nebo key="n" />],
  ["vale", <ValeNoite key="v" />],
  ["guerra", <CeuGuerra key="g" />],
  ["trono", <SalaTrono key="t" />],
  ["quarto", <QuartoDaniel key="q" />],
];
export const NOMES6 = FUNDOS6.map(([n]) => n);

export const Fundos6: React.FC<{ nomes?: string[] }> = () => {
  const f = useCurrentFrame();
  const [, el] = FUNDOS6[Math.min(f, FUNDOS6.length - 1)];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} />
        {el}
      </svg>
    </AbsoluteFill>
  );
};
