// Elenco do episódio 2 (Jó 4; Jó 42:7; 1 Samuel 3). Roupas no padrão da série (STYLE.md §2).
import type { Roupa } from "../../engine/toon";

/** quem dorme hoje (quarto moderno): só a cabeça aparece fora do cobertor */
export const DORME = { pele: "#f0c8a0", cabelo: "#2a1e18", seed: 21 };
export const ELIFAZ: Roupa = {
  robe: "#3f4f8a", manto: "#2b3566", forro: "#E9B949", cinto: "#E9B949", chapeu: "turbante", chapeuCor: "#e6d6b5", faixa: "#b8382a",
  pele: "#e0b088", barba: { cor: "#bdb6ad", tam: "media" },
};
export const ELIFAZ_DORME = { pele: "#e0b088", cabelo: "#b8b0a6", barba: "#bdb6ad", seed: 33 };
export const BILDADE: Roupa = {
  robe: "#7a5434", manto: "#5a3c24", chapeu: "veu", chapeuCor: "#c9a97a", faixa: "#4a2c17", pele: "#d9a77a", barba: { cor: "#2a201a", tam: "media" },
};
export const ZOFAR: Roupa = {
  robe: "#4f6b48", cinto: "#5E3A24", chapeu: "turbante", chapeuCor: "#efe8dc", faixa: "#4f6b48", pele: "#c98f62", barba: { cor: "#4a3020", tam: "longa" },
};
/** Jó no monte de cinzas: pano de saco, cabeça raspada (Jó 1:20), barba curta grisalha */
export const JO: Roupa = { robe: "#7c6e5c", cinto: "#5a4a3a", pele: "#d9a77a", barba: { cor: "#8a8078", tam: "curta" } };
/** o menino Samuel: túnica de linho (1 Sm 2:18) */
export const SAMUEL: Roupa = { robe: "#efe8dc", cinto: "#b89a5a", pele: "#f2cfa8", cabelo: { cor: "#4a2e1c" } };
export const SAMUEL_DORME = { pele: "#f2cfa8", cabelo: "#4a2e1c", seed: 47 };
export const ELI_DORME = { pele: "#e8bd92", cabelo: "#efe8dc", barba: "#efe8dc", seed: 52 };
