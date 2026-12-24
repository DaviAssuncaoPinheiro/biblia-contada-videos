// Curto 12 — tempos da voz e ajudas de animação.
import { Easing } from "remotion";
import words from "../../../episodios/curto-12-jaco/audio/words.json";
export type Palavra = { text: string; start: number; end: number; block: string };
export const W = words as { total: number; blocks: { id: string; start: number; end: number }[]; words: Palavra[] };
export const FPS = 30, QUADROS = Math.round(W.total * FPS), DURACAO = QUADROS / FPS;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "");
/** início da n-ésima ocorrência da palavra no bloco */
export const w = (b: string, t: string, n = 1) => { const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(t)); if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${t} ${n}`); return l[n - 1].start; };
export const B = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
/** corte: arredonda para o quadro e adianta 1/15 s */
export const C = (t: number) => Math.round((t - 0.06) * FPS) / FPS;
export const s_ = Math.sin, c01 = (x: number) => Math.max(0, Math.min(1, x)), k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0)), lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const suave = (a: number, t0: number, t1: number) => Easing.inOut(Easing.cubic)(k01(a, t0, t1));
export const sai = (a: number, t0: number, t1: number) => Easing.out(Easing.cubic)(k01(a, t0, t1));
export const salta = (a: number, t0: number, dur = 0.26, sobra = 1.6) => (a < t0 ? 0 : Easing.out(Easing.back(sobra))(k01(a, t0, t0 + dur)));
export const pulo = (a: number, t0: number, alt = 40, dur = 0.42) => { const k = k01(a, t0, t0 + dur); return alt * 4 * k * (1 - k); };
/** baque: 1 no instante, some em d segundos */
export const baque = (a: number, t0: number, d = 0.4) => (a < t0 || a > t0 + d ? 0 : Math.pow(Math.max(0, 1 - (a - t0) / d), 1.7));
