// Ep. 10 — "4 orações que Deus NÃO ouve (a 4ª tá escondida no Pai Nosso)" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1 esposa), pausa "EU QUERO" (igual ao ep. 8, src/estilo/pausaEuQuero.tsx),
// planos2 (item 2 pecado guardado + "destrava"), planos3 (item 3 só pra gastar), planos4 (item 4 Pai Nosso, final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { cenaCasalPaz, M1_, PLANOS1 } from "./planos1";
import { cenaBau, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO10 = DURACAO;
export const QUADROS_EP10 = Math.ceil(DURACAO10 * FPS);
const VIRADA = 0.5;

const PZ = pausaEuQuero(T.P1, { congelado: () => cenaCasalPaz(T.P1 - 0.12), volta: (a) => cenaBau(a) });
export const PLANOS10: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS10;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO10 = montaApoio([
  // gancho
  { t: 0, txt: "DEUS OUVE *TODA* ORAÇÃO?" },
  { t: A.nao - 0.05, txt: "*NÃO.*" },
  { t: A.tem - 0.1, txt: "TEM ORAÇÃO QUE ELE *NÃO OUVE*" },
  { t: A.escrito - 0.1, txt: "TÁ ESCRITO: *ISAÍAS 59:2*" },
  { t: T.H2, txt: "TODA ORAÇÃO *SOBE DIRETO*?" },
  { t: A.esquece - 0.05, txt: "*ESQUECE.*" },
  { t: T.H3, txt: "SÃO *4 ORAÇÕES*" },
  { t: A.primeira - 0.1, txt: "A 1ª: COMO VOCÊ TRATA *QUEM TÁ EM CASA*" },
  { t: T.H4, txt: "A 4ª TÁ NO *PAI NOSSO*" },
  { t: A.reza - 0.1, txt: "VOCÊ REZA… E *NEM PERCEBE*" },
  // item 1
  { t: T.I1a, txt: "1: QUEM TRATA MAL A *ESPOSA*" },
  { t: T.I1b, txt: "PEDRO ESCREVEU PROS *MARIDOS*" },
  { t: A.vivam - 0.1, txt: "VIVAM COM *ENTENDIMENTO*" },
  { t: A.deem - 0.1, txt: "DEEM *HONRA* A ELA" },
  { t: A.herdeira - 0.2, txt: "*HERDEIRA DA GRAÇA* JUNTO" },
  { t: T.I1c, txt: "PRA QUE AS ORAÇÕES…" },
  { t: A.naoI - 0.1, txt: "…NÃO SEJAM *IMPEDIDAS*" },
  { t: T.I1d, txt: "HUMILHA EM CASA…" },
  { t: A.depois - 0.1, txt: "…E ORA *BONITO* NO CULTO" },
  { t: A.oracaoD - 0.1, txt: "A ORAÇÃO *TRAVA*" },
  { t: T.I1e, txt: "QUEM DORME DO SEU LADO…" },
  { t: A.faz - 0.1, txt: "…FAZ PARTE DA SUA *ORAÇÃO*" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "2: *PECADO GUARDADO*" },
  { t: T.I2b, txt: "SALMO 66:18" },
  { t: B.se - 0.1, txt: "PECADO *GUARDADO NO CORAÇÃO*" },
  { t: B.senhor - 0.1, txt: "O SENHOR *NÃO TERIA OUVIDO*" },
  { t: T.I2c, txt: "NÃO É SOBRE *TER* PECADO" },
  { t: B.todo - 0.1, txt: "TODO MUNDO *TEM*" },
  { t: B.esconder - 0.3, txt: "É *ESCONDER* E CONTINUAR" },
  { t: B.davi - 0.1, txt: "*DAVI* SABIA DISSO" },
  { t: B.calei - 0.3, txt: "ENQUANTO EU *CALEI*…" },
  { t: B.ossos - 0.3, txt: "…MEUS OSSOS *SE CONSUMIAM*" },
  { t: T.I2e, txt: "AÍ ELE *ABRIU A BOCA*" },
  { t: B.confessei - 0.05, txt: "*CONFESSEI.*" },
  { t: B.perdoaste - 0.2, txt: "E TU *PERDOASTE* A CULPA" },
  { t: T.I2f, txt: "ESCONDIDO: *TRAVA*" },
  { t: B.pecado2 - 0.1, txt: "CONFESSADO: *DEUS PERDOA*" },
  { t: B.primeira - 0.1, txt: "*1 JOÃO 1:9*" },
  { t: T.M1, txt: "SE ESSA ERA PRA VOCÊ…" },
  { t: B.escreve - 0.1, txt: "ESCREVE: *DESTRAVA*" },
  // item 3
  { t: T.I3a, txt: "3: SÓ PEDE *PRA GASTAR*" },
  { t: T.I3b, txt: "TIAGO: *BRIGA E INVEJA*" },
  { t: C.pedem - 0.1, txt: "PEDEM E *NÃO RECEBEM*" },
  { t: C.pedem2 - 0.1, txt: "PORQUE *PEDEM MAL*" },
  { t: C.gastarB - 0.3, txt: "SÓ PRA GASTAR NOS *PRAZERES*" },
  { t: T.I3c, txt: "DEUS COMO *CAIXA ELETRÔNICO*" },
  { t: C.digita - 0.1, txt: "DIGITA E *ESPERA O DINHEIRO*" },
  { t: T.I3d, txt: "*SALOMÃO*: PEÇA O QUE QUISER" },
  { t: C.pediu - 0.1, txt: "PEDIU *SABEDORIA*" },
  { t: C.cuidar - 0.1, txt: "PRA CUIDAR DO *POVO*" },
  { t: T.D1, txt: "“VOCÊ NÃO PEDIU *RIQUEZA*”" },
  { t: C.entao - 0.1, txt: "“TE DOU *TAMBÉM*”" },
  { t: T.I3e, txt: "NÃO É *O QUE* VOCÊ PEDE" },
  { t: C.praque - 0.2, txt: "É *PRA QUÊ*" },
  // item 4
  { t: T.I4a, txt: "4: *ESCONDIDA* NO PAI NOSSO" },
  { t: T.I4b, txt: "VOCÊ JÁ REZOU *MIL VEZES*" },
  { t: D.perdoa - 0.1, txt: "PERDOA AS NOSSAS *DÍVIDAS*…" },
  { t: D.assim - 0.1, txt: "…*ASSIM COMO* NÓS PERDOAMOS" },
  { t: T.I4c, txt: "*ASSIM COMO.*" },
  { t: D.pedindo - 0.2, txt: "PERDOA-ME *DO MESMO JEITO*…" },
  { t: D.jeito + 0.2, txt: "…QUE *EU* PERDOO" },
  { t: T.I4d, txt: "E *JESUS* EXPLICA:" },
  { t: T.J1, txt: "SE VOCÊ *NÃO PERDOAR*…" },
  { t: D.paiJ - 0.1, txt: "…O PAI *TAMBÉM NÃO* VAI" },
  { t: T.I4e, txt: "UM SERVO *PERDOADO*" },
  { t: D.divida - 0.1, txt: "DE UMA DÍVIDA *IMPAGÁVEL*" },
  { t: D.saiu - 0.1, txt: "ACHOU UM COLEGA…" },
  { t: D.colega + 0.4, txt: "…QUE DEVIA *TROCADOS*" },
  { t: D.mandou - 0.1, txt: "E MANDOU *PRENDER*" },
  { t: T.I4f, txt: "GUARDAR *MÁGOA* E ORAR…" },
  { t: D.pedir - 0.1, txt: "PERDÃO DE *MÃO FECHADA*" },
  // final
  { t: T.F1, txt: "QUE ORAÇÃO *DEUS OUVE*?" },
  { t: D.jesusF - 0.1, txt: "DOIS HOMENS NO *TEMPLO*" },
  { t: D.um - 0.1, txt: "UM LISTAVA *O QUE FAZIA*" },
  { t: D.outro - 0.1, txt: "O OUTRO *NEM LEVANTAVA OS OLHOS*" },
  { t: T.PUB, txt: "“TEM *MISERICÓRDIA* DE MIM”" },
  { t: T.F2, txt: "ESSE VOLTOU *JUSTIFICADO*" },
  { t: D.deusF - 0.1, txt: "NÃO OUVE *ORAÇÃO BONITA*" },
  { t: D.ouveF - 0.1, txt: "OUVE *CORAÇÃO QUEBRADO*" },
  { t: T.F3, txt: "*MANDA* PRA QUEM PRECISA DA 1ª" },
  { t: D.voce - 0.1, txt: "VOCÊ *SABE QUEM É*" },
  { t: T.F4, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO10[APOIO10.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "TRATAR MAL A ESPOSA", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "PECADO GUARDADO", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "SÓ PRA GASTAR", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "ESCONDIDA NO PAI NOSSO", de: T.I4a, ate: T.F1 - 0.15 },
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
          <Rastreador total={4} feitos={feitos} rotulo="4 orações que Deus não ouve" acendeEm={q(ult)} />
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

export const Ep10: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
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
      {!semAudio && <Audio src={staticFile("episodios/10-oracao-que-deus-nao-ouve/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS10 = PLANOS.map((p) => p.de);
