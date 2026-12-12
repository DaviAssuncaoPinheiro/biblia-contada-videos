// Planos do ep. 15 — gancho (0–23,8 s) e item 1 "Davi: põe as minhas lágrimas no teu odre" (1Sm 21:10-15; Sl 56:8).
// Regras: uma ideia por tela, objeto principal grande e central, nada de etiqueta repetindo a faixa de apoio.
import React from "react";
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Fogueira2 } from "../../estilo/v2/cenario2";
import { Pergaminho2 } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, passo } from "../04-como-vai-ser-o-ceu/kit";
import { Interroga } from "../07-juizo-final/fx";
import { Aviao } from "../08-o-que-deus-nao-pode/elenco";
import { Coroa, Halo, Tit, XV } from "../14-trombetas-nao-sao-o-fim/elenco";
import { boca, ET, Escuro, F, H, k01, Ov, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { AGUA, AQUIS, bocaOdre, Cama, Coberta, Contador, CREME, DAVI_F, Espiral, EZEQUIAS, GUARDA, Jarra, Lagrima, Lixo, LivroD, MOCA, Odre, OURO, Pena, Placa, Rabisco, RIGIDO, Rocha, Sentenca, Uva, VERDE, VERM } from "./elenco";
import { T, palavra as w } from "./tempos";

type P2 = [number, number];
export const M1_ = {
  chorar: w("H1", "Chorar"), fe: w("H1", "fé"), nao: w("H1", "Não"), deus: w("H1", "Deus"), guarda: w("H1", "guarda"), lagrima: w("H1", "lágrima"), sua: w("H1", "sua"), escrito: w("H1", "escrito"), salmo: w("H1", "Salmo"), oito: w("H1", "oito"),
  aprendeu: w("H2", "aprendeu"), crente: w("H2", "crente"), forte: w("H2", "forte"), chora: w("H2", "chora"), biblia: w("H2", "Bíblia"), mostra: w("H2", "mostra"), contrario: w("H2", "contrário"),
  manda: w("H2b", "Manda"), chorou: w("H2b", "chorou"), escondido: w("H2b", "escondido"), semana: w("H2b", "semana"),
  final: w("H3", "final"), homem: w("H3", "homem"), morrer: w("H3", "morrer"), deus3: w("H3", "Deus"), mudou: w("H3", "mudou"), sentenca: w("H3", "sentença"), lagrimas3: w("H3", "lágrimas"), dele: w("H3", "dele"),
  davi: w("I1a", "Davi"), futuro: w("I1a", "futuro"), rei: w("I1a", "rei"), israel: w("I1a", "Israel"),
  fugindo: w("I1b", "Fugindo"), cidade: w("I1b", "cidade"), inimigo: w("I1b", "inimigo"), pra: w("I1b", "pra"), morrerB: w("I1b", "morrer"), fingiu: w("I1b", "fingiu"), louco: w("I1b", "louco"), babando: w("I1b", "Babando"), barba: w("I1b", "barba"),
  sozinho: w("I1c", "Sozinho"), humilhado: w("I1c", "humilhado"), escreveu: w("I1c", "escreveu"), salmoC: w("I1c", "salmo"), pediu: w("I1c", "pediu"), coisa: w("I1c", "coisa"),
  poe: w("I1d", "Põe"), lagrimasD: w("I1d", "lágrimas"), odreD: w("I1d", "odre"), naoD: w("I1d", "Não"), escritas: w("I1d", "escritas"), livro: w("I1d", "livro"),
  odreE: w("I1e", "Odre"), bolsa: w("I1e", "bolsa"), couro: w("I1e", "couro"), onde: w("I1e", "onde"), guardava: w("I1e", "guardava"), valor: w("I1e", "valor"), ninguem: w("I1e", "Ninguém"), lixo: w("I1e", "lixo"), odreE2: w("I1e", "odre", 2),
  nenhuma: w("I1f", "Nenhuma"), lagrimaF: w("I1f", "lágrima"), caiu: w("I1f", "caiu"), chao: w("I1f", "chão"), toa: w("I1f", "toa"), contou: w("I1f", "contou"), guardou: w("I1f", "Guardou"), anotou: w("I1f", "Anotou"), suas: w("I1f", "suas"), tambem: w("I1f", "também"),
};
const M = M1_;

/** lágrima voando em arco de p0 a p1 (com rastro azul); some ao chegar */
export const Voa: React.FC<{ a: number; t0: number; t1: number; p0: P2; p1: P2; h?: number; s?: number; luz?: number }> = ({ a, t0, t1, p0, p1, h = 160, s = 0.9, luz = 0.6 }) => {
  if (a < t0 || a > t1) return null;
  const pos = (t: number) => { const [x, y] = arco(t, t0, t1, p0, p1, h, Easing.inOut(Easing.cubic)); return [x, y] as P2; };
  const [x, y] = pos(a);
  return (<><Rastro a={a} pos={pos} larg={26 * s} cor={AGUA} min={30} /><Em x={x} y={y} s={s}><Lagrima luz={luz} /></Em></>);
};
/** ponto logo abaixo do olho da ovelha (x, y, s) */
export const olhoOv = (x: number, y: number, s: number, l = 1): P2 => [x + l * 26 * s, y - 160 * s];
/** ponto logo abaixo do olho de uma pessoa */
export const olhoPs = (x: number, y: number, s: number, l = 1): P2 => [x + l * 22 * s, y - 282 * s];

/** fim do item 1 (também é o quadro congelado da pausa): "As suas também." */
export const cenaSuas = (a: number) => {
  const t0 = M.suas - 0.1, t1 = M.tambem + 0.35;
  const ok = a > t1;
  const [bx, by] = bocaOdre(1.5);
  return (
    <>
      <F n="ep14/ceuClaro" />
      <S_>
        <Halo x={1380} y={380} r={300 + 80 * pk(a, t1, 0.5)} op={0.9} />
        <Em x={1380} y={420} rot={Math.sin(a * 1.4) * 3}><Odre s={1.5} luz={0.7 + 0.3 * pk(a, t1, 0.4)} /></Em>
        <Voa a={a} t0={t0} t1={t1} p0={olhoOv(760, 1180, 2.5)} p1={[1380 + bx, 420 + by]} h={260} s={1.1} />
        <Impacto a={a} de={t1} x={1380} y={420 + by} r={110} />
        <Ov a={a} x={760} y={1180} s={2.5} expr={ok ? "doce" : "chora"} lagrima={ok ? 0 : 1} orelha={ok ? 0 : 0.5} olho={[16, -14]} maoE={[-70, -80]} maoD={ok ? [100, -130] : [44, -150]} />
        <Brilhos a={a} pts={ok ? [[1180, 240, 16], [1580, 300, 18], [1540, 600, 14]] : []} />
      </S_>
    </>
  );
};

/** Davi sentado na caverna (pedra na frente esconde as pernas) */
const DaviCaverna: React.FC<{ a: number; x?: number; s?: number; expr?: "triste" | "chora" | "clama" | "olhos-fechados" | "calmo"; olho?: P2; maoE?: P2; maoD?: P2; lagrima?: number; objD?: React.ReactNode }> = ({ a, x = 1040, s = 1.75, expr = "triste", olho = [-10, 8], maoE, maoD, lagrima = 0.8, objD }) => (
  <>
    <Ps id="dv" a={a} x={x} y={1110} s={s} {...DAVI_F} expr={expr} olho={olho} lagrima={lagrima} maoE={maoE ?? [-66, -150]} maoD={maoD ?? [66, -150]} objD={objD} />
    <Em x={x} y={1150}><Rocha s={1.25} /></Em>
  </>
);
const Fogo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Fogueira2 x={560} y={1010} s={1.1 + 0.03 * Math.sin(a * 13)} brilho={0.9 + 0.1 * Math.sin(a * 7)} />
    <rect x={-100} y={-100} width={2200} height={1300} fill="#ffb347" opacity={0.05 + 0.02 * Math.sin(a * 9)} />
  </g>
);

export const PLANOS1: Plano[] = [
  // 1 · "Chorar é falta de fé? Não. Deus guarda cada lágrima sua." — quadro 0: ovelha GRANDE chorando, céu claro, pergunta em cima
  {
    de: 0, cam: (a) => camEntre(a, M.nao - 0.08, M.nao + 0.12, [1.0, 960, 540], [1.07, 960, 500], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.nao, M.sua + 0.2], 22, 0.45),
    hud: (a) => (
      <H>
        <g opacity={1 - k01(a, M.deus - 0.1, M.deus + 0.2)}>
          <g opacity={1 - 0.72 * k01(a, M.nao - 0.02, M.nao + 0.1)}>
            <Tit x={960} y={150} t="CHORAR É" tam={128} />
            <Tit x={960} y={282} t="FALTA DE FÉ?" tam={128} cor={VERM} />
          </g>
          <CarimboGrande texto="NÃO" a={a} de={M.nao - 0.02} x={960} y={212} rot={-7} s={1.05} />
        </g>
      </H>
    ),
    cena: (a) => {
      const ox = ir(a, M.deus - 0.2, M.guarda + 0.2, 960, 700, Easing.inOut(Easing.cubic));
      const t0 = M.lagrima - 0.15, t1 = M.sua + 0.2, ok = a > t1;
      const [bx, by] = bocaOdre(1.7);
      const sac = a > M.nao && a < M.nao + 0.7 ? Math.sin((a - M.nao) * 20) * (1 - (a - M.nao) / 0.7) : 0;
      return (
        <>
          <F n="ep14/ceuClaro" />
          <S_>
            {a > M.guarda - 0.1 && <Halo x={1420} y={520} r={260 + 120 * pk(a, t1, 0.5)} op={0.9} />}
            <PopIn a={a} t={M.guarda - 0.1} x={1420} y={560}><g transform={`rotate(${Math.sin(a * 1.5) * 4})`}><Odre s={1.7} luz={ok ? 1 : 0.35} /></g></PopIn>
            <Voa a={a} t0={t0} t1={t1} p0={olhoOv(ox, 1290, 2.9)} p1={[1420 + bx, 560 + by]} h={240} s={1.2} />
            <Impacto a={a} de={t1} x={1420} y={560 + by} r={120} />
            <QuadroImpacto a={a} t={t1} x={1420} y={540} r={300} />
            <Ov a={a} x={ox} y={1290} s={2.9} ss={amassa(a, [M.nao], 0.14)} expr={a < M.nao ? "chora" : a < M.lagrima ? "surpresa" : ok ? "doce" : "fala"} boca={boca(a, "H1")}
              lagrima={a < M.lagrima ? 1 : 0} orelha={a < M.nao ? 0.7 : 0} vira={sac * 0.9} olho={a > M.guarda ? [16, -10] : [0, 0]}
              maoE={a < M.nao ? [-44, -150] : [-70, -80]} maoD={a < M.nao ? [44, -150] : ok ? [120, -170] : [78, -110]} />
            <Brilhos a={a} pts={ok ? [[1250, 300, 16], [1620, 380, 18], [1600, 720, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 2 · "Tá escrito: Salmo cinquenta e seis, oito." — o livro de Deus aberto, com as lágrimas anotadas
  {
    de: M.escrito - 0.25, cam: push(1.0, 1.06, 1100, 520),
    hud: () => <H>{ET("SALMO 56:8", M.salmo, 1260, 160, 84, -2, COR.verm)}</H>,
    cena: (a) => (
      <>
        <F n="ep14/ceuClaro" />
        <S_>
          <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.35} />
          <Em x={1260} y={560} s={1.25 * (0.85 + 0.15 * mola(a, M.escrito - 0.2, { damping: 10, stiffness: 200 }))}><LivroD k={k01(a, M.escrito, M.oito + 0.3)} brilho={0.8} /></Em>
          <Em x={1720} y={830} rot={10}><Odre s={0.8} luz={0.8} /></Em>
          <Ov a={a} x={460} y={1180} s={2.3} expr="fala" boca={boca(a, "H1")} olho={[16, -8]} maoE={[-70, -80]} maoD={[126, -170]} />
        </S_>
      </>
    ),
  },
  // 3 · "Muita gente aprendeu que crente forte não chora. A Bíblia mostra o contrário."
  {
    de: T.H2 - 0.1, cam: (a) => camEntre(a, M.biblia - 0.2, M.contrario + 0.5, [1.0, 960, 540], [1.06, 1000, 520]),
    tremor: (a) => tremor(a, [M.contrario + 0.1], 16, 0.35),
    cena: (a) => {
      const vira = a > M.biblia - 0.1;
      const engole = k01(a, M.forte, M.chora + 0.2);
      return (
        <>
          <F n="ep14/ceuTarde" />
          <S_>
            <PopIn a={a} t={M.aprendeu} x={1430} y={330} rot={-3}><Placa linhas={["CRENTE FORTE", "NÃO CHORA"]} w={560} tam={70} /></PopIn>
            {vira && <Em x={1430} y={330}><XV k={k01(a, M.contrario, M.contrario + 0.3)} r={220} sw={30} /></Em>}
            <Ps id="rg" a={a} x={1500} y={1110} s={1.75} {...RIGIDO} expr={vira ? "espanto" : "firme"} dedoD={!vira} olho={[-16, 0]} maoE={[-30, -230]} maoD={vira ? [66, -128] : [-90, -230]} />
            {vira && <PopIn a={a} t={M.biblia - 0.1} x={960} y={520} s={0.85}><LivroD k={k01(a, M.biblia, M.contrario)} brilho={0.9} /></PopIn>}
            <Ov a={a} x={420} y={1150} s={2.1} expr={vira ? "surpresa" : "triste"} lagrima={vira ? 0 : 1 - engole * 0.8} orelha={vira ? 0 : 0.8} olho={vira ? [18, -10] : [16, 0]} incl={vira ? 0 : 6}
              maoE={vira ? [-70, -80] : [-44, -150]} maoD={vira ? [70, -80] : [44, -150]} reacao={a > M.contrario && a < M.contrario + 0.5} />
            <Brilhos a={a} pts={a > M.contrario ? [[700, 300, 16], [1200, 260, 16], [960, 800, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 4 · "Manda pra quem chorou escondido essa semana." — pedido de envio com destinatário
  {
    de: T.H2b - 0.1, cam: push(1.0, 1.06, 1000, 560),
    cena: (a) => {
      const chega = M.semana + 0.35;
      const pos = (t: number) => arco(t, M.manda + 0.12, chega, [640, 640], [1330, 640], 300, Easing.inOut(Easing.cubic));
      const [ax, ay] = pos(a);
      const ok = a > chega;
      return (
        <>
          <F n="quarto" />
          <S_>
            {/* cortina: ela chora escondida atrás */}
            <Ps id="mc" a={a} x={1500} y={1110} s={1.8} {...MOCA} expr={ok ? "sorri" : "chora"} lagrima={ok ? 0 : 1} olho={ok ? [-16, -4] : [-10, 10]} incl={ok ? 0 : 6} maoE={ok ? [-96, -210] : [-40, -260]} maoD={ok ? [96, -210] : [40, -260]} />
            <path d={`M1630 -40 C1560 300 1600 700 1640 1100 L1960 1100 L1960 -40 Z`} fill="#9d82b5" stroke="#3b2416" strokeWidth={4} transform={`translate(${ok ? 90 : 0} 0)`} />
            {a > M.manda + 0.12 && !ok && <Rastro a={a} pos={(t) => { const [x, y] = pos(t); return [x, y]; }} larg={30} />}
            {a > M.manda + 0.12 && !ok && <Em x={ax} y={ay} rot={-14} s={1.1}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1330} y={640} r={130} />
            <Ov a={a} x={420} y={1150} s={2.15} expr="fala" boca={boca(a, "H2b")} olho={[16, -6]} maoE={[-70, -80]} maoD={[124, -180]} />
            <Brilhos a={a} pts={ok ? [[1200, 420, 18], [1460, 300, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 5 · "E no final, um homem que ia morrer… e Deus mudou a sentença por causa das lágrimas dele."
  {
    de: T.H3 - 0.1, cam: (a) => camEntre(a, T.H3, M.morrer + 0.6, [1.0, 960, 540], [1.08, 1060, 520]),
    tremor: (a) => tremor(a, [M.morrer + 0.1, M.lagrimas3 + 0.35], 18, 0.4),
    cena: (a) => {
      const muda = a > M.lagrimas3 + 0.35;
      const t0 = M.lagrimas3 - 0.35, t1 = M.lagrimas3 + 0.35;
      return (
        <>
          <F n="quarto" />
          <S_>
            <Escuro k={0.3 * k01(a, M.homem, M.morrer) * (1 - k01(a, t1, t1 + 0.4))} />
            <Em x={700} y={1000}><Cama /></Em>
            <Em x={700} y={1000}><g transform="translate(50 -235) rotate(-90)"><Ps id="ez0" a={a} x={0} y={0} s={1.05} {...EZEQUIAS} cabeca="nenhum" pele={muda ? "#ecbd96" : "#d9cfa6"} expr={muda ? "sorri" : "triste"} lagrima={muda ? 0 : 1} olho={[0, 14]} /></g></Em>
            <Em x={700} y={1000}><Coberta arfa={Math.sin(a * 2) * 4} /></Em>
            {a > M.morrer - 0.1 && <Em x={1420} y={480} s={0.75 * (0.8 + 0.2 * mola(a, M.morrer - 0.1, { damping: 10, stiffness: 220 }))} rot={4}>
              <Sentenca txt={muda ? "VIDA" : "MORTE"} cor={muda ? VERDE : VERM} k={k01(a, M.morrer - 0.1, M.morrer + 0.2)} risca={muda ? 0 : k01(a, M.mudou, M.sentenca + 0.2)} />
            </Em>}
            <Voa a={a} t0={t0} t1={t1} p0={[440, 640]} p1={[1420, 500]} h={260} s={1} />
            <Impacto a={a} de={t1} x={1420} y={500} r={140} />
            <QuadroImpacto a={a} t={t1} x={1420} y={500} r={300} />
            <Brilhos a={a} pts={muda ? [[1220, 260, 18], [1640, 300, 16], [1640, 700, 14]] : []} />
          </S_>
        </>
      );
    },
  },

  // ============ ITEM 1 · DAVI ============
  // 6 · "Davi. O futuro rei de Israel."
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.05, 960, 520),
    cena: (a) => {
      const k = k01(a, M.rei - 0.1, M.israel);
      return (
        <>
          <F n="ep14/campo" />
          <S_>
            <Halo x={960} y={300} r={200 * k01(a, M.futuro, M.rei)} op={0.8} />
            {a > M.futuro - 0.1 && <Em x={960} y={260 + Math.sin(a * 2) * 10} s={0.9 * pk(a, M.futuro - 0.1, 0.4)}>
              <g opacity={0.35 + 0.65 * k}><Coroa /></g>
              {k < 1 && <path d="M-130 -100 L130 -100 L130 80 L-130 80 Z" fill="none" stroke={VERM} strokeWidth={5} strokeDasharray="14 12" opacity={1 - k} />}
            </Em>}
            <Ps id="dv6" a={a} x={960} y={1110} s={2.1} {...DAVI_F} expr={a > M.rei ? "sorri" : "calmo"} olho={[0, a > M.futuro ? -14 : 0]} maoE={[-66, -128]} maoD={[66, -128]} />
            <Brilhos a={a} pts={a > M.rei ? [[760, 200, 16], [1160, 220, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 7 · "Fugindo, foi parar na cidade do inimigo."
  {
    de: T.I1b - 0.1, cam: (a) => camEntre(a, T.I1b, M.inimigo + 0.4, [1.0, 760, 540], [1.08, 960, 560]),
    tremor: (a) => tremor(a, [M.inimigo], 12, 0.3),
    cena: (a) => {
      const x = ir(a, T.I1b - 0.1, M.cidade + 0.2, -150, 760, Easing.out(Easing.quad));
      const corre = a < M.cidade + 0.2;
      const viu = a > M.inimigo - 0.05;
      return (
        <>
          <F n="portao" />
          <S_>
            {[860, 1070].map((gx, i) => <PopIn key={i} a={a} t={M.inimigo - 0.1 + i * 0.12} x={gx} y={1000}><Ps id={`gd${i}`} a={a} k={i + 3} x={0} y={0} s={1.35} {...GUARDA} expr={viu ? "espanto" : "calmo"} olho={[-16, 0]} dedoD={i === 1} maoD={i === 1 ? [-90, -230] : [66, -128]} esp={i === 0} /></PopIn>)}
            <Ps id="dv7" a={a} x={x} y={1080 - (corre ? passo(a, 3) * 22 : 0)} s={1.7} {...DAVI_F} expr={viu ? "espanto" : "triste"} olho={corre ? [-18, 0] : [16, -4]} rot={corre ? 6 : 0} maoE={corre ? [-90, -150 + Math.sin(a * 18) * 30] : [-40, -262]} maoD={corre ? [90, -150 - Math.sin(a * 18) * 30] : [40, -262]} />
            {viu && [960, 1160].map((gx, i) => <PopIn key={i} a={a} t={M.inimigo + 0.05 + i * 0.1} x={gx - 60} y={560}><Tit x={0} y={0} t="!" tam={150} cor={VERM} /></PopIn>)}
          </S_>
        </>
      );
    },
  },
  // 8 · "E, pra não morrer, fingiu que era louco." — riscava as portas (1Sm 21:13)
  {
    de: M.pra - 0.5, cam: (a) => camEntre(a, M.pra - 0.5, M.louco + 0.4, [1.12, 960, 620], [1.2, 900, 620]),
    tremor: (a) => tremor(a, [M.louco], 14, 0.35),
    cena: (a) => {
      const doido = a > M.fingiu - 0.1;
      const tr = doido ? Math.sin(a * 22) * 8 : 0;
      return (
        <>
          <F n="portao" />
          <S_>
            <g transform="translate(880 640)"><Rabisco k={k01(a, M.fingiu, M.louco + 0.3)} seed={2} w={150} /></g>
            <g transform="translate(1040 720)"><Rabisco k={k01(a, M.fingiu + 0.4, M.louco + 0.8)} seed={5} w={130} /></g>
            <Ps id="aq" a={a} x={1500} y={1110} s={1.85} {...AQUIS} expr={doido ? "espanto" : "firme"} olho={[-16, 0]} maoE={[-66, -128]} maoD={doido ? [80, -220] : [66, -128]} />
            <Ps id="dv8" a={a} x={820 + tr} y={1110} s={1.85} {...DAVI_F} expr={doido ? "espanto" : "triste"} vira={doido ? Math.sin(a * 9) : 0} incl={doido ? Math.sin(a * 7) * 10 : 0} olho={doido ? [Math.sin(a * 11) * 20, -10] : [16, 0]}
              maoE={doido ? [-104, -196 + Math.sin(a * 15) * 30] : [-66, -128]} maoD={doido ? [60, -250 + Math.cos(a * 13) * 40] : [66, -128]} dedoD={doido} />
            {a > M.louco - 0.05 && <Em x={820} y={420}><Espiral a={a} r={46} /></Em>}
            {a > M.louco && <PopIn a={a} t={M.louco} x={1420} y={330}><Interroga s={1.4} /></PopIn>}
          </S_>
        </>
      );
    },
  },
  // 9 · "Babando na barba." — close no rosto
  {
    de: M.babando - 0.15, cam: (a) => camEntre(a, M.babando - 0.15, M.barba + 0.5, [2.1, 840, 560], [2.3, 840, 590], Easing.out(Easing.cubic)),
    cena: (a) => {
      const b = k01(a, M.babando, M.barba + 0.4);
      return (
        <>
          <F n="portao" />
          <S_>
            <Ps id="dv9" a={a} x={820} y={1110} s={1.85} {...DAVI_F} expr="espanto" vira={Math.sin(a * 6) * 0.6} incl={Math.sin(a * 5) * 8} olho={[Math.sin(a * 9) * 18, -12]} maoE={[-104, -196]} maoD={[104, -196]} />
            <g transform={`translate(${820 + Math.sin(a * 6) * 6} ${1110 - 248 * 1.85})`}>
              <path d={`M0 0 L0 ${40 + 70 * b}`} stroke={AGUA} strokeWidth={7} strokeLinecap="round" opacity={0.9} />
              <g transform={`translate(0 ${46 + 70 * b}) scale(0.3)`}><Lagrima /></g>
            </g>
            <Em x={1080} y={600} s={0.7}><Espiral a={a} r={46} /></Em>
          </S_>
        </>
      );
    },
  },
  // 10 · "Sozinho e humilhado, ele escreveu um salmo." — caverna, de noite
  {
    de: T.I1c - 0.1, cam: push(1.0, 1.05, 1000, 600),
    cena: (a) => (
      <>
        <F n="caverna" />
        <S_>
          <Fogo a={a} />
          <DaviCaverna a={a} expr={a > M.escreveu ? "triste" : "chora"} lagrima={1} olho={a > M.escreveu ? [6, 16] : [-6, 10]} maoD={a > M.escreveu ? [60, -200 + Math.sin(a * 14) * 8] : [66, -150]}
            objD={a > M.escreveu ? <Pena s={0.5} rot={-30} /> : undefined} />
          <PopIn a={a} t={M.escreveu - 0.1} x={1150} y={830} rot={-6}><g transform="scale(2.3)"><Pergaminho2 /></g></PopIn>
          {a > M.salmoC && <Em x={1150} y={770}><text textAnchor="middle" fontFamily="Lon" fontSize={44} fill={VERM} opacity={pk(a, M.salmoC, 0.3)}>SALMO 56</text></Em>}
        </S_>
      </>
    ),
  },
  // 11 · "E pediu uma coisa:" — olha pro céu
  {
    de: M.pediu - 0.25, cam: (a) => camEntre(a, M.pediu - 0.25, M.coisa + 0.5, [1.15, 1040, 600], [1.35, 1040, 560], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="caverna" />
        <S_>
          <Fogo a={a} />
          <Halo x={1200} y={200} r={260 * k01(a, M.pediu, M.coisa + 0.3)} op={0.7} />
          <DaviCaverna a={a} expr="clama" lagrima={1} olho={[8, -22]} maoE={[-104, -196]} maoD={[104, -196]} />
          <Brilhos a={a} pts={a > M.coisa ? [[1080, 560, 14]] : []} />
        </S_>
      </>
    ),
  },
  // 12 · "Põe as minhas lágrimas no teu odre. Não estão elas escritas no teu livro?" — as lágrimas sobem pro odre no céu
  {
    de: T.I1d - 0.1, cam: (a) => camEntre(a, T.I1d, M.livro + 0.6, [1.0, 960, 560], [1.06, 1080, 480]),
    cena: (a) => {
      const [bx, by] = bocaOdre(1.3);
      const alvo: P2 = [1080 + bx, 390 + by];
      const dv: P2 = olhoPs(560, 1110, 1.6);
      return (
        <>
          <F n="caverna" />
          <S_>
            <Halo x={1080} y={420} r={300 * k01(a, T.I1d, M.poe + 0.5)} op={0.85} />
            <PopIn a={a} t={M.poe} x={1080} y={390}><g transform={`rotate(${Math.sin(a * 1.4) * 3})`}><Odre s={1.3} luz={0.5 + 0.5 * k01(a, M.lagrimasD, M.odreD + 0.6)} /></g></PopIn>
            {[0, 1, 2, 3, 4].map((i) => <Voa key={i} a={a} t0={M.lagrimasD - 0.2 + i * 0.32} t1={M.lagrimasD + 0.55 + i * 0.32} p0={dv} p1={alvo} h={200} s={0.8} />)}
            {[0, 1, 2, 3, 4].map((i) => <Impacto key={i} a={a} de={M.lagrimasD + 0.55 + i * 0.32} x={alvo[0]} y={alvo[1]} r={60} n={6} />)}
            <PopIn a={a} t={M.escritas - 0.1} x={1500} y={560} s={0.48}><LivroD k={k01(a, M.escritas, M.livro + 0.5)} brilho={0.9} /></PopIn>
            <Ps id="dv12" a={a} x={560} y={1110} s={1.6} {...DAVI_F} expr="clama" lagrima={1} olho={[16, -22]} maoE={[-104, -196]} maoD={[104, -196]} />
            <Em x={560} y={1150}><Rocha s={1.15} /></Em>
          </S_>
        </>
      );
    },
  },
  // 13 · "Odre era a bolsa de couro onde se guardava o que tinha valor."
  {
    de: T.I1e - 0.1, cam: push(1.0, 1.05, 1060, 520),
    cena: (a) => (
      <>
        <F n="ep14/ceuClaro" />
        <S_>
          <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.4} />
          <Em x={1100} y={560} s={1 + 0.06 * pk(a, M.couro, 0.3) * (a < M.couro + 0.3 ? 1 : 0)} rot={Math.sin(a * 1.2) * 3}><Odre s={2.2} /></Em>
          {[[1560, 300, <Jarra key="j" cor={OURO} />], [1640, 640, <Uva key="u" />], [700, 300, <Jarra key="l" cor="#f4efe2" rot={-8} />], [620, 620, <Lagrima key="g" s={1.3} />]].map(([x, y, n], i) => (
            <PopIn key={i} a={a} t={M.guardava + i * 0.28} x={x as number} y={y as number} s={1.25}>{n as React.ReactNode}</PopIn>
          ))}
          {a > M.valor - 0.1 && <PopIn a={a} t={M.valor - 0.1} x={1100} y={240}><Tit x={0} y={0} t="$" tam={150} cor={OURO} /></PopIn>}
          <Ov a={a} x={300} y={1150} s={1.75} expr="fala" boca={boca(a, "I1e")} olho={[18, -12]} maoE={[-70, -80]} maoD={[126, -170]} />
        </S_>
      </>
    ),
  },
  // 14 · "Ninguém guarda lixo num odre."
  {
    de: M.ninguem - 0.12, cam: push(1.0, 1.04, 1060, 540),
    tremor: (a) => tremor(a, [M.lixo + 0.4], 12, 0.3),
    cena: (a) => {
      const bate = M.lixo + 0.4;
      return (
        <>
          <F n="ep14/ceuClaro" />
          <S_>
            <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.4} />
            <Em x={1100} y={560} rot={Math.sin(a * 1.2) * 3} s={1}><Odre s={2.2} /></Em>
            {[0, 1, 2].map((i) => {
              const t0 = M.lixo - 0.3 + i * 0.12, t1 = bate + i * 0.12;
              const [x, y] = a < t1 ? arco(a, t0, t1, [2050, 300 + i * 200], [1260, 400 + i * 120], 120) : arco(a, t1, t1 + 0.8, [1260, 400 + i * 120], [1900 + i * 80, 1250], 220);
              return a > t0 ? <Em key={i} x={x} y={y} rot={a * 300 + i * 90} s={1.3}><Lixo tipo={i as 0 | 1 | 2} /></Em> : null;
            })}
            <Impacto a={a} de={bate} x={1260} y={480} r={120} />
            {a > bate && <Em x={1100} y={520}><XV k={k01(a, bate, bate + 0.3)} r={260} sw={30} /></Em>}
            <Ov a={a} x={300} y={1150} s={1.75} expr={a > bate ? "ri" : "fala"} boca={boca(a, "I1e")} olho={[18, -12]} maoE={[-70, -80]} maoD={a > bate ? [110, -150] : [126, -170]} />
          </S_>
        </>
      );
    },
  },
  // 15 · "Nenhuma lágrima do Davi caiu no chão à toa." — a gota cai em câmera lenta e é pega antes do chão
  {
    de: T.I1f - 0.1, cam: (a) => camEntre(a, T.I1f, M.toa + 0.3, [1.2, 1040, 620], [1.45, 1040, 760], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const [ex, ey] = olhoPs(1040, 1110, 1.75);
      const cai = k01(a, M.lagrimaF, M.chao + 0.1);
      const sobe = k01(a, M.toa, M.toa + 0.8);
      const y = ey + (1040 - 60 - ey) * Easing.out(Easing.quad)(cai) - 900 * Easing.in(Easing.quad)(sobe);
      const pega = a > M.toa - 0.05;
      return (
        <>
          <F n="caverna" />
          <S_>
            <Fogo a={a} />
            <DaviCaverna a={a} expr="chora" lagrima={1} olho={[6, 18]} />
            {a > M.lagrimaF && <Em x={ex + 10} y={y} s={0.55}><Lagrima luz={pega ? 1 : 0.2} /></Em>}
            {pega && <Halo x={ex + 10} y={y} r={90 + 60 * pk(a, M.toa, 0.3)} op={0.7} />}
            <Impacto a={a} de={M.toa - 0.05} x={ex + 10} y={980} r={80} />
          </S_>
        </>
      );
    },
  },
  // 16 · "Deus contou. Guardou. Anotou."
  {
    de: M.contou - 0.45, cam: push(1.0, 1.04, 960, 520),
    tremor: (a) => tremor(a, [M.contou + 0.1, M.guardou + 0.1, M.anotou + 0.1], 12, 0.28),
    cena: (a) => {
      const [bx, by] = bocaOdre(1.3);
      return (
        <>
          <F n="ep14/gloria" />
          <S_>
            <PopIn a={a} t={M.contou - 0.05} x={400} y={520}><Contador n={ir(a, M.contou, M.guardou, 1, 1204, Easing.out(Easing.cubic))} tam={110} /></PopIn>
            <PopIn a={a} t={M.guardou - 0.05} x={960} y={560}><Odre s={1.3} luz={0.8} /></PopIn>
            <Voa a={a} t0={M.guardou - 0.3} t1={M.guardou + 0.15} p0={[960, -40]} p1={[960 + bx, 560 + by]} h={-40} s={0.7} />
            <PopIn a={a} t={M.anotou - 0.05} x={1520} y={560} s={0.5}><LivroD k={k01(a, M.anotou, M.anotou + 0.6)} brilho={0.6} marca={k01(a, M.anotou + 0.2, M.suas)} /></PopIn>
            {a > M.anotou && <Em x={1610 + 40 * Math.sin(a * 12)} y={540}><Pena s={0.7} rot={-30} /></Em>}
            <QuadroImpacto a={a} t={M.contou + 0.1} x={400} y={480} r={220} />
            <QuadroImpacto a={a} t={M.guardou + 0.1} x={960} y={520} r={240} />
            <QuadroImpacto a={a} t={M.anotou + 0.1} x={1520} y={520} r={240} />
          </S_>
        </>
      );
    },
  },
  // 17 · "As suas também." (quadro congelado da pausa)
  { de: M.suas - 0.25, cam: (a) => camEntre(a, M.suas - 0.25, M.tambem + 0.6, [1.08, 960, 600], [1.0, 960, 540], Easing.out(Easing.cubic)), tremor: (a) => tremor(a, [M.tambem + 0.35], 12, 0.3), cena: cenaSuas },
];
void VERM; void Cama; void Coberta; void Jarra;
