// Ep. 16 — "4 frases que todo crente fala e NÃO estão na Bíblia (a 4ª você falou essa semana)" (horizontal 1920x1080, 30 fps).
// Planos: planos1 (gancho, item 1 "Deus ajuda quem se ajuda", comentário "eu já", venda curta),
// planos2 (item 2 "mais um anjo", item 3 "aqui se faz, aqui se paga"), planos3 (item 4 "fardo", final).
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { comHud, F, H, Plano } from "./comum";
import { ACENDE1, APOIO_1, PLANOS1 } from "./planos1";
import { ACENDE2, APOIO_2, PLANOS2 } from "./planos2";
import { ACENDE3, APOIO_3, PLANOS3 } from "./planos3";
import { DURACAO, T } from "./tempos";

export const DURACAO16 = DURACAO;
export const QUADROS_EP16 = Math.ceil(DURACAO16 * FPS);
const VIRADA = 0.5;

export const PLANOS16: Plano[] = [...PLANOS1, ...PLANOS2, ...PLANOS3];
const PLANOS = PLANOS16;

export const APOIO16 = montaApoio([...APOIO_1, ...APOIO_2, ...APOIO_3], PLANOS.filter((p) => p.virada).map((p) => p.de));
APOIO16[APOIO16.length - 1].ate = DURACAO + 1;

const ITENS = [
  { n: "1", txt: "“DEUS AJUDA QUEM SE AJUDA”", de: T.I1a, ate: T.M1 - 0.15 },
  { n: "2", txt: "“MAIS UM ANJO”", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", txt: "“AQUI SE FAZ, AQUI SE PAGA”", de: T.I3a, ate: T.I4a - 0.15 },
  { n: "4", txt: "“FARDO QUE VOCÊ AGUENTA”", de: T.I4a, ate: T.F1 - 0.15 },
];
const ACENDE = [...ACENDE1, ...ACENDE2, ...ACENDE3];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)];
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO16} />
      {it && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {comHud(a) && (
        <g transform="translate(44 160) scale(1.25) translate(-44 -160)">
          <Rastreador total={4} feitos={feitos} rotulo="4 frases que NÃO estão na Bíblia" acendeEm={q(ult)} />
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

export const Ep16: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO16;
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
      {!semAudio && <Audio src={staticFile("episodios/16-frases-que-nao-estao-na-biblia/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS16 = PLANOS.map((p) => p.de);
