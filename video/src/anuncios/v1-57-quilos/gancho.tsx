// Anúncio V1 — GANCHO (H1 + H2, 0 → H3), estilo mascote v2 / Tinta e Papel.
// G1 quadro 0: Golias em close + placa "A COURAÇA DE GOLIAS PESAVA [?? KG]" · G2 balança de ponteiro, HIT em "quilos"
// G3 Bíblia aberta + lupa · G4 Carneiro confuso · G5 balança de pratos com 5.000 siclos, HIT em "cinco", carimbo 1 SM 17:5.
import React from "react";
import { tremor, amassa } from "../../estilo/dinamica";
import { Quadro, Seta } from "../../stories/01-site/comum";
import { COR, FONTE, w, T, ir, pk, c01, mix, f1, hs, eo, ei, suave, empurra, pulinho } from "./comum";
import type { Plano, Pt } from "./comum";
import {
  GoliasBusto, Couraca, BalancaPonteiro, BalancaPratos, PilhaSiclos, Siclo, BibliaGrande, BIBLIA_ALVO, Lupa, CarimboRef,
  CeuEla, Poeira, Brilhos4, Impacto,
} from "./elenco";

const L = "#3b2416";
// ================================================================== TEMPOS
export const G = {
  couraca: w("H1", "couraça"), cinq: w("H1", "cinquenta"), quilos: w("H1", "quilos"),
  ta: T.H2, escrito: w("H2", "escrito"), biblia: w("H2", "Bíblia"),
  cinco: w("H2", "cinco"), siclos: w("H2", "siclos"), bronze: w("H2", "bronze"),
};
const C1 = G.cinq - 0.04; // corte G1 → G2
const C2 = G.ta - 0.03; // G2 → G3
const C4 = G.cinco - 0.08; // G3 → G5
/** a lupa entra na palavra "Bíblia" e para na linha escondida */
const LUPA = G.biblia - 0.12;
export const FIM_GANCHO = T.P1 - 0.04;

// ================================================================== PLACA "A COURAÇA DE GOLIAS / PESAVA [?? KG]"
/** número que aparece na caixinha: "??" até começar a rolar, dígitos girando, e 57 cravado no "quilos" */
const numeroPlaca = (a: number) => {
  if (a < C1) return { txt: "??", fase: 0 };
  if (a < G.quilos) { const f = Math.floor(a * 30 / 2); return { txt: String(10 + Math.floor(hs(f, 4) * 89)), fase: 1 }; }
  return { txt: "57", fase: 2 };
};
export const PlacaPeso: React.FC<{ a: number; y?: number; s?: number }> = ({ a, y = 506, s = 1 }) => {
  const Wd = 900, H = 232;
  const card = `M${-Wd / 2 - 6} ${-H / 2 + 5} L${Wd / 2 + 2} ${-H / 2 - 5} L${Wd / 2 + 8} ${H / 2 + 2} L${-Wd / 2 - 2} ${H / 2 + 8} Z`;
  const { txt, fase } = numeroPlaca(a);
  const crava = fase === 2 ? c01((a - G.quilos) / 0.28) : 0;
  const popN = fase === 2 ? 1 + 0.35 * Math.sin(Math.PI * crava) : fase === 1 ? 1 : 1 + 0.06 * Math.sin(a * 6);
  const [sx, sy] = amassa(a, [G.quilos], 0.16, 0.3);
  const bx = 128, by = 52, bw = 330, bh = 112;
  const flash = fase === 2 ? Math.max(0, 1 - (a - G.quilos) / 0.6) : 0;
  return (
    <g transform={`translate(540 ${y}) scale(${f1(s)}) rotate(-2) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`}>
      <g filter="url(#tintaFixa)">
        <path d={card} fill={COR.tinta} opacity={0.26} transform="translate(9 13)" />
        <path d={card} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
        <text x={0} y={-30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={COR.tinta} letterSpacing={1.5}>A COURAÇA DE GOLIAS</text>
        <text x={bx - bw / 2 - 26} y={by + 28} textAnchor="end" fontFamily={FONTE.titulo} fontSize={84} fill={COR.tinta} letterSpacing={1.5}>PESAVA</text>
      </g>
      <g transform={`translate(${bx} ${by})`}>
        {flash > 0 && <ellipse rx={bw * 0.75} ry={bh * 1.1} fill="#ffe08a" opacity={0.7 * flash} filter="url(#bri2)" />}
        <g filter="url(#tintaFixa)">
          <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={22} fill={fase === 2 ? "#fff0bf" : "#fffaf0"} stroke={COR.tinta} strokeWidth={7} />
        </g>
        <g transform={`scale(${f1(popN)})`}>
          <text x={-6} y={30} textAnchor="end" fontFamily={FONTE.titulo} fontSize={92} fill={fase === 0 ? "#e2a72e" : fase === 2 ? COR.verm : COR.tinta}
            stroke={fase === 0 ? L : "none"} strokeWidth={fase === 0 ? 6 : 0} style={{ paintOrder: "stroke" }}
            transform={fase === 1 ? `translate(0 ${f1(((a * 30) % 2) * 6 - 3)})` : undefined}>{txt}</text>
          <text x={14} y={30} textAnchor="start" fontFamily={FONTE.titulo} fontSize={84} fill={COR.tinta}>KG</text>
        </g>
        <Brilhos4 a={a} t={G.quilos} r={190} />
      </g>
    </g>
  );
};

// ================================================================== G1 — QUADRO 0: Golias em close
const GOLIAS_Q0 = { x: 540, pes: 2212, s: 4.1 };
export const CenaG1: React.FC<{ a: number }> = ({ a }) => {
  const bufa = a > 0.62 && a < 1.3 ? c01((a - 0.62) / 0.6) : 0;
  return (
    <g>
      <CeuEla a={a} id="g1c" sol={[560, 930]} />
      <Poeira a={a} n={36} y0={500} y1={1900} />
      <g transform={`translate(${GOLIAS_Q0.x} ${GOLIAS_Q0.pes}) scale(${GOLIAS_Q0.s})`}>
        <GoliasBusto a={a} id="g1g" expr="bravo" bufa={bufa} brilho={ir(a, 0.15, 1.35, 0, 1, (v) => v)} olhar={[0, 1]} />
      </g>
      <Poeira a={a + 3} n={14} y0={1100} y1={1950} cor="#f6d7a8" seed={7} />
    </g>
  );
};
/** etiqueta "COURAÇA" com seta para o peito (HUD) */
const EtiquetaCouraca: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => {
  if (k <= 0.001) return null;
  return (
    <g opacity={k}>
      <Seta x0={850} y0={1070} x1={690} y1={1330} curva={-0.35} k={1} sw={13} />
      <g transform={`translate(860 1000) rotate(${f1(5 + Math.sin(a * 2) * 1.2)}) scale(${f1(k)})`} filter="url(#tintaFixa)">
        <path d="M-150 -44 L150 -50 L156 42 L-146 48 Z" fill={COR.tinta} opacity={0.25} transform="translate(7 10)" />
        <path d="M-150 -44 L150 -50 L156 42 L-146 48 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
        <text x={2} y={20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.verm} letterSpacing={3}>COURAÇA</text>
      </g>
    </g>
  );
};
const PLANO_G1: Plano = {
  de: 0, mundo: "tinta",
  cam: empurra(1.0, 1.07, 540, 1010, 540, 1040),
  cena: (a) => <CenaG1 a={a} />,
  hud: (a) => <><EtiquetaCouraca a={a} /><PlacaPeso a={a} /></>,
};

// ================================================================== G2 — balança de ponteiro (HIT em "quilos")
const CAI = C1 + 0.02, POUSA = CAI + 0.18;
const kgAgulha = (a: number) => {
  if (a < POUSA) return 0;
  if (a < G.quilos) { const u = a - POUSA; return 57 - 57 * Math.exp(-2.1 * u) * Math.cos(8.5 * u); }
  return 57 + 1.6 * Math.exp(-7 * (a - G.quilos)) * Math.sin(34 * (a - G.quilos));
};
const estica = (a: number) => {
  if (a < POUSA) return 0;
  const u = a - POUSA;
  return 46 + 34 * Math.exp(-3.5 * u) * Math.cos(13 * u) + (a > G.quilos ? 10 * Math.exp(-6 * (a - G.quilos)) * Math.cos(20 * (a - G.quilos)) : 0);
};
const DIAL = { x: 540, y: 716, s: 0.86 };
export const CenaG2: React.FC<{ a: number }> = ({ a }) => {
  const e = estica(a);
  const hookY = DIAL.y + (190 + 30 + 58 + e) * DIAL.s; // ponto onde a alça encaixa
  const hookX = DIAL.x - 20 * DIAL.s;
  const queda = a < POUSA ? -900 * Math.pow(1 - c01((a - CAI) / (POUSA - CAI)), 2) : 0;
  const u = Math.max(0, a - POUSA);
  const balanco = 5 * Math.exp(-1.8 * u) * Math.sin(5.5 * u) + (a > G.quilos ? 2.2 * Math.exp(-4 * (a - G.quilos)) * Math.sin(9 * (a - G.quilos)) : 0);
  const sC = 2.1, gY = -282;
  return (
    <g>
      <CeuEla a={a} id="g2c" sol={[300, 620]} morros />
      <Poeira a={a} n={26} y0={400} y1={1900} />
      <g transform={`translate(${DIAL.x} ${DIAL.y}) scale(${DIAL.s})`}>
        <BalancaPonteiro kg={kgAgulha(a)} estica={e} marca57={c01((a - G.quilos) / 0.2)} />
      </g>
      <g transform={`translate(${f1(hookX)} ${f1(hookY + queda)}) rotate(${f1(balanco)}) scale(${sC}) translate(0 ${-gY})`}>
        <Couraca id="g2co" ganchoY={gY} brilho={ir(a, G.quilos, G.quilos + 0.5, 0, 1, (v) => v)} />
      </g>
      <g transform={`translate(${f1(hookX)} ${f1(hookY + (-gY - 136) * sC)})`}><Impacto a={a} t={G.quilos} rx={300} ry={290} /></g>
    </g>
  );
};
const PLANO_G2: Plano = {
  de: C1, mundo: "tinta",
  cam: (a) => [ir(a, C1, C2, 1.06, 1.0, (v) => v) + 0.05 * Math.exp(-5 * Math.max(0, a - G.quilos)) * (a > G.quilos ? 1 : 0), 540, 1000],
  cena: (a) => <CenaG2 a={a} />,
  hud: (a) => <PlacaPeso a={a} y={486} s={0.86} />,
  congela: [G.quilos],
  tremor: (a) => tremor(a, [G.quilos], 20, 0.38),
};

// ================================================================== G3 — "Tá escrito na Bíblia. Só que escondido numa medida…"
const BIB = { x: 540, y: 1040, s: 1.0 };
const LENTE_FORA: Pt = [1300, 1500];
const lentePos = (a: number): Pt => {
  const k = suave(c01((a - LUPA) / 0.4));
  const alvo: Pt = [BIB.x + BIBLIA_ALVO[0] * BIB.s, BIB.y + BIBLIA_ALVO[1] * BIB.s];
  const derrapa = 12 * Math.sin((a - LUPA - 0.4) * 9) * c01((a - LUPA - 0.4) / 0.1) * Math.exp(-5 * Math.max(0, a - LUPA - 0.4));
  return [mix(LENTE_FORA[0], alvo[0], k) + derrapa, mix(LENTE_FORA[1], alvo[1], k)];
};
const Mesa: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#8f5f3c" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-300 + i * 200} -400 L${-280 + i * 200} 2400`} stroke={L} strokeWidth={5} opacity={0.55} />)}
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-250 + (i % 9) * 200 + 40} ${-200 + Math.floor(i / 9) * 700 + (i * 97) % 300} q30 120 0 260`} stroke="#6f4528" strokeWidth={4} fill="none" opacity={0.5} />)}
    <circle cx={540} cy={1000} r={820} fill="#ffdf9e" opacity={0.42} filter="url(#nev2)" />
    {/* vela no canto */}
    <g transform="translate(120 1520)">
      <circle cx={0} cy={-230} r={110} fill="#ffe7a0" opacity={0.35 + 0.05 * Math.sin(a * 9)} filter="url(#bri2)" />
      <rect x={-26} y={-170} width={52} height={170} rx={8} fill="#fbf1dc" stroke={L} strokeWidth={5} />
      <path d={`M0 -176 C${f1(-14 + 3 * Math.sin(a * 11))} -200 ${f1(-6 + 4 * Math.sin(a * 13))} -232 0 -248 C${f1(10 + 3 * Math.sin(a * 9))} -226 14 -200 0 -176 Z`} fill="#f6b84a" stroke={L} strokeWidth={4} />
    </g>
  </g>
);
export const CenaG3: React.FC<{ a: number }> = ({ a }) => {
  const brilho = Math.max(0, 1 - Math.abs(a - G.escrito) / 0.5);
  const sub = c01((a - (LUPA + 0.45)) / 0.3);
  const [lx, ly] = lentePos(a);
  const mag = 1.42;
  const u: Pt = [(lx - BIB.x) / BIB.s, (ly - BIB.y) / BIB.s];
  const abre = eo(c01((a - C2) / 0.4));
  return (
    <g>
      <Mesa a={a} />
      <g transform={`translate(${BIB.x} ${BIB.y + 40 * (1 - abre)}) scale(${f1(BIB.s * (0.94 + 0.06 * abre))})`}>
        <BibliaGrande sublinha={sub} brilho={brilho} />
      </g>
      {a > LUPA - 0.05 && (
        <g transform={`translate(${f1(lx)} ${f1(ly)}) rotate(-8)`}>
          <Lupa id="g3l" r={170} dentro={<g transform={`rotate(8) scale(${mag}) translate(${f1(-u[0])} ${f1(-u[1])})`}><BibliaGrande sublinha={sub} /></g>} />
        </g>
      )}
    </g>
  );
};
const PLANO_G3: Plano = {
  de: C2, mundo: "tinta",
  cam: (a) => {
    const k = suave(c01((a - LUPA) / (C4 - LUPA)));
    return [mix(1.06, 1.24, k) + 0.03 * c01((a - C2) / 1), mix(540, 690, k), mix(1020, 1080, k)];
  },
  cena: (a) => <CenaG3 a={a} />,
  hud: (a) => (
    <>
      <Quadro x={540} y={500} rot={-2} k={pk(a, G.ta - 0.03, 0.26)} linhas={[
        { t: "TÁ ESCRITO", tam: 76 }, { t: "NA BÍBLIA", tam: 88, cor: COR.verm, k: pk(a, G.biblia - 0.08, 0.3) },
      ]} />
    </>
  ),
};

// ================================================================== G5 — "cinco mil siclos de bronze." (HIT em "cinco", carimbo em "siclos")
const PIV = { x: 540, y: 790 };
const N_SICLOS = 34;
const T_DESPEJA = G.cinco + 0.1;
const T_EQUILIBRA = G.bronze + 0.1;
const tSiclo = (j: number) => T_DESPEJA + (j / N_SICLOS) * (T_EQUILIBRA - T_DESPEJA);
export const CenaG5: React.FC<{ a: number }> = ({ a }) => {
  const caidos = Array.from({ length: N_SICLOS }, (_, j) => j).filter((j) => a >= tSiclo(j) + 0.32).length;
  const frac = caidos / N_SICLOS;
  const fim = a > T_EQUILIBRA + 0.32 ? Math.exp(-3 * (a - T_EQUILIBRA - 0.32)) * Math.sin(10 * (a - T_EQUILIBRA - 0.32)) * 3 : 0;
  const ang = -12 * (1 - frac) + fim;
  const r = (ang * Math.PI) / 180;
  const panD: Pt = [PIV.x + 330 * Math.cos(r), PIV.y + 330 * Math.sin(r) + 270];
  const voando = Array.from({ length: N_SICLOS }, (_, j) => j).filter((j) => a >= tSiclo(j) && a < tSiclo(j) + 0.32);
  return (
    <g>
      <CeuEla a={a} id="g5c" sol={[540, 700]} />
      <Poeira a={a} n={20} y0={400} y1={1900} />
      <g transform={`translate(${PIV.x} ${PIV.y})`}>
        <BalancaPratos ang={ang}
          esq={<g transform="translate(0 26) scale(0.86)"><Couraca id="g5co" brilho={ir(a, G.bronze, G.bronze + 0.6, 0, 1, (v) => v)} /></g>}
          dir={<PilhaSiclos n={caidos} />} />
      </g>
      {voando.map((j) => {
        const u = (a - tSiclo(j)) / 0.32;
        const x = panD[0] + (hs(j, 1) - 0.5) * 120, y = mix(660, panD[1] - 30, ei(u));
        return <g key={j} opacity={c01(u * 5)} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(u * 300 * (hs(j, 3) - 0.5))}) scale(1.1)`}><Siclo v={hs(j, 9)} /></g>;
      })}
    </g>
  );
};
const PLANO_G5: Plano = {
  de: C4, mundo: "tinta",
  cam: empurra(1.04, 1.0, 540, 1000),
  cena: (a) => <CenaG5 a={a} />,
  tremor: (a) => tremor(a, [G.cinco], 18, 0.36),
  hud: (a) => {
    const [sx, sy] = amassa(a, [G.cinco + 0.08], 0.2, 0.32);
    const k57 = pk(a, G.bronze, 0.32);
    return (
      <>
        <g transform={`translate(540 500) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-540 -500)`}>
          <Quadro x={540} y={500} rot={-2} k={pk(a, G.cinco - 0.04, 0.24)} linhas={[
            { t: "5.000 SICLOS", tam: 96, cor: COR.verm }, { t: "DE BRONZE", tam: 70, k: pk(a, G.bronze - 0.12, 0.3) },
          ]} />
        </g>
        <g transform="translate(912 1266)"><CarimboRef a={a} t={G.siclos} r={104} /></g>
        {k57 > 0.001 && (
          <g transform={`translate(210 1262) rotate(-5) scale(${f1(k57)})`} filter="url(#tintaFixa)">
            <path d="M-150 -58 L150 -64 L156 56 L-146 62 Z" fill={COR.tinta} opacity={0.25} transform="translate(8 11)" />
            <path d="M-150 -58 L150 -64 L156 56 L-146 62 Z" fill="#fff0bf" stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
            <text x={4} y={28} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={84} fill={COR.verm} letterSpacing={2}>≈ 57 KG</text>
          </g>
        )}
      </>
    );
  },
};

export const PLANOS_GANCHO: Plano[] = [PLANO_G1, PLANO_G2, PLANO_G3, PLANO_G5];
export { pulinho };
