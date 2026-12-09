// Desenhos próprios do ep. 2 (cartões 600 x 1000, solas em y = 975): cabeça deitada no travesseiro (cartão deitado,
// vista de cima), o vulto (silhueta escura sem rosto, que se desfaz) e o relógio digital.
import { Pen, INK, mix, mul } from "../../engine/toon";
import { headBlob, blobPts, faceFront, thickAngle, SH_SKIN, SH_FELT, Expr, P2, rnd } from "../../engine/toon_base";

export type Dorme = { pele: string; cabelo: string; barba?: string; seed: number };

/** cabeça deitada (rosto para cima). Cabelo espalhado no travesseiro; `arrepio` 0..1 levanta os fios; `tremor` 0..1 */
export const cabecaDeitada = (p: Pen, o: Dorme, expr: Expr, look: number, blink: number, light: number, arrepio = 0, tremor = 0) => {
  const H = headBlob(o.seed, 118, 0), W = 2 * H.a, u = W / 100, thick = thickAngle(light);
  const cx = 300 + tremor * 3 * u, cy = 690;
  // cabelo espalhado no travesseiro (atrás da cabeça)
  const hb = blobPts(cx, cy - 18 * u, { ...H, a: H.a * 1.22, b: H.b * 1.18, egg: 0.2, asym: 0, rot: 0, seed: o.seed + 5 });
  p.shadedFill(hb, o.cabelo, mul(o.cabelo, SH_FELT), light, H.a);
  p.inkRing(hb, 4.2 * u, thick);
  // fios arrepiados: espetos saindo do contorno de cima
  if (arrepio > 0.01) {
    for (let i = 0; i < 15; i++) {
      const a = Math.PI * (1.05 + 0.9 * (i / 14)), r0 = H.a * 1.1, L = (22 + 26 * rnd(o.seed, i)) * u * arrepio;
      const x0 = cx + Math.cos(a) * r0, y0 = cy - 18 * u + Math.sin(a) * r0 * 1.05;
      const pts: P2[] = [[x0 - 5 * u, y0], [x0 + Math.cos(a) * L, y0 + Math.sin(a) * L], [x0 + 5 * u, y0]];
      p.poly(pts, o.cabelo, 3.5 * u);
    }
  }
  const hp = blobPts(cx, cy, H);
  p.shadedFill(hp, o.pele, mul(o.pele, SH_SKIN), light, H.a);
  p.inkRing(hp, 5 * u, thick);
  if (o.barba) {
    const bp: P2[] = [];
    for (let i = 0; i <= 30; i++) { const a = Math.PI * (i / 30); bp.push([cx + Math.cos(a) * H.a * 0.9, cy + 0.13 * 2 * H.b + Math.sin(a) * H.b * 0.75]); }
    for (let i = 0; i <= 12; i++) { const t = i / 12; bp.push([cx - H.a * 0.9 + t * 2 * H.a * 0.9, cy + 0.2 * H.b + 6 * u * Math.sin(t * Math.PI)]); }
    p.shadedFill(bp, o.barba, mul(o.barba, [0.82, 0.8, 0.84]), light, H.a);
    p.inkRing(bp, 4 * u, thick);
    p.ell(cx, cy + 20 * u, 15 * u, 8 * u, o.pele, 0);
  }
  faceFront(p, cx, cy, W, expr, 0, look, blink, false, o.pele);
  // gotas de suor no susto
  if (expr === "shock" || expr === "nervous") for (const s of [-1, 1]) p.poly([[cx + s * 52 * u, cy - 34 * u], [cx + s * 57 * u, cy - 20 * u], [cx + s * 47 * u, cy - 20 * u]], "#bfe3ff", 2.4 * u);
};

/** o vulto: silhueta alta e escura, sem rosto, base em fiapos. inclina 0..1 (debruça); desfaz 0..1 (some em pedaços) */
export const vulto = (p: Pen, inclina = 0, desfaz = 0, seed = 7) => {
  const g = p.g, c0 = "#0b0912", rim = "#5a4a8a";
  const lean = inclina * 70; // desloca cabeça e ombros
  const head: P2 = [300 + lean, 190 + inclina * 40];
  const corpo: P2[] = [];
  // contorno: ombros largos, corpo afinando, fiapos embaixo
  const ombroY = head[1] + 120;
  corpo.push([300 + lean - 40, head[1] + 70], [300 + lean * 0.8 - 150, ombroY], [300 - 165, ombroY + 160], [300 - 140, 640]);
  for (let i = 0; i < 7; i++) { // fiapos
    const x = 300 - 130 + i * 43, tip = 940 - 120 * rnd(seed, i), bx = x + 22;
    corpo.push([x, 700 + 40 * rnd(seed, i + 9)], [x + 8 + 14 * Math.sin(i * 1.7), tip], [bx, 720 + 30 * rnd(seed, i + 19)]);
  }
  corpo.push([300 + 150, 640], [300 + 170, ombroY + 160], [300 + lean * 0.8 + 150, ombroY], [300 + lean + 40, head[1] + 70]);
  if (desfaz > 0) { g.save(); g.beginPath(); g.rect(0, 0, 600, 1000); for (let i = 0; i < 90 * desfaz; i++) { const x = rnd(seed, 200 + i) * 600, y = rnd(seed, 300 + i) * 1000, r = 20 + 60 * desfaz * rnd(seed, 400 + i); g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2); } g.clip("evenodd"); }
  // brilho de borda (luar) e corpo
  p.poly(corpo, rim, 0);
  const inner = corpo.map(([x, y]) => [300 + (x - 300) * 0.95, y + 6] as P2);
  p.poly(inner, c0, 0);
  const hp = blobPts(head[0], head[1], { a: 92, b: 104, nTop: 2.0, nBot: 2.2, egg: -0.05, asym: 0, rot: inclina * 0.4, noise: 0.01, seed });
  p.poly(hp, rim, 0);
  p.poly(hp.map(([x, y]) => [head[0] + (x - head[0]) * 0.93, head[1] + (y - head[1]) * 0.93 + 3] as P2), c0, 0);
  // gradiente interno (volume quase invisível)
  g.save(); p.path(inner, true); g.clip();
  const gr = g.createLinearGradient(0, 200, 0, 900); gr.addColorStop(0, "rgba(40,30,70,0.35)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 600, 1000); g.restore();
  if (desfaz > 0) g.restore();
  void INK; void mix;
};

/** mostrador do relógio digital (canvas 512 x 256): "03:00" vermelho */
export const relogio = (g: CanvasRenderingContext2D, txt = "03:00") => {
  g.fillStyle = "#0a0808"; g.fillRect(0, 0, 512, 256);
  g.font = "800 170px Montserrat, Arial Black, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#ff3a2a"; g.fillText(txt, 256, 136);
};
