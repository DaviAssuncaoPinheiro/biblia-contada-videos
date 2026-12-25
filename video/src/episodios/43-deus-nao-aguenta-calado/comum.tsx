// Ep. 43 — tempos da voz, curvas de movimento, câmera, legenda e textos. Tela 1920x1080; o mundo usa as mesmas coordenadas e a câmera olha pra (x, y).
import React from "react";
import { Easing } from "remotion";
import words from "../../../episodios/43-deus-nao-aguenta-calado/audio/words.json";
import { FONTE12 } from "../curto-12-jaco/palco";
import { rn } from "../curto-12-jaco/luta";
export { FONTE12, rn };
export const TINTA = "#2b1520";
export type Pt = [number, number];
type Pal = { text: string; start: number; end: number; block: string };
export const W = words as unknown as { total: number; blocks: { id: string; start: number; end: number; speechStart: number; speechEnd: number }[]; words: Pal[] };
export const FPS = 30, QUADROS = Math.round(W.total * FPS), FIM = W.total;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "");
const ach = (b: string, t: string, n: number) => { const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(t)); if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${t} ${n}`); return l[n - 1]; };
/** começo e fim da n-ésima vez que a palavra aparece no bloco */
export const w = (b: string, t: string, n = 1) => ach(b, t, n).start;
export const wf = (b: string, t: string, n = 1) => ach(b, t, n).end;
export const B = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const BF = Object.fromEntries(W.blocks.map((b) => [b.id, b.speechEnd])) as Record<string, number>;
/** corte no quadro, um tiquinho antes da palavra */
export const C = (t: number) => Math.max(0, Math.round((t - 0.06) * FPS) / FPS);
export const s_ = Math.sin, c01 = (x: number) => Math.max(0, Math.min(1, x)), k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0)), lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const suave = (a: number, t0: number, t1: number) => Easing.inOut(Easing.cubic)(k01(a, t0, t1));
export const sai = (a: number, t0: number, t1: number) => Easing.out(Easing.cubic)(k01(a, t0, t1));
export const entra = (a: number, t0: number, t1: number) => Easing.in(Easing.quad)(k01(a, t0, t1));
export const salta = (a: number, t0: number, dur = 0.3, sobra = 1.7) => (a < t0 ? 0 : Easing.out(Easing.back(sobra))(k01(a, t0, t0 + dur)));
export const pulo = (a: number, t0: number, alt = 40, dur = 0.42) => { const k = k01(a, t0, t0 + dur); return alt * 4 * k * (1 - k); };
export const baque = (a: number, t0: number, d = 0.4) => (a < t0 || a > t0 + d ? 0 : Math.pow(Math.max(0, 1 - (a - t0) / d), 1.7));
/** cai de `h` até 0, bate no chão em t0+d e quica um pouco */
export const cai = (a: number, t0: number, h = 700, d = 0.32) => { const k = k01(a, t0, t0 + d); return k < 1 ? -h * (1 - k * k) : -pulo(a, t0 + d, h * 0.045, 0.22); };
export const mix = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
/** boca (0..1) enquanto um dos blocos está sendo falado */
export const boca = (a: number, ...bs: string[]) => { const x = W.words.find((p) => bs.includes(p.block) && a >= p.start && a <= p.end); return x ? 0.25 + 0.6 * Math.abs(s_((a - x.start) * 15)) : 0; };
export const J = { stroke: TINTA, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------- câmera ----------
export type Cam = { x: number; y: number; z: number; r?: number };
export const entre = (p: Cam, q: Cam, k: number): Cam => ({ x: lerp(p.x, q.x, k), y: lerp(p.y, q.y, k), z: lerp(p.z, q.z, k), r: lerp(p.r ?? 0, q.r ?? 0, k) });
/** `prof` 0 = fundo parado, 1 = junto com a câmera (paralaxe) */
export const camT = (c: Cam, prof = 1, tr: Pt = [0, 0]) => { const z = 1 + (c.z - 1) * (0.35 + 0.65 * prof); return `translate(${(960 + tr[0]).toFixed(1)} ${(540 + tr[1]).toFixed(1)}) rotate(${((c.r ?? 0) * prof).toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-960 - (c.x - 960) * prof).toFixed(1)} ${(-540 - (c.y - 540) * prof).toFixed(1)})`; };
export const Palco: React.FC<{ a: number; cam?: Cam; tremor?: number; fundo?: React.ReactNode; meio?: React.ReactNode; frente?: React.ReactNode; children?: React.ReactNode }> = ({ a, cam = { x: 960, y: 540, z: 1 }, tremor = 0, fundo, meio, frente, children }) => { const f = Math.round(a * 30), tr: Pt = [s_(f * 2.4) * tremor, Math.cos(f * 3.1) * tremor]; return <g>{fundo && <g transform={camT(cam, 0.3, tr)}>{fundo}</g>}{meio && <g transform={camT(cam, 0.65, tr)}>{meio}</g>}<g transform={camT(cam, 1, tr)}>{children}</g>{frente && <g transform={camT(cam, 1.45, tr)}>{frente}</g>}</g>; };

// ---------- textos ----------
const larg = (t: string, tam: number) => t.length * tam * 0.47;
/** letreiro de impacto (tinta grossa + sombra vermelha). Nunca passa da borda. */
export const Letreiro: React.FC<{ a: number; de: number; ate: number; txt: string; x?: number; y: number; tam: number; cor?: string; rot?: number; seco?: boolean; sombra?: string }> = ({ a, de, ate, txt, x = 960, y, tam, cor = "#fff8e6", rot = -2, seco, sombra = "#c8301f" }) => { if (a < de || a > ate) return null; const lim = Math.min(1, (2 * Math.min(x, 1920 - x) - 110) / larg(txt, tam)), t = tam * lim, e = seco && a < de + 0.4 ? 1 : 0.55 + 0.45 * salta(a, de, 0.24, 2.2), o = 1 - k01(a, ate - 0.1, ate), st = { fontFamily: FONTE12, fontSize: t, textAnchor: "middle", letterSpacing: 2 } as const;
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${e.toFixed(3)})`}><text {...st} x={t * 0.045} y={t * 0.085} fill={sombra} stroke={sombra} strokeWidth={t * 0.2} strokeLinejoin="round">{txt}</text><text {...st} fill={cor} stroke={TINTA} strokeWidth={t * 0.17} paintOrder="stroke" strokeLinejoin="round">{txt}</text></g>; };
/** texto simples com contorno */
export const Txt: React.FC<{ x: number; y: number; t: string; tam: number; cor?: string; ctn?: string; esp?: number; r?: number; anc?: "middle" | "start" | "end"; o?: number }> = ({ x, y, t, tam, cor = TINTA, ctn, esp = 0.16, r = 0, anc = "middle", o = 1 }) => <text transform={`translate(${x} ${y}) rotate(${r})`} textAnchor={anc} fontFamily={FONTE12} fontSize={tam} letterSpacing={1} fill={cor} opacity={o} {...(ctn ? { stroke: ctn, strokeWidth: tam * esp, paintOrder: "stroke", strokeLinejoin: "round" as const } : { stroke: "none" })}>{t}</text>;
/** balão de fala/pensamento; linhas com * ficam vermelhas */
export const Balao: React.FC<{ x: number; y: number; w: number; h: number; txt?: string[]; tam?: number; ponta: Pt; s: number; rot?: number; pensa?: boolean; cor?: string; children?: React.ReactNode }> = ({ x, y, w: L, h, txt = [], tam = 70, ponta, s, rot = 0, pensa, cor = "#fffdf6", children }) => { if (s <= 0.01) return null; tam = Math.min(tam, ...txt.map((t) => (L - 80) / (t.length * 0.47))); const px = ponta[0] - x, py = ponta[1] - y, r = Math.min(h * 0.46, 90), d = `M${-L / 2 + r} ${-h / 2}H${L / 2 - r}Q${L / 2} ${-h / 2} ${L / 2} ${-h / 2 + r}V${h / 2 - r}Q${L / 2} ${h / 2} ${L / 2 - r} ${h / 2}H${-L / 2 + r}Q${-L / 2} ${h / 2} ${-L / 2} ${h / 2 - r}V${-h / 2 + r}Q${-L / 2} ${-h / 2} ${-L / 2 + r} ${-h / 2}Z`; const u = Math.hypot(px, py) || 1, nx = -py / u, ny = px / u, bx = Math.max(-L * 0.3, Math.min(L * 0.3, px * 0.35)), by = Math.sign(py) * h * 0.36, b = 36, cauda = `M${bx + nx * b} ${by + ny * b}Q${lerp(bx, px, 0.6) + nx * 8} ${lerp(by, py, 0.6) + ny * 8} ${px} ${py}Q${lerp(bx, px, 0.5) - nx * 14} ${lerp(by, py, 0.5) - ny * 14} ${bx - nx * b} ${by - ny * b}Z`;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s.toFixed(3)})`} strokeLinejoin="round">{!pensa && <path d={cauda} fill={TINTA} stroke={TINTA} strokeWidth={14} />}<path d={d} fill={TINTA} stroke={TINTA} strokeWidth={14} />{pensa ? [0.62, 0.8, 0.95].map((q, i) => <circle key={i} cx={lerp(bx, px, q)} cy={lerp(by, py, q)} r={[26, 18, 11][i]} fill={cor} stroke={TINTA} strokeWidth={7} />) : <path d={cauda} fill={cor} />}<path d={d} fill={cor} />{txt.map((l, i) => <text key={i} y={(i - (txt.length - 1) / 2) * tam * 0.98 + tam * 0.35} textAnchor="middle" fontFamily={FONTE12} fontSize={tam} letterSpacing={1} fill={l.startsWith("*") ? "#d6321f" : TINTA}>{l.replace("*", "")}</text>)}{children}</g>; };
/** plaquinha clara */
export const Placa: React.FC<{ x: number; y: number; k: number; t: string; tam?: number; r?: number; fundo?: string; cor?: string }> = ({ x, y, k, t, tam = 56, r = -2, fundo = "#fffdf6", cor = TINTA }) => { if (k <= 0.01) return null; const L = larg(t, tam) + tam * 1.1; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k.toFixed(3)})`}><rect x={-L / 2 + 6} y={-tam * 0.72 + 8} width={L} height={tam * 1.44} rx={tam * 0.32} fill={TINTA} opacity={0.3} /><rect x={-L / 2} y={-tam * 0.72} width={L} height={tam * 1.44} rx={tam * 0.32} fill={fundo} {...J} strokeWidth={7} /><text y={tam * 0.35} textAnchor="middle" fontFamily={FONTE12} fontSize={tam} letterSpacing={1} fill={cor}>{t}</text></g>; };

// ---------- legenda palavra por palavra ----------
type G = { t: string; de: number; ate: number };
const TROCA: Record<string, [string, string][]> = { H1: [["um", "1:14"], ["quatorze", ""]], I1e: [["onze", "11."]], I2b: [["dois", "2:17:"], ["dezessete", ""]], I3b: [["um", "1."]], I4b: [["quatro", "4."]], F1: [["quarenta", "40."]], I1f: [["onze", "11"], ["quarenta", "40"]] };
const GR: G[][] = (() => { const out: G[][] = [], feitos = new Set<string>(); let g: G[] = [], bl = ""; const fecha = () => { if (g.length) out.push(g); g = []; };
  W.words.forEach((p, i) => { if (p.block !== bl) { fecha(); bl = p.block; } let t = p.text; const tr = TROCA[bl]?.find(([k]) => k === norm(t) && !feitos.has(bl + k)); if (tr) { feitos.add(bl + tr[0]); t = tr[1]; } if (t) g.push({ t, de: p.start, ate: p.end }); else if (g.length) g[g.length - 1].ate = p.end; const n = g.reduce((z, q) => z + q.t.length + 1, 0), nx = W.words[i + 1]; if (/[.:?!…]$/.test(p.text) || (/,$/.test(p.text) && n > 14) || n + (nx?.text.length ?? 0) > 27) fecha(); }); fecha(); return out; })();
export const Legenda: React.FC<{ a: number; fora: [number, number][] }> = ({ a, fora }) => { if (fora.some(([x, y]) => a >= x && a < y)) return null; const i = GR.findIndex((g, k) => a >= g[0].de - 0.05 && a < (GR[k + 1]?.[0].de ?? 999) - 0.05), g = GR[i]; if (!g || a > g[g.length - 1].ate + 0.3) return null; return <text x={960} y={1022} textAnchor="middle" fontFamily={FONTE12} fontSize={76} stroke={TINTA} strokeWidth={17} paintOrder="stroke" strokeLinejoin="round" letterSpacing={1}>{g.map((p, k) => <tspan key={k} fill={a >= p.de - 0.05 && a < (g[k + 1]?.de ?? p.ate + 9) - 0.05 ? "#ffd84a" : "#ffffff"}>{(k ? " " : "") + p.t.replace(/[.,:…]+$/, "").toUpperCase()}</tspan>)}</text>; };
export type Sfx = { t: number; sfx: string; forca?: number };
export type Plano = { de: number; cena: (a: number, ate: number) => React.ReactNode; hud?: (a: number) => React.ReactNode; vira?: string };
