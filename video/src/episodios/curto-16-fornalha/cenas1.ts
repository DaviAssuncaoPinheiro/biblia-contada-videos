// Curto 16 — planos 1 a 16: queda, rebobina, Jerusalém, nomes, Babilônia, estátua, ordem, "menos três".
import { C, Cam, H, PI, TAU, V, W, abs, bola, brasas, c01, caixa, camera, cams, chapa, com, corLuz, cos, ent, forma, golpe, grad, halo, k01, lerp, linha, luz, max, min, onda, poli, pow, rn, sai, salta, sin, suave, sv, tubo, vai } from "./motor";
import { FUNDOF, Pos, QUENTE, fogo } from "./gl";
import { B, F, K, bate, letra, w } from "./comum";
import { ABEDE, EX, Esp, INVEJOSO, MESAQUE, Pose, REI, SADRAQUE, SOLD2, SOLDADO, TRES, cabeca, limpo, passada, passo, pessoa, povo, sombraChao } from "./gente";
import * as N from "./cenario";
export type Plano = { de: number; cena: (c: C, a: number) => Partial<Pos> | void; hud?: (c: C, a: number) => void };
const NOITE: [number, string][] = [[0, "#0b0c40"], [0.55, "#3a1a70"], [0.8, "#8a2c5a"], [1, "#e0603a"]];
const cai = (i: number, a: number): Pose => ({ atado: 1, pE: [-34 + 16 * sin(a * 7 + i), -8 + 16 * sin(a * 6 + i * 2)], pD: [34 + 14 * sin(a * 6 + i * 3), -4 - 18 * sin(a * 7 + i)], barra: -52 });
const FACE = [EX.susto, EX.dor, EX.medo];
// ---------- 1. de dentro da boca do leão: os três caem na nossa direção ----------
export const queda1 = (c: C, a: number): Partial<Pos> => {
  const u = a / 2.05, m = c01(u); N.ceu(c, NOITE, { estrelas: 60, t: a });
  com(c, () => {
    com(c, () => { halo(c, 0, 260, 700, "#ff7a3a", 0.5); luz({ dir: [0, 1], cor: "#ffb04a", f: 1, som: "#1a0c44", fs: 0.86, amb: "#b88ad0", fa: 0.45 }); N.chaoPlano(c, "#6a3a7a", "#2a1450", 380);
      const e = golpe(a, 0, 0.5); pessoa(c, SOLDADO, { x: -196, y: 500, s: 1.02 + 0.05 * u, v: 0.65, inc: 0.34 - 0.2 * u, mE: [96 + 20 * e, -262], mD: [112 + 20 * e, -226], ex: { ...EX.grito, k: 0.8 }, t: a }); pessoa(c, SOLD2, { x: 200, y: 500, s: 1.0 + 0.05 * u, v: -0.65, inc: -0.34 + 0.2 * u, mE: [-112 - 20 * e, -226], mD: [-96 - 20 * e, -262], ex: { ...EX.grito, k: 0.6 }, t: a }); }, { s: 1 + 0.1 * m });
    N.garganta(c, a, 1);
  }, { x: 540, y: 830, r: 0.02 * sin(a * 2), s: 1 + 0.13 * m });
  fogo(c, a, 0, 1180, W, 740, { alt: 470 + 120 * m, sem: 2, esc: 250, pal: FUNDOF });
  luz({ dir: [0.1, 1], cor: "#ffc45a", f: 1, som: "#22103e", fs: 0.8, amb: "#ffc8a0", fa: 0.3 });
  const q = pow(m, 1.5), R: [Esp, number, number, number, number][] = [[SADRAQUE, 196, 1000, -0.34, -0.25], [ABEDE, 884, 1010, 0.36, 0.3], [MESAQUE, 540, 1230, 0.06, -0.12]];
  R.forEach(([e, x, y, r0, vr], i) => { const s = lerp(1.2, 1.92, q), X = lerp(x, 540 + (x - 540) * 1.35, q), Y = lerp(y, y + 330, q); com(c, () => pessoa(c, e, { ...cai(i, a), y: 200, v: i === 0 ? 0.25 : i === 1 ? -0.25 : 0, ex: FACE[i], vt: -26 + 8 * sin(a * 9 + i), t: a }), { x: X, y: Y, r: r0 + vr * u + 0.03 * sin(a * 5 + i), s }); });
  fogo(c, a, 0, 1480, W, 440, { alt: 300 + 170 * q, sem: 6, esc: 260 }); brasas(c, a, 90, { v: 2.4, s: 1.3 });
  const z = a < 0.4 ? 1 + 0.03 * golpe(a, 0, 0.4) : 1; com(c, () => { letra(c, "QUEM JOGOU,", 0, 0, 178, { cor: ["#ffffff", "#ffe6a0"] }); letra(c, "MORREU", 0, 236, 262, { cor: ["#ffe15a", "#ff5a1e"], ext: "#4a0a20" }); }, { x: 540, y: 330, s: z, a: 1 - k01(a, 1.86, 1.98) });
  return { bloom: 0.85, vinh: 0.55, calor: 0.5, calorY: 0.3 };
};
// ---------- 2. a língua de fogo pega os soldados ----------
export const estouro = (t0: number) => (c: C, a: number): Partial<Pos> => {
  const t = a - t0, hit = 0.34, x = sai(a, t0 + hit, t0 + hit + 0.7), k = 0.45 + 0.4 * vai(a, t0, t0 + hit);
  N.ceu(c, [[0, "#2a0a3a"], [0.6, "#8a1f3a"], [1, "#ff7a2a"]], { estrelas: 20, t: a }); luz({ dir: [0, -0.4], cor: "#ffd27a", f: 1, som: "#240a3a", fs: 0.85, amb: "#ffa080", fa: 0.35 });
  const cam: Cam = { x: 0, y: -400 + 40 * x, z: 1.12 + 0.14 * x };
  camera(c, cam, () => { N.chaoPlano(c, "#a83a34", "#3a1038"); N.fornalha(c, a, { k, boca: 0.7 + 0.3 * k }); const g = c01((t - hit + 0.08) / 0.22); if (g > 0) { halo(c, 0, -180, 900 * g, "#ffd25a", 0.9 * (1 - k01(t, hit + 0.3, hit + 0.75))); } }, 1, 26 * golpe(a, t0 + hit, 0.6), a);
  // labareda que sai da boca na direção da câmera
  const L = c01((t - hit + 0.06) / 0.3), fim = k01(t, hit + 0.34, hit + 0.8); if (L > 0 && fim < 1) { const r = 260 + 1500 * L; com(c, () => { fogo(c, a, -r, -r, 2 * r, 2 * r, { modo: 1, raio: r, abre: -0.35 + 1.25 * fim, sem: 5, forca: 1.1 }); }, { x: 540, y: 1180, a: 1 - pow(fim, 3) }); }
  luz({ dir: [0, -1], cor: "#fff0b0", f: 1, som: "#16062e", fs: 0.95, amb: "#5a2a5a", fa: 0.75 });
  for (const l of [-1, 1] as const) { const X = 540 + l * lerp(190, 250, x), Y = 1500 - 620 * sin(min(1, x * 1.05) * PI * 0.6) + 330 * pow(x, 3), r = l * (0.05 + 0.8 * x), s = lerp(1.15, 1.8, x); com(c, () => pessoa(c, l < 0 ? SOLDADO : SOLD2, { y: 200, costas: x < 0.12, inc: l * -0.12, mE: x < 0.12 ? [-40, -230] : [-150, -330], mD: x < 0.12 ? [40, -230] : [150, -340], pE: [-40 - 30 * x, -30 * x], pD: [44 + 26 * x, -10 * x], ex: { ...EX.grito, olho: 1.2 }, vt: l * 30 * x, t: a }), { x: X, y: Y - 180, r, s }); }
  brasas(c, a, 130, { v: 3, s: 1.5 });
  return { bloom: 0.95, flash: 0.5 * golpe(a, t0 + hit - 0.02, 0.2), onda: 1 - k01(t, hit, hit + 0.5) > 0 && t > hit ? 1 - k01(t, hit, hit + 0.5) : 0, ondaR: 0.75 * k01(t, hit, hit + 0.5), ondaC: [0.5, 0.42], calor: 0.7, calorY: 0.8, vinh: 0.6 };
};
// ---------- 3. lá dentro: o fogo para em volta deles ----------
export const dentro = (t0: number, tp: number) => (c: C, a0: number): Partial<Pos> => {
  const lento = (x: number) => (x < tp ? x : tp + (x - tp) * 0.12), a = lento(a0), u = c01((a0 - t0) / (tp - t0)), g = sai(a0, tp, tp + 0.4), im = golpe(a0, tp, 0.5);
  c.fillStyle = grad(c, [0, 0], [0, H], [0, "#5a0f2a"], [0.5, "#b0301e"], [1, "#ff9a2a"]); c.fillRect(0, 0, W, H); fogo(c, a, -80, 0, W + 160, H, { alt: 2000, sem: 11, esc: 380, pal: FUNDOF, a: 0.9 });
  const z = lerp(0.94, 1.06, c01((a0 - t0) / 2.2)) + 0.05 * im;
  if (g > 0) { halo(c, 540, 900, 900 * g, "#ffe9b0", 0.55); }
  com(c, () => { fogo(c, a, -900, -900, 1800, 1800, { modo: 1, raio: 900, abre: lerp(0.18, 0.62, g), sem: 3 }); }, { x: 540, y: 900, s: z * 1.12 });
  luz({ dir: [0, 1], cor: "#ffd26a", f: 1, som: "#3a1040", fs: 0.6, amb: "#ffd0a0", fa: 0.25 });
  const R: [Esp, number, number, number, number][] = [[SADRAQUE, 250, 760, -0.5, 0.35], [ABEDE, 826, 720, 0.55, -0.4], [MESAQUE, 545, 1120, 0.12, 0.2]];
  com(c, () => R.forEach(([e, x, y, r, vr], i) => { const ent0 = 1 - sai(a0, t0, t0 + 0.55), Y = y - 960 - 900 * ent0 + 26 * onda(a * 2 + i, i); com(c, () => pessoa(c, e, { ...cai(i, a), y: 200, v: [0.2, -0.2, 0][i], ex: g > 0.3 ? [EX.assombro, EX.assombro, { ...EX.susto, k: 0.6 }][i] : FACE[i], vt: 22 * sin(a * 6 + i), t: a }), { x: x - 540, y: Y, r: r + vr * (a - t0) * 0.5, s: 1.42 }); }), { x: 540, y: 960, s: z });
  fogo(c, a, 0, 1500, W, 420, { alt: 380 - 200 * g, sem: 9, esc: 260, a: 1 - 0.2 * g }); brasas(c, a, 110, { v: 1.8, s: 1.4 }); void u;
  return { bloom: 0.8, calor: 0.8 * (1 - g), calorY: 1, onda: g > 0 && g < 1 ? 1 - g : 0, ondaR: 0.7 * g, ondaC: [0.5, 0.53], flash: 0.3 * golpe(a0, tp, 0.22), sat: 1.12 };
};
// ---------- 5. Jerusalém em chamas, os três ainda meninos ----------
const JOV = [SADRAQUE, MESAQUE, ABEDE].map(limpo);
const grilhao = (c: C, a: V, b: V) => { linha(c, `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${max(a[1], b[1]) + 60} ${b[0]} ${b[1]}`, corLuz("#d9b06a"), 9); c.save(); c.setLineDash([4, 9]); linha(c, `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${max(a[1], b[1]) + 60} ${b[0]} ${b[1]}`, corLuz("#7a5230"), 7); c.restore(); };
export const exilio = (t0: number, t1: number) => (c: C, a: number): Partial<Pos> => {
  const u = c01((a - t0) / (t1 - t0)); N.ceu(c, [[0, "#1c0a3e"], [0.42, "#7a1c4a"], [0.66, "#ff6a2a"], [1, "#ffb04a"]]); halo(c, 540, 1040, 1000, "#ff8a2a", 0.7);
  luz({ dir: [0, -1], cor: "#ff8a3a", f: 0.7, som: "#1c0c48", fs: 0.8, amb: "#8a5a9a", fa: 0.6 });
  const cam: Cam = { x: 0, y: -330, z: 0.96 + 0.05 * u }; N.fumaca(c, a, 250, 1000, 14, { alt: 1100, esp: 200, r: 150, cor: "#2a0f3a", a: 0.55 }); N.fumaca(c, a, 820, 1020, 14, { alt: 1100, esp: 200, r: 140, cor: "#2a0f3a", a: 0.55, sem: 3 });
  camera(c, cam, () => { fogo(c, a, -760, -820, 1520, 660, { alt: 480, sem: 1, esc: 230 }); N.jerusalem(c, a); fogo(c, a, -420, -430, 330, 330, { alt: 270, sem: 4, esc: 120, borda: 1 }); fogo(c, a, 300, -330, 380, 330, { alt: 260, sem: 7, esc: 130, borda: 1 }); N.chaoPlano(c, "#6a2c4a", "#1c0c34"); halo(c, 0, 10, 700, "#ff7a2a", 0.35); });
  luz({ dir: [0, -1], cor: "#ff9a3a", f: 1, som: "#14082e", fs: 0.9, amb: "#5a2a5a", fa: 0.8 }); for (let i = 0; i < 9; i++) N.figura(c, 40 + i * 128 + 20 * (a - t0), 1238 + 6 * abs(sin(a * 5 + i)), 0.06, i, 0.92);
  luz({ dir: [0, -1], cor: "#ffb04a", f: 1, som: "#1a0a40", fs: 0.85, amb: "#e8a0a0", fa: 0.35 });
  const f = (a - t0) * 1.25, X = [-265, 0, 262]; com(c, () => {
    for (const l of [-1, 1]) pessoa(c, l < 0 ? SOLDADO : SOLD2, { ...passo(f + 0.5), x: l * 500, y: 40, s: 1.12, v: -l * 0.35, ex: EX.bravo, t: a });
    JOV.forEach((e, i) => { const ps = passo(f + i * 0.33), y = 130 + (i === 1 ? 50 : 0); sombraChao(c, X[i], y, 100, 0.45); pessoa(c, e, { ...ps, x: X[i], y, s: 1.32, mE: [-24, -196 + 5 * sin(f * TAU)], mD: [24, -196 + 5 * sin(f * TAU)], mao: "punho", v: 0.25 * sin(a * 1.1 + i), cab: 0.05 * sin(a * 2 + i), ex: { ...[EX.medo, { ...EX.firme, sob: 0.3 }, EX.medo][i], boca: "firme" }, vt: 10 * sin(a * 3 + i), t: a, pisca: abs(((a * 0.6 + i * 0.37) % 1) - 0.5) < 0.03 ? 1 : 0 }); linha(c, `M${X[i] - 34} ${y - 252}Q${X[i]} ${y - 238} ${X[i] + 34} ${y - 252}`, corLuz("#d9b06a"), 15); });
    grilhao(c, [X[0] + 36, -122], [X[1] - 36, -76]); grilhao(c, [X[1] + 36, -76], [X[2] - 36, -122]);
  }, { x: 540, y: 1180, s: 1 + 0.13 * u });
  brasas(c, a, 70, { vento: 0.35, v: 1.2 }); bate(c, a, t0 + 0.12, t1 - 0.1, "JERUSALÉM", 540, 300, 150);
  return { bloom: 0.7, calor: 0.35, calorY: 0.75 };
};
// ---------- 6. o rei gigante e o punho na cidade ----------
export const gigante = (t0: number, th: number) => (c: C, a: number): Partial<Pos> => {
  const s = sai(a, t0 - 0.1, t0 + 1.1), q = golpe(a, th, 0.7), p = ent(a, th - 0.3, th), z = 1 + 0.05 * k01(a, t0, th + 1);
  N.ceu(c, [[0, "#2a0a3e"], [0.45, "#a01f3c"], [0.7, "#ff7a2a"], [1, "#ffc05a"]]); halo(c, 540, 760, 1100, "#ff9a3a", 0.75); N.fumaca(c, a, 180, 1100, 12, { alt: 1300, r: 170, cor: "#3a0f3a", a: 0.45 }); N.fumaca(c, a, 900, 1100, 12, { alt: 1300, r: 170, cor: "#3a0f3a", a: 0.45, sem: 4 });
  camera(c, { x: 0, y: -430 - 30 * k01(a, t0, th), z }, () => {
    luz({ dir: [0.25, -0.8], cor: "#ffb04a", f: 1, som: "#16083a", fs: 0.95, amb: "#4a2468", fa: 0.85 });
    com(c, () => pessoa(c, REI, { s: 2.9, ex: { ...EX.bravo, olho: 0.9 }, mE: [-70, -80], mD: [90, -90], v: 0.05, t: a }), { x: 0, y: lerp(900, 330, s) });
    const hy = lerp(900, 330, s) - 374 * 1.12 * 2.9; for (const l of [-1, 1]) { halo(c, l * 77, hy, 110, "#ff5a1e", 0.9 * s); chapa(c, bola(l * 77, hy, 15, 9), "#fff0b0", s); }
    luz({ dir: [0, -1], cor: "#ff9a3a", f: 0.9, som: "#1c0c48", fs: 0.85, amb: "#8a4a8a", fa: 0.6 }); fogo(c, a, -760, -640, 1520, 500, { alt: 330, sem: 1, esc: 200 });
    const cai0 = k01(a, th, th + 0.5); com(c, () => N.jerusalem(c, a), { y: 60 * cai0 + 20 * q, sy: 1 - 0.28 * cai0 }); if (a > th) for (let i = 0; i < 26; i++) { const t = a - th, vx = (rn(i, 1) - 0.5) * 1500, vy = -500 - rn(i, 2) * 1000, X = 40 + vx * t, Y = -330 + vy * t + 1500 * t * t; com(c, () => forma(c, caixa(-22, -16, 44 + 30 * rn(i, 3), 34, 4), i % 2 ? "#8a5560" : "#c08a6a", { s: 8, r: 4 }), { x: X, y: Y, r: t * (6 * rn(i, 5) - 3) * 3 }); }
    N.chaoPlano(c, "#4a1c44", "#160a30");
    luz({ dir: [0.3, 0.9], cor: "#ffb04a", f: 1, som: "#1a0a30", fs: 0.8, amb: "#c07a7a", fa: 0.5 }); com(c, () => N.maoRei(c, 1, () => 0), { x: 60, y: lerp(-2300, -860, p) - 60 * vai(a, th + 0.3, th + 1.1) + 14 * q, r: PI, s: 1.12 });
  }, 1, 34 * q, a);
  if (a > th) { const t = a - th; N.bolo(c, Array.from({ length: 18 }, (_, i) => [590 + (i / 17 - 0.5) * 1500 * sai(a, th, th + 0.7), 1210 - (40 + 150 * rn(i, 3)) * sai(a, th, th + 0.8), 60 + 70 * rn(i, 4) + 60 * t]), "#b0605a", 0.75 - 0.75 * t); }
  brasas(c, a, 80, { v: 1.6 });
  return { bloom: 0.75, flash: 0.45 * golpe(a, th, 0.2), calor: 0.4, calorY: 0.7, onda: a > th && a < th + 0.5 ? 1 - k01(a, th, th + 0.5) : 0, ondaR: k01(a, th, th + 0.5), ondaC: [0.54, 0.4] };
};
// ---------- 7. trocam o nome: placas de barro e o selo do rei ----------
const NOMES: [string, string, Esp][] = [["HANANIAS", "SADRAQUE", SADRAQUE], ["MISAEL", "MESAQUE", MESAQUE], ["AZARIAS", "ABEDE-NEGO", ABEDE]];
export const nomes = (t0: number, bat: number[]) => (c: C, a: number): Partial<Pos> => {
  c.fillStyle = grad(c, [0, 0], [0, H], [0, "#1c3fa8"], [1, "#0c1a5a"]); c.fillRect(0, 0, W, H); luz({ dir: [-0.5, -0.85], cor: "#ffe0a0", f: 0.9, som: "#3a1240", fs: 0.65, amb: "#ffffff", fa: 0 }); N.tijolo(c, caixa(0, 0, W, H), 1, 1.5); N.frisoRosetas(c, -20, 120, 1120, 110, 9); N.frisoRosetas(c, -20, 1660, 1120, 110, 9);
  const tr = bat.reduce((s, b) => s + golpe(a, b, 0.25), 0); com(c, () => NOMES.forEach(([v, n, e], i) => { const y = 470 + i * 385, ch = salta(a, t0 - 0.12 + i * 0.05, 0.3, 1.1), g = a >= bat[i], q = golpe(a, bat[i], 0.3); com(c, () => {
    const p = suave([[-470, -140], [-300, -158], [0, -150], [300, -160], [468, -142], [482, 0], [470, 146], [250, 158], [0, 150], [-280, 160], [-472, 144], [-484, 0]]); com(c, () => chapa(c, p, "#0a0a30", 0.45), { x: 14, y: 22 }); forma(c, p, g ? "#e2a04a" : "#c98a5a", { s: 20, r: 9 }); for (let j = 0; j < 15; j++) { const X = -150 + (j * 41) % 590, Y = j % 2 ? -124 : 122; linha(c, `M${X} ${Y - 9}l0 20M${X - 6} ${Y - 9}l12 0`, corLuz("#7a4a30"), 4, 0.5); }
    chapa(c, bola(-330, 0, 126), corLuz(g ? "#33125e" : "#6a3f58")); c.save(); c.beginPath(); c.arc(-330, 0, 126, 0, TAU); c.clip(); com(c, () => cabeca(c, g ? e : limpo(e), g ? EX.firme : { ...EX.medo, boca: "firme" }, 0.15), { x: -330, y: 22, s: 1.5 }); c.restore(); linha(c, bola(-330, 0, 126), corLuz(g ? "#ffc63a" : "#8a5a40"), 13);
    const tm = n.length > 9 ? 108 : 128; if (!g) { letra(c, v, 146, 48, v.length > 7 ? 124 : 140, { cor: ["#7a452c", "#5a2c22"], ext: "#eab888", fundo: 0.02 }); } else { letra(c, n, 146, 46, tm * (1 + 0.5 * q), { cor: ["#ffffff", "#ffd24a"], ext: "#5a1030" }); }
    if (a > bat[i] - 0.16 && a < bat[i] + 0.2) { const h = a < bat[i] ? ent(a, bat[i] - 0.16, bat[i]) : 1 - ent(a, bat[i] + 0.05, bat[i] + 0.2); com(c, () => { forma(c, caixa(-250, -130, 500, 260, 40), "#c2203a", { s: 24, r: 10 }); forma(c, caixa(-70, -640, 140, 520, 40), "#8a5a34", { s: 26, r: 9 }); com(c, () => N.roseta(c, 0, 0, 96), {}); }, { x: 146, y: -900 * (1 - h), s: 1.04 }); }
  }, { x: lerp(i % 2 ? 1700 : -700, 540, min(1.02, ch)), y: y + 10 * q, r: (i - 1) * 0.012 + 0.02 * q, s: 1 + 0.03 * k01(a, t0, bat[2] + 0.5) - 0.05 * q }); }), { x: sin(a * 90) * 12 * tr, y: cos(a * 77) * 12 * tr });
  return { bloom: 0.45, lim: 0.8, vinh: 0.5, flash: 0.14 * tr };
};
// ---------- 8. chefes na Babilônia ----------
export const chefes = (t0: number, tv: number) => (c: C, a: number): Partial<Pos> => {
  const u = c01((a - t0) / 2.6), g = a >= tv, q = golpe(a, tv, 0.45); N.ceu(c, [[0, "#3a7ae8"], [0.45, "#8ac6f6"], [0.75, "#ffe2a0"], [1, "#fff0c0"]]); luz({ dir: [0.15, -1], cor: "#fff2c0", f: 0.9, som: "#2a1a78", fs: 0.62, amb: "#ffffff", fa: 0 }); N.raios(c, 540, 760, "#fff0b0", 0.6, a);
  camera(c, { x: 0, y: -470 + 40 * u, z: 0.93 + 0.09 * u }, () => { N.nuvem(c, -520 + a * 12, -1420, 1.2, "#ffffff", 0.9); N.nuvem(c, 460 + a * 10, -1560, 0.9, "#ffffff", 0.8); N.portaIshtar(c, a); halo(c, 0, -330, 520, "#fff0b0", 0.55); N.piso(c, "#efb468", "#b8683a", "#8a4a2a", 0, -240); for (const l of [-1, 1]) { N.palmeira(c, l * 640, 60, 1.5, a); for (let i = 0; i < 3; i++) pessoa(c, povo(i * 2 + (l > 0 ? 1 : 0)), { x: l * (380 + i * 90), y: 60 + i * 34, s: 0.78, v: -l * 0.4, inc: l * -0.34 * (g ? 1 : 0.2), cab: l * -0.2, ex: EX.leve, t: a }); } });
  const f = (a - t0) * 1.15; [0, 2, 1].forEach((i) => { const e = TRES[i], x = [250, 540, 832][i], y = 1395 + (i === 1 ? 60 : 0); sombraChao(c, x, y, 120, 0.4); pessoa(c, g ? e : { ...e, tun: "#d8b98a", tun2: "#a07a56", trim: "#c79a62" }, { ...passo(f + i * 0.3, 0.9), x, y, s: 1.36 + 0.08 * u + 0.05 * q, chefe: g, ex: g ? [EX.calma, EX.firme, EX.leve][i] : EX.calma, vt: g ? 16 + 6 * sin(a * 4 + i) : 4, v: [0.12, 0, -0.12][i], t: a, pisca: abs(((a * 0.5 + i * 0.29) % 1) - 0.5) < 0.03 ? 1 : 0 }); if (q > 0) { for (let j = 0; j < 9; j++) { const an = (j / 9) * TAU, R = 330 * (1 - q) + 60; chapa(c, poli([[x + cos(an) * R, y - 260 + sin(an) * R - 16], [x + cos(an) * R + 7, y - 260 + sin(an) * R], [x + cos(an) * R, y - 260 + sin(an) * R + 16], [x + cos(an) * R - 7, y - 260 + sin(an) * R]]), "#fff2b0", q); } } });
  N.poeira(c, a, 46, "#fff6d8", 0.7); return { bloom: 0.42, lim: 0.82, vinh: 0.35, flash: 0.4 * q };
};
// ---------- 9. a estátua, andar por andar ----------
export const subida = (t0: number, t1: number, tn: number) => (c: C, a: number): Partial<Pos> => {
  const s = vai(a, t0 + 0.25, tn - 0.05), z0 = vai(a, tn - 0.25, tn + 0.4), cam: Cam = cams({ x: 60, y: lerp(-420, -2430, s), z: 0.98 }, { x: 60, y: -1216, z: 0.385 }, z0);
  N.ceu(c, [[0, "#1f5fd8"], [0.5, "#6ab8f4"], [0.8, "#ffe2a8"], [1, "#ffd48a"]]); luz({ dir: [-0.65, -0.65], cor: "#fff4c8", f: 0.9, som: "#6a2a70", fs: 0.62, amb: "#ffffff", fa: 0 });
  camera(c, { ...cam, y: cam.y * 0.9 }, () => { N.nuvem(c, -420 + a * 16, -1500, 1.4, "#ffffff", 0.95); N.nuvem(c, 420 + a * 12, -2150, 1.7, "#ffffff", 0.9); N.nuvem(c, -500 + a * 10, -2700, 1.2, "#ffffff", 0.85); N.nuvem(c, 640 + a * 9, -900, 1.1, "#ffffff", 0.8); }, 0.9);
  camera(c, cam, () => {
    N.zigurate(c, -760, 0, 1.05, "#c98a5a", "#2f62d0"); N.muralha(c, -1500, 0, 3000, 190, "#d9a066", 14, 6); N.chaoPlano(c, "#f0c070", "#c07a3a"); N.palmeira(c, 640, 10, 1.4, a); N.palmeira(c, -560, 20, 1.2, a); const nd = 9, P = 300;
    for (let i = 0; i < nd; i++) { const y = -i * P, on = k01(-cam.y + 640 / cam.z, i * P, i * P + 160) * (a > t0 + 0.25 ? 1 : 0), ac = max(on, z0); if (ac <= 0) continue; com(c, () => { chapa(c, caixa(300, y - P + 8, 300, P - 16, 12), "#2a4a9a", 0.42); linha(c, caixa(300, y - P + 8, 300, P - 16, 12), "#ffffff", 7, 0.95); for (const X of [330, 420, 510]) chapa(c, caixa(X, y - P + 70, 60, 120, 8), "#fff0b0", 0.92); letra(c, `${i + 1}`, 700, y - P / 2 + 62, 170, { cor: ["#ffffff", "#ffe08a"], ext: "#2a1a5a" }); }, { a: ac }); }
    N.estatua(c, a, { brilho: k01(a, tn + 0.1, tn + 0.9) }); for (let i = 0; i < 9; i++) N.figura(c, -640 + i * 62, 40 + (i % 3) * 26, 0, i, 0.86); for (let i = 0; i < 4; i++) N.figura(c, 300 + i * 70, 60 + (i % 2) * 30, 0, i + 3, 0.86, -1);
  }, 1, 10 * golpe(a, tn + 0.02, 0.3), a);
  halo(c, 300, 200, 700, "#fff2c0", 0.3); bate(c, a, tn, t1, "27 METROS", 540, 250, 190); void tubo; return { bloom: 0.32, lim: 0.88, vinh: 0.35, sat: 1.15 };
};
// ---------- 10. a música ----------
export const musica = (t0: number) => (c: C, a: number): Partial<Pos> => {
  const u = a - t0; c.fillStyle = grad(c, [0, 0], [0, H], [0, "#d8401e"], [0.6, "#ff8a2a"], [1, "#ffc24a"]); c.fillRect(0, 0, W, H); for (let i = 7; i >= 0; i--) { const r = (((u * 1.25 + i / 8) % 1) * 1.0) * 1700; linha(c, bola(850, 520, r), i % 2 ? "#ffe08a" : "#fff6d0", 34 * (1 - r / 1800) + 4, 0.55 * (1 - r / 1700)); }
  luz({ dir: [0.6, -0.7], cor: "#fff0b0", f: 1, som: "#6a1240", fs: 0.65, amb: "#ffffff", fa: 0 }); const b = abs(sin(u * 11)); [2, 1, 0].forEach((i) => { const x = 90 + i * 245, y = 1540 + i * 70 - i * 130, r = -0.62 - i * 0.04 + 0.03 * b; pessoa(c, { ...povo(i + 2), chapeu: "faixa" }, { x, y, s: 1.75, v: 0.7, inc: -0.12, cab: -0.2, mD: [120, -350], mE: [70, -330], ex: { ...EX.firme, boca: "oh", k: 0.2, olho: 0.35 }, t: a }); com(c, () => { const g = 1 + 0.05 * b; forma(c, sv(`M0 -13L360 -22C450 -28 520 -${70 * g} 570 -${128 * g}L596 -${120 * g}Q640 0 596 ${120 * g}L570 ${128 * g}C520 ${70 * g} 450 28 360 22L0 13Z`), "#ffc63a", { s: 24, r: 9, g: ["#c9781e", [0, -40], [0, 90]] }); chapa(c, bola(590, 0, 30, 118 * g), corLuz("#7a3012")); for (const X of [70, 190, 320]) forma(c, caixa(X, -28, 26, 56, 8), "#fff0b0", { s: 8, r: 4 }); }, { x: x + 95, y: y - 590, r, s: 1.05 }); });
  return { bloom: 0.5, lim: 0.8, vinh: 0.35, onda: 0.4, ondaR: (u * 1.3) % 0.9, ondaC: [0.78, 0.73] };
};
// ---------- 11. todos no chão ----------
export const joelhos = (t0: number, th: number) => (c: C, a: number): Partial<Pos> => {
  const q = golpe(a, th, 0.45), k = ent(a, th - 0.24, th) * 0.5 + 0.5 * vai(a, th + 0.12, th + 0.4); N.ceu(c, [[0, "#ff8a2a"], [0.5, "#ffc24a"], [1, "#fff0b0"]]); halo(c, 700, 620, 700, "#fff6d8", 0.9); chapa(c, bola(700, 620, 250), "#fffbe8");
  luz({ dir: [0.4, -0.9], cor: "#fff0b0", f: 1, som: "#4a1050", fs: 0.8, amb: "#e09a9a", fa: 0.4 }); camera(c, { x: 0, y: -300, z: 1 + 0.05 * k01(a, t0, th + 0.6) }, () => { com(c, () => N.estatua(c, a), { x: 300, y: -40, s: 0.42 }); N.chaoPlano(c, "#c9683a", "#4a1444"); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const d = (i * 0.02 + j * 0.03) * 0.8; N.figura(c, -620 + i * 215 + j * 70, 40 + j * 190, c01(k * 1.1 - d), i + j * 5, 1.75 + j * 0.55); } }, 1, 24 * q, a);
  if (a > th) { const t = a - th; N.bolo(c, Array.from({ length: 13 }, (_, i) => [i * 92 - 10, 1450 - (60 + 120 * rn(i, 3)) * sai(a, th, th + 0.6), 70 + 60 * rn(i, 4) + 60 * t]), "#ffe0b0", 0.55 - 0.9 * t); } bate(c, a, th - 0.02, 99, "AJOELHA", 540, 330, 250, { cor: ["#ffffff", "#ffd24a"] });
  return { bloom: 0.5, lim: 0.78, vinh: 0.4, flash: 0.25 * golpe(a, th, 0.15) };
};
// ---------- 12. senão, fogo ----------
export const ameaca = (t0: number, tf: number) => (c: C, a: number): Partial<Pos> => {
  const k = 0.12 + 0.16 * k01(a, t0, tf - 0.1) + 0.6 * sai(a, tf, tf + 0.25), q = golpe(a, tf, 0.6), u = c01((a - t0) / 1.8); N.ceu(c, [[0, "#0b0c40"], [0.6, "#3a1668"], [1, "#a02c4a"]], { estrelas: 90, t: a }); luz({ dir: [0, -0.9], cor: "#ff9a4a", f: 0.75, som: "#1a1058", fs: 0.82, amb: "#a890e0", fa: 0.45 });
  camera(c, { x: 0, y: -600 + 80 * u, z: 0.8 + 0.22 * vai(a, t0, tf) + 0.05 * q }, () => { N.piso(c, "#5a2c74", "#1c0f3e", "#ff8a4a", 0, -260); N.fornalha(c, a, { k, olho: a > tf - 0.35 ? 1 : 0.1, boca: 0.45 + 0.55 * sai(a, tf - 0.12, tf + 0.1) }); if (a > tf) for (const l of [-1, 1]) halo(c, l * 158, -668, 330, "#ffb03a", 0.9); com(c, () => { for (const l of [-1, 1]) N.figura(c, l * 420, 60, 0, l + 3, 1, l < 0 ? 1 : -1); }); }, 1, 26 * q, a);
  if (a > tf) { const g = k01(a, tf, tf + 0.5), r = 300 + 1500 * sai(a, tf, tf + 0.5); com(c, () => fogo(c, a, -r, -r, 2 * r, 2 * r, { modo: 1, raio: r, abre: -0.3 + 1.2 * g, sem: 8 }), { x: 540, y: 1330, a: 1 - pow(g, 3) }); } brasas(c, a, 90, { v: 1.6 });
  return { bloom: 0.75, vinh: 0.6, flash: 0.35 * golpe(a, tf, 0.2), calor: a > tf ? 0.7 : 0.2, calorY: 0.6 };
};
// ---------- 13. só pra Deus ----------
export const oracao = (t0: number) => (c: C, a: number): Partial<Pos> => {
  const u = a - t0; c.fillStyle = grad(c, [0, 0], [0, H], [0, "#0e1650"], [1, "#1a0e40"]); c.fillRect(0, 0, W, H); luz({ dir: [-0.45, -0.9], cor: "#bcd0ff", f: 0.95, som: "#0c0a3a", fs: 0.8, amb: "#7a8ae0", fa: 0.6 });
  camera(c, { x: 0, y: -420, z: 1 + 0.045 * u }, () => {
    N.parede(c, caixa(-900, -1700, 1800, 1700), "#26348a", { s: 0, r: 0, e: 1.2 }); const jan = sv("M-420 -640V-1120C-420 -1310 -120 -1310 -120 -1120V-640Z"); linha(c, jan, corLuz("#4a5ab8"), 60); c.save(); c.clip(jan); c.fillStyle = grad(c, [0, -1280], [0, -640], [0, "#1a3a9a"], [1, "#6a8ae8"]); c.fillRect(-500, -1400, 500, 900); for (let i = 0; i < 26; i++) chapa(c, bola(-420 + rn(i, 1) * 300, -1270 + rn(i, 2) * 500, 2 + 3 * rn(i, 3)), "#ffffff", 0.5 + 0.5 * abs(sin(a * 2 + i))); halo(c, -270, -1010, 360, "#cfe0ff", 0.8); chapa(c, bola(-270, -1010, 84), "#fffbe8"); c.restore(); linha(c, "M-270 -1260V-640M-420 -900H-120", corLuz("#4a5ab8"), 17);
    N.piso(c, "#2c2a7a", "#120a36", "#5a6ad0", 0, -260);
    c.save(); c.globalCompositeOperation = "lighter"; const fx = (x: number, l: number, q: number) => { c.fillStyle = grad(c, [-270, -1000], [260, 200], [0, `rgba(190,212,255,${0.42 * q})`], [1, "rgba(150,180,255,0)"]); c.fill(poli([[-400 + x, -1200], [-150 + x, -1200], [420 + l, 330], [-250 + l, 330]])); }; fx(0, 0, 1); fx(20, 90, 0.5); c.restore();
    [[-250, 60, SADRAQUE], [250, 60, ABEDE], [0, 150, MESAQUE]].forEach(([x, y, e], i) => { const X = x as number, Y = y as number; sombraChao(c, X + 40, Y, 170, 0.55); pessoa(c, e as Esp, { x: X, y: Y, s: 1.42, joelho: true, mE: [-9, -246], mD: [9, -246], frente: true, ab: 1.5 * sin(a * 1.8 + i), cab: 0.1, cabY: 6, ex: EX.paz, vt: 3 * sin(a + i), t: a }); });
  }); N.poeira(c, a, 60, "#dfe8ff", 0.75); return { bloom: 0.6, lim: 0.7, vinh: 0.6, somb: "#0a1040", luz: "#eef2ff" };
};
// ---------- 14. todo mundo caiu: onda de dominó ----------
export const domino = (t0: number, t1: number, tc: number) => (c: C, a: number): Partial<Pos> => {
  const v = 1500, fr0 = (x: number) => -500 + v * max(0, x - t0 - 0.25), tp = min(a, tc), fr = fr0(tp) + 3600 * max(0, a - tc), cx = lerp(-60, fr0(tp) - 160, vai(tp, t0 + 0.1, t0 + 0.9)) + 380 * sai(a, tc, t1 + 0.2); N.ceu(c, [[0, "#ff9a3a"], [0.5, "#ffc95a"], [1, "#fff2c0"]]); halo(c, 540, 700, 900, "#fff6d8", 0.6); luz({ dir: [0.55, -0.8], cor: "#fff2c0", f: 1, som: "#5a1450", fs: 0.72, amb: "#ffffff", fa: 0 });
  const cam: Cam = { x: cx, y: -330, z: 1 + 0.04 * k01(a, t0, t1) - 0.12 * sai(a, tc, t1), r: -2 }; camera(c, { ...cam, x: cx * 0.25 }, () => { for (let i = 0; i < 4; i++) N.zigurate(c, -500 + i * 760, 0, 0.8, "#e08a5a", "#4a7ae0"); });
  camera(c, { ...cam, x: cx * 0.55 }, () => { N.muralha(c, -1400, 0, 5000, 230, "#e0a060", 24, 9); for (let i = 0; i < 9; i++) N.palmeira(c, -700 + i * 420, 0, 1.25, a); });
  camera(c, cam, () => { N.chaoPlano(c, "#eaa050", "#a0442e"); for (let j = 0; j < 4; j++) { const s = 1.1 + j * 0.42, d = 128 + j * 36, i0 = Math.floor((cx - 900) / d), i1 = Math.ceil((cx + 900) / d); for (let i = i0; i <= i1; i++) { const x = i * d + j * 47, k = c01((fr - x) / 420), q = k <= 0 ? -0.04 * k01(fr - x, -260, 0) : vai(k, 0, 0.55) * 0.5 + 0.5 * vai(k, 0.4, 1); N.figura(c, x, 20 + j * 130 - 14 * sin(k * PI), max(0, q), ((i % 40) + 40) * 3 + j * 5, s); if (k > 0.5 && k < 1) { c.globalAlpha = 0.5 * (1 - k); chapa(c, bola(x, 24 + j * 130, 90, 26), "#fff0c8"); c.globalAlpha = 1; } } } });
  return { bloom: 0.4, lim: 0.84, vinh: 0.35 };
};
// ---------- 15. menos três: de cima ----------
const emPe = (c: C, e: Esp, x: number, y: number, a: number) => { com(c, () => { c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = grad(c, [0, 0], [-560, 430], [0, "rgba(70,16,80,.85)"], [0.8, "rgba(90,30,90,.55)"], [1, "rgba(90,30,90,0)"]); c.fill(suave([[-6, -34], [40, 20], [-380, 372], [-470, 420], [-500, 380], [-440, 310]])); c.beginPath(); c.arc(-512, 420, 52, 0, TAU); c.fill(); c.restore(); forma(c, bola(0, 0, 66, 40), e.tun, { s: 14, r: 8 }); for (const l of [-1, 1]) forma(c, bola(l * 60, 5, 17, 21), e.tun, { s: 7, r: 5 }); if (e.cabelo === "cachos") for (let i = 0; i < 8; i++) forma(c, bola(cos(i * 0.785) * 22, -4 + sin(i * 0.785) * 22, 15), e.cab, { s: 6, r: 4 }); forma(c, bola(0, -4, 31, 34), e.cab, { s: 10, r: 6 }); }, { x, y, r: 0.03 * sin(a * 2 + x), s: 1.12 }); };
export const decima = (t0: number, t1: number) => (c: C, a: number): Partial<Pos> => {
  const u = 0.5 * sai(a, t0, t0 + 0.5) + 0.5 * vai(a, t0, t1 + 0.2), z = lerp(2.3, 0.78, u); luz({ dir: [0.7, -0.6], cor: "#fff2b8", f: 1, som: "#5a1a60", fs: 0.65, amb: "#ffffff", fa: 0 }); c.fillStyle = "#f2b45a"; c.fillRect(0, 0, W, H);
  com(c, () => { c.fillStyle = "#f2b45a"; c.fillRect(-3000, -3000, 6000, 6000); for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const x = i * 158 + (abs(j) % 2) * 79, y = j * 196; if (abs(x) < 330 && abs(y) < 150) continue; c.drawImage(N.deCima((i * 7 + j * 3 + 700) % 8), x - 90 + 5 * sin(i * 3 + j), y - 132, 180, 264); } halo(c, 0, 0, 560, "#fff6c8", 0.75); emPe(c, SADRAQUE, -178, 8, a); emPe(c, MESAQUE, 0, 0, a); emPe(c, ABEDE, 178, 8, a); }, { x: 540, y: 900, s: z, r: lerp(-0.22, 0.08, u) });
  return { bloom: 0.4, lim: 0.84, vinh: 0.65 };
};
// ---------- 16. correm pra contar pro rei ----------
export const denuncia = (t0: number, tr: number) => (c: C, a: number): Partial<Pos> => {
  const u = a - t0, v = 1150, x = -200 + v * u; luz({ dir: [-0.2, -0.9], cor: "#ffb45a", f: 0.85, som: "#160a48", fs: 0.8, amb: "#e0c0ff", fa: 0.3 }); const cx = min(x + 60, v * (tr - t0) + 60);
  camera(c, { x: cx, y: -390, z: 1.05, r: 1.4 }, () => { for (let i = -1; i < 4; i++) com(c, () => N.salao(c, a), { x: i * 1190 }); N.piso(c, "#4a2a8a", "#1c1048", "#ffb45a", 0, -260);
    const X = v * (tr - t0) + 330, pv = sai(a, tr - 0.1, tr + 0.25); pessoa(c, REI, { x: X, y: 110, s: 1.72, v: -0.55 * pv, cab: -0.06 * pv, ex: pv > 0.5 ? { ...EX.bravo, ol: [-0.8, 0.2] } : EX.calma, mE: [-90, -190], mD: [96, -170], t: a });
    for (const i of [1, 0]) { const px = min(x - i * 200, v * (tr - t0) - 70 - i * 170), pa = px < x - i * 200, f = u * 2.7 + i * 0.4; sombraChao(c, px, 110 + i * 14, 110, 0.5); pessoa(c, i ? { ...INVEJOSO, tun: "#7a2c5a", tun2: "#4a1444" } : INVEJOSO, pa ? { x: px, y: 110 + i * 14, s: 1.4, v: 0.75, inc: 0.12, mD: [150, -330 + 10 * sin(a * 22)], mE: [60, -200], mao: "dedo", ex: { ...EX.susto, boca: "fala", k: 0.5 + 0.5 * sin(a * 26) }, t: a } : { ...passada(f, 86, 60), x: px, y: 110 + i * 14, s: 1.4, v: 0.75, inc: 0.3, ex: { ...EX.susto, k: 0.6 }, vt: -30, t: a }); }
  }); if (a < tr) { c.save(); c.globalCompositeOperation = "lighter"; for (let i = 0; i < 16; i++) { const y = 260 + rn(i, 2) * 1300, X = ((rn(i, 3) * 2200 - u * 5200) % 2200 + 2200) % 2200 - 500; linha(c, `M${X} ${y}h${260 + 300 * rn(i, 4)}`, "#ffd8a0", 5, 0.28); } c.restore(); }
  return { bloom: 0.6, vinh: 0.55 };
};
void W; void H; void B; void F; void K; void w; void QUENTE; void salta; void onda;
