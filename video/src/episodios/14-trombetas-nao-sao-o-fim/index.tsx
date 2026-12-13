// Ep. 14 — "O Apocalipse NÃO é o fim do mundo (a 7ª trombeta não destrói nada)" (horizontal 1920x1080, 30 fps).
// Primeiro episódio no ESTILO MASCOTE (src/estilo/v2). Planos: planos1 (gancho, item 1), pausa "EU QUERO",
// planos2 (item 2 + comentário), planos3 (itens 3 e 4), planos4 (final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { Defs2 } from "../../estilo/v2/base";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { F, H, Ov, Plano } from "./comum";
import { cenaOracao, M1_, PLANOS1 } from "./planos1";
import { cenaAviso, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO14 = DURACAO;
export const QUADROS_EP14 = Math.ceil(DURACAO14 * FPS);
const VIRADA = 0.5;

// a pausa salva, com a ovelha e os cenários do estilo mascote (a ovelha v2 é mais baixa: escala maior)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const OvPausa: React.FC<any> = (p) => <Ov {...p} s={(p.s ?? 1) * 1.3} />;
const PZ = pausaEuQuero(T.P1, {
  congelado: () => cenaOracao(T.P1 - 0.12),
  volta: (a) => cenaAviso(a),
  visual: { Ov: OvPausa, fundo: (n) => <F n={n === "ceuAberto" ? "gloria" : "biblioteca"} /> },
});
export const PLANOS14: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS14;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO14 = montaApoio([
  // gancho
  { t: A.nao - 0.05, txt: "*NÃO.*" },
  { t: A.elas - 0.1, txt: "AS *7 TROMBETAS* DESTROEM…" },
  { t: A.so - 0.1, txt: "…SÓ *UM TERÇO*" },
  { t: A.de - 0.1, txt: "*DE PROPÓSITO*" },
  { t: A.escrito - 0.2, txt: "TÁ ESCRITO: *APOCALIPSE 8:7*" },
  { t: T.H2, txt: "DEUS *PERDENDO A PACIÊNCIA*…" },
  { t: A.acabando - 0.1, txt: "…E ACABANDO COM *TUDO DE UMA VEZ*?" },
  { t: A.esquece - 0.05, txt: "*ESQUECE.*" },
  { t: T.H2b, txt: "*MANDA* PRA QUEM ACHA QUE…" },
  { t: A.apoc2 - 0.1, txt: "…É SÓ *FILME DE TERROR*" },
  { t: T.H3, txt: "SÃO *7 TROMBETAS*" },
  { t: A.antes - 0.1, txt: "ANTES DA PRIMEIRA TOCAR…" },
  { t: A.ceu3 - 0.2, txt: "O CÉU INTEIRO FICA EM *SILÊNCIO*" },
  { t: A.por - 0.1, txt: "POR UMA COISA QUE *VOCÊ FEZ*" },
  { t: T.H4, txt: "GUARDA ESSE NÚMERO: *UM TERÇO*" },
  { t: A.ele - 0.1, txt: "ELE *VOLTA NO FINAL*" },
  { t: A.setima - 0.35, txt: "E A *7ª TROMBETA*…" },
  { t: A.nao4 - 0.1, txt: "…*NÃO DESTRÓI NADA*" },
  // item 1
  { t: T.I1a, txt: "A TROMBETA SÓ TOCA…" },
  { t: A.depois - 0.1, txt: "…DEPOIS DA *SUA ORAÇÃO*" },
  { t: T.I1b, txt: "O CÉU *NUNCA PARA* DE CANTAR" },
  { t: A.ficar - 0.1, txt: "E FICOU EM *SILÊNCIO*" },
  { t: A.meia - 0.1, txt: "*MEIA HORA* (AP 8:1)" },
  { t: T.I1c, txt: "UM ANJO CHEGOU NO *ALTAR*" },
  { t: A.incensario - 0.3, txt: "COM UM *INCENSÁRIO DE OURO*" },
  { t: A.sabe - 0.1, txt: "SABE O QUE TINHA *DENTRO*?" },
  { t: T.I1d, txt: "AS *ORAÇÕES* DE TODOS OS SANTOS" },
  { t: A.aSua - 0.25, txt: "*A SUA TAMBÉM*" },
  { t: T.I1e, txt: "A FUMAÇA *SUBIU ATÉ DEUS*" },
  { t: A.eSo - 0.2, txt: "*SÓ ENTÃO* PEGARAM AS TROMBETAS" },
  { t: T.I1f, txt: "A ORAÇÃO QUE “NINGUÉM OUVIU”…" },
  { t: A.fezF - 0.1, txt: "…FEZ O *CÉU INTEIRO PARAR*" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "A TROMBETA É *AVISO*" },
  { t: B.nao - 0.1, txt: "*NÃO É SENTENÇA*" },
  { t: T.I2b, txt: "1ª TROMBETA: *GRANIZO E FOGO*" },
  { t: B.queimou - 0.1, txt: "QUEIMOU *UM TERÇO* DAS ÁRVORES" },
  { t: T.I2c, txt: "2ª: MONTANHA EM CHAMAS *NO MAR*" },
  { t: B.umC - 0.1, txt: "*UM TERÇO* VIROU SANGUE" },
  { t: T.I2d, txt: "3ª: UMA ESTRELA, *ABSINTO*" },
  { t: B.umD - 0.1, txt: "*UM TERÇO* DAS ÁGUAS, AMARGO" },
  { t: T.I2e, txt: "4ª: SOL, LUA E ESTRELAS" },
  { t: B.estrelas + 0.3, txt: "*UM TERÇO* SE APAGOU" },
  { t: T.I2f, txt: "*UM TERÇO.* UM TERÇO. UM TERÇO." },
  { t: B.reparou - 0.1, txt: "*REPAROU?*" },
  { t: T.I2g, txt: "TROMBETA ERA O *ALARME DA CIDADE*" },
  { t: B.vigia - 0.2, txt: "O VIGIA TOCAVA…" },
  { t: B.tempo - 0.35, txt: "…PRA DAR TEMPO DE *VOCÊ ESCAPAR*" },
  { t: T.I2h, txt: "QUEM QUER DESTRUIR *NÃO AVISA*" },
  { t: B.quem2 - 0.1, txt: "QUEM AVISA…" },
  { t: B.quer2 - 0.1, txt: "…QUER *TE SALVAR*" },
  { t: T.M1, txt: "VOCÊ TEM *MEDO DO APOCALIPSE*?" },
  { t: B.escreve - 0.1, txt: "ESCREVE AQUI: *SIM* OU *NÃO*" },
  { t: B.fica - 0.15, txt: "FICA: A *7ª* MUDA A SUA RESPOSTA" },
  // item 3
  { t: T.I3a, txt: "A TROMBETA *NÃO TOCA*…" },
  { t: C.quemA - 0.15, txt: "…EM QUEM TEM O *SELO DE DEUS*" },
  { t: T.I3b, txt: "*5ª TROMBETA*: O ABISMO SE ABRE" },
  { t: C.nuvem - 0.3, txt: "UMA NUVEM DE *GAFANHOTOS*" },
  { t: C.ferrao - 0.25, txt: "COM *FERRÃO DE ESCORPIÃO*" },
  { t: T.I3c, txt: "MAS RECEBERAM *UMA ORDEM*:" },
  { t: T.D1, txt: "“NÃO TOQUEM NA *ERVA*…”" },
  { t: C.nem - 0.1, txt: "“…NEM EM *ÁRVORE* NENHUMA”" },
  { t: C.so - 0.1, txt: "“SÓ EM QUEM *NÃO TEM O SELO*”" },
  { t: C.seloD + 0.5, txt: "(APOCALIPSE 9:4)" },
  { t: T.I3d, txt: "QUEM TEM ESSE SELO?" },
  { t: C.quem2 - 0.1, txt: "*QUEM CREU EM JESUS* (EF 1:13)" },
  { t: T.I3e, txt: "SE VOCÊ É DELE…" },
  { t: C.ja - 0.3, txt: "…VOCÊ *JÁ TÁ MARCADO*" },
  // item 4
  { t: T.I4a, txt: "E A *SÉTIMA*" },
  { t: C.todo - 0.4, txt: "A QUE TODO MUNDO *TEM MEDO*" },
  { t: T.I4b, txt: "*6 TROMBETAS* TOCARAM" },
  { t: C.escrito - 0.2, txt: "E OS QUE SOBRARAM…" },
  { t: C.naoB - 0.1, txt: "…*NÃO SE ARREPENDERAM*" },
  { t: T.I4c, txt: "O ALARME TOCOU *6 VEZES*" },
  { t: C.teve - 0.15, txt: "E TEVE GENTE QUE *CONTINUOU DORMINDO*" },
  { t: T.I4d, txt: "AÍ O *7º ANJO* TOCOU" },
  { t: C.n1 - 0.2, txt: "E *NÃO* CAIU FOGO" },
  { t: C.n2 - 0.1, txt: "*NÃO* CAIU ESTRELA" },
  { t: C.n3 - 0.1, txt: "*NÃO MORREU NINGUÉM*" },
  { t: T.I4e, txt: "VOZES FORTES *ENCHERAM O CÉU*:" },
  { t: T.D2, txt: "“O REINO DO MUNDO AGORA É…”" },
  { t: C.senhor - 0.4, txt: "“…DO SENHOR E DO *SEU CRISTO*”" },
  { t: C.reinar - 0.5, txt: "“ELE VAI REINAR *PRA SEMPRE*”" },
  { t: C.sempre + 0.5, txt: "(APOCALIPSE 11:15)" },
  { t: T.I4f, txt: "A ÚLTIMA TROMBETA *NÃO É PRAGA*" },
  { t: C.coroacao - 0.4, txt: "É UMA *COROAÇÃO*" },
  { t: T.I4g, txt: "PAULO FALA DE UMA *ÚLTIMA TROMBETA*" },
  { t: C.num - 0.1, txt: "NUM *PISCAR DE OLHOS*…" },
  { t: C.mortos - 0.25, txt: "…OS MORTOS VÃO *RESSUSCITAR*" },
  { t: T.I4h, txt: "QUEM VOCÊ ENTERROU *EM CRISTO*…" },
  { t: C.vai - 0.1, txt: "…VAI *LEVANTAR* AO SOM DELA" },
  // final
  { t: T.F1, txt: "LEMBRA DO *UM TERÇO*?" },
  { t: D.deus - 0.1, txt: "DEUS PODIA TER LEVADO *TUDO*" },
  { t: D.levou - 0.1, txt: "LEVOU *UM TERÇO*" },
  { t: D.porque - 0.1, txt: "PORQUE O RESTO…" },
  { t: D.ainda - 0.1, txt: "…É TEMPO PRA *VOCÊ VOLTAR*" },
  { t: T.F2, txt: "NÃO É DEUS *TE ASSUSTANDO*" },
  { t: D.eDeus - 0.1, txt: "É DEUS *TE CHAMANDO*" },
  { t: D.pra - 0.25, txt: "PRA QUEM É DELE…" },
  { t: D.ultima - 0.2, txt: "…A ÚLTIMA *NÃO É O FIM*" },
  { t: D.chegada - 0.25, txt: "É A *CHEGADA*" },
  { t: T.F3, txt: "*MANDA* PRA QUEM TEM MEDO DO APOCALIPSE" },
  { t: D.voce - 0.1, txt: "VOCÊ *SABE QUEM É*" },
  { t: T.F4, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO14[APOIO14.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "DEPOIS DA SUA ORAÇÃO", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "É AVISO, NÃO SENTENÇA", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "QUEM TEM O SELO", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "A SÉTIMA TROMBETA", de: T.I4a, ate: T.F1 - 0.15 },
];
// cada trombeta acende quando toca
const ACENDE = [T.I2b + 0.4, T.I2c + 0.4, T.I2d + 0.4, T.I2e + 0.4, T.I3b + 0.4, C.tocaram, C.tocouD];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)] ?? 0;
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F1 - 0.15 && !(a >= T.P1 - 0.15 && a < T.I2a) && !(a >= T.M1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO14} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={7} feitos={feitos} rotulo="7 trombetas" acendeEm={q(ult)} />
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

export const Ep14: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO14;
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
      {!semAudio && <Audio src={staticFile("episodios/14-trombetas-nao-sao-o-fim/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS14 = PLANOS.map((p) => p.de);
