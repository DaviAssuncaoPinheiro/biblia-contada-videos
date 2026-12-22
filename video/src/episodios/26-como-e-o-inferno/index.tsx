// Ep. 26 — "Como é o inferno segundo a Bíblia?" · horizontal 1920x1080, 30 fps, Tinta e Papel + Estilo Mascote v2, tudo de dia e nada assustador.
// planos1 gancho · planos2 item 1 (quem manda lá) · cta26 CTA de 8 s e fecho · planos4 item 2 (pra quem foi feito) · planos5 item 3 (como é lá) · planos6 item 4 (João 3:16) · planos7 final (Jesus com as chaves)
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, TintaDefs } from "../../estilo/tintaPapel";
import { Ap, FaixaApoio, montaApoio } from "../../estilo/apoio";
import { Defs2 } from "../../estilo/v2/base";
import { AbaPagina, Cam3, camCss, FPS, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, INI, noItem, Plano, Sfx } from "./comum";
import { PLANO_CTA, PLANO_FECHO, SFX_CTA } from "./cta26";
import { APOIO_1, PLANOS_1, SFX_1 } from "./planos1";
import { APOIO_2, PLANOS_2, SFX_2 } from "./planos2";
import { APOIO_4, PLANOS_4, SFX_4 } from "./planos4";
import { APOIO_5, PLANOS_5, SFX_5 } from "./planos5";
import { APOIO_6, PLANOS_6, SFX_6 } from "./planos6";
import { APOIO_7, PLANOS_7, SFX_7 } from "./planos7";
import { DURACAO } from "./tempos";

export const QUADROS_EP26 = Math.ceil(DURACAO * FPS);
const VIRADA = 0.42;
export const PLANOS26: Plano[] = [...PLANOS_1, ...PLANOS_2, PLANO_CTA, ...PLANOS_4, ...PLANOS_5, ...PLANOS_6, ...PLANOS_7, PLANO_FECHO].sort((x, y) => x.de - y.de);
const PLANOS = PLANOS26;
export const SFX26: Sfx[] = [...SFX_1, ...SFX_2, ...SFX_CTA, ...SFX_4, ...SFX_5, ...SFX_6, ...SFX_7];
const APOIO = montaApoio(([...APOIO_1, ...APOIO_2, ...APOIO_4, ...APOIO_5, ...APOIO_6, ...APOIO_7] as Ap[]).sort((x, y) => x.t - y.t), [INI.i1, INI.cta, INI.i2, INI.i3, INI.i4, INI.final, INI.fecho]);
const ITENS = [{ t: INI.i1, txt: "QUEM MANDA LÁ" }, { t: INI.i2, txt: "PRA QUEM FOI FEITO" }, { t: INI.i3, txt: "COMO É LÁ" }, { t: INI.i4, txt: "A DE JOÃO 3:16" }];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  let n = -1; ITENS.forEach((x, i) => { if (a >= x.t) n = i; });
  const on = noItem(a) && n >= 0;
  return (
    <H>
      {!(a >= INI.cta && a < INI.i2) && a < INI.fecho && <FaixaApoio a={a} lista={APOIO} />}
      {on && <Letreiro key={n} n={n + 1} texto={ITENS[n].txt} de={q(ITENS[n].t + 0.05)} />}
      {on && <g filter="url(#tinta)"><path d="M56 160 L276 157 L279 214 L59 217 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4.5} strokeLinejoin="round" />{ITENS.map((x, i) => { const k = i <= n ? mola(a, x.t + 0.1, { damping: 9, stiffness: 260 }) : 0; return <circle key={i} cx={92 + i * 50} cy={187} r={i <= n ? 15 * interpolate(k, [0, 1], [1.8, 1]) : 14} fill={i < n ? COR.salvia2 : i === n ? COR.verm : COR.papel} stroke={COR.tinta} strokeWidth={4} />; })}</g>}
    </H>
  );
};
const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 960, 540] as Cam3), filtro = p.filtro?.(a);
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...camCss(cam, p.tremor ? p.tremor(a) : [0, 0]), ...(filtro ? { filter: filtro } : {}) }}>{p.cena(a)}</div>
      {p.hud && <AbsoluteFill>{p.hud(a)}</AbsoluteFill>}
    </AbsoluteFill>
  );
};
export const Ep26: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a + 1e-6) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO, virando = p.virada && i > 0 && a - p.de < VIRADA;
  const prog = virando ? ir(a, p.de, p.de + VIRADA, 0, 1, Easing.inOut(Easing.cubic)) : 1, borda = 1920 * (1 - prog) + 40;
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
      <Cena p={p} a={a} ate={ate} />
      {virando && <><AbsoluteFill style={{ clipPath: `polygon(0 0, ${borda + 26}px 0, ${borda - 26}px 100%, 0 100%)` }}><Cena p={PLANOS[i - 1]} a={a} ate={p.de} /></AbsoluteFill><AbaPagina x={borda} w={220 * Math.sin(Math.PI * prog) + 20} /></>}
      <Hud a={a} />
      <F n="papelTopo" style={{ mixBlendMode: "multiply" }} /><F n="fibra" />
      {!semAudio && <Audio src={staticFile("episodios/26-como-e-o-inferno/mix.wav")} />}
    </AbsoluteFill>
  );
};
