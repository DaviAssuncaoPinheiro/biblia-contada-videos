// Ep. 8 — "4 coisas que Deus NÃO PODE fazer com você" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1), planos2 (pausa "EU QUERO", item 2, "segunda vez"), planos3 (item 3), planos4 (item 4, final).
// Cenários todos inéditos (cenas.tsx); personagens Ovelha/Pessoa com presets novos (elenco.tsx).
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

export const DURACAO8 = DURACAO;
export const QUADROS_EP8 = Math.ceil(DURACAO8 * FPS);
const VIRADA = 0.5;
export const PLANOS8: Plano[] = [...PLANOS1, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS8;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO8 = montaApoio([
  // gancho
  { t: A.nao, txt: "*NÃO.*" },
  { t: A.impossivel - 0.4, txt: "TEM COISA *IMPOSSÍVEL* PRA DEUS" },
  { t: A.escrito - 0.2, txt: "TÁ ESCRITO: *HEBREUS 6:18*" },
  { t: T.H2, txt: "DEUS COM UMA *LISTA* DOS SEUS ERROS…" },
  { t: A.esquece - 1.4, txt: "…ESPERANDO VOCÊ *FALHAR*?" },
  { t: A.esquece, txt: "ESQUECE *ESSA IMAGEM*" },
  { t: T.H3, txt: "*4 COISAS* QUE DEUS NÃO PODE FAZER" },
  { t: A.quarta - 0.2, txt: "A 4ª PARECE *CONTRADIZER* A 3ª" },
  { t: T.H4, txt: "*GUARDA* ESSA LISTA" },
  { t: T.H4 + 1.4, txt: "ELA *VOLTA* NO FINAL" },
  // item 1
  { t: T.I1a, txt: "NÃO PODE *MENTIR* PRA VOCÊ" },
  { t: T.I1b, txt: "ABRAÃO: *75 ANOS*" },
  { t: T.D1, txt: "“UMA *GRANDE NAÇÃO*”" },
  { t: T.I1c, txt: "NEM UM *FILHO*" },
  { t: A.ano - 0.5, txt: "1 ANO. *10. 20.*" },
  { t: A.cem - 0.8, txt: "ELE COM *100*. SARA, *90*" },
  { t: T.I1d, txt: "COMO *TINHA DITO*" },
  { t: A.nasceu - 0.1, txt: "NASCEU *ISAQUE*" },
  { t: A.vinteC - 0.2, txt: "*25 ANOS* DEPOIS" },
  { t: T.I1e, txt: "É *IMPOSSÍVEL* QUE DEUS MINTA" },
  { t: T.I1f, txt: "ESPERANDO UMA PROMESSA *HÁ ANOS*?" },
  // pausa
  { t: T.P1, txt: "*PAUSA* RÁPIDA" },
  { t: T.P2, txt: "VOCÊS PEDIRAM, *EU FIZ*" },
  { t: B.biblia - 0.2, txt: "A *BÍBLIA INTEIRA*, CONTADA E EXPLICADA" },
  { t: B.livro - 0.1, txt: "LIVRO POR LIVRO, *MAPAS*, *ÁRVORE*" },
  { t: B.leituras - 0.2, txt: "LEITURAS PRA *ANSIEDADE*, TRISTEZA, MEDO" },
  { t: T.P3, txt: "QUER? COMENTA *EU QUERO*" },
  { t: B.link - 0.6, txt: "TE MANDO O *LINK* NO DIRECT" },
  { t: T.P4, txt: "AGORA *VOLTA*" },
  // item 2
  { t: T.I2a, txt: "NÃO PODE DEIXAR DE SER *FIEL*" },
  { t: B.foge - 0.7, txt: "NEM QUANDO VOCÊ *FOGE*" },
  { t: T.I2b, txt: "DEUS MANDOU JONAS PRA *NÍNIVE*" },
  { t: B.navio - 0.6, txt: "JONAS FOGE *DE NAVIO*" },
  { t: T.I2c, txt: "TEMPESTADE. *JOGADO NO MAR*" },
  { t: B.peixe - 0.6, txt: "UM *GRANDE PEIXE*" },
  { t: T.I2d, txt: "*3 DIAS* DEPOIS…" },
  { t: B.cuspiu - 0.3, txt: "…O PEIXE *CUSPIU* JONAS NA PRAIA" },
  { t: B.palavra - 0.6, txt: "A PALAVRA VEIO *PELA 2ª VEZ*" },
  { t: T.I2e, txt: "NÃO PROCUROU *OUTRO*" },
  { t: B.foi - 0.1, txt: "FOI ATRÁS *DO MESMO*" },
  { t: T.I2f, txt: "SE SOMOS INFIÉIS…" },
  { t: B.permanece - 0.2, txt: "…ELE *PERMANECE FIEL*" },
  { t: B.negar - 0.6, txt: "NÃO PODE *NEGAR* A SI MESMO" },
  { t: T.M1, txt: "JÁ TEVE UMA *2ª CHANCE*?" },
  { t: B.escreve - 0.1, txt: "ESCREVE: *SEGUNDA VEZ*" },
  // item 3
  { t: T.I3a, txt: "NÃO PODE *ESQUECER* DE VOCÊ" },
  { t: T.I3b, txt: "JOSÉ: *VENDIDO* PELOS IRMÃOS" },
  { t: C.jogado - 0.1, txt: "PRESO SEM TER *CULPA*" },
  { t: T.I3c, txt: "O COPEIRO PROMETEU *LEMBRAR*" },
  { t: C.genesis - 0.2, txt: "E *SE ESQUECEU*" },
  { t: C.dois - 0.1, txt: "*DOIS ANOS*" },
  { t: T.I3d, txt: "GENTE *ESQUECE*" },
  { t: C.senhor - 0.3, txt: "O SENHOR *ESTAVA COM ELE*" },
  { t: C.unico - 0.3, txt: "NUM *ÚNICO DIA*…" },
  { t: C.governador - 0.4, txt: "…E VIROU *GOVERNADOR*" },
  { t: T.I3e, txt: "UMA MÃE PODE *ESQUECER* O FILHO?" },
  { t: T.D2, txt: "AINDA QUE ELA ESQUEÇA…" },
  { t: C.eu - 0.1, txt: "…EU *NÃO ME ESQUECEREI* DE VOCÊ" },
  { t: C.gravei - 0.5, txt: "GRAVEI NA *PALMA* DAS MINHAS MÃOS" },
  { t: T.I3g, txt: "ELE *NÃO PODE MENTIR*" },
  { t: C.promessa - 0.6, txt: "ESSA PROMESSA *NÃO QUEBRA*" },
  // item 4
  { t: T.I4a, txt: "A 4ª: PARECE *CONTRADIÇÃO*" },
  { t: T.I4b, txt: "ELE *ESCOLHEU* ESQUECER UMA COISA" },
  { t: T.I4c, txt: "ISAÍAS 43" },
  { t: D.apago - 0.3, txt: "“EU *APAGO* AS SUAS TRANSGRESSÕES”" },
  { t: D.pecados - 0.6, txt: "“DOS SEUS PECADOS *NÃO ME LEMBRO*”" },
  { t: T.I4d, txt: "NÃO É *PERDA DE MEMÓRIA*" },
  { t: D.decidiu - 0.2, txt: "*NUNCA MAIS* CONTRA VOCÊ" },
  { t: T.I4e, txt: "O FILHO PRÓDIGO *VOLTOU*" },
  { t: D.pai - 0.3, txt: "“NÃO MEREÇO SER *SEU FILHO*”" },
  { t: T.I4f, txt: "O PAI *VIU DE LONGE*" },
  { t: D.terminou - 0.6, txt: "NEM DEIXOU *TERMINAR*" },
  { t: T.PAI, txt: "“TRAGAM A *MELHOR ROUPA*!”" },
  { t: T.I4g, txt: "MIQUEIAS 7" },
  { t: D.lanca - 0.3, txt: "ELE *LANÇA* NOSSOS PECADOS…" },
  { t: D.profundezas - 0.3, txt: "…NAS *PROFUNDEZAS DO MAR*" },
  // final
  { t: T.F1, txt: "LEMBRA DA *LISTA*?" },
  { t: D.fundo - 0.4, txt: "TÁ NO *FUNDO DO MAR*" },
  { t: D.mao - 0.4, txt: "NA MÃO DE DEUS: *SEU NOME*" },
  { t: T.F2, txt: "ACHA QUE DEUS *ESQUECEU* DELE?" },
  { t: D.manda - 0.1, txt: "*MANDA* ESSE VÍDEO PRA ESSA PESSOA" },
  { t: T.F3, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
// o último texto fica até o fim (≥ 3 s)
APOIO8[APOIO8.length - 1].ate = DURACAO + 1;

// letreiro de cada item e quando cada bolinha acende
const ITENS = [
  { n: "1", txt: "NÃO PODE MENTIR PRA VOCÊ", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "NÃO PODE DEIXAR DE SER FIEL", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "NÃO PODE ESQUECER DE VOCÊ", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "ESCOLHEU ESQUECER UMA COISA", de: T.I4a, ate: T.F1 - 0.15 },
];
const ACENDE = [A.minta, B.permanece, C.gravei, D.nunca];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO8} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={4} feitos={feitos} rotulo="4 coisas que Deus não pode" acendeEm={q(ult)} />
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

export const Ep8: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO8;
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
      {!semAudio && <Audio src={staticFile("episodios/08-o-que-deus-nao-pode/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS8 = PLANOS.map((p) => p.de);
