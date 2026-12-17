// Capas do ep. 18: "ANSIEDADE É FALTA DE FÉ?" + carimbo NÃO — 16:9 (1920x1080) e 9:16 (1080x1920).
// Mesma cena do quadro 0: quarto de madrugada, 03:12, ovelha deitada olhando pra câmera, coração disparado.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { F } from "./comum";
import { CamaFrente, Q18 } from "./cenarios";
import { BolaRabiscos, OvelhaDeitada } from "./elenco";

const T_ = COR.tinta;
const V = COR.verm;
const A = 3.1; // instante "congelado" (respiração / batida)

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

/** carimbo NÃO assentado (sólido), com respingos */
const Nao: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = -9 }) => {
  const W = 560;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#tintaFixa)">
      <g fill={V}>
        {[[-330, -120, 16], [310, -150, 12], [360, 90, 18], [-370, 110, 11], [-250, 170, 8], [220, 175, 9], [400, -40, 7]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} />)}
      </g>
      <path d={`M${-W / 2} -128 L${W / 2} -138 L${W / 2 + 10} 128 L${-W / 2 - 10} 138 Z`} fill={COR.papelClaro} />
      <path d={`M${-W / 2} -128 L${W / 2} -138 L${W / 2 + 10} 128 L${-W / 2 - 10} 138 Z`} fill="none" stroke={V} strokeWidth={17} strokeLinejoin="round" />
      <path d={`M${-W / 2 + 28} -102 L${W / 2 - 28} -110 L${W / 2 - 18} 102 L${-W / 2 + 18} 110 Z`} fill="none" stroke={V} strokeWidth={6} />
      <text x={0} y={72} fontFamily={FONTE.titulo} fontSize={226} fill={V} textAnchor="middle" letterSpacing={10}>NÃO</text>
    </g>
  );
};

/** quarto 1920x1080 (fundo PNG + ovelha + cama) — mesma montagem do plano 1 */
const Quarto: React.FC = () => {
  const [hx, hy] = [Q18.cx, Q18.linhaCobertor];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
      <F n="quartoMadrugada" />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g transform={`translate(${hx + 150} ${hy - 200}) rotate(20) scale(0.7)`} opacity={0.85} filter="url(#t2)">
          <BolaRabiscos r={46} junta={0.3} a={A} n={6} seed={3} />
        </g>
        <g transform={`translate(${hx} ${hy})`} filter="url(#t2)">
          <OvelhaDeitada id="cp1" camada="fundo" a={A} travesseiro={false} rosto="camera" expr="surpresa" olhar={[0, 1]} orelha={0.2} />
        </g>
        <CamaFrente k={0} id="cpcf" />
        <g transform={`translate(${hx} ${hy})`} filter="url(#t2)">
          <OvelhaDeitada id="cp1f" camada="frente" a={A} cobertor={false} bpm={172} />
        </g>
      </svg>
    </div>
  );
};

const LINHAS: [string, string][][] = [[["ANSIEDADE É", T_]], [["FALTA DE ", V], ["FÉ?", V]]];

export const Capa18: React.FC<{ vertical?: boolean }> = ({ vertical }) => {
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      {vertical ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - 800 * 1.9}px, ${-130}px) scale(1.9)`, transformOrigin: "0 0" }}><Quarto /></div>
      ) : (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "translate(960px, 540px) scale(1.42) translate(-930px, -540px)", transformOrigin: "0 0" }}><Quarto /></div>
      )}
      {vertical ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(540 380) rotate(-2.5)"><Titulo w={960} fs={138} dy={150} linhas={LINHAS} /></g>
          <Nao x={760} y={1560} s={0.78} />
        </svg>
      ) : (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(960 190) rotate(-2)"><Titulo w={1180} fs={140} dy={150} linhas={LINHAS} /></g>
          <Nao x={1500} y={760} s={0.85} />
        </svg>
      )}
      <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
    </AbsoluteFill>
  );
};
