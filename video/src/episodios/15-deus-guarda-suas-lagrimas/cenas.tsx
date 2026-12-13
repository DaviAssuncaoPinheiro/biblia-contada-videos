// Cenários do ep. 15 no ESTILO MASCOTE (src/estilo/v2/cenario2.tsx). Pré-renderizados em PNG:
//   node tools/fundos.mjs Fundos15 ep15
// Os fundos genéricos (ceuClaro, gloria, biblioteca, campo, ceuTarde) vêm do ep. 14 ("ep14/nome").
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { Arvore2, Caminho2, Ceu2, Cipreste2, Estrelas2, Lua2, Morro2, Nuvem2, Palmeira2, Passaros2, Pedra2, Sol2, Tenda2, Tufos } from "../../estilo/v2/cenario2";

const L = M.linha;
const Luz: React.FC<{ x: number; y: number; r: number; cor?: string; op?: number }> = ({ x, y, r, cor = "#fffbe8", op = 0.8 }) => <circle cx={x} cy={y} r={r} fill={cor} opacity={op} filter="url(#nev2)" />;
const st = { stroke: L, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** fileira de blocos de pedra (parede) */
const Blocos: React.FC<{ x0: number; y0: number; x1: number; y1: number; h?: number; w?: number; op?: number }> = ({ x0, y0, x1, y1, h = 70, w = 150, op = 0.35 }) => (
  <g stroke={L} strokeWidth={3} opacity={op} strokeLinecap="round">
    {Array.from({ length: Math.ceil((y1 - y0) / h) }, (_, j) => {
      const y = y0 + j * h;
      return (
        <g key={j}>
          <path d={`M${x0} ${y} L${x1} ${y}`} />
          {Array.from({ length: Math.ceil((x1 - x0) / w) + 1 }, (_, i) => { const x = x0 + i * w + (j % 2 ? w / 2 : 0); return x > x0 && x < x1 ? <path key={i} d={`M${x} ${y} L${x} ${Math.min(y1, y + h)}`} /> : null; })}
        </g>
      );
    })}
  </g>
);
/** coluna de pedra com capitel */
const Coluna: React.FC<{ x: number; y: number; h: number; w?: number; cor?: string }> = ({ x, y, h, w = 70, cor = "#f1e2bf" }) => (
  <g {...st}>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={cor} />
    <path d={`M${x - w / 2 - 18} ${y - h} L${x + w / 2 + 18} ${y - h} L${x + w / 2 + 8} ${y - h + 34} L${x - w / 2 - 8} ${y - h + 34} Z`} fill="#e6cf9c" />
    <path d={`M${x - w / 2 - 14} ${y} L${x + w / 2 + 14} ${y} L${x + w / 2 + 6} ${y - 26} L${x - w / 2 - 6} ${y - 26} Z`} fill="#e6cf9c" />
    <path d={`M${x - w * 0.18} ${y - h + 44} L${x - w * 0.18} ${y - 36} M${x + w * 0.18} ${y - h + 44} L${x + w * 0.18} ${y - 36}`} strokeWidth={3} opacity={0.35} />
  </g>
);
/** arbusto seco do deserto */
export const Moita: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#a9a965" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <path d="M-120 0 C-130 -60 -90 -110 -40 -100 C-20 -150 40 -150 60 -104 C110 -120 140 -60 124 0 Z" fill={cor} />
    <path d="M-60 0 L-40 -60 M0 0 L4 -84 M50 0 L70 -56 M4 -50 L-20 -76 M30 -40 L50 -70" fill="none" strokeWidth={3} opacity={0.55} />
  </g>
);

const FUNDOS: Record<string, React.ReactNode> = {
  // portão de Gate, cidade dos filisteus (1Sm 21:10): muralha alta, torres, portão de madeira aberto
  portao: (
    <>
      <Ceu2 tipo="dia" />
      <g filter="url(#t2)">
        <Sol2 x={1700} y={150} r={64} />
        <Nuvem2 x={260} y={190} s={1.3} /><Nuvem2 x={1180} y={130} s={0.9} espelha op={0.92} />
        <Morro2 longe cor="#d9cfb4" d="M-20 600 C400 540 900 560 1300 580 C1600 560 1800 570 1940 590 L1940 800 L-20 800 Z" />
        {/* muralha */}
        <path d="M-40 360 L1960 360 L1960 860 L-40 860 Z" fill="#e8d3a2" {...st} />
        <Blocos x0={-40} y0={380} x1={1960} y1={860} h={64} w={140} op={0.3} />
        {Array.from({ length: 21 }, (_, i) => <rect key={i} x={-40 + i * 100} y={322} width={60} height={42} fill="#e8d3a2" {...st} />)}
        {/* torres */}
        {[560, 1360].map((x) => (
          <g key={x}>
            <path d={`M${x - 150} 900 L${x - 150} 230 L${x + 150} 230 L${x + 150} 900 Z`} fill="#dfc38c" {...st} />
            <Blocos x0={x - 150} y0={250} x1={x + 150} y1={900} h={64} w={100} op={0.28} />
            {[-120, -40, 40, 120].map((d) => <rect key={d} x={x + d - 26} y={190} width={52} height={44} fill="#dfc38c" {...st} />)}
            <path d={`M${x - 24} 380 L${x - 24} 320 C${x - 24} 296 ${x + 24} 296 ${x + 24} 320 L${x + 24} 380 Z`} fill="#4a3528" {...st} />
            <path d={`M${x} 190 L${x} 96`} {...st} strokeWidth={5} />
            <path d={`M${x} 100 L${x + 92} 122 L${x} 146 Z`} fill="#b8432e" {...st} />
          </g>
        ))}
        {/* arco do portão */}
        <path d="M760 900 L760 560 C760 420 1160 420 1160 560 L1160 900 Z" fill="#3b2a22" {...st} strokeWidth={5} />
        <path d="M800 900 L800 570 C800 470 960 460 960 470 L960 900 Z" fill="#8a5a36" {...st} />
        <path d="M960 900 L960 470 C960 460 1120 470 1120 570 L1120 900 Z" fill="#8a5a36" {...st} />
        <path d="M800 640 L960 640 M800 780 L960 780 M960 640 L1120 640 M960 780 L1120 780" {...st} strokeWidth={6} opacity={0.6} />
        <path d="M730 560 C730 390 1190 390 1190 560" fill="none" {...st} strokeWidth={6} />
        <Morro2 id="f15po" cor="#ecd7a6" d="M-20 880 C500 860 1400 860 1940 880 L1940 1100 L-20 1100 Z">
          <Caminho2 cor="#f6e6bf" d="M720 880 L1200 880 C1320 960 1420 1040 1520 1100 L380 1100 C520 1040 620 960 720 880 Z" />
        </Morro2>
        <Palmeira2 x={180} y={930} s={1.1} /><Palmeira2 x={1770} y={940} s={1.2} espelha />
        <Pedra2 x={330} y={1010} s={0.9} /><Tufos pts={[[90, 1000, 1], [1620, 1030, 1.1], [1880, 980, 1]]} cor="#7a8a52" />
      </g>
    </>
  ),
  // caverna de noite (Davi sozinho escreve o salmo): boca da caverna aberta para o céu estrelado
  caverna: (
    <>
      <Ceu2 tipo="noite" />
      <Estrelas2 n={90} seed={11} y1={700} />
      <g filter="url(#t2)">
        <Lua2 x={1380} y={250} r={70} />
        <Morro2 longe cor="#3d4770" d="M600 720 C800 660 1100 650 1400 690 C1600 660 1800 670 1940 700 L1940 900 L600 900 Z" />
        {/* paredes de rocha em volta (a boca da caverna) */}
        <path d="M-40 -40 L1960 -40 L1960 1120 L-40 1120 Z M520 980 C460 640 560 300 840 170 C1120 50 1560 120 1740 380 C1880 600 1860 860 1780 980 Z" fill="#5d4a45" fillRule="evenodd" {...st} strokeWidth={6} />
        <path d="M120 120 C220 200 260 340 200 480 M300 700 C360 780 340 900 260 980 M1880 120 C1820 220 1860 300 1900 360 M60 760 C140 820 150 900 100 980" fill="none" stroke="#3e302d" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
        <path d="M-40 840 C400 800 900 820 1960 860 L1960 1120 L-40 1120 Z" fill="#6e5a50" {...st} />
        <Pedra2 x={1520} y={960} s={1.6} cor="#8a766a" /><Pedra2 x={300} y={1000} s={1.3} cor="#8a766a" />
        <ellipse cx={980} cy={990} rx={420} ry={70} fill="#ffcf7a" opacity={0.16} filter="url(#nev2)" />
      </g>
    </>
  ),
  // acampamento de Abraão na beira do deserto (Gn 21:14): tendas, palmeiras, manhã
  acampamento: (
    <>
      <Ceu2 tipo="aurora" />
      <g filter="url(#t2)">
        <Sol2 x={1640} y={250} r={70} />
        <Nuvem2 x={420} y={200} s={1.2} /><Nuvem2 x={1220} y={150} s={0.9} espelha />
        <Morro2 longe cor="#e6cfa6" d="M-20 640 C300 580 700 600 1000 620 C1300 590 1700 590 1940 610 L1940 820 L-20 820 Z" />
        <Morro2 cor="#ecd29a" d="M-20 760 C500 730 1400 740 1940 760 L1940 1100 L-20 1100 Z" />
        <Tenda2 x={330} y={800} s={1.7} /><Tenda2 x={720} y={760} s={1.0} cor="#f0dcb4" cor2="#7f9c6c" />
        <Palmeira2 x={120} y={820} s={1.2} /><Palmeira2 x={950} y={770} s={0.9} espelha />
        <Pedra2 x={1500} y={980} s={1} /><Tufos pts={[[1100, 900, 1], [1700, 960, 1.1], [520, 1020, 1.2]]} cor="#a39256" />
      </g>
    </>
  ),
  // deserto de Berseba (Gn 21:14-16): sol a pino, dunas, quase nada de sombra
  deserto: (
    <>
      <Ceu2 tipo="dia" id="cdes" />
      <rect x={-200} y={-200} width={2320} height={1480} fill="#ffe2a8" opacity={0.35} />
      <g filter="url(#t2)">
        <Sol2 x={1500} y={180} r={92} n={16} cor="#fde39a" />
        <Morro2 longe cor="#e7c99a" d="M-20 600 C260 540 520 560 760 590 C1000 540 1300 530 1560 580 C1740 560 1860 570 1940 585 L1940 800 L-20 800 Z" />
        <Morro2 cor="#efd29b" d="M-20 720 C300 660 700 690 1000 720 C1300 690 1700 670 1940 700 L1940 1100 L-20 1100 Z" />
        <path d="M200 860 C500 820 800 830 1100 860 M900 960 C1200 930 1500 935 1800 960 M-20 1000 C200 980 400 985 600 1010" stroke="#c9a46a" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.55} />
        <Pedra2 x={1680} y={900} s={1.1} cor="#d6bf98" /><Pedra2 x={140} y={930} s={0.8} cor="#d6bf98" />
        <Moita x={1180} y={700} s={0.32} /><Moita x={420} y={690} s={0.26} />
        <Tufos pts={[[900, 1040, 1], [1500, 1010, 1.1]]} cor="#a39256" />
      </g>
    </>
  ),
  // quarto do rei Ezequias (2Rs 20:1-2): parede de pedra à direita, janela, cama encostada na parede
  quarto: (
    <>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f3e2bd" />
      <g filter="url(#t2)">
        <path d="M-40 -40 L1960 -40 L1960 780 L-40 780 Z" fill="#efdcb2" {...st} />
        <Blocos x0={-40} y0={0} x1={1960} y1={780} h={90} w={190} op={0.22} />
        {/* janela com céu */}
        <path d="M300 520 L300 250 C300 150 520 150 520 250 L520 520 Z" fill="#bcd8e6" {...st} strokeWidth={5} />
        <Nuvem2 x={420} y={330} s={0.55} />
        <path d="M410 170 L410 520 M300 360 L520 360" {...st} strokeWidth={6} />
        <path d="M270 160 C300 300 280 450 230 560 L210 560 C250 420 250 280 230 150 Z" fill="#9d82b5" {...st} />
        <path d="M550 160 C520 300 540 450 590 560 L610 560 C570 420 570 280 590 150 Z" fill="#9d82b5" {...st} />
        <path d="M200 150 L620 150" {...st} strokeWidth={8} />
        {/* parede da direita (é pra ela que ele vira o rosto) */}
        <path d="M1500 -40 L1960 -120 L1960 1160 L1500 1000 Z" fill="#e4cc9a" {...st} />
        <Blocos x0={1510} y0={0} x1={1960} y1={1000} h={90} w={160} op={0.25} />
        {/* lamparina na parede */}
        <path d="M900 330 L900 380 M860 380 L940 380 L920 420 L880 420 Z" {...st} fill="#d9a25a" />
        <ellipse cx={900} cy={330} rx={14} ry={22} fill="#ffcf6a" {...st} />
        <Luz x={900} y={340} r={120} cor="#ffe9a8" op={0.5} />
        {/* chão de lajotas */}
        <path d="M-40 780 L1500 780 L1500 1000 L1960 1160 L-40 1160 Z" fill="#d9b884" {...st} />
        <path d="M-40 860 L1600 860 M-40 960 L1760 960 M200 780 L120 1160 M600 780 L560 1160 M1000 780 L1000 1160 M1400 780 L1440 1160" stroke={L} strokeWidth={3} opacity={0.3} />
        {/* tapete */}
        <path d="M300 900 L1100 900 L1160 1040 L240 1040 Z" fill="#c2513a" {...st} />
        <path d="M340 930 L1090 930 L1130 1010 L290 1010 Z" fill="none" stroke="#f0c768" strokeWidth={5} />
      </g>
    </>
  ),
  // pátio do palácio (2Rs 20:4): colunata, lajotas, a casa do rei à direita
  patio: (
    <>
      <Ceu2 tipo="dia" id="cpat" />
      <g filter="url(#t2)">
        <Nuvem2 x={420} y={170} s={1.2} /><Nuvem2 x={1500} y={130} s={0.9} espelha />
        <Passaros2 pts={[[820, 230, 0.8], [880, 200, 0.6]]} />
        <path d="M-40 380 L1960 380 L1960 760 L-40 760 Z" fill="#ead6aa" {...st} />
        <Blocos x0={-40} y0={400} x1={1960} y1={760} h={60} w={150} op={0.25} />
        <path d="M-40 330 L1960 330 L1960 390 L-40 390 Z" fill="#dfc38c" {...st} />
        {[100, 400, 700, 1000, 1300].map((x) => <Coluna key={x} x={x} y={770} h={420} />)}
        {/* casa do rei (porta grande à direita) */}
        <path d="M1500 770 L1500 200 L1960 200 L1960 770 Z" fill="#e2c690" {...st} />
        <path d="M1460 210 L1740 60 L1980 190 Z" fill="#c2513a" {...st} />
        <path d="M1620 770 L1620 520 C1620 440 1820 440 1820 520 L1820 770 Z" fill="#8a5a36" {...st} strokeWidth={5} />
        <path d="M1720 470 L1720 770" {...st} strokeWidth={4} />
        <circle cx={1700} cy={640} r={8} fill="#edbd4f" {...st} /><circle cx={1740} cy={640} r={8} fill="#edbd4f" {...st} />
        <path d="M-40 760 L1960 760 L1960 1160 L-40 1160 Z" fill="#e8d0a0" {...st} />
        <path d="M-40 840 L1960 840 M-40 940 L1960 940 M-40 1050 L1960 1050 M200 760 L100 1160 M560 760 L500 1160 M920 760 L900 1160 M1280 760 L1300 1160 M1640 760 L1700 1160" stroke={L} strokeWidth={3} opacity={0.28} />
        <Palmeira2 x={1360} y={790} s={0.8} espelha />
      </g>
    </>
  ),
  // Betânia (Jo 11:38): o túmulo de Lázaro, uma gruta com pedra na frente; oliveiras, fim de tarde
  betania: (
    <>
      <Ceu2 tipo="tarde" id="cbet" />
      <g filter="url(#t2)">
        <Nuvem2 x={300} y={190} s={1.3} cor="#fff3e2" /><Nuvem2 x={1100} y={150} s={0.9} cor="#fff3e2" espelha />
        <Morro2 longe cor="#c9b9b8" d="M-20 600 C300 540 700 560 1000 590 C1300 550 1700 540 1940 580 L1940 800 L-20 800 Z" />
        {/* encosta de rocha com a gruta */}
        <path d="M1000 900 C1040 600 1200 360 1480 320 C1700 290 1900 380 1960 420 L1960 900 Z" fill="#cdb48e" {...st} />
        <path d="M1150 620 C1200 560 1300 540 1360 600 M1640 450 C1700 430 1780 460 1800 520 M1500 760 C1560 740 1640 760 1660 800" fill="none" stroke={L} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
        <path d="M1330 900 L1330 700 C1330 600 1560 600 1560 700 L1560 900 Z" fill="#3b2a22" {...st} strokeWidth={5} />
        <Morro2 cor="#b7c08e" d="M-20 860 C400 820 1000 840 1940 860 L1940 1100 L-20 1100 Z" />
        <Arvore2 x={240} y={880} s={1.1} seed={5} cor="#9fae7c" /><Arvore2 x={700} y={860} s={0.8} seed={9} cor="#a5b385" />
        <Cipreste2 x={1880} y={880} s={1.0} />
        <Pedra2 x={900} y={1000} s={1} /><Tufos pts={[[160, 980, 1], [1200, 1000, 1.1], [1700, 1020, 1.1]]} />
      </g>
    </>
  ),
};

export const NOMES15 = Object.keys(FUNDOS);
export const Fundos15: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} /><Defs2 />
        {FUNDOS[NOMES15[Math.min(f, NOMES15.length - 1)]]}
      </svg>
    </AbsoluteFill>
  );
};
void Cipreste2;
