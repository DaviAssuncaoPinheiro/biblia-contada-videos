// Ep. 23 — "É pecado ou não? 10 perguntas que crente tem vergonha de fazer" · horizontal 1920x1080, 30 fps, Estilo Mascote v2.
// Formato QUIZ: a tia carimba PECADO em tudo; a Bíblia dá o veredito (carimbo grande); o espectador palpita (HUD "E AÍ?").
// Planos: planos1 (gancho H1–H4 + quadro 0), planos2 (Q1 cerveja, Q2 palavrão), planos3 (Q3 raiva, Q4 horóscopo),
// planos4 (Q5 remédio), CTA depois da pergunta 1 (cta23.tsx: a ovelha mostra o app no celular), planos5 ("Agora" + Q6 morar junto, Q7 dúvida),
// planos6 (Q8 culto, Q9 dívida), planos7 (objeção + Q10 bet + final + loop).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COR, FONTE, Letreiro, TintaDefs } from "../../estilo/tintaPapel";
import { Ap, FaixaApoio, montaApoio } from "../../estilo/apoio";
import { Defs2 } from "../../estilo/v2/base";
import { AbaPagina, Cam3, camCss, FPS, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { F, H, noItem, noPalpite, PALPITE, Plano, T_CTA, T_FIM_CTA, T_VER } from "./comum";
import { cenaCta23 } from "./cta23";
import { PERGUNTAS, VER } from "./quiz";
import { APOIO_1, PLANOS_1 } from "./planos1";
import { APOIO_2, PLANOS_2 } from "./planos2";
import { APOIO_3, PLANOS_3 } from "./planos3";
import { APOIO_4, PLANOS_4 } from "./planos4";
import { APOIO_5, PLANOS_5 } from "./planos5";
import { APOIO_6, PLANOS_6 } from "./planos6";
import { APOIO_7, PLANOS_7 } from "./planos7";
import { DURACAO, T } from "./tempos";

export const DURACAO23 = DURACAO;
export const QUADROS_EP23 = Math.ceil(DURACAO23 * FPS);
const VIRADA = 0.5;

const PLANO_CTA: Plano = { de: T_CTA, cam: () => [1, 960, 540], cena: (a) => cenaCta23(a) };
export const PLANOS23: Plano[] = [...PLANOS_1, ...PLANOS_2, ...PLANOS_3, ...PLANOS_4, PLANO_CTA, ...PLANOS_5, ...PLANOS_6, ...PLANOS_7].sort((x, y) => x.de - y.de);
const PLANOS = PLANOS23;

const APOIO_TUDO: Ap[] = [...APOIO_1, ...APOIO_2, ...APOIO_3, ...APOIO_4, ...APOIO_5, ...APOIO_6, ...APOIO_7].sort((x, y) => x.t - y.t);
export const APOIO23 = montaApoio(APOIO_TUDO, PLANOS.filter((p) => p.virada).map((p) => p.de));

/** pergunta em curso (1..10) para o letreiro: do "Um:" até a próxima pergunta */
const perguntaEm = (a: number) => {
  let n = 0;
  for (let i = 1; i <= 10; i++) if (a >= T[`Q${i}`] - 0.15) n = i;
  return n;
};

/** placar: 10 bolinhas que pintam com a cor do veredito (vermelho = pecado, verde = não é, ocre = depende) */
const Placar: React.FC<{ a: number }> = ({ a }) => {
  const x0 = 96, y = 214;
  return (
    <g filter="url(#tinta)">
      <path d={`M${x0 - 52} ${y - 40} L${x0 + 9 * 46 + 34} ${y - 44} L${x0 + 9 * 46 + 38} ${y + 36} L${x0 - 48} ${y + 40} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4.5} strokeLinejoin="round" />
      {PERGUNTAS.map((p, i) => {
        const t = T_VER[i + 1];
        const feito = a >= t;
        const k = feito ? mola(a, t, { damping: 9, stiffness: 260 }) : 0;
        const atual = !feito && a >= T[`Q${i + 1}`] - 0.15;
        const r = 15 * (feito ? interpolate(k, [0, 1], [1.8, 1]) : atual ? 1 + 0.12 * Math.sin(a * 9) : 1);
        return (
          <g key={i}>
            <circle cx={x0 + i * 46} cy={y} r={r} fill={feito ? VER[p.v].cor : COR.papelClaro} stroke={COR.tinta} strokeWidth={atual ? 5 : 3.5} />
            {feito && <text x={x0 + i * 46} y={y + 7} fontFamily={FONTE.titulo} fontSize={19} fill="#fffaf0" textAnchor="middle">{p.v === "PECADO" ? "P" : p.v === "NAO" ? "✓" : "~"}</text>}
          </g>
        );
      })}
    </g>
  );
};

/** palpite: "E AÍ?" + dois botões que piscam alternados + anel de contagem (no lugar da faixa) */
const Palpite: React.FC<{ a: number }> = ({ a }) => {
  const p = (PALPITE.slice(1) as [number, number][]).find((x) => a >= x[0] && a < x[1]);
  if (!p) return null;
  const k = mola(a, p[0], { damping: 12, stiffness: 260 });
  const prog = Math.min(1, (a - p[0]) / (p[1] - p[0]));
  const alt = Math.floor((a - p[0]) * 6) % 2;
  const sai = interpolate(a, [p[1] - 0.12, p[1]], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const Botao = ({ x, txt, cor, on }: { x: number; txt: string; cor: string; on: boolean }) => (
    <g transform={`translate(${x} 0) scale(${on ? 1.08 : 0.96})`}>
      <rect x={-170} y={-46} width={340} height={92} rx={46} fill={on ? cor : COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
      <text x={0} y={18} fontFamily={FONTE.titulo} fontSize={52} fill={on ? "#fffaf0" : cor} textAnchor="middle" letterSpacing={2}>{txt}</text>
    </g>
  );
  return (
    <g transform={`translate(960 ${990 + (1 - k) * 120})`} opacity={sai} filter="url(#tinta)">
      <Botao x={-330} txt="É PECADO" cor={VER.PECADO.cor} on={alt === 0} />
      <Botao x={330} txt="NÃO É" cor={VER.NAO.cor} on={alt === 1} />
      <circle cx={0} cy={0} r={62} fill={COR.tinta} />
      <circle cx={0} cy={0} r={52} fill="none" stroke="#fffaf0" strokeWidth={8} strokeDasharray={2 * Math.PI * 52} strokeDashoffset={2 * Math.PI * 52 * prog} transform="rotate(-90)" />
      <text x={0} y={16} fontFamily={FONTE.titulo} fontSize={44} fill="#fffaf0" textAnchor="middle">E AÍ?</text>
    </g>
  );
};

const Hud: React.FC<{ a: number }> = ({ a }) => {
  const n = perguntaEm(a);
  const P = n ? PERGUNTAS[n - 1] : undefined;
  return (
    <H>
      {!noPalpite(a) && !(a >= T_CTA && a < T_FIM_CTA) && <FaixaApoio a={a} lista={APOIO23} />}
      <Palpite a={a} />
      {noItem(a) && P && <Letreiro key={P.curto} n={P.n} texto={P.curto} de={q(T[`Q${n}`] - 0.1)} />}
      {noItem(a) && <Placar a={a} />}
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

export const Ep23: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO23;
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
      {!semAudio && <Audio src={staticFile("episodios/23-e-pecado-ou-nao/mix.wav")} />}
    </AbsoluteFill>
  );
};
