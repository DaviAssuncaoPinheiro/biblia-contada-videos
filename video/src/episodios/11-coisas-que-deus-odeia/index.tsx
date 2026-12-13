// Ep. 11 — "7 coisas que Deus ODEIA (a 7ª acontece no grupo da sua família)" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1 olhos altivos), pausa "EU QUERO" (igual ao ep. 8, src/estilo/pausaEuQuero.tsx),
// planos2 (itens 2–4 + "comenta o número"), planos3 (itens 5–7), planos4 (final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { cenaHumildes, M1_, PLANOS1 } from "./planos1";
import { cenaLingua, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO11 = DURACAO;
export const QUADROS_EP11 = Math.ceil(DURACAO11 * FPS);
const VIRADA = 0.5;

const PZ = pausaEuQuero(T.P1, { congelado: () => cenaHumildes(T.P1 - 0.12), volta: (a) => cenaLingua(a) });
export const PLANOS11: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS11;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO11 = montaApoio([
  // gancho
  { t: 0, txt: "DEUS *ODEIA* ALGUMA COISA?" },
  { t: A.odeiaO - 0.05, txt: "*ODEIA.*" },
  { t: A.escrito - 0.1, txt: "TÁ ESCRITO: *PROVÉRBIOS 6:16*" },
  { t: T.H2, txt: "DEUS É *SÓ AMOR* E ACEITA TUDO?" },
  { t: A.esquece - 0.05, txt: "*ESQUECE.*" },
  { t: T.H3, txt: "*7 COISAS* QUE DEUS ODEIA" },
  { t: A.pelo - 0.1, txt: "UMA DELAS *VOCÊ FEZ* ESSA SEMANA" },
  { t: T.H4, txt: "A 7ª É *DIFERENTE*" },
  { t: A.texto - 0.1, txt: "O TEXTO *SEPARA ELA* DAS OUTRAS" },
  { t: A.acontece - 0.3, txt: "ELA ACONTECE…" },
  { t: A.grupo - 0.1, txt: "…NO *GRUPO DA SUA FAMÍLIA*" },
  // item 1
  { t: T.I1a, txt: "1: *OLHOS ALTIVOS*" },
  { t: A.olhar - 0.1, txt: "QUEM SE ACHA *ACIMA DOS OUTROS*" },
  { t: T.I1b, txt: "O REI *NABUCODONOSOR*" },
  { t: A.olha - 0.1, txt: "“OLHA A BABILÔNIA QUE *EU* FIZ”" },
  { t: T.I1c, txt: "A PALAVRA *AINDA TAVA NA BOCA*" },
  { t: A.eTirado - 0.1, txt: "*TIRADO* DO MEIO DOS HOMENS" },
  { t: A.passou - 0.1, txt: "COMENDO *CAPIM* COMO BOI" },
  { t: T.I1d, txt: "TIAGO 4:6" },
  { t: A.deus - 0.1, txt: "DEUS *RESISTE* AOS ORGULHOSOS" },
  { t: A.mas - 0.1, txt: "DÁ *GRAÇA* AOS HUMILDES" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "2: *LÍNGUA MENTIROSA*" },
  { t: T.I2b, txt: "NÃO SÓ A *MENTIRA GRANDE*" },
  { t: B.dia - 0.4, txt: "A DO *DIA A DIA*" },
  { t: B.to - 0.1, txt: "“*TÔ CHEGANDO*”" },
  { t: B.ja - 0.1, txt: "“*JÁ PAGUEI*”" },
  { t: B.nao2 - 0.1, txt: "“*NÃO FUI EU*”" },
  { t: T.I2c, txt: "*ANANIAS* GUARDOU PARTE" },
  { t: B.disseC - 0.1, txt: "E DISSE QUE ERA *TUDO*" },
  { t: T.I2d, txt: "NÃO MENTIU *PRA HOMENS*" },
  { t: B.mentiu2 - 0.1, txt: "MENTIU *PRA DEUS*" },
  // item 3
  { t: T.I3a, txt: "3: MÃOS COM *SANGUE INOCENTE*" },
  { t: T.I3b, txt: "CAIM MATOU O *PRÓPRIO IRMÃO*" },
  { t: B.eB - 0.1, txt: "O SANGUE *CLAMA* DESDE A TERRA" },
  { t: T.I3c, txt: "QUEM *ODEIA* O SEU IRMÃO…" },
  { t: B.assassino - 0.2, txt: "…É *ASSASSINO*" },
  // item 4
  { t: T.I4a, txt: "4: CORAÇÃO QUE *PLANEJA O MAL*" },
  { t: T.I4b, txt: "HAMÃ *ODIAVA* MARDOQUEU" },
  { t: B.mandou - 0.1, txt: "MANDOU LEVANTAR UMA *FORCA*" },
  { t: T.I4c, txt: "QUEM FOI PENDURADO NELA?" },
  { t: B.proprio - 0.1, txt: "O *PRÓPRIO HAMÃ*" },
  { t: T.I4d, txt: "QUEM CAVA A COVA PROS OUTROS…" },
  { t: B.cai - 0.1, txt: "…*CAI NELA*" },
  { t: T.M1, txt: "QUAL DESSAS VOCÊ *JÁ VIU*?" },
  { t: B.comenta - 0.1, txt: "*COMENTA O NÚMERO*" },
  { t: B.fica - 0.1, txt: "A *7ª* TÁ CHEGANDO" },
  // item 5
  { t: T.I5a, txt: "5: PÉS QUE *CORREM PRO MAL*" },
  { t: T.I5b, txt: "NÃO É *TROPEÇAR* SEM QUERER" },
  { t: C.eB - 0.1, txt: "É SABER ONDE TÁ O *ERRO*…" },
  { t: C.correndo - 0.1, txt: "…E IR *CORRENDO ATRÁS*" },
  { t: T.I5c, txt: "*JOSÉ* FEZ O CONTRÁRIO" },
  { t: C.mulher - 0.1, txt: "A MULHER DO PATRÃO *AGARROU*" },
  { t: C.ele - 0.1, txt: "LARGOU A ROUPA E *FUGIU*" },
  // item 6
  { t: T.I6a, txt: "6: *TESTEMUNHA FALSA*" },
  { t: T.I6b, txt: "ASSIM *CONDENARAM JESUS*" },
  { t: C.lideres - 0.1, txt: "*TESTEMUNHAS FALSAS* CONTRA ELE" },
  { t: T.I6c, txt: "NÃO ESPALHE *NOTÍCIA FALSA*" },
  { t: T.I6d, txt: "REPASSAR SEM CONFIRMAR…" },
  { t: C.tambem - 0.1, txt: "…*TAMBÉM CONTA*" },
  // item 7
  { t: T.I7a, txt: "*E A SÉTIMA*" },
  { t: C.seisA - 0.1, txt: "SEIS O SENHOR *ODEIA*…" },
  { t: C.setima2 - 0.1, txt: "…A SÉTIMA ELE *ABOMINA*" },
  { t: T.I7b, txt: "SEMEAR *BRIGA ENTRE IRMÃOS*" },
  { t: T.I7c, txt: "QUEM *LEVA E TRAZ*" },
  { t: C.contaC - 0.1, txt: "CONTA PRA UM O QUE O OUTRO FALOU" },
  { t: C.joga - 0.1, txt: "JOGA *UM CONTRA O OUTRO*…" },
  { t: C.depois - 0.1, txt: "…E FICA *SÓ ASSISTINDO*" },
  { t: T.I7d, txt: "O DIFAMADOR *SEPARA* AMIGOS" },
  { t: T.I7e, txt: "*SEM LENHA*, O FOGO APAGA" },
  { t: C.sem2 - 0.1, txt: "*SEM FOFOQUEIRO*, A BRIGA ACABA" },
  { t: T.I7f, txt: "JESUS DISSE O *CONTRÁRIO*:" },
  { t: T.J1, txt: "BEM-AVENTURADOS OS *PACIFICADORES*" },
  { t: C.chamados - 0.1, txt: "SERÃO CHAMADOS *FILHOS DE DEUS*" },
  { t: T.I7g, txt: "SEJA QUEM *APAGA O FOGO*" },
  { t: C.naoG - 0.1, txt: "NÃO QUEM *LEVA A LENHA*" },
  // final
  { t: T.F1, txt: "DEUS ODEIA *ESSAS 7 COISAS*" },
  { t: D.mas - 0.1, txt: "MAS ELE *NÃO ODEIA VOCÊ*" },
  { t: T.F2, txt: "ROMANOS 5:8" },
  { t: D.deusF2 - 0.1, txt: "DEUS *PROVA O SEU AMOR*" },
  { t: D.cristo - 0.1, txt: "CRISTO MORREU *POR NÓS*" },
  { t: D.morreu + 0.9, txt: "QUANDO AINDA ÉRAMOS *PECADORES*" },
  { t: T.F3, txt: "ELE ODEIA O PECADO…" },
  { t: D.destroi - 0.1, txt: "…QUE DESTRÓI *QUEM ELE AMA*" },
  { t: T.F4, txt: "*MANDA* PRA QUEM PRECISA DA 7ª" },
  { t: D.voceF4 - 0.1, txt: "VOCÊ *SABE QUEM É*" },
  { t: T.F5, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO11[APOIO11.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "OLHOS ALTIVOS", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "LÍNGUA MENTIROSA", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", txt: "SANGUE INOCENTE", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "CORAÇÃO QUE TRAMA O MAL", de: T.I4a, ate: T.M1 - 0.15 },
  { n: "5", txt: "PÉS QUE CORREM PRO MAL", de: T.I5a, ate: T.I6a - 0.15 },
  { n: "6", txt: "TESTEMUNHA FALSA", de: T.I6a, ate: T.I7a - 0.15 },
  { n: "7", txt: "SEMEAR BRIGA ENTRE IRMÃOS", de: T.I7a, ate: T.F1 - 0.15 },
];
const ACENDE = [A.graca, B.deus, B.assassino, B.hamaC, C.fugiu, C.falsaC, C.abomina];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I5a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO11} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={7} feitos={feitos} rotulo="7 coisas que Deus odeia" acendeEm={q(ult)} />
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

export const Ep11: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO11;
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
      {!semAudio && <Audio src={staticFile("episodios/11-coisas-que-deus-odeia/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS11 = PLANOS.map((p) => p.de);
