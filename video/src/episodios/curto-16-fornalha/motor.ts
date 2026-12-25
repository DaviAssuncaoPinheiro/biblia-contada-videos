// Curto 16 — motor de desenho: Canvas2D sem contorno preto, com luz de cena (sombra e contraluz calculadas por forma).
export type V = [number, number];
export type C = CanvasRenderingContext2D;
export const W = 1080, H = 1920, TAU = Math.PI * 2;
export const { sin, cos, abs, max, min, floor, PI, hypot, atan2, pow, sqrt, round } = Math;
export const c01 = (x: number) => max(0, min(1, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0 || 1e-6));
export const vai = (a: number, t0: number, t1: number) => { const x = k01(a, t0, t1); return x * x * x * (x * (x * 6 - 15) + 10); };
export const sai = (a: number, t0: number, t1: number) => 1 - pow(1 - k01(a, t0, t1), 3);
export const ent = (a: number, t0: number, t1: number) => pow(k01(a, t0, t1), 3);
/** chega passando do ponto e volta */
export const salta = (a: number, t0: number, d = 0.35, f = 1.9) => { const x = k01(a, t0, t0 + d) - 1; return a < t0 ? 0 : 1 + (f + 1) * x * x * x + f * x * x; };
/** golpe que decai */
export const golpe = (a: number, t: number, d = 0.4) => (a < t ? 0 : pow(1 - k01(a, t, t + d), 2));
export const rn = (i: number, s = 0) => { const x = sin(i * 127.1 + s * 311.7 + 17.3) * 43758.5453; return x - floor(x); };
export const onda = (x: number, s = 0) => (sin(x + s) + sin(x * 2.17 + s * 1.7) * 0.5 + sin(x * 3.91 + s * 2.3) * 0.25) / 1.75;
// ---------- cor ----------
type RGB = [number, number, number];
const CR = new Map<string, RGB>();
export const rgb = (h: string): RGB => { let c = CR.get(h); if (!c) { const n = parseInt(h.slice(1), 16); c = [(n >> 16) & 255, (n >> 8) & 255, n & 255]; CR.set(h, c); } return c; };
export const css = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export const hexa = (h: string, a: number) => css(rgb(h), a);
export const mix = (a: string, b: string, k: number) => { const x = rgb(a), y = rgb(b); return css([lerp(x[0], y[0], k), lerp(x[1], y[1], k), lerp(x[2], y[2], k)]); };
const mult = (a: RGB, b: RGB, k: number): RGB => [a[0] * lerp(1, b[0] / 255, k), a[1] * lerp(1, b[1] / 255, k), a[2] * lerp(1, b[2] / 255, k)];
const tela = (a: RGB, b: RGB, k: number): RGB => [255 - (255 - a[0]) * (1 - (b[0] / 255) * k), 255 - (255 - a[1]) * (1 - (b[1] / 255) * k), 255 - (255 - a[2]) * (1 - (b[2] / 255) * k)];
// ---------- luz da cena ----------
/** dir = de onde vem a luz (vetor na tela); amb = cor que multiplica tudo; som = cor da sombra; cor = contraluz */
export type Luz = { dir: V; cor: string; f: number; som: string; fs: number; amb: string; fa: number };
export let LZ: Luz = { dir: [-0.5, -0.86], cor: "#ffb45a", f: 0.8, som: "#3a2a80", fs: 0.7, amb: "#ffffff", fa: 0 };
export const luz = (l: Partial<Luz>) => { LZ = { ...LZ, ...l }; const n = hypot(...LZ.dir) || 1; LZ.dir = [LZ.dir[0] / n, LZ.dir[1] / n]; };
export const local = (c: C): V => { const m = c.getTransform(), det = m.a * m.d - m.b * m.c || 1e-6, [x, y] = LZ.dir, lx = (m.d * x - m.c * y) / det, ly = (-m.b * x + m.a * y) / det, n = hypot(lx, ly) || 1; return [lx / n, ly / n]; };
export const corLuz = (h: string, k = 0) => { let r = mult(rgb(h), rgb(LZ.amb), LZ.fa); r = k < 0 ? mult(r, rgb(LZ.som), LZ.fs * -k) : tela(r, rgb(LZ.cor), LZ.f * k); return css(r); };
export type FO = { s?: number; r?: number; g?: [string, V, V]; kr?: number };
/** pinta uma forma (ou união de formas) com sombra do lado oposto à luz e fio de contraluz do lado da luz. s = largura da sombra, r = largura do fio */
export const forma = (c: C, p: Path2D, cor: string, o: FO = {}) => {
  const { s = 14, r = 5, kr = 1 } = o; const [lx, ly] = local(c), rr = LZ.f > 0 ? r : 0;
  let base: string | CanvasGradient = corLuz(cor), som: string | CanvasGradient = corLuz(cor, -1);
  if (o.g) { const [c2, a, b] = o.g, g1 = c.createLinearGradient(...a, ...b), g2 = c.createLinearGradient(...a, ...b); g1.addColorStop(0, corLuz(cor)); g1.addColorStop(1, corLuz(c2)); g2.addColorStop(0, corLuz(cor, -1)); g2.addColorStop(1, corLuz(c2, -1)); base = g1; som = g2; }
  c.save(); c.clip(p);
  if (rr) { c.fillStyle = corLuz(cor, kr); c.fill(p); c.translate(-lx * rr, -ly * rr); c.clip(p); c.translate(lx * rr, ly * rr); }
  c.fillStyle = s ? som : base; c.fill(p);
  if (s) { c.translate(lx * s, ly * s); c.fillStyle = base; c.fill(p); }
  c.restore();
};
export const une = (...ps: Path2D[]) => { const q = new Path2D(); ps.forEach((p) => q.addPath(p)); return q; };
export const chapa = (c: C, p: Path2D | string, cor: string | CanvasGradient, a = 1) => { c.globalAlpha *= a; c.fillStyle = cor; c.fill(typeof p === "string" ? new Path2D(p) : p); c.globalAlpha /= a || 1; };
export const linha = (c: C, p: Path2D | string, cor: string, w: number, a = 1) => { const g = c.globalAlpha; c.globalAlpha = g * a; c.strokeStyle = cor; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(typeof p === "string" ? new Path2D(p) : p); c.globalAlpha = g; };
export const com = (c: C, f: () => void, o: { x?: number; y?: number; r?: number; s?: number; sx?: number; sy?: number; a?: number; modo?: GlobalCompositeOperation; filtro?: string } = {}) => { c.save(); if (o.x || o.y) c.translate(o.x ?? 0, o.y ?? 0); if (o.r) c.rotate(o.r); if (o.s !== undefined || o.sx !== undefined || o.sy !== undefined) c.scale((o.s ?? 1) * (o.sx ?? 1), (o.s ?? 1) * (o.sy ?? 1)); if (o.a !== undefined) c.globalAlpha *= max(0, o.a); if (o.modo) c.globalCompositeOperation = o.modo; if (o.filtro) c.filter = o.filtro; f(); c.restore(); };
// ---------- caminhos ----------
export const sv = (d: string) => new Path2D(d);
/** fechada sai sempre no mesmo sentido, para as uniões não abrirem buraco */
export const curva = (p0: V[], fecha = true, t = 0.5): Path2D => { let p = p0; if (fecha) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } if (s < 0) p = [...p].reverse(); } const q = new Path2D(), n = p.length, at = (i: number) => (fecha ? p[(i + n) % n] : p[max(0, min(n - 1, i))]); q.moveTo(...p[0]); for (let i = 0; i < (fecha ? n : n - 1); i++) { const a = at(i - 1), b = at(i), d = at(i + 1), e = at(i + 2), k = t / 3; q.bezierCurveTo(b[0] + (d[0] - a[0]) * k, b[1] + (d[1] - a[1]) * k, d[0] - (e[0] - b[0]) * k, d[1] - (e[1] - b[1]) * k, d[0], d[1]); } if (fecha) q.closePath(); return q; };
export const suave = (p: V[], fecha = true) => curva(p, fecha, 0.52);
export const poli = (p: V[]) => { const q = new Path2D(); p.forEach((v, i) => (i ? q.lineTo(...v) : q.moveTo(...v))); q.closePath(); return q; };
export const bola = (x: number, y: number, rx: number, ry = rx, r = 0) => { const q = new Path2D(); q.ellipse(x, y, max(0, rx), max(0, ry), r, 0, TAU); return q; };
export const caixa = (x: number, y: number, w: number, h: number, r = 0) => { const q = new Path2D(); q.roundRect(x, y, w, h, r); return q; };
/** membro com cotovelo: tubo de largura variável por três pontos */
export const tubo = (a: V, b: V, c: V, w: [number, number, number], ponta = true): Path2D => { const n = 12, E: V[] = [], D: V[] = []; const pt = (t: number): V => { const u = 1 - t, m: V = [b[0] * 2 - (a[0] + c[0]) / 2, b[1] * 2 - (a[1] + c[1]) / 2], k = 0.78, bx = lerp((a[0] + c[0]) / 2, m[0], k), by = lerp((a[1] + c[1]) / 2, m[1], k); return [u * u * a[0] + 2 * u * t * bx + t * t * c[0], u * u * a[1] + 2 * u * t * by + t * t * c[1]]; }; for (let i = 0; i <= n; i++) { const t = i / n, p = pt(t), q = pt(min(1, t + 0.02)), o = pt(max(0, t - 0.02)), d = hypot(q[0] - o[0], q[1] - o[1]) || 1, nx = -(q[1] - o[1]) / d, ny = (q[0] - o[0]) / d, r = t < 0.5 ? lerp(w[0], w[1], t * 2) : lerp(w[1], w[2], t * 2 - 1); E.push([p[0] + nx * r, p[1] + ny * r]); D.push([p[0] - nx * r, p[1] - ny * r]); } if (!ponta) return suave([...E, ...D.reverse()]); const fim = (p: V, q: V, r: number): V[] => { const d = hypot(p[0] - q[0], p[1] - q[1]) || 1, ux = ((p[0] - q[0]) / d) * r, uy = ((p[1] - q[1]) / d) * r; return [[p[0] + ux * 0.71 + uy * 0.71, p[1] + uy * 0.71 - ux * 0.71], [p[0] + ux, p[1] + uy], [p[0] + ux * 0.71 - uy * 0.71, p[1] + uy * 0.71 + ux * 0.71]]; }; const A = fim(a, pt(0.06), w[0]), Z = fim(c, pt(0.94), w[2]); const perto = (L: V[], q: V) => (hypot(L[0][0] - q[0], L[0][1] - q[1]) < hypot(L[2][0] - q[0], L[2][1] - q[1]) ? L : [...L].reverse()); return suave([...perto(A, D[0]), ...E, ...perto(Z, E[n]), ...D.reverse()]); };
/** cápsula: dedo gordinho de ponta redonda */
export const capsula = (a: V, b: V, ra: number, rb: number): Path2D => { const an = Math.atan2(b[1] - a[1], b[0] - a[0]), q = new Path2D(); q.arc(a[0], a[1], ra, an + PI / 2, an + PI * 1.5); q.arc(b[0], b[1], rb, an - PI / 2, an + PI / 2); q.closePath(); return q; };
/** cotovelo/joelho por duas barras */
export const junta = (a: V, b: V, l1: number, l2: number, lado: 1 | -1): V => { const dx = b[0] - a[0], dy = b[1] - a[1], d = min(l1 + l2 - 1, max(1, hypot(dx, dy))), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = sqrt(max(0, l1 * l1 - k * k)), n = hypot(dx, dy) || 1; return [a[0] + (dx / n) * k - (dy / n) * h * lado, a[1] + (dy / n) * k + (dx / n) * h * lado]; };
export const grad = (c: C, a: V, b: V, ...st: [number, string][]) => { const g = c.createLinearGradient(...a, ...b); st.forEach(([k, s]) => g.addColorStop(k, s)); return g; };
export const radial = (c: C, x: number, y: number, r: number, ...st: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, max(0.01, r)); st.forEach(([k, s]) => g.addColorStop(k, s)); return g; };
/** clarão macio somado à cena */
export const halo = (c: C, x: number, y: number, r: number, cor: string, a = 1, modo: GlobalCompositeOperation = "lighter") => { if (a <= 0 || r <= 0) return; c.save(); c.globalCompositeOperation = modo; c.globalAlpha *= a; c.fillStyle = radial(c, x, y, r, [0, hexa(cor, 1)], [0.25, hexa(cor, 0.5)], [0.6, hexa(cor, 0.12)], [1, hexa(cor, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
/** faíscas subindo; congela se `t` parar */
export const brasas = (c: C, t: number, n: number, o: { x?: number; y?: number; w?: number; h?: number; v?: number; s?: number; semente?: number; vento?: number; cor?: string } = {}) => { const { x = 0, y = 0, w = W, h = H, v = 1, s = 1, semente = 0, vento = 0, cor = "#ffb050" } = o; c.save(); c.globalCompositeOperation = "lighter"; for (let i = 0; i < n; i++) { const vel = (0.12 + rn(i, semente) * 0.3) * v, f = (rn(i, semente + 1) + t * vel) % 1, X = x + rn(i, semente + 2) * w + onda(t * 1.6 + i, i) * 46 + vento * f * h * 0.5, Y = y + h * (1 - f), r = (1.6 + pow(rn(i, semente + 3), 3) * 7) * s, a = min(1, f * 6) * (1 - f) * (0.6 + 0.4 * sin(t * 11 + i * 3)); if (a <= 0) continue; const an = -PI / 2 + onda(t * 2 + i, i) * 0.7 + vento, l = r * (1.6 + vel * 9); c.globalAlpha = a; c.strokeStyle = i % 4 === 0 ? "#fff0c0" : i % 3 === 0 ? "#ff6a2a" : cor; c.lineWidth = r; c.lineCap = "round"; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + cos(an) * l, Y + sin(an) * l); c.stroke(); } c.restore(); };
// ---------- câmera ----------
export type Cam = { x: number; y: number; z: number; r?: number };
export const cams = (a: Cam, b: Cam, k: number): Cam => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: a.z * pow(b.z / a.z, k), r: lerp(a.r ?? 0, b.r ?? 0, k) });
/** (cam.x, cam.y) do mundo vai para o centro da tela; p = profundidade da camada (1 = plano da ação, <1 = longe) */
export const camera = (c: C, cam: Cam, f: () => void, p = 1, tremor = 0, t = 0) => { c.save(); const q = round(t * 30), tx = sin(q * 2.4) * tremor, ty = cos(q * 3.1) * tremor; c.translate(W / 2 + tx * p, H / 2 + ty * p); c.rotate((cam.r ?? 0) * PI / 180); const z = 1 + (cam.z - 1) * p; c.scale(z, z); c.translate(-cam.x * p, -cam.y * p); f(); c.restore(); };
