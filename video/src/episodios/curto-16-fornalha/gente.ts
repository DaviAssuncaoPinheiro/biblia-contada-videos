// Curto 16 — elenco: rosto detalhado e corpo articulado, tudo reage à luz da cena. Pés na origem, altura ≈ 425.
import { C, TAU, V, abs, bola, c01, caixa, chapa, com, corLuz, cos, forma, hexa, junta, lerp, linha, max, min, onda, poli, rn, sin, suave, sv, tubo, une } from "./motor";
export type Boca = "firme" | "leve" | "fala" | "oh" | "grito" | "dentes" | "ri";
export type Exp = { olho: number; sob: number; sobY: number; boca: Boca; k: number; ol: V };
export const EX = { calma: { olho: 1, sob: 0, sobY: 0, boca: "firme", k: 0, ol: [0, 0] }, firme: { olho: 0.86, sob: -0.55, sobY: 1, boca: "firme", k: 0, ol: [0, 0] }, susto: { olho: 1.35, sob: 0.7, sobY: -9, boca: "oh", k: 1, ol: [0, 0] }, medo: { olho: 1.2, sob: 1, sobY: -5, boca: "dentes", k: 0.6, ol: [0, 0] }, dor: { olho: 0, sob: -0.2, sobY: 4, boca: "dentes", k: 1, ol: [0, 0] }, grito: { olho: 0.8, sob: -1, sobY: 3, boca: "grito", k: 1, ol: [0, 0] }, paz: { olho: 0, sob: 0.15, sobY: -2, boca: "leve", k: 0, ol: [0, 0] }, bravo: { olho: 0.8, sob: -1, sobY: 4, boca: "firme", k: 0, ol: [0, 0] }, leve: { olho: 1, sob: 0.1, sobY: -2, boca: "leve", k: 0, ol: [0, 0] }, assombro: { olho: 1.3, sob: 0.3, sobY: -8, boca: "oh", k: 0.45, ol: [0, 0] } } satisfies Record<string, Exp>;
export type Esp = { pele: string; cab: string; tun: string; tun2: string; trim: string; porte: number; alt: number; cabelo: "curto" | "cachos" | "ondas" | "coque" | "nada"; chapeu?: "tiara" | "elmo" | "cone" | "faixa"; barba: 0 | 1 | 2 | 3; larg?: number; olho?: string };
export const SADRAQUE: Esp = { pele: "#b8733f", cab: "#2a1720", tun: "#1f9c98", tun2: "#0f5f78", trim: "#ffcf5c", porte: 0.94, alt: 1.05, cabelo: "ondas", barba: 1, larg: 0.95 };
export const MESAQUE: Esp = { pele: "#8f5230", cab: "#21131c", tun: "#c2402f", tun2: "#7d1f35", trim: "#ffcf5c", porte: 1.22, alt: 1.0, cabelo: "curto", barba: 2, larg: 1.08 };
export const ABEDE: Esp = { pele: "#cb8a52", cab: "#3a1f1c", tun: "#e9a02c", tun2: "#a2581c", trim: "#fff0c0", porte: 0.88, alt: 0.94, cabelo: "cachos", barba: 0, larg: 0.98 };
export const TRES = [SADRAQUE, MESAQUE, ABEDE];
export const REI: Esp = { pele: "#a9683c", cab: "#1b1120", tun: "#5b2391", tun2: "#33125e", trim: "#ffc63a", porte: 1.3, alt: 1.12, cabelo: "ondas", chapeu: "tiara", barba: 3, larg: 1.1 };
export const SOLDADO: Esp = { pele: "#a0623a", cab: "#1d1420", tun: "#7a2c36", tun2: "#c98f3a", trim: "#e7b04a", porte: 1.12, alt: 1.02, cabelo: "nada", chapeu: "elmo", barba: 2 };
export const SOLD2: Esp = { ...SOLDADO, pele: "#bb7a4a", barba: 1, porte: 1.05, tun: "#6a2a44" };
export const INVEJOSO: Esp = { pele: "#b5794c", cab: "#30202a", tun: "#3d4f9c", tun2: "#222c66", trim: "#c9d4ff", porte: 0.85, alt: 1.06, cabelo: "nada", chapeu: "cone", barba: 1, larg: 0.86 };
const POVO: [string, string][] = [["#3f6fb5", "#d9a441"], ["#8a4fa0", "#e3c078"], ["#c25a3c", "#f2d08a"], ["#3c8f7c", "#eadfb0"], ["#b8863a", "#6b2f3a"], ["#5a5fa8", "#e0b050"]];
export const povo = (i: number): Esp => { const [a, b] = POVO[i % 6]; return { pele: ["#b8733f", "#8f5230", "#cb8a52", "#a0623a"][i % 4], cab: ["#21131c", "#3a1f1c", "#55433f"][i % 3], tun: a, tun2: b, trim: b, porte: 0.9 + rn(i) * 0.25, alt: 0.94 + rn(i, 2) * 0.12, cabelo: (["curto", "ondas", "cachos", "curto"] as const)[i % 4], chapeu: i % 3 === 0 ? "faixa" : undefined, barba: ([1, 0, 2, 0, 1] as const)[i % 5] }; };

const rosto = (v: number) => suave([[v * 4, -63], [35 + v * 3, -53], [50 + v * 1, -20], [47 + v * 2, 14], [33 + v * 6, 45], [v * 12 + 1, 62], [-31 + v * 9, 46], [-47 + v * 2, 14], [-50 + v * 1, -20], [-35 + v * 3, -53]]);
/** cabeça centrada na origem (meia-largura 50, topo −63, queixo 62). v = −1..1 vira o rosto; vt = vento no cabelo */
export const cabeca = (c: C, e: Esp, x: Exp, v = 0, vt = 0, o: { brilho?: string; fogoNoOlho?: number; pisca?: number; costas?: boolean } = {}) => {
  const L = e.larg ?? 1; c.save(); c.scale(L, 1);
  if (o.costas) { const cc = e.chapeu === "elmo" ? "#c58f3c" : e.chapeu === "cone" || e.chapeu === "faixa" ? e.tun2 : e.cab; if (e.cabelo === "cachos") forma(c, une(...Array.from({ length: 15 }, (_, i) => bola(-42 + (i % 5) * 21, -58 + Math.floor(i / 5) * 32, 20, 20))), cc, { s: 12, r: 5 }); else { const lg = e.cabelo === "ondas" ? 84 : 44; forma(c, suave([[0, -80], [40, -70], [60, -30], [60, 14], [50 + vt, lg], [0 + vt, lg + 6], [-50 + vt, lg], [-60, 14], [-60, -30], [-40, -70]]), cc, { s: 18, r: 6 }); if (!e.chapeu) for (let i = -2; i <= 2; i++) linha(c, `M${i * 8} -74Q${i * 25} -40 ${i * 22 + vt * 0.6} ${lg - 12}`, corLuz(cc, i % 2 ? 0.22 : -0.6), 4, 0.6); if (e.chapeu === "elmo") { forma(c, sv("M-58 -30C-46 -72 -14 -104 0 -132C14 -104 46 -72 58 -30Z"), cc, { s: 16, r: 6 }); linha(c, "M-58 -28Q0 -14 58 -28", corLuz("#8a5a22"), 7); } } c.restore(); return; }
  const fx = v * 15, P = 1 - abs(v) * 0.16, cE = v > 0 ? P : 1, cD = v < 0 ? P : 1, escuro = "#1a0d16";
  // cabelo de trás
  if (e.cabelo === "ondas" && e.barba !== 3) forma(c, suave([[0, -80], [40, -68], [62, -30], [60 + vt * 0.2, 4], [68 + vt * 0.6, 34], [62 + vt, 62], [70 + vt * 1.3, 84], [44 + vt, 80], [30, 40], [-30, 40], [-44 + vt, 82], [-72 + vt * 1.3, 86], [-62 + vt, 60], [-68 + vt * 0.6, 32], [-59 + vt * 0.2, 2], [-62, -30], [-40, -68]]), e.cab, { s: 14, r: 5 });
  if (e.cabelo === "ondas" && e.barba === 3) forma(c, suave([[0, -72], [44, -62], [60, -20], [60, 30], [-60, 30], [-60, -20], [-44, -62]]), e.cab, { s: 14, r: 5 });
  if (e.barba === 3) { for (const l of [-1, 1]) forma(c, suave([[l * 34, -30], [l * 70, -20], [l * 82, 20], [l * 74, 62], [l * 40, 66]]), e.cab, { s: 14, r: 5 }); }
  // orelhas
  for (const l of [-1, 1] as const) { const q = l === 1 ? 1 - max(0, v) * 0.9 : 1 + min(0, v) * 0.9; if (q > 0.15 && e.chapeu !== "elmo") { forma(c, bola(l * (50 + (l * v < 0 ? 1 : -2)) + v * 1, 4 + 2, 9 * q + 2, 15, l * 0.15), e.pele, { s: 6, r: 3 }); if (e === REI) forma(c, bola(l * 53, 27, 6, 9), e.trim, { s: 4, r: 3 }); } }
  const f = rosto(v); forma(c, f, e.pele, { s: e.barba ? 20 : 9, r: 6 });
  c.save(); c.clip(f);
  // volume: têmpora, maçã do rosto e queixo
  const som = (p: Path2D, a: number) => { c.globalAlpha = a; c.fillStyle = corLuz(e.pele, -1); c.fill(p); c.globalAlpha = 1; };
  som(suave([[-60, -6], [-34 + fx, 16], [-28 + fx, 40], [-46, 60], [-70, 30]]), 0.35); som(suave([[60, -6], [36 + fx, 16], [30 + fx, 40], [48, 60], [70, 30]]), 0.35);
  // órbitas
  for (const l of [-1, 1] as const) som(bola(fx + l * 21 * (l === 1 ? cD : cE), -8, 19, 14), 0.3);
  c.restore();
  // barba: uma forma só, contorna a boca e desce do queixo
  if (e.barba === 1 || e.barba === 2) { const g = e.barba === 2, up = g ? 4 : 18, lw = g ? 1 : 0.8, dn = g ? 84 : 68, X = (x: number) => x + v * 12;
    const q = suave([[-49.5 + v * 2, -6], [-41 + v * 4, up + 4], [-29 * lw + fx * 0.9, up + 16], [-20 + fx, 30], [-9 + fx, 23.5], [fx, 25], [9 + fx, 23.5], [20 + fx, 30], [29 * lw + fx * 0.9, up + 16], [41 + v * 4, up + 4], [49.5 + v * 2, -6], [49 + v * 3, 18], [40 + v * 6, 46], [X(21), dn - 7], [X(0), dn], [X(-20), dn - 7], [-39 + v * 8, 46], [-49 + v * 3, 18]]);
    forma(c, q, e.cab, { s: g ? 13 : 9, r: 0 }); c.save(); const fora = new Path2D(); fora.rect(-200, -200, 400, 400); fora.addPath(rosto(v)); c.clip(fora, "evenodd"); forma(c, q, e.cab, { s: 0, r: 4 }); c.restore();
    if (g) { c.save(); c.clip(q); for (let i = -4; i <= 4; i++) linha(c, `M${i * 9 + fx} 48Q${i * 9.5 + v * 12} 62 ${i * 7 + v * 13} 80`, corLuz(e.cab, 0.2), 2, 0.55); c.restore(); } }
  if (e.barba === 3) {
    const larg = 47, p = sv(`M${-50 + v * 3} 2C${-46 + fx * 0.6} 22 ${-28 + fx} 22 ${-15 + fx} 25L${fx} 23L${15 + fx} 25C${28 + fx} 22 ${46 + fx * 0.6} 22 ${50 + v * 3} 2L${larg + 7} 66L${larg} 158Q0 172 ${-larg} 158L${-larg - 7} 66Z`);
    forma(c, p, e.cab, { s: 16, r: 5 }); c.save(); c.clip(p);
    for (let j = 0; j < 7; j++) { const y = 56 + j * 17; if (j % 3 === 2) { chapa(c, caixa(-70, y - 5, 140, 7, 3), corLuz(e.trim, -0.35)); continue; } for (let i = -4; i <= 4; i++) { const X = i * 14 + (j % 2) * 7; chapa(c, bola(X, y, 7.4, 8), corLuz("#3a2740", j % 2 ? 0.1 : 0)); chapa(c, bola(X + 1.5, y + 2, 4, 4.6), corLuz(e.cab, -0.6)); } }
    c.restore();
  }
  // boca
  com(c, () => {
    const pelo = e.barba >= 1, lab = corLuz(pelo ? "#c4705a" : "#93432f"); const { boca: b, k } = x;
    if (b === "firme") { chapa(c, "M-15 -1Q0 -5 15 -1Q0 5 -15 -1Z", lab); linha(c, "M-16 0Q0 -2.5 16 0", escuro, 3); }
    else if (b === "leve") { chapa(c, "M-15 -1Q0 9 15 -1Q0 4 -15 -1Z", lab); linha(c, "M-17 -3Q0 6 17 -3", escuro, 3); }
    else { const h = b === "oh" ? 7 + 9 * k : b === "fala" ? 2 + 13 * k : b === "grito" ? 12 + 14 * k : b === "ri" ? 8 + 8 * k : 6 + 6 * k, w = b === "oh" ? 11 : b === "fala" ? 14 - 2 * k : b === "ri" ? 20 : 19; const p = b === "ri" ? sv(`M${-w} -4Q0 0 ${w} -4Q${w * 0.8} ${h * 1.3} 0 ${h * 1.3}Q${-w * 0.8} ${h * 1.3} ${-w} -4Z`) : b === "dentes" ? caixa(-w, -h / 2, 2 * w, h, 5) : bola(0, h * 0.25, w, h * 0.75); chapa(c, p, "#3a0f18"); c.save(); c.clip(p); chapa(c, caixa(-w, -h, 2 * w, h * (b === "dentes" ? 2.2 : 0.75), 2), corLuz("#fff1e0")); if (b === "dentes") { linha(c, `M${-w} 0H${w}`, "#3a0f18", 2); for (let i = -2; i <= 2; i++) linha(c, `M${i * 7.4} ${-h}V${h}`, "#3a0f18", 1.4, 0.7); } else chapa(c, bola(0, h * 1.05, w * 0.7, h * 0.4), "#c4473f"); c.restore(); linha(c, p, corLuz(pelo ? "#6d2f2a" : "#7a3524"), 2.4); }
  }, { x: fx * 1.05, y: 38 });
  if (e.barba >= 1) { const p = sv("M0 -7C10 -10 22 -3 27 6C18 4 9 1 0 2C-9 1 -18 4 -27 6C-22 -3 -10 -10 0 -7Z"); com(c, () => chapa(c, p, corLuz(e.cab, 0.06)), { x: fx * 1.05, y: 31 }); }
  // nariz
  com(c, () => { c.globalAlpha = 0.75; chapa(c, "M3 -26C7 -8 9 4 14 12C16 18 8 21 1 20C6 14 3 4 1 -26Z", corLuz(e.pele, -0.85)); chapa(c, "M-13 15C-9 21 9 21 13 15C10 24 -10 24 -13 15Z", corLuz(e.pele, -1)); c.globalAlpha = 1; chapa(c, "M-2 -20C-1 -6 -4 4 -7 11C-4 13 0 12 1 8C2 0 1 -10 -2 -20Z", corLuz(e.pele, 0.28)); }, { x: fx * 1.25, y: 6, sx: v < -0.15 ? -1 : 1 });
  // olhos
  for (const l of [-1, 1] as const) com(c, () => {
    const ab = x.olho * (1 - (o.pisca ?? 0)), h = 11.5 * ab, cx = l * 1;
    if (ab < 0.12) { linha(c, `M-14 1Q${cx} 9 14 1`, escuro, 4.2); linha(c, `M-13 -6Q0 -11 13 -6`, corLuz(e.pele, -1), 2, 0.7); return; }
    const p = sv(`M-14 ${2}C-9 ${-h * 1.12} 7 ${-h * 1.18} 14.5 ${-1}C10 ${h * 0.86} -7 ${h * 0.95} -14 2Z`);
    chapa(c, p, corLuz("#fff4e6", 0.1)); c.save(); c.clip(p); const px = x.ol[0] * 6 + v * 2, py = x.ol[1] * 5;
    chapa(c, bola(px, py - 0.5, 8.6), "#2a120c"); chapa(c, bola(px, py + 2.2, 6, 5), e.olho ?? "#7a4018"); chapa(c, bola(px, py - 0.5, 4.3), "#0b0508"); if (o.fogoNoOlho) { chapa(c, suave([[px - 6, py + 7], [px - 4, py - 1], [px - 1, py + 3], [px + 1, py - 5 - 2 * onda(o.fogoNoOlho * 9)], [px + 4, py + 1], [px + 6, py + 7]]), "#ff9a2e"); }
    chapa(c, bola(px - 3, py - 4, 2.7), "#ffffff"); chapa(c, sv(`M-16 ${-h - 6}H16V${-h * 0.5}Q0 ${-h * 0.75} -16 ${-h * 0.1}Z`), "#5a3a5a", 0.35); c.restore();
    linha(c, `M-15 ${2.5}C-9 ${-h * 1.12} 7 ${-h * 1.2} 15.5 ${-1.5}`, escuro, 4.4); linha(c, `M-10 ${h * 0.75}Q2 ${h * 1.05} 11 ${h * 0.5}`, corLuz(e.pele, -1), 2, 0.8);
  }, { x: fx + l * 21.5 * (l === 1 ? cD : cE), y: -7, sx: l * (l === 1 ? cD : cE) });
  // sobrancelhas
  for (const l of [-1, 1] as const) com(c, () => chapa(c, "M-14 -1C-8 -7 6 -9 19 0C8 -3 -4 -1 -12 5Q-17 4 -14 -1Z", corLuz(e.cab, 0.05)), { x: fx + l * 21 * (l === 1 ? cD : cE), y: -27 + x.sobY - abs(x.sob) * 1.5, r: l * x.sob * 0.3, sx: l * 1.08, sy: e.barba >= 2 ? 1.35 : 1.1 });
  // cabelo da frente
  if (e.chapeu !== "elmo" && e.chapeu !== "cone") {
    if (e.cabelo === "curto") forma(c, suave([[-52 + v * 2, 4], [-57, -20], [-52, -48], [-34, -70], [0, -80], [34, -70], [52, -48], [57, -20], [52 + v * 2, 4], [47 + v * 3, -16], [40 + fx * 0.6, -36], [16 + fx, -43], [-12 + fx, -42], [-38 + fx * 0.6, -36], [-47 + v * 3, -16]]), e.cab, { s: 12, r: 6 });
    if (e.cabelo === "ondas") { const R = 12 + fx * 0.8; forma(c, suave([[R, -57], [-6 + fx * 0.7, -50], [-24 + fx * 0.6, -38], [-40 + fx * 0.3, -22], [-47 + v * 2, 2], [-52 + vt * 0.2, 26], [-62 + vt * 0.3, 14], [-65, -14], [-56, -50], [-30, -76], [0, -84], [R + 4, -78]]), e.cab, { s: 9, r: 5 }); forma(c, suave([[R - 2, -78], [R + 14, -80], [44, -70], [60, -44], [65, -12], [62 + vt * 0.3, 16], [51 + vt * 0.2, 24], [47 + v * 2, 0], [43 + fx * 0.3, -24], [30 + fx * 0.6, -42], [R, -57]]), e.cab, { s: 9, r: 5 }); linha(c, `M${R - 6} -62C${R - 24} -58 -44 -46 -54 -10M${R - 4} -70C${R - 30} -70 -52 -56 -60 -24M${R + 8} -64C${R + 24} -60 50 -44 55 -8`, corLuz(e.cab, 0.28), 2.6, 0.75); }
    if (e.cabelo === "cachos") { const B: V[] = [[-50, -8], [-56, -30], [-46, -52], [-28, -68], [-4, -76], [22, -72], [42, -58], [55, -36], [51, -10], [-30, -46], [-8, -54], [16, -52], [36, -40]]; B.forEach(([X, Y], i) => forma(c, bola(X + (i > 8 ? fx * 0.7 : 0) + vt * 0.12, Y, 17 + rn(i) * 5, 16 + rn(i, 3) * 4), e.cab, { s: 8, r: 3.4 })); B.forEach(([X, Y], i) => linha(c, `M${X - 6 + (i > 8 ? fx * 0.7 : 0)} ${Y + 2}a7 7 0 1 1 8 5`, corLuz(e.cab, 0.32), 2.4, 0.75)); }
  }
  if (e.chapeu === "faixa") { const p = sv(`M-56 -26Q${fx} -52 56 -26L54 -44Q${fx} -70 -54 -44Z`); forma(c, p, e.tun2, { s: 6, r: 3 }); }
  if (e.chapeu === "elmo") { forma(c, sv(`M-60 18C-66 -30 -52 -72 -14 -104Q0 -134 14 -104C52 -72 66 -30 60 18L46 40Q40 6 ${44 + v * 3} -24Q${fx} -46 ${-44 + v * 3} -24Q-40 6 -46 40Z`), "#c58f3c", { s: 18, r: 7 }); linha(c, `M-58 -24Q${fx} -56 58 -24`, corLuz("#8a5a22", -0.2), 7); for (let i = -3; i <= 3; i++) chapa(c, bola(i * 17 + fx * 0.5, -40 + abs(i) * 4.6, 3.6), corLuz("#ffe3a0")); forma(c, bola(0, -122, 7, 12), "#e8b852", { s: 5, r: 3 }); }
  if (e.chapeu === "cone") { forma(c, sv(`M-56 -14Q${fx} -40 56 -14L30 -158Q0 -176 -30 -158Z`), e.tun2, { s: 16, r: 6 }); for (const y of [-50, -92, -132]) { const w = 47 + (y + 50) * 0.18; linha(c, `M${-w} ${y + 10}Q${fx * 0.7} ${y - 8} ${w} ${y + 10}`, corLuz(e.trim), 6, 0.9); } }
  if (e.chapeu === "tiara") {
    forma(c, sv(`M-60 -10Q${fx} -40 60 -10L52 -142Q0 -164 -52 -142Z`), "#efe0c0", { s: 20, r: 6, g: ["#c9a86a", [0, -20], [0, -150]] });
    forma(c, sv(`M-30 -148L0 -206L30 -148Q0 -160 -30 -148Z`), e.trim, { s: 12, r: 5 });
    for (const [y, h] of [[-24, 20], [-78, 12], [-134, 14]] as const) { const w = 60 + (y + 10) * 0.062; forma(c, sv(`M${-w} ${y + 14}Q${fx * 0.8} ${y - 16} ${w} ${y + 14}L${w - 1} ${y + 14 - h}Q${fx * 0.8} ${y - 16 - h} ${-w + 1} ${y + 14 - h}Z`), e.trim, { s: 7, r: 4 }); }
    for (let i = -2; i <= 2; i++) { const X = i * 21 + fx * 0.6, Y = -58 + abs(i) * abs(i) * 2; forma(c, poli([[X, Y - 14], [X + 9, Y], [X, Y + 14], [X - 9, Y]]), i % 2 ? "#d33a4a" : "#2a62d8", { s: 5, r: 3 }); chapa(c, bola(X, Y - 52 + 2, 6), corLuz("#2a62d8")); }
    forma(c, bola(fx, -44, 10, 12), "#e2314a", { s: 5, r: 4 });
  }
  c.restore();
};
export type Pose = { x?: number; y?: number; s?: number; r?: number; v?: number; inc?: number; cab?: number; cabY?: number; ab?: number; mE?: V; mD?: V; pE?: V; pD?: V; ex?: Exp; vt?: number; t?: number; atado?: number; dE?: 1 | -1; dD?: 1 | -1; mao?: "aberta" | "punho" | "dedo"; barra?: number; chefe?: boolean; fogoNoOlho?: number; pisca?: number; semPe?: boolean; costas?: boolean; joelho?: boolean; frente?: boolean };
export const mao = (c: C, p: V, ang: number, pele: string, tipo: "aberta" | "punho" | "dedo" = "aberta", lado = 1, s = 1) => com(c, () => { if (tipo === "punho") { forma(c, caixa(-14, -13, 28, 27, 11), pele, { s: 7, r: 3 }); linha(c, "M-4 -11V8M4 -11V8", corLuz(pele, -0.9), 1.8, 0.6); } else if (tipo === "dedo") { forma(c, caixa(-12, -12, 26, 25, 10), pele, { s: 7, r: 3 }); forma(c, caixa(6, -12, 34, 9.5, 5), pele, { s: 3, r: 2 }); } else { forma(c, suave([[-10, -10], [6, -13], [24, -10], [33, -3], [30, 6], [14, 12], [-8, 11]]), pele, { s: 6, r: 3 }); forma(c, suave([[-2, -8 * 1], [8, -20], [15, -19], [12, -8]]), pele, { s: 3, r: 2 }); linha(c, "M14 -3L30 -2M13 4L27 4", corLuz(pele, -0.9), 1.6, 0.55); } }, { x: p[0], y: p[1], r: ang, sy: lado, s });
export const pessoa = (c: C, e: Esp, p: Pose = {}) => {
  const t = p.t ?? 0, S = 60 * e.porte, inc = p.inc ?? 0, ab = p.ab ?? 0, v = p.v ?? 0, vt = p.vt ?? 0, bar = p.barra ?? (p.joelho ? -78 : -44);
  const T = (x: number, y: number): V => { const k = c01((-y - 140) / 90), a = inc * k, Y = y + 160, X = x; return [X * cos(a) - Y * sin(a), X * sin(a) + Y * cos(a) - 160 + ab]; };
  com(c, () => {
    const pE = p.pE ?? [-26, 0], pD = p.pD ?? [26, 0], qE: V = [-22 * e.porte, -150 + ab], qD: V = [22 * e.porte, -150 + ab];
    // pernas
    if (!p.joelho) for (const [q, f, l] of [[qE, pE, -1], [qD, pD, 1]] as const) { const j = junta(q, [f[0], f[1] - 12], 72, 69, (p.v ?? 0) < 0 ? 1 : -1); forma(c, tubo(q, j, [f[0], f[1] - 10], [21 * e.porte, 16 * e.porte, 11]), e.pele, { s: 9, r: 3 }); if (!p.semPe) { const d = v < -0.2 ? -1 : v > 0.2 ? 1 : l * 0.6; forma(c, suave([[f[0] - 12, f[1] - 16], [f[0] + 11, f[1] - 16], [f[0] + 13 + d * 12, f[1] - 5], [f[0] + 10 + d * 15, f[1] + 3], [f[0] - 13 + d * 3, f[1] + 3]]), e.pele, { s: 5, r: 3 }); linha(c, `M${f[0] - 13 + d * 3} ${f[1] + 4}L${f[0] + 12 + d * 13} ${f[1] + 4}`, corLuz("#5a341c"), 5); linha(c, `M${f[0] - 10} ${f[1] - 14}L${f[0] + 12 + d * 5} ${f[1] - 4}`, corLuz("#5a341c"), 4); } }
    const oE = T(-S * 0.93, -284), oD = T(S * 0.93, -284); const mE = p.mE ?? T(-S * 1.0 - 18, -146), mD = p.mD ?? T(S * 1.0 + 18, -146);
    const manga = (o: V, j: V) => { const w = 0.92, k: V = [lerp(o[0], j[0], w), lerp(o[1], j[1], w)]; return tubo([o[0] + (o[0] < 0 ? 16 : -16), o[1] + 14], [lerp(o[0], j[0], 0.5), lerp(o[1], j[1], 0.5)], k, [20 * e.porte, 23 * e.porte, 26 * e.porte], false); };
    const jE = junta(oE, mE, 74, 72, p.dE ?? 1), jD = junta(oD, mD, 74, 72, p.dD ?? -1), livre = (m: V, l: number) => l * m[0] > S * 0.72;
    const braco = (o: V, m: V, l: 1 | -1, d: 1 | -1, so = false) => { const j = junta(o, m, 74, 72, d); if (so) { forma(c, manga(o, j), e.tun, { s: 12, r: 5 }); linha(c, faixaBraco(o, j, 0.86, 24 * e.porte), corLuz(e.trim), 6); return; } forma(c, tubo(o, j, m, [17 * e.porte, 14 * e.porte, 10.5]), e.pele, { s: 9, r: 4 }); if (p.chefe || e === REI) forma(c, tuboFaixa(j, m, 0.62, 0.86, 14), e.trim, { s: 5, r: 3 }); mao(c, m, Math.atan2(m[1] - j[1], m[0] - j[0]), e.pele, p.mao ?? "aberta", l * -1); };
    const atras: 1 | -1 | 0 = p.frente ? 0 : v > 0.1 ? 1 : -1; const at = p.atado ?? 0;
    if (!at) { if (livre(mE, -1) || atras === -1) braco(oE, mE, -1, p.dE ?? 1); if (livre(mD, 1) || atras === 1) braco(oD, mD, 1, p.dD ?? -1); }
    // túnica
    const b = (k: number, a: number) => onda(t * 5 + k * 1.7, k) * a, hw = S * 1.18; const O = (x: number, y: number, k: number): V => [x + vt * k + b(x * 0.02 + k, 5 * abs(vt) * 0.06), y];
    const bainha: V[] = [[-1, 0], [-0.6, 7], [-0.2, 2], [0.2, 8], [0.6, 3], [1, 0]].map(([q, d], i) => O(q * hw, bar + ab * 0.4 + d + b(i, abs(vt) * 0.2), 1.1));
    const C1 = [T(-24, -304), T(-S * 0.7, -302), T(-S * 1.04, -284), T(-S * 0.98, -244), T(-S * 0.76, -194), O(-S * 0.92, -140 + ab, 0.2), O(-hw * 0.97, -88 + ab * 0.7, 0.65)], C2 = [O(hw * 0.97, -88 + ab * 0.7, 0.65), O(S * 0.92, -140 + ab, 0.2), T(S * 0.76, -194), T(S * 0.98, -244), T(S * 1.04, -284), T(S * 0.7, -302), T(24, -304)];
    const corpo = suave([...C1, ...bainha, ...C2]), tun = at ? corpo : une(corpo, ...(livre(mE, -1) ? [manga(oE, jE)] : []), ...(livre(mD, 1) ? [manga(oD, jD)] : [])); forma(c, tun, e.tun, { s: 24, r: 7, g: [e.tun2, [0, -230], [0, -20]] });
    if (!at) for (const [o, j, m, l] of [[oE, jE, mE, -1], [oD, jD, mD, 1]] as const) if (livre(m, l)) { linha(c, faixaBraco(o, j, 0.86, 24 * e.porte), corLuz(e.trim), 6); linha(c, suave([[o[0] - l * 14, o[1] + 46], [o[0] - l * 9, o[1] + 30], [o[0] - l * 7, o[1] + 14]], false), corLuz(e.tun, -1), 4, 0.8); }
    c.save(); c.clip(corpo);
    for (let i = 0; i < 5; i++) { const q = -0.7 + i * 0.35; linha(c, suave([O(q * S * 0.7, -186 + ab, 0), O(q * S * 0.95, -120 + ab, 0.4), O(q * hw * 1.05, bar + 10, 1.1)], false), corLuz(e.tun2, -0.8), 5, 0.42); }
    const barra = suave(bainha.map(([x, y]) => [x, y - 9] as V), false); linha(c, barra, corLuz(e.trim, 0.05), 13); linha(c, suave(bainha.map(([x, y]) => [x, y - 26] as V), false), corLuz(e.trim, -0.2), 4, 0.9);
    if (e.chapeu === "elmo") { for (let j = 0; j < 7; j++) for (let i = -5; i <= 5; i++) { const q = T(i * 14 + (j % 2) * 7, -286 + j * 15); chapa(c, bola(q[0], q[1], 8.4, 10), corLuz(j % 2 ? "#b98a3e" : "#d2a14c", i < 0 ? 0.08 : -0.2)); linha(c, bola(q[0], q[1], 8.4, 10), corLuz("#7a4f20", -0.4), 1.6, 0.8); } }
    // faixa de chefe
    if (p.chefe || e === REI || e.chapeu === "cone") { const q = suave([T(-S * 1.1, -300), T(-S * 0.4, -306), T(S * 0.55, -218), O(S * 1.1, -120 + ab, 0.4), O(S * 1.25, -78 + ab, 0.6), O(S * 0.5, -108 + ab, 0.4), T(-S * 0.3, -214)]); forma(c, q, e.tun2, { s: 10, r: 5 }); const bd: V[] = [T(-S * 0.95, -292), T(-S * 0.3, -214), O(S * 0.5, -108 + ab, 0.4), O(S * 1.2, -76 + ab, 0.6)]; linha(c, suave(bd, false), corLuz(e.trim, 0.1), 8); bd.slice(1).forEach(() => 0); }
    c.restore();
    // cinto
    if (e.chapeu !== "elmo") { const q = suave([T(-S * 0.8, -198), T(0, -190), T(S * 0.8, -198), T(S * 0.83, -179), T(0, -170), T(-S * 0.83, -179)]); forma(c, q, p.chefe || e === REI ? e.trim : e.tun2, { s: 7, r: 4 }); if (p.chefe || e === REI) forma(c, bola(...T(0, -181), 11, 11), "#2a62d8", { s: 5, r: 3 }); }
    // pescoço e gola
    forma(c, tubo(T(0, -290), T(v * 3, -312), T(v * 5, -334 + (p.cabY ?? 0)), [22 * e.porte ** 0.5, 20, 21]), e.pele, { s: 12, r: 3 }); linha(c, suave([T(-32, -304), T(-14, -288), T(0, -283), T(14, -288), T(32, -304)], false), corLuz(e.trim, 0.1), 9);
    // corda
    if (at) { forma(c, tubo(oE, [oE[0] - 6, oE[1] + 62], [oE[0] + 24, oE[1] + 118], [19 * e.porte, 17 * e.porte, 12]), e.tun, { s: 10, r: 5 }); forma(c, tubo(oD, [oD[0] + 6, oD[1] + 62], [oD[0] - 24, oD[1] + 118], [19 * e.porte, 17 * e.porte, 12]), e.tun, { s: 10, r: 5 }); for (const y of [-262, -240, -218, -196]) { const q = suave([T(-S * 1.32, y - 4), T(-S * 0.5, y + 6), T(S * 0.5, y + 7), T(S * 1.32, y - 3)], false); linha(c, q, corLuz("#5c3a1e", -0.6), 15); linha(c, q, corLuz("#d9b06a", 0.1), 10.5); c.save(); c.setLineDash([3, 8]); linha(c, q, corLuz("#8a6030", -0.2), 9); c.restore(); } }
    // cabeça
    const hc = T(v * 8, -366 + (p.cabY ?? 0)); com(c, () => cabeca(c, e, p.ex ?? EX.calma, v, vt * 0.9, { fogoNoOlho: p.fogoNoOlho, pisca: p.pisca, costas: p.costas }), { x: hc[0], y: hc[1], r: inc * 0.7 + (p.cab ?? 0) });
    if (!at) { if (!livre(mE, -1) && atras !== -1) { braco(oE, mE, -1, p.dE ?? 1); braco(oE, mE, -1, p.dE ?? 1, true); } if (!livre(mD, 1) && atras !== 1) { braco(oD, mD, 1, p.dD ?? -1); braco(oD, mD, 1, p.dD ?? -1, true); } }
  }, { x: p.x, y: (p.y ?? 0) + (p.joelho ? 82 * (p.s ?? 1) * e.alt : 0), r: p.r, s: (p.s ?? 1) * e.alt });
};
const faixaBraco = (o: V, j: V, k: number, r: number) => { const d = Math.hypot(j[0] - o[0], j[1] - o[1]) || 1, nx = -(j[1] - o[1]) / d, ny = (j[0] - o[0]) / d, x = lerp(o[0], j[0], k), y = lerp(o[1], j[1], k); return sv(`M${x + nx * r} ${y + ny * r}L${x - nx * r} ${y - ny * r}`); };
const tuboFaixa = (a: V, b: V, k0: number, k1: number, r: number) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, P = (k: number, s: number): V => [lerp(a[0], b[0], k) + nx * r * s, lerp(a[1], b[1], k) + ny * r * s]; return poli([P(k0, 1), P(k1, 0.9), P(k1, -0.9), P(k0, -1)]); };
/** sombra no chão */
export const sombraChao = (c: C, x: number, y: number, r: number, a = 0.4) => { c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = hexa("#1a0f3a", a); c.beginPath(); c.ellipse(x, y, r, r * 0.2, 0, 0, TAU); c.fill(); c.restore(); };

export const limpo = (e: Esp): Esp => ({ ...e, barba: 0, tun: "#d8b98a", tun2: "#a07a56", trim: "#c79a62", porte: e.porte * 0.9, alt: e.alt * 0.94 });
/** passo de frente para a câmera. f em voltas */
export const passo = (f: number, k = 1): Pose => { const s = sin(f * TAU); return { pE: [-22, -30 * k * max(0, s)], pD: [22, -30 * k * max(0, -s)], ab: -7 * k * abs(s), r: 0.022 * k * s, mE: [-74, -146 - 16 * k * s], mD: [74, -146 + 16 * k * s] }; };
/** passada de lado (use com v > 0) */
export const passada = (f: number, A = 58, alt = 34): Pose => { const p = (q: number): V => [cos(q * TAU) * A, -max(0, -sin(q * TAU)) * alt], s = sin(f * TAU * 2); return { pE: p(f), pD: p(f + 0.5), ab: -5 - 6 * abs(s), mE: [-62 + 70 * cos((f + 0.5) * TAU), -176], mD: [62 + 70 * cos(f * TAU), -176] }; };
/** luz pura em forma de gente: o quarto homem, sem rosto */
export const vulto = (c: C, x: number, y: number, s: number, t: number, cor = "#fff6d8", a = 1, andar = 0, dobra = "#ffd98a") => com(c, () => { const b = 5 * sin(t * 1.7), an = andar;
  const cab = une(bola(0, -372, 34, 42), suave([[0, -420], [32, -412], [48, -376], [46, -330], [54, -300], [34, -296], [-34, -296], [-54, -300], [-46, -330], [-48, -376], [-32, -412]]));
  const corpo = suave([[-20, -312], [-56, -300], [-72, -276], [-62, -220], [-52, -176], [-60, -110], [-80 + b * 0.5, -8], [-40, 0], [0, -4], [40, 0], [80 + b * 0.5, -8], [60, -110], [52, -176], [62, -220], [72, -276], [56, -300], [20, -312]]);
  const br = (l: number) => une(tubo([l * 60, -284], [l * 92, -220], [l * 104, -150 + l * an], [21, 25, 30], false), tubo([l * 100, -170 + l * an], [l * 105, -148 + l * an], [l * 108, -128 + l * an], [10, 11, 9]));
  const pes = une(bola(-22 + an, 4, 16, 9), bola(24 - an, 6, 16, 9)), f = une(cab, corpo, br(-1), br(1), pes);
  c.save(); c.shadowColor = cor; c.shadowBlur = 34; chapa(c, f, cor); c.restore(); chapa(c, f, cor); for (const l of [-1, 1]) { linha(c, suave([[l * 60, -262], [l * 66, -214], [l * 74, -160]], false), dobra, 5, 0.9); linha(c, suave([[l * 18, -180], [l * 24, -100], [l * 34, -20]], false), dobra, 5, 0.75); } linha(c, suave([[-50, -186], [0, -178], [50, -186]], false), dobra, 7, 0.9); linha(c, suave([[-26, -304], [0, -286], [26, -304]], false), dobra, 5, 0.9);
}, { x, y, s, a });
