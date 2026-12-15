// Registro de composições do grupo "Elenco" (grupo A: Dr. Miolo, Tum-Tum, Você, Bucho).
import React from "react";
import { FolhaBucho, FolhaMiolo, FolhaTumTum, FolhaVoce, MovBucho, MovMiolo, MovTumTum, MovVoce } from "./grupoA";
export type Reg = { id: string; component: React.FC; frames: number };
export const REG_ELENCO: Reg[] = [
  { id: "FolhaMiolo", component: FolhaMiolo, frames: 1 },
  { id: "FolhaTumTum", component: FolhaTumTum, frames: 1 },
  { id: "FolhaVoce", component: FolhaVoce, frames: 1 },
  { id: "FolhaBucho", component: FolhaBucho, frames: 1 },
  { id: "MovMiolo", component: MovMiolo, frames: 240 },
  { id: "MovTumTum", component: MovTumTum, frames: 240 },
  { id: "MovVoce", component: MovVoce, frames: 240 },
  { id: "MovBucho", component: MovBucho, frames: 240 },
];
