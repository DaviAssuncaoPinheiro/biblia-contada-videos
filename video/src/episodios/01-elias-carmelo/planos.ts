// Decupagem do episódio 1 (ver STORYBOARD.md): planos de câmera, luz por tempo, foco, tremores e flashes.
// Tempos em segundos tirados das palavras da narração (tempos.ts). Um plano novo ou movimento a cada 2–4 s.
import { Shot, V3, pushK, dolly, truck, orbit, glide } from "../../engine/camera";
import { LUZES, Luz, misturaLuz } from "../../engine/luz";
import { T, palavra as w } from "./tempos";
import { ALT_B, ALT_E, IDOLO, ACABE_P, ELIAS_P } from "./mundo";

export type Plano = {
  t: number;              // início (s)
  glide?: number;         // > 0: desliza do plano anterior em N quadros (senão corte seco)
  foco?: V3;              // ponto em foco (padrão: o ponto olhado)
  cinf?: number;          // força do desfoque (px de CoC no infinito)
  nome: string;
  s: (f: number, f0: number) => Shot;
};
const v = (p: { x: number; y: number; z: number }, dy = 0, dx = 0, dz = 0): V3 => [p.x + dx, p.y + dy, p.z + dz];
const E = ELIAS_P, A = ALT_E, B = ALT_B;
const F = 30;
/** push-in: a câmera desliza rumo ao alvo (rate por quadro), com soco opcional nos primeiros quadros */
const push = (pos: V3, look: V3, rate = 0.0025, punch = 0, extra: Partial<Shot> = {}) => (f: number, f0: number): Shot =>
  dolly(pos, look, pushK(f, f0, rate, punch), extra);
/** grua: interpola pos/look de a até b ao longo de d segundos */
const grua = (pa: V3, la: V3, pb: V3, lb: V3, d: number, fov = 40, roll = 0) => (f: number, f0: number): Shot => {
  const u = glide((f - f0) / (d * F));
  const m = (a: V3, b: V3) => a.map((x, i) => x + (b[i] - x) * u) as V3;
  return { pos: m(pa, pb), look: m(la, lb), fov, roll };
};

export const PLANOS: Plano[] = [
  // ---------------- C1 gancho ----------------
  { nome: "S01 travelling nos 450 profetas", t: 0, cinf: 6, foco: [-26, 1, 3], s: (f, f0) => truck([-34, 2.4, 15], [-26, 1.2, -2], [1, 0, 0], 3.2, f, f0, F, { fov: 38 }) },
  { nome: "S02 contra um homem só", t: w("C1", "contra") - 0.05, cinf: 16, foco: v(E, 1.7), s: push([11.2, 0.9, 6.4], [8.9, 1.75, 1.4], 0.003, 0.012, { fov: 36, roll: -3 }) },
  { nome: "S03 água no próprio altar", t: w("C1", "E", 2), cinf: 14, foco: v(A, 1.1), s: push([2.6, 2.1, 6.2], [6.0, 1.0, 0.0], 0.0035, 0, { fov: 40 }) },
  // ---------------- C2 contexto ----------------
  { nome: "S04 terra rachada, tilt ao sol", t: T.C2, cinf: 18, foco: [0, 0, 5.5], s: grua([-2, 0.35, 10], [0, 0.0, 4.5], [-2, 0.6, 10], [3, 7, -20], 3.3, 44) },
  { nome: "S05 rei Acabe", t: w("C2", "O"), cinf: 16, foco: v(ACABE_P, 1.9), s: push([-1.8, 2.3, -8.6], [0.5, 2.3, -15], 0.0025, 0, { fov: 36 }) },
  { nome: "S06 ídolo de Baal", t: w("C2", "por") - 0.1, glide: 16, cinf: 16, foco: v(IDOLO, 1.6), s: push([-9.0, 1.4, 1.2], [-11.5, 1.6, -3.8], 0.004, 0.012, { fov: 36 }) },
  { nome: "S07 Elias ergue o cajado (contra-plongée)", t: w("C2", "E"), cinf: 18, foco: v(E, 1.8), s: push([7.0, 0.55, 5.1], [8.6, 1.95, 1.4], 0.003, 0.01, { fov: 40, roll: 3 }) },
  { nome: "S08 Monte Carmelo e o mar", t: w("C2", "todos"), cinf: 5, s: grua([-14, 10, 28], [16, 0, -6], [-20, 20, 34], [24, -6, -4], 3.0, 46) },
  // ---------------- C3 regra ----------------
  { nome: "S09 Elias diante do povo", t: T.C3, cinf: 16, foco: v(E, 1.7), s: (f, f0) => truck([5.0, 1.7, 7.6], [8.5, 1.65, 1.3], [0.4, 0, -0.2], 0.35, f, f0, F, { fov: 36 }) },
  { nome: "S10 dois altares", t: w("C3", "Dois"), cinf: 7, s: push([-0.5, 6.5, 15], [-0.5, 0.6, 0], 0.003, 0, { fov: 46 }) },
  { nome: "S11 dois bois", t: w("C3", "Dois", 2), cinf: 12, s: (f, f0) => truck([-1.4, 3.4, 11.5], [-0.6, 1.0, 0], [1, 0, 0], 0.6, f, f0, F, { fov: 50 }) },
  { nome: "S12 nenhum fogo: lenha fria", t: w("C3", "Nenhum"), cinf: 18, foco: v(B, 1.1), s: push([-5.4, 1.9, 2.6], [-7, 1.1, 0], 0.004, 0.012, { fov: 34 }) },
  { nome: "S13 Elias aponta o céu", t: w("C3", "O"), cinf: 16, foco: v(E, 1.9), s: push([6.3, 1.0, 6.0], [8.6, 2.1, 1.4], 0.003, 0, { fov: 38 }) },
  { nome: "S14 tilt ao céu", t: w("C3", "esse"), glide: 28, cinf: 12, foco: v(E, 1.9), s: () => ({ pos: [6.3, 1.0, 6.4], look: [9, 22, -8], fov: 42 }) },
  // ---------------- C4 profetas ----------------
  { nome: "S15 manhã: a dança começa", t: T.C4, cinf: 9, foco: v(B, 1.2), s: (f, f0) => orbit(v(B), 11, 3.4, 24, -7, f, f0, 1.0, F, { fov: 40 }) },
  { nome: "S16 gritaram até o meio-dia", t: w("C4", "Gritaram"), cinf: 16, foco: v(B, 1.6, 3.2, 1.2), s: push([-3.4, 1.6, 4.8], [-6.8, 1.6, 0.3], 0.003, 0.014, { fov: 36, roll: -4 }) },
  { nome: "S17 pularam em volta (plongée)", t: w("C4", "Pularam"), cinf: 8, foco: v(B, 0.5), s: (f, f0) => orbit(v(B), 8.5, 7.0, -30, 26, f, f0, 0.4, F, { fov: 44 }) },
  { nome: "S18 nada", t: w("C4", "Nada"), cinf: 18, foco: v(B, 1.1), s: push([-5.6, 1.5, 2.4], [-7, 1.15, 0], 0.0018, 0, { fov: 34 }) },
  // ---------------- C5 zombaria ----------------
  { nome: "S19 Elias zomba", t: T.C5, cinf: 18, foco: v(E, 1.75), s: push([7.1, 1.75, 4.0], [8.6, 1.75, 1.4], 0.003, 0.012, { fov: 34, roll: 4 }) },
  { nome: "S20 ídolo viajando", t: w("C5", "Vai"), cinf: 14, foco: v(IDOLO, 1.8, 0.6), s: push([-9.2, 1.7, 0.8], [-10.9, 1.9, -3.8], 0.0025, 0, { fov: 38 }) },
  { nome: "S21 ídolo dormindo", t: w("C5", "Ou"), glide: 14, cinf: 16, foco: v(IDOLO, 1.9, 0.4), s: push([-10.2, 1.8, -1.2], [-11.1, 2.0, -3.8], 0.003, 0, { fov: 38, roll: -3 }) },
  // ---------------- C6 tarde ----------------
  { nome: "S22 gritaram até a tarde (contraluz)", t: T.C6, cinf: 12, foco: v(B, 1.4), s: (f, f0) => truck([-0.5, 2.2, 9.5], [-8, 1.4, -1.5], [-0.6, 0, 0.3], 0.8, f, f0, F, { fov: 40 }) },
  { nome: "S23 ninguém respondeu", t: w("C6", "E"), cinf: 6, s: grua([-2, 5, 15], [-7, 0.5, -2], [-1, 10, 22], [-7, 0, -3], 2.4, 42) },
  // ---------------- C7 virada ----------------
  { nome: "S24 push através do povo até Elias", t: T.C7, cinf: 20, foco: v(E, 1.7), s: push([18.4, 1.75, 3.6], [8.6, 1.75, 1.4], 0.009, 0, { fov: 34 }) },
  // ---------------- C8 altar encharcado ----------------
  { nome: "S25 doze pedras", t: T.C8, cinf: 12, foco: v(A, 0.6), s: push([3.6, 2.6, 5.4], [6.7, 0.6, 0.3], 0.003, 0, { fov: 42 }) },
  { nome: "S26 cavou a vala (plongée)", t: w("C8", "Cavou"), cinf: 8, foco: v(A), s: (f, f0) => orbit(v(A), 5.0, 7.2, 20, 12, f, f0, 0, F, { fov: 44 }) },
  { nome: "S27 Elias manda", t: w("C8", "E"), cinf: 16, foco: v(E, 1.75), s: push([10.8, 1.5, 5.6], [8.4, 1.75, 1.3], 0.003, 0.01, { fov: 36, roll: -3 }) },
  { nome: "S28 jarros cheios", t: w("C8", "Encham"), cinf: 12, foco: v(A, 1.2), s: (f, f0) => truck([2.2, 1.9, 6.4], [6, 1.2, 0], [0.5, 0, 0.2], 0.4, f, f0, F, { fov: 40 }) },
  { nome: "S29 derramem", t: w("C8", "derramem") - 0.1, cinf: 14, foco: v(A, 1.3), s: push([6.6, 3.0, 9.2], [6, 1.2, 0], 0.0035, 0.01, { fov: 40 }) },
  { nome: "S30 de novo (baixo)", t: w("C8", "De", 2), cinf: 18, foco: v(A, 1.4), s: push([5.3, 0.8, 3.7], [6, 1.5, 0], 0.003, 0, { fov: 40, roll: 4 }) },
  { nome: "S31 terceira vez", t: w("C8", "Pela"), cinf: 14, foco: v(A, 1.2), s: (f, f0) => orbit(v(A), 4.4, 2.6, 150, -10, f, f0, 1.0, F, { fov: 40 }) },
  { nome: "S32 a água encheu a vala", t: w("C8", "A", 2), cinf: 10, foco: v(A), s: grua([6.4, 3.4, 4.2], [6, 0, 0.2], [6.5, 5.4, 4.6], [6, 0, -0.2], 2.4, 40) },
  // ---------------- C9 oração ----------------
  { nome: "S33 ele orou (silhueta)", t: T.C9, cinf: 14, foco: v(E, 1.2), s: (f, f0) => truck([12.2, 0.9, 4.6], [6.8, 1.6, -0.6], [0.2, 0, -0.5], 0.3, f, f0, F, { fov: 38 }) },
  { nome: "S34 oração curta", t: w("C9", "Uma"), cinf: 16, foco: v(E, 1.4), s: push([10.6, 1.4, 3.4], [8.6, 1.3, 1.4], 0.003, 0, { fov: 36 }) },
  { nome: "S35 responde-me (close)", t: w("C9", "Responde-me"), cinf: 22, foco: v(E, 1.55), s: push([9.6, 1.55, 3.1], [8.6, 1.6, 1.4], 0.004, 0.012, { fov: 32 }) },
  { nome: "S36 o céu se abre (silêncio)", t: w("C9", "Responde-me", 2) + 0.75, glide: 22, cinf: 6, s: () => ({ pos: [-1, 1.2, 17], look: [6, 9, 0], fov: 52 }) },
  // ---------------- C10 fogo ----------------
  { nome: "S37 o fogo caiu do céu", t: T.FOGO_IMPACTO + 0.5, cinf: 6, s: push([-1.5, 1.6, 16], [6, 5, 0], 0.004, 0, { fov: 50 }) },
  { nome: "S38 fogo, plano médio", t: w("C10", "do") - 0.1, cinf: 10, foco: v(A, 2), s: push([1.0, 1.4, 8.5], [6, 2.4, 0], 0.003, 0, { fov: 44, roll: -3 }) },
  // ---------------- C11 queima ----------------
  { nome: "S39 queimou o sacrifício", t: T.C11, cinf: 16, foco: v(A, 1.3), s: push([2.0, 2.1, 7.0], [6, 1.6, 0], 0.003, 0.01, { fov: 42 }) },
  { nome: "S40 a lenha", t: w("C11", "a"), cinf: 18, foco: v(A, 1.1), s: push([4.6, 1.2, 2.9], [6, 1.1, 0], 0.004, 0, { fov: 38, roll: 3 }) },
  { nome: "S41 as pedras", t: w("C11", "as"), cinf: 18, foco: v(A, 0.4), s: push([7.6, 0.6, 2.6], [6, 0.45, 0], 0.004, 0, { fov: 38 }) },
  { nome: "S42 o pó", t: w("C11", "o", 2), cinf: 12, foco: v(A, 0.3), s: grua([6, 2.6, 5], [6, 0.3, 0], [6, 3.6, 6.2], [6, 0.4, 0], 1.2, 40) },
  { nome: "S43 secou a vala (vapor)", t: w("C11", "E"), cinf: 14, foco: v(A, 0.2, -1.5, 1.2), s: (f, f0) => truck([2.6, 1.0, 3.6], [5, 0.15, 0.6], [0.3, 0, -0.4], 0.5, f, f0, F, { fov: 40 }) },
  // ---------------- C12 o povo cai ----------------
  { nome: "S44 o povo cai com o rosto no chão", t: T.C12, cinf: 10, foco: [2, 0.5, -16], s: push([7.5, 2.6, 6], [2, 0.6, -16], 0.0025, 0, { fov: 40 }) },
  { nome: "S45 gritando (rente ao chão)", t: w("C12", "gritando"), cinf: 14, foco: [1, 0.4, -16], s: (f, f0) => truck([-4, 0.7, -9.5], [2, 0.6, -16.5], [1, 0, 0], 1.0, f, f0, F, { fov: 40 }) },
  { nome: "S46 O Senhor é Deus! (grua)", t: w("C12", "O", 3), cinf: 5, s: grua([6, 3, 13], [3, 0.5, -10], [9, 14, 25], [3, 0, -10], 1.6, 44) },
  { nome: "S47 Elias com o fogo atrás", t: w("C12", "O", 4), cinf: 14, foco: v(E, 1.8), s: push([11.8, 1.0, 5.8], [8.2, 2.1, 0.9], 0.003, 0.01, { fov: 38, roll: -4 }) },
  // ---------------- C13 chuva ----------------
  { nome: "S48 o céu escureceu", t: T.C13, cinf: 6, s: grua([-1, 1.4, 13], [5, 7, -30], [-1, 1.6, 13], [5, 16, -40], 3.4, 50) },
  { nome: "S49 a chuva voltou", t: w("C13", "E", 2), cinf: 16, foco: v(E, 1.9), s: push([10.4, 0.9, 4.5], [8.6, 2.1, 1.4], 0.003, 0, { fov: 38, roll: 3 }) },
  // ---------------- C14 fecho ----------------
  { nome: "S50 1 Reis 18", t: T.C14, cinf: 12, foco: v(A, 0.8), s: (f, f0) => truck([2.4, 2.2, 6.2], [6, 0.8, 0], [0.5, 0, -0.2], 0.4, f, f0, F, { fov: 40 }) },
  { nome: "S51 Elias encara a câmera", t: w("C14", "Agora"), cinf: 18, foco: v(E, 1.65), s: push([8.4, 1.72, 4.9], [8.6, 1.62, 1.4], 0.0018, 0, { fov: 34 }) },
  { nome: "S52 encharcar o próprio altar", t: w("C14", "encharcar") - 0.1, cinf: 14, foco: v(A, 0.9), s: push([4.4, 1.6, 4.2], [6, 0.9, 0], 0.003, 0, { fov: 38 }) },
  { nome: "S53 ...pedir o fogo?", t: w("C14", "pedir"), cinf: 20, foco: v(E, 1.7), s: push([8.1, 1.72, 3.9], [8.6, 1.72, 1.4], 0.003, 0.012, { fov: 32 }) },
  { nome: "S54 grua final", t: w("C14", "Comenta") - 0.1, cinf: 5, s: grua([9, 2.0, 7.5], [7, 1.2, 0], [12, 18, 38], [5, 0, -4], 4.6, 44) },
];

// a ordem dos planos precisa ser crescente no tempo (palavra repetida pega a ocorrência errada)
PLANOS.forEach((p, i) => { if (i && p.t <= PLANOS[i - 1].t) throw new Error(`planos fora de ordem: ${PLANOS[i - 1].nome} (${PLANOS[i - 1].t}) >= ${p.nome} (${p.t})`); });

// ---------------- luz ----------------
type Faixa = [number, keyof typeof LUZES, keyof typeof LUZES | null, number];
/** [início, preset, preset de destino (ou null), duração da transição] */
const FAIXAS: Faixa[] = [
  [0, "seca", null, 0],
  [w("C1", "E", 2), "tarde", null, 0],
  [T.C2, "seca", null, 0],
  [T.C4, "manha", "seca", 0],
  [w("C4", "Gritaram"), "manha", "seca", 2.6],
  [w("C4", "Pularam"), "seca", null, 0],
  [T.C6, "tarde", null, 0],
  [T.C9, "tarde", "escuro", 1.6],
  [T.FOGO_IMPACTO - 0.45, "escuro", "fogo", 0.45],
  [T.C13, "fogo", "escuro", 2.2],
  [w("C13", "E", 2) - 0.4, "escuro", "chuva", 0.6],
  [w("C14", "Comenta"), "chuva", "manha", 4.5],
];
export const luzEm = (t: number): Luz => {
  let f = FAIXAS[0];
  for (const x of FAIXAS) if (t >= x[0]) f = x;
  const a = LUZES[f[1]] as Luz;
  if (!f[2]) return a;
  const k = f[3] > 0 ? Math.min(1, (t - f[0]) / f[3]) : 1;
  const b = LUZES[f[2]] as Luz;
  return misturaLuz(a, b, f[1] === "chuva" && f[2] === "manha" ? k * 0.55 : k * k * (3 - 2 * k));
};
/** quanto a luz vem do fogo (0..1): o "sol" passa a nascer do altar */
export const fogoLuz = (t: number) => {
  const a = t < T.FOGO_IMPACTO - 0.45 ? 0 : Math.min(1, (t - T.FOGO_IMPACTO + 0.45) / 0.45);
  return a * (1 - Math.max(0, Math.min(1, (t - T.C13) / 2.2)));
};
/** nuvens extra (chegada da chuva) */
export const nuvensEm = (t: number) => Math.max(0, Math.min(1, (t - T.C13 - 1.0) / 2.6)) * (1 - 0.6 * Math.max(0, Math.min(1, (t - w("C14", "Comenta")) / 4.5)));
/** flashes de tela: [tempo, força, duração s] */
export const FLASHES: [number, number, number][] = [[fimBloco1(), 0.95, 0.4], [T.FOGO_IMPACTO, 1.0, 0.55], [w("C13", "escureceu") + 0.85, 0.35, 0.25]];
function fimBloco1() { return T.C2 - 0.32; }
/** tremores de câmera: [t, ganho] */
export const KICKS: [number, number][] = [[T.FOGO_IMPACTO, 2.2], [T.FOGO_IMPACTO + 0.27, 1.0], [w("C4", "Nada"), 0.5], [w("C13", "escureceu") + 0.85, 0.9], [w("C12", "O", 3), 0.6]];
/** relâmpago no céu (tempo do trovão) */
export const RELAMPAGO = w("C13", "escureceu") + 0.85;
export const BANNER: [number, number, string] = [T.C14 - 0.05, w("C14", "Agora") - 0.15, "1 REIS 18"];
