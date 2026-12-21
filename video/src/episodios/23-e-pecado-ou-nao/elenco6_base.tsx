// Peças da PARTE 6 do ep. 23 (Q8 faltar no culto, Q9 dívida): utilitários de tempo, selo "OK", "?", gotas, estrelinhas, notas
// e a CENA-MOLDE das perguntas (tia carimba o objeto → palpite da ovelha → veredito DEPENDE → tia e ovelha confusas).
import React from "react";
import { Easing } from "remotion";
import { FONTE } from "../../estilo/tintaPapel";
import { amassa, balanco, congela } from "../../estilo/dinamica";
import { M } from "../../estilo/v2/ovelha2";
import { Impacto, ir, mola, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Ov } from "./comum";
import { CarimboVeredito, MarcaPecado, PERGUNTAS, Plaquinha, Tia } from "./quiz";

export type Pt = [number, number];
export const L = M.linha;
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const eio = Easing.inOut(Easing.cubic);
export const eo = Easing.out(Easing.cubic);
export const ei = Easing.in(Easing.quad);
/** camada SVG da cena */
export const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** valor por trechos: lista de [t, v] (t crescente), com easing entre os pontos */
export const kf = (a: number, ks: [number, number][], e: (x: number) => number = eio): number => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (a <= ks[i][0]) {
      const [t0, v0] = ks[i - 1], [t1, v1] = ks[i];
      return v0 + (v1 - v0) * e((a - t0) / Math.max(1e-6, t1 - t0));
    }
  }
  return ks[ks.length - 1][1];
};
/** janela trapezoidal 0→1→0 (sobe em `r` s, fica, desce em `r` s) */
export const win = (a: number, t0: number, t1: number, r = 0.12) => c01(Math.min((a - t0) / r, (t1 - a) / r));
export const resp = (a: number, f = 3, amp = 0.013) => 1 + amp * Math.sin(a * f);

// ================================================================== peças pequenas
/** selo redondo verde "OK" (pop com mola em `de`) */
export const Selo: React.FC<{ a: number; de: number; x: number; y: number; s?: number; txt?: string; rot?: number }> = ({ a, de, x, y, s = 1, txt = "OK", rot = -10 }) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 10, stiffness: 260 });
  const w = Math.sin((a - de) * 6) * 2.5 * Math.exp(-(a - de) * 1.5);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + w}) scale(${s * (0.2 + 0.8 * k)})`} opacity={Math.min(1, k * 3)} filter="url(#t2)">
      <circle r={92} fill="#3f7d4c" stroke={L} strokeWidth={6} />
      <circle r={74} fill="none" stroke="#fffaf0" strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
      <path d="M-44 4 L-14 34 L46 -34" fill="none" stroke="#fffaf0" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0} />
      <text x={0} y={26} fontFamily={FONTE.titulo} fontSize={86} fill="#fffaf0" textAnchor="middle" letterSpacing={2}>{txt}</text>
    </g>
  );
};
/** "?" que pulam em volta de uma cabeça (confusão) */
export const Interroga: React.FC<{ a: number; de: number; ate?: number; x: number; y: number; s?: number }> = ({ a, de, ate = 1e9, x, y, s = 1 }) => {
  if (a < de || a > ate) return null;
  const k = mola(a, de, { damping: 9, stiffness: 240 });
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} filter="url(#t2)">
      {[[-62, -8, 0.8, 0], [4, -48, 1.15, 1.7], [66, -4, 0.85, 3.1]].map(([dx, dy, sc, f], i) => (
        <g key={i} transform={`translate(${dx} ${dy + Math.sin(a * 6 + f) * 7}) rotate(${Math.sin(a * 4 + f) * 12}) scale(${sc})`}>
          <text x={0} y={0} fontFamily={FONTE.titulo} fontSize={92} textAnchor="middle" fill="none" stroke={L} strokeWidth={14} strokeLinejoin="round">?</text>
          <text x={0} y={0} fontFamily={FONTE.titulo} fontSize={92} textAnchor="middle" fill="#fffaf0">?</text>
        </g>
      ))}
    </g>
  );
};
/** gotas de suor/espirro: `n` gotas saindo de (x,y) em direção `dir` (graus), a partir de `de` */
export const Gotas: React.FC<{ a: number; de: number; x: number; y: number; dir?: number; n?: number; vel?: number; dur?: number; r?: number }> = ({ a, de, x, y, dir = -90, n = 6, vel = 260, dur = 0.7, r = 9 }) => {
  const p = (a - de) / dur;
  if (p < 0 || p > 1) return null;
  return (
    <g opacity={1 - p * p}>
      {Array.from({ length: n }, (_, i) => {
        const ang = ((dir + (i - (n - 1) / 2) * 24) * Math.PI) / 180;
        const d = vel * (a - de) * (0.7 + 0.5 * ((i * 37) % 5) / 5);
        const gx = x + Math.cos(ang) * d, gy = y + Math.sin(ang) * d + 380 * (a - de) * (a - de);
        return <path key={i} transform={`translate(${gx} ${gy}) rotate(${(ang * 180) / Math.PI + 90})`} d={`M0 ${-r * 1.6} q${r} ${r * 1.7} 0 ${r * 2.3} q${-r} ${-r * 0.6} 0 ${-r * 2.3} z`} fill="#bfdcea" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />;
      })}
    </g>
  );
};
/** estrelinhas girando em volta de um ponto (pancada na cabeça) */
export const Estrelinhas: React.FC<{ a: number; de: number; ate: number; x: number; y: number; r?: number; n?: number }> = ({ a, de, ate, x, y, r = 80, n = 4 }) => {
  if (a < de || a > ate) return null;
  const k = Math.min(1, (a - de) / 0.12) * Math.min(1, (ate - a) / 0.2);
  return (
    <g opacity={k}>
      {Array.from({ length: n }, (_, i) => {
        const g = (i / n) * Math.PI * 2 + a * 7;
        const px = x + Math.cos(g) * r, py = y + Math.sin(g) * r * 0.35;
        const pts = Array.from({ length: 10 }, (_, j) => { const aa = (j / 10) * Math.PI * 2 - Math.PI / 2, rr = j % 2 ? 7 : 17; return `${(px + Math.cos(aa) * rr).toFixed(1)},${(py + Math.sin(aa) * rr).toFixed(1)}`; }).join(" ");
        return <polygon key={i} points={pts} fill="#f4d58d" stroke={L} strokeWidth={3} strokeLinejoin="round" />;
      })}
    </g>
  );
};
/** nota musical subindo */
export const Nota: React.FC<{ a: number; t0: number; x: number; y: number; dur?: number; s?: number; cor?: string }> = ({ a, t0, x, y, dur = 1.6, s = 1, cor = "#c2513a" }) => {
  const p = (a - t0) / dur;
  if (p < 0 || p > 1) return null;
  return (
    <g transform={`translate(${x + Math.sin(p * 7) * 16} ${y - p * 200}) scale(${s}) rotate(${Math.sin(p * 6) * 10})`} opacity={Math.min(1, p * 6) * (1 - p * p)} filter="url(#t2)">
      <ellipse cx={0} cy={0} rx={13} ry={9.5} fill={cor} stroke={L} strokeWidth={3.4} transform="rotate(-20)" />
      <path d="M11 -3 L11 -52 Q26 -44 28 -28" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

// ================================================================== cena-molde das perguntas
export type QuizProps = {
  a: number; n: number; fundo: React.ReactNode; objeto?: React.ReactNode; frenteObj?: React.ReactNode;
  tBate: number; tVer: number; tPal: number;
  alvo: Pt; marcaS?: number; marcaRot?: number;
  mao: Pt; tiaX: [number, number]; tiaY?: number; tiaS?: number;
  ovX?: number; ovEntra?: number; ovY?: number; ovS?: number; chute: "hesita" | "firme" | "firme-pecado";
  tiaExtra?: React.ReactNode;
};
const MAO_REPOUSO: Pt = [96, -250], MAO_ALTA: Pt = [92, -322];

/** Cena-molde: objeto + tia (carimba) + ovelha (palpita) + veredito. Tudo em função do tempo; hit-stop no veredito. */
export const CenaQuiz: React.FC<QuizProps> = ({
  a, n, fundo, objeto, frenteObj, tBate, tVer, tPal, alvo, marcaS = 0.75, marcaRot = -9, mao, tiaX, tiaY = 1030, tiaS = 1.5,
  ovX = 430, ovEntra, ovY = 1040, ovS = 1.7, chute, tiaExtra,
}) => {
  const ac = congela(a, [tVer], 4);
  // ---- tia
  const tx = kf(ac, [[tBate - 0.55, tiaX[0]], [tBate - 0.04, tiaX[1]], [tBate + 0.6, tiaX[1]], [tBate + 1.2, tiaX[0]]]);
  const mx = kf(ac, [[tBate - 0.42, MAO_REPOUSO[0]], [tBate - 0.1, MAO_ALTA[0]], [tBate, mao[0]], [tBate + 0.55, mao[0]], [tBate + 1.0, MAO_REPOUSO[0]], [tVer + 0.2, MAO_REPOUSO[0]], [tVer + 0.6, 100]]);
  const my = kf(ac, [[tBate - 0.42, MAO_REPOUSO[1]], [tBate - 0.1, MAO_ALTA[1]], [tBate, mao[1]], [tBate + 0.55, mao[1]], [tBate + 1.0, MAO_REPOUSO[1]], [tVer + 0.2, MAO_REPOUSO[1]], [tVer + 0.6, -316]]);
  const coca = ir(ac, tVer + 0.35, tVer + 0.7, 0, 1, eo); // mão esquerda vai à cabeça
  const cx = lerp(-66, -40, coca) + coca * Math.sin(a * 15) * 6, cy = lerp(-128, -338, coca) + coca * Math.cos(a * 15) * 4;
  const expT = a < tBate - 0.3 ? "firme" : a < tVer - 0.1 ? "sorri" : a < tVer + 1.4 ? "espanto" : "calmo";
  const tiaIncl = a > tVer + 0.3 ? 7 * Math.sin((a - tVer) * 2.2) : 0;
  const carRot = a < tBate - 0.5 ? 5 * Math.sin(a * 4) : a > tVer + 0.5 ? 10 * Math.sin(a * 3) : 0;
  // ---- ovelha
  const ox = ovEntra !== undefined ? kf(ac, [[ovEntra, -300], [ovEntra + 0.85, ovX]], Easing.out(Easing.quad)) : ovX;
  const andando = ovEntra !== undefined && ac > ovEntra && ac < ovEntra + 0.85;
  const passo = andando ? Math.sin(ac * 16) : 0;
  const rE = chute === "hesita" ? Math.max(win(ac, tPal, tPal + 0.4), win(ac, tPal + 0.9, tVer + 0.55)) : 0;
  const rD = chute === "hesita" ? Math.max(win(ac, tPal + 0.45, tPal + 0.85), win(ac, tVer - 0.25, tVer + 0.55)) : chute === "firme" ? win(ac, tPal + 0.12, tVer + 0.6) : 0;
  const rP = chute === "firme-pecado" ? win(ac, tPal + 0.12, tVer + 0.6) : 0;
  const rEE = Math.max(rE, rP);
  const coca2 = ir(ac, tVer + 0.7, tVer + 0.95, 0, 1, eo);
  const ovMaoE: Pt = [-90, lerp(-62, -150, rEE)];
  const ovMaoD: Pt = coca2 > 0 ? [lerp(90, 46, coca2) + coca2 * Math.sin(a * 15) * 4, lerp(lerp(-62, -150, rD), -226, coca2)] : [90, lerp(-62, -150, rD)];
  const expO = a < tPal ? "feliz" : a < tVer - 0.1 ? "firme" : a < tVer + 0.9 ? "surpresa" : "medo";
  const ovVira = a < tBate - 0.3 ? 0.35 : a < tVer + 0.2 ? 0.1 : 0.6;
  return (
    <g>
      {fundo}
      {objeto}
      <MarcaPecado a={a} de={tBate} x={alvo[0]} y={alvo[1]} s={marcaS} rot={marcaRot + balanco(ac, [tVer], 7, 2.4, 3)} />
      <Impacto a={a} de={tBate} x={alvo[0]} y={alvo[1]} r={70} />
      <Poeira a={a} de={tBate} x={alvo[0]} y={alvo[1] + 60} s={0.8} />
      {frenteObj}
      <g filter="url(#t2)">
        <Ov id={`ovq${n}`} a={ac} k={3} x={ox} y={ovY - 10 * Math.abs(passo)} s={ovS} ss={amassa(ac, [tVer], 0.12).map((v, i) => (i ? v * resp(ac, 2.6, 0.014) : v)) as [number, number]}
          expr={expO} vira={ovVira} reacao={a > tVer - 0.1 && a < tVer + 0.9} passo={passo} incl={a > tVer + 1.0 ? 5 : 0} orelha={a > tVer ? 0.5 : 0}
          maoE={ovMaoE} maoD={ovMaoD}
          objE={rEE > 0.02 ? <Plaquinha tipo="PECADO" on={rEE > 0.5} s={0.8} rot={-6} /> : undefined}
          objD={rD > 0.02 ? <Plaquinha tipo="NAO" on={rD > 0.5} s={0.8} rot={6} /> : undefined} />
      </g>
      <g filter="url(#t2)">
        <Tia id={`tiaq${n}`} a={ac} x={tx} y={tiaY} s={tiaS} esp ss={[1, resp(ac, 2.4, 0.012)]} expr={expT} vira={0.5} incl={tiaIncl}
          maoD={[mx, my]} maoE={[cx, cy]} carimboRot={carRot} />
      </g>
      {tiaExtra}
      <Interroga a={a} de={tVer + 0.45} ate={tVer + 3} x={tx + 10} y={tiaY - 372 * tiaS - 40} s={0.9} />
      <Interroga a={a} de={tVer + 0.75} ate={tVer + 3} x={ox + 10} y={ovY - 300 * ovS - 40} s={0.85} />
      <CarimboVeredito tipo={PERGUNTAS[n - 1].v} a={a} de={tVer} x={900} y={520} />
    </g>
  );
};
