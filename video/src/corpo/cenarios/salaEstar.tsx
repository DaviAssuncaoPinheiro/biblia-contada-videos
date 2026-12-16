// CENÁRIO · SALA DE ESTAR (ep. 02, cenas 3 e 6) — noite: parede pêssego, sofá de veludo verde, TV azul tremulando,
// luminária de arco quente, estante, tapete listrado. (Nada da cozinha/sala do ep. 01.)
//
// MUNDO: 1920x1080 padrão; desenhado em x −240…2160, y −160…1240.
// CAMADAS (trás → frente):
//   <SalaEstarFundo a tv/>            parede, piso, tapete, estante, luminária, quadrinhos, rack + TV (emissiva)
//   <Sofa a afunda onde almofadas/>   sofá (estofado amassa com `afunda`) + 2 almofadas soltas
//   …ELE deitado (ESTAR.eleDeitado) / ELA sentada (ESTAR.elaSentada)…
//   <Almofada …/> (opcional: quando a almofada voa por cima do personagem, desenhe-a aqui e passe soltas=false ao Sofa)
//   <EstarFrente a/>                  mesinha de centro com pipoca e controle (canto inferior esquerdo, perto da câmera)
// PROPS: SalaEstarFundo { a, tv? 0…1 (ligada), luz? 0…1 (luminária) }
//        Sofa { a, afunda? 0…1 (o assento afunda e estufa onde alguém caiu), onde? x do mundo do afundamento (padrão 960),
//               almofadas?: [{dx,dy,rot}, {dx,dy,rot}] (deslocamento da almofada E/D a partir do lugar dela), soltas? (desenha almofadas) }
//        Almofada { x, y, rot?, cor? ("mostarda" | "rosa"), amassa? 0…1 }
// Escala sugerida dos personagens: 1,2 (ELE ≈ 480 em pé).
import React from "react";
import { C, FONTE, Massa, Pt, Risco, useUid } from "../base";
import { h01, mistura } from "../fx";
import { curvaPor } from "./comum";
import { AREA, Halo, Penumbra, PisoTabuas, f1 } from "./ep02kit";

const { x0: X0, x1: X1, y0: Y0, y1: Y1 } = AREA;

export const ESTAR = {
  area: AREA,
  escala: 1.2,
  rodape: 820,
  /** sofá: centro, chão (pés do sofá), superfície do assento, encosto, braços */
  sofa: { x: 960, chao: 985, assento: 800, encosto: 560, x0: 540, x1: 1380, int0: 650, int1: 1270 },
  /** ELE deitado de barriga pra cima: personagem de pé girado −90° em volta dos pés (cabeça p/ a esquerda).
   *  Pés no braço direito; cabeça chega em x ≈ 1330 − 400·s ≈ 850 (encostada na almofada E). */
  eleDeitado: { x: 1330, y: 742, rot: -90, s: 1.2 },
  /** ponto onde ELE cai ao se jogar (usar `onde` do Sofa) */
  queda: { x: 1000, y: 800 },
  /** ELA sentada (cena 6): quadril no assento (y=800), pés no chão */
  elaSentada: { x: 1110, y: 985, s: 1.2 },
  /** ELE sentado (alternativa) */
  eleSentado: { x: 800, y: 985, s: 1.2 },
  /** almofadas em repouso (centro) */
  almofadaE: [712, 720] as Pt,
  almofadaD: [1208, 720] as Pt,
  /** TV: centro da tela e cantos (tela em 3/4 virada pro sofá) */
  tv: { x: 1712, y: 560, tela: [[1590, 452], [1838, 470], [1838, 668], [1590, 684]] as Pt[] },
  /** luminária de arco: centro da cúpula */
  luminaria: [610, 330] as Pt,
};

const PAREDE = "#ffd9bf", PAREDE_L = "#f6bf9c", SOFA = "#5fa05a", SOFA_S = "#3d7a3e", SOFA_B = "#9fd68a";
const MAD = "#c98a52", MAD_S = "#8a5228";

/* ================================================================== FUNDO */
export const SalaEstarFundo: React.FC<{ a: number; tv?: number; luz?: number }> = ({ a, tv = 1, luz = 1 }) => {
  const id = useUid("se");
  const R = ESTAR.rodape;
  return (
    <g>
      <defs>
        <pattern id={id} width={120} height={120} patternUnits="userSpaceOnUse">
          <rect width={120} height={120} fill={PAREDE} />
          <path d="M0 60 Q30 20 60 60 Q90 100 120 60" stroke={PAREDE_L} strokeWidth={3} fill="none" />
          <path d="M0 0 Q30 -40 60 0 Q90 40 120 0 M0 120 Q30 80 60 120 Q90 160 120 120" stroke={PAREDE_L} strokeWidth={3} fill="none" />
          <circle cx={30} cy={36} r={4} fill={PAREDE_L} /><circle cx={90} cy={86} r={4} fill={PAREDE_L} />
        </pattern>
      </defs>
      <rect x={X0} y={Y0} width={X1 - X0} height={R - Y0} fill={`url(#${id})`} />
      {/* piso + rodapé */}
      <rect x={X0} y={R} width={X1 - X0} height={Y1 - R} fill="#c98a52" />
      <PisoTabuas y0={R} vp={[960, 300]} cor="#d39a5e" cor2="#c88d52" linha="#8a5228" seed={5} />
      <Massa d={`M${X0} ${R - 24} L${X1} ${R - 24} L${X1} ${R + 4} L${X0} ${R + 4} Z`} cor="#fff2e6" sombra="#ead3bf" luz={4} brilho={null} />
      {/* tapete listrado */}
      <g>
        <path d={`M120 1000 L1800 1000 L1960 1240 L-40 1240 Z`} fill="#2a7f86" stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((i) => {
          const y0 = 1020 + i * 44, y1 = y0 + 18, k0 = (y0 - 1000) / 240, k1 = (y1 - 1000) / 240;
          return <path key={i} d={`M${120 - 160 * k0} ${y0} L${1800 + 160 * k0} ${y0} L${1800 + 160 * k1} ${y1} L${120 - 160 * k1} ${y1} Z`} fill={i % 2 ? "#fff2e6" : "#f2b134"} />;
        })}
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${150 + i * 56} 1000 l-6 -14`} stroke="#fff2e6" strokeWidth={4} strokeLinecap="round" />)}
      </g>
      <Estante a={a} />
      <Quadrinhos a={a} />
      <Rack a={a} tv={tv} />
      <Luminaria a={a} luz={luz} />
      <Penumbra cx={960} cy={560} r={1300} cor="#1a1030" op={0.5} />
      {/* luz azul da TV derramando na parede/chão (emissivo, pisca) */}
      {tv > 0 && <LuzTV a={a} tv={tv} />}
    </g>
  );
};

/** intensidade tremulante da TV (0.6…1) */
export const tvBrilho = (a: number) => 0.78 + 0.12 * Math.sin(a * 7.3) + 0.1 * Math.sin(a * 17.1 + 1) * (h01(Math.floor(a * 6), 2) > 0.7 ? 1 : 0.3);

const LuzTV: React.FC<{ a: number; tv: number }> = ({ a, tv }) => {
  const k = tvBrilho(a) * tv;
  return (
    <g>
      <path d="M1590 452 L1100 200 L1060 820 L1590 684 Z" fill="#7fc8ff" opacity={0.1 * k} />
      <ellipse cx={1500} cy={900} rx={520} ry={90} fill="#7fc8ff" opacity={0.12 * k} />
      <Halo x={1714} y={560} r={210} cor="#6ab8ff" op={0.45 * k} />
    </g>
  );
};

/** estante alta à esquerda (livros, globo, cacto, porta-retrato, troféu de boliche) */
const Estante: React.FC<{ a: number }> = ({ a }) => {
  const x0 = -200, x1 = 330, top = 60, R = ESTAR.rodape;
  const prat = [230, 420, 610];
  const gid = useUid("gl");
  const cores = ["#e8433a", "#f2b134", "#2a7f86", "#9b6bd0", "#ff8a5a", "#5fa05a", "#fff2e6", "#3a5fb0"];
  return (
    <g>
      <Massa d={`M${x0} ${top} L${x1} ${top} L${x1} ${R + 4} L${x0} ${R + 4} Z`} cor={MAD} sombra={MAD_S} luz={10} brilho={null}>
        <rect x={x0 + 22} y={top + 22} width={x1 - x0 - 44} height={R - top - 40} fill="#7a4520" />
      </Massa>
      <rect x={x0 + 22} y={top + 22} width={x1 - x0 - 44} height={R - top - 40} fill="none" stroke={C.linha} strokeWidth={3.5} />
      {prat.map((y) => <Massa key={y} d={`M${x0 + 22} ${y} L${x1 - 22} ${y} L${x1 - 22} ${y + 16} L${x0 + 22} ${y + 16} Z`} cor={MAD} sombra={MAD_S} luz={3} brilho={null} sw={4} />)}
      {/* livros prateleira 1 e 3 */}
      {[[top + 22, 230, 0], [420 + 16, 610, 1]].map(([y0, y1, s], k) => {
        let x = x0 + 34;
        return (
          <g key={k}>
            {Array.from({ length: 9 }, (_, i) => {
              const w = 22 + h01(i, 7 + s) * 18, h = (y1 - y0) * (0.62 + h01(i, 3 + s) * 0.3);
              const tomb = s === 1 && i === 6;
              const bx = x; x += w + 3;
              if (bx + w > x1 - 34) return null;
              return (
                <g key={i} transform={tomb ? `rotate(-18 ${bx} ${y1})` : undefined}>
                  <rect x={bx} y={y1 - h} width={w} height={h} rx={3} fill={cores[(i + s * 3) % cores.length]} stroke={C.linha} strokeWidth={3} />
                  <path d={`M${bx + 4} ${y1 - h + 14} l${w - 8} 0 M${bx + 4} ${y1 - 16} l${w - 8} 0`} stroke="#fff" strokeWidth={2.5} opacity={0.6} />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* globo terrestre girando */}
      <g transform="translate(-90 410)">
        <path d="M0 0 L0 -20 M-26 0 L26 0" stroke={C.linha} strokeWidth={6} strokeLinecap="round" />
        <path d="M-50 -70 A50 50 0 0 0 30 -20" stroke={MAD_S} strokeWidth={6} fill="none" />
        <circle cx={-10} cy={-70} r={44} fill="#7fc8ff" stroke={C.linha} strokeWidth={4} />
        <clipPath id={gid}><circle cx={-10} cy={-70} r={42} /></clipPath>
        <g clipPath={`url(#${gid})`}>
          {[0, 1].map((k) => { const ox = ((a * 14 + k * 90) % 180) - 90; return <path key={k} d={`M${ox - 30} -90 q20 -14 34 4 q-6 18 10 30 q-24 10 -40 -10 Z M${ox + 20} -50 q14 -4 18 12 q-10 10 -20 0 Z`} fill="#5fa05a" stroke={C.linha} strokeWidth={2.5} />; })}
        </g>
        <ellipse cx={-26} cy={-88} rx={10} ry={6} fill="#fff" opacity={0.6} />
      </g>
      {/* cacto */}
      <g transform="translate(60 420)">
        <Massa d="M-14 -40 C-14 -96 14 -96 14 -40 Z" cor="#5fa05a" sombra={SOFA_S} luz={4} brilho={null} sw={4} />
        <Massa d="M10 -60 C26 -60 30 -76 28 -86 C20 -88 18 -76 12 -74 Z" cor="#5fa05a" sombra={SOFA_S} luz={2} brilho={null} sw={3.5} />
        <circle cx={0} cy={-96} r={7} fill="#ff7ab0" stroke={C.linha} strokeWidth={2.5} />
        <Massa d="M-24 0 L24 0 L20 -40 L-20 -40 Z" cor="#ff8a5a" sombra="#d0603a" luz={3} brilho={null} sw={4} />
      </g>
      {/* porta-retrato e troféu */}
      <g transform="translate(190 420)">
        <Massa d="M-40 0 L40 0 L40 -90 L-40 -90 Z" cor="#fff2e6" sombra="#ead3bf" luz={4} brilho={null} sw={4} />
        <rect x={-28} y={-78} width={56} height={66} fill="#ffc9a0" stroke={C.linha} strokeWidth={2.5} />
        <circle cx={-8} cy={-50} r={10} fill={C.pele} stroke={C.linha} strokeWidth={2} /><circle cx={10} cy={-48} r={9} fill={C.pele} stroke={C.linha} strokeWidth={2} />
        <path d="M-24 -14 q16 -20 48 0" fill="#1f6f78" />
      </g>
      <g transform="translate(-60 230)">
        <Massa d="M-30 0 L30 0 L24 -18 L-24 -18 Z" cor="#3a3640" sombra="#24212a" luz={3} brilho={null} sw={4} />
        <Massa d="M-8 -18 L8 -18 L6 -40 L-6 -40 Z" cor={C.amarelo} sombra={C.amareloS} luz={2} brilho={null} sw={3} />
        <Massa d="M-30 -40 L30 -40 C30 -80 -30 -80 -30 -40 Z" cor={C.amarelo} sombra={C.amareloS} luz={5} brilho={[-12, -60, 6, 10, -20]} corBrilho="#fff" opBrilho={0.7} sw={4} />
        <circle cx={0} cy={-58} r={9} fill="#3a3640" />
      </g>
      {/* controle de videogame + caixas na prateleira de baixo */}
      <g transform="translate(40 800)">
        {[0, 1].map((i) => <Massa key={i} d={`M${-120 + i * 130} 0 L${0 + i * 130} 0 L${0 + i * 130} -150 L${-120 + i * 130} -150 Z`} cor={i ? "#9b6bd0" : "#2a7f86"} sombra={i ? "#6a3fa0" : "#1a5a60"} luz={6} brilho={null} sw={4} />)}
        <text x={-60} y={-66} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#fff">JOGOS</text>
        <text x={70} y={-66} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#fff">FOTOS</text>
      </g>
    </g>
  );
};

/** três quadrinhos acima do sofá (gato, palmeira, sol), cada um balança um tiquinho */
const Quadrinhos: React.FC<{ a: number }> = ({ a }) => {
  const q = [[700, 200, 170, 210, "#2a7f86"], [900, 160, 160, 160, "#f2b134"], [1090, 200, 150, 200, "#ff8a5a"]] as const;
  return (
    <g>
      {q.map(([x, y, w, h, c], i) => (
        <g key={i} transform={`rotate(${(i - 1) * 1.6 + 0.4 * Math.sin(a * 0.6 + i)} ${x + w / 2} ${y})`}>
          <Massa d={`M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`} cor="#fff2e6" sombra="#ead3bf" luz={6} brilho={null} />
          <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} fill={c} stroke={C.linha} strokeWidth={3} />
          {i === 0 && (
            <g transform={`translate(${x + w / 2} ${y + h - 30})`}>
              <path d="M-36 0 C-40 -50 -24 -76 0 -76 C24 -76 40 -50 36 0 Z" fill="#fff2e6" stroke={C.linha} strokeWidth={3} />
              <path d="M-26 -66 L-22 -92 L-8 -74 M26 -66 L22 -92 L8 -74" fill="#fff2e6" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
              <circle cx={-11} cy={-50} r={4} fill={C.linha} /><circle cx={11} cy={-50} r={4} fill={C.linha} />
              <path d="M-5 -40 q5 4 10 0" stroke={C.linha} strokeWidth={2.5} fill="none" />
            </g>
          )}
          {i === 1 && (
            <g>
              <circle cx={x + w / 2} cy={y + h / 2} r={34} fill="#fff6c8" stroke={C.linha} strokeWidth={3} />
              {Array.from({ length: 8 }, (_, k) => { const g = (k / 8) * Math.PI * 2 + a * 0.2; return <path key={k} d={`M${x + w / 2 + Math.cos(g) * 42} ${y + h / 2 + Math.sin(g) * 42} l${Math.cos(g) * 12} ${Math.sin(g) * 12}`} stroke="#fff6c8" strokeWidth={5} strokeLinecap="round" />; })}
            </g>
          )}
          {i === 2 && (
            <g transform={`translate(${x + w / 2} ${y + h - 26})`}>
              <path d="M-4 0 Q0 -60 6 -100" stroke="#8a5228" strokeWidth={9} fill="none" strokeLinecap="round" />
              {[-60, -20, 20, 60, 110].map((g, k) => <path key={k} d={`M6 -100 q${Math.cos((g * Math.PI) / 180) * 30} ${-20} ${Math.cos((g * Math.PI) / 180) * 50} ${10 + Math.abs(g) * 0.2}`} stroke="#3d7a3e" strokeWidth={8} fill="none" strokeLinecap="round" />)}
            </g>
          )}
        </g>
      ))}
    </g>
  );
};

/** rack baixo com TV em 3/4 (tela emissiva azul tremulando com uma partida de futebol), caixinha de som e planta pendente */
const Rack: React.FC<{ a: number; tv: number }> = ({ a, tv }) => {
  const [p0, p1, p2, p3] = ESTAR.tv.tela;
  const tela = `M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} L${p3[0]} ${p3[1]} Z`;
  const id = useUid("tv");
  const k = tvBrilho(a) * tv;
  const bola = (a * 0.35) % 1;
  return (
    <g>
      {/* rack */}
      <Massa d="M1500 900 L1500 760 L2120 760 L2120 900 Z" cor="#3a3640" sombra="#24212a" luz={8} brilho={null}>
        {[0, 1, 2].map((i) => <rect key={i} x={1520 + i * 200} y={780} width={180} height={100} rx={8} fill="#4a4652" />)}
      </Massa>
      {[0, 1, 2].map((i) => <rect key={i} x={1520 + i * 200} y={780} width={180} height={100} rx={8} fill="none" stroke={C.linha} strokeWidth={3} />)}
      {[1530, 2100].map((lx) => <path key={lx} d={`M${lx} 900 L${lx + (lx < 1800 ? -6 : 6)} 930`} stroke={C.linha} strokeWidth={10} strokeLinecap="round" />)}
      {/* pé da TV */}
      <Massa d="M1680 760 L1760 760 L1750 730 L1690 730 Z" cor="#24212a" sombra="#15131a" luz={3} brilho={null} sw={4} />
      <Massa d="M1708 732 L1732 732 L1732 690 L1708 690 Z" cor="#24212a" sombra="#15131a" luz={2} brilho={null} sw={4} />
      {/* moldura (espessura à esquerda = 3/4) */}
      <Massa d={`M${p0[0] - 22} ${p0[1] - 18} L${p1[0] + 14} ${p1[1] - 16} L${p2[0] + 14} ${p2[1] + 16} L${p3[0] - 22} ${p3[1] + 18} Z`} cor="#2b2833" sombra="#17151c" luz={6} brilho={null} />
      <path d={`M${p0[0] - 22} ${p0[1] - 18} L${p0[0] - 36} ${p0[1] - 8} L${p3[0] - 36} ${p3[1] + 8} L${p3[0] - 22} ${p3[1] + 18} Z`} fill="#17151c" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      {/* tela */}
      <clipPath id={id}><path d={tela} /></clipPath>
      {tv > 0 && <g filter="url(#glowP)" opacity={0.7 * k}><path d={tela} fill="#7fd0ff" /></g>}
      <g clipPath={`url(#${id})`}>
        <rect x={1580} y={440} width={270} height={260} fill={tv > 0 ? mistura("#1f4fa0", "#3aa0ff", k - 0.5) : "#1a1a24"} />
        {tv > 0 && (
          <g opacity={0.9}>
            <path d="M1580 560 L1850 540 L1850 700 L1580 700 Z" fill={mistura("#2f8a4a", "#5fd07a", k - 0.5)} />
            <path d="M1715 548 L1715 700 M1580 610 L1850 596" stroke="#e8fff0" strokeWidth={3} opacity={0.7} />
            <ellipse cx={1715} cy={620} rx={34} ry={14} fill="none" stroke="#e8fff0" strokeWidth={3} opacity={0.7} />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={1620 + i * 60 + 10 * Math.sin(a * 2 + i)} cy={600 + (i % 2) * 30} r={7} fill={i % 2 ? "#ff5a5a" : "#ffe24a"} stroke={C.linha} strokeWidth={2} />)}
            <circle cx={1610 + bola * 220} cy={630 - 40 * Math.sin(bola * Math.PI)} r={6} fill="#fff" stroke={C.linha} strokeWidth={2} />
            <rect x={1600} y={466} width={90} height={22} rx={4} fill="#14203a" opacity={0.8} />
            <text x={1645} y={483} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={14} fill="#fff">2 x 1</text>
            {/* linhas de varredura tremendo */}
            {[0, 1, 2].map((i) => <rect key={i} x={1580} y={450 + ((a * 120 + i * 90) % 240)} width={270} height={4} fill="#fff" opacity={0.12} />)}
          </g>
        )}
        <path d="M1596 470 L1660 466 L1600 560 Z" fill="#fff" opacity={0.16} />
      </g>
      <path d={tela} fill="none" stroke={C.linha} strokeWidth={4} />
      <circle cx={p2[0] - 12} cy={p2[1] + 8} r={3.5} fill={tv > 0 ? "#7fff9a" : "#ff5a5a"} />
      {/* caixinha de som e planta pendente na ponta do rack */}
      <g transform="translate(1900 760)">
        <Massa d="M-40 0 L40 0 L40 -120 L-40 -120 Z" cor="#c98a52" sombra="#8a5228" luz={5} brilho={null} sw={4} />
        <circle cx={0} cy={-80} r={20 + (tv > 0 ? 1.5 * Math.abs(Math.sin(a * 8)) : 0)} fill="#3a3640" stroke={C.linha} strokeWidth={3} />
        <circle cx={0} cy={-30} r={12} fill="#3a3640" stroke={C.linha} strokeWidth={3} />
      </g>
      <g transform="translate(2040 760)">
        {[-30, -10, 12, 30].map((dx, i) => {
          const L = 90 + i * 25, sw = 4 * Math.sin(a * 1.2 + i);
          return <path key={i} d={`M${dx * 0.5} -60 Q${dx + sw} ${-60 + L * 0.5} ${dx * 1.4 + sw} ${-60 + L}`} stroke="#3d7a3e" strokeWidth={7} fill="none" strokeLinecap="round" />;
        })}
        {[-30, -10, 12, 30].map((dx, i) => <ellipse key={"f" + i} cx={dx * 1.4 + 4 * Math.sin(a * 1.2 + i)} cy={-60 + 90 + i * 25} rx={11} ry={7} fill="#5fa05a" stroke={C.linha} strokeWidth={2.5} />)}
        <Massa d="M-36 0 L36 0 L42 -70 L-42 -70 Z" cor="#fff2e6" sombra="#ead3bf" luz={5} brilho={null} sw={4}>
          <path d="M-44 -40 L44 -40" stroke="#2a7f86" strokeWidth={8} />
        </Massa>
      </g>
    </g>
  );
};

/** luminária de chão de arco: base de mármore, haste curva, cúpula com bulbo emissivo */
const Luminaria: React.FC<{ a: number; luz: number }> = ({ a, luz }) => {
  const [cx, cy] = ESTAR.luminaria;
  const tre = 1 + 0.025 * Math.sin(a * 9);
  return (
    <g>
      <path d={`M${cx - 60} ${cy + 40} L${cx - 220} 990 L${cx + 230} 990 L${cx + 60} ${cy + 40} Z`} fill="#ffe2a0" opacity={0.08 * luz} />
      <Halo x={cx} y={cy + 30} r={200 * tre} cor="#ffcf6a" op={0.5 * luz} />
      <path d={`M440 975 L440 300 C440 160 ${cx - 40} 140 ${cx} ${cy - 50}`} stroke={C.linha} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M440 975 L440 300 C440 160 ${cx - 40} 140 ${cx} ${cy - 50}`} stroke="#d9a040" strokeWidth={6} fill="none" strokeLinecap="round" />
      <Massa d="M380 985 L500 985 L490 955 L390 955 Z" cor="#fff2e6" sombra="#d9c6b4" luz={4} brilho={null} />
      <Massa d={`M${cx - 70} ${cy + 30} C${cx - 64} ${cy - 30} ${cx - 30} ${cy - 54} ${cx} ${cy - 54} C${cx + 30} ${cy - 54} ${cx + 64} ${cy - 30} ${cx + 70} ${cy + 30} Z`} cor="#2a7f86" sombra="#1a5a60" luz={8} brilho={[cx - 30, cy - 26, 14, 7, -30]} />
      <ellipse cx={cx} cy={cy + 30} rx={70} ry={11} fill="#ffe7a8" stroke={C.linha} strokeWidth={4} />
      <g filter="url(#glowP)" opacity={luz}><ellipse cx={cx} cy={cy + 38} rx={30} ry={16} fill="#fff7c8" /></g>
      <ellipse cx={cx} cy={cy + 38} rx={18} ry={11} fill={luz > 0.2 ? "#fffbe6" : "#e8dcc0"} stroke={C.linha} strokeWidth={3} />
    </g>
  );
};

/* ================================================================== SOFÁ */
/** almofada quadrada fofinha com botão no meio (centro na origem local) */
export const Almofada: React.FC<{ x: number; y: number; rot?: number; cor?: "mostarda" | "rosa"; amassa?: number }> = ({ x, y, rot = 0, cor = "mostarda", amassa = 0 }) => {
  const [c, cs, cb] = cor === "mostarda" ? ["#f2b134", "#c98512", "#ffe08a"] : ["#ff9aa8", "#e0687c", "#ffd0d8"];
  const sx = 1 + amassa * 0.18, sy = 1 - amassa * 0.22;
  const d = "M-56 -50 Q0 -40 56 -50 Q48 0 56 50 Q0 40 -56 50 Q-48 0 -56 -50 Z";
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${Math.round(sx * 100) / 100} ${Math.round(sy * 100) / 100})`}>
      <Massa d={d} cor={c} sombra={cs} luz={10} brilho={[-24, -26, 16, 8, -30]} corBrilho={cb} opBrilho={0.8}>
        {cor === "rosa" && [-30, 0, 30].map((k) => <path key={k} d={`M${k - 20} -60 L${k + 20} 60`} stroke="#fff" strokeWidth={8} opacity={0.5} />)}
      </Massa>
      <path d="M-20 0 Q0 -6 20 0 M0 -20 Q-6 0 0 20" stroke={cs} strokeWidth={3} fill="none" />
      <circle r={6} fill={cs} stroke={C.linha} strokeWidth={2.5} />
      {[[-56, -50], [56, -50], [56, 50], [-56, 50]].map(([px, py], i) => <path key={i} d={`M${px} ${py} l${px > 0 ? 8 : -8} ${py > 0 ? 8 : -8}`} stroke={C.linha} strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

/** Sofá de veludo verde de 2 lugares com braços rolados e pés palito. `afunda` 0…1 amassa o assento em `onde`. */
export const Sofa: React.FC<{ a: number; afunda?: number; onde?: number; almofadas?: { dx?: number; dy?: number; rot?: number }[]; soltas?: boolean }> = ({
  a, afunda = 0, onde = ESTAR.queda.x, almofadas = [], soltas = true,
}) => {
  const S = ESTAR.sofa;
  const dip = (x: number) => afunda * 46 * Math.exp(-Math.pow((x - onde) / 230, 2));
  const inch = (x: number) => afunda * 10 * Math.exp(-Math.pow((x - onde) / 160, 2));
  const enc = afunda * 8; // encosto inclina pra trás um tiquinho
  // encosto (2 gomos)
  const encosto = (x0: number, x1: number) => {
    const m = (x0 + x1) / 2;
    return curvaPor([[x0 + 10, S.assento - 20], [x0, S.encosto + 80 - enc], [x0 + 20, S.encosto + 8 - enc], [m, S.encosto - 6 - enc - dip(m) * 0.15], [x1 - 20, S.encosto + 8 - enc], [x1, S.encosto + 80 - enc], [x1 - 10, S.assento - 20]], true);
  };
  // assento (almofada de baixo) com afundamento e frente estufando
  const assento = (x0: number, x1: number) => {
    const n = 8, topo: Pt[] = [], frente: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      const borda = i === 0 || i === n ? 8 : 0;
      topo.push([x, S.assento - 8 + dip(x) + borda]);
      frente.push([x, 880 + inch(x) * 0.5 - borda]);
    }
    return curvaPor([...topo, [x1 + 4, 846], ...frente.reverse(), [x0 - 4, 846]], true, 0.8);
  };
  const braco = (l: number) => {
    const xo = l < 0 ? S.x0 : S.x1, xi = l < 0 ? S.int0 : S.int1, ab = afunda * 4 * l;
    const d = curvaPor([[xi, 940], [xi, 720], [xi + (xo - xi) * 0.15 + ab, 668], [(xo + xi) / 2 + ab, 650], [xo - (xo - xi) * 0.05 + ab, 676], [xo + ab, 730], [xo + ab * 0.5, 940]], true);
    return <Massa key={l} d={d} cor={SOFA} sombra={SOFA_S} luz={14} brilho={[(xo + xi) / 2 - 20 * l, 676, 36, 12, -10]} corBrilho={SOFA_B} opBrilho={0.6}>
      <path d={`M${(xo + xi) / 2 + ab} 660 C${(xo + xi) / 2 + 30 * l + ab} 700 ${(xo + xi) / 2 + 26 * l} 760 ${(xo + xi) / 2 + 30 * l} 920`} stroke={SOFA_S} strokeWidth={6} fill="none" opacity={0.7} />
    </Massa>;
  };
  const a0 = almofadas[0] ?? {}, a1 = almofadas[1] ?? {};
  return (
    <g>
      <ellipse cx={S.x} cy={S.chao + 6} rx={480} ry={26} fill="#3a1a0a" opacity={0.28} />
      {/* pés palito */}
      {[S.x0 + 40, S.x1 - 40, S.x0 + 200, S.x1 - 200].map((lx, i) => <path key={i} d={`M${lx} 935 L${lx + (lx < S.x ? -8 : 8)} ${S.chao}`} stroke={C.linha} strokeWidth={14} strokeLinecap="round" />)}
      {[S.x0 + 40, S.x1 - 40, S.x0 + 200, S.x1 - 200].map((lx, i) => <path key={"p" + i} d={`M${lx} 935 L${lx + (lx < S.x ? -8 : 8)} ${S.chao - 2}`} stroke={MAD} strokeWidth={6} strokeLinecap="round" />)}
      {/* encosto */}
      <Massa d={encosto(S.int0 - 10, S.x + 4)} cor={SOFA} sombra={SOFA_S} luz={16} brilho={[S.int0 + 120, S.encosto + 50, 60, 16, -8]} corBrilho={SOFA_B} opBrilho={0.55}>
        {[0, 1, 2].map((k) => <circle key={k} cx={S.int0 + 90 + k * 110} cy={S.encosto + 110 - enc} r={5} fill={SOFA_S} />)}
      </Massa>
      <Massa d={encosto(S.x - 4, S.int1 + 10)} cor={SOFA} sombra={SOFA_S} luz={16} brilho={[S.x + 110, S.encosto + 50, 60, 16, -8]} corBrilho={SOFA_B} opBrilho={0.55}>
        {[0, 1, 2].map((k) => <circle key={k} cx={S.x + 90 + k * 110} cy={S.encosto + 110 - enc} r={5} fill={SOFA_S} />)}
      </Massa>
      {/* fundo do vão entre encosto e assento (não deixa ver a parede quando o assento afunda) */}
      <path d={`M${S.int0 - 6} ${S.assento - 40} L${S.int1 + 6} ${S.assento - 40} L${S.int1 + 6} 880 L${S.int0 - 6} 880 Z`} fill="#2c5a2e" />
      {/* base/saia */}
      <Massa d={`M${S.int0 - 6} 870 L${S.int1 + 6} 870 L${S.int1 + 6} 940 Q${S.x} 948 ${S.int0 - 6} 940 Z`} cor={SOFA_S} sombra="#2c5a2e" luz={6} brilho={null} />
      {/* assentos */}
      <Massa d={assento(S.int0, S.x)} cor={SOFA} sombra={SOFA_S} luz={12} brilho={[S.int0 + 150, S.assento + 6 + dip(S.int0 + 150), 90, 8, 0]} corBrilho={SOFA_B} opBrilho={0.6} />
      <Massa d={assento(S.x, S.int1)} cor={SOFA} sombra={SOFA_S} luz={12} brilho={[S.x + 150, S.assento + 6 + dip(S.x + 150), 90, 8, 0]} corBrilho={SOFA_B} opBrilho={0.6} />
      {/* rugas de amassado */}
      {afunda > 0.05 && [-1, 0, 1].map((k) => <Risco key={k} d={`M${onde + k * 70 - 20} ${S.assento + dip(onde + k * 70) + 4} q20 ${8 * afunda} 40 0`} sw={3} cor={SOFA_S} op={afunda} />)}
      {braco(-1)}
      {braco(1)}
      {soltas && <Almofada x={ESTAR.almofadaE[0] + (a0.dx ?? 0)} y={ESTAR.almofadaE[1] + (a0.dy ?? 0) + dip(ESTAR.almofadaE[0]) * 0.5} rot={-8 + (a0.rot ?? 0) + Math.sin(a * 1.1) * 0.5} cor="mostarda" amassa={0} />}
      {soltas && <Almofada x={ESTAR.almofadaD[0] + (a1.dx ?? 0)} y={ESTAR.almofadaD[1] + (a1.dy ?? 0) + dip(ESTAR.almofadaD[0]) * 0.5} rot={9 + (a1.rot ?? 0)} cor="rosa" amassa={0} />}
    </g>
  );
};

/* ================================================================== FRENTE */
/** mesinha de centro perto da câmera (canto inferior esquerdo): tampo redondo, pipoca, controle remoto, revista */
export const EstarFrente: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <g transform="translate(230 1112)">
      <path d="M-120 0 L-140 140 M120 0 L140 140 M0 10 L0 150" stroke={C.linha} strokeWidth={20} strokeLinecap="round" />
      <path d="M-120 0 L-140 140 M120 0 L140 140 M0 10 L0 150" stroke={MAD} strokeWidth={10} strokeLinecap="round" />
      <Massa d="M-330 -20 A330 70 0 1 1 330 -20 L330 8 A330 70 0 1 1 -330 8 Z" cor={MAD} sombra={MAD_S} luz={10} brilho={[-120, -50, 120, 12, -4]} corBrilho="#f0b880" opBrilho={0.7} />
      <ellipse cx={0} cy={-20} rx={330} ry={70} fill="none" stroke={C.linha} strokeWidth={5} />
      {/* revista */}
      <g transform="rotate(-8 90 -40)">
        <path d="M30 -60 L170 -70 L186 -20 L44 -10 Z" fill="#fff2e6" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
        <path d="M54 -52 L150 -60 L160 -32 L62 -24 Z" fill="#ff8a5a" />
        <text x={110} y={-44} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={20} fill="#fff" transform="rotate(-4 110 -44)">FIT</text>
      </g>
      {/* tigela de pipoca */}
      <g transform="translate(-130 -40)">
        {Array.from({ length: 12 }, (_, i) => {
          const px = -60 + (i % 6) * 24 + (Math.floor(i / 6) ? 12 : 0), py = -40 - Math.floor(i / 6) * 22 - 6 * Math.sin(i * 1.7);
          const pula = i === 3 ? Math.max(0, Math.sin(a * 3)) * 18 : 0;
          return <circle key={i} cx={px} cy={py - pula} r={16} fill="#fffbe6" stroke={C.linha} strokeWidth={3.5} />;
        })}
        <Massa d="M-90 -36 L90 -36 C84 30 -84 30 -90 -36 Z" cor="#e8433a" sombra="#b42a24" luz={8} brilho={null}>
          {[-60, -20, 20, 60].map((k) => <path key={k} d={`M${k} -40 L${k * 0.9} 20`} stroke="#fff" strokeWidth={14} />)}
        </Massa>
      </g>
    </g>
  </g>
);
