// Curto 16 — lista de planos na ordem, presa às palavras.
import { B, K, T, w } from "./comum";
import * as S from "./cenas1";
import * as R from "./cenas2";
const g1 = K(w("G1", "fogo")) - 0.12, d0 = K(B.G2), dn = w("G2", "não"), rb = K(B.C1) - 0.66, c1 = K(B.C1), gi = K(w("C1", "pra")), c2 = K(B.C2), ch = K(w("C2", "E")), s1 = K(B.S1), s2 = K(B.S2), aj = K(w("S2", "ajoelha")), qn = K(w("S2", "Quem")), s3 = K(B.S3), s4 = K(B.S4), m3 = K(w("S4", "Menos")), co = K(w("S4", "E")), r1 = K(B.R1);
const r1b = K(w("R1", "quem")), r2 = K(B.R2), r2b = K(w("R2", "E", 2)), r2c = K(w("R2", "a")), f1 = K(B.F1), f2 = K(B.F2), f2b = K(w("F2", "matou")) - 0.1, k1 = K(B.K1) - 0.2, k1b = K(w("K1", "lá")), ct = K(B.CT), v1 = K(B.V1), v1b = K(w("V1", "E")), v2 = K(B.V2) - 0.1, p1 = K(B.P1), p1b = K(w("P1", "Tua")), p2 = K(B.P2), p2b = K(w("P2", "Nem", 2)), p3 = K(B.P3), e1 = K(B.E1), e2 = K(B.E2);
const N4 = [w("V1", "um"), w("V1", "dois"), w("V1", "três", 2), w("V1", "quatro")];
export const PLANOS: S.Plano[] = [
  { de: 0, cena: S.queda1 }, { de: g1, cena: S.estouro(g1) }, { de: d0, cena: S.dentro(d0, dn) },
  { de: rb, cena: (c, a) => { const x = (a - rb) / (c1 - rb), t = x < 0.4 ? rb - (x / 0.4) * (rb - d0) : x < 0.7 ? d0 - 0.03 - ((x - 0.4) / 0.3) * (d0 - g1 - 0.05) : g1 - 0.03 - ((x - 0.7) / 0.3) * 1.7; const p = t >= d0 ? S.dentro(d0, dn) : t >= g1 ? S.estouro(g1) : S.queda1; return { ...p(c, t), flash: 0, onda: 0, rebob: 1 }; } },
  { de: c1, cena: S.exilio(c1, gi) }, { de: gi, cena: S.gigante(gi, w("C1", "destruiu")) }, { de: c2, cena: S.nomes(c2, [w("C2", "Trocaram") + 0.24, w("C2", "até") + 0.1, w("C2", "nome") + 0.2]) }, { de: ch, cena: S.chefes(ch, w("C2", "chefes")) },
  { de: s1, cena: S.subida(s1, s2 - 0.04, w("S1", "quase")) }, { de: s2, cena: S.musica(s2) }, { de: aj - 0.18, cena: S.joelhos(aj - 0.18, w("S2", "ajoelha") + 0.12) }, { de: qn, cena: S.ameaca(qn, w("S2", "fogo")) }, { de: s3, cena: S.oracao(s3) },
  { de: s4, cena: S.domino(s4, m3, w("S4", "mundo") + 0.1) }, { de: m3, cena: S.decima(m3, co) }, { de: co, cena: S.denuncia(co, w("S4", "contar")) },
  { de: r1, cena: R.chance(r1, r1b) }, { de: r1b, cena: R.namao(r1b, w("R1", "mão")) }, { de: r2, cena: R.resposta(r2, w("R2", "Deus")) }, { de: r2b, cena: R.olhos(r2b) }, { de: r2c, cena: R.aguenta(r2c, w("R2", "não", 2) + 0.06) },
  { de: f1, cena: R.ponteiro(f1, w("F1", "sete")) }, { de: f2, cena: R.porta(f2, f2b) }, { de: f2b, cena: S.estouro(f2b) }, { de: k1, cena: R.pulo(k1) }, { de: k1b, cena: R.conta(k1b, w("K1", "não")) },
  { de: ct, cena: R.cta(ct, w("CT", "EU"), w("CT", "diferente"), w("CT", "explicada"), v1) },
  { de: v1, cena: R.jogou(v1, v1b) }, { de: v1b, cena: R.termica(v1b, N4), hud: R.hudTermica(N4, v1b) }, { de: v2, cena: R.soltos(v2, w("V2", "Andando"), p1) },
  { de: p1, cena: R.fio(p1, w("P1", "duzentos")) }, { de: p1b, cena: R.chapa200(p1b, w("P1", "chega")) }, { de: p2, cena: R.lente(p2, w("P2", "fio")) }, { de: p2b, cena: R.cheiro(p2b, w("P2", "fumaça")) }, { de: p3, cena: R.corda(p3, w("P3", "corda")) },
  { de: e1, cena: R.saida(e1, w("E1", "quarto"), w("E1", "não"), e2) }, { de: e2, cena: R.fim(e2, w("E2", "fogo") - 0.12, T.total) },
];
export const FORA: [number, number][] = [[ct, v1]];
