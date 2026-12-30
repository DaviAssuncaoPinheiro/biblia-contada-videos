// Curto 14 — tempos da voz e legenda. words.json é provisório até a voz ser gravada; as cenas leem as palavras, então só trocar o arquivo.
import React from "react";
import words from "../../../episodios/curto-14-micaias/audio/words.json";
import { FONTE12, agrupa } from "../curto-12-jaco/palco";
import type { Palavra } from "../curto-12-jaco/comum";
import { TINTA } from "../curto-12-jaco/traco";
export { baque, c01, k01, lerp, pulo, s_, sai, salta, suave } from "../curto-12-jaco/comum";
export const W = words as unknown as { total: number; blocks: { id: string; start: number; end: number }[]; words: Palavra[] };
export const FPS = 30, QUADROS = Math.round(W.total * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "");
export const w = (b: string, t: string, n = 1) => { const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(t)); if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${t} ${n}`); return l[n - 1].start; };
export const B = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const C = (t: number) => Math.round((t - 0.06) * FPS) / FPS;
const TROCA: Record<string, string> = { quatrocentos: "400" };
/** "dois mil e vinte e sete" vira 2027 na legenda */
const PL: Palavra[] = []; for (let i = 0; i < W.words.length; i++) { const p = W.words[i]; if (norm(p.text) === "dois" && norm(W.words[i + 1]?.text ?? "") === "mil") { PL.push({ ...p, text: "2027", end: W.words[i + 5].end }); i += 5; } else PL.push({ ...p, text: TROCA[norm(p.text)] ?? p.text }); }
const GR = agrupa(PL);
export const Legenda14: React.FC<{ a: number; fora: [number, number][] }> = ({ a, fora }) => { if (fora.some(([x, y]) => a >= x && a < y)) return null; const i = GR.findIndex((g, k) => a >= g[0].de - 0.04 && a < (GR[k + 1]?.[0].de ?? 999) - 0.04), g = GR[i]; if (!g || a > g[g.length - 1].ate + 0.16) return null; const txt = g.map((p) => p.t).join(" "), tam = Math.min(104, 1660 / Math.max(9, txt.length));
  return <text x={540} y={1500} textAnchor="middle" fontFamily={FONTE12} fontSize={tam} stroke={TINTA} strokeWidth={21} paintOrder="stroke" strokeLinejoin="round" letterSpacing={1}>{g.map((p, k) => <tspan key={k} fill={a >= p.de - 0.04 && a < (g[k + 1]?.de ?? p.ate + 9) - 0.04 ? "#ffd84a" : "#ffffff"}>{(k ? " " : "") + p.t.replace(/[.,:]+$/, "").toUpperCase()}</tspan>)}</text>; };
