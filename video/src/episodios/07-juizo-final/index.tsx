// Ep. 7 — "Como vai ser o Juízo Final (segundo a Bíblia)" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1), planos2 (itens 2–3 + "manda pra essa pessoa"), planos3 (item 4 + "sou ovelha"), planos4 (item 5, revelação, final).
// Decupagem e regras: claude/prompt-07-juizo-final.md e claude/dinamica.md. Sem "próximo episódio" no fim.
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { M1_, PLANOS1 } from "./planos1";
import { M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO7 = DURACAO;
export const QUADROS_EP7 = Math.ceil(DURACAO7 * FPS);
const VIRADA = 0.5;
export const PLANOS7: Plano[] = [...PLANOS1, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS7;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO7 = montaApoio([
  // gancho
  { t: -0.4, txt: "TUDO QUE VOCÊ FALOU *EM SEGREDO*" },
  { t: A.anunciado, txt: "VAI SER *ANUNCIADO*" },
  { t: A.telhados, txt: "DE CIMA DOS *TELHADOS*" },
  { t: A.nao, txt: "NÃO SOU EU QUE TÔ DIZENDO" },
  { t: A.foi, txt: "FOI *JESUS*" },
  { t: A.gente, txt: "GENTE QUE FEZ *MILAGRE*…" },
  { t: A.nunca, txt: "“EU *NUNCA* TE CONHECI”" },
  { t: A.gente2, txt: "GENTE QUE *NÃO FEZ NADA*…" },
  { t: A.vem, txt: "“VEM, *BENDITO*”" },
  { t: A.mas, txt: "MAS TEM UM *GRUPO*…" },
  { t: A.nem, txt: "…QUE *NEM ENTRA* NO JULGAMENTO" },
  { t: A.fica, txt: "FICA ATÉ O *FINAL*" },
  { t: A.saber, txt: "VOCÊ TÁ *NELE*?" },
  { t: A.nome, txt: "O NOME DESSE DIA:" },
  { t: A.juizo, txt: "*JUÍZO FINAL*" },
  { t: A.ninguem, txt: "*NINGUÉM* SABE A DATA" },
  { t: A.masB, txt: "MAS A BÍBLIA *MOSTRA COMO É*" },
  { t: A.cinco, txt: "EM *5 CENAS*" },
  { t: T.H5 + 8.55, txt: "A 4ª *PEGA GENTE DE SURPRESA*", ate: T.I1a - 0.2 },
  // item 1
  { t: A.um, txt: "1. NINGUÉM VAI *FALTAR*" },
  { t: A.homem, txt: "O HOMEM MORRE *UMA VEZ SÓ*" },
  { t: A.depois, txt: "DEPOIS, *O JUÍZO*" },
  { t: A.joao, txt: "JOÃO VIU…" },
  { t: A.grande, txt: "UM GRANDE *TRONO BRANCO*" },
  { t: A.santo, txt: "TÃO *SANTO*…" },
  { t: A.terra, txt: "…QUE A TERRA E O CÉU *FUGIRAM*" },
  { t: A.diante, txt: "DIANTE DO TRONO: *TODOS*" },
  { t: A.grandes, txt: "GRANDES E *PEQUENOS*" },
  { t: A.mar, txt: "ATÉ O *MAR* ENTREGOU OS MORTOS" },
  { t: A.rei, txt: "*REI E MENDIGO*, NA MESMA FILA" },
  { t: A.chega, txt: "SEM *DINHEIRO*, CARGO OU SEGUIDOR" },
  { t: A.so, txt: "SÓ COM A *PRÓPRIA VIDA*", ate: T.I2a - 0.2 },
  // item 2
  { t: B.dois, txt: "O JUIZ TEM *CICATRIZ* NAS MÃOS" },
  { t: B.quem, txt: "QUEM VAI *JULGAR* O MUNDO?" },
  { t: B.pai, txt: "“O PAI *NÃO JULGA* NINGUÉM”" },
  { t: B.entregou, txt: "“ENTREGOU TUDO *AO FILHO*”" },
  { t: B.pensa, txt: "*PENSA* NISSO" },
  { t: B.julgado, txt: "JULGADO *INJUSTAMENTE*" },
  { t: B.cuspido, txt: "*CUSPIDO* E PREGADO NUMA CRUZ" },
  { t: B.e, txt: "É ELE QUE VAI *SENTAR NO TRONO*" },
  { t: B.ninguem, txt: "O JUIZ SABE O QUE É *SOFRER*" },
  { t: B.ele, txt: "*ELE SABE.*", ate: T.S1 - 0.2 },
  // compartilhar
  { t: B.s1, txt: "CONHECE ALGUÉM ASSIM?" },
  { t: B.alguem, txt: "QUE ACHA QUE *NINGUÉM ENTENDE*…" },
  { t: B.manda, txt: "*MANDA* ESSE VÍDEO PRA ELE", ate: T.I3a - 0.2 },
  // item 3
  { t: B.tres, txt: "3. OS LIVROS VÃO SER *ABERTOS*" },
  { t: B.joao, txt: "OS LIVROS *FORAM ABERTOS*" },
  { t: B.julgados, txt: "JULGADOS PELO *QUE FIZERAM*" },
  { t: B.nao, txt: "NÃO SÓ O QUE *TODO MUNDO VIU*" },
  { t: B.deus, txt: "ATÉ O QUE ESTAVA *ESCONDIDO*" },
  { t: B.jesus3, txt: "TODA *PALAVRA À TOA*" },
  { t: B.aquela, txt: "AQUELA *MENSAGEM* QUE VOCÊ APAGOU" },
  { t: B.pensamento, txt: "AQUELE *PENSAMENTO*…" },
  { t: B.ta, txt: "TÁ *TUDO ALI*" },
  { t: B.se, txt: "NINGUÉM *ESCAPAVA*" },
  { t: B.mas, txt: "MAS *GUARDA ISSO*:" },
  { t: B.outro, txt: "JOÃO VIU *OUTRO LIVRO*", ate: T.I4a - 0.2 },
  // item 4
  { t: C.quatro, txt: "4. A *SEPARAÇÃO*" },
  { t: C.jesus, txt: "COMO UM *PASTOR* SEPARA…" },
  { t: C.ovelhas2, txt: "*OVELHAS* À DIREITA" },
  { t: C.bodes2, txt: "*BODES* À ESQUERDA" },
  { t: C.venham, txt: "“VENHAM, *BENDITOS*”" },
  { t: C.fome, txt: "“TIVE FOME E *ME DERAM DE COMER*”" },
  { t: C.preso, txt: "“PRESO, E *FORAM ME VISITAR*”" },
  { t: C.confusas, txt: "AS OVELHAS FICAM *CONFUSAS*" },
  { t: C.senhor, txt: "“*QUANDO*, SENHOR?”" },
  { t: C.toda, txt: "“AOS MEUS *IRMÃOS PEQUENOS*…”" },
  { t: C.mim, txt: "“…*FOI A MIM* QUE FIZERAM”" },
  { t: C.bodesD, txt: "OS BODES PERGUNTAM *O MESMO*" },
  { t: C.eles, txt: "*IGNORARAM JESUS* A VIDA INTEIRA" },
  { t: C.perceberam, txt: "E *NEM PERCEBERAM*" },
  { t: C.chega, txt: "E AQUELE *GRUPO DO COMEÇO*…" },
  { t: C.profetizou, txt: "PROFETIZOU · EXPULSOU · *MILAGRE*" },
  { t: C.nunca, txt: "“*NUNCA* CONHECI VOCÊS”" },
  { t: C.afastem, txt: "“*AFASTEM-SE* DE MIM”" },
  { t: C.naoB, txt: "NÃO BASTA *USAR O NOME*" },
  { t: C.ele, txt: "ELE PRECISA *TE CONHECER*", ate: T.M1 - 0.2 },
  // comentário
  { t: C.cta, txt: "QUER ESTAR DO *LADO DIREITO*?" },
  { t: C.escreve, txt: "ESCREVE: *SOU OVELHA*", ate: T.I5a - 0.2 },
  // item 5
  { t: D.cinco, txt: "5. O *FIM DO MAL*" },
  { t: D.diabo, txt: "O DIABO TÁ *COM PRESSA*…" },
  { t: D.perde, txt: "O TEMPO DELE *ACABA*" },
  { t: D.jogado, txt: "JOGADO NO *LAGO DE FOGO*" },
  { t: D.sempre, txt: "*PRA SEMPRE*" },
  { t: D.depois, txt: "DEPOIS, A PRÓPRIA *MORTE*" },
  { t: D.morte2, txt: "A MORTE VAI *MORRER*" },
  { t: D.deus, txt: "DEUS VAI *ENXUGAR* TODA LÁGRIMA" },
  { t: D.naoV, txt: "SEM MORTE · SEM CHORO · *SEM DOR*", ate: T.R1 - 0.2 },
  // revelação
  { t: D.agora, txt: "E AQUELE *GRUPO DO COMEÇO*?" },
  { t: D.nem, txt: "O QUE *NEM ENTRA* NO JULGAMENTO" },
  { t: D.jesus, txt: "JESUS DISSE:" },
  { t: D.ouve, txt: "“QUEM OUVE *E CRÊ*…”" },
  { t: D.eterna, txt: "“…TEM A *VIDA ETERNA*”" },
  { t: D.naoE, txt: "“*NÃO ENTRA* EM JUÍZO”" },
  { t: D.passou, txt: "“PASSOU DA MORTE *PRA VIDA*”" },
  { t: D.como, txt: "COMO ASSIM?" },
  { t: D.divida, txt: "A SUA *DÍVIDA* TAVA ESCRITA" },
  { t: D.mas, txt: "MAS NA *CRUZ*…" },
  { t: D.pregou, txt: "JESUS *PREGOU A CONTA* COM ELE" },
  { t: D.gritou, txt: "“ESTÁ *CONSUMADO*”" },
  { t: D.ta, txt: "*TÁ PAGO.*" },
  { t: D.nenhuma, txt: "*NENHUMA* CONDENAÇÃO" },
  { t: D.cristo - 0.3, txt: "PRA QUEM TÁ *EM CRISTO*" },
  { t: D.outro, txt: "E O *OUTRO LIVRO*?" },
  { t: D.vidaL - 0.5, txt: "O *LIVRO DA VIDA*" },
  { t: D.merito - 0.6, txt: "NÃO É POR *MÉRITO*" },
  { t: D.entrou2, txt: "É PELA *GRAÇA*" },
  { t: D.porisso2, txt: "NÃO CHEGA COMO *RÉU*" },
  { t: D.chega2, txt: "CHEGA COMO *FILHO*" },
  { t: D.juiz, txt: "O JUIZ *PAGOU* A SUA CONTA", ate: T.F1 - 0.2 },
  // final
  { t: D.ninguem, txt: "NINGUÉM VAI *FALTAR*" },
  { t: D.livrosF, txt: "OS LIVROS *VÃO ABRIR*" },
  { t: D.mas2, txt: "EM CRISTO: *VEREDITO JÁ DADO*" },
  { t: D.manda, txt: "*MANDA* PRA QUEM VOCÊ AMA" },
  { t: D.comenta, txt: "COMENTA *AMÉM*", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
// o último texto fica até o fim (≥ 3 s)
APOIO7[APOIO7.length - 1].ate = DURACAO + 1;

// letreiro de cada item e quando cada bolinha acende
const ITENS = [
  { n: "1", txt: "NINGUÉM VAI FALTAR", de: T.I1a, ate: T.I2a - 0.15 },
  { n: "2", txt: "O JUIZ TEM CICATRIZ NAS MÃOS", de: T.I2a, ate: T.S1 - 0.15 },
  { n: "3", txt: "OS LIVROS VÃO SER ABERTOS", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "A SEPARAÇÃO", de: T.I4a, ate: T.M1 - 0.15 },
  { n: "5", txt: "O FIM DO MAL", de: T.I5a, ate: T.R1 - 0.15 },
];
const ACENDE = [A.vida, B.sabe, B.livro, C.conhecer, D.dor];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.R1 - 0.15 && !(a >= T.M1 - 0.15 && a < T.I5a) && !(a >= T.S1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO7} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={5} feitos={feitos} rotulo="5 cenas do Juízo Final" acendeEm={q(ult)} />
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

export const Ep7: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO7;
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
      {!semAudio && <Audio src={staticFile("episodios/07-juizo-final/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS7 = PLANOS.map((p) => p.de);
