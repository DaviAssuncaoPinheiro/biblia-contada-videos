// Curto 10 — Matusalém (vertical 1080x1920). Montagem: câmera, dissolução entre planos, legenda palavra por palavra, papel e áudio.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Placa } from "../25-quem-ja-morreu/kit25";
import { Papel } from "../../stories/01-site/comum";
import { Cam, FPS, L, Plano, suave, W } from "./comum";
import { PLANOS, SFX } from "./cenas";
export { QUADROS } from "./comum";
export { PLANOS, SFX };

/** números por extenso viram algarismo na legenda: [bloco, 1ª palavra, quantas palavras, texto] */
const NUM: [string, string, number, string][] = [["A1", "novecentos", 5, "969"], ["A2", "mil,", 1, "1000"], ["B1", "cento", 5, "187"], ["B2", "Cento", 5, "182"], ["B3", "seiscentos", 1, "600"], ["B4", "Novecentos", 5, "969"]];
type Pal = { t: string; de: number; ate: number; bl: string };
const PAL: Pal[] = []; for (let i = 0; i < W.words.length; i++) { const p = W.words[i], n = NUM.find((x) => x[0] === p.block && x[1] === p.text); if (n) { PAL.push({ t: n[3], de: p.start, ate: W.words[i + n[2] - 1].end, bl: p.block }); i += n[2] - 1; } else PAL.push({ t: p.text, de: p.start, ate: p.end, bl: p.block }); }
const GRUPOS: Pal[][] = []; { let g: Pal[] = []; PAL.forEach((p, i) => { g.push(p); const px = PAL[i + 1], letras = g.reduce((z, x) => z + x.t.length + 1, 0); if (!px || px.bl !== p.bl || /[.,:?!]$/.test(p.t) || g.length >= 4 || letras + px.t.length > 17) { GRUPOS.push(g); g = []; } }); }
const Legenda: React.FC<{ a: number }> = ({ a }) => {
  if (a >= PLANOS[PLANOS.length - 1].de) return null;
  const i = GRUPOS.findIndex((g, k) => a >= g[0].de - 0.04 && a < (GRUPOS[k + 1]?.[0].de ?? W.total + 1) - 0.04), g = GRUPOS[i]; if (!g) return null;
  const txt = g.map((p) => p.t).join(" "), tam = Math.min(104, 1660 / Math.max(9, txt.length));
  return <text x={540} y={1500} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} stroke={L} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round" letterSpacing={1}>
    {g.map((p, k) => { const on = a >= p.de - 0.04 && a < (g[k + 1]?.de ?? p.ate + 9) - 0.04; return <tspan key={k} fill={on ? "#ffd84a" : "#ffffff"}>{(k ? " " : "") + p.t.replace(/[.,:]$/, "").toUpperCase()}</tspan>; })}</text>;
};
const css = ([z, x, y]: Cam): React.CSSProperties => { const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z); return { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" }; };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Cena: React.FC<{ p: Plano; a: number; op?: number }> = ({ p, a, op = 1 }) => <AbsoluteFill style={{ opacity: op, overflow: "hidden", background: COR.papel }}><div style={css(p.cam?.(a) ?? [1, 540, 960])}><Svg>{p.cena(a)}</Svg></div><Svg>{p.hud?.(a)}</Svg></AbsoluteFill>;
export const Quadro10: React.FC<{ a: number; legenda?: boolean }> = ({ a, legenda = true }) => {
  let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a + 1e-6) i++;
  const p = PLANOS[i], kx = i && p.xf ? suave(a, p.de, p.de + p.xf) : 1;
  return <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>{kx < 1 && <Cena p={PLANOS[i - 1]} a={a} />}<Cena p={p} a={a} op={kx} />{legenda && <Svg><Legenda a={a} /></Svg>}<Papel /></AbsoluteFill>;
};
export const Matusalem10: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => { const a = useCurrentFrame() / FPS; return <AbsoluteFill><Quadro10 a={a} />{!semAudio && <Audio src={staticFile("episodios/curto-10-matusalem/mix.wav")} />}</AbsoluteFill>; };
/** capa: cena do gancho mais baixa, título dentro do corte 3:4 da grade */
export const CapaMatusalem10: React.FC = () => <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg><Svg><g transform="translate(0 150)">{PLANOS[0].cena(0.5)}</g><Placa x={540} y={425} w={800} linhas={[["O HOMEM QUE VIVEU", 88], ["*969* ANOS", 190]]} rot={-1.5} /></Svg><Papel /></AbsoluteFill>;
