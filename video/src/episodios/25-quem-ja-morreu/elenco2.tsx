// Ep. 25 — PARTE 2: peças do item 1 (café passando, porta, Betânia, cartões, pátio de Isaías, pergaminho, janela).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Forma, manga, Pt } from "../../estilo/v2/base";
import { Arvore2, Ceu2, Cipreste2, Flores2, Morro2, Nuvem2, Pedra2, Sol2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { M } from "../../estilo/v2/ovelha2";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";

const L = M.linha;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const s_ = Math.sin;

/** braço desenhado POR CIMA (avental, foto, pergaminho), nas coordenadas locais da pessoa */
export const Braco: React.FC<{ lado: number; mao: Pt; cor: string; pele: string; de?: Pt }> = ({ lado, mao, cor, pele, de }) => {
  const omb: Pt = de ?? [lado * 46, -220];
  const m = manga(omb, mao, mao[1] < omb[1] - 10 ? 0.16 : 0.14, lado, 14, 19);
  return (
    <g>
      <g transform={`translate(${mao[0]} ${mao[1]}) rotate(${m.ang})`}><circle cx={9} cy={0} r={13} fill={pele} stroke={L} strokeWidth={4} /><path d={`M6 ${lado * -11} q6 ${lado * -8} 11 ${lado * -1}`} fill={pele} stroke={L} strokeWidth={3.4} strokeLinecap="round" /></g>
      <Forma d={m.d} fill={cor} linha={L} sw={4} peso={0} pig={false} />
    </g>
  );
};

/** braços que abraçam o que está no peito SEM tapar: descem pelas laterais e fecham por baixo */
export const Abraco2: React.FC<{ cor: string; pele: string; y?: number }> = ({ cor, pele, y = 0 }) => (
  <g transform={`translate(0 ${y})`}>
    {[[-1, -124], [1, -108]].map(([l, fim]) => {
      const d = `M${l * 45} -216 C${l * 82} -168 ${l * 74} ${fim + 4} ${-l * 18} ${fim}`;
      return <g key={l}><path d={d} fill="none" stroke={L} strokeWidth={34} strokeLinecap="round" /><path d={d} fill="none" stroke={cor} strokeWidth={26} strokeLinecap="round" /><circle cx={-l * 28} cy={fim - 1} r={13} fill={pele} stroke={L} strokeWidth={4} /></g>;
    })}
  </g>
);

/** café passando: suporte de madeira, coador de pano, chaleira derramando e bule enchendo. Origem = base no tampo */
export const Coador: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={12} fill={L} opacity={0.15} />
    <path d="M-92 0 L-92 -250 L-72 -250 L-72 0 Z" fill="#a86b3c" {...J} /><path d="M-104 0 L40 0 L40 -16 L-104 -16 Z" fill="#8b5a35" {...J} />
    <path d="M-92 -232 L40 -232 L40 -214 L-92 -214 Z" fill="#b9793f" {...J} />
    <path d="M-30 -214 Q-22 -130 6 -112 Q34 -130 42 -214 Z" fill="#f1dfc0" {...J} /><path d="M-24 -176 Q6 -160 36 -176 Q26 -126 6 -112 Q-16 -126 -24 -176 Z" fill="#9a6a44" opacity={0.75} />
    <path d={`M6 -110 L${6 + 1.5 * s_(a * 19)} -84`} stroke="#6b3f24" strokeWidth={7} strokeLinecap="round" />
    <path d="M-44 -78 L56 -78 Q70 -16 40 -14 L-28 -14 Q-58 -16 -44 -78 Z" fill="#fffaf0" {...J} /><path d="M58 -66 Q94 -60 82 -36 Q74 -24 56 -26" fill="none" {...J} strokeWidth={8} />
    <path d="M-42 -50 q50 14 100 0" stroke="#d8604a" strokeWidth={9} fill="none" />
    {[-20, 34].map((x, i) => <path key={i} d={`M${x} -226 q${12 * s_(a * 2.6 + i)} -22 0 -42 q${-12 * s_(a * 2.6 + i)} -20 0 -40`} fill="none" stroke="#fffaf0" strokeWidth={7} strokeLinecap="round" opacity={0.8} />)}
  </g>
);

/** pano de prato na mão */
export const Pano: React.FC = () => <g><path d="M-22 -16 Q4 -26 26 -10 L22 46 Q10 38 0 50 Q-12 36 -26 44 Z" fill="#fffaf0" {...J} strokeWidth={3.4} /><path d="M-22 22 L20 26 M-20 32 L18 36" stroke="#d8604a" strokeWidth={4} /></g>;

// ------------------------------------------------------------------ BETÂNIA de dia: túmulo na rocha clara, oliveiras, jardim
export const Betania: React.FC<{ a: number; tumuloX?: number }> = ({ a, tumuloX = 1010 }) => (
  <g>
    <Ceu2 tipo="dia" id="p2bet" />
    <Sol2 x={1700} y={150} r={66} />
    <Nuvem2 x={1150 + a * 8} y={140} s={1.25} /><Nuvem2 x={1500 - a * 5} y={290} s={0.8} espelha />
    <Morro2 longe cor="#c3d5a4" d="M-200 560 Q200 400 620 500 Q1000 380 1400 490 Q1750 410 2120 520 L2120 900 L-200 900 Z" />
    <Vila2 x={330} y={510} s={0.62} />
    {[140, 560, 620, 1540, 1600].map((x, i) => <Cipreste2 key={i} x={x} y={540 + (i % 2) * 22} s={0.85} longe />)}
    <Morro2 cor="#a9c77f" d="M-200 660 Q300 570 800 650 Q1350 580 2120 660 L2120 1300 L-200 1300 Z" />
    <g filter="url(#t2)">
      <Arvore2 x={420} y={720} s={1.25} seed={5} cor="#9db488" />
      <Arvore2 x={1745} y={730} s={1.45} seed={9} cor="#90ab7a" />
      {/* rocha clara com o túmulo escavado */}
      <g transform={`translate(${tumuloX} 780)`}>
        <path d="M-400 20 Q-420 -180 -300 -300 Q-230 -430 -60 -420 Q90 -470 220 -390 Q360 -340 370 -180 Q430 -90 410 20 Z" fill="#e9d8b4" {...J} strokeWidth={5.5} />
        <path d="M-300 -296 q60 40 140 20 M140 -400 q-20 60 40 110 M280 -200 q50 30 70 90 M-370 -100 q60 -10 90 30 M-80 -418 q10 40 -30 70" fill="none" stroke={L} strokeWidth={3} opacity={0.4} strokeLinecap="round" />
        <path d="M-170 20 L-170 -190 Q-170 -300 -40 -300 Q90 -300 90 -190 L90 20 Z" fill="#d8c19a" {...J} />
        <path d="M-132 20 L-132 -178 Q-132 -262 -40 -262 Q52 -262 52 -178 L52 20 Z" fill="#a98a68" {...J} />
        <path d="M-132 20 L-132 -178 Q-132 -240 -90 -256 Q-96 -200 -96 20 Z" fill="#8c6f53" />
        <path d="M-200 20 L120 20 L140 46 L-222 46 Z" fill="#d8c19a" {...J} />
        {/* pedra redonda encostada */}
        <circle cx={214} cy={-106} r={140} fill="#d5c2a0" {...J} strokeWidth={5.5} /><circle cx={214} cy={-106} r={104} fill="none" stroke={L} strokeWidth={3} opacity={0.35} />
        <path d="M160 -150 q30 -26 70 -14 M230 -60 q28 4 44 -20 M150 -70 l20 22" fill="none" stroke={L} strokeWidth={3} opacity={0.45} strokeLinecap="round" />
        {/* trepadeira florida */}
        <path d="M-290 -296 Q-200 -330 -150 -296 Q-110 -340 -40 -332 Q30 -360 70 -322" fill="none" stroke="#6f9a5a" strokeWidth={8} strokeLinecap="round" />
        {[[-280, -298], [-236, -314], [-190, -308], [-150, -294], [-112, -322], [-64, -334], [-16, -338], [34, -340], [68, -322]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={17} ry={9} fill="#8fb36a" stroke={L} strokeWidth={2.4} transform={`rotate(${i * 37} ${x} ${y})`} />{i % 2 === 0 && <circle cx={x + 6} cy={y + 14} r={9} fill="#e58fa6" stroke={L} strokeWidth={2.4} />}</g>)}
      </g>
    </g>
    <path d="M760 1300 Q900 940 930 830 L1040 830 Q1100 960 1280 1300 Z" fill="#e6cf9e" stroke={L} strokeWidth={4} />
    <g filter="url(#t2)">
      <Pedra2 x={700} y={850} s={1.4} /><Pedra2 x={1330} y={890} s={1.1} /><Pedra2 x={120} y={960} s={1.8} />
      <Tufos pts={[[80, 800, 1.4], [500, 870, 1.2], [870, 900], [1200, 850, 1.1], [1430, 960, 1.4], [1850, 880, 1.5], [250, 1040, 1.6]]} />
      <Flores2 pts={[[140, 860, 1.3], [190, 885, 1], [560, 930, 1.2], [1180, 960, 1.3], [1240, 930, 1], [1790, 950, 1.4], [1850, 990, 1.1], [760, 980, 1]]} cor="#e2705a" />
      <Flores2 pts={[[90, 1010, 1.5], [640, 1020, 1.3], [1370, 1040, 1.4], [1680, 1050, 1.2]]} cor="#fffaf0" />
    </g>
    {/* borboleta */}
    <g transform={`translate(${690 + 90 * s_(a * 0.9)} ${420 + 40 * s_(a * 2.1)})`}>{[-1, 1].map((l) => <ellipse key={l} cx={l * 13 * Math.abs(s_(a * 11))} cy={0} rx={15 * Math.abs(s_(a * 11)) + 3} ry={18} fill="#f0a868" stroke={L} strokeWidth={3} />)}<path d="M0 -14 L0 16" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>
  </g>
);

// ------------------------------------------------------------------ cartões dos pedidos
export const IconeSinal: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <path d="M-16 150 L-12 -20 L12 -20 L16 150 Z" fill="#a86b3c" {...J} /><ellipse cx={0} cy={152} rx={80} ry={14} fill="#a9c77f" {...J} />
    <g transform={`rotate(${2 * s_(a * 3)})`}><path d="M-124 -100 L60 -100 L132 -40 L60 20 L-124 20 Z" fill="#f0c768" {...J} strokeWidth={6} /><path d="M-90 -40 L60 -40 M22 -74 L66 -40 L22 -6" fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g>
    <path d="M-130 -130 l-24 -20 M140 -110 l26 -18 M-6 -124 l0 -30" stroke={L} strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const IconeConselho: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`translate(0 ${6 * s_(a * 3)})`}>
    <path d="M-130 -110 Q-130 -150 -90 -150 L90 -150 Q130 -150 130 -110 L130 40 Q130 80 90 80 L0 80 L-70 150 L-52 80 L-90 80 Q-130 80 -130 40 Z" fill="#cfe4ee" {...J} strokeWidth={6} />
    <text x={0} y={30} fontFamily={FONTE.titulo} fontSize={200} fill="#3f6f8f" stroke={L} strokeWidth={5} textAnchor="middle">?</text>
  </g>
);
export const IconeRecado: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`rotate(${-4 + 2 * s_(a * 2.6)})`}>
    <path d="M-60 -100 L70 -112 L82 40 L-50 50 Z" fill="#fffaf0" {...J} transform="rotate(6)" /><path d="M-30 -70 L40 -76 M-28 -48 L44 -52" stroke={L} strokeWidth={5} opacity={0.5} strokeLinecap="round" />
    <path d="M-130 -36 L130 -36 L130 130 L-130 130 Z" fill="#f6dba0" {...J} strokeWidth={6} /><path d="M-130 130 L-24 36 Q0 20 24 36 L130 130" fill="none" {...J} /><path d="M-130 -36 L-14 56 Q0 66 14 56 L130 -36" fill="#edc97c" {...J} strokeWidth={6} />
    <circle cx={0} cy={60} r={30} fill="#c2513a" {...J} /><path d="M0 72 C-12 60 -18 52 -8 46 Q-2 44 0 52 Q2 44 8 46 C18 52 12 60 0 72 Z" fill="#fbeed4" />
  </g>
);
export const Cartao2: React.FC<{ titulo: string; fundo: string; children: React.ReactNode }> = ({ titulo, fundo, children }) => (
  <g>
    <rect x={-182} y={-262} width={384} height={548} rx={22} fill={L} opacity={0.18} />
    <rect x={-190} y={-274} width={380} height={548} rx={22} fill="#fffaf0" {...J} strokeWidth={7} />
    <rect x={-168} y={-252} width={336} height={378} rx={12} fill={fundo} {...J} strokeWidth={4} />
    <g transform="translate(0 -66)">{children}</g>
    <text x={0} y={224} fontFamily={FONTE.titulo} fontSize={78} fill={COR.tinta} textAnchor="middle">{titulo}</text>
    <circle cx={0} cy={-274} r={16} fill="#d8604a" {...J} />
  </g>
);
export const Xis: React.FC<{ k: number }> = ({ k }) => (k <= 0 ? null : (
  <g transform={`scale(${2 - Math.min(1, k)})`} opacity={Math.min(1, k * 3)}>
    {["M-130 -130 L130 130", "M130 -130 L-130 130"].map((d) => <g key={d}><path d={d} stroke={L} strokeWidth={66} strokeLinecap="round" /><path d={d} stroke={COR.verm} strokeWidth={48} strokeLinecap="round" /></g>)}
  </g>
));

// ------------------------------------------------------------------ pátio de pedra claro (Isaías)
export const Patio: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="aurora" id="p2pat" />
    <Sol2 x={1710} y={150} r={60} />
    <Nuvem2 x={700 + a * 9} y={150} s={1.1} />
    <Morro2 longe cor="#d5d8ac" d="M-200 520 Q300 390 800 490 Q1400 370 2120 500 L2120 800 L-200 800 Z" />
    <Vila2 x={960} y={520} s={0.9} />
    <g filter="url(#t2)">
      {/* muro com arcos */}
      <path d="M-200 470 L520 470 L520 760 L-200 760 Z" fill="#ecd9b0" {...J} />
      {[40, 320].map((x) => <path key={x} d={`M${x - 80} 760 L${x - 80} 610 Q${x} 510 ${x + 80} 610 L${x + 80} 760 Z`} fill="#c9a97c" {...J} />)}
      <path d="M1420 470 L2120 470 L2120 760 L1420 760 Z" fill="#ecd9b0" {...J} />
      <path d="M1600 760 L1600 610 Q1690 510 1780 610 L1780 760 Z" fill="#c9a97c" {...J} />
      {[500, 530].map((y) => <path key={y} d={`M-200 ${y} L520 ${y} M1420 ${y} L2120 ${y}`} stroke={L} strokeWidth={2.4} opacity={0.3} />)}
      {[510, 1430].map((x) => <g key={x} transform={`translate(${x} 760)`}><path d="M-36 0 L-30 -440 L30 -440 L36 0 Z" fill="#f6e8c6" {...J} /><path d="M-56 -440 L56 -440 L46 -476 L-46 -476 Z" fill="#e3cb9c" {...J} /><path d="M-10 -420 L-12 -20 M12 -420 L14 -20" stroke={L} strokeWidth={2.6} opacity={0.35} /></g>)}
      <Arvore2 x={1890} y={780} s={1.1} seed={4} cor="#9db488" />
    </g>
    <path d="M-200 752 L2120 752 L2120 1300 L-200 1300 Z" fill="#e3cfa6" stroke={L} strokeWidth={5} />
    <path d="M-200 812 L2120 812 M-200 900 L2120 900 M-200 1010 L2120 1010" stroke={L} strokeWidth={3} opacity={0.3} />
    {Array.from({ length: 30 }, (_, i) => { const r = i % 3, x = -100 + ((i * 263) % 2100); return <path key={i} d={`M${x} ${[752, 812, 900][r]} l${(x - 960) * 0.05} ${[60, 88, 110][r]}`} stroke={L} strokeWidth={3} opacity={0.3} />; })}
    <g filter="url(#t2)">
      {[110, 1800].map((x, i) => <g key={x} transform={`translate(${x} 900)`}><path d="M-50 0 Q-80 -70 -30 -120 L-34 -150 L34 -150 L30 -120 Q80 -70 50 0 Z" fill={i ? "#c46a3a" : "#d07a48"} {...J} /><path d="M-60 -74 Q0 -54 60 -74" fill="none" stroke="#f6dba0" strokeWidth={10} /></g>)}
    </g>
  </g>
);

/** pergaminho gigante aberto na horizontal. (0,0) = centro; `abre` 0..1; linhas reveladas por m1/m2 */
export const PergaminhoIsaias: React.FC<{ abre: number; m1: number; m2: number }> = ({ abre, m1, m2 }) => {
  const w = 90 + 870 * abre;
  return (
    <g>
      <path d={`M${-w / 2} -150 Q0 -162 ${w / 2} -150 L${w / 2} 150 Q0 138 ${-w / 2} 150 Z`} fill="#fbf1d6" {...J} strokeWidth={6} />
      <clipPath id="p2perg"><rect x={-w / 2 + 20} y={-160} width={w - 40} height={320} /></clipPath>
      <g clipPath="url(#p2perg)">
        {m1 <= 0 && [-56, -6, 44].map((y, i) => <path key={y} d={`M${-340 + i * 30} ${y} q40 -16 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t${i === 2 ? 40 : 80} 0`} fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" opacity={0.32} />)}
        <path d={`M-390 -112 L390 -112 M-390 112 L390 112`} stroke="#dcaa48" strokeWidth={5} />
        <g opacity={Math.min(1, m1 * 2)} transform={`translate(0 ${16 * (1 - m1)})`}><text y={-18} fontFamily={FONTE.titulo} fontSize={74} fill={COR.tinta} textAnchor="middle">CONSULTAR OS MORTOS</text></g>
        <g opacity={Math.min(1, m2 * 2)} transform={`scale(${1.3 - 0.3 * Math.min(1, m2)})`}><TextoDestaque txt="*PELOS VIVOS?*" x={0} y={86} tam={104} /></g>
      </g>
      {[-1, 1].map((l) => <g key={l} transform={`translate(${(l * w) / 2} 0)`}><path d="M-12 -196 L12 -196 L12 196 L-12 196 Z" fill="#8b5a35" {...J} /><rect x={-30} y={-166} width={60} height={332} rx={28} fill="#efdcae" {...J} strokeWidth={5} /><path d="M-12 -140 L-12 140" stroke={L} strokeWidth={3} opacity={0.35} /><circle cy={-204} r={18} fill="#dcaa48" {...J} /><circle cy={204} r={18} fill="#dcaa48" {...J} /></g>)}
    </g>
  );
};

// ------------------------------------------------------------------ janela grande aberta (a pergunta sobe pro céu)
export const JanelaCeu: React.FC<{ a: number; luz: number }> = ({ a, luz }) => (
  <g>
    <clipPath id="p2jan"><rect x={950} y={70} width={850} height={580} /></clipPath>
    <g clipPath="url(#p2jan)">
      <Ceu2 tipo="dia" id="p2j" />
      {Array.from({ length: 9 }, (_, i) => { const g = Math.PI * 0.22 + i * 0.22 + 0.02 * s_(a); return <path key={i} d={`M1560 60 L${1560 + Math.cos(g - 0.05) * 1100} ${60 + s_(g - 0.05) * 1100} L${1560 + Math.cos(g + 0.05) * 1100} ${60 + s_(g + 0.05) * 1100} Z`} fill="#ffe9a0" opacity={0.3 + 0.3 * luz} />; })}
      <circle cx={1560} cy={110} r={170} fill="#fff1b8" opacity={0.6 + 0.4 * luz} filter="url(#nev2)" />
      <Nuvem2 x={1100 + a * 14} y={230} s={1.2} /><Nuvem2 x={1660 - a * 9} y={340} s={0.9} espelha />
      <Morro2 cor="#a9c77f" d="M900 590 Q1150 470 1400 560 Q1620 500 1850 570 L1850 700 L900 700 Z" />
      <Arvore2 x={1060} y={620} s={0.6} seed={6} /><Cipreste2 x={1720} y={620} s={0.9} />
      {[0, 1].map((i) => <path key={i} d={`M${1200 + i * 70 + a * 30} ${180 + i * 34} q14 -16 28 0 q14 -16 28 0`} fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />)}
    </g>
    <rect x={950} y={70} width={850} height={580} fill="none" stroke={L} strokeWidth={34} /><rect x={950} y={70} width={850} height={580} fill="none" stroke="#fffaf0" strokeWidth={22} />
    {/* folhas da janela abertas pra fora */}
    {[-1, 1].map((l) => <g key={l} transform={`translate(${l < 0 ? 950 : 1800} 0) scale(${-l} 1)`}><path d="M0 70 L-96 112 L-96 616 L0 650 Z" fill="#cfe4ee" opacity={0.85} {...J} strokeWidth={8} /><path d="M-48 92 L-48 632 M0 360 L-96 364" stroke="#fffaf0" strokeWidth={9} /><path d="M-78 160 L-26 250" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} /></g>)}
    <path d="M912 650 L1838 650 L1850 686 L900 686 Z" fill="#c98a4e" {...J} />
    {[1010, 1740].map((x, i) => <g key={x} transform={`translate(${x} 650)`}><path d="M-34 -56 L34 -56 L26 0 L-26 0 Z" fill="#c46a3a" {...J} />{[-20, 0, 20].map((d, j) => <path key={j} d={`M0 -56 q${d} -30 ${d * 1.7 + 3 * s_(a * 1.7 + j + i)} -${54 + j * 7}`} stroke="#6f9a5a" strokeWidth={9} fill="none" strokeLinecap="round" />)}<circle cy={-118} r={14} fill="#e2705a" stroke={L} strokeWidth={3} /></g>)}
  </g>
);
