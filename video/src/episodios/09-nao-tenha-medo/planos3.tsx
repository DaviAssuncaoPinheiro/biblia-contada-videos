// Planos do ep. 9 — item 3 "Rodas" (Ez 1:15-28) e item 4 "O homem vestido de linho" (Dn 10).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, Nota } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { camEntre, CarimboGrande, Em, Impacto, ir, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { k01, pk } from "../07-juizo-final/fx";
import { CalendarioDias, DANIEL, LINHO, Miguel, POVO, Principe } from "../06-miguel-vs-diabo/elenco";
import { Folhinha } from "../08-o-que-deus-nao-pode/elenco";
import { Clarao, ET, F, Gloria, H, Ondas, Plano, Ps, push, S_, Ate } from "./comum";
import { EZEQUIEL, HomemLinho, MaoLuz, Querubim, Roda } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M3_ = {
  tres: T.I3a, rodas: w("I3a", "rodas."),
  querubim: w("I3b", "querubim,"), ezequiel: w("I3b", "Ezequiel"), roda1: w("I3b", "roda."), roda2: w("I3b", "roda", 2), dentro: w("I3b", "dentro"), outra: w("I3b", "outra"),
  aros: w("I3c", "aros"), altos: w("I3c", "altos"), assustadores: w("I3c", "assustadores."), cheios: w("I3c", "cheios"), olhos: w("I3c", "olhos,"), quatro: w("I3c", "quatro."),
  andavam: w("I3d", "Andavam"), direcao: w("I3d", "direção"), sem: w("I3d", "sem"), virar: w("I3d", "virar."), subiam: w("I3d", "subiam"), querubins: w("I3d", "querubins,"), espirito: w("I3d", "espírito"), rodasE: w("I3d", "rodas."),
  viu: w("I3e", "viu"), caiu: w("I3e", "caiu"), terra: w("I3e", "terra."),
  quatroL: T.I4a, linho: w("I4a", "linho."),
  tresS: w("I4b", "três"), semanas: w("I4b", "semanas"), jejuando: w("I4b", "jejuando."), estava: w("I4b", "Estava"), tigre: w("I4b", "Tigre"), olhou: w("I4b", "olhou"), cima: w("I4b", "cima."),
  homem: w("I4c", "homem"), linho2: w("I4c", "linho,"), cinto: w("I4c", "cinto"), corpo: w("I4c", "corpo"), pedra: w("I4c", "pedra"), rostoL: w("I4c", "rosto"), relampago: w("I4c", "relâmpago,"),
  olhosL: w("I4c", "olhos"), tochas: w("I4c", "tochas"), voz: w("I4c", "voz"), multidao: w("I4c", "multidão."),
  homens: w("I4d", "homens"), viram: w("I4d", "viram"), nada: w("I4d", "nada."), fugiram: w("I4d", "fugiram"), esconderam: w("I4d", "esconderam."),
  forcas: w("I4e", "forças"), caiuD: w("I4e", "caiu"), entao: w("I4e", "Então"), mao: w("I4e", "mão"), tocou: w("I4e", "tocou"), disse: w("I4e", "disse:"),
  temas: w("D2", "temas,"), desde: w("D2", "Desde"), dia: w("D2", "dia,"), palavras: w("D2", "palavras"), ouvidas: w("D2", "ouvidas."), vim: w("D2", "vim"), delas: w("D2", "delas."),
  demora: w("I4f", "demora:"), principe: w("I4f", "príncipe"), resistiu: w("I4f", "resistiu"), vinte: w("I4f", "vinte"), dias: w("I4f", "dias,"), miguel: w("I4f", "Miguel"), ajudar: w("I4f", "ajudar."),
  resposta: w("I4g", "resposta"), saiu: w("I4g", "saiu"), dia1: w("I4g", "dia."), chegou: w("I4g", "chegou"), vigesimo: w("I4g", "vigésimo"),
};
const M = M3_;

/** pedra grande (esconderijo) */
const Rocha: React.FC<{ w: number; h: number; cor?: string }> = ({ w, h, cor = "#a99a86" }) => (
  <path d={`M${-w / 2} 0 C${-w / 2} ${-h * 0.7} ${-w * 0.2} ${-h} 0 ${-h} C${w * 0.3} ${-h} ${w / 2} ${-h * 0.6} ${w / 2} 0 Z`} fill={cor} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
);

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 3 · RODAS
  // 27 · "Três: as rodas." — virada; a roda aparece girando, de olhos fechados
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 520),
    cena: (a) => (
      <>
        <F n="nuvemFogo" />
        <S_>{a > M.rodas - 0.05 && <Em x={960} y={520} s={pk(a, M.rodas - 0.05, 0.45)}><Roda r={300} gira={a * 30} vira={a * 2} olhos={0} /></Em>}</S_>
        <Clarao a={a} t={M.rodas} dur={0.4} cor="#e6fff4" />
      </>
    ),
    tremor: (a) => tremor(a, [M.rodas], 12, 0.35),
  },
  // 28 · "Do lado de cada querubim, Ezequiel viu uma roda. E era como uma roda dentro de outra roda."
  {
    de: T.I3b - 0.1, cam: (a) => camEntre(a, M.dentro - 0.3, M.outra + 0.3, [1.0, 960, 560], [1.7, 1200, 620], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="quebar" />
        <S_>
          <Em x={700} y={980} s={0.62}><Querubim rostos={4} asas={1} bat={Math.sin(a * 3) * 4} /></Em>
          {a > M.roda1 - 0.1 && <Em x={1200} y={760} s={pk(a, M.roda1 - 0.1)}><Roda r={190} gira={a * 30} vira={a * 2.5} olhos={0} cruz={k01(a, M.dentro - 0.1, M.dentro + 0.4)} /></Em>}
          <Ps id="eze" a={a} {...EZEQUIEL} x={1720} y={990} s={0.62} esp expr="espanto" olho={[-16, -10]} maoE={[-80, -150]} maoD={[-150, -300]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("UMA RODA DENTRO DE OUTRA", M.dentro - 0.4, 960, 170, 64, -2, COR.verm)}<Carimbo texto="EZ 1:15-16" de={q(M.roda1)} /></H>,
  },
  // 29 · "Os aros eram altos e assustadores. E cheios de olhos, ao redor das quatro." — os olhos se abrem e olham pra câmera
  {
    de: T.I3c - 0.1, cam: (a) => camEntre(a, T.I3c, M.olhos + 0.8, [1.0, 960, 700], [1.12, 960, 470]),
    cena: (a) => {
      const ol: [number, number] = a < M.quatro ? [Math.sin(a * 2) * 0.8, 0.6] : [0, 0];
      return (
        <>
          <F n="breu" />
          <S_><Em x={960} y={1060}><Roda r={720} gira={a * 6} vira={a} olhos={ir(a, M.cheios - 0.1, M.quatro, 0, 1.25)} ol={ol} cruz={1} brilho={0.4} /></Em></S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quatro], 10, 0.3),
    hud: () => <H>{ET("ALTOS E ASSUSTADORES", M.altos - 0.2, 960, 170, 64, -2)}{ET("CHEIOS DE OLHOS", M.olhos - 0.1, 960, 640, 80, 2, COR.verm)}<Carimbo texto="EZ 1:18" de={q(M.olhos)} /></H>,
  },
  // 30 · "Andavam pra qualquer direção sem virar." — a roda desliza para os lados sem virar
  {
    de: T.I3d - 0.1, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const x = a < M.andavam + 0.5 ? ir(a, M.andavam, M.andavam + 0.5, 960, 1380, Easing.inOut(Easing.cubic)) : a < M.direcao + 0.5 ? ir(a, M.direcao - 0.2, M.direcao + 0.5, 1380, 540, Easing.inOut(Easing.cubic)) : ir(a, M.virar - 0.2, M.virar + 0.3, 540, 960, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="quebar" />
          <S_>
            <Em x={x} y={760}><Roda r={180} gira={a * 30} olhos={1} vira={0} brilho={0.3} /></Em>
            {[[1180, 1460, M.andavam], [740, 440, M.direcao]].map(([x0, x1, t], i) => a > t && <path key={i} d={`M${x0} 520 L${x1} 520 M${x1} 520 l${x1 > x0 ? -40 : 40} -30 M${x1} 520 l${x1 > x0 ? -40 : 40} 30`} stroke={COR.verm} strokeWidth={12} strokeLinecap="round" fill="none" opacity={k01(a, t, t + 0.2)} />)}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SEM VIRAR", M.sem - 0.1, 960, 200, 80, -3, COR.verm)}</H>,
  },
  // 31 · "E subiam junto com os querubins, porque o espírito deles estava nas rodas."
  {
    de: M.subiam - 0.15, cam: (a) => camEntre(a, M.subiam, M.querubins + 0.8, [1.0, 960, 560], [1.0, 960, 420]),
    cena: (a) => {
      const sobe = ir(a, M.subiam - 0.05, M.querubins + 0.6, 0, 360, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="quebar" />
          <S_>
            <Brilho cx={960} cy={600 - sobe} rx={700} ry={500} cor="#fff3c4" op={0.5 * k01(a, M.espirito - 0.2, M.espirito + 0.4)} />
            <Em x={720} y={980 - sobe} s={0.66}><Querubim rostos={4} asas={1} bat={Math.sin(a * 8) * 16} /></Em>
            <Em x={1220} y={780 - sobe}><Roda r={180} gira={a * 30} vira={a * 2} olhos={1} /></Em>
            <Poeira a={a} de={M.subiam} x={720} y={980} s={1.4} />
            <Poeira a={a} de={M.subiam} x={1220} y={960} s={1.4} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SUBIAM JUNTO", M.subiam, 960, 170, 64, -2)}{ET("O ESPÍRITO ESTAVA NAS RODAS", M.espirito - 0.2, 960, 880, 60, 2, COR.verm)}<Carimbo texto="EZ 1:19-20" de={q(M.subiam)} /></H>,
  },
  // 32 · "Ezequiel conta que, quando viu tudo isso, caiu com o rosto em terra." — o arco-íris da glória
  {
    de: T.I3e - 0.1, cam: (a) => camEntre(a, T.I3e, M.caiu, [1.25, 960, 420], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const r = ir(a, M.caiu, M.caiu + 0.4, 0, -80, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.caiu + 0.4], 0.3);
      return (
        <>
          <F n="gloriaArco" />
          <S_>
            <Gloria a={a} x={960} y={460} r={110} />
            <Ps id="eze" a={a} {...EZEQUIEL} x={960} y={1010} s={0.85} ss={[sx, sy]} rot={r} expr={a < M.caiu ? "espanto" : "olhos-fechados"} olho={[0, -16]} maoE={a < M.caiu ? [-120, -260] : [-150, -110]} maoD={a < M.caiu ? [120, -260] : [150, -110]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.caiu + 0.4], 14, 0.35),
    hud: () => <H>{ET("CAIU COM O ROSTO EM TERRA", M.caiu, 960, 880, 62, 2, COR.verm)}<Carimbo texto="EZ 1:28" de={q(M.caiu)} /></H>,
  },

  // ================================================================ ITEM 4 · O HOMEM VESTIDO DE LINHO
  // 33 · "Quatro: o homem vestido de linho." — virada; só a silhueta de luz
  {
    de: T.I4a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 520),
    cena: (a) => (
      <>
        <F n="ep6/rio" style={{ filter: "brightness(0.6) saturate(0.7)" }} />
        <S_>
          <Brilho cx={960} cy={560} rx={520} ry={600} cor="#fffaf0" op={0.95 * k01(a, M.linho - 0.4, M.linho)} />
          <g opacity={k01(a, M.linho - 0.3, M.linho + 0.2)}><Em x={960} y={1000} s={1.6}><HomemLinho a={a} cinto={0} corpo={0.4} rosto={1} olhos={0} /></Em></g>
        </S_>
        <Clarao a={a} t={M.linho} dur={0.5} />
      </>
    ),
    tremor: (a) => tremor(a, [M.linho], 10, 0.3),
  },
  // 34 · "Daniel tinha passado três semanas orando e jejuando."
  {
    de: T.I4b - 0.1, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => (
      <>
        <F n="ep6/quarto" />
        <S_>
          <Ps id="dan" a={a} {...DANIEL} x={560} y={1000} s={1.25} expr="olhos-fechados" maoE={[-60, -300]} maoD={[60, -300]} />
          <Em x={1300} y={500} s={0.9}><CalendarioDias titulo="DANIEL ORANDO" riscados={ir(a, M.tresS, M.jejuando + 0.6, 0, 21)} /></Em>
        </S_>
      </>
    ),
    hud: () => <H><Nota x={1300} y={880} grande="3 SEMANAS" pequena="orando e jejuando" de={q(M.semanas)} /><Carimbo texto="DN 10:2-3" de={q(M.tresS)} /></H>,
  },
  // 35 · "Estava na beira do rio Tigre quando olhou pra cima."
  {
    de: M.estava - 0.12, cam: (a) => camEntre(a, M.olhou - 0.1, M.cima + 0.6, [1.15, 760, 640], [1.0, 960, 480], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep6/rio" />
        <S_>
          <Brilho cx={1400} cy={300} rx={300 + 300 * k01(a, M.olhou, M.cima + 0.5)} ry={260 + 260 * k01(a, M.olhou, M.cima + 0.5)} cor="#fffaf0" op={0.95 * k01(a, M.olhou - 0.2, M.cima)} />
          <Ps id="dan" a={a} {...DANIEL} x={700} y={970} s={1.15} expr={a > M.olhou ? "surpresa" : "olhos-fechados"} olho={a > M.olhou ? [16, -16] : [0, 0]} maoE={[-60, -150]} maoD={a > M.cima ? [150, -300] : [60, -150]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("RIO TIGRE", M.tigre, 1460, 860, 60, 3)}<Carimbo texto="DN 10:4-5" de={q(M.olhou)} /></H>,
  },
  // 36 · "Um homem vestido de linho, com um cinto de ouro." — revelação de baixo para cima
  {
    de: T.I4c - 0.1, cam: (a) => camEntre(a, T.I4c, M.cinto + 0.5, [1.9, 960, 900], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep6/rio" style={{ filter: "brightness(0.75)" }} />
        <S_>
          <Em x={960} y={1010} s={2.2}><HomemLinho a={a} cinto={k01(a, M.cinto - 0.1, M.cinto + 0.2)} corpo={0} rosto={0.25} olhos={0} /></Em>
          <QuadroImpacto a={a} t={M.cinto} x={960} y={700} r={200} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("LINHO", M.linho2 - 0.1, 520, 520, 66, -3)}{ET("CINTO DE OURO", M.cinto, 1420, 700, 62, 3, COR.verm)}<Carimbo texto="DN 10:5" de={q(M.linho2)} /></H>,
  },
  // 37 · "O corpo como pedra preciosa, o rosto como um relâmpago,"
  {
    de: M.corpo - 0.15, cam: (a) => camEntre(a, M.corpo, M.relampago, [1.2, 960, 600], [1.55, 960, 380], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep6/rio" style={{ filter: "brightness(0.7)" }} />
        <S_><Em x={960} y={1010} s={2.2}><HomemLinho a={a} corpo={k01(a, M.corpo - 0.1, M.pedra + 0.3)} rosto={0.25 + 0.75 * k01(a, M.relampago - 0.1, M.relampago + 0.1)} olhos={0} /></Em></S_>
        <Clarao a={a} t={M.relampago + 0.05} dur={0.35} />
      </>
    ),
    tremor: (a) => tremor(a, [M.relampago + 0.05], 18, 0.35),
    hud: () => <H>{ET("COMO PEDRA PRECIOSA", M.pedra - 0.1, 1420, 760, 58, 3)}{ET("COMO UM RELÂMPAGO", M.relampago - 0.1, 1400, 280, 62, -2, COR.verm)}</H>,
  },
  // 38 · "os olhos como tochas de fogo, e a voz como o barulho de uma multidão."
  {
    de: M.olhosL - 0.15, cam: (a) => camEntre(a, M.olhosL, M.tochas + 0.4, [1.8, 960, 330], [2.3, 960, 310], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep6/rio" style={{ filter: "brightness(0.65)" }} />
        <S_>
          <Em x={960} y={1010} s={2.2}><HomemLinho a={a} corpo={1} rosto={1} olhos={k01(a, M.tochas - 0.2, M.tochas + 0.2)} voz={k01(a, M.voz - 0.1, M.voz + 0.2)} /></Em>
          <Ondas a={a} x={960} y={330} ts={[M.voz, M.voz + 0.4, M.voz + 0.8, M.multidao - 0.2, M.multidao + 0.2]} r={260} />
        </S_>
      </>
    ),
    tremor: (a) => (a > M.voz ? [Math.sin(a * 45) * 6, Math.cos(a * 39) * 5] : [0, 0]),
    hud: () => <H>{ET("OLHOS COMO TOCHAS", M.tochas - 0.1, 1360, 600, 58, 3, COR.verm)}{ET("VOZ DE MULTIDÃO", M.voz, 560, 700, 58, -3)}<Carimbo texto="DN 10:6" de={q(M.olhosL)} /></H>,
  },
  // 39 · "Os homens que estavam com Daniel não viram nada. Mas fugiram tremendo e se esconderam."
  {
    de: T.I4d - 0.1, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const foge = (i: number) => ir(a, M.fugiram + i * 0.12, M.fugiram + 0.9 + i * 0.12, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep6/rio" />
          <S_>
            <Brilho cx={1500} cy={420} rx={480} ry={520} cor="#fffaf0" op={0.9} />
            <Ps id="dan" a={a} {...DANIEL} x={1180} y={960} s={1.0} expr="espanto" olho={[16, -14]} maoE={[-70, -150]} maoD={[90, -180]} />
            {[0, 1, 2].map((i) => {
              const f = foge(i), x0 = [880, 720, 560][i];
              const tre = a > M.fugiram - 0.6 ? Math.sin(a * 50 + i) * 4 : 0;
              return <Ps key={i} id={`com${i}`} a={a} k={i + 1} {...POVO(i)} x={x0 - f * (x0 - [330, 240, 150][i]) + tre} y={960 + f * 10} s={0.95} esp={f > 0}
                expr={a < M.fugiram - 0.6 ? "calmo" : "medo"} olho={a < M.nada ? [Math.sin(a * 2 + i) * 14, 0] : [-16, 0]} maoE={f > 0 ? [-120, -260] : [-70, -110]} maoD={f > 0 ? [120, -260] : [70, -110]} />;
            })}
            <Em x={300} y={980}><Rocha w={460} h={300} /></Em>
            <Em x={120} y={990}><Rocha w={360} h={240} cor="#b7a98f" /></Em>
          </S_>
        </>
      );
    },
    tremor: (a) => (a > M.fugiram - 0.6 && a < M.esconderam + 0.3 ? [Math.sin(a * 60) * 7, Math.cos(a * 53) * 5] : [0, 0]),
    hud: () => <H>{ET("NÃO VIRAM NADA", M.viram - 0.1, 640, 220, 62, -2)}{ET("FUGIRAM TREMENDO", M.fugiram, 640, 400, 62, 3, COR.verm)}<Carimbo texto="DN 10:7" de={q(M.homens)} /></H>,
  },
  // 40 · "Daniel ficou sem forças e caiu com o rosto no chão. Então uma mão tocou nele, e o anjo disse:"
  {
    de: T.I4e - 0.1, cam: (a) => camEntre(a, M.caiuD, M.tocou + 0.4, [1.0, 960, 540], [1.25, 960, 700], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const r = ir(a, M.caiuD, M.caiuD + 0.4, 0, 80, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.caiuD + 0.4], 0.3);
      const [mx, my] = arco(a, M.mao - 0.4, M.tocou, [1500, 300], [1000, 740], -80, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep6/rio" />
          <S_>
            <Brilho cx={1400} cy={420} rx={520} ry={520} cor="#fffaf0" op={0.85} />
            <Ps id="dan" a={a} {...DANIEL} x={900} y={960} s={1.0} ss={[sx, sy]} rot={r} expr={a < M.caiuD ? "medo" : "olhos-fechados"} olho={[16, -10]} maoE={a < M.caiuD ? [-70, -110] : [-150, -110]} maoD={a < M.caiuD ? [70, -110] : [150, -120]} />
            {a > M.mao - 0.4 && <Em x={mx} y={my} rot={-30} s={1.2}><MaoLuz k={k01(a, M.mao - 0.4, M.mao)} /></Em>}
            {a > M.tocou && <Brilho cx={1000} cy={740} rx={240} ry={240} cor="#fff3c4" op={0.8 * (1 - k01(a, M.tocou + 0.2, M.tocou + 1.2))} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.caiuD + 0.4], 14, 0.35),
    hud: () => <H>{ET("SEM FORÇAS", M.forcas, 960, 200, 64, -2)}{ET("UMA MÃO TOCOU NELE", M.mao - 0.1, 1280, 200, 60, 3, COR.verm)}<Carimbo texto="DN 10:8-10" de={q(M.caiuD)} /></H>,
  },
  // 41 · "Não temas, Daniel. Desde o primeiro dia, as tuas palavras foram ouvidas. E eu vim por causa delas."
  {
    de: T.D2 - 0.08, cam: push(1.0, 1.08, 960, 520),
    cena: (a) => (
      <>
        <F n="ep6/rio" />
        <S_>
          <Em x={1440} y={1040} s={1.7}><HomemLinho a={a} corpo={0.6} rosto={0.35} olhos={0} voz={0} maoE={[-150, -180]} /></Em>
          <Ps id="dan" a={a} {...DANIEL} x={620} y={1000} s={1.15} expr={a > M.palavras ? "choro-alegre" : "surpresa"} olho={[16, -16]} maoE={[-60, -150]} maoD={[80, -180]} />
          <Ondas a={a} x={1440} y={500} ts={[T.D2, M.desde, M.palavras, M.vim]} r={180} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("NÃO TEMAS", T.D2, 760, 180, 72, -3)}{ET("DESDE O PRIMEIRO DIA", M.desde - 0.1, 760, 340, 62, 2, COR.verm)}{ET("FORAM OUVIDAS", M.ouvidas - 0.2, 760, 500, 58, -2)}<Carimbo texto="DN 10:12" de={q(M.desde)} /></H>,
  },
  // 42 · "E explicou a demora: o príncipe da Pérsia resistiu a ele vinte e um dias, até Miguel vir ajudar."
  {
    de: T.I4f - 0.1, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const anda = a < M.principe ? ir(a, T.I4f, M.principe, 0, 1) : a < M.ajudar ? 1 : 1 + ir(a, M.ajudar, M.ajudar + 1, 0, 1, Easing.in(Easing.quad));
      const bate = M.miguel + 0.35;
      const [mx, my] = arco(a, M.miguel - 0.25, bate, [400, -300], [930, 520], -60, Easing.in(Easing.quad));
      const voa = a > bate ? ir(a, bate, bate + 0.4, 0, 1, Easing.out(Easing.cubic)) : 0;
      const dia = Math.round(ir(a, M.resistiu, M.dias, 1, 21));
      return (
        <>
          <F n="ep6/guerra" />
          <S_>
            <path d="M180 760 C600 700 1200 700 1760 760" stroke="#fff3c4" strokeWidth={36} fill="none" opacity={0.55} strokeLinecap="round" />
            <Gloria a={a} x={180} y={600} r={120} />
            <Em x={300 + anda * 480} y={760} s={0.55}><Ps id="msg" a={a} {...LINHO} x={0} y={0} expr={a > M.principe && a < bate ? "fala" : "calmo"} maoE={[-80, -150]} maoD={[80, -150]} /></Em>
            {a > M.principe - 0.2 && <Em x={1050 + voa * 600} y={800 + voa * 300} rot={voa * 50} s={1.15 * pk(a, M.principe - 0.2)}><Principe expr={a > bate ? "susto" : "bravo"} capa={Math.sin(a * 4) * 10} maoE={[-150, -120]} maoD={[150, -120]} /></Em>}
            {a > M.miguel - 0.25 && <Em x={mx} y={my} s={0.7} rot={a < bate ? 20 : 0}><Miguel expr="firme" asas={1} bat={Math.sin(a * 10) * 14} espRot={a < bate ? -40 : 60} espBrilho={0.8} /></Em>}
            <QuadroImpacto a={a} t={bate} x={1060} y={600} r={260} />
            <Impacto a={a} de={bate} x={1060} y={600} r={160} />
          </S_>
          <S_>{a > M.resistiu - 0.1 && <Em x={1660} y={260} s={0.9}><Folhinha n={String(dia)} sub="DIAS" /></Em>}</S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.miguel + 0.35], 22, 0.45),
    hud: () => <H><Ate t={M.miguel - 0.25}>{ET("O PRÍNCIPE DA PÉRSIA", M.principe, 1060, 360, 58, -2, COR.verm)}</Ate>{ET("MIGUEL", M.miguel, 700, 220, 72, 3)}<Carimbo texto="DN 10:13" de={q(M.principe)} /></H>,
  },
  // 43 · "A resposta saiu no primeiro dia. E chegou no vigésimo primeiro."
  {
    de: T.I4g - 0.1, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          <Em x={960} y={540} s={1.3}><CalendarioDias titulo="A RESPOSTA" riscados={21} destaque={a > M.chegou ? 20 : a > M.saiu ? 0 : -1} /></Em>
          <CarimboGrande texto="SAIU" a={a} de={M.saiu} x={610} y={400} rot={-10} s={0.75} cor={COR.verm} />
          <CarimboGrande texto="CHEGOU" a={a} de={M.chegou} x={1250} y={710} rot={6} s={0.75} cor="#4f7a4e" />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.saiu, M.chegou], 14, 0.3),
    hud: () => <H>{ET("DIA 1", M.dia1 - 0.2, 420, 240, 62, -3)}{ET("DIA 21", M.vigesimo, 1520, 860, 62, 3, COR.verm)}</H>,
  },
];
// marcas usadas fora deste arquivo
export const fimItem4 = M.vigesimo;
