// Elenco fixo do episódio 1 (ver STYLE.md §2). Para um novo episódio: troque/adicione Roupas aqui.
import type { Roupa } from "../../engine/toon";

export const ELIAS: Roupa = {
  robe: "#9a6a3e", manto: "#8a5a32", forro: "#6e4526", pelo: true, cinto: "#4a2c17", cajado: true,
  pele: "#f2cfa8", barba: { cor: "#d4d0c8", tam: "longa" }, cabelo: { cor: "#c9c4bb", longo: true },
};
const PELES = ["#f2cfa8", "#e8bd92", "#d9a77a", "#c98f62", "#f5d6b4", "#b97f55"];
/** profetas de Baal: túnica vermelha, chapéu cônico alto, barba preta */
export const baal = (v: number): Roupa => ({
  robe: ["#b3332b", "#a32a24", "#c2402f", "#9e2c2c", "#b8382a", "#a8302a"][v % 6], manto: v % 3 === 0 ? "#7E2A22" : undefined,
  cinto: "#E9B949", chapeu: "cone", chapeuCor: ["#7E2A22", "#6e231d", "#8a3026"][v % 3], faixa: "#E9B949",
  pele: PELES[(v * 5 + 1) % 6], barba: { cor: "#1f1a1c", tam: v % 2 ? "media" : "longa" },
});
/** povo de Israel: túnicas bege, azul, marrom; véus */
export const povo = (v: number): Roupa => {
  const robes = ["#d9c4a0", "#4f6fa8", "#7a5434", "#c9b089", "#5b7bb5", "#8a6a48", "#e0d0b0", "#6a5aa0"];
  const veus = ["#e6d6b5", "#5b7bb5", "#efe8dc", "#c9a97a", "#b8c6dc"];
  const homem = v % 3 !== 1;
  return {
    robe: robes[v % 8], manto: v % 4 === 2 ? robes[(v + 3) % 8] : undefined, cinto: v % 2 ? "#5E3A24" : undefined,
    pele: PELES[(v * 7 + 2) % 6], chapeu: v % 5 === 4 && homem ? null : "veu", chapeuCor: veus[v % 5], faixa: homem && v % 2 ? "#7a5434" : undefined,
    barba: homem ? { cor: ["#4a3020", "#2a201a", "#6a4a30"][v % 3], tam: v % 2 ? "curta" : "media" } : undefined,
    cabelo: v % 5 === 4 ? { cor: "#3a2a20" } : undefined,
  };
};
export const ACABE: Roupa = {
  robe: "#6b3b8f", manto: "#4b2766", forro: "#E9B949", cinto: "#E9B949", chapeu: "coroa",
  pele: "#f0c9a0", barba: { cor: "#5a3a22", tam: "curta" }, cabelo: { cor: "#4a2e1c" },
};
