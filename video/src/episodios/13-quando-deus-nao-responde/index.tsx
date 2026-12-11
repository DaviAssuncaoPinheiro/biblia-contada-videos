// Ep. 13 — "4 vezes que Deus NÃO respondeu (a 4ª foi com o próprio Jesus)" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1 Lázaro), pausa "EU QUERO" (src/estilo/pausaEuQuero.tsx),
// planos2 (item 2 Ana + "escreve: eu ainda espero"), planos3 (item 3 Habacuque, item 4 a cruz), planos4 (final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { cenaMilagre, M1_, PLANOS1 } from "./planos1";
import { cenaAna, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO13 = DURACAO;
export const QUADROS_EP13 = Math.ceil(DURACAO13 * FPS);
const VIRADA = 0.5;

const PZ = pausaEuQuero(T.P1, {
  congelado: () => cenaMilagre(T.P1 - 0.12),
  volta: (a) => cenaAna(a, { conta0: a + 99 }),
});
export const PLANOS13: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS13;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO13 = montaApoio([
  // gancho
  { t: T.H1, txt: "“O SEU AMIGO TÁ *MORRENDO*”" },
  { t: A.ficou - 0.1, txt: "E JESUS *FICOU PARADO*" },
  { t: A.mais - 0.1, txt: "MAIS *DOIS DIAS*" },
  { t: A.de - 0.1, txt: "*DE PROPÓSITO*" },
  { t: A.escrito - 0.2, txt: "TÁ ESCRITO: *JOÃO 11:6*" },
  { t: T.H2, txt: "NÃO RESPONDE PORQUE *NÃO OUVIU*…" },
  { t: A.resposta - 0.5, txt: "…OU PORQUE A RESPOSTA É *NÃO*?" },
  { t: A.esquece - 0.05, txt: "*ESQUECE.*" },
  { t: T.H3, txt: "*4 SILÊNCIOS* DE DEUS NA BÍBLIA" },
  { t: A.nenhum - 0.1, txt: "EM NENHUM ELE TAVA *AUSENTE*" },
  { t: T.H4, txt: "E O 4º FOI COM O *PRÓPRIO JESUS*" },
  // item 1
  { t: T.I1a, txt: "O SILÊNCIO QUE PARECE *ATRASO*" },
  { t: T.I1b, txt: "“AQUELE QUE TU AMAS ESTÁ *DOENTE*”" },
  { t: T.I1c, txt: "JESUS *AMAVA* OS TRÊS…" },
  { t: A.soube - 0.1, txt: "…E FICOU *MAIS DOIS DIAS*" },
  { t: T.I1d, txt: "LÁZARO NO TÚMULO HÁ *4 DIAS*" },
  { t: T.MA1, txt: "“SE O SENHOR *ESTIVESSE AQUI*…”" },
  { t: A.irmao - 0.3, txt: "“…MEU IRMÃO *NÃO TERIA MORRIDO*”" },
  { t: T.I1e, txt: "JÁ DISSE ISSO *PRA DEUS*?" },
  { t: T.I1f, txt: "ELE *NÃO DEU SERMÃO*" },
  { t: A.ai - 0.1, txt: "*JESUS CHOROU* (JO 11:35)" },
  { t: T.I1g, txt: "SABIA O QUE IA FAZER…" },
  { t: A.chorouG - 0.2, txt: "…E *CHOROU* MESMO ASSIM" },
  { t: T.I1h, txt: "“*TIREM A PEDRA*”" },
  { t: T.J1, txt: "“LÁZARO, *VEM PRA FORA*!”" },
  { t: T.I1i, txt: "E O MORTO *SAIU*" },
  { t: A.hora - 0.1, txt: "NA HORA: CURAR *UM DOENTE*" },
  { t: A.atrasado - 0.1, txt: "ATRASADO: *RESSUSCITAR UM MORTO*" },
  { t: T.I1j, txt: "A DEMORA *NÃO ERA DESCASO*" },
  { t: A.espaco - 0.2, txt: "ERA ESPAÇO PRA UM *MILAGRE MAIOR*" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "O SILÊNCIO DE *ANOS*" },
  { t: T.I2b, txt: "ANA QUERIA *UM FILHO*" },
  { t: B.ano - 0.1, txt: "ANO APÓS ANO… *NADA*" },
  { t: T.I2c, txt: "A OUTRA MULHER *HUMILHAVA* ANA" },
  { t: B.chorar - 0.3, txt: "ATÉ ELA *CHORAR E NÃO COMER*" },
  { t: T.I2d, txt: "ANA OROU *SEM VOZ*" },
  { t: T.I2e, txt: "ACHARAM QUE ELA TAVA *BÊBADA*" },
  { t: T.AN1, txt: "“EU TAVA *DERRAMANDO A MINHA ALMA*”" },
  { t: T.I2f, txt: "O ROSTO *NÃO TAVA MAIS TRISTE*" },
  { t: B.antes - 0.1, txt: "*ANTES* DE QUALQUER RESPOSTA" },
  { t: T.I2g, txt: "A RESPOSTA VEIO: *SAMUEL*" },
  { t: B.porque - 0.1, txt: "“DO SENHOR *EU O PEDI*” (1SM 1:20)" },
  { t: T.I2h, txt: "ANA PEDIU *UM FILHO*" },
  { t: B.deus - 0.1, txt: "DEUS PREPARAVA *UM PROFETA*" },
  { t: B.ungir - 0.3, txt: "O QUE IA UNGIR O *REI DAVI*" },
  { t: T.I2i, txt: "O SILÊNCIO PODE SER DEUS…" },
  { t: B.preparando - 0.1, txt: "…PREPARANDO *ALGO MAIOR*" },
  { t: T.M1, txt: "ORA POR ALGO *HÁ ANOS*?" },
  { t: B.escreve - 0.1, txt: "ESCREVE: *EU AINDA ESPERO*" },
  { t: B.fica - 0.1, txt: "FICA: A *4ª* É A MAIS FORTE" },
  // item 3
  { t: T.I3a, txt: "O SILÊNCIO QUE DÁ VONTADE DE *GRITAR*" },
  { t: T.I3b, txt: "UM LIVRO QUE COMEÇA COM *RECLAMAÇÃO*" },
  { t: T.HB1, txt: "“*ATÉ QUANDO*, SENHOR…”" },
  { t: C.tu - 0.2, txt: "“…E TU *NÃO VAIS OUVIR*?”" },
  { t: T.I3c, txt: "DEUS *NÃO APAGOU* A PERGUNTA" },
  { t: C.pra - 0.1, txt: "VOCÊ *PODE PERGUNTAR*" },
  { t: T.I3d, txt: "SUBIU NA *TORRE* PRA ESPERAR" },
  { t: T.D1, txt: "“SE DEMORAR, *ESPERA*”" },
  { t: C.porque - 0.1, txt: "“CERTAMENTE *VAI CHEGAR*”" },
  { t: C.naoD - 0.1, txt: "“*NÃO VAI ATRASAR*” (HC 2:3)" },
  { t: T.I3e, txt: "PRA VOCÊ, PARECE *DEMORA*" },
  { t: C.praDeus - 0.1, txt: "PRA DEUS, TÁ *NO HORÁRIO*" },
  { t: T.I3f, txt: "COMEÇOU COM *ATÉ QUANDO*…" },
  { t: C.ainda - 0.2, txt: "“AINDA QUE A FIGUEIRA *NÃO FLORESÇA*”" },
  { t: C.eu - 0.1, txt: "“…EU VOU *ME ALEGRAR* NO SENHOR”" },
  { t: T.I3g, txt: "NADA TINHA *MUDADO* AINDA" },
  { t: C.quem - 0.1, txt: "QUEM MUDOU *FOI ELE*" },
  // item 4
  { t: T.I4a, txt: "O QUARTO. *O MAIS PESADO*" },
  { t: T.I4b, txt: "SEXTA-FEIRA, *MEIO-DIA*" },
  { t: C.ceu - 0.1, txt: "O CÉU *ESCURECEU*. TRÊS HORAS" },
  { t: T.I4c, txt: "E JESUS, NA CRUZ, *GRITOU*:" },
  { t: T.J2, txt: "“DEUS MEU, DEUS MEU…”" },
  { t: C.por - 0.1, txt: "“POR QUE *ME DESAMPARASTE*?”" },
  { t: T.I4d, txt: "O FILHO DE DEUS *PEDIU RESPOSTA*" },
  { t: C.ceuD - 0.2, txt: "E O CÉU *FICOU CALADO*" },
  { t: T.I4e, txt: "JÁ SE SENTIU *ABANDONADO* POR DEUS?" },
  { t: C.jesusE - 0.1, txt: "*JESUS SENTIU PRIMEIRO*" },
  { t: T.I4f, txt: "É O COMEÇO DO *SALMO 22*" },
  { t: C.mesmo - 0.3, txt: "E O MESMO SALMO *DIZ*:" },
  { t: T.I4g, txt: "“ELE *NÃO ESCONDEU* O ROSTO”" },
  { t: C.quandoG - 0.1, txt: "QUANDO GRITOU, *DEUS OUVIU*" },
  { t: T.I4h, txt: "SEXTA, *ELE MORREU*" },
  { t: C.sabado - 0.1, txt: "SÁBADO, *SILÊNCIO*" },
  { t: C.domingo - 0.3, txt: "E NO *DOMINGO*…" },
  { t: T.I4i, txt: "A PEDRA *ROLOU*" },
  { t: C.naoEsta - 0.2, txt: "“ELE *NÃO ESTÁ AQUI*”" },
  { t: C.ressuscitou - 0.1, txt: "*RESSUSCITOU!*" },
  // final
  { t: T.F1, txt: "LÁZARO. ANA. HABACUQUE." },
  { t: D.deus - 0.1, txt: "DEUS TAVA *CALADO*…" },
  { t: D.mas - 0.1, txt: "…MAS *NUNCA AUSENTE*" },
  { t: T.F2, txt: "TALVEZ VOCÊ ESTEJA *NO SÁBADO*" },
  { t: D.silencio - 0.2, txt: "O SILÊNCIO *NÃO É AUSÊNCIA*" },
  { t: D.domingo - 0.3, txt: "É *DOMINGO CHEGANDO*" },
  { t: T.F3, txt: "*MANDA* PRA QUEM ORA HÁ ANOS" },
  { t: D.sabe - 0.1, txt: "VOCÊ *SABE QUEM É*" },
  { t: T.F4, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO13[APOIO13.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "PARECE ATRASO", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "ANOS DE ESPERA", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "ATÉ QUANDO?", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "O PRÓPRIO JESUS", de: T.I4a, ate: T.F1 - 0.15 },
];
const ACENDE = [A.saiu, B.samuel, C.mudou, C.ressuscitou];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO13} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={4} feitos={feitos} rotulo="4 silêncios de Deus" acendeEm={q(ult)} />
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

export const Ep13: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO13;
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
      {!semAudio && <Audio src={staticFile("episodios/13-quando-deus-nao-responde/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS13 = PLANOS.map((p) => p.de);
