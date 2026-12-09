// Gramática de câmera medida na referência (motion.md): glides em smootherstep de 18–40 quadros, cortes secos nos
// saltos grandes, push-in contínuo nos holds (0,15–0,35 %/quadro; 0,6 %/quadro nas palavras de soco), rolls de 4–5°,
// tremores de impacto de 7 quadros que trocam de sinal a cada quadro. Sem câmera na mão.
export type V3 = [number, number, number];
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type Shot = Partial<Cam> & { pos: V3; look: V3 };
/** f = quadro onde a chave começa; dur = glide (quadros); cut = corte seco */
export type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mixCam = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
export const run = (keys: Key[], f: number): Cam => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mixCam(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
/** fator de push desde f0 (o assunto cresce ~rate por quadro); `punch` sobe a taxa nos primeiros n quadros */
export const pushK = (f: number, f0: number, rate = 0.0025, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
/** dolly: a câmera desliza rumo ao ponto olhado pelo fator k */
export const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
/** zoom (câmera parada): tan(fov/2) encolhe por k */
export const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });
/** travelling lateral: pos e look andam juntos `vel` m/s na direção d desde f0 */
export const truck = (pos: V3, look: V3, d: V3, vel: number, f: number, f0: number, fps = 30, rest: Partial<Cam> = {}): Shot => {
  const s = (vel * Math.max(0, f - f0)) / fps;
  return { pos: [pos[0] + d[0] * s, pos[1] + d[1] * s, pos[2] + d[2] * s], look: [look[0] + d[0] * s, look[1] + d[1] * s, look[2] + d[2] * s], ...rest };
};
/** órbita em torno de c: raio r, altura y, ângulo a0 + w·t (graus, graus/s) */
export const orbit = (c: V3, r: number, y: number, a0: number, w: number, f: number, f0: number, lookY = c[1], fps = 30, rest: Partial<Cam> = {}): Shot => {
  const a = ((a0 + (w * (f - f0)) / fps) * Math.PI) / 180;
  return { pos: [c[0] + Math.sin(a) * r, y, c[2] + Math.cos(a) * r], look: [c[0], lookY, c[2]], ...rest };
};

/** tremores de impacto: [t (s), ganho]; o deslocamento troca de sinal a cada quadro e decai em 7 quadros */
export const kickAt = (kicks: [number, number][], t: number, fps = 30) => {
  let a = 0;
  for (const [t0, g] of kicks) {
    const n = Math.floor((t - t0) * fps + 1e-6);
    if (n >= 0 && n < 9) a += g * (n % 2 ? -1 : 1) * (1 - n / 9) ** 1.5;
  }
  return a;
};
export const applyKick = (c: Cam, a: number, heightPx = 1080): Cam => {
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (6 / heightPx) * 2 * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.006 };
};
