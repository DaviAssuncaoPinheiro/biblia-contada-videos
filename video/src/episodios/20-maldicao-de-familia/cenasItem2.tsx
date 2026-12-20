// Ep. 20 — MÓDULO ITEM 2 ("o que passa de verdade"), de T.I2a − 0,12 até T.I3a − 0,12. ids SVG com prefixo "i2". Tudo ancorado na fala (w/T).
// Roteiro de cor: sala de fim de tarde (a caixinha) → parreira verde-azeda (UVA) → Judá sombrio (JUDA) → sala (EXEMPLO) → casa de hoje à noite (TV).
//   p1  "Dois: o que passa de verdade."              sala ao entardecer; o elo 2 do Hud20 acende sozinho; o filhote segura a caixinha "?" do gancho,
//                                                    que treme em "Dois:" e abre uma fresta de luz em "verdade" (o pai olha de lado). Letreiro O QUE PASSA?
//   p2  "O ditado era esse:"                         parreira: o pai antigo (túnica listrada, barbicha) e o filho; o saco CULPA no chão ao lado do pai;
//                                                    em "esse:" o pai colhe um cacho de uva verde. CarimboRef EZ 18:2.
//   p3  "os pais comeram uva verde,"                 close no pai comendo feliz o cacho pendurado na boca (os bagos somem). Rótulo UVA VERDE.
//   p4  "e quem ficou com o dente azedo foram os filhos."  a câmera passa pro filho: careta azeda em "azedo" (olho espremido, dente rangendo,
//                                                    tremidinha); abre e, em "filhos", o pai joga o saco CULPA na cabeça do filho (baque, ele amassa).
//   p5  "Deus mandou parar."                         o filho vergado debaixo do saco; luz de Deus entra pela direita; em "parar" o carimbo vermelho
//                                                    PARE (GOLPE 1: tremor + clarão).
//   p6  "O filho não leva a culpa do pai."            em "culpa" o saco sai da cabeça do filho e volta voando pro pai, que amassa em "pai"; o filho se endireita aliviado.
//   p7  "Mas olha o rei Manassés, o pior rei de Judá."  Judá sombrio: Manassés (manto escuro) ergue um ídolo de pedra sobre o altar em "Manassés";
//                                                    em "pior" clarão vermelho e os ídolos do fundo aparecem. Etiquetas MANASSÉS / O PIOR; CarimboRef 2 RS 21.
//   p8  "O filho dele, Amom, fez igualzinho."         Manassés e Amom (rei jovem) frente a frente; Amom copia cada gesto meio segundo depois (espelho);
//                                                    em "igualzinho" os dois fazem o mesmo gesto juntos e pipoca um "=" dourado. Etiqueta AMOM.
//   p9  "Não é maldição. É exemplo. Ninguém herda o pecado."  de volta à sala: fumaça roxa escapa da caixinha (MALDIÇÃO riscado); em "exemplo" a tampa
//                                                    voa e sobe EXEMPLO dourado (GOLPE 2: clarão + tremor, fecha o laço do gancho); a câmera abre e, em "pecado",
//                                                    a nuvem PECADO que vinha do pai bate na tampa que o filhote fecha (porta bate) e se desfaz.
//   p10 "Mas todo mundo aprende em casa."             casa de hoje à noite: o pai-ovelha grita com o futebol na TV; o filhote em cima do sofá imita
//                                                    igualzinho em "aprende" e os dois sacodem o punho juntos em "casa". Letreiro APRENDE EM CASA.
import React from "react";
import { Easing } from "remotion";
import type { Plano, Cam, Pt } from "./comum";
import { T, w, ir, pk, tremor, amassa, L, FONTE, DOURADO, UVA, BRILHO_MALDICAO } from "./comum";
import { OvelhaFam, Sala20, Sofa20, Hud20 } from "./elenco20";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { acao, arco } from "../../estilo/dinamica";
import { Fio } from "../../estilo/v2/base";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { Uvas } from "../../curtos/05-celular-na-cama/elenco_terceiro";
import { CaixaHeranca, SalaPaiFilho, PF } from "./elenco_gancho";
import {
  FumacaCaixa, FundoParreira, OvelhaAntiga, SacoCulpa, PlacaPare, FundoJuda, IdoloPedra, AltarPedra, MANASSES2, AMOM2, TV20, NuvemPecado, FolhaUva,
} from "./elenco_item2";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const fr = (v: number) => v - Math.floor(v);
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const lerpP = (p: Pt, q: Pt, t: number): Pt => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada: fecha ~0,1 s a cada ~2,4 s (fase k) */
const pisca = (a: number, k: number) => fr(a * 0.42 + k * 0.37) < 0.045;
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 16): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** câmera que vai de um enquadramento a outro entre t0 e t1 */
const camPara = (a: number, t0: number, t1: number, c0: Cam, c1: Cam, ease = io): Cam => {
  const k = ir(a, t0, t1, 0, 1, ease);
  return [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
};
/** clarão do golpe (hud) */
const Clarao: React.FC<{ a: number; t: number; cor?: string; op?: number }> = ({ a, t, cor = "#fff6dc", op = 0.5 }) => {
  const k = op * bump(a, t, 0.02, 0.3);
  return k > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={cor} opacity={k} /> : null;
};
/** rótulo grande (Londrina com contorno marrom) */
const Rotulo: React.FC<{ txt: string; x: number; y: number; k: number; cor: string; tam?: number; rot?: number; op?: number }> = ({ txt, x, y, k, cor, tam = 86, rot = -3, op = 1 }) =>
  k > 0.001 && op > 0.001 ? (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(k)})`} opacity={op}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={L} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{txt}</text>
    </g>
  ) : null;
/** etiqueta de nome (cartão de papel inclinado), em coordenadas de tela */
const Tag: React.FC<{ txt: string; x: number; y: number; k: number; cor?: string; tam?: number; rot?: number; fundo?: string }> = ({ txt, x, y, k, cor = L, tam = 62, rot = -4, fundo = "#fffaf0" }) => {
  if (k <= 0.001) return null;
  const wd = txt.length * tam * 0.52 + tam * 0.9, h = tam * 1.3;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(k)})`}>
      <path d={`M${f1(-wd / 2 - 4)} ${f1(-h / 2 + 3)} L${f1(wd / 2 + 2)} ${f1(-h / 2 - 2)} L${f1(wd / 2 + 5)} ${f1(h / 2 + 1)} L${f1(-wd / 2 - 2)} ${f1(h / 2 + 4)} Z`} fill="#000" opacity={0.25} transform="translate(8 10)" />
      <path d={`M${f1(-wd / 2 - 4)} ${f1(-h / 2 + 3)} L${f1(wd / 2 + 2)} ${f1(-h / 2 - 2)} L${f1(wd / 2 + 5)} ${f1(h / 2 + 1)} L${f1(-wd / 2 - 2)} ${f1(h / 2 + 4)} Z`} fill={fundo} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={f1(tam * 0.36)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} letterSpacing={1.5}>{txt}</text>
    </g>
  );
};
/** sobrancelhas bravas + "!!" (coordenadas da Ovelha2, com a transformação da cabeça) */
const Brava: React.FC<{ incl?: number; k?: number; a: number }> = ({ incl = 0, k = 1, a }) =>
  k > 0.01 ? (
    <g transform={`rotate(${f1(incl)} 0 -134)`} opacity={c01(k * 3)}>
      <Fio d="M-40 -214 Q-28 -210 -14 -202 M40 -214 Q28 -210 14 -202" sw={4.4} op={1} cor={L} />
      <g transform={`translate(-96 -250) rotate(-20) scale(${f1(0.9 + 0.15 * Math.sin(a * 18))})`}>
        <path d="M-8 -30 L8 -30 L4 4 L-4 4 Z M0 10 a6 6 0 1 0 0.1 0" fill="#e0573f" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        <path d="M18 -26 L32 -24 L24 6 L16 5 Z M19 13 a5.5 5.5 0 1 0 0.1 0" fill="#e0573f" stroke={L} strokeWidth={3} strokeLinejoin="round" />
      </g>
    </g>
  ) : null;

// ------------------------------------------------------------------ marcas na fala
const M = {
  dois: w("I2a", "Dois:"), passa: w("I2a", "passa"), verdade: w("I2a", "verdade."),
  ditado: w("I2b", "ditado"), esse: w("I2b", "esse:"), os: w("I2b", "os", 1), pais: w("I2b", "pais"), comeram: w("I2b", "comeram"), uva: w("I2b", "uva"),
  verde: w("I2b", "verde,"), e: w("I2b", "e"), quem: w("I2b", "quem"), dente: w("I2b", "dente"), azedo: w("I2b", "azedo"), foram: w("I2b", "foram"), filhos: w("I2b", "filhos."),
  deus: w("I2c", "Deus"), mandou: w("I2c", "mandou"), parar: w("I2c", "parar."), oC: w("I2c", "O"), nao: w("I2c", "não"), leva: w("I2c", "leva"), culpa: w("I2c", "culpa"), pai: w("I2c", "pai."),
  olha: w("I2d", "olha"), manasses: w("I2d", "Manassés,"), pior: w("I2d", "pior"), juda: w("I2d", "Judá."), filhoD: w("I2d", "filho"), dele: w("I2d", "dele,"), amom: w("I2d", "Amom,"),
  fez: w("I2d", "fez"), igual: w("I2d", "igualzinho."),
  naoE: w("I2e", "Não"), maldicao: w("I2e", "maldição."), exemplo: w("I2e", "exemplo."), ninguem: w("I2e", "Ninguém"), herda: w("I2e", "herda"), pecado: w("I2e", "pecado."),
  mas: w("I2e", "Mas"), todo: w("I2e", "todo"), aprende: w("I2e", "aprende"), casa: w("I2e", "casa."),
};
// inícios dos planos
const P1 = T.I2a - 0.12, P2 = T.I2b - 0.12, P3 = M.os - 0.12, P4 = M.e - 0.12, P5 = T.I2c - 0.12, P6 = M.oC - 0.12;
const P7 = T.I2d - 0.12, P8 = M.filhoD - 0.27, P9 = T.I2e - 0.12, P10 = M.mas - 0.12;
export const FIM_ITEM2 = T.I3a - 0.12;
/** golpes principais do item 2 */
const HIT_PARE = M.parar, HIT_EX = M.exemplo;

// ================================================================== p1 — a caixinha volta ("Dois: o que passa de verdade.")
// mesma sala do H4 (SalaPaiFilho + CaixaHeranca do gancho): o pai à esquerda, o filhote à direita com a caixinha nas mãos.
/** posição da caixinha (base) nas mãos do filhote, igual ao fim do H4 */
const CXB: Pt = [PF.filhote[0], PF.filhote[1] - 100 * PF.sFil + 50];
/** no item 2 a caixinha fica um pouco mais baixa (a tampa aberta não tampa a cara do filhote) */
const CX2: Pt = [CXB[0], CXB[1] + 64];
const maoCaixa = (dx: number, dy = 64): Pt => [(CXB[0] + dx - PF.filhote[0]) / PF.sFil, (CXB[1] - 46 + dy - PF.filhote[1]) / PF.sFil];
const abre1 = (a: number) => 0.05 * ir(a, M.verdade - 0.08, M.verdade + 0.18, 0, 1, sai) * (1 - ir(a, P2 - 0.4, P2 - 0.1, 0, 1, io));
const cena1 = (a: number) => {
  const sacode = bump(a, M.dois + 0.08, 0.06, 0.6) * Math.sin(a * 42) * 7 + bump(a, M.verdade - 0.02, 0.04, 0.3) * Math.sin(a * 50) * 4;
  const surpresa = a > M.verdade - 0.1;
  const k = abre1(a);
  const pulo = 16 * bump(a, M.verdade - 0.02, 0.08, 0.3);
  const caixa = (
    <g transform={`translate(${CX2[0]} ${f1(CX2[1] - pulo)}) rotate(${f1(sacode)})`} filter="url(#t2)">
      <CaixaHeranca a={a} abre={k} brilho={0.2 + 14 * k} s={1.05} />
    </g>
  );
  return (
    <SalaPaiFilho a={a} id="i2pf1" caixa={caixa} filDy={-pulo}
      pai={{ expr: "doce", vira: 0.4, olhar: [7, 4], incl: 5 + 2 * Math.sin(a * 1.3), maoE: [-70, -62], maoD: [70, -62] }}
      fil={{ expr: surpresa ? "surpresa" : "feliz", vira: surpresa ? 0 : -0.15, olhar: surpresa ? [0, 10] : [3, 8], incl: surpresa ? 0 : 7 * Math.sin((a - P1) * 1.6),
        maoE: maoCaixa(-62), maoD: maoCaixa(62), reacao: surpresa && a < M.verdade + 0.7 }} />
  );
};
const cam1: Plano["cam"] = (a) => [ir(a, P1, P2, 1.3, 1.42, lin), 630, 1110];
const hud1 = (a: number) => (
  <g>
    <Hud20 a={a} />
    <Letreiro9 a={a} de={M.passa - 0.06} linhas={["O QUE PASSA?"]} destaque="PASSA" y={570} tam={100} id="i2L1" />
  </g>
);

// ================================================================== parreira: pai antigo e filho (p2–p6)
const PA = { x: 330, y: 1320, s: 1.7 }, FI = { x: 660, y: 1330, s: 1.3 };
const SACO_CHAO: Pt = [140, 1330];
/** cacho baixo que o pai colhe (ponto do cabinho, cena) */
const CACHO0: Pt = [520, 860];
const Parreira: React.FC<{ a: number; id: string }> = ({ a, id }) => (
  <g>
    <FundoParreira a={a} id={id} chao={1330} />
    {/* galho baixo descendo até o cacho que o pai colhe */}
    <path d="M610 540 C600 640 560 720 540 800 C534 826 526 846 520 860" stroke="#7a5236" strokeWidth={8} fill="none" strokeLinecap="round" />
    <FolhaUva x={575} y={690} r={-60} s={1.1} />
    <FolhaUva x={546} y={790} r={70} s={0.9} cor="#a9c565" />
  </g>
);

// ---- p2 "O ditado era esse:"
const colhe2 = (a: number) => acao(a, M.esse - 0.05, 0, 1, { prep: 0.25, dur: 0.16, recuo: 0.1, sobra: 0.08, assenta: 0.3 });
/** mão direita do pai (coordenadas da ovelha) e posição do cacho */
const maoPai2 = (a: number): Pt => {
  const sobe = ir(a, M.ditado - 0.1, M.esse - 0.15, 0, 1, io);
  const puxa = c01(colhe2(a));
  return lerpP(lerpP([70, -62], [108, -226], sobe), [64, -150], puxa);
};
const cena2 = (a: number) => {
  const mD = maoPai2(a);
  const colhido = a > M.esse - 0.03;
  const cacho: Pt = colhido ? [PA.x + mD[0] * PA.s, PA.y + mD[1] * PA.s] : CACHO0;
  const kRi = a > M.esse + 0.1;
  return (
    <g>
      <Parreira a={a} id="i2pr2" />
      <g transform={`translate(${SACO_CHAO[0]} ${SACO_CHAO[1]})`} filter="url(#t2)"><SacoCulpa s={0.95} rot={-4} /></g>
      <g transform={`translate(${PA.x} ${PA.y}) scale(${PA.s})`} filter="url(#t2)">
        <OvelhaAntiga id="i2pa2" papel="pai" a={a} expr={kRi ? "ri" : "feliz"} vira={0.3} olhar={a < M.esse ? [8, -8] : [4, 0]} incl={a < M.esse ? -8 : 0} maoE={[-70, -62]} maoD={mD} piscar={pisca(a, 3)} />
      </g>
      <g transform={`translate(${f1(cacho[0])} ${f1(cacho[1])}) rotate(${f1(colhido ? 6 * Math.sin((a - M.esse) * 9) * Math.exp(-(a - M.esse) * 3) : 2 * Math.sin(a * 1.5))})`} filter="url(#t2)">
        <Uvas s={0.62} cor={UVA} seed={7} />
      </g>
      <g transform={`translate(${FI.x} ${FI.y}) scale(${FI.s})`} filter="url(#t2)">
        <OvelhaAntiga id="i2fi2" papel="filho" a={a} expr="feliz" vira={-0.35} olhar={[-7, a < M.esse ? -6 : 0]} incl={4 * Math.sin(a * 1.7)} piscar={pisca(a, 4)} />
      </g>
    </g>
  );
};
const cam2: Plano["cam"] = (a) => [ir(a, P2, P3, 1.1, 1.16, lin), 500, 1040];
const carimboEz = (a: number, ate?: number) => <CarimboRef a={a} de={M.ditado} ate={ate} txt="EZ 18:2" x={700} y={560} s={0.92} rot={-7} id="i2ez" />;
const hud2 = (a: number) => (
  <g>
    <Hud20 a={a} />
    {carimboEz(a)}
  </g>
);

// ---- p3 "os pais comeram uva verde,"
/** mão do pai segurando o cacho de lado, na altura da boca (coordenadas da ovelha) */
const MAO_UVA: Pt = [72, -150];
const come = (a: number) => ir(a, M.comeram - 0.05, P4 + 0.1, 0, 0.62, lin);
const mastiga = (a: number) => a > M.comeram - 0.1 && fr((a - M.comeram) * 3.2) < 0.5;
const cena3 = (a: number) => {
  const mD: Pt = MAO_UVA;
  const cacho: Pt = [PA.x + mD[0] * PA.s, PA.y + mD[1] * PA.s];
  const kV = pk(a, M.uva - 0.05, 0.3);
  return (
    <g>
      <Parreira a={a} id="i2pr3" />
      <g transform={`translate(${SACO_CHAO[0]} ${SACO_CHAO[1]})`} filter="url(#t2)"><SacoCulpa s={0.95} rot={-4} /></g>
      <g transform={`translate(${FI.x} ${FI.y}) scale(${FI.s})`} filter="url(#t2)">
        <OvelhaAntiga id="i2fi3" papel="filho" a={a} expr="feliz" vira={-0.35} olhar={[-7, -4]} piscar={pisca(a, 5)} />
      </g>
      <g transform={`translate(${PA.x} ${f1(PA.y - (mastiga(a) ? 3 : 0))}) scale(${PA.s})`} filter="url(#t2)">
        <OvelhaAntiga id="i2pa3" papel="pai" a={a} expr={mastiga(a) ? "ri" : "feliz"} vira={0.15} incl={-6 + 3 * Math.sin(a * 2.2)} olhar={[2, -6]} maoE={[-82, -100]} maoD={mD} piscar={false} />
      </g>
      {/* o cacho pendurado na boca */}
      <g transform={`translate(${f1(cacho[0])} ${f1(cacho[1])}) rotate(${f1(78 + 4 * Math.sin(a * 3))})`} filter="url(#t2)">
        <Uvas s={0.62} cor={UVA} seed={7} comido={come(a)} />
      </g>
      {/* brilhinhos verdes em "verde" */}
      {kV > 0.05 && [[-70, 120], [80, 170], [-20, 230]].map(([dx, dy], i) => (
        <path key={i} transform={`translate(${f1(cacho[0] + dx)} ${f1(cacho[1] + dy)}) scale(${f1(kV * (0.8 + 0.3 * Math.sin(a * 6 + i)))})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#f3fbd6" stroke={L} strokeWidth={2} />
      ))}
    </g>
  );
};
const cam3: Plano["cam"] = (a) => [ir(a, P3, P4, 1.48, 1.56, lin), 430, 1010];
const hud3 = (a: number) => (
  <g>
    <Hud20 a={a} />
    {carimboEz(a, P4 + 0.2)}
    <Rotulo txt="UVA VERDE" x={300} y={640} k={pk(a, M.uva - 0.06, 0.32)} cor={UVA} tam={84} rot={-5} />
  </g>
);

// ---- p4 "e quem ficou com o dente azedo foram os filhos."
const AZEDO = M.azedo - 0.12;
/** o saco: no chão → mãos do pai → arco → cabeça do filho */
const SACO_T0 = M.foram - 0.05, SACO_JOGA = M.filhos - 0.3, SACO_CAI = M.filhos + 0.02;
const topoFilho = (sy = 1): Pt => [FI.x, FI.y - 262 * FI.s * sy];
const sacoP4 = (a: number): [number, number, number] => {
  if (a < SACO_T0) return [SACO_CHAO[0], SACO_CHAO[1], -4];
  const maos: Pt = [PA.x - 10, PA.y - 300 * PA.s];
  if (a < SACO_JOGA) { const k = ir(a, SACO_T0, SACO_JOGA, 0, 1, io); const [x, y] = lerpP(SACO_CHAO, maos, k); return [x, y + 0 * k, -4 + 10 * k]; }
  if (a < SACO_CAI) { const [x, y, g] = arco(a, SACO_JOGA, SACO_CAI, maos, topoFilho(), 170, lin); return [x, y, g * 0.2]; }
  return [topoFilho()[0], topoFilho()[1], 0];
};
const cena4 = (a: number) => {
  const az = ir(a, AZEDO, AZEDO + 0.08, 0, 1, lin) * (1 - ir(a, SACO_CAI + 0.05, SACO_CAI + 0.15, 0, 1, lin));
  const [sx, sy] = amassa(a, [SACO_CAI], 0.26, 0.4);
  const peso = a > SACO_CAI ? 0.9 : 1;
  const [x, y, g] = sacoP4(a);
  const pegou = a > SACO_T0 + 0.05 && a < SACO_JOGA + 0.05;
  const kJ = c01(acao(a, SACO_JOGA - 0.05, 0, 1, { prep: 0.18, dur: 0.12, recuo: 0.1, sobra: 0.1, assenta: 0.3 }));
  const mPai: [Pt, Pt] = a < SACO_T0 ? [[-82, -100], MAO_UVA] : pegou ? [[-60, -280], [40, -284]] : [lerpP([-60, -280], [-60, -110], kJ), lerpP([40, -284], [110, -200], kJ)];
  const sentado = a > SACO_CAI;
  return (
    <g>
      <Parreira a={a} id="i2pr4" />
      {/* pai */}
      <g transform={`translate(${PA.x} ${f1(PA.y - (a < SACO_T0 && mastiga(a) ? 3 : 0))}) scale(${PA.s})`} filter="url(#t2)">
        <OvelhaAntiga id="i2pa4" papel="pai" a={a} expr={a < SACO_T0 ? (mastiga(a) ? "ri" : "feliz") : "ri"} vira={a < SACO_T0 ? 0.15 : 0.35} incl={-4 + 3 * Math.sin(a * 2.2)} olhar={a < SACO_T0 ? [2, -6] : [8, -2]} maoE={mPai[0]} maoD={mPai[1]} piscar={pisca(a, 6)} />
      </g>
      {a < SACO_T0 && (
        <g transform={`translate(${f1(PA.x + MAO_UVA[0] * PA.s)} ${f1(PA.y + MAO_UVA[1] * PA.s)}) rotate(78)`} filter="url(#t2)"><Uvas s={0.62} cor={UVA} seed={7} comido={come(a)} /></g>
      )}
      {/* filho (careta) */}
      <g transform={`translate(${FI.x} ${FI.y}) scale(${f1(FI.s * sx * (sentado ? 1.05 : 1))} ${f1(FI.s * sy * peso)})`} filter="url(#t2)">
        <OvelhaAntiga id="i2fi4" papel="filho" a={a} azedo={az} expr={sentado ? "triste" : "feliz"} vira={sentado ? 0 : -0.35} olhar={sentado ? [0, -6] : [-7, -4]} orelha={sentado ? 0.7 : 0}
          maoE={sentado ? [-96, -170] : [-70, -62]} maoD={sentado ? [96, -170] : [70, -62]} reacao={sentado && a < SACO_CAI + 0.6} piscar={!sentado && az < 0.5 && pisca(a, 7)} />
      </g>
      {/* o saco CULPA */}
      <g transform={`translate(${f1(x)} ${f1(a > SACO_CAI ? FI.y - 262 * FI.s * sy * peso : y)})`} filter="url(#t2)"><SacoCulpa s={0.95} rot={g} /></g>
    </g>
  );
};
const cam4: Plano["cam"] = (a) => {
  const largo: Cam = [1.28, 500, 1040], filho: Cam = [1.75, 650, 1060], aberto: Cam = [1.12, 470, 1010];
  if (a < M.quem - 0.1) return [ir(a, P4, M.quem - 0.1, 1.24, 1.28, lin), 500, 1040];
  if (a < M.foram - 0.25) { const c = camPara(a, M.quem - 0.1, M.quem + 0.45, largo, filho); return [c[0] + 0.03 * ir(a, M.quem + 0.45, M.foram, 0, 1, lin), c[1], c[2]]; }
  return camPara(a, M.foram - 0.25, M.foram + 0.3, [1.78, 650, 1060], aberto);
};
const hud4 = (a: number) => (
  <g>
    <Hud20 a={a} />
    <Rotulo txt="AZEDO!" x={760} y={640} k={pk(a, M.azedo, 0.3)} op={1 - ir(a, M.foram - 0.3, M.foram - 0.05, 0, 1)} cor={UVA} tam={90} rot={6} />
  </g>
);

// ---- p5 "Deus mandou parar."
const pare5 = (a: number) => {
  if (a < HIT_PARE - 0.12) return 0;
  const k = c01((a - (HIT_PARE - 0.12)) / 0.42);
  return k < 0.3 ? lerp(2.4, 0.92, (k / 0.3) ** 2) : k < 0.62 ? lerp(0.92, 1.05, (k - 0.3) / 0.32) : lerp(1.05, 1, (k - 0.62) / 0.38);
};
/** facho de luz de Deus vindo do alto à direita (cena) */
const Facho: React.FC<{ k: number; x0?: number; x1?: number; chao?: number }> = ({ k, x0 = 760, x1 = 520, chao = 1330 }) =>
  k > 0.01 ? (
    <g opacity={k}>
      <path d={`M${x0 + 120} -300 L${x0 + 520} -300 L${x1 + 260} ${chao + 30} L${x1 - 120} ${chao + 30} Z`} fill="#fff3c0" opacity={0.28} filter="url(#bri2)" />
      <path d={`M${x0 + 220} -300 L${x0 + 380} -300 L${x1 + 150} ${chao + 30} L${x1 - 10} ${chao + 30} Z`} fill="#fffbe0" opacity={0.25} filter="url(#bri2)" />
    </g>
  ) : null;
const FilhoComSaco: React.FC<{ a: number; id: string; sy?: number; expr: "triste" | "medo" | "surpresa" | "ri" | "feliz"; endireita?: number; saco?: boolean; olhar?: Pt }> = ({ a, id, sy = 1, expr, endireita = 0, saco = true, olhar = [0, -6] }) => {
  const peso = lerp(0.9, 1, endireita);
  const s = FI.s;
  return (
    <g>
      <g transform={`translate(${FI.x} ${FI.y}) scale(${f1(s * lerp(1.05, 1, endireita))} ${f1(s * sy * peso)})`} filter="url(#t2)">
        <OvelhaAntiga id={id} papel="filho" a={a} expr={expr} orelha={0.7 * (1 - endireita)} olhar={olhar}
          maoE={lerpP([-96, -170], [-104, -196], endireita)} maoD={lerpP([96, -170], [104, -196], endireita)} piscar={pisca(a, 8)} incl={2 * Math.sin(a * 6) * (1 - endireita)} />
      </g>
      {saco && <g transform={`translate(${FI.x} ${f1(FI.y - 262 * s * sy * peso)})`} filter="url(#t2)"><SacoCulpa s={0.95} rot={2 * Math.sin(a * 6)} /></g>}
    </g>
  );
};
const cena5 = (a: number) => {
  const kLuz = ir(a, M.deus - 0.1, M.deus + 0.5, 0, 1, sai);
  const espanto = a > HIT_PARE - 0.1;
  return (
    <g>
      <Parreira a={a} id="i2pr5" />
      <Facho k={kLuz} />
      <g transform={`translate(${PA.x} ${PA.y}) scale(${PA.s})`} filter="url(#t2)">
        <OvelhaAntiga id="i2pa5" papel="pai" a={a} expr={espanto ? "surpresa" : "ri"} vira={espanto ? 0.5 : 0.3} olhar={espanto ? [10, -10] : [8, -2]} maoE={[-70, -62]} maoD={[70, -62]} reacao={espanto && a < HIT_PARE + 0.6} piscar={!espanto && pisca(a, 9)} />
      </g>
      <FilhoComSaco a={a} id="i2fi5" expr={espanto ? "surpresa" : "triste"} olhar={espanto ? [8, -10] : [0, -6]} sy={1 + 0.02 * Math.sin(a * 5)} />
    </g>
  );
};
const cam5: Plano["cam"] = (a) => camT(a < HIT_PARE ? ir(a, P5, HIT_PARE, 1.3, 1.36, lin) : ir(a, HIT_PARE, P6, 1.4, 1.43, lin), 560, 1020, a, [HIT_PARE], 22);
const hud5 = (a: number) => {
  const s = pare5(a);
  const resp = c01((a - HIT_PARE) / 0.35);
  return (
    <g>
      <Hud20 a={a} />
      {s > 0 && (
        <g transform={`translate(420 545) rotate(-9) scale(${f1(0.95 * s)})`}>
          <PlacaPare respingo={resp} />
        </g>
      )}
      <Clarao a={a} t={HIT_PARE} cor="#fff1e0" op={0.5} />
    </g>
  );
};

// ---- p6 "O filho não leva a culpa do pai."
const SACO_SOBE = M.culpa - 0.12, SACO_PAI = M.pai + 0.02;
const topoPai = (): Pt => [PA.x, PA.y - 262 * PA.s];
const cena6 = (a: number) => {
  const voa = a >= SACO_SOBE;
  const [sx, sy] = amassa(a, [SACO_PAI], 0.3, 0.45);
  const pesoPai = a > SACO_PAI ? 0.92 : 1;
  const endireita = ir(a, SACO_SOBE, SACO_SOBE + 0.35, 0, 1, sai);
  let saco: [number, number, number] = [FI.x, FI.y - 262 * FI.s * 0.9, 0];
  if (voa && a < SACO_PAI) {
    const de: Pt = [FI.x, FI.y - 262 * FI.s * 0.9];
    const [x, y, g] = arco(a, SACO_SOBE + 0.05, SACO_PAI, de, topoPai(), 260, (t) => io(t));
    saco = [x, y, g * 0.25];
  } else if (a >= SACO_PAI) saco = [PA.x, PA.y - 262 * PA.s * sy * pesoPai, -3];
  const kLuz = 0.85 - 0.3 * ir(a, P6, P6 + 1.5, 0, 1);
  const pulinho = 26 * bump(a, SACO_SOBE + 0.4, 0.15, 0.3);
  const levou = a > SACO_PAI - 0.05;
  return (
    <g>
      <Parreira a={a} id="i2pr6" />
      <Facho k={kLuz} />
      <g transform={`translate(${PA.x} ${PA.y}) scale(${f1(PA.s * sx * (levou ? 1.04 : 1))} ${f1(PA.s * sy * pesoPai)})`} filter="url(#t2)">
        <OvelhaAntiga id="i2pa6" papel="pai" a={a} expr={levou ? "surpresa" : a > M.nao - 0.1 ? "surpresa" : "feliz"} vira={levou ? 0 : 0.35} olhar={levou ? [0, -10] : [8, -4]} orelha={levou ? 0.5 : 0}
          maoE={levou ? [-100, -180] : [-70, -62]} maoD={levou ? [100, -180] : [70, -62]} reacao={levou && a < SACO_PAI + 0.6} piscar={!levou && pisca(a, 10)} />
      </g>
      <g transform={`translate(0 ${f1(-pulinho)})`}>
        <FilhoComSaco a={a} id="i2fi6" expr={endireita > 0.5 ? "ri" : a > M.nao - 0.1 ? "surpresa" : "triste"} olhar={endireita > 0.5 ? [-6, -4] : [0, -10]} endireita={endireita} saco={false} />
      </g>
      <g transform={`translate(${f1(saco[0])} ${f1(saco[1])})`} filter="url(#t2)"><SacoCulpa s={0.95} rot={saco[2]} /></g>
    </g>
  );
};
const cam6: Plano["cam"] = (a) => [ir(a, P6, P7, 1.16, 1.24, lin), 500, 1030];

// ================================================================== Judá: Manassés (p7) e Amom (p8)
type Pose = { mE: Pt; mD: Pt; idolo: Pt; incl: number; dedo?: boolean; expr: "clama" | "firme" | "fala" | "calmo" };
const POSE: Record<"lado" | "cima" | "aponta" | "curva", Pose> = {
  lado: { mE: [-82, -140], mD: [66, -128], idolo: [-86, -148], incl: 4, expr: "calmo" },
  cima: { mE: [-56, -378], mD: [56, -378], idolo: [0, -372], incl: -4, expr: "clama" },
  aponta: { mE: [-74, -150], mD: [104, -310], idolo: [-82, -146], incl: -6, dedo: true, expr: "fala" },
  curva: { mE: [-30, -170], mD: [96, -186], idolo: [100, -180], incl: 16, expr: "firme" },
};
const mixPose = (p: Pose, q: Pose, k: number): Pose => ({
  mE: lerpP(p.mE, q.mE, k), mD: lerpP(p.mD, q.mD, k), idolo: lerpP(p.idolo, q.idolo, k), incl: lerp(p.incl, q.incl, k), dedo: k > 0.5 ? q.dedo : p.dedo, expr: k > 0.4 ? q.expr : p.expr,
});
/** sequência de poses: [[instante, pose], ...] com gesto rápido (acao) em cada troca */
const poseEm = (a: number, seq: [number, Pose][]): Pose => {
  let p = seq[0][1];
  for (let i = 1; i < seq.length; i++) {
    const [t, q] = seq[i];
    if (a < t - 0.2) break;
    const k = c01(acao(a, t, 0, 1, { prep: 0.16, dur: 0.14, recuo: 0.1, sobra: 0.1, assenta: 0.3 }));
    p = mixPose(p, q, k);
  }
  return p;
};
/** rei com ídolo (Pessoa2 + IdoloPedra) numa pose; espelho = vira o rei pro outro lado */
const Rei: React.FC<{ id: string; pre: typeof MANASSES2; pose: Pose; vira: number; espelho?: boolean; a: number; idoloS?: number; piscar?: boolean }> = ({ id, pre, pose, vira, espelho, a, idoloS = 0.72, piscar }) => {
  const sg = espelho ? -1 : 1;
  const mE: Pt = espelho ? [-pose.mD[0], pose.mD[1]] : pose.mE;
  const mD: Pt = espelho ? [-pose.mE[0], pose.mE[1]] : pose.mD;
  const idolo: Pt = [sg * pose.idolo[0], pose.idolo[1]];
  return (
    <g>
      <Pessoa2 id={id} {...pre} expr={pose.expr} boca={pose.expr === "fala" || pose.expr === "clama" ? 0.6 + 0.4 * Math.sin(a * 14) : undefined} vira={vira} incl={sg * pose.incl}
        maoE={mE} maoD={mD} dedoD={!espelho && pose.dedo} piscar={piscar} />
      {espelho && pose.dedo && (
        <g transform={`translate(${mE[0]} ${mE[1]}) scale(-1 1)`}><path d="M10 -2 L34 -2" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M10 -2 L34 -2" stroke={pre.pele} strokeWidth={6.4} strokeLinecap="round" /></g>
      )}
      <g transform={`translate(${f1(idolo[0])} ${f1(idolo[1] + 40 * idoloS)}) scale(${idoloS})`}><IdoloPedra /></g>
    </g>
  );
};

// ---- p7 "Mas olha o rei Manassés, o pior rei de Judá."
const MA7 = { x: 480, y: 1300, s: 1.68 };
const cena7 = (a: number) => {
  const pose = poseEm(a, [[P7, POSE.lado], [M.manasses - 0.02, POSE.cima]]);
  const pulso = bump(a, M.pior + 0.05, 0.06, 0.6);
  const idolos = ir(a, M.pior - 0.05, M.pior + 0.3, 0.15, 1, sai);
  return (
    <g>
      <FundoJuda a={a} id="i2ju7" chao={1320} pulso={pulso} idolos={idolos} />
      <g transform={`translate(${MA7.x} ${MA7.y}) scale(${MA7.s})`} filter="url(#t2)">
        <Rei id="i2ma7" pre={MANASSES2} pose={pose} vira={0} a={a} piscar={pisca(a, 11)} />
      </g>
      <g transform={`translate(${MA7.x + 10} 1440) scale(1.15)`} filter="url(#t2)"><AltarPedra a={a} fogo={0.55 + 0.05 * Math.sin(a * 5)} /></g>
    </g>
  );
};
const cam7: Plano["cam"] = (a) => {
  const z = ir(a, P7, P8, 1.1, 1.18, lin) + 0.04 * bump(a, M.pior + 0.03, 0.05, 0.5);
  return camT(z, 490, 1010, a, [], 0);
};
const hud7 = (a: number) => (
  <g>
    <Hud20 a={a} />
    <Tag txt="MANASSÉS" x={250} y={640} k={pk(a, M.manasses, 0.32)} tam={58} rot={-5} />
    <Tag txt="O PIOR" x={230} y={745} k={pk(a, M.pior - 0.03, 0.3)} tam={60} rot={4} cor="#fffaf0" fundo="#c8392b" />
    <CarimboRef a={a} de={M.juda} txt="2 RS 21" x={720} y={575} s={0.9} rot={-7} id="i2rs" />
  </g>
);

// ---- p8 "O filho dele, Amom, fez igualzinho."
const MA8 = { x: 300, y: 1300, s: 1.32 }, AM8 = { x: 720, y: 1300, s: 1.12 };
const ATRASO = 0.32;
const SEQ_MA: [number, Pose][] = [[P8, POSE.cima], [M.dele - 0.05, POSE.aponta], [M.amom - 0.02, POSE.curva], [M.igual - 0.08, POSE.cima]];
const SEQ_AM: [number, Pose][] = [[P8, POSE.lado], [P8 + 0.25, POSE.cima], [M.dele - 0.05 + ATRASO, POSE.aponta], [M.amom - 0.02 + ATRASO, POSE.curva], [M.igual - 0.08, POSE.cima]];
const cena8 = (a: number) => {
  const pM = poseEm(a, SEQ_MA), pA = poseEm(a, SEQ_AM);
  const sync = a > M.igual - 0.1;
  const [sx, sy] = amassa(a, [M.igual + 0.06], 0.12, 0.3);
  return (
    <g>
      <FundoJuda a={a} id="i2ju8" chao={1320} idolos={1} />
      <g transform={`translate(510 1340) scale(0.8)`} filter="url(#t2)"><AltarPedra a={a} fogo={0.8} /></g>
      <g transform={`translate(${MA8.x} ${MA8.y}) scale(${f1(MA8.s * (sync ? sx : 1))} ${f1(MA8.s * (sync ? sy : 1))})`} filter="url(#t2)">
        <Rei id="i2ma8" pre={MANASSES2} pose={pM} vira={0.35} a={a} piscar={pisca(a, 12)} />
      </g>
      <g transform={`translate(${AM8.x} ${AM8.y}) scale(${f1(AM8.s * (sync ? sx : 1))} ${f1(AM8.s * (sync ? sy : 1))})`} filter="url(#t2)">
        <Rei id="i2am8" pre={AMOM2} pose={pA} vira={-0.35} espelho a={a} idoloS={0.6} piscar={pisca(a, 13)} />
      </g>
    </g>
  );
};
const cam8: Plano["cam"] = (a) => [ir(a, P8, P9, 1.03, 1.1, lin) + 0.03 * bump(a, M.igual, 0.05, 0.4), 510, 1010];
const hud8 = (a: number) => {
  const kIg = pk(a, M.igual - 0.02, 0.32);
  return (
    <g>
      <Hud20 a={a} />
      <Tag txt="AMOM" x={745} y={560} k={pk(a, M.amom - 0.03, 0.3)} tam={60} rot={4} />
      {kIg > 0.01 && (
        <g transform={`translate(545 935) rotate(-4) scale(${f1(kIg)})`}>
          <ellipse rx={110} ry={90} fill={DOURADO} opacity={0.35} filter="url(#bri2)" />
          <rect x={-70} y={-46} width={140} height={34} rx={14} fill={DOURADO} stroke={L} strokeWidth={6} />
          <rect x={-70} y={12} width={140} height={34} rx={14} fill={DOURADO} stroke={L} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

// ================================================================== p9 — a caixinha abre: EXEMPLO ("Não é maldição. É exemplo. Ninguém herda o pecado.")
const abre9 = (a: number) => {
  if (a < HIT_EX - 0.3) return 0.05 + 0.05 * Math.abs(Math.sin(a * 9)) * ir(a, P9, M.maldicao, 0, 1);
  const k = c01(acao(a, HIT_EX - 0.1, 0.05, 1, { prep: 0.2, dur: 0.12, recuo: 0.4, sobra: 0.1, assenta: 0.4 }));
  const fecha = c01(acao(a, M.pecado - 0.12, 0, 1, { prep: 0.12, dur: 0.1, recuo: 0.05, sobra: 0.05, assenta: 0.25 }));
  return k * (1 - fecha);
};
const NUV_T0 = M.ninguem + 0.15, NUV_BATE = M.pecado - 0.02;
/** EXEMPLO fica no ar acima da caixinha (cena) */
const EX_POS: Pt = [640, 880];
const nuvem9 = (a: number): [number, number, number] => {
  const de: Pt = [PF.pai[0] + 120, PF.pai[1] - 330], ate: Pt = [CX2[0] - 60, CX2[1] - 150];
  const k = ir(a, NUV_T0, NUV_BATE, 0, 1, io);
  const [x, y] = lerpP(de, ate, k);
  return [x + 10 * Math.sin(a * 4), y + 12 * Math.sin(a * 5), k];
};
const cena9 = (a: number) => {
  const k = abre9(a);
  const fum = ir(a, M.naoE + 0.05, M.maldicao + 0.1, 0, 1, sai) * (1 - ir(a, HIT_EX - 0.05, HIT_EX + 0.2, 0, 1, lin));
  const brilho = ir(a, HIT_EX - 0.08, HIT_EX + 0.1, 0, 1, sai) * (1 - 0.6 * ir(a, M.ninguem, M.ninguem + 0.6, 0, 1));
  const medo = a > M.maldicao - 0.15 && a < HIT_EX - 0.1;
  const feliz = a >= HIT_EX - 0.1 && a < M.herda;
  const firme = a >= M.herda;
  const [sxB, syB] = amassa(a, [M.pecado + 0.02], 0.2, 0.35);
  const treme = (medo ? Math.sin(a * 46) * 4 : 0) + bump(a, M.pecado, 0.03, 0.3) * Math.sin(a * 60) * 5;
  const pulo = 20 * bump(a, HIT_EX + 0.05, 0.08, 0.35);
  const [nx, ny, nk] = nuvem9(a);
  const some = ir(a, NUV_BATE, NUV_BATE + 0.35, 0, 1, sai);
  const exK = ir(a, HIT_EX - 0.05, HIT_EX + 0.45, 0, 1, sai);
  const caixa = (
    <g>
      <g transform={`translate(${f1(CX2[0] + treme)} ${f1(CX2[1] - pulo)}) scale(${f1(sxB)} ${f1(syB)})`} filter="url(#t2)">
        <CaixaHeranca a={a} abre={k} brilho={0.15 + 0.85 * brilho} s={1.05} />
      </g>
      <g transform={`translate(${CX2[0] + 70} ${f1(CX2[1] - pulo - 97)}) rotate(28)`}><FumacaCaixa k={fum} a={a} /></g>
      {/* EXEMPLO subindo da caixa (fica no ar) */}
      {exK > 0.01 && (
        <g transform={`translate(${f1(lerp(CX2[0], EX_POS[0], exK))} ${f1(lerp(CX2[1] - 120, EX_POS[1], exK))}) scale(${f1(0.3 + 0.7 * exK)}) rotate(${f1(-4 + 2 * Math.sin(a * 2))})`}>
          <ellipse rx={280} ry={100} fill={DOURADO} opacity={0.4} filter="url(#bri2)" />
          <text x={0} y={34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={104} fill={DOURADO} stroke={L} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round" letterSpacing={3}>EXEMPLO</text>
          {[[-240, -60], [230, -70], [-200, 70], [215, 60]].map(([x, y], i) => (
            <path key={i} transform={`translate(${x} ${y}) scale(${f1(0.8 + 0.35 * Math.sin(a * 6 + i))})`} d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill="#fff6d6" stroke={L} strokeWidth={2.4} />
          ))}
        </g>
      )}
      {/* a nuvem PECADO vindo do pai e batendo na tampa */}
      {a > NUV_T0 - 0.2 && (
        <g transform={`translate(${f1(nx)} ${f1(ny)}) scale(${f1(1.3 * ir(a, NUV_T0 - 0.2, NUV_T0 + 0.1, 0, 1, sai) * (1 - 0.15 * nk))})`} filter="url(#t2)">
          <NuvemPecado a={a} some={some} />
        </g>
      )}
    </g>
  );
  const paiSurpreso = (a > HIT_EX - 0.1 && a < M.ninguem) || a > M.pecado;
  return (
    <SalaPaiFilho a={a} id="i2pf9" caixa={caixa} filDy={-pulo}
      pai={{ expr: paiSurpreso ? "surpresa" : "doce", vira: 0.4, olhar: [7, a > HIT_EX ? -4 : 4], incl: 4, maoE: [-70, -62], maoD: a > NUV_T0 && a < M.pecado ? [100, -150] : [70, -62],
        reacao: a > M.pecado && a < M.pecado + 0.6 }}
      fil={{ expr: medo ? "medo" : feliz ? "ri" : firme ? "firme" : "surpresa", vira: firme ? -0.3 : 0, olhar: medo ? [0, 9] : firme ? [-8, -2] : [0, -8], orelha: medo ? 0.5 : 0,
        maoE: maoCaixa(-62), maoD: maoCaixa(62), reacao: medo }} />
  );
};
const cam9: Plano["cam"] = (a) => {
  const perto: Cam = [1.5, 660, 1150], aberto: Cam = [1.1, 590, 1080];
  if (a < M.ninguem - 0.1) return camT(ir(a, P9, M.ninguem - 0.1, 1.46, 1.54, lin) + 0.05 * bump(a, HIT_EX, 0.05, 0.5), perto[1], perto[2], a, [HIT_EX], 20);
  const c = camPara(a, M.ninguem - 0.1, M.ninguem + 0.5, [1.54, perto[1], perto[2]], aberto);
  return camT(c[0] + 0.04 * ir(a, M.ninguem + 0.5, P10, 0, 1, lin), c[1], c[2], a, [M.pecado + 0.02], 8);
};
const hud9 = (a: number) => {
  const kM = pk(a, M.maldicao - 0.04, 0.3);
  const risco = ir(a, M.maldicao + 0.5, M.maldicao + 0.8, 0, 1, sai);
  const saiM = ir(a, HIT_EX - 0.05, HIT_EX + 0.25, 0, 1, io);
  return (
    <g>
      <Hud20 a={a} />
      {kM > 0.01 && saiM < 1 && (
        <g transform={`translate(${f1(540 - 300 * saiM)} ${f1(570 - 120 * saiM)}) rotate(${f1(-3 - 30 * saiM)}) scale(${f1(kM * (1 - 0.5 * saiM))})`} opacity={1 - saiM}>
          <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={96} fill={BRILHO_MALDICAO} stroke={L} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>MALDIÇÃO</text>
          {risco > 0 && <path d={`M-215 10 L${f1(-215 + 430 * risco)} ${f1(10 - 30 * risco)}`} stroke="#c8392b" strokeWidth={16} strokeLinecap="round" />}
        </g>
      )}
      <Clarao a={a} t={HIT_EX} cor="#fff3cc" op={0.55} />
    </g>
  );
};

// ================================================================== p10 — casa de hoje à noite: o pai grita com a TV e o filhote imita ("Mas todo mundo aprende em casa.")
const PA10 = { x: 540, y: 1400, s: 1.9 }, SF10 = { x: 760, y: 1400 }, FH10 = { x: 750, y: 1268, s: 1.3 };
const grito = (a: number, t: number) => c01(acao(a, t, 0, 1, { prep: 0.14, dur: 0.12, recuo: 0.1, sobra: 0.15, assenta: 0.3 }));
const cena10 = (a: number) => {
  const gP = Math.max(0.55, grito(a, M.todo - 0.06));
  const sacP = Math.sin(a * 22) * 10 * gP;
  const puloP = 30 * bump(a, M.todo + 0.06, 0.1, 0.3) + 24 * bump(a, M.casa + 0.04, 0.1, 0.3);
  const gF = grito(a, M.aprende - 0.06);
  const sacF = Math.sin(a * 22) * 10 * gF;
  const puloF = 24 * bump(a, M.aprende + 0.06, 0.1, 0.3) + 24 * bump(a, M.casa + 0.04, 0.1, 0.3);
  return (
    <g>
      <Sala20 a={a} hora={0.06} chao={1400} janela={[880, 640]} abajur={null} id="i2sa10" />
      {/* luz azul da TV e luz quente do abajur */}
      <ellipse cx={240} cy={1050} rx={520} ry={600} fill="#7fd3ff" opacity={0.16 + 0.04 * Math.sin(a * 9)} filter="url(#nev2)" />
      <g transform={`translate(${SF10.x} ${SF10.y})`} filter="url(#t2)"><Sofa20 parte="fundo" w={440} /></g>
      {/* filhote em pé no sofá, imitando */}
      <g transform={`translate(${FH10.x} ${f1(FH10.y - puloF)}) scale(${FH10.s})`} filter="url(#t2)">
        <OvelhaFam id="i2fh10" papel="filhote" expr={gF > 0.3 ? "fala" : "surpresa"} boca={gF > 0.3 ? 1 : undefined} vira={-0.45} olhar={gF > 0.3 ? [-8, -2] : [-9, 2]}
          maoE={lerpP([-70, -62], [-112 + sacF * 0.3, -220 + sacF], gF)} maoD={lerpP([70, -62], [80, -120], gF)} incl={-6 * gF}
          objFrente={<Brava a={a} k={gF} incl={-6 * gF} />} piscar={gF < 0.3 && pisca(a, 16)} />
      </g>
      <g transform={`translate(${SF10.x} ${SF10.y})`} filter="url(#t2)"><Sofa20 parte="frente" w={440} /></g>
      {/* TV à esquerda */}
      <g transform="translate(200 1400)" filter="url(#t2)"><TV20 a={a} id="i2tv10" /></g>
      {/* o pai gritando com a TV */}
      <g transform={`translate(${PA10.x} ${f1(PA10.y - puloP)}) scale(${PA10.s})`} filter="url(#t2)">
        <OvelhaFam id="i2pa10" papel="pai" expr="fala" boca={1} vira={-0.45} olhar={[-9, -2]}
          maoE={lerpP([-96, -150], [-112 + sacP * 0.3, -220 + sacP], gP)} maoD={[80, -120]} incl={-6 * gP}
          objFrente={<Brava a={a} k={1} incl={-6 * gP} />} />
      </g>
    </g>
  );
};
const cam10: Plano["cam"] = (a) => [ir(a, P10, FIM_ITEM2, 1.04, 1.14, lin) + 0.025 * bump(a, M.casa, 0.05, 0.35), 500, 1070];
const hud10 = (a: number) => (
  <g>
    <Hud20 a={a} />
    <Letreiro9 a={a} de={M.aprende - 0.05} linhas={["APRENDE EM CASA"]} destaque="EM CASA" y={560} tam={90} id="i2L10" />
  </g>
);

// ================================================================== lista de planos
export const PLANOS_ITEM2: Plano[] = [
  { de: P1, cam: cam1, cena: cena1, hud: hud1 },
  { de: P2, xfade: 0.26, cam: cam2, cena: cena2, hud: hud2 },
  { de: P3, xfade: 0.2, cam: cam3, cena: cena3, hud: hud3 },
  { de: P4, xfade: 0.2, cam: cam4, cena: cena4, hud: hud4 },
  { de: P5, xfade: 0.2, cam: cam5, cena: cena5, hud: hud5 },
  { de: P6, xfade: 0.22, cam: cam6, cena: cena6, hud: (a) => <Hud20 a={a} /> },
  { de: P7, xfade: 0.26, cam: cam7, cena: cena7, hud: hud7 },
  { de: P8, xfade: 0.22, cam: cam8, cena: cena8, hud: hud8 },
  { de: P9, xfade: 0.26, cam: cam9, cena: cena9, hud: hud9 },
  { de: P10, xfade: 0.26, cam: cam10, cena: cena10, hud: hud10 },
];

/** efeitos sonoros do item 2 (instante exato da ação) */
export const SFX_ITEM2: { t: number; sfx: string; forca?: number }[] = [
  { t: M.dois, sfx: "brilho", forca: 0.5 },
  { t: M.verdade, sfx: "pop", forca: 0.35 },
  { t: M.ditado, sfx: "carimbo", forca: 0.6 },
  { t: M.esse + 0.06, sfx: "pop", forca: 0.4 },
  { t: M.uva, sfx: "pop", forca: 0.3 },
  { t: AZEDO + 0.02, sfx: "tum", forca: 0.45 },
  { t: SACO_CAI, sfx: "baque", forca: 0.7 },
  { t: HIT_PARE, sfx: "carimbo", forca: 1 },
  { t: SACO_SOBE + 0.05, sfx: "whoosh", forca: 0.55 },
  { t: SACO_PAI, sfx: "baque", forca: 0.8 },
  { t: M.manasses, sfx: "tum", forca: 0.55 },
  { t: M.pior + 0.05, sfx: "vento", forca: 0.5 },
  { t: M.juda, sfx: "carimbo", forca: 0.7 },
  { t: M.amom, sfx: "pop", forca: 0.35 },
  { t: M.igual - 0.02, sfx: "sino", forca: 0.55 },
  { t: M.maldicao - 0.05, sfx: "vento", forca: 0.4 },
  { t: HIT_EX, sfx: "brilho", forca: 1 },
  { t: M.pecado, sfx: "porta_bate", forca: 0.7 },
  { t: P10 + 0.15, sfx: "multidao", forca: 0.35 },
  { t: M.aprende, sfx: "pop", forca: 0.4 },
];
