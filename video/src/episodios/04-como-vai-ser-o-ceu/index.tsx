// Episódio 4 — Como vai ser o céu (horizontal 1920x1080, 30 fps). Estilo "Tinta e Papel".
// Fundos estáticos = PNG (public/ep4/fundos, gerados por Fundos4); personagens, HUD e efeitos são desenhados ao vivo.
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { COR, Letreiro, Rastreador, TintaDefs } from "../../estilo/tintaPapel";
import { AbaPagina, F, FPS, camCss, ir, q } from "./kit";
import { PLANOS, Plano } from "./planos";
import { Apoio } from "./apoio";
import { DURACAO, T, palavra as w } from "./tempos";

export const FPS4 = FPS;
export const DURACAO4 = DURACAO + 1.6;
export const DURACAO_QUADROS4 = Math.ceil(DURACAO4 * FPS);
const VIRADA = 0.5; // s

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 960, 540] as [number, number, number]);
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...camCss(cam, p.tremor ? p.tremor(a) : [0, 0]) }}>{p.cena(a)}</div>
      {p.hud && <AbsoluteFill>{p.hud(a)}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

const ITENS: { n: string; texto: string; de: number; ate: number }[] = [
  { n: "1", texto: "NÃO É NUVEM, É TERRA", de: T.I1a, ate: T.I2a - 0.15 },
  { n: "2", texto: "UMA CIDADE QUE DESCE DO CÉU", de: T.I2a, ate: T.I3a - 0.15 },
  { n: "3", texto: "CORPO DE VERDADE", de: T.I3a, ate: T.M1 - 0.12 },
  { n: "4", texto: "O QUE NÃO VAI TER", de: T.I4a, ate: T.I5a - 0.15 },
  { n: "5", texto: "?", de: T.I5a, ate: w("I5f", "Eles") },
  { n: "5", texto: "VER O ROSTO DE DEUS", de: w("I5f", "Eles"), ate: T.F1 - 0.2 },
];
const ACENDE = [T.I1a, T.I2a, T.I3a, T.I4a, w("I5f", "verão")];

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const it = ITENS.find((x) => a >= x.de && a < x.ate);
  const feitos = ACENDE.filter((t) => a >= t).length;
  const pisca5 = a >= T.I5a && a < ACENDE[4] && Math.floor(a * 2.5) % 2 === 0;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <Apoio a={a} />
      {a >= T.H3 && it && <Letreiro key={it.texto} n={it.n} texto={it.texto} de={q(it.de)} />}
      {a >= T.H3 && <g transform="translate(44 160) scale(1.25) translate(-44 -160)"><Rastreador total={5} feitos={feitos} rotulo="5 coisas sobre o céu" acendeEm={q(ACENDE[Math.max(0, feitos - 1)] ?? T.H3)} /></g>}
      {a >= T.H3 && pisca5 && <circle cx={44 + 1.25 * (64 + 20 * 14.6 + 30 + 4 * 44 - 44)} cy={160 + 1.25 * 33} r={17} fill={COR.verm} opacity={0.6} filter="url(#tinta)" />}
    </svg>
  );
};

// Um quadro do episódio no tempo `a` (s). semHud: sem letreiros/rastreador (usado no corte vertical).
export const QuadroCeu: React.FC<{ a: number; semHud?: boolean; semPapel?: boolean }> = ({ a, semHud, semPapel }) => {
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i];
  const ate = PLANOS[i + 1]?.de ?? DURACAO4;
  const dt = a - p.de;
  const virando = p.virada && i > 0 && dt < VIRADA;
  const prog = virando ? ir(a, p.de, p.de + VIRADA, 0, 1, Easing.inOut(Easing.cubic)) : 1;
  const borda = 1920 * (1 - prog) + 40;
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <Cena p={p} a={a} ate={ate} />
      {virando && (
        <>
          <AbsoluteFill style={{ clipPath: `polygon(0 0, ${borda + 26}px 0, ${borda - 26}px 100%, 0 100%)` }}>
            <Cena p={PLANOS[i - 1]} a={a} ate={p.de} />
          </AbsoluteFill>
          <AbaPagina x={borda} w={220 * Math.sin(Math.PI * prog) + 20} />
        </>
      )}
      {!semHud && <Hud a={a} />}
      {!semPapel && (
        <>
          <F n="papelTopo" style={{ mixBlendMode: "multiply" }} />
          <F n="fibra" />
        </>
      )}
    </AbsoluteFill>
  );
};

export const Ceu4: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /></svg>
      <QuadroCeu a={f / FPS} />
      {!semAudio && <Audio src={staticFile("episodios/04-como-vai-ser-o-ceu/mix.wav")} />}
    </AbsoluteFill>
  );
};
