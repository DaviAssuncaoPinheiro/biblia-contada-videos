// Ep. 19 — PARTE 1 (0 → I1a): o GANCHO H1–H4.
// A  quadro 0 CLARO: título gigante + ovelha grande; o carimbo PERDOADO bate em metralhadora numa esteira de pecados
//    (cada batida numa palavra); "não" → chega o papel escuro "?", o carimbo QUICA (clank, faíscas, hit-stop), NÃO vermelho.
// B  "nem hoje / nem nunca": 2 clanks de perto, o cabo racha; etiquetas HOJE ✗ / NUNCA ✗.
// C  "Tá escrito: Mateus 12:32": Bíblia gigante abre e se escreve "nem neste mundo / nem no porvir"; carimbo MT 12:32.
// D  "quase todo mundo pensa: e se eu já cometi?": rebanho suando com "?" → close, coração TUM, balão → ela tira da lã
//    o PAPEL LACRADO "EU JÁ COMETI?" (o objeto plantado, paga no F2).
// E  "São três coisas. E a terceira tira esse peso de você.": 3 cartas caem; a 3ª brilha com cadeado; pedra MEDO nas costas,
//    em "tira" ela levanta um pouco e cai de volta (tchum) — loop aberto que fecha no F2.
// Todos os instantes vêm das palavras da narração (tempos.ts).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, COR, FONTE } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { MARTA2, PEDRO2 } from "../../estilo/v2/pessoa2";
import type { Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, ir, mola, pisca, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { CartaNumerada, OvelhaPedra, PulsoCoracao } from "../18-ansiedade-falta-de-fe/elenco";
import { OvelhaCamadas } from "../18-ansiedade-falta-de-fe/elenco_util";
import { F, H, k01, Ov, Plano, pk, Ps } from "./comum";
import { CarimboMao, PapelLacrado, PapelPecado, PedraMedo, VERDE } from "./elenco";
import {
  AuraEscura, BalaoPensa, BibliaAberta, CarimboNaoTela, Faiscas, Interrogacao, Lascas, LuzDeCima, MesaEsteira, SuorNervoso, TagX,
} from "./extra1_pecas";
import { fimPalavra, palavra, T } from "./tempos";

type Pt = [number, number];
const w = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
const wf = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};

const M = {
  // H1
  tem: w("H1", "Tem"), um: w("H1", "um"), pecado: w("H1", "pecado"), que: w("H1", "que"), deus: w("H1", "Deus"), nao: w("H1", "não"), perdoa: w("H1", "perdoa"),
  // H2
  nem1: w("H2", "Nem"), hoje: w("H2", "hoje"), nem2: w("H2", "nem", 2), nunca: w("H2", "nunca"), fimNunca: wf("H2", "nunca"),
  ta: w("H2", "Tá"), escrito: w("H2", "escrito"), mateus: w("H2", "Mateus"), doze: w("H2", "doze"), trinta: w("H2", "trinta"), dois: w("H2", "dois"),
  // H3
  e3: w("H3", "E"), quase: w("H3", "quase"), todo: w("H3", "todo"), mundo: w("H3", "mundo"), pensa: w("H3", "pensa"),
  se: w("H3", "se"), eu: w("H3", "eu"), ja: w("H3", "já"), cometi: w("H3", "cometi"), fimCometi: wf("H3", "cometi"),
  // H4
  sao: w("H4", "São"), tres: w("H4", "três"), coisas: w("H4", "coisas"), e4: w("H4", "E"), terceira: w("H4", "terceira"),
  tira: w("H4", "tira"), esse: w("H4", "esse"), peso: w("H4", "peso"), voce: w("H4", "você"),
};
const NAO = M.nao, PERDOA = M.perdoa;

// ================================================================== utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const f1 = (n: number) => n.toFixed(1);
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
const eOut = (x: number) => 1 - (1 - c01(x)) ** 2;
const eIn = (x: number) => c01(x) ** 2;
const eIO = (x: number) => { const t = c01(x); return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2; };
/** camada SVG 1920x1080 sem filtro (os desenhos v2 levam filter t2 por dentro) */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const G2: React.FC<{ x: number; y: number; s?: number; rot?: number; sx?: number; sy?: number; children: React.ReactNode; op?: number }> = ({ x, y, s = 1, rot = 0, sx = 1, sy = 1, children, op }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(s * sx).toFixed(3)} ${(s * sy).toFixed(3)})`} filter="url(#t2)" opacity={op}>{children}</g>
);
const fundoPerto = (cx: number, cy: number, z: number, blur = 0, extra = ""): React.CSSProperties => ({
  transform: `translate(${960 - cx}px, ${540 - cy}px) scale(${z})`, transformOrigin: `${cx}px ${cy}px`, filter: `${blur ? `blur(${blur}px) ` : ""}${extra}`,
});
/** hit-stop que NÃO atrasa o resto: congela n quadros no impacto e depois segue no tempo real (mantém a sincronia com a fala) */
const trava = (a: number, hits: number[], n = 4) => {
  for (const h of hits) if (a >= h && a < h + n / 30) return h;
  return a;
};
/** pulinho de susto (0 → alto → 0) */
const pulo = (a: number, t: number, alt: number, dur = 0.38) => (a > t && a < t + dur ? Math.sin(((a - t) / dur) * Math.PI) * alt : 0);

// ================================================================== A — a esteira dos pecados
const XS = 1545, YP = 700, PS = 0.8, PH = 380 * PS, YC = YP + 0.18 * PH, CS = 0.64, DESP = 330;
const PAPEIS = ["GULA", "PREGUIÇA", "MENTIRA", "INVEJA", "ÓDIO", "ROUBO", "MÁGOA"];
const HA = [-0.52, -0.26, M.tem, M.um, M.pecado, M.que, M.deus];
const HALL = [...HA, NAO]; // 7 = o papel escuro
const IDX_ESCURO = 7;
const PILHA: [number, number, number][] = [[205, 900, -14], [335, 925, 9], [140, 955, 20], [285, 868, -6], [410, 900, 15], [175, 845, -25], [330, 835, 4], [235, 800, -12], [395, 812, 18]];
const PILHA_FIXA = 4; // papéis que já estavam na pilha antes do quadro 0
const VOO = 0.55;
const delta = (i: number) => (i + 1 < HALL.length ? Math.min(0.05, 0.35 * (HALL[i + 1] - HALL[i])) : 0.05);

/** índice contínuo da esteira (papel i debaixo do carimbo quando c = i) */
const cIdx = (a: number) => {
  let k = 0;
  while (k + 1 < HALL.length && HALL[k + 1] <= a) k++;
  if (k >= HALL.length - 1) return k;
  const g = HALL[k + 1] - HALL[k];
  const t0 = HALL[k] + delta(k), t1 = k + 1 === IDX_ESCURO ? HALL[k + 1] - 0.13 : HALL[k + 1] - Math.min(0.03, 0.2 * g);
  const u = c01((a - t0) / Math.max(0.01, t1 - t0));
  return k + (k + 1 === IDX_ESCURO ? eOut(u) : eIO(u));
};

/** altura do carimbo na cena A (0 = encostado no papel) e giro */
const carimboA = (a: number): { lift: number; rot: number } => {
  if (a < M.deus) {
    let k = 0;
    while (k + 1 < HA.length && HA[k + 1] <= a) k++;
    const g = HA[k + 1] - HA[k], u = (a - HA[k]) / g;
    const Hh = Math.min(150, 40 + g * 300);
    const lift = u < 0.42 ? Hh * eOut(u / 0.42) : Hh * (1 - eIn((u - 0.42) / 0.58));
    return { lift, rot: 2.5 * Math.sin(a * 23) * (lift / 150) };
  }
  if (a < NAO) {
    const u = (a - M.deus) / (NAO - M.deus);
    const lift = u < 0.74 ? 310 * eOut(u / 0.74) : 310 * (1 - eIn((u - 0.74) / 0.26));
    const treme = u > 0.55 && u < 0.74 ? Math.sin(a * 90) * 2.5 : 0;
    return { lift, rot: -6 * eOut(u / 0.74) * (u < 0.74 ? 1 : 1 - (u - 0.74) / 0.26) + treme };
  }
  return quique(a, NAO, 150);
};
/** quique depois de bater no papel escuro: sobe girando, toca de leve, fica pairando em `pairar` */
const quique = (a: number, t: number, pairar: number, forca = 1): { lift: number; rot: number } => {
  const d = a - t;
  let lift: number;
  if (d < 0.34) lift = 230 * forca * Math.sin((d / 0.34) * Math.PI);
  else if (d < 0.44) lift = 30 * forca * Math.sin(((d - 0.34) / 0.1) * Math.PI);
  else lift = pairar * eOut((d - 0.44) / 0.4) + 6 * Math.sin(a * 3);
  const rot = 24 * forca * Math.exp(-d * 4) * Math.sin(d * 15);
  return { lift, rot };
};

/** carimbo na mão da luz: origem = face; squash no contato */
const Carimbo3: React.FC<{ a: number; x: number; y: number; s: number; rot: number; hits: number[]; racha?: number; id?: string }> = ({ a, x, y, s, rot, hits, racha = 0, id = "lz" }) => {
  const h = [...hits].reverse().find((t) => a >= t);
  const sq = h !== undefined ? 0.14 * Math.exp(-(a - h) * 30) : 0;
  return (
    <g>
      <LuzDeCima x={x} y={y - 120 * s} w={420 * s} op={0.55} id={id} />
      <Brilho cx={Math.round(x)} cy={Math.round(y - 330 * s)} rx={Math.round(170 * s)} ry={Math.round(150 * s)} cor="#fff1b8" op={0.75} />
      <G2 x={x} y={y} s={s} rot={rot} sx={1 + sq * 0.6} sy={1 - sq}>
        <CarimboMao texto="PERDOADO" racha={racha} />
      </G2>
    </g>
  );
};

/** papel escuro "?" (o imperdoável) */
const PapelEscuro: React.FC<{ a: number; s?: number }> = ({ a, s = PS }) => (
  <g transform={`scale(${s})`}>
    <AuraEscura a={a} w={300} h={380} />
    <PapelPecado texto="" escuro />
    <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={230} fill="#e9dfcf" opacity={0.92}>?</text>
  </g>
);

const cenaA = (a0: number) => {
  const b = trava(a0, [NAO], 4);
  const c = cIdx(b);
  const { lift, rot } = carimboA(b);
  const hitsVerdes = HA.filter((t) => t <= b);
  // papéis na esteira
  const naMesa: React.ReactNode[] = [];
  const voando: React.ReactNode[] = [];
  const pilha: React.ReactNode[] = [];
  PILHA.slice(0, PILHA_FIXA).forEach(([x, y, r], i) => pilha.push(
    <g key={`pf${i}`} transform={`translate(${x} ${y}) rotate(${r}) scale(0.5)`}><PapelPecado texto={["RAIVA", "FOFOCA", "VÍCIO", "ORGULHO"][i]} marca="PERDOADO" k={1} /></g>,
  ));
  for (let i = 0; i < HALL.length; i++) {
    const tVoo = HALL[i] + delta(i);
    if (i === IDX_ESCURO) {
      const x = XS + (i - c) * DESP;
      if (x < 2150) naMesa.push(<g key="esc" transform={`translate(${f1(x)} ${YP})`}><PapelEscuro a={b} /></g>);
      continue;
    }
    const kM = c01((b - HALL[i]) / 0.06);
    if (b < tVoo) {
      const x = XS + (i - c) * DESP;
      if (x < 2150) naMesa.push(<g key={`m${i}`} transform={`translate(${f1(x)} ${YP})`}><g transform={`scale(${PS})`}><PapelPecado texto={PAPEIS[i]} marca="PERDOADO" k={kM} /></g></g>);
      continue;
    }
    const alvo = PILHA[PILHA_FIXA + i] ?? PILHA[i % PILHA.length];
    const [x, y] = arco(b, tVoo, tVoo + VOO, [XS, YP], [alvo[0], alvo[1]], 330, Easing.out(Easing.quad));
    const p = c01((b - tVoo) / VOO);
    const giro = lerp(0, alvo[2] + (i % 2 ? 360 : -360), eOut(p));
    const sc = lerp(PS, 0.5, eOut(p));
    const no = (
      <g key={`v${i}`} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(giro)}) scale(${sc.toFixed(3)})`}>
        <PapelPecado texto={PAPEIS[i]} marca="PERDOADO" k={1} />
      </g>
    );
    (p < 1 ? voando : pilha).push(no);
  }
  // ovelha
  const susto = b >= NAO;
  const ds = b - NAO;
  const pl = susto ? pulo(b, NAO + 0.02, 70, 0.4) : 0;
  const [sx, sy] = amassa(b, [NAO + 0.42, PERDOA + 0.02], 0.16, 0.3);
  const ultimo = hitsVerdes.length ? hitsVerdes[hitsVerdes.length - 1] : -9;
  const palma = b - ultimo < 0.1 ? 1 : 0;
  const ri = b - ultimo < 0.14;
  const mE: Pt = susto ? (ds < 0.45 ? [-96, -170] : [-46, -150]) : palma ? [-20, -118] : [-62, -112];
  const mD: Pt = susto ? (ds < 0.45 ? [96, -170] : [46, -150]) : palma ? [20, -118] : [62, -112];
  const OX = 690, OY = 1170, OSc = 2.35;
  return (
    <>
      <F n="ep14/ceuClaro" />
      <V>
        <g filter="url(#t2)">{pilha}</g>
        <MesaEsteira c={c} x0={1180} x1={1990} yT={700} yF={872} />
        <g filter="url(#t2)">{naMesa}</g>
        {/* marcas de impacto a cada batida verde */}
        {HA.map((t, i) => <Impacto key={i} a={b} de={t} x={XS} y={YC} r={120} n={10} />)}
        <Carimbo3 a={b} x={XS} y={YC - lift} s={CS} rot={rot} hits={[...HA, NAO]} />
        <Faiscas a={a0} t={NAO} x={XS} y={YC} s={1} />
        <QuadroImpacto a={a0} t={NAO} x={XS} y={YC} r={230} />
        <g filter="url(#t2)">{voando}</g>
        <ellipse cx={OX} cy={OY - 6} rx={95 * OSc * (1 - pl / 200)} ry={12 * OSc} fill={COR.tinta} opacity={0.14} />
        <G2 x={0} y={0}>
          <Ov a={b} k={1} x={OX} y={OY} s={OSc} pulo={pl} ss={[sx, sy]} rot={susto ? -3 + Math.sin(b * 35) * (ds > 0.5 ? 0.8 : 0) : Math.sin(b * 2.2) * 1.5}
            expr={susto ? (ds < 0.6 ? "surpresa" : "medo") : ri ? "ri" : "feliz"} reacao={susto && ds < 0.7}
            olho={susto ? [26, 2] : [22 + 4 * Math.sin(b * 6), -8]} orelha={susto ? (ds < 0.3 ? -0.4 : 0.45) : 0}
            maoE={mE} maoD={mD} />
          {susto && ds > 0.5 && <g transform={`translate(${OX} ${OY}) scale(${OSc})`}><SuorNervoso a={b} k={0.9} /></g>}
        </G2>
      </V>
    </>
  );
};

/** título do quadro 0 (2 linhas, palavras pulam quando faladas; NÃO PERDOA em vermelho) */
const TIT1: [string, number][] = [["TEM ", M.tem], ["UM ", M.um], ["PECADO ", M.pecado], ["QUE ", M.que], ["DEUS", M.deus]];
const TIT2: [string, number][] = [["NÃO ", NAO], ["PERDOA", PERDOA]];
const pulinho = (a: number, t0: number) => (a >= t0 ? Math.exp(-7 * (a - t0)) * Math.sin(Math.min(Math.PI, (a - t0) * 14)) : 0);
const linhaTit = (a: number, l: [string, number][], verm: boolean, amp: number) =>
  l.map(([t, t0], i) => {
    const b = pulinho(a, t0), prev = i > 0 ? pulinho(a, l[i - 1][1]) : 0;
    return <tspan key={i} dy={(-amp * b + amp * prev).toFixed(1)} fill={verm ? COR.verm : COR.tinta}>{t}</tspan>;
  });
const TituloPecado: React.FC<{ a: number }> = ({ a }) => {
  const sac = balanco(a, [NAO, PERDOA], 3, 2.6, 4.5);
  const rot = -1.5 + 0.5 * Math.sin(a * 1.9) + sac;
  const y = 206 + 3 * Math.sin(a * 1.6) + balanco(a, [NAO], 12, 2.6, 4.5);
  const cx = 820;
  const P = "M-640 -150 L632 -160 L644 140 L-632 150 Z";
  return (
    <g filter="url(#tinta)" transform={`translate(${cx} ${y.toFixed(1)}) rotate(${rot.toFixed(2)})`}>
      <path d={P} fill={COR.tinta} opacity={0.28} transform="translate(12 14)" />
      <path d={P} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-672} y={-170} width={110} height={40} rx={4} fill="#e9d9a8" opacity={0.85} transform="rotate(-24 -617 -150)" />
      <rect x={572} y={-180} width={110} height={40} rx={4} fill="#e9d9a8" opacity={0.85} transform="rotate(20 627 -160)" />
      <text x={0} y={-36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={104} letterSpacing={2}>{linhaTit(a, TIT1, false, 16)}</text>
      <text x={0} y={112} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={156} letterSpacing={4}>{linhaTit(a, TIT2, true, 22)}</text>
    </g>
  );
};

// ================================================================== B — nem hoje, nem nunca (de perto)
const HB = [M.hoje, M.nunca];
const ZB = 1.45, BX = 1060, BY = 620; // o ponto (XS, YP) da cena A vai pra (BX, BY), ampliado ZB
const carimboB = (a: number): { lift: number; rot: number } => {
  // vem pairando do quique da cena A
  const t1 = HB[0], t2 = HB[1];
  const golpe = (t: number, de: number, alto: number) => {
    if (a < t - 0.3) return de + 6 * Math.sin(a * 3);
    if (a < t - 0.07) return lerp(de, alto, eOut((a - (t - 0.3)) / 0.23));
    return alto * (1 - eIn((a - (t - 0.07)) / 0.07));
  };
  if (a < t1) return { lift: golpe(t1, 190, 240), rot: -4 * k01(a, t1 - 0.3, t1 - 0.07) };
  if (a < t2 - 0.3) { const qq = quique(a, t1, 175, 0.6); return qq; }
  if (a < t2) return { lift: golpe(t2, 175 + 6 * Math.sin(a * 3), 250), rot: 5 * k01(a, t2 - 0.3, t2 - 0.07) };
  const qq = quique(a, t2, 165, 0.85);
  return { lift: qq.lift, rot: qq.rot + 9 * k01(a, t2 + 0.5, t2 + 0.9) }; // depois do 2º, fica torto, "cansado"
};
const cenaB = (a0: number) => {
  const b = trava(a0, HB, 3);
  const { lift, rot } = carimboB(b);
  const racha = b < HB[0] ? 0 : b < HB[1] ? 0.45 : 1;
  const mp = (p: Pt): Pt => [BX + (p[0] - XS) * ZB, BY + (p[1] - YP) * ZB];
  const [cx, cy] = mp([XS, YC]);
  // ovelha espiando no canto, tapa as orelhas a cada clank
  const tapa = HB.some((t) => b > t - 0.06 && b < t + 0.45);
  const fecha = HB.some((t) => b > t - 0.02 && b < t + 0.18);
  const [sx, sy] = amassa(b, HB.map((t) => t + 0.01), 0.1, 0.3);
  return (
    <>
      <F n="ep14/ceuClaro" style={fundoPerto(1480, 640, 1.7, 5, "brightness(1.02)")} />
      <V>
        <g transform={`translate(${BX} ${BY}) scale(${ZB}) translate(${-XS} ${-YP})`}>
          <MesaEsteira c={IDX_ESCURO} x0={1180} x1={1990} yT={700} yF={872} />
          <g filter="url(#t2)"><g transform={`translate(${XS} ${YP})`}><PapelEscuro a={b} /></g></g>
          <g transform={`translate(${XS - DESP} ${YP})`} filter="url(#t2)" opacity={0.95}><g transform={`scale(${PS})`}><PapelPecado texto="MÁGOA" marca="PERDOADO" k={1} /></g></g>
        </g>
        {HB.map((t, i) => <Impacto key={i} a={b} de={t} x={cx} y={cy} r={190} n={12} />)}
        <Carimbo3 a={b} x={cx} y={cy - lift * ZB} s={CS * ZB} rot={rot} hits={HB} racha={racha} id="lzB" />
        {HB.map((t, i) => <Faiscas key={i} a={a0} t={t} x={cx} y={cy} s={1.5} />)}
        {HB.map((t, i) => <QuadroImpacto key={`q${i}`} a={a0} t={t} x={cx} y={cy} r={300} />)}
        <Lascas a={a0} t={HB[1]} x={cx} y={cy - (lift + 200) * ZB * CS} s={1.6} />
        <G2 x={0} y={0}>
          <Ov a={b} k={3} x={330} y={1270} s={2.7} ss={[sx, sy]} rot={6 + Math.sin(b * 2) * 1.5} expr="medo" piscar={fecha}
            olho={[26, -10]} orelha={tapa ? 0.9 : 0.4} reacao={fecha}
            maoE={tapa ? [-76, -196] : [-48, -150]} maoD={tapa ? [76, -196] : [48, -150]} />
          <g transform={`translate(330 1270) scale(2.7) rotate(6)`}><SuorNervoso a={b} k={0.9} /></g>
        </G2>
      </V>
    </>
  );
};

// ================================================================== C — Tá escrito: Mateus 12:32
const tLivro = M.ta - 0.1;
const cenaC = (a: number) => {
  // a Bíblia cai fechada do alto e abre em "Tá"
  const [lx, ly] = arco(a, tLivro, M.ta + 0.02, [880, -420], [880, 540], 40, Easing.in(Easing.quad));
  const [sx, sy] = amassa(a, [M.ta + 0.02], 0.12, 0.3);
  const abre = k01(a, M.ta + 0.04, M.ta + 0.34);
  const e1 = ir(a, M.escrito + 0.05, M.mateus + 0.95, 0, 1, (x) => x);
  const e2 = ir(a, M.doze + 0.15, M.dois - 0.06, 0, 1, (x) => x);
  const sub1 = k01(a, M.trinta, M.trinta + 0.22);
  const sub2 = k01(a, M.dois, M.dois + 0.22);
  const raios = a * 6;
  // ovelha lendo do lado direito
  const sust = a > M.ta + 0.02 && a < M.ta + 0.6;
  const engole = a > M.dois + 0.25;
  const pl = pulo(a, M.ta + 0.03, 26, 0.32);
  return (
    <>
      <F n="ep18/ceuGloria" />
      <V>
        <g transform={`translate(880 470) rotate(${f1(raios)})`} opacity={0.35}>
          {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 0 L-60 -900 L60 -900 Z" fill="#fff6d6" transform={`rotate(${i * 22.5})`} />)}
        </g>
        <Brilho cx={880} cy={500} rx={760} ry={480} cor="#fff6d0" op={0.6} />
        <G2 x={lx} y={ly + 4 * Math.sin(a * 1.7)} s={0.94} sx={sx} sy={sy} rot={Math.sin(a * 1.3) * 0.6}>
          <BibliaAberta a={a} abre={abre} e1={e1} e2={e2} sub1={sub1} sub2={sub2} />
        </G2>
        <Impacto a={a} de={M.ta + 0.02} x={880} y={560} r={420} n={14} />
        <G2 x={0} y={0}>
          <Ov a={a} k={5} x={1590} y={935} s={1.5} pulo={pl} rot={-3 + Math.sin(a * 1.5)} expr={sust ? "surpresa" : engole ? "medo" : "surpresa"}
            reacao={sust} olho={[-30, -6]} orelha={engole ? 0.5 : 0} maoE={[-54, -150]} maoD={engole ? [40, -140] : [62, -100]} />
          {engole && <g transform="translate(1590 935) scale(1.5)"><SuorNervoso a={a} k={0.8} /></g>}
        </G2>
        {/* "glup" */}
        {engole && (
          <g transform={`translate(1745 ${f1(500 - 20 * k01(a, M.dois + 0.25, M.dois + 0.7))}) rotate(-8) scale(${f1(pk(a, M.dois + 0.25, 0.3))})`} filter="url(#tinta)">
            <text textAnchor="middle" fontFamily={FONTE.mao} fontSize={64} fill={COR.tinta}>glup</text>
          </g>
        )}
      </V>
    </>
  );
};

// ================================================================== D — o rebanho com medo, o close, o papel lacrado
type Fig = { x: number; s: number; p?: typeof PEDRO2; id: string; vira: number; k: number };
const REBANHO: Fig[] = [
  { x: 235, s: 1.42, p: PEDRO2, id: "r1", vira: 0.25, k: 5 },
  { x: 590, s: 1.8, id: "r2", vira: 0.2, k: 7 },
  { x: 960, s: 2.05, id: "r3", vira: 0, k: 1 }, // a nossa
  { x: 1330, s: 1.42, p: MARTA2, id: "r4", vira: -0.2, k: 3 },
  { x: 1690, s: 1.8, id: "r5", vira: -0.25, k: 9 },
];
const tPerg = (i: number) => M.quase + [1, 3, 4, 0, 2][i] * 0.13;
const cenaRebanho = (a: number) => (
  <>
    <F n="ep14/campo" style={fundoPerto(960, 700, 1.25, 2)} />
    <V>
      {REBANHO.map((f, i) => {
        const y = 1095;
        const tq = tPerg(i);
        const pl = pulo(a, tq, 16, 0.25);
        const olhaCam = a > M.mundo;
        const cabY = f.p ? y - 372 * f.s : y - 262 * f.s;
        return (
          <g key={f.id}>
            <ellipse cx={f.x} cy={y - 4} rx={80 * f.s} ry={11 * f.s} fill={COR.tinta} opacity={0.14} />
            <G2 x={0} y={0}>
              {f.p ? (
                <Ps id={f.id} {...f.p} a={a} k={f.k} x={f.x} y={y - pl} s={f.s} expr={a > tq ? "espanto" : "triste"} vira={olhaCam ? 0 : f.vira}
                  maoE={[-46, -250 + 4 * Math.sin(a * 20 + i)]} maoD={[46, -250 + 4 * Math.cos(a * 20 + i)]} />
              ) : (
                <Ov a={a} k={f.k} x={f.x} y={y} pulo={pl} s={f.s} expr="medo" vira={olhaCam ? 0 : f.vira} olho={olhaCam ? [0, 2] : [f.vira * 40, -4]}
                  orelha={0.4} reacao={a > tq && a < tq + 0.4} maoE={[-44, -150 + 3 * Math.sin(a * 25 + i)]} maoD={[44, -150 + 3 * Math.cos(a * 25 + i)]} />
              )}
              {!f.p && <g transform={`translate(${f.x} ${f1(y - pl * f.s)}) scale(${f.s})`}><SuorNervoso a={a + i * 0.3} k={0.85} /></g>}
            </G2>
            <Interrogacao a={a} t={tq} x={f.x + 40 * f.s} y={cabY - 22 * f.s} s={f.s * (i === 2 ? 0.95 : 0.8)} rot={i % 2 ? -10 : 12} />
          </g>
        );
      })}
    </V>
  </>
);

/** close: ela pensando, coração disparado, balão "E SE EU JÁ COMETI?" → tira da lã o PAPEL LACRADO e mostra, tremendo */
const PALAVRAS: [string, number, boolean][] = [["E ", w("H3", "e", 2), false], ["SE ", M.se, false], ["EU", M.eu, false], ["JÁ ", M.ja, true], ["COMETI?", M.cometi, true]];
const tTira = M.cometi + 0.1; // começa a cavar a lã
const tSai = tTira + 0.14, tMao = tSai + 0.3; // o papel sai do peito / chega na mão
const OXP = 600, OYP = 1205, OSP = 2.55;
const FIMP: Pt = [232, -176];
const cenaPensa = (a: number) => {
  const kB = mola(a, M.pensa, { damping: 11, stiffness: 220 });
  const olhaBalao = a > M.pensa + 0.1 && a < tTira;
  const cava = a > tTira - 0.04 && a < tSai + 0.04;
  const kS = k01(a, tSai, tMao);
  const ini: Pt = [0, -100];
  const pos: Pt = [lerp(ini[0], FIMP[0], eOut(kS)), lerp(ini[1], FIMP[1], eOut(kS)) - 70 * Math.sin(kS * Math.PI)];
  const bate = a > tMao ? Math.exp(-(a - tMao) * 10) * Math.cos((a - tMao) * 30) : 0;
  const sc = lerp(0.12, 0.62, eOut(kS)) * (1 + 0.12 * bate);
  const mD: Pt = cava ? [16, -108 + 6 * Math.sin(a * 40)] : kS > 0 ? [lerp(16, 150, eOut(kS)), lerp(-108, -168, eOut(kS))] : [60, -70 + 3 * Math.cos(a * 22)];
  const mE: Pt = cava ? [-16, -106 + 6 * Math.cos(a * 40)] : [-60, -70 + 3 * Math.sin(a * 22)];
  const pP = kS > 0 ? (
    <g transform={`translate(${f1(pos[0])} ${f1(pos[1])}) rotate(${f1(lerp(-30, -6, eOut(kS)))}) scale(${sc.toFixed(3)})`}>
      <PapelLacrado a={a} treme={kS >= 1 ? 1 : 0.3} />
    </g>
  ) : null;
  const olhaPapel = kS > 0.4;
  const p: Ovelha2Props = {
    id: "ovp", expr: a > tSai && a < tMao + 0.2 ? "surpresa" : "medo", vira: olhaBalao ? 0.35 : olhaPapel ? 0.38 : 0,
    olhar: olhaBalao ? [3.5, -3.5] : olhaPapel ? [3.5, -1] : [0, 0.5], orelha: 0.45,
    maoE: mE, maoD: mD, piscar: pisca(a, 2), incl: Math.sin(a * 1.6) * 1.5 + Math.sin(a * 40) * 0.5,
    reacao: a > tSai && a < tMao + 0.3,
    objPeito: <g transform="translate(0 -100) scale(0.5)"><PulsoCoracao a={a} bpm={a > tSai ? 165 : 145} texto /></g>,
  };
  const pt = k01(a, tSai - 0.02, tSai + 0.5);
  const brilhoSelo = k01(a, tMao + 0.25, tMao + 0.45) * (1 - k01(a, tMao + 0.7, tMao + 0.95));
  const [sx, sy] = amassa(a, [tSai], 0.08, 0.3);
  return (
    <>
      <F n="ep14/ceuClaro" style={fundoPerto(560, 640, 1.8, 6, "brightness(1.02)")} />
      <V>
        <G2 x={OXP} y={OYP} s={OSP} sx={sx} sy={sy}>
          <OvelhaCamadas p={p} meio={pP} />
          <SuorNervoso a={a} k={1} />
          {pt > 0 && pt < 1 && [[-1, 0.9], [1, 1.1], [-0.4, 1.3], [0.5, 0.7], [0.1, 1.0]].map(([l, v], i) => (
            <circle key={i} cx={f1(l * (20 + 100 * v * pt))} cy={f1(-110 - 90 * v * pt + 140 * pt * pt)} r={f1(13 * (1 - pt * 0.6))} fill="#fff7ea" stroke="#3b2416" strokeWidth={3} opacity={1 - pt} />
          ))}
        </G2>
        {brilhoSelo > 0 && (
          <Brilhos a={a} pts={[[OXP + (FIMP[0] + 22) * OSP, OYP + (FIMP[1] - 22) * OSP, 26 * brilhoSelo], [OXP + (FIMP[0] + 80) * OSP, OYP + (FIMP[1] - 60) * OSP, 18 * brilhoSelo]]} />
        )}
        <g transform={`translate(1290 ${f1(290 + 6 * Math.sin(a * 2))})`} filter="url(#tinta)">
          <BalaoPensa a={a} k={kB} palavras={PALAVRAS} w={880} h={380} cauda={[-590, 330]} />
        </g>
      </V>
    </>
  );
};

// ================================================================== E — 3 cartas, a 3ª brilha; a pedra do MEDO
const CARTAS: { x: number; y: number; rot: number }[] = [{ x: 360, y: 470, rot: -7 }, { x: 720, y: 430, rot: 2 }, { x: 1080, y: 470, rot: 7 }];
const CW = 330;
const pousa = (i: number) => [M.sao, M.tres, M.coisas][i] + 0.03;
const PX = 1560, PY = 1075, PSc = 1.72;
const cenaCartas = (a: number) => {
  const t3 = M.terceira - 0.03;
  const treme3 = a > t3 ? 1 : 0;
  const cad = k01(a, t3 + 0.1, t3 + 0.36);
  const bri = k01(a, t3 + 0.2, t3 + 0.6) * (0.85 + 0.15 * Math.sin(a * 5));
  const apaga = k01(a, t3, t3 + 0.3);
  return (
    <>
      <F n="ep14/campo" />
      <V>
        {CARTAS.map((c, i) => {
          const t1 = pousa(i), t0 = t1 - 0.3;
          if (a < t0) return null;
          const [x, y] = arco(a, t0, t1, [c.x + (i - 1) * 160, -240], [c.x, c.y], 60, Easing.in(Easing.quad));
          const voando = a < t1;
          const [ax, ay] = amassa(a, [t1], 0.2, 0.35);
          const giro = voando ? c.rot + (1 - (a - t0) / 0.3) * (i % 2 ? -50 : 50) : c.rot;
          const sc = i === 2 ? 1 + 0.18 * apaga : 1;
          return (
            <g key={i} opacity={i < 2 ? 1 - 0.45 * apaga : 1}>
              <ellipse cx={c.x + 10} cy={c.y + 250} rx={CW * 0.5 * (voando ? 0.5 : 1)} ry={16} fill={COR.tinta} opacity={voando ? 0.06 : 0.13} />
              <G2 x={x} y={y + 5 * Math.sin(a * 1.6 + i)} s={sc} rot={giro} sx={ax} sy={ay}>
                <CartaNumerada id={`c19${i}`} n={i + 1} w={CW} a={a} treme={i === 2 ? treme3 : 0} cadeado={i === 2 ? cad : 0} brilho={i === 2 ? bri : 0} />
              </G2>
              <Impacto a={a} de={t1} x={c.x} y={c.y} r={150} n={10} />
            </g>
          );
        })}
        {cad > 0 && <Impacto a={a} de={t3 + 0.36} x={CARTAS[2].x + CW * 0.36} y={CARTAS[2].y + 60} r={70} n={8} />}
        <ellipse cx={PX + 6} cy={PY + 4} rx={100 * PSc} ry={13 * PSc} fill={COR.tinta} opacity={0.18} />
        <G2 x={PX} y={PY} s={PSc}>
          <OvelhaPedra id="opE" a={a} treme={0.8} peso={1} suor={0.8} expr="medo" piscar={pisca(a, 6)} vira={-0.3} olhar={[-3, -1]}
            maoE={[-100, -262]} maoD={[100, -262]} pedra={<g transform="translate(0 -62)"><PedraMedo s={0.98} /></g>} objPeito={<g transform="translate(0 -92) scale(0.3) rotate(-8)"><PapelLacrado a={a} treme={1} /></g>} />
        </G2>
      </V>
    </>
  );
};

/** close: ela tenta tirar a pedra em "tira", sobe um pouco e cai de volta (tchum) */
const tSobe = M.tira, tCai = M.peso + 0.02;
const cenaPedra = (a0: number) => {
  const a = trava(a0, [tCai], 3);
  const sobe = a < tCai - 0.12 ? acao(a, tSobe + 0.04, 0, 1, { prep: 0.14, dur: 0.22, recuo: 0.25, sobra: 0.08, assenta: 0.35 }) : lerp(1, 0, eIn((a - (tCai - 0.12)) / 0.12));
  const caiu = a >= tCai;
  const [sx, sy] = amassa(a, [tCai], 0.2, 0.4);
  const olhaCam = a > M.voce - 0.05;
  const ox = 930, oy = 1120, os = 2.15;
  const peso = caiu ? 1 : lerp(1, 0.25, c01(sobe));
  const expr = caiu ? (olhaCam ? "triste" : "medo") : sobe > 0.3 ? "firme" : "medo";
  const kC = 0.5 + 0.5 * Math.sin(a * 4);
  return (
    <>
      <F n="ep14/campo" style={fundoPerto(1300, 780, 1.55, 5)} />
      <V>
        {/* a carta 3 brilhando no alto (promessa) */}
        <Brilho cx={1610} cy={270} rx={260} ry={220} cor="#fff1c4" op={0.55 * kC + 0.2} />
        <G2 x={1610} y={272 + 8 * Math.sin(a * 2)} s={1} rot={8 + 2 * Math.sin(a * 1.4)}>
          <CartaNumerada id="c19close" n={3} w={300} a={a} treme={0.3 + 0.9 * (k01(a, M.voce + 0.45, M.voce + 0.6) - k01(a, M.voce + 0.85, M.voce + 1.05))} cadeado={1} brilho={0.7 + 0.3 * kC} />
        </G2>
        <ellipse cx={ox + 6} cy={oy + 4} rx={100 * os * sx} ry={13 * os} fill={COR.tinta} opacity={0.18} />
        <G2 x={ox} y={oy} s={os} sx={sx} sy={sy}>
          <OvelhaPedra id="opF" a={a} treme={caiu ? 0.9 : 0.4 + 0.5 * (1 - sobe)} peso={peso} suor={1} expr={expr} piscar={caiu && a < tCai + 0.16 ? true : pisca(a, 8)}
            vira={olhaCam ? 0 : -0.2} olhar={olhaCam ? [0, 1] : sobe > 0.2 && !caiu ? [0, -3.5] : [-2, 0]} lagrima={olhaCam ? k01(a, M.voce + 0.2, M.voce + 0.8) * 0.7 : 0}
            orelha={caiu ? 0.9 : 0.4}
            maoE={[-100, -262 - 60 * sobe]} maoD={[100, -262 - 60 * sobe]}
            pedra={<g transform={`translate(0 ${f1(-66 - 62 * sobe)})`}><PedraMedo s={1.08} /></g>}
            objPeito={<g transform="translate(0 -92) scale(0.3) rotate(-8)"><PapelLacrado a={a} treme={1} /></g>} />
        </G2>
        <Poeira a={a} de={tCai} x={ox} y={oy - 10} s={2.4} />
        <Impacto a={a} de={tCai} x={ox} y={oy - 700} r={260} n={12} />
        {/* esforço: risquinhos ao subir */}
        {!caiu && sobe > 0.2 && [0, 1, 2].map((i) => (
          <path key={i} d={`M${ox + (i - 1) * 250} ${oy - 900 - (i === 1 ? 40 : 0)} l${(i - 1) * 24} -40`} stroke={COR.tinta} strokeWidth={8} strokeLinecap="round" opacity={0.7} filter="url(#tinta)" />
        ))}
      </V>
    </>
  );
};

// ================================================================== PLANOS
export const PLANOS1: Plano[] = [
  // A · quadro 0: o carimbo PERDOADO bate em metralhadora (Tem·um·pecado·que·Deus), papéis voam pra pilha.
  //     "não": chega o papel escuro "?", o carimbo QUICA (clank, faíscas, hit-stop 4q, tremor); "perdoa": NÃO vermelho bate na tela.
  {
    de: 0,
    cam: (a) => {
      const b = trava(a, [NAO], 4);
      if (b < NAO) return camEntre(b, 0, NAO, [1.0, 960, 540], [1.05, 1010, 560], Easing.inOut(Easing.sin));
      if (b < PERDOA) return camEntre(b, NAO, NAO + 0.08, [1.05, 1010, 560], [1.14, 1300, 600], Easing.out(Easing.cubic));
      return camEntre(b, PERDOA, PERDOA + 0.3, [1.14, 1300, 600], [1.08, 1100, 580], Easing.out(Easing.cubic));
    },
    tremor: (a) => somaT(tremor(a, [NAO + 3 / 30], 26, 0.5), tremor(a, [PERDOA], 16, 0.4), tremor(a, HA.filter((t) => t >= 0), 3, 0.12)),
    cena: (a) => cenaA(a),
    hud: (a) => {
      const [tx, ty] = somaT(tremor(a, [NAO + 3 / 30], 12, 0.45), tremor(a, [PERDOA], 18, 0.45));
      return (
        <H>
          <g transform={`translate(${f1(tx)} ${f1(ty)})`}>
            <TituloPecado a={a} />
            <CarimboNaoTela a={a} t={PERDOA} x={1120} y={548} s={1.08} rot={-9} />
            <QuadroImpacto a={a} t={PERDOA} x={1120} y={548} r={360} />
          </g>
        </H>
      );
    },
  },
  // B1 · "Nem hoje": de perto, o carimbo sobe e tenta de novo — CLANK, faíscas, o cabo começa a rachar. HOJE ✗.
  {
    de: M.nem1 - 0.07,
    cam: (a, de) => camEntre(a, de, M.nem2, [1.0, 960, 540], [1.05, 1000, 520], Easing.inOut(Easing.sin)),
    tremor: (a) => tremor(a, [M.hoje + 3 / 30], 22, 0.45),
    cena: (a) => cenaB(a),
    hud: (a) => <H><TagX a={a} t={M.hoje + 0.03} x={1620} y={300} texto="HOJE" tam={86} rot={-4} /></H>,
  },
  // B2 · "nem nunca": mais perto e torto; 2º CLANK, o cabo racha inteiro, lascas voam. NUNCA ✗.
  {
    de: M.nem2 - 0.05,
    cam: (a, de) => camEntre(a, de, M.ta, [1.16, 1080, 470], [1.22, 1080, 480], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.nunca + 3 / 30], 28, 0.5),
    cena: (a) => cenaB(a),
    hud: (a) => (
      <H>
        <TagX a={a} t={M.hoje + 0.03} x={1620} y={300} texto="HOJE" tam={86} rot={-4} />
        <TagX a={a} t={M.nunca + 0.03} x={1620} y={470} texto="NUNCA" tam={86} rot={3} />
      </H>
    ),
  },
  // C1 · "Tá escrito: Mateus doze" — a Bíblia cai fechada, abre (poeira) e se escreve; carimbo MT 12:32
  {
    de: M.ta - 0.08,
    cam: (a, de) => camEntre(a, de, M.doze, [1.0, 960, 540], [1.06, 990, 540], Easing.inOut(Easing.sin)),
    tremor: (a) => tremor(a, [M.ta + 0.02], 14, 0.35),
    cena: (a) => cenaC(a),
    hud: () => <H><Carimbo texto="MT 12:32" de={q(M.mateus)} /></H>,
  },
  // C2 · "…trinta e dois" — câmera entra na página direita: "nem neste mundo / nem no porvir" sublinhados; ela engole seco
  {
    de: M.doze - 0.08,
    cam: (a, de) => camEntre(a, de, T.H3, [1.12, 1120, 560], [1.42, 1250, 590], Easing.inOut(Easing.sin)),
    tremor: (a) => somaT(tremor(a, [M.trinta + 0.05], 5, 0.2), tremor(a, [M.dois + 0.05], 7, 0.25)),
    cena: (a) => cenaC(a),
    hud: () => <H><Carimbo texto="MT 12:32" de={q(M.mateus)} /></H>,
  },
  // D1 · "E quase todo mundo…" — o rebanho inteiro suando; um "?" pipoca em cada cabeça; em "mundo" todos olham pra câmera
  {
    de: M.e3 - 0.06,
    cam: (a, de) => camEntre(a, de, M.pensa, [1.04, 900, 560], [1.07, 1030, 560], Easing.inOut(Easing.sin)),
    cena: (a) => cenaRebanho(a),
  },
  // D2 · "…pensa: e se eu já cometi?" — close nela, coração TUM disparado; balão de pensamento, palavras na fala;
  //      em "cometi" ela cava a lã e tira o PAPEL LACRADO (cera vermelha "?")
  {
    de: M.pensa - 0.06,
    cam: (a, de) => camEntre(a, de, tMao + 0.05, [1.0, 960, 540], [1.06, 920, 520], Easing.inOut(Easing.sin)),
    tremor: (a) => somaT(a > M.pensa ? [Math.sin(a * 70) * 1.6 * Math.max(0, Math.sin(a * Math.PI * 2 * 2.5)), 0] : [0, 0], tremor(a, [tSai], 6, 0.2)),
    cena: (a) => cenaPensa(a),
  },
  // D3 · corte seco pro papel: "EU JÁ COMETI?" tremendo na mão dela, brilho no lacre; câmera vai chegando
  {
    de: tMao + 0.05,
    cam: (a, de) => camEntre(a, de, T.H4, [1.32, 1060, 660], [1.46, 1120, 690], Easing.out(Easing.cubic)),
    cena: (a) => cenaPensa(a),
  },
  // E1 · "São três coisas." — 3 cartas caem em cascata (uma por palavra); ela, curvada com a pedra MEDO nas costas, segura o papel
  {
    de: M.sao - 0.08,
    cam: (a, de) => camEntre(a, de, M.e4, [1.0, 960, 540], [1.05, 900, 540], Easing.inOut(Easing.sin)),
    tremor: (a) => tremor(a, [0, 1, 2].map(pousa), 7, 0.22),
    cena: (a) => cenaCartas(a),
  },
  // E2 · "E a terceira…" — câmera mergulha na carta 3: treme, ganha cadeado dourado e brilho; as outras apagam
  {
    de: M.e4 - 0.06,
    cam: (a, de) => camEntre(a, de, M.tira - 0.08, [1.35, 980, 480], [1.7, 1080, 470], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.terceira - 0.03 + 0.36], 8, 0.25),
    cena: (a) => cenaCartas(a),
  },
  // E3 · "…tira esse peso de você." — ela empurra a pedra pra cima (esperança), a pedra cai de volta: TCHUM, poeira, tremor;
  //      em "você" olha pra câmera; a carta 3 brilha no alto (o loop só fecha no fim)
  {
    de: M.tira - 0.08,
    cam: (a, de) => camEntre(a, de, T.I1a, [1.0, 960, 560], [1.1, 960, 620], Easing.inOut(Easing.sin)),
    tremor: (a) => tremor(a, [tCai + 3 / 30], 20, 0.45),
    cena: (a) => cenaPedra(a),
  },
];

/** frases da faixa de apoio desta parte (a parte 1 começa no t=0) */
export const APOIO_1: Ap[] = [
  { t: 0, txt: "PERDOADO. PERDOADO. *PERDOADO*." },
  { t: NAO - 0.05, txt: "MENOS *ESSE*." },
  { t: M.nem1 - 0.05, txt: "NEM HOJE. *NEM NUNCA*." },
  { t: M.ta - 0.05, txt: "TÁ ESCRITO: *MATEUS 12:32*" },
  { t: M.e3 - 0.05, txt: "QUASE *TODO MUNDO* TEM ESSE MEDO", ate: M.pensa - 0.1 },
  { t: M.sao - 0.05, txt: "*3 COISAS* SOBRE ESSE PECADO" },
  { t: M.e4 - 0.05, txt: "A TERCEIRA *TIRA ESSE PESO*" },
];
/** a parte 1 não acende item do rastreador */
export const ACENDE1: number[] = [];
void M.fimNunca; void M.fimCometi; void M.todo; void M.escrito; void VERDE;
