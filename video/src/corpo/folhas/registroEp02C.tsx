// Registro de composições (folhas de modelo / testes de movimento) do ep. 02 — lote C. Só o agente do lote C edita.
import type { Reg } from "./registroElenco";
import { FolhaBanheiro, FolhaCabine, FolhaEstar, FolhaJantar, FolhaMaquinas, FolhaPalco, MovCenarios } from "./ep02_cenarios";
export const REG_EP02_C: Reg[] = [
  { id: "FolhaJantar", component: FolhaJantar, frames: 1 },
  { id: "FolhaEstar", component: FolhaEstar, frames: 1 },
  { id: "FolhaMaquinas", component: FolhaMaquinas, frames: 1 },
  { id: "FolhaCabine", component: FolhaCabine, frames: 1 },
  { id: "FolhaPalco", component: FolhaPalco, frames: 1 },
  { id: "FolhaBanheiro", component: FolhaBanheiro, frames: 1 },
  { id: "MovCenarios", component: MovCenarios, frames: 180 },
];
