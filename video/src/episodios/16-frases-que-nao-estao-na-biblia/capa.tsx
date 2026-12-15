// Capas do ep. 16: "4 FRASES QUE NÃO ESTÃO NA BÍBLIA" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Mesma linguagem da capa do ep. 10: céu claro com sol, título curto em caixa de papel, ovelha grande de frente;
// curiosidade: o balão que a ovelha "fala" está com tarja preta.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { F } from "./comum";
import { BalaoFala, Tarja } from "./elenco3";

const T_ = COR.tinta;

/** caixa de papel com o título; linhas = [texto, cor][] por linha; centro em (0,0) */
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

/** balão com a frase escondida pela tarja */
const BalaoTarja: React.FC<{ cauda: [number, number]; w?: number }> = ({ cauda, w = 520 }) => (
  <g filter="url(#tintaFixa)">
    <BalaoFala w={w} h={210} cauda={cauda}>
      <text x={0} y={-42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={T_}>“DEUS NÃO DÁ…</text>
      <g transform="translate(0 38)"><Tarja w={w - 70} h={96} /></g>
    </BalaoFala>
  </g>
);

const V = COR.verm;
export const Capa16: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 1484 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ep14/ceuClaro" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ep14/ceuClaro" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(540 600) rotate(-2.5)">
            <Titulo w={940} fs={150} dy={158} linhas={[[["4 FRASES QUE", T_]], [["NÃO ", V], ["ESTÃO", T_]], [["NA ", T_], ["BÍBLIA", V]]]} />
          </g>
          <Etiqueta texto="que todo crente fala" x={540} y={900} tam={62} rot={2} de={-30} />
          <g transform="translate(410 1600) scale(1.95)" filter="url(#tintaFixa)"><Ovelha expr="nervosa" suor olho={[12, -6]} maoE={[-104, -100]} maoD={[110, -118]} /></g>
          <g transform="translate(790 1135) rotate(3)"><BalaoTarja w={440} cauda={[-170, 130]} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(960 250) rotate(-2) scale(0.84)">
            <Titulo w={1560} fs={152} dy={156} linhas={[[["4 FRASES QUE", T_]], [["NÃO ", V], ["ESTÃO NA ", T_], ["BÍBLIA", V]]]} />
          </g>
          <Etiqueta texto="que todo crente fala" x={960} y={468} tam={54} rot={2} de={-30} />
          <g transform="translate(830 1075) scale(1.75)" filter="url(#tintaFixa)"><Ovelha expr="nervosa" suor olho={[12, -6]} maoE={[-104, -100]} maoD={[110, -118]} /></g>
          <g transform="translate(1330 690) rotate(3)"><BalaoTarja cauda={[-230, 150]} /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
