// Ep. 21 — QUADRO 0 compartilhado: a imagem do gancho (quadro 0 = CAPA) e do LOOP (últimos ~0,6 s do final).
// Rua de manhã com sol, faixa de pedestre. A ovelha "você" (camiseta verde-água) congelada no meio do passo, celular escorregando,
// olhos arregalados e suor. Pela ESQUERDA o carrinho amarelo-mostarda FREANDO (rodas travadas, marcas de pneu, fumaça, nariz mergulhado)
// e, entre o para-choque e a ovelha, DUAS MÃOS GRANDES DE LUZ segurando o carro (antebraço de manga creme saindo de um brilho).
// Placa do topo "QUASE / ACIDENTE?" (HUD).
//
// Uso num Plano (o FINAL faz igual no loop, com t de −0,6 a 0):
//   { de, cam: CAM_QUADRO0, cena: (a) => <CenaQuadro0 a={a} {...estadoQ0(a - de)} />, hud: (a) => <PlacaQuadro0 a={a} /> }
//   loop: { de: FIM - 0.6, cam: camLoopQ0, cena: (a) => <CenaQuadro0 a={a} {...estadoQ0(a - FIM)} />, hud: (a) => <PlacaQuadro0 a={a} /> }
//   (FIM = instante em que o vídeo recomeça; o último quadro usa estadoQ0(−1/30) e o quadro 0 usa estadoQ0(0): emenda lisa.)
// TUDO o que mexe na cena sai de `t` (não de `a`), por isso a emenda do loop é exata.
import React from "react";
import { Easing } from "remotion";
import type { Plano } from "./comum";
import { ir } from "./comum";
import { OvelhaFam } from "../20-maldicao-de-familia/elenco20";
import type { OvelhaFamProps } from "../20-maldicao-de-familia/elenco20";
import type { Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Anjo } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import type { AnjoProps } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { Letreiro9 } from "../../curtos/09-portas/elenco_portas";
import { RuaDia, Carrinho, CARRO, pontoCarro, MaoLuz, RaizLuz, Fumaca, MarcaPneu, Celular21, Gota, Brilhinho, Clarao, OlhosArregalados } from "./elenco_gancho";
import type { Pt } from "./elenco_gancho";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const sai = Easing.out(Easing.cubic);
const frac = (x: number) => x - Math.floor(x);

export const Q0 = {
  placa: [540, 352] as Pt,
  /** câmera do quadro 0: empurra de z0 a z1 em volta de (x, y) ao longo do 1º plano */
  cam: { z0: 1.55, z1: 1.62, x: 605, y: 1016 },
  rua: { horiz: 880, rua1: 1560, faixaX: 700 },
  /** carrinho parado (nariz em x ≈ 470): origem no chão */
  carro: { x: 197, y: 1235, s: 1.1 },
  /** a ovelha "você" (pés) */
  ovelha: { x: 700, y: 1232, s: 1.65 },
  /** o anjinho (pés) quando aparece */
  anjo: { x: 556, y: 1300, s: 1.0 },
  /** de onde saem as mãos de luz (fica onde o anjinho vai estar) */
  raiz: [588, 1238] as Pt,
  /** o carro para de vez aqui (s desde o quadro 0) = "Não" */
  para: 1.31,
  /** começo da freada (s desde o quadro 0; o loop do final usa de −0,6 a 0) */
  freia0: -0.6,
} as const;
export const TITULO_PLACA: string[] = ["QUASE", "ACIDENTE?"];

/** câmera do quadro 0: empurra de 1,55 a 1,62 em volta de (605, 1016) ao longo do plano */
export const CAM_QUADRO0: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, Q0.cam.z0, Q0.cam.z1), Q0.cam.x, Q0.cam.y];
/** câmera do LOOP (constante): devolve exatamente a câmera do 1º quadro do vídeo, para o último quadro emendar liso */
export const camLoopQ0: Plano["cam"] = () => [Q0.cam.z0, Q0.cam.x, Q0.cam.y];

// ------------------------------------------------------------------ movimento do carro (t = s desde o quadro 0)
/** deslocamento do carro (px de cena) em relação à posição parada: freada forte de −0,6 a 0 (≈ 330 px), depois desliza os últimos 18 px até parar em Q0.para */
export const carroDx = (t: number) => {
  const V = 14, K = 899;
  if (t < Q0.freia0) {
    const d0 = -18 + V * Q0.freia0 - K * Q0.freia0 * Q0.freia0, v0 = V - 2 * K * Q0.freia0;
    return d0 + v0 * (t - Q0.freia0);
  }
  if (t <= 0) return -18 + V * t - K * t * t;
  if (t < Q0.para) return -18 + 18 * (t / Q0.para);
  return 0;
};
/** está deslizando (rodas travadas)? */
const desliza = (t: number) => t >= Q0.freia0 && t < Q0.para;
/** mergulho do nariz (graus) durante a freada */
const inclinaQ0 = (t: number) => (t < Q0.freia0 ? 0 : 6.5 * sai(c01((t - Q0.freia0) / 0.22)) + 0.5 * Math.sin(t * 9) * c01((t - Q0.freia0) / 0.3));

// ------------------------------------------------------------------ estado
export type EstadoQ0 = {
  /** s desde o quadro 0 (fumaça, marcas, suor, tremidinha) */
  t: number;
  /** 0..1 pose de freada (compatível com o provisório) */
  freia: number;
  /** 0..1 as mãos de luz saem do brilho e chegam no para-choque */
  maos: number;
  /** 0..1 o anjinho aparece (0 no quadro 0) */
  anjo: number;
  /** 0..1 susto da ovelha */
  susto: number;
  carroDx: number;
  inclina: number;
  amassa: [number, number];
  sacode: number;
  brilhoMaos: number;
  /** celular em coordenadas da ovelha (null = sem celular) */
  cel: { x: number; y: number; rot: number } | null;
  ov: Partial<OvelhaFamProps>;
  ovDx: number;
  ovDy: number;
  motorista: Partial<Ovelha2Props>;
  /** 0..1 gotinhas de suor */
  gotas: number;
  anjoP: Partial<AnjoProps>;
  /** 0..1 andamento do clarão do golpe (0 = nada; passa de 0 a 1 em ~0,5 s) */
  clarao: number;
  /** tempo da fumaça (pode congelar no golpe) */
  tf: number;
  /** 0..1 olhos arregalados (por cima dos olhos de medo) */
  arregala: number;
};

/** pose da ovelha antes do susto (andando e olhando o celular) e congelada (no susto) */
const poseOv = (t: number, susto: number): Partial<OvelhaFamProps> => {
  if (susto < 0.5) {
    return { expr: "feliz", olhar: [3, 8], vira: 0.15, incl: 4, maoE: [-62, -50], maoD: [38, -100], passo: 0.5 * Math.sin(t * Math.PI * 2 * 1.7), piscar: false };
  }
  // antecipação do golpe: espreme os olhos 4 quadros antes do "Não"
  const espreme = t > Q0.para - 0.14 && t < Q0.para + 0.2;
  return {
    expr: "medo", reacao: true, orelha: 0.35, olhar: [-7, -1], vira: -0.3, incl: espreme ? -9 : -6,
    maoE: [-58, -44], maoD: [40, -104], passo: 0.55, piscar: espreme,
  };
};
/** celular escorregando da mão (coordenadas da ovelha) */
const celQ0 = (t: number) => {
  const s = Easing.in(Easing.quad)(c01((t + 0.3) / 1.75));
  return { x: 46 + 10 * s, y: -112 + 30 * s, rot: 8 + 46 * s };
};

/** estado da cena do quadro 0 em t = segundos desde o quadro 0 (t < 0 = instantes ANTES: o carro chegando e as mãos acendendo; usado no loop) */
export const estadoQ0 = (t: number): EstadoQ0 => {
  const susto = c01((t + 0.45) / 0.22);
  const maos = Easing.out(Easing.back(1.4))(c01((t + 0.42) / 0.36));
  const anda = susto < 1 ? -26 * (1 - c01((t + 0.6) / 0.38)) : 0;
  return {
    t,
    freia: c01((t - Q0.freia0) / 0.22),
    maos,
    anjo: 0,
    susto,
    carroDx: carroDx(t),
    inclina: inclinaQ0(t),
    amassa: [1, 1],
    sacode: desliza(t) ? 1.6 * Math.sin(t * 71) : 0,
    brilhoMaos: 0.9 + 0.1 * Math.sin(t * 6),
    cel: celQ0(t),
    ov: poseOv(t, susto),
    ovDx: anda + (susto > 0.5 ? 1.4 * Math.sin(t * 53) : 0),
    ovDy: susto < 0.5 ? -5 * Math.abs(Math.sin(t * Math.PI * 1.7)) : -18 * Math.sin(Math.PI * c01((t + 0.3) / 0.3)),
    motorista: { expr: "medo", reacao: true },
    gotas: susto,
    anjoP: {},
    clarao: 0,
    tf: t,
    arregala: susto > 0.5 ? 1 : 0,
  };
};

// ------------------------------------------------------------------ cena
/** posições das duas mãos de luz no para-choque (cena) para um estado do carro */
export const maosNoCarro = (dx: number, inclina: number, amassa: [number, number] = [1, 1]): [Pt, Pt] => {
  const C = Q0.carro;
  const frente = pontoCarro([CARRO.frente[0], -196], C.x + dx, C.y, C.s, inclina, amassa);
  const para = pontoCarro(CARRO.parachoque, C.x + dx, C.y, C.s, inclina, amassa);
  return [[frente[0] + 30, frente[1] + 4], [para[0] + 30, para[1] + 6]];
};

/** fumaça dos pneus: nasce enquanto o carro desliza, fica onde nasceu e sobe */
const FumacaPneus: React.FC<{ tf: number; burst?: number; rodas?: number[] }> = ({ tf, burst = 0, rodas = [0, 1] }) => {
  const C = Q0.carro;
  const out: React.ReactNode[] = [];
  const passo = 0.09, vida = 1.05;
  for (let tb = Q0.freia0 + 0.04; tb < Q0.para; tb += passo) {
    if (tb > tf || tf - tb > vida) continue;
    const k = (tf - tb) / vida;
    rodas.forEach((w) => {
      const xr = C.x + carroDx(tb) + CARRO.roda[w][0] * C.s;
      const i = Math.round((tb - Q0.freia0) / passo);
      const dt = tf - tb;
      const x = xr + (w ? 40 : -10) - (w ? 40 : 80) * dt - 30 * Math.sin(i * 1.7);
      const y = C.y - 10 - 120 * dt - 30 * dt * dt;
      out.push(<Fumaca key={`${w}-${i}`} x={x} y={y} k={k} s={(w ? 1.7 : 1.35) + 0.3 * ((i * 7) % 3) / 2} seed={i * 3 + w} />);
    });
  }
  // nuvem extra no golpe (em volta da roda da frente)
  if (burst > 0 && burst < 1) {
    const xr = C.x + CARRO.roda[1][0] * C.s;
    [-1, 0, 1, 2].forEach((j) => out.push(<Fumaca key={`b${j}`} x={xr + j * 60 - 40 - 90 * burst} y={C.y - 16 - 50 * burst - Math.abs(j) * 10} k={burst} s={1.6 + 0.2 * j} seed={40 + j} />));
  }
  return <g filter="url(#t2)">{out}</g>;
};

/**
 * Cena do quadro 0 (DENTRO da câmera). Sem props além de `a`, mostra o estado de t = 0.
 * Passe `{...estadoQ0(t)}` (o padrão) e troque o que quiser (o gancho troca a atuação depois do golpe).
 */
export const CenaQuadro0: React.FC<{ a: number; id?: string; extra?: React.ReactNode; frente?: React.ReactNode } & Partial<EstadoQ0>> = ({ a, id = "q0", extra, frente, ...p }) => {
  const e: EstadoQ0 = { ...estadoQ0(p.t ?? 0), ...p } as EstadoQ0;
  const C = Q0.carro, O = Q0.ovelha, A = Q0.anjo;
  const t = e.t;
  const cx = C.x + e.carroDx;
  const [m1, m2] = maosNoCarro(e.carroDx, e.inclina, e.amassa);
  const anjoK = c01(e.anjo);
  const maosK = c01(e.maos) * (1 - Easing.in(Easing.quad)(anjoK));
  const raiz = Q0.raiz;
  const R1: Pt = [raiz[0] + 8, raiz[1] - 10], R2: Pt = [raiz[0] - 2, raiz[1] + 4];
  // marcas de pneu: da posição no começo da freada até a posição atual de cada roda
  const xIni = C.x + carroDx(Q0.freia0), xAgora = cx;
  const temMarca = t > Q0.freia0;
  // anjinho
  const anjoPop = anjoK > 0 ? Easing.out(Easing.back(2))(c01(anjoK / 0.75)) : 0;
  return (
    <g>
      <RuaDia horiz={Q0.rua.horiz} rua1={Q0.rua.rua1} faixaX={Q0.rua.faixaX} id={`${id}r`} />
      {/* marcas de pneu */}
      {temMarca && [0, 1].map((w) => (
        <MarcaPneu key={w} x0={xIni + CARRO.roda[w][0] * C.s - 30} x1={xAgora + CARRO.roda[w][0] * C.s + 10} y={C.y - 3} larg={15} />
      ))}
      {extra}
      {/* fumaça da roda de trás (atrás do carro) */}
      <FumacaPneus tf={e.tf} rodas={[0]} />
      {/* o carrinho */}
      <g transform={`translate(${f1(cx)} ${C.y}) scale(${C.s})`} filter="url(#t2)">
        <Carrinho id={`${id}car`} inclina={e.inclina} amassa={e.amassa} sacode={e.sacode} motorista={e.motorista} freio={1} />
      </g>
      {/* a ovelha (você) */}
      <g transform={`translate(${f1(O.x + e.ovDx)} ${f1(O.y + e.ovDy)}) scale(${O.s})`} filter="url(#t2)">
        <OvelhaFam
          id={`${id}ov`} papel="voce" {...e.ov}
          objFrente={
            <g>
              {e.arregala > 0.01 && <OlhosArregalados vira={e.ov.vira} incl={e.ov.incl} olhar={e.ov.olhar} k={e.ov.piscar ? 0 : e.arregala} />}
              {e.cel && <g transform={`translate(${f1(e.cel.x)} ${f1(e.cel.y)})`}><Celular21 rot={e.cel.rot} s={0.95} /></g>}
              {e.gotas > 0.02 && [[-80, -240, -1], [86, -232, 1], [-96, -198, -1]].map(([gx, gy, l], i) => {
                const ph = frac(t * 1.15 + i * 0.37);
                return <Gota key={i} x={gx + l * 26 * ph} y={gy - 18 * Math.sin(Math.PI * ph) + 30 * ph * ph} s={1.1 - 0.2 * i} rot={l * 25 * ph} op={c01(e.gotas) * Math.sin(Math.PI * c01(ph * 1.1))} />;
              })}
            </g>
          }
        />
      </g>
      {/* fumaça da roda da frente (na frente do carro) */}
      <FumacaPneus tf={e.tf} rodas={[1]} />
      {/* mãos de luz: saem de um brilho no vão entre o carro e a ovelha (mangas creme, punho dourado) */}
      {maosK > 0.01 && (
        <g>
          <MaoLuz x={m2[0]} y={m2[1]} raiz={R2} rot={-40} s={0.9} brilho={e.brilhoMaos} k={maosK} a={t} parte="brilho" />
          <MaoLuz x={m1[0]} y={m1[1]} raiz={R1} rot={-22} s={0.96} brilho={e.brilhoMaos} k={maosK} a={t} parte="brilho" />
          <g filter="url(#t2)">
            <MaoLuz x={m2[0]} y={m2[1]} raiz={R2} rot={-40} s={0.9} brilho={e.brilhoMaos} k={maosK} a={t} parte="manga" />
            <MaoLuz x={m1[0]} y={m1[1]} raiz={R1} rot={-22} s={0.96} brilho={e.brilhoMaos} k={maosK} a={t} parte="manga" />
          </g>
        </g>
      )}
      <RaizLuz x={raiz[0]} y={raiz[1]} k={c01(e.maos * 1.6) * (1 - anjoK)} s={0.62} a={t} />
      {maosK > 0.01 && (
        <g filter="url(#t2)">
          <MaoLuz x={m2[0]} y={m2[1]} raiz={R2} rot={-40} s={0.9} brilho={e.brilhoMaos} k={maosK} a={t} parte="mao" />
          <MaoLuz x={m1[0]} y={m1[1]} raiz={R1} rot={-22} s={0.96} brilho={e.brilhoMaos} k={maosK} a={t} parte="mao" />
        </g>
      )}
      {/* faíscas em volta das mãos */}
      {maosK > 0.3 && [0, 1, 2, 3].map((i) => {
        const ph = frac(t * 0.9 + i * 0.27);
        const [bx, by] = i % 2 ? m1 : m2;
        return <Brilhinho key={i} x={bx - 20 + 80 * Math.cos(i * 2.1) + 10 * ph} y={by - 90 * ph - 30 * Math.sin(i * 1.3)} s={0.6 * Math.sin(Math.PI * ph)} rot={ph * 90} />;
      })}
      {/* o anjinho da guarda (aparece do brilho) */}
      {anjoK > 0.01 && (
        <g transform={`translate(${A.x} ${A.y}) scale(${f1(A.s * lerp(0.6, 1, anjoPop))})`} opacity={f1(c01(anjoK * 2.2))} filter="url(#t2)">
          <Anjo id={`${id}an`} a={t} expr="sorri" asasAbertas={0.85} maoE={[-64, -150]} maoD={[-66, -200]} brilho={0.7} {...e.anjoP} />
        </g>
      )}
      {anjoK > 0.01 && anjoK < 1 && (
        <g>
          {Array.from({ length: 8 }, (_, i) => {
            const g = (i / 8) * Math.PI * 2;
            const r = 60 + 160 * sai(anjoK);
            return <Brilhinho key={i} x={A.x + Math.cos(g) * r} y={A.y - 150 + Math.sin(g) * r * 0.8} s={0.8 * (1 - anjoK)} rot={i * 20} />;
          })}
        </g>
      )}
      {/* fumaça da frente (a nuvem do golpe) */}
      <FumacaPneus tf={-99} burst={e.clarao} />
      {e.clarao > 0 && <Clarao x={m1[0] - 10} y={(m1[1] + m2[1]) / 2} k={e.clarao} r={460} />}
      {frente}
    </g>
  );
};

/** placa do topo (HUD, fora da câmera): "QUASE / ACIDENTE?" — já está na tela no quadro 0 (sem pop) */
export const PlacaQuadro0: React.FC<{ a: number; de?: number; ate?: number }> = ({ a, de = -10, ate }) => (
  <Letreiro9 a={a} de={de} ate={ate} linhas={TITULO_PLACA} destaque="ACIDENTE?" x={Q0.placa[0]} y={Q0.placa[1]} tam={100} id="q0Pl" />
);
