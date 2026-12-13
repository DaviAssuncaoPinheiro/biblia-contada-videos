// Planos do ep. 5 — item 3 (resistir: o deserto), item 4 (acusação: Zacarias 3, a cruz, o tribunal) e final.
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { JESUS, Pt } from "../../estilo/personagens";
import { acao, amassa, arco, balanco, congela, estica, QuadroImpacto, Rastro, tremor, veloc, Velocidade } from "../../estilo/dinamica";
import { Brilhos, CarimboGrande, Em, Impacto, ir, linear, mola, Poeira, q, Sol, Lua, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Calendario, MaoGrande, Sombra } from "../05-teste-dinamica/elenco";
import { Balao, ET, F, H, Maos, OvelhaNaMao, Ov, Plano, Ps, push, Sb } from "./comum";
import { S_, Gloria } from "./planos1";
import {
  ANJO, Asas, Aviaozinho, Carimbador, Celular, Coleira, Corrente, Coroa, JOSUE, Livro, Manchas, MarteloJuiz, Megafone, Miguel, Moeda, Moscas, NuvemTriste, Pao, PAULO, Pedra,
  Pergaminho, Prego, RoloAcusacao, TunicaPendurada, TunicaSolta, ZACARIAS,
} from "./elenco";
import { T, fala, palavra as w } from "./tempos";

export const M2_ = {
  tres: T.I3a, resiste: w("I3a", "resiste."), quarenta: w("I3b", "quarenta"), deserto: w("I3b", "deserto,"), comer: w("I3b", "comer."), eai: w("I3b", "E"), diaboB: w("I3b", "diabo"), veio: w("I3b", "veio."),
  primeiro: T.I3c, pedra: w("I3c", "pedra:"), filho: w("V1", "Filho"), manda: w("V1", "manda"), pao: w("V1", "pão."),
  escrito1: T.J3a, depois2: T.I3d, templo: w("I3d", "templo:"), joga: T.V2, escrito2: T.J3b,
  depois3: T.I3e, reinos: w("I3e", "reinos"), tudo: T.V3, dou: w("V3", "dou."), adorar: w("V3", "adorar."),
  vai: T.J3c, satanas: w("J3c", "Satanás."), esta: w("J3c", "Está"), ao: w("J3c", "ao"), servira: w("J3c", "servirás."),
  foi: T.I3f, embora: w("I3f", "embora."),
  tiago: T.I3g, resista: w("I3g", "resista"), fugir: w("I3g", "fugir"), naoE: w("I3g", "Não"), eEle: w("I3g", "É", 3),
  arma: w("I3h", "arma:"), grito: w("I3h", "grito."), palavra: w("I3h", "Palavra."),
  quarta: T.I4a, todoDia: w("I4a", "todo"), ele4: T.I4b, condenar: w("I4b", "condenar."),
  apoc: T.I4c, acusador: w("I4c", "acusador."), dia: w("I4c", "dia"), noite: w("I4c", "noite."),
  aquela: T.I4d, voz: w("I4d", "voz"), v4: T.V4, denovo: w("V4", "novo?"), depois: w("V4", "Depois"), deusV: w("V4", "Deus"), cansou: w("V4", "cansou"),
  lembra: T.I4e, roupa4: w("I4e", "roupa"),
  zac: w("I4f", "Zacarias"), visao: w("I4f", "visão."), sumo: w("I4f", "sumo"), josue: w("I4f", "Josué,"), anjo: w("I4f", "anjo"), imunda: w("I4f", "imunda."), eZ: w("I4f", "E"), acusar: w("I4f", "acusar."),
  e4g: T.I4g, discute: w("I4g", "discute"), so: w("I4g", "Só"),
  d2: T.D2, repreenda: w("D2", "repreenda,"), satanasD: w("D2", "Satanás."),
  tirar: w("I4h", "tirar"), josue2: w("I4h", "Josué…"), vestir: w("I4h", "vestir"), limpa: w("I4h", "limpa."),
  repara4: T.I4i, sozinho: w("I4i", "sozinho."), foiDeus: w("I4i", "Foi"), trocou: w("I4i", "trocou"),
  paulo: T.I4j, nenhuma: w("I4j", "nenhuma"), cristo: w("I4j", "Cristo"),
  lembrar: w("I4k", "lembrar"), masK: w("I4k", "Mas"), divida: w("I4k", "dívida"), pregada: w("I4k", "pregada"), cruz: w("I4k", "cruz."),
  acusarL: w("I4l", "acusar."), masL: w("I4l", "Mas"), sentenca: w("I4l", "sentença"), eL: w("I4l", "E"), perdoado: w("I4l", "perdoado."),
  f1: T.F1, poderF: w("F1", "poder."), limiteF: w("F1", "limite."), voceF: w("F1", "você"), maoF: w("F1", "mão"), naoTem: w("F1", "não"),
  f2: T.F2, culpado: w("F2", "culpado."), ouvir: w("F2", "ouvir:"), nenhumaF: w("F2", "nenhuma"),
  f3: T.F3, contada: w("F3", "Contada."), proximo: w("F3", "próximo"), miguel: w("F3", "Miguel"), expulsou: w("F3", "expulsou"),
};
const M = M2_;
export const VOA = M.esta + 0.05;   // a Sombra é arremessada no 3º "está escrito"
export const REP = M.repreenda;      // onda do "O Senhor te repreenda"
export const PREGO = M.pregada + 0.15;
export const MARTELO = M.perdoado;

const DISC = (b: string, a: number) => fala(b, a);
const JESUS_D: typeof JESUS = { ...JESUS };

/** Jesus sentado na pedra do deserto */
const JesusPedra: React.FC<{ a: number; x?: number; y?: number; s?: number; expr?: React.ComponentProps<typeof Ps>["expr"]; boca?: number; maoD?: Pt; maoE?: Pt; olho?: Pt; brilho?: number; objD?: React.ReactNode }> = ({ a, x = 700, y = 930, s = 1.2, expr = "calmo", boca, maoD, maoE, olho, brilho, objD }) => (
  <g>
    <path d={`M${x - 150 * s} ${y} C${x - 160 * s} ${y - 120 * s} ${x + 150 * s} ${y - 130 * s} ${x + 150 * s} ${y} Z`} fill="#b39a78" stroke={COR.tinta} strokeWidth={5} />
    <Ps id="jd" a={a} {...JESUS_D} x={x} y={y - 60 * s} s={s} expr={expr} boca={boca} maoD={maoD ?? [60, -120]} maoE={maoE ?? [-60, -120]} olho={olho} brilho={brilho} objD={objD} />
  </g>
);

export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 3 · resistir
  // 28 · "Três: ele não pode ficar quando você resiste" — a ovelha ergue a Bíblia; a Sombra derrapa pra trás
  {
    de: T.I3a - 0.15, virada: true, cam: push(1.0, 1.06, 960, 560),
    tremor: (a) => tremor(a, [M.resiste], 12, 0.4),
    cena: (a) => {
      const avanca = ir(a, M.tres, M.resiste, 0, 300, Easing.inOut(Easing.quad));
      const recua = a > M.resiste ? acao(a, M.resiste, 0, -420, { prep: 0.05, recuo: 0, dur: 0.25, sobra: 0.1, assenta: 0.5 }) : 0;
      const ergue = acao(a, M.resiste - 0.05, 0, 1, { prep: 0.2, recuo: 0.2, dur: 0.15, sobra: 0.1 });
      const luz = a > M.resiste ? Math.max(0, 1 - (a - M.resiste) * 0.6) : 0;
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={420 + avanca + recua} y={940} s={1.2} rot={a > M.resiste ? -10 : 0} expr={a > M.resiste ? "susto" : "sonso"} olho={[14, 0]} fase={a * 5}
              maoD={a > M.resiste ? [60, -320] : [160, -140]} maoE={a > M.resiste ? [-160, -300] : [-120, -60]} garraD={a < M.resiste} />
            {a > M.resiste && <Poeira a={a} de={M.resiste} x={420 + avanca + recua + 80} y={940} />}
            <Ov a={a} x={1300} y={940} s={1.15} expr={a > M.resiste ? "ri" : "nervosa"} olho={[-14, 0]} maoE={[-40 - 60 * ergue, -140 - 150 * ergue]} maoD={[30, -150 - 140 * ergue]}
              objE={<g transform="translate(-10 -40) scale(0.8)"><Livro brilho={luz} /></g>} />
            {a > M.resiste && <Impacto a={a} de={M.resiste} x={1230} y={600} r={150} n={12} />}
          </S_>
        </>
      );
    },
  },
  // 29 · "Jesus passou quarenta dias no deserto, sem comer" — contador de dias riscado
  {
    de: T.I3b - 0.12, cam: push(1.0, 1.08, 900, 560),
    cena: (a) => {
      const dias = Math.round(ir(a, M.quarenta, M.deserto + 0.4, 1, 40, linear));
      const ronco = a > M.comer && a < M.comer + 0.8;
      return (
        <>
          <F n="deserto" />
          <S_>
            <JesusPedra a={a} expr={a > M.comer ? "triste" : "olhos-fechados"} maoD={[40, -100]} maoE={[-40, -100]} />
            <g transform="translate(1340 420) rotate(-3)">
              <path d="M-230 -150 L230 -156 L236 150 L-226 156 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
              {Array.from({ length: Math.min(dias, 40) }, (_, i) => {
                const g = Math.floor(i / 5), k = i % 5, col = g % 4, lin = Math.floor(g / 4);
                const x = -190 + col * 100 + k * 16, y = -100 + lin * 120;
                return k === 4 ? <path key={i} d={`M${x - 70} ${y + 70} L${x + 6} ${y - 4}`} stroke={COR.verm} strokeWidth={6} strokeLinecap="round" /> : <path key={i} d={`M${x} ${y - 10} L${x + 2} ${y + 70}`} stroke={COR.tinta} strokeWidth={6} strokeLinecap="round" />;
              })}
            </g>
            {ronco && <text x={760} y={680} fontFamily={FONTE.mao} fontSize={60} fill={COR.verm} transform={`rotate(-8 760 680)`}>ronc…</text>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("40 DIAS SEM COMER", M.quarenta, 1340, 170, 62, 2)}<Carimbo texto="MT 4:2" de={q(M.quarenta)} /></H>,
  },
  // 30 · "E aí o diabo veio." — a Sombra surge da areia atrás da pedra
  {
    de: M.eai - 0.12, cam: push(1.05, 1.12, 940, 560),
    cena: (a) => {
      const yF = (t: number) => acao(t, M.diaboB, 520, 0, { prep: 0.3, recuo: 0.1, dur: 0.2, sobra: 0.1, assenta: 0.55 });
      const [al, tv] = estica(veloc(yF, a), 0.0004, 0.45);
      return (
        <>
          <F n="deserto" />
          <S_>
            <Sb x={1180} y={960 + yF(a)} s={1.15} ss={[tv, al]} expr="sonso" olho={[-14, 0]} fase={a * 5} maoE={[-150, -120]} maoD={[120, -60]} chifre={balanco(a, [M.diaboB + 0.3], 14, 3)} />
            <path d="M960 960 C980 900 1380 900 1400 960 Z" fill="#e2c999" stroke={COR.tinta} strokeWidth={5} />
            {a > M.diaboB + 0.2 && <Poeira a={a} de={M.diaboB + 0.2} x={1180} y={950} s={1.3} />}
            <JesusPedra a={a} x={640} expr="calmo" olho={[10, 0]} />
          </S_>
        </>
      );
    },
  },
  // 31 · "Primeiro, mostrou uma pedra: Se você é o Filho de Deus, manda essa pedra virar pão." — balão com o pão
  {
    de: T.I3c - 0.12, cam: push(1.12, 1.22, 1000, 520, 980, 500),
    cena: (a) => {
      const mostra = acao(a, M.pedra, 0, 1, { prep: 0.15, recuo: 0.1, dur: 0.18, sobra: 0.12 });
      const pensa = mola(a, M.pao - 0.2);
      return (
        <>
          <F n="deserto" />
          <S_>
            <JesusPedra a={a} x={620} expr="calmo" olho={[10, 0]} />
            <Sb x={1180} y={960} s={1.15} expr={a > T.V1 ? "sonso" : "ri"} boca={a > T.V1 ? 0.15 + DISC("V1", a) * 0.8 : undefined} olho={[-14, 0]} fase={a * 5}
              maoD={[-40 - 170 * mostra, -150 - 80 * mostra]} maoE={[-120, -60]} extra={<g transform={`translate(${-40 - 170 * mostra} ${-190 - 80 * mostra})`}><Pedra /></g>} />
            {pensa > 0.01 && (
              <g transform={`translate(1380 300) scale(${pensa})`}>
                <circle cx={-170} cy={180} r={14} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4} />
                <circle cx={-130} cy={130} r={22} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4} />
                <ellipse cx={0} cy={0} rx={150} ry={110} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
                <Pao s={1.5} />
              </g>
            )}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("“VIRA PÃO”", M.manda, 560, 200, 64, -3)}<Carimbo texto="MT 4:3" de={q(M.filho)} /></H>,
  },
  // 32 · J3a "Está escrito." (1º) — carimbo; a pedra cai no rabo da Sombra
  {
    de: T.J3a - 0.1, cam: push(1.05, 1.0, 900, 540),
    tremor: (a) => tremor(a, [T.J3a + 0.1], 10, 0.3),
    cena: (a) => {
      const cai = M.escrito1 + 0.35;
      const yP = a < M.escrito1 + 0.1 ? 0 : ir(a, M.escrito1 + 0.1, cai, 0, 210, Easing.in(Easing.quad));
      const pula = acao(a, cai, 0, -90, { prep: 0.02, recuo: 0, dur: 0.12, sobra: 0.2 });
      const [sx, sy] = amassa(a, [cai], 0.3);
      return (
        <>
          <F n="deserto" />
          <S_>
            <JesusPedra a={a} x={620} expr="calmo" boca={DISC("J3a", a)} olho={[10, 0]} maoD={[120, -220]} objD={<g transform="translate(20 -20) scale(0.55)"><Livro aberto={1} brilho={0.6} /></g>} />
            <Sb x={1220} y={960 + pula} s={1.15} ss={[sx, sy]} expr={a > cai ? "grita" : "sonso"} olho={[-14, 0]} fase={a * 6} maoD={a > cai ? [-60, -320] : [-210, -230]} maoE={a > cai ? [-200, -260] : [-120, -60]} />
            {a < cai + 0.5 && <g transform={`translate(${1010} ${730 + yP})`}><Pedra /></g>}
            {a > cai && <Impacto a={a} de={cai} x={1100} y={940} r={80} />}
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="ESTÁ ESCRITO" a={a} de={M.escrito1} x={1300} y={340} s={0.5} rot={-6} /></H>,
  },
  // 33 · "Depois, levou Jesus pro alto do templo" — no pináculo, a cidade lá embaixo
  {
    de: T.I3d - 0.12, virada: false, cam: (a, de, ate) => [ir(a, de, ate, 1.25, 1.08), 960, ir(a, de, ate, 380, 600)],
    cena: (a) => (
      <>
        <F n="templo" />
        <S_>
          <Ps id="jt" a={a} {...JESUS} x={760} y={740} s={1.0} expr="calmo" olho={[10, 0]} />
          <Sb x={1180} y={740} s={0.95} expr="sonso" olho={[-12, 10]} fase={a * 5} maoD={[160, -40 + Math.sin(a * 3) * 20]} maoE={[-130, -70]} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 600 + ((a * 300) % 200)} ${200 + i * 90} l120 4`} stroke={COR.tinta} strokeWidth={3} opacity={0.4} />)}
        </S_>
      </>
    ),
    hud: () => <H>{ET("O ALTO DO TEMPLO", M.templo, 960, 160, 64, -2)}</H>,
  },
  // 34 · V2 "Se joga." — close na Sombra apontando pra baixo
  {
    de: T.V2 - 0.1, cam: push(1.3, 1.4, 1150, 520, 1150, 540),
    cena: (a) => (
      <>
        <F n="templo" />
        <S_>
          <Ps id="jt2" a={a} {...JESUS} x={760} y={740} s={1.0} expr="calmo" olho={[10, 0]} />
          <Sb x={1180} y={740} s={0.95} expr="sonso" boca={0.15 + DISC("V2", a) * 0.85} olho={[-10, 12]} fase={a * 5} maoD={[230, 40 + Math.sin(a * 14) * 16]} maoE={[-140, -80]} />
          {[0, 1].map((i) => { const t = (a * 1.5 + i * 0.5) % 1; return <path key={i} d={`M1430 ${740 + t * 200} l-24 -30 M1430 ${740 + t * 200} l24 -30`} stroke={COR.verm} strokeWidth={9} strokeLinecap="round" opacity={1 - t} />; })}
        </S_>
      </>
    ),
    hud: (a) => <H><Balao x={1350} y={300} texto="SE JOGA!" k={mola(a, M.joga)} tam={70} cauda={[-120, 160]} /><Carimbo texto="MT 4:6" de={q(M.joga)} /></H>,
  },
  // 35 · J3b "Está escrito." (2º) — a onda empurra a Sombra até a beira; ela se equilibra
  {
    de: T.J3b - 0.1, cam: push(1.08, 1.04, 960, 560),
    tremor: (a) => tremor(a, [M.escrito2 + 0.1], 16, 0.35),
    cena: (a) => {
      const em = M.escrito2 + 0.1;
      const empurra = a < em ? 0 : acao(a, em, 0, 260, { prep: 0, recuo: 0, dur: 0.2, sobra: 0.15, assenta: 0.4 });
      const equil = a > em + 0.3 ? Math.sin((a - em) * 9) * 14 * Math.max(0.3, 1 - (a - em) * 0.4) : 0;
      return (
        <>
          <F n="templo" />
          <S_>
            <Ps id="jt3" a={a} {...JESUS} x={720} y={740} s={1.0} expr="calmo" boca={DISC("J3b", a)} olho={[10, 0]} maoD={[120, -230]} />
            <Em x={1100 + empurra} y={740} rot={equil}>
              <Sombra expr={a > em ? "susto" : "sonso"} suor={a > em + 0.3} olho={[-10, 10]} fase={a * 7}
                maoE={a > em ? [-150 + Math.sin(a * 16) * 40, -260] : [-130, -70]} maoD={a > em ? [150 - Math.sin(a * 16) * 40, -260] : [130, -70]} />
            </Em>
            {a > em && a < em + 0.5 && <Impacto a={a} de={em} x={980} y={560} r={120} n={10} />}
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="ESTÁ ESCRITO" a={a} de={M.escrito2} x={1250} y={340} s={0.62} rot={-8} /></H>,
  },
  // 36 · "mostrou todos os reinos do mundo: Tudo isso eu te dou. É só me adorar." — chuva de moedas, coroas
  {
    de: T.I3e - 0.12, virada: false, cam: push(1.0, 1.08, 960, 600, 960, 560),
    cena: (a) => {
      const abre = acao(a, M.reinos, 0, 1, { prep: 0.2, recuo: 0.15, dur: 0.18, sobra: 0.12 });
      const aponta = a > M.adorar;
      return (
        <>
          <F n="montanha" />
          <S_>
            {a > M.dou - 0.1 && Array.from({ length: 16 }, (_, i) => {
              const t0 = M.dou - 0.1 + (i % 8) * 0.12, y = ir(a, t0, t0 + 0.9, -80, 900, Easing.in(Easing.quad));
              return <g key={i} transform={`translate(${380 + (i * 137) % 1200} ${y}) rotate(${a * 200 + i * 30}) scale(${1 - 0.6 * Math.abs(Math.sin(a * 8 + i))} 1)`}><Moeda s={0.9} /></g>;
            })}
            {[[600, 380, 1], [1360, 360, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(a * 2 + i) * 14 + (1 - abre) * 400})`} opacity={abre}><Coroa s={s * 1.2} /></g>)}
            <Ps id="jm" a={a} {...JESUS} x={560} y={930} s={1.15} expr="calmo" olho={[10, 0]} />
            <Sb x={1220} y={930} s={1.2} expr={aponta ? "sonso" : "ri"} boca={a > T.V3 ? 0.15 + DISC("V3", a) * 0.8 : undefined} olho={[-12, 0]} fase={a * 5}
              maoE={aponta ? [-200, 40] : [-240 * abre - 60, -150 - 120 * abre]} maoD={[200 * abre + 60, -150 - 120 * abre]} />
            {aponta && <path d="M840 990 L1100 990" stroke={COR.verm} strokeWidth={60} opacity={0.8} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("“É SÓ ME ADORAR”", M.adorar, 1300, 170, 62, 3, COR.verm)}<Carimbo texto="MT 4:9" de={q(M.dou)} /></H>,
  },
  // 37 · J3c "Vai embora, Satanás. Está escrito" — Jesus se levanta e aponta; no 3º carimbo a Sombra voa longe
  {
    de: T.J3c - 0.12, cam: push(1.0, 1.0, 960, 540),
    tremor: (a) => tremor(a, [M.satanas, VOA], 20, 0.45),
    cena: (a) => {
      const levanta = acao(a, M.vai, 0, 1, { prep: 0.2, recuo: 0.1, dur: 0.2, sobra: 0.08 });
      const aS = congela(a, [VOA], 5);
      const vento = a > M.satanas ? Math.min(1, (a - M.satanas) * 3) : 0;
      const P0: Pt = [1220 + 60 * vento, 930];
      const voo = (t: number): [number, number] => { const [x, y] = arco(t, VOA, VOA + 0.7, P0, [2300, 120], 260, Easing.out(Easing.quad)); return [x, y]; };
      const solto = aS > VOA;
      const [xS, yS] = solto ? voo(aS) : P0;
      const estrela = a > VOA + 0.75 && a < VOA + 1.4;
      return (
        <>
          <F n="montanha" />
          <S_>
            <Brilho cx={560} cy={600} rx={360 + 200 * vento} ry={360 + 200 * vento} cor="#fff3c4" op={0.4 * vento} />
            <Ps id="jm2" a={a} {...JESUS} x={560} y={930 - 20 * levanta} s={1.15 + 0.08 * levanta} expr="fala" boca={DISC("J3c", a)} olho={[12, 0]} maoD={[160 + 60 * levanta, -230 - 60 * levanta]} dedoD />
            {solto && <Rastro pos={(t) => voo(congela(t, [VOA], 5))} a={a} larg={120} cor="#3b3040" />}
            <Em x={xS} y={yS} rot={solto ? ir(aS, VOA, VOA + 0.7, 0, 540) : -8 * vento}>
              <Sombra expr={solto ? "susto" : a > M.satanas ? "medo" : "sonso"} olho={[-12, 0]} fase={a * 7} maoE={solto ? [-200, -300] : [-150, -200 * vento - 60]} maoD={solto ? [200, -300] : [150, -200 * vento - 60]} />
            </Em>
            <QuadroImpacto a={a} t={VOA} x={1240} y={760} r={320} />
            {estrela && <Brilhos a={a} pts={[[1780, 140, 34]]} cor="#f2c14e" />}
            {a > M.satanas && a < M.satanas + 0.6 && <Velocidade a={a} de={M.satanas} ate={M.satanas + 0.6} x={900} y={640} r={200} abre={140} />}
          </S_>
        </>
      );
    },
    hud: (a) => <H>{ET("“VAI EMBORA, SATANÁS”", M.vai, 760, 160, 64, -3)}<CarimboGrande texto="ESTÁ ESCRITO" a={a} de={M.esta} x={1240} y={360} s={0.75} rot={-6} /></H>,
  },
  // 38 · "ao Senhor teu Deus adorarás, e só a ele servirás" — o versículo se escreve no pergaminho
  {
    de: M.ao - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => (
      <>
        <F n="montanha" />
        <S_>
          <Brilho cx={960} cy={500} rx={700} ry={460} cor="#fff3c4" op={0.6} />
          <g transform="translate(960 470) rotate(-1.5)"><Pergaminho linhas={["“Ao Senhor teu Deus adorarás,", "e só a ele servirás.”"]} mostra={ir(a, M.ao, M.servira + 0.5, 0, 1, linear)} w={1200} /></g>
          <Ps id="jm3" a={a} {...JESUS} x={300} y={1000} s={0.9} expr="sorriso" olho={[10, -6]} />
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="MT 4:10" de={q(M.ao)} /></H>,
  },
  // 39 · "E o diabo foi embora." — lá longe, a Sombra corre pelas dunas
  {
    de: T.I3f - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const x = ir(a, M.foi, M.foi + 2.2, 1200, 1900, linear);
      const pula = Math.abs(Math.sin(a * 14)) * 16;
      return (
        <>
          <F n="deserto" />
          <S_>
            <Sb x={x} y={640 - pula} s={0.32} expr="susto" olho={[14, 0]} fase={a * 10} maoE={[-150, -260]} maoD={[150, -260]} />
            {[0, 1, 2].map((i) => <circle key={i} cx={x - 40 - i * 34} cy={636 - i * 4} r={14 - i * 3} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={2} opacity={0.8 - i * 0.2} />)}
            <Ps id="jf" a={a} {...JESUS} x={620} y={940} s={1.2} expr="sorriso" olho={[14, -6]} maoD={[70, -110]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("FOI EMBORA", M.embora, 1420, 380, 70, 3, COR.verm)}<Carimbo texto="MT 4:11" de={q(M.foi)} /></H>,
  },
  // 40 · "Tiago escreveu: resista ao diabo, e ele vai fugir de você." — a ovelha ergue a Bíblia; a Sombra foge
  {
    de: T.I3g - 0.12, virada: false, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const ergue = acao(a, M.resista, 0, 1, { prep: 0.2, recuo: 0.2, dur: 0.15, sobra: 0.1 });
      const foge = a > M.fugir ? ir(a, M.fugir, M.fugir + 0.9, 0, -1100, Easing.in(Easing.quad)) : 0;
      const pula = a > M.fugir ? Math.abs(Math.sin(a * 16)) * 26 : 0;
      return (
        <>
          <F n="ceu" />
          <S_>
            <Sb x={720 + foge} y={940 - pula} s={1.1} esp={a > M.fugir} expr={a > M.resista + 0.3 ? "susto" : "sonso"} olho={[14, 0]} fase={a * 8}
              maoE={a > M.fugir ? [-160, -300] : [-120, -60]} maoD={a > M.fugir ? [160, -300] : [150, -140]} />
            {a > M.fugir && <Poeira a={a} de={M.fugir} x={760} y={940} s={1.2} />}
            {a > M.fugir && <Velocidade a={a} de={M.fugir} ate={M.fugir + 1.2} x={720 + foge + 120} y={800} r={80} abre={50} />}
            <Ov a={a} x={1300} y={940} s={1.15} expr={a > M.fugir + 0.2 ? "boquiaberta" : "feliz"} olho={[-14, 0]} maoE={[-40 - 60 * ergue, -140 - 150 * ergue]} maoD={[30, -150 - 140 * ergue]}
              objE={<g transform="translate(-10 -40) scale(0.8)"><Livro brilho={ergue} /></g>} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TIAGO", T.I3g, 1640, 440, 56, -3)}{ET("RESISTA", M.resista, 1300, 300, 70, 3)}<Carimbo texto="TG 4:7" de={q(M.resista)} /></H>,
  },
  // 41 · "Não é você que foge dele. É ele que foge de você." — dois cartões: errado × certo
  {
    de: M.naoE - 0.12, cam: push(1.0, 1.03, 960, 540),
    cena: (a) => {
      const k1 = mola(a, M.naoE), k2 = mola(a, M.eEle);
      const corre = (a * 2.2) % 1;
      return (
        <>
          <F n="ceu" />
          <S_>
            <g transform={`translate(520 520) rotate(-2) scale(${0.6 + 0.4 * k1})`} opacity={Math.min(1, k1 * 2)}>
              <path d="M-400 -330 L400 -340 L410 330 L-396 340 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
              <Sb x={160} y={220} s={0.7} expr="ri" esp olho={[-12, 0]} fase={a * 6} maoE={[-120, -80]} maoD={[140, -160]} />
              <Ov a={a} x={-160 - corre * 30} y={220 - Math.abs(Math.sin(a * 14)) * 14} s={0.7} esp expr="nervosa" suor olho={[14, 0]} maoE={[-100, -200]} maoD={[100, -200]} />
            </g>
            <g transform={`translate(1400 520) rotate(2) scale(${0.6 + 0.4 * k2})`} opacity={Math.min(1, k2 * 2)}>
              <path d="M-400 -330 L400 -340 L410 330 L-396 340 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
              <Ov a={a} x={-160} y={220} s={0.7} expr="ri" olho={[14, 0]} maoE={[-90, -260]} objE={<g transform="translate(-10 -40) scale(0.6)"><Livro brilho={0.6} /></g>} />
              <Sb x={160 + corre * 30} y={220 - Math.abs(Math.sin(a * 14)) * 14} s={0.7} expr="susto" olho={[14, 0]} fase={a * 8} maoE={[-150, -260]} maoD={[150, -260]} />
            </g>
          </S_>
          <H>
            {a > M.naoE + 0.4 && <Xis a={a} de={M.naoE + 0.4} cx={520} cy={520} tam={420} sw={24} />}
            {a > M.eEle + 0.5 && <path d="M1250 540 L1360 660 L1580 380" stroke={COR.salvia2} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#tinta)" />}
          </H>
        </>
      );
    },
  },
  // 42 · "E repara na arma: não foi grito. Foi a Palavra." — megafone riscado; a Bíblia abre e brilha
  {
    de: T.I3h - 0.12, cam: push(1.0, 1.12, 960, 540),
    cena: (a) => {
      const abre = ir(a, M.palavra - 0.2, M.palavra + 0.15, 0, 1);
      return (
        <>
          <F n="escuro" />
          <S_>
            <g transform={`translate(560 520) scale(${1.6})`} opacity={a < M.palavra ? 1 : Math.max(0, 1 - (a - M.palavra) * 3)}><Megafone /></g>
            <g transform="translate(1340 560)">
              {abre > 0 && <g transform={`rotate(${a * 8})`}><path d={Array.from({ length: 24 }, (_, i) => { const g = (i / 24) * Math.PI * 2; return `M${Math.cos(g) * 180} ${Math.sin(g) * 180} L${Math.cos(g) * (300 + 120 * abre)} ${Math.sin(g) * (300 + 120 * abre)}`; }).join(" ")} stroke="#f3e2b4" strokeWidth={6} opacity={abre} /></g>}
              <Livro aberto={abre} brilho={abre} s={1.8} />
            </g>
          </S_>
          <H>{a > M.grito && <Xis a={a} de={M.grito + 0.1} cx={560} cy={520} tam={300} sw={20} />}</H>
        </>
      );
    },
    hud: () => <H>{ET("NÃO FOI GRITO", M.grito, 560, 860, 60, -3)}{ET("A PALAVRA", M.palavra, 1340, 900, 72, 3, COR.verm)}</H>,
  },

  // ================================================================ ITEM 4 · acusação
  // 43 · "E a quarta. A que ele tenta todo dia." — o calendário: a Sombra risca um dia atrás do outro
  {
    de: T.I4a - 0.15, virada: true, cam: push(1.05, 1.12, 960, 540),
    cena: (a) => {
      const risca = (i: number) => M.quarta + 0.5 + i * 0.32;
      const n = Math.max(0, Math.min(8, Math.floor((a - M.quarta - 0.5) / 0.32) + 1));
      const alvo = Math.min(7, Math.max(0, n - 1));
      const mx = 1220 - 150 + (alvo % 4) * 100, my = 470 + Math.floor(alvo / 4) * 130;
      return (
        <>
          <F n="escuro" />
          <S_>
            <g transform="translate(1220 500)"><circle cx={0} cy={-196} r={8} fill={COR.tinta} /><Calendario /></g>
            {Array.from({ length: 8 }, (_, i) => <Xis key={i} a={a} de={risca(i)} cx={1220 - 150 + (i % 4) * 100} cy={466 + Math.floor(i / 4) * 130} tam={70} sw={10} />)}
            <Sb x={620} y={980} s={1.25} expr="sonso" olho={[14, -10]} fase={a * 5} maoD={[(mx - 620) / 1.25, (my - 980) / 1.25]} maoE={[-120, -60]} />
          </S_>
        </>
      );
    },
  },
  // 44 · "Ele não pode te condenar." — o carimbo CULPADO quica na ficha e acerta a própria Sombra
  {
    de: T.I4b - 0.12, cam: push(1.05, 1.0, 960, 560),
    tremor: (a) => tremor(a, [M.condenar + 0.1], 12, 0.3),
    cena: (a) => {
      const bate = M.condenar + 0.1;
      const desce = a < bate ? acao(a, bate - 0.05, 0, 1, { prep: 0.35, recuo: 0.4, dur: 0.08, sobra: 0 }) : 1;
      const quica = a > bate ? arco(a, bate, bate + 0.55, [0, 0], [-180, -60], 260) : [0, 0, 0];
      const acerta = a > bate + 0.55;
      const yC = 520 + 240 * desce;
      return (
        <>
          <F n="escuro" />
          <S_>
            <path d="M200 900 L1720 880 L1800 1120 L120 1120 Z" fill="#7a4c2c" stroke={COR.tinta} strokeWidth={6} />
            <g transform="translate(1040 840) rotate(-4)">
              <path d="M-180 -110 L180 -116 L186 110 L-176 116 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
              <g transform="translate(-100 70) scale(0.4)"><Ov a={a} x={0} y={0} expr={a > bate ? "surpresa" : "triste"} /></g>
              <path d="M-20 -60 L140 -64 M-20 -20 L120 -22 M-20 20 L140 18" stroke={COR.tinta} strokeWidth={3} />
            </g>
            <g transform={`translate(${1040 + quica[0]} ${yC + quica[1]}) rotate(${a > bate ? ir(a, bate, bate + 0.55, 0, -200) : 0})`}><Carimbador /></g>
            <Sb x={640} y={980} s={1.2} expr={acerta ? "tonto" : a > bate ? "susto" : "sonso"} olho={[14, 0]} fase={a * 5} maoD={a < bate ? [(1040 - 640) / 1.2, (yC - 100 - 980) / 1.2] : [200, -200]} maoE={[-120, -60]} />
            {a > bate && a < bate + 0.4 && <Impacto a={a} de={bate} x={1040} y={840} r={140} />}
            {acerta && <Impacto a={a} de={bate + 0.55} x={660} y={680} r={90} />}
            {acerta && <Brilhos a={a} pts={[[600, 560, 0.8], [700, 540, 0.7]]} cor="#f2c14e" />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO PODE TE CONDENAR", M.condenar, 960, 160, 66, -2, COR.verm)}</H>,
  },
  // 45 · "Apocalipse chama o diabo de acusador. Que acusa dia e noite." — tribunal; sol e lua se revezando na janela
  {
    de: T.I4c - 0.12, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const ciclo = a > M.dia ? Math.floor((a - M.dia) * 4) % 2 : 0;
      return (
        <>
          <F n="tribunal" />
          <S_>
            {[270, 1650].map((x) => <g key={x} transform={`translate(${x} 280) scale(0.9)`}>{ciclo ? <Lua /> : <Sol />}</g>)}
            {ciclo === 1 && <rect x={0} y={0} width={1920} height={1080} fill="#1f2433" opacity={0.25} />}
            <Sb x={260} y={760} s={1.0} expr="bravo" boca={0.3 + Math.abs(Math.sin(a * 9)) * 0.5} olho={[14, 0]} fase={a * 5} maoD={[260, -200]} maoE={[-120, -100 + Math.sin(a * 6) * 30]} />
            <Ov a={a} x={1670} y={790} s={0.9} expr="triste" olho={[-12, 6]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O ACUSADOR", M.acusador, 960, 860, 70, -2, COR.verm)}{ET("DIA E NOITE", M.dia, 960, 960, 56, 2)}<Carimbo texto="AP 12:10" de={q(M.apoc)} /></H>,
  },
  // 46 · "É aquela voz na sua cabeça:" — a ovelha sozinha; a Sombrinha cochicha no ombro
  {
    de: T.I4d - 0.12, cam: push(1.15, 1.3, 960, 600, 1000, 560),
    cena: (a) => (
      <>
        <F n="ceuNoite" />
        <S_>
          <Ov a={a} x={960} y={930} s={1.2} expr="triste" olho={[10, 8]} />
          <Sb x={1150} y={640} s={0.45} expr="sonso" olho={[-14, 6]} fase={a * 5} maoD={[-150, -260]} maoE={[-60, -60]} boca={0.3} />
          {[0, 1, 2, 3].map((i) => { const t = ((a - T.I4d) * 0.8 + i * 0.25) % 1; return <text key={i} x={1080 + Math.sin(i * 2) * 120 + t * 80} y={500 - t * 160} fontFamily={FONTE.mao} fontSize={40} fill="#cfc4dc" opacity={(1 - t) * 0.9}>{["culpa", "de novo", "fracasso", "olha você"][i]}</text>; })}
        </S_>
      </>
    ),
  },
  // 47 · V4 "Você de novo? Depois de tudo que você fez? Deus cansou de você." — o rolo de acusações desce e soterra a ovelha
  {
    de: T.V4 - 0.1, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const comp = ir(a, M.v4 + 0.2, M.cansou + 0.6, 80, 860, Easing.out(Easing.quad));
      const encolhe = ir(a, M.depois, M.cansou + 0.6, 0, 1);
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={600} y={720} s={1.25} expr="bravo" boca={0.15 + DISC("V4", a) * 0.85} olho={[14, 4]} fase={a * 5} maoD={[200, -200]} maoE={[-140, -120]} chifre={balanco(a, [M.denovo, M.depois, M.deusV], 10, 3)} />
            <g transform="translate(860 180)"><RoloAcusacao comp={comp} larg={240} /></g>
            <Ov a={a} x={1300} y={960} s={1.05 - 0.2 * encolhe} ss={[1 + encolhe * 0.08, 1 - encolhe * 0.08]} expr={a > M.cansou ? "chora" : "triste"} lagrima={a > M.cansou ? 1 : 0} olho={[-12, 6]} />
          </S_>
        </>
      );
    },
    hud: (a) => <H>
      <Balao x={1180} y={200} texto="VOCÊ DE NOVO?" k={mola(a, M.denovo - 0.3) * (a < M.depois - 0.05 ? 1 : 0)} tam={58} cauda={[-300, 140]} />
      <Balao x={1240} y={200} texto="DEPOIS DE TUDO?" k={mola(a, M.depois) * (a < M.deusV - 0.05 ? 1 : 0)} tam={58} cauda={[-340, 140]} />
      <Balao x={1260} y={200} texto="DEUS CANSOU DE VOCÊ" k={mola(a, M.deusV)} tam={58} cauda={[-360, 140]} fundo="#3b3040" cor={COR.papelClaro} />
    </H>,
  },
  // 48 · "Lembra da roupa suja?" — volta o varal
  {
    de: T.I4e - 0.15, virada: false, cam: push(1.15, 1.3, 960, 520),
    cena: (a) => (
      <>
        <F n="escuro" />
        <S_>
          <path d="M80 300 Q960 360 1840 300" stroke={COR.tinta} strokeWidth={6} fill="none" />
          <g transform={`translate(960 334) rotate(${Math.sin(a * 1.5) * 3})`}><TunicaPendurada manchas={1} /></g>
          <Moscas a={a} x={960} y={520} r={190} n={5} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("A ROUPA SUJA", M.roupa4, 960, 900, 66, -2, COR.verm)}</H>,
  },
  // 49 · "O profeta Zacarias teve uma visão." — o profeta à noite; um círculo de luz se abre
  {
    de: w("I4f", "O") - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const abre = ir(a, M.visao - 0.3, M.visao + 0.5, 0, 1);
      return (
        <>
          <F n="ceuNoite" />
          <S_>
            <circle cx={1280} cy={420} r={300 * abre} fill="#fff3c4" stroke={COR.ouro} strokeWidth={10} opacity={0.9} />
            {abre > 0.6 && <Gloria a={a} x={1280} y={420} r={150} />}
            <Ps id="zc" a={a} {...ZACARIAS} x={640} y={960} s={1.3} expr={a > M.visao ? "espanto" : "olhos-fechados"} olho={[12, -12]} maoD={[90, -230]} maoE={[-70, -120]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ZACARIAS", M.zac, 640, 300, 70, -3)}<Carimbo texto="ZC 3" de={q(M.zac)} /></H>,
  },
  // 50 · "o sumo sacerdote Josué, diante do anjo do Senhor. Com a roupa imunda." — dentro da visão
  {
    de: w("I4f", "O", 2) - 0.12, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="transfig" />
        <S_>
          <Ps id="an" a={a} {...ANJO} x={1380} y={900} s={1.25} expr="calmo" olho={[-12, 0]} atras={<Asas />} />
          <Ps id="js5" a={a} k={2} {...JOSUE(false)} x={700} y={910} s={1.2} expr={a > M.imunda ? "triste" : "calmo"} olho={[10, 8]} frente={<Manchas k={ir(a, M.imunda - 0.3, M.imunda + 0.2, 0.5, 1)} />} />
          {a > M.imunda && <Moscas a={a} x={700} y={640} r={160} n={4} />}
        </S_>
      </>
    ),
    hud: () => <H>{ET("JOSUÉ, O SUMO SACERDOTE", M.josue, 700, 300, 54, -3)}{ET("ANJO DO SENHOR", M.anjo, 1380, 300, 54, 3, COR.ouro2)}</H>,
  },
  // 51 · "E o diabo do lado, pronto pra acusar." — a Sombra brota ao lado com o rolo
  {
    de: M.eZ - 0.12, cam: push(1.0, 1.04, 900, 540),
    cena: (a) => {
      const yF = acao(a, M.eZ + 0.15, 500, 0, { prep: 0.25, recuo: 0.1, dur: 0.2, sobra: 0.1 });
      const comp = ir(a, M.acusar - 0.3, M.acusar + 0.5, 60, 420);
      return (
        <>
          <F n="transfig" />
          <S_>
            <Ps id="an2" a={a} {...ANJO} x={1500} y={900} s={1.15} expr="calmo" olho={[-12, 0]} atras={<Asas />} />
            <Ps id="js6" a={a} k={2} {...JOSUE(false)} x={900} y={910} s={1.2} expr="triste" olho={[-10, 8]} frente={<Manchas />} />
            <Sb x={380} y={950 + yF} s={1.1} expr="sonso" olho={[14, 0]} fase={a * 5} maoD={[230, -260]} maoE={[-150, -200]}
              extra={<g transform="translate(-150 -230)"><RoloAcusacao comp={comp} larg={140} /></g>} />
            <Moscas a={a} x={900} y={640} r={160} n={3} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("PRONTO PRA ACUSAR", M.acusar, 520, 200, 60, -3, COR.verm)}<Carimbo texto="ZC 3:1" de={q(M.eZ)} /></H>,
  },
  // 52 · "E Deus nem discute com ele. Só diz:" — a Sombra esbraveja; a luz levanta a mão
  {
    de: T.I4g - 0.12, cam: push(1.05, 1.1, 900, 540),
    cena: (a) => {
      const palma = acao(a, M.so, 0, 1, { prep: 0.15, recuo: 0.1, dur: 0.2, sobra: 0.1 });
      return (
        <>
          <F n="transfig" />
          <S_>
            <Gloria a={a} x={1540} y={300} r={200} />
            <g transform={`translate(1500 ${520 + (1 - palma) * 500}) rotate(-90) scale(1.0 -1)`} opacity={palma}><MaoGrande luz fecha={0} /><MaoGrande luz fecha={0} parte="frente" /></g>
            <Ps id="js7" a={a} k={2} {...JOSUE(false)} x={960} y={910} s={1.2} expr="triste" olho={[-10, 8]} frente={<Manchas />} />
            <Sb x={420} y={950} s={1.1} expr="grita" boca={0.4 + Math.abs(Math.sin(a * 12)) * 0.6} olho={[14, -4]} fase={a * 7} maoD={[200, -240 + Math.sin(a * 14) * 40]} maoE={[-160, -200 + Math.cos(a * 14) * 40]} />
          </S_>
        </>
      );
    },
    hud: (a) => <H><Balao x={520} y={260} texto="BLÁ-BLÁ-BLÁ #@%!" k={mola(a, M.e4g)} tam={52} cauda={[-40, 180]} />{ET("NEM DISCUTE", M.discute, 1400, 860, 60, 3)}</H>,
  },
  // 53 · D2 "O Senhor te repreenda, Satanás." — onda de luz; a Sombra é arremessada, o rolo se rasga
  {
    de: T.D2 - 0.1, cam: push(1.0, 1.0, 960, 540),
    tremor: (a) => tremor(a, [REP], 24, 0.5),
    cena: (a) => {
      const aS = congela(a, [REP], 5);
      const P0: Pt = [460, 950];
      const voo = (t: number): [number, number] => { const [x, y] = arco(t, REP, REP + 0.8, P0, [-500, 300], 200, Easing.out(Easing.quad)); return [x, y]; };
      const solto = aS > REP;
      const [x, y] = solto ? voo(aS) : P0;
      const onda = a > REP ? (a - REP) * 2400 : 0;
      return (
        <>
          <F n="transfig" />
          <S_>
            <Gloria a={a} x={1540} y={300} r={200} pulso={DISC("D2", a)} />
            {a > REP && a < REP + 0.8 && <circle cx={1540} cy={300} r={onda} fill="none" stroke="#fff3c4" strokeWidth={60} opacity={Math.max(0, 1 - (a - REP) * 1.4)} />}
            <Ps id="js8" a={a} k={2} {...JOSUE(false)} x={1000} y={910} s={1.2} expr={a > REP ? "surpresa" : "triste"} olho={[10, -6]} frente={<Manchas />} />
            {solto && <Rastro pos={(t) => voo(congela(t, [REP], 5))} a={a} larg={120} cor="#3b3040" />}
            <Em x={x} y={y} rot={solto ? ir(aS, REP, REP + 0.8, 0, -420) : 0}>
              <Sombra expr={solto ? "susto" : "grita"} olho={[14, 0]} fase={a * 7} maoD={[200, -260]} maoE={[-160, -260]} />
            </Em>
            {solto && Array.from({ length: 10 }, (_, i) => {
              const t = Math.min(1, (a - REP) * 1.2);
              return <path key={i} d="M-30 -16 L30 -20 L28 18 L-28 20 Z" fill="#efe0bd" stroke={COR.tinta} strokeWidth={3}
                transform={`translate(${460 - t * (300 + i * 60)} ${700 - t * (100 + (i % 4) * 90) + t * t * 300}) rotate(${t * (200 + i * 40)})`} />;
            })}
            <QuadroImpacto a={a} t={REP} x={520} y={760} r={330} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("“O SENHOR TE REPREENDA”", M.repreenda, 1100, 160, 66, -2, COR.verm)}<Carimbo texto="ZC 3:2" de={q(T.D2)} /></H>,
  },
  // 54 · "E manda tirar a roupa suja de Josué… e vestir nele roupa limpa." — a túnica suja voa; a limpa cai e veste
  {
    de: T.I4h - 0.15, cam: push(1.05, 1.12, 960, 520),
    cena: (a) => {
      const tira = M.tirar + 0.15, veste = M.vestir + 0.25;
      const [tx, ty, tg] = arco(a, tira, tira + 0.6, [960, 640], [300, -300], 200);
      const desce = a < veste ? ir(a, M.vestir - 0.3, veste, -900, 0, Easing.in(Easing.quad)) : 0;
      const [sx, sy] = amassa(a, [veste], 0.25);
      const limpo = a >= veste;
      return (
        <>
          <F n="transfig" />
          <S_>
            <Ps id="an3" a={a} {...ANJO} x={1480} y={900} s={1.1} expr="sorriso" olho={[-12, 0]} atras={<Asas />} maoE={[-140, -200]} />
            <Ps id="js9" a={a} k={2} {...JOSUE(limpo)} x={960} y={910} s={1.2} ss={[sx, sy]} brilho={limpo ? 0.4 : 0} expr={limpo ? "choro-alegre" : a > tira ? "surpresa" : "triste"} olho={[0, -8]}
              frente={!limpo && a < tira ? <Manchas /> : limpo ? <path d="M-44 -360 C-44 -400 44 -400 44 -360 L40 -346 C20 -356 -20 -356 -40 -346 Z" fill="#fffdf6" stroke={COR.tinta} strokeWidth={4} /> : null} />
            {a > tira && a < tira + 0.7 && <g transform={`translate(${tx} ${ty}) rotate(${tg + 90})`}><TunicaSolta /></g>}
            {a > M.vestir - 0.3 && !limpo && <g transform={`translate(960 ${640 + desce})`}><TunicaSolta limpa /></g>}
            {limpo && <Brilhos a={a} pts={[[820, 520, 1], [1100, 480, 0.9], [960, 380, 0.8], [1120, 700, 0.7]]} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ROUPA LIMPA", M.limpa, 960, 160, 70, -2, COR.ouro2)}<Carimbo texto="ZC 3:4" de={q(M.tirar)} /></H>,
  },
  // 55 · "Josué não se limpou sozinho. Foi Deus que trocou a roupa dele." — cartão "esfregando" riscado; Josué brilhando
  {
    de: T.I4i - 0.12, cam: push(1.2, 1.3, 1060, 460, 1000, 440),
    cena: (a) => {
      const k1 = mola(a, M.sozinho - 0.4);
      const esfrega = Math.sin(a * 14) * 20;
      return (
        <>
          <F n="transfig" />
          <S_>
            <Ps id="js10" a={a} k={2} {...JOSUE(true)} x={1100} y={910} s={1.25} brilho={0.5} expr="sorriso" olho={[-6, -6]}
              frente={<path d="M-44 -360 C-44 -400 44 -400 44 -360 L40 -346 C20 -356 -20 -356 -40 -346 Z" fill="#fffdf6" stroke={COR.tinta} strokeWidth={4} />} />
            {a > M.sozinho - 0.4 && (
              <g transform={`translate(560 400) rotate(-3) scale(${0.6 + 0.4 * k1})`} opacity={Math.min(1, k1 * 2) * (a > M.foiDeus + 0.3 ? 0.5 : 1)}>
                <path d="M-260 -200 L260 -206 L266 200 L-256 206 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
                <g transform="translate(-60 160) scale(0.5)"><Ps id="jsz" a={a} {...JOSUE(false)} x={0} y={0} expr="triste" maoE={[-60 + esfrega, -60]} maoD={[60 + esfrega, -60]} frente={<Manchas />} /></g>
                <path d="M60 160 L80 60 L200 60 L220 160 Z" fill="#9aa0a6" stroke={COR.tinta} strokeWidth={4} />
                <ellipse cx={140} cy={60} rx={60} ry={14} fill="#8fadc0" stroke={COR.tinta} strokeWidth={3} />
              </g>
            )}
          </S_>
          <H>{a > M.sozinho + 0.2 && <Xis a={a} de={M.sozinho + 0.2} cx={560} cy={400} tam={300} sw={20} />}</H>
        </>
      );
    },
    hud: () => <H>{ET("DEUS TROCOU A ROUPA", M.trocou, 1100, 980, 64, 2, COR.ouro2)}</H>,
  },
  // 56 · "Paulo escreveu: agora já não há nenhuma condenação pra quem está em Cristo Jesus."
  {
    de: T.I4j - 0.12, virada: false, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const escreve = Math.sin(a * 18) * 8;
      return (
        <>
          <F n="sala" />
          <S_>
            <path d="M380 860 L1240 850 L1280 1120 L340 1120 Z" fill="#7a4c2c" stroke={COR.tinta} strokeWidth={6} />
            <Ps id="pl" a={a} {...PAULO} x={620} y={960} s={1.2} expr="calmo" olho={[14, 10]} maoD={[200 + escreve, -150]} />
            <g transform="translate(1000 820) rotate(-6)">
              <path d="M-200 -60 L200 -64 L204 60 L-196 64 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={4} />
              <text x={0} y={10} textAnchor="middle" fontFamily={FONTE.mao} fontSize={34} fill={COR.tinta}>{"nenhuma condenação".slice(0, Math.round(ir(a, M.nenhuma - 0.3, M.cristo, 0, 19, linear)))}</text>
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("PAULO", T.I4j, 620, 420, 64, -3)}{ET("NENHUMA CONDENAÇÃO", M.nenhuma, 1180, 300, 74, 2, COR.verm)}<Carimbo texto="RM 8:1" de={q(M.nenhuma)} /></H>,
  },
  // 57 · "O diabo pode te lembrar do que você fez." — ele ergue o rolo de novo
  {
    de: T.I4k - 0.12, cam: push(1.08, 1.14, 960, 560),
    cena: (a) => {
      const comp = ir(a, T.I4k, M.lembrar + 0.6, 80, 640, Easing.out(Easing.quad));
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={600} y={950} s={1.2} expr="sonso" olho={[14, 0]} fase={a * 5} maoD={[240, -330]} maoE={[-140, -100]} extra={<g transform="translate(240 -360)"><RoloAcusacao comp={comp} larg={200} /></g>} />
            <Ov a={a} x={1420} y={960} s={1.0} expr="triste" olho={[-14, 0]} />
          </S_>
        </>
      );
    },
  },
  // 58 · "Mas a sua dívida já foi pregada na cruz." — o rolo voa até a cruz; o prego bate (hit-stop + impacto); PAGO
  {
    de: M.masK - 0.12, cam: push(1.0, 1.08, 960, 460),
    tremor: (a) => tremor(a, [PREGO], 20, 0.45),
    cena: (a) => {
      const chega = M.divida + 0.6;
      const [rx, ry] = a < chega ? arco(a, M.divida - 0.1, chega, [300, 900], [964, 470], 260) : [964, 470];
      const prego = a < PREGO ? ir(a, PREGO - 0.25, PREGO, -260, 0, Easing.in(Easing.quad)) : 0;
      const [sx, sy] = amassa(congela(a, [PREGO], 4), [PREGO], 0.12);
      return (
        <>
          <F n="cruz" />
          <S_>
            <g transform={`translate(${rx} ${ry}) scale(${sx} ${sy}) rotate(${a < chega ? ir(a, M.divida - 0.1, chega, -40, 0) : 0})`}>
              <path d="M-110 -150 L110 -156 L114 150 L-106 156 Z" fill="#efe0bd" stroke={COR.tinta} strokeWidth={5} />
              <text x={0} y={-90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={COR.verm}>DÍVIDA</text>
              <path d="M-80 -40 L80 -42 M-80 -6 L70 -8 M-80 28 L80 26 M-80 62 L50 60 M-80 96 L76 94" stroke={COR.tinta} strokeWidth={3} opacity={0.7} />
            </g>
            {a > PREGO - 0.25 && <g transform={`translate(964 ${340 + prego})`}><Prego /></g>}
            <QuadroImpacto a={a} t={PREGO} x={964} y={360} r={260} />
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="PAGO" a={a} de={M.cruz + 0.2} x={1420} y={560} s={0.7} rot={-10} /><Carimbo texto="CL 2:14" de={q(M.pregada)} /></H>,
  },
  // 59 · "Ele pode acusar. Mas quem dá a sentença não é ele." — tribunal; o juiz é a luz
  {
    de: T.I4l - 0.12, cam: push(1.0, 1.04, 960, 520),
    cena: (a) => {
      const sobe = acao(a, M.sentenca, 0, 1, { prep: 0.2, recuo: 0.1, dur: 0.2, sobra: 0.1 });
      return (
        <>
          <F n="tribunal" />
          <S_>
            <Gloria a={a} x={960} y={220} r={150} pulso={sobe * 0.4} />
            <g transform={`translate(1110 ${330 - 60 * sobe}) rotate(${-30 * sobe})`} opacity={sobe}><MarteloJuiz /></g>
            <Sb x={260} y={760} s={1.0} expr="grita" boca={0.3 + Math.abs(Math.sin(a * 10)) * 0.6} olho={[14, -6]} fase={a * 6} maoD={[230, -230]} maoE={[-140, -200]} />
            <Ov a={a} x={1670} y={790} s={0.9} expr="nervosa" olho={[-12, -8]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("QUEM JULGA NÃO É ELE", M.sentenca, 960, 880, 64, -2, COR.verm)}</H>,
  },
  // 60 · "E a sentença já saiu: perdoado." — o martelo bate; PERDOADO; a ovelha pula, a Sombra murcha
  {
    de: M.eL - 0.12, cam: push(1.04, 1.0, 960, 520),
    tremor: (a) => tremor(a, [MARTELO], 18, 0.4),
    cena: (a) => {
      const rot = a < MARTELO ? ir(a, MARTELO - 0.5, MARTELO - 0.1, -30, -60) : acao(a, MARTELO - 0.05, -60, 20, { prep: 0, recuo: 0, dur: 0.06, sobra: 0.2, assenta: 0.3 });
      const t0 = MARTELO + 0.15, t1 = t0 + 0.5;
      const pulo = a > t0 && a < t1 ? arco(a, t0, t1, [1670, 790], [1670, 790], 200)[1] - 790 : 0;
      const [osx, osy] = amassa(a, [t0, t1], 0.28);
      const [ssx, ssy] = amassa(a, [MARTELO + 0.1], 0.4, 0.6);
      return (
        <>
          <F n="tribunal" />
          <S_>
            <Gloria a={a} x={960} y={220} r={150} pulso={a > MARTELO ? Math.max(0, 1 - (a - MARTELO)) : 0} />
            <g transform={`translate(1110 270) rotate(${rot})`}><MarteloJuiz /></g>
            <Sb x={260} y={760} s={1.0} ss={a > MARTELO ? [ssx * 1.08, ssy * 0.88] : [1, 1]} expr={a > MARTELO ? "tonto" : "bravo"} olho={[14, 0]} fase={a * 4} maoD={[160, -40]} maoE={[-160, -40]} />
            <Ov a={a} x={1670} y={790 + pulo} s={0.9} ss={[osx, osy]} expr={a > MARTELO ? "ri" : "nervosa"} olho={[-12, -8]} maoE={a > MARTELO ? [-90, -230] : undefined} maoD={a > MARTELO ? [90, -230] : undefined} />
            <QuadroImpacto a={a} t={MARTELO} x={1060} y={380} r={220} />
            {a > MARTELO && <Brilhos a={a} pts={[[1600, 520, 1], [1760, 560, 0.8], [1680, 440, 0.7]]} />}
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="PERDOADO" a={a} de={MARTELO} x={960} y={620} s={0.72} cor={COR.salvia2} rot={-6} /></H>,
  },

  // ================================================================ FINAL
  // 61 · "O diabo tem poder. Mas tem limite." — a Sombra grande de novo; a coleira estica no "limite"
  {
    de: T.F1 - 0.15, virada: true, cam: push(1.0, 1.06, 960, 560),
    tremor: (a) => tremor(a, [M.limiteF + 0.15], 12, 0.35),
    cena: (a) => {
      const est = M.limiteF + 0.15;
      const bote = a < est ? acao(a, M.limiteF - 0.1, 0, 260, { prep: 0.25, recuo: 0.3, dur: 0.2, sobra: 0 }) : 260 - Math.min(1, (a - est) * 4) * 100;
      const [sx, sy] = amassa(a, [est], 0.3);
      return (
        <>
          <F n="escuro" />
          <S_>
            {a > M.limiteF - 0.4 && <Corrente de={[700 + bote, 930 - 74 * 1.3]} ate={[120, 300]} folga={a < est ? 120 : 0} />}
            <Sb x={700 + bote} y={930} s={1.3} ss={[sx, sy]} expr={a > est ? "esforco" : "bravo"} olho={[14, 0]} fase={a * 5} maoD={[190, -150]} maoE={[-130, -60]} garraD
              extra={a > M.limiteF - 0.4 ? <Coleira /> : null} chifre={balanco(a, [est], 14, 3)} />
            <Ov a={a} x={1450} y={940} s={1.1} expr={a > est ? "ri" : "nervosa"} olho={[-14, 0]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TEM PODER", M.poderF, 520, 170, 62, -3)}{ET("MAS TEM LIMITE", M.limiteF, 1340, 170, 66, 3, COR.verm)}</H>,
  },
  // 62 · "E você tá na mão de quem não tem." — a ovelha na concha das duas mãos; lá embaixo, a Sombrinha presa
  {
    de: w("F1", "E") - 0.12, cam: (a, de, ate) => [ir(a, de, ate, 1.25, 1.0), ir(a, de, ate, 1150, 1000), ir(a, de, ate, 560, 540)],
    cena: (a) => (
      <>
        <F n="ceu" />
        <S_>
          <Maos a={a} fecha={0.84} pai={0} ovelha={<OvelhaNaMao a={a} expr="doce" contatos={[M.maoF]} />} />
          <Brilhos a={a} pts={[[900, 420, 1], [1300, 380, 0.9], [1420, 600, 0.7], [820, 640, 0.8]]} />
          <Corrente de={[300, 980 - 30]} ate={[200, 1120]} />
          <Sb x={300} y={980} s={0.4} expr="esforco" olho={[14, -10]} fase={a * 5} maoD={[150, -150]} extra={<Coleira />} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("NA MÃO DE QUEM NÃO TEM LIMITE", M.maoF, 960, 150, 60, -2)}</H>,
  },
  // 63 · F2 "Manda esse vídeo pra alguém que vive se sentindo culpado." — aviãozinho até a ovelha amiga; a nuvem some
  {
    de: T.F2 - 0.12, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const sai = M.f2 + 0.6, chega = M.nenhumaF;
      const [px, py, pg] = a < sai ? [560, 640, 0] : arco(a, sai, chega, [560, 640], [1420, 640], 260);
      const alivio = ir(a, chega, chega + 0.6, 0, 1);
      return (
        <>
          <F n="ceu" />
          <S_>
            <Ov a={a} x={500} y={940} s={1.1} expr="feliz" olho={[14, -6]} maoD={[60, -170]} objD={<g transform="translate(10 -40) scale(0.55)"><Celular /></g>} />
            {a > sai && a < chega + 0.1 && <g transform={`translate(${px} ${py}) rotate(${pg})`}><Aviaozinho /></g>}
            <Ov a={a} k={3} x={1420} y={940} s={1.1} id="amiga" velha={false} expr={alivio > 0.5 ? "ri" : "triste"} olho={[-14, a > chega ? -6 : 8]} />
            <g transform="translate(1420 520)"><NuvemTriste a={a} k={1 - alivio} /></g>
            {alivio > 0.5 && <Brilhos a={a} pts={[[1300, 560, 1], [1540, 600, 0.8], [1420, 480, 0.7]]} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA QUEM PRECISA OUVIR", M.f2, 960, 160, 60, -2)}{ET("NENHUMA CONDENAÇÃO", M.nenhumaF, 1420, 300, 60, 3, COR.verm)}</H>,
  },
  // 64 · F3 "Segue o Bíblia Contada. O próximo é: o dia em que Miguel expulsou o diabo do céu."
  {
    de: T.F3 - 0.12, virada: true, cam: push(1.0, 1.03, 960, 540),
    cena: (a) => {
      const k = mola(a, M.miguel - 0.2, { damping: 14, stiffness: 120 });
      const cai = a > M.expulsou ? ir(a, M.expulsou, M.expulsou + 1.4, 0, 700, Easing.in(Easing.quad)) : 0;
      const acena = Math.sin(a * 8) * 30;
      return (
        <>
          <F n="ceu" />
          <S_>
            <Ov a={a} x={480} y={940} s={1.2} expr="ri" olho={[10, -6]} maoD={[110 + acena, -250]} />
            <g transform={`translate(${1400 + (1 - k) * 700} 0)`}>
              <path d="M-420 120 L420 110 L430 900 L-416 910 Z" fill="#2f2a3a" stroke={COR.tinta} strokeWidth={7} />
              <Brilho cx={0} cy={300} rx={420} ry={300} cor="#f3e2b4" op={0.6} />
              <g transform="translate(-80 700) scale(1.0)"><Miguel /></g>
              <Em x={190} y={520 + cai} s={0.5} rot={cai * 0.4}><Sombra expr="susto" olho={[0, 14]} fase={a * 8} maoE={[-150, -280]} maoD={[150, -280]} /></Em>
              <text x={0} y={200} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.papelClaro}>PRÓXIMO:</text>
              <text x={0} y={860} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill={COR.ouro}>MIGUEL VS DIABO</text>
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SEGUE O BÍBLIA CONTADA", M.f3, 520, 300, 60, -3)}{ET("COMENTA: TÔ NA MÃO DELE", M.f3 + 1.4, 520, 420, 46, 2, COR.verm)}</H>,
  },
];
