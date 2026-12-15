// Capas do ep. 01: pneu derretendo no ácido, gotas mordendo, Glóbi em pânico.
//  CapaAcido  1920x1080 (YouTube)  ·  CapaAcidoV 1080x1920 (Reels/TikTok/Shorts; texto dentro do recorte 3:4 do feed)
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DefsCorpo, Em } from "../base";
import { EST, Estomago, ondaEm } from "../cenarios/estomago";
import { Pneu } from "../props";
import { TituloImpacto } from "../fx";
import { Gota } from "../personagens/gota";
import { GlobiBoia, LinhaDagua, Submerso, VaporMetal } from "./cenas/c1_comum";

const A = 2.3;
const surf = (x: number) => ondaEm(x, A, EST.lago, 0.4, []);
const R = 160;
const GOTAS = [{ ang: -150, s: 1 }, { ang: -40, s: 2 }, { ang: -95, s: 3 }];

const Cena: React.FC<{ cam: { z: number; x: number; y: number }; px: number; gx: number }> = ({ cam, px, gx }) => {
  const py = surf(px) - 40;
  return (
    <Estomago a={A} cam={cam} agitacao={0.4} frente={false}
      noLago={<>
        <VaporMetal a={A} x={px} y={py - R * 0.7} int={1} tam={1.4} t={0} />
        <Submerso surf={surf} x0={px - 420} x1={px + 420} op={0.3}>
          <Em x={px} y={py} rot={-6} s={1.25}><Pneu derrete={0.5} gira={40} a={A} /></Em>
        </Submerso>
        <LinhaDagua a={A} x={px} y={surf(px)} rx={R * 1.05} seed={1} />
        {GOTAS.map((g, i) => {
          const u = [Math.cos((g.ang * Math.PI) / 180), Math.sin((g.ang * Math.PI) / 180)];
          const th = (Math.atan2(u[0], -u[1]) * 180) / Math.PI;
          return (
            <Em key={i} x={px + u[0] * (R - 10)} y={py + u[1] * (R - 10)} rot={th} s={0.78}>
              <Gota a={A} seed={g.s} sombra={false} expr="feliz" pisca={1} boca={0.4} maoE={[-58, -14]} maoD={[58, -14]} />
            </Em>
          );
        })}
        <Submerso surf={surf} x0={gx - 240} x1={gx + 380} op={0.28}>
          <GlobiBoia x={gx} yAgua={surf(gx)} s={1.18} rot={-4} g={{ expr: "panico", olhar: [-6, 1], maoE: [-165, -250], maoD: [135, -215], fechaE: 0, fechaD: 0 }} />
        </Submerso>
        <LinhaDagua a={A} x={gx} y={surf(gx)} rx={140} seed={3} />
      </>}
    />
  );
};

export const CapaAcido: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <DefsCorpo />
      <Cena cam={{ z: 1.5, x: 900, y: 650 }} px={700} gx={1000} />
      <TituloImpacto a={5} t={0} texto={"DERRETE\nMETAL"} destaque="METAL" x={1480} y={250} tam={150} rot={4} />
    </svg>
  </AbsoluteFill>
);

const S = 1.42; // ampliação do quadro 16:9 dentro do vertical
export const CapaAcidoV: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <DefsCorpo />
      <g transform={`translate(540 960) scale(${S}) translate(-960 -540)`}>
        <Cena cam={{ z: 1.0, x: 860, y: 580 }} px={730} gx={1000} />
      </g>
      <rect width={1080} height={900} fill="url(#capaTopo)" />
      <defs>
        <linearGradient id="capaTopo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1420" stopOpacity={0.75} />
          <stop offset="0.6" stopColor="#2a1420" stopOpacity={0.35} />
          <stop offset="1" stopColor="#2a1420" stopOpacity={0} />
        </linearGradient>
      </defs>
      <TituloImpacto a={5} t={0} texto={"TEU ESTÔMAGO\nDERRETE METAL"} destaque="METAL" x={540} y={340} tam={108} rot={-3} />
      <TituloImpacto a={5} t={0} texto={"POR QUE NÃO\nDERRETE VOCÊ?"} destaque="VOCÊ?" cor={C.verm} x={540} y={640} tam={108} rot={2} />
    </svg>
  </AbsoluteFill>
);
