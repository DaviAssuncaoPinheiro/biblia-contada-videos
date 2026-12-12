// Ep. 15 — "Chorar é falta de fé? NÃO (Deus guarda cada lágrima sua)" (horizontal 1920x1080, 30 fps). ESTILO MASCOTE (src/estilo/v2).
// Planos: planos1 (gancho, item 1 Davi), pausa "EU QUERO", planos2 (item 2 Agar + comentário), planos3 (item 3 Ezequias), planos4 (item 4 Jesus + final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { Defs2 } from "../../estilo/v2/base";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { F, H, Ov, Plano } from "./comum";
import { cenaSuas, M1_, PLANOS1 } from "./planos1";
import { cenaCasa, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO15 = DURACAO;
export const QUADROS_EP15 = Math.ceil(DURACAO15 * FPS);
const VIRADA = 0.5;

// a pausa salva, com a ovelha e os cenários do estilo mascote (a ovelha v2 é mais baixa: escala maior)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const OvPausa: React.FC<any> = (p) => <Ov {...p} s={(p.s ?? 1) * 1.3} />;
const PZ = pausaEuQuero(T.P1, {
  congelado: () => cenaSuas(T.P1 - 0.12),
  volta: (a) => cenaCasa(a),
  visual: { Ov: OvPausa, fundo: (n) => <F n={n === "ceuAberto" ? "ep14/gloria" : "ep14/biblioteca"} /> },
});
export const PLANOS15: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS15;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO15 = montaApoio([
  // gancho
  { t: A.chorar, txt: "CHORAR É *FALTA DE FÉ*?" },
  { t: A.nao - 0.05, txt: "*NÃO.*" },
  { t: A.deus - 0.1, txt: "DEUS GUARDA *CADA LÁGRIMA* SUA" },
  { t: A.escrito - 0.2, txt: "TÁ ESCRITO: *SALMO 56:8*" },
  { t: T.H2, txt: "“CRENTE FORTE *NÃO CHORA*”" },
  { t: A.biblia - 0.1, txt: "A BÍBLIA MOSTRA *O CONTRÁRIO*" },
  { t: T.H2b, txt: "*MANDA* PRA QUEM CHOROU…" },
  { t: A.escondido - 0.1, txt: "…*ESCONDIDO* ESSA SEMANA" },
  { t: T.H3, txt: "UM HOMEM QUE *IA MORRER*…" },
  { t: A.deus3 - 0.1, txt: "…E DEUS *MUDOU A SENTENÇA*" },
  { t: A.lagrimas3 - 0.4, txt: "POR CAUSA DAS *LÁGRIMAS* DELE" },
  // item 1
  { t: T.I1a, txt: "*DAVI*, O FUTURO REI" },
  { t: T.I1b, txt: "FUGIU PRA *CIDADE DO INIMIGO*" },
  { t: A.pra - 0.1, txt: "E *FINGIU QUE ERA LOUCO*" },
  { t: A.babando - 0.1, txt: "*BABANDO* NA BARBA" },
  { t: T.I1c, txt: "SOZINHO E *HUMILHADO*" },
  { t: A.escreveu - 0.1, txt: "ESCREVEU UM *SALMO*" },
  { t: T.I1d, txt: "“PÕE AS MINHAS *LÁGRIMAS*…”" },
  { t: A.odreD - 0.3, txt: "“…NO TEU *ODRE*”" },
  { t: A.naoD - 0.1, txt: "“NÃO ESTÃO *NO TEU LIVRO*?”" },
  { t: T.I1e, txt: "ODRE: *BOLSA DE COURO*" },
  { t: A.onde - 0.1, txt: "ONDE SE GUARDAVA *O QUE VALIA*" },
  { t: A.ninguem - 0.1, txt: "NINGUÉM GUARDA *LIXO* NUM ODRE" },
  { t: T.I1f, txt: "NENHUMA LÁGRIMA CAIU *À TOA*" },
  { t: A.contou - 0.1, txt: "DEUS *CONTOU*" },
  { t: A.guardou - 0.1, txt: "*GUARDOU*" },
  { t: A.anotou - 0.1, txt: "*ANOTOU*" },
  { t: A.suas - 0.15, txt: "AS SUAS *TAMBÉM*" },
  // pausa
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "*AGAR*, MANDADA EMBORA" },
  { t: B.casa - 0.1, txt: "DE CASA, COM O *FILHO PEQUENO*" },
  { t: B.so - 0.1, txt: "SÓ UM *PÃO* E UM *ODRE DE ÁGUA*" },
  { t: T.I2b, txt: "NO DESERTO, A ÁGUA *ACABOU*" },
  { t: T.I2c, txt: "O MENINO *DEBAIXO DO ARBUSTO*" },
  { t: B.sentou - 0.1, txt: "ELA SENTOU *LONGE*…" },
  { t: B.pra - 0.1, txt: "…PRA NÃO *VER ELE MORRER*" },
  { t: B.chorou - 0.1, txt: "E *CHOROU ALTO*" },
  { t: T.I2d, txt: "O ODRE DELA: *VAZIO*" },
  { t: B.deD - 0.1, txt: "O DE DEUS, *NÃO*" },
  { t: T.I2e, txt: "UM *ANJO* CHAMOU DO CÉU:" },
  { t: T.D1, txt: "“QUE VOCÊ TEM, *AGAR*?”" },
  { t: B.nao1 - 0.1, txt: "“*NÃO TENHA MEDO*”" },
  { t: B.deusD - 0.1, txt: "“DEUS *OUVIU* O MENINO” (GN 21:17)" },
  { t: T.I2f, txt: "DEUS *ABRIU OS OLHOS* DELA" },
  { t: B.tinha - 0.1, txt: "TINHA UM *POÇO* ALI" },
  { t: B.tava - 0.1, txt: "TAVA LÁ *O TEMPO TODO*" },
  { t: T.M1, txt: "JÁ CHOROU *ESCONDIDO*?" },
  { t: B.escreve - 0.1, txt: "ESCREVE AQUI: *EU JÁ*" },
  { t: B.fica - 0.15, txt: "FICA: A PRÓXIMA *MUDOU A MORTE*" },
  // item 3
  { t: T.I3a, txt: "*EZEQUIAS*, REI DE JUDÁ" },
  { t: C.ficou - 0.1, txt: "FICOU *DOENTE*" },
  { t: T.I3b, txt: "O PROFETA *ISAÍAS* ENTROU:" },
  { t: C.poe - 0.1, txt: "“PÕE A SUA *CASA EM ORDEM*”" },
  { t: C.voce - 0.1, txt: "“VOCÊ *VAI MORRER*”" },
  { t: T.I3c, txt: "VIROU O ROSTO *PRA PAREDE*" },
  { t: C.orou - 0.1, txt: "*OROU*" },
  { t: C.chorou - 0.1, txt: "E *CHOROU MUITO*" },
  { t: T.I3d, txt: "ISAÍAS SAIU…" },
  { t: C.antes - 0.1, txt: "ANTES DE *ATRAVESSAR O PÁTIO*…" },
  { t: C.deus - 0.1, txt: "DEUS *MANDOU ELE VOLTAR*:" },
  { t: T.D2, txt: "“OUVI A TUA *ORAÇÃO*”" },
  { t: C.vi - 0.1, txt: "“VI AS TUAS *LÁGRIMAS*”" },
  { t: C.eu - 0.1, txt: "“EU VOU *TE CURAR*”" },
  { t: C.acrescentar - 0.3, txt: "“+*15 ANOS* À TUA VIDA” (2RS 20:5)" },
  { t: T.I3e, txt: "*VI AS TUAS LÁGRIMAS*" },
  { t: C.chegaram - 0.1, txt: "CHEGARAM EM DEUS…" },
  { t: C.antesE - 0.1, txt: "…ANTES DO PROFETA *SAIR DA CASA*" },
  // item 4
  { t: T.I4a, txt: "AINDA ACHA QUE É *FALTA DE FÉ*?" },
  { t: D.olha - 0.1, txt: "*OLHA JESUS*" },
  { t: T.I4b, txt: "*LÁZARO*, O AMIGO, MORREU" },
  { t: D.jesusB - 0.1, txt: "JESUS SABIA: IA *RESSUSCITAR*…" },
  { t: D.poucos - 0.15, txt: "…EM *POUCOS MINUTOS*" },
  { t: T.I4c, txt: "MESMO ASSIM, VIU *MARIA CHORANDO*" },
  { t: D.chorouC - 0.1, txt: "E *CHOROU JUNTO*" },
  { t: T.I4d, txt: "O VERSÍCULO *MAIS CURTO*:" },
  { t: D.jesusD - 0.1, txt: "“*JESUS CHOROU*” (JO 11:35)" },
  { t: T.I4e, txt: "O FILHO DE DEUS CHOROU…" },
  { t: D.sabendo - 0.1, txt: "…SABENDO DO *FINAL FELIZ*" },
  { t: D.sua - 0.1, txt: "SUA LÁGRIMA *NÃO É FALTA DE FÉ*" },
  { t: D.amor - 0.05, txt: "É *AMOR*." },
  { t: D.dor - 0.05, txt: "É *DOR*." },
  { t: D.gente - 0.05, txt: "É *GENTE*." },
  // final
  { t: T.F1, txt: "E O QUE DEUS VAI FAZER…" },
  { t: D.todas - 0.1, txt: "…COM *TODAS* ESSAS LÁGRIMAS?" },
  { t: D.escrito - 0.2, txt: "TÁ ESCRITO: *APOCALIPSE 21:4*" },
  { t: T.D3, txt: "“ELE VAI *ENXUGAR*…”" },
  { t: D.toda - 0.1, txt: "“…*TODA LÁGRIMA*”" },
  { t: D.naoD - 0.1, txt: "“NÃO VAI MAIS EXISTIR…”" },
  { t: D.morte - 0.1, txt: "“*MORTE*, NEM *LUTO*…”" },
  { t: D.choro - 0.15, txt: "“…NEM *CHORO*, NEM *DOR*”" },
  { t: T.F2, txt: "NÃO É *UM ANJO* QUE ENXUGA" },
  { t: D.ele - 0.15, txt: "*É ELE.*" },
  { t: D.uma - 0.1, txt: "*UMA POR UMA*" },
  { t: D.mesmas - 0.15, txt: "AS MESMAS QUE *ELE GUARDOU*" },
  { t: T.F3, txt: "*MANDA* PRA QUEM CHOROU ESCONDIDO" },
  { t: T.F3b, txt: "VOCÊ *SABE QUEM É*" },
  { t: T.F4, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO15[APOIO15.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "DAVI: NO ODRE DE DEUS", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "AGAR: O ODRE VAZIO", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "EZEQUIAS: +15 ANOS", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "JESUS CHOROU", de: T.I4a, ate: T.F1 - 0.15 },
];
// cada lágrima guardada acende uma gota no rastreador
const ACENDE = [A.guardou, B.nao, C.lagrimas, D.chorouD];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)] ?? 0;
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO15} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={4} feitos={feitos} rotulo="lágrimas guardadas" acendeEm={q(ult)} />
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

export const Ep15: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO15;
  const virando = p.virada && i > 0 && a - p.de < VIRADA;
  const prog = virando ? ir(a, p.de, p.de + VIRADA, 0, 1, Easing.inOut(Easing.cubic)) : 1;
  const borda = 1920 * (1 - prog) + 40;
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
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
      {!semAudio && <Audio src={staticFile("episodios/15-deus-guarda-suas-lagrimas/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS15 = PLANOS.map((p) => p.de);
