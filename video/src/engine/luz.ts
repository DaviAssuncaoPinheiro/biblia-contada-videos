// Presets de luz por cena (STYLE.md §4). O sol é RELATIVO À CÂMERA e congelado por plano: az = graus a partir do eixo
// da câmera (0 = contraluz, +90 = direita da tela, 180 = atrás da câmera), el = elevação. lit/shade/lift são
// multiplicadores lineares do sombreamento em dois tons (shade.ts). Cores de céu/névoa = alvo NA TELA (untone()).
import * as THREE from "three";
import { TONE, CHAR, untone } from "./shade";
import { GradeParams } from "./grade";

type C3 = [number, number, number];
export type Luz = {
  az: number; el: number; lit: C3; shade: C3; lift: C3; lambert: number; sideK: number; term: number; sat: number; bounce: C3;
  charTint: C3; charShade: number; charGrad: number; bodyGrad: number; sideTint: C3;
  ceu: { c: string[]; e: number[] }; sol: string; solTam: number; nevoa: string; nevoaPerto: number; nevoaLonge: number;
  nuvem: { lit: string; mid: string; shade: string }; nuvens: number; blob: C3;
  grade: GradeParams;
  /** 0..1: estrelas no céu (noite) */
  estrelas?: number;
};

const G_DIA: GradeParams = { ky: [0, 0.1, 0.28, 0.6, 0.835, 0.945, 1], sat: [1.0, 1.06, 1.0], tintS: [0.01, 0.002], tintM: [0, 0], tintH: [0.006, 0], vig: [0.12, 0.45] };
const G_OURO: GradeParams = { ky: [0, 0.09, 0.245, 0.54, 0.8, 0.93, 1], sat: [1.0, 1.12, 1.15], tintS: [0.02, 0.002], tintM: [0, 0], tintH: [-0.012, 0.006], vig: [0.2, 0.4] };
const G_NOITE: GradeParams = { ky: [0, 0.08, 0.22, 0.5, 0.78, 0.93, 1], sat: [1.0, 1.1, 1.2], tintS: [0.035, -0.005], tintM: [0.01, 0], tintH: [-0.01, 0.01], vig: [0.28, 0.38] };
const G_CHUVA: GradeParams = { ky: [0, 0.1, 0.27, 0.56, 0.8, 0.93, 1], sat: [0.95, 0.98, 0.95], tintS: [0.03, -0.01], tintM: [0.015, -0.008], tintH: [0.005, 0], vig: [0.22, 0.42] };

const base = { lambert: 0.35, sideK: 0.84, term: 0.2, sat: 1.08, bounce: [0, 0, 0] as C3, charShade: 0.86, charGrad: 0.07, bodyGrad: 0.2, sideTint: [0.92, 0.9, 0.96] as C3 };

export const LUZES = {
  seca: {
    ...base, az: 70, el: 58, lit: [1.66, 1.55, 1.3], shade: [0.34, 0.32, 0.44], lift: [0.05, 0.06, 0.11], sat: 1.1,
    charTint: [1.0, 0.95, 0.88], blob: [0.6, 0.56, 0.58],
    ceu: { c: ["#e6e4dc", "#b9d3ec", "#6fa6e4", "#3f86d9", "#2a6cc8"], e: [0, 3, 9, 20, 45] }, sol: "#fff6d8", solTam: 1.4,
    nevoa: "#dfe2df", nevoaPerto: 40, nevoaLonge: 520, nuvem: { lit: "#fbf8f1", mid: "#e1e5f3", shade: "#c3cbe9" }, nuvens: 4, grade: G_DIA,
  },
  manha: {
    ...base, az: 55, el: 22, lit: [1.6, 1.36, 1.04], shade: [0.3, 0.3, 0.44], lift: [0.05, 0.06, 0.13],
    charTint: [1.0, 0.9, 0.8], blob: [0.62, 0.58, 0.62],
    ceu: { c: ["#f8dcb2", "#ecd7c2", "#a9c3e0", "#6f9fd8", "#4a7fc8"], e: [0, 4, 10, 20, 45] }, sol: "#fff0c8", solTam: 1.6,
    nevoa: "#f0dcc2", nevoaPerto: 40, nevoaLonge: 480, nuvem: { lit: "#fff2de", mid: "#eedcd4", shade: "#c6c2dc" }, nuvens: 5, grade: G_DIA,
  },
  tarde: {
    ...base, az: 16, el: 9, lit: [1.62, 0.84, 0.36], shade: [0.27, 0.2, 0.27], lift: [0.08, 0.06, 0.11], term: 0.07, sat: 1.1, bounce: [0.04, 0.02, 0] as C3,
    charTint: [1.0, 0.8, 0.6], charShade: 0.88, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.85, 0.8, 0.95], blob: [0.75, 0.72, 0.9],
    ceu: { c: ["#ffc47c", "#f7ae78", "#e8967c", "#b07a8c", "#6a4f8c"], e: [0, 4, 10, 20, 40] }, sol: "#ffcf9e", solTam: 2.2,
    nevoa: "#f0b48a", nevoaPerto: 50, nevoaLonge: 420, nuvem: { lit: "#ffd2a8", mid: "#f2a08f", shade: "#a98fc4" }, nuvens: 6, grade: G_OURO,
  },
  escuro: {
    ...base, az: 12, el: 5, lit: [1.05, 0.58, 0.4], shade: [0.11, 0.11, 0.24], lift: [0.04, 0.05, 0.14], term: 0.07, sat: 1.05,
    charTint: [0.92, 0.78, 0.74], charShade: 0.84, charGrad: 0.12, bodyGrad: 0.3, sideTint: [0.78, 0.76, 0.95], blob: [0.7, 0.7, 0.85],
    ceu: { c: ["#c0705a", "#8f5a6a", "#5a4a70", "#3a3a5c", "#24304A"], e: [0, 3, 9, 18, 40] }, sol: "#ffb080", solTam: 1.8,
    nevoa: "#9a6a6a", nevoaPerto: 40, nevoaLonge: 380, nuvem: { lit: "#c88a7a", mid: "#6a5a7a", shade: "#33334f" }, nuvens: 12, grade: G_NOITE,
  },
  fogo: {
    ...base, az: 0, el: 25, lit: [2.3, 1.25, 0.48], shade: [0.12, 0.1, 0.24], lift: [0.05, 0.04, 0.12], term: 0.1, sat: 1.12, bounce: [0.06, 0.03, 0] as C3,
    charTint: [1.0, 0.8, 0.58], charShade: 0.8, charGrad: 0.14, bodyGrad: 0.3, sideTint: [0.75, 0.7, 0.95], blob: [0.7, 0.66, 0.82],
    ceu: { c: ["#e0804a", "#9a4a4a", "#5a3050", "#32284a", "#1e2238"], e: [0, 3, 9, 18, 40] }, sol: "#000000", solTam: 0,
    nevoa: "#a05a4a", nevoaPerto: 40, nevoaLonge: 360, nuvem: { lit: "#e0905a", mid: "#6a3a4a", shade: "#2a2236" }, nuvens: 12, grade: G_NOITE,
  },
  chuva: {
    ...base, az: 40, el: 40, lit: [0.82, 0.9, 1.04], shade: [0.34, 0.38, 0.54], lift: [0.04, 0.05, 0.11], term: 0.45, lambert: 0.5, sat: 0.95,
    charTint: [0.88, 0.92, 1.0], charShade: 0.9, charGrad: 0.05, bodyGrad: 0.15, sideTint: [0.9, 0.92, 1.0], blob: [0.7, 0.72, 0.8],
    ceu: { c: ["#7f90aa", "#68799a", "#4f6084", "#3a4a6c", "#24304A"], e: [0, 4, 11, 22, 45] }, sol: "#000000", solTam: 0,
    nevoa: "#6f8099", nevoaPerto: 15, nevoaLonge: 240, nuvem: { lit: "#8692a8", mid: "#5c6882", shade: "#39425a" }, nuvens: 18, grade: G_CHUVA,
  },
  // ---- noite (ep. 2): lua fria, estrelas ----
  noite: {
    ...base, az: 60, el: 32, lit: [0.62, 0.76, 1.15], shade: [0.09, 0.1, 0.21], lift: [0.03, 0.04, 0.1], term: 0.18, sat: 1.0,
    charTint: [0.74, 0.82, 1.0], charShade: 0.86, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.8, 0.84, 1.0], blob: [0.55, 0.58, 0.72],
    ceu: { c: ["#34406a", "#222e52", "#16203e", "#0d152c", "#070b1a"], e: [0, 4, 12, 25, 55] }, sol: "#eef2ff", solTam: 1.15,
    nevoa: "#1d2742", nevoaPerto: 20, nevoaLonge: 240, nuvem: { lit: "#4a5680", mid: "#2c3658", shade: "#1a2140" }, nuvens: 3, grade: G_NOITE, estrelas: 1,
  },
  /** quarto de madrugada: luar entrando pela janela, interior azul-violeta */
  quarto: {
    ...base, az: 60, el: 32, lit: [0.75, 0.88, 1.3], shade: [0.13, 0.13, 0.27], lift: [0.05, 0.05, 0.13], term: 0.15, sat: 1.0, lambert: 0.4,
    charTint: [0.76, 0.82, 1.0], charShade: 0.86, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.8, 0.84, 1.0], blob: [0.5, 0.52, 0.66],
    ceu: { c: ["#3a4a78", "#26345c", "#16203e", "#0d152c", "#070b1a"], e: [0, 4, 12, 25, 55] }, sol: "#eef2ff", solTam: 1.2,
    nevoa: "#1a2240", nevoaPerto: 30, nevoaLonge: 400, nuvem: { lit: "#4a5680", mid: "#2c3658", shade: "#1a2140" }, nuvens: 2, grade: G_NOITE, estrelas: 1,
  },
  /** lamparina (templo de Silo, Samuel): luz quente de chama num lugar escuro */
  lamparina: {
    ...base, az: 30, el: 20, lit: [1.3, 0.82, 0.4], shade: [0.11, 0.09, 0.2], lift: [0.05, 0.04, 0.1], term: 0.1, sat: 1.1, bounce: [0.05, 0.03, 0] as C3,
    charTint: [1.0, 0.86, 0.66], charShade: 0.84, charGrad: 0.12, bodyGrad: 0.28, sideTint: [0.8, 0.76, 0.95], blob: [0.62, 0.6, 0.74],
    ceu: { c: ["#3a3a60", "#262c50", "#16203e", "#0d152c", "#070b1a"], e: [0, 4, 12, 25, 55] }, sol: "#000000", solTam: 0,
    nevoa: "#24223a", nevoaPerto: 25, nevoaLonge: 260, nuvem: { lit: "#4a5680", mid: "#2c3658", shade: "#1a2140" }, nuvens: 2, grade: G_OURO, estrelas: 1,
  },
  /** glória: tempestade escura iluminada por dentro do redemoinho (luz branca-dourada) */
  gloria: {
    ...base, az: 0, el: 30, lit: [2.15, 1.85, 1.35], shade: [0.12, 0.12, 0.24], lift: [0.05, 0.05, 0.12], term: 0.12, sat: 1.06,
    charTint: [1.0, 0.94, 0.82], charShade: 0.8, charGrad: 0.14, bodyGrad: 0.3, sideTint: [0.75, 0.72, 0.95], blob: [0.66, 0.64, 0.8],
    ceu: { c: ["#b8a88a", "#6f6a78", "#46485e", "#2a2c44", "#181a2c"], e: [0, 3, 9, 18, 40] }, sol: "#000000", solTam: 0,
    nevoa: "#6a6470", nevoaPerto: 30, nevoaLonge: 300, nuvem: { lit: "#a89a8a", mid: "#55506a", shade: "#26243a" }, nuvens: 16, grade: G_NOITE,
  },
  /** manhã entrando pela janela (fecho) */
  amanhecer: {
    ...base, az: 50, el: 22, lit: [1.85, 1.42, 0.98], shade: [0.42, 0.34, 0.4], lift: [0.12, 0.09, 0.1], sat: 1.06,
    charTint: [1.0, 0.92, 0.8], blob: [0.62, 0.58, 0.64],
    ceu: { c: ["#ffd9a8", "#f4d2b8", "#b9cbe6", "#7fa8dd", "#5585cc"], e: [0, 4, 10, 20, 45] }, sol: "#fff0c8", solTam: 1.8,
    nevoa: "#f0d8c0", nevoaPerto: 40, nevoaLonge: 480, nuvem: { lit: "#fff2de", mid: "#eedcd4", shade: "#c6c2dc" }, nuvens: 5, grade: G_OURO,
  },
} satisfies Record<string, Luz>;
export type NomeLuz = keyof typeof LUZES;

const v3 = (u: { value: THREE.Vector3 }, c: C3) => u.value.set(c[0], c[1], c[2]);
const L = (a: number, b: number, t: number) => a + (b - a) * t;
const L3 = (a: C3, b: C3, t: number): C3 => [L(a[0], b[0], t), L(a[1], b[1], t), L(a[2], b[2], t)];
const LC = (a: string, b: string, t: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();

/** mistura dois presets (transições de hora do dia dentro de um plano) */
export const misturaLuz = (a: Luz, b: Luz, t: number): Luz => t <= 0 ? a : t >= 1 ? b : ({
  ...a, az: L(a.az, b.az, t), el: L(a.el, b.el, t), lit: L3(a.lit, b.lit, t), shade: L3(a.shade, b.shade, t), lift: L3(a.lift, b.lift, t),
  lambert: L(a.lambert, b.lambert, t), sideK: L(a.sideK, b.sideK, t), term: L(a.term, b.term, t), sat: L(a.sat, b.sat, t), bounce: L3(a.bounce, b.bounce, t),
  charTint: L3(a.charTint, b.charTint, t), charShade: L(a.charShade, b.charShade, t), charGrad: L(a.charGrad, b.charGrad, t), bodyGrad: L(a.bodyGrad, b.bodyGrad, t),
  sideTint: L3(a.sideTint, b.sideTint, t), blob: L3(a.blob, b.blob, t),
  ceu: { c: a.ceu.c.map((c, i) => LC(c, b.ceu.c[i], t)), e: a.ceu.e.map((e, i) => L(e, b.ceu.e[i], t)) },
  sol: LC(a.sol, b.sol, t), solTam: L(a.solTam, b.solTam, t), nevoa: LC(a.nevoa, b.nevoa, t),
  nevoaPerto: L(a.nevoaPerto, b.nevoaPerto, t), nevoaLonge: L(a.nevoaLonge, b.nevoaLonge, t),
  nuvem: { lit: LC(a.nuvem.lit, b.nuvem.lit, t), mid: LC(a.nuvem.mid, b.nuvem.mid, t), shade: LC(a.nuvem.shade, b.nuvem.shade, t) },
  nuvens: L(a.nuvens, b.nuvens, t), estrelas: L(a.estrelas ?? 0, b.estrelas ?? 0, t),
  grade: {
    ky: a.grade.ky.map((v, i) => L(v, b.grade.ky[i], t)), sat: L3(a.grade.sat, b.grade.sat, t),
    tintS: [L(a.grade.tintS[0], b.grade.tintS[0], t), L(a.grade.tintS[1], b.grade.tintS[1], t)],
    tintM: [L(a.grade.tintM[0], b.grade.tintM[0], t), L(a.grade.tintM[1], b.grade.tintM[1], t)],
    tintH: [L(a.grade.tintH[0], b.grade.tintH[0], t), L(a.grade.tintH[1], b.grade.tintH[1], t)],
    vig: [L(a.grade.vig[0], b.grade.vig[0], t), L(a.grade.vig[1], b.grade.vig[1], t)],
  },
});

/** aplica os uniformes de sombreamento do mundo e dos cartões */
export const aplicaLuz = (l: Luz) => {
  v3(TONE.uLitCol, l.lit); v3(TONE.uShadeCol, l.shade); v3(TONE.uShadeLift, l.lift); v3(TONE.uBounce, l.bounce);
  TONE.uLambert.value = l.lambert; TONE.uSideK.value = l.sideK; TONE.uTerm.value = l.term; TONE.uSat.value = l.sat;
  v3(CHAR.uCharTint, l.charTint); CHAR.uCharShade.value = l.charShade; CHAR.uGrad.value = l.charGrad; CHAR.uBodyGrad.value = l.bodyGrad; v3(CHAR.uSideTint, l.sideTint);
};

/** direção (mundo, rumo ao sol) a partir da câmera do plano */
export const dirSol = (l: Luz, camPos: THREE.Vector3, camLook: THREE.Vector3, out = new THREE.Vector3()) => {
  const fwd = Math.atan2(camLook.x - camPos.x, camLook.z - camPos.z); // yaw da câmera
  const a = fwd - (l.az * Math.PI) / 180, e = (l.el * Math.PI) / 180;
  return out.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).normalize();
};

export { untone };
