// Curto 18 — montagem (câmera, papel, legenda corrida branca) no molde do curto 09.
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { React, COR, DURACAO, FONTE, FPS, T, VERM, W, ir } from "./comum";
import type { Cam, Palavra, Plano } from "./comum";
import { GANCHO_PLANOS, ITEM1, ITEM2 } from "./cenas1";
import { CTA, FIM_LOOP, ITEM3, LOOP } from "./cenas2";
import { Placa } from "./pecas";

const PLANOS: Plano[] = [...GANCHO_PLANOS, ...ITEM1, ...ITEM2, ...CTA, ...ITEM3, { ...LOOP, semLegenda: true, hud: () => <Placa a={9} de={0} ja x={480} y={452} linhas={[{ t: "3 JEITOS DE", tam: 104 }, { t: "ESTRAGAR", tam: 168, cor: VERM }, { t: "UM FILHO", tam: 104 }]} /> }].sort((x, y) => x.de - y.de);
export const INICIOS = PLANOS.map((p) => p.de);
type Trecho = { de: number; ate: number; txt: string };
const TRECHOS: Trecho[] = (() => {
  const out: Trecho[] = []; let cur: Palavra[] = [];
  const fecha = () => { if (cur.length) out.push({ de: cur[0].start, ate: cur[cur.length - 1].end, txt: cur.map((x) => x.text).join(" ") }); cur = []; };
  W.words.forEach((p, i) => { if (cur.length && cur[0].block !== p.block) fecha(); cur.push(p); const pont = /[.,:;?!]$/.test(p.text); if (cur.length >= 4 || (pont && (cur.length >= 2 || /[.:]$/.test(p.text))) || !W.words[i + 1]) fecha(); });
  return out.map((x, i) => ({ ...x, ate: Math.min(out[i + 1]?.de ?? Infinity, x.ate + 0.5) }));
})();
const Legenda: React.FC<{ a: number }> = ({ a }) => { const x = a >= FIM_LOOP + 0.1 ? TRECHOS[0] : TRECHOS.find((t) => a >= t.de - 0.05 && a < t.ate && !(t.de > T.Q1 + 2 && t.de < T.C1 - 0.02)); if (!x) return null; const txt = x.txt.replace(/[.,:;]$/g, "").toUpperCase(), k = x === TRECHOS[0] ? 1 : Math.min(1, (a - x.de + 0.05) / 0.12); return <text x={490} y={1412} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={Math.min(78, 1340 / Math.max(10, txt.length))} fill="#fff" stroke="#2a1b15" strokeWidth={15} paintOrder="stroke" strokeLinejoin="round" letterSpacing={1} opacity={k} transform={`translate(0 ${8 * (1 - k)})`}>{txt}</text>; };
const css = ([z, x, y]: Cam): React.CSSProperties => { const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z); return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" }; };
const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...css(p.cam ? p.cam(a, p.de, ate) : [1, 540, 960]) }}><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{p.cena(a)}</svg></div></AbsoluteFill>;
export const Preferido18: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS; let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO, ant = i > 0 ? PLANOS[i - 1] : null, kx = ant && p.xfade ? ir(a, p.de, p.de + p.xfade, 0, 1) : 1;
  return <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
    {ant && kx < 1 && <Cena p={ant} a={a} ate={p.de} />}<AbsoluteFill style={{ opacity: kx }}><Cena p={p} a={a} ate={ate} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{ant && kx < 1 && <g opacity={1 - kx}>{ant.hud?.(a)}</g>}<g opacity={kx} filter="url(#t2)">{p.hud?.(a)}</g>{(!p.semLegenda || a >= FIM_LOOP + 0.1) && <Legenda a={a} />}</svg>
    <Papel />{!semAudio && <Audio src={staticFile("episodios/curto-18-preferido/mix.wav")} />}</AbsoluteFill>;
};
