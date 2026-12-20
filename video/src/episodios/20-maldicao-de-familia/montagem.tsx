// Ep. 20 — montagem (motor do curto 09): câmera, cena, html, hud, legenda corrida, dissolução/flash de troca de plano, papel e áudio.
// Área segura da skill /ig-reel: nada importante acima de y=230 nem abaixo de y=1440; legenda corrida em y=1385.
// cartoon-3d-short: quase sem corte seco — plano com xfade (s) dissolve a partir do anterior; flash só onde o plano pede.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { COR, FONTE, Fundo, ir, W, T, FPS, DURACAO, TINTA, INICIO, SEGURA } from "./comum";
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
    // quebra antes de "e"/"mas"/"que" quando a frase já tem 3 palavras (evita frase que termina em conjunção)
    const conj = !!prox && cur.length >= 3 && /^(e|mas|que|pra)$/i.test(prox.text);
    if (cur.length >= 4 || conj || (pont && cur.length >= 2) || (pont && /[.:]$/.test(p.text)) || !prox) fecha();
  });
  return out.map((x, i) => ({ ...x, ate: Math.min(out[i + 1]?.de ?? Infinity, x.ate + 0.5) }));
})();
/** sem legenda corrida no CTA (o celular com "EU QUERO" já fala) */
const SEM_LEGENDA = (a: number) => a >= T.Q1 - 0.1 && a < T.I2a - 0.15;
const LegendaCorrida: React.FC<{ a: number }> = ({ a }) => {
  if (SEM_LEGENDA(a)) return null;
  // LOOP: nos últimos 0,3 s volta a 1ª frase ("ACHA QUE TUA FAMÍLIA"), igual ao quadro 0, para a legenda não piscar na volta
  const fimLoop = a >= DURACAO - 0.3;
  const x = fimLoop ? TRECHOS[0] : TRECHOS.find((t) => t.bloco !== "Q1" && a >= t.de - 0.05 && a < t.ate);
  if (!x) return null;
  const txt = x.txt.replace(/[.,:;]$/g, "").toUpperCase();
  const tam = Math.min(76, 1300 / Math.max(10, txt.length));
  // a 1ª frase já entra 100% no quadro 0 (capa/loop)
  const k = fimLoop || x === TRECHOS[0] ? 1 : Math.min(1, (a - x.de + 0.05) / 0.12);
  return (
    <text x={500} y={SEGURA.legendaY} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#ffffff" stroke={TINTA} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round"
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
  const ant = i > 0 ? PLANOS[i - 1] : null;
  const xf = p.xfade ?? 0;
  const kx = ant && xf > 0 ? ir(a, p.de, p.de + xf, 0, 1) : 1;
  const flash = xf > 0 ? 0 : ir(a, p.de, p.de + 0.12, 0.35, 0);
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      {ant && kx < 1 && <Cena p={ant} a={a} ate={p.de} />}
      <AbsoluteFill style={{ opacity: kx }}><Cena p={p} a={a} ate={ate} /></AbsoluteFill>
      {ant && kx < 1 && ant.html && <AbsoluteFill style={{ opacity: 1 - kx }}>{ant.html(a)}</AbsoluteFill>}
      {p.html?.(a)}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {ant && kx < 1 && ant.hud && <g opacity={1 - kx}>{ant.hud(a)}</g>}
        <g opacity={kx}>{p.hud?.(a)}</g>
        <LegendaCorrida a={a} />
        {i > 0 && p.flash !== false && flash > 0 && <rect width={1080} height={1920} fill="#fffaf0" opacity={flash} />}
      </svg>
      <Papel />
      {!semAudio && <Audio src={staticFile("episodios/20-maldicao-de-familia/mix.wav")} />}
    </AbsoluteFill>
  );
};

