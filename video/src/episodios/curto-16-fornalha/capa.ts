// Curto 16 — capa: o leão-fornalha, os três amarrados e o título no miolo (o recorte do perfil não come nada).
import { C, H, W, brasas, camera, com, halo, luz, sin } from "./motor";
import { FUNDOF, Pos, fogo } from "./gl";
import { letra } from "./comum";
import { ABEDE, EX, MESAQUE, SADRAQUE, pessoa, sombraChao } from "./gente";
import * as N from "./cenario";
export const capa = (c: C, a: number): Partial<Pos> => {
  N.ceu(c, [[0, "#1a0838"], [0.5, "#7a1c3f"], [1, "#ff7a2a"]], { estrelas: 40, t: a }); luz({ dir: [0, -0.4], cor: "#ffc06a", f: 0.95, som: "#240a3a", fs: 0.85, amb: "#e09a90", fa: 0.3 });
  camera(c, { x: 0, y: -590, z: 1.26 }, () => { N.piso(c, "#a83a34", "#2a0c30", "#ff9a4a", 0, -260); N.fornalha(c, a, { k: 0.72, boca: 1, olho: 1 }); halo(c, 0, -170, 520, "#ffd25a", 0.55); });
  brasas(c, a, 90, { v: 1.4, s: 1.1 }); luz({ dir: [0, -1], cor: "#ffe09a", f: 1, som: "#1c0a3c", fs: 0.78, amb: "#e0a0a0", fa: 0.25 });
  ([[SADRAQUE, 252, 1735, -0.16, EX.susto], [ABEDE, 828, 1735, 0.16, EX.medo], [MESAQUE, 540, 1805, 0, EX.dor]] as const).forEach(([e, x, y, r, ex], i) => { sombraChao(c, x, y, 130, 0.5); com(c, () => pessoa(c, e, { atado: 1, ex, v: i === 0 ? 0.2 : i === 1 ? -0.2 : 0, vt: 16 * sin(i * 2 + 1), t: a }), { x, y, r, s: 1.42 }); });
  fogo(c, a, 0, H - 260, W, 260, { alt: 210, sem: 6, esc: 210, pal: FUNDOF });
  com(c, () => { letra(c, "QUEM JOGOU,", 0, 0, 172, { cor: ["#ffffff", "#ffe6a0"], ext: "#2a0a30", fundo: 0.1 }); letra(c, "MORREU", 0, 232, 262, { cor: ["#ffe15a", "#ff5a1e"], ext: "#2a0a30", fundo: 0.09 }); }, { x: 540, y: 436 });
  return { bloom: 0.55, lim: 0.8, vinh: 0.5 };
};
