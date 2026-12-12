// Planos do ep. 15 — item 4 "Jesus chorou" (Jo 11:11-35) e final (Ap 21:4), pedido de envio e EU QUERO.
import React from "react";
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { ANJO2, JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, camEntre, Em, Impacto, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Interroga } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Navegador } from "../08-o-que-deus-nao-pode/elenco";
import { Halo, Lapide, Pensa, Relogio, Tit, XV } from "../14-trombetas-nao-sao-o-fim/elenco";
import { boca, ET, Escuro, F, H, k01, OndaVoz, Ov, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { AGAR, Coracao, CREME, DAVI_F, EZEQUIAS, LAZARO, Lagrima, LivroD, Luto, MaoDeus, MARIA_B, MOCA, Odre, Placa, Prateleira, VERM } from "./elenco";
import { olhoOv } from "./planos1";
import { T, palavra as w, WORDS } from "./tempos";

const ts = (b: string) => WORDS.words.filter((x) => x.block === b).map((x) => x.start);
export const M4_ = {
  acha: w("I4a", "acha"), chorar: w("I4a", "chorar"), fe: w("I4a", "fé"), olha: w("I4a", "olha"), jesus: w("I4a", "Jesus"),
  amigo: w("I4b", "amigo"), lazaro: w("I4b", "Lázaro"), morrido: w("I4b", "morrido"), jesusB: w("I4b", "Jesus"), sabia: w("I4b", "sabia"), ressuscitar: w("I4b", "ressuscitar"), poucos: w("I4b", "poucos"), minutos: w("I4b", "minutos"),
  mesmo: w("I4c", "Mesmo"), viu: w("I4c", "viu"), maria: w("I4c", "Maria"), chorando: w("I4c", "chorando"), chorouC: w("I4c", "chorou"), junto: w("I4c", "junto"),
  versiculo: w("I4d", "versículo"), curto: w("I4d", "curto"), biblia: w("I4d", "Bíblia"), jesusD: w("I4d", "Jesus"), chorouD: w("I4d", "chorou"),
  filho: w("I4e", "Filho"), chorouE: w("I4e", "chorou"), sabendo: w("I4e", "sabendo"), final: w("I4e", "final"), feliz: w("I4e", "feliz"), sua: w("I4e", "sua"), lagrima: w("I4e", "lágrima"), nao: w("I4e", "não"), fe2: w("I4e", "fé"), amor: w("I4e", "amor"), dor: w("I4e", "dor"), gente: w("I4e", "gente"),
  sabe: w("F1", "sabe"), fazer: w("F1", "fazer"), deus: w("F1", "Deus"), todas: w("F1", "todas"), lagrimasF: w("F1", "lágrimas"), guardadas: w("F1", "guardadas"), escrito: w("F1", "escrito"), apocalipse: w("F1", "Apocalipse"), quatro: w("F1", "quatro"),
  enxugar: w("D3", "enxugar"), olhos: w("D3", "olhos"), toda: w("D3", "toda"), lagrimaD: w("D3", "lágrima"), naoD: w("D3", "não"), morte: w("D3", "morte"), luto: w("D3", "luto"), choro: w("D3", "choro"), dorD: w("D3", "dor"),
  naoF: w("F2", "Não"), anjo: w("F2", "anjo"), enxugarF: w("F2", "enxugar"), ele: w("F2", "ele"), uma: w("F2", "Uma"), uma2: w("F2", "uma", 2), mesmas: w("F2", "mesmas"), guardou: w("F2", "guardou"),
  manda: w("F3", "Manda"), chorou3: w("F3", "chorou"), semana: w("F3", "semana"), voce: w("F3b", "Você"), sabe3: w("F3b", "sabe"),
  comentou: w("F4", "comentou"), quero: w("F4", "quero"), olha4: w("F4", "olha"), direct: w("F4", "direct"), segue: w("F4", "Segue"),
};
const M = M4_;

/** pedra redonda na porta do túmulo */
const PedraTumulo: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 135 }) => (
  <g transform={`translate(${x} ${y})`} stroke="#3b2416" strokeWidth={5} strokeLinejoin="round">
    <circle r={r} fill="#bfb2a0" />
    <circle r={r * 0.62} fill="none" strokeWidth={3} opacity={0.4} />
    <path d={`M${-r * 0.5} ${-r * 0.3} q20 -10 34 6 M${r * 0.2} ${r * 0.3} q18 -14 36 0`} fill="none" strokeWidth={3} opacity={0.45} />
  </g>
);
/** Lázaro vivo, saindo do túmulo (no balão de pensamento) */
const LazaroVivo: React.FC<{ a: number; s?: number }> = ({ a, s = 0.55 }) => (
  <Ps id="lz" a={a} k={5} x={0} y={150} s={s} {...LAZARO} expr="sorri" maoE={[-112, -300]} maoD={[112, -300]} />
);

export const PLANOS4: Plano[] = [
  // ============ ITEM 4 · JESUS CHOROU ============
  // 40 · "E se ainda acha que chorar é falta de fé… olha Jesus."
  {
    de: T.I4a - 0.12, virada: true, cam: (a) => camEntre(a, M.olha - 0.1, M.jesus + 0.5, [1.0, 960, 540], [1.05, 1100, 520]),
    tremor: (a) => tremor(a, [M.jesus], 12, 0.3),
    cena: (a) => {
      const je = a > M.olha - 0.05;
      return (
        <>
          <F n="ep14/ceuTarde" />
          <S_>
            <g opacity={1 - k01(a, M.olha - 0.1, M.olha + 0.2)}><PopIn a={a} t={M.chorar - 0.15} x={1150} y={380} rot={-3}><Placa linhas={["CHORAR É", "FALTA DE FÉ?"]} w={560} tam={72} cabo={false} /></PopIn></g>
            {je && <Halo x={1300} y={560} r={380 * k01(a, M.olha - 0.05, M.jesus + 0.2)} op={0.9} />}
            <PopIn a={a} t={M.olha - 0.05} x={1300} y={1110}><Ps id="je40" a={a} x={0} y={0} s={2.0} {...JESUS2} expr="calmo" olho={[-16, 4]} maoE={[-66, -128]} maoD={[66, -128]} /></PopIn>
            <Ov a={a} x={420} y={1150} s={2.15} expr={je ? "fala" : "firme"} boca={boca(a, "I4a")} olho={[18, -10]} maoE={[-70, -80]} maoD={je ? [126, -150] : [100, -120]} />
            <QuadroImpacto a={a} t={M.jesus} x={1300} y={640} r={320} />
          </S_>
        </>
      );
    },
  },
  // 41 · "O amigo dele, Lázaro, tinha morrido."
  {
    de: T.I4b - 0.1, cam: push(1.0, 1.06, 1200, 600),
    tremor: (a) => tremor(a, [M.morrido + 0.2], 10, 0.3),
    cena: (a) => {
      const rola = k01(a, M.lazaro, M.morrido + 0.3);
      return (
        <>
          <F n="betania" />
          <S_>
            <Escuro k={0.15 * k01(a, M.lazaro, M.morrido)} cor="#4a3b46" />
            <PedraTumulo x={ir(a, M.lazaro, M.morrido + 0.3, 1660, 1445, Easing.out(Easing.cubic))} y={770} r={140} />
            <g transform={`translate(0 0)`}><path d={`M1560 905 L1700 905`} stroke="#3b2416" strokeWidth={0} /></g>
            <Ps id="mb41" a={a} x={620} y={1100} s={1.6} {...MARIA_B} expr="chora" lagrima={1} incl={8} olho={[16, 10]} maoE={[-30, -262]} maoD={[30, -262]} />
            <Ps id="mt41" a={a} k={5} x={950} y={1090} s={1.5} {...AGAR} tunica="#cf7f66" expr="triste" lagrima={0.8} olho={[16, 6]} maoE={[-66, -128]} maoD={[40, -200]} />
            {rola >= 1 && <Impacto a={a} de={M.morrido + 0.3} x={1445} y={880} r={110} n={6} />}
          </S_>
        </>
      );
    },
  },
  // 42 · "Jesus sabia que ia ressuscitar ele em poucos minutos."
  {
    de: T.I4b + (M.jesusB - T.I4b) - 0.15, cam: push(1.0, 1.05, 1000, 520),
    cena: (a) => (
      <>
        <F n="betania" />
        <S_>
          <PedraTumulo x={1445} y={770} r={140} />
          <PopIn a={a} t={M.sabia - 0.1} x={960} y={360} dur={0.4}>
            <Pensa x={0} y={0} rx={330} ry={230} px={-420} py={300}>
              <g transform="translate(-60 30)"><LazaroVivo a={a} /></g>
              <Brilhos a={a} pts={a > M.ressuscitar ? [[-200, -80, 14], [60, -120, 14]] : []} />
              <PopIn a={a} t={M.poucos - 0.1} x={190} y={-40}><Relogio r={80} k={k01(a, M.poucos, M.minutos + 0.8)} /></PopIn>
            </Pensa>
          </PopIn>
          <Ps id="je42" a={a} x={460} y={1110} s={1.95} {...JESUS2} expr={a > M.ressuscitar ? "sorri" : "calmo"} olho={[16, -16]} maoE={[-66, -128]} maoD={[66, -128]} />
        </S_>
      </>
    ),
  },
  // 43 · "Mesmo assim, viu Maria chorando…" — Maria aos pés dele (Jo 11:32-33)
  {
    de: T.I4c - 0.1, cam: push(1.0, 1.06, 900, 620),
    cena: (a) => (
      <>
        <F n="betania" />
        <S_>
          <PedraTumulo x={1445} y={770} r={140} />
          <Ps id="je43" a={a} x={700} y={1110} s={1.95} {...JESUS2} expr={a > M.chorando ? "triste" : "calmo"} olho={[16, 18]} maoE={[-66, -128]} maoD={a > M.chorando ? [90, -170] : [66, -128]} />
          <Ps id="mb43" a={a} x={1060} y={1230} s={1.6} {...MARIA_B} expr="chora" lagrima={1} incl={-12} olho={[-16, -8]} maoE={[-90, -230]} maoD={[-40, -250]} />
          <path d="M760 1080 C900 1010 1300 1000 1500 1080 L1500 1100 L760 1100 Z" fill="#b7c08e" stroke="#3b2416" strokeWidth={4} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => { const k = ((a - T.I4c) * 1.4 + i / 3) % 1; return <Em key={i} x={1080 + (i % 2 ? 40 : -10)} y={700 + k * 160} s={0.2} op={1 - k}><Lagrima /></Em>; })}
        </S_>
      </>
    ),
  },
  // 44 · "e chorou junto." — close no rosto de Jesus
  {
    de: M.chorouC - 0.3, cam: (a) => camEntre(a, M.chorouC - 0.3, M.junto + 0.6, [2.0, 700, 560], [2.25, 700, 530], Easing.out(Easing.cubic)),
    cena: (a) => {
      const k = k01(a, M.chorouC, M.junto + 0.4);
      return (
        <>
          <F n="betania" />
          <S_>
            <Ps id="je44" a={a} x={700} y={1110} s={1.95} {...JESUS2} expr={k > 0.2 ? "chora" : "triste"} lagrima={k} olho={[0, 12]} maoE={[-66, -128]} maoD={[66, -128]} />
            {k > 0.5 && <Halo x={745} y={560 + 60 * k} r={40} op={0.7} />}
          </S_>
        </>
      );
    },
  },
  // 45 · "É o versículo mais curto da Bíblia: Jesus chorou."
  {
    de: T.I4d - 0.1, cam: (a) => camEntre(a, M.curto - 0.2, M.chorouD + 0.6, [1.0, 960, 540], [1.08, 1040, 600]),
    tremor: (a) => tremor(a, [M.chorouD + 0.1], 16, 0.35),
    cena: (a) => {
      const marca = k01(a, M.curto, M.biblia + 0.4);
      const big = a > M.jesusD - 0.1;
      return (
        <>
          <F n="ep14/ceuClaro" />
          <S_>
            <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.5} />
            <g opacity={1 - 0.75 * k01(a, M.jesusD - 0.1, M.jesusD + 0.2)}>
              <path d="M300 200 L1620 190 L1630 900 L290 910 Z" fill="#fdf6e4" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
              {Array.from({ length: 11 }, (_, i) => {
                const y = 260 + i * 56, curta = i === 6;
                return curta
                  ? <g key={i}><rect x={372} y={y - 26} width={210} height={44} rx={10} fill="#f6d77e" opacity={marca} /><text x={380} y={y + 8} fontFamily="Lon" fontSize={34} fill={VERM}>11:35</text><path d={`M480 ${y} L560 ${y}`} stroke="#3b2416" strokeWidth={5} strokeLinecap="round" /></g>
                  : <path key={i} d={`M380 ${y} L${1500 - ((i * 97) % 220)} ${y}`} stroke="#3b2416" strokeWidth={4} strokeLinecap="round" opacity={0.3} />;
              })}
              <ellipse cx={477} cy={592} rx={150 * marca} ry={50 * marca} fill="none" stroke={VERM} strokeWidth={7} />
              <text x={960} y={160} textAnchor="middle" fontFamily="Lon" fontSize={56} fill="#3b2416">JOÃO 11</text>
            </g>
            {big && <g transform={`translate(960 520) scale(${2 - mola(a, M.jesusD - 0.1, { damping: 9, stiffness: 240 })}) rotate(-4)`}>
              <Tit x={0} y={0} t="JESUS" tam={210} />
              {a > M.chorouD - 0.05 && <Tit x={0} y={200} t="CHOROU." tam={210} cor={VERM} />}
            </g>}
            <QuadroImpacto a={a} t={M.chorouD + 0.1} x={960} y={600} r={420} />
          </S_>
        </>
      );
    },
  },
  // 46 · "Se o Filho de Deus chorou sabendo do final feliz…"
  {
    de: T.I4e - 0.1, cam: push(1.0, 1.05, 960, 520),
    cena: (a) => (
      <>
        <F n="betania" />
        <S_>
          <PedraTumulo x={1445} y={770} r={140} />
          <PopIn a={a} t={M.sabendo - 0.1} x={1050} y={340} dur={0.4}>
            <Pensa x={0} y={0} rx={300} ry={210} px={-470} py={330}>
              <g transform="translate(-40 30)"><LazaroVivo a={a} s={0.5} /></g>
              <PopIn a={a} t={M.feliz - 0.1} x={170} y={-60}><Coracao s={1.6} /></PopIn>
            </Pensa>
          </PopIn>
          <Ps id="je46" a={a} x={460} y={1110} s={1.95} {...JESUS2} expr="chora" lagrima={1} olho={[16, -10]} maoE={[-66, -128]} maoD={[66, -128]} />
        </S_>
      </>
    ),
  },
  // 47 · "a sua lágrima não é falta de fé."
  {
    de: M.sua - 0.3, cam: push(1.0, 1.05, 960, 540),
    tremor: (a) => tremor(a, [M.nao], 14, 0.3),
    cena: (a) => (
      <>
        <F n="ep14/ceuClaro" />
        <S_>
          <PopIn a={a} t={M.sua - 0.25} x={1280} y={420} rot={-3}><Placa linhas={["FALTA", "DE FÉ"]} w={480} tam={92} cabo={false} /></PopIn>
          {a > M.nao && <Em x={1280} y={420}><XV k={k01(a, M.nao, M.nao + 0.3)} r={240} sw={32} /></Em>}
          <Ov a={a} x={520} y={1180} s={2.4} expr={a > M.nao ? "doce" : "chora"} lagrima={1} olho={[16, -8]} maoE={[-70, -80]} maoD={[70, -80]} />
          {a > M.lagrima && <Halo x={olhoOv(520, 1180, 2.4)[0]} y={olhoOv(520, 1180, 2.4)[1] + 30} r={60} op={0.8} />}
        </S_>
      </>
    ),
  },
  // 48 · "É amor. É dor. É gente."
  {
    de: M.amor - 0.3, cam: push(1.0, 1.04, 960, 540),
    tremor: (a) => tremor(a, [M.amor, M.dor, M.gente], 12, 0.28),
    cena: (a) => (
      <>
        <F n="ep14/ceuClaro" />
        <S_>
          <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.4} />
          <PopIn a={a} t={M.amor - 0.05} x={380} y={520}><Coracao s={4.2} /></PopIn>
          <PopIn a={a} t={M.dor - 0.05} x={900} y={520}><Coracao s={4.2} cor="#b9a5b0" racha /></PopIn>
          <PopIn a={a} t={M.gente - 0.05} x={1460} y={760}>
            <g>
              <Ps id="g1" a={a} k={1} x={-200} y={0} s={0.9} {...DAVI_F} expr="sorri" />
              <Ps id="g2" a={a} k={2} x={0} y={-20} s={0.9} {...AGAR} expr="sorri" />
              <Ps id="g3" a={a} k={3} x={200} y={0} s={0.9} {...EZEQUIAS} expr="sorri" />
              <Ov a={a} x={0} y={60} s={0.85} expr="ri" />
            </g>
          </PopIn>
          <QuadroImpacto a={a} t={M.amor} x={380} y={500} r={220} />
          <QuadroImpacto a={a} t={M.dor} x={900} y={500} r={220} />
          <QuadroImpacto a={a} t={M.gente} x={1460} y={560} r={260} />
        </S_>
      </>
    ),
  },

  // ============ FINAL ============
  // 49 · "E sabe o que Deus vai fazer com todas essas lágrimas guardadas?"
  {
    de: T.F1 - 0.12, virada: true, cam: (a) => camEntre(a, T.F1, M.guardadas + 0.6, [1.08, 960, 600], [1.0, 960, 540]),
    cena: (a) => (
      <>
        <F n="ep14/gloria" />
        <S_>
          <Em x={960} y={430}><Prateleira a={a} k={k01(a, T.F1, M.todas + 0.2)} n={7} w={1600} /></Em>
          <Em x={960} y={800}><Prateleira a={a + 1} k={k01(a, M.fazer, M.lagrimasF + 0.2)} n={6} w={1400} /></Em>
          {a > M.guardadas && <PopIn a={a} t={M.guardadas + 0.1} x={1700} y={180} rot={8}><Interroga s={1.4} /></PopIn>}
        </S_>
      </>
    ),
  },
  // 50 · "Tá escrito: Apocalipse vinte e um, quatro."
  {
    de: M.escrito - 0.3, cam: push(1.0, 1.06, 960, 520),
    hud: () => <H>{ET("APOCALIPSE 21:4", M.apocalipse, 1300, 170, 80, -2, COR.verm)}</H>,
    cena: (a) => (
      <>
        <F n="ep14/gloria" />
        <S_>
          <Halo x={960} y={540} r={460} op={0.9} />
          <Em x={960} y={560} s={1.4 * (0.85 + 0.15 * mola(a, M.escrito - 0.25, { damping: 10, stiffness: 200 }))}><LivroD k={k01(a, M.escrito, M.quatro + 0.4)} brilho={1} /></Em>
        </S_>
      </>
    ),
  },
  // 51 · D3 "Ele vai enxugar dos olhos deles toda lágrima."
  {
    de: T.D3 - 0.1, cam: (a) => camEntre(a, T.D3, M.lagrimaD + 0.6, [1.0, 960, 540], [1.12, 860, 560]),
    cena: (a) => {
      const [ex, ey] = olhoOv(760, 1200, 2.6);
      const chega = k01(a, M.enxugar - 0.6, M.enxugar + 0.1);
      const esfrega = a > M.enxugar + 0.1 && a < M.toda + 0.2 ? Math.sin((a - M.enxugar) * 9) * 18 : 0;
      const sai = k01(a, M.lagrimaD + 0.1, M.lagrimaD + 0.8);
      const seco = a > M.olhos;
      return (
        <>
          <F n="ep14/gloria" />
          <S_>
            <OndaVoz a={a} x={1500} y={160} ts={ts("D3")} r={240} />
            <Ov a={a} x={760} y={1200} s={2.6} expr={seco ? "doce" : "chora"} lagrima={seco ? 0 : 1} orelha={seco ? 0 : 0.5} olho={[16, -10]} maoE={[-70, -80]} maoD={[70, -80]} />
            <Em x={ir(a, M.enxugar - 0.6, M.enxugar + 0.1, ex + 900, ex + 6, Easing.out(Easing.cubic)) + esfrega + 600 * sai} y={ir(a, M.enxugar - 0.6, M.enxugar + 0.1, ey - 700, ey + 10, Easing.out(Easing.cubic)) - 500 * sai} s={1.15} op={chega > 0 ? 1 : 0}><MaoDeus /></Em>
            <Brilhos a={a} pts={seco ? [[ex - 40, ey - 60, 16], [ex + 140, ey - 20, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 52 · "E não vai mais existir morte, nem luto, nem choro, nem dor."
  {
    de: M.naoD - 0.2, cam: push(1.0, 1.05, 960, 520),
    tremor: (a) => tremor(a, [M.morte + 0.35, M.luto + 0.35, M.choro + 0.35, M.dorD + 0.35], 10, 0.25),
    cena: (a) => {
      const its: [number, React.ReactNode][] = [[M.morte, <Lapide key="l" s={1.6} />], [M.luto, <g key="u" transform="scale(1.3)"><Luto /></g>], [M.choro, <Lagrima key="c" s={2.2} />], [M.dorD, <Coracao key="d" s={3.2} cor="#b9a5b0" racha />]];
      return (
        <>
          <F n="ep14/gloria" />
          <S_>
            <Halo x={960} y={480} r={560 * k01(a, M.naoD, M.dorD + 0.6)} op={0.6} />
            {its.map(([t, n], i) => (
              <g key={i}>
                <PopIn a={a} t={t - 0.1} x={330 + i * 420} y={500 + (i === 0 ? 70 : 0)}>{n}</PopIn>
                {a > t + 0.3 && <Em x={330 + i * 420} y={480}><XV k={k01(a, t + 0.3, t + 0.55)} r={150} sw={26} /></Em>}
              </g>
            ))}
          </S_>
        </>
      );
    },
  },
  // 53 · "Não é um anjo que vai enxugar."
  {
    de: T.F2 - 0.1, cam: push(1.0, 1.05, 960, 540),
    tremor: (a) => tremor(a, [M.anjo + 0.2], 12, 0.28),
    cena: (a) => (
      <>
        <F n="ep14/gloria" />
        <S_>
          <Ps id="an53" a={a} x={960} y={1110 + Math.sin(a * 1.6) * 6} s={2.0} {...ANJO2} expr={a > M.anjo + 0.2 ? "espanto" : "sorri"} olho={[0, 0]} maoE={[-66, -128]} maoD={[96, -176]}
            objD={<path d="M-10 0 C10 -20 60 -20 80 0 C70 30 30 50 0 40 Z" fill="#fbeed4" stroke="#3b2416" strokeWidth={4} strokeLinejoin="round" />} />
          {a > M.anjo + 0.2 && <Em x={960} y={720}><XV k={k01(a, M.anjo + 0.2, M.anjo + 0.5)} r={300} sw={34} /></Em>}
        </S_>
      </>
    ),
  },
  // 54 · "É ele. Uma por uma." — Jesus enxuga, um por um
  {
    de: M.ele - 0.3, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const fila: [string, number, React.ReactNode][] = [
        ["d", 250, null], ["g", 590, null], ["o", 1330, null], ["e", 1670, null],
      ];
      const seca = (i: number) => a > M.uma - 0.1 + i * 0.28;
      return (
        <>
          <F n="ep14/gloria" />
          <S_>
            <Halo x={960} y={520} r={420} op={0.9} />
            <Ps id="je54" a={a} x={960} y={1060} s={2.0} {...JESUS2} expr="sorri" olho={[a > M.uma ? (a < M.uma + 0.6 ? -16 : 16) : 0, 6]} maoE={[-104, -196]} maoD={[104, -196]} />
            <Ps id="f1" a={a} k={1} x={fila[0][1]} y={1100} s={1.35} {...DAVI_F} expr={seca(0) ? "sorri" : "chora"} lagrima={seca(0) ? 0 : 1} olho={[16, -6]} />
            <Ps id="f2" a={a} k={2} x={fila[1][1]} y={1100} s={1.35} {...AGAR} expr={seca(1) ? "sorri" : "chora"} lagrima={seca(1) ? 0 : 1} olho={[16, -6]} />
            <Ov a={a} x={fila[2][1]} y={1100} s={1.6} expr={seca(2) ? "ri" : "chora"} lagrima={seca(2) ? 0 : 1} olho={[-16, -10]} />
            <Ps id="f4" a={a} k={4} x={fila[3][1]} y={1100} s={1.35} {...EZEQUIAS} expr={seca(3) ? "sorri" : "chora"} lagrima={seca(3) ? 0 : 1} olho={[-16, -6]} />
            {fila.map(([, x], i) => <Impacto key={i} a={a} de={M.uma - 0.1 + i * 0.28} x={x} y={640} r={70} n={6} />)}
            <Brilhos a={a} pts={a > M.uma2 + 0.3 ? [[250, 560, 14], [590, 560, 14], [1330, 640, 14], [1670, 560, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 55 · "As mesmas que ele guardou."
  {
    de: M.mesmas - 0.3, cam: (a) => camEntre(a, M.mesmas - 0.3, M.guardou + 0.8, [1.0, 960, 540], [1.1, 960, 500]),
    cena: (a) => (
      <>
        <F n="ep14/gloria" />
        <S_>
          <g transform={`rotate(${a * 4} 960 260)`}><Raios cx={960} cy={260} de={0} ate={360} n={40} r0={220} r1={1100} op={0.3} achata={1} seed={9} cor="#f0c768" /></g>
          <Halo x={960} y={260} r={300} op={0.95} />
          <Ps id="je55" a={a} x={960} y={1150} s={1.85} {...JESUS2} expr="sorri" olho={[0, -14]} maoE={[-112, -300]} maoD={[112, -300]} />
          <Em x={960} y={250 + Math.sin(a * 1.6) * 8} s={1.1 * (0.85 + 0.15 * mola(a, M.mesmas - 0.2, { damping: 10, stiffness: 200 }))}><Odre luz={1} /></Em>
          {a > M.guardou && Array.from({ length: 8 }, (_, i) => { const k = ((a - M.guardou) * 0.8 + i / 8) % 1; const an = (i / 8) * Math.PI * 2; return <Em key={i} x={960 + Math.cos(an) * 400 * k} y={250 + Math.sin(an) * 260 * k - 60 * k} s={0.3} op={1 - k}><Lagrima luz={1} /></Em>; })}
        </S_>
      </>
    ),
  },
  // 56 · "Manda pra quem chorou escondido essa semana. Você sabe quem é."
  {
    de: T.F3 - 0.1, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const chega = M.semana + 0.35;
      const pos = (t: number) => arco(t, M.manda + 0.15, chega, [620, 620], [1330, 640], 300, Easing.inOut(Easing.cubic));
      const [ax, ay] = pos(a);
      const ok = a > chega;
      return (
        <>
          <F n="quarto" />
          <S_>
            <Ps id="mc56" a={a} x={1500} y={1110} s={1.8} {...MOCA} expr={ok ? "sorri" : "chora"} lagrima={ok ? 0 : 1} olho={ok ? [-16, -4] : [-10, 10]} incl={ok ? 0 : 6} maoE={ok ? [-96, -210] : [-40, -260]} maoD={ok ? [96, -210] : [40, -260]} />
            <path d="M1630 -40 C1560 300 1600 700 1640 1100 L1960 1100 L1960 -40 Z" fill="#9d82b5" stroke="#3b2416" strokeWidth={4} transform={`translate(${ok ? 90 : 0} 0)`} />
            {a > M.manda + 0.15 && !ok && <Rastro a={a} pos={(t) => { const [x, y] = pos(t); return [x, y]; }} larg={30} />}
            {a > M.manda + 0.15 && !ok && <Em x={ax} y={ay} rot={-14} s={1.1}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1330} y={640} r={130} />
            <Ov a={a} x={420} y={1150} s={2.15} expr={a > M.voce ? "doce" : "fala"} boca={boca(a, "F3", "F3b")} olho={a > M.voce ? [0, 0] : [16, -6]} maoE={[-70, -80]} maoD={a > M.voce ? [100, -120] : [124, -180]} incl={a > M.voce ? 6 : 0} />
            <Brilhos a={a} pts={a > M.sabe3 ? [[1200, 420, 18], [1460, 300, 16], [1300, 700, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 57 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — igual ao final do ep. 14; fica até o fim
  {
    de: T.F4 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
    cena: (a) => {
      const kb = mola(a, M.quero - 0.05, { damping: 10, stiffness: 240 });
      const livro = mola(a, M.segue - 0.05, { damping: 11, stiffness: 200 });
      return (
        <>
          <F n="ep14/biblioteca" />
          <S_>
            <g transform={`rotate(${a * 3} 960 500)`}><Raios cx={960} cy={500} de={0} ate={360} n={60} r0={300} r1={1100} op={0.35} achata={1} seed={8} /></g>
            {a > M.quero - 0.05 && a < M.segue && <Em x={960} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.9}) rotate(-3)`}><BalaoComentario txt="EU QUERO" tam={150} /></g></Em>}
            {a > M.direct - 0.1 && a < M.segue && <Em x={1500} y={300} rot={-14} s={0.9 * pk(a, M.direct - 0.1, 0.35)}><Aviao /></Em>}
          </S_>
          <S_ tinta={false}>
            {a > M.segue - 0.05 && <Em x={790} y={530}><g transform={`scale(${2 - livro})`}>
              <Navegador w={1120} h={720} src="ep8/site/home.png" vista={[300, 0, 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={1620} y={1090} s={1.85} pulo={a > M.segue ? Math.abs(Math.sin((a - M.segue) * 5)) * 30 : 0} expr="ri" olho={[-16, -10]}
              maoE={a > M.segue ? [-110, -200] : [-70, -80]} maoD={a > M.segue ? [104, -200 + Math.sin(a * 10) * 20] : [70, -80]} />
            <QuadroImpacto a={a} t={M.quero} x={960} y={430} r={360} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quero], 16, 0.35),
  },
];
void amassa; void Odre; void Escuro; void Tit; void Interroga; void MaoDeus;
