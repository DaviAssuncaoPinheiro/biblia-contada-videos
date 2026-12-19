// Capas do ep. 18: "IGREJA TE SALVA?" + carimbo NÃO — 16:9 (1920x1080) e 9:16 (1080x1920, centralizada e contida).
// Mesma linguagem dos hits: céu claro, título curto em caixa de papel, personagem grande de frente, elemento do tema (a porta dourada).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ceu2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { F } from "./comum";
import { OvelhaTerno } from "./terno";
import { PortaDourada } from "./porta";

const T_ = COR.tinta;
const V = COR.verm;

const Titulo: React.FC<{ linhas: [string, string][][]; w: number; fs: number; dy: number }> = ({ linhas, w, fs, dy }) => {
  const h = linhas.length * dy + fs * 0.55;
  return (
    <g filter="url(#tintaFixa)">
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 14} L${w / 2 + 16} ${h / 2} L${-w / 2 - 10} ${h / 2 + 12} Z`} transform="translate(16 18)" fill={T_} opacity={0.3} />
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 14} L${w / 2 + 16} ${h / 2} L${-w / 2 - 10} ${h / 2 + 12} Z`} fill={COR.papelClaro} stroke={T_} strokeWidth={9} strokeLinejoin="round" />
      {linhas.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + fs * 0.25 + dy * (i + 0.5) + fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} letterSpacing={2}>
          {l.map(([t, c], j) => <tspan key={j} fill={c}>{t}</tspan>)}
        </text>
      ))}
    </g>
  );
};

/** carimbo NÃO (centro na origem) */
const Nao: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-12)`} filter="url(#tintaFixa)">
    <rect x={-170} y={-82} width={340} height={164} rx={18} fill="none" stroke={V} strokeWidth={16} />
    <text x={0} y={52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={V} letterSpacing={6}>NÃO</text>
  </g>
);

/** cena: porta dourada fechada (luz vazando) + ovelha de terno grande de frente, assustada, com a Bíblia. Origem = chão, centro da ovelha. */
const Cena: React.FC<{ so?: number }> = ({ so = 2.3 }) => (
  <g>
    <g transform="translate(330 0) scale(0.95)" filter="url(#t2)"><PortaDourada luz={0.55} fechadura={0.6} id="cp18" /></g>
    <g transform={`scale(${so})`} filter="url(#t2)">
      <OvelhaTerno id="cpo" expr="surpresa" biblia orelha={0.45} reacao olhar={[-1, 0]} maoD={[112, -128]} />
    </g>
  </g>
);

const Fundo: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <g transform={`scale(${w / 1920} ${h / 1080})`}><Ceu2 tipo="dia" id="cpceu" /></g>
    <Sol2 x={w * 0.84} y={h * 0.16} r={70} />
    <Nuvem2 x={w * 0.2} y={h * 0.14} s={1.2} />
    <Nuvem2 x={w * 0.62} y={h * 0.09} s={0.9} espelha />
    <Morro2 id="cpm1" longe d={`M0 ${h * 0.78} C${w * 0.3} ${h * 0.7} ${w * 0.6} ${h * 0.74} ${w} ${h * 0.7} L${w} ${h} L0 ${h} Z`} cor="#cfe0b8" />
    <Morro2 id="cpm2" d={`M0 ${h * 0.9} C${w * 0.35} ${h * 0.86} ${w * 0.7} ${h * 0.88} ${w} ${h * 0.86} L${w} ${h} L0 ${h} Z`} cor="#b9d08f"><Tufos pts={[[w * 0.1, h * 0.95], [w * 0.45, h * 0.94, 1.2], [w * 0.88, h * 0.95]]} /></Morro2>
  </g>
);

export const Capa18: React.FC<{ vertical?: boolean }> = ({ vertical }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    {vertical ? (
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <Fundo w={1080} h={1920} />
        <g transform="translate(540 600) rotate(-2.5)">
          <Titulo w={820} fs={136} dy={146} linhas={[[["IGREJA", T_]], [["TE ", T_], ["SALVA?", V]]]} />
        </g>
        <g transform="translate(800 790)"><Nao s={0.62} /></g>
        <Etiqueta texto="Jesus: “nunca te conheci”" x={540} y={905} tam={50} rot={2} de={-30} />
        <g transform="translate(430 1640) scale(0.8)"><Cena so={2.2} /></g>
      </svg>
    ) : (
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <Fundo w={1920} h={1080} />
        <g transform="translate(560 300) rotate(-2.5)">
          <Titulo w={1000} fs={150} dy={160} linhas={[[["IGREJA", T_]], [["TE ", T_], ["SALVA?", V]]]} />
        </g>
        <g transform="translate(880 520)"><Nao s={0.8} /></g>
        <Etiqueta texto="Jesus: “nunca te conheci”" x={520} y={640} tam={56} rot={2} de={-30} />
        <g transform="translate(1250 1010)"><Cena /></g>
      </svg>
    )}
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>
);
