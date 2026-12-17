// Ep. 19 — "Tem um pecado que Deus NÃO perdoa" (horizontal 1920x1080, 30 fps, ~91 s). TINTA E PAPEL v1 (o visual dos 4 hits).
// Planos: planos1 (gancho H1–H4), planos2 (item 1 "DEUS PERDOA QUASE TUDO": Mt 12:31 + Pedro/Paulo/Davi + "menos um"),
// planos3 (pausa EU QUERO P1–P3 com prints reais do app), planos4 (item 2 "O QUE É": cego e mudo curado, fariseus, Belzebu),
// planos5 (item 3 "O QUE NÃO É" + fecho: o medo é a prova, o carimbo NÃO no papel lacrado, avião pra quem vive com medo).
// Decupagem: claude/roteiro-19-pecado-que-deus-nao-perdoa.md. Peças compartilhadas: elenco.tsx.
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { FaixaApoio, montaApoio } from "../../estilo/apoio";
import { Defs2 } from "../../estilo/v2/base";
import { AbaPagina, Cam3, camCss, FPS, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { comHud, F, H, Plano } from "./comum";
import { ACENDE1, APOIO_1, PLANOS1 } from "./planos1";
import { ACENDE2, APOIO_2, PLANOS2 } from "./planos2";
import { ACENDE3, APOIO_3, PLANOS3 } from "./planos3";
import { ACENDE4, APOIO_4, PLANOS4 } from "./planos4";
import { ACENDE5, APOIO_5, PLANOS5 } from "./planos5";
import { DURACAO, T } from "./tempos";

export const DURACAO19 = DURACAO;
export const QUADROS_EP19 = Math.ceil(DURACAO19 * FPS);
const VIRADA = 0.5;

export const PLANOS19: Plano[] = [...PLANOS1, ...PLANOS2, ...PLANOS3, ...PLANOS4, ...PLANOS5].sort((x, y) => x.de - y.de);
const PLANOS = PLANOS19;

export const APOIO19 = montaApoio([...APOIO_1, ...APOIO_2, ...APOIO_3, ...APOIO_4, ...APOIO_5].sort((x, y) => x.t - y.t), PLANOS.filter((p) => p.virada).map((p) => p.de));
if (APOIO19.length) APOIO19[APOIO19.length - 1].ate = Math.min(APOIO19[APOIO19.length - 1].ate, DURACAO + 1);

const ITENS = [
  { n: "1", txt: "DEUS PERDOA QUASE TUDO", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "O QUE É", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", txt: "O QUE NÃO É", de: T.I3a, ate: T.F4 - 0.15 },
];
const ACENDE = [...ACENDE1, ...ACENDE2, ...ACENDE3, ...ACENDE4, ...ACENDE5].sort((x, y) => x - y);

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)] ?? 0;
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO19} />
      {it && comHud(a) && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {comHud(a) && (
        <g transform="translate(40 198) scale(1.15) translate(-44 -170)">
          <Rastreador total={3} feitos={feitos} rotulo="o pecado que Deus não perdoa" acendeEm={q(ult)} />
        </g>
      )}
    </H>
  );
};

const VAZIO: Plano = { de: 0, cena: () => null };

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

/** monta o vídeo a partir de uma lista de planos (o episódio passa todos; os testes de cada parte passam só os seus) */
export const Montagem19: React.FC<{ planos: Plano[]; semAudio?: boolean; hud?: boolean }> = ({ planos: pl, semAudio, hud = true }) => {
  const planos = pl.length ? pl : [VAZIO];
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < planos.length && planos[i + 1].de <= a) i++;
  const p = planos[i], ate = planos[i + 1]?.de ?? DURACAO19;
  const virando = p.virada && i > 0 && a - p.de < VIRADA;
  const prog = virando ? ir(a, p.de, p.de + VIRADA, 0, 1, Easing.inOut(Easing.cubic)) : 1;
  const borda = 1920 * (1 - prog) + 40;
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
      <Cena p={p} a={a} ate={ate} />
      {virando && (
        <>
          <AbsoluteFill style={{ clipPath: `polygon(0 0, ${borda + 26}px 0, ${borda - 26}px 100%, 0 100%)` }}><Cena p={planos[i - 1]} a={a} ate={p.de} /></AbsoluteFill>
          <AbaPagina x={borda} w={220 * Math.sin(Math.PI * prog) + 20} />
        </>
      )}
      {hud && <Hud a={a} />}
      <F n="papelTopo" style={{ mixBlendMode: "multiply" }} />
      <F n="fibra" />
      {!semAudio && <Audio src={staticFile("episodios/19-pecado-que-deus-nao-perdoa/mix.wav")} />}
    </AbsoluteFill>
  );
};

export const Ep19: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem19 planos={PLANOS} semAudio={semAudio} />;

/** início de cada plano (para folhas de contato) */
export const INICIOS19 = PLANOS.map((p) => p.de);

/** composições de teste por parte (componente fixo: funções não passam por defaultProps) */
const parte = (pl: Plano[]): React.FC => () => <Montagem19 planos={[...pl].sort((x, y) => x.de - y.de)} semAudio />;
export const PARTES19: React.FC[] = [PLANOS1, PLANOS2, PLANOS3, PLANOS4, PLANOS5].map(parte);
