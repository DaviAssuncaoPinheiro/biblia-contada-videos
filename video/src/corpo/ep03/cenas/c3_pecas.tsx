// CENA 3 · O MASSACRE — peças auxiliares (só desta cena). Nada aqui é reaproveitado dos eps. 01/02.
import React from "react";
import { C, Massa, SW, c01, lerp, saida } from "../../base";
import { h01, hE, mistura } from "../../fx";
import { REPORTER_CORES } from "../elenco";

const n1 = (v: number) => Math.round(v * 10) / 10;

/** k do CarimboTexto (0–0,42 desce, 0,42 bate, depois sobe) para bater EXATAMENTE em `t` (s). null = ainda não entrou. */
export const kCarimbo = (a: number, t: number, desce = 0.28, sobe = 0.6) => {
  if (a < t - desce) return null;
  if (a < t) return (0.42 * (a - (t - desce))) / desce;
  return Math.min(1, 0.42 + (0.58 * (a - t)) / sobe);
};

/** poeirinha de tombo (nuvenzinhas que abrem e somem) — origem no chão */
export const PoeiraTombo: React.FC<{ a: number; t: number; tam?: number; seed?: number; cor?: string }> = ({ a, t, tam = 1, seed = 1, cor = "#fff3ee" }) => {
  const s = a - t;
  if (s < 0 || s > 0.7) return null;
  const p = saida(c01(s / 0.7));
  return (
    <g opacity={n1(1 - p * p)}>
      {Array.from({ length: 7 }, (_, i) => {
        const g = Math.PI * (1.05 + (0.9 * i) / 6) + hE(i, seed, -0.15, 0.15);
        const d = (30 + 90 * p) * tam * hE(i, seed + 1, 0.7, 1.2);
        const r = (16 + 22 * p) * tam * hE(i, seed + 2, 0.7, 1.1) * (1 - 0.4 * p);
        return <circle key={i} cx={n1(Math.cos(g) * d)} cy={n1(Math.sin(g) * d * 0.45 - 8 * tam)} r={n1(r)} fill={cor} stroke={C.linha} strokeWidth={3.2 * tam} />;
      })}
    </g>
  );
};

/** "puf" de virar anjinho: anel branco + estrelinhas de 4 pontas (fofo) — origem no centro */
export const PufAnjo: React.FC<{ a: number; t: number; tam?: number; seed?: number }> = ({ a, t, tam = 1, seed = 3 }) => {
  const s = a - t;
  if (s < 0 || s > 0.55) return null;
  const p = c01(s / 0.55), e = saida(p);
  const quatro = (r: number) => `M0 ${-r} Q${r * 0.15} ${-r * 0.15} ${r} 0 Q${r * 0.15} ${r * 0.15} 0 ${r} Q${-r * 0.15} ${r * 0.15} ${-r} 0 Q${-r * 0.15} ${-r * 0.15} 0 ${-r} Z`;
  return (
    <g>
      <circle r={n1((30 + 70 * e) * tam)} fill="none" stroke="#fffaf3" strokeWidth={n1(12 * tam * (1 - p))} opacity={n1(1 - p)} />
      {Array.from({ length: 5 }, (_, i) => {
        const g = (i / 5) * Math.PI * 2 + h01(i, seed) * 0.8, d = (20 + 80 * e) * tam;
        const r = 14 * tam * Math.sin(Math.PI * c01(p * 1.3));
        return r > 0.5 ? (
          <g key={i} transform={`translate(${n1(Math.cos(g) * d)} ${n1(Math.sin(g) * d - 20 * e * tam)}) rotate(${n1(p * 90)})`}>
            <path d={quatro(r)} fill="#fff7c2" stroke={C.linha} strokeWidth={2.6 * tam} strokeLinejoin="round" />
          </g>
        ) : null;
      })}
    </g>
  );
};

/** anéis de "bullet time" que ficam pra trás do projétil (origem = onde o anel nasceu; o eixo do voo é +x) */
export const AnelBala: React.FC<{ idade: number; tam?: number }> = ({ idade, tam = 1 }) => {
  if (idade < 0 || idade > 0.9) return null;
  const p = idade / 0.9;
  const rx = (10 + 26 * saida(p)) * tam, ry = (30 + 70 * saida(p)) * tam;
  return (
    <g opacity={n1((1 - p) * 0.85)}>
      <ellipse rx={n1(rx)} ry={n1(ry)} fill="none" stroke={C.linha} strokeWidth={n1(7 * tam * (1 - p * 0.6))} />
      <ellipse rx={n1(rx)} ry={n1(ry)} fill="none" stroke="#fffaf3" strokeWidth={n1(3.4 * tam * (1 - p * 0.6))} />
    </g>
  );
};

/** tarjas de cinema (bullet time): k 0…1 entra; altura em px de tela */
export const TarjaCinema: React.FC<{ k: number; h?: number }> = ({ k, h = 74 }) => {
  if (k <= 0.001) return null;
  const hh = h * saida(c01(k));
  return (
    <g pointerEvents="none">
      <rect x={0} y={0} width={1920} height={n1(hh)} fill="#14040b" />
      <rect x={0} y={n1(1080 - hh)} width={1920} height={n1(hh)} fill="#14040b" />
    </g>
  );
};

/** capacete PRESS do Glóbi solto na mão (réplica do acessório do ep. 03, sem os óculos).
 *  Origem = meio da borda de baixo; ~226 de largura × 100 de altura (escala do Glóbi). */
export const CapacetePressSolto: React.FC<{ rot?: number; s?: number }> = ({ rot = 0, s = 1 }) => {
  const K = REPORTER_CORES;
  const L = 113, ry = 105, base = 0, topo = -ry * 0.9;
  const d = `M${-L} ${base} C${-L} ${n1(topo + ry * 0.2)} ${-L * 0.5} ${n1(topo)} 0 ${n1(topo)} C${L * 0.5} ${n1(topo)} ${L} ${n1(topo + ry * 0.2)} ${L} ${base} Q0 ${n1(base - ry * 0.16)} ${-L} ${base} Z`;
  const fy = base - ry * 0.17;
  return (
    <g transform={`rotate(${n1(rot)}) scale(${s})`}>
      <path d={`M${L - 6} -4 Q${L + 8} 40 ${L - 10} 70`} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${L - 6} -4 Q${L + 8} 40 ${L - 10} 70`} fill="none" stroke="#6b5a3a" strokeWidth={4} strokeLinecap="round" />
      <Massa d={d} cor={K.capacete} sombra={K.capaceteS} luz={12} brilho={[-L * 0.5, topo + ry * 0.28, L * 0.22, ry * 0.1, -25]} corBrilho={K.capaceteB} opBrilho={0.85}>
        <path d={`M${-L} ${n1(fy - 12)} Q0 ${n1(fy - 12 - ry * 0.12)} ${L} ${n1(fy - 12)} L${L} ${n1(fy + 12)} Q0 ${n1(fy + 12 - ry * 0.12)} ${-L} ${n1(fy + 12)} Z`} fill={K.faixa} />
      </Massa>
      <path d={`M${-L} ${base} Q0 ${n1(base - ry * 0.16)} ${L} ${base}`} fill="none" stroke={C.linha} strokeWidth={SW} />
      <text x={0} y={n1(fy + 8 - ry * 0.06)} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={22} letterSpacing={3} fill={C.linha}>PRESS</text>
    </g>
  );
};

/** lágrima fofa (gota azul-clara descendo) — origem no canto do olho; p 0…1 */
export const Lagrima: React.FC<{ p: number; tam?: number }> = ({ p, tam = 1 }) => {
  if (p <= 0 || p >= 1) return null;
  const y = lerp(0, 60, p) * tam, s = Math.min(1, p * 4) * tam;
  return (
    <g transform={`translate(0 ${n1(y)}) scale(${n1(s * 100) / 100})`} opacity={n1(1 - c01((p - 0.8) / 0.2))}>
      <path d="M0 -12 C5 -4 8 1 8 6 A8 8 0 0 1 -8 6 C-8 1 -5 -4 0 -12 Z" fill={mistura("#bfeaff", "#ffffff", 0.2)} stroke={C.linha} strokeWidth={2.6} strokeLinejoin="round" />
      <ellipse cx={-2.5} cy={4} rx={2} ry={3} fill="#fff" />
    </g>
  );
};
