// CENA 5 · peças auxiliares (só desta cena): apito do Capitão-treinador, onomatopeia que pula, contador de repetição,
// Glóbi repórter de canto (narrando) e helpers de tempo (pulso de repetição).
import React from "react";
import { C, Massa, Pt, Risco, SW, c01, mola, saida, suave, tremor, piscar as piscaG, tagarela as tagarelaG } from "../../base";
import { TextoGrosso } from "../../fx";
import { GlobiReporter } from "../elenco";

/** APITO amarelo de treinador (origem = bocal, aponta pra −x). `sopra` 0…1 incha + ondinhas. */
export const Apito: React.FC<{ sopra?: number; s?: number; rot?: number; a?: number }> = ({ sopra = 0, s = 1, rot = 0, a = 0 }) => {
  const k = c01(sopra);
  const inc = 1 + 0.12 * k * (0.7 + 0.3 * Math.sin(a * 60));
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      {/* cordão */}
      <path d="M18 6 Q30 40 4 70" fill="none" stroke="#e8463c" strokeWidth={4} strokeLinecap="round" />
      <g transform={`translate(22 0) scale(${inc})`}>
        <Massa d="M-26 -8 L-2 -8 C6 -20 30 -20 34 0 C38 20 8 24 -2 10 L-26 10 Z" cor="#ffd23f" sombra="#e09a12" luz={5} brilho={[6, -10, 8, 4, -10]} sw={SW * 0.8} />
        <circle cx={14} cy={1} r={5} fill={C.linha} />
      </g>
      {k > 0.05 && [0, 1, 2].map((i) => {
        const g = (-150 + i * 30) * (Math.PI / 180), r1 = 30 + 10 * k, r2 = r1 + 26 * k;
        return <Risco key={i} d={`M${Math.cos(g) * r1} ${Math.sin(g) * r1 - 4} L${Math.cos(g) * r2} ${Math.sin(g) * r2 - 4}`} sw={4.5} />;
      })}
    </g>
  );
};

/** Onomatopeia que pula (mola + squash), treme e some. Origem = centro do texto. */
export const Ono: React.FC<{ a: number; t: number; texto: string; x: number; y: number; tam?: number; cor?: string; rot?: number; dur?: number }> = ({ a, t, texto, x, y, tam = 90, cor = C.amarelo, rot = -8, dur = 0.7 }) => {
  const s = a - t;
  if (s < 0 || s > dur) return null;
  const m = mola(a, t, 15, 7);
  const sai = s > dur - 0.15 ? 1 - suave((s - (dur - 0.15)) / 0.15) : 1;
  const [tx, ty] = tremor(a, [t], tam * 0.08, 0.3);
  return (
    <g transform={`translate(${x + tx} ${y + ty}) rotate(${rot}) scale(${m * sai})`}>
      <TextoGrosso tam={tam} cor={cor} contorno={0.2} sombra={0.1}>{texto}</TextoGrosso>
    </g>
  );
};

/** pulso de repetição: sobe (0,22 s) até o pico em `tp`, segura um tico e desce (0,22 s) */
export const pulsoRep = (a: number, tp: number, sobe = 0.22, desce = 0.24) =>
  a < tp - sobe ? 0 : a < tp ? saida((a - (tp - sobe)) / sobe) : a < tp + 0.06 ? 1 : 1 - suave(c01((a - tp - 0.06) / desce));

/** GLÓBI REPÓRTER de canto (narrador). `x,y` = pés; `fala` = [de, ate] para a boca. */
export const GlobiCanto: React.FC<{
  a: number; x: number; y: number; s?: number; fala?: [number, number]; expr?: React.ComponentProps<typeof GlobiReporter>["expr"]; olhar?: Pt; vira?: number;
  incl?: number; agacha?: number; maoE?: Pt; maoD?: Pt; angMic?: number; dedoE?: boolean; fechaE?: number; seed?: number; lenco?: number; sq?: [number, number];
}> = ({ a, x, y, s = 0.7, fala, expr = "fala", olhar = [0, 0], vira = 0, incl = 0, agacha = 0, maoE, maoD = [62, -82], angMic = -22, dedoE, fechaE, seed = 7, lenco, sq = [1, 1] }) => {
  const boca = fala ? tagarelaG(a, fala[0], fala[1]) : 0;
  const resp = 1 + 0.02 * Math.sin(a * 2.4 + seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sq[0]} ${s * sq[1] * resp})`}>
      <GlobiReporter a={a} expr={expr} boca={boca} olhar={olhar} vira={vira} incl={incl} agacha={agacha} maoE={maoE} maoD={maoD} angMic={angMic}
        dedoE={dedoE} fechaE={fechaE} pisca={piscaG(a, seed)} lenco={lenco ?? Math.sin(a * 3.1 + seed) * 8} sombra={false} />
    </g>
  );
};

/** placa de "repetição" do treinador: número que pula */
export const NumRep: React.FC<{ a: number; tempos: number[]; x: number; y: number; tam?: number }> = ({ a, tempos, x, y, tam = 70 }) => {
  let i = -1;
  tempos.forEach((t, j) => { if (a >= t) i = j; });
  if (i < 0) return null;
  const t = tempos[i], m = mola(a, t, 16, 7);
  return (
    <g transform={`translate(${x} ${y}) rotate(${-6 + i * 4}) scale(${m})`}>
      <TextoGrosso tam={tam} cor={i === tempos.length - 1 ? "#ff7a3c" : C.branco} contorno={0.22}>{`${i + 1}!`}</TextoGrosso>
    </g>
  );
};
