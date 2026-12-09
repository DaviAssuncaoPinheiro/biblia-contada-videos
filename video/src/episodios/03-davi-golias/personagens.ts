// Elenco do episódio 3 (1 Samuel 17). Roupas no padrão da série (STYLE.md §2) com as peças novas do toon.ts
// (porte gigante, jovem, elmo, couraça, caneleiras, lança, escudo, espada, funda, alforje, armadura grande).
// Escala no 3D (Elenco.put s): DAVI s = 1 (≈ 1,55 m), GOLIAS s = 1,64 (≈ 2,9 m até o alto da cabeça), SAUL s = 1,1.
import type { Roupa } from "../../engine/toon";

const PELES = ["#f2cfa8", "#e8bd92", "#d9a77a", "#c98f62", "#f5d6b4", "#b97f55"];

/** Davi: rapaz pastor, "ruivo e de bela aparência" (16:12; 17:42). Túnica curta ocre, cinto de couro, funda e alforje. */
export const DAVI: Roupa = {
  robe: "#c98a3c", cinto: "#5a3720", pele: "#f6cba4", cabelo: { cor: "#c4552a" }, jovem: true, funda: true, bolsa: "#8a5a32",
};
/** Davi com o cajado de pastor (17:40) */
export const DAVI_CAJADO: Roupa = { ...DAVI, cajado: true };
/** Davi vestido com a armadura de Saul (17:38-39): elmo nos olhos, couraça enorme, espada arrastando */
export const DAVI_ARMADURA: Roupa = { ...DAVI, armaduraGrande: true, espada: true, bolsa: undefined, funda: false };

/** Golias de Gate (17:4-7): gigante, elmo de bronze fechado com crista baixa de crina vermelha e protetores de face, couraça de escamas, caneleiras,
 *  lança como eixo de tecelão, espada; saiote filisteu com borlas. */
export const GOLIAS: Roupa = {
  robe: "#7a2a26", porte: "gigante", pele: "#d6a274", barba: { cor: "#1f1a1c", tam: "media" }, cabelo: { cor: "#1f1a1c" },
  elmo: "#c8913f", crista: "#9e2a1f", couraca: "#c8913f", caneleiras: "#c8913f", saiote: "#e6d6b0", faixa: "#7a2a26",
  cinto: "#4a2c17", lanca: true, espada: true,
};

/** escudeiro de Golias (17:7, 17:41): filisteu (capacete com crista curta) com o escudo alto à frente */
export const ESCUDEIRO: Roupa = {
  robe: "#3d5a8a", porte: "forte", curta: true, saiote: "#e8dcc0", faixa: "#3d5a8a", elmo: "#b88a44", crista: "#8a2a1f", cinto: "#4a2c17",
  pele: "#d9a77a", escudo: "#a87a44", escudoForma: "alto",
};

/** rei Saul: alto (9:2), coroa, couraça de bronze sob o manto real, preocupado */
export const SAUL: Roupa = {
  robe: "#3a4f8a", porte: "forte", couraca: "#c49546", manto: "#8a2433", forro: "#E9B949", cinto: "#E9B949", chapeu: "coroa",
  pele: "#e8bd92", barba: { cor: "#3a2a1e", tam: "media" }, cabelo: { cor: "#3a2a1e" }, espada: true,
};

/** Eliabe, irmão mais velho de Davi: soldado de Israel (17:13, 17:28) */
export const ELIABE: Roupa = {
  robe: "#5e6b48", porte: "forte", curta: true, cinto: "#4a2c17", elmo: "#a8874a", lanca: true, escudo: "#8a5a32",
  pele: "#eab48a", barba: { cor: "#7a3a1e", tam: "curta" }, cabelo: { cor: "#7a3a1e" },
};

/** soldados de Israel (multidão): túnicas terrosas/verdes/azuladas, capacete simples de couro ou bronze, lança e/ou escudo */
export const soldadoIsrael = (v: number): Roupa => {
  const robes = ["#6b6a3e", "#56688a", "#7a5434", "#8a7a5a", "#4f5a3a", "#6a4a3a"];
  const elmos = ["#a8874a", "#8a6a44", "#b89a5a", "#7a6a50"];
  return {
    robe: robes[v % 6], curta: true, cinto: v % 2 ? "#4a2c17" : "#5E3A24", pele: PELES[(v * 5 + 2) % 6],
    elmo: v % 5 === 3 ? undefined : elmos[v % 4], chapeu: v % 5 === 3 ? "turbante" : undefined, chapeuCor: "#d9c4a0",
    barba: { cor: ["#4a3020", "#2a201a", "#6a4a30", "#3a2a20"][v % 4], tam: v % 3 ? "curta" : "media" },
    lanca: v % 3 !== 2, escudo: v % 3 !== 1 ? ["#8a5a32", "#7a5230", "#9a6a3e"][v % 3] : undefined,
    couraca: v % 4 === 0 ? "#9a7a4a" : undefined,
  };
};

/** soldados filisteus: capacete de bronze ou couro (às vezes com crista curta vermelho-escura), saiote com borlas, escudo redondo, lança; rosto raspado */
export const filisteu = (v: number): Roupa => ({
  robe: ["#9a3b2e", "#3d5a8a", "#7a4a2a", "#6b2e4a", "#4a6a6a"][v % 5], curta: true, saiote: ["#e8dcc0", "#efe8dc", "#d9c9a0"][v % 3],
  faixa: ["#3f6fb5", "#b8382a", "#2a5a4a", "#c8913f"][v % 4], elmo: ["#b88a44", "#8a6a44", "#c8913f", "#7a5a3a"][v % 4],
  crista: v % 3 === 2 ? undefined : ["#8a2a1f", "#7a2420"][v % 2], cinto: "#4a2c17",
  pele: PELES[(v * 7 + 1) % 6], lanca: true, escudo: ["#b07a3a", "#8a5a32", "#a8743a"][v % 3],
  couraca: v % 3 === 0 ? "#b88a44" : undefined, barba: v % 4 === 3 ? { cor: "#2a201a", tam: "curta" } : undefined,
});
