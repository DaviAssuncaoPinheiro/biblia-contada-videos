// Folha de teste da Ovelha de terno (ep. 18)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs, COR } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { OvelhaTerno } from "./terno";
import { Chave, PortaDourada } from "./porta";
import { Ps } from "./comum";
import { JESUS2 } from "../../estilo/v2/pessoa2";

export const FolhaTerno18: React.FC = () => {
  const f = useCurrentFrame();
  const poses = [
    { expr: "feliz", biblia: true },
    { expr: "fala", maoD: [96, -156], biblia: true },
    { expr: "surpresa", orelha: 0.6, reacao: true },
    { expr: "triste", orelha: 1, terno: 0, cracha: false },
    { expr: "reza", maoE: [-10, -100], maoD: [10, -100], terno: 0, cracha: false },
  ] as const;
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={1920} height={1080}>
        <TintaDefs /><Defs2 />
        {f === 1 && <>
          <g transform="translate(330 960) scale(0.95)" filter="url(#t2)"><PortaDourada /></g>
          <g transform="translate(900 960) scale(0.95)" filter="url(#t2)"><PortaDourada abre={0.35} luz={0.8} id="b" dentro={<Ps id="jj" x={60} y={0} s={1.5} a={0} {...JESUS2} expr="triste" />} /></g>
          <g transform="translate(1450 960) scale(0.95)" filter="url(#t2)"><PortaDourada abre={1} luz={1} id="c" /></g>
          <g transform="translate(1780 120) scale(0.6)" filter="url(#t2)"><Chave /></g>
          <g transform="translate(1780 600) scale(0.6)" filter="url(#t2)"><Chave vira={1} brilho={1} ang={10} /></g>
        </>}
        {f === 0 && poses.map((p, i) => (
          <g key={i} transform={`translate(${200 + i * 380} ${f === 0 ? 820 : 900}) scale(${f === 0 ? 2 : 2.6})`} filter="url(#t2)">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <OvelhaTerno id={`t${i}`} {...(p as any)} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
