// Registro de composições (folhas de modelo / testes de movimento) do ep. 02 — lote D. Só o agente do lote D edita.
// Objetos novos (props2.tsx + props2b.tsx). Ids "FolhaObjetos*" porque "FolhaProps2" já existe (ep. 01).
import type { Reg } from "./registroElenco";
import { FolhaProps1, FolhaProps2, FolhaProps3, FolhaProps4, MovProps } from "./ep02_props";
export const REG_EP02_D: Reg[] = [
  { id: "FolhaObjetos1", component: FolhaProps1, frames: 1 },
  { id: "FolhaObjetos2", component: FolhaProps2, frames: 1 },
  { id: "FolhaObjetos3", component: FolhaProps3, frames: 1 },
  { id: "FolhaObjetos4", component: FolhaProps4, frames: 1 },
  { id: "MovObjetos", component: MovProps, frames: 240 },
];
