// Ep. 6 — "O dia em que Miguel expulsou o diabo do céu (e quem mais venceu ele)" (horizontal 1920x1080, 30 fps).
// Planos em planos1.tsx (abertura, item 1, comentário), planos2.tsx (itens 2–3) e planos3.tsx (revelação, final).
// Decupagem e regras: claude/prompt-06-miguel-vs-diabo.md e claude/dinamica.md.
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { M1_, PLANOS1 } from "./planos1";
import { M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { DURACAO, T } from "./tempos";

export const DURACAO6 = DURACAO;
export const QUADROS_EP6 = Math.ceil(DURACAO6 * FPS);
const VIRADA = 0.5;
export const PLANOS6: Plano[] = [...PLANOS1, ...PLANOS2, ...PLANOS3];
const PLANOS = PLANOS6;
const A = M1_, B = M2_, C = M3_;

export const APOIO6 = montaApoio([
  // gancho
  { t: A.diabo, txt: "O DIABO JÁ FOI *EXPULSO DO CÉU*" },
  { t: A.e, txt: "DEUS *NEM LEVANTOU* DO TRONO" },
  { t: A.mandou, txt: "MANDOU *UM ANJO*" },
  { t: A.nome, txt: "O NOME DELE: *MIGUEL*" },
  { t: A.biblia, txt: "MIGUEL X DIABO: *3 VEZES*" },
  { t: A.quem, txt: "QUEM MAIS *DERROTOU* O DIABO?" },
  { t: A.seu, txt: "O *SEU NOME* PODE ESTAR NA LISTA" },
  { t: A.muita, txt: "DEUS X DIABO: *RIVAIS*?" },
  { t: A.esquece, txt: "*ESQUECE.*" },
  { t: A.deus2, txt: "DEUS *NÃO TEM RIVAL*" },
  { t: A.pro, txt: "PRO DIABO, BASTA *UM ANJO*", ate: T.I1a - 0.2 },
  // item 1
  { t: A.oracao, txt: "A ORAÇÃO DE *21 DIAS*" },
  { t: A.daniel, txt: "DANIEL *OROU*" },
  { t: A.tres2, txt: "3 SEMANAS DE *LUTO*" },
  { t: A.nada, txt: "E *NADA* DE RESPOSTA" },
  { t: A.tigre, txt: "NA BEIRA DO *RIO TIGRE*" },
  { t: A.aparece, txt: "UM HOMEM *VESTIDO DE LINHO*" },
  { t: A.rosto, txt: "ROSTO DE *RELÂMPAGO*" },
  { t: A.olhos, txt: "OLHOS DE *FOGO*" },
  { t: A.danielC, txt: "DANIEL CAI *SEM FORÇA*" },
  { t: A.naoT, txt: "“NÃO TENHA *MEDO*”" },
  { t: A.desde, txt: "“DESDE O *PRIMEIRO DIA*…”" },
  { t: A.palavras, txt: "“…SUAS PALAVRAS FORAM *OUVIDAS*”" },
  { t: A.eVim, txt: "“E EU VIM *POR CAUSA DELAS*”" },
  { t: A.desde2, txt: "DESDE O 1º DIA?" },
  { t: A.entao, txt: "ENTÃO POR QUE *21 DIAS*?" },
  { t: A.principe, txt: "“O PRÍNCIPE DA *PÉRSIA*…”" },
  { t: A.resistiu, txt: "“…ME *RESISTIU* 21 DIAS”" },
  { t: A.masA, txt: "“MAS *MIGUEL* VEIO ME AJUDAR”" },
  { t: A.enquanto, txt: "DEUS PARECIA *CALADO*…" },
  { t: A.tinha, txt: "…MAS TINHA UMA *GUERRA*" },
  { t: A.eMig, txt: "E MIGUEL *ENTROU NELA*" },
  { t: A.oracaoF, txt: "A ORAÇÃO NÃO FOI *IGNORADA*" },
  { t: A.respondida, txt: "FOI *RESPONDIDA* NO 1º DIA" },
  { t: A.so, txt: "SÓ ESTAVA *A CAMINHO*", ate: T.M1 - 0.2 },
  // comentário
  { t: A.cta, txt: "ESPERANDO A *RESPOSTA* DE UMA ORAÇÃO?" },
  { t: A.escreve, txt: "ESCREVE: *TÁ A CAMINHO*", ate: T.I2a - 0.2 },
  // item 2
  { t: B.briga, txt: "A BRIGA PELO *CORPO DE MOISÉS*" },
  { t: B.morreu, txt: "MOISÉS *MORREU*" },
  { t: B.proprio, txt: "O PRÓPRIO *DEUS* ENTERROU" },
  { t: B.ninguem, txt: "*NINGUÉM* SABE ONDE" },
  { t: B.diabo, txt: "MAS O DIABO *FOI ATRÁS*" },
  { t: B.judas, txt: "A CARTA DE *JUDAS*" },
  { t: B.arcanjo, txt: "MIGUEL *DISPUTOU* COM O DIABO" },
  { t: B.pra, txt: "PRA QUÊ? *A BÍBLIA NÃO DIZ*" },
  { t: B.acredita, txt: "HIPÓTESE: UM *ALTAR* PRA MOISÉS" },
  { t: B.adorar, txt: "NO *LUGAR DE DEUS*" },
  { t: B.agora, txt: "REPARA NO QUE *MIGUEL FEZ*" },
  { t: B.xingou, txt: "NÃO *XINGOU*" },
  { t: B.discutiu, txt: "NÃO XINGOU · NÃO *DISCUTIU*" },
  { t: B.usou, txt: "NÃO USOU A *PRÓPRIA FORÇA*" },
  { t: B.so, txt: "SÓ DISSE:" },
  { t: B.senhor, txt: "“O SENHOR TE *REPREENDA!*”" },
  { t: B.acabou, txt: "E *ACABOU* ALI" },
  { t: B.nem, txt: "NEM O ARCANJO VAI *NO PRÓPRIO NOME*" },
  { t: B.usa, txt: "ELE USA O *NOME DE DEUS*" },
  { t: B.esse, txt: "E ESSE NOME *VOCÊ PODE USAR*", ate: T.I3a - 0.2 },
  // item 3
  { t: B.expulso, txt: "O DIABO *EXPULSO DO CÉU*" },
  { t: B.joao, txt: "JOÃO, PRESO EM *PATMOS*" },
  { t: B.grande, txt: "UM *DRAGÃO VERMELHO*" },
  { t: B.sete, txt: "*7 CABEÇAS*" },
  { t: B.dez, txt: "7 CABEÇAS · *10 CHIFRES*" },
  { t: B.cauda, txt: "ARRASTOU *1/3 DAS ESTRELAS*" },
  { t: B.houve, txt: "*GUERRA* NO CÉU" },
  { t: B.miguelC, txt: "MIGUEL E OS ANJOS *LUTARAM*" },
  { t: B.eDrag, txt: "O DRAGÃO *REVIDOU*" },
  { t: B.masD, txt: "MAS *NÃO VENCERAM*" },
  { t: B.perderam, txt: "PERDERAM O *LUGAR* NO CÉU" },
  { t: B.dragaoE, txt: "O GRANDE *DRAGÃO*" },
  { t: B.serpente, txt: "A ANTIGA *SERPENTE*" },
  { t: B.diaboE, txt: "O *DIABO*" },
  { t: B.jogado, txt: "*JOGADO* NA TERRA" },
  { t: B.anjos, txt: "E OS ANJOS DELE *JUNTO*" },
  { t: B.jesus, txt: "JESUS *FALOU* DISSO" },
  { t: B.satanas, txt: "“VI SATANÁS *CAINDO* DO CÉU”" },
  { t: B.raio, txt: "“…COMO UM *RAIO*”" },
  { t: B.voz, txt: "UMA *VOZ* NO CÉU:" },
  { t: B.expulsoD, txt: "“FOI EXPULSO O *ACUSADOR*”" },
  { t: B.acusa, txt: "“QUE ACUSA *DIA E NOITE*”", ate: T.R1 - 0.2 },
  // a parte que ninguém lê
  { t: C.parte, txt: "A PARTE QUE *QUASE NINGUÉM LÊ*" },
  { t: C.quem, txt: "QUEM MAIS *VENCEU* O DIABO?" },
  { t: C.nao, txt: "E *NÃO FORAM ANJOS*" },
  { t: C.venceram, txt: "PELO *SANGUE DO CORDEIRO*" },
  { t: C.palavra, txt: "E PELA *PALAVRA DO TESTEMUNHO*" },
  { t: C.gente, txt: "*GENTE COMUM*" },
  { t: C.creu, txt: "QUE *CREU* EM JESUS…" },
  { t: C.contou, txt: "…E *CONTOU* O QUE DEUS FEZ" },
  { t: C.se, txt: "SE VOCÊ TÁ *EM CRISTO*…" },
  { t: C.seu, txt: "…O *SEU NOME* TÁ NA LISTA" },
  { t: C.diabo, txt: "O DIABO DESCEU *CHEIO DE RAIVA*" },
  { t: C.sabe, txt: "SABE POR QUÊ?" },
  { t: C.porque, txt: "ELE TEM *POUCO TEMPO*" },
  { t: C.r6, txt: "NÃO É ELE QUE TÁ *GANHANDO*" },
  { t: C.e, txt: "É ELE QUE TÁ *COM PRESSA*", ate: T.F1 - 0.2 },
  // final
  { t: C.perdeu, txt: "PERDEU PRA *UM ANJO*" },
  { t: C.perdeu2, txt: "PERDEU *O CÉU*" },
  { t: C.perdeu3, txt: "PERDEU PRO *CORDEIRO*" },
  { t: C.voce, txt: "VOCÊ TÁ DO LADO QUE *JÁ VENCEU*" },
  { t: C.f2, txt: "MANDA PRA QUEM TÁ *NUMA BATALHA*" },
  { t: C.comenta, txt: "COMENTA: *QUAL DAS 3* VOCÊ NÃO SABIA?" },
  { t: C.f3, txt: "SEGUE O *BÍBLIA CONTADA*" },
  { t: C.proximo, txt: "PRÓXIMO: *O JUÍZO FINAL*" },
], PLANOS.filter((p) => p.virada).map((p) => p.de));

// letreiro de cada item e quando cada bolinha acende
const ITENS = [
  { n: "1", txt: "A ORAÇÃO QUE DEMOROU 21 DIAS", de: T.I1a, ate: T.M1 - 0.15 },
  { n: "2", txt: "A BRIGA PELO CORPO DE MOISÉS", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", txt: "O DIABO EXPULSO DO CÉU", de: T.I3a, ate: T.R1 - 0.15 },
];
const ACENDE = [A.respondida, B.acabou, B.terra];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.R1 - 0.15 && !(a >= T.M1 - 0.15 && a < T.I2a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO6} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={3} feitos={feitos} rotulo="3 batalhas de Miguel" acendeEm={q(ult)} />
        </g>
      )}
    </H>
  );
};

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 960, 540] as Cam3);
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...camCss(cam, p.tremor ? p.tremor(a) : [0, 0]) }}>{p.cena(a)}</div>
      {p.hud && <AbsoluteFill>{p.hud(a)}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

export const Ep6: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO6;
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
      {!semAudio && <Audio src={staticFile("episodios/06-miguel-vs-diabo/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS6 = PLANOS.map((p) => p.de);
