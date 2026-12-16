// Curto 05 — montagem: câmera, cena, html, hud, legenda corrida, flash de troca de plano, papel e áudio.
// Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { COR, FONTE, Fundo, ir, W, T, FPS, DURACAO, TINTA, INICIO } from "./comum";
import type { Plano, Cam, Palavra } from "./comum";
import { Papel } from "../../stories/01-site/comum";


// ------------------------------------------------------------------ legenda corrida: frases de 3–4 palavras, brancas, sem palavra-por-palavra
type Trecho = { de: number; ate: number; txt: string; bloco: string };
const TRECHOS: Trecho[] = (() => {
  const out: Trecho[] = [];
  let cur: Palavra[] = [];
  const fecha = () => {
    if (!cur.length) return;
    out.push({ de: cur[0].start, ate: cur[cur.length - 1].end, txt: cur.map((x) => x.text).join(" "), bloco: cur[0].block });
    cur = [];
  };
  W.words.forEach((p, i) => {
    if (cur.length && cur[0].block !== p.block) fecha();
    cur.push(p);
    const pont = /[.,:;?!]$/.test(p.text);
    const prox = W.words[i + 1];
    if (cur.length >= 4 || (pont && cur.length >= 2) || (pont && /[.:]$/.test(p.text)) || !prox) fecha();
  });
  return out.map((x, i) => ({ ...x, ate: Math.min(out[i + 1]?.de ?? Infinity, x.ate + 0.5) }));
})();
/** sem legenda corrida no CTA (o cartão já fala) */
const SEM_LEGENDA = (a: number) => a >= T.V1 - 0.16 && a < T.P3 - 0.2;
const LegendaCorrida: React.FC<{ a: number }> = ({ a }) => {
  if (SEM_LEGENDA(a)) return null;
  const x = TRECHOS.find((t) => t.bloco !== "V1" && a >= t.de - 0.05 && a < t.ate);
  if (!x) return null;
  const txt = x.txt.replace(/[.,:;]$/g, "").toUpperCase();
  const tam = Math.min(78, 1500 / Math.max(10, txt.length));
  const k = Math.min(1, (a - x.de + 0.05) / 0.12);
  return (
    <text x={540} y={1530} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#ffffff" stroke={TINTA} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round"
      letterSpacing={1} opacity={k} transform={`translate(0 ${8 * (1 - k)})`}>{txt}</text>
  );
};


/** câmera vertical: zoom z em torno de (x,y) */
const camCssV = ([z, x, y]: Cam): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 540, 960] as Cam);
  const esc = p.escuro?.(a) ?? 0;
  const fundo = p.fundo ?? "nenhum";
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...camCssV(cam) }}>
        {fundo !== "nenhum" && <Fundo n={fundo} cx={p.cx ?? 1180} />}{/* ep14 pelo nome; outros com pasta: "ep15/deserto", "ep13/torre" */}
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {esc > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#1c1a2a" opacity={esc} />}
          {p.cena(a)}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/** monta o vídeo a partir de uma lista de planos (o index passa todos; os testes de cada módulo passam só os seus) */
export const Montagem: React.FC<{ planos: Plano[]; semAudio?: boolean }> = ({ planos, semAudio }) => {
  const PLANOS = [...planos].sort((x, y) => x.de - y.de);
  const a = useCurrentFrame() / FPS - INICIO;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO;
  const flash = ir(a, p.de, p.de + 0.12, 0.35, 0);
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      <Cena p={p} a={a} ate={ate} />
      {p.html?.(a)}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {p.hud?.(a)}
        <LegendaCorrida a={a} />
        {i > 0 && p.flash !== false && flash > 0 && <rect width={1080} height={1920} fill="#fffaf0" opacity={flash} />}
      </svg>
      <Papel />
      {!semAudio && <Audio src={staticFile("curtos/05-celular-na-cama/mix.wav")} />}
    </AbsoluteFill>
  );
};

