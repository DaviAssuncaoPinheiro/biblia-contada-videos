// Registro de composições (folhas de modelo / testes de movimento) do ep. 03 — lote C. Só o agente do lote C edita.
import type { Reg } from "./registroElenco";
import { FolhaAcademia, FolhaCozinhaMae, FolhaFundos, FolhaVila, FolhaVilaEstados, MovCenariosEp03 } from "./ep03_c";
export const REG_EP03_C: Reg[] = [
  { id: "Ep03FolhaVila", component: FolhaVila, frames: 1 },
  { id: "Ep03FolhaVilaEstados", component: FolhaVilaEstados, frames: 1 },
  { id: "Ep03FolhaAcademia", component: FolhaAcademia, frames: 1 },
  { id: "Ep03FolhaCozinhaMae", component: FolhaCozinhaMae, frames: 1 },
  { id: "Ep03FolhaFundos", component: FolhaFundos, frames: 1 },
  { id: "Ep03MovCenarios", component: MovCenariosEp03, frames: 240 },
];
