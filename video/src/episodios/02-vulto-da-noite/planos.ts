// Decupagem do ep. 2 (vertical 1080x1920): planos de câmera, luz por tempo, foco, tremores, flashes e letreiros.
// Mapa de atenção: susto em 0,1 s; troca de plano a cada 1,5–3 s; vulto passa aos 32 s; redemoinho aos 61 s (meio);
// a luz que desfaz o vulto aos 86 s; letreiros/carimbos a cada ~10 s; "de cima" se repete como rima visual.
import { Shot, V3, pushK, dolly, truck, glide } from "../../engine/camera";
import { LUZES, Luz, misturaLuz } from "../../engine/luz";
import type { LetreiroT } from "../../engine/Letreiro";
import { T, palavra as w, fimBloco } from "./tempos";
import { REDEMO, LAMPADA } from "./mundo";

export type Plano = { t: number; glide?: number; foco?: V3; cinf?: number; nome: string; s: (f: number, f0: number) => Shot };
const F = 30;
const push = (pos: V3, look: V3, rate = 0.0025, punch = 0, extra: Partial<Shot> = {}) => (f: number, f0: number): Shot =>
  dolly(pos, look, pushK(f, f0, rate, punch), extra);
const grua = (pa: V3, la: V3, pb: V3, lb: V3, d: number, fov = 50, roll = 0) => (f: number, f0: number): Shot => {
  const u = glide((f - f0) / (d * F));
  const m = (a: V3, b: V3) => a.map((x, i) => x + (b[i] - x) * u) as V3;
  return { pos: m(pa, pb), look: m(la, lb), fov, roll };
};
/** de cima, girando devagar (desorienta) e descendo um pouco */
const gira = (pos: V3, look: V3, fov: number, graus = 0.35, desce = 0.004) => (f: number, f0: number): Shot =>
  ({ pos: [pos[0], pos[1] - desce * (f - f0), pos[2]], look, fov, roll: graus * (f - f0) });

const ROSTO: V3 = [0, 0.76, -1.92];
export const PLANOS: Plano[] = [
  // ---------------- C1 gancho: o vulto no quarto ----------------
  { nome: "S01 vulto ao pé da cama (por trás do ombro)", t: 0, cinf: 14, foco: ROSTO, s: push([1.35, 1.8, 1.95], [-0.05, 0.75, -1.75], 0.0035, 0.025, { fov: 50 }) },
  { nome: "S02 de cima, girando", t: w("C1", "sem"), cinf: 6, foco: [0, 0.6, -1.2], s: gira([0, 2.62, -0.98], [0, 0, -1.12], 70) },
  { nome: "S03 olhos correndo", t: w("C1", "sentindo"), cinf: 18, foco: ROSTO, s: push([0, 1.7, -1.25], [0, 0.76, -1.95], 0.003, 0, { fov: 34 }) },
  { nome: "S04 POV: o vulto", t: w("C1", "quarto") - 0.12, cinf: 12, foco: [0.25, 1.6, 0.3], s: push([0.05, 0.98, -1.55], [0.25, 1.4, 0.3], 0.004, 0.03, { fov: 58, roll: 4 }) },
  // ---------------- C2 a voz não sai ----------------
  { nome: "S05 boca que não grita", t: T.C2, cinf: 22, foco: ROSTO, s: push([0.3, 1.4, -1.25], [0, 0.74, -1.93], 0.003, 0.012, { fov: 40, roll: -6 }) },
  { nome: "S06 relógio 03:00", t: w("C2", "e"), cinf: 18, foco: [-1.2, 0.6, -1.98], s: push([-0.92, 0.76, -1.42], [-1.2, 0.6, -1.98], 0.005, 0.02, { fov: 30 }) },
  { nome: "S07 o quarto inteiro", t: w("C2", "não") + 0.1, cinf: 8, foco: [0.1, 1.0, -0.5], s: push([1.75, 1.7, 2.35], [-0.1, 0.8, -1.2], 0.002, 0, { fov: 60 }) },
  // ---------------- C3 virada: paralisia do sono / a Bíblia ----------------
  { nome: "S08 luar sobre a cama", t: T.C3, cinf: 8, foco: [0, 0.7, -1.0], s: (f, f0) => truck([-1.55, 1.45, 1.95], [0.2, 0.7, -1.3], [0.35, 0, 0], 0.12, f, f0, F, { fov: 56 }) },
  { nome: "S09 para a janela, para a lua", t: w("C3", "Mas"), glide: 16, cinf: 6, s: push([-1.15, 1.55, -0.3], [-6, 3.7, -0.9], 0.004, 0, { fov: 54 }) },
  { nome: "S10 céu do deserto, tilt para baixo", t: w("C3", "descreveu"), cinf: 4, s: grua([84, 1.2, 9.5], [82, 16, -12], [84, 1.4, 8.6], [80.5, 0.7, 0], 2.2, 60) },
  { nome: "S11 o acampamento", t: w("C3", "Milhares"), cinf: 10, foco: [80, 0.4, 0], s: push([86.5, 0.95, 7.2], [80.4, 0.7, -0.4], 0.003, 0, { fov: 46 }) },
  // ---------------- C4 Jó 4: a noite de Elifaz ----------------
  { nome: "S12 Elifaz dorme junto ao fogo", t: T.C4, cinf: 14, foco: [79.3, 0.3, 0], s: push([78.35, 0.95, 1.75], [79.1, 0.3, 0.05], 0.003, 0, { fov: 44 }) },
  { nome: "S13 de cima (rima com o quarto)", t: w("C4", "Era"), cinf: 6, foco: [79.6, 0.2, 0], s: gira([79.6, 2.45, 0], [79.45, 0, 0], 66, 0.25) },
  { nome: "S14 os olhos se abrem", t: w("C4", "Veio") - 0.05, cinf: 18, foco: [79.05, 0.28, 0], s: push([79.24, 1.05, 0.05], [79.02, 0.27, 0], 0.004, 0.02, { fov: 30 }) },
  { nome: "S15 o tremor", t: w("C4", "tremor") - 0.05, cinf: 10, foco: [79.3, 0.3, 0], s: push([77.6, 0.45, 1.6], [80.2, 0.35, -0.1], 0.002, 0, { fov: 50, roll: -4 }) },
  { nome: "S16 os ossos estremecem", t: w("C4", "todos"), cinf: 18, foco: [79.05, 0.3, 0], s: push([79.75, 1.35, 1.2], [79.05, 0.3, 0], 0.004, 0, { fov: 44, roll: 5 }) },
  // ---------------- C5 o espírito passa ----------------
  { nome: "S17 o espírito passa (travelling)", t: T.C5, cinf: 8, foco: [82.5, 1.2, 1.4], s: (f, f0) => truck([82.2, 0.85, 6.4], [81.4, 1.2, 0.9], [-1, 0, -0.1], 0.45, f, f0, F, { fov: 60 }) },
  { nome: "S18 os cabelos se arrepiam", t: w("C5", "cabelos") - 0.1, cinf: 18, foco: [79.0, 0.3, 0], s: push([79.6, 1.45, 1.0], [78.98, 0.32, 0], 0.003, 0.02, { fov: 40 }) },
  { nome: "S19 o vulto parou (contra-plongée)", t: w("C5", "vulto") - 0.25, cinf: 10, foco: [79.5, 1.8, 0.75], s: push([78.75, 0.32, 0.05], [79.45, 2.0, 0.68], 0.003, 0.02, { fov: 66, roll: 6 }) },
  { nome: "S20 sem rosto: mergulho no escuro", t: w("C5", "e"), cinf: 12, foco: [79.6, 2.0, 0.75], s: push([78.3, 1.05, 2.4], [79.55, 2.0, 0.78], 0.011, 0, { fov: 40 }) },
  // ---------------- C6 re-gancho ----------------
  { nome: "S21 Elifaz congelado", t: T.C6 - 0.3, cinf: 18, foco: [79.02, 0.28, 0], s: push([78.3, 1.25, 0.85], [79.02, 0.3, 0], 0.0025, 0, { fov: 42 }) },
  { nome: "S22 o vulto sussurra", t: w("C6", "Foi"), cinf: 14, foco: [79.3, 0.8, 0.4], s: push([78.35, 0.55, 1.4], [79.15, 0.75, 0.25], 0.003, 0, { fov: 44 }) },
  // ---------------- C7 a acusação ----------------
  { nome: "S23 a voz (acusação)", t: T.C7, cinf: 10, foco: [79.5, 1.6, 0.7], s: push([77.6, 1.25, 3.0], [79.4, 1.5, 0.6], 0.0022, 0, { fov: 42, roll: -3 }) },
  { nome: "S24 Jó nas cinzas (dia)", t: w("C7", "Uma"), cinf: 10, foco: [160.6, 1.0, 0.2], s: push([163.6, 1.6, 5.4], [160.7, 1.0, 0.3], 0.003, 0.015, { fov: 48 }) },
  { nome: "S25 Elifaz aponta", t: w("C7", "E"), cinf: 16, foco: [162.9, 1.8, 1.6], s: push([159.4, 1.1, -1.4], [162.9, 1.8, 1.6], 0.003, 0.012, { fov: 42, roll: 3 }) },
  { nome: "S26 Jó sofrendo", t: w("C7", "condenar"), cinf: 18, foco: [160, 1.4, 0], s: push([161.4, 1.3, 1.8], [160.0, 1.45, 0.0], 0.003, 0, { fov: 34 }) },
  // ---------------- C8 o redemoinho (clímax 1) ----------------
  { nome: "S27 o céu escurece", t: T.C8, cinf: 5, s: grua([166, 1.4, 7.5], [160.5, 3.0, -4], [166.5, 1.2, 8.2], [160, 10, -13], 1.6, 62) },
  { nome: "S28 o redemoinho desce", t: w("C8", "aparece") - 0.15, cinf: 4, s: grua([162.5, 0.45, 7.8], [160, 16, -15], [162.8, 0.6, 9.4], [160, 11, -15], 2.0, 72) },
  { nome: "S29 Elifaz cai", t: w("C8", "diz"), cinf: 14, foco: [162.9, 1.2, 1.6], s: push([165.2, 1.2, 4.6], [162.9, 1.3, 1.6], 0.003, 0.012, { fov: 44 }) },
  { nome: "S30 Deus fala (grua)", t: w("C8", "vocês") - 0.1, cinf: 4, s: grua([160.6, 1.4, 6], [160, 4, -10], [161, 7.5, 13.5], [160, 8, -14], 2.7, 62) },
  // ---------------- C9 Samuel ----------------
  { nome: "S31 Silo à noite", t: T.C9, cinf: 8, foco: [240.5, 1.0, -1], s: push([244.6, 1.8, 4.3], [240.4, 1.0, -1.0], 0.003, 0, { fov: 56 }) },
  { nome: "S32 o menino dorme (de cima)", t: w("C9", "Quando"), cinf: 6, foco: [241.3, 0.2, 0.7], s: gira([241.35, 2.15, 0.7], [241.2, 0, 0.7], 62, 0.08, 0.002) },
  { nome: "S33 a lâmpada de Deus", t: w("C9", "Ele"), cinf: 10, foco: [240.2, 1.2, -1.8], s: push([242.7, 0.6, 2.5], [240.3, 1.0, -1.5], 0.003, 0, { fov: 52 }) },
  { nome: "S34 SAMUEL!", t: w("C9", "Samuel", 2) - 0.05, cinf: 14, foco: [241.1, 0.5, 0.7], s: push([242.7, 0.85, 2.5], [241.05, 0.55, 0.65], 0.003, 0.02, { fov: 42 }) },
  { nome: "S35 SAMUEL! (perto)", t: w("C9", "Samuel", 3) - 0.05, cinf: 18, foco: [241.2, 0.75, 0.75], s: push([242.05, 0.78, 1.75], [241.18, 0.72, 0.75], 0.003, 0.02, { fov: 36 }) },
  { nome: "S36 sem vulto, sem terror (grua)", t: w("C9", "Sem"), cinf: 5, s: grua([243.2, 1.2, 3.2], [240.5, 1.0, -1], [244.5, 5.5, 8.5], [240, 0.5, -1], 2.8, 52) },
  // ---------------- C10 de volta ao quarto (clímax 2) ----------------
  { nome: "S37 o vulto chega", t: T.C10, cinf: 12, foco: [0.5, 1.4, -0.3], s: push([0.72, 1.32, -2.22], [0.3, 1.2, 0.2], 0.003, 0.015, { fov: 56 }) },
  { nome: "S38 de cima: debruçado", t: w("C10", "acusar"), cinf: 6, foco: [0.3, 0.8, -1.1], s: gira([0.05, 2.62, -0.9], [0.05, 0, -1.05], 70, -0.4) },
  { nome: "S39 o rosto muda", t: w("C10", "não"), cinf: 20, foco: ROSTO, s: push([0, 1.75, -1.2], [0, 0.76, -1.95], 0.004, 0.015, { fov: 34 }) },
  { nome: "S40 a luz invade: o vulto se desfaz", t: w("C10", "Porque") - 0.05, cinf: 8, foco: [0.6, 1.0, -0.9], s: push([1.72, 1.62, 2.35], [0.3, 0.95, -0.9], 0.003, 0.02, { fov: 58 }) },
  { nome: "S41 rosto na luz", t: w("C10", "Cristo") - 0.1, cinf: 20, foco: ROSTO, s: push([0.5, 1.6, -1.0], [0, 0.76, -1.92], 0.003, 0, { fov: 38 }) },
  // ---------------- C11 fecho + CTA ----------------
  { nome: "S42 chama o nome de Jesus", t: T.C11, cinf: 22, foco: ROSTO, s: push([-0.5, 1.6, -1.05], [0, 0.76, -1.95], 0.0025, 0, { fov: 36 }) },
  { nome: "S43 em paz (de cima, manhã)", t: w("C11", "Em"), cinf: 6, foco: [0, 0.6, -1.2], s: push([0, 2.6, -0.98], [0, 0, -1.1], 0.0015, 0, { fov: 66 }) },
  { nome: "S44 o quarto de manhã", t: w("C11", "Já"), cinf: 8, foco: [0, 0.9, -1.0], s: (f, f0) => truck([1.7, 1.5, 2.3], [-0.4, 0.9, -1.0], [-0.3, 0, -0.1], 0.12, f, f0, F, { fov: 56 }) },
  { nome: "S45 afasta: em paz (manhã)", t: w("C11", "E", 2) - 0.1, cinf: 6, s: grua([0.9, 1.4, 0.4], [-0.1, 0.75, -1.5], [1.6, 1.85, 2.15], [-0.3, 0.8, -1.4], 3.0, 56) },
];
PLANOS.forEach((p, i) => { if (i && p.t <= PLANOS[i - 1].t) throw new Error(`planos fora de ordem: ${PLANOS[i - 1].nome} (${PLANOS[i - 1].t}) >= ${p.nome} (${p.t})`); });

// ---------------- luz ----------------
type Faixa = [number, keyof typeof LUZES, keyof typeof LUZES | null, number];
const tLuz = w("C10", "Porque");
const FAIXAS: Faixa[] = [
  [0, "quarto", null, 0],
  [w("C3", "descreveu"), "noite", null, 0],
  [w("C7", "Uma"), "tarde", null, 0],
  [T.C8 - 0.05, "tarde", "gloria", 2.2],
  [T.C9, "lamparina", null, 0],
  [T.C10, "quarto", null, 0],
  [tLuz - 0.05, "quarto", "amanhecer", 0.5],
];
export const luzEm = (t: number): Luz => {
  let f = FAIXAS[0];
  for (const x of FAIXAS) if (t >= x[0]) f = x;
  const a = LUZES[f[1]] as Luz;
  if (!f[2]) return a;
  const k = f[3] > 0 ? Math.min(1, (t - f[0]) / f[3]) : 1;
  return misturaLuz(a, LUZES[f[2]] as Luz, k * k * (3 - 2 * k));
};
const noQuarto = (t: number) => t < w("C3", "descreveu") || t >= T.C10;
/** luar fixo pela janela; depois da luz, sol nascendo pela mesma janela */
export const solFixo = (t: number): V3 | null => (noQuarto(t) ? (t >= tLuz ? [-0.8, 0.52, 0.25] : [-0.78, 0.55, 0.3]) : null);
/** a luz principal nasce do redemoinho (C8) e da lâmpada de Deus (C9) */
export const fogoLuz = (t: number) => (t >= w("C8", "aparece") - 0.4 && t < T.C9 ? Math.min(1, (t - w("C8", "aparece") + 0.4) / 0.5) : t >= T.C9 && t < T.C10 ? 1 : 0);
export const fogoPos = (t: number): V3 => (t < T.C9 ? [REDEMO.x, 6, REDEMO.z] : [LAMPADA.x, -2.6, LAMPADA.z]);
export const nuvensEm = (t: number) => (t >= T.C8 - 0.5 && t < T.C9 ? Math.min(1, (t - T.C8 + 0.5) / 1.8) : 0);
export const FLASHES: [number, number, number][] = [
  [w("C8", "aparece") - 0.12, 0.9, 0.45], [w("C9", "Samuel", 2), 0.22, 0.3], [w("C9", "Samuel", 3), 0.28, 0.3], [tLuz, 0.9, 0.55], [w("C11", "Jesus"), 0.18, 0.35],
];
const tremores: [number, number][] = [];
for (let x = w("C4", "tremor"); x < T.C5 - 0.3; x += 0.2) tremores.push([x, 0.55 + 0.25 * Math.sin(x * 7)]);
export const KICKS: [number, number][] = [
  [0.1, 1.6], [w("C1", "quarto") - 0.1, 1.2], [w("C4", "Veio"), 0.9], ...tremores, [w("C5", "vulto"), 0.8],
  [w("C7", "acusação"), 0.6], [w("C8", "aparece"), 2.2], [w("C8", "aparece") + 0.3, 1.2], [w("C8", "Elifaz") + 0.35, 0.8], [tLuz, 1.6],
].sort((a, b) => a[0] - b[0]) as [number, number][];
export const RELAMPAGO = T.C8 + 0.7;

// ---------------- letreiros (informação na tela) ----------------
export const LETREIROS: LetreiroT[] = [
  { tipo: "carimbo", texto: "PARALISIA DO SONO", de: w("C3", "paralisia") - 0.05, ate: w("C3", "Mas") - 0.05, y: 0.3, tam: 66 },
  { tipo: "ref", texto: "JÓ 4:13-16", de: T.C4, ate: w("C4", "Veio") - 0.2, y: 0.12 },
  { tipo: "ref", texto: "JÓ 4:17", de: T.C7, ate: w("C7", "Uma") - 0.05, y: 0.12 },
  { tipo: "voz", texto: "PODE O HOMEM\nSER MAIS JUSTO\nDO QUE DEUS?", de: T.C7, ate: w("C7", "Uma") - 0.05, y: 0.34, cor: "#cfc6ff", treme: true, tam: 92 },
  { tipo: "carimbo", texto: "ACUSAÇÃO", de: w("C7", "acusação"), ate: w("C7", "E") - 0.05, y: 0.3, tam: 88 },
  { tipo: "ref", texto: "JÓ 42:7", de: w("C8", "diz"), ate: T.C9 - 0.1, y: 0.12 },
  { tipo: "voz", texto: "VOCÊS NÃO\nFALARAM DE MIM\nO QUE ERA CERTO", de: w("C8", "vocês") - 0.05, ate: T.C9 - 0.05, y: 0.34, tam: 84 },
  { tipo: "ref", texto: "1 SAMUEL 3:10", de: w("C9", "Quando"), ate: T.C10 - 0.1, y: 0.12 },
  { tipo: "voz", texto: "SAMUEL!", de: w("C9", "Samuel", 2) - 0.02, ate: w("C9", "Samuel", 3) - 0.04, y: 0.36, tam: 130 },
  { tipo: "voz", texto: "SAMUEL!", de: w("C9", "Samuel", 3) - 0.02, ate: w("C9", "Sem") - 0.05, y: 0.36, tam: 150 },
  { tipo: "ref", texto: "ROMANOS 8:1", de: w("C10", "nenhuma"), ate: fimBloco("C10"), y: 0.12 },
  { tipo: "ref", texto: "SALMO 4:8", de: w("C11", "Em"), ate: w("C11", "Já") - 0.1, y: 0.12 },
  { tipo: "carimbo", texto: "CONTA AQUI ↓", de: w("C11", "Conta") - 0.05, ate: fimBloco("C11") + 1.0, y: 0.3, tam: 70, cor: "#b8862a" },
];
export const SEM_LEGENDA: [number, number][] = [
  [T.C7, w("C7", "Uma") - 0.05], [w("C8", "vocês") - 0.05, T.C9 - 0.05], [w("C9", "Samuel", 2) - 0.02, w("C9", "Sem") - 0.05],
];
