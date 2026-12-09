// Regras de movimento (claude/dinamica.md) em código. Tudo é função do tempo `a` (segundos) — nada de estado.
//   acao     antecipação → disparo → passa do ponto → assenta (o movimento-padrão de qualquer gesto importante)
//   amassa   squash & stretch no contato (pouso, batida); preserva volume
//   estica   stretch pela velocidade, no eixo do movimento
//   congela  hit-stop: o tempo LOCAL do elemento para N quadros no impacto (o áudio segue)
//   tremor   tremida de câmera que decai, depois de um impacto
//   arco     trajetória em parábola (nunca linha reta) + ângulo da tangente
//   balanco  movimento secundário (overlap): orelha, rabo, manto oscilam e assentam depois do corpo
//   <SS>, <QuadroImpacto>, <Rastro>, <Velocidade>  — os componentes que aplicam isso na tela
import React from "react";
import { Easing } from "remotion";
import { COR } from "./tintaPapel";

const FPS = 30;
const T_ = COR.tinta;
const c01 = (x: number) => Math.min(1, Math.max(0, x));

export type OpAcao = { prep?: number; dur?: number; recuo?: number; sobra?: number; assenta?: number };
/** Gesto com as 4 fases. `t` = instante do disparo (o "golpe", ancorado na palavra). v0 → v1.
 *  prep: antecipação (s) antes de t, recuando `recuo`×(v1−v0) · dur: disparo rápido · sobra: passa do alvo e assenta em `assenta` s. */
export const acao = (a: number, t: number, v0: number, v1: number, o: OpAcao = {}) => {
  const { prep = 0.22, dur = 0.12, recuo = 0.15, sobra = 0.12, assenta = 0.4 } = o;
  const d = v1 - v0;
  if (a < t - prep) return v0;
  if (a < t) return v0 - d * recuo * Easing.out(Easing.quad)(c01((a - (t - prep)) / prep));
  if (a < t + dur) return v0 - d * recuo + d * (1 + recuo + sobra) * Easing.in(Easing.quad)(c01((a - t) / dur));
  const s = (a - t - dur) / assenta;
  return v1 + d * sobra * Math.exp(-4 * s) * Math.cos(s * Math.PI * 1.6);
};

/** Squash no contato: [sx, sy] (pivô nos pés). Cada contato amassa `amt` e volta com uma oscilação curta. */
export const amassa = (a: number, contatos: number[], amt = 0.22, dur = 0.34): [number, number] => {
  let sy = 1;
  for (const c of contatos) if (a >= c && a < c + dur) { const s = (a - c) / dur; sy -= amt * Math.exp(-4.5 * s) * Math.cos(s * Math.PI * 2.4); }
  return [1 + (1 - sy) * 0.9, sy];
};

/** Stretch pela velocidade (px/s): [ao longo, transversal]. */
export const estica = (vel: number, k = 0.00035, max = 0.4): [number, number] => {
  const e = Math.min(max, Math.abs(vel) * k);
  return [1 + e, 1 / (1 + e * 0.8)];
};
/** velocidade numérica de uma função de posição (px/s) */
export const veloc = (f: (a: number) => number, a: number) => (f(a + 0.5 / FPS) - f(a - 0.5 / FPS)) * FPS;

/** Hit-stop: devolve o tempo local do elemento, parado `n` quadros a cada impacto (depois segue com o atraso). */
export const congela = (a: number, hits: number[], n = 5) =>
  a - hits.reduce((s, h) => s + (a > h ? Math.min(a - h, n / FPS) : 0), 0);
/** está dentro de algum hit-stop? */
export const parado = (a: number, hits: number[], n = 5) => hits.some((h) => a >= h && a < h + n / FPS);

/** Tremida de câmera [dx, dy] que decai depois de cada impacto. */
export const tremor = (a: number, hits: number[], amp = 16, dur = 0.4): [number, number] => {
  let x = 0, y = 0;
  for (const h of hits) if (a >= h && a < h + dur) {
    const s = (a - h) / dur, k = amp * (1 - s) * (1 - s);
    x += k * Math.sin((a - h) * 83); y += k * 0.7 * Math.cos((a - h) * 61);
  }
  return [x, y];
};

/** Trajetória em arco de p0 a p1 entre t0 e t1, com altura `h` (px, para cima). Devolve [x, y, ângulo°]. */
export const arco = (a: number, t0: number, t1: number, p0: [number, number], p1: [number, number], h: number, ease = (x: number) => x): [number, number, number] => {
  const p = ease(c01((a - t0) / (t1 - t0)));
  const x = p0[0] + (p1[0] - p0[0]) * p, y = p0[1] + (p1[1] - p0[1]) * p - 4 * h * p * (1 - p);
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1] - 4 * h * (1 - 2 * p);
  return [x, y, (Math.atan2(dy, dx) * 180) / Math.PI];
};

/** Movimento secundário: oscilação amortecida depois de cada evento (para rabo, orelha, manto, objeto pendurado). */
export const balanco = (a: number, eventos: number[], amp = 8, freq = 2.2, amort = 3.5) =>
  eventos.reduce((s, e) => (a >= e ? s + amp * Math.exp(-amort * (a - e)) * Math.sin((a - e) * Math.PI * 2 * freq) : s), 0);

/** Aplica squash/stretch com pivô (px, py) e eixo `ang` (graus; 0 = vertical). */
export const SS: React.FC<{ s: [number, number]; px?: number; py?: number; ang?: number; children: React.ReactNode }> = ({ s, px = 0, py = 0, ang = 0, children }) => (
  <g transform={`translate(${px} ${py}) rotate(${ang}) scale(${s[0]} ${s[1]}) rotate(${-ang}) translate(${-px} ${-py})`}>{children}</g>
);

/** Quadro de impacto: 2 quadros de estouro de tinta no ponto do golpe (no lugar de fade). */
export const QuadroImpacto: React.FC<{ a: number; t: number; x: number; y: number; r?: number }> = ({ a, t, x, y, r = 260 }) => {
  const f = Math.floor((a - t) * FPS);
  if (f < 0 || f > 2) return null;
  const n = 14;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const ang = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.42 : r * (0.85 + 0.3 * ((i * 37) % 7) / 7);
    return `${x + Math.cos(ang) * rr},${y + Math.sin(ang) * rr}`;
  }).join(" ");
  return f === 0 ? (
    <g><polygon points={pts} fill={T_} /><circle cx={x} cy={y} r={r * 0.3} fill={COR.papelClaro} /></g>
  ) : (
    <g stroke={T_} strokeWidth={f === 1 ? 14 : 7} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => { const g = (i / n) * Math.PI * 2; return <line key={i} x1={x + Math.cos(g) * r * 0.55} y1={y + Math.sin(g) * r * 0.55} x2={x + Math.cos(g) * r * (1.05 + 0.15 * f)} y2={y + Math.sin(g) * r * (1.05 + 0.15 * f)} />; })}
    </g>
  );
};

/** Rastro (smear) de um objeto rápido: posições dos últimos quadros → faixa de tinta afinando. */
export const Rastro: React.FC<{ pos: (a: number) => [number, number]; a: number; n?: number; larg?: number; cor?: string; min?: number }> = ({ pos, a, n = 6, larg = 60, cor = T_, min = 60 }) => {
  const ps = Array.from({ length: n }, (_, i) => pos(a - i / FPS));
  const L = Math.hypot(ps[0][0] - ps[n - 1][0], ps[0][1] - ps[n - 1][1]);
  if (L < min) return null; // só aparece quando anda rápido
  return (
    <g opacity={0.55} strokeLinecap="round" fill="none" stroke={cor}>
      {ps.slice(1).map((p, i) => <line key={i} x1={ps[i][0]} y1={ps[i][1]} x2={p[0]} y2={p[1]} strokeWidth={larg * (1 - i / n)} />)}
    </g>
  );
};

/** Linhas de velocidade/grito em volta de um ponto (ex.: boca gritando), tremendo a cada quadro. */
export const Velocidade: React.FC<{ a: number; de: number; ate: number; x: number; y: number; r?: number; n?: number; abre?: number }> = ({ a, de, ate, x, y, r = 120, n = 9, abre = 70 }) => {
  if (a < de || a > ate) return null;
  const f = Math.floor(a * FPS);
  return (
    <g stroke={T_} strokeWidth={6} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const g = ((-abre / 2 + (abre * i) / (n - 1)) * Math.PI) / 180, j = ((f * 7 + i * 13) % 5) * 6;
        return <line key={i} x1={x + Math.cos(g) * (r + j)} y1={y + Math.sin(g) * (r + j)} x2={x + Math.cos(g) * (r + 70 + j)} y2={y + Math.sin(g) * (r + 70 + j)} />;
      })}
    </g>
  );
};
