// Desenhos próprios do ep. 3 (cartões 600 x 1000, base em y = 975, como as figuras): leão e urso (flashback de 17:34-36),
// a pedra lisa do ribeiro (17:40) e o pão com queijos que Davi levou (17:17-18). Mesmo traço de tinta da série.
// Escala sugerida no Elenco.put: leão/urso s = 1 (≈ 1,9 m de pé); pedraLisa s ≈ 0,2 (≈ 6 cm); queijo s ≈ 0,45.
import { Pen, INK, mix, mul } from "../../engine/toon";
import { blobPts, thickAngle, ellPts, rad, taper, Blob, P2, SH_CLOTH, SH_FELT, DEF_LIGHT } from "../../engine/toon_base";

const MOUTH = "#5a1e28", TONGUE = "#e86e78", WHITE = "#ffffff";
const tube = (p: Pen, pts: P2[], w: number, col: string, rim = 9) => { p.stroke(pts, w + 2 * rim, INK); p.stroke(pts, w, col); };
const B = (a: number, b: number, seed: number, o: Partial<Blob> = {}): Blob => ({ a, b, nTop: 2.1, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0.008, seed, ...o });
/** pata com garras (ang em graus: para onde as garras apontam) */
const pata = (p: Pen, x: number, y: number, r: number, col: string, ang: number, garras = true) => {
  if (garras) for (const d of [-28, 0, 28]) {
    const a = rad(ang + d), x0 = x + Math.cos(a) * r * 0.8, y0 = y + Math.sin(a) * r * 0.8;
    const x1 = x + Math.cos(a) * r * 1.65, y1 = y + Math.sin(a) * r * 1.65, xm = x + Math.cos(a + 0.25) * r * 1.4, ym = y + Math.sin(a + 0.25) * r * 1.4;
    p.poly([[x0 - Math.sin(a) * 6, y0 + Math.cos(a) * 6], [xm, ym], [x1, y1], [x0 + Math.sin(a) * 6, y0 - Math.cos(a) * 6]], WHITE, 4);
  }
  p.ell(x, y, r, r * 0.85, col, 9, 0, 360, ang);
};
/** boca rugindo: elipse escura, caninos em cima e embaixo, língua */
const rugido = (p: Pen, x: number, y: number, rx: number, ry: number) => {
  const pts = ellPts(x, y, rx, ry);
  p.poly(pts, MOUTH, 0);
  p.clip(pts, () => { p.ell(x + 4, y + ry * 0.8, rx * 0.55, ry * 0.45, TONGUE, 0); });
  for (const s of [-1, 1]) {
    p.poly([[x + s * rx * 0.62 - 9, y - ry * 0.9], [x + s * rx * 0.62 + 9, y - ry * 0.9], [x + s * rx * 0.55, y - ry * 0.1]], WHITE, 3.5);
    p.poly([[x + s * rx * 0.5 - 8, y + ry * 0.9], [x + s * rx * 0.5 + 8, y + ry * 0.9], [x + s * rx * 0.45, y + ry * 0.25]], WHITE, 3.5);
  }
  p.poly(pts, null, 8);
};
/** olho bravo: ponto + sobrancelha afilada descendo para o centro (side = -1 esquerdo, 1 direito) */
const olhoBravo = (p: Pen, x: number, y: number, side: number) => {
  p.ell(x, y, 9, 11, WHITE, 4); p.dot(x + 3, y + 2, 6);
  taper(p, [x - side * 15, y - 9], [x + side * 15, y - 30], 12, 5);
};

/** leão empinado atacando, virado para a direita. k = fase 0..1 (rugido e golpe de pata) */
export const leao = (p: Pen, k = 0, light = DEF_LIGHT) => {
  const th = thickAngle(light), col = "#d9a050", sh = mul(col, SH_CLOTH), dk = mix(col, INK, 0.25), ph = Math.PI * 2 * k;
  const ruge = 0.65 + 0.35 * Math.sin(ph), sw = Math.sin(ph);
  const mane = "#9a4a1e", mane2 = "#c0662a";
  // cauda
  tube(p, [[230, 790], [150, 840], [95, 780], [90, 690]], 16, col, 7);
  p.ell(92, 675, 24, 34, mane, 7, 0, 360, -10);
  // pata dianteira de trás (atrás do corpo)
  tube(p, [[300, 500], [235, 440], [215, 360 + 20 * sw]], 46, sh);
  pata(p, 212, 345 + 20 * sw, 30, sh, -100);
  // patas traseiras (dobradas)
  for (const [hx, kx, fx, c] of [[250, 300, 240, dk], [320, 380, 330, col]] as [number, number, number, string][]) {
    tube(p, [[hx, 760], [kx, 860], [fx - 30, 930], [fx + 10, 955]], 58, c);
    p.ell(fx + 25, 952, 44, 24, c, 9);
  }
  // corpo
  const bp = blobPts(300, 640, B(118, 210, 4, { egg: 0.12, rot: rad(14), nBot: 2.2 }));
  p.gradFill(bp, col, sh, light);
  p.clip(bp, () => p.ell(345, 660, 55, 170, "#f0d39a", 0, 0, 360, 14));
  p.inkRing(bp, 14, th);
  // juba (espetos)
  const cx = 355, cy = 345, mp: P2[] = [];
  for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, r = i % 2 ? 128 : 165 + 10 * Math.sin(i * 1.7); mp.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.02]); }
  p.shadedFill(mp, mane2, mane, light, 150);
  p.inkRing(mp, 13, th);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + 0.2; p.stroke([[cx + Math.cos(a) * 105, cy + Math.sin(a) * 105], [cx + Math.cos(a) * 140, cy + Math.sin(a) * 140]], 6, mane); }
  // orelhas e cabeça
  for (const x of [292, 418]) { p.ell(x, 262, 26, 24, col, 9); p.ell(x, 266, 12, 11, "#8a4a2a", 0); }
  const hp = blobPts(cx + 8, cy + 8, B(92, 92, 7, { egg: -0.1, nBot: 2.6 }));
  p.shadedFill(hp, col, sh, light, 92);
  p.inkRing(hp, 12, th);
  // focinho, olhos, nariz, boca
  p.ell(cx + 22, cy + 62, 62, 48, "#f0d39a", 8);
  olhoBravo(p, cx - 22, cy - 2, -1); olhoBravo(p, cx + 46, cy - 6, 1);
  rugido(p, cx + 24, cy + 82 + 6 * ruge, 34 + 8 * ruge, 18 + 22 * ruge);
  p.poly([[cx + 6, cy + 30], [cx + 42, cy + 30], [cx + 24, cy + 50]], "#4a2a2a", 6);
  for (const s of [-1, 1]) for (const dy of [0, 12]) p.stroke([[cx + 24 + s * 46, cy + 52 + dy], [cx + 24 + s * 88, cy + 44 + dy * 1.6]], 3, INK);
  // pata dianteira da frente: golpe
  const sx = 395, sy = 520, a = rad(-70 + 45 * sw);
  const el: P2 = [sx + Math.cos(a - 0.5) * 110, sy + Math.sin(a - 0.5) * 110], pw: P2 = [sx + Math.cos(a) * 215, sy + Math.sin(a) * 215];
  tube(p, [[sx - 30, sy + 20], el, pw], 54, col);
  pata(p, pw[0], pw[1], 34, col, (a * 180) / Math.PI);
  // marcas de golpe
  if (sw > 0.2) for (const d of [-1, 0, 1]) p.stroke([[pw[0] + 40 + d * 18, pw[1] - 60 + d * 26], [pw[0] + 95 + d * 18, pw[1] - 10 + d * 26]], 7, WHITE);
};

/** urso de pé atacando, virado para a direita. k = fase 0..1 (rugido e garras) */
export const urso = (p: Pen, k = 0, light = DEF_LIGHT) => {
  const th = thickAngle(light), col = "#6b4226", sh = mul(col, SH_FELT), lt = "#b08a62", ph = Math.PI * 2 * k;
  const ruge = 0.65 + 0.35 * Math.sin(ph), sw = Math.sin(ph);
  // braço de trás
  tube(p, [[230, 470], [150, 400], [140, 300 + 25 * sw]], 62, sh);
  pata(p, 138, 285 + 25 * sw, 36, sh, -95);
  // pernas
  for (const [x, c] of [[230, sh], [360, col]] as [number, string][]) { tube(p, [[x, 760], [x + 5, 880], [x, 945]], 80, c); p.ell(x + 22, 950, 56, 28, c, 9); }
  // corpo
  const bp = blobPts(295, 620, B(165, 245, 11, { egg: 0.18, nTop: 2.0, nBot: 2.3, rot: rad(6) }));
  p.gradFill(bp, col, sh, light);
  p.clip(bp, () => p.ell(315, 680, 90, 160, mix(col, lt, 0.45), 0, 0, 360, 6));
  p.inkRing(bp, 14, th);
  for (let i = 0; i < 18; i++) { const x = 190 + ((i * 67) % 220), y = 470 + ((i * 113) % 330); p.stroke([[x - 10, y], [x, y + 8], [x + 10, y]], 4, mul(col, [0.75, 0.72, 0.7])); }
  // cabeça
  const cx = 330, cy = 330;
  for (const x of [248, 410]) { p.ell(x, cy - 88, 36, 34, col, 10); p.ell(x, cy - 86, 17, 16, lt, 0); }
  const hp = blobPts(cx, cy, B(118, 105, 5, { egg: -0.08, nBot: 2.5 }));
  p.shadedFill(hp, col, sh, light, 110);
  p.inkRing(hp, 13, th);
  p.ell(cx + 22, cy + 52, 66, 52, lt, 8);
  olhoBravo(p, cx - 36, cy - 18, -1); olhoBravo(p, cx + 50, cy - 22, 1);
  rugido(p, cx + 24, cy + 78 + 6 * ruge, 36 + 8 * ruge, 18 + 22 * ruge);
  p.ell(cx + 24, cy + 30, 22, 15, "#241a1a", 6);
  // braço da frente erguido com garras
  const sx = 400, sy = 470, a = rad(-60 + 35 * sw);
  const pw: P2 = [sx + Math.cos(a) * 200, sy + Math.sin(a) * 200];
  tube(p, [[sx - 40, sy + 20], [sx + Math.cos(a - 0.4) * 100, sy + Math.sin(a - 0.4) * 100], pw], 66, col);
  pata(p, pw[0], pw[1], 40, col, (a * 180) / Math.PI);
};

/** pedra lisa do ribeiro (centrada em x = 300, apoiada em y = 975) */
export const pedraLisa = (p: Pen, light = DEF_LIGHT) => {
  const pts = blobPts(300, 918, B(84, 56, 3, { nTop: 2.2, nBot: 2.6, egg: 0.08, noise: 0.01 }));
  p.shadedFill(pts, "#c4beb2", "#8e897e", light, 84, 0.4);
  p.arc(272, 900, 40, 22, 200, 280, 9, "#ecE8de".toLowerCase());
  p.stroke([[330, 935], [352, 930]], 4, "#9a958a");
  p.inkRing(pts, 10, thickAngle(light));
};

/** pão e queijo (17:17-18): pano amarrado com pães redondos e queijos, apoiado em y = 975 */
export const queijo = (p: Pen, light = DEF_LIGHT) => {
  const th = thickAngle(light), pano = "#e6d6b5";
  // pano aberto no chão
  const cloth = blobPts(300, 930, B(250, 52, 8, { nTop: 2.4, nBot: 2.6 }));
  p.gradFill(cloth, pano, mul(pano, SH_CLOTH), light); p.inkRing(cloth, 9, th);
  for (const x of [-150, -60, 40, 140]) p.stroke([[300 + x, 905], [300 + x + 15, 960]], 3, mul(pano, [0.8, 0.78, 0.76]));
  // pães (pilha) à esquerda
  const pao = "#c98a4a", paoSh = "#8a5428";
  for (const [x, y, s] of [[200, 905, 1], [255, 880, 0.95], [190, 860, 0.9]] as [number, number, number][]) {
    const pb = blobPts(x, y, B(80 * s, 34 * s, x + y, { nBot: 2.6 }));
    p.gradFill(pb, pao, paoSh, light); p.inkRing(pb, 8, th);
    p.arc(x, y - 6 * s, 50 * s, 14 * s, 200, 340, 4, "#e8b878");
    for (const d of [-30, 0, 30]) p.stroke([[x + d * s - 6, y - 18 * s], [x + d * s + 6, y - 8 * s]], 3.5, paoSh);
  }
  // queijos: roda inteira + roda com fatia tirada
  const qj = "#f1d98a", qjSh = "#c8a850";
  p.ell(400, 905, 85, 30, qjSh, 8);
  p.poly([[315, 905], [315, 860], [485, 860], [485, 905]], qj, 0);
  p.stroke([[315, 860], [315, 905]], 8); p.stroke([[485, 860], [485, 905]], 8);
  p.ell(400, 860, 85, 30, mix(qj, "#ffffff", 0.25), 8);
  for (const [x, y] of [[370, 855], [420, 868], [440, 850]] as P2[]) p.ell(x, y, 8, 4, qjSh, 0);
  const w2: P2[] = [[350, 820], [455, 820], [455, 790], [350, 790]];
  p.ell(402, 820, 55, 18, qjSh, 7);
  p.poly(w2, qj, 0); p.stroke([[350, 790], [350, 820]], 7); p.stroke([[455, 790], [455, 820]], 7);
  p.ell(402, 790, 55, 18, mix(qj, "#ffffff", 0.25), 7);
  p.poly([[402, 790], [457, 790], [445, 780]], qjSh, 4);
};
