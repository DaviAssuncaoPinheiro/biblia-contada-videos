// Planos do ep. 15 — item 2 "Agar: o odre dela tava vazio, o de Deus não" (Gn 21:14-19) e o pedido de comentário.
import React from "react";
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { ABRAAO2, ANJO2, Pao2 } from "../../estilo/v2/pessoa2";
import { Brilhos, camEntre, Em, Impacto, ir, mola, passo } from "../04-como-vai-ser-o-ceu/kit";
import { Interroga } from "../07-juizo-final/fx";
import { BalaoComentario } from "../08-o-que-deus-nao-pode/elenco";
import { Halo, Tit, Toque } from "../14-trombetas-nao-sao-o-fim/elenco";
import { boca, ET, Escuro, F, k01, H, OndaVoz, Ov, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { AGAR, AGUA, bocaOdre, Calor, CREME, Flecha, ISMAEL, Lagrima, Odre, Poco, Sentenca, VERM } from "./elenco";
import { Moita } from "./cenas";
import { olhoPs, Voa } from "./planos1";
import { T, palavra as w, WORDS } from "./tempos";

type P2 = [number, number]; export type { P2 as P2b };
const ts = (b: string) => WORDS.words.filter((x) => x.block === b).map((x) => x.start);
export const M2_ = {
  agar: w("I2a", "Agar"), mandada: w("I2a", "Mandada"), casa: w("I2a", "casa"), filho: w("I2a", "filho"), so: w("I2a", "Só"), pao: w("I2a", "pão"), odre: w("I2a", "odre"), agua: w("I2a", "água"),
  deserto: w("I2b", "deserto"), aguaB: w("I2b", "água"), acabou: w("I2b", "acabou"),
  deixou: w("I2c", "deixou"), menino: w("I2c", "menino"), arbusto: w("I2c", "arbusto"), sentou: w("I2c", "sentou"), pra: w("I2c", "pra"), longe: w("I2c", "longe"), morrer: w("I2c", "morrer"), chorou: w("I2c", "chorou"), alto: w("I2c", "alto"),
  odreD: w("I2d", "odre"), vazio: w("I2d", "vazio"), deD: w("I2d", "de"), deus: w("I2d", "Deus"), nao: w("I2d", "não"),
  anjo: w("I2e", "anjo"), chamou: w("I2e", "chamou"), ceu: w("I2e", "céu"),
  medo: w("D1", "medo"), nao1: w("D1", "Não"), deusD: w("D1", "Deus"), ouviu: w("D1", "ouviu"), meninoD: w("D1", "menino"),
  abriu: w("I2f", "abriu"), olhos: w("I2f", "olhos"), tinha: w("I2f", "Tinha"), poco: w("I2f", "poço"), ali: w("I2f", "ali"), tava: w("I2f", "Tava"), tempo: w("I2f", "tempo"), todo: w("I2f", "todo"),
  voce: w("M1", "Você"), chorouM: w("M1", "chorou"), escreve: w("M1", "Escreve"), eu: w("M1", "eu"), ja: w("M1", "já"), fica: w("M1", "fica"), proxima: w("M1", "próxima"), sentenca: w("M1", "sentença"), morte: w("M1", "morte"),
};
const M = M2_;

/** duna na frente (esconde as pernas: personagem "sentado") */
const Duna: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 700 }) => (
  <path d={`M${x - w / 2} ${y + 200} C${x - w / 2 + 60} ${y + 10} ${x - w * 0.2} ${y - 20} ${x} ${y - 16} C${x + w * 0.2} ${y - 20} ${x + w / 2 - 60} ${y + 10} ${x + w / 2} ${y + 200} Z`} fill="#efd29b" stroke="#3b2416" strokeWidth={4} strokeLinejoin="round" />
);
/** menino deitado (cabeça pra esquerda); origem = meio do corpo no chão */
const MeninoDeitado: React.FC<{ a: number; x: number; y: number; s?: number; expr?: "triste" | "olhos-fechados" | "chora" | "sorri" }> = ({ a, x, y, s = 1, expr = "olhos-fechados" }) => (
  <Em x={x} y={y}><g transform={`translate(${110 * s} ${-60 * s}) rotate(-90)`}><Ps id="ism_d" a={a} x={0} y={0} s={0.72 * s} {...ISMAEL} expr={expr} olho={[0, 10]} /></g></Em>
);

/** primeira cena do item 2 (também é a volta da pausa): Agar mandada embora do acampamento com o filho */
export const cenaCasa = (a: number) => {
  const sai = k01(a, M.mandada, M.filho + 0.6);
  const x = 900 + 640 * sai;
  const anda = a > M.mandada && a < M.filho + 0.6;
  return (
    <>
      <F n="acampamento" />
      <S_>
        <Ps id="ab18" a={a} x={430} y={1000} s={1.45} {...ABRAAO2} expr="triste" olho={[16, 6]} maoE={[-66, -128]} maoD={a > M.mandada ? [90, -200] : [66, -128]} />
        <Ps id="ism18" a={a} k={4} x={x - 220} y={1090 - (anda ? passo(a, 2.6) * 14 : 0)} s={1.2} {...ISMAEL} expr="triste" olho={[-14, 0]} maoD={[90, -170]} />
        <Ps id="ag18" a={a} x={x} y={1100 - (anda ? passo(a, 2.2) * 14 : 0)} s={1.75} {...AGAR} expr={a > M.mandada ? "triste" : "calmo"} lagrima={sai} olho={anda ? [-16, 4] : [-10, 0]} incl={anda ? 4 : 0} maoE={[-90, -150]} maoD={[66, -128]} />
      </S_>
    </>
  );
};

export const PLANOS2: Plano[] = [
  // ============ ITEM 2 · AGAR ============
  // 18 · "Agar. Mandada embora de casa com o filho pequeno."
  { de: T.I2a - 0.02, cam: (a) => camEntre(a, M.mandada, M.filho + 0.6, [1.0, 900, 540], [1.05, 1100, 560]), cena: cenaCasa },
  // 19 · "Só com um pão e um odre de água."
  {
    de: M.so - 0.15, cam: (a) => camEntre(a, M.so - 0.15, M.agua + 0.4, [1.3, 1100, 620], [1.38, 1100, 600], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.pao + 0.05, M.odre + 0.05], 10, 0.25),
    cena: (a) => (
      <>
        <F n="acampamento" />
        <S_>
          <Ps id="ag19" a={a} x={1100} y={1100} s={1.75} {...AGAR} expr="triste" lagrima={0.6} olho={[0, 10]} maoE={[-100, -236]} maoD={[100, -236]}
            objE={a > M.pao - 0.05 ? <g transform={`scale(${1.3 * pk(a, M.pao - 0.05, 0.3)})`}><Pao2 /></g> : undefined}
            objD={a > M.odre - 0.05 ? <g transform={`translate(10 30) scale(${0.42 * pk(a, M.odre - 0.05, 0.3)}) rotate(${Math.sin(a * 3) * 6})`}><Odre cheio={1} /></g> : undefined} />
          <Impacto a={a} de={M.pao} x={925} y={680} r={80} />
          <Impacto a={a} de={M.odre} x={1275} y={690} r={80} />
        </S_>
      </>
    ),
  },
  // 20 · "No deserto, a água do odre acabou."
  {
    de: T.I2b - 0.1, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const vira = k01(a, M.aguaB - 0.1, M.acabou);
      const cheio = 1 - 0.9 * k01(a, M.aguaB, M.acabou + 0.5);
      const gota = (a - (M.acabou + 0.05)) / 0.6;
      return (
        <>
          <F n="deserto" />
          <S_>
            <Calor a={a} x={960} y={900} />
            <Ps id="ism20" a={a} k={4} x={560} y={1080} s={1.2} {...ISMAEL} expr="triste" olho={[16, -10]} maoE={[-40, -200]} maoD={[66, -128]} />
            <Ps id="ag20" a={a} x={1040} y={1100} s={1.75} {...AGAR} expr={a > M.acabou ? "triste" : "calmo"} olho={[8, -22]} maoE={[-66, -128]} maoD={[ir(a, M.aguaB - 0.1, M.acabou, 96, 40), ir(a, M.aguaB - 0.1, M.acabou, -176, -300)]}
              objD={<g transform={`rotate(${180 * vira}) translate(10 30) scale(0.42)`}><Odre cheio={cheio} /></g>} />
            {gota > 0 && gota < 1 && <Em x={1100} y={500 + 380 * gota * gota} s={0.32}><Lagrima /></Em>}
            <Impacto a={a} de={M.acabou + 0.65} x={1100} y={900} r={50} n={6} />
          </S_>
        </>
      );
    },
  },
  // 21 · "Ela deixou o menino debaixo de um arbusto,"
  {
    de: T.I2c - 0.1, cam: push(1.05, 1.1, 800, 640),
    cena: (a) => (
      <>
        <F n="deserto" />
        <S_>
          <Calor a={a} x={960} y={900} op={0.25} />
          <MeninoDeitado a={a} x={560} y={1010} s={1.3} expr="olhos-fechados" />
          <Moita x={520} y={1020} s={1.5} />
          <Ps id="ag21" a={a} x={1060} y={1110} s={1.75} {...AGAR} expr="chora" lagrima={1} olho={[-16, 14]} incl={8} maoE={[-90, -120]} maoD={[30, -150]} />
        </S_>
      </>
    ),
  },
  // 22 · "sentou longe pra não ver ele morrer…" — a distância de um tiro de flecha (Gn 21:16)
  {
    de: M.sentou - 0.15, cam: (a) => camEntre(a, M.sentou, M.longe + 0.6, [1.0, 960, 560], [0.98, 960, 560]),
    cena: (a) => {
      const t0 = M.longe - 0.1, t1 = M.longe + 0.7;
      const pos = (t: number) => { const [x, y, an] = arco(t, t0, t1, [520, 800], [1380, 820], 260, Easing.inOut(Easing.quad)); return [x, y, an] as [number, number, number]; };
      const [fx, fy, fa] = pos(Math.min(a, t1));
      return (
        <>
          <F n="deserto" />
          <S_>
            <MeninoDeitado a={a} x={380} y={950} s={0.85} />
            <Moita x={350} y={960} s={0.95} />
            <Ps id="ag22" a={a} x={1500} y={1080} s={1.6} esp {...AGAR} expr="chora" lagrima={1} olho={[0, 14]} incl={10} maoE={[-30, -262]} maoD={[30, -262]} />
            <Duna x={1500} y={900} w={760} />
            {a > t0 && <path d={Array.from({ length: 30 }, (_, i) => { const tt = t0 + (Math.min(a, t1) - t0) * (i / 29); const [x, y] = pos(tt); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ")} stroke="#3b2416" strokeWidth={5} strokeDasharray="14 16" fill="none" strokeLinecap="round" opacity={0.6} />}
            {a > t0 && <Em x={fx} y={fy} rot={fa}><Flecha /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("1 TIRO DE FLECHA", M.longe + 0.7, 960, 330, 60, -2, COR.verm)}</H>,
  },
  // 23 · "e chorou alto."
  {
    de: M.chorou - 0.2, cam: (a) => camEntre(a, M.chorou - 0.2, M.alto + 0.5, [1.6, 1400, 520], [1.75, 1400, 500], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.chorou, M.alto], 14, 0.35),
    cena: (a) => (
      <>
        <F n="deserto" />
        <S_>
          <Escuro k={0.15} cor="#7a4a2b" />
          <Ps id="ag23" a={a} x={1400} y={1080} s={1.6} esp {...AGAR} expr="clama" lagrima={1} olho={[0, -12]} incl={-6} maoE={[-70, -200]} maoD={[70, -200]} />
          <Duna x={1400} y={900} w={900} />
          <g transform="translate(1470 560) rotate(-40)"><Toque a={a} de={M.chorou} ate={M.alto + 0.6} cor={VERM} s={0.9} /></g>
          <g transform="translate(1330 560) rotate(-140)"><Toque a={a} de={M.chorou + 0.1} ate={M.alto + 0.6} cor={VERM} s={0.9} /></g>
          {[0, 1, 2, 3].map((i) => { const k = ((a - M.chorou) * 1.6 + i / 4) % 1; return a > M.chorou ? <Em key={i} x={1400 + (i % 2 ? 50 : -50) + (i % 2 ? 1 : -1) * k * 40} y={600 + k * 220} s={0.28} op={1 - k}><Lagrima /></Em> : null; })}
        </S_>
      </>
    ),
  },
  // 24 · "O odre dela tava vazio."
  {
    de: T.I2d - 0.1, cam: push(1.0, 1.08, 960, 600), filtro: () => "saturate(0.55)",
    tremor: (a) => tremor(a, [M.vazio + 0.1], 10, 0.3),
    cena: (a) => (
      <>
        <F n="deserto" />
        <S_>
          <Em x={960} y={760} rot={-78}><g transform={`scale(${1 + 0.1 * (amassa(a, [M.vazio + 0.1], 0.2)[0] - 1)})`}><Odre s={1.9} cheio={0} /></g></Em>
          <Impacto a={a} de={M.vazio + 0.1} x={960} y={880} r={140} />
          <PopIn a={a} t={M.vazio + 0.1} x={1300} y={420} rot={8}><Tit x={0} y={0} t="0%" tam={130} cor="#6f6a7a" /></PopIn>
        </S_>
      </>
    ),
  },
  // 25 · "O de Deus, não." — o odre de Deus cheio das lágrimas dela
  {
    de: M.deD - 0.15, cam: (a) => camEntre(a, M.deD - 0.15, M.nao + 0.6, [1.08, 960, 560], [1.0, 960, 540], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.nao], 16, 0.35),
    cena: (a) => {
      const [bx, by] = bocaOdre(2.0);
      return (
        <>
          <F n="ep14/gloria" />
          <S_>
            <Halo x={960} y={560} r={400 + 80 * pk(a, M.nao, 0.5)} op={0.9} />
            <Em x={960} y={600} rot={Math.sin(a * 1.4) * 3}><Odre s={2.0} luz={1} /></Em>
            {[0, 1, 2, 3].map((i) => <Voa key={i} a={a} t0={M.deD - 0.1 + i * 0.25} t1={M.deD + 0.6 + i * 0.25} p0={[300 + i * 460, 1150]} p1={[960 + bx, 600 + by]} h={160} s={0.7} />)}
            <QuadroImpacto a={a} t={M.nao} x={960} y={560} r={360} />
            <PopIn a={a} t={M.nao} x={1450} y={300} rot={6}><Tit x={0} y={0} t="100%" tam={130} cor={VERM} /></PopIn>
            <Brilhos a={a} pts={a > M.nao ? [[620, 340, 18], [1300, 640, 16], [700, 760, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 26 · "Um anjo chamou do céu:" e D1 "Que você tem, Agar? Não tenha medo. Deus ouviu o menino." (Gn 21:17)
  {
    de: T.I2e - 0.1, cam: (a) => camEntre(a, T.I2e, T.D1 + 0.5, [1.0, 960, 540], [1.04, 1040, 500]),
    cena: (a) => {
      const ouve = a > M.ouviu - 0.1;
      return (
        <>
          <F n="deserto" />
          <S_>
            <Halo x={1300} y={420} r={360 * k01(a, M.anjo - 0.1, M.anjo + 0.4)} op={0.9} />
            <OndaVoz a={a} x={1300} y={330} ts={ts("D1")} r={220} />
            <PopIn a={a} t={M.anjo - 0.05} x={1300} y={720}><Ps id="an26" a={a} x={0} y={Math.sin(a * 1.6) * 8} s={1.35} {...ANJO2} expr={a > T.D1 ? "fala" : "clama"} boca={boca(a, "D1")} olho={[-16, 14]} maoE={a > M.chamou && a < T.D1 + 0.3 ? [-40, -270] : [-104, -196]} maoD={a > M.chamou && a < T.D1 + 0.3 ? [40, -270] : [104, -196]} /></PopIn>
            <MeninoDeitado a={a} x={170} y={1010} s={0.7} />
            <Moita x={150} y={1020} s={0.8} />
            {ouve && <g transform="translate(200 860) rotate(-35)"><Toque a={a} de={M.ouviu - 0.1} ate={M.meninoD + 0.8} cor="#edbd4f" s={1.2} /></g>}
            <Ps id="ag26" a={a} x={720} y={1080} s={1.6} {...AGAR} expr={a < T.D1 ? "chora" : a < M.medo + 0.3 ? "espanto" : "calmo"} lagrima={a < M.medo ? 1 : 0} olho={[18, -22]} maoE={[-66, -128]} maoD={a > M.medo ? [66, -128] : [40, -200]} />
            <Duna x={720} y={900} w={800} />
          </S_>
        </>
      );
    },
  },
  // 27 · "E Deus abriu os olhos dela."
  {
    de: T.I2f - 0.1, cam: (a) => camEntre(a, T.I2f, M.olhos + 0.5, [1.9, 960, 520], [2.05, 960, 500], Easing.out(Easing.cubic)),
    cena: (a) => {
      const abre = k01(a, M.abriu, M.olhos + 0.3);
      return (
        <>
          <F n="deserto" />
          <S_>
            <g opacity={abre}><Raios cx={960} cy={420} de={0} ate={360} n={40} r0={120} r1={700} op={0.4} achata={1} seed={4} cor="#f0c768" /></g>
            <Ps id="ag27" a={a} x={960} y={1080} s={1.6} {...AGAR} expr={abre > 0.3 ? "espanto" : "olhos-fechados"} olho={[0, 0]} maoE={[-66, -128]} maoD={[66, -128]} />
            <Duna x={960} y={900} w={800} />
            <Escuro k={0.5 * (1 - abre)} />
            <Brilhos a={a} pts={abre > 0.6 ? [[900, 590, 12], [1030, 590, 12]] : []} />
          </S_>
        </>
      );
    },
  },
  // 28 · "Tinha um poço de água ali. Tava lá o tempo todo."
  {
    de: M.tinha - 0.15, cam: (a) => camEntre(a, M.tinha - 0.15, M.poco + 0.3, [1.6, 760, 560], [1.0, 960, 540], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.poco + 0.05], 14, 0.3),
    cena: (a) => {
      const enche = k01(a, M.tava, M.todo + 0.3);
      const feliz = a > M.tava;
      return (
        <>
          <F n="deserto" />
          <S_>
            <Em x={1320} y={1040}><Poco s={1.3} luz={0.4 + 0.6 * pk(a, M.poco, 0.5)} a={a} /></Em>
            <QuadroImpacto a={a} t={M.poco + 0.05} x={1320} y={830} r={320} />
            <Ps id="ism28" a={a} k={4} x={feliz ? 600 : 300} y={1090 - (feliz ? Math.abs(Math.sin((a - M.tava) * 6)) * 30 : 0)} s={1.2} {...ISMAEL} expr={feliz ? "sorri" : "triste"} olho={[18, -6]} maoE={feliz ? [-90, -230] : [-66, -128]} maoD={feliz ? [90, -230] : [66, -128]} />
            <Ps id="ag28" a={a} x={960} y={1100} s={1.65} {...AGAR} expr={feliz ? "sorri" : "espanto"} olho={[18, -4]} maoE={[-66, -128]} maoD={[110, -170]}
              objD={<g transform="translate(14 30) scale(0.42)"><Odre cheio={enche} /></g>} />
            {feliz && [0, 1, 2].map((i) => { const k = ((a - M.tava) * 1.2 + i / 3) % 1; return <Em key={i} x={1150 - k * 60} y={820 - k * 40} s={0.22} op={1 - k}><Lagrima cor={AGUA} /></Em>; })}
            <Brilhos a={a} pts={feliz ? [[1200, 680, 16], [1460, 720, 14], [900, 620, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 29 · "Você já chorou escondido de todo mundo? Escreve aqui: eu já. E fica, que a próxima mudou uma sentença de morte."
  {
    de: T.M1 - 0.12, cam: push(1.0, 1.05, 1000, 540),
    tremor: (a) => tremor(a, [M.ja, M.morte + 0.1], 12, 0.25),
    cena: (a) => {
      const fica = k01(a, M.fica - 0.1, M.fica + 0.3);
      return (
        <>
          <F n="ep14/ceuClaro" />
          <S_>
            <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.45} />
            <Ov a={a} x={380} y={1150} s={2.15} expr={a < M.escreve ? "triste" : "fala"} lagrima={a < M.escreve ? 1 : 0} boca={boca(a, "M1")} olho={a > M.escreve ? [16, 4] : [0, 0]} maoE={[-70, -80]} maoD={a > M.escreve ? [126, -120] : [100, -180]} />
            <g transform={`translate(${-120 * fica} ${-60 * fica}) scale(${1 - 0.3 * fica})`}>
              <PopIn a={a} t={M.eu - 0.05} x={1100} y={480} rot={-5}><BalaoComentario txt="EU JÁ" tam={170} /></PopIn>
            </g>
            {a > M.escreve && a < M.fica && <g transform={`translate(1100 ${790 + Math.sin(a * 8) * 14})`} stroke="#3b2416" strokeWidth={5} strokeLinejoin="round"><path d="M-26 -90 L26 -90 L26 0 L64 0 L0 76 L-64 0 L-26 0 Z" fill={VERM} /></g>}
            {a > M.proxima - 0.1 && (
              <g>
                <Halo x={1520} y={560} r={260} op={0.8} />
                <Em x={1520} y={560} s={0.6 * (0.8 + 0.2 * mola(a, M.proxima - 0.1, { damping: 10, stiffness: 220 }))} rot={5}><Sentenca txt="MORTE" k={k01(a, M.proxima - 0.1, M.sentenca)} /></Em>
                <PopIn a={a} t={M.morte + 0.1} x={1790} y={280} rot={8}><Interroga s={1.4} /></PopIn>
              </g>
            )}
          </S_>
        </>
      );
    },
  },
];
void Rastro; void olhoPs; void H;
