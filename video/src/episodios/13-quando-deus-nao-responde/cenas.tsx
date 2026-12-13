// Cenários do ep. 13 ("4 vezes que Deus NÃO respondeu"), no traço "Tinta e Papel".
// Pré-renderizados em PNG pela composição "Fundos13" (node tools/fundos.mjs Fundos13 ep13).
// tumulo (Jo 11:38, Betânia à tarde) · tumuloNoite (o sábado) · jardim (Mt 28:1, domingo ao amanhecer) · torre (Hc 2:1)
// A pedra redonda do túmulo NÃO está no fundo: é desenhada ao vivo (PedraRedonda), centrada em PEDRA_X, PEDRA_Y.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../estilo/tintaPapel";
import { Arvore, Flores, Grama, Hach, Nuvem, Raios, Terreno, rng } from "../../estilo/pecas";
import { Ag, Brilho, Tin } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;
const Papel: React.FC<{ cor?: string }> = ({ cor = COR.papel }) => <rect x={-100} y={-100} width={2120} height={1280} fill={cor} />;

/** boca do túmulo (para a pedra viva cobrir): centro e raio */
export const PEDRA_X = 1250, PEDRA_Y = 760, BOCA_R = 150, CHAO_Y = 935;

const Estrelinhas: React.FC<{ n: number; seed: number; y1?: number }> = ({ n, seed, y1 = 520 }) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = r() * 1920, y = Math.pow(r(), 1.3) * y1, s = 3 + r() * 5;
        return <path key={i} d={`M${x - s} ${y} L${x + s} ${y} M${x} ${y - s} L${x} ${y + s}`} stroke="#f3ead2" strokeWidth={2.2} strokeLinecap="round" opacity={0.85} />;
      })}
    </g>
  );
};

/** encosta de pedra com a boca do túmulo; `fase` muda o céu: tarde, noite, aurora */
const Tumba: React.FC<{ fase: "tarde" | "noite" | "aurora" }> = ({ fase }) => {
  const noite = fase === "noite", aurora = fase === "aurora";
  const pedra = noite ? "#6d6676" : aurora ? "#b6a487" : "#a8957a";
  const chao = noite ? "#5f6a5a" : aurora ? "#a9b47e" : "#b9ac7c";
  const boca = `M${PEDRA_X - BOCA_R} ${CHAO_Y} L${PEDRA_X - BOCA_R} ${PEDRA_Y} A${BOCA_R} ${BOCA_R} 0 0 1 ${PEDRA_X + BOCA_R} ${PEDRA_Y} L${PEDRA_X + BOCA_R} ${CHAO_Y} Z`;
  return (
    <g>
      <Papel cor={noite ? "#d9d4cc" : COR.papel} />
      {fase === "tarde" && (
        <>
          <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill="#d9a46a" opacity={0.5} /></Ag>
          <Ag ceu><rect x={-40} y={-40} width={2000} height={260} fill="#8a7aa0" opacity={0.35} /></Ag>
          <Brilho cx={420} cy={360} rx={420} ry={260} cor="#ffe2a8" op={0.85} />
        </>
      )}
      {noite && (
        <>
          <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#2e3550" opacity={0.85} /></Ag>
          <Brilho cx={380} cy={220} rx={240} ry={200} cor="#e8e6d6" op={0.4} />
        </>
      )}
      {aurora && (
        <>
          <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill="#f0b77a" opacity={0.45} /></Ag>
          <Ag ceu><rect x={-40} y={-40} width={2000} height={220} fill="#9fb2c8" opacity={0.45} /></Ag>
          <Brilho cx={560} cy={600} rx={700} ry={420} cor="#ffe7b0" op={1} />
        </>
      )}
      <Tin>
        {noite && <Estrelinhas n={70} seed={131} />}
        {noite && <path d="M380 150 A70 70 0 1 0 420 290 A56 56 0 1 1 380 150 Z" fill="#efe6c8" stroke={T} strokeWidth={4} />}
        {aurora && <Raios cx={560} cy={640} de={185} ate={355} n={46} r0={180} r1={1000} op={0.35} achata={0.9} seed={13} />}
        {aurora && <circle cx={560} cy={660} r={90} fill="#f8cf6a" stroke={T} strokeWidth={4} />}
        {fase === "tarde" && <circle cx={420} cy={380} r={70} fill="#f3c05a" stroke={T} strokeWidth={4} />}
        {!noite && <Nuvem id={`tbN${fase}`} x0={60} x1={560} yb={200} alt={80} seed={1301} fill={aurora ? "#f6d9b0" : "#ecd0a8"} />}
        {/* morros ao fundo */}
        <Terreno id={`tbM${fase}`} d="M-40 720 C200 640 420 650 640 700 C760 720 860 700 960 690 L960 1120 L-40 1120 Z" cor={noite ? "#4e5866" : "#9aa58a"} hach={[-40, 640, 960, 1120]} op={0.9} />
        {/* encosta de pedra */}
        <Terreno id={`tbP${fase}`} d={`M760 ${CHAO_Y} C780 640 880 470 1060 420 C1240 370 1500 380 1700 450 C1820 490 1900 560 1960 600 L1960 ${CHAO_Y} Z`} cor={pedra} hach={[760, 380, 1960, CHAO_Y]} />
        {[[900, 610, 80], [1560, 560, 110], [1760, 700, 70], [1040, 520, 60]].map(([x, y, w], i) => (
          <path key={i} d={`M${x - w / 2} ${y} q${w / 2} -${w / 3} ${w} 0`} stroke={T} strokeWidth={3} fill="none" opacity={0.55} />
        ))}
        {/* moldura talhada e a boca escura */}
        <path d={`M${PEDRA_X - BOCA_R - 34} ${CHAO_Y} L${PEDRA_X - BOCA_R - 34} ${PEDRA_Y} A${BOCA_R + 34} ${BOCA_R + 34} 0 0 1 ${PEDRA_X + BOCA_R + 34} ${PEDRA_Y} L${PEDRA_X + BOCA_R + 34} ${CHAO_Y} Z`} fill={noite ? "#7a7484" : "#c6b597"} stroke={T} strokeWidth={6} />
        <path d={boca} fill="#1f1a1c" stroke={T} strokeWidth={6} />
        {/* canaleta onde a pedra rola */}
        <path d={`M${PEDRA_X - 260} ${CHAO_Y + 4} L${PEDRA_X + 560} ${CHAO_Y + 4}`} stroke={T} strokeWidth={8} strokeLinecap="round" />
        {/* chão */}
        <Terreno id={`tbC${fase}`} d={`M-40 ${CHAO_Y - 20} C400 ${CHAO_Y - 40} 900 ${CHAO_Y} 1960 ${CHAO_Y - 10} L1960 1120 L-40 1120 Z`} cor={chao} hach={[-40, CHAO_Y - 40, 1960, 1120]} />
        <Grama pts={[[120, 1000], [360, 1050], [620, 990], [1500, 1040], [1780, 1000], [980, 1060]]} />
        {!noite && <Arvore id={`tbA${fase}`} x={260} y={CHAO_Y - 10} s={1.15} seed={31} cor={aurora ? "#9fb07a" : "#8f9a6a"} />}
        {noite && <Arvore id={`tbA${fase}`} x={260} y={CHAO_Y - 10} s={1.15} seed={31} cor="#4f5d55" />}
        {aurora && <Flores pts={[[180, 1010], [420, 1040], [560, 1000], [1480, 1020], [1700, 1050], [1860, 1010], [880, 1040]]} />}
      </Tin>
      {noite && <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#3a4060" opacity={0.25} /></Ag>}
    </g>
  );
};

/** torre de vigia sobre a muralha (Hc 2:1): Habacuque fica na plataforma, topo em (TORRE_X, TORRE_Y) */
export const TORRE_X = 640, TORRE_Y = 430;
const Torre: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={760} fill="#7c7f98" opacity={0.55} /></Ag>
    <Ag ceu><rect x={-40} y={-40} width={2000} height={300} fill="#4f5474" opacity={0.5} /></Ag>
    <Brilho cx={1500} cy={520} rx={520} ry={260} cor="#f4dcae" op={0.55} />
    <Tin>
      <Nuvem id="trN1" x0={900} x1={1700} yb={260} alt={120} seed={1307} fill="#b9b6c4" />
      <Nuvem id="trN2" x0={-60} x1={520} yb={180} alt={90} seed={1309} fill="#aeacbc" />
      {/* vale lá embaixo com a estrada que vem de longe */}
      <Terreno id="trV" d="M-40 760 C400 700 900 720 1300 690 C1600 670 1800 700 1960 690 L1960 1120 L-40 1120 Z" cor="#a4a88a" hach={[-40, 660, 1960, 1120]} />
      <path d="M1960 760 C1700 780 1500 800 1380 840 C1250 880 1150 960 1100 1120" stroke={T} strokeWidth={5} fill="none" />
      <path d="M1960 790 C1720 810 1540 840 1440 870 C1330 910 1260 980 1230 1120" stroke={T} strokeWidth={5} fill="none" />
      {[[1500, 700], [1640, 690], [1760, 700]].map(([x, y], i) => <path key={i} d={`M${x - 26} ${y} l26 -40 l26 40 z`} fill="#c9b99a" stroke={T} strokeWidth={3} />)}
      {/* muralha */}
      <path d="M-40 640 L980 640 L980 1120 L-40 1120 Z" fill="#c9b48e" stroke={T} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-40 + i * 120} 600 L${20 + i * 120} 600 L${20 + i * 120} 640 L${-40 + i * 120} 640 Z`} fill="#c9b48e" stroke={T} strokeWidth={5} />)}
      {Array.from({ length: 5 }, (_, j) => <path key={j} d={`M-40 ${700 + j * 90} L980 ${700 + j * 90}`} stroke={T} strokeWidth={2.4} opacity={0.45} />)}
      <clipPath id="trMc"><path d="M-40 640 L980 640 L980 1120 L-40 1120 Z" /></clipPath>
      <Hach id="trMh" clip="trMc" x0={-40} y0={640} x1={980} y1={1120} ang={-40} gap={12} op={0.35} seed={17} />
      {/* torre */}
      <path d={`M${TORRE_X - 170} 1120 L${TORRE_X - 150} ${TORRE_Y + 40} L${TORRE_X + 150} ${TORRE_Y + 40} L${TORRE_X + 170} 1120 Z`} fill="#d6c29c" stroke={T} strokeWidth={6} />
      <clipPath id="trTc"><path d={`M${TORRE_X - 170} 1120 L${TORRE_X - 150} ${TORRE_Y + 40} L${TORRE_X + 150} ${TORRE_Y + 40} L${TORRE_X + 170} 1120 Z`} /></clipPath>
      <Hach id="trTh" clip="trTc" x0={TORRE_X - 170} y0={TORRE_Y} x1={TORRE_X + 170} y1={1120} ang={-60} gap={11} op={0.35} seed={19} />
      {Array.from({ length: 7 }, (_, j) => <path key={j} d={`M${TORRE_X - 160} ${TORRE_Y + 110 + j * 90} L${TORRE_X + 160} ${TORRE_Y + 110 + j * 90}`} stroke={T} strokeWidth={2.4} opacity={0.45} />)}
      <path d={`M${TORRE_X - 40} 1120 L${TORRE_X - 40} 1000 A40 40 0 0 1 ${TORRE_X + 40} 1000 L${TORRE_X + 40} 1120 Z`} fill="#3a2e28" stroke={T} strokeWidth={5} />
      <path d={`M${TORRE_X - 20} ${TORRE_Y + 200} L${TORRE_X - 20} ${TORRE_Y + 150} A20 20 0 0 1 ${TORRE_X + 20} ${TORRE_Y + 150} L${TORRE_X + 20} ${TORRE_Y + 200} Z`} fill="#3a2e28" stroke={T} strokeWidth={4} />
      {/* plataforma com ameias (Habacuque fica atrás delas, pés em TORRE_Y) */}
      <path d={`M${TORRE_X - 190} ${TORRE_Y + 44} L${TORRE_X + 190} ${TORRE_Y + 44} L${TORRE_X + 190} ${TORRE_Y + 10} L${TORRE_X - 190} ${TORRE_Y + 10} Z`} fill="#b9a47e" stroke={T} strokeWidth={6} />
    </Tin>
  </g>
);

/** ameias da frente da torre (desenhar POR CIMA de quem está na plataforma) */
export const AmeiasTorre: React.FC = () => (
  <g stroke={T} strokeWidth={6} strokeLinejoin="round">
    {[-190, -95, 0, 95].map((dx) => <path key={dx} d={`M${TORRE_X + dx} ${TORRE_Y + 12} L${TORRE_X + dx} ${TORRE_Y - 60} L${TORRE_X + dx + 60} ${TORRE_Y - 60} L${TORRE_X + dx + 60} ${TORRE_Y + 12} Z`} fill="#d6c29c" />)}
    <path d={`M${TORRE_X - 190} ${TORRE_Y + 12} L${TORRE_X + 190} ${TORRE_Y + 12}`} />
  </g>
);

export const FUNDOS13: [string, React.ReactNode][] = [
  ["tumulo", <Tumba key="a" fase="tarde" />],
  ["tumuloNoite", <Tumba key="b" fase="noite" />],
  ["jardim", <Tumba key="c" fase="aurora" />],
  ["torre", <Torre key="d" />],
];
export const NOMES13 = FUNDOS13.map(([n]) => n);

export const Fundos13: React.FC<{ nomes?: string[] }> = () => {
  const f = useCurrentFrame();
  const [, el] = FUNDOS13[Math.min(f, FUNDOS13.length - 1)];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} />
        {el}
      </svg>
    </AbsoluteFill>
  );
};
void Hach;
