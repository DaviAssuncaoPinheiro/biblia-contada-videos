// Ep. 3: tudo o que é texto na tela além da legenda: gancho do quadro 0, fatos com referência, contador das
// 3 humilhações (1 Sm 17:28, 33, 42), chamada no meio e AMÉM no fim. Tempos presos às palavras da narração.
import type { LetreiroT } from "../../engine/Letreiro";
import type { Destaque } from "../../engine/Legenda";
import { T, palavra as w, fimBloco as fim } from "./tempos";

const Y = 0.27; // faixa dos fatos (abaixo do título, acima do rosto)
export const LETREIROS: LetreiroT[] = [
  // gancho: texto no quadro 0
  { de: 0, ate: fim("H1"), texto: "TE ACHARAM\nPEQUENO DEMAIS?", tipo: "voz", y: 0.2, tam: 80, cor: "#FFFFFF" },
  { de: w("H2", "autoconfiança"), ate: fim("H2"), texto: "NÃO FOI AUTOCONFIANÇA", tipo: "carimbo", y: 0.3, tam: 62 },
  { de: T.G1, ate: fim("G1"), texto: "1 Sm 17:10", tipo: "ref", y: 0.2, tam: 46 },
  // fatos
  { de: w("N1", "três"), ate: w("N1", "Armadura") - 0.05, texto: "2,9 m", sub: "6 côvados e um palmo", ref: "1 Sm 17:4", tipo: "fato", y: Y, lado: -1 },
  { de: w("N1", "cinquenta"), ate: w("N1", "Quarenta") - 0.05, texto: "57 kg", sub: "só a armadura", ref: "1 Sm 17:5", tipo: "fato", y: Y, lado: 1 },
  { de: w("N1", "Quarenta"), ate: fim("N1"), texto: "40 DIAS", sub: "de manhã e de tarde", ref: "1 Sm 17:16", tipo: "fato", y: Y, lado: -1, cor: "#e0453a" },
  { de: w("N3", "pão"), ate: fim("N3"), texto: "pão e queijo · 1 Sm 17:17-18", tipo: "ref", y: 0.2, tam: 44 },
  { de: T.D1 + 0.3, ate: fim("D1"), texto: "1 Sm 17:26", tipo: "ref", y: 0.2, tam: 46 },
  // as 3 humilhações
  { de: T.U1, ate: w("U1", "Com") - 0.05, texto: "HUMILHAÇÃO 1/3", tipo: "carimbo", y: Y, tam: 76 },
  { de: w("U1", "Com"), ate: fim("U1"), texto: "1 Sm 17:28", tipo: "ref", y: 0.2, tam: 46 },
  { de: T.U2, ate: w("U2", "Você") - 0.05, texto: "HUMILHAÇÃO 2/3", tipo: "carimbo", y: Y, tam: 80 },
  { de: w("U2", "Você"), ate: fim("U2"), texto: "1 Sm 17:33", tipo: "ref", y: 0.2, tam: 46 },
  { de: w("D2", "leão"), ate: fim("D2"), texto: "LEÃO E URSO", ref: "1 Sm 17:34-36", tipo: "fato", y: Y, lado: 1, tam: 120 },
  { de: w("N5", "cinco"), ate: fim("N5"), texto: "5 PEDRAS", sub: "lisas, do riacho", ref: "1 Sm 17:40", tipo: "fato", y: Y, lado: -1, tam: 140 },
  { de: T.U3, ate: fim("U3") + 0.1, texto: "HUMILHAÇÃO 3/3", tipo: "carimbo", y: Y, tam: 88 },
  { de: T.G2 + 0.2, ate: fim("G2"), texto: "1 Sm 17:43-44", tipo: "ref", y: 0.2, tam: 46 },
  // chamada no meio
  { de: T.N3 + 0.4, ate: fim("N3") - 0.1, texto: "📤 manda pra quem precisa ver isso", tipo: "ref", y: 0.9, tam: 36 },
  // declaração
  { de: T.D3 + 0.2, ate: w("D3", "nome") - 0.05, texto: "1 Sm 17:45", tipo: "ref", y: 0.2, tam: 46 },
  { de: w("D3", "nome"), ate: fim("D4") - 0.3, texto: "EM NOME\nDO SENHOR", tipo: "voz", y: 0.27, tam: 130 },
  { de: w("N7", "testa"), ate: fim("N8"), texto: "1 Sm 17:49", tipo: "ref", y: 0.2, tam: 46 },
  // payoff (rima com o gancho) e fecho
  { de: w("P1", "acreditava"), ate: w("P1", "Venceu") - 0.05, texto: "NÃO FOI AUTOCONFIANÇA", tipo: "carimbo", y: 0.3, tam: 62 },
  { de: w("P1", "sabia"), ate: fim("P1"), texto: "1 Sm 17:47", tipo: "ref", y: 0.2, tam: 46 },
  { de: w("N11", "batalha"), ate: fim("N11"), texto: "A BATALHA\nÉ DO SENHOR", tipo: "voz", y: 0.27, tam: 120 },
  { de: w("N12", "comenta"), ate: 999, texto: "COMENTA\nAMÉM 🙏", tipo: "voz", y: 0.19, tam: 120 },
  { de: w("N12", "manda"), ate: 999, texto: "📤 manda pra quem tá enfrentando um gigante", tipo: "ref", y: 0.9, tam: 36 },
];
export const SEM_LEGENDA: [number, number][] = [[w("N12", "comenta"), 999]];
export const DESTAQUES: Destaque[] = [
  { bloco: "H1", texto: "pequeno demais" }, { bloco: "G1", texto: "ME DÁ UM HOMEM" }, { bloco: "D3", texto: "Senhor dos Exércitos" },
  { bloco: "N7", texto: "Uma pedra." }, { bloco: "N8", texto: "caiu" }, { bloco: "N11", texto: "vai cair." },
];
