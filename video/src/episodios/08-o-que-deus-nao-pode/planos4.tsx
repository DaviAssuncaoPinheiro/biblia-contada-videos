// Planos do ep. 8 — item 4 "Escolheu esquecer uma coisa" (Is 43:25, Lc 15, Mq 7:19) e final (lista no fundo do mar, manda, EU QUERO, segue).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, balanco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Raios } from "../../estilo/pecas";
import { k01, pk, Silhueta } from "../07-juizo-final/fx";
import { Balao, ET, F, Gloria, H, OndaVoz, Ov, Plano, Ps, push, S_ } from "./comum";
import { Anel, Aviao, BalaoComentario, Navegador, Borracha, ERROS, FILHO, ListaErros, MelhorRoupa, PAI, PalmaLuz, PeixeGrande, RoloFechado, Selo } from "./elenco";
import { SELOS } from "./planos1";
import { T, palavra as w } from "./tempos";

export const M4_ = {
  quarta: w("I4a", "quarta."), contradicao: w("I4a", "contradição."),
  deus: T.I4b, escolheu: w("I4b", "escolheu"), coisa: w("I4b", "coisa."),
  isaias: T.I4c, apago: w("D3", "apago"), transgressoes: w("D3", "transgressões."), pecados: w("D3", "pecados,"), lembro: w("D3", "lembro."),
  perde: w("I4d", "perde"), memoria: w("I4d", "memória."), decidiu: w("I4d", "decidiu"), nunca: w("I4d", "nunca"), contra: w("I4d", "contra"),
  prodigo: w("I4e", "pródigo"), discurso: w("I4e", "discurso"), pai: w("I4e", "pai,"), mereco: w("I4e", "mereço"), filho: w("I4e", "filho."),
  viu: w("I4f", "viu"), longe: w("I4f", "longe."), correu: w("I4f", "Correu."), abracou: w("I4f", "Abraçou."), terminou: w("I4f", "terminou"), discurso2: w("I4f", "discurso."),
  tragam: T.PAI, melhor: w("PAI", "melhor"), roupa: w("PAI", "roupa!"),
  miqueias: T.I4g, lanca: w("I4g", "lança"), pecados2: w("I4g", "pecados"), profundezas: w("I4g", "profundezas"), mar: w("I4g", "mar."),
  lembra: T.F1, lista: w("F1", "lista"), fundo: w("F1", "fundo"), mao: w("F1", "mão"), nome: w("F1", "nome."),
  conhece: T.F2, esqueceu: w("F2", "esqueceu"), manda: w("F2", "Manda"), pessoa: w("F2", "pessoa."),
  comentou: w("F3", "comentou"), quero: w("F3", "quero,"), direct: w("F3", "direct."), segue: w("F3", "Segue"), contada: w("F3", "Contada."),
};
const M = M4_;
const LISTA_H = 120 + ERROS.length * 64 + 20;

/** bolhas subindo */
const Bolhas: React.FC<{ a: number; x: number; y: number; n?: number }> = ({ a, x, y, n = 7 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => { const p = ((a * 0.7 + i / n) % 1); return <circle key={i} cx={x + Math.sin(i * 2.3 + a * 3) * 30 + (i % 3) * 20} cy={y - p * 420} r={6 + (i % 3) * 5} fill="none" stroke="#e8f0f2" strokeWidth={4} opacity={1 - p} />; })}
  </g>
);

const NuvemChuva: React.FC<{ a: number; k: number }> = ({ a, k }) => (
  <g opacity={k} strokeLinejoin="round">
    {[0, 1, 2, 3, 4].map((i) => { const y = ((a * 260 + i * 37) % 120); return <path key={i} d={`M${-90 + i * 45} ${30 + y} l-6 22`} stroke="#6f8ea6" strokeWidth={6} strokeLinecap="round" opacity={1 - y / 120} />; })}
    <path d="M-130 20 C-150 -20 -110 -50 -80 -36 C-70 -80 0 -90 20 -50 C40 -80 110 -70 110 -26 C150 -26 160 20 120 26 Z" fill="#a9adb4" stroke={COR.tinta} strokeWidth={6} />
  </g>
);

export const PLANOS4: Plano[] = [
  // ================================================================ ITEM 4 — ESCOLHEU ESQUECER UMA COISA
  // 47 · "E a quarta. A que parece contradição." — selo 4 com "?" treme
  {
    de: T.I4a - 0.12, virada: true, cam: (a) => camEntre(a, T.I4a, M.contradicao + 0.6, [1.0, 960, 540], [1.25, SELOS[3][0] - 120, SELOS[3][1] + 80]),
    cena: (a) => {
      const k = mola(a, M.quarta, { damping: 10, stiffness: 220 });
      const treme = a > M.contradicao ? Math.sin(a * 40) * 5 : 0;
      return (
        <>
          <F n="escrivaninha" />
          <S_>
            <path d="M240 300 L1680 286 L1690 700 L232 712 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
            {SELOS.slice(0, 3).map(([x, y], i) => <Em key={i} x={x} y={y + 60}><Selo n={i + 1} r={110} rot={[-8, 6, -4][i]} /></Em>)}
            {a > M.quarta && <Em x={SELOS[3][0]} y={SELOS[3][1] + 60} rot={treme}><g transform={`scale(${2.2 - 1.2 * k})`}><Selo n={4} r={110} rot={9} interroga /></g></Em>}
            <Impacto a={a} de={M.quarta} x={SELOS[3][0]} y={SELOS[3][1] + 60} r={150} />
            {a > M.contradicao - 0.1 && <path d={`M${SELOS[2][0] + 40} ${SELOS[2][1] - 70} Q${(SELOS[2][0] + SELOS[3][0]) / 2} ${SELOS[2][1] - 220} ${SELOS[3][0] - 40} ${SELOS[3][1] - 70}`} stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${500 * k01(a, M.contradicao - 0.1, M.contradicao + 0.3)} 500`} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quarta], 14, 0.3),
    
  },
  // 48 · "O Deus que não pode esquecer de você… escolheu esquecer uma coisa." — a palma com seu nome; a lista desce
  {
    de: T.I4b - 0.1, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const comp = ir(a, M.escolheu - 0.2, M.coisa + 0.3, 0, LISTA_H, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Em x={560} y={620} s={0.85}><PalmaLuz escreve={1} brilho={0.8} /></Em>
            {comp > 0 && <Em x={1380} y={60} s={1.05} rot={balanco(a, [M.coisa + 0.3], 3)}><ListaErros comp={comp} /></Em>}
            <Ov a={a} x={1000} y={1070} s={1.05} expr={a > M.escolheu ? "nervosa" : "doce"} suor={a > M.coisa} olho={a > M.escolheu ? [16, -14] : [-16, -14]} maoE={[-70, -140]} maoD={[70, -140]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("UMA COISA", M.coisa - 0.1, 1380, 860, 76, 3, COR.verm)}</H>,
  },
  // 49 · "Isaías 43: eu apago as suas transgressões. E dos seus pecados, não me lembro." — a borracha apaga linha por linha
  {
    de: T.I4c - 0.1, cam: (a) => camEntre(a, T.I4c, M.lembro + 0.6, [1.0, 960, 560], [1.12, 960, 600]),
    cena: (a) => {
      const apaga = ir(a, M.apago, M.lembro + 0.3, 0, 1, Easing.inOut(Easing.sin));
      const linha = Math.min(ERROS.length - 1, Math.floor(apaga * ERROS.length));
      const bx = 960 + Math.sin(a * 18) * 130, by = 250 + (160 + linha * 64 - 20);
      return (
        <>
          <F n="escrivaninha" />
          <S_>
            {a > M.lembro && <Brilho cx={960} cy={560} rx={600} ry={460} cor="#fff1c4" op={0.8 * k01(a, M.lembro, M.lembro + 0.4)} />}
            <Em x={960} y={250}><ListaErros comp={LISTA_H} apaga={apaga} titulo={apaga > 0.98 ? "" : "SEUS ERROS"} /></Em>
            {a > M.apago - 0.2 && apaga < 1 && <Em x={bx} y={by} rot={-20 + Math.sin(a * 18) * 8} s={1.1}><Borracha /></Em>}
            {a > M.apago && apaga < 1 && <Poeira a={a} de={Math.floor(a * 3) / 3} x={bx} y={by + 30} s={0.6} />}
            <OndaVoz a={a} x={960} y={540} ts={[M.apago, M.lembro]} r={420} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="IS 43:25" de={q(T.I4c)} /></H>,
  },
  // 50 · "Não é que ele perde a memória. Ele decidiu nunca mais usar isso contra você." — NUNCA MAIS
  {
    de: T.I4d - 0.1, cam: (a) => camEntre(a, M.nunca - 0.1, M.nunca + 0.15, [1.1, 960, 500], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const [sx, sy] = amassa(a, [M.contra + 0.3], 0.25);
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Gloria a={a} x={960} y={250} r={200} pulso={pk(a, M.decidiu) * 0.6} />
            <Em x={1540} y={400} s={0.6} rot={4}><ListaErros comp={LISTA_H} apaga={1} titulo="" /></Em>
            <CarimboGrande texto="NUNCA MAIS" a={a} de={M.nunca} x={820} y={560} rot={-6} s={0.95} />
            <QuadroImpacto a={a} t={M.nunca} x={820} y={560} r={320} />
            <Ov a={a} x={720} y={1070} s={1.25} ss={[sx, sy]} pulo={a > M.contra + 0.2 ? Math.abs(Math.sin((a - M.contra) * 7)) * 40 : 0}
              expr={a > M.contra ? "ri" : "surpresa"} olho={[16, -18]} maoE={a > M.contra ? [-140, -280] : [-70, -140]} maoD={a > M.contra ? [140, -280] : [70, -140]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nunca], 20, 0.4),
    
  },
  // 51 · "O filho pródigo voltou pra casa com um discurso pronto: pai, eu não mereço ser chamado de seu filho."
  {
    de: T.I4e - 0.1, cam: push(1.0, 1.1, 700, 640, 760, 600),
    cena: (a) => {
      const anda = ir(a, T.I4e, M.filho + 0.6, 0, 360);
      return (
        <>
          <F n="estrada" />
          <S_>
            <Ps id="fi51" a={a} x={360 + anda} y={1010} s={1.35} rot={Math.sin(anda / 30) * 2} {...FILHO(false)} expr={a > M.pai ? "fala" : "triste"} olho={[14, 10]}
              maoE={[-30, -180]} maoD={[40, -190]} />
            <Balao x={1040 + anda * 0.3} y={360} texto={"PAI, EU NÃO MEREÇO\nSER CHAMADO\nDE SEU FILHO…"} k={pk(a, M.pai - 0.1, 0.35)} tam={56} cauda={[-200, 230]} rot={-2} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="LC 15:18-19" de={q(M.prodigo)} />{ET("DISCURSO PRONTO", M.discurso, 560, 380, 66, -3)}</H>,
  },
  // 52 · "O pai viu de longe. Correu. Abraçou. E o filho nem terminou o discurso."
  {
    de: T.I4f - 0.1, cam: (a) => camEntre(a, M.correu, M.abracou + 0.1, [1.0, 1100, 700], [1.15, 900, 660], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const lt = congela(a, [M.abracou], 6);
      const p = ir(lt, M.correu - 0.1, M.abracou, 0, 1, Easing.in(Easing.quad));
      const px = 1440 - p * 460, py = 700 + p * 310 - Math.abs(Math.sin(p * Math.PI * 5)) * 30 * (p < 1 ? 1 : 0), ps = 0.45 + p * 0.85;
      const junto = lt >= M.abracou;
      const corta = k01(a, M.terminou, M.terminou + 0.2);
      return (
        <>
          <F n="estrada" />
          <S_>
            <Ps id="fi52" a={a} x={820} y={1010} s={1.3} {...FILHO(false)} expr={junto ? "choro-alegre" : a > M.longe ? "surpresa" : "triste"} olho={[16, -6]}
              maoE={junto ? [60, -230] : [-30, -180]} maoD={junto ? [150, -250] : [40, -190]} />
            <Ps id="pa52" a={a} k={1} x={junto ? 980 : px} y={junto ? 1010 : py} s={junto ? 1.3 : ps} esp {...PAI} expr={junto ? "olhos-fechados" : a > M.longe ? "espanto" : "calmo"} olho={[14, 0]}
              rot={junto ? -6 : p > 0 && p < 1 ? -10 : 0} maoE={junto ? [-210, -240] : p > 0 ? [-140, -200] : [-70, -110]} maoD={junto ? [-90, -260] : p > 0 ? [120, -160] : [70, -110]} />
            {p > 0 && !junto && <Rastro a={a} pos={(t) => { const pp = ir(t, M.correu - 0.1, M.abracou, 0, 1, Easing.in(Easing.quad)); return [1440 - pp * 460, 520 + pp * 300]; }} larg={60} />}
            {junto && <Brilho cx={900} cy={760} rx={460} ry={380} cor="#fff1c4" op={0.75 * k01(a, M.abracou, M.abracou + 0.5)} />}
            <QuadroImpacto a={a} t={M.abracou} x={900} y={760} r={320} />
            {a > M.abracou + 0.4 && (
              <g>
                <Balao x={700} y={420} texto={"PAI, EU NÃO MER—"} k={1} tam={56} cauda={[120, 220]} rot={-3} />
                <path d="M500 390 L920 450" stroke={COR.verm} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${440 * corta} 440`} />
              </g>
            )}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.abracou], 18, 0.4),
    hud: () => <H>{ET("CORREU", M.correu, 1300, 460, 84, -3, COR.verm)}{ET("ABRAÇOU", M.abracou, 1300, 600, 92, 2, COR.verm)}<Carimbo texto="LC 15:20" de={q(M.correu)} /></H>,
  },
  // 53 · "Tragam a melhor roupa!" — roupa e anel caem no filho
  {
    de: T.PAI - 0.1, cam: push(1.0, 1.08, 900, 600),
    cena: (a) => {
      const veste = a >= M.roupa + 0.1;
      const ry = ir(a, M.melhor - 0.2, M.roupa + 0.1, -300, 700, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.roupa + 0.1], 0.25);
      return (
        <>
          <F n="estrada" />
          <S_>
            {veste && <Brilho cx={760} cy={700} rx={420} ry={420} cor="#fff1c4" op={0.85} />}
            <Ps id="fi53" a={a} x={760} y={1010} s={1.35} ss={[sx, sy]} {...FILHO(veste)} expr={veste ? "choro-alegre" : "espanto"} olho={[0, -14]} maoE={veste ? [-150, -280] : [-70, -130]} maoD={veste ? [150, -280] : [70, -130]}
              objD={veste ? <g transform="scale(0.5)"><Anel /></g> : undefined} />
            {!veste && <Em x={760} y={ry} rot={Math.sin(a * 8) * 12} s={0.9}><MelhorRoupa /></Em>}
            {!veste && <Em x={1000} y={ry - 140} rot={a * 300} s={0.8}><Anel /></Em>}
            <Ps id="pa53" a={a} k={1} x={1300} y={1010} s={1.3} esp {...PAI} expr="sorriso" olho={[14, -4]} maoE={[-80, -120]} maoD={[140, -300]} dedoD />
            <Brilhos a={a} pts={veste ? [[600, 500, 28], [900, 460, 24], [760, 360, 30]] : []} />
            <QuadroImpacto a={a} t={M.roupa + 0.1} x={760} y={700} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.roupa + 0.1], 12, 0.3),
    hud: () => <H><Carimbo texto="LC 15:22" de={q(M.melhor)} /></H>,
  },
  // 54 · "Miqueias 7: ele lança todos os nossos pecados" — o rolo é lançado no mar
  {
    de: T.I4g - 0.12, virada: false, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const [rx, ry, rr] = arco(a, M.lanca, M.pecados2 + 0.2, [600, 380], [1180, 640], 220, Easing.in(Easing.quad));
      const caiu = a >= M.pecados2 + 0.2;
      return (
        <>
          <F n="amanhecer" />
          <S_>
            <Gloria a={a} x={560} y={330} r={160} pulso={pk(a, M.lanca) * 0.8} />
            {!caiu && <Em x={rx} y={ry} rot={a < M.lanca ? 0 : rr * 4 + (a - M.lanca) * 600} s={0.8}><RoloFechado /></Em>}
            {!caiu && a > M.lanca && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, M.lanca, M.pecados2 + 0.2, [600, 380], [1180, 640], 220, Easing.in(Easing.quad)); return [x, y]; }} larg={40} />}
            {caiu && [0, 1, 2, 3, 4, 5].map((i) => { const k = k01(a, M.pecados2 + 0.2, M.pecados2 + 0.8), ang = (-150 + i * 24) * Math.PI / 180; return <path key={i} d={`M${1180 + Math.cos(ang) * 30} ${640} q${Math.cos(ang) * 50 * k} ${-80 * k} ${Math.cos(ang) * 110 * k} ${Math.sin(ang) * 150 * k}`} stroke="#e8eef0" strokeWidth={14} fill="none" strokeLinecap="round" />; })}
            <Impacto a={a} de={M.pecados2 + 0.2} x={1180} y={640} r={100} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pecados2 + 0.2], 12, 0.3),
    hud: () => <H><Carimbo texto="MQ 7:19" de={q(T.I4g)} /></H>,
  },
  // 55 · "nas profundezas do mar." — o rolo afunda até o fundo
  {
    de: M.profundezas - 0.25, cam: (a) => camEntre(a, M.profundezas, M.mar + 1.0, [1.0, 960, 420], [1.0, 960, 640]),
    cena: (a) => {
      const yy = ir(a, M.profundezas - 0.25, M.mar + 0.9, -80, 900, Easing.out(Easing.quad));
      const pousa = M.mar + 0.9;
      return (
        <>
          <F n="fundoMar" />
          <S_>
            <Em x={960 + Math.sin(a * 2) * 30} y={yy} rot={a < pousa ? Math.sin(a * 3) * 18 : 0} s={0.9}><RoloFechado /></Em>
            {a < pousa && <Bolhas a={a} x={960} y={yy} />}
            <Poeira a={a} de={pousa} x={960} y={930} s={1.2} />
          </S_>
        </>
      );
    },
    
  },

  // ================================================================ FINAL
  // 56 · "Lembra da lista dos seus erros? Tá no fundo do mar." — o rolo no fundo; o peixe passa
  {
    de: T.F1 - 0.1, cam: push(1.0, 1.12, 960, 760),
    cena: (a) => {
      const px = ir(a, M.fundo - 0.6, M.fundo + 2.2, 2400, -700);
      return (
        <>
          <F n="fundoMar" />
          <S_>
            <Em x={960} y={900} s={0.9}><RoloFechado /></Em>
            <Bolhas a={a} x={1500} y={900} n={5} />
            <Em x={px} y={440} s={0.55}><PeixeGrande olho={[-10, 6]} cauda={Math.sin(a * 6)} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SEUS ERROS", M.lista, 960, 560, 66, 3, COR.verm)}</H>,
  },
  // 57 · "O que tá na mão de Deus é o seu nome." — a palma com SEU NOME
  {
    de: M.mao - 0.5, cam: (a) => camEntre(a, M.mao - 0.4, M.nome + 0.4, [1.0, 960, 560], [1.18, 960, 560]),
    cena: (a) => (
      <>
        <F n="ceuAberto" />
        <S_>
          <Em x={900} y={ir(a, M.mao - 0.5, M.mao, 1300, 640, Easing.out(Easing.cubic))} s={1.15}>
            <g transform={`scale(${1 + 0.06 * pk(a, M.nome, 0.4)})`}><PalmaLuz escreve={1} brilho={1} /></g>
          </Em>
          <Ov a={a} x={1560} y={1070} s={1.15} expr={a > M.nome ? "chora" : "doce"} lagrima={a > M.nome ? 1 : 0} olho={[-18, -16]} maoE={[-70, -150]} maoD={[70, -150]} />
          <Brilhos a={a} pts={a > M.nome ? [[700, 400, 26], [1100, 380, 22], [900, 260, 30]] : []} />
        </S_>
      </>
    ),
    
  },
  // 58 · "Conhece alguém que acha que Deus esqueceu dele? Manda esse vídeo agora pra essa pessoa." — o aviãozinho leva luz
  {
    de: T.F2 - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const chega = M.manda + 1.2;
      const [px, py] = arco(a, M.manda, chega, [520, 640], [1420, 520], 260, Easing.inOut(Easing.cubic));
      const luz = k01(a, chega, chega + 0.5);
      return (
        <>
          <F n="ceuAberto" style={{ filter: `saturate(${0.6 + 0.4 * luz})` }} />
          <S_>
            {luz > 0 && <Brilho cx={1420} cy={700} rx={420} ry={420} cor="#fff1c4" op={0.85 * luz} />}
            <Em x={1420} y={460}><NuvemChuva a={a} k={k01(a, T.F2, T.F2 + 0.4) * (1 - luz)} /></Em>
            <Em x={1420} y={1010} s={1.6}><Silhueta cor={luz > 0.5 ? "#8a7a68" : "#5a5260"} /></Em>
            <Ov a={a} x={480} y={1070} s={1.3} expr={a > M.manda ? "ri" : "triste"} olho={[16, -6]} maoE={[-70, -140]} maoD={a > M.manda - 0.1 && a < M.manda + 0.4 ? [160, -260] : [80, -150]} />
            {a > M.manda && a < chega && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, M.manda, chega, [520, 640], [1420, 520], 260, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > M.manda && a < chega + 0.1 && <Em x={px} y={py} rot={-10} s={0.8}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1420} y={620} r={110} />
            <Brilhos a={a} pts={luz > 0.5 ? [[1300, 600, 24], [1540, 560, 22], [1420, 440, 28]] : []} />
          </S_>
        </>
      );
    },
    
  },
  // 59 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — fica até o fim
  {
    de: T.F3 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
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
            {a > M.segue - 0.05 && <Em x={790} y={530}><g transform={`scale(${(2 - livro) * 1})`}>
              <Navegador w={1120} h={720} src="ep8/site/home.png" vista={[300, 0, 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={1620} y={1070} s={1.35} pulo={a > M.segue ? Math.abs(Math.sin((a - M.segue) * 5)) * 30 : 0} expr="ri" olho={[-16, -10]}
              maoE={a > M.segue ? [-150, -280] : [-80, -150]} maoD={a > M.segue ? [140, -300 + Math.sin(a * 10) * 30] : [80, -150]} />
            <QuadroImpacto a={a} t={M.quero} x={960} y={430} r={360} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quero], 16, 0.35),
    hud: (a) => <H>{a < M.segue && ET("OLHA O SEU DIRECT", M.direct - 0.2, 1460, 160, 60, 3)}</H>,
  },
];
