// BUCHO — o estômago. Mestre de obras da digestão: capacete amarelo com lanterna, bota de obra, orgulhoso do ácido
// que fabrica. Corpo em "J" (a forma real do estômago): bojo grande à esquerda e o piloro (a curvinha) à direita.
// Pregas (rugas gástricas) desenhadas na barriga. Pés na origem; altura ≈ 330 com capacete.
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SombraChao, SW, curva } from "../base";

export type BuchoProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  capacete?: boolean; lanterna?: number; /** 0…1 acende a lanterna */ objD?: React.ReactNode; objE?: React.ReactNode;
  sombra?: boolean; s?: [number, number]; ronco?: number; /** 0…1 a barriga ondula (fome/ronco) */ a?: number;
};

const CORPO = "M-20 -262 C32 -266 80 -240 98 -198 C114 -160 106 -128 94 -112 C106 -110 122 -118 132 -130 C146 -148 172 -140 167 -116 C158 -84 122 -60 80 -54 C40 -38 -30 -36 -78 -56 C-126 -78 -140 -140 -124 -188 C-110 -230 -66 -258 -20 -262 Z";

const Bota: React.FC<{ x: number; y: number; lado: number }> = ({ x, y, lado }) => (
  <g transform={`translate(${x} ${y}) scale(${lado} 1)`}>
    <Massa d="M-18 -26 L12 -26 L14 -12 C30 -10 40 -4 40 4 L40 8 L-20 8 Z" cor="#8a5a34" sombra="#5e3a20" luz={6} brilho={[-4, -18, 8, 4]} sw={SW * 0.9} />
    <path d="M-20 4 L40 4" stroke={C.linha} strokeWidth={4} />
    <path d="M-12 -18 L8 -18 M-12 -11 L8 -11" stroke="#d9b48a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** capacete de obra com lanterna; origem na base do capacete */
export const Capacete: React.FC<{ lanterna?: number; s?: number }> = ({ lanterna = 0, s = 1 }) => (
  <g transform={`scale(${s})`}>
    {lanterna > 0 && (
      <g opacity={lanterna}>
        <path d="M18 -52 L260 -150 L280 40 Z" fill="#fff6c2" opacity={0.28} />
        <circle cx={18} cy={-52} r={38} fill="#fff3a0" filter="url(#glowP)" />
      </g>
    )}
    <Massa d="M-92 0 C-92 -70 -50 -102 0 -102 C50 -102 92 -70 92 0 Z" cor={C.amarelo} sombra={C.amareloS} luz={12} brilho={[-40, -70, 22, 10, -30]}>
      <path d="M-14 -102 L-14 0 L14 0 L14 -102 Z" fill={C.amareloB} opacity={0.45} />
    </Massa>
    <Risco d="M-14 -100 L-14 -4 M14 -100 L14 -4" sw={3} />
    <Massa d="M-112 -4 C-60 -16 60 -16 112 -4 L112 8 C60 -2 -60 -2 -112 8 Z" cor={C.amarelo} sombra={C.amareloS} luz={4} brilho={null} />
    {/* lanterna */}
    <g transform="translate(18 -54)">
      <Massa d="M-22 -16 L18 -16 L22 16 L-22 16 Z" cor="#5b5f6b" sombra="#3a3d46" luz={4} brilho={null} sw={SW * 0.9} />
      <circle cx={22} cy={0} r={13} fill={lanterna > 0 ? "#fffbe0" : "#d7e6f2"} stroke={C.linha} strokeWidth={4} />
    </g>
  </g>
);

export const Bucho: React.FC<BuchoProps> = ({
  expr = "feliz", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE = [-170, -128], maoD = [140, -170],
  fechaE = 0.5, fechaD = 0.5, dedoD, dedoE, passo = 0, capacete = true, lanterna = 0, objD, objE, sombra = true, s = [1, 1], ronco = 0, a = 0,
}) => {
  const pE: Pt = [-46 - passo * 24, -4 + Math.max(0, passo) * -12], pD: Pt = [36 + passo * 24, -4 + Math.max(0, -passo) * -12];
  const oE: Pt = [-124, -150], oD: Pt = [90, -184];
  const bE = curva(oE, maoE, 0.18, 1), bD = curva(oD, maoD, 0.18, -1);
  const fx = -18 + vira * 30;
  const onda = (i: number) => ronco * 6 * Math.sin(a * 14 + i * 1.3);
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={130} />}
      <Membro de={[-46, -58]} ate={pE} larg={18} cor={C.buchoS} k={0.08} lado={1} />
      <Membro de={[34, -54]} ate={pD} larg={18} cor={C.buchoS} k={0.08} lado={-1} />
      <Bota x={pE[0] - 6} y={pE[1] + 4} lado={-1} />
      <Bota x={pD[0] + 6} y={pD[1] + 4} lado={1} />
      <g transform={`rotate(${incl} 0 -60)`}>
        <Massa d={CORPO} cor={C.bucho} sombra={C.buchoS} luz={22} brilho={[-70, -218, 34, 16, -35]}>
          {/* pregas gástricas */}
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${-112 + i * 8} ${-118 + i * 17 + onda(i)} C${-70} ${-108 + i * 17 - onda(i)} ${-40} ${-128 + i * 17 + onda(i + 2)} ${10 + i * 10} ${-110 + i * 17}`} fill="none" stroke={C.buchoDobra} strokeWidth={4.5} strokeLinecap="round" opacity={0.55} />
          ))}
          <path d="M100 -112 C120 -118 132 -128 140 -136" fill="none" stroke={C.buchoDobra} strokeWidth={4} opacity={0.5} />
          {/* esfíncter (piloro) */}
          <ellipse cx={160} cy={-116} rx={9} ry={14} transform="rotate(30 160 -116)" fill={C.buchoS} opacity={0.8} />
        </Massa>
        <g transform={`translate(${fx} -178)`}>
          <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={19} dist={2.8} vira={vira * 0.8} pele={C.bucho} />
        </g>
        {capacete && <Em x={-14 + vira * 18} y={-238} rot={-6 + vira * 4}><Capacete lanterna={lanterna} s={0.86} /></Em>}
      </g>
      <Membro de={oE} ate={maoE} larg={16} cor={C.buchoS} k={0.18} lado={1} />
      <Membro de={oD} ate={maoD} larg={16} cor={C.buchoS} k={0.18} lado={-1} />
      {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
      {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
      <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={20} cor={C.bucho} sombra={C.buchoS} lado={-1} fecha={fechaE} dedo={dedoE} />
      <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={20} cor={C.bucho} sombra={C.buchoS} lado={1} fecha={fechaD} dedo={dedoD} />
    </g>
  );
};
