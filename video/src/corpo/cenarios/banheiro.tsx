// CENÁRIO · BANHEIRO DELA (ep. 02, cena 5: "a balança sobe") — azulejo metrô azul-claro, papel lilás com estrelinhas,
// espelho oval de moldura rosé com bilhetinho, pia de coluna pingando, arandelas, toalha listrada balançando, prateleira com
// suculenta e perfumes, espada-de-são-jorge, cortina de box de gotinhas com banheira e patinho, tapetinho de flor e
// piso de pastilha sextavada.
//
// MUNDO: 1920x1080 padrão; desenhado em x −240…2160, y −160…1240.
// CAMADAS: <BanheiroFundo a/> → balança (BANHO.balanca) → ELA de pé em cima (BANHO.ela) → (sem frente).
// PROPS: BanheiroFundo { a, luz? 0…1 (arandelas) }
// Escala sugerida: ELA 1,35 (≈ 486 de altura) pra caber o corpo inteiro com a balança no plano médio.
import React from "react";
import { C, FONTE, Massa, Pt, Risco, useUid } from "../base";
import { mistura } from "../fx";
import { curvaPor } from "./comum";
import { AREA, Halo, Penumbra } from "./ep02kit";

const { x0: X0, x1: X1, y0: Y0, y1: Y1 } = AREA;

export const BANHO = {
  area: AREA,
  /** linha parede/piso */
  chao: 860,
  /** balança no chão: centro da base (apoio) e largura sugerida */
  balanca: { x: 960, y: 985, larg: 250 },
  /** pés da ELA em cima da balança (≈ 40 acima do apoio) */
  ela: { x: 960, y: 945, s: 1.35 },
  /** pés de quem fica ao lado (ex.: Glóbi espiando) */
  lado: { x: 1300, y: 990, s: 0.9 },
  espelho: { x: 520, y: 330, rx: 150, ry: 190 },
  pia: { x: 520, y: 640 },
  toalha: { x: 1300, y: 470 },
};

const LILAS = "#efe2ff", LILAS_S = "#d9c4f2", AZUL = "#cfe6ff", REJUNTE = "#9fbfe0", ROSE = "#f3b6a0", ROSE_S = "#d08a74";

/* ================================================================== FUNDO */
export const BanheiroFundo: React.FC<{ a: number; luz?: number }> = ({ a, luz = 1 }) => {
  const id = useUid("bh");
  const R = BANHO.chao, AZ = 400;
  return (
    <g>
      <defs>
        <pattern id={id + "p"} width={80} height={80} patternUnits="userSpaceOnUse">
          <rect width={80} height={80} fill={LILAS} />
          <path d="M20 14 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill={LILAS_S} />
          <circle cx={60} cy={56} r={4} fill={LILAS_S} />
        </pattern>
        <pattern id={id + "m"} width={120} height={60} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${AZ})`}>
          <rect width={120} height={60} fill={REJUNTE} />
          <rect x={3} y={3} width={114} height={26} rx={6} fill={AZUL} />
          <rect x={-57} y={33} width={114} height={26} rx={6} fill={AZUL} />
          <rect x={63} y={33} width={114} height={26} rx={6} fill={AZUL} />
          <rect x={10} y={6} width={40} height={5} rx={2.5} fill="#fff" opacity={0.7} />
          <rect x={70} y={36} width={40} height={5} rx={2.5} fill="#fff" opacity={0.7} />
        </pattern>
        <pattern id={id + "h"} width={52} height={30} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${R})`}>
          <rect width={52} height={30} fill="#b8c0cc" />
          {[[13, 7.5], [39, 22.5]].map(([cx, cy], i) => <polygon key={i} points={[0, 1, 2, 3, 4, 5].map((k) => `${cx + Math.cos((k * Math.PI) / 3) * 13.5},${cy + Math.sin((k * Math.PI) / 3) * 7.6}`).join(" ")} fill={i ? "#ffffff" : "#eef2f8"} />)}
          <polygon points={[0, 1, 2, 3, 4, 5].map((k) => `${39 + Math.cos((k * Math.PI) / 3) * 13.5},${-7.5 + Math.sin((k * Math.PI) / 3) * 7.6}`).join(" ")} fill="#ffffff" />
          <polygon points={[0, 1, 2, 3, 4, 5].map((k) => `${-13 + Math.cos((k * Math.PI) / 3) * 13.5},${22.5 + Math.sin((k * Math.PI) / 3) * 7.6}`).join(" ")} fill="#eef2f8" />
        </pattern>
      </defs>
      <rect x={X0} y={Y0} width={X1 - X0} height={AZ - Y0} fill={`url(#${id}p)`} />
      <rect x={X0} y={AZ} width={X1 - X0} height={R - AZ} fill={`url(#${id}m)`} />
      {/* faixa de acabamento do azulejo */}
      <Massa d={`M${X0} ${AZ - 14} L${X1} ${AZ - 14} L${X1} ${AZ + 6} L${X0} ${AZ + 6} Z`} cor="#fff" sombra="#d8e4f0" luz={4} brilho={null} />
      <path d={`M${X0} ${AZ - 4} L${X1} ${AZ - 4}`} stroke="#ff9ac0" strokeWidth={5} strokeDasharray="14 10" />
      {/* piso sextavado */}
      <rect x={X0} y={R} width={X1 - X0} height={Y1 - R} fill={`url(#${id}h)`} />
      <rect x={X0} y={R} width={X1 - X0} height={Y1 - R} fill="#5a6a8a" opacity={0.08} />
      <Massa d={`M${X0} ${R - 18} L${X1} ${R - 18} L${X1} ${R + 4} L${X0} ${R + 4} Z`} cor="#fff" sombra="#d8e4f0" luz={4} brilho={null} />
      <Janelinha a={a} />
      <Box a={a} />
      <Prateleira a={a} />
      <Espelho a={a} />
      <Arandelas a={a} luz={luz} />
      <Pia a={a} />
      <Toalha a={a} />
      <EspadaSaoJorge a={a} />
      <Tapetinho />
      <Penumbra cx={900} cy={420} r={1450} cor="#2a1840" op={0.32} />
    </g>
  );
};

/** janelinha redonda de vidro jateado com bolinhas e luar */
const Janelinha: React.FC<{ a: number }> = ({ a }) => {
  const x = 1080, y = 190, r = 80;
  return (
    <g>
      <circle cx={x} cy={y} r={r + 16} fill="#fff" stroke={C.linha} strokeWidth={5} />
      <circle cx={x} cy={y} r={r} fill="#9fb8e8" stroke={C.linha} strokeWidth={4} />
      <circle cx={x + 26} cy={y - 24} r={22} fill="#eef4ff" opacity={0.8} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={x - 50 + (i % 3) * 46 + (Math.floor(i / 3) % 2) * 20} cy={y - 40 + Math.floor(i / 3) * 40} r={6 + (i % 2) * 3} fill="#d8e6ff" opacity={0.5 + 0.2 * Math.sin(a + i)} />)}
      <path d={`M${x - r} ${y} L${x + r} ${y} M${x} ${y - r} L${x} ${y + r}`} stroke="#fff" strokeWidth={8} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.linha} strokeWidth={4} />
    </g>
  );
};

/** espelho oval com moldura rosé, reflexos e bilhetinho */
const Espelho: React.FC<{ a: number }> = ({ a }) => {
  const { x, y, rx, ry } = BANHO.espelho;
  const id = useUid("es");
  const oval = (k: number) => `M${x - rx * k} ${y} A${rx * k} ${ry * k} 0 1 1 ${x + rx * k} ${y} A${rx * k} ${ry * k} 0 1 1 ${x - rx * k} ${y} Z`;
  return (
    <g>
      <Massa d={oval(1.16)} cor={ROSE} sombra={ROSE_S} luz={10} brilho={[x - rx * 0.7, y - ry * 0.7, 26, 10, -40]} corBrilho="#ffe8de" opBrilho={0.8}>
        {Array.from({ length: 24 }, (_, i) => { const g = (i / 24) * Math.PI * 2; return <circle key={i} cx={x + Math.cos(g) * rx * 1.08} cy={y + Math.sin(g) * ry * 1.08} r={5} fill="#ffe0d4" />; })}
      </Massa>
      <clipPath id={id}><path d={oval(1)} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x - rx} y={y - ry} width={rx * 2} height={ry * 2} fill="#dff0ff" />
        <rect x={x - rx} y={y + ry * 0.35} width={rx * 2} height={ry} fill="#c8e0f6" />
        <path d={`M${x - rx} ${y + 40} L${x - 10} ${y - ry} L${x + 40} ${y - ry} L${x - rx} ${y + 110} Z`} fill="#fff" opacity={0.55} />
        <path d={`M${x - rx} ${y + 150} L${x + 70} ${y - ry} L${x + 92} ${y - ry} L${x - rx} ${y + 180} Z`} fill="#fff" opacity={0.45} />
        {/* embaçado no canto que vai sumindo e voltando */}
        <ellipse cx={x + 60} cy={y + 120} rx={90} ry={60} fill="#fff" opacity={0.25 + 0.1 * Math.sin(a * 0.8)} />
      </g>
      <path d={oval(1)} fill="none" stroke={C.linha} strokeWidth={4} />
      {/* laço no topo */}
      <g transform={`translate(${x} ${y - ry * 1.16})`}>
        <path d="M0 0 C-30 -30 -60 -6 -40 14 C-26 26 -10 10 0 0 Z M0 0 C30 -30 60 -6 40 14 C26 26 10 10 0 0 Z" fill="#ff8ac0" stroke={C.linha} strokeWidth={3.5} />
        <circle r={10} fill="#ff6aa8" stroke={C.linha} strokeWidth={3.5} />
      </g>
      {/* bilhetinho */}
      <g transform={`translate(${x + rx * 0.72} ${y + ry * 0.62}) rotate(${8 + Math.sin(a * 1.2) * 1.5})`}>
        <rect x={-50} y={-40} width={100} height={84} fill="#fff59a" stroke={C.linha} strokeWidth={3} />
        <rect x={-18} y={-48} width={36} height={14} fill="#ff9ac0" opacity={0.8} />
        <text x={0} y={-8} textAnchor="middle" fontFamily={FONTE.mao} fontSize={22} fill={C.linha}>você é</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.mao} fontSize={24} fill="#e8335a">linda ♥</text>
      </g>
    </g>
  );
};

/** arandelas dos dois lados do espelho (emissivas) */
const Arandelas: React.FC<{ a: number; luz: number }> = ({ a, luz }) => (
  <g>
    {[BANHO.espelho.x - 250, BANHO.espelho.x + 250].map((x, i) => (
      <g key={i}>
        <Halo x={x} y={230} r={110} cor="#ffe9b0" op={0.5 * luz * (0.96 + 0.04 * Math.sin(a * 13 + i))} />
        <rect x={x - 10} y={250} width={20} height={50} rx={6} fill={ROSE} stroke={C.linha} strokeWidth={3.5} />
        <Massa d={`M${x - 36} 258 L${x + 36} 258 L${x + 24} 196 L${x - 24} 196 Z`} cor="#fff8ec" sombra="#ead8c0" luz={5} brilho={null} sw={4} />
        <ellipse cx={x} cy={196} rx={24} ry={6} fill="#fffbe6" stroke={C.linha} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/** pia de coluna com torneira pingando, copo com 2 escovas (azul dele, rosa dela) e saboneteira */
const Pia: React.FC<{ a: number }> = ({ a }) => {
  const { x, y } = BANHO.pia;
  const p = (a * 0.6) % 1;
  return (
    <g>
      {/* coluna */}
      <Massa d={`M${x - 50} ${y + 50} L${x + 50} ${y + 50} L${x + 62} ${BANHO.chao + 10} L${x - 62} ${BANHO.chao + 10} Z`} cor="#fff" sombra="#d8e4f0" luz={10} brilho={[x - 24, y + 120, 8, 60, 0]} corBrilho="#fff" opBrilho={0.9} />
      <ellipse cx={x} cy={BANHO.chao + 14} rx={80} ry={12} fill="#5a6a8a" opacity={0.25} />
      {/* cuba */}
      <Massa d={`M${x - 190} ${y - 20} L${x + 190} ${y - 20} C${x + 190} ${y + 50} ${x + 120} ${y + 80} ${x} ${y + 80} C${x - 120} ${y + 80} ${x - 190} ${y + 50} ${x - 190} ${y - 20} Z`} cor="#fff" sombra="#d8e4f0" luz={12} brilho={[x - 100, y + 10, 40, 10, 10]} corBrilho="#fff" opBrilho={0.9} />
      <path d={`M${x - 196} ${y - 22} L${x + 196} ${y - 22}`} stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${x - 196} ${y - 22} L${x + 196} ${y - 22}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      {/* torneira */}
      <g transform={`translate(${x} ${y - 26})`}>
        <path d="M-12 0 L-12 -60 Q-12 -84 12 -84 L44 -84 L44 -66" stroke={C.linha} strokeWidth={22} fill="none" strokeLinejoin="round" />
        <path d="M-12 0 L-12 -60 Q-12 -84 12 -84 L44 -84 L44 -66" stroke="#dfe6ee" strokeWidth={13} fill="none" strokeLinejoin="round" />
        <path d="M-16 -50 L-16 -70" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        {[-1, 1].map((l) => <g key={l}><circle cx={l * 56 - 12} cy={-14} r={14} fill="#dfe6ee" stroke={C.linha} strokeWidth={4} /><circle cx={l * 56 - 12} cy={-14} r={5} fill={l < 0 ? "#ff5a6a" : "#4aa3ff"} /></g>)}
        {/* gota */}
        <path d={`M44 ${-62 + p * 70} c4 6 8 10 8 15 a8 8 0 0 1 -16 0 c0 -5 4 -9 8 -15 Z`} fill="#bfeaff" stroke={C.linha} strokeWidth={2.5} opacity={p < 0.85 ? 1 : 0} />
      </g>
      {/* copo com escovas */}
      <g transform={`translate(${x - 140} ${y - 30})`}>
        <path d="M-8 -40 L-18 -110" stroke={C.linha} strokeWidth={10} strokeLinecap="round" />
        <path d="M-8 -40 L-18 -110" stroke="#4aa3ff" strokeWidth={5} strokeLinecap="round" />
        <rect x={-30} y={-128} width={16} height={22} rx={4} fill="#fff" stroke={C.linha} strokeWidth={2.5} transform="rotate(-8 -22 -117)" />
        <path d="M8 -40 L20 -112" stroke={C.linha} strokeWidth={10} strokeLinecap="round" />
        <path d="M8 -40 L20 -112" stroke="#ff8ac0" strokeWidth={5} strokeLinecap="round" />
        <rect x={14} y={-130} width={16} height={22} rx={4} fill="#fff" stroke={C.linha} strokeWidth={2.5} transform="rotate(8 22 -119)" />
        <Massa d="M-26 0 L26 0 L30 -60 L-30 -60 Z" cor="#bfeedd" sombra="#8fd0bc" luz={5} brilho={[-16, -44, 4, 12, 0]} corBrilho="#fff" opBrilho={0.8} sw={4} />
      </g>
      {/* saboneteira */}
      <g transform={`translate(${x + 140} ${y - 30})`}>
        <Massa d="M-24 0 L24 0 L26 -66 C26 -76 -26 -76 -26 -66 Z" cor="#ff9ac0" sombra="#e06a98" luz={5} brilho={[-12, -50, 4, 12, 0]} corBrilho="#fff" opBrilho={0.7} sw={4} />
        <path d="M-6 -74 L-6 -96 L22 -96" stroke={C.linha} strokeWidth={10} fill="none" strokeLinejoin="round" />
        <path d="M-6 -74 L-6 -96 L22 -96" stroke="#dfe6ee" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <circle cx={-10} cy={-34} r={6} fill="#fff" opacity={0.7} /><circle cx={6} cy={-20} r={4} fill="#fff" opacity={0.7} />
      </g>
    </g>
  );
};

/** prateleira de vidro à esquerda do espelho: suculenta, perfumes e potinho de algodão */
const Prateleira: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={40} y={420} width={200} height={12} rx={4} fill="#e8f6ff" stroke={C.linha} strokeWidth={3.5} />
    {[60, 220].map((x) => <path key={x} d={`M${x} 432 L${x} 448`} stroke={C.linha} strokeWidth={6} strokeLinecap="round" />)}
    {/* suculenta */}
    <g transform="translate(90 420)">
      {[-60, -30, 0, 30, 60, -45, 45, 0].map((g, i) => (
        <g key={i} transform={`translate(0 -40) rotate(${g + 2 * Math.sin(a * 1.4 + i)}) translate(0 ${i > 4 ? -12 : -4})`}>
          <Massa d="M0 0 C-12 -10 -10 -34 0 -40 C10 -34 12 -10 0 0 Z" cor={i > 4 ? "#8fd6a0" : "#6cbf88"} sombra="#3f9a64" luz={3} brilho={null} sw={3} />
        </g>
      ))}
      <Massa d="M-26 0 L26 0 L22 -40 L-22 -40 Z" cor={ROSE} sombra={ROSE_S} luz={4} brilho={null} sw={4} />
    </g>
    {/* perfumes */}
    <g transform="translate(160 420)">
      <Massa d="M-18 0 L18 0 L18 -44 L-18 -44 Z" cor="#e0b4ff" sombra="#b080e0" luz={4} brilho={[-8, -32, 3, 10, 0]} corBrilho="#fff" opBrilho={0.8} sw={3.5} />
      <rect x={-7} y={-58} width={14} height={14} rx={3} fill={C.amarelo} stroke={C.linha} strokeWidth={3} />
    </g>
    <g transform="translate(205 420)">
      <Massa d="M-14 0 L14 0 C22 -20 14 -36 0 -40 C-14 -36 -22 -20 -14 0 Z" cor="#ffb0c8" sombra="#e07a9a" luz={4} brilho={[-6, -26, 3, 7, 0]} corBrilho="#fff" opBrilho={0.8} sw={3.5} />
      <circle cx={0} cy={-46} r={7} fill="#fff" stroke={C.linha} strokeWidth={3} />
    </g>
  </g>
);

/** toalha listrada pendurada num aro, balançando de leve */
const Toalha: React.FC<{ a: number }> = ({ a }) => {
  const { x, y } = BANHO.toalha;
  const sw = 6 * Math.sin(a * 1.1);
  const d = curvaPor([[x - 90, y + 30], [x - 100 + sw * 0.3, y + 160], [x - 96 + sw, y + 300], [x - 40 + sw, y + 318], [x + 40 + sw, y + 312], [x + 98 + sw, y + 296], [x + 100 + sw * 0.3, y + 150], [x + 90, y + 30]], true, 0.9);
  return (
    <g>
      <path d={`M${x - 120} ${y} L${x + 120} ${y}`} stroke={C.linha} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${x - 120} ${y} L${x + 120} ${y}`} stroke="#dfe6ee" strokeWidth={9} strokeLinecap="round" />
      {[-1, 1].map((l) => <rect key={l} x={x + l * 126 - 10} y={y - 18} width={20} height={36} rx={6} fill="#dfe6ee" stroke={C.linha} strokeWidth={3.5} />)}
      <Massa d={d} cor="#ff9ab4" sombra="#e06a8a" luz={12} brilho={null}>
        {[0.55, 0.72].map((k) => <path key={k} d={`M${x - 120} ${y + 320 * k} Q${x + sw * 0.6} ${y + 320 * k + 8} ${x + 120 + sw} ${y + 320 * k}`} stroke="#fff" strokeWidth={14} fill="none" />)}
        <path d={`M${x - 30} ${y + 40} Q${x - 40 + sw * 0.5} ${y + 180} ${x - 20 + sw} ${y + 300}`} stroke="#e06a8a" strokeWidth={6} fill="none" opacity={0.6} />
      </Massa>
      <Massa d={`M${x - 100} ${y - 4} Q${x} ${y + 40} ${x + 100} ${y - 4} L${x + 92} ${y + 40} Q${x} ${y + 70} ${x - 92} ${y + 40} Z`} cor="#ffb0c6" sombra="#e07a96" luz={6} brilho={null} />
    </g>
  );
};

/** box: banheira branca com patinho + cortina de gotinhas aberta (presa por argolas) */
const Box: React.FC<{ a: number }> = ({ a }) => {
  const id = useUid("bx");
  const x0 = 1500, R = BANHO.chao;
  const sw = 8 * Math.sin(a * 0.9);
  return (
    <g>
      <defs>
        <pattern id={id} width={60} height={60} patternUnits="userSpaceOnUse">
          <rect width={60} height={60} fill="#fff6fb" />
          <path d="M15 10 c3 5 6 8 6 11 a6 6 0 0 1 -12 0 c0 -3 3 -6 6 -11 Z" fill="#8fd0ff" />
          <path d="M45 40 c3 5 6 8 6 11 a6 6 0 0 1 -12 0 c0 -3 3 -6 6 -11 Z" fill="#ff9ac0" />
        </pattern>
      </defs>
      {/* banheira */}
      <Massa d={`M${x0 - 30} ${R + 30} L${X1} ${R + 30} L${X1} 700 L${x0 - 40} 700 Q${x0 - 50} 700 ${x0 - 50} 720 L${x0 - 40} ${R} Z`} cor="#fff" sombra="#d8e4f0" luz={12} brilho={[x0 + 200, 724, 200, 8, 0]} corBrilho="#fff" opBrilho={0.9} />
      {[x0, X1 - 40].map((fx, i) => <path key={i} d={`M${fx} ${R + 30} q10 20 30 20`} stroke={C.linha} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {/* patinho */}
      <g transform={`translate(${x0 + 140} ${700 + 2 * Math.sin(a * 2)}) rotate(${3 * Math.sin(a * 1.5)})`}>
        <Massa d="M-34 0 C-40 -26 -10 -30 8 -22 C10 -44 40 -44 40 -22 C40 -12 30 -8 30 0 Z" cor={C.amarelo} sombra={C.amareloS} luz={4} brilho={[16, -36, 6, 4]} sw={4} />
        <path d="M40 -26 L56 -22 L40 -16 Z" fill="#ff8a2a" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={28} cy={-30} r={3.5} fill={C.linha} />
      </g>
      {/* varão + argolas */}
      <path d={`M${x0 - 80} 70 L${X1} 70`} stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${x0 - 80} 70 L${X1} 70`} stroke="#dfe6ee" strokeWidth={7} strokeLinecap="round" />
      {/* cortina aberta (franzida na esquerda) */}
      <path d={`M${x0 - 70} 74 L${x0 + 150} 74 Q${x0 + 70 + sw} 300 ${x0 + 120 + sw} 540 Q${x0 + 150 + sw} 640 ${x0 + 130 + sw} 720 L${x0 - 70 + sw * 0.4} 730 Q${x0 - 90} 400 ${x0 - 70} 74 Z`} fill={`url(#${id})`} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x0 - 40 + k * 46} 80 Q${x0 - 50 + k * 40 + sw * 0.5} 400 ${x0 - 40 + k * 44 + sw} 720`} stroke="#e8c8dc" strokeWidth={6} fill="none" />)}
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={x0 - 60 + i * 42} cy={70} r={11} fill="none" stroke={C.linha} strokeWidth={4} />)}
      {/* pedaço de cortina presa à direita */}
      <path d={`M${X1 - 160} 74 L${X1} 74 L${X1} 730 L${X1 - 120 + sw * 0.5} 730 Q${X1 - 190} 400 ${X1 - 160} 74 Z`} fill={`url(#${id})`} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/** espada-de-são-jorge em vaso no canto esquerdo */
const EspadaSaoJorge: React.FC<{ a: number }> = ({ a }) => {
  const x = -80, y = BANHO.chao + 60;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-22, -8, 6, 20, -14, 14].map((g, i) => {
        const L = 300 + (i % 3) * 60, bal = 1.5 * Math.sin(a * 1.1 + i);
        return (
          <g key={i} transform={`translate(${(i - 2.5) * 10} -110) rotate(${g + bal})`}>
            <Massa d={`M-16 0 C-22 ${-L * 0.5} -8 ${-L * 0.9} 0 ${-L} C8 ${-L * 0.9} 22 ${-L * 0.5} 16 0 Z`} cor={i % 2 ? "#4a9a5a" : "#5aac64"} sombra="#2f7a40" luz={6} brilho={null} sw={4}>
              {[0.2, 0.4, 0.6, 0.8].map((t) => <path key={t} d={`M-14 ${-L * t} q14 -10 28 0`} stroke="#8fd6a0" strokeWidth={4} fill="none" />)}
              <path d={`M-16 0 C-22 ${-L * 0.5} -8 ${-L * 0.9} 0 ${-L}`} stroke="#e8e070" strokeWidth={4} fill="none" />
            </Massa>
          </g>
        );
      })}
      <Massa d="M-80 0 L80 0 L92 -116 L-92 -116 Z" cor="#fff" sombra="#d8e4f0" luz={8} brilho={null}>
        <path d="M-100 -70 Q0 -50 100 -70" stroke={ROSE} strokeWidth={14} fill="none" />
      </Massa>
    </g>
  );
};

/** tapetinho em forma de flor (fica na frente da banheira) */
const Tapetinho: React.FC = () => {
  const x = 1560, y = 1050;
  const d = curvaPor(Array.from({ length: 16 }, (_, i) => {
    const g = (i / 16) * Math.PI * 2, r = i % 2 ? 175 : 205;
    return [x + Math.cos(g) * r, y + Math.sin(g) * r * 0.32] as Pt;
  }), true);
  return (
    <g>
      <Massa d={d} cor="#ffb8d0" sombra="#e88aa8" luz={8} brilho={null}>
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={x - 170 + (i % 10) * 38} cy={y - 40 + Math.floor(i / 10) * 26} r={5} fill="#ffd6e4" />)}
      </Massa>
      <ellipse cx={x} cy={y} rx={60} ry={20} fill={C.amarelo} stroke={C.linha} strokeWidth={4} />
      <Risco d={`M${x - 30} ${y - 4} q30 10 60 0`} sw={3} cor={mistura(C.amarelo, C.linha, 0.3)} />
    </g>
  );
};
