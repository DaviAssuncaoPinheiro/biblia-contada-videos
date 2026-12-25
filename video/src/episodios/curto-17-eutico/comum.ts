// Curto 17 — tempos da fala, letreiro de anime e legenda. words.json é provisório até a voz; as cenas leem as palavras, então só trocar o arquivo.
import words from "../../../episodios/curto-17-eutico/audio/words.json";
import { C, V, c01, com, grad, max, min, pow, salta, sin } from "./anime";
export type Palavra = { text: string; start: number; end: number; block: string };
export const T = words as unknown as { total: number; blocks: { id: string; start: number; end: number }[]; words: Palavra[] };
export const FPS = 30, QUADROS = Math.round(T.total * FPS), FONTE = "Anton17";
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "");
export const w = (b: string, t: string, n = 1) => { const l = T.words.filter((x) => x.block === b && norm(x.text) === norm(t)); if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${t} ${n}`); return l[n - 1].start; };
export const B = Object.fromEntries(T.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const F = Object.fromEntries(T.blocks.map((b) => [b.id, b.end])) as Record<string, number>;
export const K = (t: number) => Math.round((t - 0.06) * FPS) / FPS;
export type Q = { bloom?: number; lim?: number; vinh?: number; grao?: number; aber?: number; exp?: number; flash?: number; corFlash?: string; rebob?: number; sat?: number; somb?: string; luz?: string; onda?: number; ondaR?: number; ondaC?: [number, number]; calor?: number; calorY?: number };
export type Cena = (c: C, a: number) => Q;
export type LetO = { cor?: [string, string]; borda?: string; ink?: string; r?: number; a?: number; esp?: number; inc?: number };
/** título de anime: letra pesada inclinada, tinta escura e filete claro por fora */
export const letra = (c: C, txt: string, x: number, y: number, tam: number, o: LetO = {}) => { const { cor = ["#fff6c8", "#ffb52e"], borda = "#fffdf2", ink = "#1b0d2c", r = -0.05, a = 1, esp = 0.02, inc = -0.13 } = o; com(c, () => { c.transform(1, 0, inc, 1, 0, 0); c.font = `${tam}px ${FONTE}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.letterSpacing = `${tam * esp}px`; c.lineJoin = "round"; c.strokeStyle = ink; c.lineWidth = tam * 0.24; c.strokeText(txt, tam * 0.035, tam * 0.06); c.strokeStyle = borda; c.lineWidth = tam * 0.19; c.strokeText(txt, 0, 0); c.strokeStyle = ink; c.lineWidth = tam * 0.105; c.strokeText(txt, 0, 0); c.strokeText(txt, tam * 0.012, tam * 0.03); c.fillStyle = grad(c, [0, -tam * 0.86], [0, tam * 0.02], [0, cor[0]], [0.5, cor[0]], [0.52, cor[1]], [1, cor[1]]); c.fillText(txt, 0, 0); c.letterSpacing = "0px"; }, { x, y, r, a }); };
/** bate na tela: entra grande e assenta; some encolhendo */
export const bate = (c: C, a: number, t0: number, t1: number, txt: string, x: number, y: number, tam: number, o: LetO = {}) => { if (a < t0 || a > t1) return; const k = c01((a - t0) / 0.17), s = 1 + 1.1 * pow(1 - k, 3), f = c01((t1 - a) / 0.1); com(c, () => letra(c, txt, 0, tam * 0.36, tam, { ...o, a: min(1, k * 2.6) * f }), { x, y, s: s * (0.9 + 0.1 * f) * (1 + 0.012 * sin(a * 4)) }); };
type Gr = Palavra[];
const GR: Gr[] = (() => { const g: Gr[] = []; let q: Gr = []; T.words.forEach((p, i) => { q.push(p); const n = T.words[i + 1], len = q.map((x) => x.text).join(" ").length; if (!n || n.block !== p.block || /[.?!:,]$/.test(p.text) || len + 1 + n.text.length > 15 || q.length >= 3) { g.push(q); q = []; } }); return g; })();
export const legenda = (c: C, a: number, fora: [number, number][]) => { if (fora.some(([x, y]) => a >= x && a < y)) return; const i = GR.findIndex((g, k) => a >= g[0].start - 0.04 && a < (GR[k + 1]?.[0].start ?? 999) - 0.04), g = GR[i]; if (!g || a > g[g.length - 1].end + 0.2) return; const P = g.map((p) => p.text.replace(/\.\.\./g, "").replace(/[.,:!]+$/, "").toUpperCase()), txt = P.join(" ");
  c.save(); c.textAlign = "left"; c.lineJoin = "round"; let tam = 108; c.font = `${tam}px ${FONTE}`; const l0 = c.measureText(txt).width; tam = min(tam, (tam * 900) / l0); c.font = `${tam}px ${FONTE}`; const esp = c.measureText(" ").width * 1.15, ls = P.map((p) => c.measureText(p).width), tot = ls.reduce((x, y) => x + y, 0) + esp * (P.length - 1); let x = 540 - tot / 2; const e = salta(a, g[0].start - 0.05, 0.16, 1.4);
  g.forEach((p, k) => { const on = a >= p.start - 0.04 && a < (g[k + 1]?.start ?? p.end + 9) - 0.04, pul = on ? 1 + 0.08 * sin(c01((a - p.start + 0.04) / 0.16) * Math.PI) : 1; com(c, () => { c.font = `${tam}px ${FONTE}`; c.lineJoin = "round"; c.strokeStyle = "#1b0d2c"; c.lineWidth = tam * 0.2; c.strokeText(P[k], -ls[k] / 2, tam * 0.36 + 5); c.fillStyle = on ? "#ffd23c" : "#ffffff"; c.fillText(P[k], -ls[k] / 2, tam * 0.36); }, { x: x + ls[k] / 2, y: 1500, s: max(0.01, 0.82 + 0.18 * e) * pul }); x += ls[k] + esp; });
  c.restore(); };
export type P2 = V;
