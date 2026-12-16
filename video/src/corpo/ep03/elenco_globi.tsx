// GLÓBI REPÓRTER DE GUERRA — acessório do ep. 03 para o Glóbi (personagens/globi.tsx, sem alterá-lo):
// capacete azul "PRESS" com os óculos de aviador do Glóbi presos na frente, alça de queixo solta balançando, e MICROFONE de mão
// (espuma cinza + cubo da emissora "CORPO TV"). `GlobiReporter` desenha o Glóbi inteiro já com o acessório: aceita TODAS as props
// do Glóbi (expr olhar pisca boca vira incl maoE maoD fechaE fechaD dedoD dedoE passo agacha lenco s sombra objE) +
//   a (balanço da alça) · capacete (padrão true) · microfone "D" | "E" | null (padrão "D") · angMic graus (padrão +10 na mão D:
//   mic em pé, pra fora do disco). FALANDO NO MIC: maoD ≈ [62, −82] + angMic −22 (espuma na boca, y ≈ −145).
//   ESTENDENDO pra alguém: maoD ≈ [170, −170] + angMic ≈ +60. Use espumaMic(mao, ang) p/ saber onde fica a espuma.
// Escala 1: pés na origem; com capacete a altura vai a ≈ 325 (topo do capacete y −325; óculos presos na frente).
// MicrofoneReporter exportado à parte (origem = punho; espuma Ø 44 em (0,−70) girada por `ang`).
import React from "react";
import { C, Massa, SW, SWD } from "../base";
import { Globi, GlobiProps } from "../personagens/globi";
import { f1, giraP, n3, rret } from "./elenco_comum";

export const REPORTER_CORES = { capacete: "#3f7fd8", capaceteS: "#27579f", capaceteB: "#9cc4ff", faixa: "#fffaf3", mic: "#3a3640", espuma: "#4d4856", cubo: "#ff3b3b" };
const KR = REPORTER_CORES;

/** microfone de mão de repórter (origem = punho) */
export const MicrofoneReporter: React.FC<{ ang?: number; tam?: number }> = ({ ang = 10, tam = 1 }) => (
  <g transform={`rotate(${f1(ang)}) scale(${n3(tam)})`}>
    <Massa d="M-7 16 L-9 -34 L9 -34 L7 16 Q0 21 -7 16 Z" cor={KR.mic} sombra="#24212a" luz={4} brilho={[-4, -14, 2, 12, 0]} corBrilho="#8a8494" opBrilho={0.8} sw={SW * 0.85} />
    <Massa d={rret(0, -40, 38, 26, 6)} cor={KR.cubo} sombra="#b81f2e" luz={4} brilho={[-10, -48, 8, 3, 0]} sw={SW * 0.85} />
    <text x={0} y={-42} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={9} fill="#fff">CORPO</text>
    <text x={0} y={-32} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={9} fill="#ffe27a">TV</text>
    <circle cx={0} cy={-70} r={22} fill={KR.espuma} stroke={C.linha} strokeWidth={SW * 0.9} />
    {[-10, -3, 4, 11].map((x) => <path key={x} d={`M${x} -88 Q${x * 1.3} -70 ${x} -52`} fill="none" stroke="#2f2b36" strokeWidth={2} />)}
    <ellipse cx={-8} cy={-79} rx={6} ry={3.5} fill="#8a8494" opacity={0.8} transform="rotate(-30 -8 -79)" />
  </g>
);

/** capacete de repórter + óculos do Glóbi por cima. Coordenadas do disco do Glóbi: centro (0, cy), raios rx/ry. */
const CapaceteImprensa: React.FC<{ rx: number; ry: number; cy: number; fx: number; a: number }> = ({ rx, ry, cy, fx, a }) => {
  const L = rx + 8, base = cy - ry * 0.5, topo = cy - ry * 1.4;
  const d = `M${f1(-L)} ${f1(base)} C${f1(-L)} ${f1(topo + ry * 0.2)} ${f1(-L * 0.5)} ${f1(topo)} 0 ${f1(topo)} C${f1(L * 0.5)} ${f1(topo)} ${f1(L)} ${f1(topo + ry * 0.2)} ${f1(L)} ${f1(base)} Q0 ${f1(base - ry * 0.16)} ${f1(-L)} ${f1(base)} Z`;
  const fy = base - ry * 0.17;
  const alca = Math.sin(a * 4) * 10;
  return (
    <g>
      {/* alça de queixo solta (balança) */}
      <path d={`M${f1(L - 6)} ${f1(base - 4)} Q${f1(L + 6 + alca * 0.3)} ${f1(base + 40)} ${f1(L - 8 + alca)} ${f1(base + 74)}`} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${f1(L - 6)} ${f1(base - 4)} Q${f1(L + 6 + alca * 0.3)} ${f1(base + 40)} ${f1(L - 8 + alca)} ${f1(base + 74)}`} fill="none" stroke="#6b5a3a" strokeWidth={4} strokeLinecap="round" />
      <rect x={f1(L - 16 + alca)} y={f1(base + 70)} width={14} height={10} rx={3} fill="#c9c2cf" stroke={C.linha} strokeWidth={2.4} />
      <Massa d={d} cor={KR.capacete} sombra={KR.capaceteS} luz={12} brilho={[-L * 0.5, topo + ry * 0.28, L * 0.22, ry * 0.1, -25]} corBrilho={KR.capaceteB} opBrilho={0.85}>
        <path d={`M${f1(-L)} ${f1(fy - 12)} Q0 ${f1(fy - 12 - ry * 0.12)} ${f1(L)} ${f1(fy - 12)} L${f1(L)} ${f1(fy + 12)} Q0 ${f1(fy + 12 - ry * 0.12)} ${f1(-L)} ${f1(fy + 12)} Z`} fill={KR.faixa} />
        <path d={`M${f1(-L)} ${f1(base - 2)} Q0 ${f1(base - 2 - ry * 0.16)} ${f1(L)} ${f1(base - 2)}`} fill="none" stroke={KR.capaceteS} strokeWidth={10} />
      </Massa>
      <text x={f1(fx * 0.9)} y={f1(fy + 8 - ry * 0.06)} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={22} letterSpacing={3} fill={C.linha}>PRESS</text>
      {/* óculos de aviador do Glóbi presos no capacete */}
      <g transform={`translate(${f1(fx * 0.8)} ${f1(topo + ry * 0.26)})`}>
        <path d={`M${f1(-L * 0.82)} 12 Q0 -6 ${f1(L * 0.82)} 12`} fill="none" stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${f1(-L * 0.82)} 12 Q0 -6 ${f1(L * 0.82)} 12`} fill="none" stroke="#7a4a2a" strokeWidth={7} strokeLinecap="round" />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 24} 4)`}>
            <circle r={19} fill="#c9a24a" stroke={C.linha} strokeWidth={SW * 0.9} />
            <circle r={12} fill="#7fd0ff" stroke={C.linha} strokeWidth={3} />
            <path d="M-6 -3 A7 7 0 0 1 2 -9" stroke="#fff" strokeWidth={3.2} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <rect x={-7} y={0} width={14} height={8} rx={3} fill="#c9a24a" stroke={C.linha} strokeWidth={SWD * 0.9} />
      </g>
    </g>
  );
};

export type GlobiReporterProps = GlobiProps & { a?: number; capacete?: boolean; microfone?: "D" | "E" | null; angMic?: number };

export const GlobiReporter: React.FC<GlobiReporterProps> = (p) => {
  const { a = 0, capacete = true, microfone = "D", angMic, ...g } = p;
  const vira = g.vira ?? 0, incl = g.incl ?? 0, agacha = g.agacha ?? 0, s = g.s ?? [1, 1];
  const R = 105, CY = -178;
  const rx = R * (1 - Math.abs(vira) * 0.3), ry = R, cy = CY + agacha * 30;
  const borda = vira * 26, fx = vira * 18;
  const mic = <MicrofoneReporter ang={angMic ?? (microfone === "E" ? -10 : 10)} />;
  return (
    <g>
      <Globi {...g} oculos={(capacete ? "nenhum" : g.oculos) as GlobiProps["oculos"]} objD={microfone === "D" ? mic : g.objD} objE={microfone === "E" ? mic : g.objE} />
      {capacete && (
        <g transform={`scale(${n3(s[0])} ${n3(s[1])})`}>
          <g transform={`rotate(${f1(incl)} 0 ${f1(cy + ry)})`}>
            <g transform={`translate(${f1(borda * 0.4)} 0)`}>
              <CapaceteImprensa rx={rx} ry={ry} cy={cy} fx={fx} a={a} />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};
/** ponto da espuma do microfone em coordenadas do Glóbi (mão + giro) — para apontar o mic pra alguém */
export const espumaMic = (mao: [number, number], ang = 10): [number, number] => { const q = giraP([0, -70], ang); return [mao[0] + q[0], mao[1] + q[1]]; };
