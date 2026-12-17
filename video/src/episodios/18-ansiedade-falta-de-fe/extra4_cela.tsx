// Ep. 18 — PARTE 4 (só do animador da parte 4): a CELA montada (Paulo no banco, soldado de guarda, corrente entre os
// pulsos, luz dourada na cabeça, pilha de problemas na mesa) + efeitos pequenos (puf, raios, anel de luz).
// Coordenadas = as do PNG celaRomana (R18): Paulo sentado no banco (pés em 700,880), soldado em 1340,880.
import React from "react";
import { Easing } from "remotion";
import { Pt } from "../../estilo/v2/base";
import { amassa, arco, SS } from "../../estilo/dinamica";
import { COR } from "../../estilo/tintaPapel";
import { ir, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { F, S_ } from "./comum";
import { PoeiraFeixe } from "./cenarios";
import { Corrente, Paulo, PilhaProblemas, PosePaulo, PoseSoldado, pulsoPaulo, pulsoSoldado, RaioLuz, Soldado } from "./elenco";

type N = React.ReactNode;
export const c01 = (x: number) => Math.min(1, Math.max(0, x));
const rad = (g: number) => (g * Math.PI) / 180;
/** gira um ponto (graus, sentido do SVG) */
export const gira = (p: Pt, g: number): Pt => [p[0] * Math.cos(rad(g)) - p[1] * Math.sin(rad(g)), p[0] * Math.sin(rad(g)) + p[1] * Math.cos(rad(g))];

// ------------------------------------------------------------------ posições na cela
export const PAU = { x: 700, y: 880, s: 1.6 } as const;
export const SOL = { x: 1340, y: 880, s: 1.4 } as const;
/** centro do rosto do Paulo (sentado) em coordenadas de tela */
export const ROSTO_P: Pt = [PAU.x, PAU.y - 374];
/** respiração (pivô nos pés) */
export const resp = (a: number, f = 2.1, amt = 0.011, fase = 0): [number, number] => {
  const s = Math.sin(a * f + fase);
  return [1 - amt * 0.35 * s, 1 + amt * s];
};

export type CelaPaulo = { pose?: PosePaulo; expr?: "calmo" | "sorri" | "espanto" | "olhos-fechados" | "firme" | "triste"; vira?: number; incl?: number; escreve?: number; dy?: number };
export type CelaSoldado = { pose?: PoseSoldado; dx?: number; rot?: number; expr?: "calmo" | "sorri" | "espanto" | "olhos-fechados" | "firme"; semPiscar?: boolean; piscar?: boolean };
export type CelaProps = {
  a: number;
  bg?: string;
  paulo?: CelaPaulo;
  soldado?: CelaSoldado | false;
  /** corrente visível 0..1 (some no puf) */
  corrente?: number;
  folga?: number;
  balanco?: number;
  /** luz dourada envolvendo a cabeça do Paulo 0..1 */
  luz?: number;
  /** luz calma vinda da janela sobre o Paulo (fecho) 0..1 */
  calma?: number;
  /** a pilha de problemas cai na mesa: tempo do pouso (undefined = sem pilha) */
  pilhaEm?: number;
  atras?: N;
  frente?: N;
};

/** pulso do Paulo (corrente) em tela */
export const pulsoP = (a: number, pose: PosePaulo = "escreve"): Pt => {
  const p = pulsoPaulo(pose), [sx, sy] = resp(a);
  return [PAU.x + p[0] * PAU.s * sx, PAU.y + p[1] * PAU.s * sy];
};
/** pulso do soldado (corrente) em tela */
export const pulsoS = (a: number, so: CelaSoldado = {}): Pt => {
  const pose = so.pose ?? "guarda";
  let p = pulsoSoldado(pose);
  if (pose === "espia") p = gira(p, -7);
  const [sx, sy] = resp(a, 1.8, 0.008, 1.3);
  p = gira([p[0] * sx * SOL.s, p[1] * sy * SOL.s], so.rot ?? 0);
  return [SOL.x + (so.dx ?? 0) + p[0], SOL.y + p[1]];
};

/** anel/aura de luz dourada em volta de uma cabeça (centro c, raio r); k 0..1 acende, fecha 0..1 = o anel se fecha como um escudo */
export const AuraCabeca: React.FC<{ a: number; c: Pt; r?: number; k: number; fecha?: number }> = ({ a, c, r = 120, k, fecha = 0 }) => {
  if (k <= 0) return null;
  const pul = 0.9 + 0.1 * Math.sin(a * 3);
  const L = 2 * Math.PI * r * 1.12;
  return (
    <g opacity={c01(k * 1.4)}>
      <Brilho cx={c[0]} cy={c[1]} rx={r * 2.3 * (0.7 + 0.3 * k)} ry={r * 2.1 * (0.7 + 0.3 * k)} cor="#fff1c4" op={0.75 * pul} />
      <g transform={`translate(${c[0]} ${c[1]}) rotate(${a * 40})`}>
        <ellipse rx={r * 1.12} ry={r * 1.04} fill="none" stroke="#f3c95a" strokeWidth={7} strokeDasharray={`${L * 0.06} ${L * 0.03}`} opacity={0.85 * k} />
      </g>
      {fecha > 0 && (
        <g transform={`translate(${c[0]} ${c[1]})`}>
          <ellipse rx={r * 1.25} ry={r * 1.16} fill="none" stroke={COR.tinta} strokeWidth={13} strokeDasharray={`${L * 1.12 * fecha} ${L * 2}`} transform="rotate(-90)" opacity={0.55} />
          <ellipse rx={r * 1.25} ry={r * 1.16} fill="none" stroke="#fbe08a" strokeWidth={8} strokeDasharray={`${L * 1.12 * fecha} ${L * 2}`} transform="rotate(-90)" />
        </g>
      )}
      {[0, 1, 2, 3, 4].map((i) => {
        const g = a * 0.9 + i * 1.26, R = r * (1.35 + 0.1 * Math.sin(a * 2 + i));
        const x = c[0] + Math.cos(g) * R, y = c[1] + Math.sin(g) * R * 0.9, s = (8 + 6 * Math.abs(Math.sin(a * 3 + i))) * k;
        return <path key={i} d={`M${x} ${y - s} Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y} Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s} Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y} Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s} Z`} fill="#fff7d8" stroke="#c99538" strokeWidth={1.8} />;
      })}
    </g>
  );
};

/** nuvenzinhas de "puf" em vários pontos (algo some ou aparece) */
export const Puf: React.FC<{ a: number; de: number; pts: Pt[]; r?: number; dur?: number }> = ({ a, de, pts, r = 34, dur = 0.55 }) => {
  const p = (a - de) / dur;
  if (p < 0 || p >= 1) return null;
  const e = Easing.out(Easing.cubic)(p);
  return (
    <g opacity={1 - p * p} fill="#f6edd8" stroke={COR.tinta} strokeWidth={3.2}>
      {pts.map(([x, y], i) => (
        <g key={i}>
          {[0, 1, 2, 3].map((j) => {
            const g = j * 1.57 + i * 0.7;
            return <circle key={j} cx={x + Math.cos(g) * r * 0.9 * e} cy={y + Math.sin(g) * r * 0.7 * e - 12 * e} r={r * (0.45 + 0.4 * e) * (1 - 0.35 * p)} />;
          })}
        </g>
      ))}
    </g>
  );
};

/** a cela inteira, viva */
export const Cela: React.FC<CelaProps> = ({ a, bg, paulo = {}, soldado = {}, corrente = 1, folga = 92, balanco = 0, luz = 0, calma = 0, pilhaEm, atras, frente }) => {
  const pose = paulo.pose ?? "escreve";
  const rp = resp(a);
  const so = soldado || {};
  const sp = resp(a, 1.8, 0.008, 1.3);
  const pp = pulsoP(a, pose), ps = pulsoS(a, so);
  const temC = corrente > 0.02 && soldado !== false;
  // pilha de problemas caindo na mesa
  let pilha: N = null;
  if (pilhaEm !== undefined && a > pilhaEm - 0.35) {
    const [x, y, ang] = arco(a, pilhaEm - 0.35, pilhaEm, [1010, 260], [1030, 706], 40, Easing.in(Easing.quad));
    const ss = amassa(a, [pilhaEm], 0.22, 0.34);
    pilha = <g transform={`translate(${x} ${y}) rotate(${a < pilhaEm ? (ang - 90) * 0.1 : 0})`} filter="url(#t2)"><SS s={ss}><PilhaProblemas w={250} a={a} /></SS></g>;
  }
  return (
    <>
      <F n="celaRomana" style={bg ? { filter: bg } : undefined} />
      <S_ tinta={false}>
        <PoeiraFeixe a={a} />
        {calma > 0 && <g transform={`translate(${PAU.x + 20} ${PAU.y - 60})`}><RaioLuz id="r4calma" a={a} k={calma} w={420} h={820} topo={150} /></g>}
        {luz > 0 && <g transform={`translate(${ROSTO_P[0]} ${ROSTO_P[1] + 70})`}><RaioLuz id="r4luz" a={a} k={luz} w={330} h={640} topo={120} /></g>}
        {atras}
        {soldado !== false && (
          <g transform={`translate(${SOL.x + (so.dx ?? 0)} ${SOL.y}) rotate(${so.rot ?? 0}) scale(${SOL.s})`} filter="url(#t2)">
            <SS s={sp}><Soldado id="s4" pose={so.pose ?? "guarda"} a={a} algema={temC && corrente > 0.5} expr={so.expr} piscar={so.piscar ?? (so.semPiscar ? false : pisca(a, 3))} /></SS>
          </g>
        )}
        {luz > 0 && <AuraCabeca a={a} c={[ROSTO_P[0], ROSTO_P[1] + 6]} r={118} k={luz} />}
        <g transform={`translate(${PAU.x} ${PAU.y + (paulo.dy ?? 0)}) scale(${PAU.s})`} filter="url(#t2)">
          <SS s={rp}>
            <Paulo id="p4" pose={pose} a={a} escreve={paulo.escreve ?? 0.6} algema={temC && corrente > 0.5} assento="nenhum" expr={paulo.expr}
              vira={paulo.vira ?? 0} incl={paulo.incl ?? 0} piscar={pisca(a, 7)} />
          </SS>
        </g>
        {pilha}
        {temC && <g filter="url(#t2)" opacity={corrente}><Corrente de={pp} ate={ps} folga={folga} balanco={balanco} elo={30} algemas={false} /></g>}
        {frente}
      </S_>
    </>
  );
};

/** fade de luz dourada cobrindo a tela (transição) */
export const FlashOuro: React.FC<{ k: number }> = ({ k }) => (k > 0 ? <rect x={-100} y={-100} width={2120} height={1280} fill="#fff4cf" opacity={c01(k)} /> : null);
void ir;
