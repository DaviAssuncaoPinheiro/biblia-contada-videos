// Ep. 19 — MÓDULO GANCHO (0 → T.I1a − 0,12). ids SVG com prefixo "g19".
// Fala: H1 "Sonhou com cobra e acha que é Deus te avisando? Esquece." · H2 "Mas Deus fala, sim, em sonho. Tá escrito: Jó 33."
//       H3 "Só que a Bíblia mostra três lugares de onde o sonho vem. E só um é Deus." · H4 "E o sonho que vem dele tem uma marca que os outros não têm."
//   g1 QUADRO 0 (capa/loop): pesadelo com a cobra dando o bote, ovelha pula na cama. A partir de 1,4 s: em "Deus" ela olha pro alto, mão no queixo, "?" ("é aviso?").
//   g2 "Esquece." GOLPE 1: o balão incha e estoura como bolha de sabão (película, gotinhas, poeira de estrela, puf da cobra); tremor; a placa sai; a ovelha pisca confusa.
//   g3 "Mas Deus fala": dissolve pro quarto em outro enquadramento; a janela doura (luz contida), o roxo sai; Jesus aparece à DIREITA com o rolo; a ovelha vira pra ele.
//   g4 "Tá escrito": câmera arranca pro rolo, ele abre; carimbo JÓ 33 em "Jó" (golpe do H2, tremor curto); Jesus sorri.
//   g5 "Só que a Bíblia mostra": câmera desliza pra ovelha, mão no queixo, pensando.
//   g6 "três lugares": 3 nuvenzinhas saem da cabeça (cinza/gaveta, roxa/máscara, dourada/luz); o Hud19 aparece sozinho em "três".
//   g7 "E só um é Deus": câmera sobe pras nuvens; cinza e roxa apagam, a dourada brilha.
//   g8 "E o sonho que vem dele tem uma marca": close na dourada; o selo "?" lacrado cai nela e, em "marca", voa pro selo do HUD.
//   g9 "que os outros não têm": câmera abre; cinza e roxa mostram o lugar vazio do selo e balançam "não"; a ovelha olha pro selo e pra gente.
import React from "react";
import { Easing } from "remotion";
import type { Plano, Cam } from "./comum";
import { T, w, ir, tremor, balanco, amassa } from "./comum";
import { Carimbo } from "../../estilo/tintaPapel";
import { CAM_QUADRO0, CenaQuadro0, PlacaQuadro0, boteQuadro0, puloQuadro0 } from "./quadro0";
import { Hud19, RASTRO } from "./elenco19";
import type { OvelhaPijamaProps } from "./elenco19";
import { QuartoQ0G, QuartoJesus, NuvemTipo, SeloLacre, Duvida, QJ, bobNuvem } from "./elenco_gancho";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const sai = Easing.out(Easing.cubic);
/** arranque de câmera: 0 → 1 com ease-out */
const arr = (a: number, t: number, dur = 0.4) => sai(c01((a - t) / dur));
const mixCam = (c0: Cam, c1: Cam, k: number): Cam => [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
const comTremor = ([z, x, y]: Cam, a: number, hits: number[], amp: number): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** pulso 0→1→0 */
const bump = (a: number, t: number, d: number) => (a >= t && a < t + d ? Math.sin(((a - t) / d) * Math.PI) : 0);
/** piscadas: olho fechado ~0,1 s depois de cada t */
const pisca = (a: number, ts: number[]) => ts.some((t) => a >= t && a < t + 0.1);
/** mesma conta de clamp da montagem: ponto da cena → ponto da tela */
const naTela = ([z, x, y]: Cam, px: number, py: number): [number, number] => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [(px - cx) * z + 540, (py - cy) * z + 960];
};
type Pt = [number, number];
const lerpPt = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];

// ------------------------------------------------------------------ marcas na fala
const M = {
  deus1: w("H1", "Deus"), avisando: w("H1", "avisando?"), esquece: w("H1", "Esquece."),
  mas: w("H2", "Mas"), deus2: w("H2", "Deus"), sim: w("H2", "sim,"), sonho2: w("H2", "sonho."), ta: w("H2", "Tá"), escrito: w("H2", "escrito:"), jo: w("H2", "Jó"), trinta: w("H2", "trinta"),
  so1: w("H3", "Só", 1), onde: w("H3", "onde"), tres: w("H3", "três"), lugares: w("H3", "lugares"), sonho3: w("H3", "sonho"), e3: w("H3", "E"), so2: w("H3", "só", 2), um: w("H3", "um"), deus3: w("H3", "Deus."),
  vem: w("H4", "vem"), dele: w("H4", "dele"), uma: w("H4", "uma"), marca: w("H4", "marca"), outros: w("H4", "outros"), nao: w("H4", "não"),
};
const E = M.esquece;
/** inícios dos planos */
const P = {
  q0: 0, estoura: E, luz: M.mas - 0.07, rolo: M.ta - 0.08, pensa: T.H3 - 0.1, tres: M.tres - 0.1, soUm: M.e3 - 0.1, marca: T.H4 - 0.1, outros: M.outros - 0.42,
};
export const FIM_GANCHO = T.I1a - 0.12;
/** nuvenzinhas: quando saem da cabeça */
const NV = [M.tres, M.lugares, M.lugares + 0.29];
/** selo: cai na nuvem dourada · voa · chega no HUD */
const SELO_IN = M.vem, VOA0 = M.uma, VOA1 = RASTRO.selo + 0.06;
/** Jesus aparece (um pouco antes de "Deus") */
const JES = M.deus2 - 0.1;

// ================================================================== g1 · QUADRO 0 (+ "é aviso?")
/** a partir daqui a cena é a cópia parametrizável (idêntica com os padrões) */
const SOLTA_Q0 = 1.3;
const OLHA = M.deus1 - 0.1;
const atuaQ0 = (a: number): Partial<OvelhaPijamaProps> => {
  const k = sai(c01((a - OLHA) / 0.28));
  return {
    expr: k > 0.4 ? "surpresa" : "medo",
    olhar: [lerp(-4, 6, k), lerp(-6, -13, k)],
    incl: lerp(-4, 8, k),
    maoE: [lerp(-120, -78, k), lerp(-150, -86, k)],
    maoD: [lerp(118, 44, k), lerp(-160, -146, k)],
    piscar: pisca(a, [OLHA + 0.45]),
    suor: 1,
  };
};
const Interroga: React.FC<{ a: number; t: number; ate?: number; x: number; y: number }> = ({ a, t, ate = 99, x, y }) => {
  const k = (a < t ? 0 : Easing.out(Easing.back(2.4))(c01((a - t) / 0.3))) * (1 - c01((a - ate) / 0.12));
  if (k <= 0.001) return null;
  return <g transform={`translate(${x} ${(y + 4 * Math.sin(a * 5)).toFixed(1)}) rotate(${(8 * Math.sin(a * 3)).toFixed(1)}) scale(${k.toFixed(3)})`}><Duvida s={1.15} /></g>;
};
/** o balão incha nos últimos 0,12 s do plano 1 (antecipação da bolha) */
const inchaQ0 = (a: number) => 1 + 0.07 * Easing.in(Easing.quad)(c01((a - (E - 0.12)) / 0.12));
const cenaQ0 = (a: number) => {
  if (a < SOLTA_Q0) return <CenaQuadro0 a={a} bote={boteQuadro0(a)} pulo={puloQuadro0(a)} />;
  return (
    <g>
      <QuartoQ0G a={a} bote={boteQuadro0(a)} pulo={puloQuadro0(a)} incha={inchaQ0(a)} ov={atuaQ0(a)} />
      <Interroga a={a} t={OLHA + 0.06} x={838} y={800} />
    </g>
  );
};

// ================================================================== g2 · "Esquece." — o balão estoura (GOLPE 1)
const camEstoura = (a: number): Cam => comTremor([ir(a, E, P.luz, 1.1, 1.14), 540, 880], a, [E], 20);
const cenaEstoura = (a: number) => {
  const est = c01((a - E) / 0.7);
  const conf = sai(c01((a - E - 0.12) / 0.35));
  const ov: Partial<OvelhaPijamaProps> = {
    expr: "surpresa",
    reacao: a < E + 0.3,
    olhar: [lerp(6, -6, conf), lerp(-13, -9, conf)],
    incl: lerp(8, -12, conf),
    maoE: [lerp(-78, -62, conf), lerp(-86, -82, conf)],
    maoD: [lerp(44, 62, conf), lerp(-146, -82, conf)],
    piscar: a < E + 0.12 || pisca(a, [E + 0.55, E + 0.72]),
    suor: 1 - conf,
    gorro: -18 + 14 * balanco(a, [E], 1, 3),
  };
  return (
    <g>
      <QuartoQ0G a={a} bote={0.2} nuvem={0} estouro={est} ov={ov} dy={8 * bump(a, E, 0.25)} />
      <Interroga a={a} t={-9} ate={E} x={838} y={800} />
    </g>
  );
};

// ================================================================== g3/g4 · quarto com Jesus e o rolo
const atuaJ = (a: number): Partial<OvelhaPijamaProps> => {
  const vira = sai(c01((a - (JES - 0.12)) / 0.3));
  const alivia = sai(c01((a - (M.sonho2 - 0.1)) / 0.3));
  return {
    expr: alivia > 0.5 ? "feliz" : "surpresa",
    vira: 0.4 * vira,
    olhar: [lerp(-6, 9, vira), lerp(-9, -3, vira)],
    incl: lerp(-12, 5, vira),
    maoE: [-62, -82], maoD: [lerp(62, 60, alivia), lerp(-82, -86, alivia)],
    piscar: pisca(a, [M.sim + 0.1, M.escrito + 0.5, M.trinta + 0.3]),
  };
};
const luzJ = (a: number) => sai(c01((a - M.mas) / 0.7));
const jesusK = (a: number) => c01((a - JES) / 0.5);
const roloK = (a: number) => Easing.inOut(Easing.cubic)(c01((a - (M.escrito - 0.04)) / 0.45));
const jesusP = (a: number) => ({
  expr: (a > M.sim - 0.08 && a < M.sim + 0.9) || a > M.trinta - 0.1 ? ("sorri" as const) : ("calmo" as const),
  incl: 5 * bump(a, M.sim - 0.05, 0.45),
});

const camLuz = (a: number): Cam => [ir(a, P.luz, P.rolo, 1.3, 1.34), 590, 1140];
const cenaLuz = (a: number) => <QuartoJesus a={a} luz={luzJ(a)} jesus={jesusK(a)} rolo={0} ov={atuaJ(a)} jp={jesusP(a)} id="g19j" />;

const ALVO_ROLO: Cam = [1.45, 660, 1110];
const camRolo = (a: number): Cam => {
  const c = mixCam(camLuz(P.rolo), ALVO_ROLO, arr(a, P.rolo, 0.45));
  const [dx, dy] = tremor(a, [M.jo], 9, 0.3);
  return [c[0] + 0.04 * c01((a - P.rolo - 0.45) / 2.5), c[1] - dx / c[0], c[2] - dy / c[0]];
};
const cenaRolo = (a: number) => (
  <QuartoJesus a={a} luz={1} jesus={1} rolo={roloK(a)} ov={atuaJ(a)} jp={jesusP(a)} id="g19j"
    extra={<Carimbo texto="JÓ 33" de={Math.round(M.jo * 30)} x={QJ.rolo[0]} y={QJ.rolo[1] + 4} />} />
);

// ================================================================== g5/g6/g7 · as três nuvens
const atuaNuvens = (a: number): Partial<OvelhaPijamaProps> => {
  const pensa = sai(c01((a - (M.so1 - 0.12)) / 0.3));
  const surpresa = sai(c01((a - (M.tres - 0.12)) / 0.22));
  const segue = c01((a - (M.sonho3 - 0.4)) / 1.0); // passeia o olhar da cinza pra dourada
  const feliz = a > M.deus3 - 0.1;
  const maoQueixo: [number, number] = [lerp(60, 40, pensa), lerp(-86, -142, pensa)];
  return {
    expr: feliz ? "feliz" : surpresa > 0.5 || pensa > 0.5 ? "surpresa" : "feliz",
    vira: 0.4 * (1 - pensa),
    olhar: surpresa > 0.01 ? [feliz ? 8 : lerp(-8, 8, segue), -13] : [lerp(9, 2, pensa), lerp(-3, -11, pensa)],
    incl: lerp(5, -6, pensa) + 6 * surpresa,
    maoE: [-62, -82],
    maoD: surpresa > 0.01 ? [lerp(maoQueixo[0], 66, surpresa), lerp(maoQueixo[1], -96, surpresa)] : maoQueixo,
    reacao: a > M.tres - 0.1 && a < M.tres + 0.5,
    piscar: pisca(a, [M.so1 + 0.55, M.onde, M.um + 0.25]),
  };
};
const apagaK = (a: number, i: number) => (i === 2 ? 0 : sai(c01((a - (i === 0 ? M.so2 : M.um)) / 0.3)));
const brilhaK = (a: number) => sai(c01((a - (M.deus3 - 0.1)) / 0.35));
const Nuvens: React.FC<{ a: number; vazio?: number; bal?: number; dx?: number; selo?: boolean }> = ({ a, vazio = 0, bal = 0, dx = 0 }) => (
  <g>
    {QJ.nuvens.map(([x, y], i) => (
      <NuvemTipo key={i} a={a} tipo={i as 0 | 1 | 2} x={x} y={y} k={c01((a - NV[i]) / 0.35)} cauda={QJ.cabeca} apaga={apagaK(a, i)} brilha={i === 2 ? brilhaK(a) : 0}
        vazio={i < 2 ? vazio : 0} bal={i < 2 ? bal : 0} dx={i < 2 ? dx : 0} id={`g19n${i}`} />
    ))}
  </g>
);
const cenaNuvens = (a: number) => (
  <QuartoJesus a={a} luz={1} jesus={1} rolo={1} ov={atuaNuvens(a)} jp={{ expr: "sorri" }} id="g19j" extra={<Nuvens a={a} />} />
);
const ALVO_PENSA: Cam = [1.2, 457, 900], ALVO_TRES: Cam = [1.24, 450, 850], ALVO_SOUM: Cam = [1.3, 430, 780];
const camPensa = (a: number): Cam => {
  const c = mixCam(camRolo(P.pensa), ALVO_PENSA, Easing.inOut(Easing.cubic)(c01((a - P.pensa) / 0.6)));
  return [c[0] + 0.02 * c01((a - P.pensa - 0.6) / 1.5), c[1], c[2]];
};
const camTres = (a: number): Cam => {
  const c = mixCam(camPensa(P.tres), ALVO_TRES, arr(a, P.tres, 0.5));
  return [c[0] + 0.03 * c01((a - P.tres - 0.5) / 2.0), c[1], c[2]];
};
const camSoUm = (a: number): Cam => {
  const c = mixCam(camTres(P.soUm), ALVO_SOUM, arr(a, P.soUm, 0.45));
  return [c[0] + 0.04 * c01((a - P.soUm - 0.45) / 1.4), c[1], c[2]];
};

// ================================================================== g8 · close na dourada + selo voando pro HUD
const ALVO_MARCA: Cam = [2.0, 540, 660];
const camMarca = (a: number): Cam => {
  const c = mixCam(camSoUm(P.marca), ALVO_MARCA, arr(a, P.marca, 0.5));
  return [c[0] + 0.08 * c01((a - P.marca - 0.5) / 1.6), c[1], c[2]];
};
/** selo na cena (em cima da nuvem dourada) */
const seloCena = (a: number): Pt => [QJ.nuvens[2][0] - 4, QJ.nuvens[2][1] + 6 + bobNuvem(a, 2)];
const SeloVoa: React.FC<{ a: number }> = ({ a }) => {
  if (a < SELO_IN || a > VOA1 + 0.12) return null;
  const cam = camMarca(a);
  const k = c01((a - VOA0) / (VOA1 - VOA0));
  const kk = Easing.inOut(Easing.cubic)(k);
  const p0 = naTela(cam, ...seloCena(a));
  const p1: Pt = [670, 296];
  const [x, y] = lerpPt(p0, p1, kk);
  const arco = -160 * 4 * kk * (1 - kk);
  const cai = Easing.out(Easing.back(1.6))(c01((a - SELO_IN) / 0.3));
  const [sx, sy] = amassa(a, [SELO_IN + 0.18], 0.25, 0.35);
  const s0 = cam[0] * 1.0;
  const s = lerp(s0, 1, kk) * (k > 0 ? 1 : (0.2 + 0.8 * cai)) * (1 + 0.06 * bump(a, M.marca - 0.35, 0.3));
  const rot = lerp(0, -6, kk) + balanco(a, [M.uma - 0.25], 6, 2.5) * (1 - k);
  const op = (k > 0 ? 1 : c01((a - SELO_IN) / 0.08)) * (1 - c01((a - VOA1) / 0.1));
  return (
    <g opacity={op}>
      {/* rastro do voo */}
      {k > 0.02 && k < 0.98 && [0.08, 0.16, 0.24].map((d, i) => {
        const kb = Easing.inOut(Easing.cubic)(c01(k - d));
        const [bx, by] = lerpPt(p0, p1, kb);
        return <circle key={i} cx={bx} cy={by - 160 * 4 * kb * (1 - kb)} r={(26 - i * 6) * lerp(s0, 1, kb) * 0.6} fill="#fff1b8" opacity={0.6 - i * 0.15} />;
      })}
      <g transform={`translate(${x.toFixed(1)} ${(y + arco).toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(s * sx).toFixed(3)} ${(s * sy).toFixed(3)})`}>
        <SeloLacre hud={c01((k - 0.35) / 0.5)} fitas={1 - c01(k * 2)} />
      </g>
    </g>
  );
};
const cenaMarca = (a: number) => (
  <QuartoJesus a={a} luz={1} jesus={1} rolo={1} ov={{ expr: "feliz", olhar: [8, -13], maoE: [-62, -82], maoD: [66, -96] }} jp={{ expr: "sorri" }} id="g19j" extra={<Nuvens a={a} />} />
);

// ================================================================== g9 · "que os outros não têm"
const ALVO_OUTROS: Cam = [1.22, 443, 820];
const camOutros = (a: number): Cam => {
  const c = mixCam(camMarca(P.outros), ALVO_OUTROS, arr(a, P.outros, 0.45));
  return [c[0] + 0.03 * c01((a - P.outros - 0.45) / 1.5), c[1], c[2]];
};
const atuaOutros = (a: number): Partial<OvelhaPijamaProps> => {
  const volta = sai(c01((a - (M.nao + 0.45)) / 0.3));
  return {
    expr: volta > 0.5 ? "feliz" : "surpresa",
    olhar: [lerp(9, 0, volta), lerp(-14, 0, volta)],
    incl: lerp(7, -5, volta),
    vira: 0,
    maoE: [-62, -82],
    maoD: [lerp(66, 40, volta), lerp(-96, -142, volta)],
    piscar: pisca(a, [M.outros + 0.1, M.nao + 0.75]),
  };
};
const cenaOutros = (a: number) => {
  const vazio = Easing.out(Easing.back(2))(c01((a - (M.outros - 0.05)) / 0.3));
  const bal = balanco(a, [M.nao - 0.04], 9, 2.6, 3.2);
  return (
    <QuartoJesus a={a} luz={1} jesus={1} rolo={1} ov={atuaOutros(a)} jp={{ expr: "sorri" }} id="g19j"
      extra={<Nuvens a={a} vazio={vazio} bal={bal} dx={bal * 1.6} />} />
  );
};

// ================================================================== HUD
const hudRastro = (a: number) => <Hud19 a={a} />;

// ================================================================== planos
export const PLANOS_GANCHO: Plano[] = [
  // g1 · QUADRO 0 (capa e loop): não mudar a imagem do quadro 0
  {
    de: P.q0, cam: CAM_QUADRO0,
    cena: cenaQ0,
    hud: (a) => <PlacaQuadro0 a={a} />,
  },
  // g2 · "Esquece." — golpe: balão estoura, tremor, flash curto; placa sai
  { de: P.estoura, cam: (a) => camEstoura(a), cena: cenaEstoura, hud: (a) => <PlacaQuadro0 a={a} ate={E + 0.2} /> },
  // g3 · "Mas Deus fala, sim, em sonho" — dissolve; luz dourada; Jesus aparece à direita
  { de: P.luz, xfade: 0.25, cam: (a) => camLuz(a), cena: cenaLuz },
  // g4 · "Tá escrito: Jó 33" — arranque pro rolo; abre; carimbo
  { de: P.rolo, flash: false, cam: (a) => camRolo(a), cena: cenaRolo },
  // g5 · "Só que a Bíblia mostra" — desliza pra ovelha pensando
  { de: P.pensa, flash: false, cam: (a) => camPensa(a), cena: cenaNuvens, hud: hudRastro },
  // g6 · "três lugares de onde o sonho vem" — nuvenzinhas saem da cabeça; HUD entra
  { de: P.tres, flash: false, cam: (a) => camTres(a), cena: cenaNuvens, hud: hudRastro },
  // g7 · "E só um é Deus" — sobe pras nuvens; duas apagam, a dourada brilha
  { de: P.soUm, flash: false, cam: (a) => camSoUm(a), cena: cenaNuvens, hud: hudRastro },
  // g8 · "E o sonho que vem dele tem uma marca" — close na dourada; selo lacrado; voa pro HUD
  { de: P.marca, flash: false, cam: (a) => camMarca(a), cena: cenaMarca, hud: (a) => <><Hud19 a={a} /><SeloVoa a={a} /></> },
  // g9 · "que os outros não têm" — abre; as outras não têm selo e balançam "não"
  { de: P.outros, flash: false, cam: (a) => camOutros(a), cena: cenaOutros, hud: (a) => <><Hud19 a={a} /><SeloVoa a={a} /></> },
];

// ================================================================== som
export const SFX_GANCHO: { t: number; sfx: string; forca?: number }[] = [
  { t: 0.02, sfx: "whoosh", forca: 0.55 },          // bote da cobra no quadro 0
  { t: OLHA + 0.06, sfx: "pop", forca: 0.35 },      // "?" — é aviso?
  { t: E, sfx: "pop", forca: 1 },                   // GOLPE 1: a bolha do pesadelo estoura
  { t: M.mas, sfx: "brilho", forca: 0.5 },          // a janela doura
  { t: JES, sfx: "coral", forca: 0.45 },            // Jesus aparece
  { t: M.escrito, sfx: "papel", forca: 0.7 },       // o rolo abre
  { t: M.jo, sfx: "carimbo", forca: 0.9 },          // JÓ 33
  { t: NV[0], sfx: "pop", forca: 0.45 },            // nuvenzinhas saem da cabeça
  { t: NV[2], sfx: "pop", forca: 0.35 },
  { t: M.so2, sfx: "tum", forca: 0.45 },            // duas apagam
  { t: M.deus3 - 0.1, sfx: "brilho", forca: 0.8 },  // a dourada brilha
  { t: SELO_IN, sfx: "carimbo", forca: 0.5 },       // selo lacrado cai na nuvem
  { t: VOA0, sfx: "whoosh", forca: 0.6 },           // selo voa
  { t: RASTRO.selo, sfx: "sino", forca: 0.5 },      // selo chega no HUD
];
