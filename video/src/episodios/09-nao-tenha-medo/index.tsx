// Ep. 9 — "Por que todo anjo diz 'não tenha medo'?" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1 serafins), pausa "EU QUERO" (igual ao ep. 8, src/estilo/pausaEuQuero.tsx),
// planos2 (item 2 querubins + "eu não sabia"), planos3 (item 3 rodas, item 4 homem de linho), planos4 (item 5 o disfarçado, final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { cenaBrasa, M1_, PLANOS1 } from "./planos1";
import { cenaEden, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO9 = DURACAO;
export const QUADROS_EP9 = Math.ceil(DURACAO9 * FPS);
const VIRADA = 0.5;

const PZ = pausaEuQuero(T.P1, { congelado: () => cenaBrasa(T.P1 - 0.12), volta: (a) => cenaEden(a) });
export const PLANOS9: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS9;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO9 = montaApoio([
  // gancho
  { t: 0, txt: "QUANDO UM *ANJO* APARECE…" },
  { t: A.primeira - 0.2, txt: "A 1ª COISA QUE ELE FALA:" },
  { t: A.nao, txt: "*NÃO TENHA MEDO*" },
  { t: A.por - 0.1, txt: "POR *QUÊ*?" },
  { t: T.H2, txt: "OS PASTORES: *APAVORADOS*" },
  { t: A.zacarias - 0.1, txt: "ZACARIAS: *SE ASSUSTOU*" },
  { t: A.daniel - 0.1, txt: "DANIEL: *CAIU NO CHÃO*" },
  { t: T.H3, txt: "ANJO NÃO É *BEBÊ DE ASINHA*" },
  { t: A.esquece - 0.1, txt: "*ESQUECE* ESSA IMAGEM" },
  { t: T.H4, txt: "A BÍBLIA DESCREVE *5*" },
  { t: A.quinto - 0.2, txt: "O 5º É O MAIS *PERIGOSO*…" },
  { t: A.bonito - 1.3, txt: "…PORQUE É O MAIS *BONITO*" },
  // item 1
  { t: T.I1a, txt: "1: OS *SERAFINS*" },
  { t: T.I1b, txt: "ISAÍAS VIU UM *TRONO ALTO*" },
  { t: A.acima - 0.1, txt: "ACIMA DELE, *SERAFINS*" },
  { t: A.seis - 0.5, txt: "CADA UM COM *6 ASAS*" },
  { t: T.I1c, txt: "2 COBREM O *ROSTO*" },
  { t: A.pes - 0.6, txt: "2 COBREM OS *PÉS*" },
  { t: A.voavam - 0.7, txt: "E COM 2 *VOAVAM*" },
  { t: T.D1, txt: "“SANTO, SANTO, *SANTO*”" },
  { t: A.toda - 0.1, txt: "A TERRA *CHEIA DA SUA GLÓRIA*" },
  { t: T.I1d, txt: "AS PORTAS *TREMERAM*" },
  { t: A.encheu - 0.6, txt: "A CASA SE ENCHEU DE *FUMAÇA*" },
  { t: T.I1e, txt: "SERAFIM: PALAVRA LIGADA A *FOGO*" },
  { t: A.deles - 0.1, txt: "UMA *BRASA VIVA* NA BOCA" },
  { t: A.culpa - 0.4, txt: "A TUA CULPA FOI *TIRADA*" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "2: OS *QUERUBINS*" },
  { t: T.I2b, txt: "ADÃO E EVA SAEM DO *ÉDEN*" },
  { t: B.colocou - 0.1, txt: "QUERUBINS *NA ENTRADA*" },
  { t: B.espada - 0.3, txt: "E UMA *ESPADA DE FOGO*" },
  { t: T.I2c, txt: "SÉCULOS DEPOIS: *EZEQUIEL*" },
  { t: B.saindo - 0.2, txt: "UMA *TEMPESTADE DE FOGO*" },
  { t: T.I2d, txt: "*4 ROSTOS*" },
  { t: B.homem - 0.1, txt: "HOMEM, *LEÃO*, *BOI*, *ÁGUIA*" },
  { t: B.quatroA - 0.1, txt: "*4 ASAS*" },
  { t: B.pes - 0.1, txt: "PÉS DE *BRONZE POLIDO*" },
  { t: T.I2e, txt: "O BARULHO DAS ASAS…" },
  { t: B.muitas - 0.8, txt: "…COMO *MUITAS ÁGUAS*" },
  { t: T.M1, txt: "VOCÊ *SABIA* DISSO?" },
  { t: B.escreve - 0.1, txt: "ESCREVE: *EU NÃO SABIA*" },
  // item 3
  { t: T.I3a, txt: "3: AS *RODAS*" },
  { t: T.I3b, txt: "UMA RODA DO LADO DO *QUERUBIM*" },
  { t: C.roda2 - 0.2, txt: "UMA RODA *DENTRO DE OUTRA*" },
  { t: T.I3c, txt: "AROS *ALTOS E ASSUSTADORES*" },
  { t: C.cheios - 0.1, txt: "*CHEIOS DE OLHOS*" },
  { t: T.I3d, txt: "ANDAVAM *SEM VIRAR*" },
  { t: C.subiam - 0.1, txt: "SUBIAM *JUNTO*" },
  { t: C.espirito - 0.3, txt: "O *ESPÍRITO* ESTAVA NAS RODAS" },
  { t: T.I3e, txt: "EZEQUIEL *CAIU* COM O ROSTO EM TERRA" },
  // item 4
  { t: T.I4a, txt: "4: O HOMEM DE *LINHO*" },
  { t: T.I4b, txt: "DANIEL: *3 SEMANAS* ORANDO" },
  { t: C.estava - 0.1, txt: "NA BEIRA DO *RIO TIGRE*" },
  { t: T.I4c, txt: "VESTIDO DE LINHO, *CINTO DE OURO*" },
  { t: C.corpo - 0.1, txt: "CORPO COMO *PEDRA PRECIOSA*" },
  { t: C.rostoL - 0.1, txt: "ROSTO COMO *RELÂMPAGO*" },
  { t: C.olhosL - 0.1, txt: "OLHOS COMO *TOCHAS DE FOGO*" },
  { t: C.voz - 0.1, txt: "VOZ DE *MULTIDÃO*" },
  { t: T.I4d, txt: "OS OUTROS *NÃO VIRAM NADA*" },
  { t: C.fugiram - 0.2, txt: "MAS *FUGIRAM* TREMENDO" },
  { t: T.I4e, txt: "DANIEL CAIU *SEM FORÇAS*" },
  { t: C.entao - 0.1, txt: "UMA *MÃO* TOCOU NELE" },
  { t: T.D2, txt: "“*NÃO TEMAS*, DANIEL”" },
  { t: C.desde - 0.1, txt: "OUVIDO *DESDE O 1º DIA*" },
  { t: T.I4f, txt: "POR QUE *DEMOROU*?" },
  { t: C.principe - 0.1, txt: "O PRÍNCIPE DA PÉRSIA *RESISTIU*" },
  { t: C.vinte - 0.1, txt: "*21 DIAS*" },
  { t: C.miguel - 0.2, txt: "ATÉ *MIGUEL* VIR AJUDAR" },
  { t: T.I4g, txt: "A RESPOSTA SAIU NO *DIA 1*" },
  { t: C.chegou - 0.1, txt: "E CHEGOU NO *DIA 21*" },
  // item 5
  { t: T.I5a, txt: "5: O *MAIS PERIGOSO*" },
  { t: T.I5b, txt: "SEM ASAS DE FOGO, SEM 4 ROSTOS" },
  { t: D.bonito - 0.3, txt: "ELE É *BONITO*" },
  { t: T.I5c, txt: "PAULO AVISA: *2 CORÍNTIOS 11*" },
  { t: D.proprio - 0.1, txt: "SATANÁS *SE DISFARÇA*…" },
  { t: D.disfarca + 0.4, txt: "…DE *ANJO DE LUZ*" },
  { t: T.I5d, txt: "GÁLATAS: MESMO QUE UM *ANJO*…" },
  { t: D.outro - 0.3, txt: "…ANUNCIE *OUTRO EVANGELHO*" },
  { t: D.naoA - 0.1, txt: "*NÃO ACEITE*" },
  { t: T.I5e, txt: "NÃO É O *BRILHO*" },
  { t: D.concorda - 0.3, txt: "É SE CONCORDA COM A *PALAVRA*" },
  // final
  { t: T.F1, txt: "E OS *PASTORES* DO COMEÇO?" },
  { t: T.D3, txt: "“*NÃO TEMAIS*”" },
  { t: D.boa - 0.1, txt: "BOA NOTÍCIA DE *GRANDE ALEGRIA*" },
  { t: D.hoje - 0.1, txt: "HOJE NASCEU O *SALVADOR*" },
  { t: T.F2, txt: "QUAL DOS 5 VOCÊ *NÃO SABIA*?" },
  { t: D.comenta - 0.1, txt: "*COMENTA* O NÚMERO" },
  { t: D.manda - 0.1, txt: "*MANDA* PRA QUEM ACHA QUE ANJO É ASSIM" },
  { t: T.F3, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO9[APOIO9.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "SERAFINS", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "QUERUBINS", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "RODAS CHEIAS DE OLHOS", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "O HOMEM DE LINHO", de: T.I4a, ate: T.I5a - 0.15 },
  { n: "5", txt: "O DISFARÇADO", de: T.I5a, ate: T.F1 - 0.15 },
];
const ACENDE = [A.seis, B.aguia, C.olhos, C.relampago, D.disfarca];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO9} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={5} feitos={feitos} rotulo="5 seres que a Bíblia descreve" acendeEm={q(ult)} />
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

export const Ep9: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO9;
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
      {!semAudio && <Audio src={staticFile("episodios/09-nao-tenha-medo/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS9 = PLANOS.map((p) => p.de);
