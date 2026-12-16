// Capas do ep. 17: "COMO VENCER A TENTAÇÃO?" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Mesma linguagem das capas dos hits: título curto em caixa de papel, ovelha grande de frente;
// curiosidade: a ovelha segura a porta que treme, com olhos brilhando na fresta de baixo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, Etiqueta, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { F } from "./comum";
import { PortaGrande } from "./elenco2";

const T_ = COR.tinta;
const V = COR.verm;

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

/** porta entreaberta tremendo (olhos vermelhos na fresta) + ovelha segurando do lado da abertura; origem no chão, no meio da porta; ovelha à esquerda empurrando a folha */
const Cena: React.FC<{ so?: number }> = ({ so = 1.9 }) => (
  <g>
    <g transform="scale(1.15)" filter="url(#tintaFixa)">
      <PortaGrande aberta={0.16} treme={1} a={0.37} />
      {/* olhos e brilho na fresta */}
      <g transform="translate(130 -330)">
        <ellipse cx={0} cy={0} rx={26} ry={70} fill="#c0392b" opacity={0.28} />
        <ellipse cx={-4} cy={-14} rx={7} ry={11} fill="#ff4b3a" />
        <ellipse cx={4} cy={22} rx={7} ry={11} fill="#ff4b3a" />
        <circle cx={-4} cy={-16} r={2.4} fill="#fff3c4" /><circle cx={4} cy={20} r={2.4} fill="#fff3c4" />
      </g>
      {/* garrinhas na borda */}
      <g fill="#1f1820" stroke={T_} strokeWidth={3}>
        <path d="M150 -250 q22 -4 30 10 q-14 0 -30 6 Z" /><path d="M150 -228 q24 0 30 14 q-14 -2 -30 4 Z" /><path d="M150 -206 q20 2 26 16 q-12 -4 -26 0 Z" />
      </g>
    </g>
    <ellipse cx={-310} cy={8} rx={200} ry={24} fill={T_} opacity={0.2} />
    <g transform={`translate(-310 0) scale(${so}) rotate(7)`} filter="url(#tintaFixa)">
      <Ovelha expr="nervosa" suor olho={[16, -4]} maoE={[100, -150]} maoD={[120, -96]} />
    </g>
    <g stroke={T_} strokeWidth={7} strokeLinecap="round" fill="none">
      <path d="M-590 -520 l-44 -30 M-610 -440 l-54 -4 M-590 -360 l-46 24" />
    </g>
  </g>
);

export const Capa17: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  const k = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 960 * k}px, 0) scale(${k})`, transformOrigin: "0 0" }}><F n="ep15/quarto" /></div>
      ) : (
        <div style={{ position: "absolute", inset: 0 }}><F n="ep15/quarto" /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(540 560) rotate(-2.5)">
            <Titulo w={900} fs={150} dy={160} linhas={[[["COMO VENCER", T_]], [["A ", T_], ["TENTAÇÃO?", V]]]} />
          </g>
          <Etiqueta texto="não é força de vontade" x={540} y={790} tam={58} rot={2} de={-30} />
          <g transform="translate(620 1640) scale(0.92)"><Cena so={1.75} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(560 330) rotate(-2.5)">
            <Titulo w={1080} fs={150} dy={160} linhas={[[["COMO VENCER", T_]], [["A ", T_], ["TENTAÇÃO?", V]]]} />
          </g>
          <Etiqueta texto="não é força de vontade" x={520} y={590} tam={58} rot={2} de={-30} />
          <g transform="translate(1500 1030) scale(0.95)"><Cena /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
