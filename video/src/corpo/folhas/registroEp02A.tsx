// Registro de composições (folhas de modelo / testes de movimento) do ep. 02 — lote A. Só o agente do lote A edita.
import type { Reg } from "./registroElenco";
import { FolhaCasal, FolhaEla, FolhaEle, MovEla, MovEle } from "./ep02_humanos";
export const REG_EP02_A: Reg[] = [
  { id: "FolhaEle", component: FolhaEle, frames: 1 },
  { id: "FolhaEla", component: FolhaEla, frames: 1 },
  { id: "FolhaCasal", component: FolhaCasal, frames: 1 },
  { id: "MovEle", component: MovEle, frames: 240 },
  { id: "MovEla", component: MovEla, frames: 240 },
];
