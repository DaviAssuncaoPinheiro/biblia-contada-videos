// Ep. 18 — "Ir pra igreja te salva? Não." (4 coisas que NÃO te salvam, Mt 7:21-23) · horizontal 1920x1080, 30 fps, Estilo Mascote v2.
// Planos: planos1 (gancho H1–H4), planos2 (item 1 "SENHOR" + CTA Q1), planos3 (item 2 "MILAGRE", Judas),
// planos4 (item 3 "DE COR", fariseus e o diabo), planos5 (item 4 "CONHECER" + objeção + final na porta).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { Defs2 } from "../../estilo/v2/base";
import { balanco } from "../../estilo/dinamica";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, noItem, Plano } from "./comum";
import { Chave } from "./porta";
import { KEY_HUD, KEY_HUD_T, KEY_HUD_ATE } from "./hud";
import { ACENDE_1, APOIO_1, PLANOS_1 } from "./planos1";
import { ACENDE_2, APOIO_2, PLANOS_2 } from "./planos2";
import { ACENDE_3, APOIO_3, PLANOS_3 } from "./planos3";
import { ACENDE_4, APOIO_4, PLANOS_4 } from "./planos4";
import { ACENDE_5, APOIO_5, PLANOS_5 } from "./planos5";
import { DURACAO, T } from "./tempos";

export const DURACAO18 = DURACAO;
export const QUADROS_EP18 = Math.ceil(DURACAO18 * FPS);
const VIRADA = 0.5;

export const PLANOS18: Plano[] = [...PLANOS_1, ...PLANOS_2, ...PLANOS_3, ...PLANOS_4, ...PLANOS_5].sort((x, y) => x.de - y.de);
const PLANOS = PLANOS18;

export const APOIO18 = montaApoio([...APOIO_1, ...APOIO_2, ...APOIO_3, ...APOIO_4, ...APOIO_5].sort((x, y) => x.t - y.t), PLANOS.filter((p) => p.virada).map((p) => p.de));
if (APOIO18.length) APOIO18[APOIO18.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "CHAMAR DE SENHOR", de: T.I1a, ate: T.Q1 - 0.15 },
  { n: "2", txt: "FAZER MILAGRE", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", txt: "SABER DE COR", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "A PALAVRA DA CHAVE", de: T.I4a, ate: T.I4c - 0.05 },
  { n: "4", txt: "CONHECER", de: T.I4c, ate: T.O1 - 0.2 },
];
const ACENDE = [...ACENDE_1, ...ACENDE_2, ...ACENDE_3, ...ACENDE_4, ...ACENDE_5].sort((x, y) => x - y);

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)] ?? 0;
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const chave = a >= KEY_HUD_T && a < KEY_HUD_ATE && !(a >= T.Q1 - 0.2 && a < T.I2a - 0.2);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO18} />
      {it && <Letreiro key={it.txt} n={it.n} texto={it.txt} de={q(it.de)} />}
      {noItem(a) && (
        <g transform="translate(44 170) scale(1.25) translate(-44 -170)">
          <Rastreador total={4} feitos={feitos} rotulo="4 coisas que NÃO te salvam" acendeEm={q(ult)} />
        </g>
      )}
      {chave && (
        <g transform={`translate(${KEY_HUD.x} ${KEY_HUD.y}) scale(${KEY_HUD.s})`} filter="url(#t2)">
          <Chave ang={balanco(a, [KEY_HUD_T, T.I1a, T.I2a, T.I3a], 9) + 3 * Math.sin(a * 1.6)} brilho={0.25 + 0.15 * Math.sin(a * 3)} />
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

export const Ep18: React.FC<{ semAudio?: boolean; so?: number }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO18;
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
      {!semAudio && <Audio src={staticFile("episodios/18-nunca-te-conheci/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS18 = PLANOS.map((p) => p.de);
