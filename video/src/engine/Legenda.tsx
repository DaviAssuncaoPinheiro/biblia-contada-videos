// Legendas a partir dos timestamps da ElevenLabs (@remotion/captions): 2–4 palavras por vez, quebrando na pontuação,
// Montserrat ExtraBold branca com contorno escuro, palavra falada em ouro #E9B949, terço inferior centralizado.
// "Destaques": trechos que viram página própria e saem maiores (ex.: "Quatrocentos e cinquenta", "fogo", "O Senhor é Deus").
import React from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import type { Caption } from "@remotion/captions";

export type PalavraT = { text: string; start: number; end: number; block: string };
/** destaque: bloco + texto exato das palavras (sem diferenciar pontuação/caixa), ocorrência n */
export type Destaque = { bloco: string; texto: string; n?: number };

const fonte = (() => {
  if (typeof document === "undefined") return null;
  const h = delayRender("fonte Montserrat");
  const faces = [
    new FontFace("Montserrat", `url(${staticFile("fonts/montserrat-latin-800-normal.woff2")}) format("woff2")`, { weight: "800", unicodeRange: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" }),
    new FontFace("Montserrat", `url(${staticFile("fonts/montserrat-latin-ext-800-normal.woff2")}) format("woff2")`, { weight: "800", unicodeRange: "U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF" }),
  ];
  Promise.all(faces.map((f) => f.load())).then((l) => { l.forEach((f) => document.fonts.add(f)); continueRender(h); }).catch(() => continueRender(h));
  return true;
})();

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 -]/g, "").trim();
type Pagina = { tokens: Caption[]; startMs: number; endMs: number; big: boolean };

/** monta as páginas (memo por referência do array) */
const cache = new WeakMap<PalavraT[], Pagina[]>();
export const paginas = (ws: PalavraT[], ds: Destaque[]): Pagina[] => {
  const c = cache.get(ws); if (c) return c;
  const caps: (Caption & { block: string })[] = ws.map((w) => ({ text: w.text, startMs: w.start * 1000, endMs: w.end * 1000, timestampMs: w.start * 1000, confidence: 1, block: w.block }));
  // marca os destaques
  const bigIdx = new Map<number, number>(); // índice da palavra -> id do destaque
  ds.forEach((d, id) => {
    const alvo = norm(d.texto).split(/\s+/);
    let n = 0;
    for (let i = 0; i < caps.length; i++) {
      if (caps[i].block !== d.bloco) continue;
      if (alvo.every((a, j) => caps[i + j] && caps[i + j].block === d.bloco && norm(caps[i + j].text) === a)) {
        n++;
        if (n === (d.n ?? n)) for (let j = 0; j < alvo.length; j++) bigIdx.set(i + j, id * 100 + n); // cada ocorrência = página própria
      }
    }
  });
  const out: Pagina[] = [];
  let cur: Caption[] = [], curBig = -1;
  const flush = () => { if (cur.length) out.push({ tokens: cur, startMs: cur[0].startMs, endMs: cur[cur.length - 1].endMs, big: curBig >= 0 }); cur = []; curBig = -1; };
  caps.forEach((w, i) => {
    const b = bigIdx.has(i) ? bigIdx.get(i)! : -1;
    const prev = caps[i - 1];
    if (cur.length && (b !== curBig || (prev && prev.block !== w.block) || (prev && w.startMs - prev.endMs > 450))) flush();
    cur.push(w); curBig = b;
    const pont = /[.,!?:;]$/.test(w.text);
    const prox = caps[i + 1];
    const proxBig = prox ? (bigIdx.has(i + 1) ? bigIdx.get(i + 1)! : -1) : -1;
    if (b >= 0) { if (proxBig !== b) flush(); return; }
    if (cur.length >= 4 || (pont && cur.length >= 1 && (cur.length >= 2 || /[.!?]$/.test(w.text)))) flush();
    else if (cur.length >= 3 && prox && /[.,!?:;]$/.test(prox.text) === false && caps[i + 2] && /[.,!?:;]$/.test(caps[i + 2].text) && caps[i + 2].block === w.block) flush(); // evita sobrar 1 palavra
  });
  flush();
  cache.set(ws, out);
  return out;
};

export const Legenda: React.FC<{ palavras: PalavraT[]; destaques: Destaque[] }> = ({ palavras, destaques }) => {
  const frame = useCurrentFrame();
  const { fps, height, width } = useVideoConfig();
  const vert = height > width; // vertical (Shorts/Reels/TikTok): legenda no meio-baixo, maior, quebra em 2 linhas
  const ms = (frame / fps) * 1000;
  const pgs = paginas(palavras, destaques);
  const i = pgs.findIndex((p, k) => ms >= p.startMs - 60 && ms < Math.min(p.endMs + 500, pgs[k + 1] ? pgs[k + 1].startMs - 60 : Infinity));
  if (i < 0 || !fonte) return null;
  const p = pgs[i];
  const age = ms - (p.startMs - 60);
  const pop = interpolate(age, [0, 90, 170], [0.82, 1.06, 1], { extrapolateRight: "clamp" });
  const size = vert ? (p.big ? 112 : 84) : p.big ? 96 : 74;
  return (
    <AbsoluteFill style={{ justifyContent: vert ? "flex-start" : "flex-end", alignItems: "center", paddingBottom: vert ? 0 : height * 0.085, paddingTop: vert ? height * 0.64 : 0 }}>
      <div style={{ transform: `scale(${pop})`, transformOrigin: "50% 0%", textAlign: "center", maxWidth: vert ? width * 0.88 : 1820, whiteSpace: vert ? "normal" : "nowrap", lineHeight: 1.12, fontFamily: "Montserrat", fontWeight: 800, fontSize: size, letterSpacing: p.big ? 2 : 0.5 }}>
        {p.tokens.map((w, k) => {
          const on = ms >= w.startMs - 40 && (ms < w.endMs + 80 || (k === p.tokens.length - 1));
          const dito = ms >= w.startMs - 40;
          return (
            <span key={k} style={{
              color: on || (p.big && dito) ? "#E9B949" : "#FFFFFF",
              WebkitTextStroke: `${p.big ? 18 : 13}px #241726`, paintOrder: "stroke fill",
              textShadow: "0 8px 0 rgba(36,23,38,.85)", marginRight: k < p.tokens.length - 1 ? "0.26em" : 0,
              display: "inline-block", textTransform: p.big ? "uppercase" : "none",
            }}>{w.text}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
