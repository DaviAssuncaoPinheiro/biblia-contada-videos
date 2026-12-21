// Ep. 22 — QUADRO 0 = CAPA = 1ª fala ("Deus aceita qualquer oferta? Não.").
// Esquerda: título gigante "DEUS NÃO / ACEITA" (ACEITA vermelho, sublinhado à mão) + "4 ofertas, segundo a Bíblia".
// Direita: a OvelhaTerno GRANDE, de frente, olhos arregalados; o envelope de OFERTA no ar, PULANDO de volta da salva de madeira do altar.
// Linha do tempo (t = segundos desde o início do vídeo; t < 0 é a preparação do loop, usada pela parte 6):
//   −0,80 ela prepara e joga o envelope na salva · −0,32 cai na salva · −0,20 a salva "cospe" (boing) → no quadro 0 o envelope está voando de volta
//    0,50 ela pega no ar · 0,98 prepara de novo e joga com força · 1,50 cai na salva · 1,66 a salva cospe mais forte
//    2,25 "Não.": o envelope bate na mão dela (hit-stop + carimbo NÃO, que encolhe e vira o selo do envelope)
import React from "react";
import { Easing } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { amassa, arco, congela, QuadroImpacto } from "../../estilo/dinamica";
import { ir } from "../04-como-vai-ser-o-ceu/kit";
import { OT, CarimboBate } from "../18-nunca-te-conheci/elenco1";
import { w } from "./comum";
import { Altar22, Igreja22, LinhasMov, Salva22 } from "./elenco1";
import { EnvelopeOferta } from "./elenco1_envelope";

type Pt = [number, number];
const T_ = COR.tinta;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpP = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];

// ------------------------------------------------------------------ tempos do quadro 0
export const Q0 = {
  W1: -0.8, R1: -0.62, A1: -0.32, S1: -0.2, C1: 0.5,
  W2: 0.98, R2: 1.2, A2: 1.5, S2: 1.66, NAO: w("H1", "Não."),
};
const { W1, R1, A1, S1, C1, W2, R2, A2, S2, NAO } = Q0;
export const NAO_Q0 = NAO;

/** câmera do quadro 0 (constante) — [zoom, cx, cy] */
export const CAM_Q0: [number, number, number] = [1, 960, 540];

// ------------------------------------------------------------------ título
/** Título "DEUS NÃO / ACEITA" (caixa de papel) + subtítulo à mão. Centro da caixa na origem; caixa ≈ 880 × 540, subtítulo até y ≈ 360. */
export const TituloG: React.FC<{ sub?: boolean; risco?: number; fixo?: boolean }> = ({ sub = true, risco = 1, fixo }) => (
  <g filter={fixo ? "url(#tintaFixa)" : "url(#tinta)"}>
    <path d="M-440 -262 L430 -276 L448 248 L-452 262 Z" transform="translate(16 18)" fill={T_} opacity={0.3} />
    <path d="M-440 -262 L430 -276 L448 248 L-452 262 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={9} strokeLinejoin="round" />
    <text x={0} y={-92} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={158} fill={T_} letterSpacing={3}>DEUS NÃO</text>
    <text x={0} y={162} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={236} fill={COR.verm} letterSpacing={6}>ACEITA</text>
    {risco > 0 && <path d="M-330 206 Q0 230 340 196" stroke={COR.verm} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${risco} 1`} />}
    {sub && (
      <g transform="translate(0 338) rotate(2)">
        <path d="M-372 -46 L368 -52 L374 44 L-370 50 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={6} strokeLinejoin="round" />
        <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.mao} fontSize={68} fill={T_} letterSpacing={1}>4 ofertas, segundo a Bíblia</text>
      </g>
    )}
  </g>
);
/** posição do título no quadro 0 (centro da caixa, escala) */
export const TIT_Q0 = { x: 545, y: 352, s: 1 };
/** título do quadro 0 ("DEUS NÃO ACEITA" + subtítulo), visível desde t = 0; k = 0..1 entrada (no loop entra antes) */
export const TituloQuadro0: React.FC<{ k?: number }> = ({ k = 1 }) => {
  if (k <= 0.001) return null;
  const e = k >= 1 ? 1 : Easing.out(Easing.back(1.6))(k);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${TIT_Q0.x} ${TIT_Q0.y}) rotate(${-3 + 4 * (1 - e)}) scale(${TIT_Q0.s * (0.4 + 0.6 * e)})`} opacity={c01(k * 3)}>
        <TituloG risco={c01(k * 1.4 - 0.3)} />
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ cena
export type ArranjoQ0 = { ov: [number, number, number]; sal: [number, number, number]; es: number };
/** arranjo do quadro 0 (16:9): ovelha [x, y, escala], salva/altar [x do meio, y do tampo, escala], escala do envelope */
export const ARR_Q0: ArranjoQ0 = { ov: [1215, 1045, 2.3], sal: [1748, 790, 1], es: 1.08 };

/** mão direita (local da Ovelha2) ao longo do gancho */
const maoD = (a: number): Pt => {
  if (a < W1 + 0.18) return lerpP([100, -116], [40, -178], Easing.out(Easing.quad)(c01((a - W1) / 0.18)));
  if (a < R1 + 0.1) return lerpP([40, -178], [126, -158], Easing.in(Easing.quad)(c01((a - (R1 - 0.02)) / 0.12)));
  if (a < 0.2) return lerpP([126, -158], [96, -120], c01((a - R1 - 0.1) / 0.4));
  if (a < C1) return lerpP([96, -120], [118, -150], Easing.out(Easing.quad)(c01((a - 0.2) / 0.25)));
  if (a < W2) return lerpP([118, -150], [100, -114], Easing.out(Easing.back(1.6))(c01((a - C1) / 0.25)));
  if (a < R2 - 0.02) return lerpP([100, -114], [30, -194], Easing.out(Easing.cubic)(c01((a - W2) / 0.2)));
  if (a < R2 + 0.25) return lerpP([30, -194], [130, -150], Easing.in(Easing.quad)(c01((a - (R2 - 0.02)) / 0.1)));
  if (a < 1.75) return lerpP([130, -150], [96, -118], c01((a - R2 - 0.25) / 0.25));
  if (a < NAO) return lerpP([96, -118], [104, -150], Easing.inOut(Easing.quad)(c01((a - 1.85) / 0.3)));
  return lerpP([104, -150], [100, -118], Easing.out(Easing.quad)(c01((a - NAO) / 0.25)));
};
const maoE = (a: number): Pt => {
  if (a > 1.7 && a < NAO + 0.1) return lerpP([-80, -88], [-62, -150], c01((a - 1.7) / 0.3)); // se protege
  if (a >= NAO + 0.1) return lerpP([-62, -150], [-74, -84], c01((a - NAO - 0.1) / 0.4));
  const arr = (a > W1 && a < R1 + 0.3) || (a > W2 && a < R2 + 0.3) ? 1 : 0; // contrapeso no arremesso
  return [-80 - 22 * arr, -88 - 26 * arr];
};
/** squash/rot/expr da ovelha */
const poseOv = (a: number) => {
  const aL = congela(a, [NAO], 5);
  const [sx0, sy0] = amassa(aL, [C1, NAO], 0.12, 0.38);
  const lanca = (t: number) => (a > t - 0.25 && a < t + 0.4 ? Math.sin(Math.PI * c01((a - (t - 0.25)) / 0.65)) : 0);
  const rot = 5 * lanca(R1) + 6 * lanca(R2) - (a >= NAO ? 7 * Math.exp(-5 * (aL - NAO)) * Math.cos((aL - NAO) * 9) : 0);
  const expr = a < S1 - 0.05 ? "feliz" : a < C1 + 0.18 ? "surpresa" : a < W2 - 0.04 ? "triste" : a < A2 + 0.02 ? "firme" : a < S2 - 0.02 ? "ri" : a < NAO + 0.9 ? "surpresa" : "triste";
  const olho: Pt = a < S1 - 0.05 ? [24, -2] : a < C1 ? [20, -20] : a < W2 - 0.04 ? [8, 10] : a < S2 ? [24, -4] : a < NAO ? [22, -10] : [6, 6];
  const reacao = (a > S1 && a < C1 + 0.2) || (a > S2 && a < NAO + 0.6);
  const orelha = a < NAO ? (a > S1 && a < C1 ? 0.15 : 0) : ir(aL, NAO + 0.1, NAO + 0.5, 0.1, 0.8, Easing.out(Easing.back(2)));
  const incl = a > C1 + 0.15 && a < W2 ? 8 : 0;
  const resp = 1 + 0.012 * Math.sin(a * 3.3);
  return { aL, ss: [sx0, sy0 * resp] as Pt, rot, expr: expr as "feliz", olho, reacao, orelha, incl };
};

/** estado do envelope: posição (centro), rotação, amassado, selo */
export const envQ0 = (a: number, arr: ArranjoQ0 = ARR_Q0) => {
  const [X, Y, S] = arr.ov;
  const sal: Pt = [arr.sal[0], arr.sal[1] - 92 * arr.sal[2]];
  const p = poseOv(Math.min(a, NAO + 2));
  const mao = (t: number): Pt => { const m = maoD(t), q = poseOv(t); return [X + S * q.ss[0] * m[0] + 6 * S, Y + S * q.ss[1] * m[1] - 30 * S]; };
  const aL = p.aL;
  let pos: Pt, rot = -8, am = 0;
  if (a < R1) pos = mao(a);
  else if (a < A1) { const [x, y] = arco(a, R1, A1, mao(R1), sal, 160 * arr.sal[2], Easing.inOut(Easing.quad)); pos = [x, y]; rot = lerp(-8, 14, (a - R1) / (A1 - R1)); am = -0.2; }
  else if (a < S1) { pos = sal; rot = 8; am = 0.5 * Math.exp(-8 * (a - A1)); }
  else if (a < C1) {
    const [x, y] = arco(a, S1, C1, sal, mao(C1), 300 * arr.sal[2], Easing.out(Easing.quad)); pos = [x, y];
    rot = a < 0 ? lerp(200, -16, Easing.out(Easing.cubic)(c01((a - S1) / -S1))) : -16 + 8 * Math.sin(Math.PI * c01(a / C1));
    am = -0.3 * (1 - c01((a - S1) / (C1 - S1)));
  }
  else if (a < R2) { pos = mao(a); am = 0.4 * Math.exp(-7 * (a - C1)) * Math.cos((a - C1) * 18); rot = -10 + 4 * Math.sin((a - C1) * 6); }
  else if (a < A2) { const [x, y] = arco(a, R2, A2, mao(R2), sal, 150 * arr.sal[2], Easing.in(Easing.quad)); pos = [x, y]; rot = lerp(-10, 380, (a - R2) / (A2 - R2)); am = -0.3; }
  else if (a < S2) { pos = sal; rot = 6; am = 0.6 * Math.exp(-6 * (a - A2)); }
  else if (aL < NAO) { const [x, y] = arco(aL, S2, NAO, sal, mao(NAO), 90 * arr.sal[2]); pos = [x, y]; rot = lerp(6, -730, (aL - S2) / (NAO - S2)); am = -0.35; }
  else { pos = mao(aL); am = 0.65 * Math.exp(-5 * (aL - NAO)) * Math.cos((aL - NAO) * 14); rot = -12 + 3 * Math.exp(-3 * (aL - NAO)) * Math.sin((aL - NAO) * 12); }
  return { pos, rot, am, s: arr.es };
};

/** a cena do gancho (fundo + altar + salva + ovelha + envelope) no instante `a` (s desde o início do vídeo), como <g>. `bg` = desenhar a igreja. */
export const GanchoG: React.FC<{ a: number; arr?: ArranjoQ0; bg?: boolean; vit?: number[] }> = ({ a, arr = ARR_Q0, bg = true, vit }) => {
  const [X, Y, S] = arr.ov;
  const [sx, sy, ss] = arr.sal;
  const p = poseOv(a);
  const e = envQ0(a, arr);
  const v: Pt = (() => { const e1 = envQ0(a + 1 / 60, arr).pos, e0 = envQ0(a - 1 / 60, arr).pos; return [(e1[0] - e0[0]) * 30, (e1[1] - e0[1]) * 30]; })();
  const salSS = amassa(a, [A1, A2], 0.3, 0.3);
  const mola = Math.max(a > S1 ? Math.exp(-6 * (a - S1)) : 0, a > S2 ? Math.exp(-5 * (a - S2)) : 0);
  const voando = (a > R1 && a < A1) || (a > S1 && a < C1) || (a > R2 && a < A2) || (a > S2 && p.aL < NAO);
  const aposNao = p.aL >= NAO;
  // o carimbo grande encolhe e vira o selo do envelope
  const seloK = ir(a, NAO + 0.45, NAO + 0.62, 0, 1, Easing.out(Easing.back(2)));
  return (
    <g>
      {bg && <Igreja22 a={a} vit={vit ?? [1830]} />}
      <g transform={`translate(${sx} ${sy}) scale(${ss})`} filter="url(#t2)">
        <Altar22 />
        <Salva22 ss={salSS} mola={mola} />
      </g>
      <g filter="url(#t2)">
        <OT id="q0ov" a={a} k={2} x={X} y={Y} s={S} ss={p.ss} rot={p.rot} expr={p.expr} olho={p.olho} reacao={p.reacao} orelha={p.orelha} incl={p.incl}
          maoD={maoD(p.aL)} maoE={maoE(a)} fecha={aposNao && p.aL < NAO + 0.12 ? true : undefined} />
      </g>
      {voando && <LinhasMov p={e.pos} v={v} comp={1} esp={40 * e.s} />}
      <g transform={`translate(${e.pos[0]} ${e.pos[1]})`}>
        <EnvelopeOferta a={a} s={e.s} rot={e.rot} amassa={e.am} selo={aposNao ? "NÃO" : undefined} seloK={seloK} />
      </g>
      {aposNao && a < NAO + 0.62 && (
        <g transform={`translate(${e.pos[0] + 40} ${e.pos[1] - 10}) scale(${ir(a, NAO + 0.45, NAO + 0.62, 1, 0.3, Easing.in(Easing.quad))})`} opacity={ir(a, NAO + 0.5, NAO + 0.62, 1, 0)}>
          <CarimboBate texto="NÃO" a={a} t={NAO} x={0} y={0} rot={-12} s={0.72} />
        </g>
      )}
      {!aposNao && a > NAO - 0.12 && <g transform={`translate(${e.pos[0] + 40} ${e.pos[1] - 10})`}><CarimboBate texto="NÃO" a={a} t={NAO} x={0} y={0} rot={-12} s={0.72} /></g>}
      <QuadroImpacto a={a} t={NAO} x={e.pos[0]} y={e.pos[1]} r={300} />
      {/* força a camada inteira a repintar a cada quadro (o Chrome às vezes deixava o envelope de fora) */}
      <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={0.001 + 0.0005 * (Math.round(a * 30) % 2)} pointerEvents="none" />
    </g>
  );
};
/** a cena do gancho numa camada SVG 1920 × 1080 */
export const CenaGancho: React.FC<{ a: number }> = ({ a }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><GanchoG a={a} /></svg>
);

/** cena do quadro 0 sem o título (fundo + personagens), num instante t relativo ao início do vídeo; t ∈ [−0,8, 0] é a preparação do loop */
export const CenaQuadro0: React.FC<{ t: number }> = ({ t }) => <CenaGancho a={t} />;
