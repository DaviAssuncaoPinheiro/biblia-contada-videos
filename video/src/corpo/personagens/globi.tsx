// GLÓBI — mascote fixo do nicho (substitui a ovelha). Um glóbulo vermelho explorador: é a única célula que passa
// por todos os órgãos, então pode apresentar qualquer episódio. Disco vermelho com a "covinha" da hemácia no meio,
// óculos de aviador na testa, lenço amarelo esvoaçante, luvas brancas e tênis azul.
// Pés na origem; altura ≈ 300 (disco Ø 210). vira −1…1 (3/4: mostra a espessura do disco).
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SombraChao, SW, curva } from "../base";

export type GlobiProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean;
  passo?: number; /** −1…1 abre as pernas (andar) */ agacha?: number; /** 0…1 */
  lenco?: number; /** ângulo extra do lenço (vento/balanço) */ oculos?: "testa" | "olhos";
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number]; /** squash [sx, sy] */
};

const R = 105; // raio do disco
const CY = -178; // centro do disco

/** pés/tênis */
const Tenis: React.FC<{ x: number; y: number; lado: number }> = ({ x, y, lado }) => (
  <g transform={`translate(${x} ${y}) scale(${lado} 1)`}>
    <Massa d="M-16 -14 C-16 -26 6 -28 14 -18 C24 -16 34 -10 34 -2 C34 4 30 6 24 6 L-14 6 C-20 6 -20 -6 -16 -14 Z" cor={C.azul} sombra={C.azulS} luz={5} brilho={[0, -16, 8, 4]} sw={SW * 0.9} />
    <path d="M-17 0 L33 0" stroke={C.branco} strokeWidth={5} strokeLinecap="round" />
    <path d="M-15 0 L-15 6 L24 6" fill="none" stroke={C.linha} strokeWidth={2} opacity={0} />
  </g>
);

export const Globi: React.FC<GlobiProps> = ({
  expr = "feliz", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE = [-128, -120], maoD = [128, -120],
  fechaE = 0.5, fechaD = 0.5, dedoD, dedoE, passo = 0, agacha = 0, lenco = 0, oculos = "testa", objD, objE, sombra = true, s = [1, 1],
}) => {
  const rx = R * (1 - Math.abs(vira) * 0.3), ry = R;
  const cy = CY + agacha * 30;
  const borda = vira * 26; // espessura do disco aparecendo do lado oposto
  const disco = `M${-rx} ${cy} A${rx} ${ry} 0 1 1 ${rx} ${cy} A${rx} ${ry} 0 1 1 ${-rx} ${cy} Z`;
  // pernas
  const qy = cy + ry * 0.82, pe = 0;
  const pE: Pt = [-30 - passo * 22, pe - 6 + Math.max(0, passo) * -10], pD: Pt = [30 - passo * -22, pe - 6 + Math.max(0, -passo) * -10];
  // ombros
  const oE: Pt = [-rx * 0.86 + borda * 0.4, cy + 50], oD: Pt = [rx * 0.86 + borda * 0.4, cy + 50];
  const bE = curva(oE, maoE, 0.16, 1), bD = curva(oD, maoD, 0.16, -1);
  const fx = vira * 18; // rosto acompanha o giro
  // lenço: nó embaixo do disco, ponta voando
  const lg = -18 + lenco;
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={95} />}
      {/* pernas */}
      <Membro de={[-30, qy - 10]} ate={pE} larg={14} cor={C.globiS} k={0.1} lado={1} />
      <Membro de={[30, qy - 10]} ate={pD} larg={14} cor={C.globiS} k={0.1} lado={-1} />
      <Tenis x={pE[0] - 4} y={pE[1] + 4} lado={-1} />
      <Tenis x={pD[0] + 4} y={pD[1] + 4} lado={1} />
      {/* braço de trás */}
      {maoE[1] > cy - 40 || true ? null : null}
      <g transform={`rotate(${incl} 0 ${cy + ry})`}>
        {/* ponta do lenço atrás */}
        <g transform={`translate(${12 - fx * 0.5} ${cy + ry * 0.86}) rotate(${lg})`}>
          <Massa d="M0 -8 C30 -18 62 -10 92 -26 C86 -8 92 6 98 14 C70 10 38 18 2 10 Z" cor={C.amarelo} sombra={C.amareloS} luz={6} brilho={[40, -10, 18, 4, -6]} sw={SW * 0.9} />
          <Risco d="M18 -2 C40 -6 60 -4 80 -12" sw={2.4} cor={C.amareloS} />
        </g>
        {/* espessura do disco (3/4) */}
        {Math.abs(vira) > 0.02 && <g transform={`translate(${-borda * 0.6} 2)`}><Massa d={disco} cor={C.globiS} sombra={"#8e1427"} luz={8} brilho={null} /></g>}
        <g transform={`translate(${borda * 0.4} 0)`}>
          <Massa d={disco} cor={C.globi} sombra={C.globiS} luz={20} brilho={[-rx * 0.48, cy - ry * 0.55, rx * 0.26, ry * 0.13, -32]}>
            {/* covinha da hemácia (anel mais claro + centro afundado) */}
            <ellipse cx={fx * 0.6} cy={cy + 34} rx={rx * 0.62} ry={ry * 0.5} fill={C.globiMiolo} />
            <ellipse cx={fx * 0.6 - 6} cy={cy + 26} rx={rx * 0.62} ry={ry * 0.5} fill="none" stroke={C.globiB} strokeWidth={7} opacity={0.35} />
            <ellipse cx={fx * 0.6 + 8} cy={cy + 44} rx={rx * 0.5} ry={ry * 0.36} fill="#c41f33" opacity={0.5} />
          </Massa>
          {/* óculos de aviador */}
          {oculos === "testa" ? (
            <g transform={`translate(${fx * 0.8} ${cy - ry * 0.84})`}>
              <path d={`M${-rx * 0.66} 16 Q0 ${-4} ${rx * 0.66} 16`} fill="none" stroke={C.linha} strokeWidth={16} strokeLinecap="round" />
              <path d={`M${-rx * 0.66} 16 Q0 ${-4} ${rx * 0.66} 16`} fill="none" stroke="#7a4a2a" strokeWidth={8} strokeLinecap="round" />
              {[-1, 1].map((l) => (
                <g key={l} transform={`translate(${l * 25} 4)`}>
                  <circle r={20} fill="#c9a24a" stroke={C.linha} strokeWidth={SW * 0.9} />
                  <circle r={13} fill="#7fd0ff" stroke={C.linha} strokeWidth={3} />
                  <path d="M-7 -3 A8 8 0 0 1 2 -10" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" />
                </g>
              ))}
              <rect x={-8} y={0} width={16} height={8} rx={3} fill="#c9a24a" stroke={C.linha} strokeWidth={3} />
            </g>
          ) : null}
          <g transform={`translate(${fx} ${cy - 10})`}>
            <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={19} dist={2.75} vira={vira * 0.6} pele={C.globi} />
          </g>
          {oculos === "olhos" && (
            <g transform={`translate(${fx} ${cy - 18})`}>
              <path d={`M${-rx * 0.96} 6 Q0 -4 ${rx * 0.96} 6`} fill="none" stroke="#7a4a2a" strokeWidth={9} />
              {[-1, 1].map((l) => (
                <g key={l} transform={`translate(${l * 31} 0)`}>
                  <circle r={30} fill="#c9a24a" stroke={C.linha} strokeWidth={SW} />
                  <circle r={22} fill="#7fd0ff" opacity={0.75} stroke={C.linha} strokeWidth={3} />
                  <path d="M-12 -5 A13 13 0 0 1 3 -16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
                </g>
              ))}
            </g>
          )}
          {/* nó do lenço */}
          <g transform={`translate(${fx * 0.4} ${cy + ry * 0.9})`}>
            <Massa d="M-30 -10 C-12 -2 12 -2 30 -10 C34 0 30 10 22 14 C8 8 -8 8 -22 14 C-30 10 -34 0 -30 -10 Z" cor={C.amarelo} sombra={C.amareloS} luz={6} brilho={[-10, -4, 10, 3, 0]} sw={SW * 0.9} />
            <Massa d="M-10 -6 A11 10 0 1 1 10 -6 A11 10 0 1 1 -10 -6 Z" cor={C.amarelo} sombra={C.amareloS} luz={4} brilho={null} sw={SW * 0.8} />
          </g>
        </g>
      </g>
      {/* braços (na frente) */}
      <Membro de={oE} ate={maoE} larg={13} cor={C.globiS} k={0.16} lado={1} />
      <Membro de={oD} ate={maoD} larg={13} cor={C.globiS} k={0.16} lado={-1} />
      {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
      {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
      <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={17} cor={C.branco} sombra="#d8d2e6" lado={-1} fecha={fechaE} dedo={dedoE} />
      <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={17} cor={C.branco} sombra="#d8d2e6" lado={1} fecha={fechaD} dedo={dedoD} />
    </g>
  );
};
