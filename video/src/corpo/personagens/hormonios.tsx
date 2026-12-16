// ESTRO e PROGE — os hormônios (ep. 02, cena 5 "cabine de DJ do ciclo"). Gêmeas travessas, DJs da rádio interna dela.
// Corpo de MOLÉCULA DE ESTEROIDE estilizada e fofa: 4 anéis fundidos de cantos arredondados (como o esqueleto A-B-C-D):
//   cabeça = anel hexagonal grande (C), barriga = anel hexagonal (B), quadris = anelzinho hexagonal (A) + anelzinho
//   PENTAGONAL (D). Cada anel tem o "círculo interno" claro de molécula. ESTRO (estradiol) é rosa-chiclete e tem duas
//   antenas de bolinha (os "OH" viram marias-chiquinhas); PROGE (progesterona) é lilás e tem um coque de bolinha preso por
//   LIGAÇÃO DUPLA (o "=O" vira topete). São espelhadas: o anel pentagonal fica à direita na Estro e à esquerda na Proge.
//   Fones de DJ (cabeça ou pescoço), tênis plataforma, braços de macarrão. Expressão padrão: maroto.
//
// Escala 1: pés na origem, y negativo pra cima. Altura ≈ 190 até o topo da cabeça (anel C), ≈ 240 até as bolinhas/coque
// (Glóbi ≈ 300). Largura ≈ 124 (cabeça) / 160 com fones na cabeça.
// ANCORAGEM (escala 1, vira 0): rosto (0, −122) · topo da cabeça (0, −190) · ombros (±27, −80) · conchas dos fones na
//   cabeça (±66, −128), no pescoço (±42, −78). Também exportados em HORMONIO.
//   O objeto da mão direita (`objD`) é desenhado ANTES da mão: passe o botão do fader/knob como objD para a mão segurar.
//   Mão do EMPURRA (fader): maoEmpurra(k) — k 0 = mão no fader embaixo (70, −62) → k 1 = fader no topo (86, −116).
//     O botão do fader deve acompanhar exatamente esse ponto (mão direita; para a esquerda use Em sx={-1}).
//   Mão do GIRA (knob): MAO_GIRA = (68, −88); a mão gira em volta desse centro (−70° → +70°), o knob fica embaixo dela.
// PROPS: padrão `expr olhar pisca boca vira incl maoE maoD fechaE fechaD dedoD dedoE passo s sombra objE objD` +
//   tipo "estro" | "proge" · fones "cabeca" | "pescoco" | false · a (tempo: pisca automático, ponta, dança)
//   estala 0…1 (estalo de dedos da mão direita; o "tlec" sai em ≈ 0,62) · ponta (andar na ponta dos pés, ciclo com `a`)
//   empurra 0…1 (pose de empurrar fader) · gira 0…1 (pose girando um botão) · danca (balanço com `a`, 2 batidas/s)
//   seed (fase da piscada/dança)
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SW, c01, curva, lerp, piscar } from "../base";

export type HormonioTipo = "estro" | "proge";
export type HormonioProps = {
  tipo?: HormonioTipo; fones?: "cabeca" | "pescoco" | false;
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  a?: number; estala?: number; ponta?: boolean; empurra?: number; gira?: number; danca?: boolean; seed?: number;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

export const CORES_HORMONIO = {
  estro: { cor: "#ff7fbe", sombra: "#dd4f97", brilho: "#ffd6ec", anel: "#ffc0df", fone: "#38d1c4", foneS: "#1d9a92", foneB: "#b8fff7", sola: "#38d1c4" },
  proge: { cor: "#b48cf2", sombra: "#865dcc", brilho: "#ebdfff", anel: "#d9c6ff", fone: "#ffc93c", foneS: "#e09a12", foneB: "#fff0b0", sola: "#ffc93c" },
} as const;
const FONE_ARCO = C.borracha, TENIS = "#fbf7f2", TENIS_S = "#d9d0e0";

/** pontos de ancoragem */
export const maoEmpurra = (k: number): Pt => [lerp(70, 86, c01(k)), lerp(-62, -116, c01(k))];
export const MAO_GIRA: Pt = [68, -88];
export const HORMONIO = { rosto: [0, -122] as Pt, topo: [0, -190] as Pt, topoCabelo: [0, -240] as Pt, ombroE: [-27, -80] as Pt, ombroD: [27, -80] as Pt, altura: 220 };

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
/** polígono regular de cantos arredondados (anel da molécula) */
export const anel = (cx: number, cy: number, R: number, n = 6, rot = 0, rr = 0.3, sx = 1) => {
  const v: Pt[] = Array.from({ length: n }, (_, i) => {
    const g = ((rot + (i * 360) / n) * Math.PI) / 180;
    return [cx + Math.cos(g) * R * sx, cy + Math.sin(g) * R];
  });
  const L = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = v[i], ant = v[(i - 1 + n) % n], prox = v[(i + 1) % n];
    const a = L(p, ant, rr), b = L(p, prox, rr);
    d += `${i === 0 ? "M" : "L"}${f1(a[0])} ${f1(a[1])} Q${f1(p[0])} ${f1(p[1])} ${f1(b[0])} ${f1(b[1])} `;
  }
  return d + "Z";
};

/** tênis plataforma */
const Plataforma: React.FC<{ x: number; y: number; lado: number; rot?: number; sola: string }> = ({ x, y, lado, rot = 0, sola }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${lado} 1)`}>
    <Massa d="M-13 -4 L-13 6 Q-13 9 -10 9 L25 9 Q28 9 28 6 L28 -4 Z" cor={sola} sombra={C.linha} luz={0} brilho={null} sw={SW * 0.85} />
    <Massa d="M-12 -6 C-13 -19 4 -22 10 -14 C19 -13 27 -9 27 -4 L-12 -4 Z" cor={TENIS} sombra={TENIS_S} luz={4} brilho={[0, -14, 6, 3]} sw={SW * 0.85} />
  </g>
);

/** concha do fone (centro na origem); `ang` gira a concha */
const Concha: React.FC<{ x: number; y: number; ang?: number; cor: string; sombra: string; brilho: string; tam?: number }> = ({ x, y, ang = 0, cor, sombra, brilho, tam = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${tam})`}>
    <Massa d="M-13 -26 Q-13 -30 -9 -30 L9 -30 Q13 -30 13 -26 L13 26 Q13 30 9 30 L-9 30 Q-13 30 -13 26 Z" cor={FONE_ARCO} sombra={C.borrachaS} luz={4} brilho={null} sw={SW * 0.85} />
    <Massa d="M-17 0 A14 24 0 1 1 11 0 A14 24 0 1 1 -17 0 Z" cor={cor} sombra={sombra} luz={6} brilho={[-9, -10, 4, 8, 0]} corBrilho={brilho} opBrilho={0.85} sw={SW * 0.85} />
    <circle cx={-3} cy={0} r={7} fill={sombra} stroke={C.linha} strokeWidth={2.6} />
  </g>
);

export const Hormonio: React.FC<HormonioProps> = (p) => {
  const { tipo = "estro", fones = "cabeca", a = 0, seed = 0, olhar: olharP, boca = 0, dedoD, dedoE, objD, objE, sombra = true, s = [1, 1], ponta = false, danca = false } = p;
  const K = CORES_HORMONIO[tipo];
  const es = tipo === "estro";
  const lado = es ? 1 : -1; // lado do anel pentagonal (espelho das gêmeas)
  const pisca = p.pisca ?? piscar(a, (es ? 11 : 23) + seed * 5);
  let vira = p.vira ?? 0;
  let incl = p.incl ?? 0;
  let passo = p.passo ?? 0;
  let olhar: Pt = olharP ?? [0, 0];
  let maoE: Pt = p.maoE ?? [-64, -42];
  let maoD: Pt = p.maoD ?? [64, -42];
  let fE = p.fechaE ?? 0.5, fD = p.fechaD ?? 0.5;
  let angD: number | null = null;
  let corpoY = 0, sq: [number, number] = [1, 1];
  let pontaPe = 0; // 0…1 calcanhar levantado
  let expr: Expr = p.expr ?? "maroto";
  let tlec = 0; // estalo visível
  // ---- PONTA DOS PÉS (andar furtivo)
  if (ponta) {
    const ph = a * Math.PI * 2 * 0.9 + seed;
    passo = p.passo ?? Math.sin(ph) * 0.8;
    corpoY = -10 - Math.abs(Math.sin(ph)) * 10;
    pontaPe = 1;
    maoE = p.maoE ?? [-58, -92 + Math.sin(ph) * 4];
    maoD = p.maoD ?? [62, -98 - Math.sin(ph) * 4];
    fE = p.fechaE ?? 0.2; fD = p.fechaD ?? 0.2;
    vira = p.vira ?? 0.3;
    olhar = olharP ?? [0.8, 0];
  }
  // ---- DANÇA
  if (danca) {
    const ph = a * Math.PI * 2 + seed; // 1 balanço/s = 2 batidas/s
    incl = p.incl ?? Math.sin(ph) * 7;
    corpoY = -Math.abs(Math.sin(ph)) * 12;
    const bate = Math.abs(Math.cos(ph));
    sq = [1 + 0.05 * bate, 1 - 0.05 * bate];
    const cima = Math.sin(ph) > 0;
    maoD = p.maoD ?? (cima ? [90, -196 + Math.cos(ph * 2) * 6] : [70, -76]);
    maoE = p.maoE ?? (!cima ? [-90, -196 + Math.cos(ph * 2) * 6] : [-70, -76]);
    if (!p.dedoD && cima) angD = -70;
    expr = p.expr ?? (Math.sin(ph * 0.5) > 0.3 ? "ri" : "maroto");
  }
  // ---- ESTALO (mão direita do lado da cabeça)
  if (p.estala !== undefined) {
    const e = c01(p.estala);
    const sobe = c01(e / 0.5), bate = c01((e - 0.56) / 0.1);
    maoD = p.maoD ?? [lerp(70, 90, sobe), lerp(-46, -160, sobe) + bate * 14];
    fD = lerp(0.35, 1, bate);
    angD = lerp(-60, -100, sobe) + bate * 30;
    tlec = e > 0.6 ? Math.sin(c01((e - 0.6) / 0.4) * Math.PI) : 0;
    olhar = olharP ?? [0.6, -0.4];
  }
  // ---- EMPURRA FADER
  if (p.empurra !== undefined) {
    const k = c01(p.empurra);
    maoD = maoEmpurra(k);
    fD = 0.85;
    angD = lerp(10, -40, k);
    incl = p.incl ?? lerp(4, 9, k);
    expr = p.expr ?? (k > 0.5 ? "determinado" : "maroto");
    olhar = olharP ?? [0.5, 0.7];
  }
  // ---- GIRA KNOB
  let giroAng = 0;
  if (p.gira !== undefined) {
    const k = c01(p.gira);
    maoD = MAO_GIRA;
    giroAng = lerp(-70, 70, k);
    angD = 90 + giroAng;
    fD = 0.75;
    olhar = olharP ?? [0.5, 0.7];
    incl = p.incl ?? 4;
  }

  // ---- geometria da molécula
  const sh = vira * 16; // giro desloca o rosto/anéis da frente
  const RC = 62, CYc = -136; // anel C = cabeça (hexágono de topo reto)
  const RB = 36, CYb = -60; // anel B = barriga
  const sxV = 1 - Math.abs(vira) * 0.12;
  const cabeca = anel(sh * 0.3, CYc, RC, 6, 0, 0.3, sxV);
  const barriga = anel(sh * 0.15, CYb, RB, 6, 0, 0.32, sxV);
  const anelA = anel(-lado * 36 + sh * 0.1, -38, 22, 6, 30, 0.34, sxV);
  const anelD = anel(lado * 36 + sh * 0.1, -38, 22, 5, lado > 0 ? -90 + 36 : -90 - 36, 0.34, sxV);
  const interno = (cx: number, cy: number, R: number, n: number, rot: number) => (
    <g>
      <path d={anel(cx + 1.5, cy + 2, R, n, rot, 0.34, sxV)} fill="none" stroke={K.sombra} strokeWidth={3} opacity={0.6} />
      <path d={anel(cx, cy, R, n, rot, 0.34, sxV)} fill="none" stroke={K.anel} strokeWidth={5} strokeLinecap="round" opacity={0.95} />
    </g>
  );
  const fx = sh, fy = -122;
  // pernas/braços
  const pE: Pt = [-18 - passo * 18, -4 + Math.max(0, passo) * -12 - pontaPe * 6], pD: Pt = [18 + passo * 18, -4 + Math.max(0, -passo) * -12 - pontaPe * 6];
  const oE: Pt = [-27 + sh * 0.2, -80], oD: Pt = [27 + sh * 0.2, -80];
  const ladoE = maoE[1] < oE[1] - 25 ? -1 : 1, ladoD = maoD[1] < oD[1] - 25 ? 1 : -1;
  const bE = curva(oE, maoE, 0.16, ladoE), bD = curva(oD, maoD, 0.16, ladoD);
  // cabelo: Estro = 2 antenas (OH) · Proge = coque com ligação dupla (=O)
  const balA = Math.sin(a * 5 + seed) * (danca ? 8 : 3);
  const cabelo = es ? (
    <g>
      {[-1, 1].map((l) => {
        const base: Pt = [sh * 0.3 + l * 26, CYc - RC * 0.8];
        const ponta: Pt = [sh * 0.3 + l * 58 + balA * l, CYc - RC - 42 + Math.abs(balA) * 0.3];
        const cv = curva(base, ponta, 0.22, l);
        return (
          <g key={l}>
            <path d={cv.d} fill="none" stroke={C.linha} strokeWidth={7 + SW * 2} strokeLinecap="round" />
            <path d={cv.d} fill="none" stroke={K.sombra} strokeWidth={7} strokeLinecap="round" />
            <Massa d={`M${ponta[0] - 15} ${ponta[1]} A15 15 0 1 1 ${ponta[0] + 15} ${ponta[1]} A15 15 0 1 1 ${ponta[0] - 15} ${ponta[1]} Z`} cor={K.cor} sombra={K.sombra} luz={6} brilho={[ponta[0] - 5, ponta[1] - 6, 5, 3.5, -30]} corBrilho="#fff" opBrilho={0.8} sw={SW * 0.9} />
            {/* lacinho da maria-chiquinha */}
            <g transform={`translate(${f1(lerp(base[0], ponta[0], 0.42) + l * 2)} ${f1(lerp(base[1], ponta[1], 0.42))}) rotate(${l * 20})`}>
              <path d="M0 0 L-11 -7 Q-14 0 -11 7 Z M0 0 L11 -7 Q14 0 11 7 Z" fill={K.fone} stroke={C.linha} strokeWidth={2.8} strokeLinejoin="round" />
              <circle r={4} fill={K.fone} stroke={C.linha} strokeWidth={2.6} />
            </g>
          </g>
        );
      })}
    </g>
  ) : (
    <g>
      {/* ligação dupla até o coque */}
      {[-6, 6].map((dx) => (
        <g key={dx}>
          <path d={`M${f1(sh * 0.3 + dx)} ${CYc - RC * 0.82} L${f1(sh * 0.3 + dx * 0.9 + balA * 0.4)} ${CYc - RC - 30}`} stroke={C.linha} strokeWidth={6 + SW * 1.6} strokeLinecap="round" />
          <path d={`M${f1(sh * 0.3 + dx)} ${CYc - RC * 0.82} L${f1(sh * 0.3 + dx * 0.9 + balA * 0.4)} ${CYc - RC - 30}`} stroke={K.sombra} strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      <Massa d={`M${sh * 0.3 + balA * 0.5 - 24} ${CYc - RC - 46} A24 22 0 1 1 ${sh * 0.3 + balA * 0.5 + 24} ${CYc - RC - 46} A24 22 0 1 1 ${sh * 0.3 + balA * 0.5 - 24} ${CYc - RC - 46} Z`} cor={K.cor} sombra={K.sombra} luz={9} brilho={[sh * 0.3 + balA * 0.5 - 9, CYc - RC - 56, 8, 5, -30]} corBrilho="#fff" opBrilho={0.8}>
        <path d={`M${sh * 0.3 + balA * 0.5 - 16} ${CYc - RC - 40} Q${sh * 0.3 + balA * 0.5} ${CYc - RC - 56} ${sh * 0.3 + balA * 0.5 + 18} ${CYc - RC - 44}`} fill="none" stroke={K.sombra} strokeWidth={3} strokeLinecap="round" />
      </Massa>
      {/* topetinho caindo na testa */}
      <path d={`M${f1(sh * 0.3 - 4)} ${CYc - RC * 0.86} q-14 10 -26 6 q10 10 26 2`} fill={K.sombra} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
  const conchasCab = fones === "cabeca";
  const arcoFone = conchasCab ? `M${f1(-RC * sxV - 6 + sh * 0.3)} ${CYc + 2} C${f1(-RC * 0.95 + sh * 0.3)} ${CYc - RC - 34} ${f1(RC * 0.95 + sh * 0.3)} ${CYc - RC - 34} ${f1(RC * sxV + 6 + sh * 0.3)} ${CYc + 2}` : "";
  const corpo = (
    <g>
      {/* pernas */}
      <Membro de={[-15, -30]} ate={pE} larg={11} cor={K.sombra} k={0.08} lado={1} />
      <Membro de={[15, -30]} ate={pD} larg={11} cor={K.sombra} k={0.08} lado={-1} />
      <Plataforma x={pE[0] - 4} y={pE[1] - 4} lado={-1} rot={pontaPe * 26} sola={K.sola} />
      <Plataforma x={pD[0] + 4} y={pD[1] - 4} lado={1} rot={-pontaPe * 26} sola={K.sola} />
      {/* fone no pescoço: arco atrás */}
      {fones === "pescoco" && <path d={`M-40 -80 Q0 -104 40 -80`} fill="none" stroke={C.linha} strokeWidth={12 + SW * 2} strokeLinecap="round" />}
      {fones === "pescoco" && <path d={`M-40 -80 Q0 -104 40 -80`} fill="none" stroke={FONE_ARCO} strokeWidth={12} strokeLinecap="round" />}
      {/* anéis do quadril e barriga */}
      <Massa d={anelA} cor={K.cor} sombra={K.sombra} luz={8} brilho={null}>{interno(-lado * 36 + sh * 0.1, -38, 12, 6, 30)}</Massa>
      <Massa d={anelD} cor={K.cor} sombra={K.sombra} luz={8} brilho={null}>{interno(lado * 36 + sh * 0.1, -38, 11, 5, lado > 0 ? -54 : -126)}</Massa>
      <Massa d={barriga} cor={K.cor} sombra={K.sombra} luz={12} brilho={[sh * 0.15 - 18, CYb - 18, 8, 5, -30]} corBrilho={K.brilho} opBrilho={0.8}>{interno(sh * 0.15, CYb, 21, 6, 0)}</Massa>
      {/* cabelo atrás do arco do fone */}
      {cabelo}
      {/* CABEÇA (anel C) */}
      <Massa d={cabeca} cor={K.cor} sombra={K.sombra} luz={16} brilho={[sh * 0.3 - RC * 0.5, CYc - RC * 0.55, 15, 8, -28]} corBrilho={K.brilho} opBrilho={0.85}>
        {interno(sh * 0.3, CYc, RC * 0.74, 6, 0)}
      </Massa>
      <g transform={`translate(${f1(fx)} ${fy})`}>
        <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={12.5} dist={2.85} vira={vira * 0.7} pele={K.cor} />
        {/* cílios da Estro (só com olho aberto) */}
        {es && pisca < 0.5 && !["ri", "sono", "tonto", "piscadinha"].includes(expr) && [-1, 1].map((l) => {
          const v = vira * 0.7, ex = v * 12.5 * 1.4 + l * 17.8 * (1 - Math.abs(v) * 0.28), ox = ex + l * 10, oy = expr === "maroto" ? -2 : -11;
          return <g key={l}><Risco d={`M${f1(ox)} ${oy} l${l * 8} -5`} sw={3.2} /><Risco d={`M${f1(ox - l * 2)} ${oy + 5} l${l * 9} -1`} sw={3.2} /></g>;
        })}
      </g>
      {/* fones */}
      {conchasCab && (
        <g>
          <path d={arcoFone} fill="none" stroke={C.linha} strokeWidth={12 + SW * 2} strokeLinecap="round" />
          <path d={arcoFone} fill="none" stroke={FONE_ARCO} strokeWidth={12} strokeLinecap="round" />
          <path d={arcoFone} fill="none" stroke={K.fone} strokeWidth={4} strokeLinecap="round" strokeDasharray="1 18" />
          <Concha x={-RC * sxV - 4 + sh * 0.3} y={CYc + 8} cor={K.fone} sombra={K.foneS} brilho={K.foneB} ang={0} />
          <g transform={`translate(${f1(RC * sxV + 4 + sh * 0.3)} ${CYc + 8}) scale(-1 1)`}><Concha x={0} y={0} cor={K.fone} sombra={K.foneS} brilho={K.foneB} /></g>
        </g>
      )}
      {fones === "pescoco" && (
        <g>
          <Concha x={-42} y={-78} ang={-38} tam={0.8} cor={K.fone} sombra={K.foneS} brilho={K.foneB} />
          <g transform="translate(42 -78) scale(-1 1)"><Concha x={0} y={0} ang={-38} tam={0.8} cor={K.fone} sombra={K.foneS} brilho={K.foneB} /></g>
        </g>
      )}
      {/* braços */}
      <Membro de={oE} ate={maoE} larg={11} cor={K.sombra} k={0.16} lado={ladoE} />
      <Membro de={oD} ate={maoD} larg={11} cor={K.sombra} k={0.16} lado={ladoD} />
      {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
      {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
      <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={12.5} cor={K.cor} sombra={K.sombra} lado={-1} fecha={fE} dedo={dedoE} />
      <Mao x={maoD[0]} y={maoD[1]} ang={angD ?? bD.ang} r={12.5} cor={K.cor} sombra={K.sombra} lado={1} fecha={fD} dedo={dedoD || (danca && angD !== null)} />
      {/* setinha de giro do knob */}
      {p.gira !== undefined && (
        <g transform={`translate(${MAO_GIRA[0]} ${MAO_GIRA[1]})`} opacity={0.9}>
          <path d="M-26 -22 A34 34 0 0 1 26 -22" fill="none" stroke={C.linha} strokeWidth={4} strokeLinecap="round" strokeDasharray="2 9" />
          <path d="M26 -22 l-11 -1 l6 -9 Z" fill={C.linha} transform={`rotate(${giroAng > 0 ? 0 : 180} 0 -30)`} />
        </g>
      )}
      {/* tlec! (estalo) */}
      {tlec > 0.01 && (
        <g transform={`translate(${f1(maoD[0] + 8)} ${f1(maoD[1] - 22)})`} opacity={c01(tlec * 1.6)}>
          {[-70, -30, 10, -110].map((g, i) => {
            const r0 = 16 + tlec * 10, r1 = r0 + 12 + tlec * 10, gg = (g * Math.PI) / 180;
            return <Risco key={i} d={`M${f1(Math.cos(gg) * r0)} ${f1(Math.sin(gg) * r0)} L${f1(Math.cos(gg) * r1)} ${f1(Math.sin(gg) * r1)}`} sw={4.5} />;
          })}
          <circle cx={0} cy={0} r={5 * tlec} fill={C.amarelo} stroke={C.linha} strokeWidth={2.4} />
        </g>
      )}
    </g>
  );
  return (
    <g transform={`scale(${s[0] * sq[0]} ${s[1] * sq[1]})`}>
      {sombra && <ellipse cx={0} cy={4} rx={68} ry={11} fill="#3a0d1f" opacity={0.2 * (1 + corpoY / 60)} />}
      <g transform={`translate(0 ${f1(corpoY)}) rotate(${f1(incl)} 0 -10)`}>{corpo}</g>
    </g>
  );
};
