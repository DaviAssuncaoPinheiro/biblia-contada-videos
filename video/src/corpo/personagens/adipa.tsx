// ADIPA — célula de gordura ESSENCIAL (ep. 02, cena 5: "gordura de fábrica"). Segurança fofa e protetora da cabine dela:
// chega em fila, faz cordão de abraço em volta da mesa de som, bate continência. Bolota amarelo-manteiga gordinha (mais
// larga embaixo, formato de pera), gelatinosa e macia (contorno treme de leve com `a`, brilho forte de gelatina), com
// GOTAS DE ÓLEO dentro (a gota de lipídio grande na barriga + 2 menores), bochechas grandes. Uniforme de segurança fofo:
// óculos escuros redondinhos pequenos + PONTO DE RÁDIO no "ouvido" (fio em espiral), sapatinho preto, SELO "DE FÁBRICA".
//
// Escala 1: pés na origem, y negativo pra cima. Altura ≈ 232 (topo da bolota em y −232); largura ≈ 206 (máx. em y −92).
// ANCORAGEM (escala 1, vira 0, sem aperta) — ver ADIPA abaixo:
//   rosto (0, −156) · selo (30, −90) (centro do broche: Brilhinho aqui) · ombros (±84, −118)
//   PONTE (de mãos dadas, `ponte`): mãos em (±112, −54) → encadeie com ESPACO_PONTE = 224 entre os pés (as mãos coincidem).
//   ABRAÇO (`abraco` 1): mãos em (±136, −122) = no ombro (borda) da vizinha → encadeie com ESPACO_ABRACO = 232 e desenhe da ESQUERDA pra DIREITA: o braço direito some atrás da vizinha (abraço por trás) e o
//   esquerdo pousa por cima do ombro da anterior.
// PROPS: padrão `expr olhar pisca boca vira incl maoE maoD fechaE fechaD dedoD dedoE passo s sombra objE objD` +
//   a (tempo: tremor de gelatina, pisca automático) · selo (broche, padrão true) · oculos (óculos de segurança)
//   ponto (ponto de rádio no ouvido, padrão true) · continencia 0…1 · abraco 0…1 (0 baixo → 0,5 abertos → 1 fechados)
//   ponte (de mãos dadas) · aperta 0…1 (squash) · seed (tom e tamanho levemente diferentes para a fila; 0 = padrão)
import React from "react";
import { C, Em, Expr, FONTE, Mao, Massa, Membro, Pt, Rosto, SW, SWD, c01, curva, lerp, piscar } from "../base";
import { caminho, h01 } from "../fx";

export type AdipaProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  a?: number; selo?: boolean; oculos?: boolean; ponto?: boolean; continencia?: number; abraco?: number; ponte?: boolean; aperta?: number; seed?: number;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

/** [base, sombra, brilho, gota de óleo] — 0 = padrão, 1–3 variações de fila */
export const CORES_ADIPA: [string, string, string, string][] = [
  ["#ffd75e", "#e6ab32", "#fff7d6", "#fff0b0"],
  ["#ffdc74", "#e9b240", "#fff9de", "#fff3c0"],
  ["#fbd052", "#dfa12a", "#fff4c8", "#ffeaa0"],
  ["#ffe07f", "#ebb84c", "#fffae4", "#fff5ca"],
];
const SAPATO = "#2f2a36", SAPATO_S = "#1b1820";
const SELO = "#ffb627", SELO_S = "#d98612", FITA = "#e8424f", FITA_S = "#b42a3a";
const LENTE = "#1e2230";

export const ESPACO_PONTE = 224;
export const ESPACO_ABRACO = 232;
export const ADIPA = { rosto: [0, -156] as Pt, selo: [30, -90] as Pt, ombroE: [-84, -118] as Pt, ombroD: [84, -118] as Pt, altura: 232,
  maoPonteE: [-112, -54] as Pt, maoPonteD: [112, -54] as Pt, maoAbracoE: [-136, -122] as Pt, maoAbracoD: [136, -122] as Pt };

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const CY = -127, RY = 105; // centro e meio-eixo vertical da bolota (topo −232, base −22)

/** contorno de pera gelatinosa */
const bolotaAdipa = (a: number, seed: number, vira: number) => {
  const N = 18;
  const pts: Pt[] = [];
  for (let i = 0; i < N; i++) {
    const g = (i / N) * Math.PI * 2;
    const sn = Math.sin(g);
    const rx = lerp(84, 104, Math.pow((sn + 1) / 2, 0.8)) * (1 - Math.abs(vira) * 0.06);
    const k = 1 + 0.016 * Math.sin(3 * g + a * 5 + seed) + 0.009 * Math.sin(5 * g - a * 7 + seed * 2);
    let y = sn * RY * k;
    if (sn > 0.55) y *= 0.95; // base mais assentada
    pts.push([Math.cos(g) * rx * k, CY + y]);
  }
  return caminho(pts, true);
};

/** selo/broche "DE FÁBRICA" (centro na origem) */
export const SeloFabrica: React.FC<{ tam?: number; brilho?: number }> = ({ tam = 1, brilho = 0 }) => {
  const roseta = caminho(Array.from({ length: 24 }, (_, i) => {
    const g = (i / 24) * Math.PI * 2, r = i % 2 ? 26 : 30;
    return [Math.cos(g) * r, Math.sin(g) * r] as Pt;
  }), true, 0.6);
  return (
    <g transform={`scale(${tam})`}>
      {/* fitinhas */}
      <path d="M-14 16 L-23 46 L-14 40 L-8 48 L-2 21 Z" fill={FITA} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
      <path d="M14 16 L23 46 L14 40 L8 48 L2 21 Z" fill={FITA_S} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
      {brilho > 0 && <g filter="url(#glowP)" opacity={brilho}><circle r={40} fill="#fff3a0" /></g>}
      <Massa d={roseta} cor={SELO} sombra={SELO_S} luz={5} brilho={[-9, -11, 6, 3.5, -30]} sw={SW * 0.8} />
      <circle r={21.5} fill="#fff7e2" stroke={C.linha} strokeWidth={2.6} />
      <text x={0} y={-3} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={10.5} fill={C.linha}>DE</text>
      <text x={0} y={8.5} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={7.6} fill={FITA_S} letterSpacing={-0.3}>FÁBRICA</text>
      <path d="M-11 13 L11 13" stroke={C.linha} strokeWidth={1.4} opacity={0.5} />
    </g>
  );
};

/** óculos de segurança: dois discos escuros pequenos com ponte reta (centro entre os olhos) */
const OculosSeg: React.FC<{ dx: number; vira: number }> = ({ dx, vira }) => (
  <g>
    <path d={`M${f1(-dx - 16)} -3 L${f1(-dx - 30 - vira * 6)} -10`} stroke={C.linha} strokeWidth={4} strokeLinecap="round" />
    <path d={`M${f1(dx + 16)} -3 L${f1(dx + 30 - vira * 6)} -10`} stroke={C.linha} strokeWidth={4} strokeLinecap="round" />
    <path d={`M${f1(-dx + 13)} -4 L${f1(dx - 13)} -4`} stroke={C.linha} strokeWidth={4.5} strokeLinecap="round" />
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${f1(l * dx)} 0)`}>
        <ellipse rx={17 * (l * vira > 0 ? 1 - vira * 0.15 : 1)} ry={14} fill={LENTE} stroke={C.linha} strokeWidth={SW * 0.8} />
        <path d="M-9 -4 Q-6 -9 0 -10" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" opacity={0.85} />
        <circle cx={7} cy={5} r={2} fill="#fff" opacity={0.6} />
      </g>
    ))}
  </g>
);

export const Adipa: React.FC<AdipaProps> = (p) => {
  const { a = 0, seed = 0, selo = true, oculos = false, ponto = true, ponte = false, boca = 0, olhar = [0, 0], dedoD, dedoE, objD, objE, sombra = true, s = [1, 1], passo = 0 } = p;
  const [cor, corS, corB, corG] = CORES_ADIPA[seed > 0 ? 1 + Math.floor(h01(seed, 7) * 3) : 0];
  const tamV = seed > 0 ? 0.96 + h01(seed, 9) * 0.08 : 1;
  const vira = p.vira ?? 0;
  const incl = p.incl ?? 0;
  const pisca = p.pisca ?? piscar(a, 31 + seed * 7);
  const cont = c01(p.continencia ?? 0), abr = c01(p.abraco ?? 0), aperta = c01(p.aperta ?? 0);
  let maoE: Pt = p.maoE ?? [-104, -56];
  let maoD: Pt = p.maoD ?? [104, -56];
  let fE = p.fechaE ?? 0.5, fD = p.fechaD ?? 0.5;
  let angD: number | null = null;
  let expr: Expr = p.expr ?? "feliz";
  if (ponte) { maoE = ADIPA.maoPonteE; maoD = ADIPA.maoPonteD; fE = 0.75; fD = 0.75; }
  if (abr > 0) {
    const k1 = c01(abr / 0.5), k2 = c01((abr - 0.5) / 0.5);
    const abE: Pt = [-148, -208], abD: Pt = [148, -208];
    const e0 = maoE, d0 = maoD;
    maoE = k2 > 0 ? [lerp(abE[0], ADIPA.maoAbracoE[0], k2), lerp(abE[1], ADIPA.maoAbracoE[1], k2)] : [lerp(e0[0], abE[0], k1), lerp(e0[1], abE[1], k1)];
    maoD = k2 > 0 ? [lerp(abD[0], ADIPA.maoAbracoD[0], k2), lerp(abD[1], ADIPA.maoAbracoD[1], k2)] : [lerp(d0[0], abD[0], k1), lerp(d0[1], abD[1], k1)];
    fE = lerp(0.2, 0.6, k2); fD = lerp(0.2, 0.6, k2);
    expr = p.expr ?? (k2 > 0.5 ? "ri" : "feliz");
  }
  if (cont > 0) {
    const alvo: Pt = [56, -196];
    maoD = [lerp(maoD[0], alvo[0], cont), lerp(maoD[1], alvo[1], cont)];
    fD = lerp(fD, 0, cont);
    angD = lerp(-60, -152, cont);
    expr = p.expr ?? (cont > 0.6 ? "determinado" : expr);
  }
  const sq: [number, number] = [1 + 0.13 * aperta, 1 - 0.13 * aperta];
  const sh = vira * 30;
  const fy = -156;
  const contorno = bolotaAdipa(a, seed, vira);
  const oE: Pt = [-84 + sh * 0.3, -118], oD: Pt = [84 + sh * 0.3, -118];
  const ladoE = maoE[1] < oE[1] - 25 ? -1 : 1, ladoD = maoD[1] < oD[1] - 25 ? 1 : -1;
  const bE = curva(oE, maoE, 0.16, ladoE), bD = curva(oD, maoD, 0.16, ladoD);
  const pE: Pt = [-34 - passo * 18, -3 + Math.max(0, passo) * -12], pD: Pt = [34 + passo * 18, -3 + Math.max(0, -passo) * -12];
  const dxOlho = 13 * 2.9 * 0.5 * (1 - Math.abs(vira * 0.7) * 0.28);
  // gotas de óleo (lipídios) — deslocam com o giro
  const gotas: [number, number, number][] = [[-14 + sh * 0.7, -66, 34], [52 + sh * 0.5, -128, 13], [-56 + sh * 0.5, -118, 10]];
  const braco = (de: Pt, m: Pt, lado: number) => <Membro de={de} ate={m} larg={15} cor={corS} k={0.16} lado={lado} />;
  return (
    <g transform={`scale(${Math.round(s[0] * sq[0] * tamV * 1000) / 1000} ${Math.round(s[1] * sq[1] * tamV * 1000) / 1000})`}>
      {sombra && <ellipse cx={0} cy={4} rx={98} ry={15} fill="#3a0d1f" opacity={0.22} />}
      <g transform={`rotate(${f1(incl)} 0 -10)`}>
        {/* perninhas + sapatos de segurança */}
        <Membro de={[-28, -30]} ate={pE} larg={14} cor={corS} k={0.06} lado={1} />
        <Membro de={[28, -30]} ate={pD} larg={14} cor={corS} k={0.06} lado={-1} />
        {[[-1, pE], [1, pD]].map(([l, pp]) => {
          const lado = l as number, pt = pp as Pt;
          return (
            <g key={lado} transform={`translate(${f1(pt[0] + lado * 4)} ${f1(pt[1] + 3)}) scale(${lado} 1)`}>
              <Massa d="M-14 -8 C-14 -19 8 -21 14 -13 C24 -12 30 -7 30 -1 C30 4 27 5 22 5 L-12 5 C-18 5 -18 -2 -14 -8 Z" cor={SAPATO} sombra={SAPATO_S} luz={4} brilho={[2, -13, 7, 3]} corBrilho="#8c8596" sw={SW * 0.85} />
            </g>
          );
        })}
        {/* CORPO gelatinoso */}
        <Massa d={contorno} cor={cor} sombra={corS} luz={20} brilho={[-46 + sh * 0.4, -196, 22, 13, -30]} corBrilho={corB} opBrilho={0.9}>
          {gotas.map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x + 2} cy={y + 3} r={r} fill={corS} opacity={0.35} />
              <circle cx={x} cy={y} r={r} fill={corG} />
              <circle cx={x} cy={y} r={r} fill="none" stroke={corS} strokeWidth={2.6} opacity={0.55} />
              <ellipse cx={x - r * 0.38} cy={y - r * 0.4} rx={r * 0.3} ry={r * 0.18} transform={`rotate(-30 ${x - r * 0.38} ${y - r * 0.4})`} fill="#fff" opacity={0.95} />
            </g>
          ))}
          {/* pontinhos de brilho de gelatina */}
          <circle cx={-70 + sh * 0.3} cy={-160} r={4.5} fill="#fff" opacity={0.9} />
          <circle cx={-78 + sh * 0.3} cy={-142} r={2.6} fill="#fff" opacity={0.8} />
        </Massa>
        {/* bochechas grandes */}
        {[-1, 1].map((l) => <ellipse key={l} cx={sh + l * 48} cy={fy + 30} rx={21} ry={12.5} fill={C.rosaBochecha} opacity={0.72} />)}
        <g transform={`translate(${f1(sh)} ${fy})`}>
          <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={13} dist={2.9} vira={vira * 0.7} pele={cor} corBochecha={null} />
          {oculos && <g transform={`translate(${f1(vira * 9)} 2)`}><OculosSeg dx={dxOlho} vira={vira} /></g>}
        </g>
        {/* ponto de rádio: botãozinho na lateral + fio em espiral */}
        {ponto && (
          <g transform={`translate(${f1(86 + sh * 0.1)} -150)`}>
            <path d={`M2 6 ${Array.from({ length: 7 }, (_, i) => `q${i % 2 ? -9 : 9} 3 0 7`).join(" ")}`} fill="none" stroke={C.linha} strokeWidth={5.5} strokeLinecap="round" />
            <path d={`M2 6 ${Array.from({ length: 7 }, (_, i) => `q${i % 2 ? -9 : 9} 3 0 7`).join(" ")}`} fill="none" stroke="#e9e4ef" strokeWidth={2.4} strokeLinecap="round" />
            <ellipse cx={0} cy={0} rx={8} ry={10} fill="#3a3640" stroke={C.linha} strokeWidth={SWD} />
            <circle cx={-2} cy={-3} r={2.2} fill="#fff" opacity={0.7} />
          </g>
        )}
        {selo && <g transform={`translate(${f1(30 + sh * 0.6)} -90)`}><SeloFabrica /></g>}
        {/* braços */}
        {braco(oE, maoE, ladoE)}
        {braco(oD, maoD, ladoD)}
        {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
        {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
        <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={15} cor={cor} sombra={corS} lado={-1} fecha={fE} dedo={dedoE} />
        <Mao x={maoD[0]} y={maoD[1]} ang={angD ?? bD.ang} r={15} cor={cor} sombra={corS} lado={1} fecha={fD} dedo={dedoD} />
      </g>
    </g>
  );
};
