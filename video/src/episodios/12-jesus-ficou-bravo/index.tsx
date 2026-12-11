// Ep. 12 — "As 4 vezes que Jesus ficou BRAVO (nenhuma foi por causa dele)" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, vez 1 no templo), pausa "EU QUERO" (igual ao ep. 8, src/estilo/pausaEuQuero.tsx),
// planos2 (vezes 2–3 + "comenta: eu não sabia"), planos3 (vez 4), planos4 (final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { cenaZelo, M1_, PLANOS1 } from "./planos1";
import { cenaSinagoga, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO12 = DURACAO;
export const QUADROS_EP12 = Math.ceil(DURACAO12 * FPS);
const VIRADA = 0.5;

const PZ = pausaEuQuero(T.P1, { congelado: () => cenaZelo(T.P1 - 0.12), volta: (a) => cenaSinagoga(a) });
export const PLANOS12: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS12;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO12 = montaApoio([
  // gancho
  { t: 0, txt: "JESUS FEZ UM *CHICOTE*" },
  { t: A.expulsou - 0.1, txt: "E *EXPULSOU* TODO MUNDO DO TEMPLO" },
  { t: A.joao - 0.1, txt: "*JOÃO 2:15*" },
  { t: T.H2, txt: "JESUS ERA *SÓ CALMO*?" },
  { t: A.nunca - 0.1, txt: "NUNCA *LEVANTOU A VOZ*?" },
  { t: A.esquece - 0.05, txt: "*ESQUECE.*" },
  { t: T.H3, txt: "*4 VEZES* QUE JESUS FICOU BRAVO" },
  { t: A.nenhuma - 0.1, txt: "NENHUMA FOI *POR ELE MESMO*" },
  { t: T.H4, txt: "E A *4ª*…" },
  { t: A.termina - 0.1, txt: "…TERMINA DO JEITO QUE *NINGUÉM ESPERA*" },
  // vez 1
  { t: T.I1a, txt: "1: *NO TEMPLO*" },
  { t: T.I1b, txt: "ERA *PÁSCOA*" },
  { t: A.patio - 0.1, txt: "BOIS, OVELHAS, POMBAS, *DINHEIRO*" },
  { t: A.tinha - 0.1, txt: "TINHA VIRADO *FEIRA*" },
  { t: T.I1c, txt: "TRANÇOU UM *CHICOTE DE CORDAS*" },
  { t: A.virou - 0.1, txt: "*VIROU AS MESAS*" },
  { t: A.espalhou - 0.1, txt: "ESPALHOU AS *MOEDAS*" },
  { t: T.J1, txt: "“*TIREM ISSO DAQUI*”" },
  { t: A.naoJ - 0.1, txt: "“NÃO FAÇAM DA CASA DO MEU PAI UM *MERCADO*”" },
  { t: T.I1d, txt: "OS DISCÍPULOS *LEMBRARAM*" },
  { t: A.zelo - 0.1, txt: "“O *ZELO* PELA TUA CASA VAI ME CONSUMIR”" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // vez 2
  { t: T.I2a, txt: "2: *NA SINAGOGA*" },
  { t: T.I2b, txt: "UM HOMEM COM A *MÃO SECA*" },
  { t: B.religiosos - 0.1, txt: "OS RELIGIOSOS *SÓ OLHANDO*" },
  { t: B.esperando - 0.1, txt: "ESPERANDO PRA *ACUSAR*" },
  { t: T.I2c, txt: "MARCOS 3:5" },
  { t: B.olhou - 0.1, txt: "OLHOU PRA ELES *COM RAIVA*…" },
  { t: B.triste - 0.1, txt: "…E *TRISTE*" },
  { t: B.dureza - 0.1, txt: "PELA *DUREZA DO CORAÇÃO*" },
  { t: T.I2d, txt: "“*ESTENDE A MÃO*”" },
  { t: B.ficou - 0.1, txt: "E A MÃO *FICOU BOA*" },
  { t: T.I2e, txt: "LIGAVAM MAIS PRA *REGRA*…" },
  { t: B.homemE - 0.3, txt: "…DO QUE PRO *HOMEM*" },
  // vez 3
  { t: T.I3a, txt: "3: *COM OS DISCÍPULOS*" },
  { t: T.I3b, txt: "TROUXERAM *CRIANÇAS*" },
  { t: B.discipulos - 0.1, txt: "OS DISCÍPULOS *MANDARAM EMBORA*" },
  { t: T.I3c, txt: "MARCOS 10:14" },
  { t: B.jesusC - 0.1, txt: "JESUS FICOU *INDIGNADO*" },
  { t: T.J2, txt: "“DEIXEM AS CRIANÇAS *VIREM A MIM*”" },
  { t: B.impecam - 0.4, txt: "“*NÃO IMPEÇAM*”" },
  { t: B.porque - 0.1, txt: "O REINO É DOS QUE *SÃO COMO ELAS*" },
  { t: T.I3d, txt: "PEGOU NO COLO E *ABENÇOOU*" },
  { t: T.M1, txt: "VOCÊ *SABIA DISSO*?" },
  { t: B.comenta - 0.1, txt: "COMENTA: *EU NÃO SABIA*" },
  { t: B.fica - 0.1, txt: "A *4ª* É A MAIS PESADA" },
  // vez 4
  { t: T.I4a, txt: "4: *COM OS RELIGIOSOS*" },
  { t: T.I4b, txt: "MATEUS 23" },
  { t: C.olhou - 0.1, txt: "OS LÍDERES *MAIS RESPEITADOS*" },
  { t: C.disse - 0.1, txt: "*7 VEZES*: “AI DE VOCÊS”" },
  { t: C.hipocritas - 0.2, txt: "“*HIPÓCRITAS*”" },
  { t: T.I4c, txt: "*GUIAS CEGOS*" },
  { t: C.sepulcros - 0.1, txt: "SEPULCROS *PINTADOS DE BRANCO*" },
  { t: C.bonitos - 0.1, txt: "BONITOS POR FORA, *OSSOS POR DENTRO*" },
  { t: C.raca - 0.1, txt: "*RAÇA DE VÍBORAS*" },
  { t: T.I4d, txt: "E DISSE *POR QUÊ*:" },
  { t: C.fecham - 0.1, txt: "VOCÊS *FECHAM A PORTA* DO REINO" },
  { t: C.naoEntram - 0.4, txt: "NÃO ENTRAM… E *NÃO DEIXAM ENTRAR*" },
  { t: T.I4e, txt: "OLHA COMO ELE *TERMINA*" },
  { t: T.J3, txt: "“JERUSALÉM, JERUSALÉM…”" },
  { t: C.quantas - 0.1, txt: "“QUANTAS VEZES EU QUIS *JUNTAR* OS TEUS FILHOS”" },
  { t: C.galinha - 0.3, txt: "COMO A *GALINHA* JUNTA OS PINTINHOS" },
  { t: C.naoQ - 0.4, txt: "“E VOCÊS *NÃO QUISERAM*”" },
  { t: T.I4f, txt: "A RAIVA DELE *TERMINOU EM DOR*" },
  // final
  { t: T.F1, txt: "AGORA *JUNTA AS 4*" },
  { t: T.F2, txt: "EM TODAS, ALGUÉM *ATRAPALHANDO*" },
  { t: D.caminho - 0.1, txt: "O CAMINHO DAS PESSOAS *ATÉ DEUS*" },
  { t: T.F3, txt: "BATERAM, CUSPIRAM, *PREGARAM NA CRUZ*" },
  { t: D.nao - 0.1, txt: "E ELE *NÃO REVIDOU*" },
  { t: D.primeira - 0.1, txt: "1 PEDRO 2:23" },
  { t: T.F4, txt: "NUNCA FICOU BRAVO *POR ELE*" },
  { t: D.ficou2 - 0.1, txt: "FICOU BRAVO POR QUEM TAVA *DO LADO DE FORA*" },
  { t: D.gente - 0.1, txt: "GENTE COMO *EU E VOCÊ*" },
  { t: T.F5, txt: "*MANDA* PRA QUEM ACHA QUE A PORTA TÁ FECHADA" },
  { t: D.naoTa - 0.1, txt: "*NÃO TÁ.*" },
  { t: T.F6, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO12[APOIO12.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "NO TEMPLO", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "NA SINAGOGA", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", txt: "COM OS DISCÍPULOS", de: T.I3a, ate: T.M1 - 0.15 },
  { n: "4", txt: "COM OS RELIGIOSOS", de: T.I4a, ate: T.F1 - 0.15 },
];
const ACENDE = [A.mesasC, B.raiva, B.indignado, C.hipocritas];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I4a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO12} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={4} feitos={feitos} rotulo="4 vezes que Jesus ficou bravo" acendeEm={q(ult)} />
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

export const Ep12: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO12;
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
      {!semAudio && <Audio src={staticFile("episodios/12-jesus-ficou-bravo/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS12 = PLANOS.map((p) => p.de);
