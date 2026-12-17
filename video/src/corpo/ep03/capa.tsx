// Capas do ep. 03 (Antibiótico não sabe quem é o vilão): o Capitão no gancho.
//  CapaAntib  1920x1080 (YouTube)  ·  CapaAntibV 1080x1920 (Reels/TikTok/Shorts; tudo dentro do recorte 3:4 do feed, centralizado)
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DefsCorpo } from "../base";
import { TituloImpacto } from "../fx";
import { Cena1 } from "./cenas/cena1";

export const A_CAPA_H = 2.4;
export const A_CAPA_V = 0.8;

export const CapaAntib: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <DefsCorpo />
      <Cena1 a={A_CAPA_H} />
    </svg>
  </AbsoluteFill>
);

const W = 940, H = (W * 1080) / 1920, X0 = (1080 - W) / 2, Y0 = 960 - H / 2;
export const CapaAntibV: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a1420" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <DefsCorpo />
      <defs>
        <clipPath id="capaV3_quadro"><rect x={X0} y={Y0} width={W} height={H} rx={34} /></clipPath>
        <radialGradient id="capaV3_luz" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#5a2a3a" />
          <stop offset="1" stopColor="#2a1420" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#capaV3_luz)" />
      <g clipPath="url(#capaV3_quadro)">
        <g transform={`translate(${X0} ${Y0}) scale(${W / 1920})`}>
          <Cena1 a={A_CAPA_V} />
        </g>
      </g>
      <rect x={X0} y={Y0} width={W} height={H} rx={34} fill="none" stroke="#fffaf3" strokeWidth={8} />
      <TituloImpacto a={5} t={0} texto={"TEU ANTIBIÓTICO\nNÃO SABE…"} destaque="NÃO SABE…" cor={C.amarelo} x={540} y={505} tam={84} rot={-3} />
      <TituloImpacto a={5} t={0} texto={"…QUEM É\nO VILÃO"} destaque="VILÃO" cor={C.verm} x={540} y={1395} tam={92} rot={2} />
    </svg>
  </AbsoluteFill>
);
