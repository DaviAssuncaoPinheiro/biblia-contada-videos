// Anúncios do lote 2 — peças comuns: tempos por palavra, legenda, cartão de oferta e chamada para o botão.
// Zona segura 9:16 (Reels): tudo que importa fica entre y 270 e y 1248 (14% de cima e 35% de baixo livres). Corte 4:5 = faixa y 85–1435.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FIG, SERIF, SITE, back, c01, eo, f1, mix, norm, suave } from "../v1-57-quilos/comum";
import { Logo, Check } from "../v1-57-quilos/site";
import type { Clipe } from "../../stories/01-site/comum";
export { FIG, SERIF, SITE, back, c01, eo, f1, mix, suave };

export const FPS = 30;
export const f3 = (n: number) => n.toFixed(3);
type Palavra = { text: string; start: number; end: number; block: string };
type Words = { total: number; blocks: { id: string; start: number; end: number; speechEnd: number }[]; words: Palavra[] };
export type Tempos = { w: (b: string, txt: string, n?: number) => number; T: Record<string, number>; dur: number; palavras: Palavra[] };
export const tempos = (raw: unknown): Tempos => {
  const W = raw as Words;
  const w = (b: string, txt: string, n = 1) => {
    const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
    if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
    return l[n - 1].start;
  };
  return { w, T: Object.fromEntries(W.blocks.map((b) => [b.id, b.start])), dur: Math.max(...W.blocks.map((b) => b.speechEnd)) + 0.6, palavras: W.words };
};
export const quadros = (t: Tempos) => Math.round(t.dur * FPS);
export const clipe = (arq: string, de: number, ini = 0, vel = 1): Clipe => ({ arq, de, ini, vel, pasta: "anuncios/lote2" });

/** 0→1 com pulinho em t; volta a 0 em ate */
export const pop = (a: number, t: number, ate = 1e9, d = 0.28) => back(c01((a - t) / d)) * (1 - c01((a - (ate - 0.14)) / 0.14));
const ent = (a: number, t: number, d = 0.25) => eo(c01((a - t) / d));

// ------------------------------------------------------------------ legenda (2–4 palavras, palavra falada em amarelo, sobre faixa escura)
type Tok = { txt: string; de: number; ate: number; bloco: string; pont: string };
const JUNTA: [string[], string][] = [
  [["cinquenta", "e", "sete"], "57"], [["sessenta", "e", "seis"], "66"], [["vinte", "e", "sete", "reais"], "R$ 27"],
  [["cinco", "mil"], "5 mil"], [["sete", "dias"], "7 dias"], [["saiba", "mais"], "“Saiba mais”"],
];
const FRACAS = new Set(["de", "da", "do", "na", "no", "num", "que", "e", "a", "o", "os", "em", "por", "com", "se", "uns", "sao", "era"]);
type Trecho = { toks: Tok[]; de: number; ate: number };
export const trechos = (ws: Palavra[]): Trecho[] => {
  const toks: Tok[] = [];
  for (let i = 0; i < ws.length; ) {
    const j = JUNTA.find(([seq]) => seq.every((s, k) => ws[i + k] && norm(ws[i + k].text) === s && ws[i + k].block === ws[i].block));
    const n = j ? j[0].length : 1, ult = ws[i + n - 1];
    toks.push({ txt: j ? j[1] : ws[i].text.replace(/[.,:;]+$/, ""), de: ws[i].start, ate: ult.end, bloco: ws[i].block, pont: (ult.text.match(/[.,:;?!]+$/) ?? [""])[0] });
    i += n;
  }
  const out: Trecho[] = []; let cur: Tok[] = [];
  const fecha = () => { if (cur.length) out.push({ toks: cur, de: cur[0].de, ate: cur[cur.length - 1].ate }); cur = []; };
  toks.forEach((t, i) => {
    if (cur.length && cur[0].bloco !== t.bloco) fecha();
    cur.push(t);
    const txt = cur.map((x) => x.txt).join(" "), prox = toks[i + 1];
    if (/[.:?!]/.test(t.pont) || (t.pont === "," && cur.length >= 2) || !prox) { fecha(); return; }
    if (cur.length >= 4 || (cur.length >= 2 && (txt + " " + prox.txt).length > 21)) {
      const ult = cur[cur.length - 1];
      if (cur.length > 1 && FRACAS.has(norm(ult.txt))) { cur.pop(); fecha(); cur.push(ult); } else fecha();
    }
  });
  return out.map((x, i) => ({ ...x, ate: Math.min(out[i + 1]?.de ?? Infinity, x.ate + 0.4) }));
};
export const LEGENDA_Y = 1188;
export const Legenda: React.FC<{ a: number; tr: Trecho[]; esconde?: [number, number][] }> = ({ a, tr, esconde = [] }) => {
  const x = tr.find((t) => a >= t.de - 0.05 && a < t.ate - 0.05);
  if (!x || esconde.some(([i, f]) => a >= i && a < f)) return null;
  const n = x.toks.map((t) => t.txt).join(" ").length;
  const tam = Math.min(66, 1560 / Math.max(10, n)), k = c01((a - x.de + 0.05) / 0.1);
  return (
    <div style={{ position: "absolute", left: 540, top: LEGENDA_Y, transform: `translate(-50%,-50%) scale(${(0.93 + 0.07 * k).toFixed(3)})`, opacity: k, background: "rgba(18,18,20,0.9)", borderRadius: 24, padding: "10px 28px 14px", fontFamily: FIG, fontWeight: 800, fontSize: tam, letterSpacing: -0.8, color: "#fff", whiteSpace: "nowrap", lineHeight: 1.1 }}>
      {x.toks.map((t, i) => {
        const fala = a >= t.de - 0.03 && a < (x.toks[i + 1]?.de ?? x.ate) - 0.03;
        return <span key={i} style={{ color: fala ? "#ffd75e" : "#fff" }}>{(i ? " " : "") + t.txt + (t.pont.includes("?") && !t.txt.endsWith("?") ? "?" : "")}</span>;
      })}
    </div>
  );
};

// ------------------------------------------------------------------ título fixo no alto (estilo texto do Instagram: caixa branca)
export const Titulo: React.FC<{ a: number; t: number; ate: number; y?: number; linhas: React.ReactNode[]; tam?: number; escuro?: boolean }> = ({ a, t, ate, y = 285, linhas, tam = 62, escuro }) => {
  const k = t <= 0 ? 1 - c01((a - (ate - 0.14)) / 0.14) : pop(a, t, ate);
  if (k <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${f3(k)})`, transformOrigin: "540px 60px" }}>
      {linhas.map((l, i) => (
        <div key={i} style={{ marginTop: i ? -8 : 0, position: "relative", zIndex: linhas.length - i, background: escuro ? SITE.tinta : "#fff", color: escuro ? "#fff" : SITE.tinta, borderRadius: 22, padding: "10px 30px 14px", fontFamily: FIG, fontWeight: 800, fontSize: tam, letterSpacing: -1.8, lineHeight: 1.08, whiteSpace: "nowrap" }}>{l}</div>
      ))}
    </div>
  );
};

// ------------------------------------------------------------------ chamada para o botão do anúncio
const SetaBaixo: React.FC<{ s?: number; cor?: string }> = ({ s = 52, cor = "#ffd75e" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 3.5v16M5 12.8l7 7 7-7" stroke={cor} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Chamada: React.FC<{ a: number; t: number; ate?: number; y?: number; preco?: boolean }> = ({ a, t, ate = 1e9, y = 1150, preco }) => {
  const k = pop(a, t, ate);
  if (k <= 0.001) return null;
  const bob = Math.sin((a - t) * 7.5) * 7;
  return (
    <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) scale(${f3(k)})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, whiteSpace: "nowrap", fontFamily: FIG }}>
      {preco && <div style={{ background: SITE.lav2, color: SITE.tinta, borderRadius: 999, padding: "10px 30px 12px", fontWeight: 800, fontSize: 40, letterSpacing: -0.8, boxShadow: "0 10px 30px rgba(20,10,60,.25)" }}>66 livros explicados · R$ 27</div>}
      <div style={{ background: SITE.roxoBotao, color: "#fff", borderRadius: 999, padding: "20px 44px 22px", fontWeight: 800, fontSize: 60, letterSpacing: -1.4, display: "flex", alignItems: "center", gap: 20, boxShadow: `0 10px 0 ${SITE.roxoBorda}, 0 26px 50px rgba(20,10,60,.35)` }}>
        Toca em “Saiba mais”<span style={{ display: "flex", transform: `translateY(${f1(bob)}px)` }}><SetaBaixo /></span>
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ cartão de oferta (O1): entra pronto e destaca cada item na hora da fala
export const Oferta: React.FC<{ a: number; t: Tempos }> = ({ a, t }) => {
  const { w, T } = t;
  const kC = pop(a, T.O1 - 0.12, 1e9, 0.34);
  if (kC <= 0.001) return null;
  const p = c01((a - (w("O1", "Vinte") - 0.02)) / 0.3), sP = p < 1 ? mix(1.35, 1, back(p)) : 1;
  const kSo = ent(a, w("O1", "uma") - 0.03), marca = ent(a, w("O1", "so") - 0.05, 0.3);
  const item = (txt: string, tt: number, top: number) => {
    const k = back(c01((a - tt) / 0.28));
    return <div style={{ position: "absolute", left: 76, top, display: "flex", alignItems: "center", gap: 22, opacity: c01(k * 2), transform: `translateX(${f1((1 - k) * -26)}px)` }}><Check s={58} /><span style={{ fontWeight: 800, fontSize: 52, letterSpacing: -1.3 }}>{txt}</span></div>;
  };
  return (
    <div style={{ position: "absolute", left: 110, top: 300, width: 860, height: 760, borderRadius: 56, background: "#fff", border: "3px solid #e4def7", boxShadow: "0 34px 80px rgba(30,18,80,0.32)", transform: `translateY(${f1((1 - kC) * 140)}px) scale(${((0.94 + 0.06 * kC) * (1 + 0.006 * Math.max(0, a - T.O1))).toFixed(5)})`, opacity: c01(kC * 2.5), fontFamily: FIG, color: SITE.tinta }}>
      <div style={{ position: "absolute", left: 0, width: "100%", top: 44, display: "flex", justifyContent: "center" }}><Logo tam={44} /></div>
      <div style={{ position: "absolute", left: 0, width: "100%", top: 126, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 66, color: SITE.roxo, letterSpacing: -1.4, whiteSpace: "nowrap" }}>os 66 livros explicados</div>
      <div style={{ position: "absolute", left: 70, top: 246, display: "flex", alignItems: "flex-start", transform: `scale(${f3(sP)})`, transformOrigin: "30% 60%", opacity: c01(p * 4) }}>
        <span style={{ fontWeight: 900, fontSize: 92, letterSpacing: -2, marginTop: 6 }}>R$</span><span style={{ fontWeight: 900, fontSize: 252, letterSpacing: -12, lineHeight: 0.86, marginLeft: 8 }}>27</span>
      </div>
      <div style={{ position: "absolute", left: 492, top: 316, opacity: kSo }}>
        <div style={{ position: "absolute", left: -4, top: 56, height: 28, width: 296 * marca, background: "#ffe08a", borderRadius: 8 }} />
        <div style={{ position: "relative", fontWeight: 800, fontSize: 64, letterSpacing: -1.8, whiteSpace: "nowrap" }}>uma vez só</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 500, height: 3, background: "#ebe6f9" }} />
      {item("Sem mensalidade", w("O1", "Sem") - 0.05, 540)}
      {item("7 dias de garantia", w("O1", "sete", 2) - 0.05, 636)}
    </div>
  );
};

// ------------------------------------------------------------------ moldura: 9:16 inteiro ou faixa 4:5
export const Moldura: React.FC<{ formato?: "9x16" | "4x5"; semAudio?: boolean; slug: string; guia?: boolean; children: (a: number) => React.ReactNode }> = ({ formato = "9x16", semAudio, slug, guia, children }) => {
  const a = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: SITE.lav3 }}>
      <div style={{ position: "absolute", left: 0, top: formato === "4x5" ? -85 : 0, width: 1080, height: 1920, overflow: "hidden" }}>
        {children(a)}
        {guia && <><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 269, background: "rgba(255,0,0,.25)" }} /><div style={{ position: "absolute", left: 0, top: 1248, width: 1080, height: 672, background: "rgba(255,0,0,.25)" }} /></>}
      </div>
      {!semAudio && <Audio src={staticFile(`anuncios/lote2/${slug}.wav`)} />}
    </AbsoluteFill>
  );
};
