// Registro de composições do grupo "Cenario" (preenchido pelo agente responsável).
import React from "react";
import { CenCozinha, CenEstomago, CenSala, MovEstomago } from "./cenarios";
export type Reg = { id: string; component: React.FC; frames: number };
export const REG_CENARIO: Reg[] = [
  { id: "CenEstomago", component: CenEstomago, frames: 1 },
  { id: "MovEstomago", component: MovEstomago, frames: 240 },
  { id: "CenSala", component: CenSala, frames: 1 },
  { id: "CenCozinha", component: CenCozinha, frames: 1 },
];
