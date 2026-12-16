// Registro de composições (folhas de modelo / testes de movimento) do ep. 02 — lote B. Só o agente do lote B edita.
// Elenco de "dentro do corpo": MUQUE, ESTRO & PROGE, ADIPA (folhas em ./ep02_elenco.tsx).
import type { Reg } from "./registroElenco";
import { FolhaAdipa, FolhaHormonios, FolhaMuque, MovAdipa, MovHormonios, MovMuque } from "./ep02_elenco";
export const REG_EP02_B: Reg[] = [
  { id: "FolhaMuque", component: FolhaMuque, frames: 1 },
  { id: "FolhaHormonios", component: FolhaHormonios, frames: 1 },
  { id: "FolhaAdipa", component: FolhaAdipa, frames: 1 },
  { id: "MovMuque", component: MovMuque, frames: 240 },
  { id: "MovHormonios", component: MovHormonios, frames: 240 },
  { id: "MovAdipa", component: MovAdipa, frames: 240 },
];
