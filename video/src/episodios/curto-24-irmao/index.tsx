// Curto 24 — montagem (câmera, papel, legenda corrida; a cor da legenda muda com quem fala).
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { React, COR, DURACAO, FONTE, FPS, W, ir } from "./comum";
import type { Cam, Palavra, Plano } from "./comum";
import { FESTA, FIQUEI, GANCHO } from "./cenas1";
import { BRIGA, FINAL, LOOP, RESPOSTA, VIRADA } from "./cenas2";
import { CTA } from "./cta24";

const PLANOS: Plano[] = [...GANCHO, ...FIQUEI, ...FESTA, ...BRIGA, ...VIRADA, ...CTA, ...RESPOSTA, ...FINAL, LOOP].sort((x, y) => x.de - y.de);
export const INICIOS = PLANOS.map((p) => p.de);
type Trecho = { de: number; ate: number; txt: string; b: string };
const TRECHOS: Trecho[] = (() => {
  const out: Trecho[] = []; let cur: Palavra[] = [];
  const fecha = () => { if (cur.length) out.push({ de: cur[0].start, ate: cur[cur.length - 1].end, txt: cur.map((x) => x.text).join(" "), b: cur[0].block }); cur = []; };
  W.words.forEach((p, i) => { if (cur.length && cur[0].block !== p.block) fecha(); cur.push(p); const pont = /[.,:;?!]$/.test(p.text); if (cur.length >= 4 || (pont && (cur.length >= 2 || /[.:]$/.test(p.text))) || !W.words[i + 1]) fecha(); });
  return out.map((x, i) => ({ ...x, ate: Math.min(out[i + 1]?.de ?? Infinity, x.ate + 0.5) }));
})();
const Legenda: React.FC<{ a: number; y?: number; min?: number }> = ({ a, y = 1500, min = -1 }) => { const x = TRECHOS.find((t) => t.de >= min && a >= t.de - 0.05 && a < t.ate); if (!x) return null; const txt = x.txt.replace(/[.,:;]$/g, "").toUpperCase(), k = Math.min(1, (a - x.de + 0.05) / 0.12); return <text x={520} y={y} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={Math.min(78, 1340 / Math.max(10, txt.length))} fill={x.b === "P1" ? "#c9f0b4" : /^[GABC]/.test(x.b) ? "#ffe16a" : "#fff"} stroke="#2a1b15" strokeWidth={15} paintOrder="stroke" strokeLinejoin="round" letterSpacing={1} opacity={k} transform={`translate(0 ${8 * (1 - k)})`}>{txt}</text>; };
const css = ([z, x, y]: Cam): React.CSSProperties => { const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z); return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" }; };
const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...css(p.cam ? p.cam(a, p.de, ate) : [1, 540, 960]) }}><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{p.cena(a)}</svg></div></AbsoluteFill>;
export const Irmao24: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS; let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO, ant = i > 0 ? PLANOS[i - 1] : null, kx = ant && p.xfade ? ir(a, p.de, p.de + p.xfade, 0, 1) : 1;
  return <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
    {ant && kx < 1 && <Cena p={ant} a={a} ate={p.de} />}<AbsoluteFill style={{ opacity: kx }}><Cena p={p} a={a} ate={ate} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{ant && kx < 1 && <g opacity={1 - kx}>{ant.hud?.(a)}</g>}<g opacity={kx} filter="url(#t2)">{p.hud?.(a)}</g>{!p.semLegenda && <Legenda a={a} y={p.legY} min={p.legNova ? p.de : -1} />}</svg>
    <Papel />{!semAudio && <Audio src={staticFile("episodios/curto-24-irmao/mix.wav")} />}</AbsoluteFill>;
};
