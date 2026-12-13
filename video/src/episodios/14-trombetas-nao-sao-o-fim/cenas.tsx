// Cenários do ep. 14 no ESTILO MASCOTE (src/estilo/v2/cenario2.tsx). Pré-renderizados em PNG:
//   node tools/fundos.mjs Fundos14 ep14
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { Arvore2, Caminho2, Ceu2, Cipreste2, Flores2, Morro2, Muralha2, Nuvem2, Ondas2, Passaros2, Pedra2, Sol2, Tufos, Vila2 } from "../../estilo/v2/cenario2";

const L = M.linha;
const Luz: React.FC<{ x: number; y: number; r: number; cor?: string; op?: number }> = ({ x, y, r, cor = "#fffbe8", op = 0.8 }) => <circle cx={x} cy={y} r={r} fill={cor} opacity={op} filter="url(#nev2)" />;
/** piso de nuvens do céu */
const PisoNuvem: React.FC<{ y?: number; cor?: string }> = ({ y = 930, cor = "#fffaf0" }) => (
  <g>
    {[[-60, 40, 1.9], [330, 70, 2.2], [760, 50, 2.0], [1180, 74, 2.3], [1600, 46, 2.0], [1960, 70, 2.1]].map(([x, dy, s], i) => <Nuvem2 key={i} x={x} y={y + dy} s={s} cor={cor} espelha={i % 2 === 1} />)}
    <rect x={-100} y={y + 90} width={2120} height={300} fill={cor} />
  </g>
);
const Lapide: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-46 4 L-46 -70 C-46 -124 46 -124 46 -70 L46 4 Z" fill="#d6cdbd" stroke={L} strokeWidth={4 / s} strokeLinejoin="round" />
    <path d="M-22 -74 L22 -74 M-22 -54 L22 -54 M-22 -34 L10 -34" stroke={L} strokeWidth={3 / s} strokeLinecap="round" opacity={0.4} />
    <path d="M-64 6 C-30 -8 30 -8 64 6" stroke={L} strokeWidth={4 / s} fill="none" strokeLinecap="round" />
  </g>
);

const FUNDOS: Record<string, React.ReactNode> = {
  // céu claro com sol e um morrinho verde embaixo (quadro 0, cenas "pra você")
  ceuClaro: (
    <>
      <Ceu2 tipo="dia" />
      <g filter="url(#t2)">
        <Sol2 x={1760} y={170} r={76} />
        <Nuvem2 x={300} y={250} s={1.8} /><Nuvem2 x={1500} y={330} s={0.9} espelha op={0.92} /><Nuvem2 x={1790} y={520} s={1.1} op={0.92} /><Nuvem2 x={130} y={600} s={0.9} op={0.9} espelha />
        <Passaros2 pts={[[620, 340, 1], [690, 310, 0.8], [1300, 420, 0.7]]} />
        <Morro2 longe cor="#c6dccd" d="M-20 800 C300 730 700 740 1000 780 C1300 740 1650 730 1940 770 L1940 960 L-20 960 Z" />
        <Morro2 cor="#a6c478" d="M-20 900 C400 850 1000 870 1940 880 L1940 1100 L-20 1100 Z" />
        <Tufos pts={[[160, 960], [520, 1040, 1.2], [1380, 1010, 1.1], [1700, 950, 1], [1860, 1040, 1.2]]} />
        <Flores2 pts={[[90, 1040, 1.3], [240, 1060, 1.2], [1560, 1056, 1.3], [1800, 1000, 1.2]]} />
      </g>
    </>
  ),
  // céu de glória: dourado, piso de nuvens
  gloria: (
    <>
      <Ceu2 tipo="gloria" />
      <Luz x={960} y={200} r={520} op={0.9} />
      <g filter="url(#t2)">
        <g stroke="#f0c768" strokeWidth={5} strokeLinecap="round" opacity={0.55}>
          {Array.from({ length: 22 }, (_, i) => { const an = Math.PI + (i / 21) * Math.PI, r0 = 330, r1 = i % 2 ? 620 : 760; return <path key={i} d={`M${960 + Math.cos(an) * r0} ${170 - Math.sin(an) * r0 * -1} L${960 + Math.cos(an) * r1} ${170 - Math.sin(an) * r1 * -1}`} />; })}
        </g>
        <Nuvem2 x={170} y={300} s={1.5} /><Nuvem2 x={1760} y={330} s={1.6} espelha />
        <PisoNuvem />
      </g>
    </>
  ),
  // o altar de ouro diante do trono (Ap 8:3)
  altar: (
    <>
      <Ceu2 tipo="gloria" />
      <Luz x={960} y={150} r={560} op={0.95} />
      <g filter="url(#t2)">
        <Nuvem2 x={200} y={330} s={1.5} /><Nuvem2 x={1740} y={300} s={1.5} espelha />
        <PisoNuvem y={900} />
        <path d="M640 930 L1280 930 L1320 990 L600 990 Z" fill="#f3d27a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M700 930 L700 720 L1220 720 L1220 930 Z" fill="#edbd4f" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M670 720 L1250 720 L1250 680 L670 680 Z" fill="#f6d77e" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        {[670, 1250].map((x, i) => <path key={i} d={`M${x - 14} 680 C${x - 18} 640 ${x - 6} 620 ${x + (i ? 18 : -18)} 606 C${x + (i ? 12 : -12)} 640 ${x + 14} 656 ${x + 14} 680 Z`} fill="#f6d77e" stroke={L} strokeWidth={4} strokeLinejoin="round" />)}
        <path d="M760 760 L1160 760 M760 800 L1160 800 M860 720 L860 930 M1060 720 L1060 930" stroke={L} strokeWidth={3} opacity={0.3} />
      </g>
    </>
  ),
  // campo com vila ao longe e chão largo (sem árvores: elas são desenhadas ao vivo)
  campo: (
    <>
      <Ceu2 tipo="dia" />
      <g filter="url(#t2)">
        <Nuvem2 x={260} y={200} s={1.5} /><Nuvem2 x={1500} y={160} s={1.3} espelha />
        <Morro2 longe cor="#c6dccd" d="M-20 600 C200 520 420 520 640 580 C860 520 1120 500 1340 570 C1560 520 1760 530 1940 580 L1940 780 L-20 780 Z" />
        <Vila2 x={1500} y={640} s={0.62} />
        <Cipreste2 x={1300} y={650} s={0.7} longe /><Cipreste2 x={1700} y={640} s={0.8} longe />
        <Morro2 cor="#b7d08e" d="M-20 700 C300 640 620 650 900 690 C1200 650 1600 640 1940 680 L1940 900 L-20 900 Z" />
        <Morro2 cor="#a6c478" d="M-20 860 C400 830 1000 840 1940 850 L1940 1100 L-20 1100 Z" />
        <Tufos pts={[[120, 930], [700, 1040, 1.2], [1500, 1000, 1.1], [1840, 940, 1]]} />
      </g>
    </>
  ),
  // mar ao entardecer
  mar: (
    <>
      <Ceu2 tipo="tarde" />
      <g filter="url(#t2)">
        <Sol2 x={1560} y={470} r={84} n={16} />
        <Nuvem2 x={360} y={200} s={1.5} cor="#fff3e2" /><Nuvem2 x={1150} y={170} s={1.1} cor="#fff3e2" espelha />
        <Morro2 longe cor="#c8b3c6" d="M-20 520 C300 460 700 480 1000 505 C1300 460 1700 450 1940 495 L1940 640 L-20 640 Z" />
        <Morro2 id="f14mar" cor="#86b4c6" d="M-20 570 L1940 570 L1940 1100 L-20 1100 Z">
          <Ondas2 pts={[[200, 640, 1], [640, 630, 0.8], [1100, 650, 1], [1700, 640, 0.9], [380, 740, 1.2], [900, 760, 1.2], [1500, 750, 1.2], [1160, 860, 1.3], [300, 860, 1.3], [1780, 870, 1.3], [700, 960, 1.4], [1400, 980, 1.4]]} />
        </Morro2>
      </g>
    </>
  ),
  // rio e fontes
  rio: (
    <>
      <Ceu2 tipo="tarde" />
      <g filter="url(#t2)">
        <Nuvem2 x={300} y={190} s={1.4} cor="#fff3e2" /><Nuvem2 x={1640} y={230} s={1.3} cor="#fff3e2" espelha />
        <Morro2 longe cor="#c9bfc6" d="M-20 560 C300 490 700 500 1000 540 C1300 490 1700 480 1940 530 L1940 760 L-20 760 Z" />
        <Morro2 cor="#b3c98f" d="M-20 700 C400 650 900 660 1300 690 C1600 670 1800 670 1940 680 L1940 1100 L-20 1100 Z" />
        <Arvore2 x={230} y={770} s={0.8} seed={4} /><Arvore2 x={1700} y={760} s={0.9} seed={8} />
        <Pedra2 x={420} y={1000} s={1.2} /><Pedra2 x={1520} y={980} s={1} />
        <Tufos pts={[[160, 930], [560, 880, 1], [1420, 900, 1.1], [1820, 960, 1.2]]} />
      </g>
    </>
  ),
  // céu de fim de tarde vazio (para sol, lua e estrelas ao vivo)
  ceuTarde: (
    <>
      <Ceu2 tipo="tarde" />
      <g filter="url(#t2)">
        <Morro2 longe cor="#b9a9bd" d="M-20 900 C300 850 700 860 1000 880 C1300 850 1700 840 1940 870 L1940 1100 L-20 1100 Z" />
        <Morro2 cor="#8f9a80" d="M-20 980 C500 950 1300 960 1940 970 L1940 1100 L-20 1100 Z" />
      </g>
    </>
  ),
  // muralha da cidade com a torre do vigia
  muro: (
    <>
      <Ceu2 tipo="aurora" />
      <g filter="url(#t2)">
        <Sol2 x={1560} y={200} r={70} />
        <Nuvem2 x={900} y={190} s={1.3} /><Nuvem2 x={1830} y={330} s={0.9} espelha />
        <Morro2 longe cor="#d9d2bb" d="M-20 640 C400 580 900 600 1300 620 C1600 600 1800 610 1940 630 L1940 860 L-20 860 Z" />
        <Muralha2 x={1180} y={860} s={2.1} longe={false} />
        <Morro2 id="f14mu" cor="#ead9ae" d="M-20 850 C500 830 1400 830 1940 850 L1940 1100 L-20 1100 Z">
          <Caminho2 cor="#f6ebcb" d="M300 1100 C700 1000 1000 900 1140 852 L1230 852 C1200 940 1160 1020 1200 1100 Z" />
        </Morro2>
        <Pedra2 x={600} y={1000} s={0.9} /><Tufos pts={[[160, 960, 1], [1700, 1010, 1.1]]} cor="#7a8a52" />
      </g>
    </>
  ),
  // o poço do abismo (Ap 9:2): terra seca, céu fechado
  abismo: (
    <>
      <Ceu2 tipo="tempestade" />
      <g filter="url(#t2)">
        <Nuvem2 x={300} y={200} s={1.9} cor="#8d8996" /><Nuvem2 x={1100} y={150} s={1.6} cor="#9a95a0" espelha /><Nuvem2 x={1720} y={260} s={1.7} cor="#8d8996" />
        <Morro2 longe cor="#a59a94" d="M-20 640 C300 580 700 600 1000 620 C1300 590 1700 580 1940 610 L1940 800 L-20 800 Z" />
        <Morro2 cor="#b9a58a" d="M-20 760 C500 730 1400 730 1940 760 L1940 1100 L-20 1100 Z" />
        <ellipse cx={960} cy={880} rx={300} ry={84} fill="#2b2230" stroke={L} strokeWidth={5} />
        <path d="M660 880 C700 930 1220 930 1260 880" stroke="#4a3b46" strokeWidth={10} fill="none" />
        <path d="M560 900 l-70 26 l40 30 l-60 40 M1360 900 l70 20 l-30 34 l64 30 M900 980 l-20 50 l40 26 M300 840 l60 20 l-30 30" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
        <Pedra2 x={420} y={900} s={1.1} cor="#a39a9a" /><Pedra2 x={1560} y={940} s={1.3} cor="#a39a9a" />
      </g>
    </>
  ),
  // jardim ao amanhecer com lápides (a ressurreição)
  jardim: (
    <>
      <Ceu2 tipo="aurora" />
      <Luz x={960} y={560} r={420} op={0.8} />
      <g filter="url(#t2)">
        <Sol2 x={960} y={600} r={110} n={18} />
        <Nuvem2 x={300} y={220} s={1.4} /><Nuvem2 x={1640} y={200} s={1.3} espelha />
        <Morro2 longe cor="#cfe0c8" d="M-20 660 C300 590 700 600 1000 640 C1300 600 1700 590 1940 630 L1940 800 L-20 800 Z" />
        <Morro2 cor="#b7d08e" d="M-20 760 C400 710 900 720 1300 750 C1600 730 1800 730 1940 740 L1940 1100 L-20 1100 Z" />
        <Arvore2 x={170} y={800} s={1.0} seed={6} /><Cipreste2 x={1780} y={790} s={1.2} /><Cipreste2 x={1860} y={800} s={0.9} />
        <Lapide x={460} y={830} s={0.8} /><Lapide x={1480} y={836} s={0.8} /><Lapide x={700} y={810} s={0.6} /><Lapide x={1260} y={812} s={0.6} />
        <Tufos pts={[[300, 900], [880, 860, 0.9], [1620, 930, 1.1]]} />
        <Flores2 pts={[[380, 960, 1.3], [520, 1000, 1.2], [1400, 980, 1.3], [1560, 1010, 1.2], [1100, 1040, 1.2], [760, 1050, 1.3]]} />
      </g>
    </>
  ),
  // estante de rolos e livros (pausa e final)
  biblioteca: (
    <>
      <rect width={1920} height={1080} fill="#f3e2bd" />
      <g filter="url(#t2)">
        {[150, 400, 650].map((y, j) => (
          <g key={y}>
            <rect x={60} y={y + 190} width={1800} height={26} fill="#b98557" stroke={L} strokeWidth={4} />
            {Array.from({ length: 30 }, (_, i) => {
              const x = 90 + i * 59, h = 120 + ((i * 37 + j * 53) % 60), w = 44, cor = ["#c2513a", "#7fa3c4", "#9dbb7c", "#edbd4f", "#9d82b5", "#d9bd8a"][(i + j * 2) % 6];
              return (i * 7 + j) % 9 === 4
                ? <g key={i}><ellipse cx={x + 22} cy={y + 168} rx={22} ry={20} fill="#f6e8c6" stroke={L} strokeWidth={3.4} /><circle cx={x + 22} cy={y + 168} r={7} fill="none" stroke={L} strokeWidth={2.6} /></g>
                : <g key={i}><rect x={x} y={y + 190 - h} width={w} height={h} rx={5} fill={cor} stroke={L} strokeWidth={3.4} /><path d={`M${x + 8} ${y + 206 - h} h${w - 16}`} stroke={L} strokeWidth={2.6} opacity={0.5} /></g>;
            })}
          </g>
        ))}
        <rect x={-20} y={880} width={1960} height={220} fill="#d9bd8a" stroke={L} strokeWidth={4} />
      </g>
      <rect width={1920} height={1080} fill="#fff6dc" opacity={0.35} />
    </>
  ),
};

export const NOMES14 = Object.keys(FUNDOS);
export const Fundos14: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver={false} /><Defs2 />
        {FUNDOS[NOMES14[Math.min(f, NOMES14.length - 1)]]}
      </svg>
    </AbsoluteFill>
  );
};
