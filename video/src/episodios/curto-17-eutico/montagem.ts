// Curto 17 — lista de planos na ordem, presa às palavras.
import { B, F, K, Q, T, w } from "./comum";
import * as S from "./cenas1";
import * as D from "./cenas2";
import * as E from "./cenas3";
const g2 = K(B.G2), g2f = F.G2 - 0.02, a1 = K(B.A1), a2 = K(B.A2), so = K(w("A2", "era")) + 0.1, p1 = K(B.P1), p1b = K(w("P1", "Ele")), p2 = K(B.P2), mn = K(w("P2", "até")), j1 = K(B.J1), jn = K(w("J1", "Na")), l1 = K(B.L1), l2 = K(B.L2), th = K(w("L2", "lutou")), l3 = K(B.L3) - 0.12, ct = K(B.CT), f1 = K(B.F1 - 0.2);
const mo = K(w("F1", "Morto") - 0.12), f2 = K(B.F2 - 0.05), ab = K(w("F2", "abraçou") - 0.05), fa = K(w("F2", "falou") - 0.05), e1 = K(B.E1 - 0.05), na = K(w("E1", "Não")), e2 = K(B.E2 - 0.05), co = K(w("E2", "comeu") - 0.05), pg = K(w("E2", "pregou") - 0.12), e3 = K(B.E3 - 0.05);
const v = [th + 0.62, th + 1.18, th + 1.92], tb = K(w("L3", "Terceira")) + 0.98;
const ZO: [number, number] = [w("G1", "dormiu") - 0.05, w("G1", "pregação") + 0.05];
export const PLANOS: S.Plano[] = [
  { de: 0, cena: S.queda(0, [0, g2], ZO) }, { de: g2, cena: S.andares(g2, g2f) },
  { de: g2f, cena: (c, a) => { const x = (a - g2f) / (a1 - g2f), t = x < 0.45 ? g2f - 0.05 - (x / 0.45) * (g2f - g2 - 0.1) : g2 - 0.03 - ((x - 0.45) / 0.55) * (g2 - 0.1); const p: Q = (t >= g2 ? S.andares(g2, g2f) : S.queda(0, [0, 0], ZO))(c, t); return { ...p, flash: 0.5 * Math.max(0, 1 - x * 8), rebob: 1 }; } },
  { de: a1, cena: S.nome(a1, K(w("A1", "Êutico")), a2) }, { de: a2, cena: S.porTras(a2, so) }, { de: so, cena: S.gigante(so, p1) },
  { de: p1, cena: S.paulo(p1, w("P1", "Paulo") - 0.04, p1b) }, { de: p1b, cena: S.mala(p1b) },
  { de: p2, cena: S.falou([p2 - 0.01, w("P2", "falou", 2) - 0.05, w("P2", "falou", 3) - 0.05]) }, { de: mn, cena: S.meiaNoite(mn, w("P2", "meia-noite") - 0.05, j1) },
  { de: j1, cena: S.lotado(j1, jn) }, { de: jn, cena: S.altura(jn, w("J1", "janela") - 0.08, l1 - 0.1) },
  { de: l1, cena: D.piscada1(l1, w("L1", "resistiu") - 0.05, l2) },
  { de: l2, cena: D.choque(l2, th, v[0]) }, { de: v[0], cena: D.arrancada(v[0], v[1]) }, { de: v[1], cena: D.soco(v[1], v[2]) }, { de: v[2], cena: D.venceu(v[2], v[2] + 0.42, l3) },
  { de: l3, cena: D.macio(l3, tb) }, { de: tb, cena: D.tombo(tb, ct) }, { de: ct, cena: D.pausa(ct, w("CT", "EU"), w("CT", "Bíblia") - 0.1, w("CT", "histórias") - 0.2, f1) },
  { de: f1, cena: E.chao(f1, B.F1 + 0.08, mo) }, { de: mo, cena: E.morto(mo, w("F1", "Morto") + 0.3, f2) }, { de: f2, cena: E.risco(f2, ab) }, { de: ab, cena: E.abraco(ab, fa) }, { de: fa, cena: E.vivo(fa, w("F2", "ele") - 0.05, w("F2", "vivo") - 0.05, e1) },
  { de: e1, cena: E.acabou(e1, na) }, { de: na, cena: E.nao(na, e2) }, { de: e2, cena: E.risco(e2, co, true) }, { de: co, cena: E.comeu(co, pg) }, { de: pg, cena: E.ateSol(pg, w("E2", "sol") - 0.05, e3) }, { de: e3, cena: E.outro(e3, F.E3 + 0.06, T.total) },
];
export const FORA: [number, number][] = [[0, g2], [w("A2", "era") - 0.02, p1], [w("P2", "meia-noite") - 0.05, j1], [jn, l1], [ct, B.F1 - 0.04], [w("F2", "vivo") - 0.05, e1], [na, e2], [w("E2", "sol") - 0.05, e3], [e3, 999], [w("P1", "Paulo") - 0.05, p1b]];
