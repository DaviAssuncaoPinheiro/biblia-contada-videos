// Planos do ep. 14 — item 3 "não toca em quem tem o selo de Deus" (Ap 9:1-4; Ef 1:13) e item 4 "a sétima" (Ap 9:20-21; 11:15; 1Co 15:52).
import React from "react";
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { M as MO, Pergaminho2 } from "../../estilo/v2/ovelha2";
import { Arvore2, Flores2 } from "../../estilo/v2/cenario2";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, camEntre, Em, Impacto, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Visto } from "../07-juizo-final/fx";
import { boca, ET, Escuro, F, H, k01, OndaVoz, Ov, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { Anjo, AVO, Chama, Coroa, CREME, Cupula, Dorminhoco, Estrela5, Fumaca, Gafanhoto, Globo, Halo, HOMEM, Lapide, MOCO, MULHER, PAULO, Selo, Tit, Toque, Trombeta, VERM, XV, Zzz } from "./elenco";
import { SeteAnjos } from "./planos1";
import { T, palavra as w, WORDS } from "./tempos";

const L = MO.linha;
const ts = (b: string) => WORDS.words.filter((x) => x.block === b).map((x) => x.start);
export const M3_ = {
  trombetaA: w("I3a", "trombeta"), naoA: w("I3a", "não"), quemA: w("I3a", "quem"), selo: w("I3a", "selo"), deusA: w("I3a", "Deus"),
  abismo: w("I3b", "abismo"), saiu: w("I3b", "saiu"), nuvem: w("I3b", "nuvem"), gafanhotos: w("I3b", "gafanhotos"), ferrao: w("I3b", "ferrão"), escorpiao: w("I3b", "escorpião"),
  receberam: w("I3c", "receberam"), ordem: w("I3c", "ordem"),
  erva: w("D1", "erva"), nem: w("D1", "nem"), arvore: w("D1", "árvore"), so: w("D1", "Só"), naoD: w("D1", "não", 2), seloD: w("D1", "selo"), testa: w("D1", "testa"),
  paulo: w("I3d", "Paulo"), diz: w("I3d", "diz"), seloP: w("I3d", "selo"), quem2: w("I3d", "quem", 2), creu: w("I3d", "creu"), jesus: w("I3d", "Jesus"),
  dele: w("I3e", "dele"), ja: w("I3e", "já"), marcado: w("I3e", "marcado"),
  setima: w("I4a", "sétima"), todo: w("I4a", "todo"), medo: w("I4a", "medo"),
  seis: w("I4b", "Seis"), tocaram: w("I4b", "tocaram"), escrito: w("I4b", "escrito"), sobraram: w("I4b", "sobraram"), naoB: w("I4b", "não"), arrependeram: w("I4b", "arrependeram"),
  alarme: w("I4c", "alarme"), tocou: w("I4c", "tocou"), seisC: w("I4c", "seis"), teve: w("I4c", "teve"), continuou: w("I4c", "continuou"), dormindo: w("I4c", "dormindo"),
  setimo: w("I4d", "sétimo"), tocouD: w("I4d", "tocou"), n1: w("I4d", "não", 1), fogo: w("I4d", "fogo"), n2: w("I4d", "Não", 2), estrela: w("I4d", "estrela"), n3: w("I4d", "Não", 3), ninguem: w("I4d", "ninguém"),
  vozes: w("I4e", "Vozes"), encheram: w("I4e", "encheram"),
  reino: w("D2", "reino"), mundo: w("D2", "mundo"), senhor: w("D2", "Senhor"), cristo: w("D2", "Cristo"), reinar: w("D2", "reinar"), sempre: w("D2", "sempre"),
  ultima: w("I4f", "última"), naoF: w("I4f", "não"), praga: w("I4f", "praga"), coroacao: w("I4f", "coroação"),
  pauloG: w("I4g", "Paulo"), fala: w("I4g", "fala"), trombetaG: w("I4g", "trombeta"), num: w("I4g", "num"), olhos: w("I4g", "olhos"), mortos: w("I4g", "mortos"), ressuscitar: w("I4g", "ressuscitar"),
  voce: w("I4h", "você"), enterrou: w("I4h", "enterrou"), cristoH: w("I4h", "Cristo"), vai: w("I4h", "vai"), levantar: w("I4h", "levantar"), som: w("I4h", "som"),
};
const M = M3_;

/** selo na testa da ovelha (x, y = pés; s = escala da ovelha) */
export const SeloTesta: React.FC<{ a: number; t: number; x: number; y: number; s: number }> = ({ a, t, x, y, s }) => {
  const k = pk(a, t, 0.35);
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y - 204 * s})`}>
      <circle r={16.5 * s * k} fill="#fff3c4" opacity={0.75} />
      <g transform={`scale(${s * k})`}><Selo r={11.5} /></g>
    </g>
  );
};
/** posição de voo de um gafanhoto do enxame */
const voo = (i: number, a: number): [number, number] => [240 + (i % 6) * 290 + Math.sin(a * 3 + i) * 26, 250 + Math.floor(i / 6) * 230 + (i % 2) * 70 + Math.cos(a * 4 + i * 2) * 20];
const Enxame: React.FC<{ a: number; sai?: number; cima?: boolean; n?: number }> = ({ a, sai, cima, n = 12 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const [tx, ty] = voo(i, a);
      const t0 = sai === undefined ? -99 : sai + i * 0.11;
      if (a < t0) return null;
      const [x, y] = sai === undefined ? [tx, ty] : arco(a, t0, t0 + 0.8, [960, 880], [tx, ty], 120, Easing.out(Easing.quad));
      return <Em key={i} x={x} y={y} espelho={tx < 960} s={0.95 + (i % 3) * 0.12}><Gafanhoto a={a + i} cima={cima} /></Em>;
    })}
  </g>
);

export const PLANOS3: Plano[] = [
  // ============ ITEM 3 ============
  // 26 · "Três: a trombeta não toca em quem tem o selo de Deus."
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.05, 960, 560),
    tremor: (a) => tremor(a, [M.selo], 14, 0.3),
    cena: (a) => {
      const sel = a > M.selo - 0.05;
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            <g transform="translate(1800 230) scale(-1 1) rotate(24) scale(1.7)">
              <Trombeta c={200} />
              <g transform="translate(214 0)"><Toque a={a} de={M.trombetaA} ate={T.I3b} s={0.8} /></g>
            </g>
            <Em x={800} y={770}><Cupula rx={360} ry={420} k={k01(a, M.selo - 0.05, M.selo + 0.3)} a={a} /></Em>
            <Ov a={a} x={800} y={1170} s={2.35} ss={amassa(a, [M.selo], 0.12)} expr={sel ? "feliz" : "surpresa"} orelha={sel ? 0 : 0.6} olho={sel ? [0, 0] : [18, -12]} maoE={sel ? [-70, -62] : [-44, -150]} maoD={sel ? [70, -62] : [44, -150]} />
            <SeloTesta a={a} t={M.selo - 0.05} x={800} y={1170} s={2.35} />
            <QuadroImpacto a={a} t={M.selo} x={800} y={690} r={300} />
          </S_>
        </>
      );
    },
  },
  // 27 · "Quinta trombeta. Do abismo saiu uma nuvem de gafanhotos com ferrão de escorpião."
  {
    de: T.I3b - 0.1, cam: (a) => camEntre(a, M.ferrao - 0.3, M.escorpiao + 0.5, [1.0, 960, 540], [1.12, 1200, 480], Easing.inOut(Easing.cubic)),
    tremor: (a) => tremor(a, [M.abismo, M.ferrao], 16, 0.4),
    cena: (a) => (
      <>
        <F n="abismo" />
        <S_>
          <Em x={960} y={880}><Fumaca a={a} de={M.abismo - 0.2} alt={560} larg={150} n={12} cor="#8d8996" vel={0.3} /></Em>
          <Enxame a={a} sai={M.saiu} />
          <g>
            <Anjo id="a27" a={a} x={420} y={650} s={0.95} tk={a < M.abismo ? k01(a, T.I3b - 0.1, T.I3b + 0.15) : 1 - k01(a, M.abismo, M.abismo + 0.4)} toque={[T.I3b + 0.15, M.abismo - 0.15]} />
          </g>
          {a > M.ferrao - 0.25 && (
            <g>
              <PopIn a={a} t={M.ferrao - 0.25} x={1320} y={520} rot={-8}><Gafanhoto a={a} s={3.6} /></PopIn>
              <Brilhos a={a} pts={a > M.ferrao ? [[1050, 250, 22]] : []} cor="#fff" />
            </g>
          )}
        </S_>
      </>
    ),
  },
  // 28 · "Mas eles receberam uma ordem:"
  {
    de: T.I3c - 0.1, cam: push(1.0, 1.04, 960, 500),
    cena: (a) => (
      <>
        <F n="abismo" />
        <S_>
          <Halo x={960} y={-40} r={520 * k01(a, T.I3c, M.receberam + 0.3)} op={0.95} />
          <Enxame a={a} cima />
          <g transform={`translate(960 ${ir(a, M.receberam - 0.2, M.ordem, -200, 470, Easing.out(Easing.back(1.2)))}) rotate(${Math.sin(a * 2) * 2})`}>
            <path d="M-290 -110 L290 -104 L284 110 L-284 104 Z" fill="#f6e8c6" stroke={L} strokeWidth={6} strokeLinejoin="round" />
            <circle cx={-290} cy={0} r={26} fill="#ecd9b4" stroke={L} strokeWidth={5} /><circle cx={288} cy={0} r={26} fill="#ecd9b4" stroke={L} strokeWidth={5} />
            <Tit x={0} y={48} t="ORDEM" tam={150} cor={VERM} borda="#f6e8c6" />
          </g>
        </S_>
      </>
    ),
  },
  // 29 · (voz) "Não toquem na erva, nem em árvore nenhuma. Só em quem não tem o selo de Deus na testa."
  {
    de: T.D1 - 0.1, cam: (a) => camEntre(a, M.so - 0.3, M.so + 0.5, [1.0, 960, 540], [1.1, 960, 620], Easing.inOut(Easing.cubic)),
    tremor: (a) => tremor(a, [M.seloD + 0.25], 14, 0.3),
    cena: (a) => {
      const sel = a > M.seloD - 0.05;
      const bate = M.seloD + 0.25;
      return (
        <>
          <F n="campo" />
          <S_>
            <Halo x={960} y={-20} r={420} op={0.95} />
            <OndaVoz a={a} x={960} y={40} ts={ts("D1")} r={260} />
            <Arvore2 id="t29a" x={300} y={890} s={1.7} seed={3} /><Arvore2 id="t29b" x={1640} y={900} s={1.8} seed={7} />
            <PopIn a={a} t={M.erva} x={600} y={880}><Visto s={1.4} /></PopIn>
            <PopIn a={a} t={M.arvore} x={300} y={600}><Visto s={1.5} /></PopIn>
            <PopIn a={a} t={M.arvore + 0.25} x={1640} y={590}><Visto s={1.5} /></PopIn>
            <Em x={960} y={760}><Cupula rx={270} ry={320} k={k01(a, M.seloD - 0.05, M.seloD + 0.25)} a={a} /></Em>
            <Ov a={a} x={960} y={1060} s={1.85} expr={sel ? "feliz" : "medo"} orelha={sel ? 0 : 0.8} olho={[0, -16]} maoE={sel ? [-70, -62] : [-44, -150]} maoD={sel ? [70, -62] : [44, -150]} />
            <SeloTesta a={a} t={M.seloD - 0.05} x={960} y={1060} s={1.85} />
            {[0, 1, 2].map((i) => {
              const p0: [number, number] = [520 + i * 440, 250 + (i % 2) * 60], alvo: [number, number] = [960 + (i - 1) * 250, 500 + Math.abs(i - 1) * 110];
              const [x, y] = a < bate ? arco(a, M.so + 0.2 + i * 0.1, bate, p0, alvo, 40, Easing.in(Easing.quad)) : arco(a, bate, bate + 0.7, alvo, [p0[0] + (i - 1) * 500, -200], 80, Easing.out(Easing.quad));
              return <Em key={i} x={x + Math.sin(a * 5 + i) * 10} y={y} espelho={i === 2} rot={a > bate ? (i - 1) * 60 * k01(a, bate, bate + 0.7) : 0} s={1.2}><Gafanhoto a={a + i} /></Em>;
            })}
            {[0, 1, 2].map((i) => <Impacto key={i} a={a} de={bate} x={960 + (i - 1) * 250} y={500 + Math.abs(i - 1) * 110} r={90} />)}
          </S_>
        </>
      );
    },
  },
  // 30 · "E Paulo diz quem tem esse selo: quem creu em Jesus."
  {
    de: T.I3d - 0.1, cam: push(1.0, 1.05, 960, 540),
    tremor: (a) => tremor(a, [M.creu], 12, 0.3),
    hud: () => <H>{ET("EFÉSIOS 1:13", M.diz, 560, 400, 70, -3, COR.verm)}</H>,
    cena: (a) => (
      <>
        <F n="gloria" />
        <S_>
          <Ps id="pa30" a={a} x={480} y={1100} s={2.0} {...PAULO} expr="fala" boca={boca(a, "I3d")} olho={[14, 0]} maoE={[-66, -128]} maoD={[112, -160]} objD={<g transform="rotate(8)"><Pergaminho2 w={110} h={92} /></g>} />
          <PopIn a={a} t={M.quem2 - 0.1} x={1400} y={1100}><Ps id="je30" a={a} x={0} y={0} s={2.1} {...JESUS2} expr="sorri" maoE={[-104, -196]} maoD={[104, -196]} /></PopIn>
          {a > M.creu - 0.05 && <Halo x={960} y={400} r={220} op={0.9} />}
          <PopIn a={a} t={M.creu - 0.05} x={960} y={400}><Selo r={96} /></PopIn>
          <QuadroImpacto a={a} t={M.creu} x={960} y={400} r={260} />
        </S_>
      </>
    ),
  },
  // 31 · "Se você é dele, você já tá marcado."
  {
    de: T.I3e - 0.1, cam: (a) => camEntre(a, M.marcado - 0.08, M.marcado + 0.15, [1.0, 960, 560], [1.1, 960, 520], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.marcado], 18, 0.4),
    cena: (a) => {
      const mk = a > M.marcado - 0.03;
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            {mk && <Halo x={960} y={560} r={520} op={0.8} />}
            <Ov a={a} x={960} y={1420} s={3.5} ss={amassa(a, [M.marcado], 0.12)} expr={mk ? "ri" : "fala"} boca={boca(a, "I3e")} maoE={[-96, -120]} maoD={[96, -120]} />
            <SeloTesta a={a} t={M.marcado - 0.03} x={960} y={1420} s={3.5} />
            <QuadroImpacto a={a} t={M.marcado} x={960} y={640} r={420} />
            <Brilhos a={a} pts={mk ? [[520, 420, 20], [1420, 380, 18], [1500, 760, 16], [430, 800, 16]] : []} />
          </S_>
        </>
      );
    },
  },

  // ============ ITEM 4 ============
  // 32 · "E a sétima. A que todo mundo tem medo."
  {
    de: T.I4a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 500),
    tremor: (a) => tremor(a, [M.setima], 14, 0.4),
    cena: (a) => {
      const tr = (k: number) => Math.sin(a * 44 + k) * 4 * k01(a, M.todo, M.medo);
      return (
        <>
          <F n="ceuTarde" />
          <S_>
            <g transform={`translate(300 ${ir(a, T.I4a - 0.1, M.setima + 0.2, -260, 330, Easing.out(Easing.cubic))}) rotate(14) scale(4.6)`}><Trombeta c={200} /></g>
            <Escuro k={0.55} cor="#241f33" />
            <Tit x={1500} y={330} t="7ª" tam={260} cor="#f3c24a" borda="#241f33" />
            <Ps id="h32" a={a} x={760 + tr(1)} y={1100} s={1.5} {...HOMEM} expr="espanto" olho={[-10, -10]} maoE={[-30, -262]} maoD={[30, -262]} />
            <Ps id="m32" a={a} x={1420 + tr(2)} y={1100} s={1.45} {...MULHER} expr="espanto" olho={[-14, -10]} maoE={[-66, -128]} maoD={[30, -262]} />
            <Ov a={a} x={1090 + tr(3)} y={1100} s={1.6} expr="medo" orelha={1} olho={[-14, -18]} maoE={[-44, -150]} maoD={[44, -150]} reacao />
          </S_>
        </>
      );
    },
  },
  // 33 · "Seis trombetas tocaram. E tá escrito que os que sobraram… não se arrependeram."
  {
    de: T.I4b - 0.1, cam: (a) => camEntre(a, M.escrito, M.naoB, [1.0, 960, 500], [1.08, 960, 640]),
    tremor: (a) => tremor(a, [M.arrependeram], 12, 0.3),
    hud: () => <H>{ET("APOCALIPSE 9:20", M.escrito, 1500, 600, 64, 3, COR.verm)}</H>,
    cena: (a) => {
      const nao = a > M.naoB - 0.05;
      return (
        <>
          <F n="ceuTarde" />
          <S_>
            {Array.from({ length: 6 }, (_, i) => {
              const t = M.seis + i * 0.22;
              return (
                <g key={i} transform={`translate(${250 + i * 262} ${390 - 30 * pk(a, t, 0.3) * (a < t + 0.3 ? 1 : 0)}) rotate(-28) scale(1.05)`}>
                  <Trombeta c={170} apagada={a < t} />
                  <g transform="translate(184 0)"><Toque a={a} de={t} ate={t + 0.5} s={0.5} /></g>
                </g>
              );
            })}
            {([[HOMEM, 520, "h33"], [MULHER, 960, "m33"], [MOCO, 1400, "o33"]] as const).map(([pre, x, id], i) => (
              <Ps key={id} id={id} a={a} k={i + 2} x={x} y={1120} s={1.75} {...pre} expr={nao ? "firme" : "calmo"} olho={nao ? [(i - 1) * 14, 0] : [0, -10]}
                maoE={nao ? [-56, -290] : [-66, -128]} maoD={nao ? [56, -290] : [66, -128]} incl={nao ? (i - 1) * 6 : 0} />
            ))}
          </S_>
        </>
      );
    },
  },
  // 34 · "O alarme tocou seis vezes. E teve gente que continuou dormindo."
  {
    de: T.I4c - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <S_>
          <rect x={-100} y={-100} width={2200} height={1000} fill="#e9d6b0" />
          <rect x={-100} y={820} width={2200} height={400} fill="#c9a57a" stroke={L} strokeWidth={4} />
          <g stroke={L} strokeWidth={5} strokeLinejoin="round"><rect x={1380} y={170} width={330} height={300} rx={10} fill="#3c4466" /><path d="M1545 170 L1545 470 M1380 320 L1710 320" /><circle cx={1630} cy={245} r={34} fill="#fdf3cf" strokeWidth={3} /></g>
          <Em x={980} y={800} s={1.5}><Dorminhoco a={a} vira={k01(a, M.continuou, M.continuou + 0.45)} /></Em>
          <Em x={800} y={600}><Zzz a={a} /></Em>
          <g transform="translate(120 330) rotate(26) scale(1.5)">
            <Trombeta c={190} />
            <g transform="translate(204 0)"><Toque a={a} de={M.alarme} ate={M.dormindo + 1.2} s={0.7} /></g>
          </g>
          <PopIn a={a} t={M.seisC - 0.05} x={700} y={450} rot={-6}><Tit x={0} y={0} t="6×" tam={190} cor={VERM} borda="#e9d6b0" /></PopIn>
        </S_>
      </>
    ),
  },
  // 35 · "Aí o sétimo anjo tocou. E não caiu fogo. Não caiu estrela. Não morreu ninguém."
  {
    de: T.I4d - 0.1, cam: push(1.0, 1.05, 1000, 540),
    tremor: (a) => tremor(a, [M.tocouD, M.fogo, M.estrela, M.ninguem], 14, 0.35),
    cena: (a) => {
      const itens: [number, number, React.ReactNode][] = [[M.n1, M.fogo, <Chama key="c" a={a} s={2.0} />], [M.n2, M.estrela, <Estrela5 key="e" r={105} />], [M.n3, M.ninguem, <g key="l" transform="translate(0 100)"><Lapide s={1.9} /></g>]];
      return (
        <>
          <F n="gloria" />
          <S_>
            <Anjo id="a35" a={a} x={430} y={1120} s={2.1} tk={k01(a, M.setimo, M.tocouD - 0.1)} toque={[M.tocouD, M.n1 + 0.2]} />
            {itens.map(([t0, tx, el], i) => (
              <g key={i}>
                <PopIn a={a} t={t0 - 0.05} x={1100 + i * 290} y={500} rot={[-6, 4, -3][i]}>{el}</PopIn>
                <Em x={1100 + i * 290} y={500}><XV k={k01(a, tx, tx + 0.3)} r={115} sw={22} /></Em>
              </g>
            ))}
          </S_>
        </>
      );
    },
  },
  // 36 · "Vozes fortes encheram o céu:"
  {
    de: T.I4e - 0.1, cam: (a) => camEntre(a, T.I4e, T.D2, [1.1, 960, 620], [1.0, 960, 540], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.vozes], 16, 0.4),
    cena: (a) => (
      <>
        <F n="gloria" />
        <S_>
          <Halo x={960} y={160} r={520} op={0.95} />
          <OndaVoz a={a} x={960} y={200} ts={[M.vozes, M.vozes + 0.35, M.encheram, M.encheram + 0.4, M.encheram + 0.8, M.encheram + 1.2]} r={420} />
          <SeteAnjos a={a} tem={() => false} expr="clama" />
        </S_>
      </>
    ),
  },
  // 37 · (voz) "O reino do mundo agora é do nosso Senhor e do seu Cristo. E ele vai reinar pra sempre."
  {
    de: T.D2 - 0.1, cam: (a) => camEntre(a, T.D2, M.sempre + 0.6, [1.0, 960, 540], [1.1, 960, 480]),
    tremor: (a) => tremor(a, [M.reinar], 18, 0.4),
    cena: (a) => {
      const cy = ir(a, M.cristo - 0.2, M.reinar, -140, 262, Easing.in(Easing.quad));
      const rei = a > M.reinar;
      return (
        <>
          <F n="gloria" />
          <S_>
            <Halo x={960} y={430} r={480 + 80 * k01(a, M.reinar, M.reinar + 0.5)} op={0.95} />
            <OndaVoz a={a} x={960} y={430} ts={ts("D2")} r={420} />
            <Em x={960} y={1040} s={1 + 0.05 * pk(a, M.mundo, 0.3)}><Globo r={250} id="gl37" /></Em>
            <Ps id="je37" a={a} x={960} y={830} s={1.5} {...JESUS2} expr="sorri" maoE={[-104, rei ? -220 : -160]} maoD={[104, rei ? -220 : -160]} />
            {a > M.cristo - 0.2 && <Em x={960} y={cy} rot={rei ? 0 : -6}><Coroa s={0.86} /></Em>}
            <QuadroImpacto a={a} t={M.reinar} x={960} y={270} r={300} />
            <Brilhos a={a} pts={rei ? [[640, 240, 20], [1280, 220, 20], [760, 520, 14], [1190, 500, 14], [960, 90, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 38 · "A última trombeta não é uma praga. É uma coroação."
  {
    de: T.I4f - 0.1, cam: push(1.0, 1.06, 1000, 540),
    tremor: (a) => tremor(a, [M.coroacao], 20, 0.45),
    cena: (a) => {
      const co = a > M.coroacao - 0.03;
      return (
        <>
          <F n="gloria" />
          <S_>
            {co && <Halo x={1180} y={470} r={420} op={0.9} />}
            <g transform="translate(180 800) rotate(-22) scale(2.8)">
              <Trombeta c={200} />
              <g transform="translate(214 0)"><Toque a={a} de={T.I4f} ate={M.coroacao + 1.2} cor="#edbd4f" s={0.7} /></g>
            </g>
            {!co && <PopIn a={a} t={M.naoF - 0.1} x={1300} y={420} rot={-8}><Gafanhoto a={a} s={2.4} /></PopIn>}
            {!co && <Em x={1300} y={400}><XV k={k01(a, M.praga, M.praga + 0.3)} r={190} sw={28} /></Em>}
            {co && <g transform={`translate(1180 470) scale(${(2.2 - 1.2 * mola(a, M.coroacao - 0.03, { damping: 9, stiffness: 240 })) * 2.6}) rotate(-5)`}><Coroa /></g>}
            <QuadroImpacto a={a} t={M.coroacao} x={1180} y={470} r={440} />
            <Brilhos a={a} pts={co ? [[820, 260, 20], [1560, 300, 20], [1500, 720, 16], [900, 700, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 39 · "E Paulo também fala de uma última trombeta: num piscar de olhos, os mortos vão ressuscitar."
  {
    de: T.I4g - 0.1, cam: push(1.0, 1.05, 960, 560),
    tremor: (a) => tremor(a, [M.mortos], 14, 0.35),
    hud: (a) => (
      <H>
        {ET("1 CORÍNTIOS 15:52", M.fala, 720, 420, 64, -3, COR.verm)}
        {a > M.num - 0.05 && a < M.olhos + 0.4 && (() => { const k = Math.sin(k01(a, M.num - 0.05, M.olhos + 0.4) * Math.PI); return <g fill="#241f33"><rect x={0} y={0} width={1920} height={560 * k} /><rect x={0} y={1080 - 560 * k} width={1920} height={560 * k} /></g>; })()}
      </H>
    ),
    cena: (a) => {
      const res = k01(a, M.mortos + 0.2, M.ressuscitar + 0.5);
      return (
        <>
          <F n="jardim" />
          <S_>
            {res > 0 && <Halo x={960} y={560} r={520 * res} op={0.85} />}
            <g transform="translate(1800 250) scale(-1 1) rotate(-20) scale(1.6)">
              <Trombeta c={200} />
              {a > M.olhos && <g transform="translate(214 0)"><Toque a={a} de={M.olhos + 0.3} ate={M.ressuscitar + 1.4} cor="#edbd4f" s={0.8} /></g>}
            </g>
            {([[MOCO, 700, 900, 0.95, "r1"], [MULHER, 1260, 905, 0.95, "r2"], [HOMEM, 1500, 960, 1.25, "r3"]] as const).map(([pre, x, y, s, id], i) => {
              const k = k01(a, M.mortos + 0.25 + i * 0.2, M.mortos + 0.75 + i * 0.2);
              return k > 0 ? <Ps key={id} id={id} a={a} k={i + 3} x={x} y={y + 70 * (1 - k)} s={s * (0.6 + 0.4 * k)} {...pre} expr="sorri" olho={[0, -14]} maoE={[-104, -260 - 30 * k]} maoD={[104, -260 - 30 * k]} /> : null;
            })}
            <Ps id="pa39" a={a} x={300} y={1100} s={1.75} {...PAULO} expr={a < M.num ? "fala" : "sorri"} boca={boca(a, "I4g")} olho={[16, 0]} maoE={[-66, -128]} maoD={a > M.mortos ? [100, -250] : [112, -160]} objD={a > M.mortos ? undefined : <g transform="rotate(8)"><Pergaminho2 w={110} h={92} /></g>} dedoD={a > M.mortos} />
            <Brilhos a={a} pts={res > 0.9 ? [[700, 460, 16], [1260, 470, 16], [1500, 400, 18]] : []} />
          </S_>
        </>
      );
    },
  },
  // 40 · "Quem você enterrou em Cristo… vai levantar ao som dela."
  {
    de: T.I4h - 0.1, cam: (a) => camEntre(a, M.vai - 0.1, M.som + 0.6, [1.08, 900, 640], [1.0, 960, 540], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.levantar], 12, 0.3),
    cena: (a) => {
      const lv = k01(a, M.vai, M.levantar + 0.4);
      const feliz = a > M.levantar + 0.3;
      const ox = ir(a, M.levantar + 0.3, M.som + 0.6, 600, 880, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="jardim" />
          <S_>
            {lv > 0 && <Halo x={1280} y={600} r={460 * lv} op={0.9} />}
            <Em x={1280} y={920}><Lapide s={2.3} /></Em>
            <Flores2 pts={[[1130, 940, 1.6], [1420, 946, 1.6], [1210, 990, 1.4]]} />
            {lv > 0 && <Ps id="av40" a={a} x={1280} y={1090 + 60 * (1 - lv)} s={1.8 * (0.7 + 0.3 * lv)} {...AVO} expr="sorri" olho={[-16, 0]} maoE={[-104, -196]} maoD={[104, -196]} />}
            <Ov a={a} x={ox} y={1100} s={1.9} expr={feliz ? "ri" : lv > 0 ? "surpresa" : "chora"} orelha={lv > 0 ? 0 : 1} lagrima={lv > 0 ? 0 : 1} olho={[18, lv > 0 ? -10 : 8]} incl={lv > 0 ? 0 : 5}
              maoE={feliz ? [-90, -170] : [-70, -62]} maoD={feliz ? [118, -180] : [70, -62]} passo={feliz && a < M.som + 0.6 ? Math.sin(a * 14) : 0} reacao={lv > 0 && !feliz} />
            <Brilhos a={a} pts={feliz ? [[1040, 420, 18], [1560, 460, 18], [1280, 250, 16]] : []} />
          </S_>
        </>
      );
    },
  },
];
void CREME; void Fumaca; void H;
