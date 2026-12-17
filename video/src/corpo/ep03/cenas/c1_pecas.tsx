// Peças da CENA 1 (gancho) do ep. 03 — só desta cena.
//   BoneDisfarce  boné de vigia FALSO que a Infecta usa pra se misturar às Florinhas (cai no tiro)
//   AnjoInfecta   a Infecta "caída": fantasminha translúcido, auréola torta e asinhas — continua marota (gag)
//   PufAnjo       nuvenzinha branca de "puf" quando uma Florinha vira anjinho
//   FumacaBlam    cortina de fumaça rosa-acinzentada que cobre a tela depois do BLAM e se abre pros lados
//   OlhosEscuro   dois olhos acesos no escuro (abrem, piscam, olham) — o "pior" que chega depois
//   Poeira        anel de poeira do pouso (bolinhas que abrem pros lados)
import React from "react";
import { C, Pt, SW, SWD, c01, lerp, mola, saida } from "../../base";
import { h01 } from "../../fx";
import { FLOR_BONE } from "../elenco_flora";
import { Infecta } from "../elenco";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** boné de vigia falso (centro da aba na origem; a copa sobe). `rot` graus. */
export const BoneDisfarce: React.FC<{ rot?: number; s?: number }> = ({ rot = 0, s = 1 }) => (
  <g transform={`rotate(${f1(rot)}) scale(${s})`}>
    {/* aba */}
    <path d="M8 -4 Q52 -12 74 2 Q50 12 6 8 Z" fill={FLOR_BONE.sombra} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
    {/* copa */}
    <path d="M-52 2 C-54 -40 -24 -62 4 -62 C34 -62 58 -40 54 2 Q0 -8 -52 2 Z" fill={FLOR_BONE.cor} stroke={C.linha} strokeWidth={SW * 0.9} strokeLinejoin="round" />
    <path d="M-34 -30 Q-26 -50 -6 -54" fill="none" stroke={FLOR_BONE.brilho} strokeWidth={6} strokeLinecap="round" />
    <circle cx={2} cy={-62} r={6} fill={FLOR_BONE.sombra} stroke={C.linha} strokeWidth={2.6} />
    {/* estrelinha (torta — é falsificada) */}
    <path d="M6 -40 L10 -30 L21 -30 L12 -23 L16 -12 L6 -19 L-4 -12 L0 -23 L-9 -30 L2 -30 Z" fill={FLOR_BONE.estrela} stroke={C.linha} strokeWidth={2.4} strokeLinejoin="round" transform="rotate(14 6 -26)" />
    {/* etiqueta de preço pendurada (disfarce comprado agora) */}
    <path d="M-48 -6 L-62 18" stroke={C.linha} strokeWidth={2} />
    <rect x={-74} y={16} width={24} height={14} rx={3} fill="#fffaf3" stroke={C.linha} strokeWidth={2.2} transform="rotate(-18 -62 23)" />
  </g>
);

/** Infecta anjinho: translúcida, auréola torta, asinhas batendo, sorriso de quem aprontou. Pés na origem. */
export const AnjoInfecta: React.FC<{ a: number; sobe: number; s?: number }> = ({ a, sobe, s = 1 }) => {
  const k = c01(sobe);
  const y = -k * 420;
  const op = 0.78 * (1 - c01((k - 0.7) / 0.3));
  if (op <= 0.01) return null;
  const bat = Math.sin(a * 13) * 16;
  const asa = (lado: number) => (
    <g transform={`translate(${lado * 70} -120) rotate(${f1(lado * (-20 + bat))})`}>
      <path d={`M0 0 C${lado * 30} -40 ${lado * 70} -34 ${lado * 74} -6 C${lado * 56} -4 ${lado * 50} 10 ${lado * 30} 8 C${lado * 20} 16 ${lado * 6} 12 0 0 Z`} fill="#fffaf3" stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
    </g>
  );
  return (
    <g transform={`translate(0 ${f1(y + Math.sin(a * 3.1) * 6)}) scale(${s})`} opacity={f1(op)}>
      {asa(-1)}{asa(1)}
      <Infecta a={a} pose="base" expr="maroto" pisca={1} sombra={false} incl={Math.sin(a * 2.3) * 5} />
      <g transform={`translate(10 -236) rotate(${f1(-16 + Math.sin(a * 4) * 6)})`}>
        <ellipse cx={0} cy={0} rx={44} ry={12} fill="none" stroke={C.linha} strokeWidth={13} />
        <ellipse cx={0} cy={0} rx={44} ry={12} fill="none" stroke="#ffd84a" strokeWidth={7} />
      </g>
    </g>
  );
};

/** "puf" branco quando vira anjinho (t = instante) */
export const PufAnjo: React.FC<{ a: number; t: number; tam?: number; seed?: number }> = ({ a, t, tam = 1, seed = 1 }) => {
  const s = a - t;
  if (s < 0 || s > 0.6) return null;
  const k = saida(c01(s / 0.45)), op = 1 - c01((s - 0.25) / 0.35);
  return (
    <g transform={`scale(${tam})`} opacity={f1(op)}>
      {Array.from({ length: 7 }, (_, i) => {
        const g = (i / 7) * Math.PI * 2 + h01(i, seed) * 0.6, d = 30 + k * 60;
        const r = (22 + 12 * h01(i, seed + 2)) * (1 - 0.5 * k) + 6;
        return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(-90 + Math.sin(g) * d * 0.8)} r={f1(r)} fill="#fffaf3" stroke={C.linhaLonge} strokeWidth={3} />;
      })}
      <circle cx={0} cy={-90} r={f1(34 * (1 - k) + 4)} fill="#fff" />
    </g>
  );
};

/** cortina de fumaça do BLAM: cobre a tela em t e se abre pros lados até t+dur (coordenadas de TELA) */
export const FumacaBlam: React.FC<{ a: number; t: number; dur?: number }> = ({ a, t, dur = 0.55 }) => {
  const s = a - t;
  if (s < 0 || s > dur + 0.1) return null;
  const abre = saida(c01(s / dur));
  const bolas = Array.from({ length: 22 }, (_, i) => {
    const x0 = (i % 11) * 192 - 40 + h01(i, 3) * 80, y0 = i < 11 ? 300 + h01(i, 4) * 160 : 700 + h01(i, 5) * 180;
    const lado = x0 < 960 ? -1 : 1;
    const x = x0 + lado * abre * (700 + h01(i, 6) * 500), y = y0 - abre * 120 * h01(i, 7);
    const r = (240 + 90 * h01(i, 8)) * (1 - 0.25 * abre);
    return [x, y, r] as [number, number, number];
  });
  return (
    <g opacity={f1(1 - c01((s - dur * 0.7) / (dur * 0.4)))}>
      {bolas.map(([x, y, r], i) => <circle key={"l" + i} cx={f1(x)} cy={f1(y)} r={f1(r + 6)} fill={C.linhaLonge} />)}
      {bolas.map(([x, y, r], i) => <circle key={"c" + i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={i % 3 ? "#efdde4" : "#e2c8d2"} />)}
      {bolas.map(([x, y, r], i) => <circle key={"b" + i} cx={f1(x - r * 0.25)} cy={f1(y - r * 0.3)} r={f1(r * 0.45)} fill="#fbf1f4" opacity={0.8} />)}
    </g>
  );
};

/** dois olhos acesos no escuro. `abre` 0…1, `olhar` [-1..1, -1..1], `pisca` 0…1. Centro entre os olhos na origem. */
export const OlhosEscuro: React.FC<{ abre: number; olhar?: Pt; pisca?: number; dist?: number; r?: number; cor?: string; bravo?: number }> = ({
  abre, olhar = [0, 0], pisca = 0, dist = 84, r = 30, cor = "#fff27a", bravo = 1,
}) => {
  const k = c01(abre) * (1 - c01(pisca));
  if (k <= 0.02) return null;
  return (
    <g>
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * dist * 0.5} 0)`}>
          <g filter="url(#glowP)" opacity={0.85}><ellipse cx={0} cy={0} rx={r * 1.35} ry={r * 0.95 * k} fill={cor} /></g>
          <ellipse cx={0} cy={0} rx={r} ry={f1(r * 0.7 * k)} fill={cor} />
          <ellipse cx={f1(olhar[0] * r * 0.4)} cy={f1(olhar[1] * r * 0.25 * k)} rx={r * 0.28} ry={f1(r * 0.42 * k)} fill="#1a0610" />
          {/* pálpebra de cima inclinada pra dentro (cara de mau) */}
          <path d={`M${-r * 1.4} ${f1(-r * 1.0)} L${r * 1.4} ${f1(-r * 1.0)} L${r * 1.4} ${f1(-r * 0.7)} L${-r * 1.4} ${f1(-r * (0.7 - 0.75 * bravo))} Z`}
            fill="#0d0207" transform={`scale(${l} 1)`} />
        </g>
      ))}
    </g>
  );
};

/** anel de poeira no pouso (pés na origem); t = contato */
export const Poeira: React.FC<{ a: number; t: number; tam?: number; seed?: number; cor?: string }> = ({ a, t, tam = 1, seed = 4, cor = "#f7dfe4" }) => {
  const s = a - t;
  if (s < 0 || s > 1.1) return null;
  const k = saida(c01(s / 0.7)), op = 1 - c01((s - 0.4) / 0.7);
  return (
    <g transform={`scale(${tam})`} opacity={f1(op)}>
      {Array.from({ length: 12 }, (_, i) => {
        const lado = i % 2 ? 1 : -1, j = Math.floor(i / 2);
        const x = lado * (60 + k * (120 + j * 46)), y = -18 - j * 8 * k - Math.sin(k * Math.PI) * 30 * h01(i, seed);
        const r = (44 - j * 3) * (0.6 + 0.6 * mola(a, t, 12, 6) * (1 - 0.3 * k));
        return (
          <g key={i}>
            <circle cx={f1(x)} cy={f1(y)} r={f1(r * 1.25)} fill={cor} opacity={0.75} />
            <circle cx={f1(x - r * 0.3)} cy={f1(y - r * 0.35)} r={f1(r * 0.55)} fill="#fff" opacity={0.55} />
          </g>
        );
      })}
    </g>
  );
};

/** lerp de ponto */
export const lp = (p: Pt, q: Pt, t: number): Pt => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
