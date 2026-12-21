// Ep. 22 — "Deus aceita qualquer oferta? Não." (4 ofertas que Deus recusa, Ml 1:10) · horizontal 1920x1080, 30 fps, Estilo Mascote v2.
// Planos: planos1 (gancho H1–H4 + quadro 0), planos2 (item 1 "BRIGADO" + CTA Q1), planos3 (item 2 "CAIM"),
// planos4 (item 3 "A SOBRA"), planos5 (item 4 "A MAIS BONITA"), planos6 (objeção da viúva + final + loop).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { Defs2 } from "../../estilo/v2/base";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, noItem, Plano, T_VOLTA } from "./comum";
import { ACENDE_1, APOIO_1, PLANOS_1 } from "./planos1";
import { ACENDE_2, APOIO_2, PLANOS_2 } from "./planos2";
import { ACENDE_3, APOIO_3, PLANOS_3 } from "./planos3";
import { ACENDE_4, APOIO_4, PLANOS_4 } from "./planos4";
import { ACENDE_5, APOIO_5, PLANOS_5 } from "./planos5";
import { ACENDE_6, APOIO_6, PLANOS_6 } from "./planos6";
import { DURACAO, T } from "./tempos";

export const DURACAO22 = DURACAO;
export const QUADROS_EP22 = Math.ceil(DURACAO22 * FPS);
const VIRADA = 0.5;

export const PLANOS22: Plano[] = [...PLANOS_1, ...PLANOS_2, ...PLANOS_3, ...PLANOS_4, ...PLANOS_5, ...PLANOS_6].sort((x, y) => x.de - y.de);
const PLANOS = PLANOS22;

export const APOIO22 = montaApoio([...APOIO_1, ...APOIO_2, ...APOIO_3, ...APOIO_4, ...APOIO_5, ...APOIO_6].sort((x, y) => x.t - y.t), PLANOS.filter((p) => p.virada).map((p) => p.de));
if (APOIO22.length) APOIO22[APOIO22.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "QUEM TÁ BRIGADO", de: T.I1a, ate: T.Q1 - 0.15 },
  { n: "2", txt: "A DE CAIM", de: T_VOLTA, ate: T.I3a - 0.15 },
  { n: "3", txt: "A QUE SOBRA", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "A MAIS BONITA", de: T.I4a, ate: T.O1 - 0.2 },
];
const ACENDE = [...ACENDE_1, ...ACENDE_2, ...ACENDE_3, ...ACENDE_4, ...ACENDE_5, ...ACENDE_6].sort((x, y) => x - y);

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)] ?? 0;
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO22} />
      {it && <Letreiro key={it.txt} n={it.n} texto={it.txt} de={q(it.de)} />}
      {noItem(a) && (
        <g transform="translate(44 170) scale(1.25) translate(-44 -170)">
          <Rastreador total={4} feitos={feitos} rotulo="4 ofertas que Deus RECUSA" acendeEm={q(ult)} />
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

export const Ep22: React.FC<{ semAudio?: boolean; so?: number }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO22;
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
      {!semAudio && <Audio src={staticFile("episodios/22-oferta-que-deus-recusa/mix.wav")} />}
    </AbsoluteFill>
  );
};

export const INICIOS22 = PLANOS.map((p) => p.de);
