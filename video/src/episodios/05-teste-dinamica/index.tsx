// Teste de 40 s do ep. 5 ("4 coisas que o diabo não pode fazer com você": abertura + item 1).
// Feito para provar as regras de movimento (claude/dinamica.md): cada gesto importante usa acao/amassa/estica/congela/arco/balanco.
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Carimbo, Etiqueta, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { Ovelha, Pt } from "../../estilo/personagens";
import { acao, amassa, arco, balanco, congela, estica, QuadroImpacto, Rastro, SS, tremor, veloc, Velocidade } from "../../estilo/dinamica";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { AbaPagina, Brilhos, CarimboGrande, Cam3, camCss, camEntre, Em, F, FPS, ir, pisca, q, S, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Calendario, MaoGrande, Sombra } from "./elenco";
import { DURACAO, T, palavra as w } from "./tempos";

export const DURACAO5 = DURACAO;
export const QUADROS5 = Math.ceil(DURACAO5 * FPS);
const VIRADA = 0.5;
const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string) => <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} />;
const H: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;

// ------------------------------------------------------------------ marcas de tempo (palavras)
const M = {
  diabo: w("H1", "diabo"), poder: w("H1", "poder."), mas: w("H1", "Mas"), quatro: w("H1", "quatro"), nao: w("H1", "não"), voce: w("H1", "você."),
  ultima: w("H2", "última…"), tenta: w("H2", "tenta"), todo: w("H2", "todo"),
  um: T.I1a, arrancar: w("I1a", "arrancar"), jesus: w("I1a", "Jesus."),
  ninguem: w("J1", "Ninguém"), arrebatara: w("J1", "arrebatará"), eda: w("J1", "E"), pai: w("J1", "Pai,"),
  repara: T.I1c, duas: w("I1c", "duas"), cima: w("I1c", "cima"),
  ele: T.I1d, puxar: w("I1d", "puxar."), gritar: w("I1d", "Gritar."), assustar: w("I1d", "Assustar."),
  arrancar2: T.I1e, naoFim: w("I1e", "Não."), segue: T.F1,
};
const BATE = M.naoFim + 0.4; // a Sombra bate no chão (impacto)

// ------------------------------------------------------------------ mãos (cenário fixo dos planos 3–8)
const MJ: Pt = [1120, 770]; const SM = 1.35; // mão de Jesus: origem e escala
const MP: Pt = [1140, 381];                   // mão do Pai (espelhada: palma pra baixo, fecha por cima da de Jesus)
const OV: Pt = [MJ[0] + 30 * SM, MJ[1] - 44 * SM]; // ovelha sobre a palma
const TUFO: Pt = [MJ[0] - 175 * SM, MJ[1] - 62 * SM]; // rabinho de lã que escapa à esquerda

const fechaJ = (a: number) => {
  let f = acao(a, M.ninguem, 0, 0.84, { prep: 0.28, recuo: 0.12, dur: 0.22, sobra: 0.07, assenta: 0.5 });
  if (a > M.segue) f = acao(a, M.segue + 0.15, 0.84, 0.3, { prep: 0.15, recuo: 0.05, dur: 0.25, sobra: 0.05 });
  return f;
};
const maoPaiY = (a: number) => acao(a, M.pai - 0.3, -760, 0, { prep: 0.25, recuo: 0.04, dur: 0.32, sobra: 0.07, assenta: 0.6 });

const Maos: React.FC<{ a: number; pai?: boolean; ovelha: React.ReactNode; atras?: React.ReactNode; firmeza?: number; tufo?: boolean }> = ({ a, pai, ovelha, atras, firmeza = 0, tufo }) => {
  const f = fechaJ(a);
  const sobe = acao(a, T.I1a + 0.35, 640, 0, { prep: 0.25, recuo: 0.05, dur: 0.3, sobra: 0.06, assenta: 0.5 }); // a mão sobe trazendo a ovelha
  const tr = firmeza * Math.sin(a * 70) * 2; // treme 2 px quando puxam (não cede)
  const yP = maoPaiY(a);
  const sai = acao(a, M.segue + 0.1, 0, -560, { prep: 0.15, recuo: 0.05, dur: 0.3, sobra: 0.06 }); // no fim, a mão do Pai sobe e abre
  return (
    <g>
      {atras}
      <g transform={`translate(${MJ[0] + tr} ${MJ[1] + sobe}) scale(${SM})`}><MaoGrande fecha={f} /></g>
      <g transform={`translate(${tr} ${sobe})`}>{ovelha}{tufo && <path d={`M${TUFO[0] + 50} ${TUFO[1] + 6} q-40 -30 -56 -4 q-22 4 -12 26 q10 22 40 10 q20 4 28 -10 z`} fill={COR.la} stroke={COR.tinta} strokeWidth={4} />}</g>
      <g transform={`translate(${MJ[0] + tr} ${MJ[1] + sobe}) scale(${SM})`}><MaoGrande fecha={f} parte="frente" /></g>
      {pai && a > M.eda - 0.2 && (
        <g transform={`translate(${MP[0]} ${MP[1] + yP + sai}) scale(${SM} ${-SM})`} opacity={0.95}>
          <MaoGrande luz fecha={0.8 - 0.5 * ir(a, M.segue, M.segue + 0.4, 0, 1)} /><MaoGrande luz fecha={0.8 - 0.5 * ir(a, M.segue, M.segue + 0.4, 0, 1)} parte="frente" />
        </g>
      )}
    </g>
  );
};

/** ovelha sobre a palma: assenta (squash) quando a mão para e quando se encolhe de susto */
const OvelhaNaMao: React.FC<{ a: number; expr?: Parameters<typeof Ovelha>[0]["expr"]; sustos?: number[]; olho?: Pt }> = ({ a, expr = "feliz", sustos = [], olho = [0, 0] }) => {
  const pousa = T.I1a + 0.35 + 0.3; // fim do disparo da mão
  const atraso = ir(a, pousa - 0.12, pousa + 0.05, -26, 0) * (a < pousa + 0.05 ? 1 : 0); // overlap: chega um tiquinho depois
  const [sx, sy] = amassa(a, [pousa + 0.04, ...sustos], 0.2);
  return (
    <g transform={`translate(${OV[0]} ${OV[1] + atraso})`}>
      <SS s={[sx, sy]}><g transform="scale(0.78)"><Ovelha id="o5" expr={expr} olho={olho} piscar={pisca(a, 1)} /></g></SS>
    </g>
  );
};

type Plano = { de: number; virada?: boolean; cam?: (a: number, de: number, ate: number) => Cam3; tremor?: (a: number) => [number, number]; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
const push = (z0: number, z1: number, x0 = 960, y0 = 540, x1 = x0, y1 = y0) => (a: number, de: number, ate: number) => camEntre(a, de, ate, [z0, x0, y0], [z1, x1, y1]);

const PLANOS: Plano[] = [
  // 1 · a Sombra sobe do chão; a ovelha pula pra dentro da cena
  {
    de: 0, cam: push(1.0, 1.07, 960, 560, 1000, 580),
    cena: (a) => {
      const yF = (t: number) => acao(t, M.diabo + 0.1, 560, 0, { prep: 0.3, recuo: 0.1, dur: 0.2, sobra: 0.1, assenta: 0.55 });
      const [al, tv] = estica(veloc(yF, a), 0.0004, 0.45); // estica na subida rápida
      const pulo = acao(a, M.nao, 0, 120, { prep: 0.25, recuo: 0.35, dur: 0.12, sobra: 0.15, assenta: 0.5 }); // dá o bote pra frente
      const olhoAberto = a >= M.poder;
      const [oxs, oys] = amassa(a, [M.poder], 0.08);
      const chif = balanco(a, [M.poder], 14, 3);
      // ovelha: entra em arco e amassa no pouso
      const P0: [number, number] = [2150, 920], P1: [number, number] = [1400, 930];
      const [ox, oy, ang] = arco(a, M.mas - 0.15, M.mas + 0.3, P0, P1, 240);
      const [sx, sy] = amassa(a, [M.mas + 0.3, M.nao + 0.05], 0.26);
      const voando = a < M.mas + 0.3;
      return (
        <>
          <F n="escuro" />
          <S>
            <Em x={720 + pulo} y={930 + yF(a)} s={1.3}>
              <SS s={[tv * oxs, al * oys]}>
                <Sombra expr={olhoAberto ? (a > M.nao ? "bravo" : "ri") : "ri"} olho={a > M.mas ? [9, 0] : [0, 6]} fase={a * 5} chifre={chif}
                  maoE={[-140, -40 + Math.sin(a * 4) * 10]} maoD={a > M.voce ? [acao(a, M.voce, 120, 300, { recuo: 0.2 }), -170] : [130, -50 + Math.sin(a * 4 + 1) * 10]} />
              </SS>
            </Em>
            {a > M.mas - 0.15 && (
              <Em x={ox} y={oy} s={1.05} rot={voando ? (ang - 180) * 0.15 : 0}>
                <SS s={[sx, sy]}><Ovelha id="o1" expr={a > M.nao ? "nervosa" : "surpresa"} olho={[-10, 0]} piscar={pisca(a)} suor={a > M.nao} /></SS>
              </Em>
            )}
          </S>
        </>
      );
    },
    hud: () => <H>{ET("4 COISAS QUE ELE NÃO PODE FAZER", M.quatro, 960, 150, 70, -3)}</H>,
  },
  // 2 · close na Sombra + calendário "todo dia"
  {
    de: T.H2 - 0.1, cam: push(1.12, 1.18, 840, 520, 880, 520),
    cena: (a) => {
      const cal = acao(a, M.ultima, -700, 0, { prep: 0.15, recuo: 0.03, dur: 0.22, sobra: 0.08 });
      const ginga = balanco(a, [M.ultima + 0.34], 9, 1.4, 2.2); // pendurado no prego: balança depois de parar
      const esfrega = Math.sin(a * 11) * 16;
      return (
        <>
          <F n="escuro" />
          <S>
            <Em x={720} y={860} s={1.3}>
              <Sombra expr={a > M.tenta ? "ri" : "bravo"} olho={[12, -2]} fase={a * 5} chifre={balanco(a, [M.tenta], 16, 3)}
                maoE={[-26 + esfrega, -96]} maoD={[26 - esfrega, -92]} boca={a > M.tenta ? 0.6 : 0.3} />
            </Em>
            <g transform={`translate(1320 ${400 + cal}) rotate(${ginga} 0 -190)`}>
              <circle cx={0} cy={-196} r={8} fill={COR.tinta} />
              <Calendario />
            </g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Xis key={i} a={a} de={M.todo + i * 0.09} cx={1320 - 150 + (i % 4) * 100} cy={400 - 34 + Math.floor(i / 4) * 130} tam={70} sw={10} />)}
          </S>
        </>
      );
    },
    hud: () => <H>{ET("E A ÚLTIMA ELE TENTA TODO DIA", M.ultima, 760, 150, 64, -2)}</H>,
  },
  // 3 · item 1: a mão de Jesus sobe trazendo a ovelha; a Sombra espia
  {
    de: T.I1a - 0.15, virada: true, cam: push(1.0, 1.05, 1060, 560),
    cena: (a) => {
      const espia = acao(a, M.arrancar, -260, 0, { prep: 0.2, recuo: 0.05, dur: 0.18, sobra: 0.1 }) + (a > M.jesus + 0.5 ? ir(a, M.jesus + 0.5, M.jesus + 0.8, 0, -260) : 0);
      return (
        <>
          <F n="ceu" />
          <S>
            <g transform={`translate(${espia + 60} 960) rotate(14)`}><Sombra expr="bravo" olho={[12, -4]} fase={a * 5} maoE={[-60, -60]} maoD={[60, -200]} /></g>
            <Maos a={a} ovelha={<OvelhaNaMao a={a} expr={a > M.arrancar ? "nervosa" : "feliz"} olho={a > M.arrancar ? [-10, 0] : [0, 0]} />} />
            {a > M.jesus && <Brilhos a={a} pts={[[1000, 560, 1], [1290, 520, 0.8], [1190, 470, 0.7]]} />}
          </S>
        </>
      );
    },
  },
  // 4 · "ninguém as arrebatará da minha mão" — a mão fecha; a mão do Pai desce por cima
  {
    de: T.I1b - 0.12, cam: (a, de) => camEntre(a, de, M.eda, [1.18, 1150, 600], [1.0, 1060, 540]),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S>
          <Maos a={a} pai ovelha={<OvelhaNaMao a={a} expr={a > M.ninguem + 0.3 ? "doce" : "feliz"} />} />
          {a > M.pai && <Brilhos a={a} pts={[[900, 420, 1], [1300, 380, 0.9], [1420, 600, 0.7], [820, 640, 0.8]]} />}
        </S>
      </>
    ),
    hud: () => <H><Carimbo texto="JO 10:28" de={q(M.arrebatara)} /><Carimbo texto="JO 10:29" de={q(M.pai)} y={880} /></H>,
  },
  // 5 · "são duas mãos, por cima de você"
  {
    de: T.I1c - 0.12, cam: push(1.02, 0.98, 1060, 540),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S>
          <Maos a={a} pai ovelha={<OvelhaNaMao a={a} expr="doce" sustos={[M.cima]} />} />
          <Brilhos a={a} pts={[[900, 420, 1], [1300, 380, 0.9], [1420, 600, 0.7], [820, 640, 0.8]]} />
        </S>
      </>
    ),
    hud: () => <H>{ET("MÃO DE JESUS", M.duas, 560, 860, 56, -3)}{ET("MÃO DO PAI", M.duas + 0.35, 1560, 180, 56, 3, COR.ouro2)}</H>,
  },
  // 6 · a Sombra puxa, grita, assusta — a mão nem se mexe
  {
    de: T.I1d - 0.12, cam: push(1.0, 1.04, 900, 560),
    tremor: (a) => tremor(a, [M.gritar], 9, 0.6),
    cena: (a) => {
      const chega = arco(a, M.ele - 0.1, M.ele + 0.3, [-300, 1000], [520, 1000], 200);
      const [sxC, syC] = amassa(a, [M.ele + 0.3], 0.3);
      const puxa = acao(a, M.puxar, 0, -150, { prep: 0.2, recuo: 0.25, dur: 0.16, sobra: 0.15, assenta: 0.5 });
      const grita = a >= M.gritar && a < M.assustar - 0.1;
      const pulo = acao(a, M.assustar, 0, -170, { prep: 0.18, recuo: 0.3, dur: 0.14, sobra: 0.1 }) * (a < M.assustar + 0.7 ? 1 : 0) + (a >= M.assustar + 0.7 ? ir(a, M.assustar + 0.7, M.assustar + 0.95, -170, 0) : 0);
      const xS = chega[0] + puxa, yS = chega[1] + pulo;
      const vx = veloc((t) => acao(t, M.puxar, 0, -150, { prep: 0.2, recuo: 0.25, dur: 0.16, sobra: 0.15, assenta: 0.5 }), a);
      const [al] = estica(vx, 0.0005, 0.3);
      const s = 1.0;
      const garra: Pt = [(TUFO[0] - xS) / s, (TUFO[1] - yS) / s];
      const susto = a >= M.assustar && a < M.assustar + 0.8;
      return (
        <>
          <F n="ceu" />
          <S>
            <Maos a={a} pai firmeza={a > M.puxar && a < M.arrancar2 ? 1 : 0}
              ovelha={<OvelhaNaMao a={a} expr={a > M.ele ? "nervosa" : "doce"} olho={[-10, 0]} sustos={[M.gritar, M.assustar]} />}
              tufo />
            {a > M.ele - 0.1 && (
              <Em x={xS} y={yS} s={s}>
                <SS s={[al * sxC, syC / al]} ang={90}>
                  <Sombra expr={susto ? "susto" : grita ? "grita" : a > M.puxar - 0.2 ? "esforco" : "bravo"} fase={a * 6} olho={[10, 0]}
                    maoD={a > M.ele + 0.3 ? garra : [140, -120]} garraD={a > M.ele + 0.3}
                    maoE={susto ? [-200, -330] : grita ? [-150, -200] : [-120, -40]} chifre={balanco(a, [M.gritar, M.assustar], 18, 3)} />
                </SS>
              </Em>
            )}
            <Velocidade a={a} de={M.gritar} ate={M.assustar - 0.1} x={xS + 60} y={yS - 140} r={130} abre={80} />
          </S>
        </>
      );
    },
  },
  // 7 · "Arrancar? Não." — a garra escorrega, a Sombra voa em arco e bate (hit-stop + quadro de impacto)
  {
    de: T.I1e - 0.12, cam: push(1.0, 1.0, 900, 540),
    tremor: (a) => tremor(a, [BATE], 22, 0.45),
    cena: (a) => {
      const aS = congela(a, [BATE], 5); // tempo local da Sombra: para 5 quadros no impacto
      const forca = ir(aS, M.arrancar2, M.naoFim, 0, 1);
      const recua = -60 - 110 * Easing.out(Easing.quad)(forca) + Math.sin(aS * 60) * 6 * forca; // antecipação longa, tremendo de força
      const solto = aS >= M.naoFim;
      const P0: [number, number] = [520 + recua, 1000];
      const voo = (t: number): [number, number] => { const [x, y] = arco(t, M.naoFim, BATE, P0, [300, 960], 170, Easing.out(Easing.quad)); return [x, y]; };
      const [xS, yS] = solto ? voo(aS) : P0;
      const giro = solto ? ir(aS, M.naoFim, BATE, 0, -260) : 0;
      const [sx, sy] = amassa(aS, [BATE], 0.45, 0.5);
      const tonto = aS > BATE;
      const garra: Pt = [TUFO[0] - xS, TUFO[1] - yS];
      return (
        <>
          <F n="ceu" />
          <S>
            <Maos a={a} pai firmeza={!solto ? 1 : 0}
              ovelha={<OvelhaNaMao a={a} expr={tonto ? "ri" : "nervosa"} olho={[-10, 0]} sustos={[M.naoFim]} />}
              tufo />
            {solto && !tonto && <Rastro pos={(t) => voo(congela(t, [BATE], 5))} a={a} larg={110} cor="#3b3040" />}
            <Em x={xS} y={yS} rot={tonto ? 0 : giro}>
              <SS s={tonto ? [sx, sy] : [1, 1]}>
                <Sombra expr={tonto ? "tonto" : solto ? "susto" : "esforco"} fase={aS * 6} olho={[10, 0]}
                  maoD={solto ? [160, -260] : garra} garraD={!solto} maoE={solto ? [-180, -280] : [Math.max(-60, garra[0] - 60), garra[1] + 30]} garraE={!solto} />
              </SS>
            </Em>
            <QuadroImpacto a={a} t={BATE} x={290} y={860} r={300} />
            {tonto && <Brilhos a={a} pts={[[240, 620, 0.8], [350, 600, 0.7], [300, 560, 0.6]]} cor="#f2c14e" />}
          </S>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="NÃO" a={a} de={M.naoFim} x={1500} y={300} /></H>,
  },
  // 8 · a ovelha pula pra ponta dos dedos e acena; a Sombra zonza no canto
  {
    de: T.F1 - 0.15, cam: push(1.0, 1.04, 1000, 540),
    cena: (a) => {
      const t0 = M.segue + 0.45, t1 = t0 + 0.4;
      const dedo: Pt = [MJ[0] + 290 * SM, MJ[1] - 190 * SM];
      const [x, y] = a < t0 ? OV : arco(a, t0, t1, OV, dedo, 140);
      const [sx, sy] = amassa(a, [t0, t1], 0.24); // amassa ao pegar impulso e ao pousar
      const acena = a > t1 + 0.2 ? Math.sin((a - t1) * 9) * 26 : 0;
      return (
        <>
          <F n="ceu" />
          <S>
            <Maos a={a} pai ovelha={a < t0 ? <OvelhaNaMao a={a} expr="ri" /> : null} />
            {a >= t0 && (
              <g transform={`translate(${x} ${y})`}><SS s={[sx, sy]}><g transform="scale(0.78)"><Ovelha id="o8" expr="ri" piscar={pisca(a, 2)} maoD={[110 + acena, -250]} /></g></SS></g>
            )}
            <Em x={290} y={985} s={0.9}><SS s={[1.25, 0.8]}><Sombra expr="tonto" fase={a * 3} maoE={[-150, -10]} maoD={[150, -10]} /></SS></Em>
          </S>
        </>
      );
    },
    hud: () => <H>{ET("SEGUE PRAS OUTRAS 3", M.segue, 1440, 150, 66, -3)}</H>,
  },
];

const APOIO = montaApoio([
  { t: M.diabo, txt: "O DIABO TEM *PODER*" },
  { t: M.mas, txt: "MAS TEM *4 COISAS*…" },
  { t: M.nao, txt: "…QUE ELE *NÃO PODE* FAZER" },
  { t: M.tenta, txt: "A ÚLTIMA ELE *TENTA TODO DIA*", ate: T.I1a - 0.3 },
  { t: M.arrancar, txt: "NÃO PODE TE *ARRANCAR*" },
  { t: M.ninguem, txt: "“NINGUÉM AS *ARREBATARÁ*”" },
  { t: M.pai, txt: "“…DA MÃO DO MEU *PAI*”" },
  { t: M.cima, txt: "DUAS MÃOS *POR CIMA DE VOCÊ*" },
  { t: M.puxar, txt: "*PUXAR*" },
  { t: M.gritar, txt: "PUXAR · *GRITAR*" },
  { t: M.assustar, txt: "PUXAR · GRITAR · *ASSUSTAR*" },
  { t: M.arrancar2, txt: "ARRANCAR?" },
  { t: M.naoFim, txt: "*NÃO.*", ate: T.F1 - 0.2 },
  { t: M.segue, txt: "SEGUE O *BÍBLIA CONTADA*" },
], PLANOS.filter((p) => p.virada).map((p) => p.de));

const ACENDE = M.naoFim;
const Hud: React.FC<{ a: number }> = ({ a }) => (
  <H>
    <FaixaApoio a={a} lista={APOIO} />
    {a >= T.I1a && a < T.F1 - 0.15 && <Letreiro key="l1" n="1" texto="NÃO PODE TE ARRANCAR DA MÃO" de={q(T.I1a)} />}
    {a >= T.I1a && (
      <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
        <Rastreador total={4} feitos={a >= ACENDE ? 1 : 0} rotulo="4 coisas que ele não pode" acendeEm={q(ACENDE)} />
      </g>
    )}
  </H>
);

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 960, 540] as Cam3);
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...camCss(cam, p.tremor ? p.tremor(a) : [0, 0]) }}>{p.cena(a)}</div>
      {p.hud && <AbsoluteFill>{p.hud(a)}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

export const Teste5: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO5;
  const virando = p.virada && i > 0 && a - p.de < VIRADA;
  const prog = virando ? ir(a, p.de, p.de + VIRADA, 0, 1, Easing.inOut(Easing.cubic)) : 1;
  const borda = 1920 * (1 - prog) + 40;
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /></svg>
      <Cena p={p} a={a} ate={ate} />
      {virando && (
        <>
          <AbsoluteFill style={{ clipPath: `polygon(0 0, ${borda + 26}px 0, ${borda - 26}px 100%, 0 100%)` }}><Cena p={PLANOS[i - 1]} a={a} ate={p.de} /></AbsoluteFill>
          <AbaPagina x={borda} w={220 * Math.sin(Math.PI * prog) + 20} />
        </>
      )}
      <Hud a={a} />
      <F n="papelTopo" style={{ mixBlendMode: "multiply" }} />
      <F n="fibra" />
      {!semAudio && <Audio src={staticFile("episodios/05-teste-dinamica/mix.wav")} />}
    </AbsoluteFill>
  );
};
