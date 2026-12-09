// Cenários novos do ep. 5 (estáticos) — pré-renderizados em PNG pela composição "Fundos5" (public/ep5/fundos/<nome>.png).
// Os demais fundos (céu, escuro, sala, campo, transfig…) vêm do ep. 4.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Estrelas, Grama, Montanha, Nuvem, Raios, Terreno } from "../../estilo/pecas";
import { Ag, Brilho, Tin } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;
const Papel: React.FC<{ cor?: string }> = ({ cor = COR.papel }) => <rect x={-100} y={-100} width={2120} height={1280} fill={cor} />;

/** pedras de um muro (linhas de junta) dentro de um retângulo */
const Juntas: React.FC<{ x: number; y: number; w: number; h: number; lin?: number; col?: number }> = ({ x, y, w, h, lin = 4, col = 5 }) => (
  <path
    d={Array.from({ length: lin }, (_, i) => {
      const yy = y + (h / lin) * (i + 1);
      const hor = i < lin - 1 ? `M${x} ${yy} L${x + w} ${yy + (i % 2 ? 2 : -2)} ` : "";
      const ver = Array.from({ length: col }, (_, j) => {
        const xx = x + (w / col) * (j + (i % 2 ? 0.5 : 1));
        return xx < x + w - 10 ? `M${xx} ${yy - h / lin + 4} L${xx + 2} ${yy - 4} ` : "";
      }).join("");
      return hor + ver;
    }).join("")}
    stroke={T} strokeWidth={2.4} opacity={0.6} fill="none"
  />
);

// ---------------------------------------------------------------- PINÁCULO DO TEMPLO (cidade lá embaixo)
export const Templo: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={1160} fill={COR.azul} opacity={0.45} />
      <path d="M-40 -40 L1960 -40 L1960 380 C1500 420 1200 330 900 390 C600 450 300 360 -40 420 Z" fill={COR.azul2} opacity={0.4} />
    </Ag>
    <Brilho cx={1500} cy={220} rx={420} ry={300} cor="#fff3cf" op={0.8} />
    <Tin>
      <Nuvem id="tpN1" x0={-60} x1={420} yb={420} alt={90} seed={81} />
      <Nuvem id="tpN2" x0={1380} x1={1980} yb={520} alt={110} seed={82} />
      {/* cidade minúscula lá embaixo (vista do alto) */}
      <g opacity={0.85}>
        <path d="M-40 760 C400 740 1400 740 1960 760 L1960 1120 L-40 1120 Z" fill="#cdb894" stroke={T} strokeWidth={3} />
        {Array.from({ length: 34 }, (_, i) => {
          const x = -20 + i * 60 + (i % 3) * 8, y = 772 + (i % 4) * 22, w = 36 + (i % 5) * 6;
          return <rect key={i} x={x} y={y} width={w} height={22 + (i % 3) * 6} fill={i % 4 ? "#e4d3b0" : "#c9a87a"} stroke={T} strokeWidth={2} />;
        })}
      </g>
    </Tin>
    {/* o pináculo: parapeito de pedra que sai por baixo da tela */}
    <Tin>
      <path d="M380 1120 L420 700 L1500 690 L1540 1120 Z" fill="#e2cfa6" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d="M340 720 L1580 708 L1586 760 L334 772 Z" fill="#cfb68a" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${360 + i * 180} 720 l0 -46 l90 -2 l0 46`} fill="#d8c299" stroke={T} strokeWidth={5} strokeLinejoin="round" />)}
      <Juntas x={420} y={772} w={1100} h={340} lin={5} col={7} />
      <path d="M420 800 L520 1120 M1500 790 L1420 1120" stroke={T} strokeWidth={2} opacity={0.4} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- MONTANHA ALTA (reinos do mundo lá embaixo)
const Castelo: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#d9c7a2" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={T} strokeWidth={3.5} strokeLinejoin="round">
    <path d="M-60 0 L-60 -60 L-48 -60 L-48 -70 L-36 -70 L-36 -60 L-24 -60 L-24 -70 L-12 -70 L-12 -60 L12 -60 L12 -70 L24 -70 L24 -60 L36 -60 L36 -70 L48 -70 L48 -60 L60 -60 L60 0 Z" fill={cor} />
    <path d="M-80 0 L-80 -100 L-50 -100 L-50 0 Z M50 0 L50 -100 L80 -100 L80 0 Z" fill={cor} />
    <path d="M-86 -100 L-65 -134 L-44 -100 Z M44 -100 L65 -134 L86 -100 Z" fill={COR.verm} />
    <path d="M-12 0 L-12 -30 Q0 -44 12 -30 L12 0 Z" fill="#4a3a30" />
    <path d="M-65 -134 L-65 -160 L-48 -154 L-65 -148" fill={COR.ouro} />
  </g>
);
export const MontanhaReinos: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c7a77c" opacity={0.35} />
      <rect x={-40} y={-40} width={2000} height={500} fill={COR.azul} opacity={0.5} />
    </Ag>
    <Brilho cx={960} cy={280} rx={700} ry={340} cor="#ffe9b8" op={0.75} />
    <Tin>
      <Montanha id="mrM1" pts={[[-40, 620], [200, 520], [420, 600], [700, 540], [980, 610], [1260, 520], [1560, 590], [1960, 520]]} base={700} cor="#b8a98f" />
    </Tin>
    {/* vale com os reinos */}
    <Ag><rect x={-40} y={600} width={2000} height={300} fill={COR.salvia} opacity={0.6} /></Ag>
    <Tin>
      <path d="M-40 760 C300 700 600 800 900 740 C1200 690 1500 780 1960 720" stroke="#6f8ea6" strokeWidth={18} fill="none" opacity={0.8} />
      <Castelo x={260} y={700} s={0.75} />
      <Castelo x={640} y={680} s={0.6} cor="#e6d6b4" />
      <Castelo x={1280} y={690} s={0.7} cor="#e2cfa6" />
      <Castelo x={1660} y={700} s={0.8} />
      <Castelo x={960} y={660} s={0.5} cor="#efe2c4" />
    </Tin>
    {/* o cume onde eles estão (primeiro plano) */}
    <Tin>
      <Terreno id="mrT" d="M-40 860 C200 820 420 800 700 812 C1000 824 1300 800 1600 820 C1760 830 1880 846 1960 860 L1960 1120 L-40 1120 Z" cor="#a58c6c" hach={[-40, 900, 1960, 1120]} />
      <path d="M200 900 l60 -20 l40 24 M1300 920 l70 -26 l50 30 M760 980 l50 -16" stroke={T} strokeWidth={4} fill="none" />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- TRIBUNAL (bancada do juiz no alto, com luz)
export const Tribunal: React.FC = () => (
  <g>
    <Papel cor="#dcc9a6" />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8a6142" opacity={0.35} /></Ag>
    <Tin>
      {/* parede de painéis */}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-20 + i * 250} 80 L${200 + i * 250} 82 L${198 + i * 250} 600 L${-18 + i * 250} 598 Z`} fill="#b98d5f" stroke={T} strokeWidth={4} opacity={0.9} />)}
      {/* janelas altas (sol/lua entram ao vivo) */}
      <path d="M150 140 L390 136 L392 420 L152 424 Z M1530 136 L1770 140 L1768 424 L1528 420 Z" fill="#c8d8e0" stroke={T} strokeWidth={6} />
      <path d="M270 138 L272 422 M152 280 L390 278 M1648 138 L1650 422 M1530 280 L1768 282" stroke={T} strokeWidth={4} />
    </Tin>
    <Brilho cx={960} cy={160} rx={420} ry={260} cor="#fff1c8" op={0.9} />
    <Tin>
      <Raios cx={960} cy={150} de={20} ate={160} n={30} r0={120} r1={420} achata={0.8} op={0.45} />
      {/* bancada do juiz */}
      <path d="M560 360 L1360 352 L1380 760 L540 768 Z" fill="#7a4c2c" stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <path d="M520 340 L1400 330 L1404 372 L516 382 Z" fill="#5a3a28" stroke={T} strokeWidth={6} />
      <path d="M640 420 L1280 414 L1290 700 L630 706 Z" fill="none" stroke={T} strokeWidth={3} opacity={0.6} />
      <circle cx={960} cy={560} r={64} fill={COR.ouro} stroke={T} strokeWidth={5} />
      <path d="M960 520 L960 600 M920 540 L1000 540 M920 540 l-16 34 l32 0 z M1000 540 l-16 34 l32 0 z" stroke={T} strokeWidth={4} fill="none" />
      {/* tribuna da acusação (esq.) e banco do réu (dir.) */}
      <path d="M60 760 L460 752 L470 1120 L50 1120 Z" fill="#8b5a35" stroke={T} strokeWidth={6} />
      <path d="M40 740 L480 730 L484 770 L36 780 Z" fill="#6b4226" stroke={T} strokeWidth={5} />
      <path d="M1460 780 L1880 774 L1890 1120 L1452 1120 Z" fill="#8b5a35" stroke={T} strokeWidth={6} />
      <path d="M1440 760 L1900 752 L1904 792 L1436 802 Z" fill="#6b4226" stroke={T} strokeWidth={5} />
      <path d="M-40 980 L1960 970 L1960 1120 L-40 1120 Z" fill="#6b4630" opacity={0.6} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- CRUZ NO MONTE
export const CruzMonte: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d9a873" opacity={0.45} />
      <path d="M-40 -40 L1960 -40 L1960 300 C1400 360 900 250 400 330 C200 360 60 330 -40 350 Z" fill="#8f6f8c" opacity={0.35} />
    </Ag>
    <Brilho cx={960} cy={360} rx={720} ry={420} cor="#fff0c4" op={0.85} />
    <Tin>
      <Raios cx={960} cy={340} de={0} ate={360} n={64} r0={200} r1={900} achata={0.7} op={0.35} />
      <Nuvem id="crN1" x0={-60} x1={480} yb={330} alt={100} seed={91} />
      <Nuvem id="crN2" x0={1460} x1={1980} yb={300} alt={110} seed={92} />
      <Terreno id="crT" d="M-40 900 C300 860 640 760 960 740 C1280 760 1620 860 1960 900 L1960 1120 L-40 1120 Z" cor="#9c8f6e" hach={[-40, 860, 1960, 1120]} />
      {/* a cruz (madeira) */}
      <path d="M930 760 L922 120 L998 118 L1006 760 Z" fill="#8b5a35" stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <path d="M720 290 L1210 280 L1212 350 L722 360 Z" fill="#8b5a35" stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <path d="M944 160 L948 740 M980 400 L984 740 M760 318 L1180 310" stroke={T} strokeWidth={2.4} opacity={0.55} />
      <Grama pts={[[300, 880], [620, 790], [1300, 790], [1640, 870]]} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- RINGUE ("de igual pra igual")
export const Ringue: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#3e3a48" opacity={0.85} /></Ag>
    <Brilho cx={560} cy={380} rx={420} ry={420} cor="#f7e7bd" op={0.6} />
    <Brilho cx={1360} cy={380} rx={420} ry={420} cor="#c9b8d8" op={0.45} />
    <Tin>
      <path d="M560 -40 L300 760 L820 760 Z" fill="#fff3cf" opacity={0.12} />
      <path d="M1360 -40 L1100 760 L1620 760 Z" fill="#e3d6f0" opacity={0.1} />
      {/* lona */}
      <path d="M80 780 L1840 770 L1960 1120 L-40 1120 Z" fill="#d8c8a8" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d="M80 780 L1840 770" stroke={T} strokeWidth={6} />
      {/* postes e cordas */}
      <rect x={60} y={360} width={36} height={430} fill="#b4452f" stroke={T} strokeWidth={5} />
      <rect x={1824} y={360} width={36} height={430} fill="#4f7397" stroke={T} strokeWidth={5} />
      {[420, 520, 620].map((y, i) => (
        <g key={y}>
          <path d={`M96 ${y} Q960 ${y + 26} 1824 ${y}`} stroke={T} strokeWidth={14} fill="none" />
          <path d={`M96 ${y} Q960 ${y + 26} 1824 ${y}`} stroke={i === 1 ? COR.papelClaro : COR.verm} strokeWidth={7} fill="none" />
        </g>
      ))}
      <Estrelas pts={[[300, 120, 8], [1600, 100, 8], [960, 60, 6]]} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- DESERTO DA JUDEIA (dunas e pedras)
export const Dunas: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill="#d8b98a" opacity={0.55} /><rect x={-40} y={-40} width={2000} height={300} fill={COR.azul} opacity={0.35} /></Ag>
    <Brilho cx={1500} cy={200} rx={360} ry={260} cor="#fff1c4" op={0.9} />
    <Tin>
      <circle cx={1500} cy={200} r={70} fill="#f6dc8e" stroke={T} strokeWidth={4} />
      <Terreno id="du1" d="M-40 640 C300 560 600 600 900 640 C1200 590 1500 560 1960 620 L1960 1120 L-40 1120 Z" cor="#d9bf8f" />
      <Terreno id="du2" d="M-40 760 C400 700 800 780 1100 760 C1400 740 1700 700 1960 740 L1960 1120 L-40 1120 Z" cor="#cfb07c" hach={[1100, 760, 1960, 1120]} />
      <Terreno id="du3" d="M-40 880 C500 840 1000 900 1400 870 C1700 850 1860 870 1960 880 L1960 1120 L-40 1120 Z" cor="#e2c999" hach={[-40, 900, 900, 1120]} />
      <path d="M200 960 q60 -14 120 0 M900 1000 q80 -16 160 0 M1500 950 q60 -12 120 0" stroke={T} strokeWidth={3} fill="none" />
      <path d="M1580 900 C1560 840 1620 800 1700 806 C1780 812 1820 860 1800 904 Z" fill="#b39a78" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d="M180 880 C170 840 220 816 270 822 C320 828 336 860 326 884 Z" fill="#a8906e" stroke={T} strokeWidth={5} strokeLinejoin="round" />
    </Tin>
  </g>
);

export const FUNDOS5: [string, React.ReactNode][] = [
  ["templo", <Templo key="tp" />],
  ["montanha", <MontanhaReinos key="mr" />],
  ["tribunal", <Tribunal key="tr" />],
  ["cruz", <CruzMonte key="cr" />],
  ["ringue", <Ringue key="ri" />],
  ["deserto", <Dunas key="de" />],
];
export const NOMES5 = FUNDOS5.map(([n]) => n);

export const Fundos5: React.FC<{ nomes?: string[] }> = () => {
  const f = useCurrentFrame();
  const [, el] = FUNDOS5[Math.min(f, FUNDOS5.length - 1)];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} />
        {el}
      </svg>
    </AbsoluteFill>
  );
};
