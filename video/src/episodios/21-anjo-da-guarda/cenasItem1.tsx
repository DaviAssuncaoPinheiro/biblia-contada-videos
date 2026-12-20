// Ep. 21 — MÓDULO ITEM 1 ("Um: o anjo da vida inteira." — Jacó), de T.I1a − 0,12 até T.Q1 − 0,17 (o CTA pronto começa aí). TUDO DE DIA.
// Roteiro de cor 2: deserto ocre de dia → tenda clara (manhã no casamento, tarde na bênção) → lembranças em molduras de papel → rua de dia.
//   p1 "Um: o anjo da vida inteira."   Jacó jovem andando no deserto (cajado + trouxa); atrás dele o anjo em CONTORNO TRACEJADO dourado.
//                                       Letreiro O ANJO DA / VIDA INTEIRA em "anjo"; em "inteira" Jacó tropeça numa pedra e a mão tracejada o segura (ele nem vê).
//   p2 "Jacó fugiu do irmão,"           Esaú ruivo e peludo, furioso (vapor, veia); Jacó dispara com a trouxa; em "irmão" Esaú avança e bate
//                                       numa parede invisível: a palma do anjo tracejado (ondinha). Etiqueta ESAÚ.
//   p3 "foi enganado pelo sogro,"       tenda de casamento de manhã: Labão levanta o véu e é LIA; em "sogro" o queixo de Jacó CAI (gag),
//                                       ele cambaleia e as mãos tracejadas do anjo o seguram. Etiqueta LABÃO.
//   p4 "achou que tinha perdido o filho." Jacó (já grisalho) com a túnica colorida de José rasgada e suja (sem sangue); em "perdido" abraça e chora;
//                                       em "filho" a mão tracejada do anjo pousa no ombro dele.
//   p5 "Já velho, abençoando os netos,"  tenda clara de tarde: Jacó velho (barba branca, costas curvas) sentado na cama; em "abençoando" cruza as mãos
//                                       e em "netos" pousa nas cabeças dos dois meninos (Gn 48:14). Em "disse" olha pra cima.
//   p6 "o anjo que me livrou de todo mal" as 3 cenas voltam como lembranças em molduras de papel; em cada uma o anjo AGORA aparece dourado e nítido
//                                       ("anjo" / "livrou" / "mal"). CarimboRef GN 48:16 em "livrou".
//   p7 "abençoe esses meninos."          de volta à bênção: o anjo dourado atrás de Jacó, mãos erguidas, luz descendo nos meninos ("meninos").
//   p8 "Ele só entendeu olhando…"        Jacó velho no caminho do deserto olha por cima do ombro; a câmera sobe pelo caminho: DOIS pares de pegadas,
//                                       as douradas do anjo acendendo. Letreiro OLHANDO / PRA TRÁS.
//   p9 "…pra trás."                      a ovelha "você" na rua de dia olha pra trás: o carrinho parado na faixa e pegadinhas douradas ao lado das dela.
// ids SVG com prefixo "i1". Tudo ancorado na fala (w/T). Sem tremor neste item (nenhum golpe principal listado aqui).
import React from "react";
import { Easing } from "remotion";
import { T, TF, w, ir, pk, L, Etiqueta } from "./comum";
import type { Plano, Pt } from "./comum";
import { acao, amassa } from "../../estilo/dinamica";
import { Hud21 } from "./elenco21";
import { CarimboRef, Letreiro9 } from "../../curtos/09-portas/elenco_portas";
import { OvelhaFam } from "../20-maldicao-de-familia/elenco20";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { Ceu2, Sol2, Nuvem2, Morro2, Palmeira2, Pedra2, Tufos } from "../../estilo/v2/cenario2";
import {
  Jaco, ESAU, LABAO, LIA, MANASSES, EFRAIM, AnjoVida, Brilhinhos, RaivaEsau, Vapor, Trouxa, VeuNoiva, TunicaJose, CamaJaco, TendaDentro21,
  Deserto21, PegadasCaminho, caminhoPt, Moldura, mixC,
} from "./elenco_item1";
import { RuaDia, Carrinho, MarcaPneu, Celular21 } from "./elenco_gancho";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const fr = (v: number) => v - Math.floor(v);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const lin = (x: number) => x;
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpP = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada (~0,1 s a cada ~2,4 s) */
const pisca = (a: number, k = 0) => fr(a * 0.42 + k * 0.37) < 0.045;
/** respiração (escala vertical leve) */
const resp = (a: number, k = 0) => 1 + 0.012 * Math.sin(a * 2.6 + k);
const fq = (s: number) => Math.round(s * 30); // segundos → quadro (Etiqueta usa quadro)

// ------------------------------------------------------------------ marcas na fala
const M = {
  um: w("I1a", "Um:"), anjo1: w("I1a", "anjo"), vida: w("I1a", "vida"), inteira: w("I1a", "inteira."),
  jaco: w("I1b", "Jacó"), fugiu: w("I1b", "fugiu"), irmao: w("I1b", "irmão,"), foi: w("I1b", "foi"), enganado: w("I1b", "enganado"), sogro: w("I1b", "sogro,"),
  achou: w("I1b", "achou"), perdido: w("I1b", "perdido"), filho: w("I1b", "filho."),
  ja: w("I1c", "Já"), eleC: w("I1c", "ele"), velho: w("I1c", "velho,"), abencoando: w("I1c", "abençoando"), netos: w("I1c", "netos,"), disse: w("I1c", "disse:"),
  o: w("I1c", "o", 1), anjo2: w("I1c", "anjo"), livrou: w("I1c", "livrou"), todo: w("I1c", "todo"), mal: w("I1c", "mal"), abencoe: w("I1c", "abençoe"), meninos: w("I1c", "meninos."),
  ele: w("I1d", "Ele"), so: w("I1d", "só"), entendeu: w("I1d", "entendeu"), olhando: w("I1d", "olhando"), pra: w("I1d", "pra"), tras: w("I1d", "trás."),
};
const S1 = T.I1a - 0.12, S2 = T.I1b - 0.12, S3 = M.foi - 0.1, S4 = M.achou - 0.1, S5 = T.I1c - 0.12, S6 = M.o - 0.12, S7 = M.abencoe - 0.1;
const S8 = T.I1d - 0.12, S9 = M.pra - 0.1;
const FIM = T.Q1 - 0.17;

const hud = (a: number) => <Hud21 a={a} />;

/** opções de uma vinheta: ouro = anjo tracejado (0) → dourado (1); mem = é lembrança (fundo lavado); aV = tempo "vivo" (brilho/respiração) */
type OpV = { ouro?: number; mem?: boolean; aV?: number; pre?: string };

// ================================================================== p1 — JACÓ JOVEM ANDANDO NO DESERTO (anjo tracejado atrás)
const JA1 = { x: 615, y: 1288, s: 1.45 };
const AN1 = { x: 318, y: 1256, s: 1.55 };
const VEL1 = 150; // px/s do chão (parallax)
const TROP = M.inteira + 0.02; // tropeço na pedra
const cenaCaminhada = (a: number) => {
  const t = a - S1;
  const rola = t * VEL1;
  const ciclo = t * 2.1;
  const bob = -9 * Math.abs(Math.sin(Math.PI * ciclo));
  const balJ = 2.2 * Math.sin(Math.PI * ciclo);
  const tropeca = 13 * bump(a, TROP + 0.04, 0.1, 0.55); // inclina pra frente e volta
  const espanto = a >= TROP - 0.08 && a < TROP + 0.45;
  const procura = ir(a, TROP + 0.45, TROP + 0.7, 0, 1, io) * (1 - ir(a, TROP + 1.05, TROP + 1.3, 0, 1, io));
  const vira = lerp(0.42, -0.75, procura);
  // pedra que chega sob o pé no tropeço
  const pedraX = JA1.x + 36 + VEL1 * (TROP - a);
  // anjo: mão direita vai ao ombro de Jacó no tropeço
  const segura = ir(a, TROP - 0.12, TROP + 0.05, 0, 1, sai) * (1 - ir(a, TROP + 0.75, TROP + 1.05, 0, 1, io));
  const ombroJ: Pt = [(JA1.x - 50 * JA1.s - AN1.x) / AN1.s, (JA1.y - 214 * JA1.s - AN1.y) / AN1.s];
  const maoDA = lerpP([78, -150], ombroJ, segura);
  const brilha = bump(a, M.anjo1 + 0.05, 0.1, 0.8);
  const bobA = -7 * Math.abs(Math.sin(Math.PI * (ciclo - 0.25)));
  return (
    <g>
      <Deserto21 rola={rola} horiz={900} chao={1180} id="i1d1" />
      {/* pedra do tropeço */}
      {pedraX > -100 && pedraX < 1200 && <g filter="url(#t2)"><Pedra2 x={pedraX} y={JA1.y + 4} s={1.15} cor="#cdb48a" /></g>}
      {/* o anjo tracejado (só o público vê) */}
      <g transform={`translate(${AN1.x} ${f1(AN1.y + bobA)}) scale(${AN1.s} ${f1(AN1.s * resp(a, 1))})`}>
        <AnjoVida id="i1a1" a={a} ouro={0} expr="sorri" vira={0.35} maoE={[-70, -140]} maoD={maoDA} brilho={1} />
        {brilha > 0.01 && <Brilhinhos a={a} n={7} r={220} cy={-250} op={brilha} seed={4} />}
      </g>
      {/* Jacó jovem: trouxa nas costas, cajado */}
      <g transform={`translate(${JA1.x} ${f1(JA1.y + bob * (1 - segura * 0.6))}) rotate(${f1(balJ * (1 - segura) + tropeca)}) scale(${JA1.s} ${f1(JA1.s * resp(a))})`}>
        <g transform="translate(-58 -150) rotate(-14)" filter="url(#t2)"><Trouxa /></g>
        <g filter="url(#t2)">
          <Jaco id="i1j1" idade={0} expr={espanto ? "espanto" : procura > 0.3 ? "calmo" : "sorri"} vira={vira} incl={procura * -6}
            maoE={espanto ? [-96, -190] : [-62, -128 + 10 * Math.sin(Math.PI * ciclo)]} maoD={[76, -150]} cajado piscar={!espanto && pisca(a, 1)} />
        </g>
      </g>
      {/* mão do anjo por cima do ombro de Jacó (redesenho só da mão) */}
      {segura > 0.05 && (
        <g transform={`translate(${AN1.x} ${f1(AN1.y + bobA)}) scale(${AN1.s} ${f1(AN1.s * resp(a, 1))})`}>
          <g clipPath="url(#i1a1mc)">
            <clipPath id="i1a1mc"><circle cx={maoDA[0] + 6} cy={maoDA[1]} r={30} /></clipPath>
            <AnjoVida id="i1a1m" a={a} ouro={0} expr="sorri" vira={0.35} maoE={[-70, -140]} maoD={maoDA} />
          </g>
        </g>
      )}
      {/* "?" de Jacó procurando quem o segurou */}
      {procura > 0.05 && (
        <g transform={`translate(${JA1.x - 20} ${JA1.y - 600}) scale(${f1(pk(a, TROP + 0.5, 0.3) * (1 - ir(a, TROP + 1.0, TROP + 1.2, 0, 1)))})`}>
          <text x={0} y={0} textAnchor="middle" fontFamily="Londrina Solid, sans-serif" fontSize={110} fill="#fffaf0" stroke={L} strokeWidth={8} paintOrder="stroke">?</text>
        </g>
      )}
    </g>
  );
};
const camP1: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.12, 1.2, lin), ir(a, de, ate, 500, 540, lin), ir(a, de, ate, 1010, 1020, lin)];
const hudP1 = (a: number) => (
  <g>
    <Hud21 a={a} />
    <Letreiro9 a={a} de={M.anjo1 - 0.06} linhas={["O ANJO DA", "VIDA INTEIRA"]} destaque="VIDA INTEIRA" x={500} y={575} tam={92} id="i1L1" />
  </g>
);

// ================================================================== VINHETA 1 — ESAÚ (p2 e lembrança 1)
const ES = { x: 205, y: 1205, s: 1.38 };
const AN2 = { x: 500, y: 1245, s: 1.48 };
const JA2 = { x: 722, y: 1288, s: 1.28 };
const BATE2 = M.irmao + 0.02; // Esaú bate na parede invisível
const vinhetaEsau = (a: number, op: OpV = {}) => {
  const { ouro = 0, mem = false, aV = a, pre = "i1v1" } = op;
  // Esaú: pisa forte em "Jacó", avança e bate na palma invisível em "irmão"
  const avanca = a < BATE2 - 0.28 ? 0 : a < BATE2 ? Easing.in(Easing.quad)(c01((a - (BATE2 - 0.28)) / 0.28)) : 1 - 0.55 * sai(c01((a - BATE2) / 0.45));
  const exX = ES.x + 52 * avanca;
  const [sqx, sqy] = amassa(a, [M.jaco + 0.02], 0.12, 0.3);
  const bonk = bump(a, BATE2, 0.02, 0.35);
  const punho = acao(a, M.jaco, 0, 1, { prep: 0.15, dur: 0.12, recuo: 0.2, sobra: 0.15, assenta: 0.35 });
  const sacode = 7 * Math.sin(a * 30) * c01(punho);
  const tonto = a > BATE2 + 0.05 && a < BATE2 + 0.9;
  // Jacó: olha pra trás assustado; em "fugiu" agacha e dispara
  const corre = ir(a, M.fugiu - 0.02, M.fugiu + 0.2, 0, 1, sai);
  const agacha = bump(a, M.fugiu - 0.04, 0.12, 0.12);
  const cic = (a - M.fugiu) * 3.4;
  const bobJ = corre > 0 ? -16 * Math.abs(Math.sin(Math.PI * cic)) * corre : 0;
  const jx = JA2.x + 18 * corre;
  const inclJ = 11 * corre;
  const braco = Math.sin(Math.PI * cic) * corre;
  // poeira atrás dos pés
  const poeira = corre > 0.2 ? [0, 1, 2].map((j) => {
    const t = fr((a - M.fugiu) * 2.2 + j / 3);
    return <circle key={j} cx={f1(jx - 60 - 120 * t)} cy={f1(JA2.y - 10 - 40 * t)} r={f1(10 + 26 * t)} fill="#f3dfb6" stroke={L} strokeWidth={3} opacity={f1(0.9 * (1 - t))} />;
  }) : null;
  // anjo: palma erguida pra Esaú; a outra mão empurra Jacó pra frente
  const onda = c01((a - BATE2) / 0.5);
  return (
    <g>
      <g filter={mem ? "url(#i1mem)" : undefined}><Deserto21 rola={(a - S2) * 30} horiz={880} chao={1170} id={`${pre}d`} tenda={980} /></g>
      {/* Esaú (ao fundo, à ESQUERDA = perigo) */}
      <g transform={`translate(${f1(exX)} ${ES.y}) scale(${f1(ES.s * sqx * (1 - 0.1 * bonk))} ${f1(ES.s * sqy * (1 + 0.06 * bonk) * resp(a, 2))}) rotate(${f1(tonto ? -4 * Math.sin((a - BATE2) * 9) : 4 * avanca)})`}>
        <g filter="url(#t2)">
          <Pessoa2 id={`${pre}es`} {...ESAU} expr={tonto ? "espanto" : "clama"} vira={0.35} incl={tonto ? 6 : 4 * Math.sin(a * 9)}
            maoE={tonto ? [-40, -282] : [-92, -170]} maoD={[lerp(70, 96, c01(punho)) + sacode, lerp(-140, -300, c01(punho))]} />
          {!tonto && <RaivaEsau vira={0.35} incl={4 * Math.sin(a * 9)} grita={0.6 + 0.4 * Math.sin(a * 14)} />}
          {/* pelos nos braços (peludo) */}
          <g stroke={L} strokeWidth={2.6} strokeLinecap="round" opacity={0.6}>
            {[[-62, -196], [-70, -180], [66, -210], [74, -196]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l${i % 2 ? 7 : -7} -6`} />)}
          </g>
        </g>
        {!tonto && <g transform="translate(-58 -300)"><Vapor a={aV} lado={-1} seed={1} /></g>}
        {!tonto && <g transform="translate(58 -300)"><Vapor a={aV + 0.3} lado={1} seed={2} /></g>}
        {tonto && <g transform="translate(0 -400)"><Brilhinhos a={aV * 2} n={4} r={70} op={1 - c01((a - BATE2 - 0.5) / 0.4)} seed={7} cor="#fff6c8" /></g>}
      </g>
      {/* ondinha da parede invisível (palma do anjo) */}
      {onda > 0 && onda < 1 && (
        <g transform={`translate(${AN2.x - 118 * AN2.s} ${AN2.y - 232 * AN2.s})`} opacity={1 - onda}>
          {[0, 1, 2].map((j) => <path key={j} d={`M${f1(-14 - 40 * onda - j * 22)} ${f1(-70 - 30 * onda)} Q${f1(-40 - 60 * onda - j * 22)} 0 ${f1(-14 - 40 * onda - j * 22)} ${f1(70 + 30 * onda)}`} fill="none" stroke="#fff3c4" strokeWidth={7} strokeLinecap="round" />)}
        </g>
      )}
      {/* o anjo entre os dois */}
      <g transform={`translate(${AN2.x} ${AN2.y}) scale(${AN2.s} ${f1(AN2.s * resp(aV, 3))})`}>
        <AnjoVida id={`${pre}an`} a={aV} ouro={ouro} expr="firme" vira={-0.35} incl={-3} maoE={[-118, -232 + 4 * bonk]} maoD={[132, -170]} />
      </g>
      {poeira}
      {/* Jacó fugindo (com a trouxa) */}
      <g transform={`translate(${f1(jx)} ${f1(JA2.y + bobJ + 18 * agacha)}) rotate(${f1(inclJ)}) scale(${f1(JA2.s * (1 + 0.06 * agacha))} ${f1(JA2.s * (1 - 0.1 * agacha))})`}>
        <g transform={`translate(-54 -156) rotate(${f1(-18 + 8 * braco)})`} filter="url(#t2)"><Trouxa /></g>
        <g filter="url(#t2)">
          <Jaco id={`${pre}j`} idade={0} expr="espanto" vira={-0.8} incl={-5} arregala={0.6}
            maoE={corre > 0 ? [-80 - 30 * braco, -170 + 40 * braco] : [-90, -196]} maoD={corre > 0 ? [80 + 30 * braco, -170 - 40 * braco] : [60, -150]} />
        </g>
        {corre > 0.3 && (
          <g stroke={L} strokeWidth={5} strokeLinecap="round" opacity={0.55}>
            {[-260, -200, -140].map((y, i) => <path key={i} d={`M${-110 - i * 10} ${y} l-70 0`} />)}
          </g>
        )}
      </g>
      {/* mão do anjo nas costas de Jacó (por cima) */}
      <g transform={`translate(${AN2.x} ${AN2.y}) scale(${AN2.s} ${f1(AN2.s * resp(aV, 3))})`}>
        <clipPath id={`${pre}mc`}><circle cx={140} cy={-170} r={26} /></clipPath>
        <g clipPath={`url(#${pre}mc)`}><AnjoVida id={`${pre}am`} a={aV} ouro={ouro} expr="firme" vira={-0.35} incl={-3} maoE={[-118, -232]} maoD={[132, -170]} /></g>
      </g>
    </g>
  );
};
const camP2: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.08, 1.14, lin), ir(a, de, ate, 505, 525, io), ir(a, de, ate, 990, 980, lin)];

// ================================================================== VINHETA 2 — LABÃO E O VÉU (p3 e lembrança 2)
const LB = { x: 185, y: 1292, s: 1.4 };
const LI = { x: 430, y: 1296, s: 1.32 };
const JA3 = { x: 672, y: 1302, s: 1.4 };
const AN3 = { x: 700, y: 1268, s: 1.54 };
const VEU = M.enganado - 0.02;
const QUEIXO = M.sogro - 0.06;
const vinhetaLabao = (a: number, op: OpV = {}) => {
  const { ouro = 0, mem = false, aV = a, pre = "i1v2" } = op;
  const veu = c01(acao(a, VEU, 0, 1, { prep: 0.16, dur: 0.24, recuo: 0.08, sobra: 0.05, assenta: 0.3 }));
  // o véu sai do rosto de Lia e sobe na mão de Labão ("ta-dá!")
  const veuNoRosto: Pt = [LI.x, LI.y - 292 * LI.s];
  const veuNoAlto: Pt = [LB.x + 150, LB.y - 470 * LB.s];
  const veuC: Pt = [lerp(veuNoRosto[0], veuNoAlto[0], veu), lerp(veuNoRosto[1], veuNoAlto[1], veu) - 60 * Math.sin(Math.PI * veu)];
  const veuRot = -28 * veu + 6 * Math.sin(a * 7) * veu;
  const veuS = LI.s * lerp(1, 0.82, veu);
  // mão de Labão segura a ponta esquerda do véu
  const rr = (veuRot * Math.PI) / 180, pl: Pt = [-76, 66];
  const ponta: Pt = [veuC[0] + veuS * (pl[0] * Math.cos(rr) - pl[1] * Math.sin(rr)), veuC[1] + veuS * (pl[0] * Math.sin(rr) + pl[1] * Math.cos(rr))];
  const maoLab: Pt = [(ponta[0] - LB.x) / LB.s, (ponta[1] - LB.y) / LB.s];
  const revela = a >= VEU + 0.12;
  const acena = revela ? Math.sin((a - VEU) * 9) : 0;
  // Jacó: sorriso → espanto → QUEIXO CAI e cambaleia pra trás
  const espanta = a >= QUEIXO - 0.2;
  const qk = Math.max(0, acao(a, QUEIXO, 0, 1, { prep: 0.08, dur: 0.12, recuo: 0, sobra: 0.25, assenta: 0.4 }));
  const arreg = ir(a, QUEIXO - 0.2, QUEIXO, 0, 1, sai);
  const cambaleia = acao(a, QUEIXO + 0.08, 0, 9, { prep: 0.06, dur: 0.18, recuo: 0, sobra: 0.3, assenta: 0.6 });
  const segura = ir(a, QUEIXO, QUEIXO + 0.22, 0, 1, sai);
  const ombroE: Pt = [(JA3.x - 52 * JA3.s - AN3.x) / AN3.s, (JA3.y - 214 * JA3.s - AN3.y) / AN3.s];
  const ombroD: Pt = [(JA3.x + 52 * JA3.s - AN3.x) / AN3.s, (JA3.y - 214 * JA3.s - AN3.y) / AN3.s];
  const maoEA = lerpP([-70, -140], [ombroE[0] - 4, ombroE[1] + 4], segura), maoDA = lerpP([70, -140], [ombroD[0] + 4, ombroD[1] + 4], segura);
  const encolhe = ir(a, QUEIXO + 0.25, QUEIXO + 0.5, 0, 1, sai);
  const anjoP = (id: string) => <AnjoVida id={id} a={aV} ouro={ouro} expr="sorri" vira={-0.2} maoE={maoEA} maoD={maoDA} />;
  return (
    <g>
      <g filter={mem ? "url(#i1mem)" : undefined}><TendaDentro21 tarde={0.1} chao={1300} festa={1} id={`${pre}t`} /></g>
      {/* Labão (esquerda): levanta o véu, sorriso maroto, encolhe os ombros */}
      <g transform={`translate(${LB.x} ${LB.y}) scale(${LB.s} ${f1(LB.s * resp(aV, 4))})`} filter="url(#t2)">
        <Pessoa2 id={`${pre}lb`} {...LABAO} expr={revela ? "sorri" : "fala"} vira={0.4} incl={revela ? -6 * encolhe : 0}
          maoD={maoLab} maoE={revela ? lerpP([-66, -128], [-110, -205], encolhe) : [-66, -128]} piscar={!revela && pisca(aV, 2)} />
      </g>
      {/* Lia (centro) com o véu */}
      <g transform={`translate(${LI.x} ${LI.y}) scale(${LI.s} ${f1(LI.s * resp(aV, 5))})`} filter="url(#t2)">
        <Pessoa2 id={`${pre}li`} {...LIA} expr="sorri" vira={0.15} incl={revela ? -5 : 0} maoE={revela ? [-96 + 8 * acena, -236 + 6 * acena] : [-30, -168]} maoD={[30, -168]} />
        {revela && <g transform="translate(-150 -380)" opacity={1 - ir(a, VEU + 1.2, VEU + 1.5, 0, 1)}>
          {[0, 1].map((j) => <path key={j} transform={`translate(${j * 40} ${j * -26}) scale(${f1(0.8 + 0.3 * pk(a, VEU + 0.15 + j * 0.12, 0.3))})`} d="M0 6 C-14 -8 -4 -22 0 -12 C4 -22 14 -8 0 6 Z" fill="#e8605a" stroke={L} strokeWidth={2.4} />)}
        </g>}
      </g>
      {/* o véu (na cena) */}
      <g transform={`translate(${f1(veuC[0])} ${f1(veuC[1])}) rotate(${f1(veuRot)}) scale(${f1(veuS)})`} filter="url(#t2)"><VeuNoiva k={0} solto /></g>
      {/* o anjo atrás de Jacó */}
      <g transform={`translate(${AN3.x} ${AN3.y}) scale(${AN3.s} ${f1(AN3.s * resp(aV, 6))})`}>{anjoP(`${pre}an`)}</g>
      {/* Jacó (direita) */}
      <g transform={`translate(${JA3.x} ${JA3.y}) rotate(${f1(cambaleia)}) scale(${JA3.s} ${f1(JA3.s * resp(aV, 7))})`} filter="url(#t2)">
        <Jaco id={`${pre}j`} idade={0} expr={espanta ? "espanto" : "sorri"} vira={-0.35} incl={espanta ? 4 : -4} queixo={qk} arregala={arreg}
          maoE={espanta ? [-80, -112] : [-12, -176]} maoD={espanta ? [80, -112] : [12, -176]} piscar={!espanta && pisca(aV, 3)} rubor={espanta ? 0 : 0.6} />
      </g>
      {/* mãos do anjo nos ombros de Jacó (por cima) */}
      {segura > 0.05 && (
        <g transform={`translate(${AN3.x} ${AN3.y}) scale(${AN3.s} ${f1(AN3.s * resp(aV, 6))})`}>
          <clipPath id={`${pre}mc`}><circle cx={maoEA[0] - 6} cy={maoEA[1]} r={28} /><circle cx={maoDA[0] + 8} cy={maoDA[1]} r={28} /></clipPath>
          <g clipPath={`url(#${pre}mc)`}>{anjoP(`${pre}am`)}</g>
        </g>
      )}
      {/* "?!" em cima de Jacó */}
      {qk > 0.05 && (
        <g transform={`translate(${JA3.x + 70} ${JA3.y - 610}) rotate(10) scale(${f1(pk(a, QUEIXO + 0.05, 0.3))})`}>
          <text x={0} y={0} textAnchor="middle" fontFamily="Londrina Solid, sans-serif" fontSize={104} fill="#d23c2c" stroke="#fffaf0" strokeWidth={9} paintOrder="stroke">?!</text>
        </g>
      )}
    </g>
  );
};
const camP3: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, QUEIXO - 0.25, QUEIXO + 0.35, 0, 1, io);
  return [lerp(ir(a, de, QUEIXO, 1.08, 1.12, lin), 1.2, k), lerp(480, 560, k), lerp(985, 955, k)];
};

// ================================================================== VINHETA 3 — A TÚNICA DE JOSÉ (p4 e lembrança 3)
const JA4 = { x: 610, y: 1302, s: 1.62 };
const AN4 = { x: 330, y: 1262, s: 1.62 };
const ABRACA = M.perdido - 0.08;
const POUSA = M.filho - 0.15;
const vinhetaTunica = (a: number, op: OpV = {}) => {
  const { ouro = 0, mem = false, aV = a, pre = "i1v3" } = op;
  const ab = ir(a, ABRACA, ABRACA + 0.35, 0, 1, io);
  const soluco = ab > 0.5 ? 3 * Math.sin(aV * 13) * c01((a - ABRACA) / 0.4) : 0;
  const lag = ir(a, S4 + 0.1, S4 + 0.6, 0.2, 0.45, lin) + ir(a, ABRACA, ABRACA + 0.9, 0, 0.55, lin);
  const maoE = lerpP([-92, -196], [-30, -186], ab), maoD = lerpP([92, -196], [30, -186], ab);
  const pousa = ir(a, POUSA, POUSA + 0.35, 0, 1, sai);
  const ombro: Pt = [(JA4.x - 46 * JA4.s - AN4.x) / AN4.s, (JA4.y - 222 * JA4.s - AN4.y) / AN4.s];
  const maoDA = lerpP([70, -132], [ombro[0] + 6, ombro[1] + 2], pousa);
  const anjoP = (id: string) => <AnjoVida id={id} a={aV} ouro={ouro} expr="calmo" vira={0.3} incl={8 * pousa} maoE={[-66, -132]} maoD={maoDA} />;
  return (
    <g>
      <g filter={mem ? "url(#i1mem)" : undefined}><Deserto21 rola={0} horiz={930} chao={1190} id={`${pre}d`} tenda={860} palmeiras={false} nuvens={false} /></g>
      <g transform={`translate(${AN4.x} ${AN4.y}) scale(${AN4.s} ${f1(AN4.s * resp(aV, 8))})`}>{anjoP(`${pre}an`)}</g>
      {/* Jacó (já grisalho) com a túnica colorida de José */}
      <g transform={`translate(${JA4.x} ${f1(JA4.y)}) rotate(${f1(soluco * 0.4)}) scale(${JA4.s} ${f1(JA4.s * resp(aV, 9) * (1 - 0.01 * Math.abs(soluco)))})`}>
        <g filter="url(#t2)">
          <Jaco id={`${pre}j`} idade={1} expr={ab > 0.4 ? "chora" : "triste"} incl={lerp(7, -9, ab)} vira={lerp(0, -0.15, ab)} lagrima={c01(lag)} maoE={maoE} maoD={maoD} />
        </g>
        <g transform={`translate(0 ${f1(lerp(-90, -128, ab))}) rotate(${f1(lerp(-3, 8, ab))}) scale(${f1(lerp(0.86, 0.66, ab))})`} filter="url(#t2)">
          <TunicaJose larg={1} amassa={ab} />
        </g>
        {/* mãos por cima da túnica (redesenho) */}
        <clipPath id={`${pre}tm`}><circle cx={maoE[0] + 9} cy={maoE[1]} r={22} /><circle cx={maoD[0] - 9} cy={maoD[1]} r={22} /></clipPath>
        <g clipPath={`url(#${pre}tm)`}><Jaco id={`${pre}jm`} idade={1} expr={ab > 0.4 ? "chora" : "triste"} incl={lerp(7, -9, ab)} vira={lerp(0, -0.15, ab)} maoE={maoE} maoD={maoD} /></g>
        {/* gotas de choro caindo */}
        {ab > 0.3 && [0, 1].map((j) => {
          const t = fr(aV * 1.3 + j * 0.5);
          return <path key={j} transform={`translate(${j ? 26 : -26} ${f1(-262 + 90 * t)})`} d="M0 -8 q7 11 0 16 q-7 -5 0 -16 z" fill="#bfdcea" stroke={L} strokeWidth={2.2} opacity={f1(1 - t)} />;
        })}
      </g>
      {/* mão do anjo pousando no ombro (por cima) */}
      {pousa > 0.05 && (
        <g transform={`translate(${AN4.x} ${AN4.y}) scale(${AN4.s} ${f1(AN4.s * resp(aV, 8))})`}>
          <clipPath id={`${pre}mc`}><circle cx={maoDA[0] + 8} cy={maoDA[1]} r={28} /></clipPath>
          <g clipPath={`url(#${pre}mc)`}>{anjoP(`${pre}am`)}</g>
        </g>
      )}
    </g>
  );
};
const camP4: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.12, 1.3, lin), ir(a, de, ate, 540, 570, lin), ir(a, de, ate, 1000, 905, io)];

// ================================================================== p5 / p7 — A BÊNÇÃO DOS NETOS (tenda clara de tarde)
const JA5 = { x: 540, y: 1318, s: 1.5 };
const MEN = { man: { x: 392, y: 1338 }, efr: { x: 688, y: 1338 }, s: 0.8 };
const CABECA_MEN = MEN.man.y - 362 * MEN.s; // topo da cabeça dos meninos
/** mãos cruzadas (Gn 48:14): a direita de Jacó (maoE, lado esquerdo da tela) vai pra cabeça de Efraim (direita da tela), e vice-versa */
const MAO_CRUZ_E: Pt = [(MEN.efr.x - JA5.x) / JA5.s - 6, (CABECA_MEN + 4 - JA5.y) / JA5.s], MAO_CRUZ_D: Pt = [(MEN.man.x - JA5.x) / JA5.s + 6, (CABECA_MEN + 4 - JA5.y) / JA5.s];
const MAO_COLO_E: Pt = [-54, -158], MAO_COLO_D: Pt = [54, -158];
const CRUZA = M.abencoando - 0.05, POUSA5 = M.netos - 0.04;
type OpB = { anjo?: number; luz?: number; aV?: number; olhaCima?: number };
const cenaBencao = (a: number, op: OpB = {}) => {
  const { anjo = 0, luz = 0, aV = a, olhaCima } = op;
  // mãos: do colo sobem (arco) e cruzam até as cabeças
  const k = c01(ir(a, CRUZA, POUSA5, 0, 1, io));
  const arc = -46 * Math.sin(Math.PI * k);
  const mE: Pt = [lerp(MAO_COLO_E[0], MAO_CRUZ_E[0], k), lerp(MAO_COLO_E[1], MAO_CRUZ_E[1], k) + arc];
  const mD: Pt = [lerp(MAO_COLO_D[0], MAO_CRUZ_D[0], k), lerp(MAO_COLO_D[1], MAO_CRUZ_D[1], k) + arc];
  const pousou = a >= POUSA5;
  const toque = bump(a, POUSA5, 0.03, 0.4);
  const olha = olhaCima ?? ir(a, M.disse - 0.15, M.disse + 0.25, 0, 1, io);
  const fala = (a > M.eleC - 0.05 && a < M.disse + 0.55) || (a > M.o - 0.05 && a < TF.I1c);
  const sorri = a > M.velho - 0.1 && !fala;
  const expr = olha > 0.5 ? (fala ? "fala" : "calmo") : sorri ? "sorri" : "calmo";
  const brilhoMenino = ir(a, M.meninos - 0.05, M.meninos + 0.35, 0, 1, sai) * luz;
  const menino = (id: string, pre: typeof MANASSES, x: number, y: number, l: number) => (
    <g transform={`translate(${x} ${f1(y + 6 * toque)}) scale(${MEN.s} ${f1(MEN.s * resp(aV, l + 3) * (1 - 0.04 * toque))})`} filter="url(#t2)">
      <Pessoa2 id={id} {...pre} expr={brilhoMenino > 0.4 ? "sorri" : pousou ? "olhos-fechados" : "calmo"} vira={-l * 0.3} incl={pousou ? l * -4 : l * 3}
        maoE={pousou ? [-12, -196] : [-62, -128]} maoD={pousou ? [12, -196] : [62, -128]} piscar={!pousou && pisca(aV, l + 5)} />
    </g>
  );
  const jacoProps = { idade: 2 as const, curva: 1, expr: expr as "calmo", incl: lerp(6, -9, olha), vira: lerp(0, 0.15, olha), maoE: mE, maoD: mD, piscar: olha < 0.5 && pisca(aV, 4), lagrima: 0.25 * olha, boca: 0.5 + 0.5 * Math.sin(a * 17) };
  return (
    <g>
      <TendaDentro21 tarde={1} chao={1300} id="i1t5" />
      {/* o anjo dourado atrás de Jacó (p7) */}
      {anjo > 0.01 && (
        <g transform={`translate(540 ${f1(1150 - 20 * (1 - anjo))}) scale(1.68 ${f1(1.68 * resp(aV, 11))})`}>
          <AnjoVida id="i1b5an" a={aV} ouro={c01((anjo - 0.25) / 0.75)} vis={c01(anjo * 3)} expr="sorri" maoE={[-150, -330]} maoD={[150, -330]} incl={0} brilho={1.1} />
        </g>
      )}
      <g transform="translate(540 1262) scale(1.08 1.12)" filter="url(#t2)"><CamaJaco parte="fundo" w={600} /></g>
      <g transform={`translate(${JA5.x} ${JA5.y}) scale(${JA5.s} ${f1(JA5.s * resp(aV, 10))})`} filter="url(#t2)"><Jaco id="i1b5j" {...jacoProps} /></g>
      <g transform="translate(540 1262) scale(1.08 1.0)" filter="url(#t2)"><CamaJaco parte="frente" w={600} /></g>
      {/* luz descendo das mãos do anjo nos meninos (p7) */}
      {luz > 0.01 && (
        <g opacity={luz}>
          {[MEN.man, MEN.efr].map((m, i) => (
            <path key={i} d={`M${540 + (i ? 1 : -1) * 232} 640 L${m.x - 80} ${CABECA_MEN + 30} L${m.x + 80} ${CABECA_MEN + 30} Z`} fill="#ffe9a8" opacity={0.42 + 0.08 * Math.sin(aV * 3 + i)} filter="url(#bri2)" />
          ))}
          {[MEN.man, MEN.efr].map((m, i) => <ellipse key={`g${i}`} cx={m.x} cy={CABECA_MEN + 60} rx={120 + 40 * brilhoMenino} ry={90 + 30 * brilhoMenino} fill="#ffe08a" opacity={0.25 + 0.4 * brilhoMenino} filter="url(#bri2)" />)}
        </g>
      )}
      {menino("i1b5m1", MANASSES, MEN.man.x, MEN.man.y, 1)}
      {menino("i1b5m2", EFRAIM, MEN.efr.x, MEN.efr.y, -1)}
      {/* as mãos de Jacó por cima das cabeças (redesenho só das mãos) */}
      {k > 0.6 && (
        <g transform={`translate(${JA5.x} ${JA5.y}) scale(${JA5.s} ${f1(JA5.s * resp(aV, 10))})`} filter="url(#t2)">
          <clipPath id="i1b5mc"><circle cx={mE[0] + 4} cy={mE[1] + 4} r={34} /><circle cx={mD[0] - 4} cy={mD[1] + 4} r={34} /></clipPath>
          <g clipPath="url(#i1b5mc)"><Jaco id="i1b5jm" {...jacoProps} /></g>
        </g>
      )}
      {/* brilhinhos quando as mãos pousam */}
      {pousou && [MEN.man, MEN.efr].map((m, i) => (
        <g key={i} transform={`translate(${m.x} ${CABECA_MEN})`}><Brilhinhos a={aV} n={4} r={70} op={ir(a, POUSA5, POUSA5 + 0.2, 0, 1) * (0.5 + 0.5 * luz)} seed={i + 2} /></g>
      ))}
    </g>
  );
};
const camP5: Plano["cam"] = (a, de, ate) => {
  const kx = ir(a, POUSA5 - 0.2, POUSA5 + 0.4, 0, 1, io);
  const ku = ir(a, M.disse - 0.2, M.disse + 0.5, 0, 1, io);
  const z = ir(a, de, POUSA5, 1.14, 1.2, lin) + 0.1 * kx - 0.04 * ku + ir(a, M.disse + 0.5, ate, 0, 0.03, lin);
  return [z, 540, lerp(lerp(1040, 1070, kx), 985, ku)];
};

// ================================================================== p6 — AS LEMBRANÇAS EM MOLDURAS DE PAPEL (o anjo agora DOURADO)
const FW = 480, FH = 400, FSC = FW / 1080;
type Lembranca = { vin: (a: number, op: OpV) => React.ReactNode; aFix: number; y0: number; x: number; y: number; rot: number; cai: number; ouro: number; pre: string };
const LEMB: Lembranca[] = [
  { vin: vinhetaEsau, aFix: M.irmao + 0.12, y0: 520, x: 300, y: 690, rot: -5, cai: S6 + 0.04, ouro: M.anjo2 - 0.02, pre: "i1m1" },
  { vin: vinhetaLabao, aFix: QUEIXO + 0.7, y0: 560, x: 590, y: 905, rot: 4, cai: M.anjo2 + 0.28, ouro: M.livrou - 0.04, pre: "i1m2" },
  { vin: vinhetaTunica, aFix: M.filho + 0.5, y0: 540, x: 330, y: 1090, rot: -3, cai: M.livrou + 0.38, ouro: M.mal - 0.06, pre: "i1m3" },
];
const cenaLembrancas = (a: number) => {
  return (
    <g>
      <defs>
        <filter id="i1mem" x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values="0.35" />
          <feComponentTransfer><feFuncR type="linear" slope="0.8" intercept="0.2" /><feFuncG type="linear" slope="0.78" intercept="0.18" /><feFuncB type="linear" slope="0.7" intercept="0.12" /></feComponentTransfer>
        </filter>
      </defs>
      {/* fundo: a tenda da bênção, lavada em papel (Jacó olhando pra cima) */}
      {cenaBencao(M.disse + 0.6, { aV: a, olhaCima: 1 })}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#f8ecd2" opacity={0.72} />
      <ellipse cx={460} cy={880} rx={520} ry={560} fill={mixC("#ffe9a8", "#fff6d6", 0.4)} opacity={0.55 * ir(a, S6, S6 + 0.6, 0, 1)} filter="url(#nev2)" />
      {LEMB.map((m, i) => {
        if (a < m.cai - 0.02) return null;
        const kc = c01((a - m.cai) / 0.32);
        const queda = Easing.out(Easing.back(1.6))(kc);
        const ouro = ir(a, m.ouro, m.ouro + 0.28, 0, 1, sai);
        const flash = bump(a, m.ouro + 0.12, 0.1, 0.5);
        return (
          <g key={i} transform={`translate(${f1(m.x)} ${f1(lerp(m.y - 260, m.y, queda))}) rotate(${f1(m.rot + (1 - queda) * (i % 2 ? -14 : 14))}) scale(${f1(lerp(1.25, 1, queda))})`} opacity={c01(kc * 3)}>
            <Moldura id={`${m.pre}f`} w={FW} h={FH} brilho={flash}>
              <g transform={`scale(${f1(FSC)}) translate(0 ${-m.y0})`}>{m.vin(m.aFix, { ouro, mem: true, aV: a, pre: m.pre })}</g>
            </Moldura>
          </g>
        );
      })}
    </g>
  );
};
const camP6: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.05, lin), 540, ir(a, de, ate, 960, 950, lin)];
const hudP6 = (a: number) => (
  <g>
    <Hud21 a={a} />
    <CarimboRef a={a} de={M.livrou} txt="GN 48:16" x={690} y={1238} rot={-7} s={1.0} id="i1c6" />
  </g>
);

// ================================================================== p7 — "abençoe esses meninos" (o anjo dourado atrás, luz nos meninos)
const cenaBencaoAnjo = (a: number) => cenaBencao(a, {
  anjo: ir(a, S7, M.abencoe + 0.35, 0, 1, sai),
  luz: ir(a, M.abencoe + 0.2, M.abencoe + 0.7, 0, 1, sai),
  olhaCima: 1 - ir(a, M.meninos - 0.3, M.meninos + 0.1, 0, 1, io) * 0.9,
});
const camP7: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.17, 1.06, io), 540, ir(a, de, ate, 1010, 960, io)];

// ================================================================== p8 — OLHANDO PRA TRÁS: o caminho com DOIS pares de pegadas
const JA8 = { x: 735, y: 1336, s: 1.48 };
const VIRA8 = M.so - 0.08;
const cenaOlhaTras = (a: number) => {
  const vira = ir(a, VIRA8, VIRA8 + 0.3, 0.1, -0.95, sai);
  const ouro = ir(a, M.entendeu + 0.05, M.olhando + 0.45, 0, 1, lin);
  const [px, py] = caminhoPt(0.03);
  return (
    <g>
      <Ceu2 tipo="dia" id="i1c8" />
      <Sol2 x={820} y={520} r={58} halo={0.9} />
      <Nuvem2 x={250} y={600} s={0.8} />
      <Morro2 d="M-300 700 C-100 676 100 690 300 672 C520 652 760 690 1000 670 C1200 655 1300 676 1400 680 L1400 2400 L-300 2400 Z" cor="#f2dcb4" longe />
      <g opacity={0.75}><Palmeira2 x={120} y={692} s={0.32} /><Palmeira2 x={930} y={688} s={0.28} espelha /></g>
      <Morro2 d="M-300 740 C0 726 300 744 600 732 C900 720 1200 740 1400 736 L1400 2400 L-300 2400 Z" cor="#efd3a0" />
      <Tufos pts={[[90, 980, 1.2], [960, 900, 1], [140, 1240, 1.4], [980, 1180, 1.3]]} cor={L} op={0.55} />
      <Pedra2 x={160} y={1100} s={1.1} cor="#d9bf92" /><Pedra2 x={930} y={1020} s={0.8} cor="#d9bf92" />
      <PegadasCaminho a={a} ouro={ouro} />
      {/* brilho no começo das pegadas do anjo (ao lado de Jacó) */}
      <ellipse cx={px} cy={py - 20} rx={140} ry={50} fill="#ffe08a" opacity={0.35 * ouro} filter="url(#bri2)" />
      {/* Jacó velho de pé (costas curvas, cajado), olhando por cima do ombro pro caminho */}
      <g transform={`translate(${JA8.x} ${JA8.y}) rotate(3) scale(${JA8.s} ${f1(JA8.s * resp(a, 12))})`} filter="url(#t2)">
        <Jaco id="i1j8" idade={2} curva={1} expr={a > M.olhando ? "sorri" : a > VIRA8 ? "espanto" : "calmo"} vira={vira} incl={ir(a, VIRA8, VIRA8 + 0.3, 4, -14, sai)}
          maoE={[-60, -128]} maoD={[74, -160]} cajado piscar={pisca(a, 6)} lagrima={0.3 * ir(a, M.olhando, M.tras, 0, 1)} />
      </g>
    </g>
  );
};
const camP8: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, M.entendeu - 0.05, M.olhando + 0.3, 0, 1, io);
  return [lerp(ir(a, de, M.entendeu, 1.3, 1.34, lin), 1.0, k), lerp(640, 540, k), lerp(1080, 960, k)];
};
const letreiroTras = (a: number) => <Letreiro9 a={a} de={M.olhando - 0.04} linhas={["OLHANDO", "PRA TRÁS"]} destaque="PRA TRÁS" x={480} y={575} tam={100} id="i1L8" />;

// ================================================================== p9 — A OVELHA "VOCÊ" NA RUA OLHANDO PRA TRÁS
const OV9 = { x: 650, y: 1322, s: 1.55 };
const RUA9 = { horiz: 760, rua1: 1180, faixaX: 540 };
const CAR9 = { x: 175, y: 1092, s: 0.6 };
const OLHA9 = M.tras - 0.1;
/** pegadinhas douradas do anjinho: da faixa (perto do carro) até ela */
const PEG9: Pt[] = [[392, 1004], [420, 1036], [430, 1076], [466, 1112], [470, 1156], [512, 1196], [520, 1244], [566, 1280]];
const cenaRua = (a: number) => {
  const olha = ir(a, OLHA9, OLHA9 + 0.25, 0, 1, sai);
  const anda = 1 - ir(a, OLHA9 - 0.1, OLHA9 + 0.1, 0, 1);
  const bob = -6 * Math.abs(Math.sin(Math.PI * (a - S9) * 2.2)) * anda;
  const entende = a > OLHA9 + 0.55;
  return (
    <g>
      <RuaDia horiz={RUA9.horiz} rua1={RUA9.rua1} faixaX={RUA9.faixaX} sol={[860, 470]} id="i1r9" />
      {/* marcas de pneu + o carrinho parado antes da faixa */}
      {[0, 1].map((k) => <MarcaPneu key={k} x0={CAR9.x - 330 + k * 180} x1={CAR9.x + (k ? 132 : -150) * CAR9.s} y={CAR9.y - 3} larg={10} />)}
      <g transform={`translate(${CAR9.x} ${CAR9.y}) scale(${CAR9.s})`} filter="url(#t2)">
        <Carrinho id="i1car9" inclina={0} freio={1} motorista={{ expr: "surpresa" }} />
      </g>
      {/* pegadinhas douradas ao lado do caminho dela (acendem de perto pra longe quando ela olha) */}
      {PEG9.map(([x, y], i) => {
        const ordem = PEG9.length - 1 - i;
        const kk = ir(a, OLHA9 + 0.08 + ordem * 0.06, OLHA9 + 0.26 + ordem * 0.06, 0, 1, sai);
        if (kk <= 0.01) return null;
        const s = 0.6 + 0.6 * ((y - 1000) / 290);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-38 + (i % 2) * 14}) scale(${f1(s * (0.7 + 0.3 * kk))})`} opacity={kk}>
            <ellipse rx={30} ry={26} fill="#ffe08a" opacity={0.7} filter="url(#bri2)" />
            <path d="M0 -14 C6 -14 8 -7 7 0 C6 7 4 13 0 14 C-4 13 -6 7 -7 0 C-8 -7 -6 -14 0 -14 Z" transform="scale(1.4 0.85)" fill="#ffd34d" stroke="#c98a1e" strokeWidth={2.4} />
          </g>
        );
      })}
      {/* você */}
      <g transform={`translate(${OV9.x} ${f1(OV9.y + bob)}) scale(${OV9.s} ${f1(OV9.s * resp(a, 13))})`} filter="url(#t2)">
        <OvelhaFam id="i1o9" papel="voce" expr={entende ? "doce" : olha > 0.3 ? "surpresa" : "feliz"} vira={lerp(0.1, -0.9, olha)} incl={lerp(6, -12, olha)}
          olhar={[lerp(0, -9, olha), lerp(5, -4, olha)]} maoE={[-70, -62]} maoD={lerpP([58, -110], [76, -86], olha)} objD={<g transform="translate(0 -26)"><Celular21 rot={lerp(-20, -6, olha)} s={0.9} /></g>}
          passo={anda * Math.sin(Math.PI * (a - S9) * 2.2)} piscar={!entende && olha < 0.2 && pisca(a, 7)} reacao={olha > 0.3 && !entende} />
      </g>
    </g>
  );
};
const camP9: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.16, 1.24, lin), ir(a, de, ate, 540, 520, lin), ir(a, de, ate, 1075, 1085, lin)];

// ================================================================== PLANOS
export const PLANOS_ITEM1: Plano[] = [
  // p1 — "Um: o anjo da vida inteira." Jacó jovem no deserto + anjo tracejado; letreiro; tropeço amparado em "inteira"
  { de: S1, xfade: 0.24, cam: camP1, cena: cenaCaminhada, hud: hudP1 },
  // p2 — "Jacó fugiu do irmão," Esaú furioso bate na palma invisível; Jacó dispara
  { de: S2, xfade: 0.22, cam: camP2, cena: (a) => vinhetaEsau(a), hud: (a) => <><Hud21 a={a} /><Etiqueta x={215} y={548} texto="ESAÚ" de={fq(S2 + 0.12)} tam={66} rot={-4} /></> },
  // p3 — "foi enganado pelo sogro," o véu levanta: é Lia; queixo de Jacó cai; mãos do anjo o seguram
  { de: S3, xfade: 0.22, cam: camP3, cena: (a) => vinhetaLabao(a), hud: (a) => <><Hud21 a={a} /><Etiqueta x={215} y={560} texto="LABÃO" de={fq(S3 + 0.14)} tam={64} rot={-3} /></> },
  // p4 — "achou que tinha perdido o filho." a túnica de José; mão do anjo no ombro
  { de: S4, xfade: 0.24, cam: camP4, cena: (a) => vinhetaTunica(a), hud },
  // p5 — "Já velho, abençoando os netos, ele disse:" mãos cruzadas (Gn 48:14)
  { de: S5, xfade: 0.27, cam: camP5, cena: (a) => cenaBencao(a), hud },
  // p6 — "o anjo que me livrou de todo mal" lembranças em papel, anjo dourado em cada uma + GN 48:16
  { de: S6, xfade: 0.22, cam: camP6, cena: cenaLembrancas, hud: hudP6 },
  // p7 — "abençoe esses meninos." o anjo dourado atrás de Jacó, luz nos meninos
  { de: S7, xfade: 0.22, cam: camP7, cena: cenaBencaoAnjo, hud },
  // p8 — "Ele só entendeu olhando…" Jacó olha pra trás; câmera sobe pelas pegadas (as douradas acendem)
  { de: S8, xfade: 0.25, cam: camP8, cena: cenaOlhaTras, hud: (a) => <><Hud21 a={a} />{letreiroTras(a)}</> },
  // p9 — "…pra trás." a ovelha "você" na rua olha pra trás: carro parado, pegadinhas douradas
  { de: S9, xfade: 0.22, cam: camP9, cena: cenaRua, hud: (a) => <><Hud21 a={a} />{letreiroTras(a)}</> },
];
/** fim do módulo (o CTA pronto começa aqui) */
export const FIM_ITEM1 = FIM;

export const SFX_ITEM1: { t: number; sfx: string; forca?: number }[] = [
  { t: M.um, sfx: "pop", forca: 0.45 },
  { t: M.anjo1 - 0.04, sfx: "brilho", forca: 0.5 },
  { t: TROP, sfx: "tum", forca: 0.45 },
  { t: M.fugiu, sfx: "whoosh", forca: 0.6 },
  { t: BATE2, sfx: "tum", forca: 0.65 },
  { t: QUEIXO, sfx: "plim", forca: 0.6 },
  { t: POUSA, sfx: "brilho", forca: 0.35 },
  { t: POUSA5, sfx: "brilho", forca: 0.45 },
  { t: M.livrou, sfx: "carimbo", forca: 0.7 },
  { t: M.mal - 0.06, sfx: "brilho", forca: 0.55 },
  { t: M.abencoe + 0.05, sfx: "coral", forca: 0.45 },
  { t: M.olhando, sfx: "pop", forca: 0.45 },
  { t: OLHA9 + 0.12, sfx: "brilho", forca: 0.5 },
];
