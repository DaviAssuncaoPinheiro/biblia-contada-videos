// Ep. 18 — "Ansiedade é falta de fé? Não." (horizontal 1920x1080, 30 fps, 2:09). ESTILO MASCOTE v2 + papel/letreiros do Tinta e Papel.
// Planos: planos1 (gancho H1–H4), planos2 (item 1 "NÃO FINGE": Davi + mãe no banheiro), planos3 (pausa EU QUERO P1–P4 + item 2 "VEM CANSADO" + comentário M1),
// planos4 (item 3 "ENTREGA": Paulo preso + soldado + paz de sentinela), planos5 (objeção do espinho + fecho).
// Decupagem: claude/roteiro-18-ansiedade-falta-de-fe.md. Elenco: elenco.tsx · cenários: cenarios.tsx · folhas de modelo: folhas.tsx.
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

export const DURACAO18 = DURACAO;
export const QUADROS_EP18 = Math.ceil(DURACAO18 * FPS);
const VIRADA = 0.5;

export const PLANOS18: Plano[] = [...PLANOS1, ...PLANOS2, ...PLANOS3, ...PLANOS4, ...PLANOS5].sort((x, y) => x.de - y.de);
const PLANOS = PLANOS18;

export const APOIO18 = montaApoio([...APOIO_1, ...APOIO_2, ...APOIO_3, ...APOIO_4, ...APOIO_5].sort((x, y) => x.t - y.t), PLANOS.filter((p) => p.virada).map((p) => p.de));
if (APOIO18.length) APOIO18[APOIO18.length - 1].ate = Math.min(APOIO18[APOIO18.length - 1].ate, DURACAO + 1);

const ITENS = [
  { n: "1", txt: "NÃO FINGE", de: T.I1a, ate: T.P1 - 0.15 },
  { n: "2", txt: "VEM CANSADO", de: T.I2a, ate: T.M1 - 0.15 },
  { n: "3", txt: "ENTREGA", de: T.I3a, ate: T.F1 - 0.15 },
];
const ACENDE = [...ACENDE1, ...ACENDE2, ...ACENDE3, ...ACENDE4, ...ACENDE5].sort((x, y) => x - y);

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const feitos = ACENDE.filter((t) => a >= t).length;
  const ult = ACENDE[Math.max(0, feitos - 1)] ?? 0;
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  return (
    <H>
      <FaixaApoio a={a} lista={APOIO18} />
      {it && comHud(a) && <Letreiro key={it.n} n={it.n} texto={it.txt} de={q(it.de)} />}
      {comHud(a) && (
        <g transform="translate(40 198) scale(1.15) translate(-44 -170)">
          <Rastreador total={3} feitos={feitos} rotulo="3 coisas que Deus faz com o ansioso" acendeEm={q(ult)} />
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

/** monta o vídeo a partir de uma lista de planos (o episódio passa todos; os testes de cada parte passam só os seus) */
export const Montagem18: React.FC<{ planos: Plano[]; semAudio?: boolean; hud?: boolean }> = ({ planos, semAudio, hud = true }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < planos.length && planos[i + 1].de <= a) i++;
  const p = planos[i], ate = planos[i + 1]?.de ?? DURACAO18;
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
      {!semAudio && <Audio src={staticFile("episodios/18-ansiedade-falta-de-fe/mix.wav")} />}
    </AbsoluteFill>
  );
};

export const Ep18: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <Montagem18 planos={PLANOS} semAudio={semAudio} />;

/** início de cada plano (para folhas de contato) */
export const INICIOS18 = PLANOS.map((p) => p.de);

/** composições de teste por parte (componente fixo: funções não passam por defaultProps) */
const parte = (pl: Plano[]): React.FC => () => <Montagem18 planos={[...pl].sort((x, y) => x.de - y.de)} semAudio />;
export const PARTES18: React.FC[] = [PLANOS1, PLANOS2, PLANOS3, PLANOS4, PLANOS5].map(parte);
