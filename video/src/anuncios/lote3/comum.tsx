// Anúncios do lote 3 — peças comuns no visual atual do site (papel claro, contorno marrom, letra Londrina, vermelho tijolo).
// Zona segura 9:16 (guia da Meta): conteúdo entre y 270 e 1248 e x 65 e 1015. O corte 4:5 dos vídeos é a faixa y 85–1435.
import React from "react";
import { AbsoluteFill, Audio, Img, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { FPS, clipe as clipe2, eo, f1, f3, back, c01, mix, pop, quadros, suave, tempos, trechos, type Tempos } from "../lote2/comum";
export { FPS, back, c01, eo, f1, f3, mix, pop, quadros, suave, tempos, trechos };
export type { Tempos };

export const LON = "LondrinaL3", FIG = "FigtreeL3", SERIF = "SourceSerifL3";
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("fontes do lote 3");
  const ff = (nome: string, arq: string, weight: string) => new FontFace(nome, `url(${staticFile(`anuncios/lote3/fontes/${arq}.woff2`)}) format("woff2")`, { weight }).load().then((f) => { document.fonts.add(f); });
  Promise.all([ff(LON, "LondrinaSolid-Black", "900"), ...[400, 500, 600, 700, 800, 900].map((p) => ff(FIG, `figtree-latin-${p}-normal`, String(p))), ff(SERIF, "source-serif-4-latin-400-normal", "400")])
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
/** tokens reais do site (web/app/globals.css) */
export const C = { fundo: "#f9f6f0", papel: "#ffffff", palha: "#f0e9dd", pardo: "#e0d6c6", mel: "#f7dfa8", linha: "#3b2416", tinta: "#2b1d17", tinta2: "#5b4335", verm: "#8f3427", verm2: "#74261b", ouro: "#dcaa48", certo: "#2f5a2c", certoF: "#d9e6c6", ceu: "#c5dfe6", amarelo: "#ffd75e" } as const;
export const arte = (n: string) => staticFile(`anuncios/lote3/arte/${n}`);
export const tela = (n: string) => staticFile(`anuncios/lote3/telas/${n}`);
export const clipe = (arq: string, de: number, ini = 0, vel = 1) => ({ ...clipe2(arq, de, ini, vel), pasta: "anuncios/lote3/telas" });

export const Check: React.FC<{ s?: number; cor?: string; x?: boolean }> = ({ s = 50, cor = C.certo, x }) => (
  <svg width={s} height={s} viewBox="0 0 50 50" style={{ flex: "none" }}><circle cx="25" cy="25" r="25" fill={cor} /><path d={x ? "M16 16L34 34M34 16L16 34" : "M14 26L22 34L37 18"} fill="none" stroke="#fff" strokeWidth={5.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Marca: React.FC<{ tam?: number; cor?: string }> = ({ tam = 44, cor = C.tinta }) => (
  <div style={{ display: "flex", alignItems: "center", gap: tam * 0.32, fontFamily: LON, fontSize: tam, color: cor, lineHeight: 1, whiteSpace: "nowrap" }}><Img src={arte("icone.webp")} style={{ width: tam * 1.35, height: tam * 1.35, borderRadius: tam * 0.3 }} />BÍBLIA CONTADA</div>
);
/** celular com uma captura real dentro (dy = quanto rolar a captura, em px da tela mostrada) */
export const Celular: React.FC<{ x: number; y: number; w: number; h: number; src?: string; dy?: number; rot?: number; borda?: number; raio?: number; children?: React.ReactNode; semBase?: boolean }> = ({ x, y, w, h, src, dy = 0, rot = 0, borda = 16, raio = 70, children, semBase }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: rot ? `rotate(${rot}deg)` : undefined, overflow: semBase ? "hidden" : undefined }}>
    <div style={{ boxSizing: "border-box", position: "relative", width: w, height: semBase ? h + 220 : h, border: `${borda}px solid ${C.tinta}`, borderRadius: raio, background: "#fff", overflow: "hidden", boxShadow: semBase ? undefined : `0 14px 0 rgba(59,36,22,.9)` }}>
      {src && <Img src={src} style={{ position: "absolute", left: 0, top: -dy, width: w - borda * 2, display: "block" }} />}
      {children}
    </div>
  </div>
);
/** faixa da oferta (mesma estrutura da E5, que está vendendo) */
export const FaixaOferta: React.FC<{ y: number; fim: number; v?: boolean; itens?: string[] }> = ({ y, fim, v, itens = ["66 livros explicados", "Mapa, linha do tempo e quiz", "7 dias de garantia"] }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: fim - y, background: C.tinta, borderRadius: "56px 56px 0 0" }} />
    <div style={{ position: "absolute", left: v ? 74 : 60, right: v ? 66 : 50, top: y + (v ? 26 : 50), color: "#fff", display: "flex", alignItems: "center", gap: v ? 48 : 46, fontFamily: FIG }}>
      <div style={{ whiteSpace: "nowrap" }}>
        <div style={{ display: "flex", alignItems: "flex-start" }}><span style={{ fontWeight: 900, fontSize: 68, letterSpacing: -2, marginTop: 6 }}>R$</span><span style={{ fontWeight: 900, fontSize: v ? 176 : 206, letterSpacing: -9, lineHeight: 0.86, marginLeft: 6 }}>27</span></div>
        <div style={{ fontWeight: 800, fontSize: 46, letterSpacing: -1, color: C.amarelo, marginTop: 10 }}>uma vez só</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: v ? 10 : 18, fontWeight: 700, fontSize: 43, letterSpacing: -1, whiteSpace: "nowrap" }}>
        {itens.map((t) => <div key={t} style={{ display: "flex", alignItems: "center", gap: 18 }}><Check s={v ? 46 : 50} cor={C.verm} />{t}</div>)}
      </div>
    </div>
  </>
);

// ------------------------------------------------------------------ vídeo
export const LEGENDA_Y = 1190;
type Trecho = ReturnType<typeof trechos>[number];
/** legenda de 2–4 palavras, a falada em amarelo */
export const Legenda: React.FC<{ a: number; tr: Trecho[]; esconde?: [number, number][]; y?: number }> = ({ a, tr, esconde = [], y = LEGENDA_Y }) => {
  const x = tr.find((t) => a >= t.de - 0.05 && a < t.ate - 0.05);
  if (!x || esconde.some(([i, f]) => a >= i && a < f)) return null;
  const n = x.toks.map((t) => t.txt).join(" ").length, tam = Math.min(68, 1580 / Math.max(10, n)), k = c01((a - x.de + 0.05) / 0.1);
  return (
    <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) scale(${f3(0.93 + 0.07 * k)})`, opacity: k, background: "rgba(43,29,23,0.94)", borderRadius: 24, padding: "10px 28px 14px", fontFamily: FIG, fontWeight: 800, fontSize: tam, letterSpacing: -0.8, whiteSpace: "nowrap", lineHeight: 1.1 }}>
      {x.toks.map((t, i) => <span key={i} style={{ color: a >= t.de - 0.03 && a < (x.toks[i + 1]?.de ?? x.ate) - 0.03 ? C.amarelo : "#fff" }}>{(i ? " " : "") + t.txt + (t.pont.includes("?") && !t.txt.endsWith("?") ? "?" : "")}</span>)}
    </div>
  );
};
/** título em Londrina dentro de uma folha com contorno; t<=0 já nasce na tela (quadro 0) */
export const Titulo: React.FC<{ a: number; t: number; ate: number; y?: number; tam?: number; children: React.ReactNode; fundo?: string }> = ({ a, t, ate, y = 285, tam = 96, children, fundo = C.papel }) => {
  const k = t <= 0 ? 1 - c01((a - (ate - 0.14)) / 0.14) : pop(a, t, ate);
  if (k <= 0.001) return null;
  return <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${f3(k)})`, transformOrigin: "540px 80px" }}><div style={{ background: fundo, border: `7px solid ${C.linha}`, boxShadow: `0 11px 0 ${C.linha}`, borderRadius: 34, padding: "14px 36px 16px", fontFamily: LON, fontSize: tam, lineHeight: 0.98, color: C.tinta, textAlign: "center", textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</div></div>;
};
/** chamada para o botão do anúncio */
export const Chamada: React.FC<{ a: number; t: number; ate?: number; y?: number }> = ({ a, t, ate = 1e9, y = 1160 }) => {
  const k = pop(a, t, ate);
  if (k <= 0.001) return null;
  return <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) scale(${f3(k)})`, background: C.verm, color: "#fff", border: `7px solid ${C.linha}`, boxShadow: `0 12px 0 ${C.linha}`, borderRadius: 34, padding: "20px 40px 22px", fontFamily: FIG, fontWeight: 800, fontSize: 60, letterSpacing: -1.4, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 18 }}>Toca em “Saiba mais”<svg width={52} height={52} viewBox="0 0 24 24" style={{ transform: `translateY(${f1(Math.sin((a - t) * 7.5) * 7)}px)` }}><path d="M12 3.5v16M5 12.8l7 7 7-7" stroke={C.amarelo} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;
};
/** cartão de oferta: usa as palavras do bloco O1 ("Vinte e sete reais, uma vez só. Sem mensalidade, e com sete dias de garantia.") */
export const Oferta: React.FC<{ a: number; t: Tempos }> = ({ a, t }) => {
  const { w, T } = t, kC = pop(a, T.O1 - 0.12, 1e9, 0.34);
  if (kC <= 0.001) return null;
  const p = c01((a - (w("O1", "Vinte") - 0.02)) / 0.3), kSo = eo(c01((a - w("O1", "uma") + 0.03) / 0.25)), marca = eo(c01((a - w("O1", "so") + 0.05) / 0.3));
  const item = (txt: string, tt: number, top: number) => { const k = back(c01((a - tt) / 0.28)); return <div style={{ position: "absolute", left: 76, top, display: "flex", alignItems: "center", gap: 22, opacity: c01(k * 2), transform: `translateX(${f1((1 - k) * -26)}px)` }}><Check s={58} /><span style={{ fontWeight: 800, fontSize: 52, letterSpacing: -1.3 }}>{txt}</span></div>; };
  return (
    <div style={{ position: "absolute", left: 110, top: 296, width: 860, height: 760, boxSizing: "border-box", borderRadius: 52, background: C.papel, border: `8px solid ${C.linha}`, boxShadow: `0 16px 0 ${C.linha}`, transform: `translateY(${f1((1 - kC) * 140)}px) scale(${f3(0.94 + 0.06 * kC)})`, opacity: c01(kC * 2.5), fontFamily: FIG, color: C.tinta }}>
      <div style={{ position: "absolute", left: 0, width: "100%", top: 38, display: "flex", justifyContent: "center" }}><Marca tam={46} /></div>
      <div style={{ position: "absolute", left: 0, width: "100%", top: 122, textAlign: "center", fontFamily: LON, fontSize: 80, color: C.verm, whiteSpace: "nowrap", textTransform: "uppercase" }}>Os 66 livros explicados</div>
      <div style={{ position: "absolute", left: 62, top: 246, display: "flex", alignItems: "flex-start", transform: `scale(${f3(p < 1 ? mix(1.35, 1, back(p)) : 1)})`, transformOrigin: "30% 60%", opacity: c01(p * 4) }}><span style={{ fontWeight: 900, fontSize: 92, letterSpacing: -2, marginTop: 6 }}>R$</span><span style={{ fontWeight: 900, fontSize: 252, letterSpacing: -12, lineHeight: 0.86, marginLeft: 8 }}>27</span></div>
      <div style={{ position: "absolute", left: 484, top: 312, opacity: kSo }}><div style={{ position: "absolute", left: -4, top: 52, height: 30, width: 300 * marca, background: C.mel, borderRadius: 8 }} /><div style={{ position: "relative", fontWeight: 800, fontSize: 64, letterSpacing: -1.8, whiteSpace: "nowrap" }}>uma vez só</div></div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 496, height: 4, background: C.pardo }} />
      {item("Sem mensalidade", w("O1", "Sem") - 0.05, 532)}
      {item("7 dias de garantia", w("O1", "sete", 2) - 0.05, 628)}
    </div>
  );
};
export type PropsAnuncio = { semAudio?: boolean; formato?: "9x16" | "4x5"; guia?: boolean };
export const Moldura: React.FC<PropsAnuncio & { slug: string; children: (a: number) => React.ReactNode }> = ({ formato = "9x16", semAudio, slug, guia, children }) => {
  const a = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: C.fundo }}>
      <div style={{ position: "absolute", left: 0, top: formato === "4x5" ? -85 : 0, width: 1080, height: 1920, overflow: "hidden" }}>
        {children(a)}
        {guia && <><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 269, background: "rgba(255,0,0,.25)" }} /><div style={{ position: "absolute", left: 0, top: 1248, width: 1080, height: 672, background: "rgba(255,0,0,.25)" }} /></>}
      </div>
      {!semAudio && <Audio src={staticFile(`anuncios/lote3/${slug}.wav`)} />}
    </AbsoluteFill>
  );
};
