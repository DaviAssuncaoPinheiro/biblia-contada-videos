// GOTA — uma gota de ácido clorídrico. Pequena, brilhante, encrenqueira: dentinhos afiados, sorriso de quem vai
// aprontar, bolhinhas fervendo dentro. Vem em bando. Pula (não tem pernas). Emissiva: tem brilho em volta.
// Origem na base da gota; altura ≈ 150 (ponta incluída).
import React from "react";
import { C, Expr, Mao, Massa, Membro, Pt, Rosto, SombraChao, SW, curva } from "../base";

export type GotaProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; a?: number; seed?: number;
  maoE?: Pt; maoD?: Pt; ponta?: number; /** ângulo da ponta (overlap) */ s?: [number, number]; brilho?: number; sombra?: boolean;
  cor?: "acido" | "neutra"; /** neutra = depois do bicarbonato: vira água clarinha */ vira?: number;
};

export const Gota: React.FC<GotaProps> = ({
  expr = "maroto", olhar = [0, 0], pisca = 0, boca = 0, a = 0, seed = 1, maoE = [-62, -40], maoD = [62, -40], ponta = 0, s = [1, 1], brilho = 1, sombra = true, cor = "acido", vira = 0,
}) => {
  const neutra = cor === "neutra";
  const base = neutra ? "#d9f4ff" : C.acido, somb = neutra ? "#9fd3ea" : C.acidoS, bri = neutra ? "#fff" : C.acidoB;
  const pt = 4 * Math.sin(a * 6 + seed) + ponta;
  const tx = Math.sin((pt * Math.PI) / 180) * 120;
  const d = `M${tx} -150 C${18 + tx * 0.4} -112 54 -86 54 -52 A54 52 0 0 1 -54 -52 C-54 -86 ${-18 + tx * 0.4} -112 ${tx} -150 Z`;
  const bE = curva([-46, -46], maoE, 0.15, 1), bD = curva([46, -46], maoD, 0.15, -1);
  const bolhas = Array.from({ length: 5 }, (_, i) => {
    const ph = ((a * (0.6 + (i % 3) * 0.25) + i * 0.37 + seed * 0.11) % 1);
    return { x: -30 + ((i * 23 + seed * 7) % 60), y: -14 - ph * 90, r: 3 + (i % 3) * 2.2, op: Math.sin(ph * Math.PI) };
  });
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={52} op={neutra ? 0.15 : 0.25} />}
      {!neutra && brilho > 0 && <path d={d} fill={C.acidoBrilho} opacity={0.75 * brilho} filter="url(#glow)" transform="scale(1.12) translate(0 4)" />}
      <Membro de={[-46, -46]} ate={maoE} larg={10} cor={somb} k={0.15} lado={1} sw={SW * 0.8} />
      <Membro de={[46, -46]} ate={maoD} larg={10} cor={somb} k={0.15} lado={-1} sw={SW * 0.8} />
      <Massa d={d} cor={base} sombra={somb} luz={12} brilho={[-24 + tx * 0.2, -92, 12, 22, 20]} corBrilho={bri} opBrilho={0.85}>
        {bolhas.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke={bri} strokeWidth={2} opacity={0.8 * b.op} />)}
      </Massa>
      <g transform="translate(0 -62)">
        <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={10.5} dist={2.7} vira={vira} pele={base} presas={!neutra} dentes={false} corBochecha={neutra ? "#ffb3c1" : "#e7ff8a"} corBoca={neutra ? C.bocaDentro : C.acidoEscuro} />
      </g>
      <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={11} cor={base} sombra={somb} lado={-1} />
      <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={11} cor={base} sombra={somb} lado={1} />
    </g>
  );
};
