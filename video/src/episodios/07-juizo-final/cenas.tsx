// Cenários do ep. 7 (todos novos, desenhados a partir do texto bíblico) — pré-renderizados em PNG pela composição "Fundos7".
// telhados/vila (Lc 12:3; casas de teto plano com parapeito, Dt 22:8) · monte (Mt 5–7; Mt 24:3) · pretorio (Jo 19:13, Gabatá)
// golgota (Lc 23:33,44) · tronoBranco (Ap 20:11) · tronoGloria (Mt 25:31) · pasto (Mt 25:32) · mar (Ap 20:13)
// casa (Lc 12:3, "nos quartos") · lago (Ap 20:10,14) · novaTerra (Ap 21:1-4)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Arvore, Estrelas, Grama, Montanha, Nuvem, Ondas, Raios, Terreno } from "../../estilo/pecas";
import { Ag, Brilho, Tin } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;
const Papel: React.FC<{ cor?: string }> = ({ cor = COR.papel }) => <rect x={-100} y={-100} width={2120} height={1280} fill={cor} />;

/** casa de pedra de teto plano com parapeito (Dt 22:8) */
const CasaPlana: React.FC<{ x: number; y: number; w: number; h: number; cor: string; jan?: number[]; noite?: boolean; porta?: boolean }> = ({ x, y, w, h, cor, jan = [], noite, porta }) => (
  <g stroke={T} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${x} ${y} L${x} ${y - h} L${x + w} ${y - h} L${x + w} ${y} Z`} fill={cor} />
    <path d={`M${x - 10} ${y - h} L${x + w + 10} ${y - h} L${x + w + 10} ${y - h - 34} L${x - 10} ${y - h - 34} Z`} fill={cor} />
    <path d={`M${x - 14} ${y - h + 6} L${x + w + 14} ${y - h + 6}`} strokeWidth={8} />
    {[0.2, 0.5, 0.8].map((k, i) => <path key={i} d={`M${x + w * k - 30} ${y - h * 0.45 + i * 30} l60 0`} strokeWidth={2} opacity={0.35} />)}
    {jan.map((j, i) => (
      <path key={i} d={`M${x + j} ${y - h + 120} L${x + j} ${y - h + 70} Q${x + j + 22} ${y - h + 44} ${x + j + 44} ${y - h + 70} L${x + j + 44} ${y - h + 120} Z`} fill={noite ? "#f3cf7a" : "#4a3a30"} strokeWidth={4} />
    ))}
    {porta && <path d={`M${x + w / 2 - 36} ${y} L${x + w / 2 - 36} ${y - 120} Q${x + w / 2} ${y - 160} ${x + w / 2 + 36} ${y - 120} L${x + w / 2 + 36} ${y} Z`} fill="#6b4a3a" strokeWidth={4} />}
  </g>
);

// ---------------------------------------------------------------- JERUSALÉM À NOITE — "proclamado dos eirados" (Lc 12:3)
export const Telhados: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#2c3550" opacity={0.85} /></Ag>
    <Brilho cx={1560} cy={210} rx={260} ry={220} cor="#e9e3c7" op={0.5} />
    <Tin>
      <circle cx={1560} cy={210} r={62} fill="#efe6c8" stroke={T} strokeWidth={4} />
      <Estrelas pts={[[160, 110, 8], [420, 220, 6], [700, 80, 8], [980, 160, 7], [1200, 90, 6], [1800, 330, 8], [1860, 120, 6], [560, 330, 5]]} />
      <CasaPlana x={-60} y={1100} w={330} h={430} cor="#9a8a74" jan={[70, 200]} noite />
      <CasaPlana x={330} y={1100} w={280} h={560} cor="#a8967c" jan={[50, 170]} noite />
      <CasaPlana x={1330} y={1100} w={300} h={500} cor="#9a8a74" jan={[60, 190]} noite />
      <CasaPlana x={1680} y={1100} w={300} h={400} cor="#a8967c" jan={[70, 200]} noite />
      <path d="M380 540 l0 -40 l40 0 l0 40 M420 500 l12 0" stroke={T} strokeWidth={4} fill="none" />
      <Terreno id="thChao" d="M-40 1040 C500 1020 1400 1040 1960 1030 L1960 1120 L-40 1120 Z" cor="#4f4a48" />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- VILA DE DIA (ruela de pedra, casas de teto plano)
export const Vila: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill={COR.azul} opacity={0.35} /></Ag>
    <Brilho cx={1500} cy={200} rx={360} ry={260} cor="#fff0c4" op={0.8} />
    <Tin>
      <circle cx={1500} cy={200} r={70} fill="#f7d488" stroke={T} strokeWidth={4} />
      <CasaPlana x={-80} y={900} w={420} h={520} cor="#d8c3a0" jan={[90, 260]} porta />
      <CasaPlana x={1520} y={900} w={460} h={560} cor="#cdb48c" jan={[80, 300]} porta />
      <CasaPlana x={560} y={760} w={260} h={300} cor="#c9b48e" jan={[40]} />
      <CasaPlana x={1100} y={760} w={280} h={320} cor="#d8c3a0" jan={[60, 180]} />
      <Terreno id="vlChao" d="M-40 860 C500 840 1400 860 1960 850 L1960 1120 L-40 1120 Z" cor="#cbb486" hach={[-40, 860, 1960, 1120]} />
      {[[200, 960], [520, 1010], [900, 960], [1280, 1000], [1660, 970]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={60} ry={14} fill="none" stroke={T} strokeWidth={3} opacity={0.4} />)}
    </Tin>
  </g>
);

// ---------------------------------------------------------------- MONTE (o Sermão do Monte, Mt 5–7; o Monte das Oliveiras, Mt 24:3)
export const Monte: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill={COR.azul} opacity={0.35} /></Ag>
    <Brilho cx={1400} cy={260} rx={560} ry={320} cor="#fff0c4" op={0.85} />
    <Tin>
      <Nuvem id="mtN1" x0={120} x1={560} yb={220} alt={80} seed={301} />
      <Montanha id="mtLonge" pts={[[-40, 560], [300, 470], [620, 540], [980, 470], [1360, 540], [1960, 480]]} base={640} cor="#b7a98f" />
      <path d="M-40 640 C500 610 1200 650 1960 620 L1960 700 C1200 720 500 690 -40 720 Z" fill="#6f95a8" stroke={T} strokeWidth={4} />
      <Ondas pts={[[300, 670, 80], [900, 680, 100], [1500, 660, 90]]} />
      <Terreno id="mtEnc" d="M-40 760 C400 700 900 740 1300 720 C1600 706 1800 730 1960 720 L1960 1120 L-40 1120 Z" cor="#a9b07a" hach={[-40, 760, 1960, 1120]} />
      <Arvore id="mtA1" x={180} y={800} s={0.9} seed={31} cor="#8a9a6e" />
      <Arvore id="mtA2" x={1760} y={790} s={1.0} seed={32} cor="#8a9a6e" />
      <Arvore id="mtA3" x={1560} y={760} s={0.7} seed={33} cor="#8a9a6e" />
      <Grama pts={[[400, 900], [700, 940], [1200, 920], [1500, 960]]} />
      {[[600, 860], [1320, 880]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={30} fill="#b9ad96" stroke={T} strokeWidth={4} />)}
    </Tin>
  </g>
);

// ---------------------------------------------------------------- PRETÓRIO (Jo 19:13 — o tribunal de Pilatos, no Pavimento/Gabatá)
export const Pretorio: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#c9a983" opacity={0.45} /></Ag>
    <Tin>
      <path d="M-40 160 L1960 160 L1960 220 L-40 220 Z" fill="#e2d6bd" stroke={T} strokeWidth={6} />
      <path d="M-40 120 L1960 120 L1960 160 L-40 160 Z" fill="#d6c7a6" stroke={T} strokeWidth={6} />
      {[100, 420, 1500, 1820].map((x) => (
        <g key={x} stroke={T} strokeWidth={6} strokeLinejoin="round">
          <rect x={x - 50} y={220} width={100} height={560} fill="#efe6d2" />
          <rect x={x - 70} y={200} width={140} height={30} fill="#d6c7a6" />
          <rect x={x - 70} y={770} width={140} height={30} fill="#d6c7a6" />
          {[-24, 0, 24].map((d) => <path key={d} d={`M${x + d} 240 L${x + d} 760`} strokeWidth={2} opacity={0.4} />)}
        </g>
      ))}
      {/* cadeira de julgamento (bema) */}
      <path d="M760 640 L1160 640 L1160 800 L760 800 Z" fill="#cdb48c" stroke={T} strokeWidth={6} />
      <path d="M840 640 L840 420 Q960 380 1080 420 L1080 640" fill="#8b5a35" stroke={T} strokeWidth={6} />
      <rect x={600} y={240} width={720} height={60} fill="#8f3427" stroke={T} strokeWidth={5} opacity={0.85} />
      <path d="M660 300 L660 520 M1260 300 L1260 520" stroke="#8f3427" strokeWidth={22} />
      {/* o Pavimento de pedras */}
      <path d="M-40 800 L1960 800 L1960 1120 L-40 1120 Z" fill="#cbbfa8" stroke={T} strokeWidth={6} />
      {[0, 1, 2, 3].map((r) => Array.from({ length: 9 }, (_, i) => <rect key={r * 10 + i} x={-40 + i * 230 + (r % 2) * 115} y={810 + r * 75} width={220} height={68} fill="none" stroke={T} strokeWidth={3} opacity={0.5} />))}
    </Tin>
  </g>
);

// ---------------------------------------------------------------- GÓLGOTA (Lc 23:33 — três cruzes; Lc 23:44 — trevas ao meio-dia)
export const Golgota: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#4a3a52" opacity={0.7} />
      <path d="M-40 -40 L1960 -40 L1960 300 C1400 360 900 240 400 320 C200 350 60 300 -40 330 Z" fill="#2c2738" opacity={0.6} />
    </Ag>
    <Brilho cx={960} cy={300} rx={420} ry={260} cor="#f2d6a0" op={0.35} />
    <Tin>
      <Terreno id="ggMorro" d="M-40 900 C300 760 600 640 960 620 C1320 640 1620 760 1960 900 L1960 1120 L-40 1120 Z" cor="#9c8a6c" hach={[-40, 640, 1960, 1120]} />
      {[[960, 640, 1], [600, 730, 0.75], [1320, 730, 0.75]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={T} strokeWidth={7} strokeLinejoin="round">
          <rect x={-22} y={-470} width={44} height={480} fill="#7a5638" />
          <rect x={-170} y={-380} width={340} height={40} fill="#7a5638" />
        </g>
      ))}
    </Tin>
  </g>
);

// ---------------------------------------------------------------- GRANDE TRONO BRANCO (Ap 20:11) — branco, sem cor de ouro
export const TronoBranco: React.FC = () => (
  <g>
    <Papel cor="#efe9dc" />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#c9d3dd" opacity={0.35} /></Ag>
    <Brilho cx={960} cy={360} rx={900} ry={600} cor="#fffbee" op={1} />
    <Tin>
      <Raios cx={960} cy={340} n={56} r0={260} r1={1300} op={0.35} />
      <Nuvem id="tbN1" x0={-120} x1={700} yb={1130} alt={180} seed={201} />
      <Nuvem id="tbN2" x0={1220} x1={2040} yb={1130} alt={190} seed={202} />
      <path d="M500 930 L1420 930 L1370 880 L550 880 Z M590 880 L1330 880 L1295 840 L625 840 Z" fill="#fbf8f0" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <g stroke={T} strokeWidth={6} strokeLinejoin="round">
        <path d="M720 840 L720 330 C720 220 820 160 960 150 C1100 160 1200 220 1200 330 L1200 840 Z" fill="#f4f1ea" />
        <path d="M780 840 L780 350 C780 270 850 226 960 220 C1070 226 1140 270 1140 350 L1140 840 Z" fill="#fffdf8" />
        <path d="M650 840 L650 610 L810 610 L810 840 Z M1110 840 L1110 610 L1270 610 L1270 840 Z" fill="#ece7dc" />
        <path d="M630 612 L830 612 L830 578 L630 578 Z M1090 612 L1290 612 L1290 578 L1090 578 Z" fill="#e2dccd" />
      </g>
      <path d="M800 420 L1120 420 M800 520 L1120 520 M800 620 L1120 620" stroke={T} strokeWidth={2} opacity={0.25} />
    </Tin>
  </g>
);

/** anjo em silhueta clara (fundo) */
const AnjoFundo: React.FC<{ x: number; y: number; s: number; esp?: boolean }> = ({ x, y, s, esp }) => (
  <g transform={`translate(${x} ${y}) scale(${esp ? -s : s} ${s})`} stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d="M-10 -200 C-120 -260 -200 -200 -210 -120 C-150 -170 -80 -160 -20 -150 Z" fill="#fffaf0" />
    <path d="M-50 0 C-56 -80 -46 -160 -20 -190 L20 -190 C46 -160 56 -80 50 0 Z" fill="#fffdf6" />
    <circle cx={0} cy={-220} r={30} fill="#fbe9c8" />
    <ellipse cx={0} cy={-262} rx={26} ry={7} fill="none" stroke={COR.ouro} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- TRONO DA GLÓRIA (Mt 25:31 — "vier na sua glória, e todos os anjos com ele")
export const TronoGloria: React.FC = () => (
  <g>
    <Papel cor="#f1e6c8" />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#e9cf8e" opacity={0.4} /></Ag>
    <Brilho cx={960} cy={380} rx={900} ry={600} cor="#fff6d8" op={1} />
    <Tin>
      <Raios cx={960} cy={360} n={48} r0={280} r1={1200} op={0.4} />
      {[[260, 560, 0.9, false], [480, 470, 0.75, false], [1440, 470, 0.75, true], [1660, 560, 0.9, true], [120, 700, 1, false], [1800, 700, 1, true]].map(([x, y, s, e], i) => <AnjoFundo key={i} x={x as number} y={y as number} s={s as number} esp={e as boolean} />)}
      <Nuvem id="tgN1" x0={-120} x1={760} yb={1130} alt={200} seed={211} />
      <Nuvem id="tgN2" x0={1160} x1={2040} yb={1130} alt={210} seed={212} />
      <g stroke={T} strokeWidth={6} strokeLinejoin="round">
        <path d="M760 860 L760 360 C760 280 820 230 960 220 C1100 230 1160 280 1160 360 L1160 860 Z" fill="#f0c862" />
        <path d="M810 860 L810 380 C810 320 860 286 960 280 C1060 286 1110 320 1110 380 L1110 860 Z" fill="#f8e3a2" />
        <path d="M700 860 L700 620 L840 620 L840 860 Z M1080 860 L1080 620 L1220 620 L1220 860 Z" fill="#e2b44a" />
      </g>
    </Tin>
  </g>
);

// ---------------------------------------------------------------- PASTO DA JUDEIA com aprisco de pedra (Mt 25:32; Jo 10)
export const Pasto: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill={COR.azul} opacity={0.4} /></Ag>
    <Brilho cx={1560} cy={240} rx={420} ry={280} cor="#fff0c4" op={0.85} />
    <Tin>
      <circle cx={1560} cy={240} r={66} fill="#f7d488" stroke={T} strokeWidth={4} />
      <Nuvem id="psN1" x0={160} x1={600} yb={220} alt={80} seed={221} />
      <Montanha id="psM" pts={[[-40, 600], [260, 500], [560, 560], [900, 480], [1240, 560], [1600, 490], [1960, 560]]} base={680} cor="#c9b48e" />
      <Terreno id="psLonge" d="M-40 660 C500 630 1300 660 1960 640 L1960 1120 L-40 1120 Z" cor="#b9c38c" />
      <Terreno id="psPerto" d="M-40 820 C500 790 1300 830 1960 800 L1960 1120 L-40 1120 Z" cor="#a3b07a" hach={[-40, 820, 1960, 1120]} />
      {/* aprisco: mureta de pedras em arco */}
      <g stroke={T} strokeWidth={4} strokeLinejoin="round">
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={1180 + i * 44} cy={700 - Math.sin((i / 13) * Math.PI) * 30} rx={26} ry={18} fill={i % 2 ? "#b9ad96" : "#cbbfa8"} />)}
      </g>
      <Arvore id="psA1" x={140} y={700} s={0.8} seed={41} cor="#8a9a6e" />
      <Grama pts={[[300, 900], [620, 940], [980, 910], [1340, 950], [1700, 920]]} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- O MAR DEVOLVE OS MORTOS (Ap 20:13) — mar agitado à noite
export const Mar: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#34405e" opacity={0.85} /></Ag>
    <Brilho cx={960} cy={160} rx={700} ry={300} cor="#fff6d8" op={0.55} />
    <Tin>
      <Raios cx={960} cy={-40} n={26} r0={120} r1={700} op={0.35} cor="#f6eccc" />
      <Estrelas pts={[[200, 140, 7], [1720, 180, 7], [1500, 90, 5], [380, 260, 5]]} />
      <path d="M-40 620 C300 580 600 660 960 610 C1300 560 1600 640 1960 600 L1960 1120 L-40 1120 Z" fill="#4f6f86" stroke={T} strokeWidth={6} />
      <Ondas pts={[[100, 680, 140], [500, 720, 160], [900, 690, 150], [1300, 730, 160], [1700, 700, 140], [300, 820, 160], [1100, 860, 180], [1600, 840, 160]]} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- CASA À NOITE (Lc 12:3 — "o que falastes ao ouvido nos quartos")
export const Casa: React.FC = () => (
  <g>
    <Papel />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8a7462" opacity={0.75} /></Ag>
    <Tin>
      {/* parede de pedra */}
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, i) => <rect key={r * 10 + i} x={-40 + i * 260 + (r % 2) * 130} y={40 + r * 130} width={250} height={120} rx={14} fill="none" stroke={T} strokeWidth={3} opacity={0.3} />))}
      {/* nicho com candeia de barro */}
      <path d="M1460 520 L1460 380 Q1560 300 1660 380 L1660 520 Z" fill="#5f4a3c" stroke={T} strokeWidth={6} />
      <path d="M1500 510 C1520 470 1600 470 1620 510 L1640 500 L1650 516 L1500 520 Z" fill="#b5683c" stroke={T} strokeWidth={4} />
      <path d="M1640 498 q-10 -26 0 -42 q12 18 0 42 z" fill="#f2b33d" stroke={T} strokeWidth={3} />
      {/* janelinha alta com a noite */}
      <path d="M300 360 L300 260 Q350 220 400 260 L400 360 Z" fill="#2c3550" stroke={T} strokeWidth={6} />
      {/* esteira e chão de terra batida */}
      <path d="M-40 860 L1960 860 L1960 1120 L-40 1120 Z" fill="#9c7a5a" stroke={T} strokeWidth={6} />
      <path d="M260 980 L1000 980 L1060 900 L320 900 Z" fill="#c9a46a" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d="M330 920 L1040 920 M300 950 L1020 950" stroke={T} strokeWidth={2} opacity={0.5} />
    </Tin>
    <Brilho cx={1600} cy={460} rx={420} ry={360} cor="#ffd98a" op={0.55} />
  </g>
);

// ---------------------------------------------------------------- LAGO DE FOGO (Ap 20:10,14) — cartoon, sem horror
export const LagoFogo: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a2a30" opacity={0.85} />
      <path d="M-40 560 C400 520 900 600 1400 540 C1700 510 1860 560 1960 540 L1960 1120 L-40 1120 Z" fill="#c0512b" opacity={0.55} />
    </Ag>
    <Brilho cx={960} cy={820} rx={980} ry={300} cor="#f39a4a" op={0.75} />
    <Tin>
      <Montanha id="lfM1" pts={[[-40, 620], [220, 430], [480, 600], [700, 520], [900, 640]]} base={760} cor="#4a3a3a" />
      <Montanha id="lfM2" pts={[[1020, 640], [1260, 470], [1500, 600], [1720, 480], [1960, 600]]} base={760} cor="#4a3a3a" />
      <path d="M-40 760 C400 730 1500 740 1960 760 L1960 1120 L-40 1120 Z" fill="#e8743a" stroke={T} strokeWidth={6} />
      <path d="M-40 840 C500 810 1300 860 1960 830 L1960 1120 L-40 1120 Z" fill="#f2a24a" opacity={0.85} />
      {[[120, 790], [420, 830], [760, 800], [1100, 840], [1420, 805], [1760, 830], [300, 930], [980, 950], [1600, 960]].map(([x, y], i) => (
        <path key={i} d={`M${x - 40} ${y} q20 -70 40 -110 q8 50 24 30 q10 40 16 80 z`} fill={i % 2 ? "#f6c35a" : "#ef8a3a"} stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
      ))}
    </Tin>
  </g>
);

// ---------------------------------------------------------------- NOVO CÉU E NOVA TERRA (Ap 21:1-2) — a cidade santa descendo
export const NovaTerra: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#e9cf8e" opacity={0.35} /></Ag>
    <Brilho cx={960} cy={260} rx={760} ry={420} cor="#fff6d8" op={1} />
    <Tin>
      <Raios cx={960} cy={240} n={40} r0={220} r1={1100} op={0.35} />
      {/* a cidade descendo do céu, como noiva adornada */}
      <g stroke={T} strokeWidth={5} strokeLinejoin="round">
        <path d="M740 360 L740 200 L800 200 L800 160 L860 160 L860 120 L1060 120 L1060 160 L1120 160 L1120 200 L1180 200 L1180 360 Z" fill="#f3dc94" />
        {[790, 880, 960, 1040, 1130].map((x) => <path key={x} d={`M${x - 14} 330 L${x - 14} 290 Q${x} 270 ${x + 14} 290 L${x + 14} 330 Z`} fill="#fffaf0" strokeWidth={3} />)}
      </g>
      <Nuvem id="ntN0" x0={680} x1={1240} yb={400} alt={90} seed={231} />
      <Montanha id="ntM" pts={[[-40, 640], [300, 560], [620, 620], [1000, 540], [1400, 610], [1960, 560]]} base={720} cor="#b9c38c" />
      <Terreno id="ntChao" d="M-40 760 C500 730 1300 770 1960 740 L1960 1120 L-40 1120 Z" cor="#a9c08a" hach={[-40, 760, 1960, 1120]} />
      <path d="M900 1120 C960 980 940 860 1000 760" stroke="#8fc0d6" strokeWidth={40} fill="none" />
      <path d="M900 1120 C960 980 940 860 1000 760" stroke={T} strokeWidth={3} fill="none" opacity={0.5} />
      <Arvore id="ntA1" x={720} y={900} s={0.9} seed={51} cor="#7f9a5e" fruto={COR.verm} />
      <Arvore id="ntA2" x={1260} y={880} s={0.9} seed={52} cor="#7f9a5e" fruto={COR.verm} />
      <Grama pts={[[200, 900], [500, 960], [1500, 950], [1800, 920]]} />
    </Tin>
  </g>
);

export const FUNDOS7: [string, React.ReactNode][] = [
  ["telhados", <Telhados key="t" />],
  ["vila", <Vila key="v" />],
  ["monte", <Monte key="m" />],
  ["pretorio", <Pretorio key="p" />],
  ["golgota", <Golgota key="g" />],
  ["tronoBranco", <TronoBranco key="b" />],
  ["tronoGloria", <TronoGloria key="tg" />],
  ["pasto", <Pasto key="ps" />],
  ["mar", <Mar key="mr" />],
  ["casa", <Casa key="c" />],
  ["lago", <LagoFogo key="l" />],
  ["novaTerra", <NovaTerra key="n" />],
];
export const NOMES7 = FUNDOS7.map(([n]) => n);

export const Fundos7: React.FC<{ nomes?: string[] }> = () => {
  const f = useCurrentFrame();
  const [, el] = FUNDOS7[Math.min(f, FUNDOS7.length - 1)];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} />
        {el}
      </svg>
    </AbsoluteFill>
  );
};
