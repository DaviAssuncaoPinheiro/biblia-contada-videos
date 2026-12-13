// Ep. 5 — "4 coisas que o diabo NÃO pode fazer com você" (horizontal 1920x1080, 30 fps).
// Planos em planos1.tsx (abertura, itens 1–2, CTA) e planos2.tsx (itens 3–4, final). Regras de movimento: claude/dinamica.md.
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, Plano } from "./comum";
import { M1_, PLANOS1 } from "./planos1";
import { M2_, PLANOS2 } from "./planos2";
import { DURACAO, T } from "./tempos";

export const DURACAO5 = DURACAO;
export const QUADROS_EP5 = Math.ceil(DURACAO5 * FPS);
const VIRADA = 0.5;
const PLANOS: Plano[] = [...PLANOS1, ...PLANOS2];
const A = M1_, B = M2_;

const APOIO = montaApoio([
  { t: A.diabo, txt: "O DIABO TEM *PODER*" },
  { t: A.mas, txt: "MAS TEM *4 COISAS*…" },
  { t: A.nao, txt: "…QUE ELE *NÃO PODE* FAZER" },
  { t: A.nem, txt: "*NEM SE QUISER*" },
  { t: A.quarta, txt: "E A 4ª ELE TENTA *TODO DIA*" },
  { t: A.muita, txt: "MUITA GENTE *ACREDITA* NELE" },
  { t: A.roupa, txt: "UMA *ROUPA SUJA*", ate: A.volta - 0.1 },
  { t: A.imagina, txt: "DEUS E O DIABO: *IGUAIS*?" },
  { t: A.esquece, txt: "*ESQUECE.*" },
  { t: A.criatura, txt: "O DIABO É *CRIATURA*" },
  { t: A.criatura2, txt: "E CRIATURA TEM *LIMITE*" },
  { t: A.arrancar, txt: "NÃO PODE TE *ARRANCAR*" },
  { t: A.ovelhas, txt: "AS OVELHAS DELE", ate: T.J1 - 0.1 },
  { t: A.vida, txt: "“EU DOU A *VIDA ETERNA*”", ate: A.ninguem - 0.1 },
  { t: A.ninguem, txt: "“*NINGUÉM* AS ARREBATARÁ”" },
  { t: A.pai, txt: "“…DA MÃO DO MEU *PAI*”" },
  { t: A.inclui, txt: "ISSO INCLUI *O DIABO*" },
  { t: A.cima, txt: "DUAS MÃOS *POR CIMA DE VOCÊ*", ate: T.I1e - 0.1 },
  { t: A.puxar, txt: "*PUXAR*" },
  { t: A.gritar, txt: "PUXAR · *GRITAR*" },
  { t: A.assustar, txt: "PUXAR · GRITAR · *ASSUSTAR*" },
  { t: A.arrancar2, txt: "ARRANCAR?" },
  { t: A.naoFim, txt: "*NÃO.*", ate: T.I2a - 0.2 },
  { t: A.encostar, txt: "NÃO ENCOSTA *SEM PERMISSÃO*" },
  { t: A.aparece, txt: "O DIABO DIANTE DE *DEUS*" },
  { t: A.pede, txt: "ELE NÃO ATACA. ELE *PEDE*.", ate: T.I2c - 0.05 },
  { t: A.tudo, txt: "“TUDO O QUE ELE TEM: *PODE*”" },
  { t: A.nele, txt: "“NELE, *NÃO*”" },
  { t: A.para, txt: "ELE PARA *EXATAMENTE ALI*" },
  { t: A.pedro, txt: "JESUS E *PEDRO*" },
  { t: A.peneirar, txt: "“PEDIU PRA *PENEIRAR* VOCÊS”" },
  { t: A.orei, txt: "“EU *OREI* POR VOCÊ”" },
  { t: A.pediu2, txt: "PEDIU. *DE NOVO.*" },
  { t: A.coleira, txt: "O DIABO TEM *COLEIRA*" },
  { t: A.ponta, txt: "E A PONTA *NÃO TÁ COM ELE*", ate: T.M1 - 0.1 },
  { t: B.resiste, txt: "NÃO FICA SE VOCÊ *RESISTE*" },
  { t: B.quarenta, txt: "*40 DIAS* NO DESERTO" },
  { t: B.diaboB, txt: "E O DIABO *VEIO*" },
  { t: B.manda, txt: "“MANDA A PEDRA *VIRAR PÃO*”" },
  { t: B.escrito1, txt: "*ESTÁ ESCRITO.*", ate: T.I3d - 0.1 },
  { t: B.templo, txt: "NO ALTO DO *TEMPLO*" },
  { t: B.joga, txt: "“*SE JOGA*”" },
  { t: B.escrito2, txt: "*ESTÁ ESCRITO.*", ate: T.I3e - 0.1 },
  { t: B.reinos, txt: "TODOS OS *REINOS* DO MUNDO" },
  { t: B.dou, txt: "“É SÓ ME *ADORAR*”" },
  { t: B.vai, txt: "“*VAI EMBORA*, SATANÁS”" },
  { t: B.esta, txt: "*ESTÁ ESCRITO.*", ate: B.ao - 0.1 },
  { t: B.foi, txt: "E O DIABO *FOI EMBORA*" },
  { t: B.resista, txt: "RESISTA, E ELE *FOGE*" },
  { t: B.naoE, txt: "NÃO É VOCÊ QUE FOGE" },
  { t: B.eEle, txt: "É *ELE* QUE FOGE DE VOCÊ" },
  { t: B.arma, txt: "A ARMA?", ate: B.grito - 0.05 },
  { t: B.quarta, txt: "A 4ª: ELE TENTA *TODO DIA*" },
  { t: B.voz, txt: "AQUELA *VOZ* NA CABEÇA" },
  { t: B.zac, txt: "A VISÃO DE *ZACARIAS*" },
  { t: B.imunda, txt: "COM A *ROUPA IMUNDA*" },
  { t: B.discute, txt: "DEUS *NEM DISCUTE*" },
  { t: B.tirar, txt: "TIRA A *ROUPA SUJA*" },
  { t: B.vestir, txt: "VESTE *ROUPA LIMPA*", ate: B.limpa + 0.5 },
  { t: B.sozinho, txt: "NÃO SE LIMPOU *SOZINHO*" },
  { t: B.lembrar, txt: "ELE PODE TE *LEMBRAR*" },
  { t: B.divida, txt: "A DÍVIDA FOI *PREGADA NA CRUZ*" },
  { t: B.acusarL, txt: "ELE PODE *ACUSAR*", ate: B.sentenca - 0.1 },
  { t: B.eL, txt: "A SENTENÇA JÁ SAIU…" },
  { t: B.perdoado, txt: "*PERDOADO.*", ate: T.F1 - 0.2 },
  { t: B.voceF, txt: "VOCÊ TÁ *NA MÃO DELE*" },
  { t: B.culpado, txt: "QUEM VIVE SE SENTINDO *CULPADO*?" },
  { t: B.contada, txt: "SEGUE O *BÍBLIA CONTADA*" },
  { t: B.miguel, txt: "PRÓXIMO: *MIGUEL VS DIABO*" },
], PLANOS.filter((p) => p.virada).map((p) => p.de));

// letreiro de cada item e quando cada bolinha acende
const ITENS = [
  { n: "1", txt: "NÃO PODE TE ARRANCAR DA MÃO", de: T.I1a, ate: T.I2a - 0.15 },
  { n: "2", txt: "NÃO ENCOSTA SEM PERMISSÃO", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "NÃO FICA SE VOCÊ RESISTE", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "NÃO PODE TE CONDENAR", de: T.I4b, ate: T.F1 - 0.15 },
];
const ACENDE = [A.naoFim, A.dele, B.palavra, B.perdoado];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const mostraR = a >= T.I1a && a < T.F3 - 0.15 && !(a >= T.M1 - 0.15 && a < T.I3a);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {mostraR && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={4} feitos={feitos} rotulo="4 coisas que ele não pode" acendeEm={q(ult)} />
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

export const Ep5: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO5;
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
      {!semAudio && <Audio src={staticFile("episodios/05-o-que-o-diabo-nao-pode/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS5 = PLANOS.map((p) => p.de);
