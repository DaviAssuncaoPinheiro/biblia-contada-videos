// Capas do ep. 19: "TEM UM PECADO QUE DEUS NÃO PERDOA" — 16:9 (1920x1080) e 9:16 (1080x1920).
// Mesmo mundo do quadro 0: céu claro, ovelha grande de frente com o papel lacrado "EU JÁ COMETI?" e a pedra MEDO;
// ao lado, o papel escuro "?" onde o carimbo PERDOADO quica (rachado).
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { F } from "./comum";
import { CarimboMao, PapelPecado } from "./elenco";
import { OvelhaCarta, PedraCostas } from "./extra5_pecas";

const T_ = COR.tinta;
const V = COR.verm;
const A = 2.3;

/** caixa de papel com o título; centro em (0,0) */
const Titulo: React.FC<{ linhas: [string, string][][]; w: number; fs: number; dy: number }> = ({ linhas, w, fs, dy }) => {
  const h = linhas.length * dy + fs * 0.55;
  const p = `M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 14} L${w / 2 + 16} ${h / 2} L${-w / 2 - 10} ${h / 2 + 12} Z`;
  return (
    <g filter="url(#tintaFixa)">
      <path d={p} transform="translate(16 18)" fill={T_} opacity={0.3} />
      <path d={p} fill={COR.papelClaro} stroke={T_} strokeWidth={9} strokeLinejoin="round" />
      <rect x={-w / 2 - 40} y={-h / 2 - 34} width={120} height={42} rx={4} fill="#e9d9a8" opacity={0.85} transform={`rotate(-22 ${-w / 2 + 20} ${-h / 2 - 13})`} />
      <rect x={w / 2 - 70} y={-h / 2 - 44} width={120} height={42} rx={4} fill="#e9d9a8" opacity={0.85} transform={`rotate(18 ${w / 2 - 10} ${-h / 2 - 23})`} />
      {linhas.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + fs * 0.25 + dy * (i + 0.5) + fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} letterSpacing={2}>
          {l.map(([t, c], j) => <tspan key={j} fill={c}>{t}</tspan>)}
        </text>
      ))}
    </g>
  );
};

/** papel escuro "?" com o carimbo PERDOADO rachado quicando em cima (faíscas + CLANK!) */
const Quica: React.FC = () => (
  <g>
    <g filter="url(#t2)"><PapelPecado texto=" " escuro w={300} h={380} /></g>
    <text x={0} y={70} fontFamily={FONTE.titulo} fontSize={230} fill="#e9dfcf" textAnchor="middle">?</text>
    <g transform="translate(-10 -250) rotate(-12)" filter="url(#t2)"><CarimboMao racha={1} /></g>
    <g stroke="#f2c14e" strokeWidth={9} strokeLinecap="round">
      {[[-200, -150, -150, -120], [190, -170, 140, -130], [-220, -40, -160, -50], [220, -60, 160, -70], [-120, -260, -95, -205], [130, -260, 100, -205]].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
    </g>
    <text x={150} y={-300} transform="rotate(12 150 -300)" fontFamily={FONTE.titulo} fontSize={92} fill="#f2c14e" stroke={T_} strokeWidth={6} paintOrder="stroke" textAnchor="middle">CLANK!</text>
  </g>
);

const Ovelha: React.FC = () => (
  <g filter="url(#t2)">
    <OvelhaCarta id="cp19" a={A} treme={0} pedra={<PedraCostas />} expr="medo" orelha={0.35} olhar={[0, 3]} />
  </g>
);

const LINHAS: [string, string][][] = [[["TEM UM PECADO QUE", T_]], [["DEUS ", T_], ["NÃO PERDOA", V]]];

export const Capa19: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "translate(-1120px, 0px) scale(1.78)", transformOrigin: "0 0" }}><F n="ep14/ceuClaro" /></div>
      ) : (
        <F n="ep14/ceuClaro" />
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(250 1180) scale(0.95)"><Quica /></g>
          <g transform="translate(640 1880) scale(2.15)"><Ovelha /></g>
          <g transform="translate(540 330) rotate(-2.5)"><Titulo w={1000} fs={116} dy={138} linhas={LINHAS} /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(470 905) scale(0.78)"><Quica /></g>
          <g transform="translate(1330 1050) scale(1.6)"><Ovelha /></g>
          <g transform="translate(960 190) rotate(-2)"><Titulo w={1420} fs={118} dy={128} linhas={LINHAS} /></g>
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
