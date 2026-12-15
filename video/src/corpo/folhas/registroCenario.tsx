// Registro de composições do grupo "Cenario" (preenchido pelo agente responsável).
import React from "react";
import { CenCozinha, CenEstomago, CenSala, FolhaCozinha, FolhaEstomago, FolhaSala, FolhaToboga, MovEstomago } from "./cenarios";
export type Reg = { id: string; component: React.FC; frames: number };
export const REG_CENARIO: Reg[] = [
  { id: "FolhaEstomago", component: FolhaEstomago, frames: 1 },
  { id: "FolhaToboga", component: FolhaToboga, frames: 1 },
  { id: "FolhaSala", component: FolhaSala, frames: 1 },
  { id: "FolhaCozinha", component: FolhaCozinha, frames: 1 },
  { id: "CenEstomago", component: CenEstomago, frames: 1 },
  { id: "MovEstomago", component: MovEstomago, frames: 240 },
  { id: "CenSala", component: CenSala, frames: 1 },
  { id: "CenCozinha", component: CenCozinha, frames: 1 },
];
