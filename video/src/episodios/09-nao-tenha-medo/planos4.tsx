// Planos do ep. 9 — item 5 "O disfarçado" (2Co 11:14; Gl 1:8) e o final (Lc 2:10-11, comentários, EU QUERO, segue).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, Em, Impacto, ir, mola, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { k01, pk, PopIn, Txt } from "../07-juizo-final/fx";
import { ANJO, Asas, Livro, PAULO, Pergaminho } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Aviao, BalaoComentario, Estrela4, Navegador } from "../08-o-que-deus-nao-pode/elenco";
import { Raios } from "../../estilo/pecas";
import { Clarao, ET, F, H, Ondas, Ov, Plano, Ps, push, S_ } from "./comum";
import { CartaSer, Disfarcado, HomemLinho, PASTOR, QuadroAnjinho, Querubim, Roda, Serafim } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M4_ = {
  quinto: w("I5a", "quinto."), perigoso: w("I5a", "perigoso."),
  seis: w("I5b", "seis"), asas: w("I5b", "asas,"), quatro: w("I5b", "quatro"), rostos: w("I5b", "rostos,"), olhos: w("I5b", "olhos"), fogo: w("I5b", "fogo."), bonito: w("I5b", "bonito."),
  paulo: w("I5c", "Paulo"), corintios: w("I5c", "Coríntios"), proprio: w("I5c", "próprio"), satanas: w("I5c", "Satanás"), disfarca: w("I5c", "disfarça"), luz: w("I5c", "luz."),
  galatas: w("I5d", "Gálatas:"), mesmo: w("I5d", "mesmo"), ceu: w("I5d", "céu"), outro: w("I5d", "outro"), evangelho: w("I5d", "evangelho,"), naoA: w("I5d", "não"), aceitar: w("I5d", "aceitar."),
  mostra: w("I5e", "mostra"), deus: w("I5e", "Deus"), naoB: w("I5e", "não"), brilho: w("I5e", "brilho."), concorda: w("I5e", "concorda"), palavra: w("I5e", "Palavra."),
  pastores: w("F1", "pastores"), apavorados: w("F1", "apavorados."), disse: w("F1", "disse:"),
  temais: w("D3", "temais."), boa: w("D3", "boa"), alegria: w("D3", "alegria."), hoje: w("D3", "Hoje"), salvador: w("D3", "Salvador."),
  cinco: w("F2", "cinco"), comenta: w("F2", "Comenta"), numero: w("F2", "número."), manda: w("F2", "manda"), bebe: w("F2", "bebê"),
  quero: w("F3", "quero,"), direct: w("F3", "direct."), segue: w("F3", "Segue"),
};
const M = M4_;

/** chamas pequenas (os "olhos de fogo") */
const Chamas2: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {[-60, 60].map((x, i) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <ellipse cx={0} cy={10} rx={50} ry={30} fill="#fffaf0" stroke={COR.tinta} strokeWidth={5} />
        <path d={`M0 30 C-34 10 -26 -30 0 ${-80 - Math.sin(a * 20 + i) * 8} C26 -30 34 10 0 30 Z`} fill="#f2a63a" stroke={COR.tinta} strokeWidth={4} />
        <path d={`M0 22 C-14 10 -10 -14 0 ${-40 - Math.sin(a * 20 + i) * 6} C10 -14 14 10 0 22 Z`} fill="#fbe7a6" />
      </g>
    ))}
  </g>
);

export const PLANOS4: Plano[] = [
  // ================================================================ ITEM 5 · O DISFARÇADO
  // 44 · "E o quinto. O mais perigoso." — virada; a carta dourada, a sombra treme
  {
    de: T.I5a - 0.12, virada: true, cam: (a) => camEntre(a, T.I5a, M.perigoso + 0.4, [1.0, 960, 540], [1.3, 960, 560], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="breu" />
        <S_>
          <Em x={960} y={500} s={1.4}><CartaSer n={5} dourada a={a} /></Em>
          {a > M.perigoso && <Brilhos a={a} pts={[[760, 300, 26], [1160, 340, 22], [1120, 700, 20]]} />}
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.perigoso], 14, 0.4),
  },
  // 45 · "Esse não tem seis asas, nem quatro rostos, nem olhos de fogo."
  {
    de: T.I5b - 0.1, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => (
      <>
        <F n="breu" />
        <S_>
          <PopIn a={a} t={M.seis - 0.15} x={420} y={560} s={0.42}><Serafim a={a} rosto={1} pes={1} bat={Math.sin(a * 8) * 12} /></PopIn>
          <PopIn a={a} t={M.quatro - 0.15} x={960} y={760} s={0.42}><Querubim rostos={4} asas={1} /></PopIn>
          <PopIn a={a} t={M.olhos - 0.15} x={1500} y={520} s={1.2}><Chamas2 a={a} /></PopIn>
          <Xis a={a} de={M.asas + 0.1} cx={420} cy={520} tam={300} sw={20} />
          <Xis a={a} de={M.rostos + 0.1} cx={960} cy={560} tam={300} sw={20} />
          <Xis a={a} de={M.fogo + 0.05} cx={1500} cy={500} tam={300} sw={20} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("SEIS ASAS? NÃO", M.seis, 420, 860, 54, -2)}{ET("4 ROSTOS? NÃO", M.quatro, 960, 900, 54, 2)}{ET("OLHOS DE FOGO? NÃO", M.olhos, 1500, 860, 54, -2)}</H>,
  },
  // 46 · "Ele é bonito." — a figura de luz, sorridente
  {
    de: M.bonito - 0.35, cam: push(1.08, 1.0, 1100, 500),
    cena: (a) => (
      <>
        <F n="patio" />
        <S_>
          <Em x={1100} y={900} s={1.45 * (0.85 + 0.15 * mola(a, M.bonito - 0.2))}><Disfarcado a={a} sombra={0} /></Em>
          <Brilhos a={a} pts={[[880, 280, 26], [1340, 330, 22], [1300, 560, 18], [860, 600, 20]]} />
        </S_>
        <Clarao a={a} t={M.bonito - 0.15} dur={0.4} cor="#fff6d8" />
      </>
    ),
    hud: () => <H>{ET("BONITO", M.bonito, 560, 300, 90, -4, COR.verm)}</H>,
  },
  // 47 · "Paulo avisa, em Segunda Coríntios onze: o próprio Satanás se disfarça de anjo de luz." — a sombra não bate
  {
    de: T.I5c - 0.1, cam: (a) => camEntre(a, M.proprio - 0.2, M.disfarca + 0.2, [1.0, 960, 540], [1.35, 1300, 820], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="patio" />
        <S_>
          <Ps id="paulo" a={a} {...PAULO} x={420} y={940} s={1.15} expr={a > M.paulo ? "fala" : "calmo"} olho={[16, -6]} maoE={[-70, -150]} maoD={a > M.paulo + 0.2 ? [170, -260] : [70, -120]} dedoD={a > M.paulo + 0.2} />
          <Em x={1150} y={880} s={1.3}><Disfarcado a={a} sombra={ir(a, M.disfarca - 0.05, M.disfarca + 0.5, 0, 1, Easing.inOut(Easing.cubic))} treme={k01(a, M.disfarca, M.disfarca + 0.3)} /></Em>
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.disfarca + 0.3], 10, 0.35),
    hud: () => <H>{ET("SE DISFARÇA DE ANJO DE LUZ", M.disfarca - 0.1, 960, 180, 64, -2, COR.verm)}<Carimbo texto="2CO 11:14" de={q(M.corintios)} /></H>,
  },
  // 48 · "E escreveu aos Gálatas: mesmo que um anjo do céu anuncie outro evangelho, não é pra aceitar."
  {
    de: T.I5d - 0.1, cam: push(1.0, 1.05, 1060, 520),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          <Ps id="paulo" a={a} {...PAULO} x={560} y={1010} s={1.1} expr="calmo" olho={[16, 10]} maoE={[-70, -130]} maoD={[140 + Math.sin(a * 14) * 8, -150]} />
          <Em x={1160} y={470} s={1.0}><Pergaminho linhas={["AINDA QUE UM ANJO DO CÉU", "VOS ANUNCIE OUTRO", "EVANGELHO…"]} mostra={ir(a, M.mesmo - 0.1, M.evangelho + 0.6, 0, 1)} w={900} /></Em>
        </S_>
      </>
    ),
    hud: () => <H>{ET("NÃO ACEITE", M.naoA - 0.05, 1160, 820, 84, -4, COR.verm)}<Carimbo texto="GL 1:8" de={q(M.galatas)} /></H>,
  },
  // 49 · "Ou seja: o que mostra se vem de Deus não é o brilho. É se concorda com a Palavra." — a Bíblia ilumina, o brilho falso se apaga
  {
    de: T.I5e - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const luz = k01(a, M.deus - 0.3, M.deus + 0.3);
      const apaga = k01(a, M.brilho - 0.05, M.brilho + 0.5);
      return (
        <>
          <F n="patio" />
          <S_>
            {luz > 0 && <path d={`M520 520 L${1100 + 200 * luz} 300 L${1100 + 200 * luz} 940 Z`} fill="#fff3c4" opacity={0.45 * luz} />}
            <Em x={1220} y={880} s={1.3}><Disfarcado a={a} sombra={1} apaga={apaga} expr={apaga > 0.5 ? "surpresa" : "sorriso"} /></Em>
            <Em x={480} y={520} s={1.4} rot={-8}><Livro aberto={1} brilho={0.6 + 0.4 * luz} /></Em>
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.brilho], 10, 0.3),
    hud: () => <H>{ET("NÃO É O BRILHO", M.naoB - 0.1, 1220, 170, 66, -2)}{ET("É A PALAVRA", M.concorda - 0.1, 480, 840, 80, 3, COR.verm)}</H>,
  },

  // ================================================================ FINAL
  // 50 · "E os pastores apavorados do começo? O anjo disse:"
  {
    de: T.F1 - 0.1, cam: push(1.06, 1.0, 960, 600),
    cena: (a) => (
      <>
        <F n="campoNoite" />
        <S_>
          {[0, 1, 2].map((i) => (
            <Ps key={i} id={`pas${i}`} a={a} k={i} {...PASTOR(i)} x={[620, 960, 1300][i] + Math.sin(a * 40 + i) * 2} y={960} s={1.05} rot={[28, -22, 34][i]} esp={i === 1}
              expr="medo" olho={[0, -14]} maoE={[-110, -300]} maoD={[110, -300]} />
          ))}
        </S_>
      </>
    ),
    hud: () => <H>{ET("LEMBRA DELES?", T.F1 + 0.2, 960, 200, 76, -3, COR.verm)}<Carimbo texto="LC 2:9" de={q(M.apavorados)} /></H>,
  },
  // 51 · "Não temais. Eu vos trago boa notícia de grande alegria. Hoje vos nasceu o Salvador."
  {
    de: T.D3 - 0.08, cam: (a) => camEntre(a, T.D3, M.salvador + 0.6, [1.0, 960, 520], [1.08, 1100, 520]),
    cena: (a) => {
      const sobe = (i: number) => ir(a, M.temais + i * 0.15, M.temais + 0.9 + i * 0.15, 1, 0, Easing.out(Easing.cubic));
      return (
        <>
          <F n="campoGloria" />
          <S_>
            <Em x={960} y={520} s={0.9}><Asas abre={1} /><Ps id="anjo" a={a} {...ANJO} x={0} y={0} expr={a > M.boa ? "sorriso" : "fala"} maoE={[-130, -260]} maoD={[130, -260]} /></Em>
            <Ondas a={a} x={960} y={250} ts={[T.D3, M.boa, M.hoje]} r={220} />
            {[0, 1, 2].map((i) => (
              <Ps key={i} id={`pas${i}`} a={a} k={i} {...PASTOR(i)} x={[480, 1440, 1720][i]} y={1000} s={0.95} rot={[28, -22, 34][i] * sobe(i)} esp={i === 1}
                expr={a > M.alegria ? "choro-alegre" : "espanto"} olho={[0, -16]} maoE={[-110, -260]} maoD={[110, -260]} />
            ))}
            {a > M.salvador - 0.1 && <g>
              <Brilho cx={1360} cy={480} rx={260} ry={260} cor="#fff3c4" op={0.9 * k01(a, M.salvador - 0.1, M.salvador + 0.3)} />
              <Em x={1360} y={460} s={pk(a, M.salvador - 0.1) * 1.6}><Estrela4 r={44} /></Em>
            </g>}
          </S_>
          <Clarao a={a} t={T.D3 + 0.05} dur={0.5} cor="#ffe9a8" />
        </>
      );
    },
    hud: () => <H>{ET("NÃO TEMAIS", T.D3, 960, 120, 76, -2)}{ET("BOA NOTÍCIA DE GRANDE ALEGRIA", M.boa - 0.1, 960, 860, 58, 2, COR.verm)}<Carimbo texto="LC 2:10-11" de={q(M.boa)} /></H>,
  },
  // 52 · "Qual desses cinco você não sabia? Comenta o número."
  {
    de: T.F2 - 0.1, cam: push(1.0, 1.04, 960, 520),
    cena: (a) => {
      const kb = mola(a, M.comenta - 0.05, { damping: 10, stiffness: 240 });
      const it: [number, React.ReactNode, number][] = [
        [300, <Serafim key="s" a={a} rosto={1} pes={1} bat={Math.sin(a * 8) * 10} />, 0.26],
        [630, <Querubim key="q" rostos={4} asas={1} />, 0.26],
        [960, <Roda key="r" r={150} gira={a * 30} olhos={1} vira={a * 2} />, 0.62],
        [1290, <HomemLinho key="h" a={a} corpo={0.6} rosto={0.6} olhos={1} />, 0.48],
        [1620, <Disfarcado key="d" a={a} sombra={1} />, 0.42],
      ];
      return (
        <>
          <F n="breu" />
          <S_>
            {it.map(([x, el, s], i) => (
              <PopIn key={i} a={a} t={T.F2 + 0.1 + i * 0.16} x={x} y={i === 2 ? 470 : i === 0 ? 470 : 640} s={s}>{el}</PopIn>
            ))}
            {it.map(([x], i) => a > T.F2 + 0.1 + i * 0.16 && <Txt key={`n${i}`} x={x} y={200} t={String(i + 1)} tam={110} cor={i === 4 ? COR.verm : "#f6ecd0"} rot={[-4, 3, -2, 4, -3][i]} />)}
            {a > M.comenta - 0.05 && <Em x={960} y={800}><g transform={`scale(${(2 - kb) * 0.85}) rotate(-2)`}><BalaoComentario txt="COMENTA O NÚMERO" tam={80} /></g></Em>}
            <QuadroImpacto a={a} t={M.comenta} x={960} y={800} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.comenta], 12, 0.3),
  },
  // 53 · "E manda pra quem ainda acha que anjo é bebê de asinha." — o aviãozinho sai do quadro
  {
    de: M.manda - 0.3, cam: push(1.0, 1.05, 960, 520),
    cena: (a) => {
      const chega = M.manda + 1.3;
      const [px, py] = arco(a, M.manda, chega, [1240, 640], [2100, 120], 200, Easing.inOut(Easing.cubic));
      const [sx, sy] = amassa(a, [M.manda], 0.25);
      return (
        <>
          <F n="galeria" />
          <S_>
            <Em x={760} y={460} s={0.56}><QuadroAnjinho a={a} /></Em>
            <Ov a={a} x={1440} y={1040} s={1.3} ss={[sx, sy]} expr="ri" olho={[-16, -10]} maoE={[-80, -150]} maoD={a > M.manda - 0.1 && a < M.manda + 0.5 ? [160, -280] : [80, -150]} />
            {a > M.manda && a < chega && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, M.manda, chega, [1240, 640], [2100, 120], 200, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > M.manda && a < chega && <Em x={px} y={py} rot={-20} s={0.8}><Aviao /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA QUEM ACHA", M.manda - 0.1, 1360, 180, 60, 3)}{ET("QUE ANJO É ASSIM", M.bebe - 0.6, 1360, 320, 60, -2, COR.verm)}</H>,
  },
  // 54 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — fica até o fim
  {
    de: T.F3 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
    cena: (a) => {
      const kb = mola(a, M.quero - 0.05, { damping: 10, stiffness: 240 });
      const livro = mola(a, M.segue - 0.05, { damping: 11, stiffness: 200 });
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            <g transform={`rotate(${a * 3} 960 500)`}><Raios cx={960} cy={500} de={0} ate={360} n={60} r0={300} r1={1100} op={0.35} achata={1} seed={8} /></g>
            {a > M.quero - 0.05 && a < M.segue && <Em x={960} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.9}) rotate(-3)`}><BalaoComentario txt="EU QUERO" tam={150} /></g></Em>}
            {a > M.direct - 0.1 && a < M.segue && <Em x={1500} y={300} rot={-14} s={0.9 * pk(a, M.direct - 0.1, 0.35)}><Aviao /></Em>}
          </S_>
          <S_ tinta={false}>
            {a > M.segue - 0.05 && <Em x={790} y={530}><g transform={`scale(${(2 - livro) * 1})`}>
              <Navegador w={1120} h={720} src="ep8/site/home.png" vista={[300, 0, 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={1620} y={1070} s={1.35} pulo={a > M.segue ? Math.abs(Math.sin((a - M.segue) * 5)) * 30 : 0} expr="ri" olho={[-16, -10]}
              maoE={a > M.segue ? [-150, -280] : [-80, -150]} maoD={a > M.segue ? [140, -300 + Math.sin(a * 10) * 30] : [80, -150]} />
            <QuadroImpacto a={a} t={M.quero} x={960} y={430} r={360} />
            <Impacto a={a} de={M.segue} x={790} y={530} r={160} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quero], 16, 0.35),
    hud: (a) => <H>{a < M.segue && ET("OLHA O SEU DIRECT", M.direct - 0.2, 1460, 160, 60, 3)}</H>,
  },
];
