// Registro de composições do grupo "Fx" (objetos, efeitos, tipografia).
import type { Reg } from "./registroElenco";
import { FolhaFx, FolhaFx2, FolhaProps, FolhaProps2, FolhaTipo, MovFx } from "./props";
export const REG_FX: Reg[] = [
  { id: "FolhaProps", component: FolhaProps, frames: 1 },
  { id: "FolhaProps2", component: FolhaProps2, frames: 1 },
  { id: "FolhaFx", component: FolhaFx, frames: 1 },
  { id: "FolhaFx2", component: FolhaFx2, frames: 1 },
  { id: "FolhaTipo", component: FolhaTipo, frames: 1 },
  { id: "MovFx", component: MovFx, frames: 300 },
];
