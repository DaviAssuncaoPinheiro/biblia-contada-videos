// Capas do ep. 02 (Metabolismo dele x dela): o jantar do gancho.
//  CapaMetab  1920x1080 (YouTube)  ·  CapaMetabV 1080x1920 (Reels/TikTok/Shorts; tudo dentro do recorte 3:4 do feed, centralizado)
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DefsCorpo } from "../base";
import { TituloImpacto } from "../fx";
import { Cena1 } from "./cenas/cena1";

export const CapaMetab: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <DefsCorpo />
      <Cena1 a={5.5} />
    </svg>
  </AbsoluteFill>
);

const W = 940, H = (W * 1080) / 1920, X0 = (1080 - W) / 2, Y0 = 960 - H / 2;
export const CapaMetabV: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a1420" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <DefsCorpo />
      <defs>
        <clipPath id="capaV_quadro"><rect x={X0} y={Y0} width={W} height={H} rx={34} /></clipPath>
        <radialGradient id="capaV_luz" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#5a2a3a" />
          <stop offset="1" stopColor="#2a1420" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#capaV_luz)" />
      <g clipPath="url(#capaV_quadro)">
        <g transform={`translate(${X0} ${Y0}) scale(${W / 1920})`}>
          <Cena1 a={0.36} />
        </g>
      </g>
      <rect x={X0} y={Y0} width={W} height={H} rx={34} fill="none" stroke="#fffaf3" strokeWidth={8} />
      <TituloImpacto a={5} t={0} texto={"ELE COME\nO DOBRO…"} destaque="DOBRO…" cor={C.amarelo} x={540} y={505} tam={92} rot={-3} />
      <TituloImpacto a={5} t={0} texto={"…E QUEM ENGORDA\nÉ VOCÊ?"} destaque="VOCÊ?" cor={C.verm} x={540} y={1395} tam={84} rot={2} />
    </svg>
  </AbsoluteFill>
);
