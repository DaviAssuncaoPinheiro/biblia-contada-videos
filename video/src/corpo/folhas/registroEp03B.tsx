// Registro de composições (folhas de modelo / testes de movimento) do ep. 03 — lote B. Só o agente do lote B edita.
import type { Reg } from "./registroElenco";
import { FolhaFilho, FolhaMae, FolhaObjetosEp03a, FolhaObjetosEp03b, MovFilho, MovMae, MovObjetosEp03 } from "./ep03_b";
export const REG_EP03_B: Reg[] = [
  { id: "Ep03FolhaMae", component: FolhaMae, frames: 1 },
  { id: "Ep03FolhaFilho", component: FolhaFilho, frames: 1 },
  { id: "Ep03FolhaObjetos1", component: FolhaObjetosEp03a, frames: 60 },
  { id: "Ep03FolhaObjetos2", component: FolhaObjetosEp03b, frames: 60 },
  { id: "Ep03MovMae", component: MovMae, frames: 240 },
  { id: "Ep03MovFilho", component: MovFilho, frames: 240 },
  { id: "Ep03MovObjetos", component: MovObjetosEp03, frames: 240 },
];
