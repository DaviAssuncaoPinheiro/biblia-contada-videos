// ELENCO do ep. 17 "Como vencer a tentação" — PESSOAS (visual v1 "Tinta e Papel", o mesmo traço dos eps. 10/16).
// Objetos, Tentador, Jesus, criatura/porta e peças da Ovelha estão em elenco2.tsx.
//
// REGRAS GERAIS (para os animadores)
// • Escala 1 = mesma escala do JESUS/Pessoa: pés na ORIGEM (0,0), rosto em (0,-318), alto da cabeça ≈ -372 (≈ 380 px de altura).
//   Posicione com <Em x y s espelho> do kit do ep. 4 (ou Ps/Ov do comum). Todo personagem pede `id` ÚNICO por instância (clipPaths).
// • Tudo dentro de um <g filter="url(#tinta)"> (o S_ do comum já faz isso). Nada de filtro extra.
// • Base de todos: <PessoaPose> = Pessoa (estilo/personagens) + pose: inclina (corpo), cab (cabeça gira no pescoço), larg (ombros),
//   vira (3/4), corrida (fase 0..1 → pernas aparecem, barra da túnica sobe), sobe (pulinho) e camadas extras (corpo/cabeca/frente).
// • Expressões: as de Pessoa (calmo, sorriso, fala, surpresa, medo, triste, olhos-fechados, espanto, choro-alegre) + `bravo` 0..1
//   (sobrancelha brava do ep. 12) + `lagrima` 0..1. Boca falando: passe `boca` (0..1) com fala(bloco, a) de tempos.ts.
//
// EXPORTS (resumo — detalhes no comentário de cada um)
//   PessoaPose, PoseProps, cicloCorrida, CORRIDA_FASES
//   DAVI_REI (preset) · DaviRei {pose: pe|andando|viu|culpa|bocejo|tedio, fase} · DaviNaCama {bocejo 0..1} · CamaPalacio · CobertaReal · Parapeito
//   JOSE17 (preset) · Jose {pose: pe|trabalha|rolo|corre|foge, fase, veste: vestido|sem} · MantoPuxado · MantoSolto · Jarro17 · RoloContas · CintoCorda
//   POTIFAR (preset) · MulherPotifar {pose: pe|chama|insiste|agarra|sobra|raiva} · PerucaEgipcia · ColarLargo
//   SANSAO (preset) · Sansao {pose: pe|forca|orgulho|fraco|atordoado|triste, comForca} · Trancas7 · BracoForte · TesouraMechas
//   CAIM17 (preset) · Caim {pose: pe|oferta|emburrado|raiva|olhaPorta|medo}
import React from "react";
import { COR } from "../../estilo/tintaPapel";
import { Pessoa, PessoaProps, Pt } from "../../estilo/personagens";
import { Hach } from "../../estilo/pecas";
import { MaoAberta } from "../04-como-vai-ser-o-ceu/kit";
import { DAVI, CoroaCabeca, Raiva } from "../10-oracao-que-deus-nao-ouve/elenco";
import { Bravo, LagrimaP } from "../12-jesus-ficou-bravo/elenco";
import { CAIM } from "../11-coisas-que-deus-odeia/elenco";
import { Feixe } from "../16-frases-que-nao-estao-na-biblia/elenco2";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const rad = (g: number) => (g * Math.PI) / 180;
const f1 = (n: number) => n.toFixed(1);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpPt = (a: Pt, b: Pt, k: number): Pt => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// =====================================================================================================================
// POSE BASE
// =====================================================================================================================
/** Uma perna do ciclo de corrida (fase em radianos). Coxa a partir do quadril; + = pra frente (+x). */
const perna = (ph: number, amp: number, L1 = 42, L2 = 42) => {
  const a = rad(amp * Math.sin(ph));
  const flex = rad((8 + 82 * Math.max(0, Math.cos(ph))) * Math.min(1, amp / 40));
  const jo: Pt = [Math.sin(a) * L1, Math.cos(a) * L1];
  const b = a - flex;
  const pe: Pt = [jo[0] + Math.sin(b) * L2, jo[1] + Math.cos(b) * L2];
  return { jo, pe, b };
};

/** Pose dos braços e do corpo num instante do ciclo de corrida (fase 0..1, correndo para +x).
 *  Devolve mãos (coord. de Pessoa), balanço da barra e a fase em radianos. */
export const cicloCorrida = (fase: number, amp = 40) => {
  const ph = fase * Math.PI * 2;
  const s = Math.sin(ph);
  const k = amp / 40;
  return {
    ph,
    maoD: [72 - 58 * s * k, -140 - 44 * Math.max(0, -s) * k] as Pt,
    maoE: [-72 + 58 * s * k, -140 - 44 * Math.max(0, s) * k] as Pt,
    barra: s * 6 * k,
  };
};
/** as 6 fases de referência do ciclo de corrida (contato, desce, passa, impulso, voo, contato) */
export const CORRIDA_FASES = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6];

export type PoseProps = Pre & {
  id: string;
  /** inclinação do corpo inteiro (graus, pivô nos pés; + = tomba para +x) */
  inclina?: number;
  /** giro da cabeça (graus, pivô no pescoço (0,-262)) */
  cab?: number;
  /** deslocamento da cabeça [dx, dy] */
  cabD?: Pt;
  /** largura do corpo (1 = Pessoa; Sansão 1.25). A cabeça não alarga. */
  larg?: number;
  /** 3/4: −1 (olha p/ −x) … 0 (frente) … 1 (olha p/ +x) */
  vira?: number;
  /** fase 0..1 do ciclo de corrida: liga as pernas (túnica sobe até `bainha`) */
  corrida?: number;
  /** amplitude da passada em graus (40 = corrida; 18 = caminhada) */
  amp?: number;
  /** y da barra da túnica quando há pernas (padrão −74) */
  bainha?: number;
  /** cor das pernas (pele) e da sandália */
  sandalia?: string;
  /** sobe o corpo (px) — pulinho/respiração */
  sobe?: number;
  /** squash/stretch [sx, sy] com pivô nos pés */
  ss?: [number, number];
  /** sobrancelha brava 0..1 (ep. 12) */
  bravo?: number;
  /** lágrima 0..1 */
  lagrima?: number;
  /** camadas extras (coordenadas de Pessoa): atrás de tudo · por cima do corpo · na cabeça (gira junto) · por cima de tudo */
  atras?: React.ReactNode; corpo?: React.ReactNode; cabeca?: React.ReactNode; frente?: React.ReactNode;
};

/** Pessoa com pose (pés na origem). Desenha o corpo e a cabeça em duas passadas recortadas para poder girar a cabeça,
 *  alargar o corpo e trocar a barra da túnica por pernas. Não use com barba "longa" (a elipse da cabeça cortaria a barba). */
export const PessoaPose: React.FC<PoseProps> = (p) => {
  const {
    id, inclina = 0, cab = 0, cabD = [0, 0], larg = 1, vira = 0, corrida, amp = 40, bainha = -74, sandalia = COR.couro, sobe = 0, ss = [1, 1],
    bravo = 0, lagrima = 0, atras, corpo, cabeca, frente, ...ps
  } = p;
  const pernas = corrida !== undefined;
  const olho: Pt = [(ps.olho?.[0] ?? 0) + vira * 10, ps.olho?.[1] ?? 0];
  const sx = larg * (1 - 0.1 * Math.abs(vira));
  const pele = ps.pele ?? COR.pele;
  const tunica = ps.tunica ?? COR.la;
  // pernas
  let dy = -sobe;
  let legs: React.ReactNode = null;
  let hem: React.ReactNode = null;
  if (pernas) {
    const ph = (corrida ?? 0) * Math.PI * 2;
    const hipY = bainha - 12;
    const L = (-hipY - 8) / 2;
    const A = perna(ph, amp, L, L), B = perna(ph + Math.PI, amp, L, L);
    const maxY = Math.max(A.pe[1], B.pe[1]) + hipY + 8;
    dy += -maxY;
    const desenha = (q: ReturnType<typeof perna>, hx: number, tras: boolean) => {
      const o: Pt = [hx, hipY], j: Pt = [hx + q.jo[0], hipY + q.jo[1]], e: Pt = [hx + q.pe[0], hipY + q.pe[1]];
      const d = `M${f1(o[0])} ${f1(o[1])} L${f1(j[0])} ${f1(j[1])} L${f1(e[0])} ${f1(e[1])}`;
      const fx = Math.cos(q.b), fy = -Math.sin(q.b);
      const pc: Pt = [e[0] + fx * 9, e[1] + fy * 9 + 2];
      const ang = (Math.atan2(fy, fx) * 180) / Math.PI;
      return (
        <g>
          <path d={d} stroke={T} strokeWidth={23} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} stroke={tras ? shade(pele, 0.88) : pele} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g transform={`translate(${f1(pc[0])} ${f1(pc[1])}) rotate(${f1(ang)})`}>
            <ellipse cx={2} cy={0} rx={17} ry={8.5} fill={tras ? shade(pele, 0.88) : pele} stroke={T} strokeWidth={4} />
            <path d="M-10 9 L18 9" stroke={T} strokeWidth={6} strokeLinecap="round" />
            <path d="M-10 9 L18 9" stroke={sandalia} strokeWidth={3} strokeLinecap="round" />
          </g>
          <path d={`M${f1(e[0] - 7)} ${f1(e[1] - 4)} l14 2`} stroke={sandalia} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    };
    legs = <g>{desenha(B, -10, true)}{desenha(A, 12, false)}</g>;
    const bal = Math.sin(ph) * 6 * (amp / 40);
    const hx = 87;
    const bd = `M${-hx} ${bainha - 2} C${-hx + 1} ${bainha + 9 - bal} ${-hx * 0.45} ${bainha + 13 - bal * 0.6} 0 ${bainha + 11} C${hx * 0.45} ${bainha + 13 + bal * 0.6} ${hx - 1} ${bainha + 9 + bal} ${hx} ${bainha - 2}`;
    hem = (
      <g transform={`scale(${sx} 1)`}>
        <path d={`${bd} Z`} fill={tunica} />
        <path d={bd} fill="none" stroke={T} strokeWidth={4.2} strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M-40 ${bainha + 2} q4 6 2 10 M30 ${bainha + 3} q-3 6 0 9`} stroke={T} strokeWidth={2} fill="none" opacity={0.6} />
      </g>
    );
  }
  const el = "M-58 -318 a58 64 0 1 0 116 0 a58 64 0 1 0 -116 0 Z";
  const base = `M-4000 -4000 L4000 -4000 L4000 ${pernas ? bainha : 4000} L-4000 ${pernas ? bainha : 4000} Z `;
  const pr = { ...ps, olho } as Pre;
  return (
    <g>
      {pernas && <ellipse cx={4} cy={4} rx={74} ry={11} fill={T} opacity={0.18} />}
      <g transform={`scale(${ss[0]} ${ss[1]}) rotate(${inclina}) translate(0 ${f1(dy)})`}>
        {atras}
        {legs}
        <clipPath id={`${id}pc`}><path d={base + el} clipRule="evenodd" /></clipPath>
        <clipPath id={`${id}pk`}><path d={el} /></clipPath>
        <g clipPath={`url(#${id}pc)`}><g transform={`scale(${sx} 1)`}><Pessoa {...pr} id={id} /></g></g>
        {hem}
        {corpo}
        <g transform={`translate(${f1(cabD[0] + vira * 12)} ${cabD[1]}) rotate(${cab + vira * 4} 0 -262)`}>
          <g clipPath={`url(#${id}pk)`}><Pessoa {...pr} id={`${id}k`} /></g>
          {bravo > 0 && <g transform={`translate(${olho[0] * 0.6} 0)`}><Bravo k={bravo} /></g>}
          {lagrima > 0 && <LagrimaP k={lagrima} />}
          {cabeca}
        </g>
        {frente}
      </g>
    </g>
  );
};

/** escurece uma cor hex (k < 1) */
export const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `#${((1 << 24) | (Math.min(255, r) << 16) | (Math.min(255, g) << 8) | Math.min(255, b)).toString(16).slice(1)}`;
};

/** mão aberta (5 dedos) por cima de uma mão-bolinha; `rot` gira (0 = dedos para cima) */
export const MaoAbertaEm: React.FC<{ at: Pt; rot?: number; s?: number; pele?: string; esp?: boolean }> = ({ at, rot = 0, s = 0.8, pele = COR.pele, esp }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${rot}) scale(${esp ? -s : s} ${s})`}><MaoAberta pele={pele} /></g>
);
/** 3 risquinhos de reação (susto/“viu”) — origem perto da cabeça */
export const Reacao: React.FC<{ lado?: 1 | -1; s?: number }> = ({ lado = 1, s = 1 }) => (
  <path transform={`scale(${lado * s} ${s})`} d="M0 0 l18 -16 M-14 -22 l4 -22 M14 22 l24 -2" stroke={T} strokeWidth={4} strokeLinecap="round" />
);

// =====================================================================================================================
// 1. DAVI REI
// =====================================================================================================================
/** Davi jovem rei: mesmo Davi do ep. 10 (túnica roxa, capa vermelha), mais ruivo e sem idade. Use com <DaviRei> (traz cachos, coroa e gola). */
export const DAVI_REI: Pre = { ...DAVI, cabelo: "#9c4a26", barbaCor: "#9c4a26", barba: "curta", idade: 0, tunica: "#74386a" };

/** cachos ruivos por cima do cabelo curto de Pessoa (coord. de Pessoa) */
export const Cachos: React.FC<{ cor?: string }> = ({ cor = DAVI_REI.cabelo! }) => {
  const topo = Array.from({ length: 9 }, (_, i) => {
    const g = rad(198 + i * 18);
    return [Math.cos(g) * 40, -334 + Math.sin(g) * 36, 10 + ((i * 7) % 3)] as [number, number, number];
  });
  return (
    <g stroke={T} strokeWidth={3.4} strokeLinejoin="round">
      {topo.map(([x, y, r], i) => <circle key={i} cx={f1(x)} cy={f1(y)} r={r} fill={cor} />)}
      <path d="M-38 -318 C-42 -360 -16 -372 0 -368 C16 -372 42 -360 38 -318 C30 -340 14 -346 0 -344 C-14 -346 -30 -340 -38 -318 Z" fill={cor} stroke="none" />
      {/* cachinhos na franja e nas têmporas */}
      {[[-30, -338], [-14, -346], [4, -347], [20, -342], [33, -332]].map(([x, y], i) => (
        <path key={i} d={`M${x - 7} ${y} a7 7 0 1 1 7 7`} fill={cor} strokeWidth={3} strokeLinecap="round" />
      ))}
      {[[-41, -318], [-42, -300], [41, -318], [42, -300]].map(([x, y], i) => <circle key={`t${i}`} cx={x} cy={y} r={8} fill={cor} />)}
      <path d="M-24 -358 a5 5 0 1 1 6 4 M10 -362 a5 5 0 1 1 6 4 M-4 -356 a4 4 0 1 1 5 3" fill="none" strokeWidth={2} stroke="#e3a070" strokeLinecap="round" />
    </g>
  );
};
/** gola de arminho sobre a capa real (branca com pintinhas pretas) */
export const GolaArminho: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-64 -258 C-34 -232 34 -232 64 -258 Q68 -246 60 -230 C32 -210 -32 -210 -60 -230 Q-68 -246 -64 -258 Z" fill="#fbf8f1" stroke={T} strokeWidth={4.2} />
    <path d="M-56 -236 q4 -5 8 0 M-36 -226 q4 -5 8 0 M28 -226 q4 -5 8 0 M48 -236 q4 -5 8 0" stroke="#d9cfbd" strokeWidth={2.4} fill="none" />
    {[[-48, -244], [-26, -232], [24, -232], [46, -244]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q3 7 0 11 q-3 -4 0 -11 z`} fill={T} stroke={T} strokeWidth={1.4} />)}
    <circle cx={0} cy={-216} r={8} fill={COR.ouro} stroke={T} strokeWidth={3} />
  </g>
);

export type PoseDavi = "pe" | "andando" | "viu" | "culpa" | "bocejo" | "tedio";
/** Davi rei em pé (pés na origem, coroa até y≈-392).
 *  pose: pe · andando (use `fase` 0..1 = 1 passada; ande o x por fora ~160 px/passada) · viu (inclina p/ +x, olhar travado, mão no parapeito
 *  em (96,-176)) · culpa (mão no rosto, cabeça baixa) · bocejo (espreguiça em pé) · tedio (mãos caídas, olhar pro alto).
 *  Qualquer prop de PessoaPose sobrescreve a pose (ex.: expr, olho, maoD). `coroa` false tira a coroa. */
export const DaviRei: React.FC<Partial<PoseProps> & { id: string; pose?: PoseDavi; fase?: number; coroa?: boolean; reacao?: boolean }> = ({ pose = "pe", fase = 0, coroa = true, reacao, ...r }) => {
  const s = Math.sin(fase * Math.PI * 2);
  const P: Record<PoseDavi, Partial<PoseProps>> = {
    pe: { expr: "calmo" },
    andando: { expr: "calmo", inclina: s * 2.5, sobe: Math.abs(Math.cos(fase * Math.PI * 2)) * 7, maoE: [-72 + 16 * s, -112], maoD: [72 + 16 * s, -112], cab: -s * 2, olho: [6, 0] },
    viu: { expr: "surpresa", inclina: 7, cab: 5, olho: [14, -3], maoD: [96, -176], maoE: [-44, -206] },
    culpa: { expr: "triste", cab: 12, cabD: [4, 6], olho: [-2, 7], maoD: [22, -326], maoE: [-62, -132], ss: [1.02, 0.96] },
    bocejo: { expr: "surpresa", boca: 1.25, piscar: true, maoE: [-96, -372], maoD: [96, -372], sobe: 6, cab: -4 },
    tedio: { expr: "triste", olho: [4, -6], maoE: [-62, -96], maoD: [62, -96], cab: 4, ss: [1.02, 0.97] },
  };
  const q = { ...DAVI_REI, ...P[pose], ...r } as PoseProps;
  const maoRosto = pose === "culpa" && !r.maoD;
  return (
    <PessoaPose {...q}
      corpo={<g>{q.manto && <GolaArminho />}{r.corpo}</g>}
      cabeca={<g><Cachos cor={q.cabelo} />{coroa && <CoroaCabeca y={-372} s={0.52} />}{r.cabeca}</g>}
      frente={<g>
        {maoRosto && <MaoAbertaEm at={[18, -318]} rot={-20} s={0.95} pele={q.pele} />}
        {(reacao ?? pose === "viu") && <g transform="translate(64 -376)"><Reacao /></g>}
        {pose === "bocejo" && <path d="M58 -330 q14 -6 26 0 M60 -310 q16 -2 26 6" stroke={T} strokeWidth={3.4} fill="none" strokeLinecap="round" />}
        {r.frente}
      </g>}
    />
  );
};

/** cama de palácio, cabeceira à ESQUERDA; origem = chão no centro; colchão em y≈-176. w (largura, padrão 660). */
export const CamaPalacio: React.FC<{ w?: number; id?: string }> = ({ w = 660, id = "cama" }) => {
  const x0 = -w / 2, x1 = w / 2;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* pés torneados */}
      {[x0 + 30, x1 - 30].map((x, i) => (
        <path key={i} d={`M${x - 14} -40 L${x + 14} -40 L${x + 10} -18 Q${x + 16} -8 ${x + 8} 0 L${x - 8} 0 Q${x - 16} -8 ${x - 10} -18 Z`} fill="#6b3f24" stroke={T} strokeWidth={4.5} />
      ))}
      {/* estrado */}
      <path d={`M${x0 + 4} -122 L${x1 - 4} -122 L${x1} -40 L${x0} -40 Z`} fill="#8a5530" stroke={T} strokeWidth={5.5} />
      <path d={`M${x0 + 24} -104 L${x1 - 24} -104 L${x1 - 26} -58 L${x0 + 26} -58 Z`} fill="none" stroke={COR.ouro} strokeWidth={4} />
      {Array.from({ length: Math.floor((w - 80) / 70) }, (_, i) => <circle key={i} cx={x0 + 70 + i * 70} cy={-81} r={7} fill={COR.ouro} stroke={T} strokeWidth={2.4} />)}
      {/* cabeceira alta, arredondada */}
      <path d={`M${x0 - 36} 0 L${x0 - 36} -330 C${x0 - 36} -400 ${x0 + 60} -400 ${x0 + 60} -330 L${x0 + 60} -40 L${x0 + 22} -40 L${x0 + 22} 0 Z`} fill="#7a4a2a" stroke={T} strokeWidth={5.5} />
      <path d={`M${x0 - 18} -150 L${x0 - 18} -326 C${x0 - 18} -374 ${x0 + 42} -374 ${x0 + 42} -326 L${x0 + 42} -150 Z`} fill="#6f3a64" stroke={T} strokeWidth={4} />
      <path d={`M${x0 + 12} -340 l0 -16 M${x0 + 4} -348 l16 0`} stroke={COR.ouro} strokeWidth={5} />
      <circle cx={x0 + 12} cy={-394} r={11} fill={COR.ouro} stroke={T} strokeWidth={3.5} />
      {/* pezeira baixa */}
      <path d={`M${x1 - 40} 0 L${x1 - 40} -214 C${x1 - 40} -240 ${x1 + 24} -240 ${x1 + 24} -214 L${x1 + 24} 0 Z`} fill="#7a4a2a" stroke={T} strokeWidth={5.5} />
      <circle cx={x1 - 8} cy={-246} r={10} fill={COR.ouro} stroke={T} strokeWidth={3.5} />
      {/* colchão */}
      <path d={`M${x0 + 56} -178 C${x0 + 60} -196 ${x1 - 60} -198 ${x1 - 40} -180 L${x1 - 40} -122 L${x0 + 56} -122 Z`} fill="#f3e9d2" stroke={T} strokeWidth={5} />
      <clipPath id={`${id}cl`}><path d={`M${x0 + 56} -178 C${x0 + 60} -196 ${x1 - 60} -198 ${x1 - 40} -180 L${x1 - 40} -122 L${x0 + 56} -122 Z`} /></clipPath>
      <Hach id={`${id}h`} clip={`${id}cl`} x0={x0 + 56} y0={-150} x1={x1 - 40} y1={-122} ang={-20} gap={9} op={0.4} seed={5} />
      {/* travesseiros */}
      <path d={`M${x0 + 64} -190 C${x0 + 56} -236 ${x0 + 190} -244 ${x0 + 200} -200 C${x0 + 204} -176 ${x0 + 70} -168 ${x0 + 64} -190 Z`} fill="#fbf8f1" stroke={T} strokeWidth={4.5} />
      <path d={`M${x0 + 110} -214 q20 -8 40 0`} stroke={T} strokeWidth={2.2} fill="none" opacity={0.6} />
      <path d={`M${x0 + 64} -192 C${x0 + 52} -150 ${x0 + 150} -140 ${x0 + 168} -180`} fill="#d9b84a" stroke={T} strokeWidth={4} opacity={0} />
    </g>
  );
};
/** coberta real (roxa com barra dourada) para pôr POR CIMA de quem está deitado na CamaPalacio. `arfa` 0..1 (respiração). */
export const CobertaReal: React.FC<{ w?: number; arfa?: number; ate?: number }> = ({ w = 660, arfa = 0, ate = 0.36 }) => {
  const x0 = -w / 2 + w * ate, x1 = w / 2 - 34;
  const top = -262 - arfa * 6;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x0} -230 C${x0 + 10} ${top} ${x0 + 120} ${top - 8} ${x1 - 110} ${top + 4} C${x1 - 40} ${top + 8} ${x1 + 4} -250 ${x1 + 10} -200 L${x1 + 16} -96 C${x1 - 140} -84 ${x0 + 60} -86 ${x0 - 20} -100 Z`} fill="#6f3a64" stroke={T} strokeWidth={5} />
      <path d={`M${x0 - 14} -112 C${x0 + 60} -98 ${x1 - 140} -96 ${x1 + 14} -110`} stroke={COR.ouro} strokeWidth={12} fill="none" />
      <path d={`M${x0 - 14} -112 C${x0 + 60} -98 ${x1 - 140} -96 ${x1 + 14} -110`} stroke={T} strokeWidth={2} fill="none" strokeDasharray="6 10" />
      <path d={`M${x0} -230 C${x0 + 8} -190 ${x0 - 4} -140 ${x0 - 18} -104`} stroke="#8e5285" strokeWidth={10} fill="none" />
      <path d={`M${x0 + 110} ${top + 10} q30 60 8 140 M${x1 - 120} ${top + 14} q-20 60 4 130`} stroke={T} strokeWidth={2.4} fill="none" opacity={0.45} />
    </g>
  );
};

/** Davi deitado na cama (cabeça à esquerda), entediado. Origem = chão no centro da cama.
 *  bocejo 0..1 (0 = tédio olhando o teto; 1 = boca aberta, olhos fechados, braço espreguiçando); arfa 0..1 (respiração);
 *  coberta: desenha a CobertaReal por cima (padrão true). */
export const DaviNaCama: React.FC<{ id: string; bocejo?: number; arfa?: number; w?: number; coberta?: boolean; piscar?: boolean; olho?: Pt }> = ({ id, bocejo = 0, arfa = 0, w = 660, coberta = true, piscar, olho }) => {
  const k = c01(bocejo);
  const maoD: Pt = lerpPt([60, -232], [150, -300], k);
  return (
    <g>
      <CamaPalacio w={w} id={`${id}c`} />
      <g transform={`translate(${-w / 2 + 448} ${-214 - arfa * 3}) rotate(-90)`}>
        <PessoaPose id={id} {...DAVI_REI} manto={undefined} expr={k > 0.25 ? "surpresa" : "triste"} boca={k > 0.25 ? 0.4 + k * 0.9 : undefined} piscar={piscar ?? k > 0.45}
          olho={olho ?? [k > 0.25 ? 0 : -6, k > 0.25 ? 0 : -2]} maoD={maoD} maoE={[-60, -150]} cab={-4}
          cabeca={<g><Cachos cor={DAVI_REI.cabelo} /><CoroaCabeca y={-370} s={0.5} /></g>}
          frente={k > 0.5 ? <path d="M60 -330 q14 -6 26 0 M62 -308 q16 -2 26 6" stroke={T} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={c01((k - 0.5) * 3)} /> : null} />
      </g>
      {coberta && <CobertaReal w={w} arfa={arfa} ate={0.3} />}
    </g>
  );
};

/** parapeito (balaustrada de pedra) do terraço; origem = chão no centro; corrimão em y≈-196. vaso: planta num vaso na ponta direita. */
export const Parapeito: React.FC<{ w?: number; vaso?: boolean; id?: string }> = ({ w = 760, vaso = true, id = "parap" }) => {
  const n = Math.max(3, Math.floor(w / 68));
  const xs = Array.from({ length: n }, (_, i) => -w / 2 + 50 + (i * (w - 100)) / (n - 1));
  const bal = (x: number) => `M${x - 13} -34 C${x - 24} -60 ${x - 20} -80 ${x - 9} -96 C${x - 18} -122 ${x - 14} -150 ${x - 10} -170 L${x + 10} -170 C${x + 14} -150 ${x + 18} -122 ${x + 9} -96 C${x + 20} -80 ${x + 24} -60 ${x + 13} -34 Z`;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 - 6} -36 L${-w / 2 + 6} -36 Z`} fill="#cdbf9f" stroke={T} strokeWidth={5} />
      {xs.map((x, i) => (
        <g key={i}>
          <path d={bal(x)} fill="#e6dcc4" stroke={T} strokeWidth={4} />
          <clipPath id={`${id}b${i}`}><path d={bal(x)} /></clipPath>
          <Hach id={`${id}bh${i}`} clip={`${id}b${i}`} x0={x + 2} y0={-170} x1={x + 26} y1={-34} ang={-70} gap={6} sw={1.4} op={0.55} seed={i + 2} />
          <path d={`M${x - 11} -96 L${x + 11} -96`} stroke={T} strokeWidth={2.4} />
        </g>
      ))}
      <path d={`M${-w / 2 - 14} -168 L${w / 2 + 14} -168 L${w / 2 + 18} -196 L${-w / 2 - 18} -196 Z`} fill="#e9dfc6" stroke={T} strokeWidth={5.5} />
      <path d={`M${-w / 2 - 10} -176 L${w / 2 + 10} -176`} stroke={T} strokeWidth={2} opacity={0.5} />
      {/* pilares das pontas */}
      {[-w / 2, w / 2].map((x, i) => <path key={i} d={`M${x - 22} -36 L${x - 22} -168 L${x + 22} -168 L${x + 22} -36 Z`} fill="#ddd1b5" stroke={T} strokeWidth={5} />)}
      {vaso && (
        <g transform={`translate(${w / 2} -196)`}>
          <path d="M-8 -20 C-40 -70 -70 -80 -86 -78 M0 -22 C-6 -80 10 -110 22 -124 M6 -20 C30 -60 60 -70 80 -66" stroke={T} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M-8 -20 C-40 -70 -70 -80 -86 -78 M0 -22 C-6 -80 10 -110 22 -124 M6 -20 C30 -60 60 -70 80 -66" stroke={COR.salvia2} strokeWidth={5} fill="none" strokeLinecap="round" />
          {[[-60, -76, -30], [-34, -60, -50], [14, -100, 10], [6, -70, -20], [50, -66, 30], [70, -68, 10]].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx={16} ry={7} transform={`rotate(${r} ${x} ${y})`} fill={COR.salvia} stroke={T} strokeWidth={3} />
          ))}
          <path d="M-30 0 L30 0 L24 -30 L-24 -30 Z" fill="#c46a3a" stroke={T} strokeWidth={4.5} />
          <path d="M-28 -30 L28 -30 L28 -38 L-28 -38 Z" fill="#b25a30" stroke={T} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

// =====================================================================================================================
// 3. JOSÉ (escravo hebreu no Egito) + MANTO
// =====================================================================================================================
/** José jovem: túnica clara curta (corre com pernas de fora), cabelo curto escuro, sem barba. Use com <Jose> (traz o cinto de corda). */
export const JOSE17: Pre = { tunica: "#efe5cc", tunicaSombra: true, cabelo: "#2a1d17", cabeloTipo: "curto", barba: "nenhuma", pele: "#e0a67c" };
/** cor da veste de cima de José (MantoJose) */
export const MANTO_JOSE = { cor: "#4f7397", cor2: "#3c5c7c", barra: "#e6d3a3" };

/** cinto de corda torcida com nó e pontas (coord. de Pessoa; y −150) */
export const CintoCorda: React.FC<{ y?: number; balanco?: number }> = ({ y = -150, balanco = 0 }) => {
  const d = `M-62 ${y - 2} C-30 ${y + 8} 30 ${y + 8} 62 ${y - 2}`;
  return (
    <g strokeLinecap="round" fill="none">
      <path d={d} stroke={T} strokeWidth={12} />
      <path d={d} stroke="#c9a46a" strokeWidth={6.5} />
      <path d={d} stroke="#8a6a3a" strokeWidth={6.5} strokeDasharray="3 7" />
      <g transform={`translate(24 ${y + 5}) rotate(${balanco})`}>
        <path d="M0 0 C-4 14 -8 28 -6 44 M4 0 C8 16 12 30 12 42" stroke={T} strokeWidth={9} />
        <path d="M0 0 C-4 14 -8 28 -6 44 M4 0 C8 16 12 30 12 42" stroke="#c9a46a" strokeWidth={4} />
        <path d="M-10 44 l4 8 M-4 44 l0 9 M8 42 l2 9 M14 42 l4 8" stroke={T} strokeWidth={2.4} />
        <ellipse cx={2} cy={0} rx={10} ry={8} fill="#c9a46a" stroke={T} strokeWidth={3.4} />
      </g>
    </g>
  );
};

/** jarro de barro (ânfora) — origem = base; altura 160. Para o ombro: gire ~−20. */
export const Jarro17: React.FC<{ cor?: string }> = ({ cor = "#c98a5a" }) => (
  <g strokeLinejoin="round">
    <path d="M-12 -160 L12 -160 L14 -142 C56 -128 62 -60 30 -18 L16 0 L-16 0 L-30 -18 C-62 -60 -56 -128 -14 -142 Z" fill={cor} stroke={T} strokeWidth={5} />
    <path d="M-14 -142 C-40 -150 -46 -120 -36 -110 M14 -142 C40 -150 46 -120 36 -110" fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" />
    <path d="M-14 -142 C-40 -150 -46 -120 -36 -110 M14 -142 C40 -150 46 -120 36 -110" fill="none" stroke={cor} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M-44 -88 C-14 -78 14 -78 44 -88 M-40 -70 C-14 -62 14 -62 40 -70" stroke="#8f5232" strokeWidth={4} fill="none" />
    <ellipse cx={0} cy={-160} rx={16} ry={5} fill="#7a4c2c" stroke={T} strokeWidth={3.5} />
    <path d="M-30 -118 C-38 -96 -36 -60 -22 -36" stroke="#e6b48a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
/** rolo de contas (administração da casa de Potifar): rolo aberto entre as mãos; origem = centro; w (largura). */
export const RoloContas: React.FC<{ w?: number }> = ({ w = 150 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} -46 L${w / 2} -50 L${w / 2 + 2} 46 L${-w / 2 - 2} 50 Z`} fill="#f2e3c0" stroke={T} strokeWidth={4.5} />
    {[-28, -10, 8, 26].map((y, i) => <g key={i}><path d={`M${-w / 2 + 16} ${y} l${w * 0.4} -1`} stroke={T} strokeWidth={2.4} strokeDasharray="5 4" /><path d={`M${w * 0.12} ${y} l4 -10 m4 10 l4 -10 m4 10 l4 -10 m4 10 l4 -10`} stroke={COR.verm} strokeWidth={2.2} /></g>)}
    <rect x={-w / 2 - 14} y={-58} width={20} height={116} rx={9} fill="#d9c49a" stroke={T} strokeWidth={4.5} />
    <rect x={w / 2 - 6} y={-60} width={20} height={116} rx={9} fill="#d9c49a" stroke={T} strokeWidth={4.5} />
  </g>
);

/** a veste de cima de José VESTIDA: é o `manto` capa de Pessoa nessa cor (passe em `manto`). */
export const MANTO_JOSE_VESTIDO = { cor: MANTO_JOSE.cor, cor2: MANTO_JOSE.cor2, tipo: "capa" as const };

/** Manto sendo PUXADO: pano que sai dos ombros de José (coord. de José: ombros em (±48,−250)) e vai até a mão que puxa (`ate`).
 *  tensao 0..1: 0 = pano frouxo com dobras; 1 = esticado (dobras retas, risquinhos de tensão). Desenhe no slot `atras` de José
 *  (fica preso às costas) — ou solto na cena, nas coord. de José. */
export const MantoPuxado: React.FC<{ ate: Pt; tensao?: number; de?: [Pt, Pt] }> = ({ ate, tensao = 0.5, de = [[-48, -252], [44, -246]] }) => {
  const k = c01(tensao);
  const [a, b] = de;
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const sag = (1 - k) * 70;
  const larg = lerp(60, 34, k);
  // borda de cima e de baixo do pano até a mão
  const dx = ate[0] - m[0], dy = ate[1] - m[1], L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  const up: Pt = [ate[0] + nx * larg * 0.25, ate[1] + ny * larg * 0.25 - 4], dn: Pt = [ate[0] - nx * larg * 0.25, ate[1] - ny * larg * 0.25 + 4];
  const c1: Pt = [m[0] + dx * 0.5, m[1] + dy * 0.5 - 30 + sag * 0.3];
  const c2: Pt = [m[0] + dx * 0.5, m[1] + dy * 0.5 + 90 + sag];
  const d = `M${f1(a[0])} ${f1(a[1])} Q${f1(c1[0])} ${f1(c1[1])} ${f1(up[0])} ${f1(up[1])} L${f1(dn[0])} ${f1(dn[1])} Q${f1(c2[0])} ${f1(c2[1])} ${f1(b[0])} ${f1(b[1] + 120)} L${f1(b[0])} ${f1(b[1])} Z`;
  const dobras = [0.25, 0.5, 0.75].map((t) => {
    const p0: Pt = lerpPt([a[0], a[1] + 40], [b[0], b[1] + 90], t);
    const cx = lerp(c1[0], c2[0], t), cy = lerp(c1[1], c2[1], t);
    return `M${f1(p0[0])} ${f1(p0[1])} Q${f1(cx)} ${f1(cy - (1 - k) * 30 * Math.sin(t * 9))} ${f1(ate[0])} ${f1(ate[1])}`;
  }).join(" ");
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill={MANTO_JOSE.cor} stroke={T} strokeWidth={4.6} />
      <path d={dobras} stroke={T} strokeWidth={2.2} fill="none" opacity={0.55} />
      <path d={`M${f1(b[0])} ${f1(b[1] + 120)} Q${f1(c2[0])} ${f1(c2[1])} ${f1(dn[0])} ${f1(dn[1])}`} stroke={MANTO_JOSE.barra} strokeWidth={7} fill="none" />
      {k > 0.6 && <path d={`M${f1(ate[0] + nx * 40)} ${f1(ate[1] + ny * 40)} l${f1(nx * 16)} ${f1(ny * 16)} M${f1(ate[0] - nx * 44)} ${f1(ate[1] - ny * 44)} l${f1(-nx * 16)} ${f1(-ny * 16)}`} stroke={T} strokeWidth={3.4} opacity={(k - 0.6) * 2.5} />}
    </g>
  );
};

/** Manto SOLTO pendurado: origem = ponto onde a mão segura (desenhe a mão por cima depois). balanco = graus (use balanco() da dinâmica). */
export const MantoSolto: React.FC<{ balanco?: number; s?: number; amassado?: number }> = ({ balanco = 0, s = 1, amassado = 0 }) => (
  <g transform={`rotate(${balanco}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M-10 -8 C-40 10 -70 60 -${76 + amassado * 10} 150 C-60 170 -30 160 -14 178 C6 162 30 176 52 164 C${60 + amassado * 6} 100 40 30 12 -8 Z`} fill={MANTO_JOSE.cor} stroke={T} strokeWidth={4.6} />
    <path d="M-76 150 C-60 170 -30 160 -14 178 C6 162 30 176 52 164" stroke={MANTO_JOSE.barra} strokeWidth={7} fill="none" />
    <path d="M-4 0 C-20 50 -36 100 -40 156 M4 2 C2 60 -4 110 -8 166 M8 0 C24 50 34 100 30 160" stroke={T} strokeWidth={2.2} fill="none" opacity={0.55} />
    <path d="M-12 -8 C-4 -14 6 -14 12 -8" stroke={MANTO_JOSE.cor2} strokeWidth={8} fill="none" />
  </g>
);

export type PoseJose = "pe" | "trabalha" | "rolo" | "corre" | "foge";
/** José (pés na origem; ~380 px). pose: pe · trabalha (jarro no ombro direito) · rolo (rolo de contas no peito) ·
 *  corre (ciclo: `fase` 0..1; mova o x por fora ≈ 300 px por ciclo) · foge (corre olhando para trás, com medo).
 *  veste: "vestido" (manto azul nas costas, capa) | "sem". Para o manto sendo puxado passe `atras={<MantoPuxado ate={…}/>}` com veste="sem".
 *  Correndo para −x: espelhe com <Em espelho>. */
export const Jose: React.FC<Partial<PoseProps> & { id: string; pose?: PoseJose; fase?: number; veste?: "vestido" | "sem" }> = ({ pose = "pe", fase = 0, veste = "sem", ...r }) => {
  const cc = cicloCorrida(fase);
  const P: Record<PoseJose, Partial<PoseProps>> = {
    pe: { expr: "calmo" },
    trabalha: { expr: "sorriso", maoD: [74, -286], maoE: [-70, -112], cab: -5, inclina: -2 },
    rolo: { expr: "calmo", maoE: [-58, -196], maoD: [62, -196], olho: [0, 5], cab: 4 },
    corre: { expr: "fala", boca: 0.5, corrida: fase, inclina: 9, maoD: cc.maoD, maoE: cc.maoE, olho: [9, 0], cab: 3 },
    foge: { expr: "medo", corrida: fase, inclina: 11, maoD: cc.maoD, maoE: cc.maoE, olho: [-14, -2], cab: -12, cabD: [-6, 0] },
  };
  const q = { ...JOSE17, ...(veste === "vestido" ? { manto: MANTO_JOSE_VESTIDO } : {}), ...P[pose], ...r } as PoseProps;
  const correndo = pose === "corre" || pose === "foge";
  return (
    <PessoaPose {...q}
      cabeca={<g><path d="M-30 -352 q8 -9 18 -5 M-6 -360 q10 -6 20 -1 M18 -352 q7 -2 12 5" stroke="#6e5646" strokeWidth={3.4} fill="none" strokeLinecap="round" />{r.cabeca}</g>}
      corpo={<g><CintoCorda balanco={correndo ? Math.sin(cc.ph) * 14 : 0} />{r.corpo}</g>}
      frente={<g>
        {pose === "trabalha" && <g><g transform="translate(96 -228) rotate(14) scale(0.8)"><Jarro17 /></g><circle cx={74} cy={-286} r={15} fill={q.pele} stroke={T} strokeWidth={4} /></g>}
        {pose === "rolo" && <g><g transform="translate(2 -196) rotate(-4)"><RoloContas w={140} /></g><circle cx={-58} cy={-196} r={15} fill={q.pele} stroke={T} strokeWidth={4} /><circle cx={62} cy={-196} r={15} fill={q.pele} stroke={T} strokeWidth={4} /></g>}
        {pose === "foge" && <g transform="translate(-70 -380)"><Reacao lado={-1} /></g>}
        {correndo && <path d={`M-120 ${-200 + Math.sin(cc.ph) * 4} l-60 0 M-110 -150 l-80 0 M-126 -100 l-50 0`} stroke={T} strokeWidth={4} strokeLinecap="round" opacity={0.55} />}
        {r.frente}
      </g>}
    />
  );
};

// =====================================================================================================================
// 4. MULHER DE POTIFAR (nobre egípcia — vestido longo modesto, xale, peruca, colar largo)
// =====================================================================================================================
export const POTIFAR: Pre = { tunica: "#f6f0e2", tunicaSombra: true, manto: { cor: "#3f7f86", cor2: "#2f6a70", tipo: "xale" }, pele: "#d39a72", cabelo: "#17110e", cabeloTipo: "curto", barba: "nenhuma" };

/** peruca egípcia preta (franja reta + laterais em corte reto) com tiara dourada e olho delineado. Coord. de Pessoa. `olho` = mesmo olho de Pessoa. */
export const PerucaEgipcia: React.FC<{ olho?: Pt; fechado?: boolean; cor?: string }> = ({ olho = [0, 0], fechado, cor = POTIFAR.cabelo! }) => {
  const [ox, oy] = olho;
  const peruca = "M-56 -232 L-58 -322 C-60 -384 60 -384 58 -322 L56 -232 L35 -232 L35 -341 L-35 -341 L-35 -232 Z";
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={peruca} fill={cor} stroke={T} strokeWidth={4.2} />
      <path d="M-24 -344 L-24 -366 M-12 -344 L-12 -372 M0 -344 L0 -374 M12 -344 L12 -372 M24 -344 L24 -366 M-46 -320 L-46 -244 M-40 -320 L-40 -244 M46 -320 L46 -244 M40 -320 L40 -244" stroke="#4a3a36" strokeWidth={2} opacity={0.8} />
      {/* tiara */}
      <path d="M-56 -344 C-30 -360 30 -360 56 -344" stroke={T} strokeWidth={10} fill="none" />
      <path d="M-56 -344 C-30 -360 30 -360 56 -344" stroke={COR.ouro} strokeWidth={5} fill="none" />
      <circle cx={0} cy={-356} r={7} fill="#3f7f86" stroke={T} strokeWidth={2.6} />
      {/* contas na ponta das laterais */}
      {[-50, -40, 40, 50].map((x, i) => <rect key={i} x={x - 4} y={-240} width={8} height={12} rx={2} fill={i % 3 === 0 ? COR.ouro : "#3f7f86"} stroke={T} strokeWidth={2} />)}
      {/* delineado (kohl) */}
      {!fechado && (
        <g stroke={T} strokeWidth={2.2} fill="none">
          <path d={`M${-6 + ox} ${-323 + oy} Q${-12 + ox} ${-330 + oy} ${-19 + ox} ${-322 + oy} l-8 0`} />
          <path d={`M${7 + ox} ${-323 + oy} Q${13 + ox} ${-330 + oy} ${20 + ox} ${-322 + oy} l8 0`} />
        </g>
      )}
      {fechado && <path d={`M${-24 + ox} ${-321} l-5 -2 M${25 + ox} ${-321} l5 -2`} stroke={T} strokeWidth={2.4} />}
    </g>
  );
};
/** colar largo egípcio (usekh): meia-lua no peito, faixas ouro/turquesa/vermelho com gotinhas. Coord. de Pessoa. */
export const ColarLargo: React.FC = () => {
  const banda = (r: number) => `M${-r} -258 A${r} ${r * 0.72} 0 0 0 ${r} -258`;
  return (
    <g strokeLinejoin="round" fill="none">
      <path d="M-62 -258 A62 46 0 0 0 62 -258 L30 -258 A30 20 0 0 1 -30 -258 Z" fill={COR.ouro} stroke={T} strokeWidth={4.2} />
      <path d={banda(52)} stroke="#3f7f86" strokeWidth={7} />
      <path d={banda(42)} stroke={COR.verm} strokeWidth={5} />
      <path d={banda(36)} stroke={T} strokeWidth={1.6} strokeDasharray="3 5" />
      {Array.from({ length: 11 }, (_, i) => {
        const g = rad(10 + i * 16), x = -Math.cos(g) * 62, y = -258 + Math.sin(g) * 46;
        return <path key={i} d={`M${f1(x)} ${f1(y)} q4 8 0 12 q-4 -4 0 -12 z`} fill={i % 2 ? "#3f7f86" : COR.ouro} stroke={T} strokeWidth={1.8} />;
      })}
    </g>
  );
};

export type PosePotifar = "pe" | "chama" | "insiste" | "agarra" | "sobra" | "raiva";
/** Mulher de Potifar (pés na origem; peruca até y≈-382). Nada sensual: vestido até os pés, xale, braços cobertos.
 *  pose: pe · chama (mão estendida, palma pra cima) · insiste (inclina, as duas mãos pra frente) · agarra (mãos fechadas em
 *  (126,−236)/(104,−200) — ponha a ponta do MantoPuxado ali) · sobra (manto na mão, espanto) · raiva (manto na mão, bravo).
 *  Mão com manto: maoD = (104,−214); o MantoSolto já vem desenhado (passe `semManto` para tirar). */
export const MulherPotifar: React.FC<Partial<PoseProps> & { id: string; pose?: PosePotifar; semManto?: boolean; a?: number }> = ({ pose = "pe", semManto, a = 0, ...r }) => {
  const P: Record<PosePotifar, Partial<PoseProps>> = {
    pe: { expr: "calmo", maoE: [-58, -150], maoD: [58, -150] },
    chama: { expr: "fala", boca: 0.45, maoD: [128, -214], maoE: [-58, -150], inclina: 4, cab: -6, olho: [10, 0] },
    insiste: { expr: "fala", boca: 0.6, maoD: [124, -226], maoE: [100, -180], inclina: 8, cab: -4, olho: [12, 0], bravo: 0.35 },
    agarra: { expr: "fala", boca: 0.35, maoD: [126, -236], maoE: [104, -200], inclina: 11, cab: -2, olho: [13, 0], bravo: 0.6 },
    sobra: { expr: "espanto", maoD: [104, -214], maoE: [-30, -292], inclina: -5, cab: 6, olho: [12, -2] },
    raiva: { expr: "triste", maoD: [104, -214], maoE: [-84, -170], inclina: 2, olho: [12, 0], bravo: 1 },
  };
  const q = { ...POTIFAR, ...P[pose], ...r } as PoseProps;
  const comManto = (pose === "sobra" || pose === "raiva") && !semManto;
  const md = q.maoD ?? [58, -150];
  return (
    <PessoaPose {...q}
      corpo={<g><ColarLargo />{r.corpo}</g>}
      cabeca={<g><PerucaEgipcia olho={q.olho} fechado={q.piscar || q.expr === "olhos-fechados"} />{r.cabeca}</g>}
      frente={<g>
        {pose === "chama" && <MaoAbertaEm at={md} rot={70} s={0.8} pele={q.pele} />}
        {comManto && <g><g transform={`translate(${md[0]} ${md[1]})`}><MantoSolto balanco={Math.sin(a * 3) * 4} s={0.95} /></g><circle cx={md[0]} cy={md[1]} r={15} fill={q.pele} stroke={T} strokeWidth={4} /></g>}
        {pose === "raiva" && <g transform="translate(52 -372)"><Raiva a={a} s={0.6} /></g>}
        {pose === "sobra" && <g transform="translate(-60 -378)"><Reacao lado={-1} /></g>}
        {r.frente}
      </g>}
    />
  );
};

// =====================================================================================================================
// 5. SANSÃO (forte: corpo 1.25, braços nus, 7 tranças) — e sem força (raspado)
// =====================================================================================================================
export const SANSAO: Pre = { tunica: "#a8744a", tunicaSombra: true, manto: { cor: "#6b4a2c", tipo: "faixa" }, pele: "#cf9468", cabelo: "#241915", barba: "cheia", cabeloTipo: "curto" };
/** cor do cabelo raspado (sem força) */
export const SANSAO_RASPADO = "#5b4a40";

/** uma trança (gomos alternados) de `de` até `ate`, curvando por `c`. */
export const Tranca: React.FC<{ de: Pt; c: Pt; ate: Pt; cor?: string; larg?: number; n?: number }> = ({ de, c, ate, cor = SANSAO.cabelo!, larg = 7.5, n = 8 }) => {
  const P = (t: number): Pt => [(1 - t) ** 2 * de[0] + 2 * (1 - t) * t * c[0] + t * t * ate[0], (1 - t) ** 2 * de[1] + 2 * (1 - t) * t * c[1] + t * t * ate[1]];
  const segs = Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n, p = P(t), p2 = P(Math.min(1, t + 0.02)), p1 = P(Math.max(0, t - 0.02));
    const ang = (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;
    return { p, ang, lado: i % 2 ? 1 : -1 };
  });
  const L = Math.hypot(ate[0] - de[0], ate[1] - de[1]) / n;
  return (
    <g strokeLinejoin="round">
      {segs.slice().reverse().map(({ p, ang, lado }, i) => (
        <ellipse key={i} cx={0} cy={lado * 1.8} rx={L * 0.66} ry={larg} transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(ang + lado * 24)})`} fill={cor} stroke={T} strokeWidth={2.6} />
      ))}
      <g transform={`translate(${f1(ate[0])} ${f1(ate[1])})`}>
        <path d="M-6 0 Q-7 8 -4 14 L4 14 Q7 8 6 0 Z" fill={cor} stroke={T} strokeWidth={2.6} strokeLinejoin="round" />
        <rect x={-7} y={-5} width={14} height={8} rx={3} fill={COR.couro} stroke={T} strokeWidth={2.4} />
      </g>
    </g>
  );
};
/** as 7 tranças (4 à esquerda, 3 à direita) — coord. de Pessoa; `balanco` (graus) faz as pontas balançarem. */
export const Trancas7: React.FC<{ balanco?: number; cor?: string }> = ({ balanco = 0, cor }) => {
  const b = balanco;
  const L: [Pt, Pt, Pt][] = [
    [[-34, -356], [-62, -330], [-64 + b, -176]],
    [[-40, -340], [-74, -300], [-88 + b, -192]],
    [[-42, -322], [-84, -270], [-112 + b, -214]],
    [[-38, -302], [-62, -260], [-40 + b, -160]],
    [[34, -356], [62, -330], [62 + b, -178]],
    [[40, -338], [76, -296], [92 + b, -196]],
    [[42, -316], [80, -262], [44 + b, -164]],
  ];
  return <g>{L.map(([d, c, e], i) => <Tranca key={i} de={d} c={c} ate={e} cor={cor} />)}</g>;
};

/** braço nu musculoso: ombro → cotovelo → mão (punho fechado ou aberto), com bíceps e munhequeira de couro. */
export const BracoForte: React.FC<{ o: Pt; e: Pt; m: Pt; pele?: string; punho?: boolean; munhequeira?: boolean }> = ({ o, e, m, pele = SANSAO.pele!, punho = true, munhequeira = true }) => {
  const d1 = `M${o[0]} ${o[1]} L${e[0]} ${e[1]}`, d2 = `M${e[0]} ${e[1]} L${m[0]} ${m[1]}`;
  const bx = lerp(o[0], e[0], 0.45), by = lerp(o[1], e[1], 0.45);
  const ang = Math.atan2(e[1] - o[1], e[0] - o[0]);
  const ang2 = Math.atan2(m[1] - e[1], m[0] - e[0]);
  const nx = -Math.sin(ang), ny = Math.cos(ang);
  const lado = Math.sign(o[0]) || 1;
  // bíceps: lado de fora (para cima quando o braço está levantado)
  const sgn = ny * -1 > 0 ? 1 : -1;
  const bc: Pt = [bx + nx * 10 * sgn * (lado), by + ny * 10 * sgn * lado];
  const w: Pt = [lerp(e[0], m[0], 0.78), lerp(e[1], m[1], 0.78)];
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d1} stroke={T} strokeWidth={50} /><path d={d2} stroke={T} strokeWidth={40} />
      <ellipse cx={f1(bc[0])} cy={f1(bc[1])} rx={28} ry={21} transform={`rotate(${f1((ang * 180) / Math.PI)} ${f1(bc[0])} ${f1(bc[1])})`} fill={T} />
      <path d={d1} stroke={pele} strokeWidth={41} /><path d={d2} stroke={pele} strokeWidth={31} />
      <ellipse cx={f1(bc[0])} cy={f1(bc[1])} rx={23} ry={16} transform={`rotate(${f1((ang * 180) / Math.PI)} ${f1(bc[0])} ${f1(bc[1])})`} fill={pele} />
      <path d={`M${f1(bc[0] - Math.cos(ang) * 14)} ${f1(bc[1] - Math.sin(ang) * 14)} Q${f1(bc[0] + nx * 8)} ${f1(bc[1] + ny * 8)} ${f1(bc[0] + Math.cos(ang) * 14)} ${f1(bc[1] + Math.sin(ang) * 14)}`} stroke={T} strokeWidth={2.4} opacity={0.6} />
      <path d={`M${f1(e[0] - Math.cos(ang2) * 2)} ${f1(e[1] - Math.sin(ang2) * 2)} l${f1(Math.cos(ang2) * 8)} ${f1(Math.sin(ang2) * 8)}`} stroke={T} strokeWidth={2.2} opacity={0.5} />
      {munhequeira && <g transform={`translate(${f1(w[0])} ${f1(w[1])}) rotate(${f1((ang2 * 180) / Math.PI)})`}><rect x={-9} y={-19} width={18} height={38} rx={5} fill={COR.couro} stroke={T} strokeWidth={3.6} /><path d="M0 -15 L0 15" stroke="#c9a46a" strokeWidth={2.4} strokeDasharray="4 4" /></g>}
      <g transform={`translate(${m[0]} ${m[1]}) rotate(${f1((ang2 * 180) / Math.PI)})`}>
        <circle r={21} fill={pele} stroke={T} strokeWidth={4.2} />
        {punho ? <path d="M4 -14 q8 4 8 0 M6 -4 q8 4 8 0 M6 6 q8 4 6 0 M-10 -14 q10 -8 18 -2" stroke={T} strokeWidth={2.6} /> : <path d="M10 -8 l14 -4 M12 2 l16 0 M10 12 l14 4" stroke={T} strokeWidth={3} />}
      </g>
    </g>
  );
};

/** cabelo raspado: pontinhos de barba por fazer sobre o cabelo curto + cortes (coord. de Pessoa) */
export const Raspado: React.FC = () => (
  <g>
    <path d="M-38 -318 C-42 -360 -16 -372 0 -368 C16 -372 42 -360 38 -318 C30 -340 14 -346 0 -344 C-14 -346 -30 -340 -38 -318 Z" fill={SANSAO_RASPADO} stroke={T} strokeWidth={4.2} strokeLinejoin="round" />
    <path d={Array.from({ length: 26 }, (_, i) => { const g = rad(200 + (i % 13) * 11.5), r = i < 13 ? 30 : 22; return `M${f1(Math.cos(g) * r * 1.05)} ${f1(-334 + Math.sin(g) * r * 0.95)} l1.5 0`; }).join(" ")} stroke="#2a1d17" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    <path d="M-26 -356 l-4 -8 M-8 -364 l-1 -9 M12 -364 l2 -9 M28 -354 l5 -8" stroke={T} strokeWidth={3} strokeLinecap="round" />
  </g>
);
/** olhos tontos (espirais) por cima dos olhos de Pessoa + estrelinhas girando (a = tempo) */
export const Tonto: React.FC<{ a?: number; pele?: string }> = ({ a = 0, pele = SANSAO.pele! }) => (
  <g>
    {[-12, 13].map((x) => <g key={x}><ellipse cx={x} cy={-320} rx={9} ry={9} fill={pele} /><path d={`M${x} -320 a2 2 0 1 1 3 2 a5 5 0 1 1 -7 -3 a8 8 0 1 1 11 5`} stroke={T} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>)}
    {[0, 1, 2].map((i) => {
      const g = a * 3 + (i * Math.PI * 2) / 3, x = Math.cos(g) * 56, y = -392 + Math.sin(g) * 14;
      return <path key={i} d={`M${f1(x)} ${f1(y - 10)} L${f1(x + 3)} ${f1(y - 3)} L${f1(x + 10)} ${f1(y)} L${f1(x + 3)} ${f1(y + 3)} L${f1(x)} ${f1(y + 10)} L${f1(x - 3)} ${f1(y + 3)} L${f1(x - 10)} ${f1(y)} L${f1(x - 3)} ${f1(y - 3)} Z`} fill={COR.ouro} stroke={T} strokeWidth={2.4} />;
    })}
  </g>
);

export type PoseSansao = "pe" | "forca" | "orgulho" | "fraco" | "atordoado" | "triste";
type Braco3 = [Pt, Pt, Pt];
/** Sansão (pés na origem; corpo 1.25× mais largo; ~390 px). Os braços são BracoForte (nus) — passe `bracos` para pose livre:
 *  [[ombro, cotovelo, mão] esquerdo, [..] direito] em coord. de Pessoa (ombros em (∓66,−228)).
 *  pose: pe · forca (bíceps pra cima) · orgulho (mãos na cintura, queixo pra cima) · fraco (raspado, encolhido, abraça o corpo) ·
 *  atordoado (raspado, acordando tonto, mão na cabeça; `a` gira as estrelinhas) · triste (raspado, braços caídos, cabeça baixa).
 *  comForca: false força cabelo raspado em qualquer pose. balanco: balança as pontas das tranças. */
export const Sansao: React.FC<Partial<PoseProps> & { id: string; pose?: PoseSansao; comForca?: boolean; bracos?: [Braco3, Braco3]; balanco?: number; a?: number }> = ({ pose = "pe", comForca, bracos, balanco = 0, a = 0, ...r }) => {
  const forte = comForca ?? !(pose === "fraco" || pose === "atordoado" || pose === "triste");
  const O = (l: number): Pt => [l * 66, -228];
  const B: Record<PoseSansao, [Braco3, Braco3]> = {
    pe: [[O(-1), [-104, -166], [-100, -100]], [O(1), [104, -166], [100, -100]]],
    forca: [[O(-1), [-138, -250], [-118, -334]], [O(1), [138, -250], [118, -334]]],
    orgulho: [[O(-1), [-132, -176], [-84, -136]], [O(1), [132, -176], [84, -136]]],
    fraco: [[O(-1), [-86, -170], [24, -186]], [O(1), [88, -160], [-20, -166]]],
    atordoado: [[O(-1), [-118, -300], [-40, -364]], [O(1), [96, -164], [88, -104]]],
    triste: [[O(-1), [-82, -160], [-66, -96]], [O(1), [82, -160], [66, -96]]],
  };
  const P: Record<PoseSansao, Partial<PoseProps>> = {
    pe: { expr: "calmo" },
    forca: { expr: "sorriso", bravo: 0.5, cab: 0, sobe: 0 },
    orgulho: { expr: "sorriso", cab: -7, olho: [6, -4] },
    fraco: { expr: "triste", cab: 8, olho: [0, 6], larg: 1.12, ss: [1.02, 0.94] },
    atordoado: { expr: "espanto", boca: 0.35, cab: -8, larg: 1.16, inclina: -3 },
    triste: { expr: "triste", cab: 12, cabD: [0, 8], olho: [0, 8], larg: 1.14, ss: [1.02, 0.95], lagrima: 0.7 },
  };
  const [bE, bD] = bracos ?? B[pose];
  const q = { ...SANSAO, larg: 1.25, maoE: [-46, -222], maoD: [46, -222], ...(forte ? {} : { cabelo: SANSAO_RASPADO }), ...P[pose], ...r } as PoseProps;
  const maoNaCabeca = bE[2][1] < -300 && Math.abs(bE[2][0]) < 70;
  const bracoE = <BracoForte o={bE[0]} e={bE[1]} m={bE[2]} pele={q.pele} punho={pose !== "atordoado"} />;
  const bracoD = <BracoForte o={bD[0]} e={bD[1]} m={bD[2]} pele={q.pele} punho={pose !== "fraco"} />;
  return (
    <PessoaPose {...q}
      corpo={<g>
        <path d="M-82 -150 C-40 -136 40 -136 82 -150 L84 -128 C40 -114 -40 -114 -84 -128 Z" fill={COR.couro} stroke={T} strokeWidth={4.2} strokeLinejoin="round" />
        <rect x={-14} y={-150} width={28} height={30} rx={4} fill={COR.ouro} stroke={T} strokeWidth={3.4} />
        {!maoNaCabeca && bracoE}{bracoD}{r.corpo}
      </g>}
      cabeca={<g>{forte ? <Trancas7 balanco={balanco} cor={q.cabelo} /> : <Raspado />}{pose === "atordoado" && <Tonto a={a} pele={q.pele} />}{r.cabeca}</g>}
      frente={<g>{maoNaCabeca && bracoE}{pose === "forca" && <g><g transform="translate(-150 -330)"><Reacao lado={-1} s={0.8} /></g><g transform="translate(150 -330)"><Reacao s={0.8} /></g></g>}{r.frente}</g>}
    />
  );
};

/** tesoura (lâminas apontando para +x, argolas à esquerda) com as mechas caindo. Origem = ponto de corte (≈ ponta das lâminas).
 *  abre 0..1 (lâminas abertas) · cai 0..1 (queda das `n` mechas; 0 = ainda no ponto de corte; 1 = deitadas no chão em y = queda) ·
 *  queda (px até o chão, padrão 260) · mostraTesoura. */
export const TesouraMechas: React.FC<{ abre?: number; cai?: number; n?: number; mostraTesoura?: boolean; queda?: number }> = ({ abre = 0.3, cai = 0, n = 7, mostraTesoura = true, queda = 260 }) => {
  const g = 4 + 18 * c01(abre);
  const P = -70; // pino
  const metade = (lado: 1 | -1) => (
    <g transform={`rotate(${-lado * g} ${P} 0) scale(1 ${lado})`}>
      <path d={`M${P - 8} 6 C${P + 30} -2 ${P + 80} -14 ${P + 110} -6 C${P + 80} 0 ${P + 40} 6 ${P + 8} 12 Z`} fill="#c3c7cc" stroke={T} strokeWidth={4.2} strokeLinejoin="round" />
      <path d={`M${P + 20} 2 L${P + 96} -6`} stroke="#eef0f2" strokeWidth={2.6} strokeLinecap="round" />
      <path d={`M${P} 6 L${P - 46} 26`} stroke={T} strokeWidth={13} strokeLinecap="round" />
      <path d={`M${P} 6 L${P - 46} 26`} stroke="#8f949a" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={P - 66} cy={34} rx={24} ry={15} transform={`rotate(-22 ${P - 66} 34)`} fill="none" stroke={T} strokeWidth={13} />
      <ellipse cx={P - 66} cy={34} rx={24} ry={15} transform={`rotate(-22 ${P - 66} 34)`} fill="none" stroke={COR.couro} strokeWidth={6} />
    </g>
  );
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const d = i * 0.08, t = c01((cai - d) / (1 - (n - 1) * 0.08 + 0.0001));
        const x0 = ((i * 37) % 60) - 30, x = x0 + t * ((i % 2 ? 1 : -1) * 30 + (i - 3) * 14), y = 6 + (queda - 6) * t * t;
        const rot = lerp((i - 3) * 8, (i % 2 ? -90 : 90) + (i - 3) * 6, t);
        if (cai <= 0 && i > 0) return null;
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`}><Tranca de={[0, -40]} c={[6, 0]} ate={[0, 40]} n={5} /></g>;
      })}
      {mostraTesoura && (
        <g strokeLinejoin="round" strokeLinecap="round" transform="translate(-30 0)">
          {metade(-1)}{metade(1)}
          <circle cx={P} cy={0} r={6} fill="#8f949a" stroke={T} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

// =====================================================================================================================
// 9. CAIM (agricultor, túnica de pele, cabelo desgrenhado)
// =====================================================================================================================
/** Caim: o mesmo do ep. 11, agora com túnica de pele (tufos) e cabelo desgrenhado. Use com <Caim>. */
export const CAIM17: Pre = { ...CAIM, tunica: "#a5754a", tunicaSombra: true, cabelo: "#2a1d17", barba: "curta", pele: "#d89a6c" };

/** marcas de túnica de pele: tufos, barra em zigue-zague, alça no ombro (coord. de Pessoa) */
export const PeleTunica: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M-80 -30 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l6 -10" stroke={T} strokeWidth={3} opacity={0.75} />
    {[[-50, -200], [-20, -170], [30, -196], [50, -120], [-60, -110], [10, -90], [-30, -60], [44, -64], [0, -220], [60, -170]].map(([x, y], i) => (
      <path key={i} d={`M${x - 6} ${y} q3 -8 6 0 q3 -8 6 0`} stroke="#5f3f26" strokeWidth={2.6} />
    ))}
    {[[-36, -140, 14], [26, -150, 11], [-8, -40, 12]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#7a5232" opacity={0.6} />)}
    <path d="M-54 -248 C-30 -210 10 -170 40 -150" stroke={T} strokeWidth={11} />
    <path d="M-54 -248 C-30 -210 10 -170 40 -150" stroke="#6b4a2c" strokeWidth={6} />
    <path d="M36 -156 l10 10 m-4 -14 l12 6" stroke={T} strokeWidth={3} />
  </g>
);
/** cabelo desgrenhado (mechas espetadas por cima do cabelo curto) — coord. de Pessoa */
export const Desgrenhado: React.FC<{ cor?: string }> = ({ cor = CAIM17.cabelo! }) => (
  <path d="M-40 -320 L-56 -334 L-42 -340 L-54 -362 L-32 -356 L-30 -382 L-12 -366 L-2 -390 L10 -368 L28 -384 L30 -360 L52 -364 L42 -342 L58 -330 L40 -318 C30 -340 14 -346 0 -344 C-14 -346 -30 -340 -40 -320 Z" fill={cor} stroke={T} strokeWidth={4.2} strokeLinejoin="round" />
);

export type PoseCaim = "pe" | "oferta" | "emburrado" | "raiva" | "olhaPorta" | "medo";
/** Caim (pés na origem; ~390 px com o cabelo). pose: pe · oferta (feixe de trigo nas mãos, sem graça) · emburrado (braços cruzados,
 *  sobrancelha baixa) · raiva (punhos, marcas de raiva; `a` pulsa) · olhaPorta (de lado, desconfiado, olhando p/ +x) · medo. */
export const Caim: React.FC<Partial<PoseProps> & { id: string; pose?: PoseCaim; a?: number }> = ({ pose = "pe", a = 0, ...r }) => {
  const P: Record<PoseCaim, Partial<PoseProps>> = {
    pe: { expr: "calmo" },
    oferta: { expr: "triste", maoE: [30, -196], maoD: [90, -206], olho: [8, 2], inclina: 3 },
    emburrado: { expr: "triste", bravo: 0.55, maoE: [36, -186], maoD: [-34, -176], olho: [-8, 2], cab: -5 },
    raiva: { expr: "fala", boca: 0.3, bravo: 1, maoE: [-96, -120], maoD: [96, -120], ss: [1.03, 0.98] },
    olhaPorta: { expr: "calmo", bravo: 0.4, olho: [15, 0], cab: 6, inclina: 4, maoE: [-60, -120], maoD: [70, -150] },
    medo: { expr: "medo", olho: [14, -2], inclina: -6, maoE: [-92, -236], maoD: [92, -262], cab: -6 },
  };
  const q = { ...CAIM17, ...P[pose], ...r } as PoseProps;
  return (
    <PessoaPose {...q}
      corpo={<g><PeleTunica />{r.corpo}</g>}
      cabeca={<g><Desgrenhado cor={q.cabelo} />{r.cabeca}</g>}
      frente={<g>
        {pose === "oferta" && <g><g transform="translate(62 -196) rotate(26) scale(0.8)"><Feixe /></g><circle cx={30} cy={-196} r={15} fill={q.pele} stroke={T} strokeWidth={4} /><circle cx={90} cy={-206} r={15} fill={q.pele} stroke={T} strokeWidth={4} /></g>}
        {pose === "emburrado" && <g><path d="M-58 -176 C-20 -160 20 -164 52 -188" stroke={T} strokeWidth={39} fill="none" strokeLinecap="round" /><path d="M-58 -176 C-20 -160 20 -164 52 -188" stroke={q.tunica} strokeWidth={30} fill="none" strokeLinecap="round" /><circle cx={56} cy={-190} r={15} fill={q.pele} stroke={T} strokeWidth={4} /></g>}
        {pose === "raiva" && <g transform="translate(58 -374)"><Raiva a={a} s={0.6} /></g>}
        {pose === "medo" && <g transform="translate(-64 -380)"><Reacao lado={-1} /></g>}
        {r.frente}
      </g>}
    />
  );
};

