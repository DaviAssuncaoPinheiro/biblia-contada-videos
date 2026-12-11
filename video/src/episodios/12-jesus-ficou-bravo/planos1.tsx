// Planos do ep. 12 — gancho (0–23,8 s) e vez 1 "no templo" (Jo 2:13-17).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, XErrado } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { DISCIPULO, JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Carneiro, Pergaminho } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Interroga, k01, Placa, PopIn } from "../07-juizo-final/fx";
import { Boi } from "../11-coisas-que-deus-odeia/elenco";
import { ET, F, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bravo, CAMBISTA, CartaoVez, Chicote, Gaiola, MesaCambista, MoedasVoando, Pomba, CRIANCA, Sepulcro } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M1_ = {
  chicote: w("H1", "chicote"), maos: w("H1", "mãos."), expulsou: w("H1", "expulsou"), templo: w("H1", "templo."), joao: w("H1", "João"), quinze: w("H1", "quinze."),
  aprendeu: w("H2", "aprendeu"), calmo: w("H2", "calmo,"), nunca: w("H2", "nunca"), voz: w("H2", "voz."), esquece: w("H2", "Esquece."),
  quatro: w("H3", "quatro"), bravo: w("H3", "bravo."), nenhuma: w("H3", "nenhuma"), causa: w("H3", "causa"), dele: w("H3", "dele"), mesmo: w("H3", "mesmo."),
  quarta: w("H4", "quarta…"), termina: w("H4", "termina"), ninguem: w("H4", "ninguém"), espera: w("H4", "espera."),
  templo1: w("I1a", "templo."),
  pascoa: w("I1b", "Páscoa."), patio: w("I1b", "pátio"), lotado: w("I1b", "lotado"), bois: w("I1b", "bois,"), ovelhas: w("I1b", "ovelhas,"), pombas: w("I1b", "pombas"), mesas: w("I1b", "mesas"), dinheiro: w("I1b", "dinheiro."), tinha: w("I1b", "Tinha"), feira: w("I1b", "feira."),
  trancou: w("I1c", "trançou"), chicoteC: w("I1c", "chicote"), cordas: w("I1c", "cordas,"), virou: w("I1c", "virou"), mesasC: w("I1c", "mesas,"), espalhou: w("I1c", "espalhou"), moedas: w("I1c", "moedas"), chao: w("I1c", "chão"), disse: w("I1c", "disse:"),
  tirem: w("J1", "Tirem"), daqui: w("J1", "daqui."), naoJ: w("J1", "Não"), casa: w("J1", "casa"), pai: w("J1", "Pai"), mercado: w("J1", "mercado."),
  discipulos: w("I1d", "discípulos"), lembraram: w("I1d", "lembraram"), escrito: w("I1d", "escrito:"), zelo: w("I1d", "zelo"), consumir: w("I1d", "consumir."), joaoD: w("I1d", "João"),
};
const M = M1_;

/** os 4 cartões das "vezes" (ícone de cada uma) */
export const ICONES: React.ReactNode[] = [
  <g key={0} transform="translate(0 40) scale(0.55)"><MesaCambista vira={0.35} moedas={false} /></g>,
  <g key={1} transform="translate(0 -10)"><path d="M-60 30 C-60 -40 60 -40 60 30 M-60 30 L60 30" stroke={COR.tinta} strokeWidth={6} fill={COR.pele} /><path d="M-40 -10 L-40 -60 M-15 -18 L-15 -70 M10 -18 L10 -66 M35 -10 L35 -50" stroke={COR.tinta} strokeWidth={14} strokeLinecap="round" /><path d="M-40 -10 L-40 -60 M-15 -18 L-15 -70 M10 -18 L10 -66 M35 -10 L35 -50" stroke={COR.pele} strokeWidth={7} strokeLinecap="round" /></g>,
  <g key={2} transform="translate(0 90) scale(0.42)"><g transform="translate(-80 0)"><PsIcone i={0} /></g><g transform="translate(80 0)"><PsIcone i={1} /></g></g>,
  <g key={3} transform="translate(0 80) scale(0.4)"><Sepulcro /></g>,
];
function PsIcone({ i }: { i: number }) {
  return <Ps id={`ic${i}`} a={0} x={0} y={0} {...CRIANCA(i)} expr="sorriso" />;
}
export const TITULOS4 = ["NO TEMPLO", "NA SINAGOGA", "COM OS DISCÍPULOS", "COM OS RELIGIOSOS"];

/** pátio do templo como feira (bois, ovelhas, pombas, mesas); `vazio` 0..1 tira tudo */
const Feira: React.FC<{ a: number; ts?: number[] }> = ({ a, ts = [-9, -9, -9, -9] }) => (
  <g>
    <PopIn a={a} t={ts[0]} x={330} y={900} s={0.95}><Boi a={a} /></PopIn>
    <PopIn a={a} t={ts[1]} x={700} y={930} s={1.6}><Carneiro /></PopIn>
    <PopIn a={a} t={ts[1] + 0.1} x={820} y={960} s={1.4}><Carneiro esp /></PopIn>
    <PopIn a={a} t={ts[2]} x={1060} y={860} s={1.1}><Gaiola a={a} /></PopIn>
    <PopIn a={a} t={ts[3]} x={1460} y={1000}><MesaCambista /></PopIn>
    <PopIn a={a} t={ts[3] + 0.05} x={1700} y={1020} s={0.9}><Ps id="cb1" a={a} x={0} y={0} {...CAMBISTA(0)} expr="sorriso" maoE={[-100, -150]} maoD={[60, -120]} /></PopIn>
  </g>
);

/** cena do fim da vez 1 (também é o quadro congelado da pausa): discípulos lembram "o zelo pela tua casa" */
export const cenaZelo = (a: number) => {
  const rolo = mola(a, M.escrito - 0.1, { damping: 12, stiffness: 180 });
  return (
    <>
      <F n="ep9/patio" />
      <S_>
        <Ps id="dz1" a={a} x={300} y={1060} s={1.2} {...DISCIPULO(0)} expr="surpresa" olho={[14, -10]} maoE={[-60, -120]} maoD={[90, -200]} />
        <Ps id="dz2" a={a} x={520} y={1080} s={1.25} {...DISCIPULO(1)} expr={a > M.zelo ? "sorriso" : "calmo"} olho={[10, -12]} k={2} />
        {rolo > 0 && <Em x={1220} y={250 + (1 - rolo) * 200} s={0.95 * rolo} rot={-2}><Pergaminho linhas={["O ZELO PELA", "TUA CASA", "VAI ME CONSUMIR"]} mostra={k01(a, M.zelo - 0.2, M.consumir + 0.4)} w={760} /></Em>}
        <Ps id="jz" a={a} x={1500} y={1070} s={1.3} {...JESUS} expr="calmo" olho={[-14, 0]} maoE={[-90, -140]} maoD={[60, -110]} objE={<g transform="rotate(-160) scale(0.8)"><Chicote a={a} /></g>} />
      </S_>
    </>
  );
};

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: Jesus com o chicote erguido; estala no "chicote"; ovelha boquiaberta na frente
  {
    de: 0, cam: (a) => camEntre(a, 0, M.maos + 0.4, [1.22, 900, 470], [1.04, 960, 520], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.chicote + 0.12;
      const ang = acao(a, hit - 0.05, -60, 70, { prep: 0.25, dur: 0.14, recuo: 0.2 });
      const [sx, sy] = amassa(a, [hit], 0.25);
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Ps id="j1" a={a} x={760} y={1060} s={1.75} ss={[sx, sy]} {...JESUS} expr="fala" boca={0.2} olho={[16, -4]} maoE={[-90, -140]} maoD={[150, -360]}
              frente={<Bravo k={k01(a, hit - 0.2, hit)} />} objD={<g transform="translate(0 -10)"><Chicote ang={ang} a={a} /></g>} />
            <Impacto a={a} de={hit + 0.08} x={1010} y={330} r={120} n={10} />
            <QuadroImpacto a={a} t={hit + 0.08} x={1010} y={330} r={260} />
            <Ov a={a} x={1500} y={1130} s={1.9} expr={a > hit ? "boquiaberta" : "doce"} reacao={a > hit} olho={[-16, -14]} maoE={a > hit ? [-130, -240] : [-70, -120]} maoD={a > hit ? [130, -240] : [70, -120]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.chicote + 0.2], 22, 0.4),
    hud: () => <H>{ET("JESUS FICOU BRAVO?", -0.4, 960, 120, 84, -3)}</H>,
  },
  // 2 · "E expulsou todo mundo do templo. João 2:15" — mesa tomba, pombas voam, cambista foge
  {
    de: M.expulsou - 0.12, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const hit = M.expulsou + 0.15;
      const vira = ir(a, hit, hit + 0.3, 0, 1, Easing.in(Easing.quad));
      const foge = ir(a, hit + 0.1, M.joao, 0, 1, Easing.in(Easing.quad));
      const ang = acao(a, hit - 0.05, -50, 60, { prep: 0.2, dur: 0.12 });
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Em x={1180} y={1010}><MesaCambista vira={vira} /></Em>
            <Em x={1330} y={890}><MoedasVoando k={a - hit} /></Em>
            {[0, 1, 2].map((i) => {
              const [px, py, pr] = arco(a, hit + i * 0.1, hit + 1.2 + i * 0.1, [1000 + i * 40, 820], [1700 + i * 80, 160 + i * 60], 200);
              return a > hit + i * 0.1 ? <Em key={i} x={px} y={py} rot={pr * 0.3 - 10} s={0.9}><Pomba a={a} voa /></Em> : null;
            })}
            <Ps id="cb2" a={a} x={1450 + foge * 600} y={1060} s={1.15} rot={foge * 8} {...CAMBISTA(1)} expr="medo" olho={[-14, -6]} maoE={[-150, -320]} maoD={[150, -320]} />
            <Ps id="j2" a={a} x={720} y={1060} s={1.45} {...JESUS} expr="fala" boca={0.3} olho={[16, 0]} maoE={[-80, -130]} maoD={[170, -300]}
              frente={<Bravo />} objD={<Chicote ang={ang} a={a} />} />
            <QuadroImpacto a={a} t={hit} x={1180} y={900} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.expulsou + 0.15], 18, 0.4),
    hud: () => <H><Carimbo texto="JO 2:15" de={q(M.joao)} /></H>,
  },
  // 3 · "Você aprendeu que Jesus era só calmo, que nunca levantou a voz." — Jesus sereno; a ovelha levanta a placa
  {
    de: T.H2 - 0.12, cam: (a) => camEntre(a, T.H2, M.esquece, [1.0, 960, 560], [1.08, 960, 520]),
    cena: (a) => {
      const placa = mola(a, M.calmo - 0.1, { damping: 10, stiffness: 220 });
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Ps id="j3" a={a} x={1380} y={1050} s={1.4} {...JESUS} expr="sorriso" olho={[-10, 4]} piscar={Math.floor(a * 2) % 3 === 0} maoE={[-70, -120]} maoD={[70, -120]} />
            {placa > 0 && <Em x={700} y={430 + (1 - placa) * 220} rot={-4 + Math.sin(a * 3) * 3}><Placa texto="JESUS NUNCA FICA BRAVO" tam={56} /></Em>}
            <Ov a={a} x={600} y={1060} s={1.5} expr={a > M.nunca ? "ri" : "doce"} olho={[16, -14]} maoE={[-80, -160]} maoD={placa > 0.3 ? [150, -320] : [80, -160]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SÓ CALMO?", M.calmo - 0.1, 1380, 360, 64, 3)}</H>,
  },
  // 4 · "Esquece." — X vermelho na placa, ela cai
  {
    de: M.esquece - 0.06, cam: push(1.08, 1.0, 960, 520, 960, 540),
    cena: (a) => {
      const hit = M.esquece + 0.08;
      const lt = congela(a, [hit], 5);
      const [px, py, pr] = arco(lt, hit + 0.15, hit + 0.9, [700, 430], [820, 1180], 60, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Ps id="j4" a={a} x={1380} y={1050} s={1.4} {...JESUS} expr="calmo" olho={[-10, 4]} />
            <Em x={px} y={py} rot={-4 + pr * 4}><Placa texto="JESUS NUNCA FICA BRAVO" tam={56} /></Em>
            {a < hit + 0.3 && <XErrado cx={700} cy={430} tam={380} de={q(hit)} />}
            <Ov a={a} x={600} y={1060} s={1.5} expr="boquiaberta" olho={[16, -14]} maoE={[-140, -250]} maoD={[140, -250]} reacao />
            <QuadroImpacto a={a} t={hit} x={700} y={430} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece + 0.08], 24, 0.45),
    hud: () => <H>{ET("ESQUECE.", M.esquece + 0.08, 1100, 860, 96, -3, COR.verm)}</H>,
  },
  // 5 · "A Bíblia mostra quatro vezes que Jesus ficou bravo." — 4 cartões pipocam
  {
    de: T.H3 - 0.05, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          {[0, 1, 2, 3].map((i) => (
            <PopIn key={i} a={a} t={M.quatro + 0.05 + i * 0.18} x={330 + i * 420} y={600 + (i % 2) * 30} rot={[-5, 4, -3, 6][i]}>
              <CartaoVez n={i + 1} txt={TITULOS4[i]}>{ICONES[i]}</CartaoVez>
            </PopIn>
          ))}
        </S_>
      </>
    ),
    hud: () => <H>{ET("4 VEZES", M.quatro, 960, 190, 100, -2, COR.verm)}</H>,
  },
  // 6 · "E nenhuma delas foi por causa dele mesmo." — Jesus aponta para fora de si; a ovelha se pergunta
  {
    de: M.nenhuma - 0.2, cam: (a) => camEntre(a, M.nenhuma, M.mesmo + 0.5, [1.0, 960, 560], [1.12, 900, 520]),
    cena: (a) => {
      const aponta = mola(a, M.causa - 0.1);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Ps id="j6" a={a} x={760} y={1060} s={1.5} {...JESUS} expr="calmo" olho={[16, 0]} maoE={[-60, -130]} maoD={[80 + 130 * aponta, -170 - 60 * aponta]} dedoD={aponta > 0.5} />
            <PopIn a={a} t={M.dele} x={1400} y={420} s={1.1}><Interroga /></PopIn>
            <Ov a={a} x={1440} y={1080} s={1.5} expr="surpresa" olho={[-16, -16]} maoE={[-70, -150]} maoD={[90, -210]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NENHUMA POR ELE MESMO", M.nenhuma, 960, 170, 76, -2, COR.verm)}</H>,
  },
  // 7 · "E a quarta… termina do jeito que ninguém espera." — o cartão 4 treme e ganha um "?"
  {
    de: T.H4 - 0.12, cam: (a) => camEntre(a, T.H4, M.espera + 0.6, [1.0, 960, 560], [1.3, 960, 560], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const treme = a > M.termina ? Math.sin(a * 40) * 4 : 0;
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            {[0, 1, 2].map((i) => <Em key={i} x={330 + i * 420} y={600 + (i % 2) * 30} rot={[-5, 4, -3][i]} op={0.35}><CartaoVez n={i + 1} txt={TITULOS4[i]}>{ICONES[i]}</CartaoVez></Em>)}
            <Em x={1590 - 630 * k01(a, M.quarta - 0.1, M.quarta + 0.4) + treme} y={630 - 70 * k01(a, M.quarta - 0.1, M.quarta + 0.4)} rot={6} s={1 + 0.35 * k01(a, M.quarta - 0.1, M.quarta + 0.4)}>
              <CartaoVez n={4} txt={TITULOS4[3]}>{ICONES[3]}</CartaoVez>
              {a > M.ninguem && <g transform={`translate(110 -40) scale(${mola(a, M.ninguem) * 0.7})`}><Interroga /></g>}
            </Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A 4ª…", M.quarta, 960, 180, 90, -2, COR.verm)}</H>,
  },

  // ================================================================ VEZ 1 · NO TEMPLO
  // 8 · "Um: no templo." — Jesus chega com os discípulos
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 560, 900, 540),
    cena: (a) => {
      const anda = ir(a, T.I1a, T.I1b, 0, 1);
      return (
        <>
          <F n="ep5/templo" />
          <S_>
            {[0, 1, 2].map((i) => <Ps key={i} id={`d8${i}`} a={a} k={i} x={200 + anda * 300 - i * 150} y={1060 + (i % 2) * 10} s={1.1} {...DISCIPULO(i)} expr="calmo" olho={[14, 0]} rot={Math.sin(a * 9 + i) * 2} />)}
            <Ps id="j8" a={a} x={560 + anda * 320} y={1060} s={1.3} {...JESUS} expr="calmo" olho={[16, -4]} rot={Math.sin(a * 9) * 2} />
          </S_>
        </>
      );
    },
  },
  // 9 · "Era Páscoa. E o pátio do templo tava lotado de bois, ovelhas, pombas e mesas de dinheiro."
  {
    de: T.I1b - 0.12, cam: (a) => camEntre(a, T.I1b, M.dinheiro + 0.5, [1.12, 760, 600], [1.0, 960, 540]),
    cena: (a) => (
      <>
        <F n="ep9/patio" />
        <S_><Feira a={a} ts={[M.bois - 0.05, M.ovelhas - 0.05, M.pombas - 0.05, M.mesas - 0.05]} /></S_>
      </>
    ),
    hud: () => <H>{ET("PÁSCOA", M.pascoa - 0.1, 1400, 380, 70, 3)}{ET("BOIS", M.bois, 330, 560, 54, -3)}{ET("OVELHAS", M.ovelhas, 760, 680, 54, 2)}{ET("POMBAS", M.pombas, 1060, 620, 54, -2)}{ET("DINHEIRO", M.mesas + 0.1, 1460, 760, 54, 3)}</H>,
  },
  // 10 · "Tinha virado feira." — carimbo FEIRA; o cambista grita o preço
  {
    de: M.tinha - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="ep9/patio" />
        <S_>
          <Feira a={a} />
          <Balao x={1500} y={480} texto={"2 POMBAS,\n1 MOEDA!"} k={mola(a, M.tinha + 0.1)} tam={50} cauda={[120, 150]} />
          <CarimboGrande texto="FEIRA" a={a} de={M.feira} x={760} y={330} rot={-7} s={0.9} />
          <QuadroImpacto a={a} t={M.feira} x={760} y={330} r={280} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.feira], 14, 0.3),
  },
  // 11 · "Jesus trançou um chicote de cordas" — close nas mãos: as cordas aparecem uma a uma
  {
    de: T.I1c - 0.12, cam: (a) => camEntre(a, T.I1c, M.cordas + 0.3, [1.15, 960, 560], [1.3, 960, 520]),
    cena: (a) => (
      <>
        <F n="ep9/patio" />
        <S_>
          <Ps id="j11" a={a} x={960} y={1250} s={2.4} {...JESUS} expr="calmo" olho={[0, 14]} maoE={[-40, -150]} maoD={[40, -150]}
            frente={<Bravo k={0.6} />} objD={<g transform="translate(-20 -10)"><Chicote a={a} trancando={k01(a, M.trancou, M.cordas + 0.2)} /></g>} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("UM CHICOTE DE CORDAS", M.chicoteC, 1450, 420, 66, -2)}</H>,
  },
  // 12 · "virou as mesas, espalhou as moedas no chão" — antecipação, tombo, moedas voando
  {
    de: M.virou - 0.2, cam: (a) => camEntre(a, M.virou, M.chao + 0.4, [1.08, 1000, 580], [1.0, 960, 540]),
    cena: (a) => {
      const hit = M.mesasC;
      const empurra = acao(a, hit - 0.1, 0, 1, { prep: 0.3, dur: 0.12, recuo: 0.15 });
      const vira = ir(a, hit, hit + 0.35, 0, 1, Easing.in(Easing.quad));
      const hit2 = M.espalhou + 0.1;
      const [sx, sy] = amassa(a, [hit], 0.25);
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Em x={1150} y={1010}><MesaCambista vira={vira} /></Em>
            <Em x={1300} y={880}><MoedasVoando k={a - hit} n={14} /></Em>
            <Em x={1550} y={1010}><MesaCambista vira={ir(a, hit2, hit2 + 0.35, 0, 1, Easing.in(Easing.quad))} /></Em>
            <Em x={1700} y={880}><MoedasVoando k={a - hit2} n={14} seed={3} /></Em>
            <Ps id="j12" a={a} x={720 + empurra * 140} y={1060} s={1.45} ss={[sx, sy]} rot={empurra * 6} {...JESUS} expr="fala" boca={0.3} olho={[16, 6]} frente={<Bravo />}
              maoE={[-60 + empurra * 200, -150 - empurra * 30]} maoD={[60 + empurra * 230, -140 - empurra * 20]} />
            <QuadroImpacto a={a} t={hit} x={1150} y={900} r={260} />
            <Impacto a={a} de={hit2} x={1550} y={900} r={120} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.mesasC, M.espalhou + 0.1], 20, 0.4),
    hud: () => <H>{ET("VIROU AS MESAS", M.mesasC, 760, 300, 70, -3, COR.verm)}</H>,
  },
  // 13 · "e disse: Tirem isso daqui. Não façam da casa do meu Pai um mercado."
  {
    de: M.disse - 0.12, cam: (a) => camEntre(a, M.disse, M.mercado + 0.5, [1.0, 960, 560], [1.2, 820, 480]),
    cena: (a) => {
      const aponta = mola(a, M.tirem);
      const sai = ir(a, M.daqui, M.mercado, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Ps id="cb13" a={a} x={1400 + sai * 700} y={1060} s={1.1} {...CAMBISTA(2)} expr="medo" olho={[-12, -4]} maoE={[-110, -260]} maoD={[90, -150]} objD={<g transform="translate(0 20) scale(0.5)"><Gaiola /></g>} />
            <Ps id="cb13b" a={a} x={1150 + sai * 900} y={1070} s={1.05} {...CAMBISTA(0)} expr="medo" olho={[-12, -4]} maoE={[-150, -300]} maoD={[150, -300]} k={3} />
            <Ps id="j13" a={a} x={640} y={1080} s={1.75} {...JESUS} expr="fala" boca={0.15 + 0.6 * fala("J1", a)} olho={[16, -2]} frente={<Bravo />}
              maoE={[-80, -140]} maoD={[90 + 140 * aponta, -200 - 40 * aponta]} dedoD={aponta > 0.5} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A CASA DO MEU PAI", M.casa - 0.1, 1340, 300, 70, -2)}{ET("NÃO É MERCADO", M.mercado - 0.1, 1340, 420, 70, 2, COR.verm)}</H>,
  },
  // 14 · "E os discípulos lembraram do que estava escrito: o zelo pela tua casa vai me consumir. João 2:17."
  {
    de: T.I1d - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => cenaZelo(a),
    hud: () => <H><Carimbo texto="JO 2:17" de={q(M.joaoD)} /></H>,
  },
];
void balanco; void FONTE; void Brilhos;
