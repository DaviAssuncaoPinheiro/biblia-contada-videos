// Curto 16 — tempos da fala, letreiros e legenda. words.json é provisório até a voz; as cenas leem as palavras, então só trocar o arquivo.
import words from "../../../episodios/curto-16-fornalha/audio/words.json";
import { C, V, c01, com, grad, max, min, pow, salta, sin } from "./motor";
export type Palavra = { text: string; start: number; end: number; block: string };
export const T = words as unknown as { total: number; blocks: { id: string; start: number; end: number }[]; words: Palavra[] };
export const FPS = 30, QUADROS = Math.round(T.total * FPS), FONTE = "Anton16";
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "");
export const w = (b: string, t: string, n = 1) => { const l = T.words.filter((x) => x.block === b && norm(x.text) === norm(t)); if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${t} ${n}`); return l[n - 1].start; };
export const B = Object.fromEntries(T.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const F = Object.fromEntries(T.blocks.map((b) => [b.id, b.end])) as Record<string, number>;
/** corte um tiquinho antes da palavra, no quadro exato */
export const K = (t: number) => Math.round((t - 0.06) * FPS) / FPS;
// ---------- letreiro ----------
export type LetO = { cor?: [string, string]; ext?: string; r?: number; fundo?: number; a?: number; ancora?: CanvasTextAlign; esp?: number };
/** letra pesada com corpo para trás e degradê de metal quente */
export const letra = (c: C, txt: string, x: number, y: number, tam: number, o: LetO = {}) => { const { cor = ["#fffbe8", "#ffc93c"], ext = "#3a0f3a", r = 0, fundo = 0.07, a = 1, ancora = "center", esp = 0.012 } = o; com(c, () => { c.font = `${tam}px ${FONTE}`; c.textAlign = ancora; c.textBaseline = "alphabetic"; c.letterSpacing = `${tam * esp}px`; c.lineJoin = "round"; const d = Math.round(tam * fundo); c.strokeStyle = ext; c.lineWidth = tam * 0.1; for (let i = d; i >= 0; i -= 3) c.strokeText(txt, i * 0.45, i); c.fillStyle = ext; for (let i = d; i > 0; i -= 3) c.fillText(txt, i * 0.45, i); c.fillStyle = grad(c, [0, -tam * 0.86], [0, tam * 0.04], [0, cor[0]], [1, cor[1]]); c.fillText(txt, 0, 0); c.letterSpacing = "0px"; }, { x, y, r, a }); };
/** letreiro que bate na tela: entra grande e assenta; some encolhendo */
export const bate = (c: C, a: number, t0: number, t1: number, txt: string, x: number, y: number, tam: number, o: LetO = {}) => { if (a < t0 || a > t1) return; const k = c01((a - t0) / 0.2), s = 1 + 0.9 * pow(1 - k, 3), f = c01((t1 - a) / 0.12); com(c, () => letra(c, txt, 0, tam * 0.36, tam, { ...o, a: min(1, k * 2.4) * f }), { x, y, s: s * (0.9 + 0.1 * f), r: (o.r ?? 0) + 0.05 * pow(1 - k, 2) }); };
// ---------- legenda ----------
type Gr = Palavra[];
const GR: Gr[] = (() => { const g: Gr[] = []; let q: Gr = []; T.words.forEach((p, i) => { q.push(p); const n = T.words[i + 1], len = q.map((x) => x.text).join(" ").length; if (!n || n.block !== p.block || /[.?!:,]$/.test(p.text) || len + 1 + n.text.length > 15 || q.length >= 3) { g.push(q); q = []; } }); return g; })();
export const legenda = (c: C, a: number, fora: [number, number][]) => { if (fora.some(([x, y]) => a >= x && a < y)) return; const i = GR.findIndex((g, k) => a >= g[0].start - 0.04 && a < (GR[k + 1]?.[0].start ?? 999) - 0.04), g = GR[i]; if (!g || a > g[g.length - 1].end + 0.2) return; const P = g.map((p) => p.text.replace(/\.\.\./g, "").replace(/[.,:!]+$/, "").toUpperCase()), txt = P.join(" ");
  c.save(); c.textAlign = "left"; c.lineJoin = "round"; let tam = 112; c.font = `${tam}px ${FONTE}`; const l0 = c.measureText(txt).width; tam = min(tam, (tam * 920) / l0); c.font = `${tam}px ${FONTE}`; const esp = c.measureText(" ").width * 1.15, ls = P.map((p) => c.measureText(p).width), tot = ls.reduce((x, y) => x + y, 0) + esp * (P.length - 1); let x = 540 - tot / 2; const e = salta(a, g[0].start - 0.05, 0.16, 1.4);
  g.forEach((p, k) => { const on = a >= p.start - 0.04 && a < (g[k + 1]?.start ?? p.end + 9) - 0.04, pul = on ? 1 + 0.08 * sin(c01((a - p.start + 0.04) / 0.16) * Math.PI) : 1; com(c, () => { c.font = `${tam}px ${FONTE}`; c.lineJoin = "round"; c.strokeStyle = "#1c0a2e"; c.lineWidth = tam * 0.2; c.strokeText(P[k], -ls[k] / 2, tam * 0.36 + 5); c.fillStyle = on ? "#ffc93c" : "#ffffff"; c.fillText(P[k], -ls[k] / 2, tam * 0.36); }, { x: x + ls[k] / 2, y: 1500, s: max(0.01, 0.82 + 0.18 * e) * pul }); x += ls[k] + esp; });
  c.restore(); };
export type P2 = V;
