// Ep. 12 — "4 coisas que deixam Jesus BRAVO (a 4ª termina com ele chorando)" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1 comércio), pausa "EU QUERO" (igual ao ep. 8, src/estilo/pausaEuQuero.tsx),
// planos2 (itens 2–3 + "escreve: eu tenho lugar"), planos3 (item 4), planos4 (final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { pausaEuQuero } from "../../estilo/pausaEuQuero";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { cenaGraca, M1_, PLANOS1 } from "./planos1";
import { cenaSinagoga, M2_, PLANOS2 } from "./planos2";
import { M3_, PLANOS3 } from "./planos3";
import { M4_, PLANOS4 } from "./planos4";
import { DURACAO, T } from "./tempos";

export const DURACAO12 = DURACAO;
export const QUADROS_EP12 = Math.ceil(DURACAO12 * FPS);
const VIRADA = 0.5;

const PZ = pausaEuQuero(T.P1, { congelado: () => cenaGraca(T.P1 - 0.12), volta: (a) => cenaSinagoga(a) });
export const PLANOS12: Plano[] = [...PLANOS1, ...PZ.planos, ...PLANOS2, ...PLANOS3, ...PLANOS4];
const PLANOS = PLANOS12;
const A = M1_, B = M2_, C = M3_, D = M4_;

export const APOIO12 = montaApoio([
  // gancho
  { t: A.fica + 0.5, txt: "FEZ UM *CHICOTE* E VIROU AS MESAS" },
  { t: A.escrito - 0.2, txt: "TÁ ESCRITO: *JOÃO 2:15*" },
  { t: T.H2, txt: "JESUS DE *CARA FECHADA* PRA VOCÊ…" },
  { t: A.toda - 0.1, txt: "…TODA VEZ QUE VOCÊ *ERRA*?" },
  { t: A.esquece - 0.05, txt: "*ESQUECE.*" },
  { t: T.H3, txt: "*4 VEZES* QUE JESUS FICOU BRAVO" },
  { t: A.nenhuma - 0.1, txt: "NENHUMA COM QUEM *QUERIA CHEGAR PERTO*" },
  { t: T.H4, txt: "E A 4ª TERMINA COM ELE *CHORANDO*" },
  // item 1
  { t: T.I1a, txt: "QUANDO A CASA DE DEUS VIRA *COMÉRCIO*" },
  { t: T.I1b, txt: "ERA *PÁSCOA*" },
  { t: A.orar - 1.6, txt: "ONDE O POVO VINHA *ORAR*" },
  { t: A.bois - 0.6, txt: "BOIS, OVELHAS, POMBAS, *DINHEIRO*" },
  { t: T.I1c, txt: "TRANÇOU UM *CHICOTE DE CORDAS*" },
  { t: A.virou - 0.1, txt: "*VIROU AS MESAS*" },
  { t: A.espalhou - 0.1, txt: "ESPALHOU AS *MOEDAS* NO CHÃO" },
  { t: T.J1, txt: "“*TIREM ISSO DAQUI*”" },
  { t: A.daqui + 0.5, txt: "“NÃO FAÇAM DA CASA DO MEU PAI UM *MERCADO*”" },
  { t: T.I1d, txt: "VINHA ENCONTRAR DEUS…" },
  { t: A.cara1 - 0.1, txt: "…E DAVA DE CARA COM UMA *FEIRA*" },
  { t: T.I1e, txt: "PRECISA *PAGAR* PRA CHEGAR PERTO?" },
  { t: A.nao - 0.1, txt: "*NÃO PRECISA.*" },
  // pausa (igual ao ep. 8)
  ...PZ.apoio,
  // item 2
  { t: T.I2a, txt: "QUANDO A *REGRA* VALE MAIS QUE VOCÊ" },
  { t: T.I2b, txt: "UM HOMEM COM A *MÃO SECA*" },
  { t: B.religiosos - 0.1, txt: "OS RELIGIOSOS *SÓ OLHANDO*" },
  { t: B.curar - 0.9, txt: "ESPERANDO PRA *ACUSAR*" },
  { t: T.I2c, txt: "JESUS *PERGUNTOU*:" },
  { t: B.ninguem - 0.1, txt: "*NINGUÉM* RESPONDEU" },
  { t: B.olhou - 0.1, txt: "OLHOU PRA ELES *COM RAIVA*…" },
  { t: B.triste - 0.1, txt: "…E *TRISTE*" },
  { t: B.coracao - 0.6, txt: "PELA *DUREZA* DO CORAÇÃO" },
  { t: T.I2e, txt: "“*ESTENDE* A MÃO”" },
  { t: B.ficou - 0.1, txt: "E A MÃO *FICOU BOA*" },
  { t: T.I2f, txt: "PRA ELES, AQUELE HOMEM ERA UM *CASO*" },
  { t: B.jesusF - 0.2, txt: "PRA JESUS, UMA *PESSOA*" },
  // item 3
  { t: T.I3a, txt: "“PEQUENO DEMAIS” *PRA ELE*?" },
  { t: T.I3b, txt: "TRAZIAM *CRIANÇAS* PRA JESUS" },
  { t: B.discipulos - 0.1, txt: "OS DISCÍPULOS *BRIGAVAM*" },
  { t: T.I3c, txt: "JESUS FICOU *INDIGNADO*" },
  { t: T.J2, txt: "“DEIXEM AS CRIANÇAS *VIREM A MIM*”" },
  { t: B.porque - 1.6, txt: "“*NÃO IMPEÇAM*”" },
  { t: B.porque - 0.1, txt: "O REINO É DOS QUE *SÃO COMO ELAS*" },
  { t: T.I3d, txt: "PEGOU NO COLO E *ABENÇOOU*" },
  { t: T.I3e, txt: "ACHARAM QUE ELE *NÃO TINHA TEMPO*" },
  { t: B.pra - 0.1, txt: "PRA VOCÊ, ELE *SEMPRE TEM*" },
  { t: T.M1, txt: "JÁ TE FIZERAM SE SENTIR *LONGE*?" },
  { t: B.escreve - 0.1, txt: "*COMENTA* AQUI EMBAIXO" },
  { t: B.fica - 0.1, txt: "A *4ª* É A MAIS PESADA" },
  // item 4
  { t: T.I4a, txt: "QUANDO *FECHAM A PORTA* PROS OUTROS" },
  { t: T.I4b, txt: "OS LÍDERES *MAIS RESPEITADOS*" },
  { t: C.sete - 0.1, txt: "DISSE *SETE VEZES*" },
  { t: C.guias - 0.1, txt: "*GUIAS CEGOS*" },
  { t: C.sepulcros - 0.1, txt: "SEPULCROS *PINTADOS DE BRANCO*" },
  { t: C.raca - 0.1, txt: "*RAÇA DE VÍBORAS*" },
  { t: C.viboras + 0.7, txt: "E DISSE *POR QUÊ*:" },
  { t: T.J3, txt: "“VOCÊS *FECHAM A PORTA* DO REINO”" },
  { t: C.entram - 0.2, txt: "“E NÃO DEIXAM *ENTRAR*”" },
  { t: T.I4d, txt: "OLHA COMO ELE *TERMINA*" },
  { t: T.J4, txt: "“JERUSALÉM, JERUSALÉM…”" },
  { t: C.quantas - 0.1, txt: "“QUANTAS VEZES EU QUIS *JUNTAR*…”" },
  { t: C.galinha - 0.3, txt: "COMO A *GALINHA* JUNTA OS PINTINHOS" },
  { t: C.naoQ - 0.3, txt: "“E VOCÊS *NÃO QUISERAM*”" },
  { t: T.I4e, txt: "JESUS VIU A CIDADE…" },
  { t: C.chorou - 0.2, txt: "…E *CHOROU*" },
  // final
  { t: T.F1, txt: "LEMBRA DA *LISTA*?" },
  { t: D.defendendo - 0.4, txt: "EM TODAS, ELE TAVA *DEFENDENDO* ALGUÉM" },
  { t: T.F2, txt: "NUNCA BRAVO COM QUEM *QUERIA CHEGAR*" },
  { t: D.ficou2 - 0.1, txt: "BRAVO COM QUEM *FECHAVA O CAMINHO*" },
  { t: T.F3, txt: "“QUEM VEM A MIM…”" },
  { t: D.mim + 0.3, txt: "“…DE JEITO NENHUM *MANDO EMBORA*”" },
  { t: T.F4, txt: "ACHA QUE JESUS TÁ *BRAVO* COM ELE?" },
  { t: D.manda - 0.1, txt: "*MANDA* ESSE VÍDEO PRA ELE" },
  { t: T.F5, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: D.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO12[APOIO12.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "VIROU COMÉRCIO", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "A REGRA ACIMA DE VOCÊ", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", txt: "PEQUENO DEMAIS", de: T.I3a, ate: T.M1 - 0.15 },
  { n: "4", txt: "A PORTA FECHADA", de: T.I4a, ate: T.F1 - 0.15 },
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
          <Rastreador total={4} feitos={feitos} rotulo="4 coisas que deixam Jesus bravo" acendeEm={q(ult)} />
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
