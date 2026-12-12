// Planos do ep. 14 — final: o "um terço" volta, a chegada, o pedido de envio e o EU QUERO.
import { Easing } from "remotion";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, camEntre, Em, Impacto, ir, mola, passo } from "../04-como-vai-ser-o-ceu/kit";
import { Aviao, BalaoComentario, Navegador } from "../08-o-que-deus-nao-pode/elenco";
import { boca, F, k01, Ov, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { Cora, CREME, Halo, MOCO, Terco, Tit, Toque, Trombeta, VERM, XV } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M4_ = {
  lembra: w("F1", "Lembra"), terco: w("F1", "terço"), deus: w("F1", "Deus"), podia: w("F1", "podia"), tudo: w("F1", "tudo"), levou: w("F1", "Levou"), terco2: w("F1", "terço", 2), porque: w("F1", "Porque"), resto: w("F1", "resto"), ainda: w("F1", "ainda"), tempo: w("F1", "tempo"), voltar: w("F1", "voltar"),
  nao: w("F2", "não"), assustando: w("F2", "assustando"), eDeus: w("F2", "É"), chamando: w("F2", "chamando"), pra: w("F2", "pra"), dele: w("F2", "dele"), ultima: w("F2", "última"), nao2: w("F2", "não", 2), fim: w("F2", "fim"), chegada: w("F2", "chegada"),
  manda: w("F3", "Manda"), quem: w("F3", "quem"), medo: w("F3", "medo"), apocalipse: w("F3", "Apocalipse"), voce: w("F3", "Você"), sabe: w("F3", "sabe"),
  comentou: w("F4", "comentou"), quero: w("F4", "quero"), olha: w("F4", "olha"), direct: w("F4", "direct"), segue: w("F4", "Segue"),
};
const M = M4_;

export const PLANOS4: Plano[] = [
  // 41 · "Lembra do um terço? Deus podia ter levado tudo. Levou um terço. Porque o resto… ainda é tempo pra você voltar."
  {
    de: T.F1 - 0.12, virada: true, cam: (a) => camEntre(a, M.resto - 0.2, M.voltar + 0.6, [1.0, 960, 540], [1.08, 1060, 520]),
    tremor: (a) => tremor(a, [M.tudo, M.terco2], 16, 0.35),
    cena: (a) => {
      const ch = M.terco;
      const [px, py] = arco(a, T.F1 + 0.1, ch, [1470, 200], [1160, 490], 120, Easing.inOut(Easing.cubic));
      const s = ir(a, T.F1 + 0.1, ch, 0.34, 1);
      const k = a < M.podia ? 1 / 3 : a < M.levou ? 1 / 3 + (2 / 3) * k01(a, M.podia, M.tudo) : 1 - (2 / 3) * k01(a, M.levou, M.levou + 0.25);
      const ouro = k01(a, M.resto - 0.05, M.resto + 0.4);
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.4} />
            {ouro > 0 && <Halo x={1160} y={490} r={420 * ouro} op={0.85} />}
            <Em x={px} y={py} s={s * (1 + 0.06 * pk(a, M.terco2, 0.3) * (a < M.terco2 + 0.3 ? 1 : 0))} rot={Math.sin(a * 1.2) * 2}><Terco r={270} k={k} ouro={ouro} /></Em>
            <QuadroImpacto a={a} t={ch} x={1160} y={490} r={360} />
            <PopIn a={a} t={M.tempo - 0.05} x={1100} y={640} rot={-8}><Tit x={0} y={0} t="TEMPO" tam={96} cor={VERM} borda="#f6d77e" /></PopIn>
            <Ov a={a} x={420} y={1160} s={2.2} expr={a > M.ainda ? "doce" : "fala"} boca={boca(a, "F1")} olho={a > M.voltar ? [0, 0] : [16, -8]} maoE={[-70, -80]} maoD={[126, -170]} />
            <Brilhos a={a} pts={a > M.tempo ? [[840, 260, 18], [1500, 300, 18], [1480, 760, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 42 · "A trombeta não é Deus te assustando. É Deus te chamando."
  {
    de: T.F2 - 0.1, cam: push(1.0, 1.06, 960, 540),
    tremor: (a) => tremor(a, [M.chamando], 14, 0.3),
    cena: (a) => {
      const ch = a > M.chamando - 0.03;
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            {ch && <Halo x={1500} y={260} r={380} op={0.9} />}
            <g transform="translate(1820 210) scale(-1 1) rotate(-22) scale(2.2)">
              <Trombeta c={200} />
              <g transform="translate(214 0)"><Toque a={a} de={T.F2} ate={T.F3} cor={ch ? "#edbd4f" : VERM} s={0.8} /></g>
            </g>
            {!ch && <PopIn a={a} t={M.nao - 0.3} x={1080} y={560} rot={-5}><Tit x={0} y={0} t="SUSTO" tam={150} cor="#6f6a7a" /></PopIn>}
            {!ch && <Em x={1080} y={520}><XV k={k01(a, M.assustando + 0.35, M.assustando + 0.65)} r={130} sw={24} /></Em>}
            {ch && <g transform={`translate(1080 520) scale(${2 - mola(a, M.chamando - 0.03, { damping: 9, stiffness: 240 })}) rotate(-5)`}><Tit x={0} y={40} t="CHAMADO" tam={170} cor={VERM} /></g>}
            <QuadroImpacto a={a} t={M.chamando} x={1080} y={500} r={360} />
            <Ov a={a} x={420} y={1150} s={2.15} ss={amassa(a, [M.chamando], 0.14)} expr={ch ? "feliz" : "medo"} orelha={ch ? 0 : 1} olho={[18, -16]} reacao={!ch}
              maoE={ch ? [-70, -80] : [-44, -150]} maoD={ch ? [112, -210] : [44, -150]} />
          </S_>
        </>
      );
    },
  },
  // 43 · "E pra quem é dele, a última não é o fim. É a chegada."
  {
    de: M.pra - 0.25, cam: (a) => camEntre(a, M.chegada - 0.1, M.chegada + 0.8, [1.0, 960, 540], [1.12, 1180, 600], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.chegada + 0.1], 12, 0.3),
    cena: (a) => {
      const ok = a > M.chegada + 0.1;
      const [ox, oy] = ok ? [1130, 1080] : arco(a, M.fim + 0.3, M.chegada + 0.1, [ir(a, M.pra - 0.2, M.fim + 0.3, 180, 780), 1090], [1130, 1080], 150);
      return (
        <>
          <F n="gloria" />
          <S_>
            <Halo x={1400} y={520} r={520} op={0.9} />
            <Ps id="je43" a={a} x={1400} y={1090} s={2.15} {...JESUS2} expr="sorri" olho={[-16, 6]} maoE={ok ? [-112, -150] : [-104, -196]} maoD={ok ? [60, -150] : [104, -196]} />
            <Ov a={a} x={ox} y={oy} s={1.8} expr={ok ? "ri" : "feliz"} olho={[18, -14]} passo={ok ? 0 : Math.sin(a * 15)} pulo={ok ? 0 : passo(a, 4) * 14} maoE={[-90, -150]} maoD={ok ? [120, -170] : [110, -160]} rot={ok ? 0 : 6} />
            <PopIn a={a} t={M.ultima} x={520} y={380} rot={-6}><Tit x={0} y={0} t="FIM" tam={200} cor="#6f6a7a" /></PopIn>
            <Em x={520} y={320}><XV k={k01(a, M.fim, M.fim + 0.3)} r={150} sw={26} /></Em>
            {ok && [0, 1, 2, 3].map((i) => { const k = ((a - M.chegada) * 0.6 + i / 4) % 1; return <g key={i} opacity={1 - k} transform={`translate(${1020 + (i - 1.5) * 110} ${620 - k * 300}) scale(${1 + k * 0.8})`}><Cora /></g>; })}
            <Impacto a={a} de={M.chegada + 0.1} x={1200} y={760} r={160} />
          </S_>
        </>
      );
    },
  },
  // 44 · "Manda esse vídeo pra quem tem medo do Apocalipse. Você sabe quem é."
  {
    de: T.F3 - 0.1, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const chega = M.apocalipse + 0.3;
      const pos = (t: number) => arco(t, M.manda + 0.15, chega, [620, 620], [1380, 640], 300, Easing.inOut(Easing.cubic));
      const [ax, ay] = pos(a);
      const ok = a > chega;
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            <Ps id="am44" a={a} x={1500} y={1110} s={2.0} {...MOCO} expr={ok ? "sorri" : "triste"} olho={[-16, ok ? 0 : 8]} maoE={ok ? [-96, -210] : [-30, -262]} maoD={ok ? [96, -210] : [30, -262]} incl={ok ? 0 : 5} />
            {a > M.manda + 0.15 && !ok && <Rastro a={a} pos={(t) => { const [x, y] = pos(t); return [x, y]; }} larg={30} />}
            {a > M.manda + 0.15 && !ok && <Em x={ax} y={ay} rot={-14} s={1.1}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1380} y={640} r={130} />
            <Ov a={a} x={420} y={1150} s={2.15} expr={a > M.voce ? "doce" : "fala"} boca={boca(a, "F3")} olho={a > M.voce ? [0, 0] : [16, -6]} maoE={[-70, -80]} maoD={a > M.voce ? [100, -120] : [124, -180]} incl={a > M.voce ? 6 : 0} />
            <Brilhos a={a} pts={a > M.sabe ? [[1300, 440, 18], [1700, 500, 16], [1500, 300, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 45 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — igual ao final dos eps. 8/12/13; fica até o fim
  {
    de: T.F4 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
    cena: (a) => {
      const kb = mola(a, M.quero - 0.05, { damping: 10, stiffness: 240 });
      const livro = mola(a, M.segue - 0.05, { damping: 11, stiffness: 200 });
      return (
        <>
          <F n="biblioteca" />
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
