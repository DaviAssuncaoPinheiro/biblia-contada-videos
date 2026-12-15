// Ep. 10 em INGLÊS — "4 prayers God DOESN'T hear" (cópia do ep. 10, só textos, âncoras e áudio traduzidos; horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1 esposa), pausa "EU QUERO" (igual ao ep. 8, src/estilo/pausaEuQuero.tsx),
// planos2 (item 2 pecado guardado + "destrava"), planos3 (item 3 só pra gastar), planos4 (item 4 Pai Nosso, final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { pausaEuQueroEn as pausaEuQuero } from "../../estilo/pausaEuQueroEn";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { cenaCasalPaz, M1_, PLANOS1 } from "./planos1";
import { cenaBau, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO10EN = DURACAO;
const DURACAO10 = DURACAO10EN;
export const QUADROS_EP10EN = Math.ceil(DURACAO10EN * FPS);
const VIRADA = 0.5;

const PZ = pausaEuQuero(T.P1, { congelado: () => cenaCasalPaz(T.P1 - 0.12), volta: (a) => cenaBau(a) });
export const PLANOS10EN: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS10EN;
const A = M1_, B = M2_, C = M3_, D = M4_;

const APOIO10 = montaApoio([
  // gancho
  { t: 0, txt: "DOES GOD HEAR *EVERY* PRAYER?" },
  { t: A.nao - 0.05, txt: "*NO.*" },
  { t: A.tem - 0.1, txt: "SOME PRAYERS HE *DOESN'T HEAR*" },
  { t: A.escrito - 0.1, txt: "IT'S WRITTEN: *ISAIAH 59:2*" },
  { t: T.H2, txt: "EVERY PRAYER *GOES STRAIGHT UP*?" },
  { t: A.esquece - 0.05, txt: "*FORGET IT.*" },
  { t: T.H3, txt: "THERE ARE *4 PRAYERS*" },
  { t: A.primeira - 0.1, txt: "THE 1ST: HOW YOU TREAT *THOSE AT HOME*" },
  { t: T.H4, txt: "THE 4TH IS IN THE *LORD'S PRAYER*" },
  { t: A.reza - 0.1, txt: "YOU PRAY IT… AND *DON'T EVEN NOTICE*" },
  // item 1
  { t: T.I1a, txt: "1: MISTREATING YOUR *WIFE*" },
  { t: T.I1b, txt: "PETER WROTE TO *HUSBANDS*" },
  { t: A.vivam - 0.1, txt: "LIVE WITH *UNDERSTANDING*" },
  { t: A.deem - 0.1, txt: "GIVE HER *HONOR*" },
  { t: A.herdeira - 0.2, txt: "*HEIR OF GRACE* WITH YOU" },
  { t: T.I1c, txt: "SO THAT YOUR PRAYERS…" },
  { t: A.naoI - 0.1, txt: "…WON'T BE *HINDERED*" },
  { t: T.I1d, txt: "HUMILIATES HER AT HOME…" },
  { t: A.depois - 0.1, txt: "…AND PRAYS *BEAUTIFULLY* AT CHURCH" },
  { t: A.oracaoD - 0.1, txt: "THE PRAYER GETS *STUCK*" },
  { t: T.I1e, txt: "WHO SLEEPS NEXT TO YOU…" },
  { t: A.faz - 0.1, txt: "…IS PART OF YOUR *PRAYER*" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "2: *SIN KEPT SECRET*" },
  { t: T.I2b, txt: "PSALM 66:18" },
  { t: B.se - 0.1, txt: "SIN *CHERISHED IN THE HEART*" },
  { t: B.senhor - 0.1, txt: "THE LORD *WOULD NOT HAVE HEARD*" },
  { t: T.I2c, txt: "NOT ABOUT *HAVING* SIN" },
  { t: B.todo - 0.1, txt: "EVERYONE *DOES*" },
  { t: B.esconder - 0.3, txt: "IT'S *HIDING* AND CARRYING ON" },
  { t: B.davi - 0.1, txt: "*DAVID* KNEW THIS" },
  { t: B.calei - 0.3, txt: "WHILE I *KEPT SILENT*…" },
  { t: B.ossos - 0.3, txt: "…MY BONES *WASTED AWAY*" },
  { t: T.I2e, txt: "THEN HE *OPENED HIS MOUTH*" },
  { t: B.confessei - 0.05, txt: "*I CONFESSED.*" },
  { t: B.perdoaste - 0.2, txt: "AND YOU *FORGAVE* THE GUILT" },
  { t: T.I2f, txt: "HIDDEN: *BLOCKED*" },
  { t: B.pecado2 - 0.1, txt: "CONFESSED: *GOD FORGIVES*" },
  { t: B.primeira - 0.1, txt: "*1 JOHN 1:9*" },
  { t: T.M1, txt: "IF THIS ONE WAS FOR YOU…" },
  { t: B.escreve - 0.1, txt: "WRITE: *UNLOCK*" },
  // item 3
  { t: T.I3a, txt: "3: ASKING *ONLY TO SPEND*" },
  { t: T.I3b, txt: "JAMES: *FIGHTING AND ENVY*" },
  { t: C.pedem - 0.1, txt: "YOU ASK AND *DON'T RECEIVE*" },
  { t: C.pedem2 - 0.1, txt: "BECAUSE YOU *ASK WRONGLY*" },
  { t: C.gastarB - 0.3, txt: "ONLY TO SPEND ON *PLEASURES*" },
  { t: T.I3c, txt: "GOD AS AN *ATM*" },
  { t: C.digita - 0.1, txt: "TYPE IT IN, *WAIT FOR THE MONEY*" },
  { t: T.I3d, txt: "*SOLOMON*: ASK FOR ANYTHING" },
  { t: C.pediu - 0.1, txt: "HE ASKED FOR *WISDOM*" },
  { t: C.cuidar - 0.1, txt: "TO CARE FOR THE *PEOPLE*" },
  { t: T.D1, txt: "“YOU DIDN'T ASK FOR *RICHES*”" },
  { t: C.entao - 0.1, txt: "“I'LL GIVE YOU THAT *TOO*”" },
  { t: T.I3e, txt: "NOT *WHAT* YOU ASK FOR" },
  { t: C.praque - 0.2, txt: "IT'S *WHAT FOR*" },
  // item 4
  { t: T.I4a, txt: "4: *HIDDEN* IN THE LORD'S PRAYER" },
  { t: T.I4b, txt: "YOU'VE PRAYED IT *A THOUSAND TIMES*" },
  { t: D.perdoa - 0.1, txt: "FORGIVE US OUR *DEBTS*…" },
  { t: D.assim - 0.1, txt: "…*JUST AS* WE FORGIVE" },
  { t: T.I4c, txt: "*JUST AS.*" },
  { t: D.pedindo - 0.2, txt: "FORGIVE ME *THE SAME WAY*…" },
  { t: D.jeito + 0.2, txt: "…THAT *I* FORGIVE" },
  { t: T.I4d, txt: "AND *JESUS* EXPLAINS:" },
  { t: T.J1, txt: "IF YOU *DON'T FORGIVE*…" },
  { t: D.paiJ - 0.1, txt: "…THE FATHER *WON'T EITHER*" },
  { t: T.I4e, txt: "A SERVANT *FORGIVEN*" },
  { t: D.divida - 0.1, txt: "AN *UNPAYABLE* DEBT" },
  { t: D.saiu - 0.1, txt: "FOUND A FELLOW SERVANT…" },
  { t: D.colega + 0.4, txt: "…WHO OWED HIM *A FEW COINS*" },
  { t: D.mandou - 0.1, txt: "AND HAD HIM *JAILED*" },
  { t: T.I4f, txt: "HOLDING A *GRUDGE* AND PRAYING…" },
  { t: D.pedir - 0.1, txt: "FORGIVENESS WITH A *CLOSED HAND*" },
  // final
  { t: T.F1, txt: "WHICH PRAYER *DOES GOD HEAR*?" },
  { t: D.jesusF - 0.1, txt: "TWO MEN AT THE *TEMPLE*" },
  { t: D.um - 0.1, txt: "ONE LISTED *WHAT HE DID*" },
  { t: D.outro - 0.1, txt: "THE OTHER *WOULDN'T LIFT HIS EYES*" },
  { t: T.PUB, txt: "“HAVE *MERCY* ON ME”" },
  { t: T.F2, txt: "THIS ONE WENT HOME *JUSTIFIED*" },
  { t: D.deusF - 0.1, txt: "HE DOESN'T HEAR *PRETTY PRAYERS*" },
  { t: D.ouveF - 0.1, txt: "HE HEARS A *BROKEN HEART*" },
  { t: T.F3, txt: "*SEND* IT TO WHO NEEDS THE 1ST" },
  { t: D.voce - 0.1, txt: "YOU *KNOW WHO*" },
  { t: T.F4, txt: "COMMENTED *I WANT IT*? CHECK YOUR *DMS*" },
  { t: D.segue - 0.1, txt: "*FOLLOW* BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO10[APOIO10.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "MISTREATING YOUR WIFE", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "SIN KEPT SECRET", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "ONLY TO SPEND", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "HIDDEN IN THE LORD'S PRAYER", de: T.I4a, ate: T.F1 - 0.15 },
];
const ACENDE = [A.impedidas, B.confessei, C.praque, D.assimC];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO10} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={4} feitos={feitos} rotulo="4 prayers God doesn't hear" acendeEm={q(ult)} />
        </g>
      )}
    </H>
  );
};

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 960, 540] as Cam3);
  const filtro = p.filtro?.(a);
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...camCss(cam, p.tremor ? p.tremor(a) : [0, 0]), ...(filtro ? { filter: filtro } : {}) }}>{p.cena(a)}</div>
      {p.hud && <AbsoluteFill>{p.hud(a)}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

export const Ep10En: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO10;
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
      {!semAudio && <Audio src={staticFile("episodios/10en-4-prayers-god-doesnt-hear/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS10EN = PLANOS.map((p) => p.de);
